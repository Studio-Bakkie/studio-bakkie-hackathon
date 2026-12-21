// Researchpagina: overzicht, artikelen, slides en instructies, client-side uit posts.json en de Markdown-bestanden.
// Overgenomen uit de oude research.html (21 december 2026). Volgende stap: de weergaven als componenten.
{
  const app = document.getElementById('app');
  // Afbeeldingspaden in de markdown zijn relatief aan het bestand zelf (zodat ze ook op GitHub
  // goed tonen): ../slides/img/ in posts/ en instructies/, img/ in slides/. Deze pagina staat in
  // deze map, dus die paden worden hier slides/img/.
  const parseMd = marked.parse.bind(marked);
  marked.parse = (md, opts) => parseMd(String(md).replace(/(!\[[^\]]*\]\()(?:\.\.\/slides\/img\/|img\/)/g, '$1slides/img/'), opts);
  // Hoogte van de navigatie, zodat de filterbalk eronder blijft plakken
  const navEl = document.querySelector('.nav');
  if (navEl) new ResizeObserver(() => document.documentElement.style.setProperty('--nav-h', `${navEl.offsetHeight}px`)).observe(navEl);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const when = (iso, tijd) => fmt(iso);
  const fmt = iso => { const [y, m, d] = String(iso).split('-').map(Number); if (!y) return esc(iso); return new Date(y, m - 1, d).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }); };
  const safeUrl = u => /^https?:\/\//i.test(u || '') ? u : '';
const ICONS = {"git-github": "<circle cx=\"6\" cy=\"5\" r=\"2\"/><circle cx=\"6\" cy=\"19\" r=\"2\"/><circle cx=\"18\" cy=\"7\" r=\"2\"/><path d=\"M6 7v10\"/><path d=\"M18 9v1a4 4 0 0 1-4 4H9a3 3 0 0 0-3 3\"/>", "agentic-tools": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"m7 10 3 2-3 2\"/><path d=\"M13 14h4\"/>", "context-engineering": "<path d=\"M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z\"/><path d=\"M14 3v5h5\"/><path d=\"M9 13h6M9 17h4\"/>", "mcp-skills-hooks": "<path d=\"M9 3v5M15 3v5\"/><path d=\"M6 8h12v3a6 6 0 0 1-12 0V8Z\"/><path d=\"M12 17v4\"/>", "design-naar-code": "<path d=\"m8 8-4 4 4 4\"/><path d=\"m16 8 4 4-4 4\"/><path d=\"m13.5 5-3 14\"/>", "stackkeuze": "<path d=\"m12 3 9 4.5-9 4.5-9-4.5L12 3Z\"/><path d=\"m3 12 9 4.5 9-4.5\"/><path d=\"m3 16.5 9 4.5 9-4.5\"/>", "kwaliteit-oplevering": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8 12.5 2.5 2.5L16 9.5\"/>", "samenwerken": "<circle cx=\"9\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"9\" r=\"2.5\"/><path d=\"M3 20a6 6 0 0 1 12 0\"/><path d=\"M15 14.5a5 5 0 0 1 6 5.5\"/>"};
  const icon = s => ICONS[s] ? `<span class="ico" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${ICONS[s]}</svg></span>` : '';
  let data = null;
  const mdCache = {};
  let tocObserver = null;
  let pendingScroll = false;
  let searchHl = null;

  const themaNaam = s => data.themas.find(t => t.slug === s)?.naam || s;
  const countFor = s => data.posts.filter(p => p.themas.includes(s)).length;
  const toolNaam = s => (data.tools || []).find(t => t.slug === s)?.naam || s;
  const allItems = () => [...data.posts, ...(data.decks || []), ...(data.instructies || [])];
  const toolCount = s => allItems().filter(x => (x.tools || []).includes(s)).length;
  const toolLogo = t => {
    const l = t.logo || {};
    const inner = l.fill ? `<path d="${esc(l.fill)}" fill="currentColor"/>`
      : (l.stroke || '').split('|').map(d => `<path d="${esc(d)}"/>`).join('');
    return `<span class="ico" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${l.fill ? 'none' : 'currentColor'}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${inner}</svg></span>`;
  };
  // Filter: thema en tool zijn te combineren, plus de soort (artikelen, slides, instructies)
  const SOORTEN = [['alles', 'Alles'], ['artikelen', 'Artikelen'], ['slides', 'Slides'], ['instructies', 'Instructies']];
  const hasThema = (x, s) => !s || x.themas.includes(s);
  const hasTool = (x, s) => !s || (x.tools || []).includes(s);
  const matcher = f => (f.thema || f.tool) ? x => hasThema(x, f.thema) && hasTool(x, f.tool) : null;
  const poolOf = soort => soort === 'artikelen' ? data.posts : soort === 'slides' ? (data.decks || []) : soort === 'instructies' ? (data.instructies || []) : allItems();
  const parseFilter = h => {
    const f = { thema: null, tool: null, soort: 'alles' };
    h.split('+').forEach(p => {
      if (p.startsWith('thema-') && data.themas.some(t => t.slug === p.slice(6))) f.thema = p.slice(6);
      else if (p.startsWith('tool-') && (data.tools || []).some(t => t.slug === p.slice(5))) f.tool = p.slice(5);
      else if (p.startsWith('soort-') && SOORTEN.some(s => s[0] === p.slice(6))) f.soort = p.slice(6);
    });
    return f;
  };
  const filterHash = f => [f.thema && `thema-${f.thema}`, f.tool && `tool-${f.tool}`, f.soort !== 'alles' && `soort-${f.soort}`].filter(Boolean).join('+') || 'overzicht';
  let curFilter = { thema: null, tool: null, soort: 'alles' };
  const tagHtml = (s, btn) => btn
    ? `<button class="tag" data-thema="${esc(s)}">${esc(themaNaam(s))}</button>`
    : `<span class="tag">${esc(themaNaam(s))}</span>`;

  function route() {
    if (!data) return;
    if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
    document.documentElement.classList.remove('deck-mode');
    const h = decodeURIComponent(location.hash.slice(1));
    const [dslug, dat] = h.startsWith('slides-') ? h.slice(7).split('/') : [];
    const deck = dslug && (data.decks || []).find(d => d.slug === dslug);
    if (deck) return renderDeck(deck, +dat || 0);
    const [islug, ist] = h.startsWith('instructie-') ? h.slice(11).split('/') : [];
    const ins = islug && (data.instructies || []).find(x => x.slug === islug);
    if (ins) return renderInstr(ins, +ist || 0);
    const [pslug, psec] = h.split('/');
    const post = data.posts.find(p => p.slug === pslug);
    if (post) return renderArticle(post, psec);
    if (h.startsWith('zoek=')) return renderOverview(parseFilter(''), h.slice(5));
    renderOverview(parseFilter(h));
    // Een sectie van het overzicht als anker, zoals #instructies of #slides. Oude ankers naar thema's en tools gaan naar de filters.
    const anchor = ['themadekking', 'tools'].includes(h) ? 'filters' : h;
    if (['filters', 'lijst', 'slides', 'instructies'].includes(anchor)) {
      // Blijf het anker volgen terwijl afbeeldingen erboven nog laden; stop zodra de bezoeker zelf scrolt.
      const go = () => document.getElementById(anchor)?.scrollIntoView({ block: 'start' });
      const ro = new ResizeObserver(go); ro.observe(document.body); requestAnimationFrame(go);
      const stop = () => { ro.disconnect(); removeEventListener('wheel', stop); removeEventListener('touchstart', stop); };
      addEventListener('wheel', stop, { once: true }); addEventListener('touchstart', stop, { once: true }); setTimeout(stop, 4000);
    }
  }

  function renderOverview(f, query = '') {
    searchHl = null;
    curFilter = f;
    const match = matcher(f);
    const keep = (x) => !match || match(x);
    const covered = data.themas.filter(t => countFor(t.slug) > 0).length;
    const last = data.posts[0];
    const posts = data.posts.filter(keep), decks = (data.decks || []).filter(keep), instr = (data.instructies || []).filter(keep);
    const n = { artikelen: posts.length, slides: decks.length, instructies: instr.length };
    n.alles = n.artikelen + n.slides + n.instructies;
    const soort = f.soort;
    const show = s => soort === 'alles' || soort === s;
    const cap = (list, max) => soort === 'alles' ? list.slice(0, max) : list;
    const feat = !match && show('artikelen') && soort === 'alles' ? posts[0] : null;
    const cards = cap(feat ? posts.slice(1) : posts, 3);
    const more = (s, total, shown, wat) => soort === 'alles' && total > shown
      ? `<div class="more-row"><button class="btn" type="button" data-soort="${s}">Alle ${total} ${wat} <span class="arrow" aria-hidden="true">&rarr;</span></button></div>` : '';

    app.innerHTML = `
      <header class="art-hero ov-hero">
      <section class="wrap intro">
        <div>
          <span class="label mono pill pill-dark">Learning Heroes • AI Harnas</span>
          <h1>Eén gedeelde waarheid voor mens en AI.</h1>
          <p class="lead">Hoe je meerdere AI-tools en collega's laat werken vanuit dezelfde kennis, en hoe je die kennis samen bijhoudt met GitHub. Artikelen, slides en instructies uit een tweedaagse AI-hackathon.</p>
          <div class="search" role="search">
            <label for="zoek" class="sr-only">Zoek in alle artikelen en slides</label>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
            <input id="zoek" type="search" placeholder="Zoek op trefwoord in alle research" autocomplete="off" spellcheck="false" value="${esc(query)}">
            <kbd class="mono" aria-hidden="true">/</kbd>
          </div>
        </div>
        <div class="stats">
          <div class="stat"><b>${data.posts.length}</b><span>${data.posts.length === 1 ? 'artikel' : 'artikelen'}</span></div>
          <div class="stat"><b>${(data.instructies || []).length}</b><span>${(data.instructies || []).length === 1 ? 'instructie' : 'instructies'}</span></div>
          <div class="stat"><b class="date small">${last ? when(last.datum, last.tijd) : 'Nog niets'}</b><span>bijgewerkt</span></div>
        </div>
      </section>
      </header>

      <section class="wrap sr" id="zoekres" aria-live="polite" hidden></section>
      <div class="ov-rest">
      <div class="fbar" id="filters">
        <div class="wrap fbar-in">
          <div class="seg" role="group" aria-label="Soort">
            ${SOORTEN.map(([s, naam]) => `<button type="button" class="seg-b" data-soort="${s}" aria-pressed="${soort === s}">${naam} <span class="n">${n[s]}</span></button>`).join('')}
          </div>
          <div class="fbar-end">
            ${activeHtml(f)}
            <button type="button" class="fbar-open" data-open-filters aria-haspopup="dialog">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>
              Filters${match ? ` <span class="n">${(f.thema ? 1 : 0) + (f.tool ? 1 : 0)}</span>` : ''}
            </button>
          </div>
        </div>
      </div>

      ${n.alles === 0 ? `<section class="wrap posts-sec" id="lijst">
          <div class="empty-state">
            <strong>Nog niets over ${esc(filterLabel(f))}</strong>
            <p>Probeer een ander thema of een andere tool, of voeg een artikel toe in posts/.</p>
            <button class="btn" type="button" data-wis>Wis de filters</button>
          </div></section>` : ''}
      ${show('artikelen') && posts.length ? `<section class="wrap posts-sec" id="lijst" aria-labelledby="list-h">
        <div class="sec-head"><h2 id="list-h"><span class="sec-n" aria-hidden="true">01</span>Artikelen</h2><p>${posts.length} ${posts.length === 1 ? 'artikel' : 'artikelen'}${match ? ` over ${esc(filterLabel(f))}` : ''}</p></div>
        ${feat ? featureHtml(feat) : ''}
        ${cards.length ? `<div class="grid">${cards.map(cardHtml).join('')}</div>` : ''}
        ${more('artikelen', posts.length, cards.length + (feat ? 1 : 0), 'artikelen')}
      </section>` : ''}
      ${show('slides') && decks.length ? decksHtml(cap(decks, 2), more('slides', decks.length, Math.min(2, decks.length), 'decks')) : ''}
      ${show('instructies') && instr.length ? instrSecHtml(cap(instr, 4), more('instructies', instr.length, Math.min(4, instr.length), 'instructies')) : ''}
      </div>`;
    syncFilterDialog();

    const input = app.querySelector('#zoek');
    let timer = 0;
    input.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => runSearch(input.value), 140); });
    input.addEventListener('focus', () => { buildIndex().catch(() => {}); }, { once: true });
    input.addEventListener('keydown', e => { if (e.key === 'Escape' && input.value) { e.preventDefault(); input.value = ''; runSearch(''); } });
    if (query) runSearch(query);

    // Na een filterklik blijft de filterbalk waar hij was; stond je verder op de pagina, dan begin je bovenaan de resultaten.
    if (pendingScroll !== false) {
      const prev = pendingScroll; pendingScroll = false;
      const fl = document.getElementById('filters'), navH = document.querySelector('.nav')?.offsetHeight || 0;
      const limit = fl ? fl.offsetTop - navH : 0;
      window.scrollTo({ top: Math.min(prev, limit), behavior: 'instant' });
    }
    else window.scrollTo({ top: 0, behavior: 'instant' });

    if (feat) loadMd(feat.slug).then(md => {
      const el = app.querySelector('.toc-mini');
      if (!el) return;
      const hs = [...md.matchAll(/^## (.+)$/gm)].map(m => m[1]).slice(0, 6);
      el.innerHTML = hs.map(h => `<li>${esc(h)}</li>`).join('');
    }).catch(() => {});
  }

  const featureHtml = p => `
    <a class="feature on-dark" href="#${esc(p.slug)}">
      <div>
        <span class="mono pill pill-accent feat-pill">Uitgelicht</span>
        <span class="kicker mono"><span>Toegevoegd</span><span class="date">${when(p.datum, p.tijd)}</span><span>${esc(p.leestijd)} min lezen</span></span>
        <h3>${esc(p.titel)}</h3>
        <p>${esc(p.samenvatting)}</p>
      </div>
      <div class="side">
        <ul class="toc-mini" aria-label="Secties"></ul>
        <div class="chips">${p.themas.map(s => tagHtml(s, false)).join('')}</div>
        <span class="read">Lees het artikel <span class="arrow" aria-hidden="true">&rarr;</span></span>
      </div>
    </a>`;

  // ---------- Filters: klein als labels met icoon, groot als tegels in een modal ----------
  const filterLabel = f => [f.thema && themaNaam(f.thema), f.tool && toolNaam(f.tool)].filter(Boolean).join(' en ');
  // Aantallen per thema of tool binnen de gekozen soort en het andere filter
  const facetN = (f, kind, slug) => poolOf(f.soort).filter(x => kind === 'thema'
    ? x.themas.includes(slug) && hasTool(x, f.tool)
    : (x.tools || []).includes(slug) && hasThema(x, f.thema)).length;
  const activeHtml = f => (f.thema || f.tool) ? `<div class="active-f" aria-label="Actieve filters">
      ${f.thema ? `<button type="button" class="af" data-thema="${esc(f.thema)}" aria-pressed="true" aria-label="Verwijder filter ${esc(themaNaam(f.thema))}">${esc(themaNaam(f.thema))} <span aria-hidden="true">&times;</span></button>` : ''}
      ${f.tool ? `<button type="button" class="af" data-tool="${esc(f.tool)}" aria-pressed="true" aria-label="Verwijder filter ${esc(toolNaam(f.tool))}">${esc(toolNaam(f.tool))} <span aria-hidden="true">&times;</span></button>` : ''}
    </div>` : '';

  function filterDialogBody(f) {
    const match = matcher(f);
    const total = poolOf(f.soort).filter(x => !match || match(x)).length;
    const tn = data.themas.map(t => facetN(f, 'thema', t.slug));
    const maxN = Math.min(6, Math.max(3, ...tn));
    return `<div class="peek-in fdlg-in">
      <div class="peek-head"><span class="mono pill">Filters</span><button type="button" class="peek-close" aria-label="Sluiten">&times;</button></div>
      <section aria-labelledby="fd-th">
        <div class="sec-head"><h2 id="fd-th">Thema's</h2><p>Kies een thema om te filteren.</p></div>
        <div class="tiles">${data.themas.map((t, i) => { const c = tn[i]; return `
          <button type="button" class="tile ${c ? 'has' : 'none'}" data-thema="${esc(t.slug)}" aria-pressed="${f.thema === t.slug}">
            <span class="tile-top">${icon(t.slug)}<span class="tn">${esc(t.naam)}</span></span>
            <span><span class="meter" aria-hidden="true">${Array.from({ length: maxN }, (_, k) => `<i class="${k < c ? 'on' : ''}"></i>`).join('')}</span>
            <span class="count">${c ? `${c} ${c === 1 ? 'item' : 'items'}` : 'Nog leeg'}</span></span>
          </button>`; }).join('')}</div>
      </section>
      ${(data.tools || []).length ? `<section aria-labelledby="fd-tl">
        <div class="sec-head"><h2 id="fd-tl">Tools</h2><p>Alles waarin een tool een rol speelt.</p></div>
        <div class="tiles tools-grid">${data.tools.map(t => { const c = facetN(f, 'tool', t.slug); return `
          <button type="button" class="tile tool-tile ${c ? 'has' : 'none'}" data-tool="${esc(t.slug)}" aria-pressed="${f.tool === t.slug}">
            ${toolLogo(t)}
            <span class="tool-txt"><span class="tn">${esc(t.naam)}</span><span class="tool-rol">${esc(t.rol || '')}</span>
            <span class="count">${c ? `${c} ${c === 1 ? 'item' : 'items'}` : 'Nog niets'}</span></span>
          </button>`; }).join('')}</div>
      </section>` : ''}
      <div class="peek-foot fdlg-foot">
        ${match ? '<button type="button" class="foot-link" data-wis>Wis filters</button>' : '<span></span>'}
        <button type="button" class="btn btn-foam" data-close-filters>Toon ${total} ${total === 1 ? 'resultaat' : 'resultaten'} <span class="arrow" aria-hidden="true">&rarr;</span></button>
      </div>
    </div>`;
  }
  function filterDialog() {
    let dlg = document.getElementById('filter-dlg');
    if (dlg) return dlg;
    dlg = document.createElement('dialog'); dlg.id = 'filter-dlg'; dlg.className = 'peek fdlg'; dlg.setAttribute('aria-label', 'Filters');
    dlg.addEventListener('click', e => {
      if (e.target === dlg || e.target.closest('.peek-close, [data-close-filters]')) { dlg.close(); return; }
      const fe = e.target.closest('[data-thema], [data-tool], [data-wis]');
      if (fe) { e.preventDefault(); applyFilter(fe); }
    });
    document.body.appendChild(dlg);
    return dlg;
  }
  function syncFilterDialog() {
    const dlg = document.getElementById('filter-dlg');
    if (!dlg || !dlg.open) return;
    const y = dlg.querySelector('.peek-in')?.scrollTop || 0;
    dlg.innerHTML = filterDialogBody(curFilter);
    dlg.querySelector('.peek-in').scrollTop = y;
  }
  function openFilters() {
    const dlg = filterDialog();
    dlg.innerHTML = filterDialogBody(curFilter);
    dlg.showModal();
    (dlg.querySelector('.tile[aria-pressed="true"]') || dlg.querySelector('.tile'))?.focus();
  }
  // Een klik op een thema, tool, soort of "wis": zet het filter in de hash
  function applyFilter(el) {
    const f = { ...curFilter };
    if (el.hasAttribute('data-wis')) { f.thema = null; f.tool = null; }
    else if (el.dataset.soort) f.soort = el.dataset.soort;
    else if (el.dataset.tool !== undefined) f.tool = el.getAttribute('aria-pressed') === 'true' || !el.dataset.tool ? null : el.dataset.tool;
    else if (el.dataset.thema !== undefined) f.thema = el.getAttribute('aria-pressed') === 'true' || !el.dataset.thema ? null : el.dataset.thema;
    const next = filterHash(f);
    pendingScroll = scrollY;
    if (decodeURIComponent(location.hash.slice(1)) === next) route(); else location.hash = next;
  }

  const decksHtml = (decks, moreHtml = '') => `<section class="wrap decks-sec" id="slides" aria-labelledby="deck-h">
      <div class="sec-head"><h2 id="deck-h"><span class="sec-n" aria-hidden="true">02</span>Kennis in slides</h2><p>De kern van een onderzoek als één lange pagina om samen doorheen te scrollen.</p></div>
      <div class="deck-grid">${decks.map(deckCardHtml).join('')}</div>${moreHtml}
    </section>`;

  const odTag = x => x.outdated ? `<span class="od-tag" title="${esc(x.outdated)}">Outdated</span>` : '';
  const odBanner = x => x.outdated ? `<p class="od-banner" role="note"><b>OUTDATED</b>${esc(x.outdated)} Gebruik dit niet als instructiebron tot het is bijgewerkt.</p>` : '';
  const deckCardHtml = d => `
    <a class="deck-card" href="#slides-${esc(d.slug)}">
      <span class="deck-stack" aria-hidden="true"><i></i><i></i><i><b>${String(d.slides).padStart(2, '0')}</b><span>slides</span></i></span>
      <span class="deck-txt">
        <span class="meta mono"><span class="date">${when(d.datum, d.tijd)}</span><span>${d.slides} slides</span>${odTag(d)}</span>
        <h3>${esc(d.titel)}</h3>
        <p>${esc(d.samenvatting)}</p>
        <span class="read">Bekijk de slides <span class="arrow" aria-hidden="true">&rarr;</span></span>
      </span>
    </a>`;

  // ---------- Instructies: voortgang per bezoeker in de browser ----------
  const doneKey = slug => `sb-instructie-${slug}`;
  const getDone = slug => { try { const v = JSON.parse(localStorage.getItem(doneKey(slug)) || '[]'); return Array.isArray(v) ? v.filter(n => Number.isInteger(n)) : []; } catch { return []; } };
  const setDone = (slug, arr) => { try { localStorage.setItem(doneKey(slug), JSON.stringify(arr)); } catch {} };
  const instrSecHtml = (list, moreHtml = '') => `<section class="wrap instr-sec" id="instructies" aria-labelledby="instr-h">
      <div class="sec-head"><h2 id="instr-h"><span class="sec-n" aria-hidden="true">03</span>Instructies</h2><p>Een artikel teruggebracht tot de acties: stap voor stap, om af te vinken.</p></div>
      <div class="instr-grid">${list.map(instrCardHtml).join('')}</div>${moreHtml}
    </section>`;
  const instrCardHtml = i => {
    const done = getDone(i.slug).filter(n => n >= 1 && n <= i.stappen).length;
    return `
    <a class="instr-card" href="#instructie-${esc(i.slug)}">
      <span class="meta mono"><span class="date">${when(i.datum, i.tijd)}</span><span>${i.stappen} stappen</span>${i.duur ? `<span>${esc(i.duur)}</span>` : ''}${odTag(i)}</span>
      <h3>${esc(i.titel)}</h3>
      <p>${esc(i.samenvatting)}</p>
      <span class="instr-meter" aria-hidden="true">${Array.from({ length: i.stappen }, (_, n) => `<i class="${n < done ? 'on' : ''}"></i>`).join('')}</span>
      <span class="foot">
        <span class="read">${done === i.stappen ? 'Bekijk opnieuw' : done ? 'Ga verder' : 'Start de instructie'} <span class="arrow" aria-hidden="true">&rarr;</span></span>
        <span class="prog">${done ? `${done} van ${i.stappen} gedaan` : 'Nog niet begonnen'}</span>
      </span>
    </a>`;
  };

  const cardHtml = p => `
    <a class="card" href="#${esc(p.slug)}">
      <span class="card-top">${icon(p.themas[0])}<span class="go" aria-hidden="true">&rarr;</span></span>
      <span class="meta mono"><span class="date">${when(p.datum, p.tijd)}</span><span>${esc(p.leestijd)} min</span>${odTag(p)}</span>
      <h3>${esc(p.titel)}</h3>
      <p>${esc(p.samenvatting)}</p>
      <div class="chips">${p.themas.map(s => tagHtml(s, false)).join('')}</div>
    </a>`;

  async function loadMd(slug) {
    if (mdCache[slug]) return mdCache[slug];
    const res = await fetch(`posts/${encodeURIComponent(slug)}.md`);
    if (!res.ok) throw new Error(res.status);
    const text = await res.text();
    return (mdCache[slug] = text.replace(/^---\n[\s\S]*?\n---\n/, ''));
  }

  const DOC_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>';
  const SLIDES_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/></svg>';
  const CLIP_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>';
  async function renderArticle(p, sec) {
    const hlTerms = searchHl; searchHl = null;
    const src = safeUrl(p.bron);
    const rel = [
      ...(data.decks || []).filter(d => d.artikel === p.slug).map(d => `<a class="rel-card" href="#slides-${esc(d.slug)}"><span class="rel-ico" aria-hidden="true">${SLIDES_SVG}</span><span class="rel-txt"><span class="mono">Slides · ${d.slides} slides</span><b>Bekijk als slides</b></span><span class="arrow" aria-hidden="true">&rarr;</span></a>`),
      ...(data.instructies || []).filter(i => i.artikel === p.slug).map(i => `<a class="rel-card rel-instr" href="#instructie-${esc(i.slug)}"><span class="rel-ico" aria-hidden="true">${CLIP_SVG}</span><span class="rel-txt"><span class="mono">Instructie · ${i.stappen} stappen</span><b>${esc(i.titel)}</b></span><span class="arrow" aria-hidden="true">&rarr;</span></a>`),
    ];
    app.innerHTML = `
      <div class="read-progress" aria-hidden="true"><i></i></div>
      <article>
        <header class="art-hero art-hero-v2">
          <div class="wrap art-head">
            <div class="art-bar"><a href="#overzicht" class="btn"><span class="arrow l" aria-hidden="true">&larr;</span> Alle findings</a>${viewToggleHtml('on-hero')}</div>
            <div class="art-cols${rel.length ? '' : ' solo'}">
              <div class="art-main">
                <div class="art-kicker"><span class="art-badge">${DOC_SVG}Artikel</span><span class="mono">${esc(p.leestijd)} min lezen</span></div>
                <h1>${esc(p.titel)}</h1>
                ${odBanner(p)}
                <p class="lead">${esc(p.samenvatting)}</p>
                <div class="chips">${p.themas.map(t => `<button class="tag" data-thema="${esc(t)}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[t] || ''}</svg>${esc(themaNaam(t))}</button>`).join('')}</div>
              </div>
              ${rel.length ? `<aside class="art-rel" aria-label="Ook als">
                <span class="mono">Ook als</span>
                ${rel.join('')}
              </aside>` : ''}
            </div>
            <dl class="art-meta-row">
              ${p.status ? `<div><dt>Status</dt><dd><span class="status ${esc(p.status)}">${esc(p.status)}</span></dd></div>` : ''}
              <div><dt>Toegevoegd</dt><dd class="date">${when(p.datum, p.tijd)}</dd></div>
              <div><dt>Bijgewerkt</dt><dd class="date">${fmt(p.bijgewerkt)}</dd></div>
              ${src ? `<div><dt>Bron</dt><dd><a class="src-link" href="${esc(src)}" target="_blank" rel="noopener">Origineel <span aria-hidden="true">&nearr;</span></a></dd></div>` : ''}
            </dl>
          </div>
        </header>
        <div class="wrap art-body">
          <nav class="toc" aria-label="Inhoud"><span class="mono pill">Inhoud</span></nav>
          <div class="prose"><p class="loading" style="padding:0">Artikel laden...</p></div>
        </div>
      </article>
      ${relatedHtml(p)}`;
    window.scrollTo({ top: 0, behavior: 'instant' });

    const prose = app.querySelector('.prose');
    try {
      const md = await loadMd(p.slug);
      if (decodeURIComponent(location.hash.slice(1)).split('/')[0] !== p.slug) return;
      prose.innerHTML = DOMPurify.sanitize(marked.parse(md, { gfm: true }));
    } catch (e) {
      prose.innerHTML = `<div class="empty-state"><strong>Artikel kon niet laden</strong><p>Het bestand posts/${esc(p.slug)}.md ontbreekt of is niet bereikbaar.</p></div>`;
      return;
    }
    prose.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
    zoomify(prose.querySelectorAll('img'), true);
    snippetize(prose);
    labelLeads(prose);
    markRefs(prose);
    bulletize(prose);
    prose.querySelectorAll('table').forEach(t => { const w = document.createElement('div'); w.className = 'scroll'; t.before(w); w.appendChild(t); });
    prose.querySelectorAll('input[type=checkbox]').forEach(c => c.setAttribute('aria-label', c.checked ? 'Beantwoord' : 'Open'));
    if (hlTerms?.length) markIn(prose, hlTerms);

    const toc = app.querySelector('.toc');
    const hs = [...prose.querySelectorAll('h2')];
    hs.forEach((h, i) => {
      h.id = slugify(h.textContent);
      const b = document.createElement('button');
      b.innerHTML = `<span class="n">${String(i + 1).padStart(2, '0')}</span><span>${esc(h.textContent)}</span>`;
      b.addEventListener('click', () => h.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      toc.appendChild(b);
    });
    const btns = [...toc.querySelectorAll('button')];
    const onScroll = () => {
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let i = atEnd ? hs.length - 1 : -1;
      if (!atEnd) hs.forEach((h, j) => { if (h.getBoundingClientRect().top < 140) i = j; });
      btns.forEach((b, j) => b.classList.toggle('active', i === j));
      const r = prose.getBoundingClientRect();
      const pct = Math.min(1, Math.max(0, (innerHeight * .35 - r.top) / Math.max(1, r.height - innerHeight * .5)));
      const bar = app.querySelector('.read-progress i');
      if (bar) bar.style.transform = `scaleX(${atEnd ? 1 : pct})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    tocObserver = { disconnect: () => window.removeEventListener('scroll', onScroll) };
    onScroll();
    const target = sec && hs.find(h => h.id === sec);
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant', block: 'start' }));
  }

  // ---------- Weergave als bullets: alinea's met meerdere zinnen krijgen een bulletversie ----------
  const VIEW_KEY = 'sb-weergave';
  const setView = v => { document.documentElement.classList.toggle('bullets', v === 'bullets'); document.querySelectorAll('.view-toggle').forEach(b => b.setAttribute('aria-pressed', v === 'bullets')); try { localStorage.setItem(VIEW_KEY, v); } catch {} };
  const getView = () => { try { return localStorage.getItem(VIEW_KEY) || 'tekst'; } catch { return 'tekst'; } };
  const viewToggleHtml = cls => `<button type="button" class="btn btn-sm view-toggle ${cls || ''}" aria-pressed="${getView() === 'bullets'}" title="Lange alinea's tonen als korte bullets"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/></svg><span>Bullets</span></button>`;
  document.addEventListener('click', e => { if (e.target.closest('.view-toggle')) setView(getView() === 'bullets' ? 'tekst' : 'bullets'); });
  setView(getView());
  const SENT = /(?<=[.!?])\s+(?=[A-Z0-9À-Ý"“(])/;
  function sentencesOf(p) {
    const out = [[]];
    [...p.childNodes].forEach(n => {
      if (n.nodeType !== 3) { out[out.length - 1].push(n.cloneNode(true)); return; }
      n.textContent.split(SENT).forEach((t, i) => { if (i) out.push([]); if (t) out[out.length - 1].push(document.createTextNode(t)); });
    });
    return out.filter(a => a.some(x => x.textContent.trim()));
  }
  function bulletize(root) {
    root.querySelectorAll('p').forEach(p => {
      if (p.closest('.s-titel, .s-oranje, .s-cijfer, .s-hoofdstuk, .pp-discussie, .pp-praatplaat, .pp-src, .empty-state, .as-bullets, li, blockquote, td')) return;
      if (p.querySelector('img, .zoom') || p.classList.contains('as-text')) return;
      const parts = sentencesOf(p);
      if (parts.length < 2) return;
      const ul = document.createElement('ul'); ul.className = 'as-bullets';
      parts.forEach(nodes => { const li = document.createElement('li'); nodes.forEach(n => li.appendChild(n)); ul.appendChild(li); });
      p.classList.add('as-text'); p.after(ul);
    });
  }

  // ---------- Verwijzingen: een interne link opent een modal met het stuk waar hij naar wijst ----------
  // #artikel                 samenvatting van het artikel
  // #artikel/sectie-slug     die ##-sectie uit het artikel
  // #slides-deck/nr          die slide uit het deck
  const slugify = t => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  function parseRef(href) {
    if (!href || !href.startsWith('#') || !data) return null;
    const h = decodeURIComponent(href.slice(1));
    if (h.startsWith('slides-')) {
      const [d, n] = h.slice(7).split('/');
      const deck = (data.decks || []).find(x => x.slug === d);
      return deck ? { type: 'deck', deck, nr: +n || 0, href } : null;
    }
    if (h.startsWith('instructie-')) {
      const [d, n] = h.slice(11).split('/');
      const ins = (data.instructies || []).find(x => x.slug === d);
      return ins ? { type: 'instr', ins, nr: +n || 0, href } : null;
    }
    const [slug, sec] = h.split('/');
    const post = data.posts.find(x => x.slug === slug);
    return post ? { type: 'post', post, sec, href } : null;
  }
  function markRefs(root) {
    root.querySelectorAll('a[href^="#"]').forEach(a => {
      if (a.closest('.slide-end, .head-actions, .pp-cards') || a.classList.contains('btn') || a.classList.contains('feat-card')) return;
      const ref = parseRef(a.getAttribute('href'));
      if (!ref) return;
      a.classList.add('ref');
      a.dataset.peek = '';
      a.closest('.s-bord .pp-main > ul > li')?.classList.add('has-ref');
    });
  }
  function sectionOf(html, sec) {
    const tmp = document.createElement('div'); tmp.innerHTML = html;
    const hs = [...tmp.querySelectorAll('h2')];
    const h = hs.find(x => slugify(x.textContent) === sec);
    if (!h) return null;
    const out = document.createElement('div');
    for (let n = h.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) out.appendChild(n.cloneNode(true));
    return { titel: h.textContent, el: out };
  }
  async function openPeek(ref) {
    let dlg = document.getElementById('peek');
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.id = 'peek'; dlg.className = 'peek';
      dlg.innerHTML = `<div class="peek-in">
        <div class="peek-head"><span class="mono pill peek-kind"></span><button type="button" class="peek-close" aria-label="Sluiten">&times;</button></div>
        <p class="peek-src mono"></p><h2 class="peek-title"></h2>
        <div class="peek-body prose"></div>
        <div class="peek-foot"><a class="btn btn-foam peek-open"></a></div></div>`;
      dlg.addEventListener('click', e => {
        if (e.target === dlg || e.target.closest('.peek-close')) { dlg.close(); return; }
        if (e.target.closest('.peek-open')) dlg.close();
      });
      document.body.appendChild(dlg);
    }
    const q = c => dlg.querySelector(c);
    const body = q('.peek-body');
    const isDeck = ref.type === 'deck', isInstr = ref.type === 'instr';
    q('.peek-kind').textContent = isInstr ? (ref.nr ? `Stap ${String(ref.nr).padStart(2, '0')}` : 'Instructie') : isDeck ? (ref.nr ? `Slide ${String(ref.nr).padStart(2, '0')}` : 'Slides') : (ref.sec ? 'Uit het artikel' : 'Artikel');
    q('.peek-src').textContent = isInstr ? (ref.nr ? ref.ins.titel : `${ref.ins.stappen} stappen${ref.ins.duur ? ` · ${ref.ins.duur}` : ''}`) : isDeck ? (ref.nr ? ref.deck.titel : `${ref.deck.slides} slides`) : ref.post.titel;
    q('.peek-title').textContent = '';
    q('.peek-open').href = ref.href;
    q('.peek-open').innerHTML = `${isInstr ? (ref.nr ? 'Naar deze stap' : 'Open de instructie') : isDeck ? (ref.nr ? 'Naar de slide' : 'Bekijk de slides') : (ref.sec ? 'Lees verder in het artikel' : 'Open het artikel')} <span class="arrow" aria-hidden="true">&rarr;</span>`;
    body.innerHTML = '<p class="loading" style="padding:0">Laden...</p>';
    if (!dlg.open) dlg.showModal();
    body.scrollTop = 0; q('.peek-in').scrollTop = 0;
    try {
      if (isInstr) {
        const { steps } = stepsOf(await loadInstr(ref.ins.slug));
        if (ref.nr && steps[ref.nr - 1]) {
          const st = steps[ref.nr - 1];
          q('.peek-title').textContent = st.titel;
          body.replaceChildren(...st.els.map(el => el.cloneNode(true)));
        } else {
          q('.peek-title').textContent = ref.ins.titel;
          const lead = document.createElement('p'); lead.textContent = ref.ins.samenvatting;
          const ol = document.createElement('ol');
          steps.forEach(st => { const li = document.createElement('li'); li.textContent = st.titel; ol.appendChild(li); });
          body.replaceChildren(lead, ol);
        }
      } else if (isDeck && !ref.nr) {
        q('.peek-title').textContent = ref.deck.titel;
        const lead = document.createElement('p'); lead.textContent = ref.deck.samenvatting;
        body.replaceChildren(lead);
      } else if (isDeck) {
        const slides = await loadDeck(ref.deck.slug);
        const md = (slides[ref.nr - 1] || '').replace(/<!--[\s\S]*?-->/g, '');
        const tmp = document.createElement('div');
        tmp.innerHTML = DOMPurify.sanitize(marked.parse(md, { gfm: true }));
        const kids = [...tmp.children];
        const cut = kids.findIndex(el => el.tagName === 'H3' && PARTS[el.textContent.trim().toLowerCase()]);
        (cut >= 0 ? kids.slice(cut) : []).forEach(el => el.remove());
        const h = tmp.querySelector('h1, h2');
        q('.peek-title').textContent = h ? h.textContent : '';
        if (h) h.remove();
        tmp.querySelectorAll('img').forEach(i => i.remove());
        body.replaceChildren(...tmp.childNodes);
      } else {
        const html = DOMPurify.sanitize(marked.parse(await loadMd(ref.post.slug), { gfm: true }));
        const part = sectionOf(html, ref.sec || 'samenvatting');
        q('.peek-title').textContent = ref.sec && part ? part.titel : ref.post.titel;
        body.innerHTML = '';
        if (!ref.sec) { const lead = document.createElement('p'); lead.textContent = ref.post.samenvatting; body.appendChild(lead); }
        if (part) body.append(...part.el.childNodes);
        if (!part && ref.sec) body.insertAdjacentHTML('beforeend', '<p>Deze sectie bestaat niet (meer) in het artikel.</p>');
      }
      body.querySelectorAll('table').forEach(t => { const w = document.createElement('div'); w.className = 'scroll'; t.before(w); w.appendChild(t); });
      body.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
      zoomify(body.querySelectorAll('img'), true);
      snippetize(body);
      labelLeads(body);
      markRefs(body);
      bulletize(body);
    } catch {
      body.innerHTML = '<p>Kon dit bestand niet laden.</p>';
    }
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-peek]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const ref = parseRef(a.getAttribute('href'));
    if (!ref) return;
    e.preventDefault();
    e.stopPropagation();
    openPeek(ref);
  }, true);

  const deckCache = {};
  const splitSlides = body => {
    const out = []; let cur = [], fence = false;
    body.split('\n').forEach(line => {
      if (line.startsWith('```')) fence = !fence;
      if (!fence && /^---\s*$/.test(line)) { out.push(cur.join('\n').trim()); cur = []; }
      else cur.push(line);
    });
    out.push(cur.join('\n').trim());
    return out.filter(Boolean);
  };
  async function loadDeck(slug) {
    if (deckCache[slug]) return deckCache[slug];
    const res = await fetch(`slides/${encodeURIComponent(slug)}.md`);
    if (!res.ok) throw new Error(res.status);
    const body = (await res.text()).replace(/^---\n[\s\S]*?\n---\n/, '');
    return (deckCache[slug] = splitSlides(body));
  }
  // <!-- stijl: licht; hoofdstuk: 01 AI Landscape; nr: 03 -->
  const slideMeta = md => {
    const m = md.match(/^<!--\s*([\s\S]*?)-->/);
    const meta = {};
    if (m) m[1].split(';').forEach(kv => { const i = kv.indexOf(':'); if (i > 0) meta[kv.slice(0, i).trim()] = kv.slice(i + 1).trim(); });
    return meta;
  };
  const PARTS = {
    praatplaat: ['Praatplaat', '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="m3 15 5-5 4 4 3-3 6 6"/><circle cx="15.5" cy="8.5" r="1.5"/>'],
    verdieping: ['Verdieping', '<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h12"/>'],
    bronnen: ['Bronnen', '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'],
    toelichting: ['Toelichting', '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>'],
    gerelateerd: ['Gerelateerd', '<path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5"/><path d="m9 15 6-6M11 9h4v4"/>'],
    uitgelicht: ['Uitgelicht', '<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2V5Z"/><path d="M4 19a2 2 0 0 1 2-2h12"/>'],
    kaarten: ['Artikelen en instructies', '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>'],
    discussie: ['Discussie', '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>'],
  };
  const partIco = k => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PARTS[k][1]}</svg>`;
  // Zet ### Praatplaat / Verdieping / Bronnen / Discussie om in vaste blokken naast en onder de inhoud.
  function structure(body) {
    const kids = [...body.children];
    const groups = { main: [] };
    let key = 'main';
    kids.forEach(el => {
      const k = el.tagName === 'H3' && Object.keys(PARTS).find(p => el.textContent.trim().toLowerCase() === p);
      if (k) { key = k; groups[k] = []; return; }
      groups[key].push(el);
    });
    if (Object.keys(groups).length === 1) return;
    body.classList.add('pp');
    const main = document.createElement('div'); main.className = 'pp-main';
    groups.main.forEach(el => main.appendChild(el));
    if (groups.verdieping) {
      const d = document.createElement('details'); d.className = 'pp-deep';
      d.innerHTML = `<summary>${partIco('verdieping')}<span>Verdieping</span><i aria-hidden="true">+</i></summary><div></div>`;
      groups.verdieping.forEach(el => d.lastElementChild.appendChild(el));
      main.appendChild(d);
    }
    if (groups.uitgelicht) {
      const f = document.createElement('div'); f.className = 'pp-feat';
      groups.uitgelicht.forEach(el => el.querySelectorAll('a[href^="#"]').forEach(a => {
        const ref = parseRef(a.getAttribute('href'));
        if (!ref || (ref.type !== 'post' && ref.type !== 'instr')) return;
        const isPost = ref.type === 'post', it = isPost ? ref.post : ref.ins;
        const meta = isPost ? `${it.leestijd} min lezen` : [`${it.stappen} stappen`, it.duur].filter(Boolean).join(' · ');
        const card = document.createElement('a');
        card.className = 'feat-card'; card.href = a.getAttribute('href');
        card.innerHTML = `<span class="fc-top"><span class="fc-type mono">${isPost ? 'Artikel' : 'Instructie'}</span><span class="fc-meta mono">${esc(meta)}</span></span><strong class="fc-title">${esc(it.titel)}</strong><span class="fc-sum">${esc(it.samenvatting)}</span><span class="fc-cta">${isPost ? 'Lees het artikel' : 'Start de instructie'} <span aria-hidden="true">&rarr;</span></span>`;
        f.appendChild(card);
      }));
      if (f.children.length) main.appendChild(f);
    }
    if (groups.gerelateerd) {
      const r = document.createElement('div'); r.className = 'pp-rel';
      r.innerHTML = `<span class="pp-label mono">${partIco('gerelateerd')}Gerelateerd</span>`;
      groups.gerelateerd.forEach(el => r.appendChild(el));
      main.appendChild(r);
    }
    if (groups.bronnen) {
      const b = document.createElement('div'); b.className = 'pp-src';
      b.innerHTML = `<span class="mono">${partIco('bronnen')}Bronnen</span>`;
      groups.bronnen.forEach(el => b.appendChild(el));
      main.appendChild(b);
    }
    const side = document.createElement('aside'); side.className = 'pp-side';
    if (groups.toelichting) {
      const wrap = document.createElement('div'); wrap.className = 'pp-toggles';
      wrap.innerHTML = `<span class="pp-label mono">${partIco('toelichting')}Toelichting</span>`;
      let cur = null;
      groups.toelichting.forEach(el => {
        if (el.tagName === 'H4') {
          cur = document.createElement('details'); cur.className = 'pp-deep';
          if (!wrap.querySelector('details')) cur.open = true;
          cur.innerHTML = `<summary><span>${esc(el.textContent)}</span><i aria-hidden="true">+</i></summary><div></div>`;
          wrap.appendChild(cur);
        } else if (cur) cur.lastElementChild.appendChild(el);
      });
      side.appendChild(wrap);
    }
    ['praatplaat', 'discussie'].forEach(k => {
      if (!groups[k]) return;
      const c = document.createElement('div'); c.className = `pp-card pp-${k}`;
      c.innerHTML = `<span class="pp-label mono">${partIco(k)}${PARTS[k][0]}</span>`;
      groups[k].forEach(el => c.appendChild(el));
      side.appendChild(c);
    });
    let cardsEl = null;
    if (groups.kaarten) {
      const items = [];
      groups.kaarten.forEach(el => el.querySelectorAll('a[href^="#"]').forEach(a => {
        const h = a.getAttribute('href').slice(1);
        if (h.startsWith('slides-')) { const d = (data.decks || []).find(x => x.slug === h.slice(7)); if (d) items.push(deckCardHtml(d)); return; }
        const ref = parseRef(a.getAttribute('href'));
        if (ref && ref.type === 'post' && !ref.sec) items.push(cardHtml(ref.post));
        else if (ref && ref.type === 'instr' && !ref.nr) items.push(instrCardHtml(ref.ins));
      }));
      if (items.length) {
        cardsEl = document.createElement('div'); cardsEl.className = 'pp-cards';
        cardsEl.innerHTML = `<span class="pp-label mono">${partIco('kaarten')}${PARTS.kaarten[0]}</span><div class="pp-cards-grid">${items.join('')}</div>`;
      }
    }
    body.replaceChildren(...[main, side, cardsEl].filter(Boolean));
  }

  // Een vetgedrukte opening van een lijstpunt in een artikel (**Naam:** tekst) wordt een licht label.
  function labelLeads(root) {
    root.querySelectorAll('li').forEach(li => {
      const f = li.firstChild;
      if (!f || f.nodeName !== 'STRONG' || li.closest('table') || !/:\s*$/.test(f.textContent)) return;
      f.textContent = f.textContent.replace(/:\s*$/, '');
      if (f.nextSibling?.nodeType === 3) f.nextSibling.textContent = f.nextSibling.textContent.replace(/^\s*/, '').replace(/^\p{Ll}/u, c => c.toUpperCase());
      f.classList.add('lead-label');
    });
  }

  // Codeblokken worden een snippet met een balk: soort code links, kopieerknop rechts.
  const COPY_ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
  function snippetLang(code) {
    const m = (code.className.match(/language-(\w+)/) || [])[1];
    const t = code.textContent;
    if (m === 'astro') return 'Astro';
    if (m === 'prompt') return 'Prompt';
    if (/^---\n/.test(t)) return 'Frontmatter';
    if (m === 'yaml' || m === 'yml') return 'YAML';
    if (m === 'markdown' || m === 'md') return 'Markdown';
    const lines = t.trim().split('\n');
    if (lines.filter(l => /\/\s*$/.test(l.trim())).length >= 3) return 'Mappenstructuur';
    return m && m !== 'text' ? m : 'Code';
  }
  function snippetize(root) {
    root.querySelectorAll('pre').forEach(pre => {
      if (pre.parentElement.classList.contains('snippet')) return;
      const code = pre.querySelector('code') || pre;
      const box = document.createElement('div'); box.className = 'snippet';
      box.innerHTML = `<div class="snippet-bar"><span class="snippet-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="snippet-lang mono">${esc(snippetLang(code))}</span><button type="button" class="snippet-copy">${COPY_ICO}<span>Kopieer</span></button></div>`;
      pre.before(box); box.appendChild(pre);
      const btn = box.querySelector('.snippet-copy'), label = btn.querySelector('span');
      btn.addEventListener('click', async () => {
        const text = code.textContent.replace(/\n$/, '');
        try { await navigator.clipboard.writeText(text); }
        catch { const r = document.createRange(); r.selectNodeContents(code); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); document.execCommand('copy'); sel.removeAllRanges(); }
        btn.classList.add('done'); label.textContent = 'Gekopieerd';
        clearTimeout(btn._t); btn._t = setTimeout(() => { btn.classList.remove('done'); label.textContent = 'Kopieer'; }, 1800);
      });
    });
  }

  // Afbeeldingen worden een knop die de lightbox opent. In een artikel krijgen ze de volle kolombreedte.
  function zoomify(imgs, wide) {
    imgs.forEach(img => {
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = wide ? 'zoom zoom-wide' : 'zoom';
      btn.setAttribute('aria-label', `Vergroot: ${img.alt}`);
      img.loading = 'lazy'; img.decoding = 'async'; img.replaceWith(btn); btn.appendChild(img);
      btn.insertAdjacentHTML('beforeend', '<span class="zoom-hint mono" aria-hidden="true">Vergroot +</span>');
      btn.addEventListener('click', () => openLightbox(img.src, img.alt));
      const p = btn.parentElement;
      if (wide && p?.tagName === 'P' && p.childNodes.length === 1) p.classList.add('figure');
    });
  }

  function openLightbox(src, alt) {
    let lb = document.getElementById('lightbox');
    if (!lb) {
      lb = document.createElement('dialog'); lb.id = 'lightbox'; lb.className = 'lightbox';
      lb.innerHTML = '<img alt=""><button type="button" class="lb-close" aria-label="Sluiten">&times;</button>';
      lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.lb-close')) lb.close(); });
      document.body.appendChild(lb);
    }
    const img = lb.querySelector('img'); img.src = src; img.alt = alt;
    lb.showModal();
  }

  async function renderDeck(d, startAt) {
    const hlTerms = searchHl; searchHl = null;
    const art = d.artikel && data.posts.find(p => p.slug === d.artikel);
    app.innerHTML = `
      <div class="read-progress" aria-hidden="true"><i></i></div>
      <div class="deck-bar"><div class="wrap">
        <a href="#overzicht" class="btn btn-sm"><span class="arrow l" aria-hidden="true">&larr;</span> Overzicht</a>
        <span class="mono deck-title">${esc(d.titel)}${odTag(d)}</span>
        ${viewToggleHtml()}<details class="deck-menu" hidden><summary class="btn btn-sm">Hoofdstukken</summary><div class="deck-menu-list"></div></details>
        <span class="mono deck-count" aria-live="polite"><b>01</b> / ${String(d.slides).padStart(2, '0')}</span>
      </div></div>
      <div class="deck"><p class="wrap loading">Slides laden...</p></div>
      <nav class="deck-dots" aria-label="Naar slide"></nav>`;
    const setTop = () => {
      const nh = document.querySelector('.nav')?.offsetHeight || 0;
      const bar = app.querySelector('.deck-bar');
      if (!bar) return;
      bar.style.top = nh + 'px';
      document.documentElement.style.setProperty('--deck-top', (nh + bar.offsetHeight) + 'px');
    };
    setTop();
    window.scrollTo({ top: 0, behavior: 'instant' });
    let slides;
    try { slides = await loadDeck(d.slug); }
    catch { app.querySelector('.deck').innerHTML = `<div class="wrap" style="padding-block:96px"><div class="empty-state"><strong>Slides konden niet laden</strong><p>Het bestand slides/${esc(d.slug)}.md ontbreekt of is niet bereikbaar.</p></div></div>`; return; }
    if (!location.hash.slice(1).startsWith(`slides-${d.slug}`)) return;
    const total = slides.length;
    const pad = n => String(n).padStart(2, '0');
    const metas = slides.map(slideMeta);
    const overviewAt = metas.findIndex(m => m.stijl === 'overzicht') + 1;
    const lastNr = metas.reduce((a, m) => m.nr && m.hoofdstuk ? m.nr : a, '');
    app.querySelector('.deck-count').innerHTML = `<b>01</b> / ${pad(total)}`;
    app.querySelector('.deck').innerHTML = slides.map((md, i) => {
      const meta = metas[i];
      const st = meta.stijl || (i === 0 ? 'titel' : 'licht');
      const html = DOMPurify.sanitize(marked.parse(md.replace(/<!--[\s\S]*?-->/g, ''), { gfm: true }));
      const back = overviewAt && i + 1 !== overviewAt ? `<a class="slide-back" href="#ga-${overviewAt}" aria-label="Terug naar het overzicht" title="Terug naar het overzicht"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></a>` : '';
      const top = meta.hoofdstuk
        ? `<span class="slide-n mono"><span class="ch">${esc(meta.hoofdstuk.replace(/^(\d+)\s+/, '$1 · '))}</span><span class="cnt">Slide ${esc(meta.nr || pad(i + 1))}${lastNr ? ` / ${esc(lastNr)}` : ''}</span>${back}</span>`
        : `<span class="slide-n mono"><span class="cnt">${pad(i + 1)} / ${pad(total)}</span>${back}</span>`;
      return `<section class="slide s-${esc(st)}" id="slide-${i + 1}" aria-label="Slide ${i + 1} van ${total}">
        ${st === 'hoofdstuk' && meta.nr ? `<span class="ch-nr" aria-hidden="true">${esc(meta.nr)}</span>` : ''}
        <div class="wrap slide-in">
          ${top}
          <div class="slide-body">${html}</div>
          ${i === total - 1 ? `<div class="slide-end">${art ? `<a class="btn btn-foam" href="#${esc(art.slug)}">Lees het volledige artikel <span class="arrow" aria-hidden="true">&rarr;</span></a>` : ''}<a class="btn btn-ghost" href="#overzicht">Terug naar het overzicht</a></div>` : ''}
        </div>
        ${i < total - 1 ? `<button class="slide-next" type="button" data-go="${i + 2}" aria-label="Naar slide ${i + 2}"><span aria-hidden="true">&darr;</span></button>` : ''}
      </section>`;
    }).join('');
    const deckEl = app.querySelector('.deck');
    deckEl.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
    deckEl.querySelectorAll('table').forEach(t => { const w = document.createElement('div'); w.className = 'scroll'; t.before(w); w.appendChild(t); });
    deckEl.querySelectorAll('input[type=checkbox]').forEach(c => c.setAttribute('aria-label', c.checked ? 'Beantwoord' : 'Open'));
    deckEl.querySelectorAll('.slide-body').forEach(structure);
    markRefs(deckEl);
    deckEl.querySelectorAll('.slide:not(.s-overzicht):not(.s-hoofdstuk):not(.s-bord):not(.s-kanban) .slide-body > ul, .slide:not(.s-bord) .pp-main > ul').forEach(ul => { if (ul.children.length >= 3 && !ul.querySelector('input')) ul.classList.add('cards'); });
    bulletize(deckEl);
    // Antwoordopties (een sublijst met Ja: / Nee:) worden twee aparte vakken met een eigen label.
    deckEl.querySelectorAll('.slide-body li > ul').forEach(sub => {
      const items = [...sub.children];
      if (!items.length || !items.every(li => /^\s*(ja|nee)\s*:/i.test(li.textContent))) return;
      sub.classList.add('answers');
      items.forEach(li => {
        const t = li.firstChild;
        if (t?.nodeType !== 3) return;
        const m = t.textContent.match(/^\s*(ja|nee)\s*:\s*/i);
        t.textContent = t.textContent.slice(m[0].length).replace(/^\p{Ll}/u, c => c.toUpperCase());
        const k = m[1].toLowerCase();
        li.classList.add('ans', `ans-${k}`);
        li.insertAdjacentHTML('afterbegin', `<span class="ans-key mono">${k === 'ja' ? 'Ja' : 'Nee'}</span>`);
      });
    });
    // Een vetgedrukte opening van een lijstpunt (**Naam:** tekst) wordt een label boven de tekst.
    deckEl.querySelectorAll('.slide:not(.s-hoofdstuk):not(.s-bord):not(.s-kanban) .slide-body li').forEach(li => {
      const f = li.firstChild;
      if (!f || f.nodeName !== 'STRONG') return;
      f.textContent = f.textContent.replace(/:\s*$/, '');
      if (f.nextSibling?.nodeType === 3) f.nextSibling.textContent = f.nextSibling.textContent.replace(/^\s*:?\s*/, '').replace(/^\p{Ll}/u, c => c.toUpperCase());
      f.classList.add('li-label', 'mono');
      li.classList.add('has-label');
    });

    zoomify(deckEl.querySelectorAll('.slide-body img'));
    snippetize(deckEl);

    if (hlTerms?.length) markIn(deckEl, hlTerms);
    const secs = [...deckEl.querySelectorAll('.slide')];
    const dots = app.querySelector('.deck-dots');
    const chapters = metas.map((m, i) => ({ m, i })).filter(x => x.m.stijl === 'hoofdstuk');
    if (chapters.length) {
      const menu = app.querySelector('.deck-menu');
      menu.hidden = false;
      menu.querySelector('.deck-menu-list').innerHTML = (overviewAt ? `<button type="button" data-go="${overviewAt}"><span class="mono">&uarr;</span>Overzicht</button>` : '') +
        chapters.map(({ m, i }) => `<button type="button" data-go="${i + 1}"><span class="mono">${esc(m.nr || '')}</span>${esc(secs[i].querySelector('h1, h2')?.textContent || '')}</button>`).join('');
    }
    if (total <= 16) dots.innerHTML = slides.map((_, i) => `<button type="button" data-go="${i + 1}" aria-label="Slide ${i + 1}"><span>${pad(i + 1)}</span></button>`).join('');
    else dots.hidden = true;

    const smooth = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    const go = (n, how) => { const el = secs[Math.max(0, Math.min(total - 1, n - 1))]; if (el) el.scrollIntoView({ behavior: how || smooth(), block: 'start' }); };
    const onClick = e => {
      const a = e.target.closest('a[href^="#ga-"]');
      if (a) { e.preventDefault(); go(+a.getAttribute('href').slice(4)); return; }
      const b = e.target.closest('[data-go]');
      if (b) { go(+b.dataset.go); const menu = b.closest('details'); if (menu) menu.open = false; }
    };
    app.addEventListener('click', onClick);
    let cur = 1;
    const onScroll = () => {
      const mid = innerHeight * .45;
      let i = 0;
      secs.forEach((s2, j) => { if (s2.getBoundingClientRect().top < mid) i = j; });
      cur = i + 1;
      app.querySelector('.deck-count b').textContent = pad(cur);
      dots.querySelectorAll('button').forEach((b, j) => { const d = Math.abs(j - i); b.classList.toggle('on', d === 0); b.style.setProperty('--w', ([28, 18, 12][d] || 8) + 'px'); b.style.setProperty('--o', [1, .75, .5][d] || .3); });
      dots.classList.toggle('on-dark', /s-(titel|donker|oranje|hoofdstuk)/.test(secs[i].className));
      const max = document.documentElement.scrollHeight - innerHeight;
      const bar = app.querySelector('.read-progress i');
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 1})`;
    };
    const onKey = e => {
      if (document.getElementById('lightbox')?.open || document.getElementById('peek')?.open) return;
      if (e.target.closest?.('input, textarea, select, summary') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (['ArrowDown', 'PageDown', 'j'].includes(e.key)) { e.preventDefault(); go(cur + 1); }
      else if (['ArrowUp', 'PageUp', 'k'].includes(e.key)) { e.preventDefault(); go(cur - 1); }
      else if (e.key === 'Home') { e.preventDefault(); go(1); }
      else if (e.key === 'End') { e.preventDefault(); go(total); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', setTop);
    document.documentElement.classList.add('deck-mode');
    tocObserver = { disconnect: () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); window.removeEventListener('resize', setTop); app.removeEventListener('click', onClick); } };
    if (startAt > 1) requestAnimationFrame(() => go(startAt, 'instant'));
    onScroll();
  }

  // ---------- Instructiepagina: elke ##-kop is een stap om af te vinken ----------
  const AFSLUITERS = new Set(['klaar als']);
  const instrCache = {};
  async function loadInstr(slug) {
    if (instrCache[slug]) return instrCache[slug];
    const res = await fetch(`instructies/${encodeURIComponent(slug)}.md`);
    if (!res.ok) throw new Error(res.status);
    return (instrCache[slug] = (await res.text()).replace(/^---\n[\s\S]*?\n---\n/, ''));
  }
  function stepsOf(md) {
    const tmp = document.createElement('div');
    tmp.innerHTML = DOMPurify.sanitize(marked.parse(md, { gfm: true }));
    const intro = [], steps = [];
    let cur = null, klaar = null;
    [...tmp.children].forEach(el => {
      if (el.tagName === 'H2') {
        const titel = el.textContent.trim();
        cur = { titel, els: [] };
        if (AFSLUITERS.has(titel.toLowerCase())) klaar = cur; else steps.push(cur);
        return;
      }
      (cur ? cur.els : intro).push(el);
    });
    return { intro, steps, klaar };
  }
  // Een ###-kop binnen een stap wordt een inklapbaar alternatief, zoals "Of in Terminal".
  function altify(body) {
    let box = null;
    [...body.children].forEach(el => {
      if (el.tagName === 'H3') {
        box = document.createElement('details'); box.className = 'step-alt';
        box.innerHTML = `<summary><span>${esc(el.textContent)}</span><i aria-hidden="true">+</i></summary><div></div>`;
        el.replaceWith(box);
      } else if (box) box.lastElementChild.appendChild(el);
    });
  }
  const CHECK_SVG = '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect class="box" x="3" y="3" width="18" height="18" rx="5"/><path class="tick" fill="none" d="m8 12.5 2.5 2.5L16 9.5"/></svg>';

  // Duur in de kaart: het korte deel groot ("60 min", "Een dagdeel"), de toelichting klein eronder
  const splitDuur = d => {
    const m = d.match(/^\s*(\d+(?:[-–]\d+)?\s*(?:min(?:uten)?|uur|u)\b|een\s+(?:dagdeel|middag|ochtend|dag|uur))\s*,?\s*(.*)$/i);
    if (m) return [m[1], m[2].charAt(0).toUpperCase() + m[2].slice(1)];
    const i = d.indexOf(',');
    return i > 0 ? [d.slice(0, i).trim(), d.slice(i + 1).trim()] : [d, ''];
  };
  async function renderInstr(ins, startAt) {
    const hlTerms = searchHl; searchHl = null;
    const art = ins.artikel && data.posts.find(p => p.slug === ins.artikel);
    app.innerHTML = `
      <div class="read-progress" aria-hidden="true"><i></i></div>
      <article>
        <header class="instr-hero">
          <div class="wrap instr-head">
            <div class="head-actions"><a href="#overzicht" class="btn"><span class="arrow l" aria-hidden="true">&larr;</span> Overzicht</a>${art ? `<a href="#${esc(art.slug)}" class="btn btn-esp">Waarom? Lees het artikel <span class="arrow" aria-hidden="true">&rarr;</span></a>` : ''}</div>
            <div class="instr-cols">
              <div class="instr-main">
                <div class="instr-kicker"><span class="instr-badge">${CLIP_SVG}Instructie</span><span class="mono">Handleiding · stap voor stap</span></div>
                <h1>${esc(ins.titel)}</h1>
                ${odBanner(ins)}
                <p class="lead">${esc(ins.samenvatting)}</p>
                <div class="chips">${ins.themas.map(t => `<button class="tag" data-thema="${esc(t)}"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[t] || ''}</svg>${esc(themaNaam(t))}</button>`).join('')}</div>
              </div>
              <aside class="instr-prep" aria-label="Voor je begint">
                <span class="mono">Voor je begint</span>
                <dl class="instr-facts">
                  <div><dt>Stappen</dt><dd>${ins.stappen}</dd></div>
                  ${ins.duur ? (([kern, rest]) => `<div><dt>Duur</dt><dd>${esc(kern)}</dd>${rest ? `<p class="fact-note">${esc(rest)}</p>` : ''}</div>`)(splitDuur(ins.duur)) : ''}
                </dl>
                ${ins.nodig?.length ? `<div class="instr-need"><span class="mono">Je hebt nodig</span><ul>${ins.nodig.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div>` : ''}
                <p class="instr-upd mono">Bijgewerkt ${fmt(ins.bijgewerkt)}</p>
              </aside>
            </div>
            <div class="instr-track">
              <span class="mono">Voortgang</span>
              <ol>${Array.from({ length: ins.stappen }, (_, n) => `<li><button type="button" data-jump="${n + 1}" aria-label="Naar stap ${n + 1}">${String(n + 1).padStart(2, '0')}</button></li>`).join('')}</ol>
              <span class="done-count mono" aria-live="polite">0 / ${ins.stappen} gedaan</span>
            </div>
          </div>
        </header>
        <div class="wrap instr-body">
          <nav class="rail" aria-label="Stappen"><span class="mono pill">Stappen</span></nav>
          <div class="steps"><p class="loading" style="padding:0">Instructie laden...</p></div>
        </div>
      </article>`;
    window.scrollTo({ top: 0, behavior: 'instant' });

    const wrap = app.querySelector('.steps');
    let parsed;
    try { parsed = stepsOf(await loadInstr(ins.slug)); }
    catch { wrap.innerHTML = `<div class="empty-state"><strong>Instructie kon niet laden</strong><p>Het bestand instructies/${esc(ins.slug)}.md ontbreekt of is niet bereikbaar.</p></div>`; return; }
    if (!decodeURIComponent(location.hash.slice(1)).startsWith(`instructie-${ins.slug}`)) return;
    const { intro, steps, klaar } = parsed;
    const total = steps.length;
    const pad = n => String(n).padStart(2, '0');
    wrap.innerHTML = '';
    if (intro.length) intro.forEach(el => { if (el.tagName === 'P') el.classList.add('intro'); wrap.appendChild(el); });
    steps.forEach((st, i) => {
      const n = i + 1;
      const sec = document.createElement('section');
      sec.className = 'step'; sec.id = `stap-${n}`;
      sec.setAttribute('aria-labelledby', `stap-${n}-h`);
      sec.innerHTML = `<div class="step-head">
          <span class="step-n" aria-hidden="true">${pad(n)}</span>
          <div class="step-title"><h2 id="stap-${n}-h">${esc(st.titel)}</h2></div>
          <button type="button" class="step-check" aria-pressed="false" data-step="${n}" aria-label="Stap ${n} gedaan">${CHECK_SVG}<span>Gedaan</span></button>
        </div>
        <div class="step-body prose"></div>`;
      const body = sec.querySelector('.step-body');
      st.els.forEach(el => body.appendChild(el));
      altify(body);
      wrap.appendChild(sec);
    });
    if (klaar) {
      const fin = document.createElement('section');
      fin.className = 'finish'; fin.id = 'klaar';
      fin.innerHTML = `<span class="state" aria-live="polite"></span><h2>${esc(klaar.titel)}</h2><div></div>`;
      klaar.els.forEach(el => fin.lastElementChild.appendChild(el));
      wrap.appendChild(fin);
    }
    wrap.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
    snippetize(wrap);
    markRefs(wrap);
    if (hlTerms?.length) markIn(wrap, hlTerms);

    const rail = app.querySelector('.rail');
    rail.insertAdjacentHTML('beforeend', steps.map((st, i) => `<button type="button" data-jump="${i + 1}"><span class="dot">${pad(i + 1)}</span><span>${esc(st.titel)}</span></button>`).join('') +
      '<button type="button" class="reset">Begin opnieuw</button>');
    const secs = [...wrap.querySelectorAll('.step')];
    const railBtns = [...rail.querySelectorAll('[data-jump]')];
    let done = new Set(getDone(ins.slug).filter(n => n >= 1 && n <= total));

    const paint = () => {
      const next = secs.findIndex((_, i) => !done.has(i + 1));
      secs.forEach((s, i) => {
        const d = done.has(i + 1);
        s.classList.toggle('done', d);
        s.classList.toggle('now', i === next);
        if (!d) s.classList.remove('open');
        const b = s.querySelector('.step-check');
        b.setAttribute('aria-pressed', String(d));
        b.querySelector('span').textContent = d ? 'Gedaan' : 'Markeer als gedaan';
        const t = s.querySelector('.step-title');
        let pill = t.querySelector('.now-pill');
        if (i === next && !pill) t.insertAdjacentHTML('afterbegin', '<span class="mono pill pill-esp now-pill">Nu</span>');
        if (i !== next && pill) pill.remove();
        t.setAttribute('role', d ? 'button' : ''); t.tabIndex = d ? 0 : -1;
        if (!d) t.removeAttribute('role');
        if (d) t.setAttribute('aria-expanded', String(s.classList.contains('open'))); else t.removeAttribute('aria-expanded');
      });
      railBtns.forEach((b, i) => { b.classList.toggle('done', done.has(i + 1)); b.classList.toggle('now', i === next); });
      app.querySelector('.done-count').textContent = `${done.size} / ${total} gedaan`;
      app.querySelectorAll('.instr-track li').forEach((li, i) => { li.classList.toggle('on', done.has(i + 1)); li.classList.toggle('now', i === next); });
      const bar = app.querySelector('.read-progress i');
      if (bar) bar.style.transform = `scaleX(${total ? done.size / total : 0})`;
      const fin = wrap.querySelector('.finish');
      if (fin) {
        fin.classList.toggle('all', done.size === total);
        fin.querySelector('.state').textContent = done.size === total ? 'Alle stappen gedaan. Controleer:' : `Nog ${total - done.size} ${total - done.size === 1 ? 'stap' : 'stappen'} te gaan`;
      }
      setDone(ins.slug, [...done].sort((a, b) => a - b));
    };
    const smooth = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    const toggleOpen = s => { s.classList.toggle('open'); paint(); };
    const onClick = e => {
      const c = e.target.closest('.step-check');
      if (c) {
        const n = +c.dataset.step;
        if (done.has(n)) done.delete(n); else done.add(n);
        paint();
        if (done.has(n)) {
          const nextEl = secs.find((_, i) => !done.has(i + 1)) || wrap.querySelector('.finish');
          if (nextEl && nextEl.getBoundingClientRect().top > innerHeight * .7) nextEl.scrollIntoView({ behavior: smooth(), block: 'start' });
        }
        return;
      }
      const t = e.target.closest('.step.done .step-title');
      if (t) { toggleOpen(t.closest('.step')); return; }
      const j = e.target.closest('[data-jump]');
      if (j) { const s = secs[+j.dataset.jump - 1]; if (!s) return; if (s.classList.contains('done') && !s.classList.contains('open')) toggleOpen(s); s.scrollIntoView({ behavior: smooth(), block: 'start' }); return; }
      if (e.target.closest('.rail .reset')) { done = new Set(); paint(); window.scrollTo({ top: 0, behavior: smooth() }); }
    };
    const onKey = e => { const t = e.target.closest?.('.step.done .step-title'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleOpen(t.closest('.step')); } };
    app.addEventListener('click', onClick);
    app.addEventListener('keydown', onKey);
    tocObserver = { disconnect: () => { app.removeEventListener('click', onClick); app.removeEventListener('keydown', onKey); } };
    paint();
    const target = startAt && secs[startAt - 1];
    if (target) { if (target.classList.contains('done')) target.classList.add('open'); paint(); requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant', block: 'start' })); }
  }

  // ---------- Zoeken: alle artikelen en slides, per sectie of slide ----------
  // Hoofdletters en accenten tellen niet mee. Elk woord in de zoekopdracht moet ergens in het stuk voorkomen.
  const norm = s => {
    let out = ''; const map = [];
    for (let i = 0; i < s.length; i++) {
      const n = s[i].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      for (let k = 0; k < n.length; k++) { out += n[k]; map.push(i); }
    }
    return { out, map };
  };
  const termsOf = q => [...new Set(norm(q).out.split(/[\s,]+/).filter(Boolean))];
  const countIn = (hay, t) => { let n = 0, i = -1; while ((i = hay.indexOf(t, i + 1)) !== -1) n++; return n; };
  function ranges(text, terms) {
    const { out, map } = norm(text);
    const rs = [];
    terms.forEach(t => { let i = -1; while ((i = out.indexOf(t, i + 1)) !== -1) rs.push([map[i], map[i + t.length - 1] + 1]); });
    rs.sort((a, b) => a[0] - b[0]);
    const merged = [];
    rs.forEach(r => { const last = merged[merged.length - 1]; if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]); else merged.push([...r]); });
    return merged;
  }
  const hl = (text, terms) => {
    let html = '', at = 0;
    ranges(text, terms).forEach(([a, b]) => { html += esc(text.slice(at, a)) + `<mark>${esc(text.slice(a, b))}</mark>`; at = b; });
    return html + esc(text.slice(at));
  };
  function snippet(text, terms, len = 190) {
    const { out, map } = norm(text);
    const hits = terms.map(t => out.indexOf(t)).filter(i => i >= 0);
    const at = hits.length ? map[Math.min(...hits)] : 0;
    let a = Math.max(0, at - 60), b = Math.min(text.length, a + len);
    if (a > 0) { const sp = text.indexOf(' ', a); if (sp > -1 && sp < at) a = sp + 1; }
    if (b < text.length) { const sp = text.lastIndexOf(' ', b); if (sp > at) b = sp; }
    return (a > 0 ? '&hellip; ' : '') + hl(text.slice(a, b), terms) + (b < text.length ? ' &hellip;' : '');
  }
  const mdText = md => {
    const d = document.createElement('div');
    d.innerHTML = DOMPurify.sanitize(marked.parse(md.replace(/<!--[\s\S]*?-->/g, ''), { gfm: true }));
    d.querySelectorAll('img').forEach(i => i.remove());
    d.querySelectorAll('p, li, h1, h2, h3, h4, h5, td, th, blockquote').forEach(e => e.append(' '));
    return d.textContent.replace(/\s+/g, ' ').trim();
  };
  const unit = (kop, href, loc, text) => {
    if (kop && text.startsWith(kop)) text = text.slice(kop.length).trim();
    if (loc.length > 64) loc = loc.slice(0, loc.lastIndexOf(' ', 62)) + ' \u2026';
    return { kop, href, loc, text, nk: norm(kop).out, nt: norm(text).out };
  };
  let searchIdx = null;
  function buildIndex() {
    if (searchIdx) return searchIdx;
    const posts = data.posts.map(async p => {
      const md = await loadMd(p.slug);
      const parts = md.split(/^## /m);
      const units = [];
      const intro = mdText(parts.shift() || '');
      if (intro) units.push(unit('Inleiding', `#${p.slug}`, 'Inleiding', intro));
      parts.forEach(part => {
        const nl = part.indexOf('\n');
        const kop = (nl < 0 ? part : part.slice(0, nl)).trim();
        units.push(unit(kop, `#${p.slug}/${slugify(kop)}`, kop, mdText(nl < 0 ? '' : part.slice(nl + 1))));
      });
      return { kind: 'Artikel', doc: p, href: `#${p.slug}`, units };
    });
    const decks = (data.decks || []).map(async d => {
      const slides = await loadDeck(d.slug);
      const units = slides.map((md, i) => {
        const clean = md.replace(/<!--[\s\S]*?-->/g, '');
        const kop = (clean.match(/^#{1,4}\s+(.+)$/m)?.[1] || '').replace(/[*_`]/g, '').trim();
        const nr = String(i + 1).padStart(2, '0');
        return unit(kop, `#slides-${d.slug}/${i + 1}`, `Slide ${nr}${kop ? ` · ${kop}` : ''}`, mdText(clean));
      });
      return { kind: 'Slides', doc: d, href: `#slides-${d.slug}`, units };
    });
    const instrs = (data.instructies || []).map(async ins => {
      const md = await loadInstr(ins.slug);
      const parts = md.split(/^## /m);
      parts.shift();
      let nr = 0;
      const units = parts.map(part => {
        const nl = part.indexOf('\n');
        const kop = (nl < 0 ? part : part.slice(0, nl)).trim();
        const isEnd = AFSLUITERS.has(kop.toLowerCase());
        if (!isEnd) nr++;
        const label = isEnd ? kop : `Stap ${String(nr).padStart(2, '0')} · ${kop}`;
        return unit(kop, isEnd ? `#instructie-${ins.slug}` : `#instructie-${ins.slug}/${nr}`, label, mdText(nl < 0 ? '' : part.slice(nl + 1)));
      });
      return { kind: 'Instructie', doc: ins, href: `#instructie-${ins.slug}`, units };
    });
    searchIdx = Promise.allSettled([...posts, ...decks, ...instrs]).then(rs => rs.filter(r => r.status === 'fulfilled').map(r => {
      const e = r.value;
      e.meta = norm(`${e.doc.titel} ${e.doc.samenvatting} ${e.doc.themas.map(themaNaam).join(' ')}`).out;
      e.nTitel = norm(e.doc.titel).out;
      return e;
    }));
    return searchIdx;
  }
  function searchIn(idx, terms) {
    return idx.map(e => {
      const inDoc = t => e.meta.includes(t) || e.units.some(u => u.nk.includes(t) || u.nt.includes(t));
      if (!terms.every(inDoc)) return null;
      let score = 0, total = 0;
      terms.forEach(t => { if (e.nTitel.includes(t)) score += 12; if (e.meta.includes(t)) score += 4; });
      const hits = e.units.map(u => {
        const found = terms.filter(t => u.nk.includes(t) || u.nt.includes(t));
        if (!found.length) return null;
        const n = terms.reduce((s, t) => s + countIn(u.nt, t) + countIn(u.nk, t), 0);
        total += n;
        return { u, s: found.length * 6 + terms.filter(t => u.nk.includes(t)).length * 4 + Math.min(n, 8) };
      }).filter(Boolean).sort((a, b) => b.s - a.s);
      score += hits.reduce((s, h) => s + h.s, 0) / 3;
      return { e, hits, total, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score);
  }
  let searchRun = 0;
  async function runSearch(q) {
    const res = app.querySelector('#zoekres');
    const rest = app.querySelector('.ov-rest');
    if (!res) return;
    const run = ++searchRun;
    const query = q.trim();
    const terms = termsOf(query);
    history.replaceState(null, '', query ? `#zoek=${encodeURIComponent(query)}` : '#overzicht');
    app.querySelector('.ov-hero')?.classList.toggle('searching', terms.length > 0);
    if (!terms.length) { res.hidden = true; res.innerHTML = ''; rest.hidden = false; return; }
    rest.hidden = true; res.hidden = false;
    if (!res.innerHTML) res.innerHTML = '<p class="loading" style="padding:0">Zoeken...</p>';
    const idx = await buildIndex();
    if (run !== searchRun) return;
    const found = searchIn(idx, terms);
    const docs = found.length;
    const head = `<div class="sec-head"><h2 id="sr-h"><span class="sec-n" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span>Zoekresultaten</h2>
      <p class="sr-sum">${docs ? `${docs} ${docs === 1 ? 'stuk' : 'stukken'} met &ldquo;${esc(query)}&rdquo;` : ''}</p></div>`;
    if (!docs) {
      res.innerHTML = `${head}<div class="empty-state"><strong>Niets gevonden voor &ldquo;${esc(query)}&rdquo;</strong>
        <p>Probeer een ander of korter trefwoord. Alle woorden moeten in hetzelfde artikel, deck of dezelfde instructie voorkomen.</p>
        <button class="btn" type="button" data-clear>Wis zoekopdracht</button></div>`;
      return;
    }
    const MAX = 4;
    res.innerHTML = head + `<div class="sr-list">${found.map(({ e, hits, total }) => `
      <article class="sr-doc">
        <a class="sr-head" href="${esc(e.href)}">
          <span class="meta mono"><span>${e.kind}</span><span>${total} ${total === 1 ? 'treffer' : 'treffers'}</span></span>
          <h3>${hl(e.doc.titel, terms)}</h3>
          <p>${hl(e.doc.samenvatting, terms)}</p>
        </a>
        ${hits.length ? `<ul class="sr-hits">${hits.slice(0, MAX).map(({ u }) => `
          <li><a href="${esc(u.href)}">
            <span class="sr-loc mono">${hl(u.loc, terms)}</span>
            <span class="sr-snip">${snippet(u.text || u.kop, terms)}</span>
            <span class="arrow" aria-hidden="true">&rarr;</span>
          </a></li>`).join('')}</ul>` : ''}
        ${hits.length > MAX ? `<p class="sr-more mono">+ ${hits.length - MAX} ${e.kind === 'Slides' ? 'slides' : e.kind === 'Instructie' ? 'stappen' : 'secties'} meer</p>` : ''}
      </article>`).join('')}</div>`;
  }
  // Na een klik op een resultaat worden de zoekwoorden in het artikel of deck gemarkeerd.
  function markIn(root, terms) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('script, style, mark, svg, button.zoom') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(node => {
      const t = node.textContent;
      const rs = ranges(t, terms);
      if (!rs.length) return;
      const frag = document.createDocumentFragment();
      let at = 0;
      rs.forEach(([a, b]) => { frag.append(t.slice(at, a)); const m = document.createElement('mark'); m.textContent = t.slice(a, b); frag.append(m); at = b; });
      frag.append(t.slice(at));
      node.replaceWith(frag);
    });
  }
  app.addEventListener('click', e => {
    if (e.target.closest('[data-clear]')) { const i = app.querySelector('#zoek'); if (i) { i.value = ''; runSearch(''); i.focus(); } return; }
    if (e.target.closest('#zoekres a[href^="#"]')) searchHl = termsOf(app.querySelector('#zoek')?.value || '');
  });
  document.addEventListener('keydown', e => {
    if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input, textarea, select, [contenteditable]')) return;
    const i = app.querySelector('#zoek');
    if (!i) return;
    e.preventDefault(); i.focus(); i.select();
  });

  function relatedHtml(p) {
    const rel = data.posts.filter(q => q.slug !== p.slug && q.themas.some(t => p.themas.includes(t))).slice(0, 3);
    if (!rel.length) return '';
    return `<section class="wrap related" aria-labelledby="rel-h"><div class="sec-head"><h2 id="rel-h">Meer over deze thema's</h2></div><div class="grid">${rel.map(cardHtml).join('')}</div></section>`;
  }

  app.addEventListener('click', e => {
    if (e.target.closest('[data-open-filters]')) { e.preventDefault(); openFilters(); return; }
    const el = e.target.closest('[data-thema], [data-tool], [data-soort], [data-wis]');
    if (!el) return;
    e.preventDefault();
    // Een themalabel in een artikel opent het overzicht met alleen dat thema.
    if (!app.querySelector('#filters')) { location.hash = el.dataset.thema ? `thema-${el.dataset.thema}` : 'overzicht'; return; }
    applyFilter(el);
  });

  // Navigatie: ankerlinks naar het overzicht, ook vanuit een artikel of deck
  const menuBtn = document.querySelector('.menu-btn'), navLinks = document.getElementById('nav-links');
  const closeMenu = () => { menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Op deze pagina'); navLinks.classList.remove('open'); };
  // Openen en sluiten van het menu doet de Nav-component.
  navLinks.addEventListener('click', e => {
    const a = e.target.closest('a[data-goto]'); if (!a) return;
    e.preventDefault(); closeMenu();
    const go = () => document.getElementById(a.dataset.goto)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (document.getElementById(a.dataset.goto)) go();
    else { location.hash = 'overzicht'; setTimeout(go, 80); }
  });

  window.addEventListener('hashchange', route);
  fetch('posts.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(j => { data = j; route(); })
    .catch(() => { app.innerHTML = '<div class="wrap" style="padding-block:96px"><div class="empty-state"><strong>Findings konden niet laden</strong><p>posts.json is niet bereikbaar. Open de pagina via een webserver, niet als los bestand.</p></div></div>'; });
}
