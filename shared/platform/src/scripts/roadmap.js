// AI-roadmap: tekent de routekaart uit window.ROADMAP (roadmap-data.js uit de inhoud), met voortgang in de browser.
(() => {
  /* ---------- Inhoud: komt uit roadmap-data.js ---------- */
  const D = window.ROADMAP;
  const BASE = '';
  // Een link in de data ({ soort, slug, titel }) wordt een link naar Shareable of Research
  const LINK = {
    artikel:    slug => [`research.html#${slug}`, 'Artikel'],
    instructie: slug => [`research.html#instructie-${slug}`, 'Instructie'],
      };
  const toLink = l => { const [path, k] = (LINK[l.soort] || LINK.artikel)(l.slug); return { href: BASE + path, local: path, t: l.titel, k, only: l.alleenVoor, soort: l.soort || 'artikel', slug: l.slug }; };
  // Ruwe markdown van een link, zodat Claude de instructie zelf kan lezen
  // Openbare ruwe bestanden, zodat Claude ze kan lezen, ook als de site zelf achter een login staat.
  const RAW = D.promptBron || 'https://raw.githubusercontent.com/Studio-Bakkie/studio-bakkie-hackathon/main/shared/learning-heroes/';
  const RAW_PATH = { instructie: 'instructies/', artikel: 'posts/' };
  const rawOf = l => { const [slug, nr] = l.slug.split('/'); return { url: RAW + (RAW_PATH[l.soort] || RAW_PATH.artikel) + slug + '.md', nr }; };
  const LABELS = Object.fromEntries(Object.entries(D.thema).map(([k, v]) => [k, { t: v.titel, c: v.kleur }]));
  const SIZES = Object.fromEntries(Object.entries(D.grootte).map(([k, v]) => [k, { t: v.titel, desc: v.uitleg }]));
  const ACCESS = Object.fromEntries(Object.entries(D.toegang).map(([k, v]) => [k, { t: v.titel, desc: v.uitleg }]));
  const SIZE_ROLES = D.rollen.grootte, ACCESS_ROLES = D.rollen.toegang;
  const ZONES = D.fases.map((f, i) => ({ id: f.id, nr: String(i + 1).padStart(2, '0'), t: f.titel, sub: f.uitleg || '',
    layout: f.indeling === 'routes' ? 'routes' : 'cols', routes: (f.routes || []).map(r => ({ id: r.id, t: r.titel })) }));
  const pick = (o, size, access) => o ? [...((o.grootte && o.grootte[size]) || []), ...((o.toegang && o.toegang[access]) || [])] : [];
  const STEPS = D.stappen.map(x => ({
    id: x.id, zone: x.fase, route: x.route, col: x.kolom, t: x.titel, mile: x.mijlpaal, labels: x.labels || [], req: x.nodig || [],
    extraReq: x.extraNodig, only: x.alleenVoor, kind: x.soort, action: x.actie, why: x.waarom,
    how: (x.links || []).map(toLink), deep: (x.verdieping || []).map(toLink),
    done: typeof x.afgerondAls === 'string' ? x.afgerondAls : null, doneBy: typeof x.afgerondAls === 'object' ? x.afgerondAls : null,
    doneExtra: x.afgerondAlsExtra, roles: x.rollenVoorProfiel, tip: x.tips && { size: x.tips.grootte, access: x.tips.toegang }, open: x.nogAfTeStemmen,
  }));
  const PRESETS = D.snelkeuzes || [];
  const SEED = Object.fromEntries(Object.entries(D.voorbeeldVoortgang || {}).map(([k, done]) => [k, { done, recheck: [] }]));
  const ODD = D.ongebruikelijk || [];

  const BY = Object.fromEntries(STEPS.map(s => [s.id, s]));
  // alleenVoor ({ grootte: [...], toegang: [...] }) geldt voor stappen en voor losse links
  const fits = only => !only || ((!only.grootte || only.grootte.includes(state.size)) && (!only.toegang || only.toegang.includes(state.access)));
  const VIS = () => STEPS.filter(s => fits(s.only));
  const ORD = () => VIS().map(s => s.id);
  const reqOf = s => s.req.concat(pick(s.extraReq, state.size, state.access)).filter(r => BY[r] && VIS().includes(BY[r]));
  const routeName = id => (ZONES.flatMap(z => z.routes).find(r => r.id === id) || {}).t;
  const zoneOf = s => ZONES.find(z => z.id === s.zone);

  /* ---------- Voortgang ---------- */
  // Voorbeeldvoortgang komt uit roadmap-data.js
  const KEY = 'lh-ai-roadmap-v1';
  const clone = o => JSON.parse(JSON.stringify(o));
  const first = PRESETS[0] || {};
  let state = { size: first.grootte || Object.keys(SIZES)[0], access: first.toegang || Object.keys(ACCESS)[0], progress: clone(SEED) };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.progress && SIZES[s.size] && ACCESS[s.access]) state = s; } catch (e) {}
  if (!SIZES[state.size]) state.size = Object.keys(SIZES)[0];
  if (!ACCESS[state.access]) state.access = Object.keys(ACCESS)[0];
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };
  const combo = () => `${state.size}-${state.access}`;
  const P = () => state.progress[combo()] || (state.progress[combo()] = { done: [], recheck: [] });
  const isDone = id => P().done.includes(id);
  const status = id => {
    const p = P();
    if (p.recheck.includes(id)) return 'recheck';
    if (p.done.includes(id)) return 'done';
    return reqOf(BY[id]).every(isDone) ? 'available' : 'locked';
  };
  const missing = id => {
    // Alle ontbrekende voorwaarden, ook verder terug, in kaartvolgorde
    const out = new Set();
    const walk = x => reqOf(BY[x]).forEach(r => { if (!isDone(r)) { out.add(r); walk(r); } });
    walk(id);
    return ORD().filter(x => out.has(x));
  };
  const dependents = id => {
    const out = new Set();
    const walk = x => VIS().forEach(s => { if (reqOf(s).includes(x) && !out.has(s.id)) { out.add(s.id); walk(s.id); } });
    walk(id);
    return out;
  };

  /* ---------- Weergave ---------- */
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ICON = {
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
    lock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    redo: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/></svg>',
    flag: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4h11l-2 4 2 4H5"/></svg>',
    branch: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="5" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 7v12M6 14c0-4 12-1 12-4"/></svg>',
    stamp: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
    copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
  };
  const STATE_T = { done: 'Afgerond', available: 'Nu mogelijk', locked: 'Op slot', recheck: 'Opnieuw controleren' };

  let selected = null, activeLabel = null, justDone = null;
  const map = $('#map');
  const openOverride = {}; // fase-id -> true/false als iemand een fase open- of dichtklapt

  const nodeHTML = s => {
    const st = status(s.id), nr = String(ORD().indexOf(s.id) + 1).padStart(2, '0');
    const inner = st === 'done' ? ICON.check : st === 'locked' ? ICON.lock : st === 'recheck' ? ICON.redo : s.mile ? ICON.flag : nr;
    const sub = `<small class="st">${STATE_T[st]}</small>${s.mile ? '<small class="st mile-tag">Mijlpaal</small>' : ''}`;
    return `<button type="button" class="node ${st}${s.mile ? ' mile' : ''}" data-id="${s.id}" aria-label="${esc(s.t)}, ${STATE_T[st]}">
      <span class="ico"><span>${inner}</span></span>
      <span class="t"><b>${esc(s.t)}</b><span class="tags">${sub}</span></span>
      ${st === 'done' ? `<span class="stamp${justDone === s.id ? ' pop' : ''}" aria-hidden="true">${ICON.stamp}</span>` : ''}
      ${st === 'recheck' ? '<span class="flag">Hercontrole</span>' : ''}
    </button>`;
  };

  const zoneState = z => {
    const steps = VIS().filter(s => s.zone === z.id);
    if (steps.every(s => status(s.id) === 'done')) return 'done';
    if (steps.some(s => status(s.id) !== 'locked')) return 'active';
    return 'locked';
  };
  // Afgeronde fases klappen in; actieve en nog dichte fases staan open, zodat je vooruit kunt kijken
  const isOpen = z => (z.id in openOverride ? openOverride[z.id] : zoneState(z) !== 'done');
  const PH_STATE = { done: 'Gehaald', active: 'Doel', locked: 'Op slot' };
  const FLAG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4h11l-2 4 2 4H5"/></svg>';
  const CHEV = '<svg class="ph-chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  function renderMap() {
    map.innerHTML = ZONES.map(z => {
      const steps = VIS().filter(s => s.zone === z.id);
      const d = steps.filter(s => isDone(s.id)).length, zs = zoneState(z), open = isOpen(z);
      let body;
      if (z.layout === 'routes') {
        body = `<div class="z-routes" style="--n:${Math.min(z.routes.length, 4)}">${z.routes.map(r => {
          const rs = steps.filter(s => s.route === r.id); if (!rs.length) return '';
          const rd = rs.every(s => isDone(s.id)), closed = rs.every(s => status(s.id) === 'locked');
          return `<div class="route${rd ? ' done' : ''}${closed ? ' closed' : ''}"><div class="route-head">${ICON.branch}${esc(r.t)}</div>${rs.map(nodeHTML).join('')}</div>`;
        }).join('')}</div>`;
      } else {
        // Kolommen: stappen met hetzelfde kolomnummer staan onder elkaar (parallel), anders elk een eigen kolom
        const cols = []; steps.forEach((x, i) => { const key = x.col != null ? 'k' + x.col : 's' + i; let c = cols.find(c => c.key === key); if (!c) cols.push(c = { key, items: [] }); c.items.push(x); });
        const n = cols.length > 4 && cols.every(c => c.items.length === 1) ? 3 : Math.min(cols.length, 4);
        body = cols.every(c => c.items.length === 1)
          ? `<div class="z-row" style="--n:${n}" data-cols="${n}">${steps.map(nodeHTML).join('')}</div>`
          : `<div class="z-cols" style="--n:${cols.length}">${cols.map(c => `<div class="col">${c.items.map(nodeHTML).join('')}</div>`).join('')}</div>`;
      }
      // Wat moet er eerst af voordat deze fase opengaat?
      const entry = zs === 'locked' ? [...new Set(steps.flatMap(reqOf).filter(r => BY[r].zone !== z.id && !isDone(r)))] : [];
      const dot = zs === 'done' ? ICON.check : zs === 'locked' ? ICON.lock : `<span>${z.nr}</span>`;
      const sub = zs === 'done' ? `${d} van ${steps.length} stappen afgerond` : z.sub;
      return `<li class="phase ${zs}" data-zone="${z.id}" style="--p:${d / steps.length}">
        <span class="ph-dot" aria-hidden="true">${dot}</span>
        <div class="ph-card">
          <button type="button" class="ph-head" data-phase="${z.id}" aria-expanded="${open}" aria-controls="ph-${z.id}">
            <span class="ph-title"><span class="mono">Fase ${z.nr}</span><h3>${esc(z.t)}</h3><p>${esc(sub)}</p></span>
            <span class="ph-meta"><span class="ph-count">${d}/${steps.length}</span>${(() => { const m = steps.find(x => x.mile), goal = m ? m.mile : steps[steps.length - 1].t; return `<span class="ph-flag" title="${m ? 'Mijlpaal' : 'Laatste stap'}: ${esc(goal)} (${PH_STATE[zs].toLowerCase()})">${zs === 'done' ? ICON.check : FLAG}<span>${esc(goal)}</span></span>`; })()}${CHEV}</span>
          </button>
          ${entry.length ? `<div class="ph-lock">${ICON.lock} Op slot. Je kunt de stappen al bekijken; ze gaan open zodra af is: ${entry.map(r => `<button type="button" data-go="${r}">${esc(BY[r].t)}</button>`).join('')}</div>` : ''}
          <div class="ph-body" id="ph-${z.id}"${open ? '' : ' hidden'}>${body}</div>
        </div>
      </li>`;
    }).join('');
    if (activeLabel) map.querySelectorAll('.node').forEach(n => n.classList.toggle('dim', !BY[n.dataset.id].labels.includes(activeLabel)));
    map.querySelectorAll('.node').forEach(n => { if (n.dataset.id === selected) n.setAttribute('aria-current', 'step'); });
    justDone = null;
  }

  function renderBar() {
    const seg = (obj, cur, k) => Object.entries(obj).map(([id, o]) => `<button type="button" data-${k}="${id}" aria-pressed="${cur === id}">${esc(o.t)}</button>`).join('');
    $('#size').innerHTML = seg(SIZES, state.size, 'size');
    $('#access').innerHTML = seg(ACCESS, state.access, 'access');
    $('#presets').innerHTML = PRESETS.map(x => `<button type="button" class="preset" data-preset="${esc(x.grootte)}|${esc(x.toegang)}" aria-pressed="${x.grootte === state.size && x.toegang === state.access}">${x.icoon ? `<span class="pr-ico" aria-hidden="true">${esc(x.icoon)}</span>` : ''}<span>${esc(x.titel)}</span></button>`).join('');
    const o = ODD.find(x => x.grootte === state.size && x.toegang === state.access);
    const odd = o ? ` <span class="odd">${esc(o.tekst)}</span>` : '';
    $('#prof-desc').innerHTML = `${esc(SIZES[state.size].desc)} ${esc(ACCESS[state.access].desc)}${odd}`;
  }

  function renderLabels() {
    $('#labels').innerHTML = '<span class="bar-label" style="margin-right:4px">Thema’s</span>' + Object.entries(LABELS).map(([k, l]) =>
      `<button type="button" class="lbl" data-label="${k}" aria-pressed="${activeLabel === k}" style="--c:${l.c}"><i></i>${esc(l.t)}</button>`).join('') +
      (activeLabel ? '<button type="button" class="lbl-reset" data-label="">Alles tonen</button>' : '');
  }

  let currentPrompt = '';
  function buildPrompt(s, z, st, roles, crit, tips, miss, links) {
    const L = [];
    L.push(`Help me de stap "${s.t}" van onze AI-roadmap uit te voeren.`, '');
    L.push(`Fase: ${z.nr} ${z.t}`, `Profiel: ${SIZES[state.size].t}, toegang ${ACCESS[state.access].t.toLowerCase()}`);
    L.push(`Doel: ${s.action}`, `Waarom: ${s.why}`, `Klaar als: ${crit}`);
    if (roles.length) L.push('Rollen: ' + roles.map(([r, t]) => `${r} ${t}`).join('; '));
    if (tips.length) L.push('Let op voor dit profiel: ' + tips.join(' '));
    if (st === 'locked' && miss.length) L.push(`Deze stap staat nog op slot. Eerst nodig: ${miss.map(id => BY[id].t).join(', ')}. Controleer eerst met mij of die stappen af zijn.`);
    const ins = links.filter(l => l.soort === 'instructie'), rest = links.filter(l => l.soort !== 'instructie');
    if (ins.length) { L.push('', 'Instructies (lees ze eerst; ruwe markdown):'); ins.forEach(l => { const r = rawOf(l); L.push(`- ${l.t}: ${r.url}${r.nr ? ` (alleen stap ${r.nr}, de ${r.nr}e kop met ##)` : ''}`); }); }
    if (rest.length) { L.push('', 'Achtergrond (alleen lezen als het helpt):'); rest.forEach(l => L.push(`- ${l.t}: ${rawOf(l).url}`)); }
    L.push('', 'Werkwijze:',
      '1. Vat in drie regels samen wat we gaan doen en welke gegevens of keuzes je van mij nodig hebt (namen, logins, mappen).',
      '2. Voer de instructies stap voor stap uit. Gebruik de commando\'s en prompts daaruit, aangepast aan mijn situatie. Doe één stap tegelijk en laat zien wat je doet.',
      '3. Vraag het mij bij elke keuze die bij mij ligt. Wacht op mijn akkoord voor alles wat niet terug te draaien is: rechten wijzigen, iemand uitnodigen, publiceren, mergen of verwijderen.',
      '4. Kan je iets niet zelf (bijvoorbeeld een instelling op github.com), zeg dan precies waar ik moet klikken en wacht tot ik klaar ben.',
      '5. Loop aan het eind met mij de punten onder "Klaar als" na en zeg of de stap af is. Stel nieuwe inzichten voor als Knowledge Push.');
    return L.join('\n');
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.append(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch {} ta.remove(); return ok;
    }
  }
  const linkHTML = l => `<a class="lg-link${l.only ? ' for-prof' : ''}" href="${l.href}" data-local="${l.local}" target="_blank" rel="noopener"><span class="lk-meta"><em>${l.k}</em>${l.only ? '<i>Voor jouw profiel</i>' : ''}</span><b>${esc(l.t)}</b><span class="arr" aria-hidden="true">&rarr;</span></a>`;
  function renderDetail() {
    const s = BY[selected], st = status(selected), z = zoneOf(s);
    const k = s.kind;
    // Een eigen rolverdeling per profiel gaat voor de algemene rollen
    const own = s.roles && s.roles[combo()];
    const roles = own || [...((SIZE_ROLES[state.size] || {})[k] || []), ...((ACCESS_ROLES[state.access] || {})[k] || [])];
    const db = s.doneBy, extra = s.doneExtra && s.doneExtra[state.size];
    const crit = (db ? (db[combo()] || db[state.access] || db[state.size] || '') : (s.done || '')) + (extra ? ' ' + extra : '');
    const miss = st === 'locked' ? missing(selected) : [];
    const variant = `<p class="d-prof">Voor <b>${esc(SIZES[state.size].t.toLowerCase())}</b> met toegang <b>${esc(ACCESS[state.access].t.toLowerCase())}</b></p>`;
    const tips = s.tip ? [s.tip.size && s.tip.size[state.size], s.tip.access && s.tip.access[state.access]].filter(Boolean) : [];
    let finish;
    if (st === 'available') finish = `<div class="btns"><button type="button" class="fbtn" data-act="done">${ICON.check} Stap afronden</button></div>`;
    else if (st === 'done') finish = `<div class="btns"><button type="button" class="fbtn ghost" data-act="undo">Vinkje terugdraaien</button></div>`;
    else if (st === 'recheck') {
      const ok = reqOf(s).every(isDone);
      finish = `<p>Een voorwaarde is teruggedraaid. Klopt deze stap nog?</p><div class="btns"><button type="button" class="fbtn" data-act="confirm"${ok ? '' : ' disabled title="Rond eerst de voorwaarden af"'}>${ICON.check} Nog steeds in orde</button><button type="button" class="fbtn ghost" data-act="undo">Terugzetten</button></div>`;
    } else finish = `<div class="btns"><button type="button" class="fbtn" disabled>${ICON.lock} Nog niet beschikbaar</button></div>`;

    const links = s.how.concat(s.deep || []).filter((l, i, all) => fits(l.only) && all.findIndex(x => x.href === l.href && fits(x.only)) === i);
    currentPrompt = buildPrompt(s, z, st, roles, crit, tips, miss, links);
    $('#detail').innerHTML = `
      <div class="d-top"><span class="mono pill"><span class="num">${z.nr}</span>${esc(z.t)}</span>${s.route ? `<span class="lbl"><i style="--c:var(--accent)"></i>Route: ${esc(routeName(s.route))}</span>` : ''}<span class="d-state ${st}">${s.mile ? 'Mijlpaal · ' : ''}${STATE_T[st]}</span></div>
      <h2>${esc(s.t)}</h2>
      <div class="d-labels">${s.labels.map(k => `<span class="lbl" style="--c:${LABELS[k].c}"><i></i>${esc(LABELS[k].t)}</span>`).join('')}</div>
      ${miss.length ? `<div class="need"><h4 class="mono" style="font-size:11px">Eerst nodig</h4>${miss.map(id => `<button type="button" data-go="${id}">${esc(BY[id].t)} <span>&rarr;</span></button>`).join('')}</div>` : ''}
      <div class="d-sec"><h4>Actie</h4><p class="d-action" style="color:var(--esp)">${esc(s.action)}</p></div>
      <div class="d-sec"><h4>Rolverdeling</h4>${variant}<div class="roles">${roles.map(([r, t]) => `<div class="role"><b>${esc(r)}</b><span>${esc(t)}</span></div>`).join('')}</div></div>
      <div class="d-sec"><h4>Waarom doen we dit?</h4><p>${esc(s.why)}</p></div>
      <div class="d-sec"><h4>Zo doe je het</h4><div class="links">${links.map(linkHTML).join('')}</div></div>
      <div class="ai-copy"><div><b>Met Claude uitvoeren</b><p>Kopieer een prompt met deze stap, je profiel en de instructies. Plak hem in Claude Code: Claude leest de instructies, voert de stap met je uit en vraagt je bij elke keuze.</p></div><button type="button" class="copy-btn" data-copy>${ICON.copy} Kopieer prompt voor Claude</button></div>
      ${tips.length ? `<div class="note-open tip"><b>Voor dit profiel</b>${tips.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
      ${s.open ? `<div class="note-open"><b>Nog af te stemmen.</b> ${esc(s.open)}</div>` : ''}
      <div class="finish"><h4 class="mono" style="font-size:11px">Stap afronden</h4><p>${esc(crit)}</p>${finish}</div>`;
    localLinks($('#detail'));
  }

  function placeDetail() {
    const det = $('#detail');
    if (matchMedia('(max-width: 960px)').matches) {
      const n = map.querySelector(`.node[data-id="${selected}"]`);
      if (n && n.nextElementSibling !== det) n.after(det);
    } else if (det.parentElement !== $('#detail-home')) $('#detail-home').append(det);
  }

  function render() {
    $('#detail-home').append($('#detail')); // eerst terug, anders verdwijnt het detail met de kaart
    renderBar(); renderMap(); renderDetail(); placeDetail();
  }

  let toastTimer;
  function toast(msg) {
    $('#toast-text').textContent = msg;
    $('#toast').classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => $('#toast').classList.remove('show'), 3200);
  }

  function select(id, scroll) {
    selected = id; openOverride[BY[id].zone] = true; render();
    if (scroll) {
      const stacked = matchMedia('(max-width: 960px)').matches;
      const el = stacked ? map.querySelector(`.node[data-id="${id}"]`) : map.querySelector(`.node[data-id="${id}"]`);
      el && el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    const n = map.querySelector(`.node[data-id="${id}"]`); n && n.focus({ preventScroll: true });
  }

  function act(kind) {
    const p = P(), id = selected;
    if (kind === 'done') {
      const before = new Set(ORD().filter(x => status(x) === 'available'));
      p.done.push(id); justDone = id;
      const opened = ORD().filter(x => status(x) === 'available' && !before.has(x));
      const check = ORD().filter(x => p.recheck.includes(x) && reqOf(BY[x]).every(isDone));
      toast(opened.length ? `Afgerond. Nu open: ${opened.map(x => BY[x].t).join(', ')}.` : check.length ? `Afgerond. Controleer nu opnieuw: ${check.map(x => BY[x].t).join(', ')}.` : BY[id].mile ? `Mijlpaal gehaald: ${BY[id].mile}.` : 'Stap afgerond.');
    } else if (kind === 'undo') {
      p.done = p.done.filter(x => x !== id); p.recheck = p.recheck.filter(x => x !== id);
      const flagged = [...dependents(id)].filter(x => p.done.includes(x) && !p.recheck.includes(x));
      p.recheck.push(...flagged);
      toast(flagged.length ? `Teruggezet. ${flagged.length} vervolgstap${flagged.length > 1 ? 'pen' : ''} gemarkeerd om opnieuw te controleren.` : 'Vinkje teruggedraaid.');
    } else if (kind === 'confirm') {
      p.recheck = p.recheck.filter(x => x !== id); justDone = id;
      toast('Gecontroleerd en nog in orde.');
    }
    save(); render();
  }

  /* ---------- Interactie ---------- */
  document.addEventListener('click', e => {
    const node = e.target.closest('.node[data-id]'); if (node && map.contains(node)) return select(node.dataset.id, false);
    const ph = e.target.closest('[data-phase]'); if (ph) { const z = ZONES.find(x => x.id === ph.dataset.phase); openOverride[z.id] = !isOpen(z); return render(); }
    const go = e.target.closest('[data-go]'); if (go) return select(go.dataset.go, true);
    const a = e.target.closest('[data-act]'); if (a && !a.disabled) return act(a.dataset.act);
    if (e.target.closest('[data-copy]')) { copyText(currentPrompt).then(ok => toast(ok ? 'Prompt gekopieerd. Plak hem in Claude Code.' : 'Kopiëren lukte niet. Selecteer de tekst handmatig.')); return; }
    const sz = e.target.closest('[data-size]'), ac = e.target.closest('[data-access]'), pr = e.target.closest('[data-preset]');
    if (sz) state.size = sz.dataset.size; if (ac) state.access = ac.dataset.access; if (pr) [state.size, state.access] = pr.dataset.preset.split('|');
    if (sz || ac || pr) { save(); for (const k in openOverride) delete openOverride[k]; selected = firstOpen(); return render(); }
    const l = e.target.closest('[data-label]');
    if (l) { activeLabel = l.dataset.label && activeLabel !== l.dataset.label ? l.dataset.label : null; return render(); }
  });
  $('#reset').addEventListener('click', () => { state.progress = clone(SEED); for (const k in openOverride) delete openOverride[k]; save(); selected = firstOpen(); render(); toast('Voorbeeldvoortgang teruggezet.'); });

  const firstOpen = () => ORD().find(id => status(id) === 'recheck') || ORD().find(id => status(id) === 'available') || ORD().slice(-1)[0];
  selected = firstOpen();

  let raf;
  addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(placeDetail); });

  function localLinks(root) {
    if (/github\.io$|^localhost$|^127\.0\.0\.1$/.test(location.hostname)) root.querySelectorAll('a[data-local]').forEach(a => { a.href = a.dataset.local; a.removeAttribute('target'); });
  }
  render();
})();
