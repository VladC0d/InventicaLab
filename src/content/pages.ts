/**
 * Titlul și descrierea fiecărei pagini, pentru Google și pentru previzualizarea linkurilor (Facebook, WhatsApp).
 * Folosite de componenta Seo și, la build, de vite.config.ts (pagini HTML statice pe rută, sitemap.xml, llms.txt).
 * Descrieri de cel mult ~155 de caractere.
 */
import { site } from './site'
import { feedPosts } from './feed'

export type PageMeta = {
  title: string
  description: string
  /** apare în sitemap.xml */
  sitemap?: boolean
  /** imaginea mare de sus a paginii, descărcată de la început (preload), ca să apară mai repede */
  preloadImage?: string
}

export const pages = {
  '/': {
    title: 'Club de robotică pentru copii 6–12 ani · Iași',
    description:
      'Ateliere de robotică pentru copii de 6–12 ani în CUG, Iași: LEGO, programare și competiții internaționale. Grupe de cel mult 8 copii, echipă FLL Explore.',
    sitemap: true,
  },
  '/despre': {
    title: 'Despre noi',
    description:
      'Povestea InventicaLab: de la piese LEGO pe mese la World Robot Olympiad în India. Club coordonat de conf. univ. dr. Gladiola Petroiu, Asociația SISDE.',
    sitemap: true,
  },
  '/programe': {
    title: 'Programe',
    description:
      'Grupe de robotică pentru copii de 6–8 și 9–12 ani în CUG, Iași: orar, abonament de 4 ateliere, echipa FIRST LEGO League Explore, vouchere și activități pentru școli.',
    sitemap: true,
  },
  '/competitii': {
    title: 'Competiții & Palmares',
    description:
      'Palmaresul InventicaLab: 8 premii pe podium și proiectul „Romanian Traditions in Motion” la WRO Asia & Pacific 2026, India. Urmează FLL Galați 2027.',
    sitemap: true,
  },
  '/galerie': {
    title: 'Galerie',
    description: 'Poze și clipuri de la atelierele, competițiile și evenimentele clubului de robotică InventicaLab din Iași.',
    sitemap: true,
    preloadImage: feedPosts[0]?.media[0]?.src,
  },
  '/evenimente': {
    title: 'Evenimente',
    description:
      'Ateliere de Crăciun, porți deschise, vizite și cluburi de vacanță: robotică la sediul din CUG, la Amazon Development Center, Muzeul MINA și în școli.',
    sitemap: true,
  },
  '/parteneri': {
    title: 'Parteneri & Sponsori',
    description:
      'Școlile, muzeele, companiile și sponsorii alături de care InventicaLab aduce robotica la copiii din Iași. Devino și tu partener.',
    sitemap: true,
  },
  '/intrebari': {
    title: 'Întrebări frecvente',
    description: 'Răspunsuri pentru părinți: de la ce vârstă, ce folosesc copiii la ateliere, cât costă, unde au loc cursurile și cum îți înscrii copilul.',
    sitemap: true,
  },
  '/contact': {
    title: 'Contact & Înscriere',
    description: 'Înscrie-ți copilul la InventicaLab: completează formularul, sună la 0745 567 193 sau scrie-ne pe WhatsApp. Realis Residence, CUG, Iași.',
    sitemap: true,
  },
  '/confidentialitate': {
    title: 'Politică de confidențialitate',
    description: 'Cum folosește și cum protejează InventicaLab datele personale trimise prin site, conform GDPR.',
    sitemap: true,
  },
  '/404': {
    title: 'Pagină negăsită',
    description: 'Pagina căutată nu există. Întoarce-te la prima pagină InventicaLab.',
  },
} satisfies Record<string, PageMeta>

export type PagePath = keyof typeof pages

/** Titlul complet din tab-ul browserului și din previzualizări. */
export function fullTitle(path: PagePath) {
  return path === '/' ? `${site.name}: ${pages[path].title}` : `${pages[path].title} · ${site.name}`
}

/** Adresa canonică a paginii. */
export const pageUrl = (path: PagePath) => `${site.url}${path === '/' ? '' : path}`

/** Imaginea de previzualizare a linkurilor (1200×630), din public/. */
export const ogImage = { path: '/og.png', width: 1200, height: 630, alt: 'InventicaLab: club de robotică pentru copii, Iași' }
