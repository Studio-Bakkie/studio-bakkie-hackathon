---
titel: Een ticket aanmaken voor een afgeschermde repository
datum: 2026-12-17
themas: samenwerken, git-github, mcp-skills-hooks
samenvatting: Beschrijf met /ticket wat er aan de structuur van de management-mind moet veranderen, zet het ticket klaar in de organisatie-mind en geef een eigenaar het seintje om het uit te laten voeren.
artikel: tickets-afgeschermde-repository
duur: 5 tot 10 min per ticket
nodig: Claude Code of claude.ai/code met de multi-mind, De skill ticket (zit in de multi-mind), Een eigenaar met toegang tot de management-mind
tools: github
---

## Bedenk wat er moet veranderen

- Schrijf in één of twee zinnen op wat je wilt en waarom. Denk in mappen, bestanden en teksten, niet in inhoud: "een map evenementen met een README" kan, "verplaats de contracten van 2025" niet.
- Twijfel je of het mag? Kijk in `organization-mind/tickets/management-mind/README.md`, onder "Wat een ticket wel en niet mag".

## Start een sessie met de multi-mind

- Open Claude Code in je lokale map van de multi-mind, of start in claude.ai/code een sessie met de repository `multi-mind`. De management-mind is niet nodig.

## Typ /ticket met je wens

- Typ:

```prompt
/ticket <wat moet er veranderen in de management-mind, en waarom>
```

- Werkt de sneltoets niet, plak dan:

```prompt
Volg organization-mind/skills/ticket/SKILL.md en maak een ticket voor de management-mind: <wens>.
```

- Beantwoord de vragen van de AI. Hij vraagt alleen wat de uitvoerder nodig heeft: welke bestanden, welke tekst, wanneer het klaar is.

## Controleer het ticket

- De AI laat het ticket zien voordat hij iets opslaat. Let op drie dingen:
  - Het **voorstel** is zo concreet dat iemand anders het zonder vragen kan uitvoeren.
  - Onder **Bestanden in de management-mind** staan alleen paden die mogen.
  - Er staat **geen inhoud** in, alleen structuur.
- Pas aan tot het klopt en zeg dan "akkoord".

## Zet het klaar

- De AI commit alleen het ticketbestand op een eigen branch en opent een pull request in de multi-mind. Een pull request met alleen een ticket merget automatisch.
- Kijk na een minuut of de pull request gemerged is. Staat hij op "wacht op eigenaar", dan merget een eigenaar hem.

## Geef een eigenaar het seintje

- De AI sluit af met een kort berichtje. Stuur dat naar een eigenaar, bijvoorbeeld via de chat die jullie al gebruiken.
- De eigenaar opent claude.ai/code met `multi-mind` en `management-mind` en zegt:

```prompt
Voer de open tickets voor de management-mind uit.
```

- De eigenaar bekijkt daarna de pull request in de management-mind en klikt op **Merge**, of sluit hem met één zin waarom.

## Lees de terugmelding

- Open je ticket in `organization-mind/tickets/management-mind/`. Onder "Terugmelding" staat de status, de link naar de pull request en wat er veranderde, zonder inhoud.
- `overgeslagen`? Lees de reden, pas het ticket aan of maak een nieuw ticket.

## Klaar als

- Het ticket staat in `organization-mind/tickets/management-mind/` met `status: open`.
- Een eigenaar heeft het seintje gekregen.
- Na uitvoering staat de status op `klaar` of `afgewezen`, met een terugmelding zonder inhoud.
