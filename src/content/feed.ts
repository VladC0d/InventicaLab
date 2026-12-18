/**
 * Feed-ul din Galerie: ultimele 20 de postări de pe pagina de Facebook InventicaLab,
 * în ordinea de pe Facebook (cea mai nouă prima). Preluate pe 9 decembrie 2026.
 *
 * - Textele sunt cele originale. Unele postări au fost scrise de club în engleză.
 * - Pozele sunt capturi la rezoluția afișată de Facebook; clipurile apar ca un cadru
 *   din video, cu link spre Facebook.
 * [DE COMPLETAT] Datele postărilor (Facebook nu le afișează în format care poate fi preluat;
 *   doar prima are dată). Pozele la rezoluție mare se pot obține de la club.
 * [DE CONFIRMAT] Acordul părinților pentru publicarea pozelor cu copii și pe site.
 */
import { TODO } from './todo'
import { contact } from './site'

export const feedCategories = ['Ateliere', 'Competiții', 'Evenimente'] as const
export type FeedCategory = (typeof feedCategories)[number]

export type FeedMedia = {
  type: 'image' | 'video'
  /** pentru video: cadrul din clip */
  src: string
  width: number
  height: number
  alt: string
}

export type FeedPost = {
  id: string
  date: string
  category: FeedCategory
  /** locul marcat în postare („InventicaLab is at …”) */
  place?: string
  text: string
  media: FeedMedia[]
  /** câte poze mai are postarea pe Facebook, pe lângă cele afișate */
  moreOnFacebook?: number
  /** linkul postării; dacă lipsește, ducem pe pagina de Facebook */
  url?: string
}

const img = (n: string, width: number, height: number, alt: string): FeedMedia => ({
  type: 'image',
  src: `/galerie/feed/${n}.webp`,
  width,
  height,
  alt,
})
const vid = (n: string, alt: string, width = 377, height = 669): FeedMedia => ({
  type: 'video',
  src: `/galerie/feed/${n}-video.webp`,
  width,
  height,
  alt,
})

export const feedPosts: FeedPost[] = [
  {
    id: 'p1',
    date: '8 decembrie 2026',
    category: 'Evenimente',
    text: 'Vin Sărbătorile!\n\n#InventicaLab #Robotica #Programare #WinterSeason',
    media: [vid('post1', 'O elevă prezintă un robot construit din piese LEGO, în atelierul clubului', 360, 640)],
    url: 'https://www.facebook.com/reel/1027424109766677/',
  },
  {
    id: 'p2',
    date: TODO,
    category: 'Competiții',
    text: '',
    media: [vid('post2', 'La standul proiectului „RoboFolklore”, la o competiție internațională de robotică', 360, 640)],
  },
  {
    id: 'p3',
    date: TODO,
    category: 'Competiții',
    text: 'Burn bright. Fly high, Burnify!',
    media: [
      img('post3-1', 738, 555, 'Banner cu textul „Burnify – Draw it. Engrave it. Keep it.”, lângă un panou cu planul proiectului'),
      img('post3-2', 554, 739, 'Imagini cu obiecte de ceramică, înrămate, așezate pe o masă de lucru'),
      img('post3-3', 554, 739, 'Felii de lemn, un vas pictat și materiale de proiect pe o masă de lucru'),
      img('post3-4', 554, 739, 'Atelier cu mese de lucru și bannerul proiectului Burnify în fundal'),
    ],
  },
  {
    id: 'p4',
    date: TODO,
    category: 'Evenimente',
    place: 'Amazon Development Center Romania',
    text: 'O experiență de neuitat la Amazon cu robotiștii de la Școala Primară EuroEd.',
    media: [vid('post4', 'Doi elevi prezintă un robot construit din piese LEGO, în vizita la Amazon Development Center')],
  },
  {
    id: 'p5',
    date: TODO,
    category: 'Competiții',
    text: 'Regulamentul oficial al WeDo International Robotics Competition 2027 este disponibil!',
    media: [img('post5-1', 640, 801, 'Afiș: regulamentul WeDo International Robotics Competition 2027')],
  },
  {
    id: 'p6',
    date: TODO,
    category: 'Evenimente',
    text: '',
    media: [vid('post6', 'Un copil decorează colțul cu trofee și diplome al clubului, de Ziua Națională a României')],
  },
  {
    id: 'p7',
    date: TODO,
    category: 'Competiții',
    text:
      'FROM TUNISIA TO THE WORLD!\nThe future belongs to young innovators!\nWeDo International Robotics Competition 2027 brings together children, schools and robotics clubs from around the world to imagine, create and innovate.\nRobots for a Greener Planet\nRobots for a Better World\nTwo challenges. One global vision. Endless creativity!\nOnline Competition | Free Participation\nAges 5–8 | 9–12\nRegistration opens December 1, 2026.\nLet’s inspire the next generation of innovators!\nOrganized by GBS Robotics Club – Tunisia\n#WeDo2027 #InternationalRoboticsCompetition #RoboticsEducation #YoungInnovators #STEMEducation #EducationalRobotics #FutureInnovators #RoboticsForKids #GBSRobotics #Tunisia',
    media: [img('post7-1', 658, 660, 'Afiș WeDo International Robotics Competition 2027')],
  },
  {
    id: 'p8',
    date: TODO,
    category: 'Ateliere',
    text:
      'La prima vedere, joaca cu forme magnetice pare să nu aibă prea multe în comun cu robotica. Dar, în realitate, aici se construiesc unele dintre cele mai importante abilități ale viitorilor mici ingineri!',
    media: [vid('post8', 'Copii construiesc cu forme magnetice colorate, la o masă lungă')],
  },
  {
    id: 'p9',
    date: TODO,
    category: 'Competiții',
    text:
      'WE ARE GROWING TOGETHER!\n11 representatives from around the world, united by a shared passion for robotics education!\nInventicaLab is proud to represent Romania as an International Partner and Official Representative of WeDo International Robotics Competition 2027!\nTogether, we are building new connections, inspiring young minds, and bringing robotics education beyond borders.\nDifferent countries. One passion. Endless opportunities!\n#InventicaLab #WeDo2027 #RoboticsEducation #InternationalPartnership #STEM #Romania',
    media: [img('post9-1', 1005, 675, 'Afiș cu cei 11 reprezentanți internaționali ai WeDo International Robotics Competition 2027')],
  },
  {
    id: 'p10',
    date: TODO,
    category: 'Ateliere',
    text:
      'Ozobot într-o nouă aventură, alături de copii, unde fiecare încercare a fost o lecție de răbdare și descoperire.\nInventicaLab · Kids Heaven Education Bucium\n#EducatiePrinJoaca #Steam #MiciiExploratori',
    media: [vid('post10', 'Copii mici la un atelier cu roboței Ozobot, alături de o educatoare', 374, 669)],
  },
  {
    id: 'p11',
    date: TODO,
    category: 'Ateliere',
    text:
      'Clubul de robotică InventicaLab – între pasiune, joc și știință!\nDescoperim lumea circuitelor electrice, experimentăm, găsim soluții și ne bucurăm de fiecare reușită. Prin joc, curiozitatea se transformă în cunoaștere, iar ideile prind viață!\n#EuroEd #Robotică #ÎnvățarePrinJoc #STEM',
    media: [1, 2, 3, 4, 5].map((k) =>
      img(`post11-${k}`, 554, 738, `Atelier de circuite electrice la Școala Primară EuroEd, poza ${k} din 5`),
    ),
    moreOnFacebook: 5,
  },
  {
    id: 'p12',
    date: TODO,
    category: 'Competiții',
    text: '',
    media: [vid('post12', 'Anunț WeDo International Robotics Competition 2027: Franța se alătură rețelei de parteneri')],
  },
  {
    id: 'p13',
    date: TODO,
    category: 'Competiții',
    text: 'Opt țări și o pasiune comună: robotica!',
    media: [img('post13-1', 520, 640, 'Afiș: opt țări partenere în WeDo International Robotics Competition 2027')],
  },
  {
    id: 'p14',
    date: TODO,
    category: 'Competiții',
    text:
      'E oficial! InventicaLab este partener internațional și reprezentantul național oficial al României în cadrul WeDo International Robotics Competition 2027!',
    media: [img('post14-1', 520, 640, 'Afiș: InventicaLab, partener internațional și reprezentant al României la WeDo 2027')],
  },
  {
    id: 'p15',
    date: TODO,
    category: 'Ateliere',
    text: '',
    media: [vid('post15', 'Copii mici privesc un robot îmbrăcat în costum popular care dansează')],
  },
  {
    id: 'p16',
    date: TODO,
    category: 'Ateliere',
    text:
      'Tehnologia prinde viață la Școala Primară EuroEd.\nNe bucurăm să vedem curiozitatea, determinarea și bucuria lor!\nBravo, copii!\nDescoperă magia tehnologiei alături de InventicaLab!\n#RoboticaPentruCopii #EducațieSTEM',
    media: [vid('post16', 'Elevi EuroEd programează un mic robot pe un traseu desenat pe hârtie')],
  },
  {
    id: 'p17',
    date: TODO,
    category: 'Ateliere',
    text: 'Când teoria devine experiență practică.\nȘcoala Primară EuroEd · InventicaLab',
    media: [vid('post17', 'O elevă construiește un traseu pe o tablă de joc logic')],
  },
  {
    id: 'p18',
    date: TODO,
    category: 'Ateliere',
    text: '',
    media: [vid('post18', 'Robot construit din piese LEGO pe o pistă de antrenament')],
  },
  {
    id: 'p19',
    date: TODO,
    category: 'Ateliere',
    text: '',
    media: [vid('post19', 'Copii mici programează roboței pe un traseu din plăci verzi, ajutați de o educatoare')],
  },
  {
    id: 'p20',
    date: TODO,
    category: 'Competiții',
    text:
      'InventicaLab is proud to be an international partner of the WeDo International Robotics Competition 2027 and its official representative in Romania!\nWe look forward to sharing ideas, inspiring young builders and connecting robotics communities across borders.\n#InventicaLab #WeDo2027 #Romania #RoboticsEducation',
    media: [img('post20-1', 1009, 676, 'Afiș de parteneriat InventicaLab – WeDo International Robotics Competition 2027')],
  },
]

export const feedPage = {
  intro: 'Ce se întâmplă la InventicaLab: ateliere, competiții și evenimente, direct de pe pagina noastră de Facebook.',
  allLabel: 'Toate',
  pageSize: 6,
  loadMore: 'Arată mai multe postări',
  videoCta: 'Vezi clipul pe Facebook',
  moreCta: (n: number) => `+${n} poze pe Facebook`,
  allOnFacebook: 'Vezi toate postările pe Facebook',
  facebookUrl: contact.facebook,
}
