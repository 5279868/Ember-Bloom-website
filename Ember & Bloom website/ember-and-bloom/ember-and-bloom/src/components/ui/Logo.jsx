/** Icon mark: a coffee bean with a three-petal bloom growing from its tip. */
export function LogoMark({ className = 'size-8', seam = '#fffbeb' }) {
  return (
    <svg viewBox="4 2 24 28" className={className} aria-hidden="true">
      <ellipse cx="15" cy="20.500" rx="5.800" ry="8" transform="rotate(24 15 20.500)" fill="currentColor" />
      <path d="M17.600 13.600c-3.400 3.500.6 7.100-3.600 13.400" fill="none" stroke={seam} strokeWidth="1.500" strokeLinecap="round" />
      <path d="M18.300 12.300c-1.100-4.200 1-7.400 4.100-8.400 1.100 3.200 0 6.800-4.100 8.400zM18.300 12.300c1.600-3.200 5.300-4.200 8.400-2.700-1.600 3.200-5.300 4.300-8.400 2.700zM18.300 12.300c-3.200-1-5.800-3.700-5.300-6.900 3.200.3 5.300 3.200 5.300 6.900z" fill="currentColor" />
    </svg>
  )
}

export default function Logo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-1 sm:gap-2">
      <LogoMark className={`h-7 w-6 shrink-0 sm:h-9 sm:w-8 ${light ? 'text-cream' : 'text-amber-brand'}`} seam={light ? '#1c0f06' : '#fffbeb'} />
      <span className="font-serif text-[0.95rem] min-[390px]:text-[1.05rem] font-bold whitespace-nowrap sm:text-[1.4rem]">Ember &amp; Bloom</span>
    </span>
  )
}
