'use client'

import { useEffect, useState } from 'react'

const LINES = [
  '$ init vaishak.dev',
  '[ok] loading modules ........ done',
  '[ok] hardening headers ...... done',
  '[ok] compiling pixels ....... done',
  '→ ready.'
]

/** True once the boot overlay has finished (or was skipped). */
export function useBootDone () {
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (sessionStorage.getItem('booted')) {
      setDone(true)
      return
    }
    const on = () => setDone(true)
    window.addEventListener('boot:done', on)
    return () => window.removeEventListener('boot:done', on)
  }, [])
  return done
}

export default function Boot () {
  const [shown, setShown] = useState(0)
  const [gone, setGone] = useState(false)
  const [skip, setSkip] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('booted')) {
      setSkip(true)
      return
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const step = reduce ? 0 : 200
    let i = 0
    let t: ReturnType<typeof setTimeout>
    const go = () => {
      if (i < LINES.length) {
        i++
        setShown(i)
        t = setTimeout(go, step)
      } else {
        t = setTimeout(() => {
          sessionStorage.setItem('booted', '1')
          setGone(true)
          window.dispatchEvent(new Event('boot:done'))
        }, reduce ? 0 : 350)
      }
    }
    go()
    return () => clearTimeout(t)
  }, [])

  if (skip) return null

  return (
    <div
      className={`fixed inset-0 z-[200] grid place-items-center bg-ink font-mono text-[13px] text-neutral-500 transition-all duration-700 ${
        gone ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-hidden
    >
      <pre className='min-w-[min(420px,86vw)] whitespace-pre-wrap'>
        {LINES.slice(0, shown).map((l, i) => (
          <div key={i} className={l.startsWith('$') || l.startsWith('→') ? 'text-lime' : ''}>
            {l}
          </div>
        ))}
      </pre>
    </div>
  )
}
