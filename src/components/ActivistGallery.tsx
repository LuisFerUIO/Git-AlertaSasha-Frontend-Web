import type { CSSProperties, KeyboardEvent, MouseEvent } from 'react'
import { ACTIVIST_GALLERY_ITEMS } from '../data/content'
import type { ActivistGalleryItem, GalleryIconKind } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface ActivistGalleryProps {
  onSelectItem: (item: ActivistGalleryItem) => void
}

function PillarIcon({ kind }: { kind: GalleryIconKind }) {
  if (kind === 'pulse') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    )
  }

  if (kind === 'community') {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  }

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  )
}

export function ActivistGallery({ onSelectItem }: ActivistGalleryProps) {
  const prefersReducedMotion = usePrefersReducedMotion()

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateY = ((x - centerX) / centerX) * 3.5
    const rotateX = -((y - centerY) / centerY) * 3.5

    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)
    card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`
  }

  const handleMouseLeave = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.transform = ''
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>, item: ActivistGalleryItem) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onSelectItem(item)
    }
  }

  return (
    <section className="section" aria-labelledby="titulo-activistas">
      <div
        className="section-header reveal"
        style={{ '--reveal-delay': '80ms' } as CSSProperties}
      >
        <div>
          <p className="section-eyebrow">Para todas las mascotas</p>
          <h2 className="section-title" id="titulo-activistas">
            Acompañando a activistas que cuidan perros y gatos
          </h2>
        </div>
        <p className="section-hint">Haz clic en cualquier fotografía para ampliarla</p>
      </div>

      <div className="gallery-grid">
        {ACTIVIST_GALLERY_ITEMS.map((item) => (
          <article
            key={item.id}
            className="activist-card reveal"
            style={{ '--reveal-delay': `${item.revealDelayMs}ms` } as CSSProperties}
            tabIndex={0}
            role="button"
            aria-label={`Ampliar fotografía: ${item.title}`}
            onClick={() => onSelectItem(item)}
            onKeyDown={(event) => handleKeyDown(event, item)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className="card-media">
              <img src={item.imageSrc} alt={item.imageAlt} loading="lazy" />
              <span className="card-species-tag">{item.speciesTag}</span>
            </div>

            <div className="card-body">
              <div className="card-top">
                <span className="card-icon" aria-hidden="true">
                  <PillarIcon kind={item.icon} />
                </span>
                <h3>{item.title}</h3>
              </div>
              <p>{item.description}</p>
            </div>

            <div className="card-indicator" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  )
}
