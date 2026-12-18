import { Flag, Heart, Medal, Users } from 'lucide-react'
import Seo from '../components/ui/Seo'
import PageHero from '../components/ui/PageHero'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Reveal from '../components/ui/Reveal'
import Pending from '../components/ui/Pending'
import FinalCta from '../components/sections/FinalCta'
import { competitionsPage as p } from '../content/competitions'

const pointIcons = [Users, Heart, Flag]

export default function Competitions() {
  return (
    <>
      <Seo title="Competiții & Realizări" path="/competitii" description={p.intro} />
      <PageHero eyebrow="Competiții & Realizări" title="Echipele noastre în competiții" intro={p.intro} />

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

      <Section id="echipe" tone="alt" eyebrow={p.teams.eyebrow} title={p.teams.title}>
        <ul className="grid gap-5 md:grid-cols-2">
          {p.teams.list.map((team) => (
            <Reveal as="li" key={team.name} className="h-full">
              <Card className="relative overflow-hidden">
                <span aria-hidden className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-sun/10" />
                <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-sun">Echipa</p>
                <h3 className="mt-1 text-3xl">{team.name}</h3>
                <p className="mt-3 text-white/75">{team.description}</p>
                <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm text-white/60">Membri</dt>
                    <dd className="mt-1 font-display">
                      <Pending value={team.members} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-white/60">Competiția</dt>
                    <dd className="mt-1 font-display">
                      <Pending value={team.competition} />
                    </dd>
                  </div>
                </dl>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="cronologie" eyebrow={p.timeline.eyebrow} title={p.timeline.title}>
        {/* cronologie în stil „traseu de circuit”: o linie verticală cu noduri */}
        <ol className="relative ml-3 border-l-2 border-lilac/40 pl-8 md:ml-5">
          {p.timeline.items.map((item, i) => (
            <Reveal as="li" key={i} className="relative pb-10 last:pb-0">
              <span
                aria-hidden
                className="absolute -left-[2.6rem] top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-lilac bg-night"
              >
                <span className="h-2 w-2 rounded-full bg-brand" />
              </span>
              <p className="font-display text-sm font-semibold text-aqua">
                <Pending value={item.date} />
              </p>
              <h3 className="mt-1 flex items-center gap-2 text-xl">
                <Medal className="h-5 w-5 shrink-0 text-sun" aria-hidden />
                <Pending value={item.title} />
              </h3>
              <p className="mt-2 max-w-2xl text-white/70">
                <Pending value={item.text} />
              </p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <FinalCta />
    </>
  )
}
