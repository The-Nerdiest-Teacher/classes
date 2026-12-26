(() => {
  // src/config.js
  var firebase = { apiKey: "AIzaSyAnczyx0U2H7_EyPxGvgjwHS5ALnHXfOmA", projectId: "carnet-de-notes-4cc44", authDomain: "carnet-de-notes-4cc44.firebaseapp.com" };

  // src/visitor.js
  var DOCS = `projects/${firebase.projectId}/databases/(default)/documents`, STORE = "https://firestore.googleapis.com/v1/" + DOCS, ACCOUNTS = "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + firebase.apiKey, RENEW = "https://securetoken.googleapis.com/v1/token?key=" + firebase.apiKey, SPOT = "quiz-pass", pass = null, wait = (ms) => new Promise((r) => setTimeout(r, ms));
  async function ask(url, options = {}) {
    let stop = new AbortController(), timer = setTimeout(() => stop.abort(), 15e3);
    try {
      let r = await fetch(url, { ...options, signal: stop.signal });
      return { status: r.status, body: await r.json().catch(() => ({})) };
    } finally {
      clearTimeout(timer);
    }
  }
  var post = (url, data, headers) => ask(url, { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(data) });
  async function visitor() {
    try {
      pass ||= JSON.parse(localStorage.getItem(SPOT));
    } catch {
    }
    if (pass && pass.until > Date.now() + 6e4) return pass;
    if (pass) {
      let r = await post(RENEW, { grant_type: "refresh_token", refresh_token: pass.refresh });
      pass = r.status === 200 ? { id: r.body.id_token, refresh: r.body.refresh_token, uid: r.body.user_id, until: Date.now() + 1e3 * r.body.expires_in } : null;
    }
    if (!pass) {
      let r = await post(ACCOUNTS, { returnSecureToken: !0 });
      if (r.status !== 200) throw new Error("no pass: " + r.status);
      pass = { id: r.body.idToken, refresh: r.body.refreshToken, uid: r.body.localId, until: Date.now() + 1e3 * r.body.expiresIn };
    }
    try {
      localStorage.setItem(SPOT, JSON.stringify(pass));
    } catch {
    }
    return pass;
  }
  var wrap = (v) => Array.isArray(v) ? wrap(v.some((x) => x != null) ? v.map((x) => x ?? "").join(",") : null) : v == null || v === "" ? { nullValue: null } : typeof v == "number" ? { integerValue: String(v) } : { stringValue: String(v).trim().slice(0, 200) }, open = (v) => v ? "integerValue" in v ? Number(v.integerValue) : "arrayValue" in v ? (v.arrayValue.values || []).map(open) : "nullValue" in v ? null : Object.values(v)[0] : void 0, field = (doc, name) => open(doc.body.fields?.[name]), known = /* @__PURE__ */ new Map();
  async function roomOf(student) {
    if (!known.has(student)) {
      let r = await ask(`${STORE}/numbers/${student}`);
      if (r.status !== 200) return { error: r.status === 404 ? "number" : "network" };
      known.set(student, { course: field(r, "course"), room: field(r, "class") });
    }
    return known.get(student);
  }
  async function enter(typed) {
    let student = String(typed ?? "").replace(/\D/g, "");
    if (student.length !== 5) return { error: "number" };
    let me = await visitor(), headers = { Authorization: "Bearer " + me.id }, where = await roomOf(student);
    return { me, headers, student, ...where };
  }

  // src/calc.js
  var plain = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[\s\u200b'"`\u2018\u2019\u201c\u201d\u00ab\u00bb]/g, "").replace(/,/g, ".");
  function slips(a, b) {
    let d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])), i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] && (d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1));
    return d[a.length][b.length];
  }
  var ARTICLE = new RegExp("^\\s*(?:(?:les?|la|une?|des|du|the|an?)\\s+(?=\\p{L}{2})|[ld]['\\u2019]\\s*(?=\\p{L}))", "iu");
  function word(text) {
    let s = plain(String(text).replace(new RegExp("^[\\s\"'`.(\\u00ab\\u201c]+(?=\\p{L})", "u"), "").replace(ARTICLE, "")), w = s.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");
    return /^-?\d+\.$/.test(s) ? s.slice(0, -1) : /^[a-z]/.test(w) ? /^[a-z]{2,}(-[a-z]{2,})+$/.test(w) ? w.replace(/-/g, "") : w : s;
  }
  function reading(q, answer) {
    let given2 = plain(answer);
    if (!given2) return null;
    let same = q.accept.find((a) => plain(a) === given2);
    if (same !== void 0) return { a: same, n: 0 };
    if (q.exact) return null;
    let w = word(answer), letters = (x) => /^[a-z]{4,}$/.test(x), near = q.accept.map((a) => ({ a, w: word(a) })).map((x) => ({ a: x.a, n: x.w === w ? 0 : letters(x.w) && letters(w) ? slips(w, x.w) : 9, most: x.w.length >= 8 ? 2 : 1 })).filter((x) => x.n <= x.most).sort((x, y) => x.n - y.n)[0];
    return !near || near.n && (q.refuse || []).some((r) => slips(w, word(r)) <= near.n) ? null : { a: near.a, n: near.n };
  }
  var listOf = (v) => Array.isArray(v) ? v : typeof v == "string" && v ? v.split(",").map((x) => x === "" ? null : Number(x)) : typeof v == "number" ? [v] : [], LISTS = ["match", "multi", "order"], given = (q, answer) => LISTS.includes(q.type) && answer !== null && answer !== void 0 ? listOf(answer) : answer ?? null;
  function points(q, answer) {
    if (answer == null || answer === "") return 0;
    if (q.type === "choice") return Number(answer) === q.answer ? 1 : 0;
    if (q.type === "text") return reading(q, answer) ? 1 : 0;
    let list = listOf(answer), n = q.answer.length;
    if (q.type === "multi") {
      let picks = [...new Set(list)], good = picks.filter((x) => q.answer.includes(x)).length;
      return Math.max(0, 2 * good - picks.length) / n;
    }
    return q.answer.filter((x, i) => list[i] === x).length / n;
  }
  var markQuiz = (key, answers) => key.questions.map((q, i) => Math.round(1e4 * points(q, answers[i])) / 1e4), scoreOf = (marks) => Math.round(100 * marks.reduce((a, b) => a + Number(b), 0)) / 100, answerOf = (q, lang) => q.type === "text" ? q.shown?.[lang] ?? q.accept[0] : q.answer, bareQuestion = (q) => Object.fromEntries(["type", "question", "options", "items", "left", "right"].filter((k) => k in q).map((k) => [k, q[k]]));

  // src/results.js
  var inLang = (questions, lang) => questions.map((q) => Object.fromEntries(Object.entries(bareQuestion(q)).map(([k, v]) => [k, v?.[lang] ?? v])));
  async function sit(quiz, typed) {
    let s = await enter(typed);
    return s.error ? s : s.course !== quiz.split("-")[0] ? { error: "number" } : { ...s, ticket: `classes/${s.room}/tickets/${quiz}_${s.student}` };
  }
  async function openQuiz({ quiz, student, lang = "fr" }) {
    try {
      let s = await sit(quiz, student);
      if (s.error) return { ok: !1, error: s.error };
      let [old, sheet] = await Promise.all([ask(`${STORE}/${s.ticket}`, { headers: s.headers }), ask(`${STORE}/classes/${s.room}/sheets/${quiz}`, { headers: s.headers })]);
      return old.status === 200 ? { ok: !1, error: "done", ...await result(quiz, field(old, "answers"), lang, s.headers) } : old.status === 403 ? { ok: !1, error: "done" } : old.status !== 404 ? { ok: !1, error: "network" } : sheet.status === 200 ? { ok: !0, questions: inLang(JSON.parse(field(sheet, "json")), lang), until: Date.parse(field(sheet, "at")) + 6e4 * field(sheet, "minutes") } : { ok: !1, error: sheet.status === 403 || sheet.status === 404 ? "closed" : "network" };
    } catch {
      return { ok: !1, error: "network" };
    }
  }
  async function send({ quiz, student, answers, lang = "fr" }) {
    try {
      let s = await sit(quiz, student);
      if (s.error) return { ok: !1, error: s.error };
      let { me, headers, ticket } = s, sheet = answers.map(wrap), write = {
        writes: [
          {
            update: { name: `${DOCS}/${ticket}`, fields: { quiz: wrap(quiz), student: { stringValue: s.student }, lang: wrap(lang), uid: wrap(me.uid), answers: { arrayValue: { values: sheet } } } },
            updateTransforms: [{ fieldPath: "at", setToServerValue: "REQUEST_TIME" }],
            currentDocument: { exists: !1 }
          },
          { update: { name: `${DOCS}/passes/${quiz}_${me.uid}`, fields: { quiz: wrap(quiz), student: { stringValue: s.student }, class: wrap(s.room) } } }
        ]
      }, sent = null;
      for (let n = 0; n < 3 && !sent; n++) {
        n && await wait(700 * n);
        let r = await post(`${STORE}:commit`, write, headers).catch(() => null);
        r && r.status < 500 && r.status !== 429 && (sent = r);
      }
      if (sent?.status === 200) return { ok: !0, ...await result(quiz, sheet.map(open), lang, headers) };
      let old = await ask(`${STORE}/${ticket}`, { headers });
      if (old.status === 404) return { ok: !1, error: sent ? "closed" : "network" };
      if (old.status !== 200) return { ok: !1, error: old.status === 403 ? "done" : "network" };
      let first = field(old, "answers");
      return { ...JSON.stringify(first) === JSON.stringify(sheet.map(open)) ? { ok: !0 } : { ok: !1, error: "done" }, ...await result(quiz, first, lang, headers) };
    } catch {
      return { ok: !1, error: "network" };
    }
  }
  async function result(quiz, answers, lang, headers) {
    for (let n = 0; n < 3; n++) {
      n && await wait(600 * n);
      let r = await ask(`${STORE}/keys/${quiz}`, { headers }).catch(() => null);
      if (r?.status !== 200) continue;
      let key = JSON.parse(field(r, "json")), points2 = markQuiz(key, answers);
      return {
        score: scoreOf(points2),
        total: points2.length,
        points: points2,
        right: points2.map((p) => p === 1),
        given: key.questions.map((q, i) => given(q, answers[i])),
        answers: key.questions.map((q, i) => q.type === "text" && reading(q, answers[i])?.a || answerOf(q, lang)),
        why: key.questions.map((q) => q.why?.[lang] ?? ""),
        questions: inLang(key.questions, lang)
      };
    }
    return { score: null };
  }
  window.Results = { open: openQuiz, send };
})();
