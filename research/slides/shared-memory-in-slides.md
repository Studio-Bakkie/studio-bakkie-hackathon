---
titel: Shared organisational memory in slides
datum: 2026-12-08
themas: context-engineering, samenwerken, mcp-skills-hooks
samenvatting: Waarom we een gedeeld geheugen willen, wat het is, hoe we het gebruiken en waarvoor. Concreet voor Studio Bakkie, met een eerste stap voor deze week.
artikel: shared-organisational-memory
---

<!-- stijl: titel -->
# Shared organisational memory

Eén plek waar onze kennis staat, zodat Lars, Mike en elke AI ermee verder kunnen. Waarom, wat, hoe en waarvoor.

---

<!-- stijl: oranje -->
## Het doel

Geen gesprek met AI begint meer bij nul, en niets wat we leren raakt kwijt.

---

<!-- stijl: licht -->
## Waarom: wat nu misgaat

- **Elke chat begint bij nul:** we leggen steeds opnieuw uit wie we zijn, hoe we werken en wat de klant wil
- **Kennis zit in twee tools:** Lars leert in ChatGPT, Mike in Claude, en de ander ziet het niet
- **Besluiten verdwijnen:** over drie maanden weet niemand meer waarom we voor Astro of route B kozen
- **Brainstorm lijkt besluit:** een AI-antwoord voelt als waarheid, ook als niemand het controleerde
- **Vast aan één tool:** wisselen van model betekent alle context kwijt

### Toelichting

#### Wat het ons kost

Tijd: elke sessie eerst context typen. Kwaliteit: AI geeft algemene antwoorden in plaats van antwoorden voor ons. Risico: we spreken elkaar tegen tegenover een klant, omdat we uit verschillende chats werken.

#### Wanneer het erger wordt

Hoe meer klanten en hoe meer AI-sessies, hoe groter het gat. Met twee mensen is het nu nog te overzien, en dus het goede moment om te beginnen.

---

<!-- stijl: licht -->
## Wat het is

Een gedeelde map met korte Markdown-bestanden: de vastgelegde kennis van Studio Bakkie, leesbaar voor ons allebei en voor elk AI-model.

- **Geen chatgeschiedenis:** alleen wat we gecontroleerd en goedgekeurd hebben
- **Geen nieuwe app:** gewone bestanden in GitHub, te lezen in Obsidian
- **Geen tool-keuze:** ChatGPT, Claude of een ander model krijgt dezelfde bestanden

![Shared organizational memory: bronnen, geheugen en de vier stappen](slides/img/shared-memory.jpg)

---

<!-- stijl: foam -->
## Wat erin staat

| Map | Wat | Voorbeeld |
| --- | --- | --- |
| `studio/` | Wie we zijn, diensten, toon | "Wij bouwen sites die de klant zelf kan beheren" |
| `werkwijze/` | Hoe we werken | Beslisgids, stack, opleverchecklist |
| `klanten/` | Per klant de context | Doel, doelgroep, huisstijl, contactpersoon |
| `besluiten/` | Wat we kozen en waarom | "2026-12-08: Vercel voor Astro-sites" |
| `skills/` | Herbruikbare instructies | Prompt voor een eerste sitestructuur |
| `inbox/` | Nog niet gevalideerd | Inzichten uit de chat van vandaag |

### Toelichting

#### Eén notitie

Elk bestand begint met dezelfde kop: titel, type (besluit, hypothese of open vraag), status (voorstel, goedgekeurd of vervangen), auteur, datum en bron. Daaronder maximaal een halve pagina.

#### Wat er niet in mag

Wachtwoorden, API-sleutels en persoonsgegevens van klanten. Ruwe chats alleen als het echt nodig is, en zonder gevoelige delen.

---

<!-- stijl: donker -->
## Hoe: van chat naar kennis

- **1. Vastleggen:** na een AI-sessie met iets waardevols vraag je de AI om een notitie in ons sjabloon, die zet je in `inbox/`
- **2. Valideren:** de ander leest mee en keurt goed, past aan of gooit weg
- **3. Bewaren:** goedgekeurd gaat naar de juiste map, met status "goedgekeurd"
- **4. Ophalen:** bij een nieuwe sessie geef je de relevante bestanden mee

### Toelichting

#### Waarom valideren de kern is

Zonder controle wordt het geheugen een tweede chatgeschiedenis, vol halve waarheden. De regel: brainstorms zijn geen besluiten, en een AI-samenvatting is geen bewijs.

#### Vervangen in plaats van verwijderen

Verandert een besluit, zet het oude dan op "vervangen" met een verwijzing naar het nieuwe. Zo blijft zichtbaar waarom we van koers wisselden.

---

<!-- stijl: licht -->
## Hoe: ophalen in ChatGPT en Claude

- **ChatGPT:** een project per klant of onderwerp, met de bestanden uit `studio/`, `werkwijze/` en die klantmap
- **Claude:** hetzelfde als project, en in code-projecten via een `CLAUDE.md` die naar de juiste bestanden wijst
- **Altijd mee:** `studio/` en `werkwijze/`, de rest per taak

### Toelichting

#### Wat je terugkrijgt

De AI kent onze werkwijze, onze stack en de klant, zonder dat je het uitlegt. Antwoorden gaan over ons in plaats van over bureaus in het algemeen.

#### Later: automatisch ophalen

Een MCP-server of skill kan de bestanden zelf zoeken, zodat je niets meer hoeft mee te geven. Dat is stap twee, pas als de bestanden en afspraken staan.

---

<!-- stijl: licht -->
## Hoe: de afspraken

- **Vier ogen:** niemand keurt zijn eigen notitie goed
- **Vaste ronde:** elke vrijdag 15 minuten de `inbox/` leegmaken
- **Klein houden:** één onderwerp per bestand, maximaal een halve pagina
- **Eén bron:** staat het in het geheugen, dan geldt dat, niet wat in een chat stond

---

<!-- stijl: foam -->
## Waarvoor wij het gebruiken

- **Nieuwe klant starten:** de AI krijgt onze werkwijze en de klantcontext, en denkt meteen mee over route en structuur
- **Routekeuze en offerte:** de beslisgids als gedeelde basis, zodat we hetzelfde adviseren
- **Overdracht tussen ons:** wat Lars in ChatGPT uitzocht, kan Mike in Claude direct gebruiken
- **Besluiten terugvinden:** waarom deze stack, dit CMS, deze aanpak voor deze klant
- **Sneller bouwen:** skills en prompts die werken, delen we in plaats van opnieuw te verzinnen

### Toelichting

#### Voorbeeld: een nieuwe klant

Mike opent een Claude-project voor de klant met `studio/`, `werkwijze/` en de nieuwe klantmap. Hij vraagt om een route-advies en een eerste sitestructuur. Claude past de beslisgids toe en kent onze stack. Het advies komt als voorstel in `inbox/`, Lars keurt het goed, en het besluit staat vast voor de rest van het project.

#### Voorbeeld: deze hackathon

Deze research-pagina is al een kleine versie: kennis als Markdown in GitHub, gekoppeld aan thema's, en bruikbaar als context voor elke AI.

---

<!-- stijl: licht -->
## Eén laag, elk model

Omdat het gewone bestanden zijn, werkt hetzelfde geheugen voor ChatGPT, Claude, Gemini of een lokaal model.

- **Onafhankelijk:** wisselen van model kost geen context
- **Samen:** Lars en Mike werken uit dezelfde bron, ook met andere tools
- **Groeit mee:** later kunnen eigen apps of agents dezelfde bestanden lezen

![One workspace, multiple models: een gedeelde laag onder vier modellen](slides/img/one-workspace-models.jpg)

### Toelichting

#### Later: modellen laten samenwerken

Een eigen tool kan vanuit ChatGPT Claude om een tweede mening vragen. Dat kost API-geld en deelt geen geheugen vanzelf. Pas zinvol als de bestanden en afspraken er al zijn.

---

<!-- stijl: donker -->
## Eerste stap, deze week

- **1. Repository:** een map `geheugen` in GitHub, met de zes mappen
- **2. Vijf startbestanden:** studio, werkwijze, stack, besluitenlog en een klantsjabloon
- **3. Koppelen:** één ChatGPT-project en één Claude-project met die bestanden
- **4. Oefenen:** na elke sessie met een inzicht één notitie in `inbox/`
- **5. Vrijdag:** de eerste validatieronde samen

### Toelichting

#### Wanneer het werkt

Na twee weken start een nieuwe AI-sessie zonder uitleg over wie we zijn en hoe we werken. En als een van ons vraagt waarom we iets kozen, staat het antwoord in `besluiten/`.

#### Wat we nog niet doen

Geen eigen app, geen database en geen automatische koppeling. Een eigen online app met Vercel en Supabase komt pas als bestanden te beperkt blijken.

### Gerelateerd

- [Artikel: shared organisational memory](#shared-organisational-memory)
- [Als app: Vercel en Supabase](#vercel-supabase/praktijkvoorbeeld-studio-bakkie-workspace)
- [Raw conversations naar validated knowledge](#slides-ai-exploration/38)

---

<!-- stijl: licht -->
## Nog beslissen

- [ ] Klopt de mappenindeling, of missen we iets?
- [ ] Dropbox of GitHub als plek voor de bestanden?
- [ ] Wie schrijft welk startbestand?
- [ ] Wat telt als gevoelig, en blijft dus buiten het geheugen?
