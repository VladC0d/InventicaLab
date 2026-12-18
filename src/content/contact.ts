/**
 * Textele paginii Contact & Înscriere și ale formularului.
 * Formularul trimite la adresa din VITE_FORM_ENDPOINT (vezi .env.example). Nu scrie cheia în cod.
 */
import { contact, organization } from './site'

export type ProgramOption = { value: string; label: string }

/** Opțiunile din câmpul „Ce program vă interesează?”. `value` se poate preselecta din link: /contact?program=proba */
export const programOptions: ProgramOption[] = [
  { value: 'grupa-6-8', label: 'Grupa 6–8 ani' },
  { value: 'grupa-9-12', label: 'Grupa 9–12 ani' },
  { value: 'fll', label: 'Echipa FIRST LEGO League Explore (6–10 ani)' },
  { value: 'proba', label: 'Sesiune de probă' },
  { value: 'atelier', label: 'Atelier tematic de vacanță' },
  { value: 'vacanta', label: 'Club de vacanță' },
  { value: 'voucher', label: 'Voucher cadou' },
  { value: 'scoala', label: 'Activitate pentru școală / grădiniță / after-school' },
  { value: 'partener', label: 'Parteneriat sau sponsorizare' },
  { value: 'altceva', label: 'Altceva / nu știu încă' },
]

/** Vârstele din listă: 4–13 ani (grupele sunt pentru 6–12 ani, dar răspundem și altor vârste). */
export const childAges = Array.from({ length: 10 }, (_, i) => `${i + 4} ani`)

export const contactPage = {
  heroEyebrow: 'Contact & Înscriere',
  heroTitle: 'Hai să ne cunoaștem',
  intro: 'Lasă-ne datele tale și te sunăm noi. Sau sună-ne, scrie-ne pe WhatsApp ori pe email: îți răspundem cât de repede putem.',
  form: {
    eyebrow: 'Formular de înscriere',
    title: 'Înscrie-ți copilul',
    intro: 'Câmpurile marcate cu * sunt obligatorii. Nu îți cerem numele copilului, doar vârsta lui.',
    fields: {
      name: { label: 'Numele tău (părinte)', autoComplete: 'name' },
      phone: { label: 'Telefon', hint: 'Te sunăm sau îți scriem pe WhatsApp la acest număr.', autoComplete: 'tel' },
      email: { label: 'Email', hint: 'Opțional.', autoComplete: 'email' },
      age: { label: 'Vârsta copilului', placeholder: 'Alege vârsta' },
      program: { label: 'Ce program vă interesează?', placeholder: 'Alege programul' },
      message: { label: 'Mesaj', hint: 'Opțional: întrebări, zilele care vă convin, experiența copilului.' },
      consent: {
        label: 'Sunt de acord ca InventicaLab să folosească aceste date ca să mă contacteze despre înscriere, conform',
        linkText: 'politicii de confidențialitate',
      },
    },
    required: '*',
    submit: 'Trimite cererea',
    sending: 'Se trimite…',
    errors: {
      summary: 'Verifică câmpurile marcate:',
      name: 'Scrie-ne numele tău.',
      phone: 'Scrie un număr de telefon valid, de exemplu 0745 123 456.',
      email: 'Adresa de email nu pare corectă.',
      age: 'Alege vârsta copilului.',
      consent: 'Avem nevoie de acordul tău ca să te putem contacta.',
    },
    success: {
      title: 'Mulțumim! Am primit cererea.',
      text: 'Te contactăm în curând la numărul pe care ni l-ai lăsat.',
      again: 'Trimite altă cerere',
    },
    failure: {
      title: 'Nu am putut trimite formularul.',
      text: 'Încearcă din nou peste puțin timp, sau trimite-ne aceleași informații pe WhatsApp, cu un singur clic.',
    },
    notConnected: {
      title: 'Formularul online nu e încă activ.',
      text: 'Trimite-ne aceleași informații pe WhatsApp, cu un singur clic, sau sună-ne.',
    },
    whatsappCta: 'Trimite pe WhatsApp',
    /** Subiectul emailului primit de club */
    subject: 'Cerere nouă de înscriere de pe site',
    /** Etichetele câmpurilor în emailul primit de club și în mesajul de WhatsApp */
    emailLabels: {
      name: 'Părinte',
      phone: 'Telefon',
      email: 'Email',
      age: 'Vârsta copilului',
      program: 'Program',
      message: 'Mesaj',
    },
    whatsappIntro: 'Bună ziua! Aș dori informații despre înscriere la InventicaLab.',
  },
  quick: {
    eyebrow: 'Contact rapid',
    title: 'Vorbește direct cu noi',
    call: { label: 'Sună-ne', value: contact.phoneDisplay },
    whatsapp: { label: 'WhatsApp', value: 'Scrie-ne un mesaj' },
    email: { label: 'Email', value: contact.email },
    facebook: { label: 'Facebook', value: 'InventicaLab' },
    instagram: { label: 'Instagram', value: '@inventica.lab' },
    youtube: { label: 'YouTube', value: 'InventicaLab' },
  },
  address: {
    title: 'Sediul clubului',
    note: 'Venim cu robotica și în școli, grădinițe, cluburi și after-school-uri din Iași.',
  },
  organization: {
    title: organization.name,
    lines: [organization.fullName, organization.address, `CIF ${organization.cif}`],
  },
  map: {
    eyebrow: 'Unde ne găsești',
    title: 'Harta',
    consentText:
      'Harta se încarcă de la Google Maps. Când o afișezi, Google poate primi adresa ta IP și poate seta cookie-uri.',
    load: 'Afișează harta',
    open: 'Deschide în Google Maps',
    iframeTitle: `Harta: sediul InventicaLab, ${contact.address.line}`,
  },
}
