---
titel: Stel k-pull, k-push en k-push-deep in en gebruik ze
datum: 2026-12-09
themas: context-engineering, mcp-skills-hooks, samenwerken
samenvatting: Koppel je bronnen, test de drie opdrachten en dien voorstellen in vanuit je project, losse chat of terminal.
artikel: multi-mind-usecases
duur: 15 min voor de inrichting
nodig: Toegang tot de Multi-Mind en het gekozen project, Een volledig transcript voor de diepe push
---

## Koppel je bronnen

- Kies één klantproject. Gebruik de organisatie-index, de projectindex en de relevante goedgekeurde bestanden. Maak voor de vergelijking ook de bijbehorende inbox leesbaar.
- **ChatGPT-project:** open het project. Selecteer de GitHub-app als die beschikbaar is, of voeg de bestanden toe als projectbron. Vervang gewijzigde uploads na een merge.
- **Claude-project:** open de projectkennis, kies **+ → GitHub** en selecteer de bestanden. Gebruik **Sync** na een wijziging. Je kunt ook bestanden uploaden.
- **Claude Code of Codex:** open de projectrepository. Controleer of de paden in `AGENTS.md` naar de projectindex en de Organizational Mind vanuit deze werkmap leesbaar zijn.
- Maak de centrale `SKILL.md` van `knowledge-pull`, `knowledge-push` en `k-push-deep` beschikbaar vanuit `organization-mind/skills/`. Gebruik bij losse uploads herkenbare bestandsnamen. Ontbreekt de diepe skill op jullie branch? Controleer [PR #18](https://github.com/Studio-Bakkie/multi-mind/pull/18) voordat je die opdracht gebruikt.

## Stel de drie korte opdrachten in

Plak dit in de projectinstructies van ChatGPT of Claude. Gebruik voor Codex dezelfde verwijzingen in de projectinstructies van de repo. Gebruik in Claude Code de geïnstalleerde opdrachten `/knowledge-pull`, `/knowledge-push` en `/k-push-deep`.

```prompt
Bij k-pull [taak]: lees de skill knowledge-pull en haal de relevante goedgekeurde afspraken op. Noem bronbestanden en ontbrekende context.
Bij k-push: voer knowledge-push uit op dit gesprek. Vergelijk met de inbox en bestaande afspraken.
Bij k-push-deep: voer k-push-deep uit op het aangewezen volledige transcript. Verwerk alle delen en controleer de dekking voor je voorstellen indient.
Volg per skill de bestemming en reviewafspraken. Bij alleen-lezen toegang lever je Markdown voor overdracht. Meld of een voorstel daadwerkelijk is ingediend.
```

Wil je automatisch starten? Voeg toe: *Voer bij mijn eerste inhoudelijke projectvraag een gerichte k-pull uit.* Test dit door een nieuwe projectchat te openen en een inhoudelijke vraag te stellen.

## Test k-pull met een echte taak

```prompt
k-pull voor de homepage. Welke navigatiekeuzes zijn al goedgekeurd? Geef per keuze het bronbestand.
```

Open één genoemd bestand en controleer de afspraak. Ontbreekt een bron, koppel of ververs die en herhaal de opdracht.

## Leg een besluit vast met k-push

Typ na een bevestigd besluit `k-push`. Controleer de reden, bron en bestemming van het voorstel. Dien klantafspraken in bij het project en herbruikbare studiokennis bij de organisatie. Heeft de chat alleen leesrechten? Neem de Markdown mee naar de gekoppelde werkomgeving en dien het voorstel daar eenmaal in.

## Gebruik een losse chat op desktop of mobiel

Open het bestaande gesprek in ChatGPT of Claude. Voeg de skill en relevante bronnen toe als je ze hier kunt openen. Plak vervolgens:

```prompt
Voer knowledge-push uit voor dit gesprek. Kun je de Multi-Mind niet raadplegen, geef dan een kort voorstel met besluit, reden, scope en bron. Markeer het als ‘nog te vergelijken’.
```

Plak zo’n voorstel in de gekoppelde projectchat en vraag: *Vergelijk dit met de inbox en goedgekeurde kennis. Dien alleen de nieuwe of gewijzigde inzichten in volgens onze reviewafspraken.*

## Migreer een lang gesprek met k-push-deep

- Exporteer het volledige gesprek en selecteer alleen het bedoelde transcript.
- Voeg het bestand toe aan de gekoppelde projectchat en typ `k-push-deep op dit bestand`. Gebruik in Claude Code bijvoorbeeld `/k-push-deep ~/Downloads/lumos-gesprek.md`.
- Laat de skill de delen achtereenvolgens verwerken. Hervat bij een onderbreking met hetzelfde transcript en het laatst opgeslagen privécheckpoint.
- Controleer het eindrapport op gelezen bereiken, ontbrekende bijlagen, dubbelingen en ingediende voorstellen. Draag eventuele openstaande Markdown-voorstellen over aan de juiste inbox.
