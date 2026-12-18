'use client'

import { useEffect, useRef } from 'react'

export default function Cursor () {
  const ring = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return
    document.documentElement.classList.add('has-cursor')
    const r = ring.current!, d = dot.current!
    r.style.display = d.style.display = 'block'
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0
    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY
      d.style.transform = `translate(${x}px,${y}px)`
    }
    const loop = () => {
      cx += (x - cx) * 0.16; cy += (y - cy) * 0.16
      r.style.transform = `translate(${cx}px,${cy}px)`
      raf = requestAnimationFrame(loop)
    }
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest('a,button,[data-hover]')
      r.dataset.big = t ? '1' : ''
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div
        ref={ring}
        style={{ display: 'none' }}
        className='pointer-events-none fixed left-0 top-0 z-[120] -ml-[19px] -mt-[19px] h-[38px] w-[38px] rounded-full border border-lime/70 transition-[width,height,margin,background] duration-200 data-[big=1]:-ml-9 data-[big=1]:-mt-9 data-[big=1]:h-[72px] data-[big=1]:w-[72px] data-[big=1]:bg-lime/10'
      />
      <div
        ref={dot}
        style={{ display: 'none' }}
        className='pointer-events-none fixed left-0 top-0 z-[120] -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-lime'
      />
    </>
  )
}
