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

  const resolved = failed && fallbackSrc ? fallbackSrc : src
  const webp = RASTER.test(resolved) ? resolved.replace(RASTER, '.webp') : null

  const handleError: React.ReactEventHandler<HTMLImageElement> = (event) => {
    if (fallbackSrc && !failed) {
      setFailed(true)
      return
    }
    onError?.(event)
  }

  // React 18 does not recognise the camelCase `fetchPriority` prop (that is
  // React 19), so emit the lowercase DOM attribute instead.
  const priorityAttr = priority ? { fetchpriority: priority } : {}

  // `key` forces the <picture> to re-evaluate its <source> when we swap to the
  // fallback — otherwise the browser keeps the already-resolved WebP source.
  return (
    <picture key={resolved}>
      {webp && <source srcSet={webp} type="image/webp" />}
      <img src={resolved} onError={handleError} {...priorityAttr} {...rest} />
    </picture>
  )
}
