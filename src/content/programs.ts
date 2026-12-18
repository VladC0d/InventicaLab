/**
 * Grupele, orarul și formele de activitate. Folosite pe Acasă (pe scurt) și pe /programe (detaliat).
 * Sursa principală: inventicalab.ro, decembrie 2026 (vezi continut-inventicalab-ro.md): grupe de 6–12 ani,
 * 90 de minute, cel mult 8 copii, abonament de 4 ateliere, orarul din ianuarie 2027.
 * [DE CONFIRMAT] Titlurile grupelor și listele „ce învață” sunt o propunere, construită pe atelierele clubului.
 */
import type { Accent } from '../components/ui/accent'
import { TODO } from './todo'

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
    id: 'grupa-6-8',
    ages: '6–8 ani',
    name: 'Primii pași în robotică',
    summary:
      'Construim din piese LEGO, dăm primele comenzi unui robot și învățăm să lucrăm în echipă, prin joacă și povești.',
    accent: 'sun',
    learns: [
      'Construcții și mecanisme simple din LEGO: roți, roți dințate, pârghii',
      'Primele programe: un robot care urmează coduri de culoare printr-un labirint',
      'Gândire logică și răbdare: încercăm, greșim, reglăm',
      'Lucru în echipă și prezentarea propriei construcții',
    ],
    kits: 'LEGO, Ozobot, forme magnetice',
    duration: '90 de minute',
    schedule: 'Luni 16:00–17:30 · Joi 17:30–19:00 · Vineri 16:00–17:30',
    groupSize: 'Cel mult 8 copii',
  },
  {
    id: 'grupa-9-12',
    ages: '9–12 ani',
    name: 'Roboți, cod și competiții',
    summary:
      'Construim mecanisme din LEGO, le programăm și le testăm până merg exact cum vrem. Cei pasionați se pregătesc pentru competiții.',
    accent: 'lilac',
    learns: [
      'Mecanisme LEGO cu motoare și senzori, programate de copii',
      'Programare: secvențe, bucle, condiții, reglarea vitezei',
      'Electronică, circuite și realitate virtuală',
      'Strategie și lucru în echipă pentru competiții',
    ],
    kits: 'LEGO, Ozobot, roboți Panda, electronică, VR',
    duration: '90 de minute',
    schedule: 'Vineri 18:00–19:30 · Duminică 11:00–12:30',
    groupSize: 'Cel mult 8 copii',
  },
]

export type ScheduleSlot = { day: string; time: string; ages: string; note?: string }

/** Orarul grupelor din ianuarie 2027, de pe inventicalab.ro. */
export const schedule: ScheduleSlot[] = [
  { day: 'Luni', time: '16:00–17:30', ages: '6–8 ani' },
  { day: 'Miercuri', time: '16:00–17:30', ages: '6–10 ani', note: 'Echipa FLL' },
  { day: 'Miercuri', time: '18:00–19:30', ages: '8–10 ani' },
  { day: 'Joi', time: '17:30–19:00', ages: '6–8 ani' },
  { day: 'Vineri', time: '16:00–17:30', ages: '6–8 ani' },
  { day: 'Vineri', time: '18:00–19:30', ages: '9–12 ani' },
  { day: 'Duminică', time: '09:00–10:30', ages: '6–10 ani', note: 'Echipa FLL' },
  { day: 'Duminică', time: '11:00–12:30', ages: '9–12 ani' },
]

export type ProgramFormat = {
  icon: 'school' | 'sparkles' | 'sun' | 'trophy' | 'gift'
  title: string
  text: string
  price?: string
  /** valoarea din formularul de contact, ca butonul să preselecteze programul */
  program: string
  cta: string
}

export const programsPage = {
  intro:
    'Grupe de robotică pentru copii de 6–12 ani, în CUG, Iași: construim din LEGO, programăm și testăm împreună. 90 de minute fiecare atelier, cel mult 8 copii în grupă.',
  groupsNote: 'Ce învață fiecare grupă e o descriere orientativă: tema se schimbă de la o lună la alta.',
  detailLabels: {
    learns: 'Ce învață',
    kits: 'Ce folosim',
    duration: 'Durata',
    schedule: 'Când',
    groupSize: 'Copii în grupă',
  },
  example: {
    eyebrow: 'Un atelier, de aproape',
    title: 'Știi cum își mișcă o libelulă aripile?',
    paragraphs: [
      'Privim cu atenție o libelulă în zbor. Apoi construim din piese LEGO un mecanism care imită mișcarea aripilor și îl programăm.',
      'Și dacă o aripă bate mai repede decât cealaltă? Ne uităm la roțițele dințate, schimbăm o piesă și încercăm din nou. Împreună.',
    ],
  },
  pricing: {
    eyebrow: 'Preț',
    title: 'Abonament de 4 ateliere',
    price: '450 lei',
    details: ['4 ateliere de 90 de minute', 'Cel mult 8 copii în grupă'],
    cta: 'Înscrie copilul',
  },
  schedule: {
    eyebrow: 'Orar',
    title: 'Când ne întâlnim?',
    intro: 'Grupele din ianuarie 2027.',
    labels: { day: 'Ziua', time: 'Ora', ages: 'Vârsta' },
    overlap:
      'Se suprapun activitățile? Sună-ne la 0745 567 193. Vorbim și cu ceilalți părinți și vedem dacă putem găsi o oră potrivită pentru toată grupa.',
  },
  formats: {
    eyebrow: 'Mai mult decât cursuri',
    title: 'Alte feluri în care ne găsești',
    list: [
      {
        icon: 'trophy',
        title: 'Echipa FIRST LEGO League Explore',
        text: 'Echipa clubului concurează la etapa regională din Galați, pe 30 ianuarie 2027. Căutăm coechipieri de 6–10 ani, care pot veni la antrenamente miercurea (16:00–17:30) și duminica (09:00–10:30).',
        program: 'fll',
        cta: 'Vreau detalii despre echipă',
      },
      {
        icon: 'sparkles',
        title: 'Ateliere tematice de vacanță',
        text: 'Ateliere pentru copii și pentru copii împreună cu părinții: construim, programăm și testăm o provocare legată de sărbători.',
        price: '30 lei / copil · 50 lei / familie',
        program: 'atelier',
        cta: 'Întreabă de următorul atelier',
      },
      {
        icon: 'school',
        title: 'Venim cu robotica la voi',
        text: 'Pentru școli, grădinițe, cluburi și after-school-uri. Pentru cei mici, un labirint și un robot care urmează coduri de culoare; pentru școlari, un mecanism construit și programat în echipă.',
        program: 'scoala',
        cta: 'Programează o discuție',
      },
      {
        icon: 'gift',
        title: 'Vouchere cadou',
        text: 'Poți dărui o invitație la InventicaLab. Scrie-ne câți ani are copilul și îți trimitem opțiunile de voucher.',
        program: 'voucher',
        cta: 'Vreau un voucher cadou',
      },
      {
        icon: 'sun',
        title: 'Cluburi de vacanță',
        text: 'Școala s-a terminat, robotica continuă: club de robotică de vară, ca cel de la Muzeul MINA Iași.',
        program: 'vacanta',
        cta: 'Întreabă de vacanța următoare',
      },
    ] satisfies ProgramFormat[],
  },
  trial: {
    eyebrow: 'Sesiune de probă',
    title: 'Vino să ne cunoști',
    text:
      'Cel mai simplu mod să afli dacă robotica i se potrivește copilului tău: vine la un atelier, construiește și programează alături de noi, iar tu vezi cum lucrăm.',
    details: [
      { label: 'Durata', value: '90 de minute' },
      { label: 'Cost', value: TODO },
      { label: 'Când', value: TODO },
    ],
    cta: 'Programează o sesiune de probă',
  },
}
