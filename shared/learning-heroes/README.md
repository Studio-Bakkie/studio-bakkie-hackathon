# Multi-Mind kennisbank

Kennisbank over gedeelde AI-kennis (Multi-Mind): een overzicht, research-artikelen en slides, skills en een starterset om zelf een Multi-Mind op te zetten.

Live: https://learning-heroes-033.github.io/multi-mind-kennisbank/

## Lokaal bekijken

```bash
python3 -m http.server 8000
```

Open daarna http://localhost:8000/.

## Na wijzigingen

Pas de markdown in `posts/`, `slides/`, `instructies/` of `starter/` aan en draai:

```bash
python3 build.py
```

Dat schrijft `posts.json` en de starterset-bestanden opnieuw en controleert alle verwijzingen; het moet eindigen met "alles klopt". Zie `CLAUDE.md` voor de werkwijze.
