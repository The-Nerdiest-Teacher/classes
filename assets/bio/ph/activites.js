/* breathing and effort: the CO₂ of the blood, then its pH */
const ACTIVITES = {
  souffle: r => H.simu(r, {
    nom: ['Simulation : la respiration, le CO₂ et le pH du sang', 'Simulation: breathing, CO₂ and the pH of the blood'], taille: [20, 8.6], tel: [11.4, 13.4], avance: 10, etat: { c: 40, ph: 0 },
    reglages: [
      { id: 'air', nom: ['Rythme de la respiration', 'Breathing rate'], min: 0, max: 60, pas: 4, v: 12, lu: v => [v ? `${v} respirations par minute` : 'souffle retenu', v ? `${v} breaths per minute` : 'holding your breath'] },
      { id: 'effort', nom: ['Effort des muscles', 'Effort of the muscles'], min: 0, max: 3, pas: 1, v: 0, lu: v => [['repos', 'marche', 'course', 'sprint'][v], ['rest', 'walk', 'run', 'sprint'][v]] } ],
    /* c = pressure of CO₂ (normal 40). It settles where production = elimination; pH from the Henderson-Hasselbalch equation, bicarbonate 24 */
    pas(dt, V, E) { const prod = [1, 1.8, 3, 4.4][V.effort], elim = Math.max(V.air / 12, .001), vise = cl(40 * prod / elim, 14, 105); E.c += (vise - E.c) * Math.min(1, dt * (vise > E.c ? .22 : .5)); E.f = (E.f || 0) + dt * V.air / 60 * 6.283 * 1.6; },
    dessin(t, V, E) {
      const v = D.v, pH = 6.1 + Math.log10(24 / (.0301 * E.c)), LX = v ? -2.6 : -6.6, LY = v ? 2.9 : .3, s = v ? 1.05 : 1.45, n = Math.round(E.c / 5);
      H.mod('poumons', LX, LY, s * (1 + .06 * Math.sin(E.f || 0)), 1); if (V.air) for (let i = 0; i < 6; i++) { const k = ((E.f || 0) / 6.283 + i / 6) % 1; petitCO2(LX + (hasard(i) - .4) * 2.6 * k, LY + 1.9 * s + k * (v ? 1.2 : 1), .6, Math.sin(Math.PI * k) * cl(E.c / 60), i); }
      const g = v ? [[2.7, 3.2, 5.2, 5.6]] : [[1.2, .35, 6.6, 6.6]]; const [x, y, w, h] = g[0]; H.carte(x, y, w, h, 1, '#f6b3a8'); H.dans(x, y, w, h, .35, () => { for (let i = 0; i < n; i++) petitCO2(x + (((i + 1) * .754878) % 1 - .5) * (w - 1) + .1 * Math.sin(t + i), y + (((i + 1) * .56984) % 1 - .5) * (h - 1) + .1 * Math.cos(t * 1.1 + i), .62, 1, i); const m = Math.round(Math.pow(10, 7.4 - pH) * 6); for (let i = 0; i < m; i++) H.ion('H⁺', x + (((i + 3) * .56984) % 1 - .5) * (w - 1) + .1 * Math.sin(t * 1.3 + i * 2), y + (((i + 3) * .754878) % 1 - .5) * (h - 1) + .1 * Math.cos(t + i * 3), 1, .95); });
      D.pill(_('sang', 'blood'), x - w / 2 + .3, y - h / 2 + .45, { left: 1, size: .4, bg: '#ffe2dc' }); barrePH(v ? 0 : 7.6 - .1, v ? -3.2 : -1.0, v ? 9.6 : 4.6, pH, 1, { h: .5, noms: v ? 1 : 0, size: .54 }); if (!v) { H.mot(_('acidose', 'acidosis'), 5.2, -1.75, .36, { a: 'left', c: '#a3281f' }); H.mot(_('alcalose', 'alkalosis'), 9.8, -1.75, .36, { a: 'right', c: '#1a3fae' }); }
    },
    dit(V, E) {
      const pH = 6.1 + Math.log10(24 / (.0301 * E.c)); return pH < 7.35 ? ['<b>Acidose.</b> Le CO₂ s’accumule plus vite que tu ne l’expires, et il se forme trop de H⁺. Respire plus vite.', '<b>Acidosis.</b> CO₂ builds up faster than you breathe it out, and too much H⁺ forms. Breathe faster.']
        : pH > 7.45 ? ['<b>Alcalose.</b> Tu expires trop de CO₂ pour cet effort. Il reste trop peu de H⁺. Respire plus lentement.', '<b>Alkalosis.</b> You breathe out too much CO₂ for this effort. Too little H⁺ is left. Breathe more slowly.'] : ['<b>Le pH est dans la zone normale.</b> Le CO₂ expiré est égal au CO₂ produit par les cellules.', '<b>The pH is in the normal zone.</b> The CO₂ breathed out equals the CO₂ made by the cells.'];
    }
  })
};
function petitCO2(x, y, z, al, r = 0) { if (al < .02) return; const c = Math.cos(r) * .72 * z, s = Math.sin(r) * .72 * z; D.bond([x - c, y - s], [x + c, y + s], 2, al, .16 * z); D.ball('O', x - c, y - s, .32 * z, al, ''); D.ball('O', x + c, y + s, .32 * z, al, ''); D.ball('C', x, y, .36 * z, al, ''); }
