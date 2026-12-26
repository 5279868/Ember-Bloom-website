import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, FreeMode, Keyboard } from 'swiper/modules'
import 'swiper/css'
import { Plus } from 'lucide-react'
import { featuredDrinks } from '../../data/drinks.js'
import { useCart } from '../../context/CartContext.jsx'
import { useUI } from '../../context/UIContext.jsx'
import { useCarousel } from '../../lib/useCarousel.js'
import { money } from '../../lib/format.js'
import { TextLink } from '../ui/Button.jsx'
import CarouselArrows from '../ui/CarouselArrows.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

function DrinkCard({ drink }) {
  const { add } = useCart()
  return (
    <article className="group flex h-full w-[280px] flex-col overflow-hidden rounded-card border border-line bg-white transition-shadow duration-300 hover:shadow-warm-lg">
      <div className="aspect-[4/5] overflow-hidden rounded-card">
        <img src={drink.image} alt={drink.alt} width="900" height="1125" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-xl leading-snug font-semibold">{drink.name}</h3>
        <p className="mt-1 text-lg font-semibold text-amber-brand tabular-nums">{money(drink.price)}</p>
        <p className="mt-2 mb-4 text-[0.95rem] leading-relaxed text-bark">{drink.description}</p>
        <button type="button" onClick={() => add(drink)} aria-label={`Add ${drink.name} to order`} className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-amber-brand font-semibold text-amber-brand transition hover:bg-amber-brand hover:text-cream">
          <Plus className="size-4" aria-hidden="true" /> Add to order
        </button>
      </div>
    </article>
  )
}

export default function FeaturedDrinks() {
  const { open } = useUI()
  const { swiper, state, handlers } = useCarousel()
  return (
    <section aria-label="What's Brewing" className="overflow-hidden bg-white py-16 md:py-24">
      <div className="shell">
        <SectionHeading title="What's Brewing" subtitle="Seasonal favorites and everyday essentials">
          <CarouselArrows swiper={swiper} state={state} label="drinks" />
        </SectionHeading>
        <Swiper modules={[A11y, FreeMode, Keyboard]} slidesPerView="auto" spaceBetween={24} breakpoints={{ 1280: { spaceBetween: 40 } }} watchOverflow keyboard={{ enabled: true }} freeMode={{ enabled: true, sticky: true }} className="bleed" {...handlers}>
          {featuredDrinks.map((d) => <SwiperSlide key={d.id} className="!flex !w-[280px]"><DrinkCard drink={d} /></SwiperSlide>)}
        </Swiper>
        <TextLink className="mt-8" onClick={() => open('menu')}>See Full Menu</TextLink>
      </div>
    </section>
  )
}
