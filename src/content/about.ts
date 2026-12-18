/**
 * Textele paginii „Despre noi”.
 * [DE CONFIRMAT] Misiunea și valorile sunt o propunere, construită pe ce comunică clubul pe Facebook.
 */
import type { Accent } from '../components/ui/accent'
import { TODO } from './todo'

export const aboutPage = {
  intro: 'Un club de robotică din Iași în care copiii învață prin joacă, cu pași mici și idei mari.',
  story: {
    eyebrow: 'Povestea noastră',
    title: 'Cum a început InventicaLab',
    paragraphs: [
      'InventicaLab este un club de robotică dedicat copiilor cu vârste între 4 și 12 ani. Aici copiii învață prin joacă, construiesc și programează roboți și participă la competiții internaționale.',
      'Credem că orice copil curios poate deveni un mic inventator, dacă are spațiul, uneltele și încurajarea potrivite.',
      `Anul înființării și povestea fondatorilor: ${TODO}`,
    ],
  },
  mission: {
    eyebrow: 'Misiunea noastră',
    text:
      'Să transformăm curiozitatea copiilor în încredere: să-i învățăm să construiască, să programeze și să nu se teamă să încerce din nou.',
  },
  values: [
    { title: 'Curiozitate', text: 'Fiecare „de ce?” e începutul unui proiect.', accent: 'sun' },
    { title: 'Joacă', text: 'Învățăm cel mai bine când ne distrăm.', accent: 'aqua' },
    { title: 'Echipă', text: 'Construim împreună, ne ajutăm și ne bucurăm împreună.', accent: 'lilac' },
    { title: 'Perseverență', text: 'Un robot care nu merge din prima e doar un pas spre unul care merge.', accent: 'sun' },
  ] satisfies { title: string; text: string; accent: Accent }[],
  team: {
    eyebrow: 'Echipa',
    title: 'Trainerii noștri',
    intro: 'Oamenii care îi ghidează pe copii la fiecare curs.',
    /** [DE COMPLETAT] nume, rol, scurtă descriere și poză pentru fiecare trainer */
    members: [
      { name: TODO, role: 'Trainer', bio: TODO },
      { name: TODO, role: 'Trainer', bio: TODO },
      { name: TODO, role: 'Trainer', bio: TODO },
    ],
  },
  location: {
    eyebrow: 'Unde ne găsești',
    title: 'Vino să ne cunoști',
    text: 'Cursurile au loc la sediul nostru din cartierul Nicolina.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%C8%98os.+Nicolina+15%2C+Ia%C8%99i+700788',
  },
}
