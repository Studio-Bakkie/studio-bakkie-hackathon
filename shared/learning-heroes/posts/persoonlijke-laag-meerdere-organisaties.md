---
titel: Eén persoonlijke laag, meerdere organisaties
datum: 2026-12-10
bijgewerkt: 2026-12-10
themas: context-engineering, samenwerken
samenvatting: Werk je voor meer dan één organisatie, dan houd je één Personal Mind en geef je elke organisatie haar eigen Organizational en Project Minds. Context, eigenaarschap en toegang blijven zo per organisatie gescheiden.
status: lopend
tools: github, chatgpt
outdated: De Personal Mind staat nu in een eigen privé GitHub-account, niet alleen lokaal, en er is een vierde laag (Management Mind).
---
Je werkt bij organisatie A en daarnaast aan een extern project voor organisatie B. Beide gebruiken een Multi-Mind. Je hoeft je persoonlijke laag niet te dupliceren: je houdt één Personal Mind en elke organisatie houdt haar eigen kennisomgeving.

## Eén organisatie versus meerdere

| Onderdeel | Eén organisatie | Twee of meer organisaties |
|---|---|---|
| Personal Mind | Eén, privé | Dezelfde ene Personal Mind |
| Organizational Mind | Eén gedeelde repository | Een eigen gedeelde repository per organisatie |
| Project Minds | Per project | Per project, onder de juiste organisatie |
| AI-omgeving | Projectcontext van één organisatie | Aparte projectcontext en bronnen per organisatie |
| Skills | Eén set opdrachten | Dezelfde opdrachten, met een duidelijke organisatiescope |
| Toegang | Rechten binnen één organisatie | Rechten apart per organisatie |

## Zo ziet de opzet eruit

- **Personal Mind:** je voorkeuren, expertise, rollen en persoonlijke ontwikkeling, over alle organisaties heen. Blijft lokaal en privé.
- **Organizational Mind A:** de werkafspraken, methodieken en standaarden van organisatie A, in haar eigen repository.
- **Organizational Mind B:** hetzelfde principe, met eigen kennis en eigen toegangsrechten.
- **Project Minds:** aparte projectrepositories die naar de bijbehorende Organizational Mind verwijzen.

Een derde organisatie voeg je op dezelfde manier toe. Je Personal Mind blijft dezelfde.

## Werken vanuit ChatGPT of Claude-projecten

Maak per organisatie of project een aparte projectomgeving. Leg in de instructies vast welke organisatie, repository en Project Mind erbij horen. Gebruik in ChatGPT project-only memory, zodat de gesprekscontext gescheiden blijft.

Projectinstructies zijn geen beveiliging: beperk de echte GitHub- en app-rechten apart. Gebruik voor vertrouwelijk werk bij voorkeur een werkruimte die de organisatie zelf beheert.

## Dezelfde opdrachten, andere bestemming

| Opdracht | Werking bij meerdere organisaties |
|---|---|
| `k-pull` | Haalt kennis op uit de actieve Organizational en Project Mind, plus relevante persoonlijke context als die beschikbaar is. |
| `k-push` | Maakt een voorstel voor de inbox van de actieve organisatie, of voor je Personal Mind. |
| `k-push-deep` | Deelt de kennis uit een transcript in per bestemming. Het team beoordeelt de voorstellen vóór opslag. |

Is niet duidelijk welke organisatie bedoeld wordt, dan vraagt de AI dat eerst.

## Wat groeit mee in je Personal Mind?

Stel: bij organisatie A ontwerp je leertrajecten en bij organisatie B leer je betere AI-workflows bouwen. Je eigen vaardigheden, algemene lessen en voorkeuren mogen, voor zover toegestaan, samenkomen in je Personal Mind. Interne documenten, deelnemersgegevens en besluiten van een organisatie blijven bij die organisatie.

Privé betekent niet dat vertrouwelijke informatie van een organisatie naar je eigen opslag mag. Deel ook nooit je hele Personal Mind met collega's of gedeelde AI-projecten.

## Open vragen

- Hoe dwingen we de organisatiescope technisch af in de skills?
- Hoe neem je persoonlijke voorstellen uit web- en mobiele chats veilig mee naar je lokale inbox?

**Kernprincipe:** context bepaalt wat je ophaalt, eigenaarschap bepaalt waar je het opslaat en toegangsrechten bepalen wie het mag gebruiken.

Lees ook [de Multi-Mind-architectuur](#multi-mind-architectuur) en [wat privé blijft en wat gedeeld wordt](#personal-mind-prive-en-gedeeld).
