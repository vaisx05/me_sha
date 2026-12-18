export default function Marquee ({ items, outline = true, reverse = false }: { items: string[]; outline?: boolean; reverse?: boolean }) {
  const row = (k: string) => (
    <div key={k} className='flex items-center gap-[60px]' aria-hidden={k === 'b'}>
      {items.map(t => (
        <span key={t + k} className='flex items-center gap-[60px] whitespace-nowrap'>
          {t}
          <span className='text-[.6em] text-lime' style={{ WebkitTextStroke: 0 }}>✦</span>
        </span>
      ))}
    </div>
  )
  return (
    <div className='marq overflow-hidden border-y border-white/10 bg-panel py-5'>
      <div
        className={`marq-track font-grotesk text-[clamp(24px,3.4vw,44px)] font-semibold tracking-tighter ${reverse ? 'rev' : ''} ${
          outline ? 'text-transparent' : 'text-white'
        }`}
        style={outline ? { WebkitTextStroke: '1px rgba(255,255,255,.35)' } : undefined}
      >
        {row('a')}
        {row('b')}
      </div>
    </div>
  )
}
