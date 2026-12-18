#!/bin/bash
# Stop: periodieke herinnering om push-waardige inzichten als concept vast te leggen.
# Blokkeert alleen als er sinds de vorige check genoeg werk is gedaan en genoeg tijd verstreken is.
. "$HOME/.claude/hooks/kennis/common.sh"
MIN_MINUTEN="${KENNIS_STOP_MINUTEN:-40}"
MIN_TOOLS="${KENNIS_STOP_TOOLS:-25}"
input=$(cat)
[ "$(printf '%s' "$input" | jq -r '.stop_hook_active // false')" = "true" ] && exit 0
cwd=$(printf '%s' "$input" | jq -r '.cwd // empty')
in_scope "${cwd:-$PWD}" || exit 0
sid=$(printf '%s' "$input" | jq -r '.session_id // empty')
tp=$(printf '%s' "$input" | jq -r '.transcript_path // empty')
[ -n "$sid" ] && [ -f "$tp" ] || exit 0

state="$KENNIS_DIR/state/$sid"
now=$(date +%s)
total=$(wc -l < "$tp" | tr -d ' ')
if [ ! -f "$state" ]; then echo "$total $now" > "$state"; exit 0; fi
read -r last_line last_time < "$state"
[ "$total" -lt "$last_line" ] && last_line=0

nieuw=$(tail -n +"$((last_line + 1))" "$tp")
# Al een concept geschreven sinds de vorige check? Dan teller resetten zonder te storen.
if printf '%s' "$nieuw" | grep -Eq '"file_path":"[^"]*(/inbox/|/kennis-wachtrij/)[^"]*\.md"'; then
  echo "$total $now" > "$state"; exit 0
fi
tools=$(printf '%s' "$nieuw" | grep -o '"type":"tool_use"' | wc -l | tr -d ' ')
minuten=$(( (now - last_time) / 60 ))
if [ "$tools" -ge "$MIN_TOOLS" ] && [ "$minuten" -ge "$MIN_MINUTEN" ]; then
  echo "$total $now" > "$state"
  klog "stop-herinnering sid=$sid tools=$tools minuten=$minuten"
  jq -n --arg r "Kennis-check (automatisch, sinds de vorige check $minuten minuten en $tools acties): is er sindsdien een push-waardig moment geweest (afgeronde taak, besluit, les, herbruikbare aanpak)? Zo ja: schrijf het als conceptrecord volgens 'Kennis vastleggen' in ~/.claude/CLAUDE.md en meld in een regel welk bestand. Zo nee: antwoord alleen 'Geen nieuwe kennisconcepten.' Geen git-commits, geen push." '{decision:"block",reason:$r}'
  exit 0
fi
exit 0
