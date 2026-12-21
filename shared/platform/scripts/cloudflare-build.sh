#!/usr/bin/env bash
# Build voor Cloudflare Pages van de hackathonsite (repo studio-bakkie-hackathon).
# Instellingen in Cloudflare Pages: build command `bash shared/platform/scripts/cloudflare-build.sh`,
# build output directory `_site`, omgevingsvariabele NODE_VERSION=22.
# De statische hackathonpagina's gaan ongewijzigd mee; per merk in shared/thema/merken.json met een
# inhoud-map komt de Astro-versie in _site/shared/<merk>/ (in plaats van de oude pagina's).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
OUT="$ROOT/_site"
rm -rf "$OUT" && mkdir -p "$OUT"
(cd "$ROOT" && tar --exclude=./.git --exclude=./_site --exclude=./shared/platform --exclude=node_modules -cf - .) | tar -xf - -C "$OUT"
cd "$ROOT/shared/platform"
npm ci
for merk in $(node -e "for (const m of require('../thema/merken.json').merken) console.log(m.id)"); do
  [ -d "../inhoud/$merk" ] || continue
  MERK="$merk" npm run build
  rm -rf "$OUT/shared/$merk" && cp -R "dist/$merk" "$OUT/shared/$merk"
done
echo "Klaar: $OUT"
