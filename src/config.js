// ✏️ Client ki details yahin se change karo — poori website me auto update ho jayegi
export const BRAND = {
  name: 'Tasteful Wows',
  full: 'Tasteful Wows Catering Service',
  tagline: 'Deliciously Crafted. Beautifully Served. Truly Memorable.',
  phone: '+91 81786 41002',
  whatsapp: '918178641002', // country code ke saath, bina + ya space
  email: 'hello@tastefulwows.com',
  address: 'Delhi NCR, India',
  hours: 'Mon – Sun · 9:00 AM – 9:00 PM',
  instagram: '#',
  facebook: '#',
}

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

export const waLink = (text = '') =>
  `https://wa.me/${BRAND.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`
