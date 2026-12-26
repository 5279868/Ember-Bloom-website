import { CalendarDays, Clock, MapPin, Navigation } from 'lucide-react'
import { directionsUrl, locations } from '../../data/locations.js'
import { openStatus } from '../../lib/format.js'
import { TextLink } from '../ui/Button.jsx'
import MapThumb from '../ui/MapThumb.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

function LocationCard({ location: l, highlighted }) {
  const status = openStatus(l)
  return (
    <article id={`location-${l.id}`} className={`group flex flex-col overflow-hidden rounded-card border bg-white transition duration-500 hover:shadow-warm-lg ${highlighted ? 'border-amber-brand ring-4 ring-amber-brand/25' : 'border-line'}`}>
      <MapThumb location={l} />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[1.4rem] leading-tight font-semibold">{l.name}</h3>
        {l.tag && <p className="mt-1 font-medium text-amber-brand">{l.tag}</p>}
        <p className={`mt-2 flex items-center gap-2 text-[0.95rem] font-medium ${status.open ? 'text-[#3f6212]' : 'text-bark'}`}>
          <span aria-hidden="true" className={`size-2 rounded-full ${status.open ? 'bg-[#4d7c0f]' : 'bg-[#b9aa9c]'}`} />{status.text}
        </p>
        <address className="mt-4 flex gap-2.5 not-italic"><MapPin className="mt-0.5 size-[18px] shrink-0 text-amber-brand" aria-hidden="true" />{l.address}</address>
        <div className="mt-2.5 flex gap-2.5"><Clock className="mt-0.5 size-[18px] shrink-0 text-amber-brand" aria-hidden="true" /><p>{l.hoursText.map((h) => <span key={h} className="block">{h}</span>)}</p></div>
        {l.note && <p className="mt-2.5 flex gap-2.5"><CalendarDays className="mt-0.5 size-[18px] shrink-0 text-amber-brand" aria-hidden="true" />{l.note}</p>}
        <div className="mt-auto pt-4">
          <TextLink as="a" href={directionsUrl(l)} target="_blank" rel="noreferrer" icon={Navigation} aria-label={`Get directions to ${l.name}`}>Get Directions</TextLink>
        </div>
      </div>
    </article>
  )
}

export default function Locations({ highlighted }) {
  return (
    <section id="locations" className="bg-white py-16 md:py-24">
      <div className="shell">
        <SectionHeading title="Find Us" subtitle="Four spots across Portland — all roasting in-house daily" />
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {locations.map((l) => <LocationCard key={l.id} location={l} highlighted={highlighted === l.id} />)}
        </div>
      </div>
    </section>
  )
}
