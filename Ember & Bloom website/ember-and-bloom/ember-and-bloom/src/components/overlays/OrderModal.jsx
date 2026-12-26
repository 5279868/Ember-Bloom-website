import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'
import { useUI } from '../../context/UIContext.jsx'
import { locations } from '../../data/locations.js'
import { featuredDrinks } from '../../data/drinks.js'
import { menuCategories } from '../../data/menu.js'
import { money, pickupSlots } from '../../lib/format.js'
import Button from '../ui/Button.jsx'
import DietTags from '../ui/DietTags.jsx'
import Field from '../ui/Field.jsx'
import FilterTabs from '../ui/FilterTabs.jsx'
import Overlay from '../ui/Overlay.jsx'
import QtyStepper from '../ui/QtyStepper.jsx'

const tabs = [{ id: 'seasonal', label: 'Seasonal' }, { id: 'espresso', label: 'Espresso' }, { id: 'brewed', label: 'Brewed & cold' }, { id: 'food', label: 'Food' }]
const seasonal = featuredDrinks.map((d) => ({ ...d, note: d.description, tags: [] }))

export default function OrderModal({ pickup, setPickup }) {
  const { items, add, setQty, count, subtotal } = useCart()
  const { close, open } = useUI()
  const [tab, setTab] = useState('seasonal')
  const cafe = locations.find((l) => l.id === pickup.location)
  const { day, slots } = pickupSlots(cafe)
  const time = slots.includes(pickup.time) ? pickup.time : slots[0]
  const list = tab === 'seasonal' ? seasonal : menuCategories.find((c) => c.id === tab).items

  return (
    <Overlay
      wide
      title="Order for pickup"
      subtitle="Choose a cafe and a time, then add what you'd like."
      onClose={close}
      footer={
        <div className="flex items-center justify-between gap-4">
          <p className="text-[0.95rem]"><b className="block text-base">{count} {count === 1 ? 'item' : 'items'}, {money(subtotal)}</b><span className="text-bark">{cafe.name}, {day.toLowerCase()} at {time}</span></p>
          <Button disabled={!count} onClick={() => open('cart')}>Review order</Button>
        </div>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field as="select" label="Cafe" value={pickup.location} onChange={(e) => setPickup({ ...pickup, location: e.target.value })}>
          {locations.map((l) => <option key={l.id} value={l.id}>{l.name}, {l.address}</option>)}
        </Field>
        <Field as="select" label={`Pickup time, ${day.toLowerCase()}`} value={time} onChange={(e) => setPickup({ ...pickup, time: e.target.value })}>
          {slots.map((s) => <option key={s}>{s}</option>)}
        </Field>
      </div>
      <div className="mt-6 mb-3"><FilterTabs label="Menu category" options={tabs} value={tab} onChange={setTab} /></div>
      <ul className="grid sm:grid-cols-2 sm:gap-x-8">
        {list.map((i) => {
          const line = items.find((c) => c.id === i.id)
          return (
            <li key={i.id} className="flex items-center gap-3 border-b border-line py-3">
              {i.image && <img src={i.image} alt="" className="size-16 shrink-0 rounded-lg object-cover" />}
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-x-2 leading-snug font-semibold">{i.name}<DietTags tags={i.tags} /></p>
                {!i.image && <p className="text-sm text-bark">{i.note}</p>}
                <p className="text-[0.95rem] font-medium text-amber-brand tabular-nums">{money(i.price)}</p>
              </div>
              {line ? <QtyStepper name={i.name} qty={line.qty} onChange={(q) => setQty(i.id, q)} /> : (
                <button type="button" onClick={() => add(i)} aria-label={`Add ${i.name}`} className="grid size-11 shrink-0 place-items-center rounded-lg bg-amber-brand text-cream transition hover:bg-amber-deep"><Plus className="size-5" /></button>
              )}
            </li>
          )
        })}
      </ul>
    </Overlay>
  )
}
