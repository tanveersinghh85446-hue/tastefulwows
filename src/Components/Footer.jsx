import { Link } from 'react-router-dom'
import { FaInstagram, FaFacebookF, FaWhatsapp } from 'react-icons/fa'
import { MdPhone, MdEmail, MdLocationOn, MdAccessTime } from 'react-icons/md'
import Logo from './Logo'
import { BRAND, NAV, waLink } from '../config'

export default function Footer() {
  return (
    <footer className="relative royal-pattern border-t border-gold-500/30">
      <div className="gold-line" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col items-start gap-5">
          <Logo size={190} onDark animated={false} />
          <p className="text-sm text-ivory/60 leading-relaxed">{BRAND.tagline}</p>
        </div>
        <div>
          <h4 className="font-display text-sm tracking-[.3em] text-gold-400 uppercase mb-6">Explore</h4>
          <ul className="space-y-3 text-sm text-ivory/70">
            {[...NAV.slice(1), { to: '/book', label: 'Book an Event' }].map((n) => (
              <li key={n.to}><Link className="hover:text-gold-300 transition" to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm tracking-[.3em] text-gold-400 uppercase mb-6">Reach Us</h4>
          <ul className="space-y-4 text-sm text-ivory/70">
            <li className="flex gap-3"><MdPhone className="mt-0.5 text-gold-500 text-lg shrink-0" />{BRAND.phone}</li>
            <li className="flex gap-3"><MdEmail className="mt-0.5 text-gold-500 text-lg shrink-0" />{BRAND.email}</li>
            <li className="flex gap-3"><MdLocationOn className="mt-0.5 text-gold-500 text-lg shrink-0" />{BRAND.address}</li>
            <li className="flex gap-3"><MdAccessTime className="mt-0.5 text-gold-500 text-lg shrink-0" />{BRAND.hours}</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm tracking-[.3em] text-gold-400 uppercase mb-6">Follow</h4>
          <div className="flex gap-3">
            {[[FaInstagram, BRAND.instagram], [FaFacebookF, BRAND.facebook], [FaWhatsapp, waLink()]].map(([Icon, href], i) => (
              <a key={i} href={href} target="_blank" rel="noreferrer" className="grid h-11 w-11 place-items-center border border-gold-500/50 text-gold-400 transition hover:bg-gold-500 hover:text-royal-950"><Icon /></a>
            ))}
          </div>
          <Link to="/book" className="btn-outline mt-8">Plan Your Event</Link>
        </div>
      </div>
      <div className="border-t border-gold-500/20 py-6 text-center text-xs tracking-widest text-ivory/40">
        © {new Date().getFullYear()} {BRAND.full}. All rights reserved.
      </div>
    </footer>
  )
}
