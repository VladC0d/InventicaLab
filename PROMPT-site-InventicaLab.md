# Prompt: site React pentru InventicaLab (Iași)

> Copiază tot textul de mai jos într-o sesiune nouă de Claude Code, deschisă în folderul `Inventica Lab`. Conținutul extras de pe Facebook și de pe site-ul actual e în `continut-sursa.md`, în același folder: citește-l înainte să scrii texte.

---

## Rolul tău
Ești un dezvoltator front-end senior și designer. Construiești de la zero un site de prezentare modern, rapid și responsive pentru **InventicaLab**, un club de robotică pentru copii din Iași. Tot textul de pe site este în **limba română**. Site-ul nou va înlocui site-ul actual de pe **www.inventicalab.ro**, care acum e doar o pagină de strângere de fonduri pentru o competiție încheiată.

## Despre client (date reale, verificate pe Facebook și pe inventicalab.ro)
- **Ce fac:** club de robotică pentru copii de **4–12 ani** (la ateliere apar grupele **4–7 ani** și **8–13/14 ani**). Copiii învață prin joacă: LEGO, Ozobot, roboți Panda, forme magnetice, electronică (circuite), VR. Participă la competiții internaționale.
- **Slogan:** „InventicaLab – locul unde viitorul începe cu pași mici și idei mari.”
- **Coordonator:** conf. univ. dr. **Gladiola Petroiu**
- **Organizație:** Asociația SISDE (Societatea Internațională pentru Sănătate Digitală și Educație), Iași, CIF 49266561
- **Contact:**
  - Adresă: Șos. Nicolina nr. 15, Iași 700788
  - Telefon / WhatsApp: 0745 567 193
  - Email: agladi@yahoo.com / gladiola.petroiu@umfiasi.ro (clubul alege pe care îl afișăm)
- **Unde activează:** Școala Primară EuroEd (opțional de robotică și echipa de competiție), Kids Heaven Education Bucium, Prichindel Club, Muzeul MINA Iași (club de robotică de vară), Broșteni (electronică pentru clasele I–IV), ateliere caritabile în Grădina Vert.
- **Palmares:**
  - Minoan Robotsports Competition, Grecia 2025: locul I la Girling
  - RoboChallenge 2025: locul II la City in Motion și locul III la BeenBot
  - Minoan Robotsports Competition, Grecia 2026: locul I la Bowling, locul II la Girling și locul III la Drone Soccer
  - WRO Regională, Piatra Neamț 2026: locul III la SUMO
  - **World Robot Olympiad Open Championship Asia & Pacific 2026** (Hyderabad, India, 25–27 septembrie): echipă de 3 copii de 11 ani, categoria Future Innovators – Elementary, cu proiectul **„Romanian Traditions in Motion – Honouring our past. Inspiring our future.”** Roboți LEGO care reproduc Capra, Ursul, Toboșarul și Gazda din obiceiurile de iarnă.
- **Campanie „Adoptă 1 km până în India”:** s-au strâns 9.850 € din 14.400 €.
- **Sponsori WRO 2026:** SCC Romania, Singularity9, Premium Solution, Farmaciile DONA, FACTORY 4.0, Fundația de Cercetare Clinică și Experimentală Cardiovasculară Iași, Grădina Vert Iași, Liria Events.
- **Preț de referință:** atelier deschis, 40 lei.

**Ce încă nu știm:** abonamente și prețuri, orar, numele grupelor, trainerii (în afară de coordonator), răspunsurile la întrebările frecvente. Acestea se pun ca **placeholdere marcate** `[DE COMPLETAT]`, toate într-un singur loc (`src/content/`). Nu inventa cifre, premii sau testimoniale.

**Copiii:** nu publica numele complete ale copiilor și nici pozele cu fețele lor fără confirmarea clubului. Folosește „echipa noastră” și pune pozele cu copii doar din folderul pe care îl dau eu.

## Identitate vizuală
- Logo-ul: un robot mic **mov**, cu antenă spiralată, desenat cu **linii albe subțiri, în stil de circuit electronic**, pe un fundal închis. Textul „INVENTICA LAB” e scris cu același tip de linie, cu puncte rotunde la capete.
- **Paleta propusă:**
  - fundal închis `#0E0B1A`
  - mov principal `#7C3AED`
  - mov deschis `#A78BFA`
  - alb `#FFFFFF`
  - accent jucăuș: galben `#FACC15` sau turcoaz `#22D3EE`
- **Stil:** prietenos pentru copii, dar profesionist pentru părinți și sponsori. Folosește linii de circuit și noduri rotunde ca elemente decorative. Colțurile sunt rotunjite, iar micro-animațiile sunt jucăușe: robotul „clipește”, iar antena se mișcă la hover.
- **Fonturi:** *Fredoka* sau *Baloo 2* pentru titluri și *Nunito* sau *Inter* pentru text. Ambele trebuie să aibă diacritice complete (ă, â, î, ș, ț).
- Logo-ul îl pun eu în `public/logo.svg` / `public/logo.png`, iar pozele în `public/images/`. Până atunci, folosește placeholdere.

## Stack tehnic
- **React 18 + Vite + TypeScript**, **Tailwind CSS** (cu paleta de mai sus), **React Router**, **Framer Motion** (cu respectarea `prefers-reduced-motion`), **lucide-react** pentru iconițe
- Formular de contact prin **Formspree** sau **Web3Forms**, cu endpoint-ul în `VITE_FORM_ENDPOINT`
- Texte editabile în `src/content/*.ts`: programe, palmares, parteneri, întrebări frecvente, contact
- SEO: `react-helmet-async`, Open Graph, `sitemap.xml`, `robots.txt`, favicon. Păstrează Meta Pixel-ul existent (ID `2001887770464984`) doar dacă clubul confirmă.
- **Deploy:** repo nou pe GitHub-ul meu **r3dcr0ks**, cu deploy pe **Vercel** (`vercel.json` cu rewrite pentru SPA). Domeniul inventicalab.ro se mută la final.

## Planul paginilor
1. **Acasă (`/`)**
   - Hero: logo, slogan, subtitlul „Club de robotică pentru copii 4–12 ani · Iași” și butoanele „Înscrie-ți copilul” și „Vezi programele”
   - Bandă cu cifre: competiții internaționale, premii câștigate, „de la Iași până în India”
   - Carduri „Ce facem”: LEGO și robotică, programare (Ozobot, Panda), electronică, VR
   - Teaser „Am dus tradițiile românești la WRO India 2026”
   - Ultimele activități (Amazon Development Center, EuroEd, Kids Heaven)
   - Bandă cu logo-urile partenerilor
   - Call-to-action cu telefon și WhatsApp
2. **Despre noi (`/despre`)**: povestea („Am început cu LEGO. Cu piese împrăștiate pe mese…”), misiunea („robotica nu începe cu programarea unui robot, ci cu dorința copilului de a construi”), coordonatorul, asociația SISDE.
3. **Programe (`/programe`)**
   - Grupele 4–7 ani și 8–13 ani: ce învață și ce folosesc (forme magnetice, LEGO, Ozobot, Panda, electronică, VR)
   - Opționale în școli și grădinițe
   - Ateliere deschise (de la 40 lei)
   - Cluburi de vacanță
   - Sesiune de probă
   - Prețurile și orarul rămân `[DE COMPLETAT]`
4. **Competiții & Palmares (`/competitii`)**: cronologie cu premiile de mai sus, plus secțiunea mare **„Romanian Traditions in Motion”** (WRO India 2026), cu povestea campaniei și cu scopul următor: WRO 2028 Cape Town („Now India. Next stop: South Africa!”).
5. **Galerie (`/galerie`)**: grilă cu lightbox, filtre (Ateliere / Competiții / Evenimente) și lazy loading. Pentru clipuri, link-uri către reel-urile de Facebook.
6. **Parteneri & Sponsori (`/parteneri`)**
   - Locuri de activitate: EuroEd, Kids Heaven Education Bucium, Prichindel Club, MINA Iași, Grădina Vert
   - Sponsori WRO 2026
   - Secțiunea „Devino partener”
7. **Întrebări frecvente (`/intrebari`)**: acordeon, cu răspunsurile `[DE COMPLETAT]`.
8. **Contact & Înscriere (`/contact`)**
   - Formular: nume părinte, telefon, email, vârsta copilului, programul dorit, mesaj, bifă GDPR
   - Butoane „Sună”, „WhatsApp” (`https://wa.me/40745567193`) și „Email”
   - Hartă pentru Șos. Nicolina 15, Iași
   - Datele asociației SISDE
9. **Legal:** Politică de confidențialitate (GDPR, cu atenție la datele copiilor) și pagină 404 cu robotul „pierdut”.

**Elemente globale:** header sticky cu meniu hamburger pe mobil, footer cu contact și link spre Facebook, buton plutitor WhatsApp pe mobil.

## Cerințe de calitate
- Design gândit întâi pentru mobil (360px, 768px, 1280px+)
- Accesibilitate AA, `alt` la toate imaginile, navigare cu tastatura
- Lighthouse peste 90 la toate categoriile; imagini WebP cu dimensiuni explicite
- Componente mici și reutilizabile: `Button`, `Section`, `Card`, `CircuitDivider`, `RobotMascot`, `Timeline`

## Cum lucrezi
Lucrează pe etape și oprește-te după fiecare, ca să verific:
1. **Setup:** Vite + TS + Tailwind + Router, paleta, fonturile, header, footer, rute.
2. **Pagina Acasă,** completă. Aici fixăm stilul vizual.
3. **Paginile de conținut:** Despre, Programe, Competiții, Galerie, Parteneri, Întrebări frecvente.
4. **Contact:** formular, hartă, WhatsApp, GDPR.
5. **SEO, accesibilitate și performanță,** plus pagina 404.
6. **Deploy:** repo GitHub r3dcr0ks, Vercel și linkul de preview.

La final, fă-mi lista cu tot ce e `[DE COMPLETAT]`, ca s-o trimit clubului.

---

## Ce urmează (pentru mine)
1. Îi spun doamnei Gladiola Petroiu despre proiect. Site-ul actual de pe inventicalab.ro e o pagină de campanie depășită (competiția a fost în septembrie), deci cel nou îl poate înlocui.
2. Cer de la club:
   - logo-ul în format mare (SVG sau PNG transparent)
   - 20–30 de poze
   - acordul pentru pozele și numele copiilor
   - prețuri, orar și grupe
   - răspunsuri la întrebările frecvente
   - emailul care trebuie afișat
3. Pornesc Claude Code cu promptul de mai sus și verific după fiecare etapă.
4. Fac formularul în Formspree sau Web3Forms și pun cheia în Vercel.
5. Cer acces la DNS-ul domeniului inventicalab.ro (sau cer cuiva de la club să adauge înregistrările de la Vercel) și mut domeniul pe site-ul nou.
6. Pun linkul pe pagina de Facebook și, opțional, fac profilul Google Business.
