import { Link } from 'react-router-dom'
import { GiChefToque, GiWheat, GiDiamondTrophy, GiHeartBeats } from 'react-icons/gi'
import PageHero from '../Components/PageHero'
import SectionTitle from '../Components/SectionTitle'
import Reveal from '../Components/Reveal'
import Photo from '../Components/Photo'
import Logo from '../Components/Logo'
import { IMG } from '../images'
import { STATS } from '../data'

const VALUES = [
  [GiWheat, 'Fresh Ingredients', 'Daily-sourced produce, hand-ground masalas and pure ghee — no shortcuts, ever.'],
  [GiChefToque, 'Master Chefs', 'Experienced chefs trained in royal Mughlai, Punjabi and continental cuisines.'],
  [GiDiamondTrophy, 'Premium Presentation', 'Elegant buffets, gold-finish serveware and a look that matches your décor.'],
  [GiHeartBeats, 'Made With Love', 'We treat every event like our own family function — warm, attentive, personal.'],
]

export default function About() {
  return (
    <>
      <PageHero crumb="About Us" title="Our Story" sub="Deliciously crafted. Beautifully served. Truly memorable." />

      <section className="bg-royal-950 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <Reveal>
            <p className="font-display text-[.7rem] tracking-[.45em] uppercase text-gold-500 mb-4">Who We Are</p>
            <h2 className="font-serif text-4xl md:text-6xl leading-tight">A Passion For <span className="text-gold italic">Perfect</span> Hospitality</h2>
            <div className="my-7 h-px w-24 gold-line" />
            <p className="text-ivory/70 leading-relaxed">Tasteful Wows began with a simple belief — food is the heart of every celebration. What started as catering for family functions has grown into a trusted name for weddings, corporate events and private parties.</p>
            <p className="mt-5 text-ivory/70 leading-relaxed">Our name says it all: we want every guest to take a bite and say <em className="text-gold-300">"Wow."</em> That promise drives our recipes, our presentation and our service.</p>
            <Link to="/book" className="btn-gold mt-10">Plan Your Event</Link>
          </Reveal>
          <Reveal delay={150} className="relative">
            <div className="gold-frame"><Photo src={IMG.about2} label="Our Kitchen" zoom className="aspect-[5/6] w-full" /></div>
          </Reveal>
        </div>
      </section>

      <section className="royal-pattern py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Why Tasteful Wows" title="The Royal Difference" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([Icon, t, d], i) => (
              <Reveal key={t} delay={i * 100}>
                <div className="h-full border border-gold-500/25 bg-royal-950/60 p-8 text-center transition hover:border-gold-400 hover:-translate-y-2 duration-500">
                  <Icon className="mx-auto text-5xl text-gold-500" />
                  <h3 className="mt-5 font-serif text-2xl">{t}</h3>
                  <p className="mt-3 text-sm text-ivory/60 leading-relaxed">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-royal-950 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 md:grid-cols-[1fr_auto]">
          <Reveal>
            <p className="font-display text-[.7rem] tracking-[.45em] uppercase text-gold-500 mb-4">Our Promise</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight">Every Event, Handled With <span className="text-gold italic">Grace</span></h2>
            <ul className="mt-8 space-y-4 text-ivory/70">
              {['Free menu tasting & customisation', 'Hygienic kitchen & trained service staff', 'On-time setup, no hidden charges', 'Pure veg, non-veg and Jain options'].map((x) => (
                <li key={x} className="flex gap-4"><span className="mt-2 h-2 w-2 rotate-45 bg-gold-500 shrink-0" />{x}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150} className="mx-auto"><Logo size={300} onDark /></Reveal>
        </div>
        <div className="mx-auto mt-24 grid max-w-5xl grid-cols-2 gap-10 px-6 md:grid-cols-4">
          {STATS.map(([n, l]) => (
            <div key={l} className="text-center"><p className="font-serif text-5xl text-gold">{n}</p><p className="mt-2 font-display text-[.6rem] tracking-[.3em] uppercase text-ivory/60">{l}</p></div>
          ))}
        </div>
      </section>
    </>
  )
}
