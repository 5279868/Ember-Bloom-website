// tags: V = vegan, GF = gluten-free
const item = (id, name, price, note, tags = []) => ({ id, name, price, note, tags })

export const menuCategories = [
  {
    id: 'espresso',
    title: 'Espresso Drinks',
    icon: 'coffee',
    items: [
      item('espresso', 'Espresso', 3, 'Double shot of the Ember blend', ['V', 'GF']),
      item('cortado', 'Cortado', 4.5, 'Equal parts espresso and warm milk', ['GF']),
      item('flat-white', 'Flat White', 5.5, 'Ristretto shots under silky microfoam', ['GF']),
      item('cappuccino', 'Cappuccino', 5.5, 'Six ounces with a thick cap of foam', ['GF']),
      item('latte', 'Latte', 6, 'Twelve ounces, whole or oat milk', ['GF']),
      item('mocha', 'Mocha', 6.5, 'Espresso, steamed milk, dark chocolate', ['GF']),
    ],
  },
  {
    id: 'brewed',
    title: 'Brewed & Cold',
    icon: 'droplet',
    items: [
      item('drip-coffee', 'Drip Coffee', 3.5, 'A new single origin every morning', ['V', 'GF']),
      item('pour-over', 'Pour Over', 5, 'Brewed to order, about four minutes', ['V', 'GF']),
      item('cold-brew', 'Cold Brew', 5.5, 'Steeped for eighteen hours', ['V', 'GF']),
      item('cold-brew-flight', 'Cold Brew Flight', 9, 'Three origins, four ounces each', ['V', 'GF']),
      item('iced-americano', 'Iced Americano', 4.5, 'Double shot over ice', ['V', 'GF']),
      item('nitro', 'Nitro Cold Brew', 6, 'Poured from the tap, no ice', ['V', 'GF']),
    ],
  },
  {
    id: 'food',
    title: 'Food & Pastries',
    icon: 'croissant',
    items: [
      item('almond-croissant', 'Almond Croissant', 4.5, 'Twice baked with frangipane'),
      item('avocado-toast', 'Avocado Toast', 9, 'Sourdough, lemon, chili, seeds', ['V']),
      item('acai-bowl', 'Açaí Bowl', 11, 'Banana, berries, toasted coconut', ['V', 'GF']),
      item('banana-bread', 'Banana Bread', 4, 'Made with almond flour', ['GF']),
      item('breakfast-burrito', 'Breakfast Burrito', 10, 'Eggs, potato, cheddar, salsa verde'),
      item('seasonal-scone', 'Seasonal Scone', 3.5, 'Pear and ginger this month'),
    ],
  },
]

export const dietaryFilters = [
  { id: 'all', label: 'Everything' },
  { id: 'V', label: 'Vegan' },
  { id: 'GF', label: 'Gluten-free' },
]
