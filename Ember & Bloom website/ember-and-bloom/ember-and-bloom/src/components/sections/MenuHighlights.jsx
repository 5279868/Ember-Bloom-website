import { useState } from 'react'
import { Coffee, Croissant, Download, Droplet, Plus } from 'lucide-react'
import { dietaryFilters, menuCategories } from '../../data/menu.js'
import { useCart } from '../../context/CartContext.jsx'
import { money } from '../../lib/format.js'
import { TextLink } from '../ui/Button.jsx'
import CoffeeStain from '../ui/CoffeeStain.jsx'
import DietTags from '../ui/DietTags.jsx'
import FilterTabs from '../ui/FilterTabs.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export const categoryIcons = { coffee: Coffee, droplet: Droplet, croissant: Croissant }

function MenuRow({ item, dimmed }) {
  const { add } = useCart()
  return (
    <li className={`transition-opacity duration-300 ${dimmed ? 'opacity-30' : ''}`}>
      <button type="button" disabled={dimmed} onClick={() => add(item)} aria-label={`Add ${item.name}, ${money(item.price)}, to order`}
        className="group flex min-h-12 w-full items-center gap-2 rounded-lg px-2 text-left transition enabled:hover:bg-cream">
        <span className="font-medium">{item.name}</span>
        <DietTags tags={item.tags} />
        <span aria-hidden="true" className="mt-2 min-w-3 flex-1 border-b-2 border-dotted border-[#cbb9a6]" />
        <span className="relative w-14 text-right font-semibold tabular-nums">
          <span className="transition group-enabled:group-hover:opacity-0">{money(item.price)}</span>
          <Plus aria-hidden="true" className="absolute top-0.5 right-0 size-5 text-amber-brand opacity-0 transition group-enabled:group-hover:opacity-100" />
        </span>
      </button>
    </li>
  )
}

export default function MenuHighlights() {
  const [diet, setDiet] = useState('all')
  return (
    <section id="menu" className="relative overflow-hidden bg-white py-16 md:py-24">
      <CoffeeStain className="-top-24 -right-20 w-[360px]" seed={21} opacity={0.1} />
      <div className="shell relative">
        <SectionHeading title="The Menu" subtitle="More than just coffee — though the coffee is the reason you'll come back">
          <FilterTabs label="Dietary filter" options={dietaryFilters} value={diet} onChange={setDiet} />
        </SectionHeading>
        <div className="grid gap-5 lg:grid-cols-3">
          {menuCategories.map((c) => {
            const Icon = categoryIcons[c.icon]
            return (
              <section key={c.id} className="rounded-card border border-line bg-white p-4 shadow-warm">
                <h3 className="mb-2 flex items-center gap-3 border-b border-line px-2 pt-1 pb-4 text-[1.4rem] font-semibold">
                  <Icon className="size-6 text-amber-brand" strokeWidth={1.75} aria-hidden="true" />{c.title}
                </h3>
                <ul>{c.items.map((i) => <MenuRow key={i.id} item={i} dimmed={diet !== 'all' && !i.tags.includes(diet)} />)}</ul>
              </section>
            )
          })}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
          <TextLink as="a" href="./ember-and-bloom-menu.pdf" download="Ember-and-Bloom-Menu.pdf" icon={Download}>Download Full Menu (PDF)</TextLink>
          <p className="text-sm text-bark"><b className="text-amber-brand">V</b> vegan, <b className="text-amber-brand">GF</b> gluten-free. Select an item to add it to your order.</p>
        </div>
      </div>
    </section>
  )
}
