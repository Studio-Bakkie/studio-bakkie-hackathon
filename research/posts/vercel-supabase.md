---
titel: Vercel en Supabase: waar draait de app, waar leeft de data
datum: 2026-12-08
bijgewerkt: 2026-12-08
themas: stackkeuze, git-github, kwaliteit-oplevering
samenvatting: Vercel en Supabase zijn twee lagen van één stack. Vercel host de site of app, Supabase bewaart de data. Wanneer heb je welke nodig, en hoe loopt de keten van lokaal naar productie?
status: lopend
---

Dit artikel legt uit wat Vercel en Supabase elk doen, hoe ze samenwerken en wanneer Studio Bakkie ze nodig heeft. Het hoort bij de [beslisgids productlevering](#beslisgids-productlevering), waar beide in de keten staan.

## Samenvatting

Vercel en Supabase zijn geen alternatieven voor elkaar, maar twee lagen van één stack. Vercel beantwoordt de vraag "waar draait onze app?", Supabase de vraag "waar leeft onze data?".

- **Websites:** Astro, GitHub en Vercel zijn genoeg.
- **Webapps:** voeg Supabase toe zodra er inlog, gedeelde data of een eigen kennisplatform nodig is.

## Vercel: waar de app draait

Vercel is hosting en cloud-infrastructuur. Volgens [Vercel](https://vercel.com/docs) zelf levert het:

- **Websitehosting en domeinbeheer:** de site staat online op je eigen domein
- **Automatische deployments:** elke push naar GitHub maakt een nieuwe build
- **Previewomgevingen:** elke wijziging krijgt een eigen link om te testen
- **Server-side functies:** code die op de server draait, bijvoorbeeld voor formulieren
- **Performance monitoring:** zien hoe snel de site is voor echte bezoekers

## Supabase: waar de data leeft

Supabase is een backend as a service. Volgens [Supabase](https://supabase.com/docs) zelf levert het:

- **PostgreSQL-database:** een volwaardige database per project
- **Gebruikersaccounts en authenticatie:** inloggen en rechten
- **Bestandsopslag:** uploads zoals afbeeldingen en documenten
- **Realtime synchronisatie:** wijzigingen direct zichtbaar bij andere gebruikers
- **Edge Functions:** eigen server-code dicht bij de data
- **Vector search:** zoeken op betekenis, de basis voor AI die eigen kennis ophaalt

## Van lokaal naar productie

De keten heeft vijf stappen. Elke stap heeft één taak.

| Stap | Tool | Wat er gebeurt |
| --- | --- | --- |
| Lokaal bouwen | VS Code met Claude Code of Codex, Astro, TypeScript, React | Schrijven, draaien en itereren |
| Versiebeheer | GitHub | Pushen, geschiedenis bijhouden, samenwerken via pull requests |
| Deployment | Vercel | Bij elke wijziging een build en een previewlink |
| Live | Vercel | Testen op de preview, feedback ophalen, dan live |
| Backend en data | Supabase | Database, inlog, opslag en realtime voor de live app |

De app op Vercel leest en schrijft data in Supabase via een API. De code zelf staat in GitHub, de data staat in Supabase.

## Praktijkvoorbeeld: Studio Bakkie Workspace

Een fictief voorbeeld: Lars en Mike bouwen een eigen platform voor [shared organisational memory](#shared-organisational-memory), met documenten, gedeelde AI-gesprekken en besluiten.

- **Vercel:** host de interface die we in de browser zien
- **Supabase:** beheert accounts, gesprekken, documenten, metadata en toegangsrechten
- **GitHub:** beheert de code en eventueel de gevalideerde kennisbank in Markdown

Zo loopt het als Mike een nieuw kennisdocument toevoegt:

1. Mike logt in op de site die op Vercel draait.
2. Supabase controleert zijn identiteit en rechten.
3. Mike maakt een nieuw kennisrecord aan.
4. Supabase slaat het op in de database.
5. Lars ziet het nieuwe record verschijnen in zijn interface.
6. Een gekoppelde AI kan de kennis ophalen en gebruiken.

## Wat dit betekent voor Studio Bakkie

- **Vercel nu onderzoeken** voor onze Astro-websites. Dat past bij route A en B uit de [beslisgids](#beslisgids-productlevering).
- **Supabase pas toevoegen** zodra we echt gebruikersaccounts, gedeelde applicatiedata of een eigen AI-kennisplatform nodig hebben. Dat is route C1 en C2.
- **Voor de eerste versie van ons gedeelde geheugen** zijn GitHub, Markdown en Obsidian genoeg. Vercel en Supabase worden pas interessant als we daar een eigen online app bovenop bouwen.

## Open vragen

- [ ] Wat kosten Vercel en Supabase voor ons gebruik, en waar ligt de grens van de gratis plannen?
- [ ] Hosten we Astro-sites op Vercel of op Cloudflare, dat Stacki ook ondersteunt?
- [ ] Waar staat de data van Supabase (regio), en wat betekent dat voor klanten met AVG-eisen?

## Logboek

- **2026-12-08:** eerste versie, uit het onderzoek van ronde 1.
