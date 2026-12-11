import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../Components/PageHero'
import Reveal from '../Components/Reveal'
import { MENU } from '../data'

export default function Menu() {
  const [active, setActive] = useState(MENU[0].cat)
  const section = MENU.find((m) => m.cat === active)
  return (
    <>
      <PageHero crumb="Taste The Royalty" title="Our Menu" sub="A sample of what we serve. Every menu is customised to your event, budget and guest preferences." />
      <section className="bg-royal-950 py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-14 flex flex-wrap justify-center gap-3">
            {MENU.map((m) => (
              <button key={m.cat} onClick={() => setActive(m.cat)}
                className={`cursor-pointer border px-6 py-3 font-display text-[.68rem] tracking-[.25em] uppercase transition-all duration-400 ${active === m.cat ? 'border-gold-400 bg-gold-500 text-royal-950' : 'border-gold-500/40 text-ivory/70 hover:border-gold-400 hover:text-gold-300'}`}>
                {m.cat}
              </button>
            ))}
          </div>

          <div key={active} className="border border-gold-500/30 bg-royal-900/70 p-8 md:p-14" style={{ animation: 'fadeUp .8s both' }}>
            <h2 className="text-center font-serif text-4xl md:text-5xl text-gold">{section.cat}</h2>
            <div className="mx-auto my-6 h-px w-32 gold-line" />
            <div className="mt-10 grid gap-x-16 gap-y-8 md:grid-cols-2">
              {section.items.map(([name, desc, type]) => (
                <div key={name}>
                  <div className="flex items-baseline gap-3">
                    <h3 className="font-serif text-2xl">{name}</h3>
                    <span className="flex-1 border-b border-dotted border-gold-500/40" />
                    <span className={`h-3 w-3 rounded-full ring-2 ring-offset-2 ring-offset-royal-900 ${type === 'Veg' ? 'bg-green-500 ring-green-500/40' : 'bg-red-500 ring-red-500/40'}`} title={type} />
                  </div>
                  <p className="mt-2 text-sm text-ivory/55">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <Reveal className="mt-16 text-center">
            <p className="font-serif text-2xl italic text-ivory/80">Want a custom or Jain / regional menu?</p>
            <Link to="/book" className="btn-gold mt-8">Request A Custom Quote</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
