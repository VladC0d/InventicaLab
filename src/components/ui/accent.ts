/** Culorile de accent folosite pentru grupe, etichete etc. (clase Tailwind complete, ca să nu fie eliminate). */
export type Accent = 'sun' | 'aqua' | 'lilac'

export const accentClasses: Record<Accent, { badge: string; bar: string; text: string; ring: string }> = {
  sun: { badge: 'bg-sun/15 text-sun', bar: 'bg-sun', text: 'text-sun', ring: 'ring-sun/40' },
  aqua: { badge: 'bg-aqua/15 text-aqua', bar: 'bg-aqua', text: 'text-aqua', ring: 'ring-aqua/40' },
  lilac: { badge: 'bg-lilac/15 text-lilac', bar: 'bg-lilac', text: 'text-lilac', ring: 'ring-lilac/40' },
}
