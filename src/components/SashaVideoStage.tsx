import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent } from 'react'
import sashaVideoSrc from '../assets/video/sasha.mp4'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function SashaVideoStage() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const frameRef = useRef<HTMLDivElement | null>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  const [isPaused, setIsPaused] = useState<boolean>(prefersReducedMotion)
  const [isMuted, setIsMuted] = useState<boolean>(true)
  const [progressPct, setProgressPct] = useState<number>(0)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (prefersReducedMotion) {
      video.pause()
      return
    }

    void video.play().catch(() => {
      setIsPaused(true)
    })
  }, [prefersReducedMotion])

  const handleTogglePlay = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      void video.play().catch(() => {})
    } else {
      video.pause()
    }
  }

  const handleToggleMute = () => {
    const video = videoRef.current
    if (!video) return

    const nextMuted = !video.muted
    video.muted = nextMuted
    setIsMuted(nextMuted)

    if (!nextMuted && video.paused) {
      void video.play().catch(() => {})
    }
  }

  const handleTimeUpdate = () => {
    const video = videoRef.current
    if (!video || !video.duration) return
    const pct = Math.min((video.currentTime / video.duration) * 100, 100)
    setProgressPct(pct)
  }

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return
    const frame = frameRef.current
    if (!frame) return

    const rect = frame.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    frame.style.transform = `perspective(1000px) rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg) translateY(-3px)`
  }

  const handleMouseLeave = () => {
    if (frameRef.current) {
      frameRef.current.style.transform = ''
    }
  }

  return (
    <div
      className="video-centerpiece reveal"
      style={{ '--reveal-delay': '140ms' } as CSSProperties}
    >
      <div className="video-aura" aria-hidden="true" />

      <div
        className="video-frame"
        ref={frameRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="video-top-badge">
          <span className="status-dot" aria-hidden="true" />
          <span>Sasha &middot; Imagen del proyecto</span>
        </div>

        <video
          ref={videoRef}
          src={sashaVideoSrc}
          autoPlay={!prefersReducedMotion}
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          aria-label="Animación oficial de Sasha, imagen del proyecto Alerta Sasha"
          onPlay={() => setIsPaused(false)}
          onPause={() => setIsPaused(true)}
          onTimeUpdate={handleTimeUpdate}
        />

        <div className="video-scrim" aria-hidden="true" />

        <div className="video-hud">
          <div className="video-controls-row">
            <button
              type="button"
              className="video-btn"
              onClick={handleTogglePlay}
              aria-label={isPaused ? 'Reproducir video' : 'Pausar video'}
            >
              {isPaused ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 4.8v14.4a1 1 0 0 0 1.52.85l11.2-7.2a1 1 0 0 0 0-1.7L8.52 3.95A1 1 0 0 0 7 4.8Z" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="4" width="4" height="16" rx="1.2" />
                  <rect x="14" y="4" width="4" height="16" rx="1.2" />
                </svg>
              )}
              <span>{isPaused ? 'Reproducir' : 'Pausar'}</span>
            </button>

            <button
              type="button"
              className="video-btn video-btn-accent"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Activar sonido del video' : 'Silenciar video'}
              aria-pressed={!isMuted}
            >
              {isMuted ? (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                  <line x1="22" y1="9" x2="16" y2="15" />
                  <line x1="16" y1="9" x2="22" y2="15" />
                </svg>
              ) : (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </svg>
              )}
              <span>{isMuted ? 'Activar sonido' : 'Silenciar'}</span>
            </button>
          </div>

          <div className="video-timeline" aria-hidden="true">
            <div
              className="video-timeline-fill"
              style={{ width: `${progressPct.toFixed(1)}%` }}
            />
          </div>
        </div>
      </div>

      <p className="video-caption">
        Inspirada en Sasha para acompañar la labor de quienes defienden el bienestar animal.
      </p>
    </div>
  )
}
