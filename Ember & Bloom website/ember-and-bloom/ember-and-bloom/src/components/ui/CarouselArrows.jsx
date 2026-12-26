import { ArrowLeft, ArrowRight } from 'lucide-react'

/** Prev/next buttons for a Swiper instance; hidden when every slide already fits. */
export default function CarouselArrows({ swiper, state, label }) {
  if (state.locked) return null
  const cls = 'grid size-11 place-items-center rounded-full border border-amber-brand text-amber-brand transition hover:bg-amber-brand hover:text-cream disabled:cursor-default disabled:border-line disabled:text-bark/50 disabled:hover:bg-transparent'
  return (
    <div className="hidden gap-2 sm:flex">
      <button type="button" className={cls} aria-label={`Previous ${label}`} disabled={state.start} onClick={() => swiper?.slidePrev()}><ArrowLeft className="size-5" /></button>
      <button type="button" className={cls} aria-label={`Next ${label}`} disabled={state.end} onClick={() => swiper?.slideNext()}><ArrowRight className="size-5" /></button>
    </div>
  )
}
