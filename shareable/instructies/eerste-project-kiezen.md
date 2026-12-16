---
titel: Een eerste project kiezen en aansluiten
datum: 2026-12-16
themas: samenwerken, context-engineering
samenvatting: Kies één lopend project dat als eerste een eigen Project Mind krijgt, met criteria per teamgrootte en toegangsniveau, en zet de projectrepository klaar vanuit de template.
artikel: multi-mind-architectuur
duur: 30 min overleg, 30 min inrichten
nodig: Een werkende Multi-Mind met goedgekeurde algemene kennis, De eigenaren, Claude Code, GitHub CLI
tools: github
---

## Zet de kandidaten op een rij

- Schrijf drie lopende projecten op die de komende weken doorlopen.
- Geef elk project een score op vier vragen:
  1. Werken er minstens twee mensen aan, zodat je kunt testen of kennis overdraagbaar is?
  2. Komt er terugkerend werk in voor (een vaste taak, een vast type document)?
  3. Is het niet het drukste of meest gevoelige project?
  4. Past het binnen één domein of één team?
- Laat Claude meedenken met deze prompt:

```prompt
Lees organization-mind/INDEX.md en organization.md. Hier zijn drie kandidaat-projecten voor onze eerste Project Mind: <project A: korte omschrijving>, <project B>, <project C>. Geef per project een score op: twee of meer mensen, terugkerend werk, niet te druk of gevoelig, binnen één domein. Adviseer één project en zeg waarom. Wijzig niets.
```

## Kies bij je profiel

- **Duo:** kies een project waar jullie allebei aan werken. Dan merk je meteen of de kennis van de een bij de ander aankomt.
- **Klein team:** kies een klus die iedereen kent, zodat de hele groep meteen kan meedoen.
- **Grote organisatie:** kies een team dat open staat voor experimenten, niet het drukste of meest gevoelige project.
- **Strenge toegang:** kies een project binnen één domein. Dan heb je één domeinbeheerder en minder rechten om te regelen.
- Leg de keuze vast als besluit in de inbox, met het waarom:

```prompt
Volg organization-mind/skills/knowledge-push/SKILL.md. Leg dit besluit vast als record van type decision: "Eerste project voor een Project Mind: <naam>. Waarom: <reden>." Commit op een branch, push en open een PR. Merge niets zelf.
```

## Maak de projectrepository

- Maak een private repository naast `multi-mind`. Vervang `<organisatie>` en `<project>`:

```bash
cd ~/kennis
gh repo create <organisatie>/<project> --private --clone
cd <project>
claude
```

- Plak:

```prompt
Kopieer de inhoud van ../multi-mind/project-template/ naar deze repository, inclusief .claude/ en .gitignore. Vul in project-mind/project.md de projectnaam en een korte briefing in op basis van wat ik je vertel: <briefing in twee zinnen>. Verzin niets wat ik niet noemde. Laat de diff zien, commit en push naar main.
```

> **Let op:** klant- en projectgegevens horen alleen in deze private projectrepository, nooit in `multi-mind`.

## Geef het team toegang

- Geef op GitHub de mensen van het project toegang: **Settings > Collaborators and teams**, rol **Write**.
- Bij strenge toegang: geef alleen het team van dit project toegang, niet de hele organisatie.
- Laat iedereen de repository clonen naast `multi-mind`, in dezelfde map `~/kennis`.

## Test de projectkennis

- Laat een collega in de projectrepository een nieuwe Claude-sessie starten en plakken:

```prompt
Voer /knowledge-pull uit voor deze taak: <een echte taak uit het project>. Geef een contextbrief met bronpaden uit de Organizational Mind en de Project Mind, en wat ontbreekt. Wijzig niets.
```

- Controleer dat de brief bronnen uit beide Minds noemt en dat projectgegevens niet in `multi-mind` terechtkomen.

## Klaar als

- Het project is gekozen en het besluit staat in de inbox, met het waarom.
- De projectrepository heeft `project-mind/`, `AGENTS.md`, `CLAUDE.md` en `.claude/settings.json`.
- Een collega krijgt in een nieuwe sessie een contextbrief met bronnen uit beide Minds.
