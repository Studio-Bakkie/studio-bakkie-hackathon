---
titel: Stacki, Astro en Claude in slides
datum: 2026-12-08
themas: stackkeuze, design-naar-code, agentic-tools
samenvatting: De kern van het Stacki-onderzoek om samen doorheen te scrollen: wat het is, hoe het werkt met Claude en waar het tegenover Webflow staat.
artikel: stacki-astro-claude
---

<!-- stijl: titel -->
# Stacki, Astro en Claude

Kunnen we websites bouwen met een visuele editor, terwijl de code van ons blijft?

---

<!-- stijl: licht -->
## Stacki in één zin

Een gratis, open-source visuele builder die bovenop Astro-code werkt. Je bewerkt op een canvas, de uitvoer is gewone code in je eigen project.

- **Canvas:** pagina's, stijlen en content live bewerken
- **Code:** wijzigingen worden schone .astro-bestanden
- **Git:** branches en commits, pushen naar GitHub
- **Publiceren:** naar Cloudflare of Vercel

---

<!-- stijl: cijfer -->
**40%**

sneller, met 90% minder JavaScript dan een vergelijkbare site. Zo meet de [Astro-documentatie](https://docs.astro.build/en/concepts/why-astro) het zelf, dus een claim van de maker.

---

<!-- stijl: donker -->
## Zo werkt het met Claude

- **Lokale bestanden:** Claude maakt de site als bestanden, Stacki leest ze
- **AI-paneel:** draait op Claude Code, je geeft een sectie mee als context
- **Docs-server:** Astro heeft een officiële MCP-server met actuele documentatie
- **Effect:** in één test 5 van 5 taken goed met de server, 3 van 5 zonder

---

<!-- stijl: licht -->
## Webflow of Stacki

| | Webflow | Stacki (Astro) |
| --- | --- | --- |
| Bouwen | Visueel in de Designer | Live canvas, uitvoer is code |
| Code | Bij het platform | In je eigen repository |
| CMS | Ingebouwd | Content collections of Sanity |
| Hosting | Ingebouwd | Cloudflare of Vercel |
| Kennis nodig | Webflow zelf | Git, code en vaak de terminal |

---

<!-- stijl: foam -->
## Wat kost het per maand

- **Webflow Basic:** $15 bij jaarbetaling
- **Webflow Premium:** $25 bij jaarbetaling
- **Stacki Starter:** $0, open source
- **Stacki Team:** $24
- **Astro:** $0, MIT-licentie
- **Hosting:** niet onderzocht

---

<!-- stijl: oranje -->
## Ons voorlopige oordeel

Voor klantsites die een team zelf beheert, blijft Webflow waarschijnlijk makkelijker. Voor eigen projecten waar we de code willen bezitten en met AI bouwen, is Stacki interessant.

---

<!-- stijl: licht -->
## Nog uitzoeken

- [ ] Hoe stabiel is Stacki bij versie 1.0.12?
- [ ] Wat kost de Studio-variant voor samenwerking?
- [ ] Hoeveel terminalwerk zit er in een eerste testproject?
- [ ] Kunnen klanten zelf content aanpassen in een Astro-site?

---

<!-- stijl: donker -->
## Volgende stap

Eén klein eigen project in Stacki bouwen met Claude Code, en bijhouden waar het schuurt.
