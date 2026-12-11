---
titel: Werken met de Multi-Mind, van code tot losse chat
datum: 2026-12-09
tijd: 22:00
bijgewerkt: 2026-12-09
themas: kennisflow, gedeeld-geheugen, ai-zoals-wij
samenvatting: Gebruik k-pull, k-push en k-push-deep in Claude Code, Codex, projectchats en losse gesprekken. Met kopieerbare instructies en voorbeelden voor onderweg.
status: lopend
tools: github, claude, chatgpt
---
Je bouwt een homepage in Claude Code en bespreekt hem later in ChatGPT op je telefoon. Beide kunnen dezelfde projectafspraken op GitHub raadplegen. Leg daarom het besluit, de reden en het project vast. Zo kan een collega het werk in Codex overnemen.

## Kies je opdracht

| Wanneer? | Opdracht | Voorbeeld |
|---|---|---|
| Je begint of neemt werk over | `k-pull` haalt relevante afspraken op en noemt de bronnen. | “Welke navigatie heeft de klant goedgekeurd?” |
| Je hebt iets besloten | `k-push` vergelijkt het besluit met bestaande kennis en maakt een voorstel voor de juiste inbox. | “Leg vast waarom de offerteknop bovenaan komt.” |
| Je wilt een oude chat uitpluizen | `k-push-deep` leest een volledig transcript in delen en bundelt de aanvullingen na een eindcontrole. | Voeg de chat-export toe en typ `k-push-deep op dit bestand`. |

## Gebruik het waar je werkt

| Omgeving | Doe dit |
|---|---|
| Claude Code | Start in de projectmap. Gebruik `/knowledge-pull` bij de start en `/knowledge-push` na een besluit. Gebruik voor een archief `/k-push-deep` zodra de skill is geïnstalleerd. |
| Codex | Open de projectrepo en vraag Codex de relevante skill uit `AGENTS.md` of de gekoppelde Multi-Mind te volgen. |
| ChatGPT-project | Voeg de bronnen en korte opdrachten toe aan je project. Open onderweg hetzelfde project en vraag om een pull voor je taak. Ververs losse uploads na wijzigingen. |
| Claude-project | Koppel de relevante GitHub-bestanden aan de projectkennis. Synchroniseer na wijzigingen en gebruik de korte opdrachten uit je projectinstructies. |
| Losse chat in ChatGPT of Claude | Vraag: *“Vat het besluit, de reden en het project samen.”* Plak dat voorstel in je gekoppelde projectchat en typ `k-push`. |

**Automatiseren:** laat de projectinstructies bij je eerste inhoudelijke vraag een pull uitvoeren. Start een push wanneer er iets te bewaren is. Heeft de chat alleen leesrechten, neem het voorstel dan mee naar een omgeving die de inbox mag bijwerken.

[Stel de drie opdrachten in met het stappenplan](#instructie-multi-mind-commando-instellen)
