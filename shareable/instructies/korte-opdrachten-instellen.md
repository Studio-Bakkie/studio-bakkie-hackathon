---
titel: Stel k-pull, k-push en k-push-deep in
datum: 2026-12-10
themas: context-engineering, agentic-tools, samenwerken
samenvatting: Koppel je bronnen, stel de drie korte opdrachten in en dien kennisvoorstellen in vanuit je project, een losse chat of de terminal.
artikel: kennis-vanuit-elke-ai-tool
duur: 15 min voor de inrichting
nodig: Toegang tot de Multi-Mind en het gekozen project, Een volledig transcript voor de diepe push (optioneel)
---

## Koppel je bronnen

- Kies één project. Gebruik de organisatie-index, de projectindex en de relevante goedgekeurde bestanden. Maak ook de bijbehorende inbox leesbaar, zodat nieuwe voorstellen vergeleken kunnen worden.
- **ChatGPT-project:** open het project. Selecteer de GitHub-app als die beschikbaar is, of voeg de bestanden toe als projectbron. Vervang gewijzigde uploads na een merge.
- **Claude-project:** open de projectkennis, kies **+ → GitHub** en selecteer de bestanden. Gebruik **Sync** na een wijziging.
- **Claude Code of Codex:** open de projectrepository. Controleer of de paden in `AGENTS.md` naar de projectindex en de Organizational Mind leesbaar zijn.
- Maak de skills `knowledge-pull`, `knowledge-push` en `k-push-deep` beschikbaar vanuit `organization-mind/skills/`. Gebruik bij losse uploads herkenbare bestandsnamen.

## Stel de drie korte opdrachten in

Plak dit in de projectinstructies van ChatGPT of Claude. Gebruik voor Codex dezelfde verwijzingen in de instructies van de repository. In Claude Code gebruik je de geïnstalleerde opdrachten `/knowledge-pull`, `/knowledge-push` en `/k-push-deep`.

```prompt
Bij k-pull [taak]: lees de skill knowledge-pull en haal de relevante goedgekeurde afspraken op. Noem bronbestanden en ontbrekende context.
Bij k-push: voer knowledge-push uit op dit gesprek. Vergelijk met de inbox en bestaande afspraken.
Bij k-push-deep: voer k-push-deep uit op het aangewezen volledige transcript. Verwerk alle delen en controleer de dekking voor je voorstellen indient.
Volg per skill de bestemming en reviewafspraken. Bij alleen-lezen toegang lever je Markdown voor overdracht. Meld of een voorstel daadwerkelijk is ingediend.
```

Wil je automatisch starten? Voeg toe: *Voer bij mijn eerste inhoudelijke projectvraag een gerichte k-pull uit.* Test dit door een nieuwe projectchat te openen en een inhoudelijke vraag te stellen.

## Test k-pull met een echte taak

```prompt
k-pull voor het leertraject onboarding. Welke afspraken over de opbouw zijn al goedgekeurd? Geef per afspraak het bronbestand.
```

Open één genoemd bestand en controleer de afspraak. Ontbreekt een bron, koppel of ververs die en herhaal de opdracht.

## Leg een besluit vast met k-push

Typ na een bevestigd besluit `k-push`. Controleer de reden, bron en bestemming van het voorstel. Afspraken voor één traject gaan naar het project, herbruikbare kennis naar de organisatie. Heeft de chat alleen leesrechten? Neem de Markdown mee naar de gekoppelde werkomgeving en dien het voorstel daar één keer in.

## Gebruik een losse chat op desktop of mobiel

Open het bestaande gesprek in ChatGPT of Claude en plak:

```prompt
Voer knowledge-push uit voor dit gesprek. Kun je de Multi-Mind niet raadplegen, geef dan een kort voorstel met besluit, reden, scope en bron. Markeer het als ‘nog te vergelijken’.
```

Plak dat voorstel in de gekoppelde projectchat en vraag: *Vergelijk dit met de inbox en goedgekeurde kennis. Dien alleen de nieuwe of gewijzigde inzichten in volgens onze reviewafspraken.*

## Verwerk een lang gesprek met k-push-deep

- Exporteer het volledige gesprek en bewaar alleen het bedoelde transcript.
- Voeg het bestand toe aan de gekoppelde projectchat en typ `k-push-deep op dit bestand`. In Claude Code bijvoorbeeld `/k-push-deep ~/Downloads/gesprek.md`.
- Laat de skill de delen achter elkaar verwerken. Wordt het onderbroken, hervat dan met hetzelfde transcript.
- Controleer het eindrapport op gelezen delen, ontbrekende bijlagen, dubbelingen en ingediende voorstellen.
