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
  icon: 'puzzle' | 'wrench' | 'code' | 'trophy'
  title: string
  text: string
}

export const whyUs = {
  eyebrow: 'De ce InventicaLab',
  title: 'Robotică pe înțelesul copiilor',
  intro: 'Curiozitatea devine proiect, iar proiectul devine robot.',
  features: [
    {
      icon: 'puzzle',
      title: 'Învățare prin joacă',
      text: 'Copiii descoperă știința și tehnologia jucându-se, în ritmul lor și fără presiune.',
    },
    {
      icon: 'wrench',
      title: 'Construim roboți reali',
      text: 'Fiecare curs se termină cu ceva ce copilul a construit cu mâinile lui.',
    },
    {
      icon: 'code',
      title: 'Programare',
      text: 'De la blocuri vizuale la logica din spatele roboților: gândire algoritmică pas cu pas.',
    },
    {
      icon: 'trophy',
      title: 'Competiții internaționale',
      text: 'Echipele noastre se pregătesc și participă la competiții de robotică.',
    },
  ] satisfies Feature[],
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
  icon: 'building' | 'school' | 'trophy'
}

/** Activități recente, din postările de pe Facebook. [DE COMPLETAT] poze + date exacte. */
export const recent = {
  eyebrow: 'Ne-am văzut recent',
  title: 'Ce am mai făcut',
  activities: [
    {
      tag: 'Vizită',
      title: 'La Amazon Development Center',
      text: 'Am vizitat împreună cu elevii centrul Amazon din Iași, alături de Școala Primară EuroEd.',
      icon: 'building',
    },
    {
      tag: 'Competiție',
      title: 'Echipa Burnify se pregătește',
      text: 'Antrenamente, teste și multă muncă în echipă înaintea competiției.',
      icon: 'trophy',
    },
    {
      tag: 'Colaborare',
      title: 'Împreună cu EU CODEZ',
      text: 'Ne-am unit forțele ca să aducem programarea mai aproape de copii.',
      icon: 'school',
    },
  ] satisfies Activity[],
}

export const finalCta = {
  title: 'Hai să construim primul robot!',
  text: 'Sună-ne sau scrie-ne pe WhatsApp și îți spunem tot ce trebuie să știi despre grupe și înscriere.',
}
