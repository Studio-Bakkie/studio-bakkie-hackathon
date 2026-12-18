# Grondige route: deep scan per chat

Status: proposed.

De korte vraag in [kennis-ophalen.md](kennis-ophalen.md) leunt op het geheugen van de AI. Wil je uit een belangrijke oude chat echt alles halen, gebruik dan deze prompt. Hij werkt per chat: plak hem aan het eind van die chat, in Claude of ChatGPT, niet in het project van Learning Heroes.

- De AI sorteert niet definitief. Deel 1 is wat duidelijk over de organisatie gaat, deel 2 is kennis per klant, deel 3 is persoonlijk of twijfel, met een label per punt, en deel 4 is vertrouwelijk: managementgesprekken, afspraken tussen de eigenaren en gevoelige klantafspraken. Deel 2, 3 en 4 loop je daarna zelf na (zie onderaan).
- Het resultaat is een downloadbaar Markdown-bestand. Bewaar het in een eigen map, bijvoorbeeld `Documenten/kennis-migratie/`, nooit in GitHub.
- Daarna gaan deel 1 en deel 2, plus wat je in de review ORG of KLANT noemt, via claude.ai/code naar de inbox ("Leg dit vast als kennisvoorstel"). Klantkennis komt na de review in `klanten/` (zie [klanten/README.md](../klanten/README.md)).
- Deel 4 gaat nooit naar de Multi-Mind. Ben je eigenaar, dan gaat het naar de Management Mind (zie `management-template/README.md`). Anders bewaar je het lokaal en geef je het rechtstreeks aan een eigenaar.

## Prompt (kopiëren en plakken)

```text
Mandatory Full Conversation Deep Scan voor kennismigratie naar de Multi-Mind van Learning Heroes

Primaire opdracht
Analyseer deze conversatie zo volledig mogelijk, vanaf het allereerste bericht tot en met het laatste bericht vóór deze prompt. Dit is een volledige historische kennisextractie, geen samenvatting van de laatste berichten. Volledigheid gaat voor beknoptheid.

Fase A — Conversation Discovery
1. Noteer de chattitel, startdatum en einddatum, als die beschikbaar zijn.
2. Inventariseer alle beschikbare berichten. Gebruik waar je kunt eerdere-chats-zoeken, geschiedenis of geheugen om berichten terug te halen die niet in je huidige context staan.
3. Haal gepagineerde of afgekorte delen systematisch op en zoek expliciet naar ontbrekende periodes.
4. Begin bij het oudste beschikbare bericht. Gebruik samenvattingen van oudere berichten alleen als aanvulling op de originele berichten.

Fase B — Chronologische Deep Scan
Werk van oud naar nieuw, bij lange chats in opeenvolgende batches. Extraheer per batch voordat je verdergaat en sla geen batches over. Let op: gebruikersberichten, relevante AI-antwoorden, correcties en feedback, gedeelde bestanden en screenshots, instructies en concrete gegevens, bronnen, besluiten met argumenten, afgewezen alternatieven, veranderde inzichten, eenmalig genoemde details en instructies aan de AI. Laat alleen betekenisloze ruis weg, zoals begroetingen.

Fase C — Knowledge Recovery
Doe een tweede ronde gericht op wat makkelijk gemist wordt: dingen die ik vroeg te onthouden, zelf ontwikkelde werkwijzen, exacte aantallen, instellingen en bedragen, wat niet werkte, correcties op eerdere AI-antwoorden, tegenstrijdige of verouderde informatie (markeer als historisch, niet verwijderen) en onderwerpen die nog niet af zijn.

Fase D — Consolidatie
Maak één Markdown-bestand met vier delen.

Deel 1 — Organisatiekennis. Alleen wat duidelijk over de organisatie gaat. Verdeel over deze kopjes en zet bij elk punt hoe zeker het is (bevestigd / aanname / eerder AI-advies), met datum en context waar bekend:
1. Aanbod: leertrajecten, voor wie, in welke vorm
2. Team en rollen (functies, geen privégegevens)
3. Kernbegrippen en woorden met een vaste betekenis
4. Missie, visie, kernwaarden, positionering
5. Tone of voice, met voorbeeldzinnen
6. Didactiek en werkwijzen
7. Besluiten, met datum en argumenten
8. Tools en platforms
9. Overig dat voor de organisatie waardevol is

Deel 2 — Klanten. Zakelijke kennis over klanten en opdrachtgevers, met een kopje per klant (naam van de organisatie). Per klant: sector, wat we voor ze maakten of deden en wanneer, zakelijke afspraken en wensen, contactrollen, wat werkte en wat niet, besluiten met datum. Noem mensen bij de klant alleen met hun rol, nooit met naam of contactgegevens. Zet bij elk punt hoe zeker het is (bevestigd / aanname / eerder AI-advies). Laat bedragen, tarieven en intern materiaal van de klant weg; bedragen, tarieven en gevoelige afspraken horen in deel 4.

Deel 3 — Persoonlijk of twijfel. Alles wat persoonlijk is, of waarvan je niet zeker weet of het over de organisatie of een klant gaat. Jij beslist hier niet; ik loop dit deel later zelf na. Zet elk punt als genummerde regel in dit vaste formaat:
- [P-01] <het punt> | Label: PERSOONLIJK, KLANT of TWIJFEL | Waarom: <één zin> | Mogelijk voor kopje: <nummer uit deel 1, klantnaam uit deel 2, of geen> | Gevoelig: ja/nee (gegevens van deelnemers, namen of contactgegevens van mensen, gezondheid, geld, privézaken van anderen)
Een klantnaam alleen maakt een punt niet gevoelig. Bij twijfel kies je TWIJFEL, niet PERSOONLIJK, en zet je het punt hier, niet in deel 1 of 2. Laat niets weg omdat het persoonlijk is. Vertrouwelijke managementzaken horen in deel 4, niet hier.

Deel 4 — Vertrouwelijk. Alles wat alleen voor de eigenaren bedoeld is: managementgesprekken, afspraken tussen de eigenaren, strategie die nog niet gedeeld is, personeelszaken op hoofdlijnen (zonder gezondheid of privézaken), en gevoelige klantafspraken zoals tarieven, bedragen, contractafspraken, onderhandelingen en conflicten. Zet elk punt als genummerde regel in dit vaste formaat:
- [V-01] <het punt> | Label: VERTROUWELIJK | Soort: gesprek, afspraak, klant of overig | Klant: <naam van de organisatie of geen> | Datum: <als bekend> | Zekerheid: bevestigd / aanname / eerder AI-advies
Noem mensen bij klanten met hun rol. Gegevens van deelnemers, gezondheid en wachtwoorden laat je ook hier weg. Twijfel je tussen deel 3 en deel 4, kies dan deel 4.

Verwijder duplicaten maar behoud unieke details. Markeer tegenstrijdigheden in plaats van zelf te kiezen. Citeer mijn oorspronkelijke instructies letterlijk waar dat kan. Er is geen maximale lengte. Verzin niets.

Fase E — Completeness Audit
Controleer vóór je afrondt: oudste bericht verwerkt, alle periodes en batches verwerkt, kleine onderwerpen meegenomen, expliciet te onthouden informatie gevonden, tegenstrijdigheden gecontroleerd, bijlagen meegenomen, ontbrekende delen benoemd. Kun je een punt alsnog uitvoeren, doe dat eerst.

Fase F — Dekkingsrapport
Sluit af met: startdatum, datum oudste en nieuwste verwerkte bericht, aantal berichten en batches (alleen als meetbaar), welke delen niet toegankelijk waren, welke retrievalmethoden je gebruikte, en de status FULL, PARTIAL of UNKNOWN. Gebruik FULL alleen als volledige dekking aantoonbaar is. Verzin geen aantallen of datums.

Oplevering
Geef het resultaat als downloadbaar Markdown-bestand met de naam <jjjj-mm-dd>-<korte-chattitel>.md. Kun je geen bestand maken, zet het dan volledig in één codeblok.

Begin direct met Fase A en doorloop daarna alle fasen.
```

## Review van deel 2 en 3

Doe dit zelf, na de migratie en vóór iets naar de Multi-Mind gaat.

- **Deel 2 (klanten):** lees per klant na of er geen namen van mensen, deelnemersgegevens of bedragen in staan. Wat klopt, gaat mee als KLANT.
- **Deel 4 (vertrouwelijk):** gaat nooit naar de Multi-Mind of een gedeeld project. Ben je eigenaar, neem het dan mee naar het project van de Management Mind of naar Claude Code in `management-mind` ("Leg deel 4 vast als voorstel in de Management Mind"). Ben je geen eigenaar, bewaar het dan lokaal en geef het rechtstreeks aan een eigenaar, of verwijder het.
- **Deel 3:** blijft op je eigen computer; plak het niet in een gedeeld project of in GitHub. Zet achter elk punt één beslissing:

| Beslissing | Betekenis | Wat ermee gebeurt |
| --- | --- | --- |
| ORG | Prima voor de organisatie | Mee naar de Multi-Mind, onder het kopje dat erbij staat |
| ORG-ANONIEM | Bruikbaar, maar zonder namen of details | Herschrijf het punt zonder namen, dan mee naar de Multi-Mind |
| KLANT | Zakelijke kennis over een klant | Mee naar de Multi-Mind, met de klantnaam erbij; komt in `klanten/` |
| VERTROUWELIJK | Alleen voor de eigenaren | Naar deel 4: de Management Mind, nooit de Multi-Mind |
| PERSOONLIJK | Blijft van mij | Blijft in je eigen map, of in je Personal Mind als je die hebt |
| WEG | Niet bewaren | Verwijderen |

Regels:
- Gevoelig: ja betekent nooit ORG of KLANT zoals het er staat. Herschrijf het eerst zonder de gevoelige details (dan ORG-ANONIEM of KLANT), of kies PERSOONLIJK.
- Gegevens van deelnemers en namen of contactgegevens van mensen gaan nooit mee, ook niet bij KLANT. Noem de rol.
- Twijfel je zelf ook? Kies PERSOONLIJK. Je kunt het later altijd nog delen; terughalen uit de Multi-Mind is lastiger.
- Bij de wekelijkse review kunnen de eigenaren een ORG-punt alsnog afwijzen.

Hulp van Claude (optioneel, in een gewone chat, niet in het project van Learning Heroes):

```text
Hieronder staat deel 3 van mijn kennismigratie. Stel per punt een beslissing voor: ORG, ORG-ANONIEM, KLANT, VERTROUWELIJK, PERSOONLIJK of WEG, met één zin waarom. VERTROUWELIJK is voor managementzaken en gevoelige klantafspraken die alleen de eigenaren mogen zien. Regels: gevoelig = ja is nooit ORG of KLANT zonder herschrijven; bij twijfel PERSOONLIJK; namen van mensen en deelnemersgegevens gaan er altijd uit. Herschrijf ORG-ANONIEM- en KLANT-punten zonder namen van mensen of herleidbare details. Geef het resultaat als tabel met kolommen nummer, voorstel, waarom, herschreven tekst. Ik beslis zelf.

<plak hier deel 3>
```

Daarna: neem deel 1 en 2, plus de ORG-, ORG-ANONIEM- en KLANT-punten, mee naar claude.ai/code ("Leg dit vast als kennisvoorstel"). Eén voorstel per klant, met de klantnaam in de titel. Deel 4 en de VERTROUWELIJK-punten neem je daar niet mee.
