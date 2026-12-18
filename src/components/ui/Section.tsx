import type { ReactNode } from 'react'

type SectionProps = {
  id?: string
  eyebrow?: string
  title?: string
  intro?: ReactNode
  children?: ReactNode
  className?: string
  /** `alt` = fundal ușor mai deschis, pentru alternarea secțiunilor. */
  tone?: 'default' | 'alt'
}

export default function Section({ id, eyebrow, title, intro, children, className, tone = 'default' }: SectionProps) {
  const headingId = id && title ? `${id}-title` : undefined
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`py-16 md:py-24 ${tone === 'alt' ? 'bg-night-800' : ''} ${className ?? ''}`}
    >
      <div className="container">
        {(eyebrow || title || intro) && (
          <header className="mb-10 max-w-2xl md:mb-14">
            {eyebrow && (
              <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-aqua">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 id={headingId} className="text-3xl md:text-4xl">
                {title}
              </h2>
            )}
            {intro && <div className="mt-4 text-lg text-white/75">{intro}</div>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
