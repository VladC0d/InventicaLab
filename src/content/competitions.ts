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
    { value: '7', label: 'premii pe podium în 2025–2026' },
    { value: '3', label: 'țări în care am concurat: România, Grecia, India' },
    { value: '6.000 km', label: 'de la Iași până la WRO India' },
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
      title: 'Adoptă 1 km până în India',
      text:
        'Drumul până în India l-am construit împreună cu părinții, prietenii și sponsorii noștri: 1 km = 50 lei. Mulțumim tuturor celor care au adoptat un kilometru!',
      raised: 9850,
      goal: 14400,
      currency: '€',
      sponsorsCta: 'Vezi sponsorii WRO 2026',
    },
  },
  next: {
    eyebrow: 'Ce urmează',
    title: 'Now India. Next stop: South Africa!',
    text: 'Următorul nostru obiectiv: finala internațională World Robot Olympiad 2028, la Cape Town.',
    wedo: {
      title: 'WeDo International Robotics Competition 2027',
      text: 'InventicaLab este partener internațional și reprezentantul oficial al României la competiția online WeDo 2027, pentru copii de 5–8 și 9–12 ani.',
    },
  },
}
