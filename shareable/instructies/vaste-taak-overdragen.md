---
titel: Een vaste taak overdraagbaar maken
datum: 2026-12-16
themas: samenwerken, context-engineering, agentic-tools
samenvatting: Laat een collega een terugkerende taak uitvoeren met de projectinstructies en laat een ander het resultaat reviewen met dezelfde instructies. Zo zie je of de werkwijze overdraagbaar is.
artikel: kennisflow-pull-push-review
duur: 1 uur, verdeeld over twee mensen
nodig: Een werkende Project Mind, Een terugkerende taak, Twee collega's
tools: github
---

## Kies de taak

- Kies een taak die minstens eens per maand terugkomt en een duidelijk resultaat heeft. Voorbeelden: een lesbeschrijving schrijven, een module nakijken op de huisstijl, een releasenotitie maken, een ontwerp omzetten naar een pagina.
- Spreek af wie uitvoert en wie reviewt:
  - **Duo:** de een voert uit, de ander reviewt.
  - **Klein team, gemiddeld:** een bijdrager voert uit, een eigenaar reviewt.
  - **Streng:** de reviewer is de beheerder van het domein waar de taak onder valt.

## Schrijf de instructies op

- Laat Claude in de projectrepository de bestaande kennis verzamelen:

```prompt
Voer /knowledge-pull uit voor deze taak: <taak>. Zoek in de Organizational Mind en de Project Mind welke standaarden, eisen en voorbeelden voor deze taak gelden. Stel daarna een korte werkinstructie voor: doel, invoer, stappen, waar het resultaat aan moet voldoen. Noem per regel het bronbestand. Wijzig niets.
```

- Ontbreekt er iets wat jullie altijd doen? Vul het aan. Leg de instructie vast als voorstel in `project-mind/inbox/` met `/knowledge-push`. Een mens reviewt en merget die PR in de projectrepository.

## Voer de taak uit

- De uitvoerder start een nieuwe sessie en plakt:

```prompt
Voer /knowledge-pull uit en volg de werkinstructie voor <taak> uit project-mind/. Voer de taak uit op deze invoer: <invoer>. Zeg bij elke keuze welke regel uit de instructie of welke standaard je volgde. Stop en vraag het me als de instructie iets niet zegt.
```

- Noteer waar Claude moest vragen of gokken. Dat zijn de gaten in de instructie.

## Review met dezelfde instructies

- De reviewer start een eigen sessie en plakt:

```prompt
Voer /knowledge-pull uit en lees de werkinstructie voor <taak> uit project-mind/. Review dit resultaat alleen tegen die instructie en de standaarden waar die naar verwijst: <resultaat of pad>. Geef per punt: klopt, klopt niet (met de regel) of staat niet in de instructie.
```

- Bespreek de punten "staat niet in de instructie". Leg wat jullie afspreken vast als voorstel met `/knowledge-push`.

## Klaar als

- De taak is uitgevoerd en gereviewd met dezelfde projectinstructies.
- Wat ontbrak in de instructie, staat als voorstel in de inbox.
