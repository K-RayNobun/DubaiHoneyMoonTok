'use client'
import { useEffect, useRef } from 'react'

export default function SableFine() {
  const canvasRef = useRef(null)
  const animRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w, h

    function resize() {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)
    resize()

    const particles = []
    const count = 800
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: Math.random() * 2 + 1,
        size: Math.random() * 1 + 0.5,
        color: Math.random() > 0.5 ? '#d4af37' : '#f0c040',
        life: Math.random(),
        decay: Math.random() * 0.001 + 0.0005
      })
    }

    function loop() {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx + Math.sin(Date.now() * 0.002 + i) * 0.3
        p.y += p.vy
        if (p.y > h) {
          p.y = -5
          p.x = Math.random() * w
        }
        ctx.fillStyle = p.color
        ctx.globalAlpha = 0.6 + Math.sin(Date.now() * 0.005 + i) * 0.3
        ctx.fillRect(p.x, p.y, p.size, p.size)
      }
      ctx.globalAlpha = 1
      animRef.current = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  )
}
