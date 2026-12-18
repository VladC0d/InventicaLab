/**
 * Evenimente și parteneri.
 * Evenimentele recente provin din postările de pe Facebook. [DE COMPLETAT] date exacte, tabere, ateliere de vacanță.
 */
import { TODO } from './todo'

export type EventType = { icon: 'bus' | 'tent' | 'sun' | 'sparkles'; title: string; text: string }
export type PastEvent = { date: string; title: string; text: string; partner?: string }

export const eventsPage = {
  intro: 'Pe lângă cursuri, organizăm vizite, ateliere și activități speciale, alături de partenerii noștri.',
  types: {
    eyebrow: 'Ce organizăm',
    title: 'Activități în afara cursurilor',
    list: [
      { icon: 'bus', title: 'Vizite', text: 'Ieșim din clasă ca să vedem cum arată tehnologia în lumea reală.' },
      { icon: 'tent', title: 'Tabere', text: TODO },
      { icon: 'sun', title: 'Ateliere de vacanță', text: TODO },
      { icon: 'sparkles', title: 'Ateliere demonstrative', text: 'Sesiuni deschise, în care copiii încearcă robotica pentru prima dată.' },
    ] satisfies EventType[],
  },
  past: {
    eyebrow: 'Evenimente recente',
    title: 'Ce am făcut în ultima vreme',
    list: [
      {
        date: TODO,
        title: 'Vizită la Amazon Development Center',
        text: 'Am vizitat cu elevii centrul Amazon din Iași, împreună cu Școala Primară EuroEd.',
        partner: 'Amazon Development Center Romania · Școala Primară EuroEd',
      },
      {
        date: TODO,
        title: 'Colaborare cu EU CODEZ',
        text: 'Am lucrat împreună ca să aducem programarea mai aproape de copii.',
        partner: 'EU CODEZ',
      },
    ] satisfies PastEvent[],
  },
  upcoming: {
    eyebrow: 'Urmează',
    title: 'Evenimente viitoare',
    empty: 'Anunțăm evenimentele noi pe pagina de Facebook. Urmărește-ne ca să nu pierzi nimic!',
  },
  partners: {
    eyebrow: 'Parteneri',
    title: 'Alături de noi',
    becomePartner: {
      title: 'Vrei să devii partener?',
      text: 'Căutăm companii și școli care vor să aducă tehnologia mai aproape de copii.',
      cta: 'Scrie-ne',
    },
  },
}
