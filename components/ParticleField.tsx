'use client'

import { useEffect, useRef } from 'react'

type P = { x: number; y: number; vx: number; vy: number; r: number }

export default function ParticleField () {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const cv = ref.current!
    const ctx = cv.getContext('2d')!
    const host = cv.parentElement!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, pts: P[] = [], raf = 0, vis = true
    const mouse = { x: -999, y: -999 }

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = host.getBoundingClientRect()
      W = r.width; H = r.height
      cv.width = W * dpr; cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(130, Math.floor((W * H) / 12000))
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6
      }))
    }
    const mv = (e: MouseEvent) => {
      const r = cv.getBoundingClientRect()
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top
    }
    const lv = () => { mouse.x = mouse.y = -999 }

    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!vis) return
      ctx.clearRect(0, 0, W, H)
      if (mouse.x > 0) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 280)
        g.addColorStop(0, 'rgba(198,255,61,.10)'); g.addColorStop(1, 'transparent')
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
      }
      for (const p of pts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy)
        if (d < 140) { p.vx += (dx / d) * 0.06; p.vy += (dy / d) * 0.06 }
        p.vx *= 0.985; p.vy *= 0.985
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > W) p.vx *= -1
        if (p.y < 0 || p.y > H) p.vy *= -1
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283)
        ctx.fillStyle = 'rgba(236,239,233,.7)'; ctx.fill()
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < 130) {
            const near = Math.hypot((a.x + b.x) / 2 - mouse.x, (a.y + b.y) / 2 - mouse.y) < 170
            ctx.strokeStyle = near ? `rgba(198,255,61,${0.5 * (1 - d / 130)})` : `rgba(255,255,255,${0.12 * (1 - d / 130)})`
            ctx.lineWidth = near ? 1 : 0.6
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }
    }

    size()
    window.addEventListener('resize', size)
    host.addEventListener('mousemove', mv)
    host.addEventListener('mouseleave', lv)
    const io = new IntersectionObserver(e => { vis = e[0].isIntersecting })
    io.observe(cv)
    if (!reduce) frame()
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', size)
      host.removeEventListener('mousemove', mv)
      host.removeEventListener('mouseleave', lv)
    }
  }, [])

  return <canvas ref={ref} className='absolute inset-0 z-0 h-full w-full' />
}
