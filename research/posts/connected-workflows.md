---
titel: Connected Workflows: samenwerken met AI, GitHub en de Multi-Mind
datum: 2026-12-09
bijgewerkt: 2026-12-09
themas: samenwerken, git-github, context-engineering, mcp-skills-hooks, kwaliteit-oplevering
samenvatting: Individueel werken met Claude, ChatGPT en Stacki, gezamenlijk kennis en code beheren via GitHub. Automatiseer synchronisatiesignalen, kwaliteitscontroles en previews, met menselijke review.
status: lopend
---

Dit artikel bouwt voort op [Shared Organisational Memory](#shared-organisational-memory) en [Multi-Mind Architecture V1](#multi-mind-architecture-v1). Daar staat welke kennis waar hoort; hier staat hoe we die kennis en onze code tussen twee werkplekken synchroon houden. Alles hieronder is een voorstel: niets is al ingericht of getest.

## Het probleem: individueel werken, gezamenlijk ontwikkelen

Lars en Mike gebruiken allebei Claude, ChatGPT en lokale developmenttools. Het doel is niet dat iedere applicatie dezelfde informatie bevat, maar dat iedere applicatie met de juiste, actuele en gezaghebbende bron werkt.

| Informatie | Waar ontstaat het? | Waar bewaren we het? |
| --- | --- | --- |
| AI-gesprekken | Claude en ChatGPT | Individuele chatomgeving |
| Waardevolle inzichten | AI-sessies en onderzoek | Multi-Mind |
| Websitecode | Claude Code, Codex en Stacki | Projectrepository |
| Designbeslissingen | Figma, Stacki en AI | Project Mind |
| Gedeelde methodieken | Individuele experimenten | Organizational Mind |
| Grote documenten en assets | Lokale applicaties | Eventueel Dropbox, buiten Git-clones |

## Onze gezamenlijke werkomgeving

![Twee lokale werkomgevingen met gedeelde GitHub-repositories en afzonderlijke persoonlijke kennis](../slides/img/connected-workspace.webp)

GitHub vormt de verbindingslaag tussen onze lokale werkomgevingen. Obsidian, VS Code, Stacki en lokale AI-agents gebruiken dezelfde lokale bestanden. De Organizational Mind staat in `multi-mind/organization-mind/`; projectkennis staat in `project-mind/` binnen de betreffende projectrepository, naast de productcode. De Personal Mind blijft lokaal en privé. Zie [de drie Minds](#multi-mind-architecture-v1/the-three-minds) en, om de repositories lokaal te krijgen, [Een GitHub-repository clonen](#instructie-github-repository-clonen).

Reguliere AI-chats hebben niet automatisch toegang tot lokale bestanden. Daarvoor gebruiken we geselecteerde bronnen of geschikte connectors. Git synchroniseert uitsluitend opgeslagen, gecommitte en gepushte wijzigingen; het is geen live co-editingdienst.

## Claude en ChatGPT synchroniseren

| AI-omgeving | Verbinding met onze kennis |
| --- | --- |
| Claude Chat | GitHub-integratie en Projects |
| ChatGPT | GitHub-connector en Projects |
| Claude Code | Toegestane lokale repositories |
| Claude Cowork | Toegestane lokale mappen en connectors |
| Codex | Lokale of gekoppelde GitHub-repositories |
| Obsidian | Dezelfde lokale Markdown-bestanden |

![Knowledge Push en Pull verbinden individuele Claude- en ChatGPT-sessies via gereviewde kennis](../slides/img/connected-knowledge-sync.webp)

We synchroniseren niet alle gesprekken, maar de waardevolle uitkomsten. Dat scheelt ook tokens: een gerichte Knowledge Pull laadt alleen wat de taak nodig heeft, zie [Hoe komen de drie Minds samen?](#multi-mind-architecture-v1/hoe-komen-de-drie-minds-samen). Claude kan geselecteerde GitHub-bronnen aan een project koppelen en vernieuwen. De reguliere ChatGPT GitHub-connector is gericht op lezen en analyseren; schrijven vereist een daarvoor geschikte agent of integratie. Controleer per account de rechten, beschikbaarheid, branch en actualiteit van de bronnen. Een connector kan achterlopen op de nieuwste commit.

Het protocol zelf staat in [Knowledge Pull & Knowledge Push](#multi-mind-architecture-v1/knowledge-pull-knowledge-push); de stappen om ermee te werken in [Je Multi-Mind inrichten](#instructie-multi-mind-inrichten/7).

1. Knowledge Pull: haal relevante, toegestane en gevalideerde bronnen op.
2. Werk individueel in Claude, ChatGPT of een lokale agent.
3. Knowledge Push: maak een voorstel voor de juiste Mind-inbox, zonder vertrouwelijke informatie uit andere projecten.
4. Review het voorstel en publiceer goedgekeurde kennis via Git. Als de chat niet kan schrijven, exporteer Markdown en laat een bevoegde lokale agent het voorstel plaatsen.
5. De collega haalt de bijgewerkte kennis op en vernieuwt zo nodig de gekoppelde chatbronnen.

Persoonlijke voorstellen blijven in `~/personal-mind/inbox/` en gaan niet naar de bedrijfsrepository.

## Tegelijkertijd aan dezelfde website werken

![Twee taakbranches worden afzonderlijk getest en gereviewd voordat ze samenkomen op main](../slides/img/connected-parallel-development.webp)

Lars bouwt de homepage, Mike de navigatie. Beiden werken op een eigen taakbranch, vanuit een bijgewerkte `main`. Stem wijzigingen aan gedeelde componenten en globale CSS-tokens vooraf af.

1. Controleer `git status`; haal bij een schone werkmap de laatste main op met `git switch main && git pull --ff-only`.
2. Maak een taakbranch, bijvoorbeeld `git switch -c lars/homepage`.
3. Werk met Claude Code, Codex of Stacki in die werkmap. Sla bestanden op en vermijd gelijktijdige bewerking van hetzelfde bestand.
4. Controleer de diff, test, commit en push de branch.
5. Open een pull request, laat de ander reviewen en merge na goedkeuring.
6. Haal de nieuwe main op. Werk nog actieve taakbranches gecontroleerd bij met main en test opnieuw.

Nieuw met Git en de GitHub CLI? Begin met [Een GitHub-repository clonen](#instructie-github-repository-clonen).

| Commando | Functie |
| --- | --- |
| `git fetch` | Externe refs actualiseren zonder werkbestanden te wijzigen |
| `git pull` | Wijzigingen lokaal ophalen en integreren |
| `git commit` | Een lokaal herstelpunt maken |
| `git push` | Commits naar GitHub publiceren |
| `gh pr create` | Een pull request openen |

Branches voorkomen niet alle conflicten. Bij overlappende wijzigingen blijft gezamenlijke beoordeling nodig. Voor directe gezamenlijke codebewerking is een aparte live-collaborationtool nodig; gebruik dan één afgesproken branch en één eigenaar van commits.

## Welke synchronisatie kunnen we automatiseren?

![Automatiseringspipeline met menselijke controle bij publicatie en review](../slides/img/connected-automation-pipeline.webp)

### VS Code Auto Fetch

Schakel Git: Autofetch in via Settings, of voeg toe aan `settings.json`:

```json
{
  "git.autofetch": true,
  "git.autofetchPeriod": 300
}
```

VS Code controleert dan elke vijf minuten op externe updates (standaard is 180 seconden). Fetch wijzigt geen lokale werkbestanden; pull en conflictintegratie blijven bewuste acties.

### Claude Code Hooks

| Hook | Voorgestelde toepassing |
| --- | --- |
| `SessionStart` | Git-status, actieve branch en beschikbare updates controleren |
| `PostToolUse` | Gerichte controle van gewijzigde bestanden |
| `Stop` | Signaleren dat tests of opslag nog nodig zijn |
| `SessionEnd` | Eventueel lokale sessielog bijwerken |

Begin met een korte, read-only statuscheck van organisatie- en projectrepository. Geen automatische pulls, commits of conflictoplossing. Beperk hooks tot nuttige momenten; voer niet na iedere toolcall dure tests uit.

### GitHub Actions

![Pull request activeert build, kwaliteitschecks en review](../slides/img/connected-ci-review.webp)

Laat bij pull requests automatisch een Astro-productiebuild, codechecks en relevante tests uitvoeren. Voor de kennisrepository: Markdown-links, metadata en ongewenste gevoelige bestanden controleren. Zulke checks vereisen afzonderlijke configuratie en zijn geen garantie tegen datalekken. Stel waar het abonnement dit ondersteunt branch protection, verplichte checks en review in.

### Vercel Preview Deployments

![Afzonderlijke branchpreviews en goedgekeurde productieversie](../slides/img/connected-preview-deployments.webp)

Koppel de projectrepository aan Vercel. Gepushte taakbranches kunnen dan een eigen preview krijgen. Lars en Mike beoordelen elkaars werk in de browser, zonder lokaal te wisselen. Configureer main als productiebranch en beveilig vertrouwelijke previews. Automatische productiepublicatie volgt pas na de afgesproken merge en goedkeuring.

## Meerdere AI-agents op één computer

![Afzonderlijke Git worktrees isoleren gelijktijdige AI-sessies](../slides/img/connected-worktrees.webp)

Git worktrees bieden afzonderlijke werkmappen voor verschillende branches van dezelfde repository. Zo kunnen Claude Code en Codex parallel werken zonder direct dezelfde lokale bestanden te veranderen. Open Stacki alleen in de werkmap van de branch die je wilt bewerken. Controleer ook de relatieve paden naar de Organizational Mind, dependencies, lokale configuratie en developmentserverpoorten. Worktrees voorkomen geen latere mergeconflicten.

## Verdere automatisering met MCP en n8n

![Toekomstige gedeelde MCP-interface en gebeurtenisgestuurde n8n-workflows](../slides/img/connected-mcp-n8n.webp)

Een gedeelde MCP-server kan later zoek- en voorsteloperaties aanbieden aan ondersteunde AI-omgevingen, bijvoorbeeld `search_knowledge`, `get_context` en `propose_update`. Dit zijn voorgestelde interfaces, geen bestaande implementatie. Toegang moet per gebruiker, project en operatie worden afgedwongen.

| GitHub-gebeurtenis | Mogelijke n8n-actie |
| --- | --- |
| Nieuwe kennis in inbox | Reviewverzoek sturen |
| Pull request goedgekeurd | Collega informeren |
| Organizational Mind bijgewerkt | Samenvatting van nieuwe kennis genereren |
| Nieuwe werkdag | Overzicht gewijzigde projecten |
| Verouderd kennisdocument | Onderhoudsvoorstel aanmaken |

Gebruik webhooks of geplande controles, beperkte tokens en uitsluitend toegestane gegevens. Een automation mag voorstellen maken, maar niet zelfstandig ongetoetste kennis publiceren. MCP en n8n synchroniseren niet universeel de volledige chatgeschiedenis.

## Wat automatiseren we wel en niet?

| Proces | Aanpak |
| --- | --- |
| Nieuwe commits detecteren en Git-status controleren | Automatisch |
| Relevante context ophalen | Knowledge Pull, AI-ondersteund |
| Kennisvoorstellen genereren | AI-ondersteund |
| Lokale wijzigingen integreren | Gecontroleerd |
| Build, tests en previews | Automatisch |
| Reviewverzoeken en notificaties | Automatisch |
| Kennis goedkeuren en conflicten oplossen | Menselijk gecontroleerd |
| Persoonlijke kennis delen | Uitsluitend expliciete toestemming |
| Productie publiceren | Na goedkeuring automatisch uitvoerbaar |

## Implementatievoorstel voor Studio Bakkie

![Drie fasen: connected foundation, automated development en connected intelligence](../slides/img/connected-roadmap.webp)

**Fase 1, Connected Foundation:** persoonlijke GitHub-accounts, juiste repositoryrechten, connectors waar beschikbaar, afzonderlijke branches, Auto Fetch, Knowledge Pull & Push.

**Fase 2, Automated Development:** read-only SessionStart-hook, GitHub Actions, Vercel-previews en reviewnotificaties.

**Fase 3, Connected Intelligence:** gedeelde MCP-server en n8n, pas wanneer de handmatige workflow aantoonbaar beperkt.

### Eerste implementatiechecklist

- [ ] Beide persoonlijke GitHub-accounts verbinden met ondersteunde AI-integraties.
- [ ] Toegang tot de juiste private repositories en actualiteit van bronnen testen.
- [ ] VS Code Auto Fetch activeren.
- [ ] Knowledge Pull & Push gebruiken; persoonlijke context lokaal houden.
- [ ] Afzonderlijke taakbranches gebruiken.
- [ ] SessionStart-hook ontwikkelen en testen.
- [ ] GitHub Actions voor Astro-builds configureren.
- [ ] Vercel-previews koppelen en beveiligen.
- [ ] Review- en mergeregels vastleggen.
- [ ] Testen of gevalideerde kennis uit Claude bruikbaar is in ChatGPT en omgekeerd.

## Conclusie

GitHub blijft de centrale synchronisatielaag. We automatiseren repetitieve handelingen, niet de beslissingen over kwaliteit, waarheid en vertrouwelijkheid. De drie Minds blijven de bron van gedeelde en persoonlijke context, met een gecontroleerde overgang van individuele inzichten naar gezamenlijke kennis.

**Independent work. Synchronized knowledge. Automated collaboration.**

## Officiële documentatie

- [Claude GitHub-integratie](https://support.claude.com/en/articles/10167454-use-the-github-integration)
- [ChatGPT GitHub-integratie](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt)
- [VS Code Git](https://code.visualstudio.com/docs/sourcecontrol/overview)
- [Claude Code Hooks](https://code.claude.com/docs/en/hooks)
- [GitHub Actions](https://docs.github.com/en/actions)
- [Git worktree](https://git-scm.com/docs/git-worktree)
- [Vercel Git Deployments](https://vercel.com/docs/git)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [n8n](https://n8n.io/)

## Logboek

- **2026-12-09:** eerste voorstel voor synchronisatie en automatisering. Nog niet geïmplementeerd of getest binnen Studio Bakkie.
- **2026-12-09:** productclaims gecontroleerd tegen de officiële documentatie: VS Code-instellingen `git.autofetch` en `git.autofetchPeriod`, de vier Claude Code-hooks, Claude GitHub-sync in Projects, de ChatGPT GitHub-app (alleen lezen; schrijven via Codex), Vercel-previews per branch en Git worktrees. Verwijzingen naar de Multi-Mind-artikelen en Git-instructies toegevoegd.
