'use client'

import { ReactNode, useRef } from 'react'

/** Wrap a button/link so it leans toward the cursor. */
export default function Magnetic ({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      className={`inline-block transition-transform duration-200 ease-out ${className}`}
      onMouseMove={e => {
        const el = ref.current!, r = el.getBoundingClientRect()
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`
      }}
      onMouseLeave={() => { if (ref.current) ref.current.style.transform = '' }}
    >
      {children}
    </div>
  )
}
