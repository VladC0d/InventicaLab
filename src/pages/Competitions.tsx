import { ArrowRight, Flag, Heart, MapPin, Medal, Play, Rocket, Trophy, Users } from 'lucide-react'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Pending from '../components/ui/Pending'
import FinalCta from '../components/sections/FinalCta'
import { competitionsPage as p, placeLabel, type Award } from '../content/competitions'

const pointIcons = [Users, Heart, Flag]

const placeStyle: Record<Award['place'], string> = {
  1: 'bg-sun/15 text-sun',
  2: 'bg-white/10 text-white',
  3: 'bg-aqua/15 text-aqua',
}

const fmt = (n: number) => n.toLocaleString('ro-RO')

export default function Competitions() {
  const { wro, next } = p
  const progress = Math.round((wro.campaign.adopted / wro.campaign.total) * 100)

  return (
    <>
      <Seo path="/competitii" />
      <PageHero eyebrow="Competiții & Palmares" title="De la LEGO la competiții internaționale" intro={p.intro}>
        <dl className="mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
          {p.stats.map((s) => (
            <div key={s.label} className="flex flex-col rounded-3xl border border-white/10 bg-night/60 p-5">
              <dt className="text-sm text-white/70">{s.label}</dt>
              <dd className="order-first font-display text-3xl font-semibold text-sun">{s.value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <Section id="palmares" eyebrow={p.timeline.eyebrow} title={p.timeline.title}>
        {/* cronologie în stil „traseu de circuit”: o linie verticală cu noduri */}
        <ol className="relative ml-3 border-l-2 border-lilac/40 pl-8 md:ml-5">
          {p.timeline.items.map((item) => (
            <Reveal as="li" key={`${item.year}-${item.title}`} className="relative pb-10 last:pb-0">
              <span
                aria-hidden
                className="absolute -left-[2.6rem] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-lilac bg-night"
              >
                <span className="h-2 w-2 rounded-full bg-brand" />
              </span>
              <p className="font-display text-sm font-semibold text-aqua">
                <Pending value={item.year} />
              </p>
              <h3 className="mt-1 flex items-start gap-2 text-xl">
                <Trophy className="mt-1 h-5 w-5 shrink-0 text-sun" aria-hidden />
                {item.title}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-white/70">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden />
                <Pending value={item.location} />
              </p>
              {item.awards && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.awards.map((a) => (
                    <li
                      key={a.category}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-sm font-semibold ${placeStyle[a.place]}`}
                    >
                      <Medal className="h-4 w-4" aria-hidden />
                      {placeLabel[a.place]} · {a.category}
                    </li>
                  ))}
                </ul>
              )}
              {item.text && <p className="mt-3 max-w-2xl text-white/75">{item.text}</p>}
              {item.anchor && (
                <a
                  href={`#${item.anchor}`}
                  className="mt-3 inline-flex items-center gap-2 rounded font-display font-semibold text-lilac hover:text-white"
                >
                  Povestea proiectului
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              )}
            </Reveal>
          ))}
        </ol>
      </Section>

      <section id="wro-india" aria-labelledby="wro-india-title" className="scroll-mt-24 bg-night-800 py-16 md:py-24">
        <div className="container">
          <header className="mb-10 max-w-3xl md:mb-14">
            <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-sun">{wro.eyebrow}</p>
            <h2 id="wro-india-title" className="text-4xl md:text-5xl">
              {wro.title}
            </h2>
            <p className="mt-2 font-display text-xl text-lilac">{wro.subtitle}</p>
            <p className="mt-5 text-lg text-white/80">{wro.intro}</p>
          </header>

          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {wro.characters.map((c) => (
              <Reveal as="li" key={c.title} className="h-full">
                <Card>
                  <span aria-hidden className="mb-4 block h-3 w-3 rounded-full bg-sun" />
                  <h3 className="text-xl">{c.title}</h3>
                  <p className="mt-2 text-white/70">{c.text}</p>
                </Card>
              </Reveal>
            ))}
          </ul>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            <Reveal className="h-full">
              <figure className="h-full rounded-4xl border border-white/10 bg-gradient-to-br from-brand/30 to-night-700 p-6 md:p-8">
                <figcaption className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-aqua">
                  {wro.journal.title}
                </figcaption>
                <blockquote className="mt-4 font-display text-xl leading-snug">{wro.journal.text}</blockquote>
              </figure>
            </Reveal>
            <Reveal className="h-full">
              <div className="h-full rounded-4xl border border-sun/30 bg-night-700/60 p-6 md:p-8">
                <h3 className="text-2xl">{wro.campaign.title}</h3>
                <p className="mt-3 text-white/75">{wro.campaign.text}</p>
                <p className="mt-6 font-display text-lg">
                  <span className="text-3xl font-semibold text-sun">
                    {fmt(wro.campaign.adopted)} {wro.campaign.unit}
                  </span>{' '}
                  <span className="text-white/70">
                    {wro.campaign.adopted >= wro.campaign.total
                      ? wro.campaign.completeLabel
                      : `din ${fmt(wro.campaign.total)} ${wro.campaign.unit}`}
                  </span>
                </p>
                <div
                  role="progressbar"
                  aria-label={wro.campaign.progressLabel}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                  aria-valuetext={`${progress}%`}
                  className="mt-3 h-3 overflow-hidden rounded-full bg-white/10"
                >
                  <div className="h-full rounded-full bg-sun" style={{ width: `${progress}%` }} />
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={wro.campaign.filmUrl} variant="accent">
                    <Play className="h-5 w-5" aria-hidden />
                    {wro.campaign.filmCta}
                  </Button>
                  <Button to="/parteneri#sponsori" variant="outline">
                    {wro.campaign.sponsorsCta}
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Section id="de-ce-concuram" eyebrow={p.whyCompete.eyebrow} title={p.whyCompete.title}>
        <ul className="grid gap-5 md:grid-cols-3">
          {p.whyCompete.points.map((pt, i) => {
            const Icon = pointIcons[i % pointIcons.length]
            return (
              <Reveal as="li" key={pt.title} className="h-full">
                <Card>
                  <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/20 text-lilac">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="text-xl">{pt.title}</h3>
                  <p className="mt-2 text-white/70">{pt.text}</p>
                </Card>
              </Reveal>
            )
          })}
        </ul>
      </Section>

      <Section id="urmeaza" tone="alt" eyebrow={next.eyebrow} title={next.title} intro={next.text}>
        <ul className="grid gap-5 md:grid-cols-3">
          {next.items.map((it) => (
            <Reveal as="li" key={it.title} className="h-full">
              <Card className="flex flex-col">
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-aqua/15 text-aqua">
                  <Rocket className="h-6 w-6" aria-hidden />
                </span>
                <p className="font-display text-sm font-semibold text-aqua">
                  <Pending value={it.when} />
                </p>
                <h3 className="mt-1 text-xl">{it.title}</h3>
                <p className="mt-2 flex-1 text-white/75">{it.text}</p>
                {it.cta && (
                  <Button to={it.cta.to} variant="outline" className="mt-5 self-start">
                    {it.cta.label}
                  </Button>
                )}
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <FinalCta />
    </>
  )
}
