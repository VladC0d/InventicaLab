import { Bus, CalendarDays, Handshake, Sparkles, Sun, Tent } from 'lucide-react'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Pending from '../components/ui/Pending'
import { FacebookIcon } from '../components/ui/BrandIcons'
import { eventsPage as p, type EventType } from '../content/events'
import { contact } from '../content/site'

const typeIcons: Record<EventType['icon'], typeof Bus> = { bus: Bus, tent: Tent, sun: Sun, sparkles: Sparkles }

export default function Events() {
  return (
    <>
      <Seo title="Evenimente" path="/evenimente" description={p.intro} />
      <PageHero eyebrow="Evenimente" title="Ateliere, vizite și cluburi de vacanță" intro={p.intro} />

      <Section id="activitati" eyebrow={p.types.eyebrow} title={p.types.title}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {p.types.list.map((t) => {
            const Icon = typeIcons[t.icon]
            return (
              <Reveal as="li" key={t.title} className="h-full">
                <Card>
                  <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/20 text-lilac">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="text-xl">{t.title}</h3>
                  <p className="mt-2 text-white/70">
                    <Pending value={t.text} />
                  </p>
                </Card>
              </Reveal>
            )
          })}
        </ul>
      </Section>

      <Section id="recente" tone="alt" eyebrow={p.past.eyebrow} title={p.past.title}>
        <ul className="grid gap-5 md:grid-cols-2">
          {p.past.list.map((e) => (
            <Reveal as="li" key={e.title} className="h-full">
              <Card as="article">
                <p className="flex items-center gap-2 font-display text-sm font-semibold text-aqua">
                  <CalendarDays className="h-4 w-4" aria-hidden />
                  <Pending value={e.date} />
                </p>
                <h3 className="mt-2 text-2xl">{e.title}</h3>
                <p className="mt-2 text-white/75">{e.text}</p>
                {e.partner && (
                  <p className="mt-4 flex items-start gap-2 text-sm text-white/60">
                    <Handshake className="mt-0.5 h-4 w-4 shrink-0 text-lilac" aria-hidden />
                    {e.partner}
                  </p>
                )}
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="viitoare" eyebrow={p.upcoming.eyebrow} title={p.upcoming.title}>
        <Card className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-lg text-white/80">{p.upcoming.empty}</p>
          <Button href={contact.facebook} variant="outline">
            <FacebookIcon className="h-5 w-5" />
            Urmărește-ne pe Facebook
          </Button>
        </Card>
      </Section>

      <Section id="parteneri" tone="alt">
        <Card className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/20 text-lilac">
              <Handshake className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <h2 className="text-2xl">{p.partnersCta.title}</h2>
              <p className="mt-1 text-white/75">{p.partnersCta.text}</p>
            </div>
          </div>
          <Button to="/parteneri" variant="outline">
            {p.partnersCta.cta}
          </Button>
        </Card>
      </Section>
    </>
  )
}
