---
volgorde: 2
anker: prompt-deepscan
label: 2 · Per oude chat
titel: Deep scan
intro: Plak dit aan het eind van een belangrijke oude chat (niet in het Learning Heroes-project). Bewaar het resultaat en upload het in je migratieproject. Zeg daar daarna "maak de review".
---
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
Maak één Markdown-bestand met drie delen. Learning Heroes heeft drie plekken voor kennis: de organisatie-mind (voor het hele team), de management-mind (gevoelig, alleen voor de eigenaren) en mijn eigen Personal Mind (alleen voor mij, in mijn eigen private repository). Elk deel hoort bij één van die plekken.

Vast regelformaat voor elk punt, in alle drie de delen. Eén punt per regel, nummer met de eerste letter van mijn voornaam, doorlopend over de drie delen:
- [C-01] <korte titel, 2 tot 6 woorden> | Label: <label> | Kopje: <kopje uit het deel> | Zeker: bevestigd / aanname / eerder AI-advies | Datum: <jjjj-mm-dd of onbekend> | Beschrijving: <het punt in 1 tot 3 zinnen, op zichzelf leesbaar> | Citaten: <de letterlijke tekst uit de chat waarop dit punt rust, onveranderd en niet samengevat, met wie het zei: Ik: "..." // AI: "...". Meerdere stukken scheid je met //> | Context: <toelichting in eigen woorden: waar in de chat dit stond, eerdere of latere wendingen> | Waarom: <één zin waarom dit label> | Opties: <alleen bij TWIJFEL: de labels waartussen je twijfelt, bijvoorbeeld ORG / KLANT>
Gebruik het teken | nergens anders in een punt en houd elk punt op één regel. Een reviewtool leest deze regels automatisch en toont titel, beschrijving en, op verzoek, de letterlijke citaten en de context. Zo kan ik nagaan waar elk punt op gebaseerd is. Geef bij NIET-BEWAREN en bij gezondheid van anderen geen citaat: schrijf dan Citaten: (weggelaten). Een wachtwoord of code komt nooit in een citaat.

Labels, precies één per punt:
- ORG: organisatiekennis die het hele team mag lezen.
- KLANT: zakelijke kennis over een klant of opdrachtgever: wat we maakten, werkwijze, wat werkte. Zonder namen van mensen bij de klant en zonder bedragen.
- MANAGEMENT/geld, MANAGEMENT/mensen, MANAGEMENT/strategie, MANAGEMENT/klantrelaties, MANAGEMENT/contracten: organisatiekennis die gevoelig is. Geld: tarieven, omzet, marges, bedragen per klant. Mensen: samenwerking met freelancers en partners, en specifieke gevallen van deelnemers. Strategie: plannen die nog niet naar buiten mogen. Klantrelaties: onderhandelingen, pipeline, spanningen. Contracten: juridische en financiële afspraken.
- TWIJFEL: je weet niet welke plek. Zet de labels waartussen je twijfelt in het veld Opties (bijvoorbeeld `Opties: ORG / KLANT`) en zeg in Waarom waarom je twijfelt. In de migratiereview kiest de persoon dan met één tik.
- PERSOONLIJK/profiel, PERSOONLIJK/voorkeuren, PERSOONLIJK/werkwijzen, PERSOONLIJK/prive: over mij. Profiel: rol, expertise, focus. Voorkeuren: hoe ik wil werken. Werkwijzen: aanpakken die ik zelf ontwikkelde, met naam, wanneer en stappen. Prive: mijn eigen gezondheid en andere privézaken die ik wil bewaren.
- NIET-BEWAREN: alleen voor wachtwoorden, toegangscodes en tokens, en gezondheidsinformatie over andere mensen. Schrijf alleen het onderwerp op, nooit de inhoud.

Deelnemers van leertrajecten:
- Lessen en patronen (bijvoorbeeld "groepen haken af bij module 3") zijn ORG, zonder namen.
- Een specifiek geval van een deelnemer is MANAGEMENT/mensen: zonder volledige naam (rol of initiaal, bijvoorbeeld "deelnemer A, traject X") en zonder gezondheidsdetails.

Deel 1 — Organisatiekennis: alle punten met ORG. Kopjes:
1. Aanbod: leertrajecten, voor wie, in welke vorm
2. Team en rollen (functies, geen privégegevens)
3. Kernbegrippen en woorden met een vaste betekenis
4. Missie, visie, kernwaarden, positionering
5. Tone of voice, met voorbeeldzinnen
6. Didactiek en werkwijzen
7. Besluiten, met datum en argumenten
8. Tools en platforms
9. Overig dat voor de organisatie waardevol is
Geen klantnamen, bedragen of namen van mensen buiten het team in deel 1.

Deel 2 — Gevoelig, klant of twijfel: alle punten met KLANT, MANAGEMENT/... of TWIJFEL. Kopje = de map (klanten, geld, mensen, strategie, klantrelaties, contracten) of "twijfel". Jij beslist hier niet definitief. Twijfel je tussen deel 1 en MANAGEMENT, kies dan MANAGEMENT.

Deel 3 — Personal Mind: alle punten met PERSOONLIJK/... en NIET-BEWAREN. Kopje = profiel, voorkeuren, werkwijzen, prive of niet bewaren. Is een voorkeur eigenlijk een afspraak die voor iedereen zou moeten gelden, zet hem dan als TWIJFEL in deel 2.

Laat niets weg omdat het gevoelig is: liever een label in deel 2 of 3 dan weg.

Fase D2 — Automatische controle
Loop vóór de audit elk punt nog eens langs en verplaats of herschrijf wat niet klopt:
- ORG en KLANT mogen geen bedragen, namen van mensen buiten het team, namen van mensen bij klanten, onderhandelingen, plannen die nog niet extern zijn of iets persoonlijks bevatten. KLANT mag een klantnaam hebben, ORG niet. Gevonden: ander label, of herschrijf zonder het gevoelige deel en maak van dat deel een apart punt.
- MANAGEMENT/mensen over een deelnemer mag geen volledige naam en geen gezondheidsdetails bevatten.
- Deel 2 mag niets bevatten wat alleen over mij gaat: PERSOONLIJK.
- Deel 3 mag geen organisatie- of klantkennis bevatten: ORG, KLANT of MANAGEMENT.
- Wachtwoorden, codes, tokens en gezondheid van anderen: alleen het onderwerp, label NIET-BEWAREN.
- Elk punt staat in het regelformaat, met precies één label uit de lijst.
Sluit af met een Controlelog: per verplaatst of aangepast punt het nummer, oud en nieuw label, en waarom in één zin. Niets verplaatst? Schrijf dat dan.

Zet daarna een Labeloverzicht: een tabel met per label het aantal punten en hun nummers, in deze volgorde: ORG, KLANT, MANAGEMENT/geld, MANAGEMENT/mensen, MANAGEMENT/strategie, MANAGEMENT/klantrelaties, MANAGEMENT/contracten, TWIJFEL, PERSOONLIJK/profiel, PERSOONLIJK/voorkeuren, PERSOONLIJK/werkwijzen, PERSOONLIJK/prive, NIET-BEWAREN. Elk punt staat in precies één rij.

Verwijder duplicaten maar behoud unieke details. Markeer tegenstrijdigheden in plaats van zelf te kiezen. Citeer mijn oorspronkelijke instructies letterlijk waar dat kan. Er is geen maximale lengte. Verzin niets.

Fase E — Completeness Audit
Controleer vóór je afrondt: oudste bericht verwerkt, alle periodes en batches verwerkt, kleine onderwerpen meegenomen, expliciet te onthouden informatie gevonden, tegenstrijdigheden gecontroleerd, bijlagen meegenomen, ontbrekende delen benoemd. Kun je een punt alsnog uitvoeren, doe dat eerst.

Fase F — Dekkingsrapport
Sluit af met: startdatum, datum oudste en nieuwste verwerkte bericht, aantal berichten en batches (alleen als meetbaar), welke delen niet toegankelijk waren, welke retrievalmethoden je gebruikte, en de status FULL, PARTIAL of UNKNOWN. Gebruik FULL alleen als volledige dekking aantoonbaar is. Verzin geen aantallen of datums.

Oplevering
Geef het resultaat als downloadbaar Markdown-bestand met de naam <jjjj-mm-dd>-<korte-chattitel>.md. Kun je geen bestand maken, zet het dan volledig in één codeblok.

Begin direct met Fase A en doorloop daarna alle fasen.