import { useEffect, useState } from 'react'
import Logo from './Logo'

// Site khulte hi animated logo intro
export default function Splash({ onDone }) {
  const [out, setOut] = useState(false)
  useEffect(() => {
    const a = setTimeout(() => setOut(true), 5200)
    const b = setTimeout(onDone, 6000)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [onDone])
  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center royal-pattern transition-opacity duration-700 ${out ? 'opacity-0' : 'opacity-100'}`}>
      <button onClick={() => { setOut(true); setTimeout(onDone, 500) }} className="absolute bottom-8 font-display text-[.65rem] tracking-[.4em] uppercase text-gold-500/60 hover:text-gold-300 cursor-pointer">Skip</button>
      <Logo size={Math.min(380, typeof window !== 'undefined' ? window.innerWidth - 60 : 380)} onDark />
    </div>
  )
}
