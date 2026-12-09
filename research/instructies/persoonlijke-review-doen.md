---
titel: Doe je wekelijkse persoonlijke review met /p-review
datum: 2026-12-09
themas: context-engineering, mcp-skills-hooks
samenvatting: Je inbox is leeg en wat erin stond, zit verwerkt in profile.md en preferences.md.
artikel: persoonlijke-review
duur: 10 min
nodig: Claude Code op je eigen computer, Een Personal Mind in ~/personal-mind met de skill personal-review
---

## Maak de alias aan (eenmalig)

- Maak het bestand `~/.claude/skills/p-review/SKILL.md` met deze inhoud:

```
---
name: p-review
description: Korte alias voor personal-review. Gebruik wanneer de gebruiker "p-review" of "/p-review" typt.
---

# p-review (alias)

Dit is een snelkoppeling, geen eigen skill.

Voer direct de skill `personal-review` uit (via de Skill tool) en volg die instructies precies. Geef eventuele argumenten door: $ARGUMENTS
```

- Start een nieuwe Claude Code-sessie, zodat de alias zichtbaar wordt.

## Start de review

- Rond eerst de organisatiereview af met `/k-review`.
- Typ in Claude Code:

```prompt
/p-review
```

> **Let op:** Is de inbox leeg, dan stopt de review meteen. Dan hoef je niets te doen.

## Beoordeel elk record

- Lees per record onder welk kopje Claude het wil zetten.
- Kies **accepteren**, **aanpassen** of **afwijzen**.
- Geef antwoord als Claude vraagt welke van twee tegenstrijdige versies geldt.
- Hoort een record bij de organisatie, laat Claude er dan een voorstel voor `/k-push` van maken.

## Controleer het resultaat

- Lees de gewijzigde kopjes in `profile.md` en `preferences.md`.
- Lees de samenvatting van drie regels: verwerkt, afgewezen, open.

## Zet het meteen online (optioneel)

- De hook synchroniseert vanzelf aan het einde van de sessie. Wil je het nu al online:

```bash
~/.claude/hooks/kennis/personal-sync.sh
```

## Klaar als

- `inbox/` bevat alleen nog `README.md` en `archive/`.
- De verwerkte records staan in `inbox/archive/`.
- "Laatst bijgewerkt" in `profile.md` of `preferences.md` heeft de datum van vandaag.
