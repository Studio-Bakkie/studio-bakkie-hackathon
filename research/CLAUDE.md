# Research findings Studio Bakkie

Deze map is de bron van de research-pagina. Elk artikel is een markdown-bestand in `posts/`. De pagina (`index.html`) leest `posts.json` en de markdown-bestanden zelf.

## Een nieuw artikel toevoegen

1. Maak `posts/<slug>.md`. De slug bestaat uit kleine letters, cijfers en koppeltekens, bijvoorbeeld `claude-code-vs-codex`.
2. Begin met deze frontmatter (elk veld op een eigen regel, geen aanhalingstekens):

```
---
titel: Korte, duidelijke titel
datum: 2026-12-08
bijgewerkt: 2026-12-08
themas: stackkeuze, agentic-tools
samenvatting: Eén of twee zinnen die op de overzichtspagina staan.
bron: https://link-naar-origineel (optioneel)
status: lopend | afgerond
---
```

3. De kaarten tonen niet de datum maar de dag en de tijd van toevoegen, zoals `Dag 1 · 12:19` (alles van voor de hackathon heet `Vooraf`). `build.py` haalt die tijd uit de eerste commit van het bestand. Wil je een andere tijd, zet dan `tijd: HH:MM` in de frontmatter.
4. Gebruik voor `themas` alleen slugs uit `themas.json`. Een nieuw thema voeg je eerst daar toe.
5. Schrijf de inhoud in gewone markdown: `##` voor secties, lijsten, tabellen, `- [ ]` voor open vragen. Geen `#` (de titel komt uit de frontmatter).
6. Draai `python3 build.py`. Dat controleert de velden, schrijft `posts.json` en werkt de artikelenlijst in de thema-modals van de hackathon-pagina (`../index.html`) bij. Pas die lijst nooit met de hand aan.

## Een bestaand artikel aanvullen

- Voeg nieuwe bevindingen toe onder de passende sectie, of maak een nieuwe `##`-sectie.
- Zet `bijgewerkt` op de datum van vandaag.
- Voeg onderaan in `## Logboek` een regel toe: `- **JJJJ-MM-DD:** wat er is toegevoegd.`
- Vink beantwoorde open vragen af (`- [x]`) en schrijf het antwoord erbij.
- Draai daarna `python3 build.py`.

## Kennis in slides

Een deck is de kern van een onderzoek als één lange pagina met slides, om samen doorheen te scrollen. Elk deck is een markdown-bestand in `slides/`.

1. Maak `slides/<slug>.md`. De slug mag niet gelijk zijn aan die van een artikel.
2. Frontmatter: `titel`, `datum`, `themas`, `samenvatting`, en optioneel `artikel: <slug van het artikel>` (dan linkt het deck naar het artikel en andersom).
3. Scheid slides met een regel met alleen `---`.
4. Zet bovenaan een slide de stijl: `<!-- stijl: titel -->`. Kies uit:
   - `titel`: donker, grote `#`-kop. Voor de eerste slide.
   - `licht`: crème, de standaard.
   - `donker`: espresso.
   - `foam`: lichtgeel.
   - `oranje`: een stelling of conclusie in grote letters.
   - `cijfer`: één groot getal; zet het als `**40%**` op de eerste regel.
   - `bord`: uitkomsten als post-its. Groepeer met `####`-koppen en lijsten; zet verdieping onder `### Toelichting`, met per onderwerp een `####`-kop. Die worden toggles in de zijbalk.
   - Afbeeldingen (`![alt](slides/img/naam.jpg)`) staan klein in de slide en openen groot bij een klik. Comprimeer ze eerst (max. 1600 px, zonder metadata).
5. Lijsten met drie of meer punten worden genummerde kaarten. Tabellen en `- [ ]`-vragen werken ook.
6. Houd een slide kort: een kop en maximaal vier tot zes punten.
7. Draai `python3 build.py`. Het controleert de stijlen en het artikel, en zet het deck in `posts.json`.

## Verwijzen naar andere bestanden

Een interne link in een slide of artikel opent een modal met het stuk waar hij naar wijst, met een knop om verder te lezen. Drie vormen:

- `[tekst](#artikel-slug)`: de samenvatting van het artikel.
- `[tekst](#artikel-slug/sectie-slug)`: één `##`-sectie uit het artikel. De sectie-slug is de kop in kleine letters, accenten weg, alles behalve letters en cijfers wordt een koppelteken. `## Route B · Website met CMS` wordt `route-b-website-met-cms`.
- `[tekst](#slides-deck-slug)` of `[tekst](#slides-deck-slug/4)`: de samenvatting van het deck, of slide 4 (zonder toelichting en afbeeldingen).

Zo gebruik je het:

- **Uitkomst beantwoordt een vraag:** maak de post-it op een bordslide een link naar de sectie met het antwoord. De post-it krijgt een oranje rand en een +.
- **Gerelateerde bestanden:** zet onderaan een slide een `### Gerelateerd` met een lijst links. Die worden klikbare chips onder de inhoud.
- **Linkt een sectie niet meer?** Na het hernoemen van een `##`-kop werkt de oude sectie-link niet meer; de modal meldt dat. Zoek dan op de oude slug en werk de links bij.

## Schrijfregels

- Nederlands, kort en feitelijk. Geen em-dashes, geen emoji.
- Elke claim met een bron als link. Markeer claims van een leverancier zelf als zodanig.
- Wat niet bevestigd is, staat onder `## Open vragen`.

## Publiceren

De pagina staat als artifact op claude.ai. Na een wijziging publiceer je opnieuw: `index.html`, `posts.json`, `themas.json` en alle bestanden in `posts/` en `slides/`, onder hetzelfde pad.

Publiceer daarna ook de hackathon-pagina opnieuw (`../index.html`, artifact `e0cd3fec-72e5-4245-9b9f-90b9416ed3f0`, staat publiek), zodat de modals de nieuwe artikelen tonen.
