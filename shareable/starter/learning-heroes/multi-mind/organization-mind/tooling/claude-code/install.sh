#!/bin/bash
# Installeert de kennisflow voor Claude Code (Multi-Mind) in ~/.claude.
# Idempotent: opnieuw draaien geeft hetzelfde resultaat en voegt niets dubbel toe.
# Maakt eerst een back-up van alles wat het wijzigt. Commit of pusht nooit.
set -euo pipefail

SRC="$(cd "$(dirname "$0")" && pwd)"
CLAUDE_DIR="$HOME/.claude"
ROOT="$HOME/kennis"
PERSONAL="$HOME/personal-mind"
WITH_CLAUDE_MD=0
FORCE=0
DRY=0
ZOU=""

usage() {
  cat <<TXT
Gebruik: $(basename "$0") [opties]

  --root PAD        Map waarin multi-mind en de projectrepo's staan
                    (standaard: $ROOT)
  --personal PAD    Map van je lokale Personal Mind (optioneel, standaard: $PERSONAL)
  --claude-md       Zet ook het blok "Kennis vastleggen" in ~/.claude/CLAUDE.md
  --force           Overschrijf ook skills die je zelf hebt aangepast (na back-up)
  --dry-run         Laat alleen zien wat er zou gebeuren
  -h, --help        Deze uitleg
TXT
}

while [ $# -gt 0 ]; do
  case "$1" in
    --root) ROOT="${2:?--root heeft een pad nodig}"; shift 2 ;;
    --personal) PERSONAL="${2:?--personal heeft een pad nodig}"; shift 2 ;;
    --claude-md) WITH_CLAUDE_MD=1; shift ;;
    --force) FORCE=1; shift ;;
    --dry-run) DRY=1; ZOU="(dry-run, zou) "; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Onbekende optie: $1" >&2; usage >&2; exit 2 ;;
  esac
done

ROOT="${ROOT%/}"; PERSONAL="${PERSONAL%/}"
MM="$ROOT/multi-mind"
STAMP="$(date '+%Y%m%d-%H%M%S')"
BACKUP="$CLAUDE_DIR/backups/kennis-$STAMP"

say()  { printf '%s\n' "$*"; }
doe()  { if [ "$DRY" = 1 ]; then say "  [dry-run] $*"; else "$@"; fi; }

backup() { # backup <bestand-of-map>
  local f=$1 rel
  [ -e "$f" ] || return 0
  rel="${f#$CLAUDE_DIR/}"
  doe mkdir -p "$BACKUP/$(dirname "$rel")"
  doe cp -Rp "$f" "$BACKUP/$rel"
  say "  ${ZOU}back-up: $BACKUP/$rel"
}

vul_in() { # vul_in <bron> -> stdout, placeholders vervangen
  sed -e "s|__KENNIS_ROOT__|$ROOT|g" \
      -e "s|__KENNIS_MM__|$MM|g" \
      -e "s|__KENNIS_PERSONAL__|$PERSONAL|g" "$1"
}

plaats() { # plaats <bron> <doel> <altijd|beheerd>
  local src=$1 dst=$2 beleid=$3 tmp
  tmp="$(mktemp)"; vul_in "$src" > "$tmp"
  if [ -f "$dst" ] && cmp -s "$tmp" "$dst"; then
    say "  ongewijzigd: $dst"; rm -f "$tmp"; return 0
  fi
  if [ -f "$dst" ] && [ "$beleid" = beheerd ] && [ "$FORCE" != 1 ] \
     && ! grep -qE 'snelkoppeling|wrapper op user-niveau' "$dst"; then
    say "  OVERGESLAGEN (eigen versie gevonden, gebruik --force): $dst"
    rm -f "$tmp"; return 0
  fi
  backup "$dst"
  doe mkdir -p "$(dirname "$dst")"
  doe cp "$tmp" "$dst"
  rm -f "$tmp"
  say "  ${ZOU}geplaatst: $dst"
}

# 1. Vereisten
say "Controle"
for b in git jq; do
  command -v "$b" >/dev/null 2>&1 || { say "  $b ontbreekt. Installeer het eerst (jq: 'brew install jq', vanaf macOS 15 standaard aanwezig)."; exit 1; }
done
if [ -d "$MM/.git" ]; then say "  multi-mind gevonden: $MM"
else say "  LET OP: geen multi-mind op $MM. De hooks doen dan niets tot je hem daar clonet (of gebruik --root)."; fi
[ "$DRY" = 1 ] && say "  dry-run: er wordt niets gewijzigd"

# 2. Hooks
say "Hooks"
for f in common.sh session-start.sh pre-compact.sh stop.sh session-end.sh; do
  plaats "$SRC/hooks/$f" "$CLAUDE_DIR/hooks/kennis/$f" altijd
  doe chmod +x "$CLAUDE_DIR/hooks/kennis/$f"
done
cfg_tmp="$(mktemp)"
cat > "$cfg_tmp" <<CFG
# Persoonlijke instellingen voor de kennis-hooks. Aangemaakt door install.sh.
KENNIS_ROOT="$ROOT"
KENNIS_PERSONAL="$PERSONAL"
CFG
if [ -f "$CLAUDE_DIR/hooks/kennis/config.sh" ] && cmp -s "$cfg_tmp" "$CLAUDE_DIR/hooks/kennis/config.sh"; then
  say "  ongewijzigd: $CLAUDE_DIR/hooks/kennis/config.sh"
else
  backup "$CLAUDE_DIR/hooks/kennis/config.sh"
  doe cp "$cfg_tmp" "$CLAUDE_DIR/hooks/kennis/config.sh"
  say "  ${ZOU}geplaatst: $CLAUDE_DIR/hooks/kennis/config.sh"
fi
rm -f "$cfg_tmp"
doe mkdir -p "$CLAUDE_DIR/hooks/kennis/state" "$CLAUDE_DIR/kennis-wachtrij/organization"

# 3. Skills
say "Skills"
for s in k-pull k-push knowledge-pull knowledge-push; do
  plaats "$SRC/skills/$s/SKILL.md" "$CLAUDE_DIR/skills/$s/SKILL.md" beheerd
done

# 4. settings.json: hooks samenvoegen, niets dubbel, rest ongemoeid
say "settings.json"
SETTINGS="$CLAUDE_DIR/settings.json"
cur="$(mktemp)"; new="$(mktemp)"
if [ -f "$SETTINGS" ]; then cp "$SETTINGS" "$cur"; else echo '{}' > "$cur"; fi
jq empty "$cur" 2>/dev/null || { say "  $SETTINGS is geen geldige JSON. Herstel dat eerst; er is niets gewijzigd."; exit 1; }
jq -s '
  .[0] as $cur | .[1] as $add
  | $cur
  | .hooks = (reduce ($add.hooks | to_entries[]) as $e ((.hooks // {});
      (.[$e.key] // []) as $ex
      | [$ex[]?.hooks[]?.command] as $have
      | .[$e.key] = $ex + [ $e.value[] | select(([.hooks[].command] - $have) == [.hooks[].command]) ]
    ))
' "$cur" "$SRC/settings-snippet.json" > "$new"
if cmp -s <(jq -S . "$cur") <(jq -S . "$new"); then
  say "  ongewijzigd: hooks stonden er al"
else
  backup "$SETTINGS"
  doe mkdir -p "$CLAUDE_DIR"
  doe cp "$new" "$SETTINGS"
  say "  ${ZOU}hooks toegevoegd aan $SETTINGS"
fi
rm -f "$cur" "$new"

# 5. CLAUDE.md
say "CLAUDE.md"
CMD="$CLAUDE_DIR/CLAUDE.md"
blok="$(mktemp)"; vul_in "$SRC/claude-md-snippet.md" > "$blok"
if [ "$WITH_CLAUDE_MD" != 1 ]; then
  say "  niet aangepast. Voeg het blok zelf toe, of draai opnieuw met --claude-md:"
  say "  $SRC/claude-md-snippet.md"
elif [ -f "$CMD" ] && grep -q 'kennisflow:begin' "$CMD"; then
  out="$(mktemp)"
  awk -v blokfile="$blok" '
    /kennisflow:begin/ { while ((getline l < blokfile) > 0) print l; skip=1; next }
    /kennisflow:end/   { skip=0; next }
    !skip { print }
  ' "$CMD" > "$out"
  if cmp -s "$out" "$CMD"; then say "  ongewijzigd: blok staat er al"
  else backup "$CMD"; doe cp "$out" "$CMD"; say "  ${ZOU}blok bijgewerkt in $CMD"; fi
  rm -f "$out"
elif [ -f "$CMD" ] && grep -q '^## Kennis vastleggen' "$CMD"; then
  say "  OVERGESLAGEN: $CMD heeft al een eigen sectie 'Kennis vastleggen' zonder markers."
  say "  Vervang die met de hand door $SRC/claude-md-snippet.md als je wilt."
else
  backup "$CMD"
  if [ "$DRY" = 1 ]; then say "  [dry-run] blok toevoegen aan $CMD"
  else
    { [ -s "$CMD" ] && printf '\n'; cat "$blok"; } >> "$CMD"
    say "  blok toegevoegd aan $CMD"
  fi
fi
rm -f "$blok"

say ""
say "Klaar. Start Claude Code opnieuw in $ROOT om de hooks te laden."
[ -d "$BACKUP" ] && say "Back-ups: $BACKUP"
exit 0
