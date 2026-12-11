import Logo from './Logo'

export default function PageHero({ title, sub, crumb }) {
  return (
    <section className="relative pt-40 pb-24 md:pt-52 md:pb-32 royal-pattern text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-royal-950/70 via-transparent to-royal-950" />
      <div className="absolute -right-24 top-10 opacity-[.07] pointer-events-none" style={{ animation: 'spinSlow 80s linear infinite' }}>
        <Logo size={420} showText={false} animated={false} />
      </div>
      <div className="relative px-6">
        <p className="font-display text-[.7rem] tracking-[.5em] uppercase text-gold-500" style={{ animation: 'fadeUp 1s both' }}>{crumb}</p>
        <h1 className="mt-5 font-serif text-5xl md:text-7xl text-gold" style={{ animation: 'fadeUp 1s .15s both, shimmer 6s linear infinite' }}>{title}</h1>
        {sub && <p className="mx-auto mt-6 max-w-2xl text-ivory/70 leading-relaxed" style={{ animation: 'fadeUp 1s .3s both' }}>{sub}</p>}
        <div className="mx-auto mt-8 h-px w-40 gold-line" />
      </div>
    </section>
  )
}
