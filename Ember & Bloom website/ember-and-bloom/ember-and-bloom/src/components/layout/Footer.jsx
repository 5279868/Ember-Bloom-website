import { useUI } from '../../context/UIContext.jsx'
import { locations } from '../../data/locations.js'
import { Facebook, Instagram, TikTok } from '../ui/BrandIcons.jsx'
import Logo from '../ui/Logo.jsx'

const social = [
  { label: 'Instagram', href: 'https://www.instagram.com/', Icon: Instagram },
  { label: 'TikTok', href: 'https://www.tiktok.com/', Icon: TikTok },
  { label: 'Facebook', href: 'https://www.facebook.com/', Icon: Facebook },
]
const short = { division: 'Division' }

const columns = [
  { title: 'Visit', links: locations.map((l) => ({ label: short[l.id] ?? l.name, location: l.id })) },
  { title: 'Coffee', links: [{ label: 'Menu', href: '#menu' }, { label: 'Shop Online', href: '#shop' }, { label: 'Subscriptions', open: 'info:subscriptions' }, { label: 'Wholesale', open: 'info:wholesale' }] },
  { title: 'Company', links: [{ label: 'Our Story', href: '#our-story' }, { label: 'Roastery', open: 'roastery' }, { label: 'Careers', open: 'info:careers' }, { label: 'Press', open: 'info:press' }] },
  { title: 'Connect', links: [{ label: 'Instagram', ext: social[0].href }, { label: 'TikTok', ext: social[1].href }, { label: 'Contact Us', open: 'contact' }, { label: 'Gift Cards', open: 'gift' }] },
]

const linkCls = 'inline-flex min-h-11 items-center text-left text-cream/80 underline-offset-4 transition hover:text-cream hover:underline'

export default function Footer({ onLocation }) {
  const { open } = useUI()
  const render = (l) => {
    if (l.href) return <a className={linkCls} href={l.href}>{l.label}</a>
    if (l.ext) return <a className={linkCls} href={l.ext} target="_blank" rel="noreferrer">{l.label}</a>
    return <button type="button" className={linkCls} onClick={() => (l.location ? onLocation(l.location) : open(l.open))}>{l.label}</button>
  }
  return (
    <footer className="bg-espresso text-cream">
      <div className="shell pt-14 pb-8 md:pt-20">
        <div className="flex flex-wrap items-start justify-between gap-6 pb-10">
          <Logo light />
          <ul className="-mx-3 flex">
            {social.map(({ label, href, Icon }) => (
              <li key={label}><a href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid size-11 place-items-center rounded-full transition hover:bg-cream hover:text-espresso"><Icon /></a></li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-cream/15 pt-10 md:grid-cols-4">
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="mb-2 text-xl font-semibold">{c.title}</h3>
              <ul>{c.links.map((l) => <li key={l.label}>{render(l)}</li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-cream/15 pt-6 text-sm text-cream/80">
          <p>© 2026 Ember &amp; Bloom Coffee Co. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <button type="button" className={linkCls} onClick={() => open('info:privacy')}>Privacy</button>
            <span aria-hidden="true">·</span>
            <button type="button" className={linkCls} onClick={() => open('info:terms')}>Terms</button>
          </p>
        </div>
        <p className="mt-3 text-sm text-cream/65">Concept site for a fictional cafe. Reviews, prices and products are sample content.</p>
      </div>
    </footer>
  )
}
