import { useState } from 'react'
import { motion } from 'motion/react'
import { CircleCheck } from 'lucide-react'
import { useUI } from '../../context/UIContext.jsx'
import { emailError } from '../../lib/format.js'
import Button, { TextLink } from '../ui/Button.jsx'
import Field from '../ui/Field.jsx'
import { LogoMark } from '../ui/Logo.jsx'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const problem = emailError(email)
    setError(problem)
    if (!problem) setSent(email.trim())
  }

  return (
    <div className="md:pr-12 lg:pr-20">
      <h2 className="text-[2.1rem] leading-tight font-semibold sm:text-[2.75rem]">Stay in the Loop</h2>
      <p className="mt-3 max-w-[46ch] text-[1.1rem] text-bark">Weekly brew tips, new origin drops, and 10% off your first online order</p>
      {sent ? (
        <div role="status" className="mt-7 flex max-w-[540px] items-start gap-3 rounded-card border border-line bg-cream p-4">
          <CircleCheck className="mt-0.5 size-5 shrink-0 text-amber-brand" aria-hidden="true" />
          <p><b>Subscribed.</b> <span className="break-all">{sent}</span> is on the list. <button type="button" className="font-semibold text-amber-brand underline underline-offset-4" onClick={() => { setSent(''); setEmail('') }}>Use a different email</button></p>
        </div>
      ) : (
        <form noValidate onSubmit={submit} className="mt-7 flex max-w-[540px] flex-col gap-3 sm:flex-row sm:items-start">
          <Field className="flex-1" label="Email address" hideLabel type="email" autoComplete="email" placeholder="name@example.com" value={email} error={error}
            onChange={(e) => { setEmail(e.target.value); if (error) setError(emailError(e.target.value)) }} />
          <Button type="submit" className="h-12 !px-7">Subscribe</Button>
        </form>
      )}
      <p className="mt-3 text-sm text-bark">No spam. Just coffee. Unsubscribe anytime.</p>
    </div>
  )
}

export function StampCard({ filled = 7 }) {
  return (
    <div aria-hidden="true" className="relative w-full max-w-[300px] -rotate-3 rounded-card bg-roast p-4 text-cream shadow-warm-lg transition-transform duration-500 hover:rotate-0">
      <div className="flex items-center justify-between"><span className="font-serif text-lg font-semibold">Ember Rewards</span><LogoMark className="h-7 w-6" seam="#3c1a0b" /></div>
      <div className="mt-3 grid grid-cols-5 gap-2">
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="grid aspect-square place-items-center rounded-full border border-dashed border-cream/45">
            {i < filled && (
              <motion.span className="grid size-full place-items-center rounded-full bg-cream text-amber-brand" initial={{ scale: 1.5, rotate: -24 }} whileInView={{ scale: 1, rotate: (i % 3) * 9 - 9 }} viewport={{ once: true }} transition={{ delay: i * 0.07, type: 'spring', stiffness: 480, damping: 22 }}>
                <LogoMark className="h-6 w-5" />
              </motion.span>
            )}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function NewsletterLoyalty() {
  const { open } = useUI()
  return (
    <section aria-label="Newsletter and rewards" className="bg-white py-16 md:py-24">
      <div className="shell grid gap-12 md:grid-cols-[3fr_2fr] md:gap-0">
        <Newsletter />
        <div className="border-t border-line pt-12 md:border-t-0 md:border-l md:pt-0 md:pl-12 lg:pl-16">
          <h2 className="text-[1.75rem] leading-tight font-semibold sm:text-[2rem]">Ember Rewards</h2>
          <p className="mt-3 max-w-[40ch] text-[1.05rem] text-bark">Earn 1 point per dollar. Hit 50 points, get a free drink. It&rsquo;s that simple.</p>
          <TextLink className="mt-2 mb-6" onClick={() => open('rewards')}>Join Rewards</TextLink>
          <StampCard />
        </div>
      </div>
    </section>
  )
}
