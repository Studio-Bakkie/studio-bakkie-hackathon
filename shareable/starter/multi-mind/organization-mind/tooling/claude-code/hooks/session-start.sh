#!/bin/bash
# SessionStart: veilige pull van multi-mind en instructie om knowledge-pull te doen.
. "$HOME/.claude/hooks/kennis/common.sh"
input=$(cat)
src=$(printf '%s' "$input" | jq -r '.source // "startup"')
cwd=$(printf '%s' "$input" | jq -r '.cwd // empty')
[ -z "$cwd" ] && cwd="${CLAUDE_PROJECT_DIR:-$PWD}"
in_scope "$cwd" || exit 0

pull_status() {
  [ -d "$KENNIS_MM/.git" ] || { echo "overgeslagen (multi-mind niet gevonden)"; return; }
  local br; br=$(git -C "$KENNIS_MM" symbolic-ref --short HEAD 2>/dev/null)
  [ "$br" = "main" ] || { echo "overgeslagen (branch is '$br', niet main)"; return; }
  if ! git -C "$KENNIS_MM" diff --quiet 2>/dev/null || ! git -C "$KENNIS_MM" diff --cached --quiet 2>/dev/null; then
    echo "overgeslagen (lokale wijzigingen in gevolgde bestanden)"; return
  fi
  local before after out
  before=$(git -C "$KENNIS_MM" rev-parse --short HEAD 2>/dev/null)
  out=$(GIT_TERMINAL_PROMPT=0 run_timeout 15 git -C "$KENNIS_MM" pull --ff-only --quiet origin main 2>&1)
  if [ $? -ne 0 ]; then
    klog "pull mislukt: $(printf '%s' "$out" | head -1)"
    echo "mislukt of te traag (offline?), lokale versie $before gebruikt"; return
  fi
  after=$(git -C "$KENNIS_MM" rev-parse --short HEAD 2>/dev/null)
  if [ "$before" = "$after" ]; then echo "al actueel ($after)"; else echo "bijgewerkt $before -> $after"; fi
}

open=$(open_concepten "$cwd")

case "$src" in
  compact)
    ctx="Kennis-vangnet na samenvatten: als de samenvatting een sectie 'Open kennisconcepten' bevat met inzichten die nog niet als bestand zijn weggeschreven, schrijf die nu als conceptrecords volgens 'Kennis vastleggen' in ~/.claude/CLAUDE.md en noem de bestanden in een regel. Geen open concepten: zeg er niets over. Lokaal klaar: $open."
    klog "session-start compact cwd=$cwd"
    ;;
  *)
    st=$(pull_status)
    klog "session-start $src cwd=$cwd pull=$st"
    ctx="Kennis-sync bij sessiestart: multi-mind pull $st. Voer bij het eerste taakverzoek in deze sessie dat projectkennis of organisatiekennis raakt eerst de skill knowledge-pull uit (alleen lezen, niets schrijven) en geef een brief van maximaal vijf regels met bronpaden, conflicten en gaten. Daarna pas aan de taak beginnen. Losse vragen zonder projectcontext: overslaan. Lokaal klaarstaande conceptrecords die nog niet in een PR zitten: $open. Noem dat aantal kort in de brief als het niet nul is."
    ;;
esac

jq -n --arg c "$ctx" '{hookSpecificOutput:{hookEventName:"SessionStart",additionalContext:$c}}'
exit 0
