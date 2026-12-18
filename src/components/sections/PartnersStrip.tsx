import { ArrowRight, HeartHandshake } from 'lucide-react'
import { Link } from 'react-router'
import Reveal from '../ui/Reveal'
import { collaborators, partnersPage, venues } from '../../content/partners'

/** Bandă cu parteneri și locuri de activitate, cu link spre /parteneri. */
export default function PartnersStrip() {
  const names = [...venues, ...collaborators].map((p) => p.name)
  return (
    <section aria-labelledby="parteneri-title" className="border-y border-white/5 bg-night-800 py-12">
      <div className="container">
        <h2
          id="parteneri-title"
          className="mb-6 flex items-center justify-center gap-2 text-center font-display text-sm font-semibold uppercase tracking-[0.2em] text-white/60"
        >
          <HeartHandshake className="h-5 w-5 text-lilac" aria-hidden />
          {partnersPage.strip.title}
        </h2>
        <Reveal>
          <ul className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {names.map((name) => (
              <li
                key={name}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-night-700/60 px-5 py-3 font-display text-base font-semibold text-white/85 md:text-lg"
              >
                <span aria-hidden className="h-2.5 w-2.5 rounded-full border-2 border-lilac" />
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
        <p className="mt-8 text-center">
          <Link
            to="/parteneri"
            className="inline-flex items-center gap-2 rounded font-display font-semibold text-lilac hover:text-white"
          >
            {partnersPage.strip.cta}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  )
}
