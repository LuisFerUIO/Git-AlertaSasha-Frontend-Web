import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

function ecgSample(t: number): number {
  const cycle = ((t % 1) + 1) % 1
  if (cycle > 0.12 && cycle < 0.18) {
    return -Math.sin(((cycle - 0.12) / 0.06) * Math.PI) * 5
  }
  if (cycle >= 0.22 && cycle < 0.25) {
    return Math.sin(((cycle - 0.22) / 0.03) * Math.PI) * 7
  }
  if (cycle >= 0.25 && cycle < 0.29) {
    return -Math.sin(((cycle - 0.25) / 0.04) * Math.PI) * 32
  }
  if (cycle >= 0.29 && cycle < 0.33) {
    return Math.sin(((cycle - 0.29) / 0.04) * Math.PI) * 14
  }
  if (cycle >= 0.42 && cycle < 0.54) {
    return -Math.sin(((cycle - 0.42) / 0.12) * Math.PI) * 9
  }
  return 0
}

export function PulseCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || prefersReducedMotion) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let offset = 0
    let frameId = 0

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      const baselineY = Math.min(height * 0.22, 195)
      const wavelength = 420

      ctx.beginPath()
      for (let x = 0; x <= width; x += 3) {
        const t = (x + offset) / wavelength
        const y = baselineY + ecgSample(t)
        if (x === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }

      const grad = ctx.createLinearGradient(0, 0, width, 0)
      grad.addColorStop(0, 'rgba(20, 184, 166, 0)')
      grad.addColorStop(0.25, 'rgba(20, 184, 166, 0.18)')
      grad.addColorStop(0.65, 'rgba(3, 105, 161, 0.16)')
      grad.addColorStop(1, 'rgba(20, 184, 166, 0)')

      ctx.strokeStyle = grad
      ctx.lineWidth = 1.6
      ctx.stroke()

      const headX = ((offset * 1.4) % (width + 120)) - 60
      if (headX >= 0 && headX <= width) {
        const headY = baselineY + ecgSample((headX + offset) / wavelength)
        ctx.beginPath()
        ctx.arc(headX, headY, 3.2, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(20, 184, 166, 0.55)'
        ctx.fill()

        ctx.beginPath()
        ctx.arc(headX, headY, 9, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(20, 184, 166, 0.12)'
        ctx.fill()
      }

      offset += 0.9
      frameId = window.requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    frameId = window.requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('resize', resize)
      window.cancelAnimationFrame(frameId)
    }
  }, [prefersReducedMotion])

  return <canvas id="pulse-canvas" ref={canvasRef} aria-hidden="true" />
}
