{
// ================= Lagring =================
const KEY = "econ1310-v1";
const blank = () => ({ v: 1, todo: {}, items: {}, tasks: {}, quiz: {}, qzt: {}, qst: {}, qok: {}, inl: {}, secLvl: {}, bank: {}, bmerk: {}, bsen: {}, bnot: {}, sessions: [], diff: {}, reviewed: {}, notes: {}, known: {}, drill: {}, uq: {}, star: {}, cnote: {}, myc: [] });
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
  if (qzPool(id).length) parts.push(qzFrac(id));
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
    const q = qzFrac(m.id);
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
    const quizzes = Object.keys(S.qzt || {}).filter(k => S.qzt[k].attempts).length;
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
        <select data-filter="tsort" aria-label="Sortering"><option value="">Standard rekkefølge</option><option value="up">Lett → vanskelig</option><option value="down">Vanskelig → lett</option></select>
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
    const wrong = MODS.map(m => ({ m, n: qzStats(m.id).wrongLast })).filter(x => x.n);
    return `<h1>Repetisjon</h1>
      <p>Rekkefølgen beregnes av eksamensvekten, hvor vanskelig du synes modulen er, hvor lenge siden du repeterte den og resultatet på kunnskapstesten. Moduler du ikke har startet på, står nederst.</p>
      <table class="stack"><thead><tr><th>Modul</th><th>Vanskelighet</th><th>Sist repetert</th><th>Test</th><th>Prioritet</th><th></th></tr></thead><tbody>
      ${[...P.filter(p => p.started), ...P.filter(p => !p.started)].map(p => `<tr>${td("Modul", `<a href="#${p.m.id.toLowerCase()}">${p.m.id} ${p.m.title}</a>${p.started ? "" : ' <span class="tag">ikke startet</span>'}`)}
        ${td("Vanskelighet", `<select data-diff="${p.m.id}" aria-label="Vanskelighet">${["Lett", "Middels", "Vanskelig"].map((s, i) => `<option value="${i + 1}"${p.d === i + 1 ? " selected" : ""}>${s}</option>`).join("")}</select>`)}
        ${td("Sist repetert", p.rev ? dt(p.rev) : "–")}${td("Test", qzBestTxt(p.m.id) || "ikke tatt")}
        ${td("Prioritet", p.started ? p.score.toFixed(1) : "–")}${td("", `<button type="button" data-act="reviewed" data-mod="${p.m.id}">Repetert i dag</button>`)}</tr>`).join("")}
      </tbody></table>
      <h2>Oppgaver merket vanskelige</h2>
      ${hard.length ? hard.map(t => `<p><a href="#${t.mod.toLowerCase()}">${t.mod}</a> · ${t.id}</p>`).join("") : '<p class="mute">Ingen ennå. Merk oppgaver som vanskelige under Oppgaver.</p>'}
      <h2>Feil på kunnskapstestene</h2>
      ${wrong.length ? `<ul>${wrong.map(x => `<li><a href="#${x.m.id.toLowerCase()}" data-jump="s-test">${x.m.id} ${x.m.title}</a>: ${x.n} spørsmål sto som feil sist – bruk «Øv på feil» i kunnskapstesten.</li>`).join("")}</ul>` : '<p class="mute">Ingen registrerte feil.</p>'}`;
  },

  quiz() {
    const all = qzStats("ALL");
    return `<h1>Kunnskapstest</h1>
      <p class="lead">${all.n} flervalgsspørsmål fordelt på ${MODS.length} moduler, med forklaring etter hvert svar. Ta en test i én modul, eller en blandet quiz på tvers av hele pensum. Du har sett ${all.seen} av dem, og ${all.wrongLast} sto som feil sist.</p>
      <h2>Blandet quiz</h2>
      <div class="qz" data-qz="ALL">${qzHTML("ALL")}</div>
      <h2>Per modul</h2>
      <table class="stack"><thead><tr><th>Modul</th><th>Spørsmål</th><th>Sett</th><th>Feil sist</th><th>Beste test</th><th></th></tr></thead><tbody>
      ${MODS.filter(m => qzPool(m.id).length).map(m => { const q = qzStats(m.id); return `<tr>${td("Modul", `${m.id} ${m.title}`)}${td("Spørsmål", q.n)}${td("Sett", `${q.seen}/${q.n}`)}${td("Feil sist", q.wrongLast)}${td("Beste test", qzBestTxt(m.id) || "–")}${td("", `<a href="#${m.id.toLowerCase()}" data-jump="s-test">Gå til testen →</a>`)}</tr>`; }).join("")}
      </tbody></table>`;
  },
  trening() {
    const T = drillTotals();
    return `<h1>Trening</h1>
      <p>Tre typer trening: <strong>forståelse</strong> (${MODS.reduce((a, m) => a + UQN(m.id), 0)} spørsmål om mekanismer og resonnementer – de du svarer feil på, kommer igjen til du mestrer dem), <strong>begreper</strong> (fra begrepslisten) og <strong>regning</strong> (${MODS.reduce((a, m) => a + genInfo(m.id).length, 0)} oppgavetyper med nye tall hver gang). Alt er merket <span class="tag lv1">Lett</span> <span class="tag lv2">Middels</span> eller <span class="tag lv3">Vanskelig</span>, og hvert svar følges av en utfyllende forklaring.</p>
      <div class="filters"><label style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">Et spørsmål er mestret etter
        <select data-mreq aria-label="Krav for mestret"><option value="1"${mreq() === 1 ? " selected" : ""}>1 riktig svar</option><option value="2"${mreq() === 2 ? " selected" : ""}>2 riktige på rad (mer repetisjon)</option></select></label></div>
      <div class="kpis"><div class="card"><p class="big">${T.today}</p><p>løst i dag</p></div><div class="card"><p class="big">${T.n}</p><p>løst totalt</p></div><div class="card"><p class="big">${T.n ? pct(T.ok / T.n) : 0}<small>%</small></p><p>riktige</p></div></div>
      ${setBox("TOP")}
      <h2>Fri trening</h2>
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
        ${td("Test (beste)", qzBestTxt(m.id) || "–")}${td("Trening", `${drillStat(m.id).ok}/${drillStat(m.id).n} riktige · forståelse ${uqMastered(m.id)}/${UQN(m.id)}`)}${td("Samlet", pct(modProgress(m.id)) + " %")}</tr>`; }).join("")}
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
    ["tren", "Trening", `<p>Forståelsesspørsmål, begreper og regneoppgaver med nye tall, uten tak på antall. Feil kommer igjen til du mestrer dem. Velg type og vanskelighetsgrad i menyene. Etter hvert svar får du en utfyllende forklaring.</p>${setBox(m.id)}<h3>Fri trening</h3>${drillBox(m.id, "kind")}`],
    ["eksamen", "Eksamensrelevans", m.examRel], ["sum", "Oppsummering", m.summary],
    ["test", "Kunnskapstest", qzPool(m.id).length && `<div class="qz" data-qz="${m.id}">${qzHTML(m.id)}</div>`],
    ["notat", "Mine notater", noteBox(m.id) + '<p class="mute">Lagres automatisk. Alle notatene finner du også under <a href="#notater">Notater</a>.</p>']
  ].filter(s => s[2]);
  const missing = m.status === "full" ? "" : `<p class="note">Denne modulen har foreløpig rammeverk. Matematikk, grafer, utledninger, eksempler${m.tasks ? "" : ", oppgaver"} og kunnskapstest kommer i samme format som M0, M5 og M8.${m.tasks ? " Oppgavene ligger allerede nederst på siden." : ""}</p>`;
  return `<p class="mute"><a href="#modeller">← Alle moduler</a></p>
    <div class="modhead"><div><h1>${m.id} ${m.title}</h1>
      <p><span class="tag${m.status === "full" ? " full" : ""}">${m.status === "full" ? "Fullt innhold" : "Rammeverk"}</span><span class="tag">Eksamensvekt: ${m.weight}</span><span class="tag">${m.chapters}</span></p></div>
      <div class="card">${bar("Din progresjon", modProgress(m.id))}
        <p style="display:flex;gap:8px;flex-wrap:wrap;margin:.6em 0 0"><select data-diff="${m.id}" aria-label="Hvor vanskelig">${["Lett", "Middels", "Vanskelig"].map((s, i) => `<option value="${i + 1}"${(S.diff[m.id] || 2) === i + 1 ? " selected" : ""}>Opplevd: ${s.toLowerCase()}</option>`).join("")}</select>
        <button type="button" data-act="reviewed" data-mod="${m.id}">Repetert i dag</button></p>${DEEPD()[m.id] ? `<p style="margin:.6em 0 0"><a href="#g-${m.id.toLowerCase()}">Grundig gjennomgang med oppgaver underveis →</a></p>` : ""}</div></div>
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

// ---------- Kunnskapstest (samme oppsett som STK2100) ----------
// Spørsmålsbank per modul: forståelsesspørsmålene (UQ) og modulens egne testspørsmål. Ref: "M5|u:12" / "M5|q:3".
const qzHash = t => { let h = 7; for (const c of t) h = (h * 31 + c.charCodeAt(0)) % 1000003; return h; };
const qzRot = (q, opts, a) => { const n = opts.length, r = qzHash(q) % n; return { opts: opts.slice(r).concat(opts.slice(0, r)), a: (a - r + n) % n }; };
const qzCache = {};
function qzPool(id) {
  if (id === "ALL") return MODS.flatMap(m => qzPool(m.id));
  if (qzCache[id]) return qzCache[id];
  const out = [];
  ((window.UQ || {})[id] || []).forEach(([q, opts, why], i) => { const r = qzRot(q, opts, 0), x = uqX(id, i) || [];
    out.push({ ref: `${id}|u:${i}`, mid: id, q, opts: r.opts, a: r.a, why, exp: x[1] || "", lv: x[0] || 2 }); });
  ((MODULES[id] || {}).quiz || []).forEach((x, i) => { const r = qzRot(x.q, x.opts, x.c);
    out.push({ ref: `${id}|q:${i}`, mid: id, q: x.q, opts: r.opts, a: r.a, why: x.why, exp: "", lv: 2 }); });
  return (qzCache[id] = out);
}
const qzItem = ref => qzPool(ref.split("|")[0]).find(x => x.ref === ref);
function qzSeen(ref) { // { seen, last: 1 riktig / 0 feil }
  const [mid, k] = ref.split("|"), [t, i] = k.split(":");
  if (t === "u") { const x = ((S.uq || {})[mid] || {})[i]; return x ? { seen: 1, last: x.s ? 1 : 0 } : null; }
  const x = (S.qst || {})[ref]; return x ? { seen: 1, last: x.last } : null;
}
function qzStats(id) {
  const pool = qzPool(id); let seen = 0, okOnce = 0, wrongLast = 0;
  pool.forEach(x => { const r = qzSeen(x.ref); if (r) { seen++; if (r.last || (S.qok || {})[x.ref]) okOnce++; if (!r.last) wrongLast++; } });
  return { n: pool.length, seen, okOnce, wrongLast };
}
const qzBestTxt = id => { const q = (S.qzt || {})[id]; return q && q.n ? `${q.best}/${q.n}` : null; };
const qzFrac = id => { const q = (S.qzt || {})[id]; return q && q.n ? q.best / q.n : 0; };
const qzName = id => id === "ALL" ? "Blandet quiz (alle moduler)" : `${id} ${MODULES[id].title}`;
function qzHTML(id) {
  const T = (S.qzt || {})[id] || {}, cur = T.cur, S0 = qzStats(id), hist = (T.history || []).slice().reverse();
  const stat = `<div class="card small"><b>${S0.n} spørsmål ${id === "ALL" ? "i alle modulene" : "i denne modulen"}.</b> Du har sett ${S0.seen}, svart riktig minst én gang på ${S0.okOnce}, og ${S0.wrongLast} sto som feil sist du svarte. ${T.n ? `Beste resultat: <b>${T.best}/${T.n}</b> (${T.attempts} forsøk).` : ""}</div>`;
  const histHTML = hist.length ? `<h3>Tidligere forsøk</h3><table class="small"><thead><tr><th>Tidspunkt</th><th>Resultat</th><th></th></tr></thead><tbody>${hist.slice(0, 20).map(h => `<tr><td>${new Date(h.t).toLocaleString("nb-NO", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</td><td><b>${h.ok}/${h.n}</b>${h.partial ? ` <span class="faint">(delvis: ${h.done} av ${h.n} besvart)</span>` : ""}</td><td>${(h.wrong || []).length ? `<details><summary>Feil svar (${h.wrong.length})</summary>${h.wrong.map(r => { const x = qzItem(r); return x ? `<div class="small" style="margin:4px 0">${x.q}</div>` : ""; }).join("")}</details>` : '<span class="faint">Ingen feil</span>'}</td></tr>`).join("")}</tbody></table>` : "";
  if (!cur) {
    const opt = (k, label, dis) => `<button type="button" class="btn${k === 10 ? " primary" : ""}" data-qa="start" data-k="${k}"${dis ? " disabled" : ""}>${label}</button>`;
    return `${stat}<p class="small muted">Hver test trekker spørsmål du ikke har sett eller sist svarte feil på først, deretter tilfeldige. Svarene lagres underveis, og resultatet registreres når alle er besvart. Spørsmålene er de samme som i Trening, så alt du svarer, teller begge steder.</p>
      <div class="row">${opt(10, "Ny test: 10 spørsmål")}${S0.n > 20 ? opt(20, "20 spørsmål") : ""}${S0.n > 40 ? opt(40, "40 spørsmål") : ""}${id === "ALL" ? "" : opt("all", `Alle ${S0.n}`)}${opt("wrong", `Øv på feil (${S0.wrongLast})`, !S0.wrongLast)}</div>${histHTML}`;
  }
  const n = cur.sel.length, done = cur.sel.filter(r => cur.ans[r] !== undefined).length, ok = cur.sel.filter(r => cur.ans[r] === (qzItem(r) || {}).a).length;
  return `${stat}
    <div class="qzlist">${cur.sel.map((r, k) => { const x = qzItem(r); if (!x) return ""; const j = cur.ans[r], has = j !== undefined;
      return `<div class="quiz-q" data-ref="${r}"${has ? ' data-done="1"' : ""}><div class="row" style="margin-bottom:4px"><span class="tag lv${x.lv}">${LV[x.lv]}</span>${id === "ALL" ? `<span class="tag">${x.mid}</span>` : ""}</div><div><b>${k + 1}.</b> ${x.q}</div>
        ${x.opts.map((o, l) => `<button type="button" class="opt${has && l === x.a ? " right" : ""}${has && l === j && j !== x.a ? " wrong" : ""}" data-qo="${l}"${has ? " disabled" : ""}>${o}</button>`).join("")}
        <div class="expl"${has ? "" : " hidden"}>${has ? qzExpl(x, j) : ""}</div></div>`; }).join("")}</div>
    <div class="row"><button type="button" class="btn primary" data-qa="retry">${cur.saved ? "Ny test" : "Avslutt og start ny test"}</button><span class="small qzscore">${qzStatus(cur, n, done, ok)}</span></div>
    <p class="small faint">Et uferdig forsøk lagres som «delvis» når du starter en ny test.</p>${histHTML}`;
}
const qzExpl = (x, j) => `<p style="margin:0 0 .4em"><b>${j === x.a ? "Riktig." : "Ikke riktig."}</b> ${x.why}</p>${x.exp ? `<details class="qzmore" open><summary>Utfyllende forklaring</summary>${x.exp}</details>` : ""}`;
const qzStatus = (cur, n, done, ok) => cur.saved ? `<b>Lagret:</b> ${ok}/${n}. Svarene ligger her til du starter en ny test.` : done ? `${ok} riktige av ${done} besvarte (${n} totalt). Svarene lagres underveis.` : "";
function qzStart(id, k) {
  const pool = qzPool(id).map(x => x.ref), seen = pool.map(r => [r, qzSeen(r)]);
  let sel;
  if (k === "all") sel = pool.slice();
  else if (k === "wrong") sel = shuffle(seen.filter(([, v]) => v && !v.last).map(([r]) => r));
  else { const kk = Math.min(+k, pool.length);
    const unseen = shuffle(seen.filter(([, v]) => !v).map(([r]) => r)), wrong = shuffle(seen.filter(([, v]) => v && !v.last).map(([r]) => r)), rest = shuffle(seen.filter(([, v]) => v && v.last).map(([r]) => r));
    sel = unseen.concat(wrong, rest).slice(0, kk); }
  S.qzt = S.qzt || {}; const T = S.qzt[id] = S.qzt[id] || { best: 0, n: 0, attempts: 0, history: [] };
  T.cur = { sel, ans: {}, start: new Date().toISOString() }; save();
}
function qzRecord(id, partial) {
  const T = (S.qzt || {})[id], cur = T && T.cur; if (!cur || cur.saved) return;
  const n = cur.sel.length, done = cur.sel.filter(r => cur.ans[r] !== undefined).length; if (!done) return;
  const ok = cur.sel.filter(r => cur.ans[r] === (qzItem(r) || {}).a).length;
  T.attempts = (T.attempts || 0) + 1;
  if (!partial && (!T.n || ok / n > T.best / T.n || (ok / n === T.best / T.n && n > T.n))) { T.best = ok; T.n = n; }
  T.history = T.history || []; T.history.push({ t: new Date().toISOString(), ok, n, done, partial: !!partial, wrong: cur.sel.filter(r => cur.ans[r] !== undefined && cur.ans[r] !== (qzItem(r) || {}).a) });
  if (T.history.length > 60) T.history = T.history.slice(-60);
  cur.saved = true; save();
}
function qzAnswer(box, btn) {
  const wrap = box.closest("[data-qz]"), id = wrap.dataset.qz, T = S.qzt[id], cur = T && T.cur; if (!cur || cur.saved || box.dataset.done) return;
  const ref = box.dataset.ref, x = qzItem(ref), j = +btn.dataset.qo, ok = j === x.a;
  box.dataset.done = "1"; cur.ans[ref] = j;
  const [mid, kk] = ref.split("|"), [t, i] = kk.split(":");
  if (t === "u") logUQ(mid, +i, ok); else { S.qst = S.qst || {}; const r = S.qst[ref] = S.qst[ref] || { n: 0, last: 0 }; r.n++; r.last = ok ? 1 : 0; }
  if (ok) { S.qok = S.qok || {}; S.qok[ref] = 1; }
  logDrill(mid, ok);
  box.querySelectorAll(".opt").forEach((o, l) => { o.disabled = true; if (l === x.a) o.classList.add("right"); else if (l === j) o.classList.add("wrong"); });
  const ex = box.querySelector(".expl"); ex.hidden = false; ex.innerHTML = qzExpl(x, j); renderMath(ex);
  const n = cur.sel.length, done = cur.sel.filter(r => cur.ans[r] !== undefined).length, okn = cur.sel.filter(r => cur.ans[r] === (qzItem(r) || {}).a).length;
  if (done === n) qzRecord(id, false);
  const sc = wrap.querySelector(".qzscore"); if (sc) sc.innerHTML = qzStatus(cur, n, done, okn);
  const rb = wrap.querySelector('[data-qa="retry"]'); if (rb && cur.saved) rb.textContent = "Ny test";
  save();
}
function qzRedraw(wrap) { wrap.innerHTML = qzHTML(wrap.dataset.qz); renderMath(wrap); }
document.addEventListener("click", e => {
  const b = e.target.closest("[data-qo], [data-qa]"); if (!b) return; const wrap = b.closest("[data-qz]"); if (!wrap) return;
  const id = wrap.dataset.qz;
  if (b.dataset.qo != null) { const box = b.closest(".quiz-q"); keepPos(b, () => qzAnswer(box, b)); return; }
  if (b.dataset.qa === "start") { qzStart(id, b.dataset.k); qzRedraw(wrap); showTop(wrap); }
  else if (b.dataset.qa === "retry") { const T = S.qzt[id]; qzRecord(id, true); if (T) delete T.cur; save(); qzRedraw(wrap); showTop(wrap); }
});

// ---------- Grundig gjennomgang (samme oppsett som STK2100) ----------
// Data: DEEP[modul] = { intro, sections: [{ title, html, checks }] }. Lagres i S.inl[id] = {n, ok, last} og S.secLvl[nøkkel].
const DEEPD = () => window.DEEP || {};
const SLV = ["Ikke lest", "Lest", "Forstått", "Kan forklare det selv"];
const deepMods = () => MODS.filter(m => DEEPD()[m.id]);
const inl = id => (S.inl = S.inl || {})[id] || {};
function deepCount(id, sec) {
  const d = DEEPD()[id]; if (!d) return { n: 0, ok: 0 };
  const cs = (sec != null ? [d.sections[sec]] : d.sections).flatMap(s => s.checks || []);
  return { n: cs.length, ok: cs.filter(c => inl(c.id).ok).length };
}
function ixStatus(c) {
  const s = inl(c.id);
  if (s.ok) return '<span class="ixst ok">✓ Løst</span>';
  if (s.n) return `<span class="ixst bad">✗ Ikke fått til ennå · ${s.n} forsøk</span>`;
  return '<span class="ixst">Ikke prøvd</span>';
}
function ixWrap(c, label) {
  const s = inl(c.id), body = c.opts
    ? `<div class="ixopts">${c.opts.map((o, i) => `<button type="button" class="opt" data-io="${i}">${o}</button>`).join("")}</div>`
    : `<div class="ixfields">${c.fields.map((f, i) => `<label>${f.label} <input type="text" inputmode="decimal" data-if="${i}" autocomplete="off"></label>`).join("")}<button type="button" class="btn sm primary" data-ia="check">Sjekk</button></div>`;
  return `<details class="ix${s.ok ? " solved" : ""}" data-ix="${c.id}"${s.ok ? "" : " open"}><summary><span class="ixl">✎ Øvingsoppgave ${label}</span><span class="tag lv${ixLv(c)}">${LV[ixLv(c)]}</span>${ixStatus(c)}</summary>
    <div class="ixb"><div class="ixq">${c.q}</div>${body}<p class="ixfb" aria-live="polite"></p><div class="expl" hidden>${c.why}</div>
    <p class="ixmenu"><button type="button" class="btn sm" data-ia="show">Vis løsning</button>${s.ok ? "" : '<button type="button" class="btn sm" data-ia="done">Merk som løst</button>'}</p></div></details>`;
}
const deepFind = id => { for (const k in DEEPD()) for (const s of DEEPD()[k].sections) for (const c of s.checks || []) if (c.id === id) return { mid: k, c }; return null; };
function deepBody(sec, i) {
  const byId = {}; (sec.checks || []).forEach(c => byId[c.id] = c);
  let n = 0; const used = {};
  let html = sec.html.replace(/<div data-ov="([^"]+)"><\/div>/g, (all, id) => { const c = byId[id]; if (!c) return ""; used[id] = 1; return ixWrap(c, `${i + 1}.${++n}`); });
  (sec.checks || []).filter(c => !used[c.id]).forEach(c => { html += ixWrap(c, `${i + 1}.${++n}`); });
  return html;
}
function secLvlHTML(key) {
  const v = (S.secLvl || {})[key] || 0;
  return `<div class="slv" data-slv="${key}"><span>Hvor godt sitter dette avsnittet?</span>${SLV.map((t, i) => `<button type="button" class="btn sm${v === i ? " on" : ""}" data-sl="${i}">${t}</button>`).join("")}</div>`;
}
function deepTOC(m) {
  const d = DEEPD()[m.id];
  return `<div class="card dtoc"><h3>Innhold</h3><ol>${d.sections.map((s, i) => { const c = deepCount(m.id, i), lv = (S.secLvl || {})[`${m.id}-${i}`] || 0;
    return `<li><span class="dot l${lv}" title="${SLV[lv]}"></span><a href="#g-${m.id.toLowerCase()}" data-jump="d-${m.id}-${i}">${s.title}</a> <span class="mute" data-dc="${i}">${c.n ? `${c.ok}/${c.n} løst` : ""}</span></li>`; }).join("")}</ol></div>`;
}
function deepPage(m) {
  const d = DEEPD()[m.id], c = deepCount(m.id);
  return `<p class="mute"><a href="#grundig">← Grundig gjennomgang</a> · <a href="#${m.id.toLowerCase()}">Modulsiden ${m.id}</a></p>
    <h1>${m.id} ${m.title} – grundig gjennomgang</h1>
    <div class="callout">${d.intro}<p style="margin:.6em 0 0"><b data-dtot>${c.n} øvingsoppgaver underveis – ${c.ok} løst</b></p></div>
    ${deepTOC(m)}
    <div class="ixbar"><button type="button" class="btn sm" data-ixb="open">Åpne alle</button><button type="button" class="btn sm" data-ixb="close">Legg sammen alle</button><button type="button" class="btn sm" data-ixb="solved">Legg sammen løste</button></div>
    <div class="ixbar">${ixFilterHTML()}</div>
    <div class="deep" data-deep="${m.id}">${d.sections.map((s, i) => `<section class="sec" id="d-${m.id}-${i}"><h2>${i + 1}. ${s.title}</h2>${deepBody(s, i)}${dsetHTML(m.id, i)}${secLvlHTML(`${m.id}-${i}`)}</section>`).join("")}</div>
    <section class="sec"><h2>Alle oppgaver i ${m.id}</h2><p>Hele oppgavebanken for modulen, også spørsmål som ikke hører til et bestemt avsnitt.</p>${dsetHTML(m.id, "all", "Oppgavesett for hele modulen")}</section>
    <p><a href="#${m.id.toLowerCase()}" data-jump="s-test">Ta kunnskapstesten for ${m.id} →</a></p>`;
}
function deepRefresh(mid) {
  const c = deepCount(mid), t = document.querySelector("[data-dtot]");
  if (t) t.textContent = `${c.n} øvingsoppgaver underveis – ${c.ok} løst`;
  DEEPD()[mid].sections.forEach((s, i) => { const e = document.querySelector(`[data-dc="${i}"]`), k = deepCount(mid, i); if (e && k.n) e.textContent = `${k.ok}/${k.n} løst`; });
}
const numIn = v => parseFloat(String(v).replace(/\s/g, "").replace("−", "-").replace(",", "."));
function ixReveal(box, c) { const x = box.querySelector(".expl"); x.hidden = false; renderMath(x); if (c.opts) box.querySelectorAll("[data-io]").forEach(b => { b.disabled = true; if (+b.dataset.io === c.a) b.classList.add("right"); }); }
function ixMark(box, c, ok) {
  const s = S.inl[c.id] = Object.assign({ n: 0 }, S.inl[c.id]);
  s.n++; s.last = ok ? 1 : 0; s.t = Date.now(); if (ok) s.ok = 1; save();
  box.querySelector(".ixst").outerHTML = ixStatus(c);
  if (s.ok) { box.classList.add("solved"); const d = box.querySelector('[data-ia="done"]'); if (d) d.remove(); }
  deepRefresh(deepFind(c.id).mid);
}
document.addEventListener("click", e => {
  const bb = e.target.closest("[data-ixb]");
  if (bb) { const v = bb.dataset.ixb; document.querySelectorAll("details.ix").forEach(d => d.open = v === "open" ? true : v === "close" ? false : (d.classList.contains("solved") ? false : d.open)); return; }
  const sl = e.target.closest("[data-sl]");
  if (sl) { const w = sl.closest("[data-slv]"), k = w.dataset.slv; S.secLvl = S.secLvl || {}; S.secLvl[k] = +sl.dataset.sl; save();
    w.querySelectorAll("[data-sl]").forEach(b => b.classList.toggle("on", b === sl));
    const [mid, i] = [k.slice(0, k.lastIndexOf("-")), k.slice(k.lastIndexOf("-") + 1)], dot = document.querySelectorAll(".dtoc .dot")[+i];
    if (dot) { dot.className = `dot l${sl.dataset.sl}`; dot.title = SLV[+sl.dataset.sl]; } return; }
  const b = e.target.closest("[data-io], [data-ia]"); if (!b) return; const box = b.closest("[data-ix]"); if (!box) return;
  const f = deepFind(box.dataset.ix); if (!f) return; const c = f.c, fb = box.querySelector(".ixfb");
  keepPos(b, () => {
    if (b.dataset.io != null) {
      const ok = +b.dataset.io === c.a; b.classList.add(ok ? "right" : "wrong");
      fb.innerHTML = ok ? "<b>Riktig.</b>" : "<b>Ikke riktig.</b> Riktig svar er markert.";
      ixMark(box, c, ok); ixReveal(box, c);
    } else if (b.dataset.ia === "check") {
      const ins = [...box.querySelectorAll("[data-if]")], res = c.fields.map((x, i) => { const v = numIn(ins[i].value); return !isNaN(v) && Math.abs(v - x.ans) <= (x.tol || Math.abs(x.ans) * 0.01 + 1e-9); });
      if (ins.some(x => !x.value.trim())) { fb.textContent = "Fyll inn alle feltene først."; return; }
      ins.forEach((x, i) => { x.classList.toggle("right", res[i]); x.classList.toggle("wrong", !res[i]); });
      const ok = res.every(Boolean);
      fb.innerHTML = ok ? "<b>Riktig.</b>" : `<b>Ikke helt.</b> ${res.filter(Boolean).length} av ${res.length} felt stemmer. Prøv igjen, eller vis løsningen.`;
      ixMark(box, c, ok); if (ok) ixReveal(box, c);
    } else if (b.dataset.ia === "show") {
      ixReveal(box, c); if (c.fields) fb.innerHTML = "Fasit: " + c.fields.map(x => `${x.label} = ${String(x.ans).replace(".", ",")}`).join(", ");
    } else if (b.dataset.ia === "done") { S.inl[c.id] = Object.assign({ n: 0 }, S.inl[c.id], { ok: 1 }); save(); box.querySelector(".ixst").outerHTML = ixStatus(c); box.classList.add("solved"); b.remove(); deepRefresh(f.mid); }
  });
});
// ---- Oppgavesett per avsnitt (som STK2130): nivå, status sett/ikke sett, type, nummererte oppgaver i nedtrekk ----
const RK = ["Ikke sett", "Feil sist", "Sett", "Mestret"];
const ixLv = c => c.lv || (c.opts ? 1 : 2);
function dsRefs(mid, sec) {
  if (sec === "all") return refs(mid);
  const sp = ((window.DEEPT || {})[mid] || [])[sec]; if (!sp) return [];
  const gi = genInfo(mid);
  return [...(sp.g || []).filter(g => gi[g]).map(g => ({ t: "g", m: mid, gi: g, lv: gi[g].lv })), ...(sp.u || []).filter(i => (UQ[mid] || [])[i]).map(i => ({ t: "u", m: mid, i, lv: uqLv(mid, i) }))];
}
const rkTxt = r => { const k = rankOf(r); return r.t === "g" && k === 2 ? "Sett" : r.t === "u" && k === 2 ? "Én gang riktig" : RK[k]; };
const DSF = {};
function dsCount(rs) { const k = rs.map(rankOf); return `${rs.length} oppgaver · ${k.filter(x => x === 0).length} ikke sett · ${k.filter(x => x === 1).length} feil sist · ${k.filter(x => x === 3).length} mestret`; }
function dsetHTML(mid, sec, title) {
  const rs = dsRefs(mid, sec); if (!rs.length) return "";
  return `<details class="dset" data-ds="${mid}|${sec}"><summary><span>${title || "Oppgavesett til avsnittet"}</span><small data-dsc>${dsCount(rs)}</small></summary><div class="dsb"></div></details>`;
}
function dsDraw(w) {
  const [mid, s] = w.dataset.ds.split("|"), sec = s === "all" ? "all" : +s, f = DSF[w.dataset.ds] = DSF[w.dataset.ds] || { lv: "", st: "", ty: "", n: 20 };
  const all = dsRefs(mid, sec).map((r, k) => ({ r, k })), pre = sec === "all" ? "" : `${sec + 1}.`;
  let xs = all.filter(({ r }) => (!f.lv || r.lv === +f.lv) && (!f.ty || r.t === f.ty) && (f.st === "" || (f.st === "02" ? rankOf(r) < 3 : rankOf(r) === +f.st)));
  xs.sort((a, b) => rankOf(a.r) - rankOf(b.r) || a.k - b.k);
  const shown = xs.slice(0, f.n), sel = (k, opts) => `<select data-dsf="${k}">${opts.map(([v, t]) => `<option value="${v}"${String(f[k]) === v ? " selected" : ""}>${t}</option>`).join("")}</select>`;
  w.querySelector(".dsb").innerHTML = `<div class="filters">${sel("lv", [["", "Alle nivåer"], ["1", "Lett"], ["2", "Middels"], ["3", "Vanskelig"]])}${sel("st", [["", "Alle"], ["0", "Ikke sett"], ["1", "Feil sist"], ["02", "Ikke mestret"], ["3", "Mestret"]])}${sel("ty", [["", "Blandet"], ["u", "Forståelse"], ["g", "Regning"]].concat(sec === "all" ? [["c", "Begreper"]] : []))}${sel("n", [["10", "10 om gangen"], ["20", "20 om gangen"], ["50", "50 om gangen"], ["1000", "Alle"]])}</div>
    <p class="small mute">${xs.length} passer valget. Ikke sett kommer først, så feil sist. Regneoppgavene får nye tall med «Ny variant».</p>
    <div class="tcl">${shown.map(({ r, k }) => `<details class="tc" data-tk="${k}"><summary><span class="tcn">Oppgave ${pre}${k + 1}</span><span class="tag lv${r.lv}">${LV[r.lv]}</span><span class="tag${r.t === "g" ? " gen" : ""}">${r.t === "g" ? "Regning" : r.t === "c" ? "Begrep" : "Forståelse"}</span><em class="tcs r${rankOf(r)}">${rkTxt(r)}</em></summary><div class="tcb"></div></details>`).join("") || '<p class="mute">Ingen oppgaver passer. Velg et annet nivå eller en annen status.</p>'}</div>
    ${xs.length > shown.length ? `<p><button type="button" class="btn sm" data-dsm>Vis flere (${xs.length - shown.length} igjen)</button></p>` : ""}`;
}
function tcRef(tc) { const w = tc.closest(".dset"), [mid, s] = w.dataset.ds.split("|"); return dsRefs(mid, s === "all" ? "all" : +s)[+tc.dataset.tk]; }
function tcBuild(tc) {
  const r = tcRef(tc), t = tc._t = build(r); tc._done = false;
  const b = tc.querySelector(".tcb"); b.innerHTML = taskBody(t) + (r.t === "g" ? '<div class="filters"><button type="button" class="btn sm" data-tcv>Ny variant med nye tall</button></div>' : "");
  renderMath(b);
}
function tcFinish(tc, ok) {
  if (tc._done) return; tc._done = true; const t = tc._t; record(t.ref, ok);
  const sol = tc.querySelector(".dsol"); sol.innerHTML = solHTML(t, ok); renderMath(sol);
  const e = tc.querySelector(".tcs"); e.textContent = rkTxt(t.ref); e.className = `tcs r${rankOf(t.ref)}`;
  const w = tc.closest(".dset"), [mid, s] = w.dataset.ds.split("|"); w.querySelector("[data-dsc]").textContent = dsCount(dsRefs(mid, s === "all" ? "all" : +s));
}
document.addEventListener("toggle", e => {
  const d = e.target; if (!d.matches) return;
  if (d.matches("details.dset") && d.open && !d.querySelector(".tcl")) dsDraw(d);
  else if (d.matches("details.tc") && d.open && !d._t) tcBuild(d);
}, true);
document.addEventListener("change", e => {
  const s = e.target.closest("[data-dsf]"); if (s) { const w = s.closest(".dset"); DSF[w.dataset.ds][s.dataset.dsf] = s.dataset.dsf === "n" ? +s.value : s.value; dsDraw(w); return; }
  const x = e.target.closest("[data-xf]"); if (x) { F["x" + x.dataset.xf] = x.value; ixApply(); }
});
document.addEventListener("click", e => {
  const m = e.target.closest("[data-dsm]"); if (m) { const w = m.closest(".dset"), f = DSF[w.dataset.ds]; f.n += f.n >= 50 ? 50 : f.n; keepPos(m, () => dsDraw(w)); return; }
  const tc = e.target.closest("details.tc"); if (!tc || !tc._t || !e.target.closest(".tcb")) return;
  const b = e.target.closest("button"); if (!b) return;
  if (b.hasAttribute("data-tcv")) { keepPos(b, () => tcBuild(tc)); return; }
  if (tc._done) return;
  if (b.dataset.dopt != null && tc._t.mc) keepPos(b, () => tcFinish(tc, answer(tc.querySelector(".tcb"), tc._t, b)));
  else if (b.dataset.dact === "check") keepPos(b, () => tcFinish(tc, answer(tc.querySelector(".tcb"), tc._t, b)));
});
document.addEventListener("keydown", e => { if (e.key !== "Enter" || e.target.dataset.dfield == null) return; const tc = e.target.closest("details.tc"); if (!tc || tc._done) return; e.preventDefault(); keepPos(e.target, () => tcFinish(tc, answer(tc.querySelector(".tcb"), tc._t))); });
// Filter for øvingsoppgavene i teksten
function ixFilterHTML() {
  const o = (k, opts) => `<select data-xf="${k}">${opts.map(([v, t]) => `<option value="${v}"${(F["x" + k] || "") === v ? " selected" : ""}>${t}</option>`).join("")}</select>`;
  return `<span class="small mute">Vis øvingsoppgaver i teksten:</span>${o("lv", [["", "Alle nivåer"], ["1", "Lett"], ["2", "Middels"], ["3", "Vanskelig"]])}${o("st", [["", "Alle"], ["ny", "Ikke prøvd"], ["ikke", "Ikke løst"], ["lost", "Løst"]])}<span class="small mute" data-xn></span>`;
}
function ixApply() {
  let n = 0, h = 0;
  document.querySelectorAll("details.ix").forEach(d => { const f = deepFind(d.dataset.ix); if (!f) return; const s = inl(f.c.id), st = s.ok ? "lost" : "ikke", lv = F.xlv || "", sf = F.xst || "";
    const show = (!lv || ixLv(f.c) === +lv) && (!sf || (sf === "lost" ? s.ok : sf === "ny" ? !s.n && !s.ok : !s.ok)); d.hidden = !show; n++; if (!show) h++; });
  const e = document.querySelector("[data-xn]"); if (e) e.textContent = h ? `${n - h} av ${n} vises` : "";
}
// ================= Oppgavebank (som STK2130) =================
// Fire nivåer, tema og læringsmål, status (ugjort/løst/må se mer på/viktig/senere), «én av hver type» eller alle varianter.
// Lagring: S.bank[id] = 1 løst, 0.5 løst med hjelp, 0 må se mer på · S.bmerk[id] viktig · S.bsen[id] senere · S.bnot[id] notat.
const NIVA = ["", "Grunnleggende", "Standard", "Krevende", "Eksamenstrening"];
const BTYPE = { opg: "Oppgave", gen: "Regneoppgave", modell: "Eksamensoppgave", kortsvar: "Kortsvar", "drøfting": "Drøfting" };
const brng = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const STOP = new Set("forklare skille mellom hvorfor kjenne hvordan analysere utlede gjøre rede vurdere bruke regne definere tolke drøfte gjengi begrunne sammenligne mellom eller under virkningen".split(" "));
function goalWords(m) { return (m._gw = m._gw || m.goals.map(g => g.replace(/\$[^$]*\$/g, " ").toLowerCase().split(/[^a-zæøå]+/).filter(w => w.length >= 5 && !STOP.has(w)).map(w => w.slice(0, Math.max(5, w.length - 2))))); }
function guessGoals(mid, txt) {
  const m = MODULES[mid]; if (!m || !m.goals) return []; const t = txt.toLowerCase(), sc = goalWords(m).map(ws => ws.filter(w => t.includes(w)).length), mx = Math.max(0, ...sc);
  return mx ? sc.map((s, i) => s === mx ? i : -1).filter(i => i >= 0).slice(0, 2) : [];
}
const plain = s => String(s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const cutM = (s, n) => { if (s.length <= n) return s; let i = n; while (i > 0 && s[i] !== " ") i--; let c = s.slice(0, i || n); if ((c.match(/\$/g) || []).length % 2) { const j = s.indexOf("$", c.length); c = s.slice(0, j + 1); } return c + " …"; };
const short = (s, n = 80) => { const p = plain(s).replace(/\$[^$]*\$/g, "…"); const c = p.split(/(?<=[.?!:])\s/)[0]; return (c.length > n ? c.slice(0, n - 1) + "…" : c); };
const stegAv = a => { const p = String(a).split(/(?<=[.!?])\s+(?=[A-ZÆØÅ$(])/).map(x => x.trim()).filter(Boolean); return p.length > 1 ? p : [a]; };
let BITEMS;
function bankItems() {
  if (BITEMS) return BITEMS; const L = [];
  ALLTASKS.forEach(t => { const x = { id: t.id, kind: "opg", type: "opg", mod: t.mod, niva: t.level, goals: guessGoals(t.mod, t.q + " " + t.a), navn: t.src === "uio" ? "Seminaroppgave (UiO)" : "Oppgave", tittel: short(t.q), uio: t.src === "uio", t };
    x.gr = [x]; L.push(x); });
  MODS.forEach(m => (DRILL[m.id] || []).forEach((g, gi) => { const inf = genInfo(m.id)[gi]; if (!inf) return; const x = { id: `g:${m.id}:${gi}`, kind: "gen", type: "gen", mod: m.id, niva: inf.lv, goals: guessGoals(m.id, inf.title || ""), navn: "Regneoppgave", tittel: inf.title || "Regneoppgave", gi }; x.gr = [x]; L.push(x); }));
  (window.BANKMAL || []).forEach(mal => { const g = []; for (let i = 1; i <= 6; i++) { const x = { id: `e:${mal.id}:${i}`, kind: "mal", type: mal.type, mod: mal.mod, niva: mal.niva, goals: mal.goals, navn: "Eksamensoppgave", tittel: mal.tittel, mal, seed: 90001 * i + 17, gr: g }; g.push(x); L.push(x); } });
  (window.BANKFAST || []).forEach(o => { const x = { id: `f:${o.id}`, kind: "fast", type: o.type, mod: o.mod, niva: o.niva, goals: o.goals, navn: BTYPE[o.type], tittel: (t => t[0].toUpperCase() + t.slice(1))(o.tittel.replace(/^(Kortsvar|Drøfting): /, "")), o }; x.gr = [x]; L.push(x); });
  return BITEMS = L;
}
const bst = id => { const v = (S.bank || {})[id]; return v !== undefined ? v : (S.tasks[id] && S.tasks[id].solved ? 1 : undefined); };
const bstat = (x, all) => { const v = (all ? x.gr : [x]).map(y => bst(y.id)).filter(v => v !== undefined); return v.length ? Math.max(...v) : undefined; };
function bset(x, v) { S.bank = S.bank || {}; S.bank[x.id] = v; if (x.kind === "opg") S.tasks[x.id] = Object.assign({}, S.tasks[x.id], { solved: v > 0 }); save(); }
const BF = { mod: "", goal: "", status: "", niva: "", type: "", utvalg: "type", q: "" };
const pill = (f, v, t, title) => `<button type="button" class="pill" data-bf="${f}" data-bv="${v}" aria-pressed="${String(BF[f]) === String(v)}"${title ? ` title="${esc(title)}"` : ""}>${t}</button>`;
function bankParts(x) {
  if (x.kind === "mal") { if (!x._e) x._e = x.mal.lag(brng(x.seed)); return x._e; }
  if (x.kind === "fast") return { intro: x.o.intro, deler: x.o.deler };
  if (x.kind === "opg") return { intro: x.t.q, deler: [{ steg: x.uio ? [] : stegAv(x.t.a), fasit: x.uio ? x.t.a : "" }] };
  return null;
}
function bankArticle(x) {
  const st = bst(x.id), mk = (S.bmerk || {})[x.id], sn = (S.bsen || {})[x.id], m = MODULES[x.mod];
  const goals = x.goals.map(g => m.goals[g]).filter(Boolean), stTxt = st === 1 ? "✓ løst" : st > 0 ? "✓ løst med hjelp" : st === 0 ? "må se mer på" : "";
  let body = "";
  if (x.kind === "gen") body = `<div class="bgen"></div><p class="row"><button type="button" class="btn sm" data-ba="nytt">Samme type, nye tall</button></p>`;
  else { const E = bankParts(x), multi = E.deler.length > 1 || E.deler[0].t; let k = 0;
    body = `<div class="otekst">${E.intro}</div>${multi ? E.deler.map((d, j) => `<div class="bdel"><p><b>${"abcdefgh"[j]})</b> ${d.t || ""}</p>${(d.svar || []).map(s => `<label class="bin">${esc(s.l)} <input type="text" inputmode="decimal" autocomplete="off" data-bi="${k++}"><span></span></label>`).join("")}</div>`).join("") : ""}
      <p class="bfb" aria-live="polite"></p><p class="row">${k ? '<button type="button" class="btn sm primary" data-ba="sjekk">Sjekk svar</button>' : ""}${E.deler.some(d => d.hint) ? '<button type="button" class="btn sm" data-ba="hint">Vis hint</button>' : ""}<button type="button" class="btn sm" data-ba="los" aria-expanded="false">Vis løsning</button>${x.kind === "mal" && BF.utvalg === "type" ? '<button type="button" class="btn sm" data-ba="variant">Samme type, nye tall</button>' : ""}</p><div class="bhint"></div><section class="blos" hidden></section>`; }
  return `<article class="card bart" data-bid="${x.id}"><h3>${x.navn}. ${x.tittel}</h3>
    <p class="chips"><button type="button" class="chip" data-ba="viktig" aria-pressed="${!!mk}">${mk ? "★" : "☆"} Viktig</button><button type="button" class="chip" data-ba="senere" aria-pressed="${!!sn}">⏳ For vanskelig – senere</button></p>
    <p class="ameta"><a href="#${x.mod.toLowerCase()}">${x.mod} ${m.title}</a> · <span class="tag lv${Math.min(3, x.niva)}${x.niva === 4 ? " lv4" : ""}">${NIVA[x.niva]}</span> <span class="tag">${BTYPE[x.type]}</span>${goals.length ? `<br><span class="small">Læringsmål: ${goals.join(" · ")}</span>` : ""}<b class="bst ${st > 0 ? "ok" : st === 0 ? "bad" : ""}">${stTxt ? " · " + stTxt : ""}</b></p>
    ${body}
    <details class="bnot"${(S.bnot || {})[x.id] ? " open" : ""}><summary>Mine notater</summary><textarea class="note-ta" data-bnot="${x.id}" rows="2" placeholder="Hva må du huske? Lagres mens du skriver.">${esc((S.bnot || {})[x.id] || "")}</textarea></details></article>`;
}
function bankFilter() {
  const A = bankItems(), q = BF.q.toLowerCase();
  const base = A.filter(x => (BF.utvalg === "alle" || x.gr[0] === x) && (!BF.mod || x.mod === BF.mod) && (!BF.goal || x.goals.includes(+BF.goal)) && (!BF.type || x.type === BF.type) && (!q || (x.tittel + " " + plain(x.kind === "opg" ? x.t.q : x.kind === "fast" ? x.o.intro : "")).toLowerCase().includes(q)));
  const all = BF.utvalg === "type", T = { "": () => true, ny: x => bstat(x, all) === undefined, ok: x => bstat(x, all) > 0, mer: x => bstat(x, all) === 0, viktig: x => (S.bmerk || {})[x.id], senere: x => (S.bsen || {})[x.id] };
  const b = base.filter(x => !BF.niva || x.niva === +BF.niva);
  return { base, b, T, all, list: b.filter(T[BF.status]).sort((p, r) => (BF.status === "" ? ((bstat(p, all) === undefined ? 0 : bstat(p, all) === 0 ? 1 : 2) - (bstat(r, all) === undefined ? 0 : bstat(r, all) === 0 ? 1 : 2)) : 0) || p.niva - r.niva) };
}
function bankNext() {
  const A = bankItems().filter(x => x.gr[0] === x), ord = ["M5", "M8", "M7", "M10", "M4", "M12", "M14", "M6", "M9", "M3", "M11", "M2", "M13", "M0", "M1"];
  for (const id of (BF.mod ? [BF.mod] : ord)) for (let n = 1; n <= 4; n++) { const xs = A.filter(x => x.mod === id && x.niva === n); if (!xs.length) continue; const ok = xs.filter(x => bstat(x, true) > 0).length; if (ok / xs.length < 0.7) return { id, n, ok, tot: xs.length }; }
  return null;
}
function bankControls() {
  const { base, b, T, all } = bankFilter(), A = bankItems().filter(x => all ? x.gr[0] === x : true), nx = bankNext();
  const lvl = [1, 2, 3, 4].map(n => { const xs = A.filter(x => x.niva === n && (!BF.mod || x.mod === BF.mod)), l = xs.filter(x => bstat(x, all) > 0).length, f = xs.filter(x => bstat(x, all) === 0).length;
    return `<div class="bbar"><span>${n}. ${NIVA[n]}</span><i><b class="l" style="width:${xs.length ? 100 * l / xs.length : 0}%"></b><b class="f" style="width:${xs.length ? 100 * f / xs.length : 0}%"></b></i><em>${l}/${xs.length}</em></div>`; }).join("");
  const mods = MODS.map(m => { const xs = A.filter(x => x.mod === m.id), l = xs.filter(x => bstat(x, all) > 0).length, f = xs.filter(x => bstat(x, all) === 0).length; return xs.length ? `<button type="button" class="stolpe" data-bf="mod" data-bv="${m.id}" aria-pressed="${BF.mod === m.id}"><span>${m.id} ${m.title}</span><i><b class="l" style="width:${100 * l / xs.length}%"></b><b class="f" style="width:${100 * f / xs.length}%"></b></i><em>${l}/${xs.length}</em></button>` : ""; }).join("");
  const m = BF.mod && MODULES[BF.mod], nn = k => base.filter(x => x.niva === k).length, ns = k => b.filter(T[k]).length;
  return `<div class="card"><h3 style="margin-top:0">Progresjon mot eksamen${BF.mod ? ` · ${BF.mod}` : ""}</h3>${lvl}
      <p class="small mute">Grønt = løst, rødt = må se mer på. Jobb deg oppover: få minst 70 % på ett nivå før du går videre.</p>
      ${nx ? `<p class="note" style="margin-bottom:0"><b>Neste steg:</b> ${nx.id} ${MODULES[nx.id].title}, nivå ${nx.n} (${NIVA[nx.n].toLowerCase()}): ${nx.ok} av ${nx.tot} løst. <button type="button" class="btn sm primary" data-bnext="${nx.id}|${nx.n}">Øv på dette</button></p>` : '<p class="note">Du har minst 70 % på alle nivåer. Bruk «Må se mer på» og eksamenstrening fram mot eksamen.</p>'}</div>
    <details class="card"${BF.mod ? "" : " open"}><summary><b>Tema (moduler)</b> <span class="small mute">klikk for å velge, klikk igjen for alle</span></summary><div class="stolper">${mods}</div></details>
    <div class="bstyr">
      ${m ? `<div class="piller"><span class="small mute">Læringsmål:</span>${pill("goal", "", "Alle")}${m.goals.map((g, i) => pill("goal", i, `${i + 1}. ${cutM(g, 60)} (${base.filter(x => x.goals.includes(i)).length})`, plain(g))).join("")}</div>` : ""}
      <div class="piller">${pill("niva", "", "Alle nivåer")}${[1, 2, 3, 4].map(n => pill("niva", n, `${n}. ${NIVA[n]} (${nn(n)})`)).join("")}</div>
      <div class="piller">${pill("status", "", `Alle (${ns("")})`)}${pill("status", "ny", `Ugjorte (${ns("ny")})`)}${pill("status", "ok", `Løste (${ns("ok")})`)}${pill("status", "mer", `Må se mer på (${ns("mer")})`)}${pill("status", "viktig", `★ Viktige (${ns("viktig")})`)}${pill("status", "senere", `⏳ Senere (${ns("senere")})`)}</div>
      <div class="piller">${pill("type", "", "Alle typer")}${Object.entries(BTYPE).map(([k, t]) => pill("type", k, t)).join("")}</div>
      <div class="piller">${pill("utvalg", "type", "Én av hver type")}${pill("utvalg", "alle", `Alle varianter (${bankItems().length})`)}<input type="search" id="bq" placeholder="Søk i oppgavene" value="${esc(BF.q)}" aria-label="Søk"></div>
    </div>`;
}
let BV = [], BVN = 0;
function bankMore() { const L = $("#blist"); if (!L) return; const add = BV.slice(BVN, BVN + 10); L.insertAdjacentHTML("beforeend", add.map(bankArticle).join("")); add.forEach(x => { const a = L.querySelector(`[data-bid="${x.id}"]`); if (x.kind === "gen") bankGen(a, x); renderMath(a); }); BVN += add.length;
  const mb = $("#bmore"); if (mb) { mb.hidden = BVN >= BV.length; mb.textContent = `Vis ${Math.min(10, BV.length - BVN)} til (${BVN} av ${BV.length})`; } }
function bankDraw(keepList) {
  const c = $("#bctl"); if (!c) return; c.innerHTML = bankControls(); renderMath(c);
  if (keepList) return; BV = bankFilter().list; BVN = 0; $("#blist").innerHTML = BV.length ? "" : '<p class="mute">Ingen oppgaver passer. Velg et annet filter.</p>'; bankMore();
}
function bankGen(a, x) { const t = a._t = build({ t: "g", m: x.mod, gi: x.gi }); a._done = false; a._seen = false; const g = a.querySelector(".bgen"); g.innerHTML = taskBody(t); renderMath(g); }
const bfind = id => bankItems().find(x => x.id === id);
function bankStatus(a, x) { const st = bst(x.id), e = a.querySelector(".bst"); e.className = "bst " + (st > 0 ? "ok" : st === 0 ? "bad" : ""); e.textContent = st === 1 ? " · ✓ løst" : st > 0 ? " · ✓ løst med hjelp" : st === 0 ? " · må se mer på" : ""; bankDraw(true); }
function bankSolution(a, x) {
  const L = a.querySelector(".blos"); if (L.innerHTML) return L; const E = bankParts(x), multi = E.deler.length > 1 || E.deler[0].t; let k = 0;
  const steg = E.deler.flatMap((d, j) => d.steg.map(s => [multi ? `<b>${"abcdefgh"[j]})</b> ` : "", s]));
  L.innerHTML = `<h4>Løsning</h4>${E.deler[0].fasit ? `<p>${E.deler[0].fasit}</p>` : ""}${steg.length ? `<p class="small mute">Kryss av stegene du hadde og begrunnet selv. Minst 80 % regnes som løst.</p><ol class="bsteg">${steg.map(([p, s]) => `<li><label><input type="checkbox" data-bs="${k++}"><span>${p}${s}</span></label></li>`).join("")}</ol><p class="row"><b class="bpo" aria-live="polite">0 av ${steg.length} steg</b><button type="button" class="btn sm primary" data-ba="lagre">Lagre resultatet</button></p>` : ""}`;
  renderMath(L); return L;
}
document.addEventListener("click", e => {
  const pb = e.target.closest("[data-bf]"); if (pb && $("#bctl")) { const f = pb.dataset.bf, v = pb.dataset.bv; BF[f] = pb.classList.contains("stolpe") && BF[f] === v ? "" : v; if (f === "mod") BF.goal = ""; bankDraw(); return; }
  const nb = e.target.closest("[data-bnext]"); if (nb) { const [id, n] = nb.dataset.bnext.split("|"); Object.assign(BF, { mod: id, niva: n, status: "", goal: "", type: "" }); bankDraw(); return; }
  if (e.target.closest("#bmore")) { bankMore(); return; }
  const b = e.target.closest("[data-ba]"); const a = b && b.closest(".bart"); if (!a) {
    const g = e.target.closest(".bart .bgen button"); if (!g) return; const A = g.closest(".bart"), x = bfind(A.dataset.bid); if (!A._t || A._done) return;
    if ((g.dataset.dopt != null && A._t.mc) || g.dataset.dact === "check") keepPos(g, () => { const ok = answer(A.querySelector(".bgen"), A._t, g); A._done = true; record(A._t.ref, ok); const sol = A.querySelector(".dsol"); if (sol) { sol.innerHTML = solHTML(A._t, ok); renderMath(sol); } const f0 = bst(x.id); if (ok) { if (!(f0 >= 1)) bset(x, 1); } else if (!(f0 > 0)) bset(x, 0); bankStatus(A, x); });
    return; }
  const x = bfind(a.dataset.bid), act = b.dataset.ba;
  if (act === "viktig") { S.bmerk = S.bmerk || {}; S.bmerk[x.id] = !S.bmerk[x.id]; save(); b.setAttribute("aria-pressed", S.bmerk[x.id]); b.textContent = (S.bmerk[x.id] ? "★" : "☆") + " Viktig"; bankDraw(true); return; }
  if (act === "senere") { S.bsen = S.bsen || {}; S.bsen[x.id] = !S.bsen[x.id]; save(); b.setAttribute("aria-pressed", S.bsen[x.id]); bankDraw(true); return; }
  if (act === "nytt") { keepPos(b, () => bankGen(a, x)); return; }
  if (act === "variant") { const i = x.gr.findIndex(y => !document.querySelector(`[data-bid="${y.id}"]`)); const y = i >= 0 ? x.gr[i] : { ...x, id: x.id.replace(/:\d+$/, ":" + (7 + Math.floor(Math.random() * 1e6))), seed: 1 + Math.floor(Math.random() * 2e9), _e: null };
    if (i < 0) { y.gr = x.gr; } a.insertAdjacentHTML("afterend", bankArticle(y)); const n = a.nextElementSibling; renderMath(n); b.remove(); if (i < 0) BITEMS.push(y); n.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  if (act === "hint") { const E = bankParts(x), hs = E.deler.flatMap((d, j) => (d.hint || []).map(h => [(E.deler.length > 1 ? "abcdefgh"[j] + ") " : ""), h])); a._nh = a._nh || 0; const h = hs[a._nh++]; const box = a.querySelector(".bhint"); box.insertAdjacentHTML("beforeend", `<div class="note"><b>Hint ${a._nh}.</b> ${h[0]}${h[1]}</div>`); renderMath(box.lastElementChild); if (a._nh >= hs.length) b.remove(); return; }
  if (act === "los") { const L = bankSolution(a, x); L.hidden = !L.hidden; a._seen = true; b.textContent = L.hidden ? "Vis løsning" : "Skjul løsning"; b.setAttribute("aria-expanded", !L.hidden); return; }
  if (act === "lagre") { const n = a.querySelectorAll("[data-bs]").length, c = a.querySelectorAll("[data-bs]:checked").length, ok = c >= 0.8 * n; bset(x, ok ? 1 : 0); a.querySelector(".bpo").textContent = `${c} av ${n} steg. ${ok ? "Lagret som løst." : "Lagt under «Må se mer på»."}`; bankStatus(a, x); return; }
  if (act === "sjekk") { const E = bankParts(x), sv = E.deler.flatMap(d => d.svar || []), ins = [...a.querySelectorAll("[data-bi]")], fb = a.querySelector(".bfb");
    if (ins.some(i => !i.value.trim())) { fb.textContent = "Fyll inn alle feltene først. Bruk komma eller punktum."; return; }
    let ok = true; ins.forEach((i, j) => { const v = numIn(i.value), s = sv[j], g = !isNaN(v) && Math.abs(v - s.v) <= (s.tol || Math.max(0.015 * Math.abs(s.v), 0.02)); ok = ok && g; const sp = i.nextElementSibling; sp.className = g ? "right" : "wrong"; sp.textContent = g ? "✓" : "✗"; });
    const f0 = bst(x.id); if (ok) { const v = a._seen ? 0.5 : 1; fb.innerHTML = a._seen ? "<b>✓ Riktig</b>, etter at du så løsningen." : "<b>✓ Alle tallsvar er riktige.</b>" + (E.deler.some(d => !d.svar) ? " Åpne løsningen for å sjekke de verbale delene." : ""); if (!(f0 >= v)) bset(x, v); }
    else { fb.innerHTML = "<b>✗ Ikke alt stemmer ennå.</b> Prøv igjen, ta et hint eller åpne løsningen."; if (!(f0 > 0)) bset(x, 0); }
    bankStatus(a, x); }
});
document.addEventListener("change", e => { const c = e.target.closest("[data-bs]"); if (c) { const a = c.closest(".bart"), n = a.querySelectorAll("[data-bs]").length; a.querySelector(".bpo").textContent = `${a.querySelectorAll("[data-bs]:checked").length} av ${n} steg`; } });
document.addEventListener("input", e => { const t = e.target; if (t.dataset && t.dataset.bnot != null) { S.bnot = S.bnot || {}; S.bnot[t.dataset.bnot] = t.value; save(); } if (t.id === "bq") { BF.q = t.value; clearTimeout(window._bqt); window._bqt = setTimeout(() => { const p = t.selectionStart; bankDraw(); const n = $("#bq"); if (n) { n.focus(); n.setSelectionRange(p, p); } }, 250); } });
document.addEventListener("keydown", e => { if (e.key !== "Enter" || !e.target.closest) return; const a = e.target.closest(".bart"); if (!a) return; if (e.target.dataset.bi != null) { e.preventDefault(); a.querySelector('[data-ba="sjekk"]').click(); } });
PAGES.oppgaver = () => `<h1>Oppgavebank</h1>
  <p>${bankItems().filter(x => x.gr[0] === x).length} oppgavetyper i fire nivåer, ordnet etter tema og læringsmål. Regneoppgavene og eksamensoppgavene får nye tall med «Samme type, nye tall». Løs på papir først. Står du fast, ta hint før løsning. Sjekk tallsvarene, eller åpne løsningen og kryss av stegene du faktisk hadde: minst 80 % regnes som løst.</p>
  <p class="small mute">Nivå 1 Grunnleggende: begreper og enkle utregninger · Nivå 2 Standard: én modell, ett sjokk · Nivå 3 Krevende: flere steg og tolkning · Nivå 4 Eksamenstrening: hele eksamensoppgaver med delspørsmål, kortsvar og drøfting. Alle oppgavene er laget for plattformen; UiO-oppgavene viser til Canvas.</p>
  <div id="bctl"></div><div id="blist"></div><p><button type="button" class="btn" id="bmore">Vis flere</button></p>`;
PAGES.grundig = () => {
  const ms = deepMods();
  return `<h1>Grundig gjennomgang</h1>
    <p>Lange gjennomganger med alle mellomregninger, talleksempler og øvingsoppgaver underveis. Les et avsnitt, løs oppgavene i teksten, og marker hvor godt avsnittet sitter. Modulene kommer i rekkefølge etter eksamensvekt.</p>
    <table class="stack"><thead><tr><th>Modul</th><th>Avsnitt</th><th>Oppgaver løst</th><th>Avsnitt forstått</th><th></th></tr></thead><tbody>
    ${MODS.map(m => { const d = DEEPD()[m.id]; if (!d) return `<tr>${td("Modul", `${m.id} ${m.title}`)}${td("Avsnitt", "–")}${td("Oppgaver løst", "–")}${td("Avsnitt forstått", "–")}${td("", '<span class="mute">Kommer</span>')}</tr>`;
      const c = deepCount(m.id), u = d.sections.filter((s, i) => ((S.secLvl || {})[`${m.id}-${i}`] || 0) >= 2).length;
      return `<tr>${td("Modul", `<b>${m.id} ${m.title}</b>`)}${td("Avsnitt", d.sections.length)}${td("Oppgaver løst", `${c.ok}/${c.n}`)}${td("Avsnitt forstått", `${u}/${d.sections.length}`)}${td("", `<a href="#g-${m.id.toLowerCase()}">Åpne →</a>`)}</tr>`; }).join("")}
    </tbody></table>${ms.length ? "" : '<p class="mute">Ingen gjennomganger ennå.</p>'}`;
};

function noteBox(id) {
  return `<textarea class="note-ta" data-note="${id}" aria-label="Notater for ${id}" placeholder="Skriv notater, spørsmål til seminaret, huskeregler …">${esc((S.notes || {})[id] || "")}</textarea>`;
}

// ---------- Trening ----------
// Hold et element på samme sted på skjermen mens innholdet rundt endres (ingen hopp)
function keepPos(anchor, fn) {
  const y0 = anchor.getBoundingClientRect().top; fn();
  const fix = () => { if (!anchor.isConnected) return; const d = anchor.getBoundingClientRect().top - y0; if (Math.abs(d) > 1) window.scrollBy(0, d); };
  fix(); requestAnimationFrame(fix);
}
// Ny oppgave: vis toppen av boksen rett under toppstripen hvis den er rullet ut av syne
function showTop(el) { const t = el.getBoundingClientRect().top; if (t < 60) window.scrollBy(0, t - 64); }
function drillBox(id, chooser) {
  return `<div class="drill card" data-dmod="${id}" data-choose="${chooser === "kind" ? "kind" : chooser ? 1 : ""}"></div>`;
}
function setBox(id) { return `<div class="pset card" data-smod="${id}"></div>`; }

// ---------- Treningsmotor: kandidater, nivå, prioritet ----------
const LV = { 1: "Lett", 2: "Middels", 3: "Vanskelig" };
const uqX = (id, i) => ((window.UQX || {})[id] || [])[i];
const uqLv = (id, i) => { const x = uqX(id, i); return x ? x[0] : 2; };
const genCache = {};
function genInfo(id) {
  if (!genCache[id]) genCache[id] = ((window.DRILL && DRILL[id]) || []).map(g => { try { const t = g(); return { lv: t.lv || ((window.DRILLX || {})[t.title] || {}).lv || 2, title: t.title }; } catch (e) { return { lv: 2, title: "?" }; } });
  return genCache[id];
}
const keyOf = r => r.t === "u" ? r.m + "-u" + r.i : r.t === "c" ? "c:" + r.k : "g:" + r.m + ":" + r.gi;
function rankOf(r) {
  if (r.t === "g") return ((S.gseen || {})[r.m + ":" + r.gi] || 0) ? 2 : 0;
  const x = r.t === "u" ? ((S.uq || {})[r.m] || {})[r.i] : (S.cseen || {})[r.k];
  return !x ? 0 : !x.s ? 1 : x.s < mreq() ? 2 : 3;
}
const lastT = r => { const x = r.t === "u" ? ((S.uq || {})[r.m] || {})[r.i] : r.t === "c" ? (S.cseen || {})[r.k] : null; return (x && x.t) || 0; };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function refs(mod, kind, lv) {
  const mods = mod === "ALL" ? MODS.map(m => m.id) : [mod], out = [], L = lv ? +lv : 0;
  if (kind === "viktige") { if (!L || L === 1) allConcepts().filter(c => (S.star || {})[c.k]).forEach(c => out.push({ t: "c", k: c.k, m: c.m, lv: 1 })); return out; }
  const wU = !kind || kind === "forstaelse", wC = !kind || kind === "begrep", wG = !kind || kind === "regning";
  mods.forEach(id => {
    if (wU) ((window.UQ || {})[id] || []).forEach((_, i) => { const l = uqLv(id, i); if (!L || l === L) out.push({ t: "u", m: id, i, lv: l }); });
    if (wC && (!L || L === 1)) allConcepts().filter(c => c.m === id).forEach(c => out.push({ t: "c", k: c.k, m: id, lv: 1 }));
    if (wG) genInfo(id).forEach((g, gi) => { if (!L || g.lv === L) out.push({ t: "g", m: id, gi, lv: g.lv }); });
  });
  return out;
}
let lastKey = "";
function pickOne(mod, kind, lv) {
  const all = refs(mod, kind, lv); if (!all.length) return null;
  let pool = all.length > 1 ? all.filter(r => keyOf(r) !== lastKey) : all;
  if (!kind) {
    const by = { g: pool.filter(r => r.t === "g"), u: pool.filter(r => r.t === "u"), c: pool.filter(r => r.t === "c") };
    const w = [["g", 0.4], ["u", 0.4], ["c", 0.2]].filter(([t]) => by[t].length);
    let x = Math.random() * w.reduce((a, b) => a + b[1], 0);
    for (const [t, p] of w) { if ((x -= p) <= 0) { pool = by[t]; break; } }
  }
  const best = Math.min(...pool.map(rankOf));
  let cand = pool.filter(r => rankOf(r) === best);
  if (best === 3) { cand.sort((a, b) => lastT(a) - lastT(b)); cand = cand.slice(0, Math.max(3, Math.ceil(cand.length / 4))); }
  const r = cand[Math.floor(Math.random() * cand.length)]; lastKey = keyOf(r); return r;
}
function conceptTask(right) {
  const all = allConcepts(), rnd = () => Math.random() - 0.5;
  const pool = [...all.filter(c => c.m === right.m && c.k !== right.k).sort(rnd), ...all.filter(c => c.m !== right.m).sort(rnd)].slice(0, 3);
  const opts = [right, ...pool].sort(rnd), rev = Math.random() < 0.5, note = ((S.cnote || {})[right.k] || "").trim(), mod = MODS.find(m => m.id === right.m);
  return { mc: true, ck: right.k, title: ((S.star || {})[right.k] ? "★ " : "") + (rev ? "Hvilket begrep?" : "Hva betyr begrepet?") + (note ? " · ✎ har notat" : ""),
    q: rev ? `Hvilket begrep passer med forklaringen?<br><em>${right.b}</em>` : `Hva betyr <strong>${right.a}</strong>?`,
    opts: opts.map(o => rev ? `<strong>${o.a}</strong>` : o.b), c: opts.indexOf(right), sol: `<strong>${right.a}</strong>: ${right.b}`,
    exp: `<p><b>Hvor begrepet hører hjemme:</b> ${right.m}${mod ? ` ${mod.title}` : ""}. Les begrepet i sammenheng i <a href="#${right.m.toLowerCase()}">modulen</a> for å se hvordan det brukes i modellene.</p>
      <p><b>De andre alternativene betyr noe annet:</b></p><ul>${pool.map(o => `<li><strong>${o.a}</strong> (${o.m}): ${o.b}</li>`).join("")}</ul>
      <p><b>Tips:</b> på eksamen holder det sjelden å gjengi definisjonen. Vis at du kan bruke begrepet: hva det påvirker i modellen, og hvilken vei.</p>${note ? `<p class="mute"><strong>Ditt notat:</strong> ${esc(note)}</p>` : ""}` };
}
// Desimalkomma i LaTeX må skrives {,} for å unngå mellomrom etter kommaet
const mathComma = h => h.replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, m => m.replace(/(\d),(\d)/g, "$1{,}$2"));
function build(r) {
  let t;
  if (r.t === "u") {
    const [q, opts, why] = UQ[r.m][r.i], order = shuffle(opts.map((_, k) => k)), x = ((S.uq || {})[r.m] || {})[r.i];
    t = { mc: true, uq: r.i, title: !x ? "Nytt" : !x.s ? "Repeter – feil sist" : x.s < mreq() ? "Én gang riktig" : "Mestret – repetisjon", q, opts: order.map(k => opts[k]), c: order.indexOf(0), sol: why, exp: (uqX(r.m, r.i) || [])[1] || "" };
  } else if (r.t === "c") t = conceptTask(allConcepts().find(c => c.k === r.k));
  else { t = DRILL[r.m][r.gi](); t.q = mathComma(t.q); t.sol = mathComma(t.sol); t.exp = mathComma(t.exp || ((window.DRILLX || {})[t.title] || {}).exp || ""); }
  t.lv = r.lv; t.ref = r; t.mod = r.m; return t;
}
function logUQ(id, i, ok) {
  S.uq = S.uq || {}; const m = S.uq[id] = S.uq[id] || {}; const x = m[i] = m[i] || { n: 0, s: 0 };
  x.n++; x.s = ok ? (x.s || 0) + 1 : 0; x.t = Date.now();
}
function record(r, ok) {
  if (r.t === "u") logUQ(r.m, r.i, ok);
  else if (r.t === "c") { S.cseen = S.cseen || {}; const x = S.cseen[r.k] = S.cseen[r.k] || { n: 0, s: 0 }; x.n++; x.s = ok ? x.s + 1 : 0; x.t = Date.now(); }
  else { S.gseen = S.gseen || {}; const k = r.m + ":" + r.gi; S.gseen[k] = (S.gseen[k] || 0) + 1; }
  logDrill(r.m, ok);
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
const typeName = t => t.uq != null ? "Forståelse" : t.mc ? "Begrep" : "Regning";
function taskBody(t) {
  return `<p style="margin:.2em 0"><span class="tag">${t.title}</span><span class="tag ${t.mc ? "" : "gen"}">${typeName(t)}</span><span class="tag lv${t.lv}">${LV[t.lv]}</span><span class="tag">${t.mod}</span></p>
    <div class="dq">${t.q}</div>
    ${t.mc ? `<div class="opts">${t.opts.map((o, j) => `<button type="button" data-dopt="${j}">${o}</button>`).join("")}</div>`
      : `<div class="dfields">${t.fields.map((fd, j) => `<label>${fd.label}<input inputmode="decimal" autocomplete="off" data-dfield="${j}"><span class="dres" data-dres="${j}"></span></label>`).join("")}</div>
         <p class="mute" style="font-size:14px">Bruk komma eller punktum. Svar med minst to desimaler der det trengs.</p>
         <div class="filters"><button type="button" class="pri" data-dact="check">Sjekk svar</button></div>`}
    <div class="dsol"></div>`;
}
const solHTML = (t, ok) => `<p class="why"><strong>${ok ? "Riktig!" : "Ikke helt."}</strong></p>
  <div class="ans">${t.mc ? (t.uq != null ? `<p style="margin:0"><b>Kort svar:</b> ${t.sol}</p>` : t.sol) : `<p class="small mute" style="margin:0 0 .3em"><b>Utregning</b></p>${t.sol}`}</div>
  ${t.exp ? `<div class="expl"><p class="small mute" style="margin:0 0 .3em"><b>Utfyllende forklaring</b></p>${t.exp}</div>` : ""}`;
// Retter et svar i et element som viser t. Returnerer ok eller null (ikke ferdig).
function answer(el, t, btn) {
  if (t.mc) {
    const j = +btn.dataset.dopt;
    el.querySelectorAll("[data-dopt]").forEach((x, k) => { x.disabled = true; if (k === t.c) x.classList.add("ok"); else if (k === j) x.classList.add("bad"); });
    return j === t.c;
  }
  let all = true;
  t.fields.forEach((fd, j) => {
    const inp = el.querySelector(`[data-dfield="${j}"]`), v = parseNum(inp.value), ok = !isNaN(v) && okNum(v, fd), r = el.querySelector(`[data-dres="${j}"]`);
    if (!ok) all = false;
    r.textContent = isNaN(v) ? "✗ mangler tall" : ok ? "✓" : `✗ fasit ${(Math.round(fd.ans * 100) / 100).toLocaleString("nb-NO")}`;
    r.className = "dres " + (ok ? "ok" : "bad");
  });
  el.querySelectorAll("[data-dfield]").forEach(i => i.disabled = true);
  return all;
}
const modSel = (attr, v, all) => `<select ${attr} aria-label="Modul">${all ? `<option value="ALL"${v === "ALL" ? " selected" : ""}>Alle moduler</option>` : ""}${MODS.map(m => `<option value="${m.id}"${m.id === v ? " selected" : ""}>${m.id} ${m.title}</option>`).join("")}</select>`;
const kindSel = (attr, v) => `<select ${attr} aria-label="Type"><option value="">Blandet</option>${[["forstaelse", "Forståelse"], ["begrep", "Begreper"], ["viktige", "Viktige begreper ★ (alle moduler)"], ["regning", "Regning"]].map(([k, n]) => `<option value="${k}"${v === k ? " selected" : ""}>${n}</option>`).join("")}</select>`;
const lvSel = (attr, v) => `<select ${attr} aria-label="Vanskelighetsgrad"><option value="">Alle nivåer</option>${[1, 2, 3].map(l => `<option value="${l}"${String(v) === String(l) ? " selected" : ""}>${LV[l]}</option>`).join("")}</select>`;

function mountDrills(root) {
  root.querySelectorAll(".drill").forEach(el => {
    if (el.dataset.mounted) return; el.dataset.mounted = "1";
    let id = el.dataset.dmod, kind = F.dkind || "", lv = F.dlv || "", task = null, done = false;
    const stat = () => { const d = drillStat(id); return `I dag: <b>${d.today}</b> · Totalt: <b>${d.n}</b>${d.n ? ` (${pct(d.ok / d.n)} % riktige)` : ""} · Riktige på rad: <b>${d.streak}</b>${UQN(id) ? ` · Forståelse mestret: <b>${uqMastered(id)}/${UQN(id)}</b> (sett ${uqSeen(id)})` : ""}`; };
    function draw() {
      const head = el.dataset.choose ? `<div class="filters" style="margin-top:0">${el.dataset.choose === "1" ? modSel('data-dsel="mod"', id) : ""}${kindSel('data-dsel="kind"', kind)}${lvSel('data-dsel="lv"', lv)}</div>` : "";
      if (kind === "viktige" && !allConcepts().some(c => (S.star || {})[c.k])) { el.innerHTML = `${head}<p>Du har ikke markert noen begreper som viktige ennå. Gå til <a href="#begreper">Begreper</a> og trykk ☆ på dem du vil øve ekstra på.</p>`; return; }
      const r = pickOne(id, kind, lv); done = false;
      if (!r) { el.innerHTML = `${head}<p class="mute">Ingen oppgaver passer valget. Prøv et annet nivå eller en annen type.</p>`; task = null; return; }
      task = build(r);
      el.innerHTML = `${head}<p class="readout" style="margin-top:0">${stat()}</p>${taskBody(task)}<div class="filters"><button type="button" data-dact="next">Hopp over / ny oppgave</button></div>`;
      renderMath(el);
    }
    function finish(ok) {
      if (!done) { done = true; record(task.ref, ok); }
      el.querySelector(".readout").innerHTML = stat();
      const sol = el.querySelector(".dsol");
      sol.innerHTML = solHTML(task, ok) + `<div class="filters"><button type="button" class="pri" data-dact="next">Neste oppgave →</button></div>`;
      renderMath(sol);
      const nb = sol.querySelector("[data-dact=next]"); if (nb) nb.focus({ preventScroll: true });
    }
    el.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b || !task) { if (b && b.dataset.dact === "next") draw(); return; }
      if (b.dataset.dact === "check" && !done) keepPos(b, () => finish(answer(el, task, b)));
      else if (b.dataset.dact === "next") { draw(); showTop(el); const f0 = el.querySelector("[data-dfield]"); if (f0) f0.focus({ preventScroll: true }); }
      else if (b.dataset.dopt != null && task.mc && !done) keepPos(b, () => finish(answer(el, task, b)));
    });
    el.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset.dfield != null && task && !done) { e.preventDefault(); keepPos(e.target, () => finish(answer(el, task))); } });
    el.addEventListener("change", e => {
      const d = e.target.dataset.dsel; if (!d) return;
      if (d === "mod") { id = e.target.value; F.dmod = id; } else if (d === "lv") { lv = e.target.value; F.dlv = lv; } else { kind = e.target.value; F.dkind = kind; }
      draw();
    });
    draw();
  });
}

// ---------- Øvingssett ----------
const SETS = {};
function makeSet(cfg, only) {
  let pool = only ? only.slice() : refs(cfg.mod, cfg.kind, cfg.lv);
  const key = r => [rankOf(r), rankOf(r) === 3 ? lastT(r) : Math.random()];
  pool = pool.map(r => [key(r), r]).sort((a, b) => a[0][0] - b[0][0] || a[0][1] - b[0][1]).map(x => x[1]);
  let list = pool.slice(0, cfg.n);
  const gens = pool.filter(r => r.t === "g");
  while (list.length < cfg.n && gens.length) list.push(gens[list.length % gens.length]);
  return { cfg, list, i: 0, res: [], task: null, done: false };
}
function mountSets(root) {
  root.querySelectorAll(".pset").forEach(el => {
    if (el.dataset.mounted) return; el.dataset.mounted = "1";
    const bid = el.dataset.smod;
    let st = SETS[bid] || null;
    const cfg = st ? st.cfg : { mod: bid === "TOP" ? "ALL" : bid, kind: "", lv: "", n: 20 };
    function setup() {
      const all = refs(cfg.mod, cfg.kind, cfg.lv), unseen = all.filter(r => rankOf(r) === 0).length, wrong = all.filter(r => rankOf(r) === 1).length, gens = all.some(r => r.t === "g");
      el.innerHTML = `<h3 style="margin-top:0">Øvingssett</h3>
        <p class="small mute" style="margin-top:0">Velg hva du vil øve på og hvor mange spørsmål. Spørsmål du ikke har sett før, kommer først, deretter de du svarte feil på sist. Til slutt får du poengsum og gjennomgang.</p>
        <div class="filters">${modSel('data-sc="mod"', cfg.mod, true)}${kindSel('data-sc="kind"', cfg.kind)}${lvSel('data-sc="lv"', cfg.lv)}
          <select data-sc="n" aria-label="Antall spørsmål">${[5, 10, 15, 20, 30, 50, 100].map(n => `<option${n === cfg.n ? " selected" : ""}>${n}</option>`).join("")}</select>
          <button type="button" class="pri" data-sa="start"${all.length ? "" : " disabled"}>Start sett</button></div>
        <p class="small mute">${all.length} spørsmål og oppgavetyper passer valget · <b>${unseen}</b> ikke sett · ${wrong} feil sist${gens ? " · regneoppgaver får nye tall hver gang" : ""}.</p>`;
    }
    function show() {
      const t = st.task = build(st.list[st.i]); st.done = false;
      const right = st.res.filter(x => x.ok).length;
      el.innerHTML = `<div class="setbar"><b>Spørsmål ${st.i + 1} av ${st.list.length}</b><span class="mute small">${right} riktige så langt</span><span class="spacer"></span><button type="button" data-sa="quit">Avslutt settet</button></div>
        <div class="track thin"><div class="fill" style="width:${pct(st.i / st.list.length)}%"></div></div>${taskBody(t)}`;
      renderMath(el);
      const f0 = el.querySelector("[data-dfield]"); if (f0) f0.focus({ preventScroll: true });
    }
    function finish(ok) {
      if (st.done) return; st.done = true; record(st.task.ref, ok); st.res.push({ ok, ref: st.task.ref, task: st.task });
      const last = st.i + 1 >= st.list.length, sol = el.querySelector(".dsol");
      sol.innerHTML = solHTML(st.task, ok) + `<div class="filters"><button type="button" class="pri" data-sa="${last ? "end" : "next"}">${last ? "Se resultat" : `Neste (${st.i + 2} av ${st.list.length}) →`}</button></div>`;
      renderMath(sol); sol.querySelector("[data-sa]").focus({ preventScroll: true });
    }
    function summary() {
      const n = st.res.length, right = st.res.filter(x => x.ok).length, wrong = st.res.filter(x => !x.ok);
      const byLv = [1, 2, 3].map(l => { const r = st.res.filter(x => x.ref.lv === l); return r.length ? `${LV[l]}: ${r.filter(x => x.ok).length}/${r.length}` : ""; }).filter(Boolean).join(" · ");
      el.innerHTML = `<h3 style="margin-top:0">Resultat</h3>
        <div class="kpis"><div class="card"><p class="big">${right}<small>/${n}</small></p><p>riktige</p></div><div class="card"><p class="big">${n ? pct(right / n) : 0}<small>%</small></p><p>treff</p></div></div>
        <p class="small mute">${byLv}</p>
        ${wrong.length ? `<h4>Gå gjennom de du bommet på</h4>${wrong.map((x, k) => `<details class="rev"><summary>${k + 1}. ${typeName(x.task)} · ${LV[x.ref.lv]} · ${x.ref.m}</summary><div class="dq">${x.task.q}</div>${x.task.mc ? `<p><b>Riktig svar:</b> ${x.task.opts[x.task.c]}</p>` : `<p><b>Fasit:</b> ${x.task.fields.map(fd => `${fd.label} = ${(Math.round(fd.ans * 100) / 100).toLocaleString("nb-NO")}`).join(", ")}</p>`}${solHTML(x.task, false).replace(/<p class="why">[\s\S]*?<\/p>/, "")}</details>`).join("")}` : `<p class="callout ok">Alle riktige!</p>`}
        <div class="filters"><button type="button" class="pri" data-sa="again">Nytt sett med samme oppsett</button>${wrong.length ? `<button type="button" data-sa="retry">Øv på de ${wrong.length} feile</button>` : ""}<button type="button" data-sa="setup">Endre oppsett</button></div>`;
      renderMath(el);
    }
    const start = only => { st = SETS[bid] = makeSet(Object.assign({}, cfg), only); if (!st.list.length) { st = SETS[bid] = null; setup(); return; } show(); };
    el.addEventListener("change", e => { const k = e.target.dataset.sc; if (!k) return; cfg[k] = k === "n" ? +e.target.value : e.target.value; setup(); });
    el.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return; const a = b.dataset.sa;
      if (a === "start" || a === "again") start();
      else if (a === "retry") { const only = st.res.filter(x => !x.ok).map(x => x.ref); cfg.n = only.length; start(only); }
      else if (a === "setup" || a === "quit") { st = SETS[bid] = null; setup(); }
      else if (a === "next") { st.i++; show(); showTop(el); }
      else if (a === "end") { summary(); showTop(el); }
      else if (st && st.task && !st.done && (b.dataset.dact === "check" || b.dataset.dopt != null)) keepPos(b, () => finish(answer(el, st.task, b)));
    });
    el.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.dataset.dfield != null && st && !st.done) { e.preventDefault(); keepPos(e.target, () => finish(answer(el, st.task))); } });
    if (!st) setup(); else if (st.i >= st.list.length || (st.done && st.i + 1 >= st.list.length && st.res.length === st.list.length)) summary(); else show();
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
    let rows = ALLTASKS.filter(t => (!F.tmod || t.mod === F.tmod) && (!F.tlev || String(t.level) === F.tlev) && (!F.tsrc || t.src === F.tsrc) &&
      (!F.tstat || (F.tstat === "open" ? !(S.tasks[t.id] && S.tasks[t.id].solved) : S.tasks[t.id] && S.tasks[t.id].hard)));
    if (F.tsort) rows.sort((a, b) => F.tsort === "up" ? a.level - b.level : b.level - a.level);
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
  const mod = MODULES[h.toUpperCase()], gm = /^g-/.test(h) && MODULES[h.slice(2).toUpperCase()];
  v.innerHTML = PAGES[h] ? PAGES[h]() : gm && DEEPD()[gm.id] ? deepPage(gm) : mod ? modulePage(mod) : PAGES.dashboard();
  $("#nav").classList.remove("open");
  document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + h || !!(mod && a.getAttribute("href") === "#modeller") || !!(gm && a.getAttribute("href") === "#grundig")));
  Object.keys(F).forEach(k => { const s = v.querySelector(`[data-filter="${k}"]`); if (s) { if (s.type === "checkbox") s.checked = !!F[k]; else s.value = F[k]; } });
  fillLists();
  WIDGETS.mount(v);
  mountDrills(v); mountSets(v); if (v.querySelector(".deep")) ixApply(); if ($("#bctl")) bankDraw();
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
  if (j) { e.preventDefault(); const id = j.dataset.jump, s = document.getElementById(id);
    if (s) s.scrollIntoView({ behavior: "smooth" });
    else { const h = j.getAttribute("href"); if (h && h !== location.hash) { location.hash = h; setTimeout(() => { const t = document.getElementById(id); if (t) t.scrollIntoView(); }, 80); } }
    return; }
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
