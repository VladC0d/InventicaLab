import type { ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  className?: string
  /** `li` când e folosit direct într-o listă, ca HTML-ul să rămână valid. */
  as?: 'div' | 'li'
}

/**
 * Apariție discretă la scroll (fade + ridicare), legată direct de poziția derulării
 * (CSS `animation-timeline: view()`, vezi styles/index.css). Nu depinde de evenimente
 * care pot fi ratate, deci conținutul nu poate rămâne ascuns; în browserele fără suport
 * și cu „mișcare redusă” elementul e pur și simplu vizibil.
 */
export default function Reveal({ children, className, as: Tag = 'div' }: RevealProps) {
  return <Tag className={`reveal ${className ?? ''}`}>{children}</Tag>
}
