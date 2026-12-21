---
titel: Multi-Mind opzetten vanaf nul
datum: 2026-12-16
themas: context-engineering, agentic-tools, git-github, samenwerken
samenvatting: Begin hier als je met een nieuw Claude-account of in een nieuwe organisatie een Multi-Mind wilt neerzetten. Je haalt de openbare starterset op, kiest je profiel en laat Claude de roadmap doorlopen tot de kennisbron staat.
artikel: multi-mind-architectuur
duur: 2 tot 3 uur, verspreid over een paar dagen
nodig: Een computer met Terminal, Claude Code, GitHub CLI, Een GitHub-account met tweestapsverificatie, De eigenaren van de organisatie voor een gesprek van 30 minuten
tools: github
outdated: Bouwt drie lagen met een lokale Personal Mind en een vast reviewmoment; nu zijn er vier lagen, automatische synchronisatie en de wekelijkse Kennisreview.
---

## Weet wat je gaat bouwen

- Een **Multi-Mind** is één private GitHub-repository met de gedeelde kennis van de organisatie. Elke AI-tool begint daar.
- Je bouwt drie lagen: de **Organizational Mind** (wat voor iedereen geldt), een **Project Mind** per project (in een eigen repository) en een **Personal Mind** per persoon (alleen lokaal).
- Nieuwe kennis gaat als voorstel naar een inbox. Een vast reviewmoment maakt er goedgekeurde kennis van.
- Alles wat je nodig hebt staat openbaar in de **starterset**: skills, templates, de workflow die kennis automatisch merget en de scripts voor rollen. Er staat geen kennis van een andere organisatie in. Bekijk vooraf elk bestand op de pagina [Starterset](starter.html).
- De volgorde komt uit de AI-roadmap: eerst het fundament (GitHub, toegang, clonen), dan de algemene kennis, pas daarna projecten.

## Kies je profiel

- Kies de **grootte**: duo (2 mensen), klein team (3 tot 15) of grote organisatie (meerdere teams).
- Kies de **toegang**:
  - **Licht**: iedereen mag kennis vastleggen.
  - **Gemiddeld**: eigenaren beslissen wat waar is, de rest stelt voor.
  - **Streng**: rechten per rol en per domein, afgedwongen in GitHub.
- Schrijf de eigenaren op met hun GitHub-login. Bij gemiddeld en streng ook wie een eigen domein heeft (bijvoorbeeld de designer voor `standards/design.md`).

> **Tip:** twijfel je tussen licht en gemiddeld? Kies gemiddeld. Een eigenaar kan altijd alles direct mergen, en bijdragers kunnen nog steeds vrij voorstellen.

## Zet GitHub klaar

- Volg [GitHub inrichten voor gedeelde kennis](#instructie-github-inrichten). Daar maak je de organisatie en de private repository `multi-mind` aan.
- Bij strenge toegang volg je daarna ook [Strenge toegang inrichten in GitHub](#instructie-github-strenge-toegang).
- Twijfel je over een persoonlijk account of een organisatie, en wat het kost? Lees [GitHub-account of -organisatie](#github-account-of-organisatie).

## Haal de starterset op

- Open Terminal en haal alleen de starterset op. `~/kennis` is een voorbeeld; elke map werkt. Kies je een andere, gebruik die dan overal waar hier `~/kennis` staat:

```bash
mkdir -p ~/kennis && cd ~/kennis
git clone --depth 1 --filter=blob:none --sparse https://github.com/Studio-Bakkie/studio-bakkie-hackathon.git multi-mind-starter
cd multi-mind-starter && git sparse-checkout set shared/learning-heroes/starter
ls shared/learning-heroes/starter/multi-mind
```

- Je ziet `organization-mind`, `project-template`, `personal-template`, `AGENTS.md`, `CLAUDE.md` en `README.md`. De map `.github` is verborgen; `ls -a` laat hem zien.
- Clone ook je eigen lege repository, als dat nog niet gebeurde:

```bash
cd ~/kennis
gh repo clone <organisatie>/multi-mind
```

## Laat Claude de Multi-Mind neerzetten

- Start Claude in je eigen repository:

```bash
cd ~/kennis/multi-mind
claude
```

- Plak deze prompt. Vul je organisatie, profiel en eigenaren in:

```prompt
Zet in deze lege repository een Multi-Mind op met de starterset in ~/kennis/multi-mind-starter/shared/learning-heroes/starter/multi-mind.
Organisatie: <naam>. Profiel: <duo|klein|groot> + <licht|gemiddeld|streng>. Eigenaren (GitHub-logins): <login>, <login>. Domeinen (alleen bij gemiddeld of streng): <pad>: <login>.

1. Lees eerst shared/learning-heroes/starter/README.md en daarna in de starterset AGENTS.md, organization-mind/INDEX.md en organization-mind/workflows/knowledge-review.md.
2. Kopieer de hele starterset, inclusief .github (cp -R <starterset>/. .). Heeft de repository al een main met commits, werk dan op branch setup/multi-mind.
3. Zet de naam van de organisatie in README.md, AGENTS.md en organization-mind/organization.md. Verzin geen andere inhoud: laat de lege secties leeg.
4. Rollen: bij licht verwijder je .github/kennis-rollen.voorbeeld.txt. Bij gemiddeld of streng hernoem je het naar .github/kennis-rollen.txt en vul je de eigenaren en domeinen in; laat de regel voor de inbox staan tenzij ik iets anders zeg.
5. Controleer dat alle links in INDEX.md werken en dat er geen namen of besluiten van een andere organisatie in staan.
6. Laat me de boomstructuur en de diff zien en commit. Is de repository nog leeg (nog geen main), push dan direct naar main: een pull request kan pas als main bestaat. Anders: push de branch en open één pull request. Merge niets zelf: een PR die .github wijzigt, merget een eigenaar.
Vraag het me als iets niet duidelijk is, in plaats van te gokken.
```

- Was de repository leeg, dan staat de eerste versie nu direct op `main`. Laat een eigenaar de diff toch nog even lezen.
- Werkte je op een branch, laat een eigenaar de pull request lezen en mergen.
- Haal daarna de hoofdversie op: `git switch main && git pull`.

## Controleer dat automatisch mergen werkt

- Open op GitHub de repository, dan **Settings > Actions > General**. Zet onder **Workflow permissions** de optie **Read and write permissions** aan en vink **Allow GitHub Actions to create and approve pull requests** aan.
- Laat iemand een klein voorstel als PR openen, met deze prompt in Claude:

```prompt
Volg organization-mind/skills/knowledge-push/SKILL.md voor dit inzicht: "We gebruiken één Multi-Mind als gedeelde kennisbron voor alle AI-tools." Schrijf één record in organization-mind/inbox/, commit op een branch, push en open een PR. Merge niets zelf.
```

- Binnen een minuut hoort de PR vanzelf te mergen. Bekijk anders het tabblad **Actions**: daar staat per bestand `kennis` of `HANDMATIG`, en bij rollen `direct` of `WACHT OP EIGENAAR`.

## Koppel je AI-tool en vul de eerste kennis

- Volg [AI-tools koppelen aan dezelfde kennis](#instructie-ai-tools-koppelen) voor de tool die je gebruikt.
- Laat elke collega de repository clonen met [Een GitHub-repository clonen](#instructie-repository-clonen).
- Vul samen met de eigenaren `organization.md` en één standaard. Doe dat als voorstel via de inbox, zodat je meteen de wekelijkse review oefent: [Een wekelijkse kennisreview houden](#instructie-kennisreview-houden).
- Daarna volg je de roadmap verder: het eerste project ([Een eerste project kiezen en aansluiten](#instructie-eerste-project-kiezen)), het harnas en opschalen. Elke stap op de roadmap heeft een knop **Kopieer prompt voor Claude**.

## Klaar als

- Je eigen `multi-mind` heeft `organization-mind/` met index, skills en inbox, plus `project-template/`, `personal-template/` en `.github/`.
- Er staan geen namen of besluiten van een andere organisatie in.
- Een voorstel in de inbox is vanzelf gemerged (of wacht bewust op een eigenaar, bij gemiddeld of streng buiten de inbox).
- Iedereen kan in een nieuwe Claude-sessie de index ophalen met Knowledge Pull.
