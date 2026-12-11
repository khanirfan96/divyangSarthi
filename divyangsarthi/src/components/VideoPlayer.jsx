import { useEffect, useRef, useState } from 'react'

const youTubeEmbed = (url) => {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/)
  return m ? `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0` : null
}

const isHls = (url) => /\.m3u8(\?|#|$)/i.test(url)

// Attaches an HLS stream: native playback where the browser supports it (Safari, iOS),
// otherwise hls.js, which is loaded only when an HLS video is actually shown.
function useHls(videoRef, url, enabled, onFatal) {
  useEffect(() => {
    const video = videoRef.current
    if (!enabled || !video) return
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = url
      return
    }
    let hls
    let cancelled = false
    import('hls.js/light') // playback-only build, about half the size of the full hls.js
      .then(({ default: Hls }) => {
        if (cancelled) return
        if (!Hls.isSupported()) { onFatal(); return }
        hls = new Hls()
        hls.on(Hls.Events.ERROR, (_, data) => { if (data.fatal) onFatal() })
        hls.loadSource(url)
        hls.attachMedia(video)
      })
      .catch(onFatal)
    return () => { cancelled = true; hls?.destroy() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, enabled])
}

/**
 * YouTube links play in an embed, anything else in a <video> tag (HLS .m3u8 included),
 * with a fallback link if the browser can't play it.
 *  videoRef  optional ref to the <video> element, so a parent can call play()
 *  autoPlay  start as soon as it loads (default true)
 *  controls  show the native controls (default true)
 */
export default function VideoPlayer({ url, title, poster, videoRef, autoPlay = true, controls = true, onPlay, onPause, onEnded, className = 'h-full w-full' }) {
  const [failed, setFailed] = useState(false)
  const ownRef = useRef(null)
  const ref = videoRef ?? ownRef
  const embed = youTubeEmbed(url)
  const hls = !embed && isHls(url)

  useHls(ref, url, hls && !failed, () => setFailed(true))

  if (embed) return <iframe src={embed} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="h-full w-full" />
  if (failed) return (
    <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center text-sm text-slate-300">
      <p>This video couldn’t be played in the browser.</p>
      <a href={url} target="_blank" rel="noreferrer" className="font-medium text-indigo-300 underline">Open the video in a new tab</a>
    </div>
  )
  return (
    <video
      ref={ref}
      src={hls ? undefined : url}
      title={title}
      poster={poster || undefined}
      controls={controls}
      autoPlay={autoPlay}
      playsInline
      preload="metadata"
      onPlay={onPlay}
      onPause={onPause}
      onEnded={onEnded}
      onError={() => setFailed(true)}
      className={className}
    />
  )
}
