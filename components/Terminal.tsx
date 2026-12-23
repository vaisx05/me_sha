'use client'

import { useEffect, useRef, useState } from 'react'

const P = (cmd: string) => (
  <>
    <span className='text-lime'>vaishak@lemonpeak</span>:<span className='text-[#9d86ff]'>~</span>$ {cmd}
  </>
)

// each step: prompt command, then its output
const STEPS: { cmd: string; out: string }[] = [
  { cmd: 'whoami', out: 'Vaishak T — backend & security engineer' },
  { cmd: 'cat focus.txt', out: 'passwordless auth · AWS infrastructure · AI voice agents\nBLE reverse engineering · computer vision' },
  { cmd: 'ls products/', out: 'KratosID/  Mukham/  ANPR-OCR/  OpenBuds/  IronRaven/  API-Guardian/' },
  { cmd: 'status', out: 'open to interesting problems' }
]

export default function Terminal () {
  const host = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0) // completed steps
  const [typed, setTyped] = useState(0) // chars of current output revealed
  const [go, setGo] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setGo(true); io.disconnect() }
    }, { threshold: 0.3 })
    if (host.current) io.observe(host.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!go || step >= STEPS.length) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const out = STEPS[step].out
    if (typed >= out.length) {
      const t = setTimeout(() => { setStep(s => s + 1); setTyped(0) }, reduce ? 0 : 280)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setTyped(reduce ? out.length : typed + 2), 14)
    return () => clearTimeout(t)
  }, [go, step, typed])

  return (
    <div ref={host} className='overflow-hidden rounded-[20px] border border-white/10 bg-[#0a0c0f] font-mono text-[13.5px]'>
      <div className='flex gap-[7px] border-b border-white/10 px-[18px] py-3.5'>
        <i className='h-[11px] w-[11px] rounded-full bg-[#ff5f57]' />
        <i className='h-[11px] w-[11px] rounded-full bg-[#febc2e]' />
        <i className='h-[11px] w-[11px] rounded-full bg-[#28c840]' />
      </div>
      <div className='min-h-[320px] whitespace-pre-wrap p-6 leading-[1.75] text-neutral-400'>
        {STEPS.map((s, i) => {
          if (i > step) return null
          const done = i < step
          const out = done ? s.out : s.out.slice(0, typed)
          return (
            <div key={s.cmd} className='mb-3'>
              <div>{P(s.cmd)}</div>
              <div className='text-[#ecefe9]'>
                {out}
                {!done && <span className='ml-0.5 inline-block h-[1.1em] w-2 translate-y-[3px] animate-pulse bg-lime' />}
              </div>
            </div>
          )
        })}
        {go && step >= STEPS.length && <span className='inline-block h-[1.1em] w-2 translate-y-[3px] animate-pulse bg-lime' />}
      </div>
    </div>
  )
}
