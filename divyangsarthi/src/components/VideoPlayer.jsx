import { useState } from 'react'

const youTubeEmbed = (url) => {
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/)
  return m ? `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0` : null
}

// YouTube links play in an embed, anything else in a <video> tag (with a fallback link if the browser can't play it)
export default function VideoPlayer({ url, title, poster }) {
  const [failed, setFailed] = useState(false)
  const embed = youTubeEmbed(url)

  if (embed) return <iframe src={embed} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="h-full w-full" />
  if (failed) return (
    <div className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center text-sm text-slate-300">
      <p>This video couldn’t be played in the browser.</p>
      <a href={url} target="_blank" rel="noreferrer" className="font-medium text-indigo-300 underline">Open the video in a new tab</a>
    </div>
  )
  return <video src={url} poster={poster || undefined} controls autoPlay playsInline onError={() => setFailed(true)} className="h-full w-full" />
}