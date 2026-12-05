'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'

interface ImageModalProps {
  isOpen: boolean
  imageSrc: string
  imageAlt: string
  onClose: () => void
  /** Optional: step through a set of images (arrows + ← / → keys) */
  onPrev?: () => void
  onNext?: () => void
  counter?: string
}

/**
 * Full-screen image viewer. It is rendered straight into <body> (a portal),
 * so no section or the fixed menu can sit on top of it, and the page behind
 * it is locked while it is open.
 */
export default function ImageModal({
  isOpen,
  imageSrc,
  imageAlt,
  onClose,
  onPrev,
  onNext,
  counter,
}: ImageModalProps) {
  const [mounted, setMounted] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft' && onPrev) onPrev()
      if (event.key === 'ArrowRight' && onNext) onNext()
    }
    document.addEventListener('keydown', handleKey)

    // Lock scrolling on both <html> and <body>: the homepage scrolls on <html>
    const html = document.documentElement
    const body = document.body
    const prevHtml = html.style.overflow
    const prevBody = body.style.overflow
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'

    const previouslyFocused = document.activeElement as HTMLElement | null
    closeRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', handleKey)
      html.style.overflow = prevHtml
      body.style.overflow = prevBody
      previouslyFocused?.focus?.()
    }
  }, [isOpen, onClose, onPrev, onNext])

  if (!isOpen || !mounted) return null

  return createPortal(
    <div className="image-modal-overlay" role="dialog" aria-modal="true" aria-label={imageAlt} onClick={onClose}>
      <button ref={closeRef} className="image-modal-close" onClick={onClose} aria-label="Close image">
        ×
      </button>

      {onPrev && (
        <button
          className="image-modal-nav is-prev"
          onClick={(e) => {
            e.stopPropagation()
            onPrev()
          }}
          aria-label="Previous image"
        >
          ‹
        </button>
      )}

      <div className="image-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="image-modal-content">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={2400}
            height={1600}
            sizes="90vw"
            style={{
              objectFit: 'contain',
              maxWidth: '100%',
              maxHeight: '86vh',
              width: 'auto',
              height: 'auto',
            }}
            priority
          />
        </div>
      </div>

      {onNext && (
        <button
          className="image-modal-nav is-next"
          onClick={(e) => {
            e.stopPropagation()
            onNext()
          }}
          aria-label="Next image"
        >
          ›
        </button>
      )}

      {counter && <span className="image-modal-counter">{counter}</span>}
    </div>,
    document.body
  )
}
