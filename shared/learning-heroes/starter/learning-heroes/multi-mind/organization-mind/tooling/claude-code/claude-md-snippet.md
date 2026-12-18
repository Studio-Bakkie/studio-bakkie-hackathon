<!-- kennisflow:begin (beheerd door multi-mind/organization-mind/tooling/claude-code/install.sh) -->
## Kennis vastleggen (Multi-Mind)
Geldt alleen in __KENNIS_ROOT__/ en, als die bestaat, __KENNIS_PERSONAL__/.

- Sessiestart: een hook doet een veilige `git pull --ff-only` van multi-mind en vraagt om knowledge-pull. Volg die instructie bij het eerste taakverzoek dat projectkennis raakt.
- Beoordeel zelf tijdens het werk of er een push-waardig moment is: een afgeronde taak, een genomen besluit, een geleerde les of een herbruikbare aanpak. Geen timer, geen push per prompt. Kleine stappen en losse vragen tellen niet.
- Op zo'n moment schrijf je direct een conceptrecord met de template `__KENNIS_MM__/organization-mind/skills/knowledge-push/templates/knowledge-record.md` (frontmatter title, scope, type, status: proposed, author, date, source). Een inzicht per bestand, naam `JJJJ-MM-DD-korte-slug.md`. Meld het in een regel.
- Bestemming:
  - Herbruikbaar, en zakelijke klantkennis (klantnaam in de titel): `multi-mind/organization-mind/inbox/`. Geen secrets en geen persoonsgegevens van deelnemers of van mensen bij klanten.
  - Deelnemersgegevens of intern materiaal van een klant: `project-mind/inbox/` van de projectrepo.
  - Persoonlijke voorkeur: `__KENNIS_PERSONAL__/inbox/`, alleen als de gebruiker dat in deze sessie heeft toegestaan.
  - Wordt schrijven naar multi-mind geweigerd (deny-regel in projectrepo's): schrijf naar `~/.claude/kennis-wachtrij/organization/` en zeg dat. Omzeil een deny-regel nooit via Bash.
- Tijdens het werk: alleen nieuwe bestanden in een inbox, geen git add, commit of push. Nooit bestaande gevolgde bestanden in multi-mind wijzigen; approved bestanden veranderen alleen in de wekelijkse review.
- Bij /k-push volg je de skill `knowledge-push` op `main`:
  - Organisatie-inbox in multi-mind: op een branch committen, pushen en één PR openen. Alleen kennis (Markdown in `organization-mind/`), dan merget die automatisch. Nooit zelf mergen.
  - Project-inbox: commit en PR in de projectrepo; een mens reviewt en merget.
  - Personal Mind: blijft lokaal, nooit pushen.
- Hooks bij samenvatten (PreCompact) en een periodieke check bij Stop vragen om open inzichten vast te leggen. Volg die kort op en antwoord met een regel als er niets is.
<!-- kennisflow:end -->
