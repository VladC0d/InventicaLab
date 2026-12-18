import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import Section from '../ui/Section'
import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import { accentClasses as accent } from '../ui/accent'
import { ageGroups } from '../../content/programs'
import { ageGroupsSection } from '../../content/home'

export default function AgeGroupsPreview() {
  return (
    <Section
      id="grupe"
      tone="alt"
      eyebrow={ageGroupsSection.eyebrow}
      title={ageGroupsSection.title}
      intro={ageGroupsSection.intro}
    >
      <ul className="grid gap-5 md:grid-cols-2">
        {ageGroups.map((g) => (
          <Reveal as="li" key={g.id} className="h-full">
              <Card className="relative flex flex-col overflow-hidden">
                <span aria-hidden className={`absolute inset-x-0 top-0 h-1.5 ${accent[g.accent].bar}`} />
                <span
                  className={`mb-4 inline-flex w-fit rounded-full px-3 py-1 font-display text-sm font-semibold ${accent[g.accent].badge}`}
                >
                  {g.ages}
                </span>
                <h3 className="text-2xl">{g.name}</h3>
                <p className="mt-3 flex-1 text-white/70">{g.summary}</p>
                <Link
                  to={`/programe#${g.id}`}
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded font-display font-semibold text-white hover:text-sun"
                >
                  Detalii<span className="sr-only"> despre grupa {g.name}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Card>
            </Reveal>
        ))}
      </ul>
    </Section>
  )
}
