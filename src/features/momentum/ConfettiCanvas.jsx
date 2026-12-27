import React, { useEffect, useRef } from 'react'

const PALETTE = ['#60a5fa', '#34d399', '#fbbf24', '#f87171', '#f4f4f5']

export default function ConfettiCanvas({ burst, reducedMotion = false }) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const rafRef = useRef(0)

  useEffect(() => {
    if (!burst || reducedMotion) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()

    const count = burst.intensity === 'big' ? 95 : burst.intensity === 'medium' ? 52 : 26
    const originX = window.innerWidth * 0.5
    const originY = burst.intensity === 'big' ? window.innerHeight * 0.34 : window.innerHeight * 0.24

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.random() * Math.PI * 1.15) - Math.PI * 1.075
      const speed = 5 + Math.random() * (burst.intensity === 'big' ? 13 : 9)
      particlesRef.current.push({
        x: originX + (Math.random() - 0.5) * 90,
        y: originY,
        vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1) * 0.85,
        vy: -Math.abs(Math.sin(angle)) * speed - Math.random() * 2,
        w: 5 + Math.random() * 6,
        h: 3 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.26,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: 1,
      })
    }

    const step = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const next = []
      for (const p of particlesRef.current) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.36
        p.vx *= 0.988
        p.rot += p.vrot
        p.alpha -= 0.012
        if (p.alpha > 0.02 && p.y < canvas.height + 24) {
          ctx.save()
          ctx.globalAlpha = Math.max(0, p.alpha)
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rot)
          ctx.fillStyle = p.color
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
          ctx.restore()
          next.push(p)
        }
      }
      particlesRef.current = next
      if (next.length > 0) {
        rafRef.current = window.requestAnimationFrame(step)
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        rafRef.current = 0
      }
    }

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(step)
    }

    return undefined
  }, [burst, reducedMotion])

  useEffect(() => () => {
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
  }, [])

  if (reducedMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[90] pointer-events-none no-print"
    />
  )
}
