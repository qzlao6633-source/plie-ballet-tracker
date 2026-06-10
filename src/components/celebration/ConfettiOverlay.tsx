import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  color: string
  size: number
  rotation: number
  rotationSpeed: number
  opacity: number
}

const COLORS = ['#E11D48', '#FDE68A', '#D4A030', '#8B5CF6', '#FDA4AF', '#FB7185', '#A78BFA', '#FECDD3']

export default function ConfettiOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = canvas.offsetWidth * window.devicePixelRatio
    canvas.height = canvas.offsetHeight * window.devicePixelRatio
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio)

    const w = canvas.offsetWidth
    const h = canvas.offsetHeight

    const particles: Particle[] = []
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * w,
        y: -20 - Math.random() * h * 0.5,
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 2 + 1.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: Math.random() * 6 + 3,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        opacity: Math.random() * 0.5 + 0.5,
      })
    }

    let frameId: number
    let lastTime = performance.now()

    function animate(now: number) {
      const dt = Math.min((now - lastTime) / 16.67, 2) // delta-time normalized
      lastTime = now

      ctx!.clearRect(0, 0, w, h)

      particles.forEach((p) => {
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.vy += 0.05 * dt // gravity
        p.rotation += p.rotationSpeed * dt
        p.opacity -= 0.002 * dt

        if (p.opacity <= 0) return

        ctx!.save()
        ctx!.translate(p.x, p.y)
        ctx!.rotate((p.rotation * Math.PI) / 180)
        ctx!.fillStyle = p.color
        ctx!.globalAlpha = p.opacity
        ctx!.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6)
        ctx!.restore()
      })

      // Clean up dead particles
      const alive = particles.filter((p) => p.opacity > 0)
      particles.length = 0
      particles.push(...alive)

      if (particles.length > 0) {
        frameId = requestAnimationFrame(animate)
      }
    }

    frameId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(frameId)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ width: '100%', height: '100%' }}
    />
  )
}
