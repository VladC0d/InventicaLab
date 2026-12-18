/**
 * Textele paginii Acasă.
 */

export const hero = {
  title: 'Viitorul începe aici:',
  titleAccent: 'Cu pași mici și idei mari',
  lead:
    'La InventicaLab copiii de 4–12 ani învață prin joacă: construiesc roboți, îi programează și participă la competiții internaționale.',
  primaryCta: { label: 'Înscrie-ți copilul', to: '/contact' },
  secondaryCta: { label: 'Vezi programele', to: '/programe' },
  chips: ['4–12 ani', 'Iași · Nicolina', 'Competiții internaționale'],
}

export type Feature = {
  icon: 'blocks' | 'code' | 'zap' | 'glasses'
  title: string
  text: string
}

/** Cardurile „Ce facem” (din atelierele din postările clubului). */
export const whyUs = {
  eyebrow: 'Ce facem',
  title: 'Robotică pe înțelesul copiilor',
  intro: 'Gândire spațială, creativitate, logică și răbdare: toate se dezvoltă prin joacă.',
  features: [
    {
      icon: 'blocks',
      title: 'LEGO și robotică',
      text: 'De la forme magnetice și piese LEGO la roboți cu motoare și senzori, construiți de mâna lor.',
    },
    {
      icon: 'code',
      title: 'Programare',
      text: 'Roboțeii Ozobot și roboții Panda îi învață pe copii să gândească pas cu pas.',
    },
    {
      icon: 'zap',
      title: 'Electronică',
      text: 'Fire, circuite și primele experimente: descoperim cum funcționează lucrurile.',
    },
    {
      icon: 'glasses',
      title: 'Realitate virtuală',
      text: 'Sesiuni VR în care copiii explorează lumi noi.',
    },
  ] satisfies Feature[],
}

/** Anunțul despre WRO India 2026, cu link spre /competitii#wro-india. */
export const wroTeaser = {
  eyebrow: 'De la Iași până în India',
  title: 'Am dus tradițiile românești la WRO India 2026',
  text:
    'Capra, Ursul, Toboșarul și Gazda, reconstruiți din LEGO și programați să danseze. Trei copii de 11 ani au prezentat proiectul „Romanian Traditions in Motion” la World Robot Olympiad Asia & Pacific, în Hyderabad.',
  cta: 'Povestea proiectului',
  stats: [
    { value: '6.000 km', label: 'până în India' },
    { value: '4', label: 'runde de jurizare' },
    { value: '7', label: 'premii pe podium în 2025–2026' },
  ],
}

export const ageGroupsSection = {
  eyebrow: 'Grupe de vârstă',
  title: 'Un program pentru fiecare vârstă',
  intro: 'Grupe mici, adaptate vârstei și experienței copilului.',
}

export type Activity = {
  tag: string
  title: string
  text: string
  icon: 'building' | 'school' | 'blocks'
}

/** Activități recente, din postările de pe Facebook. [DE COMPLETAT] poze + date exacte. */
export const recent = {
  eyebrow: 'Ne-am văzut recent',
  title: 'Ce am mai făcut',
  activities: [
    {
      tag: 'Vizită',
      title: 'La Amazon Development Center',
      text: 'O experiență de neuitat la Amazon, cu roboticienii de la Școala Primară EuroEd. Gazde minunate, copii încântați.',
      icon: 'building',
    },
    {
      tag: 'Opțional',
      title: 'Tehnologia prinde viață la EuroEd',
      text: 'Roboții Panda și circuitele electrice au treabă la Școala Primară EuroEd.',
      icon: 'school',
    },
    {
      tag: 'Atelier',
      title: 'Ozobot și forme magnetice',
      text: 'La Kids Heaven Education Bucium, cei mici construiesc și programează prin joacă.',
      icon: 'blocks',
    },
  ] satisfies Activity[],
}

export const finalCta = {
  title: 'Hai să construim primul robot!',
  text: 'Sună-ne sau scrie-ne pe WhatsApp și îți spunem tot ce trebuie să știi despre grupe și înscriere.',
}
