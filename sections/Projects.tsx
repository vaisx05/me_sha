'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from '../animations/Reveal'

type Project = {
  title: string
  kind: string
  problem: string
  decision: string
  outcome: string[]
  tech: string[]
  links?: { label: string; href: string }[]
}

const projects: Project[] = [
  {
    title: 'IronRaven',
    kind: 'Post-quantum cryptography (in progress)',
    problem:
      'Email servers can read everything they store, and today\'s encryption will not survive a quantum computer. I wanted mail between my own users to stay private even from the server.',
    decision:
      'Building a mail server, web mail and apps in Rust where encryption happens on the client and never on the server: hybrid X25519 + ML-KEM-768 key exchange, Ed25519 + ML-DSA-65 signatures and ChaCha20-Poly1305 for message bodies. Login uses a password, and only a derived key reaches the server. SMTP is hand-written on raw tokio sockets, with one Rust core shared by every client.',
    outcome: [
      'End-to-end encrypted and signed mail between users, with tampered or forged messages rejected',
      'Organisations, roles, sessions and rate limits, with PostgreSQL storage and private keys sealed under the user\'s password (Argon2id)',
      'Web mail (read, send, reply, forward, bin, sender blocking) and a web admin, in Leptos compiled to WebAssembly',
      'Mail sent from a real domain reaches Gmail with SPF, DKIM and DMARC passing',
      'Still open: receiving from outside, backups, the Flutter desktop and Android apps, fuzzing and an outside crypto review. The crypto libraries are unaudited, so it is a learning system until reviewed'
    ],
    tech: ['Rust', 'tokio', 'ML-KEM', 'ML-DSA', 'X25519', 'Ed25519', 'Argon2id', 'PostgreSQL', 'Docker', 'Leptos', 'WebAssembly', 'Flutter', 'Amazon SES']
  },
  {
    title: 'Face Engine',
    kind: 'Computer vision',
    problem:
      'Recognition services tend to mix detection, matching and storage, which makes accuracy hard to verify and unknown faces hard to handle.',
    decision:
      'Built a face detection and open-set recognition service: SCRFD detection, 5-point alignment and AdaFace embeddings exported to ONNX, matched against quality-weighted identity centroids in pgvector.',
    outcome: [
      'Live webcam demo that handles multiple faces per frame and separates known from unknown identities',
      'Embeddings verified numerically against the reference implementation',
      'Runs on CPU, consumer GPU and A100 servers, with SHA256-verified model downloads and one-command server setup',
      'Identity store with consent tracking and an audit log'
    ],
    tech: ['Python', 'ONNX Runtime', 'SCRFD', 'AdaFace', 'PostgreSQL', 'pgvector', 'TypeScript', 'Docker Compose']
  },
  {
    title: 'Sentinel-Voice',
    kind: 'Real-time speech',
    problem:
      "Two people who don't share a language can't easily talk through one phone without passing it back and forth or juggling apps.",
    decision:
      'Built an Android push-to-talk translator for two people on one phone. Speech is transcribed, translated and spoken back in the other language, streamed over gRPC through a Go gateway that chains separate ASR, NMT and TTS services.',
    outcome: [
      'Per-turn latency metrics returned by the gateway',
      'Reconnects to restarted services within seconds',
      'Fixed quiet-microphone input by lifting the signal before VAD',
      'Stopped translation repetition loops on long input'
    ],
    tech: ['Go', 'gRPC', 'Python', 'Kotlin', 'Jetpack Compose', 'Docker']
  },
  {
    title: 'OpenBuds',
    kind: 'Protocol reverse-engineering',
    problem:
      'OnePlus Buds 4 have no official support on macOS, Windows or Linux, so ANC and battery can only be controlled from a phone.',
    decision:
      'Reverse-engineered the undocumented BLE protocol. Found that mode bytes differ from a public reference, validated on hardware against the official app, then built a Swift prototype, a Rust CLI and a Tauri tray app.',
    outcome: [
      'Switches Off, ANC and Transparency, verified against the physical buds',
      'Decodes live left / right / case battery from BLE pushes, and confirmed it only arrives while a phone is also connected',
      'Auto-reconnect and mode sync with changes made on the buds'
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/vaisx05/openbuds' }],
    tech: ['Rust', 'btleplug', 'Tauri', 'React', 'TypeScript', 'Swift', 'BLE']
  },
  {
    title: 'ANPR-OCR',
    kind: 'Computer vision',
    problem:
      'A commercial licence-plate SDK was the only option for Middle East plate formats, and generic open-source models misread them.',
    decision:
      'Fine-tuned an open-source ANPR engine (YOLOv9 plate detector and CCT OCR) for Middle East plates, with pipeline controls aimed at accuracy.',
    outcome: [
      'Bounding-box crop margin, CLAHE contrast enhancement and syntax-mask disambiguation of look-alike characters (0/O, 1/I, 8/B)',
      'Faster video inference on ONNX Runtime',
      'CI with Ruff, Pylint and mypy, plus docs and a test dataset'
    ],
    tech: ['Python', 'ONNX Runtime', 'OpenCV', 'YOLOv9', 'CCT OCR', 'GitHub Actions']
  },
  {
    title: 'MeetingBot',
    kind: 'AI agents',
    problem:
      "Sales and customer-success teams can't tell how a client felt during a call without watching the whole recording.",
    decision:
      'Built a bot that joins Google Meet, Zoom and Teams from a link, records audio and logs who is speaking, then transcribes with Deepgram and scores each participant with an LLM.',
    outcome: [
      'Speaker labels mapped to real participant names by matching speaking windows against scraped speaker timeframes',
      'Per-participant sentiment and comfort scores',
      'Next.js dashboard with live bot status and per-session analytics'
    ],
    tech: ['FastAPI', 'Next.js', 'Playwright', 'Puppeteer', 'Docker', 'Deepgram', 'OpenAI', 'Supabase', 'AWS S3']
  },
  {
    title: 'API Guardian',
    kind: 'API security',
    problem:
      'Client applications were directly consuming third-party APIs, exposing keys, making rate limits unenforceable, and offering no visibility into abuse or failures.',
    decision:
      'Designed a dedicated API gateway layer between clients and external APIs, enforcing authentication, rate limits, key isolation, and structured logging at the edge.',
    outcome: [
      'API keys fully isolated from client-side exposure',
      'Abuse and traffic spikes controlled at the gateway',
      'Clear observability into usage and failure patterns',
      'Deployable as self-hosted Docker or VPS-based system'
    ],
    links: [{ label: 'Case study', href: '/api-guardian' }],
    tech: ['Docker', 'Reverse Proxy', 'Nginx', 'API Security', 'Rate Limiting', 'Auth Middleware']
  },
  {
    title: 'blockvault',
    kind: 'Cryptography',
    problem: 'Public blockchain transparency conflicts with user privacy for sensitive transactions.',
    decision: 'Implemented zero-knowledge proofs to validate transactions without exposing sensitive data on-chain.',
    outcome: [
      'Transaction privacy preserved on Ethereum testnet',
      'Proof-based validation without revealing state',
      'Hands-on exploration of ZKP performance trade-offs'
    ],
    tech: ['Flutter', 'Node.js', 'Solidity', 'Ethereum', 'ZKP']
  },
  {
    title: 'GPS College Bus Tracking System',
    kind: 'IoT + mobile',
    problem: 'Students lacked reliable visibility into bus arrival times, causing delays and safety concerns.',
    decision: 'Built a real-time GPS tracking system with QR-based access verification and live updates.',
    outcome: ['Reduced student wait times', 'Improved real-time communication', 'Reliable tracking under real-world conditions'],
    tech: ['Flutter', 'MapBox', 'Firebase', 'Arduino', 'GPS']
  }
]

function Row ({ p, i, open, onToggle }: { p: Project; i: number; open: boolean; onToggle: () => void }) {
  return (
    <Reveal delay={Math.min(i * 0.04, 0.2)}>
      <div
        onMouseMove={e => {
          const r = e.currentTarget.getBoundingClientRect()
          e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
          e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
        }}
        className={`group relative overflow-hidden rounded-[20px] border bg-panel transition-colors duration-300 ${
          open ? 'border-lime/40' : 'border-white/10 hover:border-lime/30'
        }`}
      >
        <div
          className='pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100'
          style={{ background: 'radial-gradient(480px circle at var(--mx,50%) var(--my,0%), rgba(198,255,61,.10), transparent 45%)' }}
        />
        <button
          onClick={onToggle}
          aria-expanded={open}
          className='relative flex w-full items-center gap-5 p-6 text-left md:gap-8 md:p-8'
        >
          <span className='w-8 font-mono text-xs text-neutral-500 md:w-10'>{String(i + 1).padStart(2, '0')}</span>
          <span className='flex-1'>
            <span className='block font-mono text-[11px] uppercase tracking-widest text-neutral-500'>{p.kind}</span>
            <span className='mt-1 block font-grotesk text-[clamp(24px,3.4vw,46px)] font-semibold leading-none tracking-[-0.04em]'>
              {p.title}
            </span>
          </span>
          <span className='hidden max-w-[260px] flex-wrap justify-end gap-1.5 lg:flex'>
            {p.tech.slice(0, 3).map(t => (
              <span key={t} className='rounded-lg bg-white/5 px-2.5 py-1 font-mono text-[11px] text-neutral-300'>{t}</span>
            ))}
          </span>
          <span
            className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border text-xl transition-all duration-300 ${
              open ? 'rotate-45 border-lime bg-lime text-black' : 'border-white/10'
            }`}
          >
            +
          </span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key='body'
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              className='relative overflow-hidden'
            >
              <div className='grid gap-8 px-6 pb-8 md:grid-cols-[1fr_1fr] md:gap-12 md:px-8 md:pb-10 md:pl-[88px]'>
                <div className='space-y-6'>
                  <div>
                    <div className='mb-2 font-mono text-[11px] uppercase tracking-widest text-lime'>Problem</div>
                    <p className='text-neutral-400'>{p.problem}</p>
                  </div>
                  <div>
                    <div className='mb-2 font-mono text-[11px] uppercase tracking-widest text-lime'>Decision</div>
                    <p className='text-neutral-400'>{p.decision}</p>
                  </div>
                </div>
                <div>
                  <div className='mb-2 font-mono text-[11px] uppercase tracking-widest text-lime'>Outcome</div>
                  <ul className='space-y-2.5'>
                    {p.outcome.map((o, k) => (
                      <li key={k} className='relative pl-5 text-neutral-400'>
                        <span className='absolute left-0 font-mono text-lime'>→</span>
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className='flex flex-wrap items-center gap-2 md:col-span-2'>
                  {p.tech.map(t => (
                    <span key={t} className='rounded-lg bg-white/5 px-3 py-1.5 font-mono text-[11.5px] text-neutral-300'>{t}</span>
                  ))}
                  {p.links?.map(l => (
                    <a
                      key={l.href}
                      href={l.href}
                      {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className='ml-auto rounded-full border border-lime px-5 py-2.5 text-sm font-medium text-lime transition hover:bg-lime hover:text-black'
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  )
}

export default function Projects () {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id='work' className='mx-auto max-w-[1360px] px-[6vw] py-24 md:py-36'>
      <Reveal><div className='eyebrow mb-5'>01 — Selected work</div></Reveal>
      <Reveal>
        <h2 className='display max-w-[16ch] font-grotesk text-[clamp(38px,6vw,84px)] font-semibold leading-[.98] tracking-[-0.04em]'>
          Things I built because they <em>needed</em> to exist.
        </h2>
      </Reveal>

      <div className='mt-14 space-y-4 md:mt-[70px]'>
        {projects.map((p, i) => (
          <Row key={p.title} p={p} i={i} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
        ))}
      </div>
    </section>
  )
}
