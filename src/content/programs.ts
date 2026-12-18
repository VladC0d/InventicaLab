/**
 * Grupele de vârstă. Folosite pe Acasă (pe scurt) și pe /programe (detaliat).
 * [DE CONFIRMAT] Numele grupelor, împărțirea pe vârste și listele „ce învață” sunt o propunere.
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
    id: 'mini-inventatori',
    ages: '4–6 ani',
    name: 'Mini Inventatori', // [DE CONFIRMAT]
    summary:
      'Primii pași în lumea roboților: construim prin joacă, descoperim cum funcționează lucrurile și învățăm să lucrăm în echipă.',
    accent: 'sun',
    learns: [
      'Construcții simple, cu piese mari și colorate',
      'Primele mecanisme: roți, angrenaje, pârghii',
      'Gândire logică prin jocuri și povești',
      'Lucru în echipă și răbdare',
    ],
    kits: TODO,
    duration: TODO,
    schedule: TODO,
    groupSize: TODO,
  },
  {
    id: 'constructori',
    ages: '7–9 ani',
    name: 'Constructori', // [DE CONFIRMAT]
    summary:
      'Construim roboți cu motoare și senzori și facem primii pași în programare, cu blocuri vizuale.',
    accent: 'aqua',
    learns: [
      'Roboți cu motoare și senzori',
      'Programare vizuală, cu blocuri',
      'Rezolvarea problemelor pas cu pas',
      'Prezentarea propriului proiect',
    ],
    kits: TODO,
    duration: TODO,
    schedule: TODO,
    groupSize: TODO,
  },
  {
    id: 'programatori',
    ages: '10–12 ani',
    name: 'Programatori de roboți', // [DE CONFIRMAT]
    summary:
      'Proiecte mai complexe, programare și pregătire pentru competiții internaționale de robotică.',
    accent: 'lilac',
    learns: [
      'Roboți autonomi, cu mai mulți senzori',
      'Programare: bucle, condiții, variabile',
      'Strategie și lucru în echipă pentru competiții',
      'Documentarea și prezentarea proiectelor',
    ],
    kits: TODO,
    duration: TODO,
    schedule: TODO,
    groupSize: TODO,
  },
]

export const programsPage = {
  intro:
    'Grupe adaptate vârstei, în care fiecare copil învață în ritmul lui. La final de curs, fiecare pleacă acasă cu un proiect construit de el.',
  detailLabels: {
    learns: 'Ce învață',
    kits: 'Kituri folosite',
    duration: 'Durata',
    schedule: 'Orar',
    groupSize: 'Copii în grupă',
  },
  trial: {
    eyebrow: 'Sesiune de probă',
    title: 'Vino la un atelier demonstrativ',
    text:
      'Cel mai simplu mod să afli dacă robotica i se potrivește copilului tău: vine la o sesiune, construiește și programează alături de noi, iar tu vezi cum lucrăm.',
    details: [
      { label: 'Durata', value: TODO },
      { label: 'Cost', value: TODO },
      { label: 'Când', value: TODO },
    ],
    cta: 'Programează o sesiune de probă',
  },
}
