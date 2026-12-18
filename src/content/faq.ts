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
      a: 'Grupele sunt pentru copii de 6–12 ani: 6–8 ani și 9–12 ani. Echipa FIRST LEGO League Explore e pentru 6–10 ani.',
    },
    {
      q: 'Ce folosesc copiii la ateliere?',
      a: 'LEGO, roboțeii Ozobot, roboții Panda, forme magnetice, kituri de electronică și ochelari VR, în funcție de vârstă.',
    },
    { q: 'Ce trebuie să aducă copilul la curs?', a: TODO },
    { q: 'Cât durează un atelier?', a: '90 de minute, indiferent de vârstă. Orarul fiecărei grupe e pe pagina Programe.' },
    { q: 'Câți copii sunt într-o grupă?', a: 'Cel mult 8 copii, ca fiecare să aibă timp și atenție.' },
    {
      q: 'Cât costă?',
      a: 'Abonamentul de 4 ateliere costă 450 lei. Atelierele tematice de vacanță costă 30 lei de copil sau 50 lei de familie (copil împreună cu un părinte).',
    },
    { q: 'Putem veni la o sesiune de probă?', a: TODO },
    { q: 'Ce se întâmplă dacă copilul lipsește de la un curs?', a: TODO },
    {
      q: 'Ce facem dacă orarul nu ni se potrivește?',
      a: `Sună-ne la ${contact.phoneDisplay}. Vorbim și cu ceilalți părinți și vedem dacă putem găsi o oră potrivită pentru toată grupa.`,
    },
    {
      q: 'Pot oferi un atelier cadou?',
      a: 'Da, avem vouchere cadou. Scrie-ne câți ani are copilul și îți trimitem opțiunile.',
    },
    {
      q: 'Copilul poate participa la competiții?',
      a: 'Da. Echipele clubului au concurat în România, Grecia și India și au câștigat 8 premii pe podium. Acum căutăm coechipieri de 6–10 ani pentru echipa FIRST LEGO League Explore, care merge la regionala de la Galați pe 30 ianuarie 2027.',
    },
    {
      q: 'Unde au loc cursurile?',
      a: `La sediul clubului: ${contact.address.line}. Venim cu robotica și în școli, grădinițe și after-school-uri.`,
    },
    {
      q: 'Cum îmi înscriu copilul?',
      a: `Completează formularul de pe pagina de contact, sună-ne la ${contact.phoneDisplay} sau scrie-ne pe WhatsApp.`,
    },
  ] satisfies FaqItem[],
}
