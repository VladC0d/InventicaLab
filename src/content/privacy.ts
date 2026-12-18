/**
 * Politica de confidențialitate.
 * [DE CONFIRMAT] Textul e o propunere pe baza a ce face site-ul acum. Trebuie verificat de club (ideal și de un jurist)
 * înainte de lansare. Actualizează-l dacă adaugi servicii noi (statistici, Meta Pixel, pluginul Facebook etc.).
 */
import { TBC, TODO } from './todo'
import { contact, organization } from './site'

export type PrivacySection = { title: string; paragraphs?: string[]; items?: string[] }

export const privacyPage = {
  intro: 'Cum folosim și cum protejăm datele tale personale, conform Regulamentului (UE) 2016/679 (GDPR).',
  updated: `Ultima actualizare: decembrie 2026 ${TBC}`,
  sections: [
    {
      title: 'Cine răspunde de datele tale',
      paragraphs: [
        `Operatorul datelor este ${organization.name} (${organization.fullName}), ${organization.address}, CIF ${organization.cif}, care coordonează clubul InventicaLab.`,
        `Pentru orice întrebare despre datele tale ne scrii la ${contact.email} sau ne suni la ${contact.phoneDisplay}.`,
      ],
    },
    {
      title: 'Ce date strângem',
      paragraphs: ['Strângem doar datele pe care ni le dai tu prin formularul de înscriere:'],
      items: [
        'numele tău (al părintelui sau tutorelui)',
        'numărul de telefon și, dacă vrei, adresa de email',
        'vârsta copilului și programul care vă interesează',
        'mesajul pe care ni-l scrii',
      ],
    },
    {
      title: 'Datele copiilor',
      paragraphs: [
        'Formularul nu cere numele copilului, doar vârsta lui, ca să-i putem propune grupa potrivită.',
        'Pe site nu publicăm numele complete ale copiilor. Pozele în care apar copii le publicăm doar cu acordul părinților. Dacă vrei să scoatem o poză, scrie-ne și o scoatem.',
      ],
    },
    {
      title: 'De ce folosim datele și pe ce temei',
      items: [
        'ca să te contactăm despre înscriere, sesiuni de probă și ateliere: pe baza acordului tău (art. 6 alin. 1 lit. a GDPR) și a pașilor făcuți la cererea ta înainte de înscriere (art. 6 alin. 1 lit. b)',
        'nu folosim datele pentru reclame și nu le vindem nimănui',
      ],
    },
    {
      title: 'Cât timp le păstrăm',
      paragraphs: [`Păstrăm datele din formular cel mult ${TODO}, apoi le ștergem. Dacă îți retragi acordul, le ștergem mai repede.`],
    },
    {
      title: 'Cu cine lucrăm',
      paragraphs: ['Pentru ca site-ul să funcționeze, folosim câteva servicii externe. Ele primesc doar datele de care au nevoie:'],
      items: [
        `trimiterea formularului: Formspree sau Web3Forms ${TBC}, care ne transmit mesajul tău pe email`,
        'găzduirea site-ului: Vercel, care vede, ca orice server, adresa IP a vizitatorilor',
        'harta: Google Maps, doar dacă apeși „Afișează harta” pe pagina de contact',
        'WhatsApp și Facebook: doar dacă apeși pe linkurile către ele; acolo se aplică regulile lor',
      ],
    },
    {
      title: 'Cookie-uri',
      paragraphs: [
        'Site-ul nostru nu folosește cookie-uri proprii și nici instrumente de statistică sau reclamă. Google poate seta cookie-uri doar dacă alegi să afișezi harta.',
      ],
    },
    {
      title: 'Drepturile tale',
      paragraphs: ['Ai dreptul să ceri oricând:'],
      items: [
        'să vezi ce date avem despre tine',
        'să le corectăm sau să le ștergem',
        'să restrângem folosirea lor sau să te opui folosirii',
        'să le primești într-un format pe care îl poți folosi în altă parte',
        'să îți retragi acordul, fără să afecteze ce am făcut până atunci',
      ],
    },
    {
      title: 'Unde poți face o plângere',
      paragraphs: [
        `Ne poți scrie direct la ${contact.email}. Ai și dreptul să depui o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP), pe www.dataprotection.ro.`,
      ],
    },
  ] satisfies PrivacySection[],
}
