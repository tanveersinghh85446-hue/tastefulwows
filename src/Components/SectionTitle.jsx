import Reveal from './Reveal'

export default function SectionTitle({ eyebrow, title, sub, align = 'center' }) {
  return (
    <Reveal className={`mb-14 md:mb-20 ${align === 'center' ? 'text-center mx-auto' : ''} max-w-3xl`}>
      {eyebrow && <p className="font-display text-[.7rem] tracking-[.45em] uppercase text-gold-500 mb-4">{eyebrow}</p>}
      <h2 className="font-serif text-4xl md:text-6xl font-medium leading-tight text-ivory">{title}</h2>
      <div className={`mt-6 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold-500" />
        <span className="h-2 w-2 rotate-45 bg-gold-500" />
        <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold-500" />
      </div>
      {sub && <p className="mt-6 text-ivory/65 leading-relaxed">{sub}</p>}
    </Reveal>
  )
}
