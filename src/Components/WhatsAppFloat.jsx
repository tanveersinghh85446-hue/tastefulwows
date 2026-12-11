import { FaWhatsapp } from 'react-icons/fa'
import { waLink } from '../config'

export default function WhatsAppFloat() {
  return (
    <a href={waLink('Hello Tasteful Wows, I want to enquire about catering.')} target="_blank" rel="noreferrer" aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 text-royal-950 text-3xl shadow-[0_0_0_0_rgba(212,175,55,.6)] hover:scale-110 transition"
      style={{ animation: 'floaty 3s ease-in-out infinite' }}>
      <FaWhatsapp />
    </a>
  )
}
