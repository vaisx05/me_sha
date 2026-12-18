'use client'

import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Reveal from '../animations/Reveal'

const jobs = [
  {
    when: 'NOW',
    where: 'Chennai, India',
    role: 'Backend & Security Engineer',
    org: 'Lemonpeak Technologies',
    points: [
      <>Primary builder of <b>KratosID (Quantanex)</b>, a passwordless authentication platform built on <b>FIDO2 / WebAuthn</b>, biometric face verification with <b>AWS Rekognition</b>, device-health attestation and trust scoring.</>,
      <>Own the infrastructure behind it on <b>AWS</b> (EC2, RDS Proxy, ElastiCache, SSM) and <b>Cloudflare</b> (WAF, Turnstile, Pages), and ship the <b>Flutter</b> mobile app with mock-GPS detection and native platform channels.</>,
      <>Run <b>security audits and hardening</b>: org-boundary authorization, enumeration / IDOR fixes, rate limiting, field-level encryption and read/write database separation.</>,
      <>Designed the architecture and auth flows as sequence diagrams, and plan sprints with the team in Jira.</>,
      <>Also working on <b>ANPR-OCR</b> (Middle East plate recognition) and <b>Mukham</b>.</>
    ],
    chips: ['KratosID', 'Mukham', 'ANPR', 'AWS', 'FIDO2', 'Flutter']
  },
  {
    when: 'ALWAYS ON',
    where: 'Side quests',
    role: 'Reverse engineering & independent builds',
    org: 'Self-directed',
    points: [
      <>Reverse engineer undocumented protocols (<b>OpenBuds</b> BLE, SDR experiments) and build AI, voice and computer-vision tools in my own time.</>,
      <>Hands-on <b>CTF</b> work — web exploitation, forensics, OSINT and reverse engineering — with Burp Suite, Nmap and Wireshark.</>
    ],
    chips: ['BLE', 'SDR', 'CTF', 'Rust', 'Python']
  }
]

export default function Experience () {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 24 })

  return (
    <section id='experience' className='mx-auto max-w-[1360px] px-[6vw] py-24 md:py-36'>
      <Reveal><div className='eyebrow mb-5'>02 — Experience</div></Reveal>
      <Reveal>
        <h2 className='display max-w-[16ch] font-grotesk text-[clamp(38px,6vw,84px)] font-semibold leading-[.98] tracking-[-0.04em]'>
          Shipping in <em>production</em>, not just in repos.
        </h2>
      </Reveal>

      <div ref={ref} className='relative mt-14 pl-9 md:mt-20 md:pl-[46px]'>
        <div className='absolute bottom-0 left-[5px] top-0 w-px bg-white/10 md:left-2.5'>
          <motion.i
            style={{ scaleY }}
            className='absolute left-0 top-0 block h-full w-px origin-top bg-gradient-to-b from-lime to-violet shadow-[0_0_14px_#c6ff3d]'
          />
        </div>

        {jobs.map(j => (
          <Reveal key={j.role}>
            <div className='relative grid gap-3 pb-16 md:grid-cols-[200px_1fr] md:gap-10'>
              <span className='absolute -left-[34px] top-2 h-[11px] w-[11px] rounded-full bg-lime shadow-[0_0_18px_#c6ff3d] md:-left-[42px]' />
              <div className='pt-1.5 font-mono text-xs text-neutral-500'>
                {j.when}<br />{j.where}
              </div>
              <div>
                <h3 className='font-grotesk text-[clamp(24px,2.6vw,36px)] font-semibold tracking-[-0.03em]'>
                  {j.role} · <span className='serif-em'>{j.org}</span>
                </h3>
                <ul className='mt-5 grid max-w-[68ch] gap-3'>
                  {j.points.map((p, i) => (
                    <li key={i} className='relative pl-5 text-neutral-400 [&_b]:font-medium [&_b]:text-white'>
                      <span className='absolute left-0 font-mono text-lime'>→</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className='mt-5 flex flex-wrap gap-2.5'>
                  {j.chips.map(c => (
                    <span key={c} className='rounded-lg bg-white/5 px-3 py-1.5 font-mono text-[11.5px] text-neutral-300'>{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
