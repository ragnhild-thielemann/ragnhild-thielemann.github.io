/* STK2100 studieplattform – applikasjonslogikk (vanilla JS, ingen byggesteg).
   All fremdrift lagres i localStorage under nøkkelen KEY. */
(function () {
  'use strict';
  const S = window.STK;
  const KEY = 'stk2100.v27.state';
  const EXAM_DATE = new Date('2027-05-26T15:00:00+02:00');
  const EX_STATES = ['Ikke påbegynt', 'Påbegynt', 'Løst med hjelp', 'Løst selvstendig', 'Behersket'];
  const MOD_STATES = ['Ikke startet', 'Påbegynt', 'Behersket'];
  const INTERVALS = [1, 3, 7, 14, 30, 60]; // dager mellom repetisjoner

  /* ---------- tilstand ---------- */
  function blank() {
    return { v: 1, modules: {}, ex: {}, exam: {}, tasks: {}, quiz: {}, notes: {}, check: {}, sessions: [], log: [], read: {}, settings: {}, pageNotes: {}, itemNotes: {}, stars: {}, quizCur: {}, quizStat: {} };
  }
  S.modules.forEach(m => { const more = (S.quizMore || {})[m.id]; if (more && !m.__qm) { m.quiz = m.quiz.concat(more); m.__qm = 1; } });
  let st;
  try { st = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { st = blank(); }
  // Engangsflytting av lagret fremgang fra den tidligere modul 4 til den sammenslåtte modul 3 (desember 2026).
  function migrate34() {
    if (st.__m34) return; const qo = S.m34QuizOffset || 0, co = S.m34CheckOffset || 0;
    const renum = t => typeof t === 'string' ? t.replace(/\b(Modul(?:ene)?) (\d{1,2})\b/g, (m, w, n) => w + ' ' + (+n <= 3 ? n : +n - 1)) : t;
    const rk = k => k.replace(/^deep:m04:(\d+)$/, 'deep:m03:m4-$1').replace(/modul\/m04\/grundig\/(\d+)/, 'modul/m03/grundig/m4-$1').replace(/modul\/m04\b/, 'modul/m03').replace(/^(\w+):m04(?=:|$)/, '$1:m03');
    const remapObj = (o, merge) => { if (!o) return; Object.keys(o).forEach(k => { const n = rk(k); const v = o[k];
      if (v && typeof v === 'object') { if (v.href && v.href.startsWith('#/')) v.href = '#/' + rk(v.href.slice(2)); if (v.title) v.title = renum(v.title); }
      if (n !== k) { if (o[n] && merge) o[n] = merge(o[n], v); else o[n] = v; delete o[k]; } }); };
    const A = st.modules.m03, B = st.modules.m04;
    if (B) { if (!A) st.modules.m03 = B; else {
      A.status = A.status && B.status ? Math.min(A.status, B.status) : Math.max(A.status, B.status); A.hard = A.hard || B.hard;
      A.last = [A.last, B.last].filter(Boolean).sort().pop() || null; A.level = Math.min(A.level || 0, B.level || 0);
      A.reviews = (A.reviews || []).concat(B.reviews || []).sort((x, y) => (x.t < y.t ? -1 : 1)); }
      delete st.modules.m04; }
    const qB = st.quiz.m04; if (qB) { const qA = st.quiz.m03; const shift = a => { const o = {}; Object.entries(a || {}).forEach(([i, j]) => { o[+i + qo] = j; }); return o; };
      (qB.history || []).forEach(h => { h.ans = shift(h.ans); });
      if (!qA) st.quiz.m03 = qB; else { qA.history = (qA.history || []).concat(qB.history || []).sort((x, y) => (x.t < y.t ? -1 : 1)); qA.attempts = (qA.attempts || 0) + (qB.attempts || 0);
        if (qB.n && (!qA.n || qB.best / qB.n > qA.best / qA.n)) { qA.best = qB.best; qA.n = qB.n; } }
      delete st.quiz.m04; }
    if (st.quizStat && st.quizStat.m04) { const t = st.quizStat.m03 = st.quizStat.m03 || {}; Object.entries(st.quizStat.m04).forEach(([i, v]) => { t[+i + qo] = v; }); delete st.quizStat.m04; }
    if (st.quizCur) delete st.quizCur.m04;
    Object.keys(st.check || {}).forEach(k => { const m = /^m04:(\d+)$/.exec(k); if (m) { st.check['m03:' + (+m[1] + co)] = st.check[k]; delete st.check[k]; } });
    const joinNote = (a, b) => ({ text: (a.text || '') + '\n\n' + (b.text || ''), title: a.title, t: [a.t, b.t].sort().pop() });
    remapObj(st.pageNotes, joinNote); remapObj(st.itemNotes, joinNote); remapObj(st.stars, a => a);
    (st.sessions || []).forEach(x => { if (x.mod === 'm04') x.mod = 'm03'; });
    st.__m34 = 1; save();
  }
  let dbDoc = null, saveT = null, storeMode = 'lokalt i denne nettleseren';
  const bootTs = st.ts || 0; let pending = false;
  function saveStatus(t) { const f = document.querySelector('.nav-foot'); if (f) f.innerHTML = t; }
  const fmtT = () => new Date().toLocaleTimeString('nb-NO', { hour: '2-digit', minute: '2-digit' });
  function pushCloud() { if (!dbDoc) return; pending = false; const ts = st.ts; dbDoc.set({ json: JSON.stringify(st), ts }).then(() => saveStatus(`Fremdrift lagret på Claude-kontoen din ✓ <span class="faint">kl. ${fmtT()}</span>`)).catch(() => saveStatus('<b>Kunne ikke lagre på kontoen akkurat nå</b> – lagret lokalt. Prøver igjen ved neste endring.')); }
  function save() { st.ts = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { console.warn('Kunne ikke lagre', e); }
    clearTimeout(saveT); if (dbDoc) { pending = true; saveT = setTimeout(pushCloud, 1200); } }
  const flush = () => { if (pending) { clearTimeout(saveT); pushCloud(); } };
  window.addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
  // Lagring på Claude-kontoen (når siden kjører som artefakt på claude.ai): én privat rad per bruker, nyeste vinner.
  (async () => { try {
    const db = await window.claude?.use?.('db'), user = await window.claude?.use?.('user'); if (!db || !user) return;
    const id = await user.id(); if (!id) return; const doc = db.doc('data/users/' + id + '/state');
    const snap = await doc.get();
    /* Skyen vinner hvis den er endret etter det denne enheten sist hadde (bootTs) – da kan ikke en tom eller gammel lokal kopi overskrive lagret progresjon. */
    if (snap.exists) { const d = snap.data(); if (d && d.json && (d.ts || 0) > bootTs) { const r = JSON.parse(d.json); if (r && r.modules) { st = Object.assign(blank(), r); try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { } dbDoc = doc; rerender(); } }
      else { dbDoc = doc; if ((st.ts || 0) > ((d && d.ts) || 0)) pushCloud(); } }
    else { dbDoc = doc; if (!snap.metadata?.fromCache && st.ts) pushCloud(); }
    dbDoc = doc; storeMode = 'på Claude-kontoen din (og lokalt)'; saveStatus(`Fremdrift lagres på Claude-kontoen din ✓ <span class="faint">(hentet kl. ${fmtT()})</span>`);
  } catch (e) { } })();
  function log(msg) { st.log.unshift({ t: new Date().toISOString(), msg }); if (st.log.length > 600) st.log.length = 600; }
  function mod(id) { if (!st.modules[id]) st.modules[id] = { status: 0, hard: false, last: null, level: 0, reviews: [] }; return st.modules[id]; }
  function touch(id) { const m = mod(id); m.last = new Date().toISOString(); if (m.status === 0) m.status = 1; }

  migrate34();
  /* ---------- hjelpere ---------- */
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const parseD = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const fmt = d => d.toLocaleDateString('nb-NO', { day: 'numeric', month: 'short' });
  const fmtL = d => d.toLocaleDateString('nb-NO', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const daysBetween = (a, b) => Math.round((b - a) / 86400000);
  const modById = id => S.modules.find(m => m.id === id);
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const SRC = () => window.STK.sources;
  function here(url, label) { const l = SRC().local(url); return l ? ` <a class="here" href="#/les/${encodeURIComponent(l)}">${label || 'les her'}</a>` : ''; }
  const defaultSrc = () => (location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) ? 'local' : 'web';
  const eslLink = p => `#/les/${encodeURIComponent('kilder/boker/ESL.pdf')}/${p}`;
  function renderMath(el) {
    if (window.renderMathInElement) {
      renderMathInElement(el, {
        delimiters: [{ left: '$$', right: '$$', display: true }, { left: '\\[', right: '\\]', display: true }, { left: '$', right: '$', display: false }, { left: '\\(', right: '\\)', display: false }],
        throwOnError: false, strict: 'ignore', macros: { '\\R': '\\mathbb{R}', '\\E': '\\operatorname{E}', '\\Var': '\\operatorname{Var}', '\\Cov': '\\operatorname{Cov}', '\\tr': '\\operatorname{tr}', '\\argmin': '\\operatorname*{arg\\,min}', '\\argmax': '\\operatorname*{arg\\,max}', '\\bbeta': '\\boldsymbol{\\beta}', '\\bX': '\\mathbf{X}', '\\by': '\\mathbf{y}', '\\bx': '\\mathbf{x}', '\\bI': '\\mathbf{I}', '\\bH': '\\mathbf{H}', '\\bW': '\\mathbf{W}', '\\bS': '\\mathbf{S}' }
      });
    }
  }

  /* ---------- avledet statistikk ---------- */
  const bankFor = id => (S.bank || []).filter(e => e.mod === id);
  function modAllEx(m) { return (m.exercises || []).map(e => Object.assign({ mod: m.id }, e)).concat(bankFor(m.id)); }
  function allExercises() { const out = []; S.modules.forEach(m => modAllEx(m).forEach(e => out.push(e))); (S.mathEx || []).forEach(e => out.push(Object.assign({ mod: 'matte' }, e))); return out; }
  function planTasks() { const out = []; S.plan.weeks.forEach(w => w.tasks.forEach(t => out.push(Object.assign({ week: w }, t)))); return out; }
  function moduleProgress(m) {
    const ex = modAllEx(m); const ck = m.checklist || [];
    const exDone = ex.filter(e => (st.ex[e.id] || 0) >= 3).length;
    const ckDone = ck.filter((_, i) => st.check[m.id + ':' + i]).length;
    const q = st.quiz[m.id]; const qs = q ? q.best / q.n : 0;
    const status = mod(m.id).status;
    // vekting: status 30 %, sjekkliste 30 %, egne oppgaver 25 %, quiz 15 %
    return Math.round(30 * status / 2 + 30 * (ck.length ? ckDone / ck.length : 0) + 25 * (ex.length ? exDone / ex.length : 0) + 15 * qs);
  }
  function overall() { const ms = S.modules; return ms.length ? Math.round(ms.reduce((a, m) => a + moduleProgress(m), 0) / ms.length) : 0; }
  function reviewInfo(m) {
    const s = mod(m.id); if (!s.last || s.status === 0) return null;
    let iv = INTERVALS[Math.min(s.level, INTERVALS.length - 1)]; if (s.hard) iv = Math.max(1, Math.floor(iv / 2));
    const due = addDays(new Date(s.last), iv); due.setHours(0, 0, 0, 0);
    const over = daysBetween(due, today());
    const q = st.quiz[m.id]; const weak = q ? 1 - q.best / q.n : 0.5;
    const prio = (over >= 0 ? over + 1 : over / 3) * (s.hard ? 2 : 1) + 2 * weak;
    return { due, over, prio, iv };
  }
  function currentWeek() { const t = today(); return S.plan.weeks.find(w => { const a = parseD(w.start); return t >= a && t < addDays(a, 7); }) || (t < parseD(S.plan.weeks[0].start) ? S.plan.weeks[0] : null); }

  /* ---------- ruting ---------- */
  const routes = { notater, merket, dashboard, plan, moduler, modul, matte, oppgaver, eksamen, repetisjon, progresjon, kilder, bibliotek, les, modeller: a => window.TRAIN ? window.TRAIN.modellerPage(a) : '', trening: () => window.TRAIN ? window.TRAIN.treningPage() : '' };
  function route() {
    const h = location.hash.replace(/^#\/?/, '') || 'dashboard';
    const [name, arg, arg2, arg3] = h.split('/');
    const fn = routes[name] || dashboard;
    const app = $('#app'); app.innerHTML = fn(arg, arg2) || ''; renderMath(app); try { autoLink(app); } catch (e) { } if (window.TRAIN) window.TRAIN.mount(app); bind(app, name, arg, arg2, arg3);
    document.querySelectorAll('.sidebar a').forEach(a => a.classList.toggle('active', a.dataset.nav === (name === 'modul' ? 'moduler' : name === 'les' ? 'bibliotek' : name)));
    $('#sidebar').classList.remove('open');
    if (!arg2) window.scrollTo(0, 0);
    countdown();
    syncNotePanel();
  }
  function rerender() { const y = window.scrollY; route(); window.scrollTo(0, y); }
  window.addEventListener('hashchange', route);
  $('#menuBtn').addEventListener('click', () => $('#sidebar').classList.toggle('open'));

  function countdown() {
    const d = daysBetween(today(), new Date(2027, 4, 26));
    $('#countdown').innerHTML = d >= 0 ? `<span class="cd-long">Eksamen ons. 26. mai 2027 kl. 15–19 · </span><b>${d} dager</b> igjen` : 'Eksamen er gjennomført';
  }

  /* ---------- felles komponenter ---------- */
  const statusPill = (s, labels = EX_STATES) => `<span class="pill-status st-${labels === MOD_STATES ? [0, 2, 4][s] : s}">${labels[s]}</span>`;
  function askBtns(key) { return `<span class="askbtns"><button class="btn sm ask" data-askctx="${esc(key)}" data-askq="more" title="Få en mer utfyllende forklaring fra Claude">Forklar mer</button><button class="btn sm ask" data-askctx="${esc(key)}" title="Chat med Claude om dette">Spør Claude</button></span>`; }
  function star(key, title, href) {
    const on = !!st.stars[key];
    return `<button class="star${on ? ' on' : ''}" data-act="star" data-id="${esc(key)}" data-title="${esc(String(title).replace(/<[^>]+>/g, ''))}" data-href="${esc(href)}" aria-pressed="${on}" title="${on ? 'Fjern stjerne' : 'Stjernemerk'}">${on ? '★' : '☆'}</button>`;
  }
  function itemNote(key, label) {
    const n = st.itemNotes[key]; const has = n && n.text && n.text.trim();
    return `<details class="mynote"${has ? ' open' : ''}><summary>${label || 'Mine notater'}${has ? ' <span class="dot" title="Har notat"></span>' : ''}</summary><div class="inner"><textarea data-act="itemnote" data-id="${esc(key)}" placeholder="Egne løsningsforsøk, feil du gjorde, spørsmål til gruppetimen …">${esc(has ? n.text : '')}</textarea></div></details>`;
  }
  function solvedBadge(v) { return v >= 3 ? `<span class="solved-badge">✓ ${v === 4 ? 'Behersket' : 'Løst'}</span>` : v === 2 ? '<span class="solved-badge help">✓ Løst med hjelp</span>' : v === 1 ? '<span class="solved-badge started">Påbegynt</span>' : ''; }
  function refreshExMark(kind, id) { const v = (kind === 'ex' ? st.ex : st.exam)[id] || 0;
    if (kind === 'ex') { const el = document.getElementById('ex-' + id); if (!el) return; el.className = el.className.replace(/\bexst\d\b/, '') + ' exst' + v; const h = el.querySelector('.ex-head'); const old = h.querySelector('.solved-badge'); if (old) old.remove(); const sp = h.querySelector('.spacer'); if (sp) sp.insertAdjacentHTML('beforebegin', solvedBadge(v)); const md = h.querySelector('.markdone'); if (md && v >= 3) md.remove(); const sel = h.querySelector('select[data-act=exstatus]'); if (sel) sel.value = v; }
    else { document.querySelectorAll(`select[data-act=exstatus][data-kind=exam][data-id="${id}"]`).forEach(sel => { const tr = sel.closest('tr'); if (tr) { tr.className = tr.className.replace(/\bexst\d\b/, '') + ' exst' + v; } const td = sel.parentElement, ob = td.querySelector('.solved-badge'); if (ob) ob.remove(); sel.insertAdjacentHTML('beforebegin', solvedBadge(v)); }); } }
  function exStatusSelect(kind, id) {
    const v = (kind === 'ex' ? st.ex : st.exam)[id] || 0;
    return `<select data-act="exstatus" data-kind="${kind}" data-id="${esc(id)}">${EX_STATES.map((l, i) => `<option value="${i}" ${i === v ? 'selected' : ''}>${l}</option>`).join('')}</select>`;
  }
  function progressBar(p, ok) { return `<div class="bar ${ok ? 'ok' : ''}"><i style="width:${p}%"></i></div>`; }
  function srcTag(e) { if (!e.src) return '<span class="tag gen">Generert oppgave</span>'; return `<span class="tag uio">${e.kind === 'uke' ? 'Ukeoppgave' : e.kind === 'ekstra' ? 'Ekstraoppgave' : 'Lærebok'} · ${esc(e.src)}</span>`; }
  function exerciseHTML(e, showMod) {
    const m = modById(e.mod);
    const modTag = e.mod === 'matte' ? `<a class="tag" href="#/matte/oppgaver">Matematisk fundament: ${esc(e.topic)}</a>` : (m ? `<a class="tag" href="#/modul/${m.id}/oppgaver">Modul ${m.num}: ${esc(m.short)}</a>` : '');
    const sv = st.ex[e.id] || 0;
    return `<div class="exercise exst${sv}" id="ex-${e.id}">
      <div class="ex-head">${star('ex:' + e.id, (e.mod === 'matte' ? 'Matteoppgave: ' : 'Oppgave: ') + e.title, e.mod === 'matte' ? '#/matte/oppgaver' : '#/modul/' + e.mod + '/oppgaver')}<span class="lvl lvl${e.level}">Nivå ${e.level}</span><b>${e.title}</b>
        ${srcTag(e)}${showMod ? modTag : ''}
        ${solvedBadge(sv)}<span class="spacer"></span>${tagBar('ex:' + e.id)}<button class="btn sm ask" data-askctx="ex:${esc(e.id)}" title="Spør Claude om oppgaven">Spør Claude</button>${sv < 3 ? `<button class="btn sm markdone" data-act="markdone" data-id="${esc(e.id)}" title="Merk oppgaven som løst selvstendig">✓ Merk som løst</button>` : ''}${exStatusSelect('ex', e.id)}</div>
      ${e.src ? `<div class="small faint">${e.kind === 'uke' ? `Gitt som ukeoppgave ${esc(e.week || '')} i STK2100 v26. ` : e.kind === 'ekstra' ? (e.week ? `UiOs ekstraoppgave (exer.pdf), gitt ${esc(e.week)} i v26. ` : 'UiOs ekstraoppgave (exer.pdf), ikke gitt som ukeoppgave i v26. ') : 'Lærebokoppgave som ikke var ukeoppgave i v26. '}Oppgaveteksten er omformulert på norsk; originalen står i ${/^ESL/.test(e.src) ? '<a href="https://hastie.su.domains/ElemStatLearn/" target="_blank" rel="noopener">ESL</a>' : /^ISLR/.test(e.src) ? '<a href="https://www.statlearning.com/" target="_blank" rel="noopener">ISLR</a>' : 'kilden'}. Løsningen er skrevet for plattformen${e.data ? '; tallene er regnet ut på de ekte datasettene' : ''}.${e.ext ? ` UiO-løsning: ${e.ext.map(x => `<a href="${x.url}" target="_blank" rel="noopener">${esc(x.t)}</a>`).join(', ')}.` : ''}</div>` : ''}
      <div class="prose">${e.q}</div>
      ${e.hint ? `<details><summary>Hint</summary><div class="inner prose">${e.hint}</div></details>` : ''}
      <details class="solution"><summary>Vis løsning (prøv selv først)</summary><div class="inner prose">${e.sol}</div></details>
      ${itemNote('ex:' + e.id)}
    </div>`;
  }
  function examRef(id) { const x = S.exams.find(e => e.id === id); if (!x) return ''; return `<li><span class="tag uio">UiO ${x.year}</span> <b>Oppgave ${x.problem}${x.parts ? ' ' + x.parts : ''}</b> – ${x.title}. <a href="${x.exam}" target="_blank" rel="noopener">Oppgavetekst</a>${here(x.exam)}${x.sol ? ` · <a href="${x.sol}" target="_blank" rel="noopener">Løsningsforslag</a>${here(x.sol)}` : ' · <span class="faint">ingen løsning publisert</span>'} ${statusPill((st.exam[x.id] || 0))}</li>`; }

  /* ---------- 1. Dashboard ---------- */
  /* ---------- Lenker til oppgaver som nevnes i teksten ---------- */
  function flashEl(el) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }
  const LINKRE = /([Ee]kstraoppgave)\s+(\d+)([a-z](?![a-zæøå]))?|([Ee]ksamen(?:en)?)\s+(\d{4}),?\s+oppgave\s+(\d+)([a-z](?![a-zæøå]))?/g;
  function linkFor(m) { if (m[1]) { const e = allExercises().find(x => x.src === 'Ekstraoppgave ' + m[2]); return e ? { href: `#/modul/${e.mod}/oppgaver/ex-${e.id}`, title: 'Gå til ' + e.src + ': ' + e.title.replace(/\$[^$]*\$/g, '…') } : null; }
    const x = S.exams.find(y => y.year === +m[5] && y.problem === +m[6]); return x ? { href: `#/eksamen/${x.id}`, title: `Gå til eksamen ${x.year}, oppgave ${x.problem}: ${x.title}` } : null; }
  function autoLink(root) { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const nodes = []; let n;
    while ((n = w.nextNode())) { if (!n.parentElement || n.parentElement.closest('a, button, textarea, select, script, .katex, .tglink-off')) continue; LINKRE.lastIndex = 0; if (LINKRE.test(n.textContent)) nodes.push(n); }
    nodes.forEach(n => { const t = n.textContent; const frag = document.createDocumentFragment(); let last = 0; LINKRE.lastIndex = 0; let m, any = false;
      while ((m = LINKRE.exec(t))) { const l = linkFor(m); if (!l) continue; any = true; frag.appendChild(document.createTextNode(t.slice(last, m.index))); const a = document.createElement('a'); a.href = l.href; a.className = 'xref'; a.title = l.title; a.textContent = m[0]; frag.appendChild(a); last = m.index + m[0].length; }
      if (any) { frag.appendChild(document.createTextNode(t.slice(last))); n.replaceWith(frag); } }); }
  window.STKAutoLink = autoLink;
  /* ---------- Merking av oppgaver: lett / må se mer på / vanskelig / viktig ---------- */
  const TAGS = [['vansk', 'Vanskelig'], ['mer', 'Må se mer på'], ['viktig', 'Viktig'], ['lett', 'Lett']];
  const tagsOf = key => (st.tags || {})[key] || {};
  function tagBar(key) { const t = tagsOf(key); return `<span class="tagbar" data-tk="${esc(key)}" title="Merk oppgaven">${TAGS.map(([k, l]) => `<button type="button" class="tg tg-${k}${t[k] ? ' on' : ''}" data-tg="${k}">${l}</button>`).join('')}</span>`; }
  function tagMini(key) { const t = tagsOf(key); return TAGS.filter(([k]) => t[k]).map(([k, l]) => `<span class="tgmini tg-${k}">${l}</span>`).join(''); }
  window.STKTags = { bar: tagBar, mini: tagMini, note: (key, label) => itemNote(key, label) };
  document.addEventListener('click', e => { const b = e.target.closest('[data-tg]'); if (!b) return; e.preventDefault(); e.stopPropagation();
    const key = b.closest('[data-tk]').dataset.tk, k = b.dataset.tg; st.tags = st.tags || {}; const t = st.tags[key] = st.tags[key] || {};
    if (t[k]) delete t[k]; else { t[k] = new Date().toISOString(); if (k === 'lett') delete t.vansk; if (k === 'vansk') delete t.lett; }
    if (!Object.keys(t).length) delete st.tags[key]; save();
    document.querySelectorAll(`[data-tk="${CSS.escape(key)}"]`).forEach(bar => bar.querySelectorAll('[data-tg]').forEach(x => x.classList.toggle('on', !!tagsOf(key)[x.dataset.tg])));
    document.querySelectorAll(`[data-tmini="${CSS.escape(key)}"]`).forEach(x => { x.innerHTML = tagMini(key); });
    const tabs = document.querySelector('.tagtabs'); if (tabs) tabs.outerHTML = tagTabsHTML(tabs.dataset.cur); }, true);
  function taggedItems(tag) { return Object.entries(st.tags || {}).filter(([k, v]) => v[tag]).sort((a, b) => (b[1][tag] > a[1][tag] ? 1 : -1)).map(([k]) => k); }
  function tagTabsHTML(cur) { return `<div class="tagtabs hubtabs" data-cur="${cur}">${TAGS.map(([k, l]) => `<a href="#/merket/${k}" class="${k === cur ? 'on' : ''} tg-${k}">${l} <span class="cnt">${taggedItems(k).length}</span></a>`).join('')}</div>`; }
  function merket(tag) {
    tag = TAGS.find(t => t[0] === tag) ? tag : 'vansk'; const keys = taggedItems(tag); const T = window.TRAIN;
    const items = keys.map(key => { const [type, ...rest] = key.split(':'); const id = rest.join(':');
      if (type === 'ex') { const e = allExercises().find(x => x.id === id); return e ? { mod: e.mod, html: exerciseHTML(e) } : null; }
      if (type === 'exam') { const x = S.exams.find(y => y.id === id); return x ? { mod: x.topics[0], html: `<div class="card"><div class="row"><b>Eksamen ${x.year}, oppgave ${x.problem}: ${esc(x.title)}</b><span class="spacer"></span>${tagBar(key)}</div><p class="small">${x.desc || ''}</p><p class="small">Temaer: ${x.topics.map(t => `<a href="#/modul/${t}">M${modById(t) ? modById(t).num : t}</a>`).join(', ')} · <a href="#/eksamen">Til eksamensoversikten</a></p>${solvedBadge(st.exam[x.id] || 0)}${exStatusSelect('exam', x.id)}${itemNote(key, 'Notat til oppgaven')}</div>` } : null; }
      if (type === 'inl') { const [mid, cid] = id.split(':'); const d = S.deep[mid]; let ch = null, sec = null; if (d) d.sections.forEach((x, i) => (x.checks || []).forEach(c => { if (c.id === cid) { ch = c; sec = [x, i]; } }));
        return ch && T ? { mod: mid, html: `<div class="small faint">Fra grundig gjennomgang: <a href="#/modul/${mid}/grundig/${secKey(sec[0], sec[1])}">${sec[1] + 1}. ${esc(sec[0].title)}</a></div>${T.inlineHTML(mid, ch)}` } : null; }
      if (type === 'prob') { const p = (window.PROBLEMS || []).find(x => x.id === id); return p && T ? { mod: p.mod, html: T.cardHTML(p, 'free') } : null; }
      if (type === 'quiz') { const [mid, i] = id.split('#'); const m = modById(mid), x = m && m.quiz[+i]; return x ? { mod: mid, html: `<div class="quiz-q tq" data-mid="${mid}" data-i="${i}"><div class="row"><span class="tag">Kunnskapstest</span><span class="spacer"></span>${tagBar(key)}</div><div>${x.q}</div>${x.opts.map((o, l) => `<button class="opt" data-tq="${l}">${o}</button>`).join('')}<div class="expl" hidden></div>${itemNote(key, 'Notat til spørsmålet')}</div>` } : null; }
      return null; }).filter(Boolean);
    const by = {}; items.forEach(x => { (by[x.mod] = by[x.mod] || []).push(x); });
    const lbl = TAGS.find(t => t[0] === tag)[1];
    return `<h1>Merkede oppgaver</h1><p class="lead">Alle oppgaver kan merkes som <b>Vanskelig</b>, <b>Må se mer på</b>, <b>Viktig</b> eller <b>Lett</b> med knappene på oppgaven – i oppgavelistene, grundig gjennomgang, regneoppgavene, kunnskapstestene og eksamensoversikten. Her kan du løse dem på nytt.</p>
      ${tagTabsHTML(tag)}
      ${items.length ? Object.keys(by).sort().map(mid => { const m = modById(mid); return `<h2>${m ? `Modul ${m.num}: ${esc(m.title)}` : 'Matematisk fundament'} <span class="small faint">· ${by[mid].length}</span></h2>${by[mid].map(x => `<div class="tagitem">${x.html}</div>`).join('')}`; }).join('')
        : `<p class="empty">Ingen oppgaver er merket «${lbl}» ennå. Trykk «${lbl}» på en oppgave for å samle den her.</p>`}`;
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-tq]'); if (!b) return; const q = b.closest('.tq'), mid = q.dataset.mid, i = q.dataset.i, x = modById(mid).quiz[+i], j = +b.dataset.tq;
    q.querySelectorAll('[data-tq]').forEach((o, l) => { o.classList.toggle('right', l === x.a); o.classList.toggle('wrong', l === j && j !== x.a); });
    const ex = q.querySelector('.expl'); ex.hidden = false; ex.innerHTML = `<b>${j === x.a ? 'Riktig.' : 'Ikke riktig.'}</b> ${x.expl}`; renderMath(ex);
    st.quizStat = st.quizStat || {}; const qs = st.quizStat[mid] = st.quizStat[mid] || {}; const r = qs[i] = qs[i] || { n: 0, ok: 0, last: 0 }; r.n++; if (j === x.a) r.ok++; r.last = j === x.a ? 1 : 0; save(); });
  /* ---------- Forside: studielogg som i ECON2220/MAT1125 ---------- */
  const PK = ['Ikke startet', 'Lest', 'Øvd på oppgaver', 'Sitter (kan forklare og bruke)'];
  function pkCells(m) { const d = S.deep[m.id]; return d ? d.sections.map((x, i) => ({ key: m.id + ':' + secKey(x, i), title: x.title.replace(/\$[^$]*\$/g, '…'), lbl: `${m.num}.${i + 1}` })) : []; }
  function pkPct(m) { const c = pkCells(m); return c.length ? Math.round(100 * c.reduce((a, x) => a + ((st.secLvl || {})[x.key] || 0), 0) / (3 * c.length)) : 0; }
  function practiceStats(m) {
    const qs = (st.quizStat || {})[m.id] || {}, inl = st.inl || {}, prob = st.prob || {}, done = st.ixDone || {};
    const quiz = { n: m.quiz.length, ok: Object.keys(qs).filter(i => qs[i].last).length, tr: Object.keys(qs).filter(i => qs[i].n && !qs[i].last).length };
    const ps = (window.PROBLEMS || []).filter(p => p.mod === m.id); const gen = { n: ps.length, ok: ps.filter(p => (prob[p.id] || {}).ok || done[m.id + ':p:' + p.id]).length, tr: ps.filter(p => (prob[p.id] || {}).n && !(prob[p.id] || {}).ok).length };
    const chs = []; (S.deep[m.id] ? S.deep[m.id].sections : []).forEach(x => (x.checks || []).forEach(ch => chs.push(m.id + ':' + ch.id)));
    const ov = { n: chs.length, ok: chs.filter(k => (inl[k] || {}).ok || done[k]).length, tr: chs.filter(k => (inl[k] || {}).n && !(inl[k] || {}).ok && !done[k]).length };
    const ex = modAllEx(m); const opp = { n: ex.length, ok: ex.filter(e => (st.ex[e.id] || 0) >= 3).length, tr: ex.filter(e => [1, 2].includes(st.ex[e.id] || 0)).length };
    const xs = S.exams.filter(e => e.topics.includes(m.id)); const eks = { n: xs.length, ok: xs.filter(e => (st.exam[e.id] || 0) >= 3).length, tr: xs.filter(e => [1, 2].includes(st.exam[e.id] || 0)).length };
    return { quiz, gen, ov, opp, eks };
  }
  function mastery(m) { const p = practiceStats(m), f = x => x.n ? x.ok / x.n : 0; return Math.round(0.4 * pkPct(m) + 100 * (0.15 * f(p.quiz) + 0.15 * f(p.gen) + 0.15 * f(p.ov) + 0.15 * f(p.opp))); }
  const masteryAll = () => Math.round(S.modules.reduce((a, m) => a + mastery(m), 0) / S.modules.length);
  const stLabel = v => v >= 80 ? 'sitter' : v >= 40 ? 'godt i gang' : v > 0 ? 'påbegynt' : 'ikke startet';
  function bar(x) { const a = x.n ? 100 * x.ok / x.n : 0, b = x.n ? 100 * x.tr / x.n : 0; return `<div class="pbar"><i class="ok" style="width:${a}%"></i><i class="tr" style="width:${b}%"></i></div>`; }
  const DERIV = [['m01', 'Bias–varians-dekomponeringen av forventet prediksjonsfeil'], ['m02', 'Minste kvadrater: $\\hat\\beta=(\\bX^T\\bX)^{-1}\\bX^T\\by$ fra normallikningene'], ['m02', '$\\E\\hat\\beta=\\beta$ og $\\Cov\\hat\\beta=\\sigma^2(\\bX^T\\bX)^{-1}$'], ['m02', '$\\E(\\mathrm{RSS})=\\sigma^2(N-p-1)$'],
    ['m03', 'Optimisme $=\\frac2N\\sum\\Cov(\\hat y_i,y_i)$ og $C_p$'], ['m03', 'LOOCV-snarveien $\\frac{y_i-\\hat y_i}{1-h_{ii}}$'], ['m03', 'Ridge-løsningen og krymping $\\frac{d_j^2}{d_j^2+\\lambda}$ langs egenvektorene'], ['m03', 'Lasso med ortonormal $\\bX$: myk terskling'], ['m03', 'PCR via SVD og koeffisientene $\\hat\\theta_m=\\frac{z_m^Ty}{z_m^Tz_m}$'],
    ['m05', 'LDA-diskriminanten fra normalfordelingen og Bayes'], ['m05', 'Score, Hesse-matrise og IRLS for logistisk regresjon'], ['m06', 'Frihetsgrader for kubiske og naturlige kubiske splines'], ['m06', 'Glattende spline som generalisert ridge, $\\mathrm{df}=\\tr(\\mathbf S_\\lambda)$'], ['m07', 'Lokal lineær regresjon og den ekvivalente kjernen'],
    ['m09', '$\\Var$ av snitt av korrelerte trær: $\\rho\\sigma^2+\\frac{1-\\rho}B\\sigma^2$'], ['m10', 'AdaBoost-oppdateringen og trinnvis tilpasning med kvadratisk tap'], ['m11', 'Backpropagation for ett skjult lag'], ['m12', 'At $K$-means aldri øker kriteriet']];
  /* «Du må kunne forklare»-kort hentet fra oppsummeringene */
  function fcList() { const out = []; S.modules.forEach(m => { const h = String(m.summary || ''); const i = h.indexOf('Du må kunne forklare'); if (i < 0) return; const ul = h.slice(i).match(/<ul>([\s\S]*?)<\/ul>/); if (!ul) return; (ul[1].match(/<li>([\s\S]*?)<\/li>/g) || []).forEach((li, j) => out.push({ m, key: m.id + ':' + j, txt: li.replace(/<\/?li>/g, '') })); }); return out; }
  function fcHTML() { const L = fcList(), fc = st.fc || {}; if (!L.length) return '<p class="empty">Ingen kort.</p>';
    const order = L.filter(c => fc[c.key] !== 1).concat(L.filter(c => fc[c.key] === 1)); const c = order[0]; const known = L.filter(x => fc[x.key] === 1).length;
    return `<p class="small muted">Forklar høyt eller på papir, uten å se i notatene. Vær ærlig: «Kunne det» betyr at du kunne forklart det på eksamen. Kortene du ikke kan, kommer først.</p>
      <div class="fcard"><div class="small faint">Modul ${c.m.num}: ${esc(c.m.short)}</div><div class="fq">${c.txt}</div>
      <div class="row"><button class="btn primary sm" data-fc="1" data-k="${esc(c.key)}">✓ Kunne det</button><button class="btn sm" data-fc="0" data-k="${esc(c.key)}">Øv mer</button><a class="btn sm" href="#/modul/${c.m.id}/grundig">Les gjennomgangen</a></div></div>
      <p class="small">${known} av ${L.length} kort sitter.${known ? ' <button class="linkbtn" data-fc="reset">Nullstill</button>' : ''}</p>`; }
  document.addEventListener('click', e => { const b = e.target.closest('[data-fc]'); if (b) { st.fc = st.fc || {}; if (b.dataset.fc === 'reset') st.fc = {}; else st.fc[b.dataset.k] = +b.dataset.fc; save(); const box = document.getElementById('fcbox'); if (box) { box.innerHTML = fcHTML(); renderMath(box); } return; }
    const c = e.target.closest('[data-pk]'); if (c) { st.secLvl = st.secLvl || {}; const k = c.dataset.pk, v = (((st.secLvl[k] || 0) + 1) % 4); if (v) st.secLvl[k] = v; else delete st.secLvl[k]; const [mid] = k.split(':'); if (v) touch(mid); save(); rerender(); return; }
    const d = e.target.closest('[data-derv]'); if (d) { st.derv = st.derv || {}; const i = d.dataset.derv; st.derv[i] = !st.derv[i]; save(); rerender(); return; }
    const t = e.target.closest('[data-hub]'); if (t) { document.querySelectorAll('[data-hub]').forEach(x => x.classList.toggle('on', x === t)); document.querySelectorAll('[data-hubp]').forEach(p => { p.hidden = p.dataset.hubp !== t.dataset.hub; }); st.hub = t.dataset.hub; save(); } });
  function homeTop() {
    const days = daysBetween(today(), new Date(2027, 4, 26)), ms = masteryAll(), hub = st.hub || 'quiz';
    const HUB = [['quiz', 'Blandet quiz'], ['reg', 'Regneoppgaver'], ['inl', 'Øvingsoppgaver'], ['fc', 'Forklar-kort'], ['tid', 'Prøve på tid']];
    return `<div class="card logg"><div class="loggtop"><div><h1>STK2100 – studielogg</h1><p class="muted">Maskinlæring og statistiske metoder. Klikk en rute i pensumkartet for å flytte avsnittet ett steg fram: lest, øvd, sitter.</p></div>
      <div class="bignum"><b>${days >= 0 ? days : '✓'}</b><span>${days >= 0 ? 'dager til eksamen 26. mai' : 'eksamen er gjennomført'}</span></div><div class="bignum"><b>${ms} %</b><span>samlet mestring</span></div></div>
      <div class="pkmap">${S.modules.map(m => { const c = pkCells(m), pc = pkPct(m); return `<div class="pkrow"><div class="pkname"><a href="#/modul/${m.id}/grundig">${m.num}. ${esc(m.title)}</a><span class="small faint">${c.length} avsnitt · ${stLabel(pc)}</span></div><div class="pkcells">${c.map(x => { const v = (st.secLvl || {})[x.key] || 0; return `<button type="button" class="pk l${v}" data-pk="${esc(x.key)}" title="${esc(x.title)} – ${PK[v]}">${x.lbl}</button>`; }).join('')}</div><div class="pkpct">${pc} %</div></div>`; }).join('')}</div>
      <div class="legend small">${PK.map((t, i) => `<span><i class="pk l${i}"></i>${t}</span>`).join('')}</div>
      <h2>Oppgaver per modul</h2>
      <div class="ppm">${S.modules.map(m => { const p = practiceStats(m), v = mastery(m); const rows = [['Kunnskapstest', p.quiz, `#/modul/${m.id}/quiz`], ['Regneoppgaver', p.gen, `#/modul/${m.id}/oppgaver/reg`], ['Øvingsoppgaver', p.ov, `#/modul/${m.id}/grundig`], ['Oppgaver', p.opp, `#/modul/${m.id}/oppgaver`], ['Eksamen', p.eks, '#/eksamen']].filter(r => r[1].n);
        return `<div class="ppmod"><div class="pphead"><a href="#/modul/${m.id}"><b>${m.num}. ${esc(m.title)}</b></a> <span class="tag">${stLabel(v)} · ${v} %</span></div>${rows.map(([l, x, h]) => `<a class="pprow" href="${h}"><span>${l}</span>${bar(x)}<span class="ppn">${x.ok}/${x.n}</span></a>`).join('')}</div>`; }).join('')}</div>
      <div class="legend small"><span><i class="sw ok"></i>Riktig / løst selvstendig</span><span><i class="sw tr"></i>Forsøkt / løst med hjelp</span><span><i class="sw"></i>Ikke gjort</span></div>
      <details class="small"><summary>Slik regnes mestring per modul</summary><p>40 % pensumkartet (gjennomsnittlig nivå på avsnittene, der «sitter» teller fullt), og 15 % hver for andelen riktige i kunnskapstesten (siste svar), regneoppgaver løst, øvingsoppgaver i gjennomgangen løst, og oppgaver satt til «Løst» eller «Behersket». Eksamensoppgavene vises, men teller ikke i mestringen siden de dekker flere moduler.</p></details></div>
    <div class="card hub"><h2 style="margin-top:0">Øv nå</h2><div class="hubtabs">${HUB.map(([k, l]) => `<button type="button" data-hub="${k}" class="${k === hub ? 'on' : ''}">${l}</button>`).join('')}</div>
      <p class="small merkline">⚑ Merkede oppgaver: ${TAGS.map(([k, l]) => `<a href="#/merket/${k}" class="tgmini tg-${k}">${l} · ${taggedItems(k).length}</a>`).join(' ')}</p>
      <div data-hubp="quiz" ${hub === 'quiz' ? '' : 'hidden'}><div class="pset" data-smod="ALL" data-sid="home-mc" data-stype="mc" data-sn="10"></div></div>
      <div data-hubp="reg" ${hub === 'reg' ? '' : 'hidden'}><div class="pset" data-smod="ALL" data-sid="home-reg" data-stype="reg" data-sn="5"></div></div>
      <div data-hubp="inl" ${hub === 'inl' ? '' : 'hidden'}><div class="pset" data-smod="ALL" data-sid="home-inl" data-stype="inl" data-sn="8"></div></div>
      <div data-hubp="fc" ${hub === 'fc' ? '' : 'hidden'}><div id="fcbox">${fcHTML()}</div></div>
      <div data-hubp="tid" ${hub === 'tid' ? '' : 'hidden'}><div class="examhost"></div></div></div>
    <div class="grid g2" style="margin-top:14px"><div>${notYetHTML()}</div>
      <div class="card"><h3>Utledninger jeg må kunne gjengi</h3><p class="small muted">${DERIV.filter((_, i) => (st.derv || {})[i]).length} av ${DERIV.length} kan gjengis uten hjelp</p>${progressBar(pct(DERIV.filter((_, i) => (st.derv || {})[i]).length, DERIV.length))}
        <ul class="derv">${DERIV.map(([mid, t], i) => `<li><button type="button" class="dbox${(st.derv || {})[i] ? ' on' : ''}" data-derv="${i}" aria-label="Kan gjengis">${(st.derv || {})[i] ? '✓' : ''}</button><span>${t} <a class="small faint" href="#/modul/${mid}/grundig">M${modById(mid).num}</a></span></li>`).join('')}</ul></div></div>`;
  }
  /* Oppgaver studenten har prøvd, men ikke fått til ennå */
  function notYet() {
    const out = []; const inl = st.inl || {}, prob = st.prob || {}, done = st.ixDone || {};
    S.modules.forEach(m => { const d = S.deep[m.id];
      if (d) d.sections.forEach((x, i) => (x.checks || []).forEach((ch, j) => { const k = m.id + ':' + ch.id, r = inl[k]; if (r && r.n && !r.ok && !done[k]) out.push({ m, kind: 'Øvingsoppgave i grundig gjennomgang', title: `${i + 1}. ${x.title}`, href: `#/modul/${m.id}/grundig/${secKey(x, i)}`, n: r.n, t: r.t || '' }); }));
      (window.PROBLEMS || []).filter(p => p.mod === m.id).forEach(p => { const r = prob[p.id]; if (r && r.n && !r.ok && !done[m.id + ':p:' + p.id]) out.push({ m, kind: 'Regneoppgave med nye tall', title: p.title, href: `#/modul/${m.id}/oppgaver/reg`, n: r.n, t: r.t || '' }); });
      const qs = (st.quizStat || {})[m.id] || {}; const qw = Object.keys(qs).filter(i => qs[i].n && !qs[i].last).length;
      if (qw) out.push({ m, kind: 'Kunnskapstest', title: `${qw} spørsmål sist besvart feil – bruk «Øv på feil»`, href: `#/modul/${m.id}/quiz`, n: qw, t: '' });
      modAllEx(m).forEach(e => { if ((st.ex[e.id] || 0) === 1) out.push({ m, kind: 'Påbegynt oppgave', title: e.title.replace(/<[^>]+>/g, ''), href: `#/modul/${m.id}/oppgaver`, n: 0, t: '' }); });
    });
    return out;
  }
  function notYetHTML() {
    const xs = notYet(); if (!xs.length) return `<div class="card notyet"><h3>Ikke fått til ennå</h3><p class="small muted">Ingenting her nå. Oppgaver du prøver uten å få riktig – øvingsoppgaver i teksten, regneoppgaver, quizspørsmål og oppgaver du har satt til «Påbegynt» – samles her til du får dem til.</p></div>`;
    const by = {}; xs.forEach(x => { (by[x.m.id] = by[x.m.id] || []).push(x); });
    return `<div class="card notyet"><h3>Ikke fått til ennå <span class="failed-badge">${xs.length}</span></h3><p class="small muted">Oppgaver du har prøvd uten å få riktig. De forsvinner herfra når du løser dem.</p>
      ${Object.keys(by).map(mid => { const m = modById(mid), ys = by[mid]; return `<details ${Object.keys(by).length <= 3 ? 'open' : ''}><summary><b>Modul ${m.num}: ${esc(m.short)}</b> <span class="small faint">· ${ys.length}</span></summary><ul class="small">${ys.map(y => `<li><span class="tag">${y.kind}</span> <a href="${y.href}">${esc(y.title)}</a>${y.n && y.kind !== 'Kunnskapstest' ? ` <span class="faint">· ${y.n} forsøk</span>` : ''}</li>`).join('')}</ul></details>`; }).join('')}
      <p class="small"><a href="#/trening">Lag et øvingssett med det du har bommet på →</a></p></div>`;
  }
  function dashboard() {
    const ex = allExercises(); const exDone = ex.filter(e => (st.ex[e.id] || 0) >= 3).length;
    const exams = S.exams; const examDone = exams.filter(e => (st.exam[e.id] || 0) >= 3).length;
    const tasks = planTasks(); const tDone = tasks.filter(t => st.tasks[t.id]).length;
    const sessions = tDone + st.sessions.length;
    const cw = currentWeek();
    const upcoming = [];
    S.plan.weeks.forEach(w => { const a = parseD(w.start); if (addDays(a, 7) > today()) w.tasks.forEach(t => { if (!st.tasks[t.id] && upcoming.length < 7) upcoming.push({ w, t }); }); });
    const rev = S.modules.map(m => ({ m, r: reviewInfo(m) })).filter(x => x.r && x.r.over >= -1).sort((a, b) => b.r.prio - a.r.prio).slice(0, 5);
    const hard = S.modules.filter(m => mod(m.id).hard);
    const lectures = S.meta.timetable.filter(l => parseD(l.date) >= today()).slice(0, 3);
    return `${homeTop()}
    <div class="grid g2" style="margin-top:14px">
      <div class="card"><h3>Denne uken${cw ? ` · ${esc(cw.label)}` : ''}</h3>
        ${cw ? `<p class="small muted">Fase ${cw.phase}: ${esc(S.plan.phases[cw.phase - 1].name)} · ${esc(cw.title)}</p>
          ${progressBar(pct(cw.tasks.filter(t => st.tasks[t.id]).length, cw.tasks.length))}
          <p class="small">${cw.tasks.filter(t => st.tasks[t.id]).length} av ${cw.tasks.length} aktiviteter fullført. <a href="#/plan/${cw.id}">Åpne ukeplanen →</a></p>` : '<p class="empty">Ingen aktiv planuke.</p>'}
        <h4>Kommende læringsøkter</h4>
        ${upcoming.length ? `<ul class="small">${upcoming.map(u => `<li><span class="faint">${esc(u.w.label)}</span> · ${u.t.t}</li>`).join('')}</ul>` : '<p class="empty">Ingen ugjorte aktiviteter.</p>'}
        ${lectures.length ? `<h4>Neste undervisning (TP v27)</h4><ul class="small">${lectures.map(l => `<li>${fmtL(parseD(l.date))} ${l.time} – ${esc(l.type)} (${esc(l.room)})</li>`).join('')}</ul>` : ''}
      </div>
      <div class="card"><h3>Bør repeteres</h3>
        ${rev.length ? `<ul class="small">${rev.map(x => `<li><a href="#/modul/${x.m.id}">Modul ${x.m.num}: ${esc(x.m.title)}</a> ${mod(x.m.id).hard ? '<span class="tag must">vanskelig</span>' : ''} <span class="faint">${x.r.over > 0 ? x.r.over + ' dager over forfall' : x.r.over === 0 ? 'forfaller i dag' : 'forfaller i morgen'}</span></li>`).join('')}</ul><a class="small" href="#/repetisjon">Gå til repetisjon →</a>` : '<p class="empty">Ingenting forfaller ennå. Moduler kommer inn i repetisjonskøen når du har arbeidet med dem.</p>'}
        ${hard.length ? `<h4>Markert som vanskelig</h4><div class="chip-row">${hard.map(m => `<a class="tag must" href="#/modul/${m.id}">${esc(m.short)}</a>`).join('')}</div>` : ''}
      </div>
    </div>
    `;
  }

  /* ---------- 2. Studieplan ---------- */
  function plan(weekId) {
    const cw = currentWeek();
    let out = `<h1>Studieplan desember 2026 – mai 2027</h1>
    <p class="lead">Fire faser fra 14. desember til eksamen onsdag 26. mai 2027 kl. 15:00. Undervisningsdatoene er hentet fra UiOs timeplan (TP) for vår 2027. Hvilket tema som forelesens hvilken uke er <b>en prognose basert på rekkefølgen i 2026</b> – oppdater når faglærer publiserer forelesningsplanen.</p>
    <div class="callout warn small">Anbefalt tidsbruk er et utgangspunkt for 10 studiepoeng (~ 12–15 t/uke i semesteret, inkludert forelesning). I fase 1 er planen satt til ca. 10–12 t/uke, med lettere uker rundt jul.</div>`;
    S.plan.phases.forEach((ph, i) => {
      const ws = S.plan.weeks.filter(w => w.phase === i + 1);
      const tt = ws.reduce((a, w) => a + w.tasks.length, 0), td = ws.reduce((a, w) => a + w.tasks.filter(t => st.tasks[t.id]).length, 0);
      out += `<div class="phase-head"><h2>Fase ${i + 1}: ${esc(ph.name)}</h2><span class="muted small">${esc(ph.period)} · ${td}/${tt} aktiviteter</span></div>
      <p class="small">${ph.goal}</p>`;
      ws.forEach(w => {
        const done = w.tasks.filter(t => st.tasks[t.id]).length; const mins = w.tasks.reduce((a, t) => a + (t.min || 0), 0);
        const open = weekId ? weekId === w.id : (cw && cw.id === w.id);
        out += `<details class="week ${cw && cw.id === w.id ? 'current' : ''}" id="w-${w.id}" ${open ? 'open' : ''}>
          <summary>${star('week:' + w.id, w.label + ': ' + w.title, '#/plan/' + w.id)}<b>${esc(w.label)}</b><span class="muted small">${fmt(parseD(w.start))}–${fmt(addDays(parseD(w.start), 6))}</span><span>${esc(w.title)}</span><span class="spacer"></span><span class="small faint">≈ ${Math.round(mins / 60 * 2) / 2} t · ${done}/${w.tasks.length}</span></summary>
          <div class="inner">
            ${w.lectures && w.lectures.length ? `<p class="small"><b>Undervisning (TP v27):</b> ${w.lectures.map(l => `${fmtL(parseD(l.date))} ${l.time} ${esc(l.type)}`).join(' · ')}</p>` : ''}
            ${w.expected ? `<p class="small"><b>Forventet forelesningstema:</b> ${w.expected} <span class="tag hist">prognose fra v26</span></p>` : ''}
            ${w.watch ? `<p class="small"><b>Følg spesielt med på:</b> ${w.watch}</p>` : ''}
            ${w.tasks.map(t => `<label class="task ${st.tasks[t.id] ? 'done' : ''}"><input type="checkbox" data-act="task" data-id="${t.id}" ${st.tasks[t.id] ? 'checked' : ''}><span class="k">${esc(t.k)}</span><span class="t">${t.t}${t.min ? ` <span class="faint small">(${t.min} min)</span>` : ''}</span></label>`).join('')}
            <h4>Egne notater for uken</h4>
            <textarea data-act="note" data-id="${w.id}" placeholder="Hva var vanskelig? Hva må tas opp igjen?">${esc(st.notes[w.id] || '')}</textarea>
          </div></details>`;
      });
    });
    return out;
  }

  /* ---------- 3. Moduler ---------- */
  function moduler() {
    return `<h1>Pensum og moduler</h1>
    <p class="lead">Faget er organisert i 12 moduler som følger rekkefølgen i forelesningene fra 2026. Hovedlitteraturen er <i>The Elements of Statistical Learning</i> (ESL, 2. utg.); ISLR er støttelitteratur.</p>
    <div class="callout warn small"><b>Pensum for vår 2027 er ikke publisert på semestersiden ennå</b> (Leganto krever innlogging). Seksjonene under er hentet fra forelesningsfoliene for 2026 og pensumlisten for 2025. Se <a href="#/kilder">Kilder og kartlegging</a> for forskjellene mellom årene.</div>
    <div class="grid g3" style="margin-top:14px">
    ${S.modules.map(m => { const p = moduleProgress(m); const s = mod(m.id); return `<a class="card mod-card" href="#/modul/${m.id}">
      <span class="mod-num">MODUL ${m.num}</span><b>${esc(m.title)}</b>
      <span class="small muted">${esc(m.eslShort)}</span>
      <span class="row">${statusPill(s.status, MOD_STATES)}${s.hard ? '<span class="tag must">vanskelig</span>' : ''}${m.flag ? `<span class="tag hist">${esc(m.flag)}</span>` : ''}</span>
      ${progressBar(p, p >= 80)}</a>`; }).join('')}
    </div>
    <h2>Avhengigheter mellom modulene</h2>
    <div class="card">${depFigure()}</div>`;
  }
  function depFigure() {
    // enkel lagdelt avhengighetsgraf
    const layers = [['m01'], ['m02', 'm03'], ['m05', 'm06'], ['m07', 'm08', 'm12'], ['m09', 'm10', 'm11']];
    const W = 860, H = 380, pos = {};
    layers.forEach((L, i) => L.forEach((id, j) => { pos[id] = { x: 90 + i * 170, y: (H / (L.length + 1)) * (j + 1) }; }));
    let svg = `<svg class="svgfig" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Avhengighetsgraf mellom modulene"><defs><marker id="ar" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor" opacity=".5"/></marker></defs>`;
    S.modules.forEach(m => (m.deps || []).forEach(d => { const a = pos[d], b = pos[m.id]; if (a && b) svg += `<line x1="${a.x + 62}" y1="${a.y}" x2="${b.x - 64}" y2="${b.y}" stroke="currentColor" stroke-opacity=".28" stroke-width="1.4" marker-end="url(#ar)"/>`; }));
    S.modules.forEach(m => { const p = pos[m.id]; if (!p) return; svg += `<a href="#/modul/${m.id}"><rect x="${p.x - 64}" y="${p.y - 22}" width="128" height="44" rx="8" fill="var(--panel)" stroke="var(--accent)" stroke-width="1.2"/><text x="${p.x}" y="${p.y - 4}" text-anchor="middle" font-size="11" fill="var(--faint)">Modul ${m.num}</text><text x="${p.x}" y="${p.y + 12}" text-anchor="middle" font-size="12.5" fill="var(--ink)">${esc(m.short)}</text></a>`; });
    return svg + '</svg><p class="figcap">Pilene viser hvilke moduler som bygger direkte på hvilke. Klikk på en boks for å åpne modulen.</p>';
  }

  const tabsFor = m => { const t = TABS.slice(0, 2).concat(S.deep && S.deep[m.id] ? [['grundig', 'Grundig gjennomgang']] : [], TABS.slice(2)); if (window.LABS && window.LABS.forModule(m.id).length) t.splice(t.findIndex(x => x[0] === 'eksempler') + 1, 0, ['modell', 'Interaktiv modell']); return t; };
  const TABS = [['oversikt', 'Oversikt'], ['intuisjon', 'Intuisjon'], ['teori', 'Matematisk fundament'], ['eksempler', 'Eksempler'], ['sammenhenger', 'Sammenhenger'], ['oppgaver', 'Oppgaver'], ['oppsummering', 'Oppsummering'], ['quiz', 'Kunnskapstest']];
  function modul(id, tab) {
    const m = modById(id); if (!m) return '<p>Fant ikke modulen.</p>';
    tab = tab || 'oversikt'; const s = mod(m.id);
    const i = S.modules.indexOf(m), prev = S.modules[i - 1], next = S.modules[i + 1];
    let body = '';
    if (tab === 'oversikt') body = modOverview(m);
    else if (tab === 'oppgaver') body = modExercises(m);
    else if (tab === 'oppsummering') body = `<div class="askbar">${askBtns('tab:' + m.id + ':oppsummering')}</div><div class="prose">${m.summary}</div>`;
    else if (tab === 'quiz') body = quizHTML(m);
    else if (tab === 'grundig') body = deepHTML(m);
    else if (tab === 'modell') body = window.TRAIN ? window.TRAIN.modellTab(m) : '';
    else body = `<div class="askbar">${askBtns('tab:' + m.id + ':' + tab)}<span class="small faint">… eller marker tekst for å spørre om akkurat den.</span></div><div class="prose">${m[{ intuisjon: 'intuition', teori: 'theory', eksempler: 'examples', sammenhenger: 'connections' }[tab]] || ''}</div>`;
    return `<p class="small"><a href="#/moduler">← Alle moduler</a></p>
      <div class="mod-num">MODUL ${m.num} · ${esc(m.eslShort)}</div>
      <h1>${star('mod:' + m.id, 'Modul ' + m.num + ': ' + m.title, '#/modul/' + m.id)} ${esc(m.title)}</h1>
      <div class="row">
        <div class="seg" role="group" aria-label="Status">${MOD_STATES.map((l, k) => `<button data-act="modstatus" data-id="${m.id}" data-v="${k}" class="${s.status === k ? 'on' : ''}">${l}</button>`).join('')}</div>
        <label class="small"><input type="checkbox" data-act="hard" data-id="${m.id}" ${s.hard ? 'checked' : ''}> Marker som vanskelig</label>
        <span class="row small" style="gap:4px"><input type="number" id="sessMin" value="60" min="5" step="5" style="width:70px;font:inherit;padding:4px 6px;border:1px solid var(--line2);border-radius:8px;background:var(--panel);color:var(--ink)" aria-label="Minutter"> min <button class="btn sm" data-act="session" data-id="${m.id}">+ Registrer læringsøkt</button></span>
        <span class="small faint">${s.last ? 'Sist arbeidet med: ' + fmtL(new Date(s.last)) : 'Ikke arbeidet med ennå'}</span>
      </div>
      <div class="tabs">${tabsFor(m).map(([k, l]) => `<button data-act="tab" data-href="#/modul/${m.id}/${k}" class="${tab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      <div style="padding-top:12px">${body}</div>
      <div class="row" style="margin-top:30px">${prev ? `<a class="btn" href="#/modul/${prev.id}">← ${esc(prev.short)}</a>` : ''}<span class="spacer"></span>${next ? `<a class="btn" href="#/modul/${next.id}">${esc(next.short)} →</a>` : ''}</div>`;
  }
  function modOverview(m) {
    const ck = m.checklist || [];
    return `<div class="prose">${m.intro}</div>
    ${m.curriculumNote ? `<div class="callout warn small">${m.curriculumNote}</div>` : ''}
    <div class="grid g2" style="margin-top:12px">
      <div class="card"><h3>Læringsmål</h3><ul class="small">${m.goals.map(g => `<li>${g}</li>`).join('')}</ul></div>
      <div class="card"><h3>Nødvendige forkunnskaper</h3><ul class="small">${m.prereq.map(g => `<li>${g}</li>`).join('')}</ul></div>
    </div>
    <h2>Litteratur og forelesningsnotater</h2>
    <table><tbody>
      <tr><th>ESL (hovedbok)</th><td class="small">${m.esl}</td></tr>
      <tr><th>ISLR (støtte)</th><td class="small">${m.islr}</td></tr>
      <tr><th>Foiler 2026</th><td class="small">${m.lectures.map(l => `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.label)}</a>${here(l.url)}`).join('<br>')}</td></tr>
    </tbody></table>
    ${eslReadingFor(m.id)}
    <h2>Oppgaver fra ukeoppgavene i 2026</h2>
    ${(m.bookExercises || []).length ? `<ul class="small">${m.bookExercises.map(b => `<li><span class="tag uio">UiO v26</span> <b>${b.label}</b>${b.note ? ` – ${b.note}` : ''}${b.sol && b.sol.length ? ' · Løsning: ' + b.sol.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.t)}</a>${s.url.endsWith('.pdf') ? here(s.url) : ''}`).join(', ') : ''}</li>`).join('')}</ul>` : '<p class="empty">Ingen ukeoppgaver knyttet direkte til denne modulen i 2026.</p>'}
    <h2>Relevante tidligere eksamensoppgaver</h2>
    ${(m.examRefs || []).length ? `<ul class="small">${m.examRefs.map(examRef).join('')}</ul>` : '<p class="empty">Ingen.</p>'}
    <h2>Sjekkliste før du går videre</h2>
    <div class="card">${ck.map((c, i) => `<label class="check-item small"><input type="checkbox" data-act="check" data-id="${m.id}:${i}" ${st.check[m.id + ':' + i] ? 'checked' : ''}><span>${c}</span></label>`).join('')}</div>`;
  }
  /* ---- øvinger i grundig gjennomgang: sammenleggbare, med meny (skjul, fjern, merk som løst) ---- */
  const ixSolved = (key, kind, ref) => { const man = (st.ixDone || {})[key]; if (man) return 'manual';
    if (kind === 'c') return ((st.inl || {})[ref] || {}).ok ? 'auto' : ''; if (kind === 'p') return ((st.prob || {})[ref] || {}).ok ? 'auto' : ''; return ''; };
  const ixFailed = (key, kind, ref) => { if (ixSolved(key, kind, ref)) return false; const r = kind === 'c' ? (st.inl || {})[ref] : kind === 'p' ? (st.prob || {})[ref] : null; return !!(r && r.n && !r.ok); };
  const ixStatHTML = (key, kind, ref) => { const sv = ixSolved(key, kind, ref); if (sv) return `<span class="solved-badge">✓ ${sv === 'manual' && kind === 'l' ? 'Gjennomgått' : 'Løst'}</span>`; if (ixFailed(key, kind, ref)) { const r = kind === 'c' ? st.inl[ref] : st.prob[ref]; return `<span class="failed-badge">✗ Ikke fått til ennå${r.n > 1 ? ` · ${r.n} forsøk` : ''}</span>`; } return ''; };
  function ixWrap(key, kind, ref, label, inner) {
    const gone = (st.ixGone || {})[key], fold = true, sv = ixSolved(key, kind, ref);
    return `<div class="ix${sv ? ' ixsolved' : ''}${ixFailed(key, kind, ref) ? ' ixfailed' : ''}${gone ? ' ixgone' : ''}" data-ix="${esc(key)}" data-ixk="${kind}" data-ixr="${esc(ref)}">
      <details class="ixd" ${fold ? '' : 'open'}><summary><span class="ixlab">${label}</span><span class="ixstat">${ixStatHTML(key, kind, ref)}</span>${kind === 'c' ? `<span class="ixtags" data-tmini="inl:${esc(ref)}">${tagMini('inl:' + ref)}</span>${(st.itemNotes['inl:' + ref] || {}).text ? '<span class="ixnote" title="Har notat">✎ notat</span>' : ''}` : kind === 'p' ? `<span class="ixtags" data-tmini="prob:${esc(ref)}">${tagMini('prob:' + ref)}</span>${(st.itemNotes['prob:' + ref] || {}).text ? '<span class="ixnote" title="Har notat">✎ notat</span>' : ''}` : ''}</summary><div class="ixbody">${inner}</div></details>
      <select class="ixmenu" data-ixmenu title="Valg for denne øvingen"><option value="">Valg ▾</option><option value="fold">Vis øvingen</option><option value="done">${(st.ixDone || {})[key] ? 'Fjern markering som løst' : (kind === 'l' ? 'Merk som gjennomgått' : 'Merk som løst')}</option><option value="gone">Fjern fra siden</option></select></div>`;
  }
  function deepBody(m, x, si) {
    let h = x.html; const used = new Set(); let n = 0; const T = window.TRAIN;
    const chk = ch => { n++; return ixWrap(m.id + ':' + ch.id, 'c', m.id + ':' + ch.id, `✎ Øvingsoppgave ${si + 1}.${n}`, T.inlineHTML(m.id, ch)); };
    (x.checks || []).forEach(ch => { const ph = `<div data-ov="${ch.id}"></div>`; if (h.includes(ph) && T) { h = h.replace(ph, () => chk(ch)); used.add(ch.id); } });
    const rest = (x.checks || []).filter(ch => !used.has(ch.id));
    h = h.replace(/<div data-lab="([\w-]+)"><\/div>/g, (z, id) => { const l = window.LABS && window.LABS.list.find(y => y.id === id); return l ? ixWrap(m.id + ':l:' + id, 'l', id, `▶ Interaktiv modell: ${esc(l.title)}`, `<div class="inl-lab"><div class="labhost" data-labid="${id}"></div></div>`) : ''; });
    h = h.replace(/<div data-prob="([\w-]+)"><\/div>/g, (z, id) => { const p = (window.PROBLEMS || []).find(y => y.id === id); return p && T ? ixWrap(m.id + ':p:' + id, 'p', id, `✎ Regneoppgave med nye tall: ${esc(p.title)}`, `<div class="inl-prob">${T.cardHTML(p, 'free')}</div>`) : ''; });
    h += (rest.length && T ? rest.map(chk).join('') : '');
    const gens = (x.checks || []).filter(ch => S.gen && S.gen[m.id] && S.gen[m.id][ch.id]).length;
    if (gens) { const key = m.id + ':set:' + si; h += ixWrap(key, 's', key, `📝 Oppgavesett til avsnittet – nye tall hver gang`, `<div class="sset" data-sset="${m.id}:${si}"><p class="small muted">Samme type oppgaver som over, med nye tall. Prøv selv først; bruk «Neste steg» for en forklart løsning ett steg om gangen.</p><div class="ssetlist"></div><div class="row"><button type="button" class="btn sm" data-sset>🎲 Nytt sett med nye tall</button></div></div>`); }
    return h;
  }
  function ixBarHTML(mid) { const keys = Object.keys(st.ixGone || {}).filter(k => k.startsWith(mid + ':') && st.ixGone[k]);
    return `<div class="ixbar small"><b>Øvinger på siden</b> <span class="faint">(lagt sammen – trykk på en øving for å åpne den)</span>: <button type="button" class="btn sm" data-ixall="open">Åpne alle</button> <button type="button" class="btn sm" data-ixall="fold">Legg sammen alle</button> <button type="button" class="btn sm" data-ixall="foldsolved">Legg sammen løste</button>${keys.length ? ` <button type="button" class="btn sm" data-ixall="restore" data-mid="${mid}">Vis ${keys.length} fjernede igjen</button>` : ''}</div>`; }
  function ixRefresh(w) { const key = w.dataset.ix, kind = w.dataset.ixk, ref = w.dataset.ixr, sv = ixSolved(key, kind, ref);
    w.classList.toggle('ixsolved', !!sv); w.classList.toggle('ixfailed', ixFailed(key, kind, ref)); w.querySelector('.ixstat').innerHTML = ixStatHTML(key, kind, ref);
    const fold = !w.querySelector('details').open, sel = w.querySelector('[data-ixmenu]'); sel.options[1].text = fold ? 'Vis øvingen' : 'Skjul (legg sammen)'; sel.options[2].text = (st.ixDone || {})[key] ? 'Fjern markering som løst' : (kind === 'l' ? 'Merk som gjennomgått' : 'Merk som løst'); }
  function ixResize(w) { if (window.Plotly) w.querySelectorAll('.js-plotly-plot').forEach(p => { try { window.Plotly.Plots.resize(p); } catch (e) { } }); }
  document.addEventListener('change', e => { const sel = e.target.closest('[data-ixmenu]'); if (!sel) return; const w = sel.closest('[data-ix]'), key = w.dataset.ix, v = sel.value; sel.value = '';
    st.ixFold = st.ixFold || {}; st.ixDone = st.ixDone || {}; st.ixGone = st.ixGone || {};
    if (v === 'fold') { const d = w.querySelector('details'); d.open = !d.open; return; }
    if (v === 'done') { if (st.ixDone[key]) delete st.ixDone[key]; else st.ixDone[key] = 1; save(); ixRefresh(w); }
    if (v === 'gone') { st.ixGone[key] = 1; w.classList.add('ixgone'); save(); const bar = document.querySelector('.ixbar'); if (bar) bar.outerHTML = ixBarHTML(key.split(':')[0]); } });
  document.addEventListener('toggle', e => { const d = e.target; if (!d.classList || !d.classList.contains('ixd')) return; const w = d.closest('[data-ix]'); if (d.open) ixResize(w); ixRefresh(w); }, true);
  document.addEventListener('click', e => { const b = e.target.closest('[data-ixall]'); if (!b) return; const a = b.dataset.ixall;
    if (a === 'restore') { const mid = b.dataset.mid; Object.keys(st.ixGone || {}).forEach(k => { if (k.startsWith(mid + ':')) delete st.ixGone[k]; }); save(); document.querySelectorAll('.ix.ixgone').forEach(w => { w.classList.remove('ixgone'); ixResize(w); }); b.closest('.ixbar').outerHTML = ixBarHTML(mid); return; }
    document.querySelectorAll('.ix').forEach(w => { const d = w.querySelector('details'); if (a === 'open') d.open = true; else if (a === 'fold') d.open = false; else if (a === 'foldsolved' && w.classList.contains('ixsolved')) d.open = false; }); });
  /* når en oppgave løses i teksten, oppdater overskriften i øvingen */
  document.addEventListener('stk:answered', e => { const w = e.target.closest && e.target.closest('[data-ix]'); if (w) ixRefresh(w); });
  const SLV = ['Ikke lest', 'Lest', 'Forstått', 'Kan forklare det selv'];
  function secLvlHTML(key) { const v = (st.secLvl || {})[key] || 0; return `<div class="seclvl" data-sl="${esc(key)}"><span class="small muted">Hvor godt sitter dette avsnittet?</span>${SLV.map((t, i) => `<button type="button" class="${i === v ? 'on l' + i : ''}" data-slv="${i}">${t}</button>`).join('')}</div>`; }
  document.addEventListener('click', e => { const b = e.target.closest('[data-slv]'); if (!b) return; const box = b.closest('[data-sl]'), key = box.dataset.sl, v = +b.dataset.slv; st.secLvl = st.secLvl || {}; if (v) st.secLvl[key] = v; else delete st.secLvl[key];
    box.querySelectorAll('[data-slv]').forEach(x => { x.className = +x.dataset.slv === v ? 'on l' + v : ''; }); const [mid] = key.split(':'); if (v && S.modules.find(mm => mm.id === mid)) touch(mid); save(); });
  function deepHTML(m) {
    const d = S.deep[m.id]; const nCh = d.sections.reduce((a, x) => a + (x.checks || []).length, 0);
    const okCh = d.sections.reduce((a, x) => a + (x.checks || []).filter(ch => ((st.inl || {})[m.id + ':' + ch.id] || {}).last).length, 0);
    return `<div class="callout small">${d.intro}${nCh ? `<br><b>${nCh} øvingsoppgaver underveis</b> – ${d.sections.reduce((a, x) => a + (x.checks || []).filter(ch => ((st.inl || {})[m.id + ':' + ch.id] || {}).ok).length, 0)} løst (${okCh} sist besvart riktig). Svarene sjekkes med en gang, og oppgavene er også med i øvingssettene under «Trening».` : ''}</div>
      <div class="card"><b class="small">Innhold</b><ol class="toc">${d.sections.map((x, i) => `<li><i class="sldot l${(st.secLvl || {})[m.id + ':' + secKey(x, i)] || 0}" title="${SLV[(st.secLvl || {})[m.id + ':' + secKey(x, i)] || 0]}"></i><a href="#/modul/${m.id}/grundig/${secKey(x, i)}">${esc(x.title)}</a>${(x.checks || []).length ? (() => { const n = x.checks.length, k = x.checks.filter(ch => ((st.inl || {})[m.id + ':' + ch.id] || {}).ok).length; return ` <span class="small ${k === n ? 'good' : 'faint'}">· ${k}/${n} løst${k === n ? ' ✓' : ''}</span>`; })() : ''}</li>`).join('')}</ol></div>${ixBarHTML(m.id)}
      ${d.sections.map((x, i) => { const k = secKey(x, i); return `${x.part && (i === 0 || d.sections[i - 1].part !== x.part) ? `<h2 class="part-head">${x.part === 'A' ? 'Del A: Modellvurdering og modellvalg' : 'Del B: Regularisering – ridge, lasso, PCA og PCR'}</h2>` : ''}<section id="d-${k}"><h2>${star('deep:' + m.id + ':' + k, 'Modul ' + m.num + ' grundig: ' + x.title, '#/modul/' + m.id + '/grundig/' + k)} ${i + 1}. ${esc(x.title)}</h2>${askBtns('deep:' + m.id + ':' + k)}<div class="prose">${deepBody(m, x, i)}</div>${secLvlHTML(m.id + ':' + k)}</section>`; }).join('')}`;
  }
  function modExercises(m) {
    const gen = (m.exercises || []).map(e => Object.assign({ mod: m.id }, e)); const bk = bankFor(m.id);
    const LV = ['', 'Grunnleggende forståelse', 'Anvendelse og beregninger', 'Eksamenstilpasset'];
    const byLvl = xs => [1, 2, 3].map(l => { const ys = xs.filter(e => e.level === l); return ys.length ? `<h3>Nivå ${l}: ${LV[l]}</h3>` + ys.map(e => exerciseHTML(e)).join('') : ''; }).join('');
    const uke = bk.filter(e => e.kind === 'uke' || e.kind === 'ekstra'), bok = bk.filter(e => e.kind === 'bok');
    return `${window.TRAIN ? window.TRAIN.modTrainHTML(m) : ''}<h2>Oppgaver med løsningsforslag</h2><div class="card small"><b>${gen.length + bk.length} oppgaver i denne modulen</b>: ${uke.length} ukeoppgaver og ekstraoppgaver fra UiO, ${bok.length} flere lærebokoppgaver og ${gen.length} genererte. · <a href="#/modul/${m.id}/oppgaver/uke">Ukeoppgaver</a> · <a href="#/modul/${m.id}/oppgaver/bok">Lærebok</a> · <a href="#/modul/${m.id}/oppgaver/gen">Genererte</a></div>
      ${uke.length ? `<h2 id="x-uke">Ukeoppgaver og ekstraoppgaver (UiO, v26)</h2><p class="small muted">Oppgavene som ble gitt i STK2100 våren 2026, med fullstendige løsninger her slik at du kan jobbe uavhengig av undervisningen.</p>${byLvl(uke)}` : ''}
      ${bok.length ? `<h2 id="x-bok">Flere oppgaver fra læreboka</h2><p class="small muted">Oppgaver fra de samme kapitlene i ISLR og ESL som ikke ble gitt som ukeoppgaver.</p>${byLvl(bok)}` : ''}
      <h2 id="x-gen">Genererte oppgaver</h2><div class="callout gen small">Oppgavene under er <b>laget for denne plattformen</b> og er ikke UiO-oppgaver.</div>${byLvl(gen)}`;
  }
  function quizSel(cur, m) { return cur.sel || m.quiz.map((_, i) => i); }
  function quizStats(m) {
    const qs = (st.quizStat || {})[m.id] || {}; const n = m.quiz.length;
    let seen = 0, okOnce = 0, wrongLast = 0; for (let i = 0; i < n; i++) { const x = qs[i]; if (x) { seen++; if (x.ok) okOnce++; if (!x.last) wrongLast++; } }
    return { n, seen, okOnce, wrongLast, qs };
  }
  function quizHTML(m) {
    const q = st.quiz[m.id]; const cur = (st.quizCur || {})[m.id]; const S0 = quizStats(m);
    const hist = q && q.history ? q.history.slice().reverse() : [];
    const stat = `<div class="card small"><b>${S0.n} spørsmål i denne modulen.</b> Du har sett ${S0.seen}, svart riktig minst én gang på ${S0.okOnce}, og ${S0.wrongLast} sto som feil sist du svarte. ${q ? `Beste resultat: <b>${q.best}/${q.n}</b> (${q.attempts} forsøk).` : ''}</div>`;
    const histHTML = hist.length ? `<h3>Tidligere forsøk</h3><table class="small"><thead><tr><th>Tidspunkt</th><th>Resultat</th><th></th></tr></thead><tbody>${hist.slice(0, 20).map(h => `<tr><td>${new Date(h.t).toLocaleString('nb-NO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</td><td><b>${h.ok}/${h.n}</b>${h.partial ? ` <span class="faint">(delvis: ${h.done} av ${h.n} besvart)</span>` : ''}</td><td>${h.ans ? `<details><summary>Feil svar</summary>${Object.entries(h.ans).filter(([i, j]) => m.quiz[+i] && m.quiz[+i].a !== j).map(([i]) => `<div>${esc(strip(m.quiz[+i].q))}</div>`).join('') || '<div>Ingen</div>'}</details>` : ''}</td></tr>`).join('')}</tbody></table>` : '';
    if (!cur) {
      const opt = (k, label, dis) => `<button class="btn${k === 10 ? ' primary' : ''}" data-act="quizstart" data-id="${m.id}" data-k="${k}"${dis ? ' disabled' : ''}>${label}</button>`;
      return `${stat}<p class="small muted">Hver test trekker spørsmål du ikke har sett eller sist svarte feil på først, deretter tilfeldige. Svarene lagres underveis, og resultatet registreres når alle er besvart.</p>
        <div class="row">${opt(10, 'Ny test: 10 spørsmål')}${S0.n > 20 ? opt(20, '20 spørsmål') : ''}${opt('all', `Alle ${S0.n}`)}${opt('wrong', `Øv på feil (${S0.wrongLast})`, !S0.wrongLast)}</div>${histHTML}`;
    }
    const sel = quizSel(cur, m); const n = sel.length;
    const done = sel.filter(i => cur.ans[i] !== undefined).length, ok = sel.filter(i => cur.ans[i] === m.quiz[i].a).length;
    const status = cur.saved ? `<b>Lagret:</b> ${ok}/${n}. Svarene ligger her til du starter en ny test.` : done ? `${ok} riktige av ${done} besvarte (${n} totalt). Svarene lagres underveis.` : '';
    return `${stat}
      <div id="quiz" data-mod="${m.id}">${sel.map((i, k) => { const x = m.quiz[i]; const j = cur.ans[i]; const has = j !== undefined;
        return `<div class="quiz-q" data-i="${i}"${has ? ` data-done="1" data-ok="${j === x.a ? 1 : 0}"` : ''}><div><b>${k + 1}.</b> ${x.q}</div>${x.opts.map((o, l) => `<button class="opt${has && l === x.a ? ' right' : ''}${has && l === j && j !== x.a ? ' wrong' : ''}" data-act="quizopt" data-i="${i}" data-j="${l}">${o}</button>`).join('')}<div class="expl"${has ? '' : ' hidden'}>${has ? `<b>${j === x.a ? 'Riktig.' : 'Ikke riktig.'}</b> ${x.expl}` : ''}</div><div class="qtags">${tagBar('quiz:' + m.id + '#' + i)}</div>${itemNote('quiz:' + m.id + '#' + i, 'Notat til spørsmålet')}</div>`; }).join('')}</div>
      <div class="row"><button class="btn primary" data-act="quizretry" data-id="${m.id}">${cur.saved ? 'Ny test' : 'Avslutt og start ny test'}</button><span id="quizscore" class="small">${status}</span></div>
      <p class="small faint">Et uferdig forsøk lagres som «delvis» før du starter en ny test.</p>${histHTML}`;
  }

  /* ---------- 4. Matematisk fundament ---------- */
  function matte(sec) {
    const groups = [...new Set(S.math.map(x => x.group))];
    const mx = (S.mathEx || []).map(e => Object.assign({ mod: 'matte' }, e)); const topics = [...new Set(mx.map(e => e.topic))];
    const tabbar = `<div class="tabs"><button data-act="tab" data-href="#/matte" class="${sec !== 'oppgaver' ? 'on' : ''}">Teori og utledninger</button><button data-act="tab" data-href="#/matte/oppgaver" class="${sec === 'oppgaver' ? 'on' : ''}">Øvingsoppgaver (${mx.length})</button></div>`;
    if (sec === 'oppgaver') return `<h1>Matematisk fundament</h1><p class="lead">Øvingsoppgaver i matematikken faget bygger på. Oppgavene er laget for plattformen, og løsningene viser alle mellomregninger. Status du setter her, teller med i fremdriften og vises også under «Oppgaver».</p>${tabbar}
      <div class="card" style="margin-top:12px"><b class="small">Tema</b><ul class="small">${topics.map((t, i) => `<li><a href="#/matte/oppgaver/t${i}">${esc(t)}</a> – ${mx.filter(e => e.topic === t).length} oppgaver</li>`).join('')}</ul></div>
      ${topics.map((t, i) => `<h2 id="m-t${i}">${esc(t)}</h2>` + [1, 2, 3].map(l => mx.filter(e => e.topic === t && e.level === l).map(e => exerciseHTML(e)).join('')).join('')).join('')}`;
    return `<h1>Matematisk fundament</h1>
    <p class="lead">Samlede definisjoner, resultater og utledninger som går igjen i hele pensum. Hver utledning viser hva vi vil vise, antakelser, regler som brukes, alle mellomregninger og hva resultatet betyr statistisk.</p>
    <div class="row small"><span class="tag must">Må kunne utlede</span> = har vært eller ligner på eksamensoppgaver der utledning kreves. <span class="tag know">Forstå og anvende</span> = står på formelarket eller brukes som verktøy.</div>
    ${tabbar}<div class="card" style="margin-top:14px"><b class="small">Innhold</b> <span class="small">· <a href="#/matte/oppgaver">Gå til ${mx.length} øvingsoppgaver</a></span><ol class="toc">${S.math.map(x => `<li><a href="#/matte/${x.id}">${esc(x.title)}</a> <span class="tag ${x.must ? 'must' : 'know'}">${x.must ? 'utled' : 'anvend'}</span></li>`).join('')}</ol></div>
    ${groups.map(g => `<h2>${esc(g)}</h2>` + S.math.filter(x => x.group === g).map(x => `<section id="m-${x.id}"><h3>${star('math:' + x.id, 'Matematisk fundament: ' + x.title, '#/matte/' + x.id)} ${esc(x.title)} <span class="tag ${x.must ? 'must' : 'know'}">${x.must ? 'Må kunne utlede' : 'Forstå og anvende'}</span>${askBtns('math:' + x.id)}${x.mods ? x.mods.map(id => `<a class="tag" href="#/modul/${id}">Modul ${modById(id).num}</a>`).join('') : ''}</h3><div class="prose">${x.html}</div></section>`).join('')).join('')}`;
  }

  /* ---------- 5. Oppgaver ---------- */
  const EXTABS = [['alle', 'Alle'], ['ikke', 'Ikke løst'], ['lost', 'Løst'], ['vansk', 'Vanskelig'], ['mer', 'Må se mer på'], ['viktig', 'Viktig']];
  const exTabTest = (t, e) => { const v = st.ex[e.id] || 0, tg = tagsOf('ex:' + e.id); return t === 'ikke' ? v < 2 : t === 'lost' ? v >= 2 : t === 'alle' ? true : !!tg[t]; };
  function oppgaver(tab) {
    tab = EXTABS.find(t => t[0] === tab) ? tab : (st.exTab || 'alle'); if (st.exTab !== tab) { st.exTab = tab; save(); }
    const f = window.__exFilter || { mod: '', lvl: '', st: '', src: '' };
    let ex = allExercises().filter(e => exTabTest(tab, e)); if (f.src) ex = ex.filter(e => f.src === 'gen' ? !e.src : f.src === 'uke' ? (e.kind === 'uke' || e.kind === 'ekstra') : e.kind === 'bok');
    if (f.mod) ex = ex.filter(e => e.mod === f.mod); if (f.lvl) ex = ex.filter(e => String(e.level) === f.lvl); if (f.st !== '') ex = ex.filter(e => String(st.ex[e.id] || 0) === f.st);
    const all = allExercises();
    const counts = EX_STATES.map((_, i) => all.filter(e => (st.ex[e.id] || 0) === i).length);
    return `<h1>Oppgaver</h1>
    <p class="lead">Alle øvingsoppgaver samlet: UiOs ukeoppgaver og ekstraoppgaver, flere oppgaver fra læreboka og oppgaver laget for plattformen. Løsningen er skjult til du åpner den. Marker status underveis – det styrer fremdriften og repetisjonsforslagene.</p>
    <div class="callout small">Hver oppgave er merket med hvor den kommer fra: <span class="tag uio">Ukeoppgave</span> / <span class="tag uio">Ekstraoppgave</span> (gitt i STK2100 v26), <span class="tag uio">Lærebok</span> (ISLR/ESL, ikke gitt som ukeoppgave) og <span class="tag gen">Generert oppgave</span>. Eksamensoppgavene ligger under <a href="#/eksamen">Tidligere eksamener</a>.</div>
    <div class="hubtabs extabs">${EXTABS.map(([k, l]) => `<a href="#/oppgaver/${k}" class="${k === tab ? 'on' : ''}">${l} <span class="cnt">${all.filter(e => exTabTest(k, e)).length}</span></a>`).join('')}</div>
    <p class="small muted">«Løst» er oppgaver med status Løst med hjelp, Løst eller Behersket. Vanskelig, Må se mer på og Viktig er oppgaver du har merket med knappene på oppgaven.</p>
    <div class="row small">${EX_STATES.map((l, i) => `<span class="pill-status st-${i}">${l}: ${counts[i]}</span>`).join('')}</div>
    <div class="row" style="margin:14px 0">
      <select data-act="exf" data-k="mod"><option value="">Alle moduler</option><option value="matte" ${f.mod === 'matte' ? 'selected' : ''}>Matematisk fundament</option>${S.modules.map(m => `<option value="${m.id}" ${f.mod === m.id ? 'selected' : ''}>${m.num}. ${esc(m.short)}</option>`).join('')}</select>
      <select data-act="exf" data-k="src"><option value="">Alle kilder</option><option value="uke" ${f.src === 'uke' ? 'selected' : ''}>Uke- og ekstraoppgaver (UiO)</option><option value="bok" ${f.src === 'bok' ? 'selected' : ''}>Lærebok</option><option value="gen" ${f.src === 'gen' ? 'selected' : ''}>Genererte</option></select>
      <select data-act="exf" data-k="lvl"><option value="">Alle nivåer</option>${[1, 2, 3].map(l => `<option ${f.lvl === String(l) ? 'selected' : ''} value="${l}">Nivå ${l}</option>`).join('')}</select>
      <select data-act="exf" data-k="st"><option value="">Alle statuser</option>${EX_STATES.map((l, i) => `<option value="${i}" ${f.st === String(i) ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <span class="small faint">${ex.length} oppgaver</span>
    </div>
    ${ex.map(e => exerciseHTML(e, true)).join('') || `<p class="empty">${tab === 'alle' ? 'Ingen oppgaver med dette filteret.' : 'Ingen oppgaver i denne fanen ennå.'}</p>`}`;
  }

  /* ---------- 6. Eksamen ---------- */
  function eksamen(arg) {
    if (arg && window.__examFilter) window.__examFilter.topic = '';
    const f = window.__examFilter || { sort: 'year', topic: '' };
    let xs = S.exams.slice();
    if (f.topic) xs = xs.filter(x => x.topics.includes(f.topic));
    if (f.sort === 'year') xs.sort((a, b) => b.year - a.year || a.problem - b.problem);
    if (f.sort === 'diff') xs.sort((a, b) => a.diff - b.diff || b.year - a.year);
    if (f.sort === 'topic') xs.sort((a, b) => a.topics[0].localeCompare(b.topics[0]) || b.year - a.year);
    // frekvens per modul
    const years = [...new Set(S.exams.map(x => x.year))].sort();
    const freq = S.modules.map(m => ({ m, ys: years.map(y => S.exams.some(x => x.year === y && x.topics.includes(m.id))) }));
    const skills = {}; S.exams.forEach(x => x.skills.forEach(s => skills[s] = (skills[s] || 0) + 1));
    return `<h1>Tidligere eksamener</h1>
    <p class="lead">Alle eksamener i STK2100 som ligger åpent på UiOs sider (2017–2026), oppdelt per oppgave, koblet til modulene og med direkte lenker til original oppgavetekst og løsningsforslag.</p>
    <div class="callout small"><b>Viktig:</b> Beskrivelsene her er korte sammendrag skrevet for plattformen. <b>Oppgavetekstene er UiOs</b> – åpne PDF-en for originalen. Vanskelighetsgrad er min vurdering (1 = rett frem, 3 = krevende), ikke UiOs.</div>
    ${S.meta.examAnalysisHTML}
    <h2>Hvilke moduler testes hvert år?</h2>
    <div style="overflow-x:auto"><table class="small"><thead><tr><th>Modul</th>${years.map(y => `<th>${y}</th>`).join('')}<th>Antall år</th></tr></thead><tbody>
    ${freq.map(r => `<tr><td><a href="#/modul/${r.m.id}">${r.m.num}. ${esc(r.m.short)}</a></td>${r.ys.map(b => `<td style="text-align:center">${b ? '●' : '<span class="faint">·</span>'}</td>`).join('')}<td><b>${r.ys.filter(Boolean).length}</b></td></tr>`).join('')}
    </tbody></table></div>
    <h2>Ferdigheter oppgavene krever</h2>
    <div class="chip-row">${Object.entries(skills).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<span class="tag">${esc(k)} · ${v}</span>`).join('')}</div>
    <h2>Oppgavebank</h2>
    <div class="row" style="margin:10px 0">
      <span class="small">Sorter:</span>
      <div class="seg">${[['year', 'År'], ['topic', 'Tema'], ['diff', 'Vanskelighetsgrad']].map(([k, l]) => `<button data-act="examsort" data-v="${k}" class="${f.sort === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      <select data-act="examtopic"><option value="">Alle temaer</option>${S.modules.map(m => `<option value="${m.id}" ${f.topic === m.id ? 'selected' : ''}>${m.num}. ${esc(m.short)}</option>`).join('')}</select>
      <span class="small faint">${xs.length} oppgaver</span>
    </div>
    <table><thead><tr><th>År</th><th>Oppg.</th><th>Innhold (sammendrag)</th><th>Moduler</th><th>Nivå</th><th>Lenker</th><th>Status</th></tr></thead><tbody>
    ${xs.map(x => `<tr id="e-${x.id}" class="exst${st.exam[x.id] || 0}"><td>${star('exam:' + x.id, 'Eksamen ' + x.year + ' oppg. ' + x.problem + (x.parts ? ' ' + x.parts : '') + ': ' + x.title, '#/eksamen')} ${x.year}</td><td>${x.problem}</td><td class="small"><b>${esc(x.title)}</b><br>${x.desc}${x.note ? `<br><span class="faint">${x.note}</span>` : ''}<br>${x.skills.map(s => `<span class="tag">${esc(s)}</span>`).join('')}<div style="margin-top:4px"><button class="btn sm ask" data-askctx="exam:${esc(x.id)}">Spør Claude</button></div>${itemNote('exam:' + x.id)}</td>
      <td class="small">${x.topics.map(t => `<a class="tag" href="#/modul/${t}">${modById(t).num}. ${esc(modById(t).short)}</a>`).join(' ')}</td>
      <td>${'●'.repeat(x.diff)}<span class="faint">${'●'.repeat(3 - x.diff)}</span></td>
      <td class="small"><a href="${x.exam}" target="_blank" rel="noopener">Oppgave</a>${here(x.exam)}${x.sol ? `<br><a href="${x.sol}" target="_blank" rel="noopener">Løsning</a>${here(x.sol)}` : '<br><span class="faint">ingen løsning</span>'}<br><span class="faint">${esc(x.lang)}</span></td>
      <td>${solvedBadge(st.exam[x.id] || 0)}${exStatusSelect('exam', x.id)}<div>${tagBar('exam:' + x.id)}</div></td></tr>`).join('')}
    </tbody></table>`;
  }

  /* ---------- 7. Repetisjon ---------- */
  function repetisjon() {
    const items = S.modules.map(m => ({ m, r: reviewInfo(m), s: mod(m.id) }));
    const active = items.filter(x => x.r).sort((a, b) => b.r.prio - a.r.prio);
    const untouched = items.filter(x => !x.r);
    return `<h1>Repetisjon</h1>
    <p class="lead">Et enkelt system for spredt repetisjon. Når du har arbeidet med en modul, får den en forfallsdato. Etter hver repetisjon velger du hvordan det gikk: «Gikk bra» forlenger intervallet (1 → 3 → 7 → 14 → 30 → 60 dager), «Var vanskelig» starter på nytt. Moduler markert som vanskelige får halvert intervall og høyere prioritet, og svake quizresultater trekker prioriteten opp.</p>
    <h2>Repetisjonskø</h2>
    ${active.length ? `<table><thead><tr><th>Modul</th><th>Sist arbeidet</th><th>Forfall</th><th>Intervall</th><th>Quiz</th><th></th></tr></thead><tbody>
      ${active.map(x => { const q = st.quiz[x.m.id]; return `<tr><td><a href="#/modul/${x.m.id}">${x.m.num}. ${esc(x.m.title)}</a> ${x.s.hard ? '<span class="tag must">vanskelig</span>' : ''}</td>
      <td class="small">${fmt(new Date(x.s.last))}</td>
      <td class="small">${x.r.over > 0 ? `<b style="color:var(--bad)">${x.r.over} d over</b>` : x.r.over === 0 ? '<b>i dag</b>' : fmt(x.r.due)}</td>
      <td class="small">${x.r.iv} d</td><td class="small">${q ? q.best + '/' + q.n : '–'}</td>
      <td class="row"><button class="btn sm" data-act="review" data-id="${x.m.id}" data-v="good">Gikk bra</button><button class="btn sm" data-act="review" data-id="${x.m.id}" data-v="hard">Var vanskelig</button></td></tr>`; }).join('')}</tbody></table>` : '<p class="empty">Ingen moduler i køen ennå. Sett en modul til «Påbegynt», registrer en økt eller ta en quiz, så havner den her.</p>'}
    <div class="callout small"><b>Slik repeterer du effektivt (15–30 min):</b> 1) Skriv opp fra hukommelsen modulens viktigste definisjoner og formler (bruk «Oppsummering» som fasit). 2) Gjør modulens kunnskapstest. 3) Løs én nivå 3-oppgave eller én eksamensdeloppgave uten å se på løsningen. 4) Velg «Gikk bra» eller «Var vanskelig» ærlig.</div>
    ${untouched.length ? `<h2>Ikke påbegynt</h2><div class="chip-row">${untouched.map(x => `<a class="tag" href="#/modul/${x.m.id}">${x.m.num}. ${esc(x.m.short)}</a>`).join('')}</div>` : ''}`;
  }

  /* ---------- 8. Progresjon ---------- */
  function progresjon() {
    const tasks = planTasks();
    return `<h1>Progresjon</h1>
    <p class="lead">Status for alle moduler, læringsøkter og historikk. Alt lagres i nettleserens localStorage – ta jevnlig sikkerhetskopi hvis du bytter maskin eller nettleser.</p>
    <h2>Moduler</h2>
    <table><thead><tr><th>Modul</th><th>Status</th><th>Vanskelig</th><th>Sjekkliste</th><th>Oppgaver ≥ løst selvst.</th><th>Fremdrift</th></tr></thead><tbody>
    ${S.modules.map(m => { const s = mod(m.id); const ck = m.checklist.length, cd = m.checklist.filter((_, i) => st.check[m.id + ':' + i]).length; const ex = m.exercises.length, ed = m.exercises.filter(e => (st.ex[e.id] || 0) >= 3).length; return `<tr><td><a href="#/modul/${m.id}">${m.num}. ${esc(m.short)}</a></td>
      <td><select data-act="modstatus-sel" data-id="${m.id}">${MOD_STATES.map((l, k) => `<option value="${k}" ${s.status === k ? 'selected' : ''}>${l}</option>`).join('')}</select></td>
      <td><input type="checkbox" data-act="hard" data-id="${m.id}" ${s.hard ? 'checked' : ''}></td><td class="small">${cd}/${ck}</td><td class="small">${ed}/${ex}</td><td class="small">${moduleProgress(m)} %</td></tr>`; }).join('')}
    </tbody></table>
    <h2>Studieplan</h2>
    <p class="small">${tasks.filter(t => st.tasks[t.id]).length} av ${tasks.length} planlagte aktiviteter fullført.</p>
    ${S.plan.phases.map((ph, i) => { const ts = tasks.filter(t => t.week.phase === i + 1); const d = ts.filter(t => st.tasks[t.id]).length; return `<div class="small">Fase ${i + 1}: ${esc(ph.name)} – ${d}/${ts.length}</div>${progressBar(pct(d, ts.length))}`; }).join('<div style="height:8px"></div>')}
    <h2>Egne læringsøkter</h2>
    ${st.sessions.length ? `<table class="small"><tbody>${st.sessions.slice().reverse().slice(0, 40).map(s => `<tr><td>${fmtL(new Date(s.t))}</td><td>${s.mod ? `Modul ${modById(s.mod).num}: ${esc(modById(s.mod).short)}` : ''}</td><td>${s.min ? s.min + ' min' : ''}</td></tr>`).join('')}</tbody></table>` : '<p class="empty">Ingen registrerte økter ennå (bruk «+ Registrer læringsøkt» på en modulside).</p>'}
    <h2>Historikk</h2>
    ${st.log.length ? `<table class="small"><tbody>${st.log.slice(0, 80).map(l => `<tr><td style="white-space:nowrap">${new Date(l.t).toLocaleString('nb-NO', { dateStyle: 'short', timeStyle: 'short' })}</td><td>${l.msg}</td></tr>`).join('')}</tbody></table>` : '<p class="empty">Ingen hendelser ennå.</p>'}
    <h2>Sikkerhetskopi</h2>
    <div class="row"><button class="btn" data-act="export">Last ned sikkerhetskopi (JSON)</button>
    <label class="btn">Gjenopprett fra fil<input type="file" accept="application/json" data-act="import" hidden></label>
    <button class="btn" data-act="reset" style="border-color:var(--bad);color:var(--bad)">Nullstill all fremdrift</button></div>
    <div id="exportBox" hidden style="margin-top:12px"><p class="small muted">Hvis nedlastingen ikke starter (f.eks. i en innebygd visning), kopier teksten under og lagre den som en .json-fil.</p><textarea rows="4" readonly></textarea><button class="btn sm" data-act="copyexport">Kopier</button></div>
    <details id="importBox" style="margin-top:12px"><summary>Gjenopprett ved å lime inn JSON</summary><div class="inner"><textarea rows="4"></textarea><button class="btn sm" data-act="importtext">Gjenopprett</button></div></details>`;
  }

  /* ---------- Forelesninger og bøker ---------- */
  function eslRow(x) {
    return `<tr><td><input type="checkbox" data-act="read" data-id="${x.id}" ${st.read[x.id] ? 'checked' : ''} aria-label="Lest ${x.id}"></td><td>${star('esl:' + x.id, 'ESL ' + x.id + ' ' + x.title, eslLink(x.p))} <b>${x.id}</b></td><td>${esc(x.title)}${x.note ? `<br><span class="small faint">${esc(x.note)}</span>` : ''}</td><td class="small">s. ${x.p}</td><td class="small"><a href="#/modul/${x.mod}">Modul ${modById(x.mod).num}</a></td><td class="small"><a href="${eslLink(x.p)}">Les i ESL</a></td></tr>`;
  }
  function eslReadingFor(mid) {
    const xs = []; SRC().esl.forEach(c => c.items.forEach(x => { if (x.mod === mid) xs.push(x); }));
    if (!xs.length) return '';
    return `<h2>Les i læreboka</h2><table class="small"><thead><tr><th>Lest</th><th>§</th><th>Seksjon</th><th>Side</th><th>Modul</th><th></th></tr></thead><tbody>${xs.map(eslRow).join('')}</tbody></table>`;
  }
  function bibliotek(tab) {
    tab = tab || 'forelesninger'; const S = SRC();
    const all = []; S.esl.forEach(c => c.items.forEach(x => all.push(x))); const nRead = all.filter(x => st.read[x.id]).length;
    const tabs = [['forelesninger', 'Forelesninger 2026'], ['esl', 'Lesepensum ESL'], ['dokumenter', 'Formelark, obliger, eksamener'], ['oppsett', 'Oppsett av lokale filer']];
    let body = '';
    if (tab === 'forelesninger') body = `<p class="small muted">De 12 presentasjonene fra våren 2026, i forelesningsrekkefølge. Emnelistene er korte sammendrag laget for plattformen. «Les her» åpner foilene i plattformens PDF-leser.</p>` +
      S.lectures.map(l => `<div class="card" style="margin:10px 0"><div class="row">${star('lec:' + l.n, 'Forelesning STK2100-' + l.n + ': ' + l.title, '#/les/' + encodeURIComponent(l.local))}<b>STK2100-${l.n}: ${esc(l.title)}</b><span class="tag">ESL ${esc(l.esl)}</span><a class="tag" href="#/modul/${l.mod}">Modul ${modById(l.mod).num}: ${esc(modById(l.mod).short)}</a><span class="spacer"></span><a class="btn sm primary" href="#/les/${encodeURIComponent(l.local)}">Les her</a><a class="btn sm" href="${l.url}" target="_blank" rel="noopener">UiO</a></div><ul class="small" style="columns:2;margin:8px 0 0">${l.topics.map(t => `<li>${t}</li>`).join('')}</ul></div>`).join('');
    else if (tab === 'esl') body = `<p class="small muted">Seksjonene som sto på forelesningsfoliene i 2026 (pluss 3.6 og 8.7 fra tidligere år), med boksidetall fra ESLs offisielle innholdsfortegnelse. Kryss av når du har lest. ${nRead} av ${all.length} lest.</p>${progressBar(pct(nRead, all.length))}` +
      S.esl.map(c => `<h3>${esc(c.ch)}</h3><table><thead><tr><th>Lest</th><th>§</th><th>Seksjon</th><th>Side</th><th>Modul</th><th></th></tr></thead><tbody>${c.items.map(eslRow).join('')}</tbody></table>`).join('') +
      `<h3>ISLR (støttelitteratur)</h3><p class="small">Kapittelkobling fra faglærer: ESL kap. 2 → ISLR kap. 2; 3.1 → 3; 4 → 4.1–4.4; 5 → 7.3–7.5; 6 → 7.6; 7.10–7.11 → 5; 9.1 → 7.7; 9.2 → 8.1; 10 og 15 → 8.2; 11 → 10; 14 → 12. <a href="#/les/${encodeURIComponent(S.books.islr.local)}">Åpne ISLR</a></p>`;
    else if (tab === 'dokumenter') {
      const years = [...new Set(window.STK.exams.map(e => e.year))].sort((a, b) => b - a);
      body = S.docs.map(g => `<h3>${esc(g.group)}</h3><ul>${g.items.map(i => `<li>${esc(i.title)} – <a href="#/les/${encodeURIComponent(i.local)}">les her</a> · <a href="${i.url}" target="_blank" rel="noopener">UiO</a></li>`).join('')}</ul>`).join('') +
        `<h3>Eksamener</h3><ul>${years.map(y => { const x = window.STK.exams.find(e => e.year === y); return `<li><b>${y}</b>: oppgaver${here(x.exam, 'les her')}${x.sol ? ` · løsning${here(x.sol, 'les her')}` : ''} · <a href="${x.exam}" target="_blank" rel="noopener">UiO</a></li>`; }).join('')}</ul>`;
    } else body = oppsett();
    return `<h1>Forelesninger og bøker</h1>
      <p class="lead">Alt kursmateriell samlet: forelesningsfoliene, lesepensum i ESL med avkrysning, formelark, obliger og eksamener – med innebygd PDF-leser.</p>
      <div class="callout warn small">Foliene og bøkene er UiOs og forfatternes materiale, og PDF-ene kopieres derfor ikke inn i plattformen. Du laster dem ned én gang til mappen <code>kilder/</code> med skriptet (se «Oppsett»); da leses de lokalt her. Mappen holdes utenfor GitHub. Uten lokale filer kan leseren vise UiO-versjonen direkte.</div>
      <div class="tabs">${tabs.map(([k, l]) => `<button data-act="tab" data-href="#/bibliotek/${k}" class="${tab === k ? 'on' : ''}">${l}</button>`).join('')}</div><div style="padding-top:12px">${body}</div>`;
  }
  function oppsett() {
    const set = st.settings;
    return `<h3>1. Last ned materialet (én gang)</h3>
      <p class="small">I prosjektmappen ligger to skript som henter alle ${'50'} PDF-ene fra UiO (foiler, formelark, obliger, eksamener og løsningsforslag) og de to lærebøkene fra forfatternes offisielle nedlastingslenker:</p>
      <pre>Mac/Linux:   bash last-ned-kilder.sh
Windows:     powershell -ExecutionPolicy Bypass -File .\\last-ned-kilder.ps1</pre>
      <p class="small">Filene havner i <code>kilder/</code>, som står i <code>.gitignore</code>. Hvis bøkene ikke lastes ned automatisk, last dem ned fra <a href="${SRC().books.esl.web}" target="_blank">ESL-siden</a> og <a href="${SRC().books.islr.web}" target="_blank">statlearning.com</a> og lagre dem som <code>kilder/boker/ESL.pdf</code> og <code>kilder/boker/ISLR2.pdf</code>. Kjør skriptet på nytt når nye forelesninger for 2027 legges ut (etter at listen er oppdatert).</p>
      <h3>2. Åpne plattformen lokalt</h3>
      <p class="small">Åpne <code>index.html</code> i nettleseren, eller kjør <code>python3 -m http.server</code> i mappen og gå til <code>http://localhost:8000</code>. På GitHub Pages finnes ikke <code>kilder/</code>, så der viser leseren UiO-versjonen.</p>
      <h3>3. Hvor dokumentene hentes fra</h3>
      <div class="seg">${[['local', 'Lokale filer (kilder/)'], ['web', 'UiO-nettsiden']].map(([k, l]) => `<button data-act="setsrc" data-v="${k}" class="${(set.src || defaultSrc()) === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      <h3>4. Kalibrer sidetall i bøkene</h3>
      <p class="small">PDF-sidenummeret er ikke det samme som boksidetallet (forsiden, forordet og innholdsfortegnelsen kommer først). Åpne boken, finn hvilken PDF-side som er bokside 1 (første side i kapittel 1), og skriv inn forskjellen: <i>forskyvning = PDF-side for bokside 1 − 1</i>.</p>
      <div class="row small">ESL: <input type="number" data-act="setoff" data-id="eslOff" value="${set.eslOff || 0}" style="width:80px"> ISLR: <input type="number" data-act="setoff" data-id="islrOff" value="${set.islrOff || 0}" style="width:80px"> <a href="${eslLink(1)}">Test: åpne ESL bokside 1</a></div>`;
  }
  function les(enc, page) {
    const path = decodeURIComponent(enc || ''); const S = SRC();
    const book = path === S.books.esl.local ? 'esl' : path === S.books.islr.local ? 'islr' : null;
    const mode = st.settings.src || defaultSrc();
    const web = book ? null : S.U + path.replace(/^kilder\//, '');
    const off = book ? (st.settings[book + 'Off'] || 0) : 0;
    const pg = page ? (+page + off) : null; const frag = pg ? '#page=' + pg : '';
    const src = (mode === 'web' && web) ? web + frag : path + frag;
    const name = book ? S.books[book].title : path.split('/').pop();
    return `<div class="row"><a class="small" href="javascript:history.back()">← Tilbake</a><b>${esc(name)}</b>${page ? `<span class="tag">${book ? 'bokside ' + page + ' (PDF-side ' + pg + ')' : 'side ' + page}</span>` : ''}<span class="spacer"></span>
      ${web ? `<div class="seg">${[['local', 'Lokal fil'], ['web', 'UiO']].map(([k, l]) => `<button data-act="setsrc" data-v="${k}" class="${mode === k ? 'on' : ''}">${l}</button>`).join('')}</div>` : ''}
      <a class="btn sm" href="${src}" target="_blank" rel="noopener">Åpne i ny fane</a>${web ? `<a class="btn sm" href="${web}" target="_blank" rel="noopener">Original på UiO</a>` : `<a class="btn sm" href="${S.books[book].web}" target="_blank" rel="noopener">Bokens nettside</a>`}</div>
      <iframe class="pdfview" src="${src}" title="${esc(name)}"></iframe>
      <p class="small faint">Vises ingenting? ${mode === 'local' ? 'Filen finnes trolig ikke i <code>kilder/</code> ennå – kjør nedlastingsskriptet (<a href="#/bibliotek/oppsett">Oppsett</a>)' + (web ? ', eller velg «UiO» over.' : '.') : 'Noen nettlesere blokkerer innebygging av eksterne PDF-er – bruk «Åpne i ny fane».'}</p>`;
  }

  /* ---------- Mine notater ---------- */
  function noteEntries() {
    const out = [];
    Object.entries(st.pageNotes).forEach(([k, n]) => { if (n.text && n.text.trim()) out.push({ kind: 'Side', title: n.title || k, href: '#/' + k, text: n.text, t: n.t }); });
    Object.entries(st.itemNotes).forEach(([k, n]) => { if (!n.text || !n.text.trim()) return; const [kind, id] = k.split(/:(.+)/);
      if (kind === 'ex') { const e = allExercises().find(x => x.id === id); out.push({ kind: 'Oppgave', title: e ? e.title + ' (' + id + ')' : id, href: e ? (e.mod === 'matte' ? '#/matte/oppgaver' : '#/modul/' + e.mod + '/oppgaver') : '#/oppgaver', text: n.text, t: n.t }); }
      else if (kind === 'exam') { const x = S.exams.find(e => e.id === id); out.push({ kind: 'Eksamen', title: x ? `${x.year} oppg. ${x.problem}${x.parts ? ' ' + x.parts : ''}: ${x.title}` : id, href: '#/eksamen', text: n.text, t: n.t }); }
      else if (kind === 'inl') { const [mid, cid] = id.split(':'); const d = S.deep[mid]; let sec = null; if (d) d.sections.forEach((x, i) => (x.checks || []).forEach(c => { if (c.id === cid) sec = [x, i]; })); const m = modById(mid);
        out.push({ kind: 'Øvingsoppgave', title: sec ? `Modul ${m.num}, ${sec[1] + 1}. ${sec[0].title.replace(/\$[^$]*\$/g, '…')}` : id, href: sec ? `#/modul/${mid}/grundig/${secKey(sec[0], sec[1])}` : '#/modul/' + mid + '/grundig', text: n.text, t: n.t }); }
      else if (kind === 'prob') { const p = (window.PROBLEMS || []).find(x => x.id === id); out.push({ kind: 'Regneoppgave', title: p ? p.title : id, href: p ? `#/modul/${p.mod}/oppgaver/reg` : '#/trening', text: n.text, t: n.t }); }
      else if (kind === 'quiz') { const [mid, i] = id.split('#'); const m = modById(mid), x = m && m.quiz[+i]; out.push({ kind: 'Quizspørsmål', title: x ? `Modul ${m.num}: ${x.q.replace(/<[^>]+>/g, '').replace(/\$[^$]*\$/g, '…').slice(0, 90)}` : id, href: '#/modul/' + mid + '/quiz', text: n.text, t: n.t }); } });
    Object.entries(st.notes).forEach(([k, text]) => { if (text && text.trim()) { const w = S.plan.weeks.find(w => w.id === k); out.push({ kind: 'Ukeplan', title: w ? w.label + ': ' + w.title : k, href: '#/plan/' + k, text, t: null }); } });
    return out.sort((a, b) => (b.t || '').localeCompare(a.t || ''));
  }
  function notater() {
    const q = (window.__noteQ || '').toLowerCase(); const all = noteEntries();
    const xs = q ? all.filter(n => (n.title + ' ' + n.text).toLowerCase().includes(q)) : all;
    const stars = Object.entries(st.stars).sort((a, b) => (b[1].t || '').localeCompare(a[1].t || ''));
    const sq = stars.filter(([k, v]) => !q || v.title.toLowerCase().includes(q));
    const starHTML = `<h2>Stjernemerket (${sq.length})</h2>${sq.length ? `<ul class="starlist">${sq.map(([k, v]) => `<li>${star(k, v.title, v.href)} <a href="${esc(v.href)}">${esc(v.title)}</a> <span class="faint small">${new Date(v.t).toLocaleDateString('nb-NO')}</span></li>`).join('')}</ul>` : '<p class="empty">Ingenting stjernemerket ennå. Trykk ☆ ved en oppgave, eksamensoppgave, forelesning, ESL-seksjon, utledning eller modul – eller ☆-knappen nederst til høyre for hele siden.</p>'}<h2>Notater (${xs.length})</h2>`;
    return `<h1>Mine notater og stjerner</h1>
      <p class="lead">Alle notatene dine samlet: sidenotater (knappen «Notater» nederst til høyre på hver side), notater til oppgaver og eksamensoppgaver, og ukenotater fra studieplanen.</p>
      <div class="row" style="margin:12px 0"><input type="text" data-act="noteq" value="${esc(window.__noteQ || '')}" placeholder="Søk i notatene …" style="min-width:260px"><span class="small faint">${xs.length} av ${all.length} notater · ${sq.length} stjerner</span><span class="spacer"></span><button class="btn sm" data-act="notesexport">Last ned som tekstfil</button></div>
      <div id="notesExportBox" hidden><textarea rows="6" readonly></textarea><p class="small muted">Kopier teksten hvis nedlastingen ikke starter.</p></div>
      ${starHTML}
      ${xs.length ? xs.map(n => `<div class="card" style="margin:10px 0"><div class="row small"><span class="tag">${n.kind}</span><a href="${n.href}"><b>${esc(n.title)}</b></a><span class="spacer"></span><span class="faint">${n.t ? new Date(n.t).toLocaleString('nb-NO', { dateStyle: 'short', timeStyle: 'short' }) : ''}</span></div><div class="notetext">${esc(n.text)}</div></div>`).join('') : '<p class="empty">Ingen notater ennå. Trykk «Notater» nederst til høyre på en hvilken som helst side for å begynne.</p>'}`;
  }
  function notesAsText() { return noteEntries().map(n => `## [${n.kind}] ${n.title}\n${n.t ? new Date(n.t).toLocaleString('nb-NO') + '\n' : ''}\n${n.text}\n`).join('\n'); }

  function toggleStar(b) {
    const k = b.dataset.id;
    if (st.stars[k]) { delete st.stars[k]; log('Fjernet stjerne: ' + b.dataset.title); }
    else { st.stars[k] = { title: b.dataset.title, href: b.dataset.href, t: new Date().toISOString() }; log('Stjernemerket: ' + b.dataset.title); }
    save(); const on = !!st.stars[k];
    document.querySelectorAll('.star').forEach(x => { if (x.dataset.id === k) { x.classList.toggle('on', on); x.textContent = on ? '★' : '☆'; x.setAttribute('aria-pressed', on); x.title = on ? 'Fjern stjerne' : 'Stjernemerk'; } });
    if (pageKey() === 'notater' && !on) rerender();
  }
  /* ---------- Notatpanel (globalt) ---------- */
  const pageKey = () => (location.hash.replace(/^#\/?/, '') || 'dashboard');
  function pageTitle() {
    const h1 = $('#app h1'); const tab = $('#app .tabs button.on');
    let t = h1 ? h1.textContent.replace(/[☆★]/g, '').trim() : pageKey();
    if (tab) t += ' – ' + tab.textContent.trim();
    const k = pageKey(); if (k.startsWith('les/')) t = 'Leser: ' + decodeURIComponent(k.split('/')[1]).split('/').pop() + (k.split('/')[2] ? ' s. ' + k.split('/')[2] : '');
    return t;
  }
  function syncNotePanel() {
    const k = pageKey(), n = st.pageNotes[k];
    $('#noteTitle').textContent = pageTitle();
    const ta = $('#noteText'); if (document.activeElement !== ta) ta.value = n ? n.text : '';
    $('#noteBtn').classList.toggle('has', !!(n && n.text && n.text.trim()));
    const ps = $('#pageStar'); ps.dataset.id = 'page:' + k; ps.dataset.title = pageTitle(); ps.dataset.href = '#/' + k; const on = !!st.stars['page:' + k]; ps.classList.toggle('on', on); ps.textContent = on ? '★' : '☆'; ps.title = on ? 'Fjern stjerne for siden' : 'Stjernemerk denne siden';
    $('#noteSaved').textContent = n && n.t ? 'Lagret ' + new Date(n.t).toLocaleString('nb-NO', { dateStyle: 'short', timeStyle: 'short' }) : '';
  }
  (function initNotePanel() {
    $('#noteBtn').addEventListener('click', () => { const p = $('#notePanel'); p.hidden = !p.hidden; if (!p.hidden) { syncNotePanel(); $('#noteText').focus(); } });
    $('#pageStar').addEventListener('click', e => toggleStar(e.currentTarget));
    $('#noteClose').addEventListener('click', () => { $('#notePanel').hidden = true; });
    $('#noteText').addEventListener('input', e => { const k = pageKey(); const text = e.target.value; if (text.trim()) st.pageNotes[k] = { text, title: pageTitle(), t: new Date().toISOString() }; else delete st.pageNotes[k]; save(); $('#noteSaved').textContent = 'Lagret'; $('#noteBtn').classList.toggle('has', !!text.trim()); });
  })();

  /* ---------- Kilder ---------- */
  function kilder() { return S.meta.sourcesHTML; }

  /* ---------- hendelser ---------- */
  function bindOnce(root) {
    root.addEventListener('input', e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      if (b.dataset.act === 'itemnote') { const k = b.dataset.id; if (b.value.trim()) st.itemNotes[k] = { text: b.value, t: new Date().toISOString() }; else delete st.itemNotes[k]; save(); const sm = b.closest('details').querySelector('summary'); if (sm) { const d = sm.querySelector('.dot'); if (b.value.trim() && !d) sm.insertAdjacentHTML('beforeend', ' <span class="dot"></span>'); if (!b.value.trim() && d) d.remove(); } }
      else if (b.dataset.act === 'note') { st.notes[b.dataset.id] = b.value; save(); }
      else if (b.dataset.act === 'noteq') { window.__noteQ = b.value; const pos = b.selectionStart; rerender(); const n = $('#app [data-act=noteq]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } }
    });
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, id = b.dataset.id;
      if (a === 'tab') { location.hash = b.dataset.href; }
      else if (a === 'star') { e.preventDefault(); e.stopPropagation(); toggleStar(b); }
      else if (a === 'modstatus') { const m = mod(id); m.status = +b.dataset.v; m.last = new Date().toISOString(); log(`Modul ${modById(id).num} satt til «${MOD_STATES[m.status]}»`); save(); rerender(); }
      else if (a === 'session') { const inp = document.getElementById('sessMin'); const min = inp ? inp.value : '60'; st.sessions.push({ t: new Date().toISOString(), mod: id, min: parseInt(min, 10) || null }); touch(id); log(`Læringsøkt registrert: modul ${modById(id).num} (${parseInt(min, 10) || '?'} min)`); save(); rerender(); }
      else if (a === 'markdone') { st.ex[id] = 3; const ex = allExercises().find(x => x.id === id); if (ex && ex.mod !== 'matte' && modById(ex.mod)) touch(ex.mod); log(`Oppgave ${id}: ${EX_STATES[3]}`); save(); refreshExMark('ex', id); }
      else if (a === 'quizopt') { quizAnswer(b); }
      else if (a === 'quizretry') { quizRetry(id); }
      else if (a === 'quizstart') { quizStart(id, b.dataset.k); }
      else if (a === 'review') { const m = mod(id); if (b.dataset.v === 'good') m.level = Math.min(m.level + 1, INTERVALS.length - 1); else m.level = 0; m.last = new Date().toISOString(); m.reviews.push({ t: m.last, v: b.dataset.v }); log(`Repetert modul ${modById(id).num}: ${b.dataset.v === 'good' ? 'gikk bra' : 'var vanskelig'}`); save(); rerender(); }
      else if (a === 'examsort') { window.__examFilter = Object.assign(window.__examFilter || { topic: '' }, { sort: b.dataset.v }); rerender(); }
      else if (a === 'export') { const box = document.getElementById('exportBox'); if (box) { box.hidden = false; box.querySelector('textarea').value = JSON.stringify(st); } try { const blob = new Blob([JSON.stringify(st, null, 1)], { type: 'application/json' }); const u = URL.createObjectURL(blob); const l = document.createElement('a'); l.href = u; l.download = 'stk2100-fremdrift-' + new Date().toISOString().slice(0, 10) + '.json'; l.click(); URL.revokeObjectURL(u); } catch (err) { } }
      else if (a === 'reset') { if (b.dataset.armed) { st = blank(); save(); rerender(); } else { b.dataset.armed = '1'; b.textContent = 'Klikk igjen for å slette alt (kan ikke angres)'; } }
      else if (a === 'setsrc') { st.settings.src = b.dataset.v; save(); rerender(); }
      else if (a === 'notesexport') { const txt = notesAsText(); const box = $('#notesExportBox'); box.hidden = false; box.querySelector('textarea').value = txt; try { const u = URL.createObjectURL(new Blob([txt], { type: 'text/markdown' })); const l = document.createElement('a'); l.href = u; l.download = 'stk2100-notater-' + new Date().toISOString().slice(0, 10) + '.md'; l.click(); URL.revokeObjectURL(u); } catch (err) { } }
      else if (a === 'copyexport') { const t = document.querySelector('#exportBox textarea'); try { navigator.clipboard.writeText(t.value); b.textContent = 'Kopiert'; } catch (err) { t.select(); } }
      else if (a === 'importtext') { const t = document.querySelector('#importBox textarea'); try { st = Object.assign(blank(), JSON.parse(t.value)); save(); rerender(); } catch (err) { b.textContent = 'Ugyldig JSON – prøv igjen'; } }
    });
    root.addEventListener('change', e => {
      const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act, id = b.dataset.id;
      if (a === 'task') { st.tasks[id] = b.checked; if (!b.checked) delete st.tasks[id]; const t = planTasks().find(x => x.id === id); if (t && b.checked) { log(`Fullført: ${t.week.label} – ${t.t.replace(/<[^>]+>/g, '')}`); (t.mods || []).forEach(touch); } save(); b.closest('.task').classList.toggle('done', b.checked); updateWeekCount(b); }
      else if (a === 'check') { if (b.checked) st.check[id] = true; else delete st.check[id]; touch(id.split(':')[0]); save(); }
      else if (a === 'hard') { mod(id).hard = b.checked; log(`Modul ${modById(id).num} ${b.checked ? 'markert' : 'avmerket'} som vanskelig`); save(); }
      else if (a === 'modstatus-sel') { const m = mod(id); m.status = +b.value; m.last = new Date().toISOString(); log(`Modul ${modById(id).num} satt til «${MOD_STATES[m.status]}»`); save(); }
      else if (a === 'exstatus') { const store = b.dataset.kind === 'ex' ? st.ex : st.exam; store[id] = +b.value; const lbl = b.dataset.kind === 'ex' ? 'Oppgave' : 'Eksamensoppgave'; log(`${lbl} ${id}: ${EX_STATES[+b.value]}`); if (b.dataset.kind === 'ex') { const e = allExercises().find(x => x.id === id); if (e) touch(e.mod); } else { const x = S.exams.find(x => x.id === id); if (x) x.topics.forEach(touch); } save(); refreshExMark(b.dataset.kind, id); }
      else if (a === 'exf') { window.__exFilter = Object.assign(window.__exFilter || { mod: '', lvl: '', st: '' }, { [b.dataset.k]: b.value }); rerender(); }
      else if (a === 'examtopic') { window.__examFilter = Object.assign(window.__examFilter || { sort: 'year' }, { topic: b.value }); rerender(); }
      else if (a === 'note') { st.notes[id] = b.value; save(); }
      else if (a === 'read') { if (b.checked) { st.read[id] = new Date().toISOString(); const x = []; SRC().esl.forEach(c => c.items.forEach(i => { if (i.id === id) x.push(i); })); x.forEach(i => touch(i.mod)); log(`Lest ESL ${id}`); } else delete st.read[id]; save(); }
      else if (a === 'setoff') { st.settings[id] = parseInt(b.value, 10) || 0; save(); }
      else if (a === 'import') { const f = b.files[0]; if (!f) return; f.text().then(t => { try { st = Object.assign(blank(), JSON.parse(t)); save(); rerender(); } catch (err) { b.closest('label').firstChild.textContent = 'Ugyldig fil – velg en annen '; } }); }
    });
  }
  function bind(root, name, arg, arg2, arg3) {
    if (name === 'matte' && arg === 'oppgaver' && arg2) { const el = document.getElementById('m-' + arg2); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 30); return; }
    if (name === 'modul' && arg2 === 'oppgaver' && arg3) { const el = document.getElementById('x-' + arg3) || document.getElementById(arg3); if (el) setTimeout(() => { el.scrollIntoView({ block: 'start' }); if (el.id.startsWith('ex-')) flashEl(el); }, 30); return; }
    if (name === 'eksamen' && arg) { const el = document.getElementById('e-' + arg); if (el) setTimeout(() => { el.scrollIntoView({ block: 'center' }); flashEl(el); }, 30); return; }
    if (name === 'modul' && arg2 === 'grundig' && arg3 !== undefined) { const el = document.getElementById('d-' + arg3); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 30); return; }
    if (name === 'matte' && arg && arg !== 'oppgaver') { const el = document.getElementById('m-' + arg); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 30); }
    if (name === 'plan' && arg) { const el = document.getElementById('w-' + arg); if (el) setTimeout(() => el.scrollIntoView({ block: 'start' }), 30); }
  }
  function updateWeekCount(input) {
    const w = input.closest('details.week'); if (!w) return;
    const boxes = w.querySelectorAll('input[data-act=task]'); const d = [...boxes].filter(x => x.checked).length;
    const sp = w.querySelector('summary .small.faint'); if (sp) sp.textContent = sp.textContent.replace(/\d+\/\d+$/, d + '/' + boxes.length);
  }
  function quizStart(id, k) {
    const m = modById(id); const S0 = quizStats(m); const n = m.quiz.length; const idx = m.quiz.map((_, i) => i);
    const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    let sel;
    if (k === 'all') sel = idx;
    else if (k === 'wrong') sel = shuffle(idx.filter(i => S0.qs[i] && !S0.qs[i].last));
    else { const kk = Math.min(+k, n); const unseen = shuffle(idx.filter(i => !S0.qs[i])), wrong = shuffle(idx.filter(i => S0.qs[i] && !S0.qs[i].last)), rest = shuffle(idx.filter(i => S0.qs[i] && S0.qs[i].last));
      sel = unseen.concat(wrong, rest).slice(0, kk).sort((a, b) => a - b); }
    st.quizCur = st.quizCur || {}; st.quizCur[id] = { ans: {}, sel, start: new Date().toISOString() }; save(); rerender();
  }
  function quizRecord(id, partial) {
    const m = modById(id); const cur = st.quizCur[id]; if (!cur || cur.saved) return;
    const sel = quizSel(cur, m); const n = sel.length;
    const done = sel.filter(i => cur.ans[i] !== undefined).length; if (!done) return;
    const ok = sel.filter(i => cur.ans[i] === m.quiz[i].a).length;
    const q = st.quiz[id] || { best: 0, n, attempts: 0, history: [] }; q.history = q.history || [];
    q.attempts++; if (!partial && (!q.n || ok / n > q.best / q.n || (ok / n === q.best / q.n && n > q.n))) { q.best = ok; q.n = n; }
    if (!q.n) q.n = n;
    q.history.push({ t: new Date().toISOString(), ok, n, done, partial: !!partial, ans: Object.assign({}, cur.ans) });
    st.quiz[id] = q; cur.saved = true; touch(id); log(`Kunnskapstest modul ${m.num}: ${ok}/${n}${partial ? ` (delvis, ${done} besvart)` : ''}`);
  }
  function quizAnswer(btn) {
    const box = btn.closest('.quiz-q'); if (box.dataset.done) return;
    const id = $('#quiz').dataset.mod; const m = modById(id); const i = +btn.dataset.i; const q = m.quiz[i]; const j = +btn.dataset.j;
    st.quizCur = st.quizCur || {}; const cur = st.quizCur[id] = st.quizCur[id] || { ans: {}, sel: m.quiz.map((_, k) => k), start: new Date().toISOString() };
    if (cur.saved) return; box.dataset.done = '1'; cur.ans[i] = j;
    st.quizStat = st.quizStat || {}; const qs = st.quizStat[id] = st.quizStat[id] || {}; const r = qs[i] = qs[i] || { n: 0, ok: 0, last: 0 };
    r.n++; if (j === q.a) r.ok++; r.last = j === q.a ? 1 : 0;
    box.querySelectorAll('.opt').forEach((o, k) => { if (k === q.a) o.classList.add('right'); else if (k === j) o.classList.add('wrong'); });
    box.dataset.ok = j === q.a ? '1' : '0';
    const ex = box.querySelector('.expl'); ex.hidden = false;
    ex.innerHTML = `<b>${j === q.a ? 'Riktig.' : 'Ikke riktig.'}</b> ${q.expl}`; renderMath(ex);
    const sel = quizSel(cur, m), n = sel.length, done = sel.filter(k => cur.ans[k] !== undefined).length, ok = sel.filter(k => cur.ans[k] === m.quiz[k].a).length;
    if (done >= n) { quizRecord(id, false); save(); rerender(); return; }
    save(); $('#quizscore').textContent = `${ok} riktige av ${done} besvarte (${n} totalt). Svarene lagres underveis.`;
  }
  function quizRetry(id) {
    st.quizCur = st.quizCur || {}; quizRecord(id, true); delete st.quizCur[id]; save(); rerender();
  }

  // Stabil nøkkel for et avsnitt i grundig gjennomgang: egen key hvis satt, ellers posisjonen (bakoverkompatibelt).
  const secKey = (x, i) => String(x.key !== undefined ? x.key : i);
  const strip = h => { const d = document.createElement('div'); d.innerHTML = h || ''; d.querySelectorAll('svg,pre').forEach(n => n.remove()); return d.textContent.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim(); };
  window.renderMathIn = el => renderMath(el);
  window.STKApp = {
    core: { get st() { return st; }, save: () => save(), renderMath: el => renderMath(el), log: m => log(m), touch: id => touch(id), rerender: () => rerender() },
    context(key) {
      const [kind, a, b] = key.split(':');
      const TN = { intuisjon: 'Intuisjon', teori: 'Matematisk fundament', eksempler: 'Eksempler', sammenhenger: 'Sammenhenger', oppsummering: 'Oppsummering' };
      if (kind === 'deep') { const m = modById(a), x = S.deep[a].sections.find((y, i) => secKey(y, i) === b); return { key, title: `Modul ${m.num} (${m.title}) – ${x.title}`, text: strip(x.html) }; }
      if (kind === 'tab') { const m = modById(a); const f = { intuisjon: 'intuition', teori: 'theory', eksempler: 'examples', sammenhenger: 'connections', oppsummering: 'summary' }[b]; return { key, title: `Modul ${m.num} (${m.title}) – ${TN[b]}`, text: `ESL-seksjoner: ${strip(m.esl)}\n\n` + strip(m[f]) }; }
      if (kind === 'math') { const x = S.math.find(x => x.id === a); return { key, title: 'Matematisk fundament – ' + x.title, text: strip(x.html) }; }
      if (kind === 'ex') { const e = allExercises().find(x => x.id === key.slice(3)); return { key, title: 'Oppgave: ' + e.title, text: 'OPPGAVE:\n' + strip(e.q) + '\n\nLØSNINGSFORSLAG (fra plattformen – ikke vis det til studenten uten at studenten ber om det; gi heller hint først):\n' + strip(e.sol) }; }
      if (kind === 'exam') { const x = S.exams.find(x => x.id === key.slice(5)); return { key, title: `Eksamen ${x.year} oppgave ${x.problem}: ${x.title}`, text: `Sammendrag av UiO-eksamensoppgaven (selve oppgaveteksten har du ikke): ${strip(x.desc)}\nTemaer: ${x.topics.map(t => modById(t).title).join(', ')}\nFerdigheter: ${x.skills.join(', ')}` }; }
      return null;
    },
    saveClaudeNote(title, q, a) {
      const k = pageKey(); const prev = st.pageNotes[k] ? st.pageNotes[k].text : '';
      const add = `[Claude] ${q ? 'Spørsmål: ' + q + '\n' : ''}Svar: ${a}`;
      st.pageNotes[k] = { text: (prev ? prev + '\n\n' : '') + add, title: pageTitle(), t: new Date().toISOString() }; save(); syncNotePanel(); log('Lagret Claude-svar i notater: ' + title);
    }
  };
  bindOnce($('#app'));
  route();
})();
