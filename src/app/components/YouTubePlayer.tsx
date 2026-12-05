'use client'

import { useState } from 'react'

type Props = { id: string; title: string }

/**
 * Shows the video's own frame with a play button; the YouTube player only
 * loads when clicked (privacy-friendly youtube-nocookie domain).
 */
export default function YouTubePlayer({ id, title }: Props) {
  const [playing, setPlaying] = useState(false)
  const [thumb, setThumb] = useState(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`)

  if (playing) {
    return (
      <div className="film-trailer-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <button type="button" className="film-trailer-frame yt-poster" onClick={() => setPlaying(true)} aria-label={`Play: ${title}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumb}
        alt=""
        loading="lazy"
        onLoad={(e) => {
          // YouTube answers a missing HD frame with a tiny grey placeholder
          if (e.currentTarget.naturalWidth < 200 && thumb.includes('maxres')) {
            setThumb(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)
          }
        }}
      />
      <span className="yt-play" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28">
          <path d="M8 5v14l11-7z" fill="currentColor" />
        </svg>
      </span>
    </button>
  )
}
