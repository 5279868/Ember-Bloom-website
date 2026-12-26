import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CircleCheck, Coffee, ShoppingBag, Trash2 } from 'lucide-react'
import { useCart } from '../../context/CartContext.jsx'
import { useUI } from '../../context/UIContext.jsx'
import { featuredDrinks } from '../../data/drinks.js'
import { money } from '../../lib/format.js'
import Button from '../ui/Button.jsx'
import Overlay from '../ui/Overlay.jsx'
import QtyStepper from '../ui/QtyStepper.jsx'

const imageFor = Object.fromEntries(featuredDrinks.map((d) => [d.id, d.image]))

function CartLine({ item }) {
  const { setQty, remove } = useCart()
  const image = item.image ?? imageFor[item.id]
  return (
    <motion.li layout exit={{ opacity: 0, x: 40 }} transition={{ duration: 0.2 }} className="flex gap-4 border-b border-line py-4 first:pt-0">
      <span className="grid size-20 shrink-0 place-items-center overflow-hidden rounded-lg bg-cream text-amber-brand">
        {image ? <img src={image} alt="" className="size-full object-cover" /> : <Coffee className="size-7" strokeWidth={1.5} aria-hidden="true" />}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-3"><h3 className="leading-snug font-semibold">{item.name}</h3><span className="font-semibold tabular-nums">{money(item.price * item.qty)}</span></div>
        <p className="text-sm text-bark">{item.kind === 'ship' ? 'Ships to you, 12oz bag' : 'Cafe pickup'}</p>
        <div className="mt-2 flex items-center justify-between">
          <QtyStepper name={item.name} qty={item.qty} onChange={(q) => (q < 1 ? remove(item) : setQty(item.id, q))} />
          <button type="button" onClick={() => remove(item)} aria-label={`Remove ${item.name}`} className="grid size-11 place-items-center rounded-lg text-bark transition hover:bg-cream hover:text-amber-brand"><Trash2 className="size-5" /></button>
        </div>
      </div>
    </motion.li>
  )
}

export default function CartDrawer() {
  const { items, count, subtotal, clear } = useCart()
  const { close, open, toast } = useUI()
  const [done, setDone] = useState(null)

  if (done) {
    return (
      <Overlay side="right" title="That's the end of the demo" onClose={close} footer={<Button className="h-12 w-full" onClick={close}>Back to the site</Button>}>
        <CircleCheck className="size-12 text-amber-brand" strokeWidth={1.5} aria-hidden="true" />
        <p className="mt-4 text-lg">Your cart of {done.count} {done.count === 1 ? 'item' : 'items'} came to <b>{money(done.total)}</b>.</p>
        <p className="mt-3 text-bark">This is a front-end project, so no order was placed and no payment was taken.</p>
      </Overlay>
    )
  }

  return (
    <Overlay
      side="right"
      title="Your cart"
      subtitle={count ? `${count} ${count === 1 ? 'item' : 'items'}` : undefined}
      onClose={close}
      footer={items.length > 0 && (
        <>
          <div className="mb-1 flex justify-between text-lg font-semibold"><span>Subtotal</span><span className="tabular-nums">{money(subtotal)}</span></div>
          <p className="mb-4 text-sm text-bark">Worth {Math.floor(subtotal)} Ember Rewards points. Demo checkout, no payment is taken.</p>
          <Button className="h-12 w-full" onClick={() => { setDone({ count, total: subtotal }); clear() }}>Check out</Button>
        </>
      )}
    >
      {items.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center text-center">
          <ShoppingBag className="size-12 text-amber-brand" strokeWidth={1.25} aria-hidden="true" />
          <h3 className="mt-4 text-xl font-semibold">Your cart is empty</h3>
          <p className="mt-1 max-w-[30ch] text-bark">Start a pickup order, or choose a bag to brew at home.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={() => open('order')}>Order for Pickup</Button>
            <Button variant="outline" onClick={() => open('shop')}>Shop coffee</Button>
          </div>
        </div>
      ) : (
        <>
          <ul><AnimatePresence initial={false}>{items.map((i) => <CartLine key={i.id} item={i} />)}</AnimatePresence></ul>
          <button type="button" onClick={() => { clear(); toast('Cart emptied') }} className="mt-2 min-h-11 text-[0.95rem] font-medium text-bark underline underline-offset-4 hover:text-amber-brand">Empty cart</button>
        </>
      )}
    </Overlay>
  )
}
