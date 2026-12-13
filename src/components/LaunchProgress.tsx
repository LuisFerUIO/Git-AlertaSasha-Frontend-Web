import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { LAUNCH_PROGRESS_TARGET, PROJECT_MILESTONES } from '../data/content'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

export function LaunchProgress() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const cardRef = useRef<HTMLDivElement | null>(null)
  const [percent, setPercent] = useState<number>(
    prefersReducedMotion ? LAUNCH_PROGRESS_TARGET : 0,
  )
  const [barWidth, setBarWidth] = useState<number>(
    prefersReducedMotion ? LAUNCH_PROGRESS_TARGET : 0,
  )

  useEffect(() => {
    const node = cardRef.current
    if (!node || prefersReducedMotion) return

    let frameId = 0
    let started = false

    const startAnimation = () => {
      if (started) return
      started = true

      const duration = 1400
      const startTime = performance.now()

      frameId = window.requestAnimationFrame(() => {
        setBarWidth(LAUNCH_PROGRESS_TARGET)
      })

      const step = (now: number) => {
        const elapsed = now - startTime
        const t = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - t, 3)
        setPercent(Math.round(eased * LAUNCH_PROGRESS_TARGET))
        if (t < 1) {
          frameId = window.requestAnimationFrame(step)
        }
      }

      frameId = window.requestAnimationFrame(step)
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            startAnimation()
            observer.disconnect()
          }
        },
        { threshold: 0.2 },
      )
      observer.observe(node)

      return () => {
        observer.disconnect()
        window.cancelAnimationFrame(frameId)
      }
    }

    startAnimation()
    return () => {
      window.cancelAnimationFrame(frameId)
    }
  }, [prefersReducedMotion])

  const displayPercent = prefersReducedMotion ? LAUNCH_PROGRESS_TARGET : percent
  const displayWidth = prefersReducedMotion ? LAUNCH_PROGRESS_TARGET : barWidth

  return (
    <div
      ref={cardRef}
      className="progress-card reveal"
      style={{ '--reveal-delay': '220ms' } as CSSProperties}
      aria-label="Avance de construcción de la plataforma"
    >
      <div className="progress-header">
        <span>Avance de la primera versión</span>
        <span className="progress-value">{displayPercent}%</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={displayPercent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${displayWidth}%` }} />
      </div>
      <div className="milestones">
        {PROJECT_MILESTONES.map((milestone) => (
          <span
            key={milestone.label}
            className={`milestone ${milestone.status === 'pending' ? '' : milestone.status}`.trim()}
          >
            {milestone.label}
          </span>
        ))}
      </div>
    </div>
  )
}
