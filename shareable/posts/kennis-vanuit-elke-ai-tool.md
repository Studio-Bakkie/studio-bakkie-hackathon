---
titel: Kennis ophalen en voorstellen vanuit elke AI-tool
datum: 2026-12-10
bijgewerkt: 2026-12-10
themas: context-engineering, agentic-tools, samenwerken
samenvatting: Drie korte opdrachten, k-pull, k-push en k-push-deep, werken in Claude Code, Codex, ChatGPT- en Claude-projecten en zelfs in een losse chat op je telefoon. Zo blijft de gedeelde kennis de bron, waar je ook werkt.
status: lopend
tools: github, chatgpt
---
Je werkt een leertraject uit in Claude Code en bespreekt het later in ChatGPT op je telefoon. Beide kunnen dezelfde afspraken op GitHub raadplegen. Leg daarom het besluit, de reden en het traject vast. Zo kan een collega het werk in een andere tool overnemen zonder opnieuw te beginnen.

## Kies je opdracht

| Wanneer? | Opdracht | Voorbeeld |
|---|---|---|
| Je begint of neemt werk over | `k-pull` haalt de relevante goedgekeurde afspraken op en noemt de bronnen. | “Welke opbouw van de modules is al afgesproken?” |
| Je hebt iets besloten | `k-push` vergelijkt het besluit met bestaande kennis en maakt een voorstel voor de juiste inbox. | “Leg vast waarom de intake vóór de eerste module komt.” |
| Je wilt een oud gesprek uitpluizen | `k-push-deep` leest een volledig transcript in delen en bundelt de aanvullingen na een eindcontrole. | Voeg de chat-export toe en typ `k-push-deep op dit bestand`. |

## Gebruik het waar je werkt

| Omgeving | Doe dit |
|---|---|
| Claude Code | Start in de projectmap. Gebruik `/knowledge-pull` bij de start en `/knowledge-push` na een besluit. |
| Codex | Open de projectrepository en vraag Codex de skill uit `AGENTS.md` of de gekoppelde Multi-Mind te volgen. |
| ChatGPT-project | Voeg de bronnen en de korte opdrachten toe aan het project. Open onderweg hetzelfde project en vraag om een pull voor je taak. Ververs losse uploads na wijzigingen. |
| Claude-project | Koppel de relevante GitHub-bestanden aan de projectkennis. Synchroniseer na wijzigingen en gebruik de korte opdrachten uit de projectinstructies. |
| Losse chat in ChatGPT of Claude | Vraag: *“Vat het besluit, de reden en het traject samen.”* Plak dat voorstel in je gekoppelde projectchat en typ `k-push`. |

## Waarom dit werkt

- **Eén bron, veel ingangen.** De kennis staat op één plek. Elke tool leest dezelfde goedgekeurde bestanden, dus twee collega's met verschillende tools krijgen hetzelfde antwoord.
- **Voorstellen, geen directe wijzigingen.** Een push maakt een voorstel in een inbox. Het team beslist in de review wat blijft.
- **Alleen-lezen is geen probleem.** Kan een chat niet schrijven, dan levert hij het voorstel als tekst. Je dient het daarna in vanuit een omgeving die dat wel mag.

**Automatiseren:** laat de projectinstructies bij je eerste inhoudelijke vraag een pull uitvoeren. Start een push wanneer er iets te bewaren is.

[Stel de drie opdrachten in met het stappenplan](#instructie-korte-opdrachten-instellen)

Lees ook [de kennisflow: Pull, Push en Review](#kennisflow-pull-push-review) en [één waarheid, meerdere AI's](#een-waarheid-meerdere-ais).
