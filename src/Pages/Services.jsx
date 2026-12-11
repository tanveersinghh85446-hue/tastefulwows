import { Link } from 'react-router-dom'
import PageHero from '../Components/PageHero'
import Reveal from '../Components/Reveal'
import Photo from '../Components/Photo'
import SectionTitle from '../Components/SectionTitle'
import { SERVICES } from '../data'

const STEPS = [
  ['01', 'Enquire', 'Share your date, venue & guest count.'],
  ['02', 'Tasting', 'Taste and customise your menu with our chefs.'],
  ['03', 'Confirm', 'Clear quote, no hidden charges, advance to book.'],
  ['04', 'Celebrate', 'We cook, set up and serve — you enjoy.'],
]

export default function Services() {
  return (
    <>
      <PageHero crumb="What We Offer" title="Our Services" sub="Tailor-made catering for every kind of celebration." />
      <section className="bg-royal-950 py-24 md:py-32">
        <div className="mx-auto max-w-7xl space-y-24 px-6 md:space-y-32">
          {SERVICES.map((s, i) => (
            <div key={s.title} className={`grid items-center gap-12 lg:grid-cols-2 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <Reveal><div className="gold-frame"><Photo src={s.img} label={s.title} zoom className="aspect-[4/3] w-full" /></div></Reveal>
              <Reveal delay={150}>
                <s.icon className="text-5xl text-gold-500" />
                <h2 className="mt-5 font-serif text-4xl md:text-5xl">{s.title}</h2>
                <div className="my-6 h-px w-20 gold-line" />
                <p className="leading-relaxed text-ivory/70">{s.text}</p>
                <Link to="/book" className="btn-outline mt-8">Enquire Now</Link>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="royal-pattern py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle eyebrow="Simple Process" title="How It Works" />
          <div className="grid gap-10 md:grid-cols-4">
            {STEPS.map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 120} className="text-center">
                <div className="mx-auto grid h-20 w-20 place-items-center rotate-45 border border-gold-500"><span className="-rotate-45 font-serif text-3xl text-gold">{n}</span></div>
                <h3 className="mt-8 font-display text-lg tracking-[.2em] text-gold-300 uppercase">{t}</h3>
                <p className="mt-3 text-sm text-ivory/60">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
