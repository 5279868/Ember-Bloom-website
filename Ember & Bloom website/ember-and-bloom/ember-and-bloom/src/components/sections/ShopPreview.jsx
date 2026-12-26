import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, Keyboard } from 'swiper/modules'
import 'swiper/css'
import { products } from '../../data/products.js'
import { useUI } from '../../context/UIContext.jsx'
import { useCarousel } from '../../lib/useCarousel.js'
import { TextLink } from '../ui/Button.jsx'
import CarouselArrows from '../ui/CarouselArrows.jsx'
import CoffeeStain from '../ui/CoffeeStain.jsx'
import ProductCard from '../ui/ProductCard.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function ShopPreview() {
  const { open } = useUI()
  const { swiper, state, handlers } = useCarousel()
  return (
    <section id="shop" className="relative overflow-hidden bg-cream py-16 md:py-24">
      <CoffeeStain className="-top-20 -left-32 w-[400px]" seed={14} />
      <div className="shell relative">
        <SectionHeading title="Brew at Home" subtitle="Our freshly roasted beans — delivered to your door within 48 hours of roasting">
          <CarouselArrows swiper={swiper} state={state} label="coffees" />
        </SectionHeading>
        <Swiper modules={[A11y, Keyboard]} slidesPerView="auto" spaceBetween={20} watchOverflow keyboard={{ enabled: true }} className="bleed" {...handlers}>
          {products.filter((p) => p.featured).map((p) => (
            <SwiperSlide key={p.id} className="!flex !w-[300px] lg:!w-[calc((100%-40px)/3)]"><ProductCard product={p} /></SwiperSlide>
          ))}
        </Swiper>
        <TextLink className="mt-8" onClick={() => open('shop')}>Shop All Coffee</TextLink>
      </div>
    </section>
  )
}
