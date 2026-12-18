/**
 * Grupele de vârstă și formele de activitate. Folosite pe Acasă (pe scurt) și pe /programe (detaliat).
 * Grupele 4–7 și 8–13 ani și echipamentele vin din postările clubului (vezi continut-sursa.md).
 * [DE CONFIRMAT] Ce învață fiecare grupă e o propunere, construită pe atelierele din postări.
 * [DE COMPLETAT] Numele grupelor, durata, orarul, mărimea grupei și prețurile abonamentelor.
 */
import type { Accent } from '../components/ui/accent'
import { TBC, TODO } from './todo'

export type AgeGroup = {
  id: string
  ages: string
  name: string
  summary: string
  accent: Accent
  learns: string[]
  kits: string
  duration: string
  schedule: string
  groupSize: string
}

export const ageGroups: AgeGroup[] = [
  {
    id: 'grupa-mici',
    ages: '4–7 ani',
    name: 'Primii pași în robotică',
    summary:
      'Construim prin joacă, descoperim cum funcționează lucrurile și dăm primele comenzi unui robot.',
    accent: 'sun',
    learns: [
      'Gândire spațială și creativitate, cu forme magnetice și LEGO',
      'Primele trasee programate, cu roboțeii Ozobot',
      'Logică și răbdare, prin jocuri și povești',
      'Lucru în echipă',
    ],
    kits: 'Forme magnetice, LEGO, Ozobot',
    duration: TODO,
    schedule: TODO,
    groupSize: TODO,
  },
  {
    id: 'grupa-mari',
    ages: '8–13 ani',
    name: 'Roboți, cod și competiții',
    summary:
      'Construim și programăm roboți, facem experimente de electronică și ne pregătim pentru competiții internaționale.',
    accent: 'lilac',
    learns: [
      'Roboți LEGO cu motoare și senzori',
      'Programare cu Ozobot și roboții Panda',
      'Electronică: circuite, fire și primele experimente',
      'Realitate virtuală (VR)',
      'Pregătire de echipă pentru competiții',
    ],
    kits: 'LEGO, Ozobot, roboți Panda, kituri de electronică, VR',
    duration: TODO,
    schedule: TODO,
    groupSize: TODO,
  },
]

export type ProgramFormat = {
  icon: 'school' | 'sparkles' | 'sun' | 'trophy'
  title: string
  text: string
  price?: string
}

export const programsPage = {
  intro:
    'Copiii învață prin joacă, în grupe pe vârste: LEGO, Ozobot, roboți Panda, forme magnetice, electronică și VR. Fiecare atelier se termină cu ceva construit de mâna lor.',
  groupsNote: `Ce învață fiecare grupă: ${TBC}`,
  detailLabels: {
    learns: 'Ce învață',
    kits: 'Ce folosim',
    duration: 'Durata',
    schedule: 'Orar',
    groupSize: 'Copii în grupă',
  },
  formats: {
    eyebrow: 'Cum lucrăm',
    title: 'Unde și cum ne găsești',
    list: [
      {
        icon: 'school',
        title: 'Opționale în școli și grădinițe',
        text: 'Opționalul de robotică și echipa de competiție la Școala Primară EuroEd, ateliere la Kids Heaven Education Bucium și la Prichindel Club.',
      },
      {
        icon: 'sparkles',
        title: 'Ateliere deschise',
        text: 'Ateliere la care poate veni orice copil: robotică pentru 4–7 ani, robotică și VR pentru 8–13 ani.',
        price: '40 lei / atelier',
      },
      {
        icon: 'sun',
        title: 'Cluburi de vacanță',
        text: 'Școala s-a terminat, robotica continuă: club de robotică de vară la Muzeul MINA Iași.',
      },
      {
        icon: 'trophy',
        title: 'Echipa de competiție',
        text: 'Copiii pasionați se pregătesc în echipă pentru competiții naționale și internaționale de robotică.',
      },
    ] satisfies ProgramFormat[],
    pricesNote: `Abonamente și prețuri pentru cursurile regulate: ${TODO}`,
  },
  trial: {
    eyebrow: 'Sesiune de probă',
    title: 'Vino la un atelier',
    text:
      'Cel mai simplu mod să afli dacă robotica i se potrivește copilului tău: vine la un atelier, construiește și programează alături de noi, iar tu vezi cum lucrăm.',
    details: [
      { label: 'Durata', value: TODO },
      { label: 'Cost', value: TODO },
      { label: 'Când', value: TODO },
    ],
    cta: 'Programează o sesiune de probă',
  },
}
