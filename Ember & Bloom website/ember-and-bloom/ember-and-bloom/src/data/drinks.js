import lavender from '../assets/images/lavender-oat-latte.webp'
import flight from '../assets/images/cold-brew-flight.webp'
import matcha from '../assets/images/matcha-rose-latte.webp'
import drip from '../assets/images/classic-drip.webp'

export const featuredDrinks = [
  {
    id: 'lavender-oat-latte',
    name: 'Lavender Oat Latte',
    price: 6.5,
    description: 'House-pulled espresso, organic oat milk, and Pacific Northwest lavender syrup',
    image: lavender,
    alt: 'Lavender-tinted latte with a heart poured in the foam, on a wooden table',
  },
  {
    id: 'cold-brew-flight',
    name: 'Cold Brew Flight',
    price: 9,
    description: 'Three 4oz pours: Ethiopian Yirgacheffe, Colombian Huila, and Guatemalan Antigua — taste the origins',
    image: flight,
    alt: 'Coffee being poured into three small tasting glasses on a wooden stand',
  },
  {
    id: 'matcha-rose-latte',
    name: 'Matcha Rose Latte',
    price: 7,
    description: 'Ceremonial-grade Uji matcha, steamed milk, and house-made rose syrup',
    image: matcha,
    alt: 'Green matcha latte with leaf latte art and rose petals on the saucer',
  },
  {
    id: 'classic-drip',
    name: "Classic Drip — Roaster's Pick",
    price: 3.5,
    description: "Today's single-origin: Kenya Nyeri AA — notes of blackcurrant, grapefruit, and brown sugar",
    image: drip,
    alt: 'Black coffee in a white ceramic mug, seen from above',
  },
]
