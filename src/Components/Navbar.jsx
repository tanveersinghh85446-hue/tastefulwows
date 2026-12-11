import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import Logo from './Logo'
import { NAV, BRAND } from '../config'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f(); window.addEventListener('scroll', f)
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'bg-royal-950/90 backdrop-blur-md py-2 shadow-[0_1px_0_rgba(212,175,55,.35)]' : 'py-5 bg-gradient-to-b from-royal-950/80 to-transparent'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Logo size={scrolled ? 54 : 64} showText={false} animated={false} />
          <span className="leading-tight">
            <span className="block font-display text-lg tracking-[.25em] text-ivory">TASTEFUL</span>
            <span className="block font-display text-sm tracking-[.55em] text-gold">WOWS</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'}
              className={({ isActive }) => `group relative font-display text-[.72rem] tracking-[.28em] uppercase transition-colors ${isActive ? 'text-gold-300' : 'text-ivory/80 hover:text-gold-300'}`}>
              {n.label}
              <span className="absolute -bottom-2 left-0 h-px w-0 bg-gold-400 transition-all duration-500 group-hover:w-full" />
            </NavLink>
          ))}
          <Link to="/book" className="btn-gold !py-3 !px-6">Book Now</Link>
        </nav>

        <button onClick={() => setOpen(!open)} className="lg:hidden text-3xl text-gold-400 cursor-pointer" aria-label="Menu">{open ? <HiX /> : <HiMenuAlt3 />}</button>
      </div>

      <div className={`lg:hidden fixed inset-0 top-0 -z-10 royal-pattern flex flex-col items-center justify-center gap-7 transition-all duration-500 ${open ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        {NAV.map((n, i) => (
          <NavLink key={n.to} to={n.to} end={n.to === '/'} onClick={() => setOpen(false)}
            style={{ transitionDelay: `${i * 60}ms` }}
            className={({ isActive }) => `font-serif text-4xl transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} ${isActive ? 'text-gold' : 'text-ivory'}`}>
            {n.label}
          </NavLink>
        ))}
        <Link to="/book" onClick={() => setOpen(false)} className="btn-gold mt-4">Book Now</Link>
        <p className="mt-6 font-display text-xs tracking-[.3em] text-gold-500/70">{BRAND.phone}</p>
      </div>
    </header>
  )
}
