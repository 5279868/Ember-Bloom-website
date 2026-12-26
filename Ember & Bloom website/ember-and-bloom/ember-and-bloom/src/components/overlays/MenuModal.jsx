import { useState } from 'react'
import { Plus, Search } from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'
import { useUI } from '../../context/UIContext.jsx'
import { featuredDrinks } from '../../data/drinks.js'
import { dietaryFilters, menuCategories } from '../../data/menu.js'
import { money } from '../../lib/format.js'
import Button from '../ui/Button.jsx'
import DietTags from '../ui/DietTags.jsx'
import Field from '../ui/Field.jsx'
import FilterTabs from '../ui/FilterTabs.jsx'
import Overlay from '../ui/Overlay.jsx'

// Flight and drip already live in "Brewed & Cold".
const seasonal = {
  id: 'seasonal', title: 'Seasonal',
  items: featuredDrinks.filter((d) => d.id.endsWith('latte')).map((d) => ({ ...d, note: d.description, tags: d.id.startsWith('lavender') ? ['V', 'GF'] : ['GF'] })),
}

export default function MenuModal() {
  const { add } = useCart()
  const { close } = useUI()
  const [diet, setDiet] = useState('all')
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const groups = [seasonal, ...menuCategories]
    .map((c) => ({ ...c, items: c.items.filter((i) => (diet === 'all' || i.tags.includes(diet)) && `${i.name} ${i.note}`.toLowerCase().includes(q)) }))
    .filter((c) => c.items.length)

  return (
    <Overlay wide title="Full menu" onClose={close}>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Field label="Search the menu" hideLabel type="search" placeholder="Search the menu" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Search className="pointer-events-none absolute top-3.5 right-3.5 size-5 bg-white text-bark" aria-hidden="true" />
        </div>
        <FilterTabs label="Dietary filter" options={dietaryFilters} value={diet} onChange={setDiet} />
      </div>
      {groups.length === 0 && (
        <div className="py-12 text-center"><p className="text-lg font-semibold">Nothing matches that search</p><p className="mt-1 mb-5 text-bark">Try a shorter word, or clear the filters.</p><Button variant="outline" onClick={() => { setQuery(''); setDiet('all') }}>Clear filters</Button></div>
      )}
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {groups.map((c) => (
          <section key={c.id}>
            <h3 className="border-b border-line pb-2 text-xl font-semibold">{c.title}</h3>
            <ul>
              {c.items.map((i) => (
                <li key={i.id} className="flex items-center gap-3 py-2">
                  <div className="min-w-0 flex-1"><p className="flex flex-wrap items-center gap-x-2 font-medium">{i.name}<DietTags tags={i.tags} /></p><p className="text-sm text-bark">{i.note}</p></div>
                  <span className="font-semibold tabular-nums">{money(i.price)}</span>
                  <button type="button" onClick={() => add(i)} aria-label={`Add ${i.name}`} className="grid size-11 shrink-0 place-items-center rounded-lg border border-amber-brand text-amber-brand transition hover:bg-amber-brand hover:text-cream"><Plus className="size-5" /></button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Overlay>
  )
}
