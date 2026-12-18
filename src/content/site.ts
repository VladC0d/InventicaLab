/**
 * Date generale ale clubului: contact, navigație, SEO.
 * Tot ce e marcat [DE COMPLETAT] trebuie confirmat cu clubul.
 */

export const site = {
  name: 'InventicaLab',
  slogan: 'Viitorul începe aici: Cu pași mici și idei mari 🚀',
  tagline: 'Club de robotică pentru copii 6–12 ani · Iași',
  description:
    'Club de robotică pentru copii de 6–12 ani din Iași (CUG). Copiii învață prin joacă, construiesc și programează roboți și participă la competiții internaționale.',
  /** Domeniul final al site-ului. [DE COMPLETAT] (de ex. https://inventicalab.ro) */
  url: 'https://inventicalab.vercel.app',
} as const

export const contact = {
  phoneDisplay: '0745 567 193',
  phoneHref: 'tel:+40745567193',
  whatsappHref: 'https://wa.me/40745567193',
  /** Emailul de pe inventicalab.ro (decembrie 2026). */
  email: 'roboticaiasi@gmail.com',
  emailHref: 'mailto:roboticaiasi@gmail.com',
  /** Sediul nou, de pe inventicalab.ro (decembrie 2026). Înainte: Șos. Nicolina nr. 15. */
  address: {
    building: 'Realis Residence',
    street: 'Str. Imașului nr. 83',
    area: 'CUG–Valea Adâncă',
    city: 'Iași',
    country: 'România',
    /** Adresa pe un rând, așa cum apare pe site */
    line: 'Realis Residence, Str. Imașului nr. 83, CUG–Valea Adâncă, Iași',
  },
  facebook: 'https://www.facebook.com/p/InventicaLab-61576214098991/',
  instagram: 'https://www.instagram.com/inventica.lab/',
  youtube: 'https://www.youtube.com/channel/UCB6gMGpNk7jR5q5J1RE1xTQ',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Strada+Ima%C8%99ului+83%2C+Valea+Ad%C3%A2nc%C4%83%2C+Ia%C8%99i%2C+Rom%C3%A2nia',
  /** Se încarcă doar după ce vizitatorul apasă „Afișează harta”. */
  mapsEmbedUrl: 'https://www.google.com/maps?q=Strada+Ima%C8%99ului+83%2C+Valea+Ad%C3%A2nc%C4%83%2C+Ia%C8%99i%2C+Rom%C3%A2nia&output=embed',
} as const

/** Organizația care coordonează clubul (din continut-sursa.md). */
export const organization = {
  name: 'Asociația SISDE',
  fullName: 'Societatea Internațională pentru Sănătate Digitală și Educație',
  address: 'Str. Prof. M. Costăchescu nr. 4A, Iași',
  cif: '49266561',
  coordinator: {
    name: 'Gladiola Petroiu',
    title: 'conf. univ. dr.',
    role: 'Coordonatoarea clubului și vicepreședinte SISDE',
  },
} as const

export type NavLink = { to: string; label: string }

export const mainNav: NavLink[] = [
  { to: '/', label: 'Acasă' },
  { to: '/despre', label: 'Despre noi' },
  { to: '/programe', label: 'Programe' },
  { to: '/competitii', label: 'Competiții' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/evenimente', label: 'Evenimente' },
  { to: '/parteneri', label: 'Parteneri' },
  { to: '/intrebari', label: 'Întrebări' },
]

export const ctaNav: NavLink = { to: '/contact', label: 'Înscrie-ți copilul' }

export const legalNav: NavLink[] = [
  { to: '/confidentialitate', label: 'Politică de confidențialitate' },
]
