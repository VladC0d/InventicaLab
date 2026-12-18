/**
 * Parteneri și colaborări (din postările de pe Facebook ale clubului).
 * [DE COMPLETAT] Logo-urile partenerilor, doar cu acordul lor. Până atunci afișăm numele.
 */

export type Partner = { name: string; description: string; url?: string }

export const partners: Partner[] = [
  {
    name: 'Amazon Development Center Romania',
    description: 'Am vizitat cu elevii centrul din Iași.',
  },
  {
    name: 'Școala Primară EuroEd',
    description: 'Activități împreună cu elevii EuroEd.',
  },
  {
    name: 'EU CODEZ',
    description: 'Colaborare pentru educație în programare.',
  },
]
