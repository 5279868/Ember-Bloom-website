import { Star } from 'lucide-react'
import { pressNames, pressQuote, rating } from '../../data/reviews.js'

// Neutral wordmarks; swap in the outlets' official logos if you have permission to use them.
const wordmark = ['font-serif font-bold', 'font-sans font-extrabold tracking-tight', 'font-serif italic font-semibold', 'font-sans font-medium']

export default function SocialProof() {
  return (
    <section aria-label="Press and reviews" className="brick text-cream">
      <div className="shell flex flex-col items-center gap-5 py-10 text-center md:py-8">
        <div className="flex flex-col items-center gap-x-10 gap-y-4 lg:flex-row">
          <figure>
            <blockquote className="font-serif text-[1.65rem] leading-tight font-medium sm:text-[2rem]">&ldquo;{pressQuote.text}&rdquo;</blockquote>
            <figcaption className="mt-1.5 text-cream/85">— {pressQuote.source}</figcaption>
          </figure>
          <div className="flex flex-col items-center gap-1.5 lg:border-l lg:border-cream/25 lg:pl-10">
            <span role="img" aria-label={`${rating.score} out of 5 stars`} className="flex gap-1 text-amber-300">
              {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-5 fill-current" strokeWidth={0} />)}
            </span>
            <span className="font-medium whitespace-nowrap">{rating.label}</span>
          </div>
        </div>
        <ul className="flex flex-wrap justify-center gap-x-10 gap-y-2 text-lg text-cream/70">
          {pressNames.map((n, i) => <li key={n} className={`whitespace-nowrap ${wordmark[i]}`}>{n}</li>)}
        </ul>
      </div>
    </section>
  )
}
