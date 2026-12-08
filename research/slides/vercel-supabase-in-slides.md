---
titel: Vercel en Supabase in slides
datum: 2026-12-08
themas: stackkeuze, git-github, kwaliteit-oplevering
samenvatting: Twee lagen van één stack: Vercel host de app, Supabase bewaart de data. Met de keten van lokaal naar productie en wanneer we wat nodig hebben.
artikel: vercel-supabase
---

<!-- stijl: titel -->
# Vercel en Supabase

Twee lagen van één stack. Waar draait onze app, en waar leeft onze data?

---

<!-- stijl: licht -->
## Twee lagen, twee vragen

- **Vercel, hosting:** waar draait onze applicatie?
- **Supabase, backend:** waar leeft onze data?
- **Samen:** de app op Vercel leest en schrijft data in Supabase

![Vercel en Supabase als twee lagen van één stack](slides/img/vercel-supabase.jpg)

### Gerelateerd

- [Vercel: waar de app draait](#vercel-supabase/vercel-waar-de-app-draait)
- [Supabase: waar de data leeft](#vercel-supabase/supabase-waar-de-data-leeft)

---

<!-- stijl: foam -->
## Wat elke laag doet

| Vercel | Supabase |
| --- | --- |
| Hosting en domeinen | PostgreSQL-database |
| Automatische deployments | Accounts en authenticatie |
| Previewomgevingen | Bestandsopslag |
| Server-side functies | Realtime synchronisatie |
| Performance monitoring | Vector search voor AI |

Zoals de makers het zelf beschrijven: [vercel.com](https://vercel.com/docs) en [supabase.com](https://supabase.com/docs).

---

<!-- stijl: donker -->
## Van lokaal naar productie

- **Lokaal bouwen:** VS Code met Claude Code of Codex, Astro, TypeScript
- **Versiebeheer:** commit en push naar GitHub
- **Deployment:** Vercel bouwt automatisch en maakt een previewlink
- **Live:** testen op de preview, dan live voor echte gebruikers
- **Data:** Supabase voor database, inlog, opslag en realtime

---

<!-- stijl: licht -->
## De keten in één beeld

Elke stap heeft één taak. De code staat in GitHub, de data in Supabase.

![Van lokaal naar productie: VS Code, GitHub, Vercel, live en Supabase](slides/img/lokaal-naar-productie.jpg)

### Gerelateerd

- [Van lokaal naar productie](#vercel-supabase/van-lokaal-naar-productie)
- [De keten in de beslisgids](#slides-beslisgids-in-slides/7)

---

<!-- stijl: licht -->
## Voorbeeld: Studio Bakkie Workspace

Fictief: een eigen platform voor gedeelde kennis. Zo loopt een nieuw document:

1. Mike logt in op de site op Vercel
2. Supabase controleert identiteit en rechten
3. Mike maakt een kennisrecord, Supabase slaat het op
4. Lars ziet het verschijnen, een gekoppelde AI kan het gebruiken

### Gerelateerd

- [Praktijkvoorbeeld](#vercel-supabase/praktijkvoorbeeld-studio-bakkie-workspace)
- [Shared organisational memory](#shared-organisational-memory)

---

<!-- stijl: oranje -->
## Websites: Astro, GitHub en Vercel. Webapps: voeg Supabase toe.

---

<!-- stijl: foam -->
## Wat het betekent voor ons

- **Nu:** Vercel onderzoeken voor onze Astro-websites (route A en B)
- **Later:** Supabase pas bij accounts, gedeelde data of een eigen AI-kennisplatform (route C1 en C2)
- **Gedeeld geheugen:** de eerste versie kan met GitHub, Markdown en Obsidian

### Gerelateerd

- [Beslisgids productlevering](#beslisgids-productlevering)
- [Open vragen](#vercel-supabase/open-vragen)
