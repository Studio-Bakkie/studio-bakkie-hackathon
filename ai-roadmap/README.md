# AI-roadmap

`index.html` is de pagina en bevat geen inhoud. Alle inhoud staat in **`roadmap-data.js`**. Fases, stappen, routes, mijlpalen, profielen, rollen en tips pas je daar aan.

Lokaal bekijken: draai `python3 -m http.server 8768` in de hoofdmap van de repo en open http://localhost:8768/ai-roadmap/.

## Fases (`fases`)

De volgorde in de lijst is de volgorde op de tijdlijn. De nummers 01, 02, enzovoort komen vanzelf.

| Veld | Betekenis |
| --- | --- |
| `id` | Vaste naam. Stappen verwijzen hiernaar met `fase`. Verander het id niet als je alleen de titel aanpast. |
| `titel`, `uitleg` | De tekst op de kaart. Hernoemen kan vrij. |
| `indeling` | `kolommen` (standaard) of `routes` (parallelle routes naast elkaar). |
| `routes` | Alleen bij `routes`: een lijst `{ id, titel }`. Een stap kiest zijn route met `route`. |

Het vlaggetje bij een fase toont de `mijlpaal` van een stap in die fase. Heeft geen enkele stap een mijlpaal, dan toont het de laatste stap.

## Stappen (`stappen`)

| Veld | Betekenis |
| --- | --- |
| `id` | Vaste naam. Voortgang en voorwaarden gebruiken dit id. |
| `fase`, `route` | In welke fase (en route) de stap staat. |
| `kolom` | Optioneel. Stappen met hetzelfde kolomnummer staan onder elkaar, als parallelle stappen. |
| `titel`, `mijlpaal` | De naam, en optioneel de mijlpaal die deze stap afsluit. |
| `labels` | Thema's uit `thema`. |
| `nodig` | De stappen die eerst af moeten. |
| `extraNodig` | Extra voorwaarden per profiel, bijvoorbeeld `{ "toegang": { "streng": ["f3b"] } }`. |
| `alleenVoor` | De stap verschijnt alleen bij deze profielen, bijvoorbeeld `{ "grootte": ["groot"] }`. |
| `soort` | De soort taak (`kies`, `beheer`, `inricht`, `ieder`, `review`, `test`, of een eigen soort). De rolverdeling komt uit `rollen`. |
| `actie`, `waarom` | De tekst in het detailpaneel. |
| `links`, `verdieping` | `{ soort: "artikel" \| "instructie" \| "research", slug, titel }`. Een slug mag naar één stap van een instructie wijzen: `"github-inrichten/5"`. Zet `alleenVoor` op een link (zelfde vorm als bij een stap) om hem alleen bij die profielen te tonen; hij krijgt dan het label "jouw profiel". |
| `afgerondAls` | Wanneer de stap af is. Dit is één tekst, of een tekst per profiel: `{ "duo-licht": …, "licht": …, "streng": … }`. Eerst telt de precieze combinatie, dan het toegangsniveau, dan de grootte. |
| `afgerondAlsExtra` | Een aanvulling per grootte. |
| `rollenVoorProfiel` | Een eigen rolverdeling voor één combinatie, bijvoorbeeld `"duo-licht"`. Die gaat voor `rollen`. |
| `tips` | `{ "grootte": { … }, "toegang": { … } }`. Dit wordt de blok "Voor dit profiel". |
| `nogAfTeStemmen` | Een open punt bij de stap. |

## Prompt voor Claude

Elke stap heeft de knop **Kopieer prompt voor Claude**. De prompt bevat de stap, het profiel, het criterium, de tips en de links naar de ruwe markdown van de instructies en artikelen, met een vaste werkwijze (samenvatten, stap voor stap uitvoeren, vragen bij keuzes, akkoord voor wat niet terug kan). `promptBron` is de basis-URL van die ruwe bestanden: instructies uit `shared/learning-heroes/instructies/`, artikelen uit `shared/learning-heroes/posts/`, research uit `research/posts/`.

## Profielen

- `grootte` en `toegang`: de twee keuzes bovenaan. Je kunt er een waarde bij zetten of hernoemen. Zet dan ook `rollen` voor die waarde.
- `rollen.grootte[waarde][soort]` en `rollen.toegang[waarde][soort]`: dit zijn lijsten `[rol, taak]`. Bij een stap worden ze samengevoegd, eerst de grootte en dan de toegang.
- `snelkeuzes`: knoppen zoals "Studio Bakkie", met `titel`, `grootte`, `toegang` en optioneel `icoon` (een emoji in een cirkel). De eerste is ook het profiel waarmee de pagina opent.
- `ongebruikelijk`: een opmerking bij een vreemde combinatie.
- `voorbeeldVoortgang`: de stappen die bij een profiel (`"duo-licht"`) al af staan. Een profiel zonder voorbeeld begint bij de eerste stap, met niets afgerond.

De voortgang van bezoekers staat in hun browser, per stap-id. Als je een id hernoemt, verdwijnt de voortgang van die stap.
