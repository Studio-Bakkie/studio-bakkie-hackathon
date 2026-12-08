---
titel: Beslisgids productlevering in slides
datum: 2026-12-08
themas: stackkeuze, design-naar-code, kwaliteit-oplevering
samenvatting: Van idee naar live product in vier routes. Twee vragen kiezen de route, drie fasen brengen hem live. De uitkomst van Mike uit ronde 1.
artikel: beslisgids-productlevering
---

<!-- stijl: titel -->
# Van idee naar live product

Een beslisgids in vier routes, uit ronde 1 van Mike.

---

<!-- stijl: oranje -->
## Het principe

Kies de kleinste route die het doel haalt.

---

<!-- stijl: licht -->
## Twee vragen

- **Vraag 1:** **Zijn inloggen of eigen app-processen nodig?**
  - Nee: een website
  - Ja: een applicatie
- **Vraag 2, website:** **Past de klant zelf content aan?**
  - Nee: route A
  - Ja: route B
- **Vraag 2, app:** **Maatwerk-flows of veel gebruikersrollen?**
  - Nee: route C1
  - Ja: route C2

---

<!-- stijl: licht -->
## De vier routes

| Route | Voorbeeld | Inspanning | Tools p/m |
| --- | --- | --- | --- |
| A · Eenvoudige website | Lokaal adviesbureau | 1/5 | vanaf $30 |
| B · Website met CMS | Kennisbank van de klant | 2/5 | vanaf $30 + CMS |
| C1 · Kleine MVP | Interne planner met inlog | 3/5 | $30, $55 met Supabase |
| C2 · Complexe app | Klantportaal met CRM | 4/5 | ca. $95 |

Indicatie voor één maker, geen offerte.

---

<!-- stijl: foam -->
## Wegen per route

- **Route A · Eenvoudige website:** snelst en weinig onderhoud, maar wijzigen gaat via een developer
- **Route B · Website met CMS:** de klant publiceert zelf, maar met CMS-kosten en onderhoud
- **Route C1 · Kleine MVP:** snel leren met werkende functies, ontwerp komt later
- **Route C2 · Complexe app:** flows eerst afgestemd, maar meer tijd en afstemming

---

<!-- stijl: donker -->
## Elke route, drie fasen

- **Begrijpen:** doel, scope en eigenaar vastleggen, dan akkoord
- **Bouwen:** alleen het afgesproken, alleen koppelen wat nodig is
- **Testen:** eerst op een preview, dan met de klant of echte gebruikers
- **Live:** pas na akkoord mergen naar Vercel

---

<!-- stijl: licht -->
## De keten

- **Code:** Stacki of Astro, TypeScript en Vite voor apps
- **Werkplek:** GitHub met Copilot, code in de repo van de klant
- **Preview en live:** Vercel
- **Data en inlog:** Supabase, alleen als het nodig is
- **Figma:** alleen in route C2, met GitHub als bron voor tokens

---

<!-- stijl: foam -->
## Optioneel, naast de route

- **AI-functie:** alleen bij meetbare waarde, eerst testen op kwaliteit, snelheid, privacy en kosten
- **Opsplitsen of opschalen:** alleen het deel dat het nodig heeft, anders één modulaire app

---

<!-- stijl: licht -->
## Nog uitzoeken

- [ ] Wat staat er in "How it runs" en "Rules & costs"?
- [ ] Welk CMS of welke builder voor route B?
- [ ] Hoe gaan tokens van GitHub terug naar Figma?
- [ ] Waar ligt de grens tussen route C1 en C2?
