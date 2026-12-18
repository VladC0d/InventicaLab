import type { ReactNode } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'accent' | 'outline'

const base =
  'inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-display text-base font-semibold transition-[transform,background-color,border-color] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] active:duration-100 min-h-[44px]'

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-dark shadow-lg shadow-brand/30',
  accent: 'bg-sun text-night hover:bg-yellow-300 shadow-lg shadow-sun/20',
  outline: 'border-2 border-lilac/60 text-white hover:border-lilac hover:bg-white/5',
}

type CommonProps = { children: ReactNode; variant?: Variant; className?: string }

type ButtonProps = CommonProps &
  (
    | { to: string; href?: never; onClick?: () => void; type?: never; disabled?: never }
    | { href: string; to?: never; onClick?: never; type?: never; disabled?: never }
    | { onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean; to?: never; href?: never }
  )

/** Buton unic pentru tot site-ul: link intern (`to`), link extern (`href`) sau buton. */
export default function Button({ children, variant = 'primary', className, ...props }: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className ?? ''}`

  if (props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    )
  }
  if (props.href !== undefined) {
    const external = /^https?:/.test(props.href)
    return (
      <a
        href={props.href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    )
  }
  return (
    <button
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      className={`${classes} disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0 disabled:active:scale-100`}
    >
      {children}
    </button>
  )
}
