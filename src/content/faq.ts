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
    { q: 'De la ce vârstă poate începe copilul?', a: 'Primim copii între 4 și 12 ani, împărțiți pe grupe în funcție de vârstă.' },
    { q: 'Ce trebuie să aducă copilul la curs?', a: TODO },
    { q: 'Cât durează un curs și cât de des are loc?', a: TODO },
    { q: 'Câți copii sunt într-o grupă?', a: TODO },
    { q: 'Cât costă cursurile?', a: TODO },
    { q: 'Putem veni la o sesiune de probă?', a: TODO },
    { q: 'Ce se întâmplă dacă copilul lipsește de la un curs?', a: TODO },
    { q: 'Copilul poate participa la competiții?', a: `Da, echipele clubului participă la competiții internaționale de robotică. Cum se formează echipele: ${TODO}` },
    { q: 'Unde au loc cursurile?', a: `La sediul nostru din ${contact.address.street}, ${contact.address.city}.` },
    { q: 'Cum îmi înscriu copilul?', a: `Completează formularul de pe pagina de contact, sună-ne la ${contact.phoneDisplay} sau scrie-ne pe WhatsApp.` },
  ] satisfies FaqItem[],
}
