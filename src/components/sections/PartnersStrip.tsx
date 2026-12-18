import { HeartHandshake } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { partners } from '../../content/partners'

/** Bandă cu parteneri și colaborări. */
export default function PartnersStrip() {
  return (
    <section aria-labelledby="parteneri-title" className="border-y border-white/5 bg-night-800 py-12">
      <div className="container">
        <h2
          id="parteneri-title"
          className="mb-6 flex items-center justify-center gap-2 text-center font-display text-sm font-semibold uppercase tracking-[0.2em] text-white/60"
        >
          <HeartHandshake className="h-5 w-5 text-lilac" aria-hidden />
          Parteneri și colaborări
        </h2>
        <Reveal>
          <ul className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {partners.map((p) => (
              <li
                key={p.name}
                title={p.description}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-night-700/60 px-5 py-3 font-display text-base font-semibold text-white/85 md:text-lg"
              >
                <span aria-hidden className="h-2.5 w-2.5 rounded-full border-2 border-lilac" />
                {p.name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
