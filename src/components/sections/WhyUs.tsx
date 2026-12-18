import { Code, Puzzle, Trophy, Wrench } from 'lucide-react'
import Section from '../ui/Section'
import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import { whyUs, type Feature } from '../../content/home'

const icons: Record<Feature['icon'], typeof Puzzle> = {
  puzzle: Puzzle,
  wrench: Wrench,
  code: Code,
  trophy: Trophy,
}

export default function WhyUs() {
  return (
    <Section id="de-ce" eyebrow={whyUs.eyebrow} title={whyUs.title} intro={whyUs.intro}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {whyUs.features.map((f) => {
          const Icon = icons[f.icon]
          return (
            <Reveal as="li" key={f.title} className="h-full">
                <Card>
                  <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/20 text-lilac">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="text-xl">{f.title}</h3>
                  <p className="mt-2 text-white/70">{f.text}</p>
                </Card>
              </Reveal>
          )
        })}
      </ul>
    </Section>
  )
}
