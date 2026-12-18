import { CircleCheck, School, Sparkles, Sun, Trophy } from 'lucide-react'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Reveal from '../components/ui/Reveal'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Pending from '../components/ui/Pending'
import { accentClasses } from '../components/ui/accent'
import FinalCta from '../components/sections/FinalCta'
import { ageGroups, programsPage as p, type AgeGroup, type ProgramFormat } from '../content/programs'

const formatIcons: Record<ProgramFormat['icon'], typeof School> = { school: School, sparkles: Sparkles, sun: Sun, trophy: Trophy }

const detailKeys = ['kits', 'duration', 'schedule', 'groupSize'] as const

function GroupCard({ group }: { group: AgeGroup }) {
  const a = accentClasses[group.accent]
  return (
    <article
      id={group.id}
      aria-labelledby={`${group.id}-title`}
      className="relative overflow-hidden rounded-4xl border border-white/10 bg-night-700/60"
    >
      <span aria-hidden className={`absolute inset-y-0 left-0 w-1.5 ${a.bar}`} />
      <div className="grid gap-8 p-6 md:grid-cols-[1.3fr_1fr] md:p-10">
        <div>
          <span className={`inline-flex rounded-full px-3 py-1 font-display text-sm font-semibold ${a.badge}`}>
            {group.ages}
          </span>
          <h2 id={`${group.id}-title`} className="mt-4 text-3xl">
            {group.name}
          </h2>
          <p className="mt-3 text-lg text-white/75">{group.summary}</p>

          <h3 className="mt-8 font-display text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
            {p.detailLabels.learns}
          </h3>
          <ul className="mt-4 grid gap-3">
            {group.learns.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CircleCheck className={`mt-0.5 h-5 w-5 shrink-0 ${a.text}`} aria-hidden />
                <span className="text-white/85">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <dl className="grid content-start gap-4 rounded-3xl bg-night/60 p-6">
          {detailKeys.map((key) => (
            <div key={key} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
              <dt className="text-sm text-white/60">{p.detailLabels[key]}</dt>
              <dd className="mt-1 font-display text-lg">
                <Pending value={group[key]} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}

export default function Programs() {
  return (
    <>
      <Seo title="Programe" path="/programe" description={p.intro} />
      <PageHero eyebrow="Programe" title="Programe pe grupe de vârstă" intro={p.intro} />

      <section aria-label="Grupe de vârstă" className="py-16 md:py-24">
        <div className="container grid gap-8">
          {ageGroups.map((g) => (
            <Reveal key={g.id}>
              <GroupCard group={g} />
            </Reveal>
          ))}
          <p className="text-white/70">
            <Pending value={p.groupsNote} />
          </p>
        </div>
      </section>

      <Section id="formate" tone="alt" eyebrow={p.formats.eyebrow} title={p.formats.title}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {p.formats.list.map((f) => {
            const Icon = formatIcons[f.icon]
            return (
              <Reveal as="li" key={f.title} className="h-full">
                <Card className="flex flex-col">
                  <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/20 text-lilac">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="text-xl">{f.title}</h3>
                  <p className="mt-2 flex-1 text-white/70">{f.text}</p>
                  {f.price && (
                    <p className="mt-4 w-fit rounded-full bg-sun/15 px-3 py-1 font-display font-semibold text-sun">{f.price}</p>
                  )}
                </Card>
              </Reveal>
            )
          })}
        </ul>
        <p className="mt-8 text-white/70">
          <Pending value={p.formats.pricesNote} />
        </p>
      </Section>

      <Section id="proba">
        <Reveal>
          <div className="grid items-center gap-8 rounded-4xl border border-sun/30 bg-gradient-to-br from-sun/10 via-night-700 to-night-700 p-6 md:grid-cols-[1.3fr_1fr] md:p-10">
            <div>
              <p className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.2em] text-sun">
                <Sparkles className="h-4 w-4" aria-hidden />
                {p.trial.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl md:text-4xl">{p.trial.title}</h2>
              <p className="mt-4 text-lg text-white/80">{p.trial.text}</p>
              <Button to="/contact?program=proba#formular" variant="accent" className="mt-8">
                {p.trial.cta}
              </Button>
            </div>
            <dl className="grid gap-4 rounded-3xl bg-night/60 p-6">
              {p.trial.details.map((d) => (
                <div key={d.label} className="border-b border-white/10 pb-4 last:border-0 last:pb-0">
                  <dt className="text-sm text-white/60">{d.label}</dt>
                  <dd className="mt-1 font-display text-lg">
                    <Pending value={d.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </Section>

      <FinalCta />
    </>
  )
}
