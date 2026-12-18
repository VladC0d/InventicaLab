/**
 * Textele paginii „Despre noi”.
 * Povestea și misiunea sunt textele clubului, din postările de pe Facebook (vezi continut-sursa.md).
 * [DE CONFIRMAT] Valorile sunt o propunere, construită pe ce comunică clubul.
 */
import type { Accent } from '../components/ui/accent'
import { TBC, TODO } from './todo'
import { organization } from './site'

export const aboutPage = {
  intro: 'Un club de robotică din Iași în care copiii învață prin joacă, cu pași mici și idei mari.',
  story: {
    eyebrow: 'Povestea noastră',
    title: 'Am început cu LEGO',
    paragraphs: [
      'Am început cu LEGO. Cu piese împrăștiate pe mese. Cu roboți care uneori mergeau. Alteori… nu.',
      'Am construit. Am programat. Am greșit. Am luat-o de la capăt. Și am început să câștigăm. Pas cu pas. Concurs cu concurs. Robot cu robot. Am crescut.',
      'Am început cu LEGO și am ajuns la un drum de 6.000 km până în India, la World Robot Olympiad 2026.',
    ],
  },
  mission: {
    eyebrow: 'Misiunea noastră',
    text:
      'Credem că robotica nu începe cu programarea unui robot, ci cu dorința copilului de a construi, de a descoperi și de a înțelege cum funcționează lucrurile.',
  },
  valuesNote: TBC,
  values: [
    { title: 'Curiozitate', text: 'Fiecare „de ce?” e începutul unui proiect.', accent: 'sun' },
    { title: 'Joacă', text: 'Învățăm cel mai bine când ne distrăm.', accent: 'aqua' },
    { title: 'Echipă', text: 'Construim împreună, ne ajutăm și ne bucurăm împreună.', accent: 'lilac' },
    { title: 'Perseverență', text: 'Un robot care nu merge din prima e doar un pas spre unul care merge.', accent: 'sun' },
  ] satisfies { title: string; text: string; accent: Accent }[],
  team: {
    eyebrow: 'Echipa',
    title: 'Cine îi ghidează pe copii',
    intro: 'Oamenii care sunt alături de copii la fiecare atelier și la fiecare competiție.',
    members: [
      {
        name: `${organization.coordinator.title} ${organization.coordinator.name}`,
        role: 'Coordonatoare',
        bio: 'Coordonează clubul InventicaLab și este vicepreședinte al Asociației SISDE.',
      },
      /** [DE COMPLETAT] nume, rol, scurtă descriere și poză pentru fiecare trainer */
      { name: TODO, role: 'Trainer', bio: TODO },
    ],
  },
  organization: {
    eyebrow: 'Cine ne susține',
    title: organization.name,
    text: `InventicaLab funcționează în cadrul ${organization.name} (${organization.fullName}), o organizație non-profit din Iași.`,
    details: [
      { label: 'Sediul asociației', value: organization.address },
      { label: 'CIF', value: organization.cif },
    ],
  },
  location: {
    eyebrow: 'Unde ne găsești',
    title: 'Vino să ne cunoști',
    text: 'Sediul clubului e în cartierul Nicolina. Ținem ateliere și în școlile, grădinițele și locurile partenere din Iași.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=%C8%98os.+Nicolina+15%2C+Ia%C8%99i+700788',
    venuesCta: 'Vezi toate locurile',
  },
}
