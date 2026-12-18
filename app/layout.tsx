import './globals.css'
import type { Metadata } from 'next'
import {
  Inter,
  Space_Grotesk,
  JetBrains_Mono,
  Instrument_Serif
} from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })
const serif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif'
})

export const metadata: Metadata = {
  title: 'Vaishak T — Security-first systems engineer',
  description:
    'Backend & security engineer building passwordless auth, AWS infrastructure, AI voice agents and reverse-engineered hardware tools.'
}

export default function RootLayout ({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang='en'
      className={`${inter.variable} ${grotesk.variable} ${mono.variable} ${serif.variable}`}
    >
      <body className='bg-black text-white font-inter relative min-h-screen'>
        {/* Global cinematic background */}
        <div className='fixed inset-0 -z-10 bg-gradient-to-br from-neutral-950 via-black to-neutral-900' />
        {children}
      </body>
    </html>
  )
}
