import { Blocks, Building2, School } from 'lucide-react'
import Section from '../ui/Section'
import Card from '../ui/Card'
import Reveal from '../ui/Reveal'
import { FacebookIcon } from '../ui/BrandIcons'
import { recent, type Activity } from '../../content/home'
import { contact } from '../../content/site'

const icons: Record<Activity['icon'], typeof Blocks> = {
  building: Building2,
  school: School,
  blocks: Blocks,
}

/** Până primim poze de la club, fiecare card are o ilustrație de circuit cu iconiță. */
function Illustration({ icon }: { icon: Activity['icon'] }) {
  const Icon = icons[icon]
  return (
    <div
      aria-hidden
      className="relative mb-5 flex aspect-[16/9] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand/40 via-night-600 to-night-700"
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 180" fill="none">
        <g stroke="#A78BFA" strokeOpacity="0.35" strokeWidth="1.5">
          <path d="M0 40h80l20 20h60M320 140h-90l-20-20h-50M160 0v50M160 130v50" />
        </g>
        <g fill="#A78BFA" fillOpacity="0.6">
          <circle cx="160" cy="60" r="3" />
          <circle cx="160" cy="120" r="3" />
          <circle cx="80" cy="40" r="3" />
          <circle cx="230" cy="140" r="3" />
        </g>
      </svg>
      <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-night/70 text-sun ring-1 ring-white/10">
        <Icon className="h-8 w-8" />
      </span>
    </div>
  )
}

export default function RecentActivity() {
  return (
    <Section id="recent" eyebrow={recent.eyebrow} title={recent.title}>
      <ul className="grid gap-5 md:grid-cols-3">
        {recent.activities.map((a) => (
          <Reveal as="li" key={a.title} className="h-full">
              <Card as="article">
                <Illustration icon={a.icon} />
                <p className="font-display text-sm font-semibold uppercase tracking-wider text-aqua">{a.tag}</p>
                <h3 className="mt-1 text-xl">{a.title}</h3>
                <p className="mt-2 text-white/70">{a.text}</p>
              </Card>
            </Reveal>
        ))}
      </ul>
      <a
        href={contact.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-2 rounded font-display font-semibold text-lilac hover:text-white"
      >
        <FacebookIcon className="h-5 w-5" />
        Vezi toate noutățile pe Facebook
      </a>
    </Section>
  )
}
