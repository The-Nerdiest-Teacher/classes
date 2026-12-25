/* The small experiments in the media arts lessons. Each <div class="demo" data-demo="name"> is filled in here. */
{
const fr = document.documentElement.lang === "fr";
const t = (f, e) => fr ? f : e;
const base = document.body.dataset.base + "assets/studio/";
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const picture = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.src = base + src; });
const canvas = (box, w, h) => { const c = el("canvas", { width: w, height: h }); box.append(c); return c.getContext("2d", { willReadFrequently: true }); };

/* A row with a name, a slider and its value. */
function slider(box, name, min, max, value, step, change, show = v => v) {
  const input = el("input", { type: "range", min, max, step, value }), out = el("output", { textContent: show(value) });
  input.addEventListener("input", () => { out.textContent = show(+input.value); change(+input.value); });
  box.append(el("label", { className: "slide" }, el("span", { textContent: name }), input, out));
  return { get value() { return +input.value; }, set(v) { input.value = v; out.textContent = show(v); } };
}
/* A row of choices, one of them pressed. */
function choices(box, list, change) {
  const row = el("div", { className: "choices" });
  const pick = b => { for (const x of row.children) x.setAttribute("aria-pressed", x === b); };
  list.forEach(([label, value], i) => {
    const b = el("button", { type: "button", textContent: label });
    b.addEventListener("click", () => { pick(b); change(value); });
    row.append(b); if (!i) pick(b);
  });
  box.append(row);
}
/* Calls draw(seconds) while the demo is on the screen. */
function play(box, draw) {
  let on = false, start = 0;
  const tick = now => { if (!on) return; draw((now - start) / 1000); requestAnimationFrame(tick); };
  const go = v => { if (v === on) return; on = v; if (on) { start = performance.now(); requestAnimationFrame(tick); } };
  draw(0);
  if (calm) {
    const b = el("button", { type: "button", textContent: t("Jouer", "Play") });
    b.addEventListener("click", () => { go(!on); b.textContent = on ? t("Arrêter", "Stop") : t("Jouer", "Play"); });
    box.append(b);
  } else new IntersectionObserver(e => go(e[0].isIntersecting)).observe(box);
}
const css = name => getComputedStyle(document.body).getPropertyValue(name).trim();
const colour = (box, name) => { const p = el("i", { hidden: true }); p.style.color = `var(${name})`; box.append(p); const c = getComputedStyle(p).color; p.remove(); return c; };

const demos = {
  rgb(box) {
    const swatch = el("div", { className: "swatch" }), code = el("p", { className: "readout" }); box.append(swatch, code);
    const v = [95, 157, 58];
    const show = () => {
      const c = `rgb(${v})`; swatch.style.background = c;
      const [r, g, b] = v.map(x => x / 255), hi = Math.max(r, g, b), lo = Math.min(r, g, b), d = hi - lo;
      const h = !d ? 0 : hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4;
      code.textContent = `#${v.map(x => x.toString(16).padStart(2, "0")).join("")}   ${t("T", "H")} ${Math.round(h * 60)}°  S ${Math.round(hi ? d / hi * 100 : 0)} %  ${t("L", "B")} ${Math.round(hi * 100)} %`;
    };
    [t("Rouge", "Red"), t("Vert", "Green"), t("Bleu", "Blue")].forEach((n, i) => slider(box, n, 0, 255, v[i], 1, x => { v[i] = x; show(); }));
    show();
  },

  async pixels(box) {
    const c = canvas(box, 720, 480), img = await picture("chateau.jpg"), note = el("p", { className: "readout" }), small = el("canvas"), s = small.getContext("2d");
    const show = k => {
      const w = [12, 24, 48, 96, 180, 360, 720][k], h = Math.round(w * 2 / 3); small.width = w; small.height = h; s.imageSmoothingQuality = "high"; s.drawImage(img, 0, 0, w, h);
      c.imageSmoothingEnabled = false; c.drawImage(small, 0, 0, 720, 480);
      note.textContent = `${w} × ${h} = ${(w * h).toLocaleString(fr ? "fr-CA" : "en-CA")} pixels`;
    };
    slider(box, t("Nombre de pixels", "Number of pixels"), 0, 6, 2, 1, show, () => ""); box.append(note); show(2);
  },

  layers(box) {
    const c = canvas(box, 720, 400);
    const L = [
      { n: t("Ciel", "Sky"), on: 1, o: 100, d() { c.fillStyle = "#8fc0f0"; c.fillRect(0, 0, 720, 400); c.fillStyle = "#ffec8c"; c.fillRect(580, 40, 70, 70); } },
      { n: t("Terre", "Dirt"), on: 1, o: 100, d() { for (let x = 0; x < 45; x++) for (let y = 14; y < 25; y++) { c.fillStyle = ["#8a5f3c", "#7b5333", "#966a45"][(x * 7 + y * 5 + x * y) % 3]; c.fillRect(x * 16, y * 16, 16, 16); } c.fillStyle = "#5f9d3a"; c.fillRect(0, 208, 720, 24); } },
      { n: t("Arbre", "Tree"), on: 1, o: 100, d() { c.fillStyle = "#68482a"; c.fillRect(150, 130, 24, 84); c.fillStyle = "#3f8a2f"; c.fillRect(110, 60, 104, 80); c.fillRect(130, 40, 64, 20); } },
      { n: t("Eau", "Water"), on: 1, o: 70, d() { c.fillStyle = "#2f62d8"; c.fillRect(330, 208, 250, 110); } }
    ];
    const list = el("ol", { className: "stack" }); box.append(list);
    const draw = () => { c.globalAlpha = 1; c.clearRect(0, 0, 720, 400); for (let y = 0; y < 25; y++) for (let x = 0; x < 45; x++) { c.fillStyle = (x + y) % 2 ? "#d4d4d4" : "#fff"; c.fillRect(x * 16, y * 16, 16, 16); } for (const l of L) if (l.on) { c.globalAlpha = l.o / 100; l.d(); } };
    const rows = () => {
      list.replaceChildren(...L.map((l, i) => {
        const eye = el("input", { type: "checkbox", checked: l.on }); eye.addEventListener("change", () => { l.on = eye.checked; draw(); });
        const op = el("input", { type: "range", min: 0, max: 100, value: l.o, ariaLabel: t("Opacité", "Opacity") + ", " + l.n }), out = el("output", { textContent: l.o + " %" });
        op.addEventListener("input", () => { l.o = +op.value; out.textContent = l.o + " %"; draw(); });
        const up = el("button", { type: "button", textContent: t("Monter", "Up"), disabled: i === L.length - 1 });
        up.addEventListener("click", () => { [L[i], L[i + 1]] = [L[i + 1], L[i]]; rows(); draw(); });
        return el("li", {}, el("label", {}, eye, l.n), op, out, up);
      }).reverse());
    };
    rows(); draw();
  },

  async levels(box) {
    const c = canvas(box, 720, 480), img = await picture("terne.jpg"), g = canvas(box, 720, 120); g.canvas.className = "histo";
    c.drawImage(img, 0, 0, 720, 480); const src = c.getImageData(0, 0, 720, 480), out = c.createImageData(720, 480), v = { b: 0, m: 1, w: 255 };
    const show = () => {
      const map = new Uint8ClampedArray(256), h = new Uint32Array(256);
      for (let i = 0; i < 256; i++) map[i] = 255 * Math.pow(Math.min(1, Math.max(0, (i - v.b) / Math.max(1, v.w - v.b))), 1 / v.m);
      const s = src.data, d = out.data;
      for (let i = 0; i < s.length; i += 4) { d[i] = map[s[i]]; d[i + 1] = map[s[i + 1]]; d[i + 2] = map[s[i + 2]]; d[i + 3] = 255; h[(d[i] * 3 + d[i + 1] * 6 + d[i + 2]) / 10 | 0]++; }
      c.putImageData(out, 0, 0);
      const smooth = Array.from(h, (_, i) => { let a = 0, n = 0; for (let k = i - 3; k <= i + 3; k++) if (k >= 0 && k < 256) { a += h[k]; n++; } return a / n; });
      const top = [...smooth].sort((a, b) => b - a)[6] || 1; g.clearRect(0, 0, 720, 120); g.fillStyle = colour(box, "--ink");
      smooth.forEach((n, i) => { const y = Math.min(1, n / top) * 116; g.fillRect(i * 720 / 256, 120 - y, 3.2, y); });
    };
    slider(box, t("Noirs", "Blacks"), 0, 120, 0, 1, x => { v.b = x; show(); });
    slider(box, t("Tons moyens", "Midtones"), 0.3, 2.5, 1, .05, x => { v.m = x; show(); }, x => x.toFixed(2).replace(".", fr ? "," : "."));
    slider(box, t("Blancs", "Whites"), 100, 255, 255, 1, x => { v.w = x; show(); });
    show();
  },

  async mask(box) {
    const row = el("div", { className: "pair" }); box.append(row);
    const c = canvas(row, 480, 320), m = canvas(row, 480, 320), img = await picture("chateau.jpg"); let ink = "#000", size = 26, down = false, last;
    m.fillStyle = "#fff"; m.fillRect(0, 0, 480, 320);
    const show = () => {
      const a = m.getImageData(0, 0, 480, 320).data; c.globalCompositeOperation = "copy"; c.drawImage(img, 0, 0, 480, 320); const p = c.getImageData(0, 0, 480, 320);
      for (let i = 0; i < a.length; i += 4) { const x = i / 4 % 480, y = i / 1920 | 0, q = ((x >> 3) + (y >> 3)) % 2 ? 212 : 255, k = a[i] / 255; for (let j = 0; j < 3; j++) p.data[i + j] = p.data[i + j] * k + q * (1 - k); }
      c.putImageData(p, 0, 0);
    };
    const paint = e => {
      if (!down) return; const r = e.target.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 480, y = (e.clientY - r.top) / r.height * 320, [a, b] = last || [x, y];
      m.strokeStyle = ink; m.lineWidth = size; m.lineCap = "round"; m.beginPath(); m.moveTo(a, b); m.lineTo(x + .01, y); m.stroke(); last = [x, y]; show();
    };
    for (const q of [c.canvas, m.canvas]) { q.style.touchAction = "none"; q.addEventListener("pointerdown", e => { down = true; last = null; q.setPointerCapture(e.pointerId); paint(e); }); q.addEventListener("pointermove", paint); for (const n of ["pointerup", "pointercancel"]) q.addEventListener(n, () => { down = false; }); }
    choices(box, [[t("Noir : cacher", "Black: hide"), "#000"], [t("Gris : à moitié", "Grey: half"), "#808080"], [t("Blanc : montrer", "White: show"), "#fff"]], x => { ink = x; });
    slider(box, t("Taille du pinceau", "Brush size"), 6, 90, 26, 1, x => { size = x; }); show();
  },

  async blend(box) {
    const c = canvas(box, 720, 480), img = await picture("chateau.jpg"); let mode = "source-over", op = 100;
    const show = () => {
      c.globalCompositeOperation = "source-over"; c.globalAlpha = 1; c.drawImage(img, 0, 0, 720, 480); c.globalCompositeOperation = mode; c.globalAlpha = op / 100;
      const g = c.createRadialGradient(330, 215, 5, 330, 215, 250); g.addColorStop(0, "#fff3c4"); g.addColorStop(.25, "#f0a83a"); g.addColorStop(.7, "#5a2408"); g.addColorStop(1, "#000"); c.fillStyle = g; c.fillRect(0, 0, 720, 480);
    };
    choices(box, [["Normal", "source-over"], [t("Produit", "Multiply"), "multiply"], [t("Superposition", "Screen"), "screen"], [t("Incrustation", "Overlay"), "overlay"], [t("Couleur", "Color"), "color"], [t("Différence", "Difference"), "difference"]], x => { mode = x; show(); });
    slider(box, t("Opacité", "Opacity"), 0, 100, 100, 1, x => { op = x; show(); }, x => x + " %"); show();
  },

  type(box) {
    const p = el("p", { className: "specimen", contentEditable: "plaintext-only", spellcheck: false, textContent: t("Retour vers\nle passé", "Back to\nthe past") }); p.setAttribute("aria-label", t("Texte à modifier", "Text to edit")); box.append(p);
    const s = { size: 64, track: 0, lead: 110, w: 800 }, show = () => { p.style.fontSize = `clamp(20px, ${s.size / 7.2}cqw, ${s.size}px)`; p.style.letterSpacing = s.track / 1000 + "em"; p.style.lineHeight = s.lead / 100; p.style.fontWeight = s.w; };
    slider(box, t("Corps", "Size"), 24, 110, 64, 1, x => { s.size = x; show(); });
    slider(box, t("Approche", "Tracking"), -120, 400, 0, 5, x => { s.track = x; show(); });
    slider(box, t("Interligne", "Leading"), 70, 200, 110, 1, x => { s.lead = x; show(); }, x => x + " %");
    slider(box, t("Graisse", "Weight"), 100, 900, 800, 10, x => { s.w = x; show(); }); show();
  },

  fps(box) {
    const c = canvas(box, 720, 260), rate = [6, 12, 24, 60], ink = colour(box, "--ink"), spot = colour(box, "--spot"), line = colour(box, "--line");
    play(box, s => {
      c.clearRect(0, 0, 720, 260); c.font = "600 18px 'Libre Franklin', sans-serif";
      rate.forEach((f, i) => { const y = 34 + i * 64, q = Math.floor(s * f) / f % 2.4 / 2.4, x = 110 + 580 * (q < .5 ? q * 2 : 2 - q * 2); c.fillStyle = line; c.fillRect(110, y - 1, 580, 2); c.fillStyle = ink; c.fillText(f + " " + t("i/s", "fps"), 0, y + 6); c.fillStyle = spot; c.beginPath(); c.arc(x, y, 18, 0, 7); c.fill(); });
    });
  },

  ease(box) {
    const c = canvas(box, 720, 400), ink = colour(box, "--ink"), spot = colour(box, "--spot"), line = colour(box, "--line"), soft = colour(box, "--soft");
    let h = [1 / 3, 1 / 3, 2 / 3, 2 / 3], grab = -1; const X = 40, Y = 270, W = 420, H = 230;
    const bez = (a, b, u) => 3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3;
    const at = x => { let lo = 0, hi = 1; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; bez(h[0], h[2], m) < x ? lo = m : hi = m; } return bez(h[1], h[3], (lo + hi) / 2); };
    const px = (x, y) => [X + x * W, Y - y * H];
    play(box, s => {
      const p = Math.min(1, s % 2.6 / 1.8), y = at(p); c.clearRect(0, 0, 720, 400); c.lineWidth = 2; c.strokeStyle = line; c.strokeRect(X, Y - H, W, H);
      c.font = "15px 'Libre Franklin', sans-serif"; c.fillStyle = soft; c.fillText(t("temps", "time"), X + W - 44, Y + 22); c.fillText(t("valeur", "value"), X, Y - H - 10);
      c.strokeStyle = ink; c.lineWidth = 4; c.beginPath(); for (let i = 0; i <= 60; i++) c.lineTo(...px(bez(h[0], h[2], i / 60), bez(h[1], h[3], i / 60))); c.stroke();
      c.strokeStyle = soft; c.lineWidth = 2; for (const [a, b, i] of [[0, 0, 0], [1, 1, 2]]) { c.beginPath(); c.moveTo(...px(a, b)); c.lineTo(...px(h[i], h[i + 1])); c.stroke(); c.fillStyle = "#e8a41c"; c.beginPath(); c.arc(...px(h[i], h[i + 1]), 11, 0, 7); c.fill(); }
      c.fillStyle = spot; c.beginPath(); c.arc(...px(p, y), 9, 0, 7); c.fill();
      for (let i = 0; i <= 14; i++) { c.globalAlpha = .28; c.beginPath(); c.arc(60 + 600 * at(i / 14), 350, 7, 0, 7); c.fill(); } c.globalAlpha = 1; c.beginPath(); c.arc(60 + 600 * y, 350, 20, 0, 7); c.fill();
      c.fillRect(560, Y - 40 - y * (H - 40), 80, 40);
    });
    const q = c.canvas, where = e => { const r = q.getBoundingClientRect(); return [((e.clientX - r.left) / r.width * 720 - X) / W, (Y - (e.clientY - r.top) / r.height * 400) / H]; };
    q.addEventListener("pointerdown", e => { const [x, y] = where(e); grab = [0, 2].find(i => Math.hypot((x - h[i]) * W, (y - h[i + 1]) * H) < 34) ?? -1; if (grab >= 0) { q.setPointerCapture(e.pointerId); e.preventDefault(); } });
    q.addEventListener("pointermove", e => { if (grab < 0) return; const [x, y] = where(e); h[grab] = Math.min(1, Math.max(0, x)); h[grab + 1] = Math.min(1.15, Math.max(-.15, y)); });
    for (const n of ["pointerup", "pointercancel"]) q.addEventListener(n, () => { grab = -1; }); q.addEventListener("touchstart", e => { if (grab >= 0) e.preventDefault(); }, { passive: false });
    choices(box, [[t("Linéaire", "Linear"), [1 / 3, 1 / 3, 2 / 3, 2 / 3]], [t("Lissage de vitesse", "Easy Ease"), [.33, 0, .67, 1]], [t("Départ lent", "Ease Out"), [.42, 0, .9, .9]], [t("Arrivée lente", "Ease In"), [.1, .1, .58, 1]], [t("Très marqué", "Strong"), [.85, 0, .15, 1]]], x => { h = [...x]; });
  },

  trim(box) {
    const NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 720 260"); const D = "M30 210H200V60H390V160H560V40H690";
    const len = 170 + 150 + 190 + 100 + 170 + 120 + 130, mk = (w, c) => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", D); p.setAttribute("fill", "none"); p.setAttribute("stroke-width", w); p.style.stroke = c; s.append(p); return p; };
    mk(2, "var(--line)"); const a = mk(14, "#0b6f9c"), b = mk(5, "#a9ecff"), v = { s: 0, e: 40, o: 0 }; box.append(s);
    const show = () => { const n = Math.max(0, v.e - v.s) / 100 * len, off = (v.s + v.o / 3.6) / 100 * len; for (const p of [a, b]) { p.setAttribute("stroke-dasharray", n >= len - .5 ? "none" : `${n} ${len - n}`); p.setAttribute("stroke-dashoffset", -off); p.style.display = n ? "" : "none"; } };
    slider(box, t("Début", "Start"), 0, 100, 0, 1, x => { v.s = x; show(); }, x => x + " %"); slider(box, t("Fin", "End"), 0, 100, 40, 1, x => { v.e = x; show(); }, x => x + " %"); slider(box, t("Décalage", "Offset"), 0, 360, 0, 1, x => { v.o = x; show(); }, x => x + "°"); show();
  },

  async parallax(box) {
    const c = canvas(box, 720, 405), P = await Promise.all([1, 2, 3, 4, 5].map(i => picture(`plan${i}.webp`))); let depth = 1, x = 50;
    const show = () => { P.forEach((p, i) => { const k = [0, .15, .35, .65, 1][i], w = 975, off = (w - 720) / 2 + (x - 50) / 50 * 125 * (depth ? k : .5); c.drawImage(p, -off, 0, w, 405); }); };
    slider(box, t("Position de la caméra", "Camera position"), 0, 100, 50, 1, v => { x = v; show(); }, () => "");
    choices(box, [[t("Plans séparés en profondeur", "Planes at different depths"), 1], [t("Une seule image plate", "One flat picture"), 0]], v => { depth = v; show(); }); show();
  }
};

for (const box of document.querySelectorAll(".demo")) demos[box.dataset.demo]?.(box);
}
