/**
 * Evenimente. Cele recente provin din postările de pe Facebook (vezi continut-sursa.md).
 * [DE COMPLETAT] Datele exacte ale evenimentelor, taberele.
 */
import { TODO } from './todo'

export type EventType = { icon: 'bus' | 'tent' | 'sun' | 'sparkles'; title: string; text: string }
export type PastEvent = { date: string; title: string; text: string; partner?: string }

export const eventsPage = {
  intro: 'Pe lângă ateliere, organizăm vizite, cluburi de vacanță și ateliere deschise, alături de partenerii noștri.',
  types: {
    eyebrow: 'Ce organizăm',
    title: 'Activități în afara cursurilor',
    list: [
      { icon: 'sparkles', title: 'Ateliere pentru copii și părinți', text: 'De sărbători, copiii și părinții construiesc împreună din LEGO, adaugă un motor și puțină programare. 50 lei / familie.' },
      { icon: 'bus', title: 'Vizite', text: 'Ieșim din clasă ca să vedem cum arată tehnologia în lumea reală.' },
      { icon: 'sun', title: 'Cluburi de vacanță', text: 'Școala s-a terminat, robotica continuă: club de robotică de vară la Muzeul MINA Iași.' },
      { icon: 'sparkles', title: 'Porți deschise', text: 'Zile în care orice părinte poate trece pe la club să vadă cum lucrează copiii, gratuit.' },
      { icon: 'tent', title: 'Tabere', text: TODO },
    ] satisfies EventType[],
  },
  past: {
    eyebrow: 'Evenimente recente',
    title: 'Ce am făcut în ultima vreme',
    list: [
      {
        date: '19–23 decembrie 2026',
        title: 'De Crăciun, construim împreună!',
        text: 'Porți deschise și ateliere de Crăciun: „De Crăciun, facem echipă!” pentru copii și părinți, „Fabrica de cadouri” (o bandă de transport LEGO care duce cadourile la sanie) și „Prima mea echipă”, o misiune de Crăciun rezolvată în echipă.',
        partner: 'La sediul clubului din CUG',
      },
      {
        date: TODO,
        title: 'Vizită la Amazon Development Center',
        text: 'O experiență de neuitat la Amazon, cu roboticienii de la Școala Primară EuroEd. Gazde minunate, copii încântați.',
        partner: 'Amazon Development Center Iași · Școala Primară EuroEd',
      },
      {
        date: TODO,
        title: 'Atelier caritabil în Grădina Vert',
        text: 'La 17:00, robotică pentru 4–7 ani; la 18:00, robotică și VR pentru 8–13 ani. Am avut și tombolă și o sesiune de VR.',
        partner: 'Grădina Vert',
      },
      {
        date: TODO,
        title: 'Club de robotică de vară la MINA',
        text: 'Școala s-a terminat, robotica continuă! Am construit și am programat împreună cu copiii de la Armata Salvării SMART.',
        partner: 'Muzeul MINA Iași',
      },
      {
        date: TODO,
        title: 'Primele circuite la Broșteni',
        text: 'Elevii din clasele I–IV au făcut primele experimente de electronică, cu fire și circuite.',
      },
    ] satisfies PastEvent[],
  },
  upcoming: {
    eyebrow: 'Urmează',
    title: 'Evenimente viitoare',
    empty: 'Anunțăm evenimentele noi pe pagina de Facebook. Urmărește-ne ca să nu pierzi nimic!',
  },
  partnersCta: {
    title: 'Partenerii noștri',
    text: 'Școlile, muzeele și companiile alături de care organizăm toate acestea.',
    cta: 'Vezi partenerii',
  },
}
