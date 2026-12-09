---
titel: Lumos & Stacki: van starter naar eigen merkidentiteit
datum: 2026-12-09
bijgewerkt: 2026-12-09
themas: stackkeuze, design-naar-code, agentic-tools, mcp-skills-hooks
samenvatting: Begin een Astro-website met Timothy Ricks' Lumos-starter, richt eerst het designsysteem in en ontwikkel vervolgens met Claude Code en Stacki.
bron: https://lumosframework.com/
status: lopend
---

## Timothy Ricks, Lumos en Stacki

Timothy Ricks is bekend geworden met zijn schaalbare Webflow-methodieken. Lumos brengt zijn design-systemaanpak ook naar Astro; Stacki biedt een visuele editor voor de lokale Astro-codebase. Met Claude Code kunnen we de technische implementatie ontwikkelen en met Stacki de vormgeving verfijnen.

Dit artikel bouwt voort op [ons Stacki-onderzoek](#stacki-astro-claude) en [Stacki & Astro in de praktijk](#astro-stacki-migration). Waar dat artikel een bestaande website omzet, begint dit artikel bij een nieuwe site op de Lumos-starter. De projectkennis volgt [Multi-Mind Architecture V1](#multi-mind-architecture-v1).

![Lumos als designsysteem, Astro als technische basis en Stacki en Claude als interfaces](../slides/img/lumos-ecosystem.webp)

## Wat is Lumos?

Lumos for Astro is een open-source starterframework met herbruikbare componenten, CSS-designvariabelen, fluid typography, spacing, grids, themes en AI-instructies. Het is geen vast websiteontwerp: we gebruiken dezelfde technische fundering om voor iedere klant een eigen identiteit te ontwikkelen.

De [officiële starter](https://github.com/lumosframework/lumos-for-astro) bevat onder andere deze structuur (vereenvoudigd):

![De belangrijkste onderdelen van de Lumos-starter](../slides/img/lumos-starter-structure.webp)

- `src/styles/base.css`: centrale stijltokens.
- `src/styles/patterns.css`, `utilities.css`, `global.css`: patronen, utilities en globale styling.
- `src/components/`, `layouts/`, `pages/`: componenten, layouts en routes.
- `src/consts.ts`: globale websitegegevens.
- `LUMOS.md` en `AGENTS.md`: conventies en instructies voor AI. Er is geen `CLAUDE.md`; Claude Code leest `AGENTS.md`.
- `.agents/skills/`: vijf Lumos-Skills, ook gekoppeld in `.claude/skills/`.
- `.stacki/`: configuratie voor Stacki, zoals componenten, variabelen en audits.

## Starten vanuit scratch

Installeer Node.js 22.23.4 of hoger, Claude Code en Stacki. De starter vraagt die Node-versie in `package.json`; zie ook de [Lumos-documentatie](https://lumosframework.com/).

```bash
cd ~/StudioBakkie
npm create lumos@latest my-website
cd my-website
npm run dev
```

Open de lokale URL die de terminal toont (standaard `http://localhost:4321`). Open dezelfde projectmap in Stacki en VS Code. Start Claude Code met `claude` in de projectroot. Laat Claude eerst de meegeleverde instructies en Skills lezen. Gebruik de bestaande Lumos-methodiek in plaats van een tweede designsysteem te introduceren.

Maak een eigen Git-repository en voeg de Project Mind toe volgens onze [Multi-Mind V1-structuur](#multi-mind-architecture-v1/project-mind). Bewaar bestaande instructies en integreer onze contextverwijzingen zonder de Lumos-instructies te overschrijven.

## Geef de starter een eigen merkidentiteit

Begin niet direct met pagina's bouwen. Richt eerst de visuele fundering in.

![Van merkidentiteit naar design tokens, themes, componenten en pagina's](../slides/img/lumos-brand-workflow.webp)

| Stap | Waar beginnen? | Wat aanpassen? |
| --- | --- | --- |
| Website-identiteit | `src/consts.ts` en projectconfiguratie | Naam, omschrijving, URL, metadata |
| Kleuren | `src/styles/base.css` | Primaire kleuren, neutrale kleuren, semantische tokens |
| Typografie | Globale stijlen en font-assets | Fontfamilies, headings, bodytekst, gewichten |
| Spacing en layout | Bestaande Lumos-tokens | Afstanden, gutters, marges, maximale breedte |
| Themes | Bestaande theme-definities | Achtergrond, tekst, accent en contrast |
| Componenten | `src/components/` | Buttons, cards, navigatie, formulieren |
| Pagina's | `src/pages/` | Compositie, content en merkbeleving |

De kleurstalen staan bovenaan `src/styles/base.css`: `--light-100` tot `--light-300`, `--dark-700` tot `--dark-900`, `--brand-500` en `--brand-text`. Controleer de namen in jouw versie voordat je wijzigingen maakt.

### Design tokens

Centrale CSS-variabelen zorgen ervoor dat gekoppelde componenten dezelfde visuele identiteit krijgen. Voorbeeld met Studio Bakkie-kleuren:

```css
:root {
  --light-100: #f4ede2;
  --dark-900: #2a1d17;
  --brand-500: #e4572e;
  --brand-text: var(--dark-900);
}
```

![Een technische componentstructuur met verschillende merkpaletten](../slides/img/lumos-brand-tokens.webp)

### Fluid typography en spacing

Fluid tokens schalen geleidelijk mee met de viewport, bijvoorbeeld met CSS `clamp()`. In Lumos heeft elke kop een minimum en maximum, zoals `--h1-min` en `--h1-max`, tussen `--viewport-min` (320) en `--viewport-max` (1440). Stel die waarden in en controleer de resultaten op mobiel, tablet en desktop. Denk aan de fontfamilie, headings, bodytekst, spacingschaal en layoutbreedte.

![Fluid typography schaalt tussen een minimum en maximum](../slides/img/lumos-fluid-type.webp)

### Color themes

Met themes kunnen componenten verschillende kleurcontexten erven zonder telkens nieuwe componenten te maken. Lumos heeft de classes `.theme-light`, `.theme-dark`, `.theme-brand` en `.theme-invert`. Configureer die volgens de Lumos-documentatie en controleer tekstcontrast, buttons en focusstates.

![Voorbeeld van light, dark, brand en invert themes in Studio Bakkie-kleuren](../slides/img/lumos-themes.webp)

Maak vervolgens een styleguide-pagina met typografie, kleuren, buttons, cards en andere herbruikbare componenten. Beoordeel die eerst in Stacki voordat je de definitieve pagina's bouwt.

## Figma, Claude en Lumos Skills

De officiële Lumos Styleguide biedt een vertrekpunt om ontwerpvariabelen en code op elkaar af te stemmen. Lumos levert vijf AI-Skills in `.agents/skills/`:

| Skill | Waarvoor |
| --- | --- |
| `lumos-import-figma` | Pagina's of variabelen opbouwen vanuit een Figma-bestand |
| `lumos-import-webflow` | Een Webflow-site of code-export naar Lumos for Astro overzetten |
| `lumos-upgrade-version` | Een site upgraden naar de nieuwste Lumos-versie |
| `lumos-audit-props` | Volgorde en tooltips van component-props controleren |
| `lumos-scaling-graphic` | Een graphic bouwen die als geheel schaalt, uit echte elementen |

Controleer welke Skills aanwezig zijn in jouw versie. Configureer benodigde brontoegang afzonderlijk; een Skill geeft niet automatisch toegang tot Figma of Webflow.

![Figma naar Lumos met Claude en visuele review in Stacki](../slides/img/lumos-figma-workflow.webp)

## Startprompt voor Claude

```prompt
We starten een nieuw websiteproject met Lumos for Astro en Stacki.
Lees LUMOS.md, AGENTS.md en de relevante Skills in .agents/skills/.
Lees de toegestane Project Mind en Organizational Mind.
Configureer eerst de websitegegevens, logo's, fonts, kleuren,
fluid typography, spacing, layout en themes.
Hergebruik bestaande tokens en componentvarianten.
Maak een styleguide-pagina en test deze in Stacki.
Behoud de Lumos-methodiek; introduceer geen parallel designsysteem.
Wacht op goedkeuring van de visuele fundering voordat je pagina's bouwt.
```

## Onze implementatiechecklist

- [ ] Lumos-starter installeren en lokaal draaien.
- [ ] Git-repository, Project Mind en AI-instructies inrichten.
- [ ] Merkidentiteit vastleggen in `project-mind/brand.md`.
- [ ] Claude de bestaande Lumos-structuur laten analyseren.
- [ ] Websitegegevens, assets, tokens, themes en typography instellen.
- [ ] Componenten verfijnen en styleguide beoordelen in Stacki.
- [ ] Pagina's bouwen met de goedgekeurde componenten.
- [ ] Responsive gedrag, accessibility, interacties en productiebuild testen.
- [ ] Git-review en previewdeployment goedkeuren vóór publicatie.

**Same framework. Different brand. Unique website.**

## Bronnen en vervolg

- [Lumos Framework en Styleguide](https://lumosframework.com/)
- [Lumos for Astro starter](https://github.com/lumosframework/lumos-for-astro)
- [Stacki](https://stacki.build/)
- [Timothy Ricks](https://www.timothyricks.com/)
- [Lumos for Astro video](https://www.youtube.com/watch?v=cTwI3huHVMo)
- [Build an Agency Site in Astro With Me](https://www.youtube.com/watch?v=zRVQFukom_I)
- [Ons eerdere Stacki-onderzoek](#stacki-astro-claude)
- [Stacki & Astro: van bestaande website naar visueel bewerkbare code](#astro-stacki-migration)
- [Multi-Mind Architecture V1](#multi-mind-architecture-v1)

De workflow is een voorgestelde Studio Bakkie-methodiek en nog niet lokaal getest. De illustraties zijn conceptdiagrammen, geen screenshots van het framework. Installatiecommando, bestandsnamen, tokens, themes en Skills zijn op 9 december 2026 gecontroleerd tegen de officiële starter (create-lumos 0.3.10).
