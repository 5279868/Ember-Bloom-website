import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'
import { money } from '../../lib/format.js'
import Button from './Button.jsx'

export default function ProductCard({ product: p }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  const onAdd = () => {
    add(p, 'ship')
    setAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 1400)
  }
  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-card border border-line bg-white transition-shadow duration-300 hover:shadow-warm-lg">
      <div className="relative aspect-square overflow-hidden bg-[#c9ab8c]">
        <img src={p.image} alt={`White 12oz bag of ${p.name} with a kraft paper label`} width="900" height="900" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-sm font-semibold text-amber-brand">{p.roast} Roast</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-[1.4rem] leading-tight font-semibold">{p.name}</h3>
          <p className="text-lg font-semibold text-amber-brand tabular-nums">{money(p.price)}</p>
        </div>
        <p className="mt-1.5 text-[0.95rem] text-bark">{p.origin}, 12oz bag</p>
        <p className="mt-3 mb-5"><span className="text-bark">Tasting notes:</span> {p.notes.join(', ')}</p>
        <Button className="mt-auto w-full" onClick={onAdd} aria-label={`Add ${p.name} to cart`}>{added ? <><Check className="size-4" aria-hidden="true" /> Added</> : 'Add to Cart'}</Button>
      </div>
    </article>
  )
}
