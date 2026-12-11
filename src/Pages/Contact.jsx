import { MdPhone, MdEmail, MdLocationOn, MdAccessTime } from 'react-icons/md'
import { FaWhatsapp } from 'react-icons/fa'
import PageHero from '../Components/PageHero'
import Reveal from '../Components/Reveal'
import { BRAND, waLink } from '../config'

const CARDS = [
  [MdPhone, 'Call Us', BRAND.phone, `tel:${BRAND.phone.replace(/\s/g, '')}`],
  [MdEmail, 'Email', BRAND.email, `mailto:${BRAND.email}`],
  [MdLocationOn, 'Location', BRAND.address, '#'],
  [MdAccessTime, 'Open Hours', BRAND.hours, '#'],
]

export default function Contact() {
  return (
    <>
      <PageHero crumb="Get In Touch" title="Contact Us" sub="Have a question or an event in mind? We'd love to hear from you." />
      <section className="bg-royal-950 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CARDS.map(([Icon, t, v, href], i) => (
              <Reveal key={t} delay={i * 90}>
                <a href={href} className="block h-full border border-gold-500/25 bg-royal-900 p-8 text-center transition duration-500 hover:-translate-y-2 hover:border-gold-400">
                  <Icon className="mx-auto text-4xl text-gold-500" />
                  <h3 className="mt-5 font-display text-sm tracking-[.3em] uppercase text-gold-300">{t}</h3>
                  <p className="mt-3 text-sm text-ivory/65">{v}</p>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 grid items-stretch gap-10 lg:grid-cols-2">
            <div className="flex flex-col justify-center border border-gold-500/30 royal-pattern p-10 md:p-14">
              <h2 className="font-serif text-4xl md:text-5xl">Chat With Us <span className="text-gold italic">Instantly</span></h2>
              <p className="mt-5 text-ivory/70 leading-relaxed">The fastest way to get a quote — message us on WhatsApp with your date and guest count.</p>
              <a href={waLink('Hello Tasteful Wows, I want to enquire about catering.')} target="_blank" rel="noreferrer" className="btn-gold mt-9 self-start"><FaWhatsapp className="text-lg" /> WhatsApp Now</a>
            </div>
            <div className="relative min-h-[320px] border border-gold-500/30">
              {/* Map: client ka exact address milne par neeche iframe src update kar dena */}
              <iframe title="Location" className="absolute inset-0 h-full w-full grayscale invert-[.9] sepia contrast-[.9]" loading="lazy"
                src="https://www.google.com/maps?q=Delhi+NCR&output=embed" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
