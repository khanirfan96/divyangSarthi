import { useState } from 'react'

// Image on a soft gradient. If there is no image or it fails to load, the gradient stays,
// with the first letter of `title` when one is given.
//  className        size / shape of the box (e.g. "aspect-video rounded-2xl")
//  letterClassName  size / colour of the fallback letter
//  imgClassName     extra classes for the <img>
//  children         overlays drawn on top (e.g. a play icon)
export default function Thumbnail({ src, title, alt = '', className = '', letterClassName = '', imgClassName = '', children }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const showImage = Boolean(src) && failedSrc !== src

  return (
    <div className={`relative overflow-hidden bg-linear-to-br from-indigo-100 to-violet-100 ${className}`}>
      {title != null && (
        <span aria-hidden="true" className={`absolute inset-0 grid place-items-center font-bold ${letterClassName}`}>
          {title.trim().charAt(0).toUpperCase() || '?'}
        </span>
      )}
      {showImage && (
        <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailedSrc(src)} className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`} />
      )}
      {children}
    </div>
  )
}
