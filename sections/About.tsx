import Image from 'next/image'
import Reveal from '../animations/Reveal'
import Terminal from '../components/Terminal'

export default function About () {
  return (
    <section id='about' className='mx-auto max-w-[1360px] px-[6vw] py-24 md:py-36'>
      <Reveal><div className='eyebrow mb-5'>04 — About</div></Reveal>
      <Reveal>
        <h2 className='display max-w-[16ch] font-grotesk text-[clamp(38px,6vw,84px)] font-semibold leading-[.98] tracking-[-0.04em]'>
          Engineer. Tinkerer. <em>Defender.</em>
        </h2>
      </Reveal>

      <div className='mt-14 grid items-start gap-12 md:mt-[70px] md:grid-cols-[.8fr_1.2fr] md:gap-[70px]'>
        <Reveal>
          <div className='group relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[20px] border border-white/10 bg-panel md:max-w-none'>
            <Image
              src='/me-new.jpeg'
              alt='Vaishak'
              fill
              priority
              sizes='(max-width:768px) 90vw, 40vw'
              className='scale-[1.25] object-cover object-[50%_30%] grayscale-[.55] transition duration-700 [transform-origin:50%_38%] group-hover:scale-[1.3] group-hover:grayscale-0'
            />
            <div className='pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent' />
            <div className='absolute bottom-4 left-[18px] font-mono text-[11px]'>VAISHAK T — CHENNAI, IN</div>
          </div>
        </Reveal>

        <div>
          <Reveal><Terminal /></Reveal>
          <Reveal>
            <p className='mt-8 max-w-[46ch] text-[clamp(18px,1.8vw,24px)] tracking-tight text-neutral-300'>
              I&apos;m a <b className='font-medium text-white'>backend and security engineer</b> with about two years of
              experience building authentication systems and the AWS infrastructure behind them. I&apos;m the primary
              builder of KratosID, a passwordless platform with FIDO2/WebAuthn, biometric verification and device trust
              scoring.
            </p>
            <p className='mt-5 max-w-[52ch] text-neutral-400'>
              Outside work I reverse engineer undocumented protocols, and I build AI, voice and computer-vision tools in
              my own time.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
