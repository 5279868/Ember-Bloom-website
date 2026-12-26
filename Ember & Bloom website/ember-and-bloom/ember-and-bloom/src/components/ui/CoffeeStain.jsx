import { useId } from 'react'

/** Mug-ring watermark. Turbulence roughens the ring so no two look stamped. */
export default function CoffeeStain({ className = '', seed = 3, opacity = 0.13 }) {
  const id = useId()
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={`pointer-events-none absolute ${className}`} style={{ opacity }}>
      <defs>
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4" seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="26" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed={seed + 5} result="m" />
          <feColorMatrix in="m" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 3.2 0 0 -0.95" result="a" />
          <feComposite in="d" in2="a" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#${id})`} fill="none" stroke="#92400e">
        <circle cx="200" cy="200" r="150" strokeWidth="13" />
        <circle cx="203" cy="198" r="139" strokeWidth="4" opacity=".7" />
        <circle cx="200" cy="200" r="146" fill="#92400e" fillOpacity=".16" stroke="none" />
        <circle cx="372" cy="318" r="7" fill="#92400e" stroke="none" />
        <circle cx="352" cy="352" r="4" fill="#92400e" stroke="none" />
      </g>
    </svg>
  )
}
