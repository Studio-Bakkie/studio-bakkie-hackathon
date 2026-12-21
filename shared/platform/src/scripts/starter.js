// Starterset: kopieerknoppen, keuze simpel of grondig, de bestandsbrowser en de sporen als tabs.
(() => {
  const VAR = {
    algemeen: { json: 'starter/starter.json', gh: 'https://github.com/learning-heroes-033/multi-mind-kennisbank/blob/main/starter/multi-mind/' },
    lh: { json: 'starter/learning-heroes.json', gh: 'https://github.com/learning-heroes-033/multi-mind-kennisbank/blob/main/starter/learning-heroes/multi-mind/' },
  };
  let GH = VAR.algemeen.gh;
  // Keuze simpel of grondig bij kennis uit oude chats
  document.querySelectorAll('.scan-switch button').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.scan;
    document.querySelectorAll('[data-scan-panel]').forEach(p => { p.hidden = p.dataset.scanPanel !== v; });
    document.querySelectorAll('.scan-switch button').forEach(x => x.setAttribute('aria-pressed', x.dataset.scan === v));
  }));
  // Kopieerknoppen
  document.addEventListener('click', async e => {
    const btn = e.target.closest('[data-copy]'); if (!btn) return;
    const code = btn.closest('.snippet').querySelector('pre code'), label = btn.querySelector('span');
    try { await navigator.clipboard.writeText(code.textContent); }
    catch { const r = document.createRange(); r.selectNodeContents(code); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); document.execCommand('copy'); sel.removeAllRanges(); }
    btn.classList.add('done'); label.textContent = 'Gekopieerd';
    setTimeout(() => { btn.classList.remove('done'); label.textContent = 'Kopieer'; }, 1600);
  });
  // Bestandsbrowser
  const tree = document.getElementById('fb-tree'), code = document.getElementById('fb-code'), path = document.getElementById('fb-path'), gh = document.getElementById('fb-gh');
  const cache = {};
  const load = v => (cache[v] ||= fetch(VAR[v].json).then(r => r.json()));
  const render = files => {
    document.getElementById('st-count').textContent = files.length;
    const groups = new Map();
    files.forEach(f => { const i = f.pad.lastIndexOf('/'); const dir = i < 0 ? '' : f.pad.slice(0, i + 1); if (!groups.has(dir)) groups.set(dir, []); groups.get(dir).push(f); });
    const dirs = [...groups.keys()].sort((a, b) => a === '' ? -1 : b === '' ? 1 : a.localeCompare(b));
    tree.replaceChildren();
    const show = (f, btn) => {
      tree.querySelectorAll('.fb-file').forEach(b => b.removeAttribute('aria-current'));
      btn.setAttribute('aria-current', 'true');
      path.textContent = f.pad; code.textContent = f.inhoud; gh.href = GH + f.pad;
      code.parentElement.scrollTop = 0;
    };
    let first = null;
    dirs.forEach(dir => {
      const h = document.createElement('p'); h.className = 'fb-dir'; const c = document.createElement('code'); c.textContent = dir || 'multi-mind/'; h.append(c); tree.append(h);
      groups.get(dir).forEach(f => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'fb-file';
        b.textContent = f.pad.slice(dir.length); b.addEventListener('click', () => show(f, b)); tree.append(b);
        if (f.pad === 'README.md') first = [f, b];
      });
    });
    if (first) show(...first);
  };
  const setVariant = v => {
    GH = VAR[v].gh;
    load(v).then(render).catch(fail);
  };
  const fail = () => { tree.innerHTML = '<p class="fb-dir">Kon de bestanden niet laden. Bekijk ze op <a href="https://github.com/learning-heroes-033/multi-mind-kennisbank/tree/main/starter">GitHub</a>.</p>'; };
  setVariant('lh');
})();
/* Sporen als tabs */
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tracks .track'));
  if (!tabs.length) return;
  function kies(id, scroll) {
    tabs.forEach(function (tab) {
      var aan = tab.getAttribute('href') === '#' + id;
      tab.setAttribute('aria-selected', aan ? 'true' : 'false');
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !aan;
    });
    if (scroll) document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function (e) {
      e.preventDefault();
      var id = tab.getAttribute('href').slice(1);
      kies(id, false);
      history.replaceState(null, '', '#' + id);
    });
  });
  function vanHash() {
    var id = location.hash.slice(1);
    var el = id && document.getElementById(id);
    var paneel = el && el.closest('.track-panel');
    if (paneel) {
      var tab = document.querySelector('.track[aria-controls="' + paneel.id + '"]');
      kies(tab.getAttribute('href').slice(1), false);
      el.scrollIntoView({ block: 'start' });
    }
  }
  window.addEventListener('hashchange', vanHash);
  vanHash();
})();
