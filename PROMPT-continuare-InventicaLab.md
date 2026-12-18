# Prompt de continuare: site-ul InventicaLab

> Pune fișierul în folderul `Inventica Lab`, deschide acolo o sesiune nouă de Claude Code și scrie: „Citește `PROMPT-continuare-InventicaLab.md` și continuă de unde am rămas.”

---

## Context
Construim un site de prezentare în React pentru **InventicaLab**, un club de robotică pentru copii de 4–12 ani din Iași, coordonat de conf. univ. dr. Gladiola Petroiu (Asociația SISDE). Site-ul nou va înlocui pagina actuală de pe **www.inventicalab.ro**, care acum e doar campania „Adoptă 1 km până în India”, încheiată în septembrie 2026.

Citește aceste fișiere din folder, în ordinea asta:
1. `CLAUDE.md`, cu regulile proiectului
2. `PROMPT-site-InventicaLab.md`, cu specificația completă: pagini, stil, stack și etape
3. `continut-sursa.md`, cu textele reale de pe Facebook și de pe site-ul vechi: palmares, proiectul WRO India, parteneri, sponsori, contact

## Ce s-a făcut până acum
- **Specificația** (`PROMPT-site-InventicaLab.md`): 9 pagini, paleta mov pe fundal închis, stil circuit, stack-ul React 18 + Vite + TypeScript + Tailwind + React Router + Framer Motion, deploy pe Vercel din GitHub-ul **r3dcr0ks**.
- **Conținutul real** a fost extras de pe Facebook (54 de postări) și de pe inventicalab.ro, apoi salvat în `continut-sursa.md`.
- **Scheletul site-ului**, făcut pe 8 decembrie cu prima versiune a promptului, conține:
  - configurare Vite, Tailwind, TypeScript și `vercel.json`, plus build-ul existent în `dist/`
  - layout: `Header`, `Footer`, `Layout` și butonul plutitor `WhatsAppFab`
  - componente UI: `Button`, `Card`, `Section`, `CircuitDivider`, `RobotMascot`, `Logo`, `PageHero`, `Pending`, `Reveal`, `Seo`, `BrandIcons`
  - secțiunile paginii Acasă: `Hero`, `WhyUs`, `AgeGroupsPreview`, `RecentActivity`, `PartnersStrip`, `FinalCta`, `Lightbox`, `MediaPlaceholder`
  - paginile: Acasă, Despre, Programe, Competiții, Galerie, Evenimente, Întrebări frecvente, Contact, Confidențialitate, 404
  - conținutul în `src/content/` (`about`, `competitions`, `events`, `faq`, `gallery`, `home`, `partners`, `programs`, `site`, `todo`)
- **Cont de developer Meta:** am discutat cum se creează pe contul de Facebook existent, pentru citirea postărilor paginii prin Graph API (cere rol de admin pe pagină). Încă nu s-a decis dacă folosim API-ul sau pluginul Facebook Page Plugin.

**Atenție:** pot exista modificări făcute după 9 decembrie pe care acest rezumat nu le conține. Înainte de orice, verifică starea reală: `git status`, `git log` (dacă există repo), lista de fișiere, și rulează `npm run build`.

## Ce trebuie făcut

### 1. Actualizarea conținutului cu datele reale (prioritar)
Scheletul a fost făcut înainte să avem datele reale, așa că:
- Actualizează `src/content/*.ts` din `continut-sursa.md`:
  - coordonatoarea și asociația SISDE
  - grupele 4–7 și 8–13 ani
  - echipamentele folosite: LEGO, Ozobot, Panda, electronică, VR, forme magnetice
  - prețul atelierului deschis, 40 lei
  - locurile unde activează clubul: EuroEd, Kids Heaven Bucium, Prichindel Club, MINA Iași, Broșteni, Grădina Vert
- **Scoate „Burnify”** din `CLAUDE.md` și din conținut. Nu e numele echipei lor, a fost o deducție greșită.
- **Competiții:** adaugă o cronologie cu palmaresul real (Minoan Robotsports 2025 și 2026, RoboChallenge 2025, WRO Regională Piatra Neamț 2026) și secțiunea mare **„Romanian Traditions in Motion”** despre WRO Asia & Pacific 2026 din Hyderabad. Încheie cu obiectivul următor, WRO 2028 la Cape Town.
- **Parteneri:** fă pagina **/parteneri** (sau extinde /evenimente) cu locurile de activitate și cei 8 sponsori WRO 2026.
- **Copiii:** nu publica numele lor complete sau poze cu fețele lor până nu confirmă clubul.
- Actualizează `CLAUDE.md` ca să reflecte toate cele de mai sus.

### 2. Postările de pe Facebook pe site
Alege una dintre variante și explică-mi pe scurt ce ai ales:
- **A (recomandată acum):** **Facebook Page Plugin** (embed oficial) pe pagina Acasă sau la Evenimente. Nu cere token și nu expiră.
- **B (mai târziu, dacă am rol de admin pe pagină):** Graph API cu token de pagină de lungă durată, citit printr-o funcție serverless pe Vercel. Tokenul stă doar în variabilele de mediu Vercel, niciodată în codul din browser.

### 3. Finisare
- Verifică site-ul pe mobil (360px), tabletă (768px) și desktop (1280px+).
- Fă un audit Lighthouse și de accesibilitate (contrast, `alt`, navigare cu tastatura).
- Repară erorile de build și de TypeScript.

### 4. Deploy
- Repo nou pe GitHub-ul **r3dcr0ks**, cu commit inițial.
- Conectează repo-ul la Vercel și dă-mi linkul de preview.
- Setează `VITE_FORM_ENDPOINT` în Vercel. Contul Formspree sau Web3Forms îl fac eu.

### 5. La final
- Fă lista completă cu tot ce e încă `[DE COMPLETAT]` sau `[DE CONFIRMAT]`, ca s-o trimit doamnei Gladiola Petroiu.

## Ce am eu de făcut (nu e treaba lui Claude Code)
1. Să obțin de la club:
   - logo-ul în format mare (SVG sau PNG transparent)
   - 20–30 de poze
   - acordul pentru pozele și numele copiilor
   - prețuri, orar și grupe
   - răspunsuri la întrebările frecvente
   - emailul care trebuie afișat
2. Să aflu dacă am rol de admin pe pagina de Facebook InventicaLab (pentru varianta B).
3. Să fac contul Formspree sau Web3Forms.
4. Să obțin acces la DNS-ul domeniului inventicalab.ro, ca să-l mut pe Vercel.
5. După lansare: să pun linkul pe pagina de Facebook și, opțional, să fac profilul Google Business.

Lucrează pe etape și oprește-te după fiecare, ca să verific.
