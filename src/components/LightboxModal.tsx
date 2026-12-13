import { useEffect, useRef } from 'react'
import type { ActivistGalleryItem } from '../data/content'

interface LightboxModalProps {
  item: ActivistGalleryItem | null
  onClose: () => void
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!item) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="lightbox is-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <div className="lightbox-backdrop" onClick={onClose} />
      <div className="lightbox-dialog">
        <button
          ref={closeButtonRef}
          type="button"
          className="lightbox-close"
          onClick={onClose}
          aria-label="Cerrar imagen"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <img src={item.imageSrc} alt={item.imageAlt} />
        <div className="lightbox-caption">
          <span className="lightbox-tag">{item.title}</span>
          <p id="lightbox-title">{item.lightboxTitle}</p>
        </div>
      </div>
    </div>
  )
}
