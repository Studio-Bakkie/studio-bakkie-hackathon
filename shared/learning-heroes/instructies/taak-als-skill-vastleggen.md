---
titel: Een taak vastleggen als skill
datum: 2026-12-16
themas: mcp-skills-hooks, agentic-tools, samenwerken
samenvatting: Maak van een werkwijze die al overdraagbaar is een skill in de gedeelde kennis, zodat Claude de taak herhaalbaar uitvoert, ook voor iemand die er de eerste keer niet bij was.
artikel: kennis-vanuit-elke-ai-tool
duur: 45 min
nodig: Een werkinstructie die één keer is uitgevoerd en gereviewd, Claude Code, Een collega om te testen
tools: github
---

## Kies waar de skill komt

- **Geldt de werkwijze voor de hele organisatie?** Dan komt de skill in `multi-mind/organization-mind/skills/<naam>/SKILL.md`.
- **Alleen voor dit project?** Dan in de projectrepository: `project-mind/skills/<naam>/SKILL.md`.
- Een skill is Markdown en telt in `multi-mind` als kennis: de PR merget vanzelf voor eigenaren. Een script of instellingenbestand naast de skill merget nooit vanzelf.
- **Gemiddeld of streng:** een eigenaar of de domeinbeheerder keurt de skill goed.

## Laat Claude de skill schrijven

- Start Claude in de repository waar de skill komt en plak:

```prompt
Schrijf een skill voor deze taak: <taak>. Gebruik de werkinstructie in <pad naar instructie> en wat we bij de review leerden: <punten>.
Vorm: een map <naam-in-kebab-case>/ met SKILL.md. Bovenaan frontmatter met name en description (één zin: wanneer gebruik je deze skill). Daaronder genummerde stappen: wat Claude eerst leest (Knowledge Pull, welke bestanden), wat het vraagt als iets ontbreekt, de stappen van de taak, en waar het resultaat aan moet voldoen.
Verwijs naar bestaande standaarden in plaats van ze te kopiëren. Geen namen van klanten of collega's. Laat me de tekst zien voordat je iets opslaat.
```

- Lees de skill. Pas aan wat niet klopt. Typ `akkoord` als hij goed is.

## Maak hem aanroepbaar

- Claude Code laadt skills alleen uit `.claude/skills/`. Maak in elke repository waar de skill gebruikt wordt een dunne wrapper, zoals de wrappers voor `knowledge-pull`:

```prompt
Maak .claude/skills/<naam>/SKILL.md als dunne wrapper: dezelfde frontmatter, en als enige stap "Lees <pad naar de echte SKILL.md> en voer die uit". Pas de inhoud niet hier aan maar in de echte skill.
```

- Voeg de skill toe aan `INDEX.md` (organisatie) of `project-mind/INDEX.md` (project).

## Test bij een tweede persoon

- Open een PR met de skill, de wrapper en de index-regel. De wrapper staat in `.claude/` en wacht dus altijd op een mens.
- Laat een collega die de taak nog niet deed in een nieuwe sessie typen:

```prompt
/<naam> <invoer van een echte taak>
```

- Werkt het? Dan is de skill klaar. Moest Claude gokken of vragen, verbeter de skill en test opnieuw.

## Klaar als

- De skill staat in de gedeelde kennis en in de index.
- Een tweede persoon voerde de taak uit met de skill, zonder uitleg van de schrijver.
