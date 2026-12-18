/**
 * Competiții și palmares. Date reale, din postările clubului și de pe inventicalab.ro (vezi continut-sursa.md).
 * Nu adăuga premii sau rezultate fără confirmarea clubului.
 * Nu publica numele copiilor și nici poze cu fețele lor fără acordul clubului și al părinților.
 */
import { TBC } from './todo'

export type Award = { place: 1 | 2 | 3; category: string }
export type Milestone = {
  year: string
  title: string
  location: string
  awards?: Award[]
  text?: string
  /** ancoră spre secțiunea detaliată de pe aceeași pagină */
  anchor?: string
}

export const placeLabel: Record<Award['place'], string> = { 1: 'Locul I', 2: 'Locul II', 3: 'Locul III' }

export const competitionsPage = {
  intro:
    'Am început cu LEGO și am ajuns la competiții internaționale. Pe drum, copiii au învățat să lucreze în echipă, să-și gestioneze emoțiile și să-și prezinte proiectele în fața unui juriu.',
  stats: [
    { value: '8', label: 'premii pe podium' },
    { value: '3', label: 'țări în care am concurat: România, Grecia, India' },
    { value: '5.679 km', label: 'de la Iași până la WRO India, toți adoptați' },
  ],
  whyCompete: {
    eyebrow: 'De ce participăm',
    title: 'Mai mult decât un concurs',
    points: [
      { title: 'Lucru în echipă', text: 'Fiecare membru are un rol, iar reușita e a tuturor.' },
      { title: 'Încredere', text: 'Copiii învață să-și prezinte munca în fața altora.' },
      { title: 'Perseverență', text: 'Testăm, greșim, reparăm și încercăm din nou.' },
    ],
  },
  timeline: {
    eyebrow: 'Palmares',
    title: 'Competiții și rezultate',
    /** cea mai nouă prima */
    items: [
      {
        year: '2026',
        title: 'World Robot Olympiad Open Championship Asia & Pacific',
        location: 'Hyderabad, India · 25–27 septembrie',
        text: 'Categoria Future Innovators – Elementary, cu proiectul „Romanian Traditions in Motion”.',
        anchor: 'wro-india',
      },
      {
        year: '2026',
        title: 'WRO Regională',
        location: 'Piatra Neamț',
        awards: [{ place: 3, category: 'SUMO' }],
      },
      {
        year: '2026',
        title: 'Minoan Robotsports Competition',
        location: 'Grecia',
        awards: [
          { place: 1, category: 'Bowling' },
          { place: 2, category: 'Girling' },
          { place: 3, category: 'Drone Soccer' },
        ],
      },
      {
        year: '2025',
        title: 'RoboChallenge',
        location: `Locul: ${TBC}`,
        awards: [
          { place: 2, category: 'City in Motion' },
          { place: 3, category: 'BeenBot' },
        ],
      },
      {
        year: '2025',
        title: 'Minoan Robotsports Competition',
        location: 'Grecia',
        awards: [{ place: 1, category: 'Girling' }],
      },
      {
        year: TBC,
        title: 'MakeX',
        location: `Locul: ${TBC}`,
        awards: [{ place: 1, category: 'MakeX' }],
      },
    ] satisfies Milestone[],
  },
  wro: {
    eyebrow: 'WRO Asia & Pacific 2026 · Hyderabad, India',
    title: 'Romanian Traditions in Motion',
    subtitle: 'Honouring our past. Inspiring our future.',
    intro:
      'O echipă de trei copii de 11 ani de la Școala Primară EuroEd a dus tradițiile românești de iarnă la World Robot Olympiad, în categoria Future Innovators – Elementary.',
    characters: [
      { title: 'Caprele', text: 'Două capre robotizate, cu mișcări inspirate din Jocul Caprei.' },
      { title: 'Urșii', text: 'Doi urși robotizați, o reinterpretare a Dansului Ursului.' },
      { title: 'Toboșarul', text: 'Dă ritmul întregii scene.' },
      { title: 'Gazda și scena', text: 'Leagă personajele într-o singură poveste.' },
    ],
    journal: {
      title: 'Din jurnalul competiției',
      text:
        'Standul nostru a fost elegant, tradițional și autentic și a avut mulți vizitatori. Roboții care au dus tradițiile românești în India prin dans au fost printre cele mai apreciate proiecte. Copiii au trecut prin patru runde de jurizare.',
    },
    campaign: {
      title: '5.679 de kilometri adoptați',
      text:
        'Drumul de la Iași la Hyderabad l-am construit împreună cu o întreagă comunitate: părinți, prieteni și sponsori. Fiecare kilometru adoptat a costat 50 lei. La InventicaLab, copiii se pregătesc pentru competiții, dar mai ales pentru viață.',
      adopted: 5679,
      total: 5679,
      unit: 'km',
      completeLabel: 'toți adoptați',
      progressLabel: 'Kilometri adoptați în campania „Adoptă 1 km până în India”',
      filmCta: 'Vezi filmul călătoriei',
      filmUrl: 'https://youtu.be/JJLxF_8HU1s',
      sponsorsCta: 'Vezi sponsorii WRO 2026',
    },
  },
  next: {
    eyebrow: 'Ce urmează',
    title: 'Now India. Next stop: South Africa!',
    text: 'Obiectivul mare: finala internațională World Robot Olympiad 2028, la Cape Town. Până atunci:',
    items: [
      {
        when: '30 ianuarie 2027',
        title: 'FIRST LEGO League Explore: Regionala Galați',
        text: 'Echipa InventicaLab e înscrisă și caută coechipieri de 6–10 ani pentru antrenamentele de miercuri și duminică.',
        cta: { label: 'Vreau în echipă', to: '/contact?program=fll#formular' },
      },
      {
        when: TBC,
        title: 'MRC Global Olympiad, Grecia',
        text: 'Robotiștii de 8–10 ani se pregătesc pentru competiția din Grecia.',
      },
      {
        when: '2027',
        title: 'WeDo International Robotics Competition',
        text: 'InventicaLab este partener internațional și reprezentantul oficial al României la competiția online WeDo 2027, pentru copii de 5–8 și 9–12 ani.',
      },
    ] satisfies { when: string; title: string; text: string; cta?: { label: string; to: string } }[],
  },
}
