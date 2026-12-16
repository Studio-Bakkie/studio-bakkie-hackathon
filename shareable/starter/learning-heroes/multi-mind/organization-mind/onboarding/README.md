# Onboarding: nieuwe mensen aansluiten op de Multi-Mind

Status: proposed. Startversie voor het aansluiten van nieuwe mensen.

Doel: iemand werkt binnen een uur met Claude en ChatGPT die de kennis van Learning Heroes kennen, zonder zelf met git te werken. Alles gebeurt in één sessie: de beheerder doet het technische werk, de nieuwe persoon klikt alleen.

| Bestand | Waarvoor |
| --- | --- |
| Dit bestand | De checklist voor de sessie, in vier fases |
| [claude-project.md](claude-project.md) | Claude-project aanmaken en koppelen aan GitHub, met de projectinstructie om te plakken |
| [chatgpt-project.md](chatgpt-project.md) | Hetzelfde voor ChatGPT |
| [kennis-ophalen.md](kennis-ophalen.md) | Bestaande chats en historie omzetten in voorstellen voor de Multi-Mind |
| [deep-scan.md](deep-scan.md) | Grondige route: per belangrijke chat alles eruit halen, met kennis per klant en review van persoonlijke punten |

## Twee routes: kennisdeler of bouwer

Kies per persoon. De meeste mensen zijn kennisdeler; een lokale kopie is dan niet nodig.

| | Kennisdeler | Bouwer |
| --- | --- | --- |
| Voor wie | Wie kennis gebruikt en aanvult, zoals de eigenaren | Wie met Claude Code bouwt, ontwerpt of de Multi-Mind beheert |
| Nodig | GitHub-account, Claude, eventueel ChatGPT | Daarnaast Claude Code, `git` en de GitHub CLI op de eigen computer |
| Lokale map | Geen | Een clone van `multi-mind` in een map naar keuze |
| Lezen | Claude-project en ChatGPT-project, gekoppeld aan GitHub | Idem, plus Claude Code in de lokale map |
| Vastleggen | Claude Code op het web (claude.ai/code), dat een PR naar `inbox/` opent | Claude Code lokaal, met `/k-push` |
| Automatisch | Claude Code op het web werkt altijd met de nieuwste versie; het Claude-project na Sync | Hooks halen bij elke start de nieuwste versie op en vangen concepten op ([tooling/claude-code](../tooling/claude-code/README.md)) |

Wat alleen met projecten **wel** kan: alle kennis lezen, ernaar vragen, teksten in de juiste toon schrijven en kennisvoorstellen opstellen. Wat **niet** kan: vanuit een Claude- of ChatGPT-project zelf naar GitHub schrijven. Daarvoor is Claude Code nodig, op het web of lokaal. Wie dat niet wil, stuurt voorstellen naar de beheerder.

### Bouwer: lokaal in een map naar keuze

Alleen bouwers hebben een lokale kopie nodig. De map kies je zelf; `~/kennis` is alleen de standaard. Wil je een andere, vervang dan `~/kennis` op de eerste regel, bijvoorbeeld door `~/Documents/kennis`. Zet `multi-mind` en je projectrepositories naast elkaar in die map:

```bash
KENNIS=~/kennis
mkdir -p "$KENNIS" && cd "$KENNIS"
gh repo clone Learning-Heroes-033/multi-mind
bash multi-mind/organization-mind/tooling/claude-code/install.sh --root "$KENNIS" --claude-md
```

- **Staat `multi-mind` al ergens anders?** Gebruik die map: draai `install.sh` met `--root` naar de map waarin `multi-mind` staat. Git werkt in elke map.
- **Map verplaatsen?** Verplaats de hele map (`mv`), draai daarna `install.sh --root <nieuwe map>` opnieuw en start Claude Code vanuit de nieuwe plek. Eerdere Claude Code-gesprekken blijven bij het oude pad horen.
- **Lokale map met bestanden, maar een lege repository op GitHub?** Koppel de map in plaats van te clonen: `git init -b main`, `git add -A`, `git commit`, `git remote add origin ...` en `git push -u origin main`.

## Hoe het samenhangt

- **Lezen** gaat vanzelf via de projecten: Claude en ChatGPT lezen `organization-mind/` uit GitHub.
- **Vastleggen** doe je door het tegen Claude te zeggen ("leg dit vast als kennisvoorstel"). Claude Code zet het als voorstel in `inbox/`; dat merget automatisch.
- **Waarheid maken** gebeurt in de wekelijkse review met de eigenaren ([workflows/knowledge-review.md](../workflows/knowledge-review.md)).

Wat niet automatisch gaat: een Claude-project haalt wijzigingen pas op als iemand op **Sync** klikt. Spreek af dat je dat doet na de vrijdagreview of als Claude iets ouds zegt. ChatGPT en Claude Code lezen GitHub steeds opnieuw en hebben dit niet.

## De sessie in fases (ongeveer 90 minuten)

Er is geen voorbereiding nodig: alles gebeurt op de dag zelf. Zorg dat iedereen een laptop heeft en kan inloggen op Claude, ChatGPT en de eigen mail. Wachtwoorden typt ieder zelf.

### Fase 1: Accounts en toegang (20 min)

- [ ] **Exports starten.** Laat ieder meteen de data-export in Claude en ChatGPT aanvragen (zie [kennis-ophalen.md](kennis-ophalen.md)). Die komen tijdens de sessie per mail binnen. De downloadlink verloopt na 24 uur.
- [ ] **GitHub-accounts.** Wie nog geen account heeft, maakt er een op github.com. De beheerder nodigt ze uit in de organisatie (Settings, People, Invite member) en geeft schrijfrecht op `multi-mind`. Zij accepteren via de mail.
- [ ] **Rollen.** De beheerder zet hun logins in `.github/kennis-rollen.txt` (eigenaar of domein) via een PR en merget die zelf. Die merget niet automatisch.
- [ ] **GitHub koppelen.** Controleer dat de Claude GitHub App op de organisatie toegang heeft tot `multi-mind` (github.com, organisatie, Settings, GitHub Apps). Koppel daarna GitHub in Claude (Instellingen, Connectors) en in ChatGPT (Apps) en sta `multi-mind` toe.

Klaar als: iedereen kan `multi-mind` op github.com openen.

### Fase 2: Projecten inrichten (25 min)

- [ ] **Claude-project.** Kies eerst: één gedeeld project (Claude Team) of een eigen project per persoon. Volg [claude-project.md](claude-project.md).
- [ ] **ChatGPT-project.** Volg [chatgpt-project.md](chatgpt-project.md).
- [ ] **Claude Code voor vastleggen.** Open claude.ai/code en kies `multi-mind`. Dit is de plek waar voorstellen naar GitHub gaan.
- [ ] **Alleen voor bouwers:** clone `multi-mind` in een map naar keuze en installeer de hooks (zie "Bouwer: lokaal in een map naar keuze").

Klaar als: "Wat staat er in onze INDEX en wat is nog leeg?" in Claude en ChatGPT een goed antwoord geeft, en "doe een knowledge pull" werkt in Claude Code.

### Fase 3: Kennis ophalen (30 tot 45 min)

- [ ] Ieder stelt de vaste vraag uit [kennis-ophalen.md](kennis-ophalen.md) in een gewone chat in Claude en ChatGPT, eventueel aangevuld met de exports.
- [ ] Laat Claude Code er voorstellen van maken voor `organization.md` en `identiteit/`.
- [ ] Loop ze samen door: accepteren, aanpassen of afwijzen. Waar jullie het oneens zijn, kiezen de eigenaren.

Klaar als: er een PR met de eerste versie van organisatie en identiteit klaarstaat.

### Fase 4: Afspraken en afronden (10 min)

- [ ] De eigenaren mergen de PR uit fase 3. Daarna Sync in elk Claude-project.
- [ ] Spreek de wekelijkse review af: vrijdag, 30 minuten, en wie hem draait.
- [ ] Spreek af: Sync klikken na elke review, en voorstellen vastleggen via Claude Code.

Klaar als: iedereen weet waar de kennis staat, hoe je iets vastlegt en wanneer de review is.

## Daarna

- [ ] Ging iets mis of duurde iets lang? Pas dit bestand aan via een voorstel in de inbox.

## Grenzen

- Klantkennis mag in de Multi-Mind, in `klanten/` (zie [klanten/README.md](../klanten/README.md)). Nooit gegevens van deelnemers of van mensen bij klanten, wachtwoorden of privézaken. Exports van chats blijven op je eigen computer.
- De GitHub-koppeling in ChatGPT kan alleen lezen. Vastleggen loopt via Claude Code.
- Menu-namen in Claude en ChatGPT veranderen geregeld. Klopt een stap niet meer, zoek dan op de helppagina's van Claude en OpenAI en pas dit bestand aan.
