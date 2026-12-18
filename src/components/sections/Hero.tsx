import { motion } from 'framer-motion'
import Button from '../ui/Button'
import RobotMascot from '../ui/RobotMascot'
import { hero } from '../../content/home'
import { site } from '../../content/site'

/** Fundal decorativ: trasee de circuit care pleacă din spatele robotului. */
function CircuitBackdrop() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <g stroke="#A78BFA" strokeOpacity="0.22" strokeWidth="2" strokeLinecap="round">
        <path d="M1440 120H1180l-60 60H980" />
        <path d="M1440 300h-140l-40-40h-120" />
        <path d="M1440 520h-220l-60-60h-160" />
        <path d="M980 180v-90M1160 460v120" />
      </g>
      <g fill="#0E0B1A" stroke="#A78BFA" strokeOpacity="0.5" strokeWidth="2">
        <circle cx="980" cy="180" r="6" />
        <circle cx="980" cy="90" r="4" />
        <circle cx="1140" cy="260" r="6" />
        <circle cx="1000" cy="460" r="6" />
        <circle cx="1160" cy="580" r="4" />
      </g>
    </svg>
  )
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 w-full bg-[radial-gradient(circle_at_75%_50%,rgba(124,58,237,0.32),transparent_45%)]"
      />
      <CircuitBackdrop />

      <div className="container relative grid items-center gap-12 py-14 md:grid-cols-[1.15fr_1fr] md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="mb-5 font-display text-sm font-semibold uppercase tracking-[0.2em] text-aqua">
            {site.tagline}
          </p>
          <h1 className="text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
            {hero.title}{' '}
            <span className="bg-gradient-to-r from-lilac via-white to-sun bg-clip-text text-transparent">
              {hero.titleAccent}
            </span>{' '}
            <span aria-hidden>🚀</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80 md:text-xl">{hero.lead}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button to={hero.primaryCta.to} variant="accent">
              {hero.primaryCta.label}
            </Button>
            <Button to={hero.secondaryCta.to} variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Pe scurt">
            {hero.chips.map((chip) => (
              <li
                key={chip}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/80"
              >
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-aqua" />
                {chip}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="group relative mx-auto w-56 sm:w-64 md:w-full md:max-w-sm"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
        >
          {/* inel decorativ cu noduri */}
          <div aria-hidden className="absolute inset-[-8%] rounded-full border border-dashed border-lilac/30" />
          <span aria-hidden className="absolute left-[2%] top-[18%] h-3 w-3 rounded-full bg-sun" />
          <span aria-hidden className="absolute bottom-[14%] right-[0%] h-2.5 w-2.5 rounded-full bg-aqua" />
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <RobotMascot
              title="Robotul InventicaLab"
              className="h-auto w-full drop-shadow-[0_0_50px_rgba(124,58,237,0.55)]"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
