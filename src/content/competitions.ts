/**
 * Competiții și realizări.
 * [DE COMPLETAT] Competițiile, categoriile, membrii echipelor și rezultatele.
 * Nu adăuga premii sau rezultate fără confirmarea clubului.
 */
import { TODO } from './todo'

export type Team = { name: string; description: string; members: string; competition: string }
export type Milestone = { date: string; title: string; text: string }

export const competitionsPage = {
  intro:
    'Competițiile sunt locul în care copiii pun în practică tot ce au învățat: lucrează în echipă, gestionează emoțiile și își prezintă proiectele în fața unui juriu.',
  whyCompete: {
    eyebrow: 'De ce participăm',
    title: 'Mai mult decât un concurs',
    points: [
      { title: 'Lucru în echipă', text: 'Fiecare membru are un rol, iar reușita e a tuturor.' },
      { title: 'Încredere', text: 'Copiii învață să-și prezinte munca în fața altora.' },
      { title: 'Perseverență', text: 'Testăm, greșim, reparăm și încercăm din nou.' },
    ],
  },
  teams: {
    eyebrow: 'Echipele noastre',
    title: 'Cine ne reprezintă',
    list: [
      {
        name: 'Burnify',
        description: 'Echipa care se pregătește în prezent pentru competiție.',
        members: TODO,
        competition: TODO,
      },
    ] satisfies Team[],
  },
  timeline: {
    eyebrow: 'Parcursul nostru',
    title: 'Competiții și rezultate',
    /** [DE COMPLETAT] câte un rând pentru fiecare competiție: dată, nume, rezultat */
    items: [
      {
        date: TODO,
        title: 'Echipa Burnify se pregătește de competiție',
        text: `Competiția și rezultatul: ${TODO}`,
      },
      { date: TODO, title: TODO, text: TODO },
    ] satisfies Milestone[],
  },
}
