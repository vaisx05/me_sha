'use client'

import Link from 'next/link'

export default function Footer () {
  return (
    <footer className='mx-auto mt-28 flex max-w-[1360px] flex-col items-center justify-between gap-6 border-t border-white/10 px-[6vw] py-8 font-mono text-xs text-neutral-500 md:flex-row'>
      <span>© {new Date().getFullYear()} Vaishak T. All rights reserved.</span>
      <div className='flex items-center gap-6'>
        <Link href='/api-guardian' className='transition hover:text-lime'>API Guardian</Link>
        <Link href='/api-guardian/docs' className='transition hover:text-lime'>Docs</Link>
        <a href='https://github.com/vaisx05' target='_blank' rel='noopener noreferrer' className='transition hover:text-lime'>GitHub</a>
      </div>
    </footer>
  )
}
