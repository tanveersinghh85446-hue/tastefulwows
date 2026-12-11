import { useEffect, useState } from 'react'
import { HiX, HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import PageHero from '../Components/PageHero'
import Photo from '../Components/Photo'
import Reveal from '../Components/Reveal'
import { GALLERY, GALLERY_CATS } from '../data'

export default function Gallery() {
  const [cat, setCat] = useState('All')
  const [lb, setLb] = useState(null)
  const list = GALLERY.filter((g) => cat === 'All' || g.cat === cat)

  useEffect(() => {
    if (lb === null) return
    const k = (e) => {
      if (e.key === 'Escape') setLb(null)
      if (e.key === 'ArrowRight') setLb((v) => (v + 1) % list.length)
      if (e.key === 'ArrowLeft') setLb((v) => (v - 1 + list.length) % list.length)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [lb, list.length])

  return (
    <>
      <PageHero crumb="Our Work" title="Gallery" sub="Moments, flavours and celebrations we've been privileged to serve." />
      <section className="bg-royal-950 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-wrap justify-center gap-3">
            {GALLERY_CATS.map((c) => (
              <button key={c} onClick={() => setCat(c)}
                className={`cursor-pointer border px-6 py-3 font-display text-[.68rem] tracking-[.25em] uppercase transition-all ${cat === c ? 'border-gold-400 bg-gold-500 text-royal-950' : 'border-gold-500/40 text-ivory/70 hover:text-gold-300'}`}>{c}</button>
            ))}
          </div>
          <div key={cat} className="grid auto-rows-[220px] grid-cols-2 gap-4 md:auto-rows-[260px] md:grid-cols-3 lg:grid-cols-4">
            {list.map((g, i) => (
              <Reveal key={i} delay={(i % 4) * 70} className={`${g.span} group relative cursor-pointer`}>
                <button onClick={() => setLb(i)} className="block h-full w-full cursor-pointer">
                  <Photo src={g.src} label={g.cat} zoom className="h-full w-full border border-gold-500/20" />
                  <span className="pointer-events-none absolute inset-0 grid place-items-center bg-royal-950/60 font-display text-xs tracking-[.4em] uppercase text-gold-300 opacity-0 transition duration-500 group-hover:opacity-100">{g.cat}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {lb !== null && list[lb] && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-royal-950/95 p-6" onClick={() => setLb(null)}>
          <button className="absolute right-6 top-6 text-4xl text-gold-400 cursor-pointer" aria-label="Close"><HiX /></button>
          <button onClick={(e) => { e.stopPropagation(); setLb((lb - 1 + list.length) % list.length) }} className="absolute left-4 text-5xl text-gold-400 cursor-pointer" aria-label="Previous"><HiChevronLeft /></button>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-4xl border border-gold-500/50 p-2">
            <Photo src={list[lb].src} label={list[lb].cat} className="aspect-[4/3] w-full" />
          </div>
          <button onClick={(e) => { e.stopPropagation(); setLb((lb + 1) % list.length) }} className="absolute right-4 text-5xl text-gold-400 cursor-pointer" aria-label="Next"><HiChevronRight /></button>
        </div>
      )}
    </>
  )
}
