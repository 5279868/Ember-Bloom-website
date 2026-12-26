import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { useUI } from './context/UIContext.jsx'
import { scrollToId } from './lib/scroll.js'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './components/sections/Hero.jsx'
import FeaturedDrinks from './components/sections/FeaturedDrinks.jsx'
import OriginStory from './components/sections/OriginStory.jsx'
import MenuHighlights from './components/sections/MenuHighlights.jsx'
import SocialProof from './components/sections/SocialProof.jsx'
import Locations from './components/sections/Locations.jsx'
import ShopPreview from './components/sections/ShopPreview.jsx'
import NewsletterLoyalty from './components/sections/NewsletterLoyalty.jsx'
import Toast from './components/ui/Toast.jsx'
import NavDrawer from './components/overlays/NavDrawer.jsx'
import CartDrawer from './components/overlays/CartDrawer.jsx'
import OrderModal from './components/overlays/OrderModal.jsx'
import MenuModal from './components/overlays/MenuModal.jsx'
import ShopModal from './components/overlays/ShopModal.jsx'
import { ContactModal, GiftModal, InfoModal, RewardsModal, RoasteryModal } from './components/overlays/FormModals.jsx'

const overlays = {
  nav: NavDrawer, cart: CartDrawer, order: OrderModal, menu: MenuModal, shop: ShopModal,
  roastery: RoasteryModal, rewards: RewardsModal, contact: ContactModal, gift: GiftModal, info: InfoModal,
}

/** The section crossing the middle of the screen, for the nav highlight. */
function useActiveSection(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setActive((now) => (e.isIntersecting ? e.target.id : now === e.target.id ? null : now))),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [ids])
  return active
}
const sectionIds = ['our-story', 'menu', 'locations', 'shop']

export default function App() {
  const { overlay } = useUI()
  const active = useActiveSection(sectionIds)
  const [pickup, setPickup] = useState({ location: 'pearl', time: '' })
  const [highlighted, setHighlighted] = useState(null)
  const timer = useRef()

  const showLocation = useCallback((id) => {
    scrollToId(`location-${id}`)
    setHighlighted(id)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setHighlighted(null), 3200)
  }, [])

  const [name, panel] = overlay?.split(':') ?? []
  const Active = overlays[name]
  return (
    <>
      <Navbar active={active} />
      <main>
        <Hero />
        <FeaturedDrinks />
        <OriginStory />
        <MenuHighlights />
        <SocialProof />
        <Locations highlighted={highlighted} />
        <ShopPreview />
        <NewsletterLoyalty />
      </main>
      <Footer onLocation={showLocation} />
      <AnimatePresence mode="wait">
        {Active && <Active key={overlay} panel={panel} pickup={pickup} setPickup={setPickup} />}
      </AnimatePresence>
      <Toast />
    </>
  )
}
