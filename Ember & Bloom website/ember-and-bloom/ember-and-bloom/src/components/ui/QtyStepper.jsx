import { Minus, Plus } from 'lucide-react'

const btn = 'grid size-11 place-items-center transition hover:bg-cream hover:text-amber-brand'

export default function QtyStepper({ name, qty, onChange }) {
  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border border-line">
      <button type="button" className={btn} aria-label={`One fewer ${name}`} onClick={() => onChange(qty - 1)}><Minus className="size-4" /></button>
      <span className="w-7 text-center font-semibold tabular-nums" aria-live="polite">{qty}</span>
      <button type="button" className={btn} aria-label={`One more ${name}`} onClick={() => onChange(qty + 1)}><Plus className="size-4" /></button>
    </div>
  )
}
