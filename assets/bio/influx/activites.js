/* a neuron that the student stimulates: under the threshold nothing leaves, above it always the same impulse */
const ACTIVITES = {
  stimule: r => H.simu(r, {
    nom: ['Simulation : le voltage d’un neurone que tu stimules', 'Simulation: the voltage of a neuron that you stimulate'], taille: [20, 9.4], tel: [11.4, 13], avance: 3, etat: { d: 0, pa: null, T: 0, n: 0, dit: 0 },
    reglages: [{ id: 'force', nom: ['Force du stimulus', 'Strength of the stimulus'], min: 2, max: 40, pas: 1, v: 8, lu: v => [`${v} mV`, `${v} mV`] }],
    boutons: [{ id: 'va', nom: ['Envoyer un stimulus', 'Send a stimulus'], fait: (E, V) => { E.m = (E.m || []); E.m.push(E.T); if (E.pa !== null && E.pa < 3) { E.dit = 3; return; } const seuil = E.pa !== null ? 24 : 15; E.d += V.force; if (E.d >= seuil) { E.pa = 0; E.d = 0; E.n++; E.dit = 2; } else E.dit = 1; } }],
    /* 1 s on the screen = 2 ms */
    pas(dt, V, E) { const ms = dt * 2; E.T += ms; E.d *= Math.exp(-ms / 1.1); if (E.pa !== null) { E.pa += ms; if (E.pa > 4.6) E.pa = null; } const v = (E.pa !== null ? PA(E.pa + .5) : -70) + E.d; (E.h = E.h || []).push([E.T, v]); while (E.h.length && E.h[0][0] < E.T - 14) E.h.shift(); E.m = (E.m || []).filter(x => x > E.T - 14); E.v = v; },
    dessin(t, V, E) {
      const v = D.v, w = v ? 8.6 : 10.4, h = v ? 5.4 : 6.4, Q = D.graphe({ x: v ? .95 : -2.9, y: v ? 2.6 : .35, w, h, xmin: 0, xmax: 14, ymin: -92, ymax: 42, ys: [-70, -55, 0, 30], fy: mv, size: .4, xt: _('Temps', 'Time'), yt: _('Voltage (mV)', 'Voltage (mV)') }); Q.axes(1); const [a, y] = Q.P(0, -55), [b] = Q.P(14, -55); H.tirets(a, y, b, y, '#d14a16', 1); D.pill(_('seuil', 'threshold'), a + 1.1, y, { size: .36, bg: '#ffdccb', fg: '#96330c' });
      const P = (E.h || []).filter((q, i) => i % 2 === 0 || i === E.h.length - 1).map(([x, q]) => [x - E.T + 14, q]).filter(q => q[0] >= 0); Q.trace(P, COR, 14); for (const m of E.m || []) { const [x, q] = Q.P(m - E.T + 14, -92); if (m - E.T + 14 > 0) D.arrow(x, q - .75, x, q - .08, 1, ORANGE, .13); }
      const nx = v ? 0 : 7.0, ny = v ? -3.9 : 1.2, s = v ? .64 : .37; if (!v) H.carte(nx, .25, 5.9, 6.6); H.mod('neurone_n', nx, ny, s, 1); if (E.pa !== null && E.pa < 3.4) { const q = axe(cl(E.pa / 3), nx, ny, s); lueur(q[0], q[1], .34, 1 - cl((E.pa - 3) * 2.5)); }
      D.big(String(E.n), v ? -1.9 : nx, v ? -5.75 : -1.25, v ? .7 : 1.2, 1, { c: INK, w: 750, note: false }); D.big(_('influx partis', 'impulses sent'), v ? .8 : nx, v ? -5.75 : -2.25, .42, 1, { c: '#5a6169', w: 600 });
    },
    dit(V, E) { return [['Choisis une force et envoie un stimulus. Le neurone est au repos, à −70 mV.', 'Choose a strength and send a stimulus. The neuron is at rest, at −70 mV.'], [`<b>Rien ne part.</b> Le voltage n’a pas atteint le seuil de −55 mV, alors il est retombé.`, `<b>Nothing is sent.</b> The voltage did not reach the threshold of −55 mV, so it fell back.`], ['<b>Un influx est parti.</b> Il monte à +30 mV, peu importe la force du stimulus.', '<b>An impulse was sent.</b> It rises to +30 mV, whatever the strength of the stimulus.'], ['<b>Aucun effet.</b> La membrane est réfractaire : ses canaux à sodium sont bloqués pour un instant.', '<b>No effect.</b> The membrane is refractory: its sodium channels are blocked for a moment.']][E.dit]; }
  })
};
