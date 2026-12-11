import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import Photo from './Photo'
import Logo from './Logo'
import { IMG } from '../images'

const SLIDES = [
  { img: IMG.hero1, eyebrow: 'Premium Catering', title: 'Where Every Plate', accent: 'Tells a Royal Story', text: 'Weddings, celebrations & corporate galas, crafted with passion and served with elegance.' },
  { img: IMG.hero2, eyebrow: 'Wedding Feasts', title: 'Grand Menus For', accent: 'Grander Moments', text: 'From intimate ceremonies to 1000-guest banquets — flawless taste, flawless service.' },
  { img: IMG.hero3, eyebrow: 'Live Counters', title: 'Flavours That', accent: 'Leave You Wowed', text: 'Chaat, tandoor, pasta & dessert stations that turn your party into an experience.' },
]

export default function SlideHeader() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6500)
    return () => clearInterval(t)
  }, [])
  const go = (d) => setI((v) => (v + d + SLIDES.length) % SLIDES.length)

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-royal-950">
      {SLIDES.map((s, idx) => (
        <div key={idx} className={`absolute inset-0 transition-opacity duration-[1600ms] ${idx === i ? 'opacity-100' : 'opacity-0'}`}>
          <Photo src={s.img} label="Hero Image" className="h-full w-full" />
          <div className="absolute inset-0" style={idx === i ? { animation: 'kenburns 9s ease-out forwards' } : undefined} />
        </div>
      ))}
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 75% 45%, rgba(212,175,55,.16), transparent 45%), radial-gradient(circle at 20% 80%, rgba(120,20,45,.55), transparent 50%)' }} />
      <div className="absolute inset-0 bg-gradient-to-r from-royal-950/95 via-royal-950/70 to-royal-950/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-royal-950 via-transparent to-royal-950/60" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6">
        <div className="max-w-3xl pt-16">
          {SLIDES.map((s, idx) => idx === i && (
            <div key={idx}>
              <p className="font-display text-xs md:text-sm tracking-[.5em] uppercase text-gold-400" style={{ animation: 'fadeUp 1s both' }}>— {s.eyebrow}</p>
              <h1 className="mt-6 font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.08]" style={{ animation: 'fadeUp 1s .2s both' }}>
                {s.title}<br /><span className="text-gold italic">{s.accent}</span>
              </h1>
              <p className="mt-8 max-w-lg text-base md:text-lg text-ivory/75 leading-relaxed" style={{ animation: 'fadeUp 1s .4s both' }}>{s.text}</p>
              <div className="mt-10 flex flex-wrap gap-4" style={{ animation: 'fadeUp 1s .6s both' }}>
                <Link to="/book" className="btn-gold">Book Your Event</Link>
                <Link to="/menu" className="btn-outline">Explore Menu</Link>
              </div>
            </div>
          ))}
        </div>
        <div className="absolute right-6 bottom-28 hidden xl:block opacity-90" style={{ animation: 'floaty 6s ease-in-out infinite' }}>
          <Logo size={230} showText={false} animated={false} />
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 items-center gap-6">
        <button onClick={() => go(-1)} className="text-2xl text-gold-400 hover:text-gold-300 cursor-pointer" aria-label="Prev"><HiChevronLeft /></button>
        <div className="flex gap-3">
          {SLIDES.map((_, idx) => (
            <button key={idx} onClick={() => setI(idx)} aria-label={`Slide ${idx + 1}`} className={`h-[3px] cursor-pointer transition-all duration-500 ${idx === i ? 'w-14 bg-gold-400' : 'w-7 bg-ivory/30'}`} />
          ))}
        </div>
        <button onClick={() => go(1)} className="text-2xl text-gold-400 hover:text-gold-300 cursor-pointer" aria-label="Next"><HiChevronRight /></button>
      </div>
    </section>
  )
}
