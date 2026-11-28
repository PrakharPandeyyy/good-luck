import { useEffect, useRef, useState } from 'react'

interface AnimatedCounterProps {
  value: string
  duration?: number
  className?: string
}

/**
 * Lightweight count-up. Parses a target like "22+" or "15+" and animates the
 * numeric portion while preserving prefix/suffix. Non-numeric values ("NSF")
 * render as-is.
 *
 * Correctness rule: the real figure is the safe state, the animation is the
 * enhancement. The count-up therefore never starts unless it can actually
 * finish, and always settles on the exact input string. An earlier version
 * zeroed the display on frame one and relied on requestAnimationFrame to climb
 * back — in a background tab (where rAF is suspended) that left the page
 * permanently reading "0+ years operating".
 */
export default function AnimatedCounter({ value, duration = 1400, className = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const [display, setDisplay] = useState(value)
  const played = useRef(false)

  useEffect(() => {
    // Keep the truthful value on screen if anything below bails out.
    setDisplay(value)

    const match = value.match(/^(\D*)(\d+)(.*)$/)
    if (!match) return

    const [, prefix, numStr, suffix] = match
    const target = parseInt(numStr, 10)
    if (!Number.isFinite(target)) return

    const node = ref.current
    if (!node) return

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || played.current) return

    let raf = 0
    let settle = 0

    const run = () => {
      played.current = true
      const start = performance.now()
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - p, 3)
        if (p < 1) {
          setDisplay(`${prefix}${Math.round(target * eased).toLocaleString()}${suffix}`)
          raf = requestAnimationFrame(step)
        } else {
          // Land on the original string so formatting can never drift.
          setDisplay(value)
        }
      }
      raf = requestAnimationFrame(step)
      // Backstop: if rAF is throttled or the tab is hidden mid-run, force the
      // true value rather than leaving a partial count on screen.
      settle = window.setTimeout(() => {
        cancelAnimationFrame(raf)
        setDisplay(value)
      }, duration + 400)
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || played.current) continue
          io.disconnect()
          // Only animate when the tab is actually being looked at; otherwise
          // just keep the real number.
          if (document.visibilityState !== 'visible') {
            played.current = true
            return
          }
          run()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(node)

    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      clearTimeout(settle)
    }
  }, [value, duration])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}
