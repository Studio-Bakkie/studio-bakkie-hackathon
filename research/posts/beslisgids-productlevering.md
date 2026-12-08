---
titel: Beslisgids: van idee naar live product
datum: 2026-12-08
bijgewerkt: 2026-12-08
themas: stackkeuze, design-naar-code, kwaliteit-oplevering
samenvatting: Mike bracht onze workflow terug tot vier routes, van een eenvoudige website tot een complexe app. Twee vragen bepalen de route, en elke route loopt via begrijpen, bouwen en testen naar live.
bron: https://www.figma.com/board/h1etuURnko1bT7nWLbhqcB/December-2026-Hackathon?node-id=3-65
status: lopend
---

Uitkomst van Mike uit ronde 1 van de hackathon: een beslisgids voor productlevering. Het uitgangspunt is één regel: kies de kleinste route die aan de behoefte voldoet. [Bron: FigJam-bord](https://www.figma.com/board/h1etuURnko1bT7nWLbhqcB/December-2026-Hackathon?node-id=3-65)

## Samenvatting

Twee vragen sturen elk project naar een van vier routes: A (eenvoudige website), B (website met CMS), C1 (kleine app, code eerst) of C2 (complexe app, ontwerp eerst). Elke route doorloopt dezelfde drie fasen: begrijpen, bouwen en testen, met na elke fase een akkoordmoment. Lukt een stap niet, dan ga je terug naar die stap en test je opnieuw. AI en het opsplitsen van een app zijn losse keuzes die de route niet vervangen.

## Twee vragen bepalen de route

1. **Zijn inloggen of eigen app-processen nodig?** Nee: het is een website (A of B). Ja: het is een applicatie (C1 of C2).
2. **Bij een website: moet de klant zelf content aanpassen?** Nee: route A. Ja: route B.
3. **Bij een app: zijn er maatwerk-flows of veel gebruikersrollen?** Nee: route C1. Ja: route C2.

| Route | Voorbeeld | Inspanning | Tools per maand |
| --- | --- | --- | --- |
| A · Eenvoudige website | Site voor een lokaal adviesbureau | 1/5 | vanaf $30 plus extra's |
| B · Website met CMS | Kennisbank die de klant zelf bijhoudt | 2/5 | vanaf $30 plus CMS en extra's |
| C1 · Kleine MVP, code eerst | Interne planner met inlog | 3/5 | $30, of $55 met Supabase |
| C2 · Complexe app, ontwerp eerst | Klantportaal met CRM en dashboard | 4/5 | voorbeeld $95, of $70 zonder Supabase |

De inspanning is een relatieve schatting. De bedragen zijn indicatieve toolkosten in dollars per maand voor één maker, geen offerte.

## Route A · Eenvoudige website

Een paar pagina's, vaste content en één contactformulier. Geen accounts en geen eigen processen.

- **Voordeel:** de snelste route met het minste onderhoud.
- **Nadeel:** de klant heeft hulp nodig om content te wijzigen.
- **Kies dit als:** updates via een developer mogen lopen. Moet de klant zelf kunnen wijzigen? Vergelijk met route B.

**Werkwijze:**

- **Begrijpen:** doelgroep en één nuttig doel benoemen. Een korte paginalijst met de actie per pagina. Daarna copy, beeld, huisstijl en contactgegevens verzamelen en herbruikbare Stacki-patronen kiezen. Een Figma-ontwerp is niet nodig.
- **Bouwen:** de afgesproken pagina's bouwen in Stacki of Astro, met GitHub en Copilot. De code staat in de GitHub-repository van de klant. Alleen koppelen wat nodig is: een formulier ja, een database niet als er geen accounts of opgeslagen gegevens zijn.
- **Testen:** op een Vercel Preview, een testlink en niet de live site. Mobiel, links, toegankelijkheid en formulieren controleren, en de GitHub-checks draaien. Daarna laat je de klant belangrijke informatie zoeken en een formulier versturen.
- **Live:** na akkoord mergen, dan staat het live op Vercel. Latere wijzigingen gaan via gereviewde GitHub-changes.

## Route B · Website met CMS

Voor klanten die vaak nieuws, cases of artikelen publiceren. CMS staat hier voor de content-editor van de klant.

- **Voordeel:** de klant publiceert zelf, zonder developer.
- **Nadeel:** CMS-kosten en onderhoud van de koppeling.
- **Kies dit als:** de klant content moet bijwerken. Spreek grenzen, eigenaarschap en support af.

**Werkwijze:**

- **Begrijpen:** wat verandert er (tekst, beeld, overzichten of lay-outs), wie schrijft, reviewt en publiceert, en hoe vaak? Gestructureerde content: kijk naar een CMS. Past de klant lay-outs aan: kijk naar een visuele builder. Doe één proefbewerking en spreek grenzen, rollen en kosten af.
- **Bouwen:** Stacki of Astro met een CMS, GitHub en Copilot. Het CMS bevat de bewerkbare content, GitHub de code. Velden, validatie en rechten vastleggen. De flow is concept, review, publiceren en weer offline halen. Publiceren bouwt of ververst de site, dus beide testen.
- **Testen:** concepten, foute invoer en beperkte rollen proberen. Daarna laat je een redacteur zelf een voorbeeld bijwerken en publiceren. Lukt dat niet zonder hulp, dan pas je velden, uitleg of flow aan.
- **Live:** na akkoord mergen naar Vercel. De klant werkt content bij in het CMS, codewijzigingen blijven via GitHub gaan.

## Route C1 · Kleine MVP, code eerst

Een app met één kernproces en een paar rollen, waarvoor standaard bouwblokken genoeg zijn. MVP staat voor het kleinste nuttige werkende product.

- **Voordeel:** snel leren met werkende functies.
- **Nadeel:** gebruikersflows hebben later mogelijk ontwerpwerk nodig.
- **Kies dit als:** één kleine taak het idee kan testen. Complexe rollen of flows? Vergelijk met route C2.

**Werkwijze:**

- **Begrijpen:** één gebruiker, het probleem en de hoofdtaak benoemen, met een waarneembare test voor succes. Alleen de schermen en stappen die nu nodig zijn. Standaardcomponenten, nog geen Figma.
- **Bouwen:** GitHub, Copilot en TypeScript, eventueel met Vite. Eén modulaire app, geen microservices. Eerst de hoofdtaak laten werken met voorbeelddata. Zijn accounts of gedeelde opgeslagen gegevens nodig, dan komen Supabase en toegangsregels erbij. Anders blijft het eenvoudig.
- **Testen:** fouten, validatie en opgeslagen data. Als er inloggen is, test je zowel toegestane als geweigerde toegang. Daarna geef je iemand de taak zonder uitleg en noteer je of het lukt, waar het verwart en wat de feedback is.
- **Live:** na akkoord mergen naar Vercel. Eén kernfunctie met meetbare feedback, die je met kleine GitHub-changes verbetert.

## Route C2 · Complexe app, ontwerp eerst

Veel rollen, klantomgevingen en koppelingen met andere software. Maatwerk-interacties vragen om zorgvuldig ontwerp.

- **Voordeel:** complexe flows zijn afgestemd voordat er gebouwd wordt.
- **Nadeel:** meer tijd, betaalde seats en afstemming.
- **Kies dit als:** rollen of flows eerst akkoord moeten zijn. Is het maar één eenvoudige taak? Vergelijk met route C1.

**Werkwijze:**

- **Begrijpen:** in Figma met Claude rollen, klantomgevingen en kerntaken in kaart brengen, inclusief foutpaden en rechten. De schermen doorlopen met gebruikers en klant. Gedeelde componenten, tokens (gedeelde visuele waarden) en belangrijke states afspreken en de overdracht goedkeuren.
- **Bouwen:** GitHub, Copilot en TypeScript met Vite. Eén goedgekeurde flow van begin tot eind bouwen en CRM- of dashboardmodules hergebruiken, binnen één app. Supabase voor inloggen, data en bestanden, met harde grenzen per rol en per klantomgeving. Code en tokens staan in GitHub.
- **Testen:** per rol toegestane en verboden acties, scheiding van klantdata en foutmeldingen. Daarna de werkende flows naast de goedgekeurde ontwerpen leggen en de klant elke rol laten proberen.
- **Live:** na akkoord mergen naar Vercel. GitHub blijft de officiële bron voor code en tokens. Wijzigingen in tokens worden gereviewd en teruggezet naar Figma.

## Drie fasen in elke route

De vier routes verschillen in gereedschap en diepgang, maar hebben dezelfde opbouw:

1. **Begrijpen:** doel, scope en eigenaar vastleggen. Pas na akkoord ga je bouwen.
2. **Bouwen:** alleen wat is afgesproken, en alleen koppelen wat echt nodig is. Werkt het van begin tot eind? Dan door naar testen.
3. **Testen:** eerst op een afgeschermde preview, daarna met de klant of echte gebruikers. Pas als de checks slagen en de eigenaar akkoord geeft, gaat het live.

Lukt een akkoordmoment niet, dan ga je terug naar de stap ervoor, herstel je en test je opnieuw.

## Optionele keuzes

Deze twee keuzes staan los van de route en vervangen die niet.

- **AI-functie (D):** alleen als AI meetbare waarde toevoegt. Eerst testen in AI Studio, Claude Console of OpenAI Playground, en kwaliteit, snelheid, privacy en API-kosten vergelijken. Slaagt de test, dan bouw je het in hetzelfde GitHub-project en ga je terug naar stap 3 (testen) van je route.
- **Opsplitsen of opschalen (E):** alleen het deel dat het nodig heeft. Weeg de voordelen van een losse service af tegen het extra beheer, wijs een eigenaar aan en test de datagrens. Daarna preview, akkoord en een gefaseerde release. In alle andere gevallen blijft het één modulaire app.

## Wat dit betekent voor Studio Bakkie

- De Studio Bakkie-site zelf past in route A of B, afhankelijk van of we zelf content willen bijwerken zonder code.
- De vaste keten Stacki of Astro, GitHub met Copilot, Vercel en eventueel Supabase sluit aan op het [Stacki-onderzoek](#stacki-astro-claude).
- Figma komt alleen terug in route C2. Daar blijft GitHub de bron en gaan tokens terug naar Figma. Dat is een antwoord op het knelpunt uit de exploratiemap: Figma en de website die uit elkaar lopen.

## Open vragen

- [ ] Het bord verwijst naar "How it runs" en "Rules & costs". Wat staat daar over hosting, API-gebruik en gedeelde seats?
- [ ] Welke bedragen zitten precies in de "extra's" per route?
- [ ] Welk CMS of welke visuele builder kiezen we voor route B?
- [ ] Hoe werkt het terugzetten van tokens van GitHub naar Figma in de praktijk?
- [ ] Waar ligt de grens tussen C1 en C2: hoeveel rollen zijn "veel"?

## Logboek

- **2026-12-08:** eerste versie, op basis van de beslisgids van Mike op het FigJam-bord.
