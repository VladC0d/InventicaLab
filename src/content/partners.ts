/**
 * Parteneri, locuri de activitate și sponsori (din postările clubului și de pe inventicalab.ro, vezi continut-sursa.md).
 * [DE COMPLETAT] Logo-urile și site-urile partenerilor, doar cu acordul lor. Până atunci afișăm numele.
 */
import { TBC } from './todo'

export type Partner = { name: string; description: string; url?: string }

/** Locurile în care clubul ține ateliere și opționale. */
export const venues: Partner[] = [
  {
    name: 'Sediul InventicaLab',
    description: 'Realis Residence, Str. Imașului nr. 83, CUG–Valea Adâncă, Iași. Aici au loc grupele săptămânale și atelierele de vacanță.',
  },
  {
    name: 'Școala Primară EuroEd',
    description: 'Opționalul de robotică și echipa de competiție. Aici s-a format echipa care a mers la WRO India 2026.',
  },
  {
    name: 'Kids Heaven Education Bucium',
    description: 'Ateliere pentru cei mici: Ozobot, forme magnetice și opționalul de robotică.',
  },
  {
    name: 'Prichindel Club',
    description: 'Robotică la afterschool.',
  },
  {
    name: 'Muzeul MINA Iași',
    description: 'Club de robotică de vară, cu copiii de la Armata Salvării SMART.',
  },
  {
    name: 'Broșteni',
    description: `Primele experimente de electronică pentru elevii din clasele I–IV. Numele școlii: ${TBC}`,
  },
  {
    name: 'Grădina Vert',
    description: 'Ateliere caritabile de robotică și VR, cu tombolă.',
  },
]

/** Organizații alături de care lucrăm. */
export const collaborators: Partner[] = [
  {
    name: 'Asociația SISDE',
    description: 'Organizația non-profit care coordonează clubul.',
  },
  {
    name: 'Amazon Development Center Iași',
    description: 'Ne-a primit în vizită cu roboticienii de la Școala Primară EuroEd.',
  },
  {
    name: 'WRO Romania',
    description: 'Organizatorul național al World Robot Olympiad.',
  },
  {
    name: 'EU CODEZ',
    description: 'Partener în educația pentru programare.',
  },
]

/** Sponsorii participării la WRO Asia & Pacific 2026 (Hyderabad, India). */
export const wroSponsors: string[] = [
  'SCC Romania',
  'Singularity9',
  'Premium Solution',
  'Farmaciile DONA',
  'FACTORY 4.0',
  'Fundația de Cercetare Clinică și Experimentală Cardiovasculară Iași',
  'Grădina Vert Iași',
  'Liria Events',
]

export const partnersPage = {
  intro:
    'Robotica ajunge la copii prin școli, grădinițe, muzee și companii care cred în educație. Mulțumim tuturor celor care sunt alături de noi!',
  venues: {
    eyebrow: 'Unde activăm',
    title: 'Locurile noastre de activitate',
  },
  collaborators: {
    eyebrow: 'Parteneri',
    title: 'Alături de noi',
  },
  sponsors: {
    eyebrow: 'Sponsori WRO 2026',
    title: 'Ne-au dus până în India',
    intro: 'Le mulțumim sponsorilor care au făcut posibilă participarea echipei noastre la World Robot Olympiad Asia & Pacific 2026.',
  },
  becomePartner: {
    title: 'Vrei să devii partener?',
    text: 'Căutăm școli, grădinițe și companii care vor să aducă tehnologia mai aproape de copii: ateliere, opționale, vizite sau sponsorizări pentru competiții.',
    cta: 'Scrie-ne',
  },
  /** Banda de pe pagina Acasă */
  strip: {
    title: 'Parteneri și locuri de activitate',
    cta: 'Toți partenerii',
  },
}
