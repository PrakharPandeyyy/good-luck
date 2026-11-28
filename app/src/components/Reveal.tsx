import {
  useEffect, useLayoutEffect, useRef, useState,
  type ElementType, type ReactNode,
} from 'react'

interface Props {
  children: ReactNode
  /** Stagger offset in ms. */
  delay?: number
  /** Travel distance for the entrance, in px. */
  y?: number
  as?: ElementType
  className?: string
}

/**
 * Scroll-reveal that cannot hide content.
 *
 * The previous approach set `initial={{ opacity: 0 }}` and relied on Framer's
 * `whileInView` to bring it back. When IntersectionObserver does not deliver a
 * callback — which happens in embedded/preview webviews, under heavy rAF
 * throttling, and in background tabs — every element below the fold stayed at
 * opacity 0 permanently. On this site that silently hid 22 of 23 animated
 * blocks, including the named-customer cards.
 *
 * So the default state here is VISIBLE. An element is only hidden if, at mount,
 * it is below the fold AND we have an IntersectionObserver to bring it back —
 * and even then a failsafe timer reveals it regardless. The animation is an
 * enhancement layered on top of readable content, never a precondition for it.
 *
 * Uses CSS transitions rather than JS-driven animation so the reveal does not
 * depend on an animation frame being scheduled either.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 10,
  as: Tag = 'div',
  className = '',
}: Props) {
  const ref = useRef<HTMLElement | null>(null)
  // Safe default: rendered and readable.
  const [hidden, setHidden] = useState(false)

  useLayoutEffect(() => {
    if (typeof window === 'undefined') return
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const el = ref.current
    if (!el) return

    // Anything already on screen stays on screen — never animate it out first.
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight) return

    setHidden(true)
  }, [])

  useEffect(() => {
    if (!hidden) return
    const el = ref.current
    if (!el) return

    let settled = false
    const reveal = () => {
      if (settled) return
      settled = true
      setHidden(false)
    }

    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) reveal() },
      { rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)

    // Failsafe. If the observer never reports — broken IO, throttled timers,
    // hidden tab — the content still becomes readable rather than vanishing.
    const failsafe = window.setTimeout(reveal, 2500)

    return () => { io.disconnect(); window.clearTimeout(failsafe) }
  }, [hidden])

  return (
    <Tag
      ref={ref as never}
      className={className}
      style={{
        opacity: hidden ? 0 : 1,
        transform: hidden ? `translateY(${y}px)` : 'none',
        transition: `opacity .45s ease-out ${delay}ms, transform .45s ease-out ${delay}ms`,
      }}
    >
      {children}
    </Tag>
  )
}
