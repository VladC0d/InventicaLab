/**
 * Întrebări frecvente ale părinților.
 * [DE COMPLETAT] Răspunsurile marcate. Cele completate se bazează doar pe informații publice ale clubului.
 */
import { TODO } from './todo'
import { contact } from './site'

export type FaqItem = { q: string; a: string }

export const faqPage = {
  intro: 'Am adunat aici întrebările pe care ni le pun cel mai des părinții. Nu găsești ce cauți? Scrie-ne!',
  items: [
    { q: 'Copilul meu are nevoie de experiență în robotică sau programare?', a: TODO },
    {
      q: 'De la ce vârstă poate începe copilul?',
      a: 'Primim copii între 4 și 12 ani, în două grupe: 4–7 ani și 8–13 ani.',
    },
    {
      q: 'Ce folosesc copiii la ateliere?',
      a: 'LEGO, roboțeii Ozobot, roboții Panda, forme magnetice, kituri de electronică și ochelari VR, în funcție de vârstă.',
    },
    { q: 'Ce trebuie să aducă copilul la curs?', a: TODO },
    { q: 'Cât durează un curs și cât de des are loc?', a: TODO },
    { q: 'Câți copii sunt într-o grupă?', a: TODO },
    {
      q: 'Cât costă?',
      a: `Un atelier deschis costă 40 lei. Abonamentele pentru cursurile regulate: ${TODO}`,
    },
    { q: 'Putem veni la o sesiune de probă?', a: TODO },
    { q: 'Ce se întâmplă dacă copilul lipsește de la un curs?', a: TODO },
    {
      q: 'Copilul poate participa la competiții?',
      a: `Da. Echipele clubului au concurat în România, Grecia și India și au câștigat 7 premii pe podium în 2025–2026. Cum se formează echipele: ${TODO}`,
    },
    {
      q: 'Unde au loc cursurile?',
      a: `Sediul clubului e în ${contact.address.street}, ${contact.address.city}. Ținem ateliere și la Școala Primară EuroEd, Kids Heaven Education Bucium, Prichindel Club și, vara, la Muzeul MINA Iași.`,
    },
    {
      q: 'Cum îmi înscriu copilul?',
      a: `Completează formularul de pe pagina de contact, sună-ne la ${contact.phoneDisplay} sau scrie-ne pe WhatsApp.`,
    },
  ] satisfies FaqItem[],
}
