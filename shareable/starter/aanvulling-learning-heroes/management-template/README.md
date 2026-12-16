# Management Mind

Een aparte private repository voor vertrouwelijke kennis van de eigenaren: managementgesprekken, afspraken tussen de eigenaren en gevoelige klantafspraken. Alleen de eigenaren kunnen hem lezen; andere medewerkers niet.

De Management Mind hoort bij de Multi-Mind, maar staat er bewust naast en niet in. Kennis mag van de organisatie-mind hierheen, nooit andersom zonder dat een eigenaar het herschrijft en zelf voorstelt.

## Wat hier staat

- `management-mind/gesprekken/`: managementgesprekken en afspraken tussen de eigenaren, met datum.
- `management-mind/klanten/`: gevoelige afspraken per klant die niet in `organization-mind/klanten/` mogen: tarieven, bedragen, contractafspraken, conflicten, de stand van een relatie.
- `management-mind/inbox/`: voorstellen, net als in de Multi-Mind. Een eigenaar verwerkt ze.

## Wat hier ook niet staat

- Gegevens van deelnemers (AVG): die blijven in de Project Mind van het traject.
- Gezondheid of privézaken van medewerkers, wachtwoorden, tokens en toegangscodes.
- Namen en contactgegevens van mensen bij klanten: noem de rol.

## Inrichten (eenmalig, door een eigenaar)

Een private repository is pas echt afgeschermd als twee instellingen van de GitHub-organisatie kloppen.

1. **Wie is eigenaar van de organisatie?** Eigenaren (Owner) van een GitHub-organisatie kunnen altijd elke repository openen, ook als ze er niet aan zijn toegevoegd. Maak alleen de mensen eigenaar die deze laag mogen zien. Ga naar `github.com/orgs/<organisatie>/people` en zet iedereen anders op Member.
2. **Basisrechten op No permission.** Ga naar `github.com/organizations/<organisatie>/settings/member_privileges` en zet *Base permissions* op **No permission**. Staat dit op Read, dan kan elk lid ook deze repository lezen. Geef daarna de andere repositories (zoals `multi-mind`) expliciet toegang, via een team voor alle medewerkers.
3. **De repository maken.** Maak in de organisatie een private repository `management-mind` en voeg alleen de eigenaren toe (of een team `management` met alleen hen). Kopieer de inhoud van deze map erin.
4. **Controleren.** Open de repository met een account dat geen eigenaar is: je krijgt een 404. Kijk bij *Settings, Collaborators and teams* wie toegang heeft.
5. **Claude en ChatGPT.** Maak voor de eigenaren een eigen project met alleen deze repository als bron, naast het project van de Multi-Mind. Deel dat project met niemand anders.

Lokaal clone je hem naast `multi-mind`, in dezelfde kennismap: `gh repo clone <organisatie>/management-mind`. Zo vindt Knowledge Push hem op `../management-mind/`.

## Hoe kennis hier binnenkomt

- **Kennismigratie:** de deep scan (`organization-mind/onboarding/deep-scan.md`) zet vertrouwelijke punten in deel 4, met label VERTROUWELIJK. Draait een eigenaar de scan, dan zet Knowledge Push deel 4 als voorstel in `management-mind/inbox/`. Draait een andere medewerker hem, dan blijft deel 4 op diens eigen computer en geeft die het rechtstreeks aan een eigenaar.
- **Tijdens het werk:** Knowledge Push herkent vertrouwelijke inzichten en stelt ze alleen hier voor, als de gebruiker toegang heeft. Anders noemt hij ze en schrijft hij niets weg.
- **Review:** de eigenaren lopen de inbox samen door, net als de wekelijkse review van de Multi-Mind.
