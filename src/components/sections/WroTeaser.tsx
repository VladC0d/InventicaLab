import { ArrowRight, Globe } from 'lucide-react'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import { wroTeaser } from '../../content/home'

/** Anunțul de pe Acasă despre WRO India 2026, cu link spre povestea completă de pe /competitii. */
export default function WroTeaser() {
  return (
    <section aria-labelledby="wro-teaser-title" className="py-16 md:py-24">
      <div className="container">
        <Reveal>
          <div className="relative overflow-hidden rounded-4xl border border-sun/30 bg-gradient-to-br from-sun/10 via-night-700 to-night-700 p-6 md:p-12">
            <svg aria-hidden className="pointer-events-none absolute -right-10 -top-6 h-48 w-96 opacity-30" viewBox="0 0 384 192" fill="none">
              <g stroke="#FACC15" strokeWidth="2" strokeLinecap="round">
                <path d="M384 40H260l-30 30H120" />
                <path d="M384 120H300l-30-30H180" />
              </g>
              <g fill="#16112A" stroke="#FACC15" strokeWidth="2">
                <circle cx="120" cy="70" r="6" />
                <circle cx="180" cy="90" r="6" />
              </g>
            </svg>
            <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
              <div>
                <p className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.2em] text-sun">
                  <Globe className="h-4 w-4" aria-hidden />
                  {wroTeaser.eyebrow}
                </p>
                <h2 id="wro-teaser-title" className="mt-3 text-3xl md:text-4xl">
                  {wroTeaser.title}
                </h2>
                <p className="mt-4 max-w-2xl text-lg text-white/80">{wroTeaser.text}</p>
                <Button to="/competitii#wro-india" variant="accent" className="mt-8">
                  {wroTeaser.cta}
                  <ArrowRight className="h-5 w-5" aria-hidden />
                </Button>
              </div>
              <dl className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {wroTeaser.stats.map((s) => (
                  <div key={s.label} className="flex flex-col rounded-3xl bg-night/60 p-5">
                    <dt className="text-sm text-white/70">{s.label}</dt>
                    <dd className="order-first font-display text-3xl font-semibold text-sun">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
