# Shared: een kennisbank per bedrijf (white-label)

Shared is het deelbare deel van de hackathonsite: een kennisbank over gedeeld AI-geheugen (Multi-Mind) met een overzicht, research, skills, starterset, AI-roadmap en migratie. Elk bedrijf krijgt zijn eigen versie, met eigen huisstijl en net iets andere inhoud. In de navigatie van de hackathonsite staat een dropdown **Shared** met een keuze per bedrijf.

## Mappen

| Map | Wat |
| --- | --- |
| `thema/` | Eén themabestand per merk (kleuren, fonts, knoppen), logo's, `merken.json` en `voorbeeld.html`. Zie `thema/README.md`. |
| `learning-heroes/` | Klantmap van Learning Heroes ("AI Harnas"). Bron van hun openbare kennisbank. Zie `learning-heroes/CLAUDE.md`. |
| `merk.py` | Nieuw bedrijf maken, de Shared-dropdown bijwerken en een klantmap exporteren. |
| `platform/` | Nieuw (21 december 2026): Shared in Astro, met componenten en inhoud in lagen. Vervangt stap voor stap de klantmappen. Zie `platform/README.md`. |
| `inhoud/` | De teksten voor het Astro-platform, per laag (`basis/`, `<merk>/`). |
| `SYNC.md` | Hoe de omgeving van Learning Heroes gelijk blijft met deze repo. |

De oude map `../shareable/` bevat alleen nog doorverwijzingen naar `learning-heroes/`.

## Een nieuw bedrijf

1. Thema: kopieer `thema/standaard.css` naar `thema/<id>.css` en pas de waarden aan. Zet het logo in `thema/logo-<id>.svg`.
2. Voeg het bedrijf toe aan `thema/merken.json` (id, naam, label voor de dropdown, css, logo, logomaten).
3. `python3 shared/merk.py nieuw <id> --van learning-heroes` maakt `shared/<id>/` met het nieuwe merk en zet het bedrijf in de Shared-dropdown.
4. Pas de inhoud aan: overzicht (`index.html`), artikelen, instructies, starterset en de URL's naar de repo van het bedrijf. Draai `python3 build.py` in de klantmap.
5. Eigen site voor het bedrijf: `python3 shared/merk.py export <id> <map>` schrijft een zelfstandige kopie (met `thema/` en `.nojekyll`) voor hun eigen repository.

Controleer het merk in de styleguide, sectie 10 Thema's.

## Afspraken

- Geen hexcodes in de pagina's, alleen tokens (`thema/README.md`).
- Alle pagina's krijgen `noindex, nofollow`: de sites horen niet in Google (Lars, 18 december 2026).
- De klantmap is de bron; de repo van het bedrijf is een export. Werk die niet los bij.
- Inhoud die voor alle bedrijven gelijk is, staat nu nog per klantmap. Komt er een tweede bedrijf bij, haal die dan naar een gedeelde basis, zodat een wijziging maar op één plek hoeft.
