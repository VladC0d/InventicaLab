# InventicaLab: site de prezentare

Site pentru **InventicaLab**, un club de robotică pentru copii de 4–12 ani din Iași. Specificația completă este în [PROMPT-site-InventicaLab.md](PROMPT-site-InventicaLab.md) și are prioritate când apare o neclaritate. Pașii rămași sunt în [PROMPT-continuare-InventicaLab.md](PROMPT-continuare-InventicaLab.md), iar textele reale ale clubului în [continut-sursa.md](continut-sursa.md).

## Reguli de bază
- Tot textul vizibil pe site este în **limba română**, cu diacritice corecte (ă, â, î, ș, ț).
- **Nu inventa** prețuri, orar, traineri, premii, rezultate sau testimoniale. Pentru ce lipsește folosește `[DE COMPLETAT]`, iar pentru ce e doar o propunere `[DE CONFIRMAT]`.
- Tot conținutul text stă în `src/content/*.ts`, nu în componente.
- Cheia formularului se citește din `VITE_FORM_ENDPOINT` (env). Nu o scrie niciodată în cod.

## Date client
- Slogan: „Viitorul începe aici: Cu pași mici și idei mari 🚀”
- Adresă: Șos. Nicolina nr. 15, Iași 700788
- Telefon / WhatsApp: 0745 567 193 · `tel:+40745567193` · `https://wa.me/40745567193`
- Email: agladi@yahoo.com
- Facebook: https://www.facebook.com/p/InventicaLab-61576214098991/
- Coordonatoare: conf. univ. dr. Gladiola Petroiu, vicepreședinte al Asociației SISDE (Societatea Internațională pentru Sănătate Digitală și Educație), str. Prof. M. Costăchescu nr. 4A, Iași, CIF 49266561
- Grupe: 4–7 ani și 8–13 ani. Echipamente: LEGO, Ozobot, roboți Panda, forme magnetice, electronică, VR. Atelier deschis: 40 lei.
- Locuri de activitate: Școala Primară EuroEd, Kids Heaven Education Bucium, Prichindel Club, Muzeul MINA Iași, Broșteni, Grădina Vert
- Parteneri: Asociația SISDE, Amazon Development Center Iași, WRO Romania, EU CODEZ
- Sponsori WRO 2026: SCC Romania, Singularity9, Premium Solution, Farmaciile DONA, FACTORY 4.0, Fundația de Cercetare Clinică și Experimentală Cardiovasculară Iași, Grădina Vert Iași, Liria Events
- Palmares (date verificate): Minoan Robotsports 2025 și 2026 (Grecia), RoboChallenge 2025, WRO Regională Piatra Neamț 2026, WRO Asia & Pacific 2026 Hyderabad cu proiectul „Romanian Traditions in Motion”. Următorul obiectiv: WRO 2028, Cape Town.
- Nu există o echipă „Burnify”: a fost o deducție greșită. Numele apare doar în textul original al unei postări din feed.

## Stack
React 18 + Vite + TypeScript · Tailwind CSS · React Router · Framer Motion (cu respectarea `prefers-reduced-motion`) · lucide-react · react-helmet-async · Formspree/Web3Forms · deploy pe Vercel (`vercel.json` cu `cleanUrls`: fiecare rută are propriul `.html`, generat la build; o adresă necunoscută primește 404 real) · GitHub: **r3dcr0ks**

## Identitate vizuală
- Culori: fundal `#0E0B1A`, mov `#7C3AED`, mov deschis `#A78BFA`, alb `#FFFFFF`, accent galben `#FACC15` / turcoaz `#22D3EE`
- Fonturi: **Baloo 2** pentru titluri (Fredoka nu are ă, ș, ț), Nunito pentru text. Titlurile sunt `font-bold`.
- Motive grafice: linii de circuit cu noduri rotunde, colțuri rotunjite, mascota robot mov (clipește, iar antena se mișcă la hover)
- Logo: `public/logo.svg` / `public/logo.png`, pe care îl furnizează clientul. Până atunci folosim un placeholder SVG.

## Pagini
`/` Acasă · `/despre` · `/programe` · `/competitii` · `/galerie` · `/evenimente` · `/parteneri` · `/intrebari` · `/contact` · politică de confidențialitate · 404 cu robotul „pierdut”
Elemente globale: header sticky cu meniu hamburger, footer și buton plutitor WhatsApp pe mobil.

## Structură
```
src/components/{layout,ui,sections}  src/pages  src/content  src/assets  src/styles  public/
```
Componente reutilizabile: `Button`, `Section`, `Card`, `CircuitDivider`, `RobotMascot`.

## Calitate
Design mobile-first (360 / 768 / 1280px+), contrast AA, `alt` la toate imaginile, navigare completă cu tastatura, focus vizibil, Lighthouse > 90 la toate categoriile, imagini WebP cu dimensiuni explicite, fără cod mort.

## Etape (oprește-te după fiecare, ca utilizatorul să verifice)
1. Setup: Vite, TS, Tailwind, Router, paleta, fonturile, header și footer, rutele goale
2. Pagina Acasă, completă și animată (aici fixăm stilul vizual)
3. Despre, Programe, Competiții, Galerie, Evenimente, Întrebări frecvente
4. Contact: formular, hartă, butoanele WhatsApp și telefon, GDPR
5. SEO, accesibilitate și performanță: meta, OG, sitemap, robots, 404, imagini
6. Deploy: git, GitHub r3dcr0ks, Vercel, apoi linkul de preview

La final: lista cu tot ce e `[DE COMPLETAT]`, pentru club.

## Comenzi
- `npm run dev` pornește serverul de dezvoltare
- `npm run build` face build-ul de producție
- `npm run preview` previzualizează build-ul

## Status
- [x] Etapa 1: Setup (Vite 8, React 18, TS, Tailwind 3, React Router 7, Framer Motion, Helmet; header, footer, buton WhatsApp, rute goale, 404)
- [x] Etapa 2: Pagina Acasă (hero, De ce noi, grupe, Ne-am văzut recent, parteneri, CTA final). Meniul e hamburger în stânga sus pe toate ecranele, la cererea utilizatorului.
- [x] Etapa 3: Despre, Programe, Competiții, Galerie, Evenimente, Întrebări
  - Galeria e un **feed** cu ultimele 20 de postări de pe Facebook (`src/content/feed.ts`, poze în `public/galerie/feed/`), la cererea utilizatorului. Restul de ~124 de postări: din exportul oficial al paginii („Descarcă informațiile tale”), făcut de un admin al clubului.
- [x] Etapa 4: Contact și Confidențialitate
  - Formular (`ContactForm`): nume părinte, telefon, email opțional, vârsta copilului (fără numele lui), program, mesaj, bifă GDPR; validare în română, sumar de erori, câmp-capcană anti-spam. `/contact?program=proba` preselectează programul.
  - Trimitere (`formSubmit.ts`): `VITE_FORM_ENDPOINT` = adresă https → Formspree; altceva → cheie Web3Forms. Fără variabilă sau la eroare, propune trimiterea aceluiași mesaj pe WhatsApp.
  - Harta Google se încarcă doar la cerere (`ConsentMap`). Textul politicii de confidențialitate e în `src/content/privacy.ts`, marcat `[DE CONFIRMAT]`.

### Continuare (PROMPT-continuare-InventicaLab.md)
- [x] Pasul 1: conținutul real din `continut-sursa.md` în `src/content/*.ts`: povestea, misiunea, coordonatoarea, SISDE, grupele 4–7 / 8–13, formele de activitate (opționale, ateliere 40 lei, cluburi de vacanță, echipa de competiție), palmaresul ca cronologie, secțiunea „Romanian Traditions in Motion” cu campania, obiectivul WRO 2028 și WeDo 2027, pagina nouă `/parteneri` (locuri, parteneri, cei 8 sponsori), anunțul WRO pe Acasă. „Burnify” a fost scos.
- [ ] Pasul 2: postările de Facebook pe site. Decizie: **fără Page Plugin**. Varianta aleasă e B2: un script zilnic (GitHub Actions) care citește postările prin Graph API, cu un token de pagină ținut ca secret GitHub, descarcă pozele în `public/galerie/feed/`, actualizează `src/content/feed.ts` și publică. Așteaptă rolul de admin pe pagina de Facebook. Până atunci feed-ul se actualizează manual.
- [x] Pasul 3 / Etapa 5: SEO, accesibilitate, viteză
  - Titlul și descrierea fiecărei pagini stau în `src/content/pages.ts` (folosite de `Seo` și la build). La build, `vite.config.ts` scrie `despre.html`, `programe.html` etc. cu etichetele fiecărei pagini (pentru previzualizările Facebook/WhatsApp), plus `sitemap.xml`, `robots.txt`, `llms.txt` și datele structurate schema.org (EducationalOrganization).
  - `public/og.png` (1200×630, previzualizarea linkurilor) și `public/apple-touch-icon.png` sunt generate cu robotul placeholder: de refăcut când vine logo-ul.
  - Paginile (în afară de Acasă) se încarcă la cerere (`React.lazy`). Meniul deschis face restul paginii `inert`.
  - Lighthouse mobil: 98–100 la performanță, 100 la accesibilitate, bune practici și SEO. axe: fără probleme pe toate paginile la 360 și 1280.
- [~] Pasul 4: deploy. Proiectul Vercel `inventicalab` (echipa redcroks-3142) e legat de GitHub `VladC0d/InventicaLab`, ramura de producție `main`; adresa: https://inventicalab.vercel.app. Primul deploy e făcut din ramura `claude/upbeat-faraday-gplwho`. Rămân: Vercel Authentication (protecția) e pornită, deci site-ul cere login Vercel; `VITE_FORM_ENDPOINT` nesetat; domeniul inventicalab.ro nemutat.
- [ ] Pasul 5: lista cu tot ce e `[DE COMPLETAT]` / `[DE CONFIRMAT]`

## Note de lucru
- **La mutarea pe domeniul propriu**, schimbă doar `site.url` din `src/content/site.ts`: canonical, sitemap, Open Graph și datele structurate se refac singure la build.
- **Animații și interacțiuni:** curbe `ease-out` = `cubic-bezier(0.23,1,0.32,1)` și `ease-drawer` = `cubic-bezier(0.32,0.72,0,1)` (Tailwind). Butoanele se micșorează la apăsare (`active:scale-[0.97]`), iar hover-ul se aplică doar pe dispozitive cu mouse (`hoverOnlyWhenSupported`). Cardurile nu reacționează la hover, pentru că nu sunt clicabile. Ieșirile sunt mai rapide decât intrările (meniu 300/200 ms, Întrebări 250/180 ms). La schimbarea paginii, derularea sus e instantanee.
- Placeholder-ele `TODO` / `TBC` din `src/content/todo.ts` sunt afișate pe site, evidențiate galben, prin componenta `Pending`.
- Apariția la scroll (`Reveal`) e pur CSS (`animation-timeline: view()`), ca să nu poată rămâne conținut ascuns.
- Când testezi derularea cu Playwright, folosește `behavior: 'instant'`: site-ul are `scroll-behavior: smooth`, iar fereastra de test merge uneori la ~2 FPS.
- Din postările de Facebook: InventicaLab e partener internațional și reprezentant oficial al României la WeDo International Robotics Competition 2027. Postările arată și trofee/diplome (Gold/Bronze Medal), WRO, Heraklion Arena și Prichindel Club, toate de confirmat cu clubul înainte de folosire pe pagina Competiții.
