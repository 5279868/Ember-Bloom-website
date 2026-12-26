import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import beans from '../../assets/images/origin-beans.webp'
import cherries from '../../assets/images/coffee-cherries.webp'
import { useUI } from '../../context/UIContext.jsx'
import { TextLink } from '../ui/Button.jsx'
import CoffeeStain from '../ui/CoffeeStain.jsx'

export default function OriginStory() {
  const { open } = useUI()
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], still ? ['0%', '0%'] : ['-5%', '5%'])

  return (
    <section id="our-story" ref={ref} className="relative overflow-hidden bg-cream">
      <CoffeeStain className="-right-28 -bottom-32 w-[420px]" seed={8} />
      <div className="grid md:grid-cols-2">
        <div className="relative h-[380px] sm:h-[460px] md:h-auto md:min-h-[720px]">
          <div className="absolute inset-0 overflow-hidden">
            <motion.img style={{ y }} src={beans} alt="Freshly roasted coffee beans in a wooden sorting bowl, lit from the side" className="absolute -top-[6%] h-[112%] w-full object-cover" />
          </div>
          <img src={cherries} alt="A hand holding a branch of ripening coffee cherries" className="absolute right-4 -bottom-10 size-36 rounded-card border-[6px] border-cream object-cover shadow-warm-lg sm:size-44 md:-right-12 md:bottom-16 md:size-48 lg:-right-16 lg:size-60" />
        </div>
        <div className="flex items-center px-[clamp(16px,4vw,24px)] pt-20 pb-16 md:py-24 md:pr-8 md:pl-20 lg:pl-28 xl:pl-32">
          <div className="max-w-[540px]">
            <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-amber-brand">OUR STORY</p>
            <h2 className="text-[2.1rem] leading-[1.1] font-semibold sm:text-[2.5rem] lg:text-[2.75rem]">From seed to cup, we know every hand that touches your coffee</h2>
            <div className="mt-6 space-y-5 text-[1.05rem] leading-relaxed text-bark">
              <p>Ember &amp; Bloom was born in a 200-square-foot garage in 2018, when our founder Maya Chen started roasting beans she&rsquo;d sourced directly from a women&rsquo;s cooperative in Huila, Colombia. Today, we partner with 12 farming communities across Ethiopia, Colombia, Guatemala, and Indonesia — paying 40% above fair-trade prices.</p>
              <p>Every batch is roasted in small 15-kilo lots at our Pearl District roastery, profiled to bring out the unique character of each origin. No dark-roast shortcuts. No commodity blends. Just honest, traceable coffee.</p>
            </div>
            <div className="mt-6">
              <TextLink className="text-lg" onClick={() => open('roastery')}>Visit Our Roastery</TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
