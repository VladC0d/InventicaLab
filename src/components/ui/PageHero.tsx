import type { ReactNode } from 'react'

type PageHeroProps = { eyebrow?: string; title: string; intro?: ReactNode; children?: ReactNode }

/** Antetul paginilor interioare, cu fundal decorativ de circuit. */
export default function PageHero({ eyebrow, title, intro, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 bg-night-800 py-16 md:py-24">
      <svg
        aria-hidden
        className="pointer-events-none absolute -right-24 top-0 h-full w-[640px] opacity-30"
        viewBox="0 0 640 320"
        fill="none"
      >
        <g stroke="#A78BFA" strokeWidth="2" strokeLinecap="round">
          <path d="M640 60H420l-40 40H260" />
          <path d="M640 160H500l-30-30H340l-40 40H200" />
          <path d="M640 260H460l-40-40H300" />
        </g>
        <g fill="#16112A" stroke="#A78BFA" strokeWidth="2">
          <circle cx="260" cy="100" r="6" />
          <circle cx="200" cy="170" r="6" />
          <circle cx="300" cy="220" r="6" />
          <circle cx="470" cy="130" r="5" fill="#7C3AED" />
        </g>
      </svg>
      <div className="container relative">
        {eyebrow && (
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-aqua">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl text-4xl md:text-5xl">{title}</h1>
        {intro && <div className="mt-5 max-w-2xl text-lg text-white/75">{intro}</div>}
        {children}
      </div>
    </section>
  )
}
