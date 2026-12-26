import { CircleCheck } from 'lucide-react'
import roastery from '../../assets/images/roastery-drum.webp'
import { useCart } from '../../context/CartContext.jsx'
import { useUI } from '../../context/UIContext.jsx'
import { infoPanels } from '../../data/info.js'
import { emailError, money, nameError, nextSaturdays } from '../../lib/format.js'
import { useForm } from '../../lib/useForm.js'
import Button from '../ui/Button.jsx'
import Field from '../ui/Field.jsx'
import Overlay from '../ui/Overlay.jsx'
import { StampCard } from '../sections/NewsletterLoyalty.jsx'

function Done({ title, children }) {
  const { close } = useUI()
  return (
    <div role="status">
      <CircleCheck className="size-11 text-amber-brand" strokeWidth={1.5} aria-hidden="true" />
      <h3 className="mt-3 text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-bark">{children}</p>
      <p className="mt-2 text-sm text-bark">Demo form: nothing was sent.</p>
      <Button className="mt-6" onClick={close}>Close</Button>
    </div>
  )
}

export function RoasteryModal() {
  const { close } = useUI()
  const dates = nextSaturdays()
  const f = useForm({ name: '', email: '', date: dates[0], party: '2' }, { name: nameError, email: emailError })
  return (
    <Overlay title="Visit our roastery" subtitle="1028 NW Glisan St, Pearl District" onClose={close}>
      {f.sent ? <Done title={`Tour booked for ${f.values.date}`}>See you at 10am, {f.values.name.trim()}. We have you down for {f.values.party}.</Done> : (
        <>
          <img src={roastery} alt="Dark roasted beans turning in the cooling tray of a drum roaster" className="mb-5 aspect-[2/1] w-full rounded-card object-cover" />
          <p className="mb-5 text-bark">Watch a 15-kilo batch go from green to roasted, then taste it beside two others. Tours run on Saturdays at 10am and are free.</p>
          <form noValidate onSubmit={f.onSubmit} className="grid gap-4 sm:grid-cols-2">
            <Field as="select" label="Saturday" name="date" {...f.bind('date')}>{dates.map((d) => <option key={d}>{d}</option>)}</Field>
            <Field as="select" label="Party size" name="party" {...f.bind('party')}>{['1', '2', '3', '4', '5', '6'].map((n) => <option key={n}>{n}</option>)}</Field>
            <Field label="Name" name="name" autoComplete="name" {...f.bind('name')} />
            <Field label="Email" name="email" type="email" autoComplete="email" {...f.bind('email')} />
            <Button type="submit" className="h-12 sm:col-span-2">Book the tour</Button>
          </form>
        </>
      )}
    </Overlay>
  )
}

export function RewardsModal() {
  const { close } = useUI()
  const f = useForm({ name: '', email: '' }, { name: nameError, email: emailError })
  return (
    <Overlay title="Join Ember Rewards" subtitle="1 point per dollar, a free drink at 50 points" onClose={close}>
      <div className="mb-7 flex justify-center pt-2"><StampCard filled={f.sent ? 1 : 0} /></div>
      {f.sent ? <Done title={`Welcome, ${f.values.name.trim()}`}>Your first stamp is on us.</Done> : (
        <form noValidate onSubmit={f.onSubmit} className="grid gap-4">
          <Field label="Name" name="name" autoComplete="name" {...f.bind('name')} />
          <Field label="Email" name="email" type="email" autoComplete="email" {...f.bind('email')} />
          <Button type="submit" className="h-12">Join Rewards</Button>
        </form>
      )}
    </Overlay>
  )
}

export function ContactModal() {
  const { close } = useUI()
  const f = useForm({ name: '', email: '', message: '' }, {
    name: nameError, email: emailError,
    message: (v) => (v.trim().length < 10 ? 'Write a message of at least 10 characters.' : ''),
  })
  return (
    <Overlay title="Contact us" subtitle="We usually reply within one working day." onClose={close}>
      {f.sent ? <Done title="Message ready">Thanks, {f.values.name.trim()}. A live site would send this to the team now.</Done> : (
        <form noValidate onSubmit={f.onSubmit} className="grid gap-4">
          <Field label="Name" name="name" autoComplete="name" {...f.bind('name')} />
          <Field label="Email" name="email" type="email" autoComplete="email" {...f.bind('email')} />
          <Field as="textarea" label="Message" name="message" {...f.bind('message')} />
          <Button type="submit" className="h-12">Send message</Button>
        </form>
      )}
    </Overlay>
  )
}

export function GiftModal() {
  const { close } = useUI()
  const { add } = useCart()
  return (
    <Overlay title="Gift cards" subtitle="Good at all four cafes and in the online shop" onClose={close}>
      <div className="grid grid-cols-2 gap-3">
        {[15, 25, 50, 100].map((v) => (
          <button key={v} type="button" onClick={() => { close(); add({ id: `gift-${v}`, name: `Gift card, ${money(v)}`, price: v }) }}
            className="brick flex aspect-[8/5] flex-col justify-between rounded-card p-4 text-left text-cream transition hover:-translate-y-0.5 hover:shadow-warm-lg">
            <span className="text-sm">Add to cart</span><span className="font-serif text-3xl font-semibold">${v}</span>
          </button>
        ))}
      </div>
    </Overlay>
  )
}

export function InfoModal({ panel }) {
  const { close, open } = useUI()
  const { title, body, action } = infoPanels[panel]
  return (
    <Overlay title={title} onClose={close}>
      <div className="space-y-4">{body.map((p) => <p key={p}>{p}</p>)}</div>
      {action && <Button className="mt-6" onClick={() => open(action.open)}>{action.label}</Button>}
    </Overlay>
  )
}
