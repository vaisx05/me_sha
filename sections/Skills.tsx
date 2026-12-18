import Reveal from '../animations/Reveal'
import Marquee from '../components/Marquee'

const skills = [
  {
    title: 'Security & Authentication',
    items: [
      'FIDO2 / WebAuthn',
      'Security Auditing & Hardening',
      'Burp Suite, Nmap, Wireshark',
      'OSINT',
      'BLE Protocol Analysis',
      'CAN / ECU Security (Concepts)',
      'SDR'
    ]
  },
  {
    title: 'Backend & Cloud',
    items: [
      'FastAPI, Node.js, REST APIs',
      'PostgreSQL, SQL Server, Redis, Firebase',
      'AWS (EC2, RDS, RDS Proxy, ElastiCache, Rekognition, SSM)',
      'Cloudflare (WAF, Turnstile, Pages)',
      'Docker'
    ]
  },
  {
    title: 'AI & Voice Systems',
    items: ['OpenAI API & LLM Integration', 'Prompt Engineering', 'LiveKit Agents', 'SIP / PSTN', 'STT / TTS Pipelines']
  },
  {
    title: 'Languages & Tools',
    items: ['Python, C, SQL, TypeScript, JavaScript', 'Dart (Flutter), Swift', 'Linux (Arch)', 'Git, Jira, Claude Code']
  }
]

const stack = ['FIDO2 / WebAuthn', 'AWS', 'Rust', 'Flutter', 'FastAPI', 'Tauri', 'PostgreSQL', 'Redis', 'LiveKit', 'BLE', 'Docker', 'Cloudflare']

export default function Skills () {
  return (
    <>
      <Marquee items={stack} reverse={false} outline />
      <section id='skills' className='mx-auto max-w-[1360px] px-[6vw] py-24 md:py-36'>
        <Reveal><div className='eyebrow mb-5'>03 — Toolbox</div></Reveal>
        <Reveal>
          <h2 className='display max-w-[16ch] font-grotesk text-[clamp(38px,6vw,84px)] font-semibold leading-[.98] tracking-[-0.04em]'>
            Backend-deep, with a <em>security</em> reflex.
          </h2>
        </Reveal>

        <div className='mt-14 grid gap-5 md:mt-[70px] md:grid-cols-2'>
          {skills.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.06}>
              <div className='h-full rounded-[20px] border border-white/10 bg-gradient-to-b from-panel to-transparent p-7 transition duration-300 hover:-translate-y-1.5 hover:border-violet/60'>
                <h3 className='mb-6 font-mono text-xs font-medium uppercase tracking-widest text-lime'>{g.title}</h3>
                <ul className='grid gap-2.5'>
                  {g.items.map(s => (
                    <li key={s} className='flex items-start gap-2.5 text-[15px] text-neutral-300'>
                      <span className='mt-[9px] h-[5px] w-[5px] shrink-0 rotate-45 rounded-[1px] bg-violet' />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
