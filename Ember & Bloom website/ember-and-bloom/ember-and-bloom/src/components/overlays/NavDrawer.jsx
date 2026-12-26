import { useUI } from '../../context/UIContext.jsx'
import { scrollToId } from '../../lib/scroll.js'
import { navLinks } from '../layout/Navbar.jsx'
import Button from '../ui/Button.jsx'
import Overlay from '../ui/Overlay.jsx'

export default function NavDrawer() {
  const { close, open } = useUI()
  return (
    <Overlay side="right" title="Ember & Bloom" onClose={close} footer={<Button className="h-12 w-full" onClick={() => open('order')}>Order Ahead</Button>}>
      <nav aria-label="Mobile">
        <ul className="divide-y divide-line">
          {navLinks.map((l) => (
            <li key={l.id}><a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); if (l.open) return open(l.open); close(); scrollToId(l.id) }} className="flex min-h-16 items-center font-serif text-2xl font-semibold transition hover:text-amber-brand">{l.label}</a></li>
          ))}
        </ul>
      </nav>
    </Overlay>
  )
}
