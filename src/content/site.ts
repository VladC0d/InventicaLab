/**
 * Date generale ale clubului: contact, navigație, SEO.
 * Tot ce e marcat [DE COMPLETAT] trebuie confirmat cu clubul.
 */

export const site = {
  name: 'InventicaLab',
  slogan: 'Viitorul începe aici: Cu pași mici și idei mari 🚀',
  tagline: 'Club de robotică pentru copii 4–12 ani · Iași',
  description:
    'Club de robotică pentru copii de 4–12 ani din Iași. Copiii învață prin joacă, construiesc și programează roboți și participă la competiții internaționale.',
  /** Domeniul final al site-ului. [DE COMPLETAT] (de ex. https://inventicalab.ro) */
  url: 'https://inventicalab.vercel.app',
} as const

export const contact = {
  phoneDisplay: '0745 567 193',
  phoneHref: 'tel:+40745567193',
  whatsappHref: 'https://wa.me/40745567193',
  email: 'agladi@yahoo.com',
  emailHref: 'mailto:agladi@yahoo.com',
  address: {
    street: 'Șos. Nicolina nr. 15',
    city: 'Iași',
    postalCode: '700788',
    country: 'România',
  },
  facebook: 'https://www.facebook.com/p/InventicaLab-61576214098991/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%C8%98os.+Nicolina+15%2C+Ia%C8%99i+700788',
  /** Se încarcă doar după ce vizitatorul apasă „Afișează harta”. */
  mapsEmbedUrl: 'https://www.google.com/maps?q=%C8%98os.+Nicolina+15%2C+Ia%C8%99i+700788&output=embed',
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
