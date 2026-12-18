'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import ParticleField from '../components/ParticleField'
import Magnetic from '../components/Magnetic'
import { useBootDone } from '../components/Boot'
import { goTo } from '../components/Nav'

const TAGS = ['Auth security', 'FIDO2', 'AWS', 'BLE', 'AI agents']
const ROLES = ['passwordless auth', 'AWS infrastructure', 'AI voice agents', 'BLE tooling', 'secure APIs']
const CHARS = '!<>-_\\/[]{}—=+*^?#01'

function Tag ({ text }: { text: string }) {
  const [t, setT] = useState(text)
  const scramble = () => {
    let f = 0
    const iv = setInterval(() => {
      setT(
        text.split('').map((ch, i) => (i < f / 2 ? ch : ch === ' ' ? ' ' : CHARS[(Math.random() * CHARS.length) | 0])).join('')
      )
      if (++f > text.length * 2) { clearInterval(iv); setT(text) }
    }, 28)
  }
  return (
    <span
      onMouseEnter={scramble}
      data-hover
      className='rounded-full border border-white/10 bg-white/[.03] px-3.5 py-[7px] font-mono text-xs text-neutral-400'
    >
      {t}
    </span>
  )
}

function RotatingRole () {
  const [txt, setTxt] = useState('')
  useEffect(() => {
    let w = 0, c = 0, del = false
    let t: ReturnType<typeof setTimeout>
    const tick = () => {
      const full = ROLES[w]
      setTxt(full.slice(0, c))
      if (!del && c === full.length) { del = true; t = setTimeout(tick, 1500); return }
      if (del && c === 0) { del = false; w = (w + 1) % ROLES.length }
      c += del ? -1 : 1
      t = setTimeout(tick, del ? 35 : 70)
    }
    tick()
    return () => clearTimeout(t)
  }, [])
  return (
    <span className='font-mono text-[.85em] text-lime'>
      {txt}<span className='animate-pulse'>▌</span>
    </span>
  )
}

const line = (delay: number, ready: boolean) => ({
  initial: { y: '110%' },
  animate: ready ? { y: 0 } : { y: '110%' },
  transition: { duration: 1.1, ease: [0.2, 0.9, 0.2, 1] as const, delay }
})

export default function Hero () {
  const ready = useBootDone()

  return (
    <section
      id='hero'
      className='relative flex min-h-screen flex-col justify-center overflow-hidden px-[6vw] pb-24 pt-32'
    >
      <ParticleField />

      <div className='pointer-events-none relative z-10 mx-auto w-full max-w-[1360px]'>
        <div className='pointer-events-auto mb-9 flex flex-wrap gap-2.5'>
          {TAGS.map(t => <Tag key={t} text={t} />)}
        </div>

        <h1 className='display font-grotesk text-[clamp(46px,9.4vw,148px)] font-semibold leading-[.92] tracking-[-0.055em]'>
          <span className='block overflow-hidden pb-[.06em]'>
            <motion.span className='inline-block' {...line(0, ready)}>Designing</motion.span>
          </span>
          <span className='block overflow-hidden pb-[.06em]'>
            <motion.span className='inline-block' {...line(0.12, ready)}><em>security-first</em></motion.span>
          </span>
          <span className='block overflow-hidden pb-[.06em]'>
            <motion.span className='inline-block' {...line(0.24, ready)}>systems that scale.</motion.span>
          </span>
        </h1>

        <p className='mt-9 max-w-[580px] text-[clamp(16px,1.5vw,20px)] text-neutral-400'>
          I&apos;m <b className='font-medium text-white'>Vaishak T</b> — a backend &amp; security engineer building{' '}
          <RotatingRole /> that hold up in the real world.
        </p>

        <div className='pointer-events-auto mt-11 flex flex-wrap gap-3.5'>
          <Magnetic>
            <a
              href='#work'
              onClick={e => { e.preventDefault(); goTo('work') }}
              className='inline-flex items-center gap-2.5 rounded-full border border-lime bg-lime px-6 py-4 text-[15px] font-medium text-black transition hover:border-white hover:bg-white'
            >
              See the work ↓
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href='#contact'
              onClick={e => { e.preventDefault(); goTo('contact') }}
              className='inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[.03] px-6 py-4 text-[15px] font-medium transition hover:border-lime'
            >
              Let&apos;s talk ↗
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href='https://github.com/vaisx05'
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[.03] px-6 py-4 text-[15px] font-medium transition hover:border-lime'
            >
              GitHub ↗
            </a>
          </Magnetic>
        </div>
      </div>

      <div className='absolute bottom-8 left-[6vw] z-10 hidden items-center gap-3 font-mono text-[11px] tracking-widest text-neutral-500 md:flex'>
        <i className='block h-[42px] w-px bg-gradient-to-b from-lime to-transparent' style={{ animation: 'drip 2s infinite' }} />
        SCROLL
      </div>
    </section>
  )
}
