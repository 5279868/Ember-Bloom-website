import { motion } from 'motion/react'
import { Menu, ShoppingBag } from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'
import { useUI } from '../../context/UIContext.jsx'
import Button from '../ui/Button.jsx'
import Logo from '../ui/Logo.jsx'

export const navLinks = [
  { id: 'menu', label: 'Menu' },
  { id: 'our-story', label: 'Our Story' },
  { id: 'roastery', label: 'Roastery', open: 'roastery' },
  { id: 'locations', label: 'Locations' },
  { id: 'shop', label: 'Shop Online' },
]

export default function Navbar({ active }) {
  const { count } = useCart()
  const { open } = useUI()
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-1 sm:gap-2 md:h-[74px]">
        <a href="#top" className="-ml-1 flex min-h-11 items-center px-1" aria-label="Ember & Bloom, back to top"><Logo /></a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={l.open ? (e) => { e.preventDefault(); open(l.open) } : undefined} aria-current={active === l.id ? 'location' : undefined}
                  className={`relative flex min-h-11 items-center px-3.5 text-[0.95rem] font-medium transition-colors hover:text-amber-brand ${active === l.id ? 'text-amber-brand' : ''}`}>
                  {l.label}
                  {active === l.id && <motion.span layoutId="nav-mark" className="absolute inset-x-3.5 bottom-1.5 h-0.5 rounded bg-amber-brand" />}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center sm:gap-1.5">
          <Button className="!px-2.5 !text-[0.8125rem] min-[390px]:!px-3 sm:!px-5 sm:!text-[0.95rem]" onClick={() => open('order')}>Order Ahead</Button>
          <button type="button" onClick={() => open('cart')} aria-label={`Cart, ${count} ${count === 1 ? 'item' : 'items'}`} className="relative grid size-11 place-items-center rounded-lg transition hover:text-amber-brand">
            <ShoppingBag className="size-[22px]" />
            <motion.span key={count} initial={count ? { scale: 1.5 } : false} animate={{ scale: 1 }}
              className="absolute top-0.5 right-0 grid h-[19px] min-w-[19px] place-items-center rounded-full bg-roast px-1 text-xs font-bold text-cream tabular-nums">{count}</motion.span>
          </button>
          <button type="button" onClick={() => open('nav')} aria-label="Open navigation" className="-mr-2 grid size-11 place-items-center rounded-lg lg:hidden"><Menu className="size-6" /></button>
        </div>
      </div>
    </header>
  )
}
