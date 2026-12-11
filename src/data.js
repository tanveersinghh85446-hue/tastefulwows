import { IMG } from './images'
import { GiRingBox, GiOfficeChair, GiPartyPopper, GiWineGlass, GiCookingPot, GiCrownedHeart } from 'react-icons/gi'

export const SERVICES = [
  { icon: GiRingBox, title: 'Wedding Catering', img: IMG.svcWedding, text: 'Complete wedding feasts — engagement, mehndi, sangeet, reception & pheras — with grand buffets and royal presentation.' },
  { icon: GiOfficeChair, title: 'Corporate Events', img: IMG.svcCorporate, text: 'Conferences, product launches, office parties and high-tea setups served with punctual, professional precision.' },
  { icon: GiPartyPopper, title: 'Birthday & Anniversary', img: IMG.svcBirthday, text: 'Themed menus and beautiful dessert tables that make every milestone feel like a celebration.' },
  { icon: GiWineGlass, title: 'Cocktail & Buffet', img: IMG.svcCocktail, text: 'Elegant cocktail evenings, mocktail bars and lavish buffet spreads for stylish gatherings.' },
  { icon: GiCookingPot, title: 'Live Counters', img: IMG.svcLive, text: 'Chaat, tandoor, dosa, pasta, live jalebi — interactive stations cooked fresh in front of your guests.' },
  { icon: GiCrownedHeart, title: 'Private & House Parties', img: IMG.svcPrivate, text: 'Intimate dinners and kitty parties with a personal touch, delivered and served at your home.' },
]

export const MENU = [
  { cat: 'Starters', items: [
    ['Paneer Tikka Royale', 'Charcoal-grilled cottage cheese, mint & saffron marinade', 'Veg'],
    ['Hara Bhara Kebab', 'Spinach, green peas & herbs, shallow-fried golden', 'Veg'],
    ['Dahi Ke Kebab', 'Melt-in-mouth hung curd kebabs with tangy chutney', 'Veg'],
    ['Crispy Corn Pepper Salt', 'Wok-tossed golden corn with crunchy peppers', 'Veg'],
    ['Murg Malai Tikka', 'Creamy cardamom-scented chicken tikka', 'Non-Veg'],
    ['Amritsari Fish Fry', 'Ajwain-spiced crispy fish, Punjabi style', 'Non-Veg'],
  ]},
  { cat: 'Main Course', items: [
    ['Shahi Paneer', 'Rich cashew-tomato gravy with a hint of cream', 'Veg'],
    ['Dal Makhani', 'Slow-cooked overnight on charcoal, finished with butter', 'Veg'],
    ['Veg Kofta Lajawab', 'Soft koftas in royal saffron gravy', 'Veg'],
    ['Butter Chicken', 'Classic tandoori chicken in velvety tomato butter sauce', 'Non-Veg'],
    ['Mutton Rogan Josh', 'Kashmiri slow-cooked lamb with aromatic spices', 'Non-Veg'],
    ['Malai Kofta', 'Paneer-potato dumplings in creamy golden gravy', 'Veg'],
  ]},
  { cat: 'Breads & Rice', items: [
    ['Assorted Naan & Kulcha', 'Butter, garlic, stuffed — fresh from the tandoor', 'Veg'],
    ['Veg Dum Biryani', 'Long-grain basmati layered with saffron & vegetables', 'Veg'],
    ['Hyderabadi Chicken Biryani', 'Dum-cooked, served with burhani raita', 'Non-Veg'],
    ['Jeera Pulao', 'Fragrant cumin-tempered basmati', 'Veg'],
  ]},
  { cat: 'Desserts', items: [
    ['Gulab Jamun with Rabri', 'Warm golden dumplings in cardamom syrup', 'Veg'],
    ['Live Jalebi & Rabdi', 'Crisp saffron jalebis, fried live', 'Veg'],
    ['Gajar Ka Halwa', 'Slow-cooked winter carrot pudding with khoya & nuts', 'Veg'],
    ['Chocolate Fountain', 'Belgian chocolate with fruits, marshmallows & cookies', 'Veg'],
    ['Assorted Ice-Cream Bar', 'Kulfi, Sundaes and toppings station', 'Veg'],
  ]},
  { cat: 'Beverages', items: [
    ['Royal Mocktail Bar', 'Virgin mojito, blue lagoon, fruit coolers & more', 'Veg'],
    ['Kesar Badam Doodh', 'Saffron-almond milk served hot or chilled', 'Veg'],
    ['Masala Chai & Coffee Counter', 'Kulhad chai, filter coffee & cold coffee', 'Veg'],
    ['Fresh Lime Soda & Jaljeera', 'Refreshing Indian coolers', 'Veg'],
  ]},
  { cat: 'Live Counters', items: [
    ['Chaat Corner', 'Papdi, golgappa, tikki — the Delhi street favourites', 'Veg'],
    ['Tandoor Live', 'Kebabs & tikkas straight off the coals', 'Non-Veg'],
    ['Pasta & Pizza Station', 'Cooked to order with your choice of sauce', 'Veg'],
    ['Dosa & South Indian', 'Crisp dosas, idli-sambhar and uttapam', 'Veg'],
  ]},
]

export const GALLERY_CATS = ['All', 'Weddings', 'Corporate', 'Food', 'Decor']
export const GALLERY = IMG.gallery.map((src, i) => ({
  src, cat: ['Weddings', 'Food', 'Corporate', 'Decor'][i % 4], span: [0, 5, 8].includes(i) ? 'row-span-2' : '',
}))

export const TESTIMONIALS = [
  { name: 'Ritika & Aman', event: 'Wedding Reception', text: 'Every guest asked who our caterer was. The food, the presentation, the service — absolutely royal. Tasteful Wows made our wedding unforgettable.' },
  { name: 'Mr. Sharma', event: 'Corporate Annual Meet', text: 'Punctual, professional and the food was outstanding. 400 guests served without a single complaint. Highly recommended.' },
  { name: 'Neha Kapoor', event: '50th Anniversary Party', text: 'The live counters were the star of the evening! Beautiful setup and the taste was just like home — only grander.' },
]

export const STATS = [
  ['500+', 'Events Catered'], ['50,000+', 'Happy Guests'], ['100+', 'Dishes on Menu'], ['10+', 'Years of Passion'],
]
