# Gedeelde instellingen voor de kennis-hooks (Multi-Mind).
# Alleen lezen en lokaal loggen. Deze scripts committen of pushen nooit.
#
# Persoonlijke instellingen staan in config.sh naast dit bestand (aangemaakt door
# install.sh, niet in Git). Omgevingsvariabelen gaan voor config.sh.
KENNIS_DIR="$HOME/.claude/hooks/kennis"
[ -f "$KENNIS_DIR/config.sh" ] && . "$KENNIS_DIR/config.sh"

# Map met de repo's van je organisatie; multi-mind staat daarin.
KENNIS_ROOT="${KENNIS_ROOT:-$HOME/kennis}"
KENNIS_MM="${KENNIS_MM:-$KENNIS_ROOT/multi-mind}"
# Optioneel: lokale Personal Mind. Bestaat de map niet, dan doet hij niet mee.
KENNIS_PERSONAL="${KENNIS_PERSONAL:-$HOME/personal-mind}"
KENNIS_LOG="$KENNIS_DIR/kennis.log"
KENNIS_WACHTRIJ="$HOME/.claude/kennis-wachtrij"

klog() { printf '%s %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*" >> "$KENNIS_LOG" 2>/dev/null; }

# Alleen actief in de kennismap en (als die bestaat) de Personal Mind.
in_scope() {
  case "$1" in
    "$KENNIS_ROOT"|"$KENNIS_ROOT"/*) return 0 ;;
  esac
  if [ -d "$KENNIS_PERSONAL" ]; then
    case "$1" in
      "$KENNIS_PERSONAL"|"$KENNIS_PERSONAL"/*) return 0 ;;
    esac
  fi
  return 1
}

# Voer een commando uit met een harde tijdslimiet (macOS heeft geen 'timeout').
run_timeout() {
  local t=$1; shift
  "$@" & local p=$!
  ( sleep "$t"; kill "$p" 2>/dev/null ) >/dev/null 2>&1 & local w=$!
  wait "$p"; local rc=$?
  kill "$w" 2>/dev/null; wait "$w" 2>/dev/null
  return $rc
}

# Telt conceptrecords die lokaal klaarstaan maar nog niet in Git zitten.
open_concepten() {
  local cwd=$1 org=0 proj=0 wacht=0 top
  if [ -d "$KENNIS_MM/.git" ]; then
    org=$(git -C "$KENNIS_MM" ls-files --others --exclude-standard -- 'organization-mind/inbox/*.md' 2>/dev/null | grep -vc '/README.md$')
  fi
  top=$(git -C "$cwd" rev-parse --show-toplevel 2>/dev/null)
  if [ -n "$top" ] && [ -d "$top/project-mind/inbox" ]; then
    proj=$(git -C "$top" ls-files --others --exclude-standard -- 'project-mind/inbox/*.md' 2>/dev/null | grep -vc '/README.md$')
  fi
  wacht=$(find "$KENNIS_WACHTRIJ" -name '*.md' -type f 2>/dev/null | wc -l | tr -d ' ')
  printf 'organisatie-inbox: %s, project-inbox: %s, wachtrij: %s' "$org" "$proj" "$wacht"
}
