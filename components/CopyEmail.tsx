'use client'

import { useState } from 'react'

export default function CopyEmail ({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <>
      <a
        href={`mailto:${email}`}
        onClick={async e => {
          e.preventDefault()
          try { await navigator.clipboard.writeText(email) } catch {}
          setCopied(true)
          setTimeout(() => setCopied(false), 1800)
          setTimeout(() => { window.location.href = `mailto:${email}` }, 350)
        }}
        className='inline-flex items-center gap-4 rounded-full border border-white/10 px-6 py-4 font-mono text-[clamp(15px,2.4vw,30px)] transition hover:border-lime hover:bg-lime/5 md:px-10 md:py-6'
      >
        {email}
        <span>⧉</span>
      </a>
      <div
        className={`fixed bottom-8 left-1/2 z-[150] -translate-x-1/2 rounded-full bg-lime px-6 py-3 font-mono text-[13px] text-black transition-transform duration-500 ${
          copied ? 'translate-y-0' : 'translate-y-32'
        }`}
      >
        Email copied ✓
      </div>
    </>
  )
}
