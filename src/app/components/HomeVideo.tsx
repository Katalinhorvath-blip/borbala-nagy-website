'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { HomeVideoConfig } from '../homeVideo'

type Orientation = 'landscape' | 'portrait'

type Props = {
  config: HomeVideoConfig
}

/**
 * Full-viewport, muted, looping background video.
 *
 * - Picks the portrait or landscape asset from the viewport orientation and
 *   swaps it on rotate/resize. Only one <video> (one file) exists at a time.
 * - Nothing is downloaded until the orientation is known on the client, so
 *   the server render never triggers a video request.
 * - Respects prefers-reduced-motion: the poster is shown and the video is not
 *   fetched until the visitor presses play.
 * - Falls back to the poster when autoplay is blocked or the file fails.
 */
export default function HomeVideo({ config }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [orientation, setOrientation] = useState<Orientation | null>(null)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [userChoice, setUserChoice] = useState<'play' | 'pause' | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasFrame, setHasFrame] = useState(false)
  const [failed, setFailed] = useState(false)
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)

  // Track orientation + reduced-motion preference
  useEffect(() => {
    const portraitMq = window.matchMedia('(orientation: portrait)')
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setOrientation(portraitMq.matches ? 'portrait' : 'landscape')
      setReducedMotion(motionMq.matches)
    }
    update()
    portraitMq.addEventListener('change', update)
    motionMq.addEventListener('change', update)
    return () => {
      portraitMq.removeEventListener('change', update)
      motionMq.removeEventListener('change', update)
    }
  }, [])

  const usePortraitAsset = orientation === 'portrait' && config.portrait !== null
  const active = usePortraitAsset && config.portrait ? config.portrait : config.landscape
  const focalPoint = usePortraitAsset
    ? active.focalPoint
    : orientation === 'portrait'
      ? config.portraitFallbackFocalPoint
      : config.landscape.focalPoint

  const shouldPlay = userChoice ? userChoice === 'play' : !reducedMotion
  // Don't fetch any video before we know which one, or while reduced motion
  // keeps it paused and the visitor hasn't asked for it.
  const renderVideo = orientation !== null && !failed && (shouldPlay || hasFrame)

  // Reset the "first frame" flag when the source changes
  useEffect(() => {
    setHasFrame(false)
    setIsPlaying(false)
  }, [active.src])

  // Drive playback from state
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true // required for autoplay; set as a property for iOS
    if (shouldPlay) {
      const attempt = video.play()
      if (attempt) {
        attempt.catch(() => {
          // Autoplay blocked (e.g. low-power mode): show the poster instead
          setIsPlaying(false)
          setAutoplayBlocked(true)
        })
      }
    } else {
      video.pause()
    }
  }, [shouldPlay, renderVideo, active.src])

  const togglePlayback = useCallback(() => {
    setUserChoice(isPlaying ? 'pause' : 'play')
  }, [isPlaying])

  const posterPortrait = config.portrait?.poster
  const showPoster = orientation !== null && (failed || ((!shouldPlay || autoplayBlocked) && !hasFrame))

  return (
    <div className="home-video">
      {/* While the video loads the screen stays plain black. The poster is
          only used when the video won't play (reduced motion, or an error). */}
      {showPoster && (
        <picture className="home-video-poster">
          {posterPortrait && <source media="(orientation: portrait)" srcSet={posterPortrait} />}
          <img
            src={config.landscape.poster}
            alt=""
            style={{ objectPosition: focalPoint }}
            decoding="async"
          />
        </picture>
      )}

      {renderVideo && (
        <video
          key={active.src}
          ref={videoRef}
          className={`home-video-media ${hasFrame ? 'is-visible' : ''}`}
          style={{ objectPosition: focalPoint }}
          autoPlay={shouldPlay}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => {
            setAutoplayBlocked(false)
            setHasFrame(true)
            setIsPlaying(true)
          }}
          onPause={() => setIsPlaying(false)}
          onError={() => setFailed(true)}
        >
          <source src={active.src} type={active.type} onError={() => setFailed(true)} />
        </video>
      )}

      {/* Gentle scrims keep the header and footer legible over any frame */}
      <div className="home-video-scrim" aria-hidden="true" />

      {!failed && orientation !== null && (
        <button
          type="button"
          className="home-video-toggle"
          onClick={togglePlayback}
          aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
        >
          {isPlaying ? (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
              <rect x="2" y="1" width="3" height="10" fill="currentColor" />
              <rect x="7" y="1" width="3" height="10" fill="currentColor" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
              <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" />
            </svg>
          )}
        </button>
      )}
    </div>
  )
}
