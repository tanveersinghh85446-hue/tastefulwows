import { useState } from 'react'
import { GiForkKnifeSpoon } from 'react-icons/gi'

// Image dikhata hai; agar file na mile to royal placeholder dikhata hai
export default function Photo({ src, alt = '', label = '', className = '', zoom = false }) {
  const [err, setErr] = useState(false)
  if (!src || err) {
    return (
      <div className={`relative overflow-hidden royal-pattern flex flex-col items-center justify-center text-gold-500/70 ${className}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-royal-600/40 via-transparent to-royal-950/60" />
        <GiForkKnifeSpoon className="relative text-4xl md:text-5xl opacity-80" />
        {label && <span className="relative mt-3 px-4 text-center font-display text-[.65rem] tracking-[.3em] uppercase">{label}</span>}
      </div>
    )
  }
  return (
    <div className={`overflow-hidden ${className}`}>
      <img src={src} alt={alt} loading="lazy" onError={() => setErr(true)}
        className={`h-full w-full object-cover ${zoom ? 'transition-transform duration-[1400ms] hover:scale-110' : ''}`} />
    </div>
  )
}
