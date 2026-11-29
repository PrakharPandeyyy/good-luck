import { useState, type ImgHTMLAttributes } from 'react'

/**
 * Drop-in <img> replacement that serves WebP with the original as fallback.
 *
 * Every raster asset in /public over ~60 KB has a sibling .webp generated at
 * build-prep time (same path, swapped extension). This emits a <picture> so
 * modern browsers take the WebP and anything older still gets the JPEG/PNG.
 *
 * `fallbackSrc` keeps the existing onError behaviour used across the site for
 * data rows whose image path may not exist yet.
 */

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string
  /** Shown if `src` itself 404s. */
  fallbackSrc?: string
  /** Hints the LCP image. Emitted as the lowercase DOM attribute. */
  priority?: 'high' | 'low'
}

const RASTER = /\.(jpe?g|png)$/i

export default function Img({ src, fallbackSrc, onError, priority, ...rest }: Props) {
  const [failed, setFailed] = useState(false)
  // Set when the WebP sibling turns out not to exist, so we retry as a plain
  // <img>. This matters because <picture> does NOT fall back to <img> when a
  // matching <source> fails to load — a missing .webp renders as a broken
  // image, not as the original JPEG. 36 files on this site were in exactly
  // that state. The sibling is generated for every raster now, but relying on
  // that convention alone would break silently the next time someone adds an
  // image without running the conversion.
  const [noWebp, setNoWebp] = useState(false)

  const resolved = failed && fallbackSrc ? fallbackSrc : src
  const webp = !noWebp && RASTER.test(resolved) ? resolved.replace(RASTER, '.webp') : null

  const handleError: React.ReactEventHandler<HTMLImageElement> = (event) => {
    if (webp) {
      setNoWebp(true)     // retry the original format before giving up
      return
    }
    if (fallbackSrc && !failed) {
      setFailed(true)
      return
    }
    onError?.(event)
  }

  // React 18 does not recognise the camelCase `fetchPriority` prop (that is
  // React 19), so emit the lowercase DOM attribute instead.
  const priorityAttr = priority ? { fetchpriority: priority } : {}

  // `key` forces the <picture> to re-evaluate its sources when we swap to the
  // fallback or drop WebP — otherwise the browser keeps the resolved source.
  return (
    <picture key={`${resolved}|${webp ?? 'nowebp'}`}>
      {webp && <source srcSet={webp} type="image/webp" />}
      <img src={resolved} onError={handleError} {...priorityAttr} {...rest} />
    </picture>
  )
}
