---
titel: Eén Personal Mind, meerdere organisaties
datum: 2026-12-10
tijd: 08:08
bijgewerkt: 2026-12-10
themas: drie-lagen, gedeeld-geheugen, kennisflow
samenvatting: Werk voor twee of meer organisaties met één persoonlijke kennislaag en gescheiden Organizational en Project Minds. Zo richt je de context, toegang en kennisstromen in.
status: lopend
tools: github, claude, chatgpt
---
Je werkt voor organisatie A en hebt daarnaast een eigen onderneming, organisatie B. Beide gebruiken Multi-Mind. Je hoeft je persoonlijke brein niet te dupliceren: je houdt één Personal Mind en geeft iedere organisatie haar eigen kennisomgeving.

## Eén organisatie versus meerdere

| Onderdeel | Eén organisatie | Twee of meer organisaties |
|---|---|---|
| Personal Mind | Eén, privé | Dezelfde ene Personal Mind |
| Organizational Mind | Eén gedeelde GitHub-repo | Eén afzonderlijke gedeelde repo per organisatie |
| Project Minds | Per project | Per project, onder de juiste organisatie |
| AI-omgeving | Projectcontext van één organisatie | Aparte projectcontext en bronnen per organisatie |
| Skills | Eén set opdrachten | Dezelfde opdrachten, met expliciete organisatiescope |
| Toegang | Rechten binnen één organisatie | Rechten afzonderlijk per organisatie |

## Zo ziet de opzet eruit

- **Personal Mind:** jouw voorkeuren, expertise, rollen, reflecties en persoonlijke ontwikkeling over alle organisaties heen. Blijft lokaal en privé.
- **Organizational Mind A:** gedeelde werkafspraken, strategie en methodieken van organisatie A, in haar eigen GitHub-repo.
- **Organizational Mind B:** hetzelfde principe, maar met eigen kennis en eigen toegangsrechten.
- **Project Minds:** afzonderlijke projectrepo's die naar de bijbehorende Organizational Mind verwijzen.

Een derde organisatie voeg je op dezelfde manier toe. Je Personal Mind blijft dezelfde.

## Werken vanuit ChatGPT of Claude Projects

Maak per organisatie of project een aparte projectomgeving. Leg in de instructies vast welke organisatie, repository, Project Mind en eventueel zakelijke mailbox bij die omgeving horen. Gebruik in ChatGPT project-only memory voor gescheiden gesprekscontext.

Projectinstructies zijn geen toegangsbeveiliging: beperk de daadwerkelijke GitHub- en app-rechten afzonderlijk. Gebruik voor vertrouwelijk bedrijfswerk bij voorkeur een door de organisatie beheerde werkruimte.

In Claude Code of Codex werk je vanuit de juiste lokale projectmap. Je kunt je lokale Personal Mind expliciet beschikbaar maken. Een gewone web- of mobiele chat kan die lokale map niet automatisch lezen of bijwerken.

## Dezelfde commando's, andere bestemming

| Commando | Werking bij meerdere organisaties |
|---|---|
| `k-pull` | Haal kennis op uit de actieve Organizational en Project Mind, plus relevante persoonlijke context als die beschikbaar is. |
| `k-push` | Maak een kennisvoorstel voor de juiste inbox binnen de actieve organisatie, of voor je Personal Mind. |
| `k-push-deep` | Analyseer het beschikbare transcript en classificeer kennis per bestemming. Laat de voorstellen beoordelen vóór opslag. |

Dit is een voorgestelde uitbreiding van het bestaande protocol: configureer de organisatiescope en controleer de lees- en schrijfrechten. Als de organisatie niet duidelijk is, vraag eerst welke Mind bedoeld wordt.

## Wat groeit mee in je Personal Mind?

Stel: bij organisatie A ontwikkel je een design system en bij organisatie B leer je betere AI-workflows bouwen. Je persoonlijke vaardigheden, algemene lessen en voorkeuren mogen, voor zover toegestaan, samenkomen in je Personal Mind. De interne design tokens, klantgegevens en bedrijfsbesluiten blijven bij hun eigen organisatie.

Privé betekent niet automatisch dat vertrouwelijke bedrijfsinformatie naar je eigen opslag mag. Deel ook geen volledige Personal Mind met collega's of gedeelde AI-projecten.

## Open vragen

- Hoe dwingen we de organisatiescope technisch af in de bestaande skills?
- Hoe nemen we persoonlijke kennisvoorstellen uit web- en mobiele chats veilig mee naar de lokale inbox?

**Kernprincipe:** context bepaalt wat je ophaalt, eigenaarschap bepaalt waar je het opslaat en toegangsrechten bepalen wie het mag gebruiken.

Lees ook [de Multi-Mind Architecture V1](#multi-mind-architecture-v1), [werken met de Multi-Mind](#multi-mind-usecases) en [de lokale Personal Mind](#personal-mind-lokaal). Voor projectgeheugen: [OpenAI Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt).
