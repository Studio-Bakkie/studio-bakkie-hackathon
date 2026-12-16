---
titel: Een tweede AI-tool op dezelfde kennis
datum: 2026-12-16
themas: agentic-tools, context-engineering
samenvatting: Test of een collega in een andere AI-tool (bijvoorbeeld ChatGPT of Codex naast Claude) dezelfde gevalideerde projectkennis ophaalt, met dezelfde vraag en een vergelijking van de antwoorden.
artikel: een-waarheid-meerdere-ais
duur: 30 min
nodig: Een werkende Project Mind, Een tweede AI-tool, Een collega
tools: github, chatgpt
---

## Kies de tweede tool

- Kies de tool die een collega al gebruikt. Veelvoorkomend:
  - **Codex of een andere tool in de terminal:** leest `AGENTS.md` in de repository vanzelf.
  - **ChatGPT of Claude in de browser:** heeft een project met de kennis als bestanden, of een koppeling met GitHub.
  - **Cursor of VS Code met AI:** leest de repository die openstaat.
- **Strenge toegang:** controleer eerst of deze tool de kennis mag lezen: [Welke AI-tools de kennis mogen lezen](#instructie-afgeschermde-bronnen-inrichten/5).

## Koppel de tool aan de kennis

- Volg voor de gekozen tool [AI-tools koppelen aan dezelfde kennis](#instructie-ai-tools-koppelen).
- Een tool in de terminal start je in de projectrepository, met `multi-mind` ernaast:

```bash
cd ~/kennis/<project>
git pull --ff-only && (cd ../multi-mind && git pull --ff-only)
codex
```

- In een browsertool zonder GitHub-koppeling: zet `AGENTS.md`, `project-mind/INDEX.md` en de bestanden waar die index naar wijst in het project van de tool. Werk ze bij na elke review.

## Stel dezelfde vraag in beide tools

- Kies een echte vraag uit het project waarvan het antwoord in de kennis staat.
- Plak in beide tools dezelfde prompt:

```prompt
Lees eerst AGENTS.md en volg de verwijzingen naar de index van de Organizational Mind en de Project Mind. Beantwoord dan: <vraag>. Noem bij elk deel van je antwoord het bronbestand. Zeg wat je niet in de kennis vond, in plaats van het te verzinnen.
```

## Vergelijk de antwoorden

- Leg de antwoorden naast elkaar. Let op drie dingen:
  1. Noemen ze dezelfde bronbestanden?
  2. Zegt een van beide iets wat niet in de kennis staat?
  3. Mist een van beide een bestand, bijvoorbeeld omdat de tool de index niet volgde?
- Ontbreekt er iets of is een bestand onduidelijk? Leg dat vast als voorstel met Knowledge Push. Dat is precies wat deze stap moet opleveren.

## Klaar als

- In de tweede tool komt dezelfde projectkennis terug, met dezelfde bronbestanden.
- Wat verschilde, staat als voorstel in de inbox.
