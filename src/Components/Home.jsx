import { Link } from 'react-router-dom'
import { FaQuoteLeft } from 'react-icons/fa'
import SlideHeader from './SlideHeader'
import SectionTitle from './SectionTitle'
import Reveal from './Reveal'
import Photo from './Photo'
import { IMG } from '../images'
import { SERVICES, MENU, TESTIMONIALS, STATS, GALLERY } from '../data'

export default function Home() {
  return (
    <>
      <SlideHeader />

      {/* Marquee */}
      <div className="border-y border-gold-500/30 bg-royal-900 py-4 overflow-hidden">
        <div className="flex w-max gap-14 font-display text-xs tracking-[.4em] text-gold-500/80 uppercase" style={{ animation: 'marq 30s linear infinite' }}>
          {Array.from({ length: 2 }).flatMap((_, k) => ['Deliciously Crafted', 'Beautifully Served', 'Truly Memorable', 'Weddings', 'Corporate', 'Live Counters', 'Premium Catering'].map((t) => (
            <span key={t + k} className="flex items-center gap-14 whitespace-nowrap">{t}<span className="text-gold-400">✦</span></span>
          )))}
        </div>
        <style>{`@keyframes marq{to{transform:translateX(-50%)}}`}</style>
      </div>

      {/* About teaser */}
      <section className="royal-pattern py-24 md:py-36">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="gold-frame"><Photo src={IMG.about} label="Our Story" alt="Tasteful Wows" zoom className="aspect-[4/5] w-full" /></div>
            <div className="absolute -bottom-8 -right-4 md:-right-10 bg-royal-950 border border-gold-500/60 px-8 py-6 text-center">
              <p className="font-serif text-5xl text-gold">10+</p>
              <p className="font-display text-[.6rem] tracking-[.35em] uppercase text-ivory/70 mt-1">Years of Taste</p>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="font-display text-[.7rem] tracking-[.45em] uppercase text-gold-500 mb-4">Our Story</p>
            <h2 className="font-serif text-4xl md:text-6xl leading-tight">Crafting <span className="text-gold italic">Feasts</span> Fit For Royalty</h2>
            <div className="my-7 h-px w-24 gold-line" />
            <p className="text-ivory/70 leading-relaxed">At Tasteful Wows, catering is an art. We blend authentic recipes, the freshest ingredients and impeccable presentation to turn your celebration into a feast your guests will talk about for years.</p>
            <p className="mt-5 text-ivory/70 leading-relaxed">From the first tasting to the last dessert, our chefs and service team handle every detail — so you can enjoy your moment.</p>
            <Link to="/about" className="btn-outline mt-10">Discover More</Link>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-royal-950 py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="What We Do" title="Our Signature Services" sub="Whatever the occasion, we bring the same royal touch to every table." />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <Link to="/services" className="group relative block h-full border border-gold-500/25 bg-gradient-to-b from-royal-800/60 to-royal-900 p-9 transition-all duration-500 hover:-translate-y-2 hover:border-gold-400 hover:shadow-[0_20px_50px_-15px_rgba(212,175,55,.35)]">
                  <s.icon className="text-5xl text-gold-500 transition-transform duration-500 group-hover:scale-110" />
                  <h3 className="mt-6 font-serif text-3xl">{s.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ivory/60">{s.text}</p>
                  <span className="mt-7 inline-block font-display text-[.65rem] tracking-[.35em] uppercase text-gold-400 group-hover:tracking-[.5em] transition-all">Learn More →</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative royal-pattern py-20 border-y border-gold-500/30">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 md:grid-cols-4">
          {STATS.map(([n, l], i) => (
            <Reveal key={l} delay={i * 100} className="text-center">
              <p className="font-serif text-5xl md:text-6xl text-gold">{n}</p>
              <p className="mt-3 font-display text-[.65rem] tracking-[.35em] uppercase text-ivory/70">{l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Menu highlights */}
      <section className="bg-royal-950 py-24 md:py-36">
        <div className="mx-auto max-w-6xl px-6">
          <SectionTitle eyebrow="Taste The Royalty" title="Menu Highlights" sub="A glimpse of our most loved dishes. Fully customisable for your event." />
          <div className="grid gap-x-16 gap-y-2 md:grid-cols-2">
            {MENU.slice(0, 2).flatMap((m) => m.items.slice(0, 4)).map(([name, desc, type], i) => (
              <Reveal key={name} delay={(i % 4) * 80} className="border-b border-gold-500/20 py-6">
                <div className="flex items-baseline gap-3">
                  <h4 className="font-serif text-2xl">{name}</h4>
                  <span className="flex-1 border-b border-dotted border-gold-500/40" />
                  <span className={`h-2.5 w-2.5 rounded-full ${type === 'Veg' ? 'bg-green-500' : 'bg-red-500'}`} title={type} />
                </div>
                <p className="mt-2 text-sm text-ivory/55">{desc}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 text-center"><Link to="/menu" className="btn-gold">View Full Menu</Link></div>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="royal-pattern py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Moments" title="A Feast For The Eyes" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {GALLERY.slice(0, 8).map((g, i) => (
              <Reveal key={i} delay={i * 60}><Photo src={g.src} label="Photo" zoom className="aspect-square w-full border border-gold-500/20" /></Reveal>
            ))}
          </div>
          <div className="mt-12 text-center"><Link to="/gallery" className="btn-outline">Full Gallery</Link></div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-royal-950 py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Kind Words" title="Loved By Our Guests" />
          <div className="grid gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 120}>
                <figure className="relative h-full border border-gold-500/25 bg-royal-900 p-9">
                  <FaQuoteLeft className="text-3xl text-gold-500/60" />
                  <blockquote className="mt-5 font-serif text-xl italic leading-relaxed text-ivory/85">{t.text}</blockquote>
                  <figcaption className="mt-7 border-t border-gold-500/20 pt-5">
                    <p className="font-display text-sm tracking-[.2em] text-gold-300">{t.name}</p>
                    <p className="text-xs text-ivory/50 mt-1">{t.event}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden royal-pattern py-28 text-center border-t border-gold-500/30">
        <Reveal className="relative mx-auto max-w-3xl px-6">
          <h2 className="font-serif text-4xl md:text-6xl leading-tight">Let's Make Your Event <span className="text-gold italic">Unforgettable</span></h2>
          <p className="mt-6 text-ivory/70">Tell us your date and guest count — we'll craft a custom menu and quote within 24 hours.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/book" className="btn-gold">Book Your Date</Link>
            <Link to="/contact" className="btn-outline">Talk To Us</Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
