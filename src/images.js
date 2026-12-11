// 📸 Images kaise lagani hain:
// Apni photos "public/images/" folder me neeche diye naam se daal do (jpg).
// Jab tak photo nahi hai, site me royal placeholder dikhega — kuch toot'ta nahi.
const img = (n) => `/images/${n}.jpg`

export const IMG = {
  hero1: img('hero1'), hero2: img('hero2'), hero3: img('hero3'),
  about: img('about'), about2: img('about2'), chef: img('chef'),
  svcWedding: img('service-wedding'), svcCorporate: img('service-corporate'),
  svcBirthday: img('service-birthday'), svcCocktail: img('service-cocktail'),
  svcLive: img('service-live'), svcPrivate: img('service-private'),
  gallery: Array.from({ length: 12 }, (_, i) => img(`gallery${i + 1}`)),
}
