#!/bin/bash
# PreCompact: stdout wordt instructie voor de samenvatting. Blokkeert nooit.
. "$HOME/.claude/hooks/kennis/common.sh"
input=$(cat)
cwd=$(printf '%s' "$input" | jq -r '.cwd // empty')
in_scope "${cwd:-$PWD}" || exit 0
klog "pre-compact trigger=$(printf '%s' "$input" | jq -r '.trigger // "?"')"
cat <<'TXT'
Neem in de samenvatting een aparte sectie "Open kennisconcepten" op. Zet daarin elk push-waardig inzicht uit dit gesprek (afgeronde taak, genomen besluit, geleerde les, herbruikbare aanpak) dat nog niet als conceptrecord-bestand is weggeschreven: een tot twee zinnen per inzicht, met bron en voorgestelde scope (organization, project of personal). Noem ook de conceptbestanden die al wel zijn geschreven. Klantkennis mag in organisatie-inzichten (met de klantnaam); geen secrets en geen persoonsgegevens van deelnemers of van mensen bij klanten.
TXT
exit 0
