import Reveal from '../animations/Reveal'
import CopyEmail from '../components/CopyEmail'
import Magnetic from '../components/Magnetic'

const EMAIL = 'thangarajk176@gmail.com'

const pill =
  'inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[.03] px-6 py-4 text-[15px] font-medium transition hover:border-lime'

export default function Contact () {
  return (
    <section id='contact' className='mx-auto max-w-[1360px] px-[6vw] pb-10 pt-24 text-center md:pt-36'>
      <Reveal><div className='eyebrow mb-5 justify-center'>05 — Contact</div></Reveal>
      <Reveal>
        <h2 className='display mx-auto font-grotesk text-[clamp(44px,9vw,140px)] font-semibold leading-[.98] tracking-[-0.04em]'>
          Let&apos;s build something that <em>actually</em> matters.
        </h2>
      </Reveal>
      <Reveal>
        <p className='mx-auto mt-8 max-w-2xl text-lg text-neutral-400'>
          I work with founders and technical teams on security-first systems, infrastructure, and AI products that need
          to hold up in the real world.
        </p>
      </Reveal>
      <Reveal>
        <div className='mt-12'><CopyEmail email={EMAIL} /></div>
        <div className='mt-7 flex flex-wrap justify-center gap-3.5'>
          <Magnetic><a href='https://github.com/vaisx05' target='_blank' rel='noopener noreferrer' className={pill}>GitHub ↗</a></Magnetic>
          <Magnetic><a href='/api-guardian' className={pill}>API Guardian ↗</a></Magnetic>
          <Magnetic><a href='/api-guardian/docs' className={pill}>Docs ↗</a></Magnetic>
        </div>
      </Reveal>
    </section>
  )
}
