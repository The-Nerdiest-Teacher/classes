/* The search for an animation: the field on the home page and at the top of each course, and the magnifier in the header of the lessons.
   Every word of every lesson is in assets/search/fr.js and en.js, which search/make.py writes each time the site is built. They are loaded
   when a student goes to the field, not before.
   A word is found without its accents, in the plural, in the other language and with a spelling mistake.

   First the search itself. It knows nothing about the page, and search/index.mjs uses it too: a word is cut the same way when it is stored
   and when it is typed. The field and the results are below. */
const SEARCH = (() => {

const GREEK = { α: 'alpha', β: 'beta', γ: 'gamma', δ: 'delta', ε: 'epsilon', θ: 'theta', λ: 'lambda', μ: 'mu', π: 'pi', ρ: 'rho', σ: 'sigma', τ: 'tau', φ: 'phi', ω: 'omega' };
/* É is e, œ is oe, ₂ is 2, Δ is delta */
const fold = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/[α-ω]/g, c => ` ${GREEK[c] || ''} `);
/* enzymes, enzyme: enzym. noyaux, noyau. battery, batteries: batteri */
const stem = w => w.length < 4 ? w : w.replace(/([^e])aux$/, '$1al').replace(/[sx]$/, '').replace(/e$/, '').replace(/y$/, 'i');
/* what a word sounds like: fotosintèse is photosynthèse */
const SOUNDS = [[/ph/g, 'f'], [/y/g, 'i'], [/ch|qu?|c(?![ei])/g, 'k'], [/sc|c|z/g, 's'], [/ks/g, 'x'], [/ti(?=on)/g, 'si'], [/h/g, ''], [/eau|au/g, 'o'], [/ai|ei/g, 'e'],
  [/[ae][mn](?=[^aeioumn])/g, 'an'], [/im(?=[bp])/g, 'in'], [/om(?=[bp])/g, 'on'], [/g(?=[ei])/g, 'j'], [/(.)\1+/g, '$1'], [/^(.{5,}?)[aeiou]?[sxtdp]*$/, '$1']];
const sound = w => SOUNDS.reduce((s, [a, b]) => s.replace(a, b), w);
/* the words that say nothing: the search passes over them. "son" stays, it is a sound, and so does "or" in French: it is gold */
const STOP = new Set(('a y i le la les un une des du de au aux et ou en dans sur sous par pour avec sans entre vers chez que qui quoi dont se sa ses ce cet cette ces il elle ils elles on nous vous je tu te ta ton tes mon mes est sont etre avoir ont as ai ne pas plus '
  + 'comment pourquoi quand quel quelle quels quelles fait faire marche fonctionne est-ce animation animations video lecon lecons sujet '
  + 'the an of and or in on to at by for from with without is are was be it its this that these those how what why when which who does do did done work works lesson lessons about my your').split(' ').map(stem));
/* the words that say too little alone: "effet Doppler" is not found by "effet" */
const VAGUE = new Set(('effet loi principe theorie type etape systeme reaction calcul calculer formule test labo laboratoire exemple definition schema tableau modele methode experience facteur difference exercice probleme question partie '
  + 'effect law principle theory step system calculation calculate formula lab laboratory example diagram table model method experiment factor exercise problem part').split(' ').map(stem));
/* the words of a text, without l', d', qu' and 's. A number alone is not a word */
const cut = s => (fold(s).replace(/\b([cdjlmnst]|(jus|lors|puis)?qu)['’]|['’]s\b/g, ' ').match(/[a-z0-9]+/g) || []).filter(w => /\D/.test(w));
const empty = (w, lang) => STOP.has(stem(w)) && !(w === 'or' && lang === 'fr');
const words = (s, lang) => cut(s).filter(w => !empty(w, lang)).map(stem);

/* Letters to add, remove, change or swap to go from a to the beginning of b. More than max: 99 */
function far(a, b, max) {
  let p = null, q = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const r = [i]; let low = i;
    for (let j = 1; j <= b.length; j++) {
      r[j] = Math.min(q[j] + 1, r[j - 1] + 1, q[j - 1] + (a[i - 1] !== b[j - 1]));
      if (p && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) r[j] = Math.min(r[j], p[j - 2] + 1);
      low = Math.min(low, r[j]);
    }
    if (low > max) return 99;
    [p, q] = [q, r];
  }
  return Math.min(...q);
}
/* the letters of a word, one bit each: a quick way to put aside the words that cannot be the right one */
const letters = w => { let b = 0; for (let i = 0; i < w.length; i++) b |= 1 << (w.charCodeAt(i) & 31); return b; };
const missing = (a, b) => { let x = a & ~b, n = 0; while (x) { x &= x - 1; n++; } return n; };

/* An index has one line for each word, "enzym CBad3 enzyme": the word, the places where it is, and the word as it is written, if a mistake has to be corrected.
   The places are numbered from the first lesson to the last: the lesson itself, then each of its steps. A number counts double, plus one if the word is important in that place. */
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const pack = L => { let s = '', last = 0; for (const n of L) { let d = n - last; last = n; do { const v = d & 31; d >>= 5; s += ABC[v | (d ? 32 : 0)]; } while (d); } return s; };
const unpack = s => { const L = []; let n = 0, d = 0, k = 0; for (const c of s) { const v = ABC.indexOf(c); d |= (v & 31) << k; k += 5; if (v < 32) { n += d; L.push(n); d = k = 0; } } return L; };

const LANGS = {}, KNOWN = new Map;                 // fr and en, once they are loaded. KNOWN: the words already looked for
function add(lang, X) {
  const W = [], P = [], S = [], at = [];
  for (const l of X.words.split('\n')) { const [w, p, s] = l.split(' '); W.push(w); P.push(p); S.push(s); }
  X.lessons.forEach((l, i) => { at.push([i, -1]); l.steps.forEach((_, j) => at.push([i, j])); l.names = [l.title, l.short || ''].map(t => t.replace(/<[^>]*>/g, '')); });
  LANGS[lang] = { ...X, W, P, S, at, N: new Map(W.map((w, n) => [w, n])), D: [], G: [], K: null, B: null }; KNOWN.clear();
}
/* the places of the word n: [[lesson, step or -1, important], ...] */
const places = (X, n) => X.D[n] ||= unpack(X.P[n]).map(v => [...X.at[v >> 1], v & 1]);
/* 3 = the word is important for a whole lesson, 2 = for a step, 0 = only in the sentences */
const weight = (X, n) => X.G[n] ??= Math.max(...places(X, n).map(p => p[2] ? p[1] < 0 ? 3 : 2 : 0));
/* the languages to look in. For ten minutes after a publication, a browser may hold one new file and one old: then the other language is left out */
const langs = lang => Object.keys(LANGS).filter(l => LANGS[l].v === LANGS[lang].v);
const known = (w, lang) => langs(lang).some(l => { const n = LANGS[l].N.get(stem(w)); return n != null && weight(LANGS[l], n); });

/* the words of the index that a typed word can mean: { found: [[language, word, mark out of 1], ...], near: the word it was taken for, if it has a mistake } */
function meanings(raw, lang) {
  const w = stem(raw), found = []; let sure = false;
  for (const l of langs(lang)) {
    const X = LANGS[l], own = l === lang ? 1 : .8;
    if (raw.length < 2) { const n = X.N.get(raw); if (n != null) found.push([l, n, own]); sure = true; continue; }      // vitamine D, courbe en J
    X.W.forEach((v, n) => {
      const k = v === w ? 1 : v.startsWith(raw) || w.length > 4 && v.startsWith(w) ? .4 + .4 * w.length / v.length : w.length > 4 && v.includes(w) ? .3 : 0;
      if (k) { found.push([l, n, k * own]); if (k === 1 || v.startsWith(raw) && weight(X, n)) sure = true; }
    });
  }
  if (raw.length > 1 && found.some(f => LANGS[f[0]].W[f[1]] === w)) for (const f of found) if (LANGS[f[0]].W[f[1]] !== w) f[2] *= .25;     // spin is spin, before spinal
  if (sure || raw.length < 4) return { found };
  /* a spelling mistake. How far is each word of the index, by its sound (fotosintèse) and by its letters (pohtosynthèse)? 1 = one letter to change */
  const s = sound(w), sb = letters(s), wb = letters(w), smax = s.length < 4 ? 0 : s.length < 7 ? 1 : s.length < 10 ? 2 : 3, wmax = w.length < 7 ? 1 : w.length < 11 ? 2 : 3, near = [];
  const steps = (a, b, max) => { const d = far(a, b, max); return d && d + (b[0] !== a[0]) * .6 + Math.min(.4, Math.max(0, b.length - a.length) * .08); };
  for (const l of langs(lang)) {
    const X = LANGS[l]; X.K ||= X.W.map(sound); X.B ||= [X.K.map(letters), X.W.map(letters)];
    X.W.forEach((u, n) => {
      if (u.length < 3) return;
      const v = X.K[n]; let d = v === s ? 0 : s.length > 3 && v.startsWith(s) ? .3 : 99;
      if (d > 1 && missing(wb, X.B[1][n]) <= wmax) d = steps(w, u, wmax);
      if (d > 1 && smax && v.length > 2 && missing(sb, X.B[0][n]) <= smax) d = Math.min(d, steps(s, v, smax));
      if (d < 1 || d <= 3.7 && far(w, u, 9) < (w.length < 8 ? 2 : w.length * .34) && (weight(X, n) || d < 2 && w.length > 6)) near.push([l, n, .8 - .16 * d + weight(X, n) * .02 - (l !== lang) * .02, d]);
    });
  }
  const low = Math.min(...near.map(f => f[3])), kept = near.filter(f => f[3] <= (low === .3 ? 1.1 : low + .5)).sort((a, b) => b[2] - a[2]);
  /* or two words stuck together: acidebase */
  if (!(low < 1.3)) for (let i = 3; i <= raw.length - 3; i++) if (known(raw.slice(0, i), lang) && known(raw.slice(i), lang)) return { found, two: [raw.slice(0, i), raw.slice(i)] };
  return { found: [...found, ...kept], near: kept[0] };
}
const mean = (w, lang) => { const k = lang + w; if (!KNOWN.has(k)) KNOWN.set(k, meanings(w, lang)); return KNOWN.get(k); };

/* The lessons for what is typed, best first: { list: [{ lesson, title, all, steps }], mended, lost }. lesson = its number in the list of the index, title = 1 if its title says it all,
   all = it has all the words, steps = the numbers of the steps where the words are, best first. mended = what was typed, corrected. lost = the words that no lesson has.
   home = the course of the page: its lessons come a little before the others */
function find(typed, lang, home) {
  const none = { list: [], mended: '', lost: [] }; if (!LANGS[lang]) return none;
  let T = [], mended = false; const origin = {};                                                // origin: the word as it was typed
  for (const piece of typed.trim().split(/[\s,;/]+/)) for (const w of cut(piece)) if (!empty(w, lang)) { T.push(w); origin[w] = piece; }
  T.forEach((w, i) => { if (i && w.length > 1 && T[i - 1].length > 1 && known(T[i - 1] + w, lang)) { T[i] = T[i - 1] + w; T[i - 1] = ''; } });               // photo synthèse
  T = [...new Set(T.filter(w => w).flatMap(w => mean(w, lang).two || w))];
  if (!T.some(w => w.length > 1)) return none;
  const joined = Object.values(T.reduce((g, w, k) => { if (/\w-\w/.test(fold(origin[w] || ''))) (g[origin[w]] ||= []).push(k); return g; }, {}));                  // the parts of semi-conducteur go together
  const R = new Map, L = LANGS[lang].lessons, instead = [], I = [], sense = new Map;           // sense: the words of the index that were meant, and how surely
  T.forEach((raw, k) => {
    const M = mean(raw, lang), seen = new Map;
    for (const [l, n, q] of M.found) for (const [i, j, strong] of places(LANGS[l], n)) {
      let s = seen.get(i); if (!s) seen.set(i, s = new Map([['q', 0]]));
      s.set(j, Math.max(s.get(j) || 0, q * (j < 0 ? strong ? 10 : 1.5 : strong ? 5 : 1))); s.set('q', Math.max(s.get('q'), q));
    }
    for (const [l, n, q] of M.found) { const w = LANGS[l].W[n]; sense.set(w, Math.max(sense.get(w) || 0, q)); }
    I[k] = Math.log(1 + L.length / (seen.size || .5)); instead[k] = raw;                       // a word that is in few lessons counts more
    if (M.near) { const [l, n] = M.near, s = LANGS[l].S[n]; if (s) { instead[k] = s; mended = true; } }
    for (const [i, s] of seen) { let r = R.get(i); if (!r) R.set(i, r = []); r[k] = s; }
  });
  const all = I.reduce((a, b) => a + b), list = [];
  for (const [i, r] of R) {
    for (const g of joined) if (g.some(k => !r[k])) for (const k of g) delete r[k];
    if (!r.some(s => s)) continue;
    const steps = new Map; let score = 0, part = 0, title = 0;
    r.forEach((s, k) => {
      let top = 0, n = 0; for (const [j, v] of s) if (j !== 'q') { top = Math.max(top, v); if (j >= 0) { n++; steps.set(j, (steps.get(j) || 0) + v * I[k]); } }
      score += I[k] * (top + .5 * Math.log(1 + n) * s.get('q')); part += I[k] * s.get('q');
    });
    score += .5 * Math.max(0, ...steps.values());                                               // the words are together in one step
    for (const g of langs(lang)) for (const t of LANGS[g].lessons[i].names) { const w = words(t, g); if (w.length) title = Math.max(title, w.reduce((n, x) => n + (sense.get(x) || 0), 0) / Math.max(w.length, T.length)); }
    score *= (part / all) ** 2 * (1 + title) * (L[i].id.startsWith(home + '/') ? 1.6 : 1);      // all the words that were typed, or only some of them
    const has = r.filter(s => s).length === T.length; if (!has && T.every((w, k) => !r[k] || VAGUE.has(stem(w)))) continue;
    list.push({ lesson: i, score, title, all: has, steps: [...steps].sort((a, b) => b[1] - a[1] || a[0] - b[0]) });
  }
  list.sort((a, b) => b.score - a.score || a.lesson - b.lesson);
  const least = (list[0]?.score || 0) * .08, full = list.some(r => r.all);
  return { list: list.filter((r, n) => r.score > least * (full && !r.all ? 3 : 1) && (full || n < 5)), mended: mended ? instead.join(' ') : '',
    lost: T.filter((w, k) => w.length > 1 && !mean(w, lang).found.length).map(w => origin[w] || w) };
}
return { fold, stem, sound, words, cut, far, pack, unpack, add, find, LANGS };
})();

/* The page: the field, the results, and the window that the magnifier opens in a lesson */
if (typeof document !== 'undefined') (() => {

const d = document, HOME = d.body.dataset.course || '', ROOT = new URL(d.body.dataset.base || './', location.href).href;      // read now: a lesson changes its address with the language
const lang = () => d.documentElement.lang === 'en' ? 'en' : 'fr';
const TEXT = {
  fr: { clear: 'Effacer', close: 'Fermer', step: n => `Étape ${n}\u00a0: `, count: n => n > 1 ? `${n} animations` : '1 animation',
    mended: q => `Résultats pour «\u00a0${q}\u00a0»`, some: w => (w ? `Aucune animation n’a le mot «\u00a0${w}\u00a0»` : 'Aucune animation n’a tous ces mots') + '. Voici les plus proches\u00a0:', none: q => `Aucune animation pour «\u00a0${q}\u00a0». Essaie un autre mot, en français ou en anglais.`,
    more: n => `Montrer les ${n} autres`, wait: 'Un instant…', lost: 'La recherche ne s’ouvre pas. Vérifie ta connexion, puis réessaie.' },
  en: { clear: 'Clear', close: 'Close', step: n => `Step ${n}: `, count: n => n > 1 ? `${n} animations` : '1 animation',
    mended: q => `Results for “${q}”`, some: w => (w ? `No animation has the word “${w}”` : 'No animation has all these words') + '. Here are the closest:', none: q => `No animation for “${q}”. Try another word, in English or in French.`,
    more: n => `Show the other ${n}`, wait: 'One moment…', lost: 'The search does not open. Check your connection, then try again.' }
};
const FIRST = 10;                                  // the number of results shown at first

/* the index of the language of the page comes first, then the other one. Each time one arrives, the results are made again */
const asked = {}; let lost = false;
function load() {
  for (const l of lang() === 'en' ? ['en', 'fr'] : ['fr', 'en']) if (!asked[l]) {
    asked[l] = true; const s = d.createElement('script'); s.src = `${ROOT}assets/search/${l}.js`; s.async = false;
    s.onload = () => { lost = false; d.dispatchEvent(new Event('search-ready')); }; s.onerror = () => { asked[l] = false; lost = true; s.remove(); d.dispatchEvent(new Event('search-ready')); };
    d.head.append(s);
  }
}

/* one result: the lesson, then the steps where the words are, unless the title says it all */
function result(r, X, T) {
  const l = X.lessons[r.lesson], [c] = l.id.split('/'), url = `${ROOT}${lang() === 'en' ? 'en/' : ''}${l.id}.html`, [code, strands] = X.courses[c];
  const best = r.steps.length ? r.steps[0][1] : 0, steps = r.title > .99 ? [] : r.steps.filter(([j, v]) => v > best * .6 && l.steps[j][0] !== 0 && l.steps[j][0] !== 'bilan').slice(0, 3).sort((a, b) => a[0] - b[0]);
  return `<li><a href="${url}">${l.pic ? `<img src="${ROOT}assets/${l.pic}" alt="" width="480" height="270" loading="lazy">` : ''}<b>${l.title}</b></a>
<p class="in">${code}, ${strands[l.strand]}</p>
<p class="about">${l.intro}</p>${steps.length ? `
<ul>${steps.map(([j]) => { const [i, t] = l.steps[j]; return `<li><a href="${url}#etape-${i}">${i > 0 ? T.step(i) : ''}${t}</a></li>`; }).join('')}</ul>` : ''}</li>`;
}

/* a field and its results. changed(words) is called when the results have changed */
function start(form, changed) {
  const input = form.querySelector('input'), said = form.querySelector('.said'), list = form.querySelector('.found'), more = form.querySelector('.more');
  let timer, before = null;
  function show() {
    clearTimeout(timer);
    const typed = input.value.trim(), T = TEXT[lang()], X = SEARCH.LANGS[lang()], state = [typed, lang(), Object.keys(SEARCH.LANGS).length, lost].join('|');
    if (state === before) return; before = state;
    let text = '', items = [];
    if (typed && !X) text = lost ? T.lost : T.wait;
    else if (typed) {
      const r = SEARCH.find(typed, lang(), HOME); items = r.list;
      if (items.length) text = !items[0].all ? T.some(r.lost[0]) : (r.mended ? T.mended(r.mended) + (lang() === 'en' ? ': ' : '\u00a0: ') : '') + T.count(items.length);
      else if (SEARCH.words(typed, lang()).some(w => w.length > 1)) text = T.none(typed);
    }
    said.textContent = text;
    list.innerHTML = items.slice(0, FIRST + 2).map(x => result(x, X, T)).join('');
    if (items.length > FIRST + 2) [...list.children].slice(FIRST).forEach(e => e.remove());        // two more are not worth a button
    more.hidden = items.length <= FIRST + 2; more.textContent = more.hidden ? '' : T.more(items.length - FIRST);
    more.onclick = () => { const n = list.children.length; list.insertAdjacentHTML('beforeend', items.slice(n).map(x => result(x, X, T)).join('')); more.hidden = true; list.children[n].querySelector('a').focus(); };
    changed(typed, items.length);
    /* on a phone the keyboard hides half of the page: the field goes to the top, so that the results can be seen */
    if (items.length && innerWidth < 641 && d.activeElement === input && form.getBoundingClientRect().top > 130) form.scrollIntoView();
  }
  input.addEventListener('focus', load);
  form.addEventListener('pointerenter', load);
  input.addEventListener('input', () => { load(); clearTimeout(timer); timer = setTimeout(show, input.value ? 90 : 0); });
  form.addEventListener('submit', e => { e.preventDefault(); show(); const a = list.querySelector('a'); a ? a.focus() : input.focus(); });      // Enter: the first result, and the keyboard of a phone goes away
  form.addEventListener('reset', () => setTimeout(() => { show(); input.focus(); }));
  d.addEventListener('search-ready', show);
  return { input, show, ask(q) { input.value = q; load(); show(); } };
}

/* in the page. The words stay in the address, so that Back, a copied link and the other language find the same results */
const page = d.querySelector('main .find');
if (page) {
  let timer; const other = d.querySelector('.bar .lang'), there = other.href;
  const put = (address, q) => { const u = new URL(address); q ? u.searchParams.set('q', q) : u.searchParams.delete('q'); return u.href; };
  const field = start(page, (q, n) => {
    page.closest('main').classList.toggle('finding', n > 0);
    other.href = put(there, q); clearTimeout(timer);
    timer = setTimeout(() => { try { history.replaceState(history.state, '', put(location.href, q)); } catch { /* a page opened from a folder keeps its address */ } }, 300);
  });
  const go = () => { scrollTo(0, 0); field.input.focus({ preventScroll: true }); field.input.select(); };
  const q = new URL(location.href).searchParams.get('q') || field.input.value;
  if (q) field.ask(q);
  if (location.hash === '#chercher') addEventListener('load', go);
  /* a link to a strand, while the results are in its place */
  addEventListener('hashchange', () => { if (location.hash === '#chercher') return go(); const e = location.hash && d.getElementById(location.hash.slice(1)); if (e && page.closest('main').matches('.finding')) { field.ask(''); e.scrollIntoView(); } });
  d.addEventListener('click', e => { if (e.target.closest('.bar .seek') && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); go(); } });
}

/* in a lesson: a window over the page. An old browser without <dialog> follows the link, to the field at the top of the course */
else if (window.HTMLDialogElement) {
  let box, field, words = '';
  function open(q = '') {
    const T = TEXT[lang()], a = d.querySelector('.bar .seek');
    if (box) box.remove();
    if (window.pauseLecon) pauseLecon();                                                           // the lesson stops while the student looks for something else
    box = d.createElement('dialog'); box.className = 'seeker'; box.setAttribute('aria-label', a.title);
    box.innerHTML = `<form class="find" role="search"><label for="mot">${a.title}</label>
<p class="box">${a.innerHTML}<input type="search" id="mot" placeholder="${a.dataset.example}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><button type="reset">${T.clear}</button></p>
<p class="said" role="status"></p><ol class="found"></ol><button type="button" class="more" hidden></button></form><button type="button" class="shut">${T.close}</button>`;
    d.body.append(box); field = start(box.querySelector('form'), q => { words = q; });
    box.querySelector('.shut').onclick = () => box.close();
    box.addEventListener('keydown', e => e.stopPropagation());                                     // the space bar and the arrows are not for the lesson
    box.addEventListener('click', e => {
      const a = e.target.closest('a');
      if (e.target === box) box.close();                                                           // beside the window
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (a.href.split('#')[0] === location.href.split('#')[0]) {                                  // the lesson that is already here: at the step, or where the student was
        e.preventDefault(); box.close(); const m = /^#etape-(\w+)$/.exec(a.hash);
        if (m) { try { history.replaceState(history.state, '', a.href); } catch { /* from a folder */ } allerEtape(m[1]); }
      }
      else try { history.replaceState({ ...history.state, find: words }, ''); } catch { /* from a folder */ }      // Back opens the window again, with the same results
    });
    box.addEventListener('close', () => { if (history.state?.find) try { history.replaceState({ ...history.state, find: '' }, ''); } catch { /* from a folder */ } });
    box.showModal(); field.input.focus(); load(); if (q) field.ask(q);
  }
  d.addEventListener('click', e => { if (e.target.closest('.bar .seek') && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); open(); } });
  if (history.state?.find) open(history.state.find);
}
})();
