---
titel: Je Personal Mind: wat privé blijft en wat gedeeld wordt
datum: 2026-12-10
bijgewerkt: 2026-12-10
themas: context-engineering, mcp-skills-hooks
samenvatting: Je eigen werkvoorkeuren staan lokaal op je computer. Jij bepaalt per sessie wat een AI mag lezen, en één keer per week voeg je nieuwe persoonlijke inzichten samen tot één actueel verhaal.
status: lopend
tools: github, chatgpt
outdated: De Personal Mind staat nu in een eigen privé GitHub-account, niet alleen lokaal.
---
**Kan een gewone chat je Personal Mind lezen?** Nee. De ingevulde map staat op je eigen computer. Ook een ChatGPT- of Claude-chat op dezelfde laptop ziet die bestanden pas als je ze zelf deelt.

## Wat waar staat

| Laag | Wat erin staat | Wie het ziet |
|---|---|---|
| Personal Mind | Je rol, expertise en hoe je wilt werken | Alleen jij, lokaal |
| Project Mind | Afspraken voor één traject | Het projectteam |
| Organizational Mind | Gedeelde werkafspraken en standaarden | De hele organisatie |

Een persoonlijke voorkeur gaat nooit boven een organisatiestandaard of een goedgekeurde projectafspraak.

## Bewaar je voorkeur lokaal

Kopieer het lege sjabloon `personal-template/` naar `~/personal-mind/`, buiten je repositories en gesynchroniseerde mappen. Zet in `preferences.md` bijvoorbeeld: *“Laat me bij een ontwerpkeuze eerst drie opties zien en geef daarna je advies.”* Dat is jouw voorkeur. Een goedgekeurde afspraak over een leertraject hoort in de Project Mind.

## Gebruik je voorkeur in een gesprek

| Waar werk je? | Wat doe je? |
|---|---|
| Claude Code of Codex op je computer | Geef de sessie leestoegang en zeg: *“Gebruik mijn werkvoorkeuren uit ~/personal-mind/preferences.md.”* Die toestemming geldt voor deze sessie. |
| ChatGPT of Claude op web of mobiel | Typ alleen de voorkeur die nu telt: *“Geef me drie opties en daarna je advies.”* Je deelt precies wat de chat nodig heeft. |
| Een projectchat die je vaak gebruikt | Zet een vaste voorkeur in de projectinstructies. Die kopie blijft staan tot je haar aanpast. |

## Eén keer per week: de persoonlijke review

Tijdens het werk legt de AI kleine inzichten over jou vast in `~/personal-mind/inbox/`, zoals hoe je communiceert of welke tools je gebruikt. Losse records zijn lastig te gebruiken. Daarom verwerk je ze één keer per week, na de teamreview:

1. **Lezen.** De AI leest je profiel, je voorkeuren en de nieuwe records.
2. **Indelen.** Per record bepaalt de AI of het bij je profiel of je voorkeuren hoort. Is het eigenlijk kennis voor het team, dan stelt de AI een record voor de organisatie voor.
3. **Jij kiest.** Per record: accepteren, aanpassen of afwijzen. De AI beslist niets zelf.
4. **Samenvoegen.** Geaccepteerde records worden in doorlopende zinnen verwerkt, zonder dubbelingen. Spreekt iets nieuws iets ouds tegen, dan vraagt de AI welke versie geldt.
5. **Archiveren.** Verwerkte records gaan naar een archief. Er wordt niets verwijderd.

## Spelregels

- Geen wachtwoorden, sleutels of gegevens van deelnemers in je Personal Mind.
- Kennis voor het team gaat via `k-push` en de gezamenlijke review, niet via je persoonlijke laag.
- Je Personal Mind deel je nooit in zijn geheel met collega's of gedeelde AI-projecten.

Lees ook [één persoonlijke laag, meerdere organisaties](#persoonlijke-laag-meerdere-organisaties) en [de Multi-Mind-architectuur](#multi-mind-architectuur).
