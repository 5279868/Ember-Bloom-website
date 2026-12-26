import yirgacheffe from '../assets/images/bag-yirgacheffe.webp'
import huila from '../assets/images/bag-huila.webp'
import ember from '../assets/images/bag-ember.webp'
import antigua from '../assets/images/bag-antigua.webp'
import nyeri from '../assets/images/bag-nyeri.webp'
import sumatra from '../assets/images/bag-sumatra.webp'

// `featured` products appear on the homepage; the rest are in "Shop All Coffee".
export const products = [
  { id: 'bag-yirgacheffe', name: 'Ethiopia Yirgacheffe', origin: 'Gedeo Zone, Ethiopia', price: 19, notes: ['blueberry', 'jasmine', 'honey'], roast: 'Light', image: yirgacheffe, featured: true },
  { id: 'bag-huila', name: 'Colombia Huila', origin: 'Huila, Colombia', price: 17, notes: ['caramel', 'red apple', 'cocoa'], roast: 'Medium', image: huila, featured: true },
  { id: 'bag-ember', name: 'House Blend — Ember', origin: 'Colombia and Guatemala', price: 15, notes: ['chocolate', 'hazelnut', 'brown sugar'], roast: 'Medium-Dark', image: ember, featured: true },
  { id: 'bag-antigua', name: 'Guatemala Antigua', origin: 'Sacatepéquez, Guatemala', price: 18, notes: ['orange', 'cocoa nib', 'toffee'], roast: 'Medium', image: antigua },
  { id: 'bag-nyeri', name: 'Kenya Nyeri AA', origin: 'Nyeri County, Kenya', price: 21, notes: ['blackcurrant', 'grapefruit', 'brown sugar'], roast: 'Light', image: nyeri },
  { id: 'bag-sumatra', name: 'Sumatra Gayo', origin: 'Aceh, Indonesia', price: 18, notes: ['cedar', 'dark cocoa', 'clove'], roast: 'Medium-Dark', image: sumatra },
]

export const roastLevels = ['All', 'Light', 'Medium', 'Medium-Dark']
