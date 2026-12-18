# Kennis ophalen uit bestaande chats en historie

Status: proposed.

Doel: wat al in jullie hoofden en chats zit over <organisatie>, omzetten in voorstellen voor `organization.md` en `standards/`. De eigenaren beslissen daarna wat waar is.

## Snelste route: laat de tools zelf samenvatten

Claude en ChatGPT onthouden veel uit eerdere gesprekken (geheugen en chatgeschiedenis, als die aan staan). Plak in een **gewone chat** (niet in het nieuwe project, zodat de tool je oude chats gebruikt) deze vraag, in Claude en in ChatGPT:

```text
Vat alles samen wat je uit onze eerdere gesprekken weet over <organisatie>. Gebruik deze kopjes en zet per punt hoe zeker je bent (zeker / waarschijnlijk / aanname):

1. Aanbod: welke producten of diensten, voor wie, in welke vorm
2. Team en rollen (functies, geen privégegevens)
3. Kernbegrippen en woorden met een vaste betekenis
4. Missie, visie, kernwaarden, positionering
5. Tone of voice: aanspreekvorm, toon, woorden die we wel en niet gebruiken, met voorbeeldzinnen
6. Werkwijze: hoe we ons werk aanpakken en opleveren
7. Besluiten die we hebben genomen, met datum als je die weet
8. Tools en platforms die we gebruiken

Laat klantnamen, persoonsgegevens en privézaken weg. Verzin niets: laat een kopje leeg als je het niet weet.
```

Kopieer de antwoorden naar één document. Doe dit per persoon en per tool.

## Grondiger: deep scan per chat

Voor de belangrijkste oude chats: plak de prompt uit [deep-scan.md](deep-scan.md) aan het eind van die chat. Die gaat chronologisch door de hele chat, levert een downloadbaar bestand en scheidt organisatiekennis van persoonlijke punten, die je daarna zelf naloopt.

## Grondiger: data-export

Gebruik dit als de snelle route te weinig oplevert, of als je een archief wilt.

- **Claude:** Instellingen, Privacy, **Gegevens exporteren**. Je krijgt een downloadlink per mail. Op Claude Team moet een eigenaar dit eerst toestaan.
- **ChatGPT:** Instellingen, Gegevensbeheer (Data controls), **Gegevens exporteren**. Ook via een link in de mail.

Beide links verlopen na ongeveer 24 uur: download meteen. Bewaar de zip op je eigen computer, nooit in GitHub. Upload daarna alleen losse, relevante gesprekken in een chat en stel dezelfde vraag als hierboven.

## Van samenvatting naar Multi-Mind

1. Leg de samenvattingen van iedereen naast elkaar in Claude Code (`multi-mind`) en vraag: "Maak hiervan kennisvoorstellen voor organization.md en standards/, één per onderwerp, met de verschillen tussen ons erin." Claude zet ze als records in `inbox/`.
2. Loop ze samen door: accepteren, aanpassen of afwijzen. Waar jullie het oneens zijn, kiezen de eigenaren.
3. Claude verwerkt de geaccepteerde voorstellen in de echte bestanden, zoals in de wekelijkse review. De eigenaren mergen de PR.
