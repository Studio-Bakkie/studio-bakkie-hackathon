---
titel: Een nieuwe Astro-site met Lumos en Stacki op GitHub zetten
datum: 2026-12-09
themas: stackkeuze, design-naar-code, git-github, agentic-tools
samenvatting: Maak een nieuwe website met de Lumos-starter, zet hem als private repository op GitHub met een Project Mind, en bouw de merkidentiteit op met Claude Code en Stacki.
artikel: lumos-astro-stacki
duur: Een dagdeel voor de basis
nodig: Node.js 22.23.4 of hoger, Claude Code, Stacki, GitHub CLI, Schrijfrechten in de Studio-Bakkie-organisatie, De multi-mind-repository lokaal gecloned
---

## Installeer de tools

- Controleer je Node-versie. De starter vraagt 22.23.4 of hoger:

```bash
node -v
```

- Download Stacki via [stacki.build](https://stacki.build/) en installeer de app.
- Controleer dat de GitHub CLI is ingelogd met `gh auth status`.
- Zorg dat de `multi-mind`-repository in `~/StudioBakkie/` staat. Zo niet: volg [Een GitHub-repository clonen](#instructie-github-repository-clonen).

## Maak de site met de Lumos-starter

- Maak het project naast `multi-mind` en start de site:

```bash
cd ~/StudioBakkie
npm create lumos@latest project-lumos-demo
cd project-lumos-demo
npm run dev
```

- Open de URL die de terminal toont, standaard `http://localhost:4321`.
- Zie je de Lumos-startpagina? Stop de server met **Ctrl+C**.

## Zet de site op GitHub

- De starter maakt geen Git-repository aan. Doe dat zelf en zet hem als private repository in de organisatie:

```bash
git init -b main
git add .
git commit -m "Lumos for Astro starter"
gh repo create Studio-Bakkie/project-lumos-demo --private --source=. --remote=origin --push
```

- Open de repository op GitHub en controleer dat `node_modules/` en `dist/` er niet in staan. De `.gitignore` van de starter regelt dat.

> **Let op:** maak de repository altijd private. Klantgegevens komen straks in de Project Mind.

## Voeg de Project Mind toe

- Start Claude in het project:

```bash
claude
```

- Plak:

```prompt
Maak branch setup/project-mind vanaf main.
Kopieer project-mind/ uit ../multi-mind/project-template/ naar de root van dit project.
Lumos heeft al een AGENTS.md: overschrijf die niet, maar voeg onderaan een sectie Studio Bakkie toe die verwijst naar project-mind/INDEX.md en ../multi-mind/organization-mind/INDEX.md.
Maak een CLAUDE.md met alleen @AGENTS.md. Neem .claude/settings.json en de wrappers knowledge-pull en knowledge-push in .claude/skills/ over uit de projecttemplate, naast de Lumos-Skills. Wijzig de Lumos-Skills en .claude/launch.json niet.
Laat de diff zien, commit, push en open een pull request met gh pr create.
```

- Heeft `multi-mind` nog geen `project-template/project-mind/`? Volg eerst [Multi-Mind V1 opzetten](#instructie-multi-mind-v1-opzetten).
- Laat een collega de pull request reviewen en mergen.

## Leg de merkidentiteit vast

- Haal de merge binnen met `git switch main && git pull`.
- Vul `project-mind/brand.md`: kleuren met hex-waarden, fonts, tone of voice en voorbeelden die je mooi vindt.
- Vul `project-mind/project.md`: klant, doel, doelgroep en de pagina's die de site nodig heeft.
- Gebruik voor de pilot een fictieve klant.
- Commit en push dit via een branch en pull request, net als in de vorige stap.

## Richt de visuele fundering in

- Start Claude opnieuw in het project en plak:

```prompt
Maak branch design/fundering vanaf een bijgewerkte main.
Lees LUMOS.md, AGENTS.md en de relevante Skills in .agents/skills/.
Lees project-mind/brand.md en project-mind/project.md, en de toegestane Organizational Mind.
Configureer eerst de websitegegevens in src/consts.ts, logo's, fonts, kleuren in src/styles/base.css,
fluid typography, spacing, layout en de themes light, dark, brand en invert.
Hergebruik bestaande tokens en componentvarianten; introduceer geen parallel designsysteem.
Maak een styleguide-pagina met typografie, kleuren, buttons, cards en formulieren.
Bouw nog geen andere pagina's. Wacht op mijn goedkeuring.
```

- Controleer de tokennamen die Claude noemt. Ze staan bovenaan `src/styles/base.css`, zoals `--brand-500` en `--dark-900`.

## Beoordeel de styleguide in Stacki

- Open de projectmap `~/StudioBakkie/project-lumos-demo` in Stacki.
- Open de styleguide-pagina en controleer kleuren, typografie en themes.
- Verfijn waar nodig visueel in Stacki. Stacki schrijft terug naar dezelfde bestanden.
- Bekijk de pagina op mobiel, tablet en desktop. Let op contrast en focusstates.
- Akkoord? Laat Claude committen, pushen en een pull request openen voor `design/fundering`.

> **Let op:** werk niet tegelijk in Stacki en Claude in hetzelfde bestand. Rond de ene wijziging af voordat je de andere start.

## Bouw de pagina's

- Maak na de merge per pagina of sectie een eigen branch, bijvoorbeeld `pagina/home`.
- Plak:

```prompt
Bouw de homepage volgens project-mind/project.md met de goedgekeurde componenten en tokens uit de styleguide.
Maak geen nieuwe kleuren, fonts of spacingwaarden; hergebruik wat er is.
Draai npm run check en meld fouten.
```

- Verfijn de pagina in Stacki en herhaal voor de volgende pagina.

## Test en lever op via een pull request

- Draai de controles en bekijk de productieversie lokaal:

```bash
npm run check
npm run build
npm run preview
```

- Test elke pagina op mobiel en desktop, met toetsenbordnavigatie.
- Laat Claude committen, pushen en een pull request openen. Laat een collega reviewen voordat je merget.
- Sluit af met Knowledge Push: wat werkte goed met Lumos en Stacki? Zie [Je Multi-Mind inrichten](#instructie-multi-mind-inrichten/8).

## Klaar als

- `Studio-Bakkie/project-lumos-demo` bestaat als private repository op GitHub.
- De repository heeft `project-mind/`, een `CLAUDE.md` met `@AGENTS.md` en de wrappers `/knowledge-pull` en `/knowledge-push`, en de Lumos-instructies en -Skills zijn onaangetast.
- De kleuren, fonts en themes uit `brand.md` staan in de Lumos-tokens, en de styleguide-pagina is goedgekeurd in Stacki.
- `npm run check` en `npm run build` geven geen fouten.
- Elke wijziging liep via een branch en een pull request die een collega goedkeurde.
