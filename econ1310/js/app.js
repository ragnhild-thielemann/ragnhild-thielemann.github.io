{
// ================= Lagring =================
const KEY = "econ1310-v1";
const blank = () => ({ v: 1, todo: {}, items: {}, tasks: {}, quiz: {}, sessions: [], diff: {}, reviewed: {}, notes: {}, known: {}, drill: {}, uq: {}, star: {}, cnote: {}, myc: [] });
let S = blank();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) { /* lagring utilgjengelig: kjører i minnet */ }
// Lokal lagring (alltid) + synk til Claude-kontoen når siden kjører som artefakt på claude.ai
let sync = { ref: null, status: "local", writing: false, again: false, timer: 0 };
const setSync = st => { sync.status = st; [...document.querySelectorAll("#sync,#sync2,.syncl")].forEach(el => { if (el) el.textContent = { local: "Lagres i denne nettleseren", wait: "Kobler til kontoen …", ok: "Lagret på Claude-kontoen din", err: "Kunne ikke lagre på kontoen – lagret lokalt" }[st]; }); };
const saveLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const save = () => { S.updated = Date.now(); saveLocal(); if (sync.ref) { clearTimeout(sync.timer); sync.timer = setTimeout(push, 1200); } };
async function push() {
  if (!sync.ref) return;
  if (sync.writing) { sync.again = true; return; }
  sync.writing = true;
  try { await sync.ref.set({ updated: S.updated || Date.now(), state: JSON.stringify(S) }); setSync("ok"); }
  catch (e) { setSync("err"); }
  sync.writing = false;
  if (sync.again) { sync.again = false; push(); }
}
async function connect() {
  if (!window.claude || typeof window.claude.use !== "function") return;
  setSync("wait");
  const giveUp = setTimeout(() => { if (sync.status === "wait") setSync("local"); }, 10000);
  try {
    const db = await window.claude.use("db"), user = await window.claude.use("user");
    if (!db || !user) { clearTimeout(giveUp); setSync("local"); return; }
    const id = await user.id();
    if (!id) { clearTimeout(giveUp); setSync("local"); return; }
    const ref = db.doc("data/users/" + id + "/progress");
    ref.onSnapshot(snap => {
      clearTimeout(giveUp);
      const first = !sync.ref; sync.ref = ref;
      if (snap.exists) {
        const r = snap.data();
        if (r && typeof r.state === "string" && (r.updated || 0) > (S.updated || 0)) {
          try { S = Object.assign(blank(), JSON.parse(r.state)); saveLocal(); if (!document.activeElement || !/^(TEXTAREA|INPUT)$/.test(document.activeElement.tagName)) rerender(true); } catch (e) {}
        } else if (first && (S.updated || 0) > (r.updated || 0)) push();
        setSync("ok");
      } else if (!(snap.metadata && snap.metadata.fromCache)) {
        if (S.updated) push(); else setSync("ok");
      }
    }, () => { clearTimeout(giveUp); setSync("err"); });
  } catch (e) { clearTimeout(giveUp); setSync("local"); }
}

// ================= Hjelpere =================
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = n => String(n).padStart(2, "0");
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const days = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const MON = ["jan", "feb", "mar", "apr", "mai", "jun", "jul", "aug", "sep", "okt", "nov", "des"];
const dt = s => { const d = parse(s); return `${d.getDate()}. ${MON[d.getMonth()]}`; };
const pct = x => Math.round(100 * x);
const STAT = ["Ikke startet", "Påbegynt", "Gjennomgått", "Behersket"];
const LEVEL = { 1: "Nivå 1 · forståelse", 2: "Nivå 2 · anvendelse", 3: "Nivå 3 · eksamen" };
const WEIGHT = { "Svært høy": 3, "Høy": 2.5, "Middels–høy": 2, "Middels": 1.5, "Middels (kortsvar)": 1.5, "Lav–middels": 1.2, "Lav": 1, "Grunnmur": 2 };
window.renderMath = el => { if (window.renderMathInElement) try { renderMathInElement(el, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }], throwOnError: false }); } catch (e) {} };

const MODS = MODULE_ORDER.map(id => MODULES[id]);
// Alle begreper: kursets + brukerens egne (egne er tekst, så de escapes)
const allConcepts = () => [
  ...MODS.flatMap(m => (m.concepts || []).map((c, i) => ({ m: m.id, a: c[0], b: c[1], k: m.id + "#" + i }))),
  ...(S.myc || []).filter(c => MODULES[c.m]).map(c => ({ m: c.m, a: esc(c.a), b: esc(c.b), k: "U#" + c.id, own: c.id }))
];
const DRILL_GOAL = 25; // riktige treningsoppgaver som teller som «ferdig trent» i progresjonen
const drillStat = id => { const d = (S.drill || {})[id] || {}; return { n: d.n || 0, ok: d.ok || 0, streak: d.streak || 0, best: d.best || 0, today: (d.days || {})[todayStr()] || 0 }; };
const UQN = id => ((window.UQ || {})[id] || []).length;
// Hvor mange riktige på rad som skal til for «mestret» (velges under Trening). Standard: 1.
const mreq = () => (S.mreq === 2 ? 2 : 1);
const uqMastered = id => { const u = (S.uq || {})[id] || {}; return Object.values(u).filter(x => (x.s || 0) >= mreq()).length; };
const uqSeen = id => Object.keys((S.uq || {})[id] || {}).length;
const drillTotals = () => MODS.reduce((a, m) => { const d = drillStat(m.id); a.n += d.n; a.ok += d.ok; a.today += d.today; return a; }, { n: 0, ok: 0, today: 0 });
const ALLTASKS = MODS.flatMap(m => (m.tasks || []).map(t => Object.assign({ mod: m.id }, t)));

// ================= Beregninger =================
function modProgress(id) {
  const m = MODULES[id], parts = [];
  const its = PENSUM.filter(p => p.mod.includes(id));
  if (its.length) parts.push(its.reduce((s, p) => s + (S.items[p.id] || 0), 0) / (3 * its.length));
  if (m.tasks && m.tasks.length) parts.push(m.tasks.filter(t => S.tasks[t.id] && S.tasks[t.id].solved).length / m.tasks.length);
  if (m.quiz && m.quiz.length) parts.push(((S.quiz[id] && S.quiz[id].best) || 0) / m.quiz.length);
  const reg = Math.min(((S.drill || {})[id] || {}).ok || 0, DRILL_GOAL) / DRILL_GOAL;
  parts.push(UQN(id) ? (reg + uqMastered(id) / UQN(id)) / 2 : reg);
  return parts.length ? parts.reduce((a, b) => a + b, 0) / parts.length : 0;
}
const pensumProgress = () => PENSUM.reduce((s, p) => s + (S.items[p.id] || 0), 0) / (3 * PENSUM.length);
function currentWeek() {
  const t = todayStr(), W = PLAN.weeks;
  if (t < W[0].start) return W[0];
  return W.find(w => t >= w.start && t < addDays(w.start, 7)) || W[W.length - 1];
}
function priorities() {
  const t = todayStr();
  return MODS.map(m => {
    const prog = modProgress(m.id), rev = S.reviewed[m.id];
    const started = prog > 0 || rev;
    const d = S.diff[m.id] || 2;
    const age = rev ? Math.min(days(rev, t), 21) : 21;
    const q = m.quiz && S.quiz[m.id] && S.quiz[m.id].best != null ? S.quiz[m.id].best / m.quiz.length : 0;
    const score = (WEIGHT[m.weight] || 1.5) * ({ 1: 0.6, 2: 1, 3: 1.6 }[d]) * (0.4 + 0.6 * age / 21) * (1.3 - 0.6 * q);
    return { m, prog, rev, started, d, score, q };
  }).sort((a, b) => b.score - a.score);
}
const bar = (label, x, href) => `<div class="barrow">${href ? `<a href="${href}">${label}</a>` : `<span>${label}</span>`}<div class="track"><div class="fill" style="width:${pct(x)}%"></div></div><span class="pct">${pct(x)} %</span></div>`;
const modLink = id => `<a class="tag" href="#${id.toLowerCase()}">${id}</a>`;
const check = (id, text, map) => `<label class="check${S[map][id] ? " done" : ""}"><input type="checkbox" data-${map}="${id}"${S[map][id] ? " checked" : ""}><span>${text}</span></label>`;
const statusSel = id => `<select data-items="${id}" aria-label="Min status">${STAT.map((s, i) => `<option value="${i}"${(S.items[id] || 0) === i ? " selected" : ""}>${s}</option>`).join("")}</select>`;
const td = (l, v) => `<td data-l="${l}">${v}</td>`;

// ================= Sider =================
function isoWeek(str) {
  const d = parse(str), t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day);
  return Math.ceil(((t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7);
}
function taskKind(t) {
  const x = t.replace(/<[^>]+>/g, "").toLowerCase();
  if (/^(forelesning|seminar|oppgavesamling)/.test(x)) return "Undervisning";
  if (/^les|^gå gjennom|foil/.test(x)) return "Lesing";
  if (/kunnskapstest|^test|quiz/.test(x)) return "Test";
  if (/eksamen|simuler/.test(x)) return "Eksamen";
  if (/repeter|repetisjon|flashcard|begrep/.test(x)) return "Repetisjon";
  if (/oppgave|løs|regn|tren|gjør/.test(x)) return "Oppgaver";
  if (/skriv|utled|tegn|forklar|lag/.test(x)) return "Skriftlig";
  return "Aktivitet";
}
function weekBlock(w, now, open) {
  const end = addDays(w.start, 6), done = w.todo.filter(t => S.todo[t.id]).length;
  return `<details class="week${now ? " current" : ""}" id="${w.id}"${open ? " open" : ""}>
    <summary><b>Uke ${isoWeek(w.start)}</b><span class="mute small">${dt(w.start)}–${dt(end)}</span><span class="wt">${w.title}</span><span class="spacer"></span><span class="small faint">≈ ${w.hours} t · <span data-wc="${w.id}">${done}/${w.todo.length}</span></span></summary>
    <div class="inner">
      ${w.lecture ? `<p class="small"><b>Undervisning:</b> ${w.lecture} <span class="tag hist">prognose fra V26</span></p>` : ""}
      <p class="small"><b>Moduler:</b> ${w.modules.map(modLink).join("")}</p>
      <p class="small"><b>Les:</b> ${w.read.join(" · ")}</p>
      ${w.goals.length ? `<p class="small"><b>Etter uken skal du kunne:</b></p><ul class="small goals">${w.goals.map(g => `<li>${g}</li>`).join("")}</ul>` : ""}
      ${w.todo.map(t => `<label class="check task${S.todo[t.id] ? " done" : ""}"><input type="checkbox" data-todo="${t.id}"${S.todo[t.id] ? " checked" : ""}><span class="k">${taskKind(t.t)}</span><span class="t">${t.t}</span></label>`).join("")}
      <h4>Egne notater for uken</h4>
      <textarea class="note-ta" data-note="${w.id}" aria-label="Notater for uke ${isoWeek(w.start)}" placeholder="Hva var vanskelig? Hva må tas opp igjen?">${esc((S.notes || {})[w.id] || "")}</textarea>
    </div></details>`;
}

const PAGES = {
  dashboard() {
    const w = currentWeek(), ph = PLAN.phases.find(p => p.id === w.phase);
    const solved = ALLTASKS.filter(t => S.tasks[t.id] && S.tasks[t.id].solved).length;
    const quizzes = Object.values(S.quiz).filter(q => q.best != null).length;
    const pr = priorities().filter(p => p.started).slice(0, 3);
    const idx = PLAN.weeks.indexOf(w), next = PLAN.weeks[idx + 1];
    return `<h1>${w.title}</h1>
      <p class="mute">${ph.name}. ${ph.goal}</p>
      <div class="kpis">
        <div class="card"><p class="big">${pct(pensumProgress())}<small>%</small></p><p>av pensum gjennomgått</p></div>
        <div class="card"><p class="big">${S.sessions.length}</p><p>læringsøkter · <button type="button" data-act="session">Logg økt i dag</button></p></div>
        <div class="card"><p class="big">${solved}<small>/ ${ALLTASKS.length}</small></p><p>oppgaver løst</p></div>
        <div class="card"><p class="big">${drillTotals().today}<small>i dag</small></p><p>treningsoppgaver · ${drillTotals().ok} riktige totalt · <a href="#trening">Tren nå</a></p></div>
        <div class="card"><p class="big">${quizzes}<small>/ ${MODS.filter(m => m.quiz).length}</small></p><p>kunnskapstester tatt</p></div>
      </div>
      <div class="modhead">
        <section><h2>Denne uken</h2>${weekBlock(w, true, true)}
          ${next ? `<h3 class="mute">Neste uke: ${next.title}</h3><p class="mute">${next.lecture || ""} ${next.read.join(" · ")}</p>` : ""}
        </section>
        <section><h2>Repeter nå</h2>
          ${pr.length ? pr.map(p => `<div class="card" style="margin-bottom:10px"><a href="#${p.m.id.toLowerCase()}">${p.m.id} ${p.m.title}</a><p class="mute" style="margin:.3em 0 0">${p.rev ? `Sist repetert ${dt(p.rev)}` : "Ikke repetert ennå"} · vanskelighet ${["", "lett", "middels", "vanskelig"][p.d]}</p></div>`).join("") : `<p class="mute">Når du har startet på en modul, kommer forslagene her.</p>`}
          <p><a href="#repetisjon">Hele repetisjonslisten →</a></p>
        </section>
      </div>
      <h2>Progresjon per modul</h2>
      ${MODS.map(m => bar(`${m.id} ${m.title}`, modProgress(m.id), "#" + m.id.toLowerCase())).join("")}`;
  },

  plan(arg) {
    const now = currentWeek();
    return `<h1>Studieplan desember 2026 – mai 2027</h1>
      <p class="lead">Fire faser fra 14. desember til eksamen <b>fredag 28. mai 2027 kl. 09–12</b> (Wiseflow, kontroller i Studentweb). Forelesningsrekkefølgen for 2027 er ikke publisert. Hvilket tema som forelesens hvilken uke er derfor <b>en prognose basert på rekkefølgen i V26</b>. Oppdater <code>data/plan.js</code> når timeplanen kommer.</p>
      <div class="callout warn small">Anbefalt tidsbruk er et utgangspunkt for 10 studiepoeng (ca. 12–15 t/uke i semesteret, inkludert forelesning og seminar). Rundt jul er ukene lettere.</div>
      ${PLAN.phases.map((ph, i) => {
        const ws = PLAN.weeks.filter(w => w.phase === ph.id), tt = ws.reduce((a, w) => a + w.todo.length, 0), td = ws.reduce((a, w) => a + w.todo.filter(t => S.todo[t.id]).length, 0);
        return `<div class="phase-head"><h2>Fase ${i + 1}: ${ph.name.replace(/^Fase \d+ · /, "")}</h2><span class="mute small">${dt(ph.from)} – ${dt(ph.to)} · <span data-pc="${ph.id}">${td}/${tt}</span> aktiviteter</span></div>
          <p class="small">${ph.goal}</p>
          <div class="track thin"><div class="fill" data-pf="${ph.id}" style="width:${tt ? pct(td / tt) : 0}%"></div></div>
          ${ws.map(w => weekBlock(w, w === now, arg ? arg === w.id : w === now)).join("")}`;
      }).join("")}`;
  },

  pensum() {
    return `<h1>Fullstendig pensum</h1>
      <p>Alt materialet, koblet til moduler. <strong>Kildestatus</strong> sier om jeg har funnet, lest eller bygd materialet inn på plattformen, eller om det mangler. <strong>Min status</strong> er din egen fremdrift.</p>
      <p class="note">Endringer 2026 → 2027: Pensumlisten i Leganto er identisk. Endret er forelesningstid (ons 12:15–14:00), seminarledere, antall fellesøkter (to «oppgavesamlinger») og eksamensplattform (Wiseflow i stedet for Inspera).</p>
      <div class="filters">
        <select data-filter="kind" aria-label="Type"><option value="">Alle typer</option>${[...new Set(Object.values(KINDS))].map(k => `<option>${k}</option>`).join("")}</select>
        <select data-filter="src" aria-label="Kilde"><option value="">Alle kilder</option>${Object.entries(SRC).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>
        <select data-filter="mod" aria-label="Modul"><option value="">Alle moduler</option>${MODS.map(m => `<option>${m.id}</option>`).join("")}</select>
        <select data-filter="found" aria-label="Kildestatus"><option value="">All kildestatus</option>${["funnet", "gjennomgått", "integrert", "mangler"].map(s => `<option>${s}</option>`).join("")}</select>
      </div>
      <div id="plist"></div>
      <h2>Kontrolloversikt</h2>
      <div id="pctl"></div>`;
  },

  modeller() {
    return `<h1>Økonomiske modeller</h1>
      <p>Femten læringsmoduler. M0, M5 og M8 har fullt innhold: teori, matematikk, interaktive grafer, utledninger, eksempler, oppgaver og test. De andre har foreløpig læringsmål, kilder, begreper, oppgaver og eksamensrelevans, og bygges ut i samme format.</p>
      <div class="grid">${MODS.map(m => `<a class="card" href="#${m.id.toLowerCase()}" style="text-decoration:none;color:inherit">
        <p style="margin:0"><span class="tag${m.status === "full" ? " full" : ""}">${m.status === "full" ? "Fullt innhold" : "Rammeverk"}</span><span class="tag">Eksamensvekt: ${m.weight}</span></p>
        <h3 style="margin:.5em 0 .3em">${m.id} ${m.title}</h3><p class="mute" style="margin:0 0 10px">${m.chapters}</p>
        <div class="track"><div class="fill" style="width:${pct(modProgress(m.id))}%"></div></div></a>`).join("")}</div>`;
  },

  fundament() {
    const row = (k, v) => `<tr>${td("Punkt", `<strong>${k}</strong>`)}${td("Innhold", v)}</tr>`;
    return `<h1>Modeller og matematisk fundament</h1>
      <p>Alle kjernemodellene samlet, med de samme åtte punktene. Lukk boken, skriv modellen ned, og sjekk her.</p>
      ${MODELS.map(m => `<details${m.status === "full" ? "" : ""}><summary>${m.name} <span class="tag">${m.mod}</span>${m.status !== "full" ? ' <span class="tag mangler">kommer</span>' : ""}</summary>
        <table class="stack"><tbody>
        ${row("1. Forklarer", m.explains)}${row("2. Antakelser", m.assumptions)}${row("3. Variabler", m.vars)}${row("4. Ligninger", m.eq)}
        ${row("5. Likevekt", m.solve)}${row("6. Endringer", m.comp)}${row("7. Grafisk", m.graph)}${row("8. Begrensninger", m.limits)}
        </tbody></table><p><a href="#${m.mod.toLowerCase()}">Til modul ${m.mod} →</a></p></details>`).join("")}
      <h2>Sentrale skiller</h2>
      <table class="stack"><thead><tr><th>Skille</th><th>Forklaring</th></tr></thead><tbody>
      ${DISTINCTIONS.map(([a, b]) => `<tr>${td("Skille", `<strong>${a}</strong>`)}${td("Forklaring", b)}</tr>`).join("")}</tbody></table>
      <h2>Ligningssystemer</h2>
      <p>Alle modellene er lineære og løses ved innsetting (M0, del 2). Den mest kompliserte er IS–RR–PK. Den løses i to steg: IS og RR gir $(Y, i)$, og PK gir deretter $\\pi$. Den fullstendige algebraiske løsningen står i M8, del C5.</p>`;
  },

  oppgaver() {
    return `<h1>Oppgaver</h1>
      <p>Prøv selv før du åpner løsningen. <span class="tag gen">Generert</span> er laget for plattformen. <span class="tag uio">UiO</span> viser til seminaroppgaver i Canvas, der originaltekst og løsning ligger.</p>
      <p class="note">Vil du ha flere? Under <a href="#trening">Trening</a> får du nye oppgaver med nye tall i det uendelige, for hver modul, rettet automatisk.</p>
      <div class="filters">
        <select data-filter="tmod" aria-label="Modul"><option value="">Alle moduler</option>${MODS.filter(m => m.tasks).map(m => `<option>${m.id}</option>`).join("")}</select>
        <select data-filter="tlev" aria-label="Nivå"><option value="">Alle nivåer</option>${[1, 2, 3].map(l => `<option value="${l}">${LEVEL[l]}</option>`).join("")}</select>
        <select data-filter="tsrc" aria-label="Kilde"><option value="">Alle kilder</option><option value="gen">Generert</option><option value="uio">UiO</option></select>
        <select data-filter="tstat" aria-label="Status"><option value="">Alle</option><option value="open">Ikke løst</option><option value="hard">Merket vanskelig</option></select>
      </div><div id="tlist"></div>`;
  },

  eksamen() {
    const cnt = {};
    EXAMS.forEach(e => e.topics.forEach(t => { const k = t.replace(/\s*\$.*$/, "").trim() || t; cnt[k] = (cnt[k] || 0) + 1; }));
    const top = Object.entries(cnt).filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1]);
    return `<h1>Tidligere eksamener</h1>
      <p>Analyse av de sju ordinære eksamenssettene V23–V26 med sensorveiledninger. Originaloppgavene og sensorveiledningene ligger i <a href="${EXAM_URL}">UiOs eksamensarkiv</a>. Her står bare min kategorisering og mine kommentarer. Utsatte eksamener og eldre sett er ikke analysert ennå.</p>
      <h2>Hva sensor forventer</h2><ul>${EXAM_GENERAL.map(g => `<li>${g}</li>`).join("")}</ul>
      <h2>Temaer som går igjen</h2>
      ${top.map(([k, n]) => bar(k, n / 7)).join("").replace(/(\d+) %<\/span>/g, (m0, p) => `${Math.round(p * 7 / 100)} av 7</span>`)}
      <p class="mute">Andel av de sju settene der temaet forekommer.</p>
      <h2>Oppgavebank</h2>
      <div class="filters">
        <select data-filter="emod" aria-label="Pensumtema"><option value="">Alle temaer</option>${MODS.map(m => `<option value="${m.id}">${m.id} ${m.title}</option>`).join("")}</select>
        <select data-filter="etype" aria-label="Oppgavetype"><option value="">Alle typer</option><option value="kortsvar">Kortsvar</option><option value="modell">Modelloppgave</option><option value="drofting">Drøfting</option></select>
        <select data-filter="emodel" aria-label="Modell"><option value="">Alle modeller</option>${[...new Set(EXAMS.map(e => e.model))].filter(x => x !== "–").map(x => `<option>${x}</option>`).join("")}</select>
        <select data-filter="eyear" aria-label="År"><option value="">Alle år</option>${[...new Set(EXAMS.map(e => e.year))].map(y => `<option>${y}</option>`).join("")}</select>
        <select data-filter="ediff" aria-label="Vanskelighet"><option value="">All vanskelighet</option><option value="1">Lett</option><option value="2">Middels</option><option value="3">Krevende</option></select>
      </div><div id="elist"></div>`;
  },

  repetisjon() {
    const P = priorities(), hard = ALLTASKS.filter(t => S.tasks[t.id] && S.tasks[t.id].hard);
    const wrong = MODS.filter(m => m.quiz && S.quiz[m.id] && S.quiz[m.id].wrong && S.quiz[m.id].wrong.length);
    return `<h1>Repetisjon</h1>
      <p>Rekkefølgen beregnes av eksamensvekten, hvor vanskelig du synes modulen er, hvor lenge siden du repeterte den og resultatet på kunnskapstesten. Moduler du ikke har startet på, står nederst.</p>
      <table class="stack"><thead><tr><th>Modul</th><th>Vanskelighet</th><th>Sist repetert</th><th>Test</th><th>Prioritet</th><th></th></tr></thead><tbody>
      ${[...P.filter(p => p.started), ...P.filter(p => !p.started)].map(p => `<tr>${td("Modul", `<a href="#${p.m.id.toLowerCase()}">${p.m.id} ${p.m.title}</a>${p.started ? "" : ' <span class="tag">ikke startet</span>'}`)}
        ${td("Vanskelighet", `<select data-diff="${p.m.id}" aria-label="Vanskelighet">${["Lett", "Middels", "Vanskelig"].map((s, i) => `<option value="${i + 1}"${p.d === i + 1 ? " selected" : ""}>${s}</option>`).join("")}</select>`)}
        ${td("Sist repetert", p.rev ? dt(p.rev) : "–")}${td("Test", p.m.quiz ? (S.quiz[p.m.id] && S.quiz[p.m.id].best != null ? `${S.quiz[p.m.id].best}/${p.m.quiz.length}` : "ikke tatt") : "–")}
        ${td("Prioritet", p.started ? p.score.toFixed(1) : "–")}${td("", `<button type="button" data-act="reviewed" data-mod="${p.m.id}">Repetert i dag</button>`)}</tr>`).join("")}
      </tbody></table>
      <h2>Oppgaver merket vanskelige</h2>
      ${hard.length ? hard.map(t => `<p><a href="#${t.mod.toLowerCase()}">${t.mod}</a> · ${t.id}</p>`).join("") : '<p class="mute">Ingen ennå. Merk oppgaver som vanskelige under Oppgaver.</p>'}
      <h2>Feil på kunnskapstestene</h2>
      ${wrong.length ? wrong.map(m => `<div class="card" style="margin:8px 0"><a href="#${m.id.toLowerCase()}">${m.id}</a>: ${S.quiz[m.id].wrong.map(i => `<p>${m.quiz[i].q}</p>`).join("")}</div>`).join("") : '<p class="mute">Ingen registrerte feil.</p>'}`;
  },

  trening() {
    const T = drillTotals();
    return `<h1>Trening</h1>
      <p>Tre typer trening, uten tak på antall: <strong>forståelse</strong> (${MODS.reduce((a, m) => a + UQN(m.id), 0)} spørsmål om mekanismer og resonnementer – de du svarer feil på, kommer igjen til du mestrer dem), <strong>begreper</strong> (fra begrepslisten) og <strong>regning</strong> (nye tall hver gang). Hver modul har minst 100 forståelsesspørsmål – <strong>full forståelse av en modul = alle mestret</strong>.</p>
      <div class="filters"><label style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">Et spørsmål er mestret etter
        <select data-mreq aria-label="Krav for mestret"><option value="1"${mreq() === 1 ? " selected" : ""}>1 riktig svar</option><option value="2"${mreq() === 2 ? " selected" : ""}>2 riktige på rad (mer repetisjon)</option></select></label></div>
      <div class="kpis"><div class="card"><p class="big">${T.today}</p><p>løst i dag</p></div><div class="card"><p class="big">${T.n}</p><p>løst totalt</p></div><div class="card"><p class="big">${T.n ? pct(T.ok / T.n) : 0}<small>%</small></p><p>riktige</p></div></div>
      ${drillBox(F.dmod || "M5", true)}
      <h2>Per modul</h2>
      <table class="stack"><thead><tr><th>Modul</th><th>Løst</th><th>Riktige</th><th>I dag</th><th>Beste rekke</th><th>Forståelse mestret</th></tr></thead><tbody>
      ${MODS.map(m => { const d = drillStat(m.id); return `<tr>${td("Modul", `${m.id} ${m.title}`)}${td("Løst", d.n)}${td("Riktige", d.n ? `${d.ok} (${pct(d.ok / d.n)} %)` : "–")}${td("I dag", d.today)}${td("Beste rekke", d.best)}${td("Forståelse mestret", `${uqMastered(m.id)}/${UQN(m.id)}`)}</tr>`; }).join("")}
      </tbody></table>`;
  },

  begreper() {
    const n = allConcepts().length;
    return `<h1>Begreper</h1>
      <p>Alle ${n} begrepene fra modulene samlet. Trykk <strong>☆</strong> for å markere et begrep som viktig, og skriv egne notater under hvert begrep. Bruk <strong>øvemodus</strong> for å skjule forklaringene og teste deg selv. Viktige begreper kan du også trene på under <a href="#trening">Trening</a> (velg «Viktige begreper»).</p>
      <div class="filters">
        <input type="search" data-filter="cq" placeholder="Søk i begreper …" aria-label="Søk">
        <select data-filter="cmod" aria-label="Modul"><option value="">Alle moduler</option>${MODS.map(m => `<option value="${m.id}">${m.id} ${m.title}</option>`).join("")}</select>
        <select data-filter="cknown" aria-label="Status"><option value="">Alle</option><option value="no">Ikke lært ennå</option><option value="yes">Kan</option></select>
        <select data-filter="cstar" aria-label="Viktige"><option value="">Alle begreper</option><option value="1">Bare viktige ★</option><option value="note">Med notat</option><option value="own">Egne begreper</option></select>
        <label class="check" style="border:0;padding:8px 0"><input type="checkbox" data-filter="cquiz"><span>Øvemodus (skjul forklaringer)</span></label>
      </div>
      <details class="card" id="cform" style="margin:0 0 16px"><summary>+ Legg til eget begrep</summary>
        <div style="display:grid;gap:10px;margin-top:10px">
          <label style="display:grid;gap:4px">Begrep<input id="cf-a" maxlength="120" placeholder="For eksempel «Kronekanalen»"></label>
          <label style="display:grid;gap:4px">Forklaring<textarea id="cf-b" class="note-ta" style="min-height:90px" maxlength="2000" placeholder="Forklar med egne ord. Formler kan skrives med $...$, for eksempel $i - \\pi^e$."></textarea></label>
          <label style="display:grid;gap:4px">Modul<select id="cf-m">${MODS.map(m => `<option value="${m.id}">${m.id} ${m.title}</option>`).join("")}</select></label>
          <div class="filters" style="margin:0"><button type="button" class="pri" data-act="caddsave">Legg til</button><button type="button" data-act="ccancel">Avbryt</button></div>
          <p class="mute" id="cf-msg" style="margin:0"></p>
        </div></details>
      <div id="clist"></div>`;
  },

  notater() {
    return `<h1>Notater</h1>
      <p>Ett notatfelt per modul. Det du skriver, lagres automatisk og vises også nederst på modulsiden. Status: <strong class="syncl"></strong>.</p>
      <div class="filters"><button type="button" data-act="copynotes">Kopier alle notater som tekst</button></div><p id="msg" class="mute"></p>
      ${MODS.map(m => `<section class="card" style="margin:14px 0"><h3><a href="#${m.id.toLowerCase()}">${m.id} ${m.title}</a></h3>${noteBox(m.id)}</section>`).join("")}`;
  },

  progresjon() {
    return `<h1>Progresjon</h1>
      <div class="kpis"><div class="card"><p class="big">${pct(pensumProgress())}<small>%</small></p><p>pensum gjennomgått (vektet etter status)</p></div>
      <div class="card"><p class="big">${S.sessions.length}</p><p>læringsøkter logget</p></div>
      <div class="card"><p class="big">${Object.values(S.todo).filter(Boolean).length}<small>/ ${PLAN.weeks.reduce((s, w) => s + w.todo.length, 0)}</small></p><p>punkter i studieplanen</p></div></div>
      <table class="stack"><thead><tr><th>Modul</th><th>Pensumelementer</th><th>Oppgaver løst</th><th>Test (beste)</th><th>Trening</th><th>Samlet</th></tr></thead><tbody>
      ${MODS.map(m => { const its = PENSUM.filter(p => p.mod.includes(m.id)); const done = its.filter(p => (S.items[p.id] || 0) >= 2).length;
        return `<tr>${td("Modul", `<a href="#${m.id.toLowerCase()}">${m.id} ${m.title}</a>`)}${td("Pensumelementer", `${done}/${its.length} gjennomgått`)}
        ${td("Oppgaver løst", m.tasks ? `${m.tasks.filter(t => S.tasks[t.id] && S.tasks[t.id].solved).length}/${m.tasks.length}` : "–")}
        ${td("Test (beste)", m.quiz ? (S.quiz[m.id] && S.quiz[m.id].best != null ? `${S.quiz[m.id].best}/${m.quiz.length}` : "–") : "–")}${td("Trening", `${drillStat(m.id).ok}/${drillStat(m.id).n} riktige · forståelse ${uqMastered(m.id)}/${UQN(m.id)}`)}${td("Samlet", pct(modProgress(m.id)) + " %")}</tr>`; }).join("")}
      </tbody></table>
      <h2>Sikkerhetskopi</h2>
      <p>Når du bruker plattformen på claude.ai, lagres fremdriften på Claude-kontoen din og følger deg mellom enheter. Status: <strong id="sync2"></strong>. Åpner du filene lokalt (for eksempel fra VS Code), lagres de bare i nettleseren. Kopier teksten og lagre den et trygt sted (for eksempel i GitHub-repoet). Lim den inn igjen for å gjenopprette eller flytte til en annen maskin.</p>
      <textarea id="backup" aria-label="Sikkerhetskopi">${esc(JSON.stringify(S))}</textarea>
      <div class="filters"><button type="button" data-act="copy">Kopier</button><button type="button" data-act="import">Gjenopprett fra teksten over</button><button type="button" data-act="reset">Nullstill alt</button></div>
      <p id="msg" class="mute"></p>`;
  }
};

// ---------- Modulside ----------
function modulePage(m) {
  const secs = [
    ["a", "Introduksjon", m.intro], ["mal", "Læringsmål", m.goals && `<ul>${m.goals.map(g => `<li>${g}</li>`).join("")}</ul>`],
    ["kilder", "Kilder", `<table class="stack"><tbody><tr>${td("Type", "<strong>Lærebok</strong>")}${td("Kilde", m.chapters)}</tr><tr>${td("Type", "<strong>Forelesninger</strong>")}${td("Kilde", m.lectures)}</tr><tr>${td("Type", "<strong>Seminarer</strong>")}${td("Kilde", m.seminars)}</tr></tbody></table>`],
    ["begrep", "Begreper", (m.concepts || (S.myc || []).some(c => c.m === m.id)) && `<table class="stack"><thead><tr><th>Begrep</th><th>Forklaring</th></tr></thead><tbody>${allConcepts().filter(c => c.m === m.id).map(c => `<tr>${td("Begrep", `<strong>${c.a}</strong>${c.own ? ' <span class="tag uio">Eget</span>' : ""}${(S.star || {})[c.k] ? ' <span class="tag" style="color:var(--warn);border-color:var(--warn)">★</span>' : ""}${((S.cnote || {})[c.k] || "").trim() ? ' <span class="tag notetag">✎ Notat</span>' : ""}`)}${td("Forklaring", c.b + (((S.cnote || {})[c.k] || "").trim() ? `<p class="mute" style="margin:.4em 0 0"><strong>Mitt notat:</strong> ${esc(S.cnote[c.k])}</p>` : ""))}</tr>`).join("")}</tbody></table><p><a href="#begreper">Legg til egne begreper, marker viktige og skriv notater under Begreper →</a></p>`],
    ["mat", "Matematikk", m.math], ["graf", "Grafer", m.graph], ["utl", "Utledninger", m.derivations],
    ["eks", "Eksempler", m.examples && m.examples.map(e => `<div class="card" style="margin:12px 0"><p style="margin:0"><span class="tag">${e.level}</span></p><h3 style="margin:.4em 0">${e.title}</h3><p>${e.q}</p><details><summary>Vis fullstendig løsning</summary><div>${e.a}</div></details></div>`).join("")],
    ["opp", "Oppgaver", m.tasks && taskList(m.tasks.map(t => Object.assign({ mod: m.id }, t)))],
    ["tren", "Trening", `<p>Forståelsesspørsmål, begreper og regneoppgaver med nye tall, uten tak på antall. Feil kommer igjen til du mestrer dem. Bytt type i menyen.</p>${drillBox(m.id, "kind")}`],
    ["eksamen", "Eksamensrelevans", m.examRel], ["sum", "Oppsummering", m.summary],
    ["test", "Kunnskapstest", m.quiz && quizBlock(m)],
    ["notat", "Mine notater", noteBox(m.id) + '<p class="mute">Lagres automatisk. Alle notatene finner du også under <a href="#notater">Notater</a>.</p>']
  ].filter(s => s[2]);
  const missing = m.status === "full" ? "" : `<p class="note">Denne modulen har foreløpig rammeverk. Matematikk, grafer, utledninger, eksempler${m.tasks ? "" : ", oppgaver"} og kunnskapstest kommer i samme format som M0, M5 og M8.${m.tasks ? " Oppgavene ligger allerede nederst på siden." : ""}</p>`;
  return `<p class="mute"><a href="#modeller">← Alle moduler</a></p>
    <div class="modhead"><div><h1>${m.id} ${m.title}</h1>
      <p><span class="tag${m.status === "full" ? " full" : ""}">${m.status === "full" ? "Fullt innhold" : "Rammeverk"}</span><span class="tag">Eksamensvekt: ${m.weight}</span><span class="tag">${m.chapters}</span></p></div>
      <div class="card">${bar("Din progresjon", modProgress(m.id))}
        <p style="display:flex;gap:8px;flex-wrap:wrap;margin:.6em 0 0"><select data-diff="${m.id}" aria-label="Hvor vanskelig">${["Lett", "Middels", "Vanskelig"].map((s, i) => `<option value="${i + 1}"${(S.diff[m.id] || 2) === i + 1 ? " selected" : ""}>Opplevd: ${s.toLowerCase()}</option>`).join("")}</select>
        <button type="button" data-act="reviewed" data-mod="${m.id}">Repetert i dag</button></p></div></div>
    ${missing}
    <nav class="toc scroll" aria-label="Innhold">${secs.map(s => `<a href="#${m.id.toLowerCase()}" data-jump="s-${s[0]}">${s[1]}</a>`).join("")}</nav>
    ${secs.map(s => `<section class="sec" id="s-${s[0]}"><h2>${s[1]}</h2>${s[2]}</section>`).join("")}`;
}

function taskList(tasks) {
  return tasks.map(t => { const st = S.tasks[t.id] || {};
    return `<div class="card" style="margin:12px 0"><p style="margin:0"><span class="tag ${t.src}">${t.src === "uio" ? "UiO" : "Generert"}</span><span class="tag">${LEVEL[t.level]}</span>${modLink(t.mod)}<span class="tag">${t.id}</span></p>
      <div>${t.q}</div><details><summary>Vis løsningsforslag</summary><div>${t.a}</div></details>
      <p style="display:flex;gap:18px;flex-wrap:wrap;margin:.4em 0 0">
        <label class="check" style="border:0"><input type="checkbox" data-solved="${t.id}"${st.solved ? " checked" : ""}><span>Løst</span></label>
        <label class="check" style="border:0"><input type="checkbox" data-hard="${t.id}"${st.hard ? " checked" : ""}><span>Vanskelig – repeter</span></label></p></div>`; }).join("");
}

function quizBlock(m) {
  const q = S.quiz[m.id] || {}, ans = q.ans || {};
  const n = Object.keys(ans).length, right = Object.entries(ans).filter(([i, o]) => m.quiz[i].c === o).length;
  return `<p>${m.quiz.length} spørsmål: begreper, resonnementer, grafer og beregninger. ${q.best != null ? `Beste resultat: <strong>${q.best}/${m.quiz.length}</strong>.` : ""}</p>
    ${m.quiz.map((x, i) => { const a = ans[i];
      return `<div class="quizq"><p style="margin:0"><span class="tag">${x.type}</span></p><p>${i + 1}. ${x.q}</p><div class="opts">
        ${x.opts.map((o, j) => `<button type="button" data-quiz="${m.id}" data-q="${i}" data-o="${j}" class="${a == null ? "" : j === x.c ? "ok" : j === a ? "bad" : ""}"${a != null ? " disabled" : ""}>${o}</button>`).join("")}</div>
        ${a != null ? `<p class="why"><strong>${a === x.c ? "Riktig." : "Ikke riktig."}</strong> ${x.why}</p>` : ""}</div>`; }).join("")}
    <p><strong>${right}/${n}</strong> riktige av besvarte. <button type="button" data-act="requiz" data-mod="${m.id}">Ta testen på nytt</button></p>`;
}

function noteBox(id) {
  return `<textarea class="note-ta" data-note="${id}" aria-label="Notater for ${id}" placeholder="Skriv notater, spørsmål til seminaret, huskeregler …">${esc((S.notes || {})[id] || "")}</textarea>`;
}

// ---------- Trening ----------
function drillBox(id, chooser) {
  return `<div class="drill card" data-dmod="${id}" data-choose="${chooser === "kind" ? "kind" : chooser ? 1 : ""}"></div>`;
}
function conceptQ(id, starred) {
  const all = allConcepts();
  const cands = starred ? all.filter(c => (S.star || {})[c.k]) : all.filter(c => c.m === id);
  if (starred && !cands.length) return { info: true, title: "Viktige begreper", q: 'Du har ikke markert noen begreper som viktige ennå. Gå til <a href="#begreper">Begreper</a> og trykk ☆ på dem du vil øve ekstra på.' };
  if (!cands.length || (!starred && cands.length < 2)) return null;
  const rnd = () => Math.random() - 0.5;
  const right = cands[Math.floor(Math.random() * cands.length)];
  const pool = [...all.filter(c => c.m === right.m && c.k !== right.k).sort(rnd), ...all.filter(c => c.m !== right.m).sort(rnd)].slice(0, 3);
  const opts = [right, ...pool].sort(rnd);
  const rev = Math.random() < 0.5;
  return { mc: true, ck: right.k, title: (starred ? "★ " : "") + (rev ? "Hvilket begrep?" : "Hva betyr begrepet?") + (((S.cnote || {})[right.k] || "").trim() ? " · ✎ har notat" : ""), q: rev ? `Hvilket begrep passer med forklaringen?<br><em>${right.b}</em>` : `Hva betyr <strong>${right.a}</strong>?`,
    opts: opts.map(o => rev ? `<strong>${o.a}</strong>` : o.b), c: opts.indexOf(right), sol: `<strong>${right.a}</strong>: ${right.b}` + (((S.cnote || {})[right.k] || "").trim() ? `<p class="mute" style="margin:.5em 0 0"><strong>Ditt notat:</strong> ${esc(S.cnote[right.k])}</p>` : "") };
}
// Desimalkomma i LaTeX må skrives {,} for å unngå mellomrom etter kommaet
const mathComma = h => h.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, m => m.replace(/(\d),(\d)/g, "$1{,}$2"));
function makeTask(id, kind) {
  const t = rawTask(id, kind);
  if (t && !t.mc && !t.info) { t.q = mathComma(t.q); t.sol = mathComma(t.sol); }
  return t;
}
let lastUQ = "";
function uqTask(id) {
  const bank = (window.UQ || {})[id] || []; if (!bank.length) return null;
  const st = (S.uq || {})[id] || {};
  // Prioritet: ikke sett → feil sist → riktig én gang → mestret (eldste først)
  const rank = i => { const x = st[i]; if (!x) return 0; if (!x.s) return 1; if (x.s < mreq()) return 2; return 3; };
  const idx = bank.map((_, i) => i).filter(i => id + "-u" + i !== lastUQ);
  const best = Math.min(...idx.map(rank));
  let pool = idx.filter(i => rank(i) === best);
  if (best === 3) { pool.sort((a, b) => (st[a].t || 0) - (st[b].t || 0)); pool = pool.slice(0, Math.max(3, Math.ceil(pool.length / 4))); }
  const i = pool[Math.floor(Math.random() * pool.length)];
  lastUQ = id + "-u" + i;
  const [q, opts, why] = bank[i];
  const order = opts.map((_, k) => k).sort(() => Math.random() - 0.5);
  const x = st[i], label = !x ? "Nytt" : !x.s ? "Repeter – feil sist" : x.s < mreq() ? "Én gang riktig" : "Mestret – repetisjon";
  return { mc: true, uq: i, title: label, q, opts: order.map(k => opts[k]), c: order.indexOf(0), sol: why };
}
function rawTask(id, kind) {
  const gens = (window.DRILL && DRILL[id]) || [];
  if (kind === "forstaelse") return uqTask(id) || conceptQ(id);
  if (kind === "begrep") return conceptQ(id) || uqTask(id);
  if (kind === "viktige") return conceptQ(id, true);
  if (kind === "regning") return gens.length ? gens[Math.floor(Math.random() * gens.length)]() : (uqTask(id) || conceptQ(id));
  const r = Math.random();
  if (gens.length && r < 0.4) return gens[Math.floor(Math.random() * gens.length)]();
  if (r < 0.8) { const u = uqTask(id); if (u) return u; }
  return conceptQ(id) || uqTask(id) || (gens.length ? gens[0]() : null);
}
function logUQ(id, i, ok) {
  S.uq = S.uq || {}; const m = S.uq[id] = S.uq[id] || {}; const x = m[i] = m[i] || { n: 0, s: 0 };
  x.n++; x.s = ok ? (x.s || 0) + 1 : 0; x.t = Date.now();
}
const parseNum = v => { const x = String(v).trim().replace(/\s/g, "").replace(/[−–]/g, "-").replace(",", ".").replace(/%$/, ""); return x === "" ? NaN : Number(x); };
const okNum = (v, fd) => { const tol = fd.tol != null ? fd.tol : Math.max(0.011, 0.01 * Math.abs(fd.ans)); return Math.abs(v - fd.ans) <= tol + 1e-9; };
function logDrill(id, ok) {
  S.drill = S.drill || {}; const d = S.drill[id] = S.drill[id] || { n: 0, ok: 0, streak: 0, best: 0, days: {} };
  d.n++; if (ok) { d.ok++; d.streak++; d.best = Math.max(d.best, d.streak); } else d.streak = 0;
  d.days = d.days || {}; const t = todayStr(); d.days[t] = (d.days[t] || 0) + 1;
  const keys = Object.keys(d.days).sort(); while (keys.length > 120) delete d.days[keys.shift()];
  save();
}
function mountDrills(root) {
  root.querySelectorAll(".drill").forEach(el => {
    if (el.dataset.mounted) return; el.dataset.mounted = "1";
    let id = el.dataset.dmod, kind = F.dkind || "", task = null, done = false;
    const stat = () => { const d = drillStat(id); return `I dag: <b>${d.today}</b> · Totalt: <b>${d.n}</b>${d.n ? ` (${pct(d.ok / d.n)} % riktige)` : ""} · Riktige på rad: <b>${d.streak}</b>${UQN(id) ? ` · Forståelse mestret: <b>${uqMastered(id)}/${UQN(id)}</b> (sett ${uqSeen(id)})` : ""}`; };
    function draw() {
      task = makeTask(id, kind); done = false;
      if (!task) { el.innerHTML = '<p class="mute">Ingen treningsoppgaver for denne modulen ennå.</p>'; return; }
      const head = el.dataset.choose ? `<div class="filters" style="margin-top:0">${el.dataset.choose === "1" ? `<select data-dsel="mod" aria-label="Modul">${MODS.map(m => `<option value="${m.id}"${m.id === id ? " selected" : ""}>${m.id} ${m.title}</option>`).join("")}</select>` : ""}
        <select data-dsel="kind" aria-label="Type"><option value="">Blandet</option><option value="forstaelse"${kind === "forstaelse" ? " selected" : ""}>Forståelse</option><option value="begrep"${kind === "begrep" ? " selected" : ""}>Begreper</option><option value="viktige"${kind === "viktige" ? " selected" : ""}>Viktige begreper ★ (alle moduler)</option><option value="regning"${kind === "regning" ? " selected" : ""}>Regning</option></select></div>` : "";
      if (task.info) { el.innerHTML = `${head}<p>${task.q}</p>`; return; }
      el.innerHTML = `${head}<p class="readout" style="margin-top:0">${stat()}</p>
        <p style="margin:.2em 0"><span class="tag">${task.title}</span><span class="tag ${task.mc ? "" : "gen"}">${task.uq != null ? "Forståelse" : task.mc ? "Begrep" : "Regning"}</span></p>
        <div class="dq">${task.q}</div>
        ${task.mc ? `<div class="opts">${task.opts.map((o, j) => `<button type="button" data-dopt="${j}">${o}</button>`).join("")}</div>`
          : `<div class="dfields">${task.fields.map((fd, j) => `<label>${fd.label}<input inputmode="decimal" autocomplete="off" data-dfield="${j}"><span class="dres" data-dres="${j}"></span></label>`).join("")}</div>
             <p class="mute" style="font-size:14px">Bruk komma eller punktum. Svar med minst to desimaler der det trengs.</p>
             <div class="filters"><button type="button" class="pri" data-dact="check">Sjekk svar</button><button type="button" data-dact="next">Ny oppgave</button></div>`}
        <div class="dsol"></div>`;
      renderMath(el);
    }
    function finish(ok) {
      if (!done) { done = true; logDrill(id, ok); }
      el.querySelector(".readout").innerHTML = stat();
      const sol = el.querySelector(".dsol");
      sol.innerHTML = `<p class="why"><strong>${ok ? "Riktig!" : "Ikke helt."}</strong></p><div class="ans">${task.sol}</div><div class="filters"><button type="button" class="pri" data-dact="next">Neste oppgave →</button></div>`;
      renderMath(sol);
      const nb = sol.querySelector("[data-dact=next]"); if (nb) nb.focus();
    }
    function check() {
      if (done) return;
      let all = true;
      task.fields.forEach((fd, j) => {
        const inp = el.querySelector(`[data-dfield="${j}"]`), v = parseNum(inp.value), ok = !isNaN(v) && okNum(v, fd), r = el.querySelector(`[data-dres="${j}"]`);
        if (!ok) all = false;
        r.textContent = isNaN(v) ? "✗ mangler tall" : ok ? "✓" : `✗ fasit ${(Math.round(fd.ans * 100) / 100).toLocaleString("nb-NO")}`;
        r.className = "dres " + (ok ? "ok" : "bad");
      });
      el.querySelectorAll("[data-dfield]").forEach(i => i.disabled = true);
      finish(all);
    }
    el.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.dact === "check") check();
      else if (b.dataset.dact === "next") { draw(); const f0 = el.querySelector("[data-dfield]"); if (f0) f0.focus(); }
      else if (b.dataset.dopt != null && task && task.mc && !done) {
        const j = +b.dataset.dopt; el.querySelectorAll("[data-dopt]").forEach((x, k) => { x.disabled = true; if (k === task.c) x.classList.add("ok"); else if (k === j) x.classList.add("bad"); });
        if (task.uq != null) logUQ(id, task.uq, j === task.c);
        finish(j === task.c);
      }
    });
    el.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset.dfield != null) { e.preventDefault(); check(); } });
    el.addEventListener("change", e => {
      const d = e.target.dataset.dsel; if (!d) return;
      if (d === "mod") { id = e.target.value; F.dmod = id; } else { kind = e.target.value; F.dkind = kind; }
      draw();
    });
    draw();
  });
}

// ---------- Lister med filter ----------
const F = {};
function fillLists() {
  const pl = $("#plist");
  if (pl) {
    const rows = PENSUM.filter(p => (!F.kind || KINDS[p.kind] === F.kind) && (!F.src || p.src === F.src) && (!F.mod || p.mod.includes(F.mod)) && (!F.found || p.found === F.found));
    pl.innerHTML = `<div class="scroll"><table class="stack"><thead><tr><th>Ressurs</th><th>Kilde</th><th>Type</th><th>Modul</th><th>Kildestatus</th><th>Min status</th></tr></thead><tbody>
      ${rows.map(p => `<tr>${td("Ressurs", p.title)}${td("Kilde", SRC[p.src])}${td("Type", KINDS[p.kind])}${td("Modul", p.mod.map(modLink).join("") || "–")}${td("Kildestatus", `<span class="tag${p.found === "mangler" ? " mangler" : ""}">${p.found}</span>`)}${td("Min status", statusSel(p.id))}</tr>`).join("")}
      </tbody></table></div><p class="mute">${rows.length} av ${PENSUM.length} elementer.</p>`;
    const chap = PENSUM.filter(p => p.kind === "kap" || p.kind === "matte"), lec = PENSUM.filter(p => p.kind === "fore");
    const cnt = s => PENSUM.filter(p => p.found === s).length;
    $("#pctl").innerHTML = `<table class="stack"><thead><tr><th>Kontroll</th><th>Resultat</th></tr></thead><tbody>
      <tr>${td("Kontroll", "Alle pensumkapitler koblet til minst én modul")}${td("Resultat", chap.every(p => p.mod.length) ? `✓ ${chap.length}/${chap.length}` : "✗")}</tr>
      <tr>${td("Kontroll", "Alle forelesninger koblet til minst én modul")}${td("Resultat", lec.every(p => p.mod.length) ? `✓ ${lec.length}/${lec.length}` : "✗")}</tr>
      <tr>${td("Kontroll", "Alle moduler har minst én pensumkilde")}${td("Resultat", MODS.every(m => PENSUM.some(p => p.mod.includes(m.id))) ? `✓ ${MODS.length}/${MODS.length}` : "✗")}</tr>
      <tr>${td("Kontroll", "Kildestatus")}${td("Resultat", `${cnt("integrert")} integrert · ${cnt("gjennomgått")} gjennomgått · ${cnt("funnet")} funnet · <strong>${cnt("mangler")} mangler</strong>`)}</tr>
      <tr>${td("Kontroll", "Ikke pensum")}${td("Resultat", "Holden kap. 15, 16, 17, 19 og vedlegget til kap. 14")}</tr></tbody></table>`;
    renderMath(pl);
  }
  const cl = $("#clist");
  if (cl) {
    const q = (F.cq || "").toLowerCase();
    const rows = allConcepts().map(c => Object.assign(c, { m: MODULES[c.m] }))
      .filter(r => (!F.cmod || r.m.id === F.cmod) && (!q || (r.a + " " + r.b).toLowerCase().includes(q)) &&
        (!F.cknown || (F.cknown === "yes" ? S.known[r.k] : !S.known[r.k])) &&
        (!F.cstar || (F.cstar === "note" ? ((S.cnote || {})[r.k] || "").trim() : F.cstar === "own" ? r.own : (S.star || {})[r.k])));
    cl.innerHTML = rows.length ? rows.map(r => { const note = (S.cnote || {})[r.k] || "", st = (S.star || {})[r.k];
      return `<div class="card cterm" style="margin:10px 0">
        <div class="chead"><button type="button" class="star${st ? " on" : ""}" data-star="${r.k}" aria-pressed="${st ? "true" : "false"}" aria-label="Marker som viktig">${st ? "★" : "☆"}</button>
          <strong class="cname">${r.a}</strong><span class="tag notetag" data-nt="${r.k}"${note.trim() ? "" : " hidden"}>✎ Notat</span>${modLink(r.m.id)}${r.own ? `<span class="tag uio">Eget</span><button type="button" class="mini" data-cedit="${r.own}">Rediger</button><button type="button" class="mini" data-cdel="${r.own}">Slett</button>` : ""}
          <label class="check" style="border:0;padding:0;margin-left:auto"><input type="checkbox" data-known="${r.k}"${S.known[r.k] ? " checked" : ""}><span>Kan</span></label></div>
        <div class="cdef">${F.cquiz ? `<details style="margin:6px 0;padding:6px 10px"><summary>Vis forklaring</summary>${r.b}</details>` : r.b}</div>
        <details class="cnote"${note ? " open" : ""} style="margin:8px 0 0;padding:6px 10px"><summary data-ns="${r.k}">${note.trim() ? "Mitt notat" : "Legg til notat"}</summary>
          <textarea class="note-ta" style="min-height:90px" data-cnote="${r.k}" aria-label="Notat til ${esc(r.a.replace(/\$/g, ""))}" placeholder="Egne ord, eksempel, huskeregel …">${esc(note)}</textarea></details></div>`; }).join("") +
      `<p class="mute">${rows.length} begreper · ${Object.values(S.known).filter(Boolean).length} lært · ${Object.values(S.star || {}).filter(Boolean).length} viktige · ${Object.values(S.cnote || {}).filter(x => x && x.trim()).length} med notat.</p>` : '<p class="mute">Ingen begreper passer filteret.</p>';
    renderMath(cl);
  }
  const tl = $("#tlist");
  if (tl) {
    const rows = ALLTASKS.filter(t => (!F.tmod || t.mod === F.tmod) && (!F.tlev || String(t.level) === F.tlev) && (!F.tsrc || t.src === F.tsrc) &&
      (!F.tstat || (F.tstat === "open" ? !(S.tasks[t.id] && S.tasks[t.id].solved) : S.tasks[t.id] && S.tasks[t.id].hard)));
    tl.innerHTML = (rows.length ? taskList(rows) : '<p class="mute">Ingen oppgaver passer filteret.</p>') + `<p class="mute">${rows.length} oppgaver. Flere kommer når modulene bygges ut.</p>`;
    renderMath(tl);
  }
  const el = $("#elist");
  if (el) {
    const rows = EXAMS.filter(e => (!F.emod || e.mods.includes(F.emod)) && (!F.etype || e.type === F.etype) && (!F.emodel || e.model === F.emodel) && (!F.eyear || e.year === F.eyear) && (!F.ediff || String(e.diff) === F.ediff));
    el.innerHTML = rows.map(e => `<div class="card" style="margin:12px 0"><p style="margin:0"><span class="tag full">${e.year}</span><span class="tag">${e.part}</span><span class="tag">${["", "Lett", "Middels", "Krevende"][e.diff]}</span>${e.model !== "–" ? `<span class="tag">${e.model}</span>` : ""}${e.mods.map(modLink).join("")}</p>
      <p><strong>Tester:</strong> ${e.topics.join(" · ")}</p><p class="mute"><strong>Ferdigheter:</strong> ${e.skills.join(" · ")}</p>
      ${e.note ? `<p class="note">${e.note}</p>` : ""}<p><a href="${EXAM_URL}">Originaloppgave og sensorveiledning (UiO)</a></p></div>`).join("") || '<p class="mute">Ingen oppgaver passer filteret.</p>';
    renderMath(el);
  }
}

// ================= Ruting =================
function render() {
  const h = (location.hash || "#dashboard").slice(1);
  const v = $("#view");
  const mod = MODULES[h.toUpperCase()];
  v.innerHTML = PAGES[h] ? PAGES[h]() : mod ? modulePage(mod) : PAGES.dashboard();
  $("#nav").classList.remove("open");
  document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + h || !!(mod && a.getAttribute("href") === "#modeller")));
  Object.keys(F).forEach(k => { const s = v.querySelector(`[data-filter="${k}"]`); if (s) { if (s.type === "checkbox") s.checked = !!F[k]; else s.value = F[k]; } });
  fillLists();
  WIDGETS.mount(v);
  mountDrills(v);
  renderMath(v);
  const left = days(todayStr(), PLAN.examDate);
  setSync(sync.status);
  $("#countdown").innerHTML = left > 0 ? `<b>${left}</b> dager til eksamen <span class="cd-long">· fre. 28. mai kl. 09</span>` : left === 0 ? "Eksamen i dag – lykke til!" : "Eksamen er over";
}
function rerender(keepScroll) { const y = scrollY; render(); if (keepScroll) scrollTo(0, y); }
let lastHash = location.hash;
addEventListener("hashchange", () => { if (location.hash !== lastHash) { lastHash = location.hash; render(); scrollTo(0, 0); } });

// ================= Hendelser =================
const V = $("#view");
function planCounts() {
  PLAN.weeks.forEach(w => { const e = document.querySelector(`[data-wc="${w.id}"]`); if (e) e.textContent = `${w.todo.filter(t => S.todo[t.id]).length}/${w.todo.length}`; });
  PLAN.phases.forEach(ph => { const ts = PLAN.weeks.filter(w => w.phase === ph.id).flatMap(w => w.todo), d = ts.filter(t => S.todo[t.id]).length;
    const c = document.querySelector(`[data-pc="${ph.id}"]`), f = document.querySelector(`[data-pf="${ph.id}"]`);
    if (c) c.textContent = `${d}/${ts.length}`; if (f) f.style.width = (ts.length ? pct(d / ts.length) : 0) + "%"; });
}
V.addEventListener("change", e => {
  const t = e.target, d = t.dataset;
  if (d.todo) { S.todo[d.todo] = t.checked; t.closest(".check").classList.toggle("done", t.checked); planCounts(); }
  else if (d.items) S.items[d.items] = +t.value;
  else if (d.solved) { S.tasks[d.solved] = Object.assign({}, S.tasks[d.solved], { solved: t.checked }); }
  else if (d.hard) { S.tasks[d.hard] = Object.assign({}, S.tasks[d.hard], { hard: t.checked }); }
  else if (d.diff) { S.diff[d.diff] = +t.value; save(); if (location.hash === "#repetisjon") rerender(true); return; }
  else if (d.known) { S.known[d.known] = t.checked; }
  else if (t.hasAttribute("data-mreq")) { S.mreq = +t.value; save(); rerender(true); return; }
  else if (d.filter) { F[d.filter] = t.type === "checkbox" ? (t.checked ? "1" : "") : t.value; fillLists(); return; }
  else return;
  save();
});
let noteTimer = 0;
V.addEventListener("input", e => {
  const t = e.target, d = t.dataset;
  if (d.note) { S.notes = S.notes || {}; S.notes[d.note] = t.value; clearTimeout(noteTimer); noteTimer = setTimeout(save, 500); }
  else if (d.cnote) {
    S.cnote = S.cnote || {}; S.cnote[d.cnote] = t.value; clearTimeout(noteTimer); noteTimer = setTimeout(save, 500);
    const has = !!t.value.trim();
    document.querySelectorAll(`[data-nt="${d.cnote}"]`).forEach(x => x.hidden = !has);
    document.querySelectorAll(`[data-ns="${d.cnote}"]`).forEach(x => x.textContent = has ? "Mitt notat" : "Legg til notat");
  }
  else if (d.filter === "cq") { F.cq = t.value; fillLists(); }
});
V.addEventListener("click", e => {
  const j = e.target.closest("[data-jump]");
  if (j) { e.preventDefault(); const s = document.getElementById(j.dataset.jump); if (s) s.scrollIntoView({ behavior: "smooth" }); return; }
  const b = e.target.closest("button"); if (!b) return;
  const d = b.dataset;
  if (d.act === "caddsave" || d.act === "ccancel" || d.cedit || d.cdel) {
    const fa = $("#cf-a"), fb = $("#cf-b"), fm = $("#cf-m"), msg = $("#cf-msg"), form = $("#cform"), btn = document.querySelector("[data-act=caddsave]");
    S.myc = S.myc || [];
    if (d.act === "ccancel") { fa.value = fb.value = ""; btn.textContent = "Legg til"; delete btn.dataset.editing; msg.textContent = ""; form.open = false; return; }
    if (d.cdel) {
      if (b.dataset.confirm) { S.myc = S.myc.filter(c => c.id !== d.cdel); ["star", "cnote", "known"].forEach(k => { if (S[k]) delete S[k]["U#" + d.cdel]; }); save(); fillLists(); }
      else { b.dataset.confirm = "1"; b.textContent = "Trykk igjen for å slette"; }
      return;
    }
    if (d.cedit) { const c = S.myc.find(x => x.id === d.cedit); if (!c) return; fa.value = c.a; fb.value = c.b; fm.value = c.m; btn.textContent = "Lagre endring"; btn.dataset.editing = c.id; form.open = true; form.scrollIntoView({ behavior: "smooth", block: "start" }); fa.focus(); return; }
    const a = fa.value.trim(), bb = fb.value.trim();
    if (!a || !bb) { msg.textContent = "Skriv både begrep og forklaring."; return; }
    if (btn.dataset.editing) { const c = S.myc.find(x => x.id === btn.dataset.editing); if (c) { c.a = a; c.b = bb; c.m = fm.value; } msg.textContent = "Endringen er lagret."; delete btn.dataset.editing; btn.textContent = "Legg til"; }
    else { S.myc.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), m: fm.value, a, b: bb, t: Date.now() }); msg.textContent = `«${a}» er lagt til i ${fm.value}.`; }
    fa.value = fb.value = ""; save(); fillLists(); fa.focus(); return;
  }
  if (d.star) { S.star = S.star || {}; S.star[d.star] = !S.star[d.star]; b.textContent = S.star[d.star] ? "★" : "☆"; b.classList.toggle("on", S.star[d.star]); b.setAttribute("aria-pressed", S.star[d.star] ? "true" : "false"); save(); if (F.cstar === "1") fillLists(); return; }
  if (d.quiz) {
    const m = MODULES[d.quiz], q = S.quiz[d.quiz] = S.quiz[d.quiz] || {}; q.ans = q.ans || {};
    if (q.ans[d.q] != null) return;
    q.ans[d.q] = +d.o;
    if (Object.keys(q.ans).length === m.quiz.length) {
      const right = m.quiz.filter((x, i) => q.ans[i] === x.c).length;
      q.best = Math.max(q.best || 0, right); q.last = right;
      q.wrong = m.quiz.map((x, i) => q.ans[i] === x.c ? -1 : i).filter(i => i >= 0);
    }
    save(); const box = b.closest("section"); box.innerHTML = `<h2>Kunnskapstest</h2>${quizBlock(m)}`; renderMath(box); return;
  }
  if (d.act === "requiz") { const q = S.quiz[d.mod]; if (q) q.ans = {}; save(); const box = b.closest("section"); box.innerHTML = `<h2>Kunnskapstest</h2>${quizBlock(MODULES[d.mod])}`; renderMath(box); return; }
  if (d.act === "session") { S.sessions.push(todayStr()); save(); rerender(true); return; }
  if (d.act === "reviewed") { S.reviewed[d.mod] = todayStr(); save(); b.textContent = "✓ Registrert"; if (location.hash === "#repetisjon") rerender(true); return; }
  if (d.act === "copy") { const ta = $("#backup"); ta.select(); (navigator.clipboard ? navigator.clipboard.writeText(ta.value) : Promise.reject()).then(() => $("#msg").textContent = "Kopiert.", () => $("#msg").textContent = "Marker teksten og kopier manuelt (Ctrl/Cmd + C)."); return; }
  if (d.act === "copynotes") {
    const txt = MODS.filter(m => (S.notes || {})[m.id]).map(m => `## ${m.id} ${m.title}\n\n${S.notes[m.id]}\n`).join("\n") || "(ingen notater ennå)";
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => $("#msg").textContent = "Kopiert.", () => $("#msg").textContent = "Kopiering ble blokkert av nettleseren.");
    return;
  }
  if (d.act === "import") {
    try { const o = JSON.parse($("#backup").value); if (!o || typeof o !== "object" || o.v !== 1) throw 0;
      const n = blank(); ["todo", "items", "tasks", "quiz", "diff", "reviewed", "notes", "known", "drill", "uq", "star", "cnote"].forEach(k => { if (o[k] && typeof o[k] === "object") n[k] = o[k]; }); if (Array.isArray(o.sessions)) n.sessions = o.sessions.filter(x => typeof x === "string"); if (Array.isArray(o.myc)) n.myc = o.myc.filter(x => x && typeof x.a === "string" && typeof x.b === "string" && typeof x.id === "string");
      S = n; save(); rerender(); $("#msg").textContent = "Gjenopprettet.";
    } catch (err) { $("#msg").textContent = "Teksten er ikke en gyldig sikkerhetskopi."; }
    return;
  }
  if (d.act === "reset") {
    if (b.dataset.confirm) { S = blank(); save(); rerender(); $("#msg").textContent = "Alt er nullstilt."; }
    else { b.dataset.confirm = "1"; b.textContent = "Trykk igjen for å bekrefte"; }
  }
});

// På GitHub Pages (Studielogg): lenke tilbake til hovedsiden
{
  const gh = /github\.io$/.test(location.hostname), a = $("#homeLink");
  if (a) { if (gh) a.href = "../studier.html"; else { a.target = "_blank"; a.rel = "noopener"; } }
  $("#menuBtn").addEventListener("click", () => $("#nav").classList.toggle("open"));
}
render();
setSync("local");
connect();
}
