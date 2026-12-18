import { ArrowRight, ExternalLink, Landmark, MapPin, Quote } from 'lucide-react'
import { Link } from 'react-router'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Pending from '../components/ui/Pending'
import RobotMascot from '../components/ui/RobotMascot'
import { accentClasses } from '../components/ui/accent'
import FinalCta from '../components/sections/FinalCta'
import { aboutPage as p } from '../content/about'
import { contact } from '../content/site'

export default function About() {
  const { street, city, postalCode } = contact.address
  return (
    <>
      <Seo title="Despre noi" path="/despre" description={p.intro} />
      <PageHero eyebrow="Despre noi" title="Povestea InventicaLab" intro={p.intro} />

      <Section id="poveste" eyebrow={p.story.eyebrow} title={p.story.title}>
        <div className="grid items-start gap-10 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-lg text-white/80">
            {p.story.paragraphs.map((text) => (
              <p key={text}>
                <Pending value={text} />
              </p>
            ))}
          </div>
          <Reveal>
            <figure className="relative rounded-4xl border border-white/10 bg-gradient-to-br from-brand/30 to-night-700 p-8">
              <Quote className="h-8 w-8 text-sun" aria-hidden />
              <p className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-aqua">
                {p.mission.eyebrow}
              </p>
              <blockquote className="mt-3 font-display text-2xl leading-snug">{p.mission.text}</blockquote>
            </figure>
          </Reveal>
        </div>
      </Section>

      <Section id="valori" tone="alt" eyebrow="Valorile noastre" title="În ce credem" intro={<Pending value={p.valuesNote} />}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {p.values.map((v) => (
            <Reveal as="li" key={v.title} className="h-full">
              <Card>
                <span aria-hidden className={`mb-4 block h-3 w-3 rounded-full ${accentClasses[v.accent].bar}`} />
                <h3 className="text-xl">{v.title}</h3>
                <p className="mt-2 text-white/70">{v.text}</p>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="echipa" eyebrow={p.team.eyebrow} title={p.team.title} intro={p.team.intro}>
        <ul className="grid max-w-4xl gap-5 sm:grid-cols-2">
          {p.team.members.map((m, i) => (
            <Reveal as="li" key={i} className="h-full">
              <Card className="text-center">
                {/* [DE COMPLETAT] poza trainerului; până atunci, mascota */}
                <div className="group mx-auto mb-5 flex h-28 w-28 items-center justify-center rounded-full bg-night-600 ring-2 ring-lilac/30">
                  <RobotMascot className="h-20 w-auto" />
                </div>
                <h3 className="text-xl">
                  <Pending value={m.name} />
                </h3>
                <p className="mt-1 font-display text-sm font-semibold uppercase tracking-wider text-aqua">{m.role}</p>
                <p className="mt-3 text-white/70">
                  <Pending value={m.bio} />
                </p>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="organizatie" tone="alt" eyebrow={p.organization.eyebrow} title={p.organization.title}>
        <Card className="flex flex-col gap-6 md:flex-row md:items-start">
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/20 text-lilac">
            <Landmark className="h-6 w-6" aria-hidden />
          </span>
          <div>
            <p className="max-w-2xl text-lg text-white/80">{p.organization.text}</p>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              {p.organization.details.map((d) => (
                <div key={d.label}>
                  <dt className="text-sm text-white/60">{d.label}</dt>
                  <dd className="mt-1 font-display text-lg">{d.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Card>
      </Section>

      <Section id="locatie" eyebrow={p.location.eyebrow} title={p.location.title}>
        <Card className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand/20 text-lilac">
              <MapPin className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <p className="text-white/70">{p.location.text}</p>
              <address className="mt-1 font-display text-xl not-italic">
                {street}, {city} {postalCode}
              </address>
              <Link
                to="/parteneri#locuri"
                className="mt-3 inline-flex items-center gap-2 rounded font-display font-semibold text-lilac hover:text-white"
              >
                {p.location.venuesCta}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={p.location.mapsUrl} variant="outline">
              <ExternalLink className="h-5 w-5" aria-hidden />
              Deschide în Google Maps
            </Button>
            <Button to="/contact">Contactează-ne</Button>
          </div>
        </Card>
      </Section>

      <FinalCta />
    </>
  )
}
