import { motion } from 'motion/react'
import heroDesktop from '../../assets/images/hero-barista.webp'
import heroMobile from '../../assets/images/hero-barista-mobile.webp'
import { useUI } from '../../context/UIContext.jsx'
import Button from '../ui/Button.jsx'

const stats = ['Est. 2018', '4 Locations', '12 Origin Partners']

export default function Hero() {
  const { open } = useUI()
  return (
    <section id="top" className="relative isolate flex h-[70vh] min-h-[540px] items-end overflow-hidden bg-roast text-cream md:h-[90vh] md:max-h-[980px] md:min-h-[600px] lg:items-center">
      <motion.picture className="absolute inset-0 -z-20 origin-[30%_40%]" initial={{ scale: 1.07 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: [0.2, 0.7, 0.2, 1] }}>
        <source media="(min-width: 1024px)" srcSet={heroDesktop} />
        <img src={heroMobile} alt="A barista laughing behind the espresso machine, portafilter in hand, in a sunlit wood-lined cafe" fetchPriority="high" className="size-full object-cover object-[50%_20%] lg:object-[62%_38%]" />
      </motion.picture>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(41,25,12,0.94)_8%,rgba(41,25,12,0.72)_48%,rgba(41,25,12,0.08)_82%)] lg:bg-[linear-gradient(to_right,rgba(41,25,12,0.7),rgba(41,25,12,0.62)_38%,transparent_78%)]" />

      <div className="shell pb-8 md:pb-14 lg:pb-0">
        <div className="mx-auto max-w-[600px] text-center lg:mx-0 lg:text-left">
          <h1 className="text-[2.35rem] leading-[1.06] font-semibold sm:text-[3.2rem] lg:text-[4rem]">Roasted with intention. Brewed with care.</h1>
          <p className="mx-auto mt-4 max-w-[46ch] text-base text-cream/95 lg:mx-0 lg:mt-6 lg:text-[1.2rem] lg:leading-relaxed">
            Single-origin, small-batch coffee — roasted in-house every morning in Portland&rsquo;s Pearl District
          </p>
          <div className="mt-6 flex justify-center gap-2.5 lg:mt-9 lg:justify-start lg:gap-4">
            <Button as="a" href="#menu" variant="outlineLight" className="flex-1 !px-3 sm:flex-none sm:!px-7 lg:min-h-[52px]">View Our Menu</Button>
            <Button className="flex-1 !px-3 sm:flex-none sm:!px-7 lg:min-h-[52px]" onClick={() => open('order')}>Order for Pickup</Button>
          </div>
          <ul className="mt-6 flex justify-center text-sm font-medium lg:mt-10 lg:justify-start lg:text-base">
            {stats.map((s, i) => (
              <li key={s} className="whitespace-nowrap">{i > 0 && <span aria-hidden="true" className="px-2 sm:px-3">·</span>}{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
