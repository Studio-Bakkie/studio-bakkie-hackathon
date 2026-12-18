# Project

Private repository per project. Kopieer de inhoud van `project-template/` naar een aparte private repository.

- `project-mind/`: projectkennis (start bij `project-mind/INDEX.md`)
- `src/`: optionele productcode, pas vullen bij implementatie
- `AGENTS.md` en `CLAUDE.md`: AI-instructies in de root
- `.claude/settings.json`: leestoegang tot `../multi-mind/organization-mind`, bewerken geblokkeerd
- `.claude/skills/`: wrappers `/knowledge-pull` en `/knowledge-push` die de centrale Skills uit de Organizational Mind lezen

Zet geen geheimen of wachtwoorden in deze repository.
