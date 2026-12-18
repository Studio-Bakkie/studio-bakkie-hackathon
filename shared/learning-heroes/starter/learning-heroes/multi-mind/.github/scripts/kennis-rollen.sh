#!/usr/bin/env bash
# Bepaalt per gewijzigd pad of de auteur van een PR het direct mag laten mergen.
#
# Gebruik:
#   kennis-rollen.sh <login> < paden.txt   exit 0: alles mag direct. exit 1: wacht op een eigenaar.
#   kennis-rollen.sh --eigenaren            print de eigenaren, één per regel.
#
# Rollenbestand: .github/kennis-rollen.txt (of KENNIS_ROLLEN=<pad>).
# De regel staat beschreven in organization-mind/workflows/knowledge-review.md (Rollen).
# Dit script bekijkt alleen rollen. Of een pad kennis is, bepaalt kennis-check.sh.
set -uo pipefail

ROLLEN="${KENNIS_ROLLEN:-$(dirname "$0")/../kennis-rollen.txt}"

eigenaren=()
domein_paden=()
domein_logins=()

trim() { local s="$1"; s="${s#"${s%%[![:space:]]*}"}"; s="${s%"${s##*[![:space:]]}"}"; printf '%s' "$s"; }

if [ -f "$ROLLEN" ]; then
  while IFS= read -r regel || [ -n "$regel" ]; do
    regel="${regel%%#*}"
    regel="$(trim "$regel")"
    [ -z "$regel" ] && continue
    case "$regel" in
      eigenaar:*)
        login="$(trim "${regel#eigenaar:}")"
        [ -n "$login" ] && eigenaren+=("${login,,}")
        ;;
      domein\ *:*)
        rest="${regel#domein }"
        pad="$(trim "${rest%%:*}")"
        logins="$(trim "${rest#*:}")"
        logins="${logins//,/ }"
        domein_paden+=("$pad")
        domein_logins+=(" ${logins,,} ")
        ;;
      *)
        echo "Onbekende regel in $ROLLEN: $regel" >&2
        exit 2
        ;;
    esac
  done < "$ROLLEN"
  geen_rollen=0
else
  geen_rollen=1
fi

if [ "${1:-}" = "--eigenaren" ]; then
  [ "$geen_rollen" = 1 ] && exit 0
  printf '%s\n' "${eigenaren[@]}"
  exit 0
fi

auteur="${1:-}"
auteur="${auteur,,}"
if [ -z "$auteur" ]; then
  echo "Gebruik: $0 <login> < paden.txt" >&2
  exit 2
fi

if [ "$geen_rollen" = 1 ]; then
  echo "Geen rollenbestand ($ROLLEN): iedereen is eigenaar."
  exit 0
fi

is_eigenaar=0
for e in "${eigenaren[@]}"; do
  [ "$e" = "$auteur" ] && is_eigenaar=1
done

mag() {
  local f="$1" i pad
  [ "$is_eigenaar" = 1 ] && { echo "eigenaar"; return 0; }
  for i in "${!domein_paden[@]}"; do
    pad="${domein_paden[$i]}"
    case "$pad" in
      */) [[ "$f" == "$pad"* ]] || continue ;;
      *)  [ "$f" = "$pad" ] || continue ;;
    esac
    if [[ "${domein_logins[$i]}" == *" * "* || "${domein_logins[$i]}" == *" $auteur "* ]]; then
      echo "domein $pad"; return 0
    fi
  done
  return 1
}

wacht=0
while IFS= read -r f; do
  [ -z "$f" ] && continue
  if reden="$(mag "$f")"; then
    echo "direct ($reden):  $f"
  else
    echo "WACHT OP EIGENAAR:  $f"
    wacht=1
  fi
done
exit "$wacht"
