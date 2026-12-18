#!/usr/bin/env bash
# Bepaalt of een lijst gewijzigde paden (één per regel op stdin) alleen kennis is.
# Exit 0: alles is kennis (automatisch mergen). Exit 1: minstens één pad vraagt handmatige review.
# De regel staat beschreven in organization-mind/workflows/knowledge-review.md (Automatisch mergen).
set -uo pipefail

is_kennis() {
  local f="$1"
  # Agent-instructies sturen elke sessie: altijd handmatig.
  case "$f" in
    AGENTS.md|CLAUDE.md|*/AGENTS.md|*/CLAUDE.md) return 1 ;;
  esac
  # Verborgen mappen of bestanden (.github/, .claude/, .gitignore, hooks): handmatig.
  case "/$f" in
    */.*) return 1 ;;
  esac
  # Alleen de kennismappen.
  case "$f" in
    organization-mind/*|docs/*) ;;
    *) return 1 ;;
  esac
  # Alleen Markdown en afbeeldingen. Scripts, JSON, YAML, SVG enz.: handmatig.
  local lower="${f,,}"
  case "$lower" in
    *.md|*.png|*.jpg|*.jpeg|*.gif|*.webp) return 0 ;;
  esac
  return 1
}

geblokkeerd=0
while IFS= read -r pad; do
  [ -z "$pad" ] && continue
  if is_kennis "$pad"; then
    echo "kennis:      $pad"
  else
    echo "HANDMATIG:   $pad"
    geblokkeerd=1
  fi
done
exit "$geblokkeerd"
