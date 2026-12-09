---
titel: Eén waarheid, meerdere AI's
datum: 2026-12-09
bijgewerkt: 2026-12-09
themas: context-engineering, agentic-tools, samenwerken, mcp-skills-hooks
samenvatting: Hoe Claude, ChatGPT, Codex en Copilot dezelfde gevalideerde kennis gebruiken, en hoe AI-sessies via één repository met elkaar communiceren in plaats van rechtstreeks.
status: lopend
tools: claude, chatgpt, copilot, github
---

## De vraag

Kun je verschillende AI-tools met elkaar laten samenwerken, of ze in elk geval één gedeelde waarheid laten hebben? Het korte antwoord: ja, maar niet door de tools rechtstreeks aan elkaar te koppelen. Je geeft ze allemaal dezelfde bron, en je laat ze via die bron met elkaar communiceren.

Het doel is niet dat elke tool dezelfde chatgeschiedenis heeft. Het doel is dat elke tool met de juiste, actuele en goedgekeurde bron werkt.

## Eén laag onder elk model

![Eén gedeelde kennislaag onder ChatGPT, Claude, Gemini en een lokaal model](../slides/img/one-workspace-models.jpg)

Omdat de kennis bestaat uit gewone Markdown-bestanden in GitHub, werkt dezelfde laag voor ChatGPT, Claude, Gemini of een lokaal model.

- **Onafhankelijk:** van model wisselen kost geen context.
- **Samen:** collega's werken uit dezelfde bron, ook als ze verschillende tools gebruiken.
- **Groeit mee:** later kunnen eigen apps of agents dezelfde bestanden lezen.

## Hoe elke tool de bron leest

![Claude Code, Codex, Copilot, Claude en ChatGPT lezen dezelfde kennisrepository, elk op hun eigen manier](../slides/img/een-bron-alle-tools.png)

| AI-omgeving | Verbinding met de gedeelde kennis | Kan schrijven? |
| --- | --- | --- |
| Claude Code | Leest de lokale repository via `CLAUDE.md` en `AGENTS.md` | Ja, voorstellen in de inbox via een pull request |
| Codex | Leest `AGENTS.md` in de root van de repository | Ja, in de repository |
| Copilot in VS Code | Copilot Chat leest `AGENTS.md` | Ja, in de editor |
| Claude (claude.ai) | Project met de GitHub-koppeling op de kennismap, Sync na elke wijziging | Nee, geeft een voorstel als tekst |
| ChatGPT | Project met geüploade bestanden, of de GitHub-app voor gerichte vragen | Nee, de GitHub-app kan alleen lezen |

Twee bestanden doen het meeste werk:

- **`AGENTS.md`** is de ene set instructies voor alle tools. Zet instructies nooit los in een tool als ze ook in `AGENTS.md` horen.
- **`INDEX.md`** is het startpunt in de kennis. Elke tool begint daar en volgt de verwijzingen naar wat relevant is.

Voor Claude- en ChatGPT-projecten in de browser gebruik je dezelfde projectinstructie, bijvoorbeeld:

```text
Je werkt met de Multi-Mind. Begin bij INDEX.md. Gebruik alleen de gekoppelde,
gevalideerde kennis en noem de bronbestanden. Meld wat ontbreekt of tegenstrijdig is.
Nieuwe inzichten geef je aan het eind als Knowledge Push-voorstel in Markdown,
met title, scope, type, status: proposed, author, date en source.
Je schrijft zelf niets naar GitHub.
```

## Hoe AI's met elkaar communiceren

De tools praten niet rechtstreeks met elkaar. Ze communiceren via de repository:

1. Een sessie in Claude doet een **Knowledge Pull** en werkt met de gedeelde kennis.
2. Aan het eind stelt die sessie nieuwe kennis voor met **Knowledge Push**, in de inbox.
3. Een mens **valideert** het voorstel. Pas dan wordt het onderdeel van de gedeelde waarheid.
4. De volgende sessie, in ChatGPT, Codex of een andere Claude, start met een Pull en heeft die nieuwe kennis meteen.

Wat de een in ChatGPT uitzocht, kan de ander zo direct in Claude gebruiken. Het verschil met gedeelde chatgeschiedenis: alleen goedgekeurde uitkomsten gaan over, geen halve gedachten. Een gerichte Pull laadt bovendien alleen wat de taak nodig heeft, en dat scheelt tokens.

Kan een chat niet schrijven, zoals ChatGPT? Kopieer het Push-voorstel dan naar Claude Code en laat het daar in de juiste inbox zetten.

## Controleer of het werkt

Stel in twee tools dezelfde vraag:

```text
Voer Knowledge Pull uit voor deze taak: [taak]. Geef een contextbrief met per Mind
de bronbestanden die je gebruikte en wat ontbreekt. Wijzig niets.
```

Noemen beide tools dezelfde bronnen? Dan delen ze dezelfde waarheid. Verschillen ze, controleer dan of de tweede tool de laatste versie heeft (Sync, opnieuw uploaden of `git pull`). Een connector kan achterlopen op de nieuwste wijziging.

## Wat het niet is

- **Geen live synchronisatie:** Git deelt alleen opgeslagen en gepushte wijzigingen.
- **Geen toegang tot alles:** een gewone webchat ziet je lokale bestanden niet. Je kiest per project welke bronnen gekoppeld zijn.
- **Geen gedeeld geheugen tussen modellen:** een eigen tool die vanuit ChatGPT Claude om een tweede mening vraagt, kan wel, maar kost API-geld en deelt niet vanzelf geheugen. Pas zinvol als de bestanden en afspraken er al zijn.

## De volgende stap

Een gedeelde MCP-server kan later zoek- en voorstelacties aanbieden aan elke AI-omgeving die MCP ondersteunt, bijvoorbeeld `search_knowledge`, `get_context` en `propose_update`. Dan hoeft niemand meer handmatig bestanden te uploaden of te synchroniseren. Dat is een idee, nog geen bestaande implementatie, en toegang moet dan per gebruiker en project worden afgedwongen.

Lees verder:

- [De kennisflow: Pull, Push en Review](#kennisflow-pull-push-review)
- [AI-tools koppelen](#instructie-ai-tools-koppelen): stap voor stap.

## Bronnen

- [Claude GitHub-integratie](https://support.claude.com/en/articles/10167454-use-the-github-integration)
- [ChatGPT GitHub-integratie](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt)
- [AGENTS.md](https://agents.md/)
- [Model Context Protocol](https://modelcontextprotocol.io/)
