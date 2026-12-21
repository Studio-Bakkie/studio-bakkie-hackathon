// Skillspagina: overzicht met zoeken en labels, uitleg in een venster en de installatieprompt.
(() => {
  // De categorieën, plugins en installatiegegevens staan in inhoud/<merk>/site/skills-catalogus.json.
  const { CATS, PLUGINS, INST } = /*CATALOGUS*/{};
  const pickable = p => INST[p.naam] && INST[p.naam].t !== 'none';
  const TICK = '<span class="tick" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg></span>';
  function pickHtml(p) {
    if (!pickable(p)) return '<span class="pick-none" title="Deze skills zitten standaard in Claude. Je hoeft niets te installeren.">Standaard in Claude</span>';
    return `<label class="pick"><input type="checkbox" data-pick="${esc(p.naam)}" aria-label="${esc(p.naam)} installeren">${TICK}<span>Installeren</span></label>`;
  }

  const LVL = { kern: 'Essentieel', handig: 'Handig', optioneel: 'Optioneel' };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CHEV = '<svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  const root = document.getElementById('cats');
  root.innerHTML = CATS.map(c => {
    const ps = PLUGINS.filter(p => p.cat === c.id);
    return `<div class="cat" id="cat-${c.id}" data-cat="${c.id}">
      <div class="cat-head"><h3>${esc(c.naam)}</h3><p>${esc(c.lead)}</p><span class="count mono pill"></span></div>
      <div class="plugins">${ps.map((p, i) => {
        const id = `p-${c.id}-${i}`;
        const label = p.n ? `${p.n} ${p.n === 1 ? 'skill' : 'skills'}` : 'Alleen koppeling';
        return `<article class="plugin${p.wide ? ' wide' : ''}" data-lvl="${p.lvl}" data-key="${esc(p.naam)}">
          <div class="p-top">
            <div class="p-meta"><span class="lvl ${p.lvl}"><span class="dot ${p.lvl}" style="${p.lvl === 'kern' ? 'background:var(--paper)' : p.lvl === 'handig' ? 'background:var(--foam)' : ''}"></span>${LVL[p.lvl]}</span><span class="src">${esc(p.bron)}</span>${pickHtml(p)}</div>
            <h4>${esc(p.naam)} <small>${esc(p.maker)} &middot; ${label}</small></h4>
            <p class="p-wat">${esc(p.wat)}</p>
            <div class="p-install">${esc(p.install)}</div>
          </div>
          <button class="p-toggle" type="button" aria-expanded="false" aria-controls="${id}"><span>Waarvoor en wanneer</span>${CHEV}</button>
          <div class="p-skills" id="${id}">
            <div class="sk sk-head"><span>Skill</span><span>Waarvoor</span><span>Wanneer</span></div>
            ${p.skills.map(s => `<div class="sk" data-text="${esc((s.join(' ') + ' ' + p.naam + ' ' + p.wat).toLowerCase())}"><span class="name">${esc(s[0])}</span><span>${esc(s[1])}</span><span class="wanneer">${esc(s[2])}</span></div>`).join('')}
          </div>
        </article>`;
      }).join('')}</div>
    </div>`;
  }).join('');

  root.addEventListener('click', e => {
    const b = e.target.closest('.p-toggle'); if (!b) return;
    const card = b.closest('.plugin'); const open = !card.classList.contains('open');
    card.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
  });

  let lvl = 'alle';
  const q = document.getElementById('q');
  const chips = document.querySelectorAll('.chip[data-lvl]');
  chips.forEach(ch => ch.addEventListener('click', () => {
    lvl = ch.dataset.lvl; chips.forEach(c => c.setAttribute('aria-pressed', c === ch)); apply();
  }));
  q.addEventListener('input', apply);

  function mark(el, terms) {
    if (!el.dataset.orig) el.dataset.orig = el.textContent;
    let h = esc(el.dataset.orig);
    terms.forEach(t => { if (t) h = h.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); });
    el.innerHTML = h;
  }
  function apply() {
    const terms = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0, plugins = 0;
    document.querySelectorAll('.cat').forEach(cat => {
      let catCount = 0;
      cat.querySelectorAll('.plugin').forEach(card => {
        const okLvl = lvl === 'alle' || card.dataset.lvl === lvl;
        let rows = 0;
        card.querySelectorAll('.sk:not(.sk-head)').forEach(r => {
          const hit = terms.every(t => r.dataset.text.includes(t));
          r.hidden = !hit; if (hit) rows++;
          r.querySelectorAll('span').forEach(s => mark(s, terms));
        });
        const vis = okLvl && rows > 0;
        card.hidden = !vis;
        if (vis) { catCount += rows; plugins++; }
        const tog = card.querySelector('.p-toggle');
        if (terms.length && vis) { card.classList.add('open'); tog.setAttribute('aria-expanded', 'true'); }
      });
      cat.hidden = catCount === 0;
      cat.querySelector('.count').textContent = catCount ? `${catCount} ${catCount === 1 ? 'regel' : 'regels'}` : '';
      shown += catCount;
    });
    document.getElementById('empty').classList.toggle('show', shown === 0);
    document.getElementById('result').textContent = (terms.length || lvl !== 'alle') ? `${plugins} ${plugins === 1 ? 'plugin' : 'plugins'}, ${shown} ${shown === 1 ? 'regel' : 'regels'}` : '';
  }
  apply();

  // Picker in het installatieblok
  document.getElementById('pk-groups').innerHTML = CATS.map(c => {
    const ps = PLUGINS.filter(p => p.cat === c.id && pickable(p));
    if (!ps.length) return '';
    return `<div class="pk-group"><h4>${esc(c.naam)}</h4><div class="pk-list">${ps.map(p =>
      `<label class="pk-item"><input type="checkbox" data-pick="${esc(p.naam)}">${TICK}<span class="dot ${p.lvl}" aria-hidden="true"></span>${esc(p.naam)}</label>`).join('')}</div></div>`;
  }).join('');

  // Selectie
  const KEY = 'shareable-skills-keuze';
  const PRESET = {
    kern: p => p.lvl === 'kern',
    handig: p => p.lvl !== 'optioneel',
    alles: () => true,
    niets: () => false,
  };
  let picked;
  try { const saved = JSON.parse(localStorage.getItem(KEY)); if (Array.isArray(saved)) picked = new Set(saved.filter(n => PLUGINS.some(p => p.naam === n && pickable(p)))); } catch {}
  if (!picked) picked = new Set(PLUGINS.filter(p => pickable(p) && PRESET.handig(p)).map(p => p.naam));

  function syncPicks() {
    document.querySelectorAll('input[data-pick]').forEach(i => { i.checked = picked.has(i.dataset.pick); });
    document.querySelectorAll('.plugin[data-key]').forEach(c => c.classList.toggle('picked', picked.has(c.dataset.key)));
    try { localStorage.setItem(KEY, JSON.stringify([...picked])); } catch {}
    renderPrompt();
  }
  document.addEventListener('change', e => {
    const i = e.target.closest('input[data-pick]'); if (!i) return;
    i.checked ? picked.add(i.dataset.pick) : picked.delete(i.dataset.pick);
    syncPicks();
  });
  document.querySelectorAll('.pk-preset').forEach(b => b.addEventListener('click', () => {
    picked = new Set(PLUGINS.filter(p => pickable(p) && PRESET[b.dataset.preset](p)).map(p => p.naam));
    syncPicks();
  }));

  // Prompt opbouwen uit de selectie
  function buildPrompt(sel) {
    const by = t => sel.filter(p => INST[p.naam].t === t);
    const cli = by('cli'), dir = by('dir'), mm = by('mm');
    const mks = [...new Set(cli.map(p => INST[p.naam].mk).filter(Boolean))];
    const con = [...new Set(sel.flatMap(p => INST[p.naam].con || []))].concat('Claude Docs');
    const out = [`Installeer de volgende skills voor de Multi-Mind in deze Claude Code-omgeving: ${sel.map(p => p.naam).join(', ')}. Werk de stappen in volgorde af. Gaat een stap mis, ga dan door en meld het aan het eind.`];
    let n = 0;
    if (mks.length) out.push(`${++n}. Voeg deze plugin-marketplaces toe. Sla over wat er al staat.\n` + mks.map(m => `claude plugin marketplace add ${m}`).join('\n'));
    if (cli.length) out.push(`${++n}. Installeer deze plugins. Sla over wat al geinstalleerd is.\n` + cli.map(p => `claude plugin install ${INST[p.naam].id}`).join('\n'));
    if (dir.length) {
      const names = dir.map(p => p.naam);
      const list = names.length > 1 ? names.slice(0, -1).join(', ') + ' en ' + names.at(-1) : names[0];
      let t = `${++n}. ${names.length > 1 ? 'Deze plugins staan' : 'Deze plugin staat'} alleen in de Anthropic Directory van claude.ai: ${list}. Zoek ${names.length > 1 ? 'ze' : 'hem'} op in de plugincatalogus en laat me ${names.length > 1 ? 'ze' : 'hem'} aanzetten. Lukt dat niet, zeg dan dat ik ${names.length > 1 ? 'ze' : 'hem'} aanzet via claude.ai, Instellingen, Plugins.`;
      if (names.includes('WordPress MCP Adapter')) t += ' De WordPress MCP Adapter heeft daarna het adres van de site nodig (WP_MCP_URL). Vraag me daarom.';
      out.push(t);
    }
    if (mm.length) out.push(`${++n}. Multi-Mind-skills. Zoek de lokale clone van github.com/<organisatie>/multi-mind (standaard ~/kennis/multi-mind) en werk die bij met git switch main en git pull --ff-only. Vind je de clone niet, vraag dan waar die staat. Draai daarin bash organization-mind/tooling/claude-code/install.sh --claude-md --dry-run, laat me zien wat het zou doen en draai het na mijn akkoord zonder --dry-run. Dat zet knowledge-pull, knowledge-push, /k-pull, /k-push en de kennis-hooks neer. Maak daarna voor knowledge-review een kleine skill in ~/.claude/skills/knowledge-review/SKILL.md, met dezelfde name en description als het origineel. De inhoud zegt alleen: lees en volg multi-mind/organization-mind/skills/knowledge-review/SKILL.md (met het volledige pad). Kopieer de inhoud niet, zodat het centraal bijgewerkt blijft.`);
    out.push(`${++n}. Rond af met claude plugin list en een tabel met per onderdeel: naam, status en wat ik nog zelf moet doen. Zet daaronder welke connectors ik moet aanzetten via claude.ai, Instellingen, Connectors: ${con.join(', ')}. Koppelingen binnen plugins autoriseer ik via /mcp. Zeg dat ik daarna een nieuwe sessie start.`);
    out.push('Wijzig verder niets aan mijn instellingen en installeer niets dat hier niet staat.');
    return out.join('\n\n');
  }
  const code = document.getElementById('prompt'), btn = document.getElementById('copy'), label = btn.querySelector('span');
  function renderPrompt() {
    const sel = PLUGINS.filter(p => picked.has(p.naam));
    const skills = sel.reduce((a, p) => a + p.n, 0);
    document.getElementById('pk-count').textContent = `${sel.length} ${sel.length === 1 ? 'onderdeel' : 'onderdelen'}, ${skills} skills en commando's`;
    document.getElementById('prompt-label').textContent = `Prompt voor Claude Code · ${sel.length} gekozen`;
    code.textContent = sel.length ? buildPrompt(sel) : 'Kies hierboven minstens een onderdeel om een prompt te maken.';
    btn.disabled = !sel.length;
  }
  syncPicks();

  // Kopieerknop
  btn.addEventListener('click', async () => {
    const text = code.textContent.replace(/\n$/, '');
    try { await navigator.clipboard.writeText(text); }
    catch { const r = document.createRange(); r.selectNodeContents(code); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); document.execCommand('copy'); sel.removeAllRanges(); }
    btn.classList.add('done'); label.textContent = 'Gekopieerd';
    clearTimeout(btn._t); btn._t = setTimeout(() => { btn.classList.remove('done'); label.textContent = 'Kopieer'; }, 1800);
  });

  // Skills uitgelegd: kaart opent modal met de hele uitleg
  const exModal = document.getElementById('ex-modal');
  const exBody = document.getElementById('ex-body');
  document.querySelectorAll('.ex-card').forEach(card => card.addEventListener('click', () => {
    exBody.replaceChildren(document.getElementById('ex-' + card.dataset.ex).content.cloneNode(true));
    exBody.querySelector('h2').id = 'ex-title';
    exModal.showModal(); exModal.scrollTop = 0;
  }));
  exModal.addEventListener('click', e => {
    if (e.target === exModal || e.target.closest('.ex-close') || e.target.closest('[data-close]')) exModal.close();
  });
})();
