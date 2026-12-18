'use client'

import { useEffect, useState } from 'react'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
]

export function goTo (id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element, o?: object) => void } }).__lenis
  if (lenis) lenis.scrollTo(el, { offset: -10 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

function Clock () {
  const [t, setT] = useState('')
  useEffect(() => {
    const f = () =>
      setT(new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata' }))
    f()
    const i = setInterval(f, 1000)
    return () => clearInterval(i)
  }, [])
  return (
    <div className='fixed right-8 top-7 z-[80] hidden text-right font-mono text-xs text-neutral-500 md:block'>
      <span
        className='mr-2 inline-block h-[7px] w-[7px] rounded-full bg-lime shadow-[0_0_12px_#c6ff3d]'
        style={{ animation: 'pulse-dot 2s infinite' }}
      />
      <b className='font-medium'>{t || '--:--:--'}</b> IST · Chennai
    </div>
  )
}

export default function Nav () {
  const [active, setActive] = useState('')

  useEffect(() => {
    const on = () => {
      let cur = ''
      for (const l of LINKS) {
        const el = document.getElementById(l.id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = l.id
      }
      setActive(cur)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <>
      <a
        href='#hero'
        onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
        className='fixed left-8 top-6 z-[80] hidden text-lg font-bold tracking-tight md:block'
      >
        vaishak<span className='text-lime'>.</span>t
      </a>

      <nav className='fixed left-1/2 top-4 z-[80] flex max-w-[94vw] -translate-x-1/2 gap-1 overflow-x-auto rounded-full border border-white/10 bg-panel/70 p-1.5 backdrop-blur-xl md:top-[18px]'>
        {LINKS.map(l => (
          <a
            key={l.id}
            href={`#${l.id}`}
            onClick={e => { e.preventDefault(); goTo(l.id) }}
            className={`rounded-full px-3 py-2 font-mono text-[11px] transition md:px-[14px] md:text-xs ${
              active === l.id ? 'bg-lime text-black' : 'text-neutral-500 hover:text-white'
            }`}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <Clock />
    </>
  )
}
