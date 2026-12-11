import { useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import PageHero from '../Components/PageHero'
import Reveal from '../Components/Reveal'
import { waLink, BRAND } from '../config'

const EVENTS = ['Wedding', 'Engagement / Sangeet', 'Corporate Event', 'Birthday / Anniversary', 'Cocktail Party', 'Other']
const field = 'w-full border border-gold-500/30 bg-royal-950/70 px-5 py-4 text-sm text-ivory placeholder:text-ivory/35 outline-none transition focus:border-gold-400 focus:bg-royal-950'
const label = 'mb-2 block font-display text-[.65rem] tracking-[.3em] uppercase text-gold-400'

export default function Book() {
  const [f, setF] = useState({ name: '', phone: '', type: EVENTS[0], date: '', guests: '', veg: 'Veg', venue: '', note: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const msg = `Hello ${BRAND.name}! I'd like to book catering.\n\nName: ${f.name}\nPhone: ${f.phone}\nEvent: ${f.type}\nDate: ${f.date}\nGuests: ${f.guests}\nMenu: ${f.veg}\nVenue: ${f.venue}\nNote: ${f.note}`
    window.open(waLink(msg), '_blank')
    setSent(true)
  }

  return (
    <>
      <PageHero crumb="Reserve Your Date" title="Book An Event" sub="Fill in the details — your enquiry goes straight to us on WhatsApp and we'll reply with a custom quote." />
      <section className="bg-royal-950 py-20 md:py-28">
        <Reveal className="mx-auto max-w-4xl px-6">
          <form onSubmit={submit} className="relative border border-gold-500/40 bg-royal-900/70 p-8 md:p-14">
            <div className="grid gap-7 md:grid-cols-2">
              <div><label className={label}>Your Name *</label><input required className={field} placeholder="Full name" value={f.name} onChange={set('name')} /></div>
              <div><label className={label}>Phone *</label><input required type="tel" className={field} placeholder="+91 ..." value={f.phone} onChange={set('phone')} /></div>
              <div><label className={label}>Event Type</label><select className={field} value={f.type} onChange={set('type')}>{EVENTS.map((x) => <option key={x} className="bg-royal-900">{x}</option>)}</select></div>
              <div><label className={label}>Event Date *</label><input required type="date" className={field} value={f.date} onChange={set('date')} /></div>
              <div><label className={label}>Number of Guests *</label><input required type="number" min="10" className={field} placeholder="e.g. 250" value={f.guests} onChange={set('guests')} /></div>
              <div><label className={label}>Menu Preference</label><select className={field} value={f.veg} onChange={set('veg')}>{['Veg', 'Non-Veg', 'Both', 'Jain'].map((x) => <option key={x} className="bg-royal-900">{x}</option>)}</select></div>
              <div className="md:col-span-2"><label className={label}>Venue / City</label><input className={field} placeholder="Where is the event?" value={f.venue} onChange={set('venue')} /></div>
              <div className="md:col-span-2"><label className={label}>Special Requests</label><textarea rows="4" className={field} placeholder="Live counters, theme, budget, allergies..." value={f.note} onChange={set('note')} /></div>
            </div>
            <div className="mt-10 flex flex-col items-center gap-4">
              <button type="submit" className="btn-gold"><FaWhatsapp className="text-lg" /> Send Enquiry on WhatsApp</button>
              {sent && <p className="text-sm text-gold-300">✦ Thank you! WhatsApp has opened with your details — just press send.</p>}
            </div>
          </form>
        </Reveal>
      </section>
    </>
  )
}
