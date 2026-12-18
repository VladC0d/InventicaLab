import type { ReactNode } from 'react'

type CardProps = { children: ReactNode; className?: string; as?: 'div' | 'article' | 'li' }

/** Card de bază: colțuri rotunjite, fundal puțin mai deschis. Nu reacționează la hover, pentru că nu e clicabil. */
export default function Card({ children, className, as: Tag = 'div' }: CardProps) {
  return (
    <Tag
      className={`h-full rounded-3xl border border-white/10 bg-night-700/60 p-6 md:p-7 ${className ?? ''}`}
    >
      {children}
    </Tag>
  )
}
