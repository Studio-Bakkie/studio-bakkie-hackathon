---
titel: Tickets: een afgeschermde repository verbouwen zonder de inhoud te zien
datum: 2026-12-17
bijgewerkt: 2026-12-17
themas: samenwerken, git-github, mcp-skills-hooks
samenvatting: Wie de Multi-Mind bouwt, hoeft niet bij de gevoelige kennis te kunnen. Met een ticket beschrijft de bouwer wat er aan de structuur moet veranderen, en laat een eigenaar met toegang zijn of haar AI het uitvoeren. Met één sneltoets: /ticket.
status: lopend
tools: github
---
**Het probleem.** Gevoelige kennis, zoals geld, mensen en contracten, staat in een afgeschermde repository: de management-mind. Alleen de eigenaren kunnen erin. Maar de bouwer van de Multi-Mind wil daar soms iets aan de opbouw veranderen: een map erbij, een betere README, een aangepast weekbericht. Toegang geven om dat ene te doen, haalt de afscherming onderuit.

**De oplossing.** De bouwer schrijft een ticket in de gedeelde organisatie-mind. Een eigenaar zegt één zin tegen zijn of haar AI, en die voert het ticket uit in de management-mind. De bouwer ziet daarbij nooit inhoud, en de eigenaar beslist zelf of de wijziging erin komt.

## De route van wens naar wijziging

| Stap | Wie | Wat gebeurt er |
| --- | --- | --- |
| 1. Ticket maken | De bouwer | `/ticket` met de wens erachter. De AI vult het ticket in en zet het in `organization-mind/tickets/management-mind/`. |
| 2. Seintje | De bouwer | Een kort berichtje naar een eigenaar. De skill schrijft het voor je. |
| 3. Uitvoeren | Een eigenaar | In claude.ai/code: "Voer de open tickets voor de management-mind uit." |
| 4. Goedkeuren | Een eigenaar | Pull request in de management-mind bekijken en mergen. |
| 5. Terugmelding | De AI | Zet in het ticket de status en wat er veranderde, zonder inhoud. |

## Wat een ticket wel en niet mag

Een ticket gaat alleen over hoe de repository is opgebouwd, nooit over wat erin staat.

- **Mag:** mappen en README's, `indeling.md`, `INDEX.md`, de instructies voor AI (`AGENTS.md`), formats voor het weekbericht en de review, templates, workflows.
- **Mag niet:** inhoud lezen, citeren, kopiëren, verplaatsen of verwijderen; iemand toegang geven; veiligheidsregels afzwakken; iets naar buiten sturen.

Vraagt een ticket toch iets uit het tweede rijtje, of twijfelt de AI, dan slaat hij het over en zegt waarom in algemene woorden. De skill `/ticket` toetst dit al bij het schrijven, zodat er geen tickets klaarstaan die toch worden overgeslagen.

## Waarom een ticket niet vanzelf erin komt

Kennisvoorstellen in de organisatie-mind mergen automatisch. Een ticket in de organisatie-mind ook: het is alleen een beschrijving. Maar de pull request die het ticket in de management-mind uitvoert, merget nooit vanzelf. Daar verandert iets aan een afgeschermd systeem, en dat keurt een eigenaar zelf goed. De beschrijving van die pull request zegt in gewone woorden wat er verandert, zodat goedkeuren een minuut kost.

## Statussen

Elk ticket heeft een status in de kop van het bestand:

- `open`: klaar om uit te voeren.
- `uitgevoerd`: de pull request staat open en wacht op een eigenaar.
- `klaar`: gemerged.
- `afgewezen`: gesloten zonder merge.
- `overgeslagen`: de AI voerde het niet uit; de reden staat erbij.
- `voorbeeld`: alleen ter illustratie.

De statussen `klaar` en `afgewezen` zet de AI de volgende keer dat een eigenaar de tickets laat uitvoeren.

## Een sneltoets: /ticket

Een ticket met de hand schrijven kan: kopieer `TEMPLATE.md`, kies het volgende nummer en vul het in. Sneller is de skill `ticket`. Typ in Claude Code of claude.ai/code:

```prompt
/ticket voeg in de management-mind een map evenementen toe, met een README die uitlegt wat erin hoort
```

De AI stelt hoogstens drie vragen als er iets ontbreekt, toetst de wens, laat het ticket zien en zet het na je akkoord klaar als pull request. Hoe je dat stap voor stap doet: [Een ticket aanmaken voor een afgeschermde repository](#instructie-ticket-aanmaken).
