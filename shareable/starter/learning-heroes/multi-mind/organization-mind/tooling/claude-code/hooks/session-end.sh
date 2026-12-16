#!/bin/bash
# SessionEnd: kan het model niet meer aanroepen. Alleen loggen wat er lokaal klaarstaat.
. "$HOME/.claude/hooks/kennis/common.sh"
input=$(cat)
cwd=$(printf '%s' "$input" | jq -r '.cwd // empty')
in_scope "${cwd:-$PWD}" || exit 0
sid=$(printf '%s' "$input" | jq -r '.session_id // empty')
klog "session-end reason=$(printf '%s' "$input" | jq -r '.reason // "?"') sid=$sid open=[$(open_concepten "${cwd:-$PWD}")]"
[ -n "$sid" ] && rm -f "$KENNIS_DIR/state/$sid"
exit 0
