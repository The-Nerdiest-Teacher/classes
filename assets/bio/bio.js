/* What all the animated lessons share, biology and chemistry. This file comes first.
   Every page holds both languages: <l-fr>Suivant</l-fr><l-en>Next</l-en> for a few words, class="fr" and class="en" for whole paragraphs.
   bio.css shows only the language of <html lang>, so the FR | EN switch of the player keeps the lesson, the questions and the answers as they are. */

const MEDIA = new URL(document.body.dataset.media || document.body.dataset.lesson + '/', document.currentScript.src).href;   // pictures and voices of this lesson. A chemistry page says where they are: ../chi/<lesson>/
let LG = document.documentElement.lang === 'en' ? 'en' : 'fr';

/* ---- two languages ---- */
/* no space before ? and ! in Canadian French */
const bi = (fr, en) => `<l-fr lang="fr">${String(fr).replace(/[ \u00a0\u202f]+(?=[?!])/g, '')}</l-fr><l-en lang="en">${en == null ? fr : en}</l-en>`;
/* a tooltip and a spoken name in both languages: nommer(button, 'Suivant', 'Next') */
const NOMS = [], nommer = (e, fr, en, q = ['title', 'aria-label']) => {
  for (const a of q) { NOMS.push([e, a, fr, en]); e.setAttribute(a, LG === 'en' ? en : fr); }
  return e;
};
/* called at the start and after each change of language. In the page: title="Suivant" data-en="Next" */
function traduirePage() {
  const d = document;
  d.documentElement.lang = LG;
  if (!NOMS.lu) {
    NOMS.lu = true;
    for (const e of d.querySelectorAll('[data-en]')) {
      if (e.tagName === 'OPTION') { e.dataset.fr = e.textContent; continue; }
      for (const a of ['title', 'aria-label']) if (e.hasAttribute(a)) NOMS.push([e, a, e.getAttribute(a), e.dataset.en]);
    }
    for (const e of d.querySelectorAll('l-fr,.fr')) e.lang = 'fr';
    for (const e of d.querySelectorAll('l-en,.en')) e.lang = 'en';
  }
  for (const [e, a, fr, en] of NOMS) e.setAttribute(a, LG === 'en' ? en : fr);
  for (const e of d.querySelectorAll('option[data-fr]')) e.textContent = e.dataset[LG];
  for (const b of d.querySelectorAll('.langue button')) b.setAttribute('aria-pressed', b.value === LG);
}

/* The French and the English page have their own address, header and footer. <template id="other"> holds those of the other language:
   when the language changes, the two sets trade places and the address follows, without loading the page again. */
const ADRESSES = (() => {
  const t = document.querySelector('#other'), ici = location.href.split('#')[0], la = new URL(t.dataset.to, ici).href;
  return LG === 'en' ? { en: ici, fr: la } : { fr: ici, en: la };
})();
function autreLangue(l) {
  const t = document.querySelector('#other');
  if (t.lang !== l) return;
  // the sheets and the icon are the same for both addresses
  document.querySelectorAll('.bio a[href*="assets/"],link[rel~=icon],link[rel~=apple-touch-icon]').forEach(a => { a.href = a.href; });
  try { history.replaceState(history.state, '', ADRESSES[l] + location.hash); } catch { return; }   // a page opened from a folder keeps its address
  t.content.querySelectorAll('[data-to]').forEach(a => { a.setAttribute('href', a.dataset.to); a.removeAttribute('data-to'); });
  for (const s of ['.skip', '.bar', '.foot']) {
    const a = document.querySelector('body>' + s), b = t.content.querySelector(s);
    a.replaceWith(b);
    t.content.append(a);
  }
  [document.title, t.dataset.title] = [t.dataset.title, document.title];
  t.lang = l === 'fr' ? 'en' : 'fr';
}
document.addEventListener('click', e => {
  const a = e.target.closest('.bar .lang');
  if (!a || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !window.PRET) return;
  e.preventDefault();
  e.stopPropagation();
  parler(LG === 'fr' ? 'en' : 'fr');
}, true);

/* ---- the three parts under the player ---- */
const PARTIES = [...document.querySelectorAll('.groupe')], ONGLETS = [...document.querySelectorAll('.onglets a')];
function ouvrir(id) {
  for (const p of PARTIES) p.toggleAttribute('data-closed', p.id !== id);
  for (const a of ONGLETS) a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
}
/* scrolls to something, and opens its part first */
function voir(e, options) {
  const p = e.closest('.groupe');
  if (p && p.hasAttribute('data-closed')) ouvrir(p.id);
  e.scrollIntoView(options);
}
/* An address that ends with #etape-3 is a result of the search (search.js): the player waits at step 3, and its button says so */
const commencee = () => !!document.querySelector('#debut').closest('[hidden]');
function pauseLecon() { if (window.PRET && (window.etat ? etat().joue : joue)) document.querySelector('#lire').click(); }      // for the window of the search
function allerEtape(id) {
  if (!window.PRET) return void setTimeout(allerEtape, 60, id);
  const s = (window.SC_ ? SC_() : SC)[id], b = document.querySelector('#debut'), n = isNaN(id) ? id : +id;
  if (!s) return;
  if (commencee()) { aller(n, true); document.querySelector('#lire').focus({ preventScroll: true }); }      // the lesson has started: same as pressing the step under the picture
  else {
    aller(n, false);
    seek(s.t0 + .55);                                     // the first half second still shows the step before
    b.querySelector('l-fr').textContent = isNaN(id) ? 'Commencer ici' : id === '0' ? 'Commencer' : `Voir l’étape ${id}`;
    b.querySelector('l-en').textContent = isNaN(id) ? 'Start here' : id === '0' ? 'Start' : `Watch step ${id}`;
  }
  document.querySelector('#lecteur').scrollIntoView();
}
function suivreAdresse() {
  const etape = /^#etape-(\w+)$/.exec(location.hash);
  if (etape) return commencee() ? document.querySelector('#lecteur').scrollIntoView() : allerEtape(etape[1]);      // Back, once the lesson has started: it stays where it is
  const e = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!e) return;
  if (PARTIES.includes(e)) { ouvrir(e.id); document.querySelector('.onglets').scrollIntoView(); }
  else voir(e);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || !a.closest('.bio')) return;
  e.preventDefault();
  if (location.hash !== a.hash) history.pushState(null, '', a.hash);
  suivreAdresse();
});
addEventListener('popstate', suivreAdresse);
addEventListener('load', suivreAdresse);

/* a table wider than the screen can be scrolled with the keyboard */
const defiler = () => { for (const e of document.querySelectorAll('.bio .defile')) e.scrollWidth > e.clientWidth ? e.tabIndex = 0 : e.removeAttribute('tabindex'); };
addEventListener('load', defiler);
addEventListener('resize', defiler);

const visible = e => { const r = e.getBoundingClientRect(); return r.bottom > 160 && r.top < innerHeight - 100; };
const entier = e => { const r = e.getBoundingClientRect(); return r.top >= 40 && r.bottom <= innerHeight + 2; };
