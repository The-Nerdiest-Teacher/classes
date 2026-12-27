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
  var ARTICLE = new RegExp("^\\s*(?:(?:les?|la|une?|des|du|the|an?)\\s+(?=\\p{L}{2})|[ld]['\\u2019]\\s*(?=\\p{L}))", "iu");
  var scoreOf = (marks) => Math.round(100 * marks.reduce((a, b) => a + Number(b), 0)) / 100;
  var bareQuestion = (q) => Object.fromEntries(["type", "question", "options", "items", "left", "right"].filter((k) => k in q).map((k) => [k, q[k]]));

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
      return old.status === 200 || old.status === 403 ? { ok: !1, error: "done", ...await result(quiz, s, lang) } : old.status !== 404 ? { ok: !1, error: "network" } : sheet.status === 200 ? { ok: !0, questions: inLang(JSON.parse(field(sheet, "json")), lang), until: Date.parse(field(sheet, "at")) + 6e4 * field(sheet, "minutes") } : { ok: !1, error: sheet.status === 403 || sheet.status === 404 ? "closed" : "network" };
    } catch {
      return { ok: !1, error: "network" };
    }
  }
  async function send({ quiz, student, answers, lang = "fr" }) {
    try {
      let s = await sit(quiz, student);
      if (s.error) return { ok: !1, error: s.error };
      let { me, headers, ticket } = s, back = () => result(quiz, s, lang), sheet = answers.map(wrap), write = {
        writes: [
          {
            update: { name: `${DOCS}/${ticket}`, fields: { quiz: wrap(quiz), student: { stringValue: s.student }, lang: wrap(lang), uid: wrap(me.uid), answers: { arrayValue: { values: sheet } } } },
            updateTransforms: [{ fieldPath: "at", setToServerValue: "REQUEST_TIME" }],
            currentDocument: { exists: !1 }
          }
        ]
      }, sent = null;
      for (let n = 0; n < 3 && !sent; n++) {
        n && await wait(700 * n);
        let r = await post(`${STORE}:commit`, write, headers).catch(() => null);
        r && r.status < 500 && r.status !== 429 && (sent = r);
      }
      if (sent?.status === 200) return { ok: !0, ...await back() };
      let old = await ask(`${STORE}/${ticket}`, { headers });
      if (old.status === 404) return { ok: !1, error: sent ? "closed" : "network" };
      if (old.status === 403) return { ok: !1, error: "done", ...await back() };
      if (old.status !== 200) return { ok: !1, error: "network" };
      let first = field(old, "answers");
      return { ...JSON.stringify(first) === JSON.stringify(sheet.map(open)) ? { ok: !0 } : { ok: !1, error: "done" }, ...await back() };
    } catch {
      return { ok: !1, error: "network" };
    }
  }
  async function result(quiz, { room, student, headers }, lang) {
    let mine = await ask(`${STORE}/classes/${room}/feedback/${quiz}_${student}`, { headers }).catch(() => null);
    if (mine?.status !== 200) {
      let sheet = mine && await ask(`${STORE}/classes/${room}/sheets/${quiz}`, { headers }).catch(() => null);
      return !sheet || ![200, 403, 404].includes(sheet.status) ? { score: null, lost: !0 } : sheet.status === 200 ? { score: null, until: Date.parse(field(sheet, "at")) + 6e4 * field(sheet, "minutes") } : { score: null };
    }
    let { r, questions } = JSON.parse(field(mine, "json")), here = (v) => v?.[lang] ?? v;
    return {
      score: scoreOf(r),
      total: r.length,
      points: r,
      right: r.map((p) => p === 1),
      given: questions.map((q) => q.given),
      answers: questions.map((q) => q.type === "text" ? here(q.answer) : q.answer),
      why: questions.map((q) => here(q.why)),
      see: questions.map((q) => q.see ? { day: q.see.day, id: q.see[lang][0], title: q.see[lang][1] } : null),
      questions: inLang(questions, lang)
    };
  }
  async function look({ quiz, student, lang = "fr" }) {
    try {
      let s = await sit(quiz, student);
      return s.error ? { score: null, lost: !0 } : await result(quiz, s, lang);
    } catch {
      return { score: null, lost: !0 };
    }
  }
  window.Results = { open: openQuiz, send, look };
})();
