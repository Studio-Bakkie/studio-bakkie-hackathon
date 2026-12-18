---
titel: Kennis delen zonder extra moeite: de kennisflow automatiseren
datum: 2026-12-10
bijgewerkt: 2026-12-10
themas: mcp-skills-hooks, context-engineering, samenwerken
samenvatting: Hooks in Claude Code halen bij elke start de nieuwste gedeelde kennis op en laten de AI tijdens het werk conceptvoorstellen schrijven. Indienen en reviewen blijft een bewuste stap van het team.
status: lopend
tools: github
---
De kennisflow vraagt twee handelingen per sessie: aan het begin kennis ophalen, aan het eind nieuwe kennis voorstellen. In de praktijk vergeet je allebei. Dit artikel laat zien hoe we dat grotendeels hebben geautomatiseerd, zonder de controle van het team weg te geven.

## Het probleem: twee stappen die je vergeet

- **Ophalen vergeten:** de AI werkt met een verouderde kopie van de gedeelde kennis, of zonder.
- **Voorstellen vergeten:** wat de AI in een sessie leert, staat alleen in dat gesprek. Stopt het gesprek, dan is het weg.
- **Aan het eind is te laat:** bij het afsluiten draait de AI niet meer, dus niemand kan nog samenvatten wat de moeite waard was.

De oplossing is daarom: schrijf inzichten weg op het moment dat ze ontstaan, en houd alleen het indienen een bewuste stap.

## Wat er gebouwd is

[Hooks](https://code.claude.com/docs/en/hooks) zijn scripts die Claude Code op vaste momenten in een sessie uitvoert.

| Moment | Wat er gebeurt |
|---|---|
| Start van een sessie | De nieuwste gedeelde kennis wordt opgehaald, met de opdracht om bij de eerste taak eerst een Knowledge Pull te doen |
| Tijdens het werk | De AI herkent zelf momenten die het bewaren waard zijn en schrijft direct een conceptvoorstel in de juiste inbox |
| Na lang werken | Een vangnet vraagt hoogstens eens per 40 minuten of er iets vast te leggen is |
| Bij het inkorten van een lang gesprek | Open inzichten komen in de samenvatting, zodat ze niet verloren gaan |
| Als jij `k-push` typt | Alle concepten gaan in één pull request naar de gedeelde kennis |

## Hoe een sessie nu verloopt

1. **Start.** Je opent Claude Code. De gedeelde kennis is meteen actueel.
2. **Eerste taak.** De AI geeft een korte brief met de relevante afspraken en de bronbestanden.
3. **Werken.** Wordt er iets besloten of blijkt een aanpak herbruikbaar, dan schrijft de AI een concept en meldt dat in één regel.
4. **Indienen.** Aan het eind van de dag typ je `k-push`. De concepten gaan als één voorstel naar GitHub.
5. **Review.** Eén keer per week beslist het team samen wat blijft. Pas dan is kennis goedgekeurd.

## Veiligheidskeuzes

- **Nooit automatisch indienen.** De hooks schrijven alleen lokaal. Pas `k-push` maakt een voorstel op GitHub.
- **Alleen veilig bijwerken.** De gedeelde kennis wordt alleen opgehaald als er lokaal niets gewijzigd is.
- **Goedgekeurde kennis verandert alleen in de review.** Tijdens het werk maakt de AI alleen nieuwe voorstellen in een inbox.
- **Eén versie voor iedereen.** De scripts staan zelf in de gedeelde kennisrepository, met een installatiescript. Een wijziging loopt via een pull request.

## Grenzen

- Werkt in Claude Code. Codex heeft geen vergelijkbare hooks; daar blijft het handwerk met de korte opdrachten.
- Werkt pas als de Multi-Mind is opgezet.
- Nog te bepalen: of de drempel van het vangnet te vaak of te weinig stoort.

Lees ook [de kennisflow: Pull, Push en Review](#kennisflow-pull-push-review) en [kennis ophalen en voorstellen vanuit elke AI-tool](#kennis-vanuit-elke-ai-tool).
