import { useId } from 'react'
import { motion } from 'motion/react'

/** Pill toggle group with a sliding highlight. options: [{ id, label }] */
export default function FilterTabs({ label, options, value, onChange }) {
  const id = useId()
  return (
    <div role="group" aria-label={label} className="flex max-w-full gap-1 overflow-x-auto rounded-xl border border-line bg-cream p-1 [scrollbar-width:none]">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={`relative min-h-11 shrink-0 rounded-lg px-4 text-[0.95rem] font-medium whitespace-nowrap transition-colors ${value === o.id ? 'text-cream' : 'text-roast hover:text-amber-brand'}`}
        >
          {value === o.id && <motion.span layoutId={id} className="absolute inset-0 rounded-lg bg-amber-brand" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
          <span className="relative">{o.label}</span>
        </button>
      ))}
    </div>
  )
}
