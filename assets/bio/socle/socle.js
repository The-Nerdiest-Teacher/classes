/* The player and everything under it, for all the lessons made on the common base.
   Loaded last: bio.js (languages, tabs), dessin.js (drawing tools), then the lesson: lecon.js (words), voix.js (times of the voice), film.js (drawings).
   The clock follows the voice. Each language has its own film: same pictures, other words, other moments. */

(() => {
const langue_ = p => p[LG === 'en' ? 1 : 0];
const NUMERO = id => typeof id === 'number' && id > 0;

/* ---- the text and the times of the voice ---- */
const MARQUE = /\{([a-zà-ÿ][\wà-ÿ]*)\}/gi, sansMarques = s => s.replace(MARQUE, ''), nu = s => sansMarques(s).replace(/\[\w+:([^\]]*)\]/g, '$1').replace(/<\/?[a-z]+>/g, '');
const VOIX_ = typeof VOIX === 'undefined' ? null : VOIX;
if (!VOIX_) { console.warn('no voix.js yet: the times are guessed from the length of the sentences'); $('#oVoix').checked = false; $('#oVoix').closest('label').hidden = true; }
function preparer(l) {
  const k = l === 'en' ? 1 : 0, LEAD0 = 1.15, LEAD = .3, SC = {}; let T = 0;
  const TEXTE = LECON.scenes.map(s => {
    const q = { id: s.id, titre: s.titre[k], t0: T, beats: s.phrases.map((p, i) => {
      const net = nu(p[k]), v = VOIX_ && VOIX_[l][s.id] && VOIX_[l][s.id][i], b = { txt: sansMarques(p[k]), m: {}, pad: (p[2] && p[2].pause) ?? (i === s.phrases.length - 1 ? 1.2 : .9) };
      if (VOIX_ && (!v || v.x !== net)) console.error(`the voice does not say the text: step ${s.id}, sentence ${i} (${l}). Run voix.py again`);
      b.d = v ? v.d : Math.max(1.6, net.length * .066);
      let c = 0; for (const m of p[k].matchAll(MARQUE)) { c = nu(p[k].slice(0, m.index)).length; b.m[m[1]] = v && v.m[m[1]] != null ? v.m[m[1]] : b.d * c / net.length; }
      b.t0 = T; b.on = T + (i ? LEAD : LEAD0); b.off = b.on + b.d; T = b.off + b.pad; return b;
    }) };
    q.t1 = T; return SC[s.id] = q;
  });
  /* at(step, sentence, 'mark') = when the marked word is said. A number in place of the mark: 0 = start of the sentence, 1 = its end. The last number is added, in seconds */
  const at = (s, b, f = 0, plus = 0) => {
    const q = SC[s] && SC[s].beats[b]; if (!q) throw Error(`at(${s}, ${b}): there is no such sentence`);
    if (typeof f === 'number') return q.on + f * q.d + plus;
    if (q.m[f] == null) throw Error(`at(${s}, ${b}, '${f}'): no mark {${f}} in this sentence (${l})`);
    return q.on + q.m[f] + plus;
  };
  const scenes = creerFilm({ at, SC, LG: l, _: (fr, en) => l === 'en' ? en : fr });
  for (const s of TEXTE) if (!scenes[s.id]) console.error(`film.js draws nothing for the step ${s.id}`);
  return { TEXTE, SC, TOTAL: T, at, scenes };
}
const FILMS = { fr: preparer('fr'), en: preparer('en') };
let TEXTE, SC, TOTAL, at;
const prendreFilm = () => { ({ TEXTE, SC, TOTAL, at } = FILMS[LG]); }; prendreFilm();
const ORDRE = TEXTE.map(s => s.id), FIN = ORDRE[ORDRE.length - 1], PLAN = Object.fromEntries(LECON.scenes.map(s => [s.id, s]));

/* ---- the picture ---- */
const boite = $('#lecteur'); D = dessinateur($('#c'));
const FOND = LECON.fond || '#eaf0fb';
function fond(c) { const g = D.g; g.globalAlpha = 1; g.fillStyle = c; g.fillRect(0, 0, D.W, D.H); const q = g.createRadialGradient(D.W / 2, D.H * .42, 0, D.W / 2, D.H / 2, Math.max(D.W, D.H) * .56); q.addColorStop(0, 'rgba(255,255,255,.66)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, D.W, D.H); }
function image(id, t) { D.g.setTransform(D.k, 0, 0, D.k, 0, 0); D.v ? D.cadre(11.2, 11.6) : D.cadre(21, 8.4); fond(PLAN[id].fond || FOND); D.g.save(); const f = FILMS[LG].scenes[id]; if (f) f(t); D.g.restore(); D.g.globalAlpha = 1; }
/* a step comes in over the last picture of the step before it */
const couche = document.createElement('canvas');
function dessine(t) {
  const s = sceneDe(t), i = ORDRE.indexOf(s.id), k = seg(t, s.t0, s.t0 + .5); D.boites.length = 0;
  if (i && k < 1) {
    const a = D.g; image(ORDRE[i - 1], TEXTE[i - 1].t1 - .02); couche.width = D.toile.width; couche.height = D.toile.height;
    D.g = couche.getContext('2d'); D.boites.length = 0; image(s.id, t); D.g = a; a.save(); a.setTransform(1, 0, 0, 1, 0, 0); a.globalAlpha = k; a.drawImage(couche, 0, 0); a.restore();
  } else image(s.id, t);
}
/* labels too long for the map of the steps: smaller, on two lines, so that the map never covers the buttons beside it */
function serrer(large) { const m = $('#carte'); m.classList.remove('serre'); if (large) m.classList.toggle('serre', m.scrollWidth > m.clientWidth + 1); }
const petit = () => boite.classList.contains('haut') || boite.classList.contains('mini');
/* on a phone, the title of the active steps is whole and may cover its neighbours: those it touches are hidden */
function couvrir() {
  const T = BLOCS.map(([b]) => b.firstChild), a = T.find(h => h.parentNode.classList.contains('ici')), r = a && petit() ? a.getBoundingClientRect() : null;
  for (const h of T) { const q = h.getBoundingClientRect(); h.classList.toggle('couvert', !!r && h !== a && q.right > r.left && q.left < r.right); }
}
/* on a phone, a long sentence is smaller, so that it stays between the film and the buttons; if that is not enough, the note above it is hidden */
function ajuster() {
  const c = $('#phrase'), b = $('#bande'), e = $('#pari'); c.classList.remove('petite'); b.classList.remove('seule'); if (!petit()) return;
  const trop = () => c.offsetHeight > b.clientHeight - (e.hidden ? 0 : e.offsetTop + e.offsetHeight) + 1;
  if (trop()) { c.classList.add('petite'); if (!e.hidden && trop()) b.classList.add('seule'); }
}
function taille() {
  const haut = innerWidth / innerHeight < 1.02; boite.classList.toggle('haut', haut); const q = boite.getBoundingClientRect();
  boite.classList.toggle('court', !haut && q.width < 930); boite.classList.toggle('mini', !haut && q.width < 760); boite.classList.toggle('icones', !haut && q.width < 620);
  boite.style.setProperty('--u', (haut ? Math.max(.86, Math.min(q.width / 390, q.height / 780)) : Math.min(q.width / 1920, q.height / 1080)) + 'px');
  serrer(!haut && q.width >= 760); couvrir();
  const s = $('#scene').getBoundingClientRect(), w = Math.max(50, Math.round(s.width)), h = Math.max(50, Math.round(s.height)), k = Math.min(finesse, devicePixelRatio || 1, 2300 / w);
  if (D.W !== w || D.H !== h || D.k !== k) { D.toile.width = Math.round(w * k); D.toile.height = Math.round(h * k); D.regle(w, h, k); D.cache.clear(); }
  peindre(); ajuster();
}

/* ---- caption: a long one is cut at the end of a sentence, so that each line makes sense ---- */
const riche = s => signe((LG === 'en' ? colle(s) : lie(typo(s))).replace(/[ \u202f]+(?=[?!])/g, '').replace(/\[(\w+):([^\]]*)\]/g, (m, c, w) => `<span class="${c}"${LECON.couleurs && LECON.couleurs[c] ? ` style="color:${LECON.couleurs[c]}"` : ''}>${w}</span>`));
function lignes(s) { const n = nu(s).length; if (n < 66) return s; let b = -1, e = .24; for (let i = 1; i < s.length; i++) { const c = s[i - 1]; if (s[i] !== ' ' || !'.?!:,'.includes(c)) continue; const q = Math.abs(nu(s.slice(0, i)).length / n - .5) + (c === ',' ? .17 : c === ':' ? .12 : 0); if (q < e) { e = q; b = i; } } return b < 0 || Math.max(nu(s.slice(0, b)).length, nu(s.slice(b + 1)).length) > 84 ? s : s.slice(0, b) + ' <br>' + s.slice(b + 1); }

/* ---- the map of the steps ---- */
const STOP = {}, BLOCS = [];
function choisir(id) { aller(id, true); $('#lire').focus({ preventScroll: true }); }   // the space bar must then pause the lesson, not press the same button again
for (const [nom, c, l] of LECON.blocs) {
  const b = el('div', 'bloc'); b.style.cssText = `flex:${l.length};--c:${c};--p:${clair(c, .80)}`; b.append(el('h2', '', deux(nom))); const d = el('div', 'stops');
  for (const i of l) { const s = PLAN[i], k = bouton('', `<b>${NUMERO(i) ? i : '★'}</b><i>${s.tag ? deux(s.tag) : ''}</i>`, () => choisir(i)), n = NUMERO(i); nommer(k, (n ? `Étape ${i} : ` : '') + s.titre[0], (n ? `Step ${i}: ` : '') + s.titre[1]); STOP[i] = k; d.append(k); }
  b.append(d); $('#carte').append(b); BLOCS.push([b, l]);
}

/* ---- clock and voice ---- */
let finesse = 2, t = 0, joue = false, vitesse = 1, dernier = 0, ici = null, phrase = null, ouverte = false, commence = false, cible = null, muet = 0, vieux = -1, attente = 0;
const PISTES = {}; let son;                                                              // one sound for each language, made when it is needed
function prendreSon() { if (!PISTES[LG]) { const a = PISTES[LG] = new Audio; a.preload = 'auto'; if (VOIX_) a.src = new URL(VOIX_.sons[LG], MEDIA).href; a.addEventListener('loadedmetadata', () => { if (a === son && cible != null) placer(t); }); } son = PISTES[LG]; }
const voix = () => $('#oVoix').checked && !!VOIX_;
const placer = x => { cible = x; if (son.readyState >= 1) { try { son.currentTime = x; cible = null; } catch (e) { /* not ready: placed when it is */ } } };
prendreSon();
const suivante = id => ORDRE[ORDRE.indexOf(id) + 1], sceneDe = x => { let s = TEXTE[0]; for (const q of TEXTE) if (x >= q.t0 - 1e-6) s = q; return s; };
/* plancher: the clock never goes back before the moment that was asked for. boucle: the only drawing loop, a new click replaces it */
let plancher = 0, boucle = 0; const encore = () => { cancelAnimationFrame(boucle); boucle = requestAnimationFrame(tour); };
function lire() { commence = true; $('#debut').hidden = true; fermer(); if (t >= TOTAL - .1) t = 0; joue = true; plancher = t; dernier = performance.now(); muet = 0; attente = 0; if (predire(t)) return; if (voix()) { placer(t); son.playbackRate = vitesse; const p = son.play(); if (p) p.catch(() => {}); } boutons(); encore(); }
function arret() { joue = false; son.pause(); boutons(); }
function aller(id, go) { const s = SC[id]; t = s.t0 + (id === ORDRE[0] ? 0 : .001); fermer(); ici = null; if (voix()) placer(t); if (go) lire(); else peindre(); }
function tour(n) {
  if (!joue) return; const dt = cl((n - dernier) / 1000, 0, .1); dernier = Math.max(dernier, n); if (dt > 0) mesure(dt);
  if (voix() && son.readyState < 3 && !son.error && (attente += dt) < 8) { encore(); return; }   // the voice comes over the network: the picture waits for it, eight seconds at most
  const id = sceneDe(t).id, fin = SC[id].t1 - .03, avant = t; t += dt * vitesse;
  if (voix() && !son.paused && !son.seeking && son.readyState >= 3 && cible == null && muet < 1.2) { muet = son.currentTime === vieux ? muet + dt : 0; vieux = son.currentTime; const e = vieux - t; t += Math.abs(e) > .3 ? e : e * .12; }
  t = Math.max(t, plancher);
  if (t >= fin && id !== ORDRE[0]) { t = fin; peindre(); arret(); finEtape(id); return; }
  if (predire(avant)) return; try { peindre(); } finally { encore(); }          // a picture that fails does not stop the film
}
/* slow computer: draw fewer pixels */
let lent = 0, nb = 0; function mesure(dt) { lent += dt; nb++; if (nb >= 60) { if (lent / nb > .042 && finesse > .7) { finesse = Math.max(.7, Math.min(finesse, D.k) * .75); setTimeout(taille); } lent = nb = 0; } }

/* ---- French or English: the lesson stays at the same step. While it plays, the sentence starts again in the other language; on pause the picture and an open question stay ---- */
function parler(l) {
  if (l === LG || !FILMS[l]) return; const s = SC[sceneDe(t).id], jouait = joue, fini = t >= s.t1 - .05; let i = 0; s.beats.forEach((b, j) => { if (t >= b.t0) i = j; }); const b = s.beats[i], debut = !commence && t <= 0;
  if (jouait) { joue = false; son.pause(); } const f = t < b.on ? -1 : t > b.off ? 2 : (t - b.on) / b.d, avant = t - b.t0, apres = t - b.off; LG = l; prendreFilm(); prendreSon(); const n = SC[s.id], c = n.beats[i];
  t = debut ? 0 : fini ? n.t1 - .03 : jouait ? c.t0 + (i ? 0 : .001) : f < 0 ? Math.min(c.t0 + avant, c.on) : f > 1 ? Math.min(c.off + apres, n.t1 - .03, i + 1 < n.beats.length ? n.beats[i + 1].t0 - .01 : 1e9) : c.on + f * c.d;
  plancher = t; ici = null; phrase = null; D.cache.clear(); traduirePage(); autreLangue(l); if (jouait && !fini) lire(); else { if (voix()) placer(t); peindre(); boutons(); } for (const f of APRES) f(); taille();
}

/* ---- what the page shows at the time t ---- */
function peindre() {
  dessine(t); const s = sceneDe(t);
  if (s.id !== ici) { ici = s.id; const n = NUMERO(ici); $('#num').hidden = !n; $('#num').textContent = n ? ici : ''; $('#nom').innerHTML = signe(LG === 'en' ? s.titre : typo(s.titre)); D.toile.setAttribute('aria-label', (n ? LG === 'en' ? `Step ${ici}: ` : `Étape ${ici} : ` : '') + s.titre); phrase = null; }
  let i = 0; s.beats.forEach((b, j) => { if (t >= b.t0 + (j ? .02 : .25)) i = j; });
  if (i !== phrase) { phrase = i; const c = $('#phrase'); c.innerHTML = riche(lignes(s.beats[i].txt)); c.classList.remove('entre'); void c.offsetWidth; c.classList.add('entre'); ajuster(); }
  const pos = ORDRE.indexOf(ici); for (const k in STOP) { const b = STOP[k], p = ORDRE.findIndex(x => String(x) === k), q = (p < pos ? 'fait ' : '') + (p === pos ? 'ici' : ''); if (b.className !== q.trim()) b.className = q.trim(); p === pos ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); b.lastChild.classList.toggle('vu', p <= pos); }
  let change = false; for (const [b, l] of BLOCS) { const oui = l.includes(ici); if (b.classList.contains('ici') !== oui) { b.classList.toggle('ici', oui); change = true; } }
  if (change) couvrir(); pari();
}
function boutons() { $('#lireT').innerHTML = joue ? 'Pause' : t >= TOTAL - .1 ? bi('Revoir', 'Replay') : commence ? bi('Continuer', 'Continue') : bi('Lecture', 'Play'); $('#ico').setAttribute('d', joue ? 'M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z' : 'M7 4.5v15l12.5-7.5z'); $('#lire').classList.toggle('appel', ouverte === 1); }

/* ---- predictions: the lesson stops just before the answer and asks "what do you think?". The answer of the student stays above the caption until the picture gives the right one ---- */
const PREDIS = LECON.scenes.filter(s => s.predis).map(s => ({ id: s.id, ...s.predis, quand: {} })), PARIS = {}, SAUTES = new Set;
for (const p of PREDIS) for (const l in FILMS) { const F = FILMS[l], a = F.SC[p.id].beats[p.avant].t0, z = F.at(p.id, p.vu[0], p.vu[1]), T = F.TEXTE.flatMap(s => s.beats).map(b => b.t0); p.quand[l] = [a, z, Math.min(F.SC[p.id].t1, T.find(x => x > z + 2.5) || 1e9)]; }
function pari() {
  const e = $('#pari'), q = PREDIS.find(p => { const [a, , z] = p.quand[LG]; return PARIS[p.id] != null && t >= a && t < z; }), c = q ? q.id + '_' + PARIS[q.id] + (t >= q.quand[LG][1]) : '';
  if ((e.dataset.c || '') === c) return; e.dataset.c = c; e.hidden = !q; $('#bande').classList.toggle('note', !!q); if (!q) return ajuster();
  const i = PARIS[q.id], vu = t >= q.quand[LG][1], ok = i === q.bon; e.className = 'pari' + (vu ? ok ? ' ok' : ' non' : ''); e.innerHTML = (vu ? ok ? bi('Bien vu\u00a0:', 'Well spotted:') : bi('Surprise! Réponse\u00a0:', 'Surprise! Answer:') : bi('Ta prédiction\u00a0:', 'Your prediction:')) + ' ' + deux(q.choix[vu ? q.bon : i]); ajuster();
}
/* called by the clock: true when the lesson has to stop here to ask for a prediction */
function predire(avant) {
  if (!$('#oQuestions').checked) return false;
  for (const p of PREDIS) { const a = p.quand[LG][0]; if (avant < a + .02 && t >= a && PARIS[p.id] == null && !SAUTES.has(p.id)) { t = a + .001; peindre(); arret(); ouverte = 2; const q = panneau(`<b class="pre">${bi('Prédis', 'Predict')}</b> ` + deux(p.q), '', p.choix.map((c, i) => [deux(c), () => { PARIS[p.id] = i; fermer(); lire(); }])); q.classList.add('predis'); boutons(); return true; } }
  return false;
}
const sauter = () => { for (const p of PREDIS) if (Math.abs(p.quand[LG][0] - t) < .1 && PARIS[p.id] == null) SAUTES.add(p.id); };   // the student does not want to guess

/* ---- end of a step: a question, or a simple pause ---- */
function fermer() { ouverte = false; const q = $('#question'); q.hidden = true; q.innerHTML = ''; q.classList.remove('predis'); }
function finEtape(id) {
  if (id === FIN) { t = TOTAL - .03; panneau(deux(['La leçon est terminée. Il reste quelques questions pour vérifier ce que tu as compris.', 'The lesson is over. A few more questions will check what you have understood.']), '', [[bi('Répondre aux questions', 'Answer the questions'), () => { if (document.fullscreenElement) document.exitFullscreen(); setTimeout(() => voir($('#fin')), 60); }, 'suite'], [bi('Revoir la leçon', 'Watch the lesson again'), () => aller(ORDRE[0], true)]]); boutons(); return; }
  if ($('#oQuestions').checked && PLAN[id].question) { demander(id); return; }
  if ($('#oPause').checked) { ouverte = 1; boutons(); return; }
  aller(suivante(id), true);
}
function panneau(texte, c, choix) { ouverte = 2; const q = $('#question'); q.innerHTML = ''; q.append(el('p', c, texte)); const d = el('div', 'choix'); for (const [n, f, k] of choix) { const b = bouton(k || '', n); if (f) b.onclick = () => f(b); else b.disabled = true; d.append(b); } q.append(d); q.hidden = false; return q; }
const vers = n => n === FIN ? bi('Voir le bilan', 'See the big picture') : NUMERO(n) ? bi(`Passer à l’étape ${n}`, `Go to step ${n}`) : bi('Continuer', 'Continue');
function demander(id) {
  const Q = PLAN[id].question, faux = new Set, n = suivante(id), suite = [vers(n), () => aller(n, true), 'suite'], revoir = [NUMERO(id) ? bi('Revoir l’étape', 'Watch the step again') : bi('Revoir l’explication', 'Watch the explanation again'), () => aller(id, true)];
  const poser = (m, c) => panneau(m, c, Q.choix.map((x, i) => [deux(x), faux.has(i) ? null : () => { if (i === Q.bon) panneau(deux(Q.oui), 'ok', [suite, revoir]).querySelector('button').focus({ preventScroll: true }); else { faux.add(i); poser(deux(Q.non[i]), 'non'); } }, faux.has(i) ? 'faux' : '']));
  poser(deux(Q.q), ''); boutons();
}

/* ---- controls ---- */
$('#debut').onclick = () => { if (!entier(boite)) voir(boite); lire(); };
$('#lire').onclick = () => { if (joue) return arret(); if (ouverte && ici !== FIN && t >= SC[ici].t1 - .05) return aller(suivante(ici), true); if (ici === FIN && t >= TOTAL - .1) return aller(ORDRE[0], true); if ($('#question').classList.contains('predis')) sauter(); lire(); };
$('#avant').onclick = () => { const s = SC[ici], i = ORDRE.indexOf(ici); aller(t - s.t0 > 2.2 || !i ? ici : ORDRE[i - 1], joue || commence); };
$('#apres').onclick = () => { const n = suivante(ici); if (n != null) aller(n, true); };
$('#scene').onclick = e => { if (e.target === D.toile && commence) $('#lire').click(); };
$('#oVoix').onchange = () => { if (!voix()) son.pause(); else if (joue) { placer(t); son.playbackRate = vitesse; son.play().catch(() => {}); } };
$('#oQuestions').onchange = () => { if ($('#oQuestions').checked || ouverte !== 2) return; if ($('#question').classList.contains('predis')) { fermer(); boutons(); } else if (ici !== FIN) { fermer(); ouverte = 1; boutons(); } };
$('#vitesse').onchange = e => { vitesse = +e.target.value; son.playbackRate = vitesse; };
const plein = () => { const d = document; if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d); else { const p = (boite.requestFullscreen || boite.webkitRequestFullscreen).call(boite); if (p && p.catch) p.catch(() => {}); } };
if (!(boite.requestFullscreen || boite.webkitRequestFullscreen)) $('#plein').hidden = true; else $('#plein').onclick = plein;
addEventListener('keydown', e => { if (!visible(boite) || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(e.target.tagName)) return; const b = e.target.tagName === 'BUTTON'; if (e.key === ' ' && !b) { e.preventDefault(); $('#lire').click(); } else if (e.key === 'ArrowRight') $('#apres').click(); else if (e.key === 'ArrowLeft') $('#avant').click(); else if (/^f$/i.test(e.key) && !$('#plein').hidden) plein(); else if (/^l$/i.test(e.key)) parler(LG === 'fr' ? 'en' : 'fr'); });
for (const b of $$('.langue button')) b.onclick = () => parler(b.value);
document.addEventListener('visibilitychange', () => { if (document.hidden && joue) arret(); });

/* ---- under the player: links back to a step ---- */
const cle = v => isNaN(v) ? v : +v, voirEtape = id => { voir(boite); choisir(id); };
for (const b of $$('[data-voir]')) b.onclick = () => voirEtape(cle(b.dataset.voir));
const revoirEtape = id => { const b = bouton('', NUMERO(id) ? bi(`Revoir l’étape ${id}`, `Watch step ${id} again`) : bi('Revoir cette partie', 'Watch this part again'), () => voirEtape(id)); return b; };

/* ---- the exercises ---- */
const melange_ = (n, k = 1) => { let o; do { o = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } } while (n > 2 && k && o.some((v, i) => i && v === o[i - 1] + 1 && v < 2)); return o; };
const dire_ = (e, c, h) => { e.className = 'effet ' + c; e.innerHTML = h; };
const encore_ = f => bouton('revoir clair', bi('Recommencer', 'Start again'), f);
const EXERCICES = {
  /* put the sentences in the right order */
  ordre(X, r) {
    const N = X.items.length; const rang = el('ol', 'rangee'), dit = el('p', 'effet'), banque = el('div', 'melange'); dit.setAttribute('role', 'status'); r.append(rang, dit, banque);
    (function depart() {
      let place = 0, premier = 0, rate = false; rang.innerHTML = banque.innerHTML = ''; dire_(dit, '', bi('Qu’est-ce qui vient en premier?', 'What comes first?'));
      for (const i of melange_(N)) banque.append(bouton('', deux(X.items[i]), e => { const b = e.currentTarget; if (i !== place) { rate = true; b.classList.remove('faux'); void b.offsetWidth; b.classList.add('faux'); dire_(dit, 'grave', bi('Pas encore. Qu’est-ce qui doit arriver avant?', 'Not yet. What has to happen before that?')); return; }
        b.remove(); $$('.faux', banque).forEach(x => x.classList.remove('faux')); rang.append(el('li', '', `<b>${++place}</b><span>${deux(X.items[i])}</span>`)); if (!rate) premier++; rate = false;
        if (place === N) { dire_(dit, 'rien', bi(`Tout est dans l’ordre. ${premier} sur ${N} du premier coup.`, `Everything is in order. ${premier} out of ${N} on the first try.`)); dit.append(' ', encore_(depart)); } else dire_(dit, '', bi('Oui. Et ensuite?', 'Yes. And then?')); }));
    })();
  },
  /* one thing at a time: in which box does it go? */
  trier(X, r) {
    const demande = el('p', 'demande'), choix = el('div', 'choix'), dit = el('p', 'effet'), table = el('div', 'boites'); dit.setAttribute('role', 'status'); r.append(demande, choix, dit, table); const N = X.items.length;
    (function depart() {
      const o = melange_(N, 0); let n = 0, bon = 0; table.innerHTML = ''; const L_ = X.boites.map(b => { const d = el('div', '', `<h3>${deux(b)}</h3>`), u = el('ul'); d.append(u); table.append(d); return u; }); table.style.gridTemplateColumns = `repeat(${Math.min(4, X.boites.length)},minmax(0,1fr))`;
      const poser = () => { const [m, k, p] = X.items[o[n]]; demande.innerHTML = `<span>${n + 1}/${N}</span> <b>${deux(m)}</b>`; choix.innerHTML = '';
        X.boites.forEach((b, i) => choix.append(bouton('', deux(b), () => { const ok = i === k; bon += ok; L_[k].append(el('li', ok ? 'bon' : '', deux(m))); n++; dire_(dit, ok ? 'rien' : 'grave', (ok ? bi('Oui.', 'Yes.') : `${bi('Non, c’est', 'No, it is')} <b>${deux(X.boites[k])}</b>.`) + (p ? ' ' + deux(p) : ''));
          if (n < N) poser(); else { demande.innerHTML = bi(`Résultat : ${bon} sur ${N}.`, `Result: ${bon} out of ${N}.`); choix.innerHTML = ''; choix.append(encore_(() => { dire_(dit, '', ''); depart(); })); } }))); };
      dire_(dit, '', bi('Choisis une réponse.', 'Choose an answer.')); poser();
    })();
  },
  /* numbers on a drawing: a number lights up, choose its name */
  nommer(X, r) {
    const N = X.points.length, [w, h] = X.cadre || [18, 8], tab = el('div', 'planche_'), c = el('canvas'), dit = el('p', 'effet'), banque = el('div', 'banque'); c.style.aspectRatio = w / h; dit.setAttribute('role', 'status'); tab.append(c); r.append(tab, dit, banque); c.setAttribute('role', 'img'); nommer(c, X.titre[0], X.titre[1], ['aria-label']);
    const d = toile(c, w, h, d => PLANCHES[X.image](d)); quandLangue(d.peindre); window.addEventListener('pret', d.peindre);
    (function depart() {
      let actif = 0, premier = 0; const mis = [], rate = []; $$('button', tab).forEach(b => b.remove()); banque.innerHTML = '';
      const P = X.points.map(([x, y, n], i) => { const b = bouton('pastille', i + 1, () => { if (!mis[i]) { actif = i; montre(); } }); b.style.left = (50 + 100 * x / w) + '%'; b.style.top = (50 - 100 * y / h) + '%'; nommer(b, `Numéro ${i + 1}`, `Number ${i + 1}`); tab.append(b); return b; });
      const montre = () => P.forEach((b, i) => { b.classList.toggle('ici', i === actif); b.classList.toggle('bon', !!mis[i]); });
      for (const i of melange_(N, 0)) banque.append(bouton('', deux(X.points[i][2]), e => { if (actif < 0) return; if (i === actif) { mis[i] = 1; if (!rate[i]) premier++; e.currentTarget.disabled = true; dire_(dit, 'rien', `<b>${i + 1}. ${deux(X.points[i][2])}</b>` + (X.points[i][3] ? ' ' + deux(X.points[i][3]) : '')); actif = -1; for (let k = 1; k <= N && actif < 0; k++) if (!mis[(i + k) % N]) actif = (i + k) % N; if (actif < 0) { dit.append(' ', el('span', '', bi(`Tout est nommé, ${premier} sur ${N} du premier coup.`, `Everything has its name, ${premier} out of ${N} on the first try.`)), ' ', encore_(depart)); } } else { rate[actif] = 1; dire_(dit, 'grave', `<b>${deux(X.points[i][2])}</b> : ${bi(`ce n’est pas le numéro ${actif + 1}.`, `this is not number ${actif + 1}.`)}`); } montre(); }));
      dire_(dit, '', bi('Le numéro 1 est allumé. Choisis son nom.', 'Number 1 is lit. Choose its name.')); montre();
    })();
  },
  /* true or false, with the reason */
  vraifaux(X, r) {
    const u = el('ol', 'vf'); r.append(u);
    for (const [m, vrai, p] of X.items) { const li = el('li', '', `<p>${deux(m)}</p>`), c = el('div', 'choix'), dit = el('p', 'dit'); dit.setAttribute('role', 'status'); [[true, ['Vrai', 'True']], [false, ['Faux', 'False']]].forEach(([v, n]) => c.append(bouton('', deux(n), e => { $$('button', c).forEach(b => b.disabled = true); e.currentTarget.classList.add(v === vrai ? 'bon' : 'faux'); dit.innerHTML = `<b>${v === vrai ? bi('Oui.', 'Yes.') : vrai ? bi('C’est vrai.', 'It is true.') : bi('C’est faux.', 'It is false.')}</b> ${deux(p)}`; }))); li.append(c, dit); u.append(li); }
  },
  /* a number to work out. rep = the answer, tol = part of it that is accepted (.02 = 2 %), unite, explique = how to get there */
  calcul(X, r) {
    const u = el('ol', 'calculs'), lire = s => { s = s.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.').replace(/[×x*·]10\^?/i, 'e'); return s && isFinite(s) ? +s : NaN; }; r.append(u);
    for (const Q of X.items) {
      const li = el('li', '', `<p>${deux(Q.q)}</p>`), f = el('form', 'compte'), z = el('input'), dit = el('p', 'dit'), ok = bouton('', bi('Vérifier', 'Check')); let essais = 0; z.type = 'text'; z.inputMode = 'decimal'; z.autocomplete = 'off'; nommer(z, 'Ta réponse', 'Your answer', ['aria-label']); ok.type = 'submit'; dit.setAttribute('role', 'status');
      const montre = () => { dit.className = 'dit'; dit.innerHTML = deux(Q.explique); }; f.append(z, el('span', '', Q.unite ? deux(Q.unite) : ''), ok); li.append(f, dit); u.append(li);
      f.onsubmit = e => { e.preventDefault(); const v = lire(z.value); if (Number.isNaN(v)) { dit.className = 'dit grave'; dit.innerHTML = bi('Écris un nombre.', 'Write a number.'); return; }
        if (Math.abs(v - Q.rep) <= Math.max(Math.abs(Q.rep) * (Q.tol ?? .02), 1e-9)) { dit.className = 'dit rien'; dit.innerHTML = bi('Oui. ', 'Yes. ') + deux(Q.explique); } else { essais++; dit.className = 'dit grave'; dit.innerHTML = bi('Pas encore. Recompte. ', 'Not yet. Try again. '); if (essais > 1) dit.append(bouton('revoir clair', bi('Voir le calcul', 'See the working'), montre)); } };
    }
  },
  /* a written answer, then a model to compare with */
  ecrit(X, r) {
    const d = el('div', 'ouvertes'); r.append(d);
    X.items.forEach(([q, m]) => { const b = el('div', 'ouverte', `<p class="q">${deux(q)}</p>`), z = el('textarea'); nommer(z, 'Ta réponse', 'Your answer', ['aria-label']); b.append(z, el('details', '', `<summary>${bi('Comparer avec une bonne réponse', 'Compare with a good answer')}</summary><p>${deux(m)}</p>`)); d.append(b); });
  },
  /* the words of the lesson: one column is hidden, a click shows a cell */
  cartes(X, r) {
    const o = el('div', 'rang caches'), w = el('div', 'defile'), T = el('table', 'lexique'), B = [['Cacher les définitions', 'Hide the definitions'], ['Cacher les mots', 'Hide the words'], ['Tout montrer', 'Show everything']].map((n, i) => bouton('', deux(n), () => montre(i))); o.append(...B); w.append(T); r.append(o, w);
    const L_ = X.items.map(([m, s]) => { const tr = el('tr', '', `<td>${deux(m)}</td><td>${deux(s)}</td>`); T.append(tr); return [tr.children[1], tr.children[0]]; });
    function montre(k) { B.forEach((b, i) => b.setAttribute('aria-pressed', i === k)); for (const l of L_) l.forEach((c, i) => { const cache = i === k; c.className = cache ? 'voile' : ''; cache ? (c.tabIndex = 0, c.setAttribute('role', 'button')) : (c.removeAttribute('tabindex'), c.removeAttribute('role')); c.onclick = cache ? () => c.classList.add('vu') : null; c.onkeydown = cache ? e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.add('vu'); } } : null; }); } montre(0);
  },
  perso(X, r) { const f = typeof ACTIVITES !== 'undefined' && ACTIVITES[X.id]; if (!f) return console.error(`activites.js has no ACTIVITES.${X.id}`); f(r); },
  ...(typeof EXERCICES_PLUS === 'undefined' ? {} : EXERCICES_PLUS)                       // other kinds, added by the tools of a course (chi/outils/chimie.js)
};
for (const r of $$('[data-exercice]')) { const X = LECON.exercices[+r.dataset.exercice]; EXERCICES[X.type](X, r); }

/* ---- the final questions: one or two sets ---- */
const SERIES = [LECON.quiz, LECON.quiz2].filter(Boolean), SB = $$('#series button');
function poserQuiz(k) {
  const Q = SERIES[k], N = Q.length; let points = 0, faits = 0; for (const b of SB) b.setAttribute('aria-pressed', +b.value === k); $('#quiz').innerHTML = ''; $('#score').innerHTML = '';
  Q.forEach((q, n) => { const f = el('fieldset', '', `<legend>${n + 1}. ${deux(q.q)}</legend>`), d = el('div', 'choix'), dit = el('p', 'dit'); dit.setAttribute('role', 'status');
    q.choix.forEach((c, i) => d.append(bouton('', deux(c), e => { const ok = i === q.bon; $$('button', d).forEach((b, j) => { b.disabled = true; if (j === q.bon) b.classList.add('bon'); }); if (!ok) e.currentTarget.classList.add('faux'); dit.innerHTML = deux(ok ? q.oui : q.non); if (!ok && q.voir != null) dit.append(' ', revoirEtape(q.voir)); points += ok; faits++;
      if (faits === N) { $('#score').innerHTML = bi(`Résultat : ${points} sur ${N}.`, `Result: ${points} out of ${N}.`) + ' ' + (points === N ? bi('Tu maîtrises cette leçon.', 'You have mastered this lesson.') : points > N * .6 ? bi('Bon travail. Revois les étapes où tu as hésité.', 'Good work. Go back to the steps where you hesitated.') : bi('Regarde la leçon encore une fois, puis réessaie.', 'Watch the lesson once more, then try again.')); if (SERIES.length > 1) $('#score').append(' ', bouton('', k ? bi('Revenir à la série 1', 'Back to set 1') : bi('Passer à la série 2', 'Go to set 2'), () => { poserQuiz(1 - k); voir($('#fin')); })); $('#score').append(' ', bouton('clair', bi('Recommencer', 'Start again'), () => { poserQuiz(k); voir($('#fin')); })); } })));
    f.append(d, dit); $('#quiz').append(f); });
}
poserQuiz(0); for (const b of SB) b.onclick = () => poserQuiz(+b.value);

/* ---- start ---- */
window.seek = x => { t = x; peindre(); }; traduirePage();
addEventListener('resize', taille); document.addEventListener('fullscreenchange', () => setTimeout(taille, 50)); if (window.ResizeObserver) new ResizeObserver(() => taille()).observe($('#scene'));
taille(); Promise.all([document.fonts.load('700 20px Libre Franklin'), document.fonts.load('500 20px Libre Franklin'), ...IMAGES_]).then(() => { D.cache.clear(); taille(); boutons(); window.PRET = true; dispatchEvent(new Event('pret')); });
Object.assign(window, { parler, aller, FILMS, SC_: () => SC, ORDRE, etat: () => ({ t, ici, joue, LG, son }) });
})();
