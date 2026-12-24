/* Trening: oppgavekort med nye tall, øvingssett (som i ECON1310), prøve på tid og øvingsoppgaver underveis i teksten.
   Bruker window.STKApp.core (tilstand, lagring, KaTeX) og window.PROBLEMS. */
(function () {
  'use strict';
  const core = () => window.STKApp.core; const st = () => core().st; const save = () => core().save(); const math = el => core().renderMath(el);
  const S = window.STK; const PR = () => window.PROBLEMS || [];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const LV = ['', 'Grunnleggende', 'Anvendelse', 'Eksamensnivå'];
  const modName = id => { const m = S.modules.find(x => x.id === id); return m ? `Modul ${m.num}: ${m.short}` : id; };
  const todayKey = () => new Date().toISOString().slice(0, 10);
  const shuffle = a => { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };

  /* ---------- tolking av svar: tall, brøk, enkle uttrykk ---------- */
  function parseVal(src) {
    let s = String(src || '').trim().toLowerCase().replace(/\s+/g, '').replace(/−/g, '-').replace(/·|×/g, '*').replace(/(\d),(\d)/g, '$1.$2');
    if (!s) return NaN; let i = 0;
    const peek = () => s[i], eat = c => { if (s[i] === c) { i++; return true; } return false; };
    function prim() {
      if (eat('(')) { const v = expr(); if (!eat(')')) throw 0; return v; }
      if (eat('-')) return -prim(); if (eat('+')) return prim();
      const m = /^(\d*\.?\d+(e[-+]?\d+)?)/.exec(s.slice(i)); if (m) { i += m[0].length; return +m[0]; }
      const w = /^(sqrt|exp|ln|log|abs|pi|e)/.exec(s.slice(i)); if (w) { i += w[0].length; if (w[0] === 'pi') return Math.PI; if (w[0] === 'e') return Math.E; const a = prim(); return { sqrt: Math.sqrt, exp: Math.exp, ln: Math.log, log: Math.log, abs: Math.abs }[w[0]](a); }
      throw 0;
    }
    function pow() { const b = prim(); if (eat('^')) return Math.pow(b, pow()); return b; }
    function term() { let v = pow(); for (;;) { if (eat('*')) v *= pow(); else if (eat('/')) v /= pow(); else if (peek() === '(') v *= pow(); else return v; } }
    function expr() { let v = term(); for (;;) { if (eat('+')) v += term(); else if (eat('-')) v -= term(); else return v; } }
    try { const v = expr(); if (i !== s.length) return NaN; if (s.endsWith('%')) return v / 100; return v; } catch (e) { return NaN; }
  }
  const close = (x, v, tol) => { if (!isFinite(x)) return false; if (tol === 0) return Math.abs(x - v) < 1e-6; const t = tol === undefined ? 0.01 : tol; return Math.abs(x - v) <= Math.max(t * Math.abs(v), 0.006); };

  /* typiske feil: errs = [{ v, m, k? }] – gir en målrettet tilbakemelding når svaret treffer en kjent feil */
  function diagnose(errs, el) { if (!errs || !errs.length) return ''; const vals = [...el.querySelectorAll('[data-pf]')].map(i => parseVal(i.value));
    const hit = errs.find(e => vals.some((x, k) => (e.k === undefined || e.k === k) && isFinite(x) && close(x, e.v, 0.005)));
    return hit ? `<div class="diag"><b>Typisk feil:</b> ${hit.m}</div>` : ''; }
  /* ---------- registrering ---------- */
  function record(kind, key, ok) {
    const s = st(); s.prob = s.prob || {}; s.inl = s.inl || {}; s.trainDay = s.trainDay || {};
    const box = kind === 'g' ? s.prob : kind === 'd' ? s.inl : null;
    if (box) { const r = box[key] = box[key] || { n: 0, ok: 0, last: 0 }; r.n++; if (ok) r.ok++; r.last = ok ? 1 : 0; r.t = new Date().toISOString(); }
    if (kind === 'q') { const [mid, i] = key.split('#'); s.quizStat = s.quizStat || {}; const q = s.quizStat[mid] = s.quizStat[mid] || {}; const r = q[i] = q[i] || { n: 0, ok: 0, last: 0 }; r.n++; if (ok) r.ok++; r.last = ok ? 1 : 0; }
    const d = s.trainDay[todayKey()] = s.trainDay[todayKey()] || { n: 0, ok: 0 }; d.n++; if (ok) d.ok++;
    save();
  }
  function rankOf(ref) { const s = st(); let r;
    if (ref.t === 'g') r = (s.prob || {})[ref.id]; else if (ref.t === 'd') r = (s.inl || {})[ref.key]; else r = ((s.quizStat || {})[ref.mod] || {})[ref.i];
    return !r ? 0 : r.last ? 2 : 1; }

  /* ---------- oppgavekort ---------- */
  const CARDS = {}; let cid = 0;
  function newCard(p, mode) { const id = 'pc' + (++cid); CARDS[id] = { p, P: p.gen(), step: 0, done: false, mode: mode || 'free', shown: false }; return id; }
  function fieldsHTML(c) { return c.p.ans(c.P).map((a, k) => `<label class="pfield"><span>${a.l}</span><input type="text" inputmode="decimal" autocomplete="off" data-pf="${k}" placeholder="tall, brøk eller uttrykk"><i class="pmark" data-pm="${k}"></i></label>`).join(''); }
  function cardInner(id) {
    const c = CARDS[id], p = c.p, exam = c.mode === 'exam';
    const solvedP = !exam && ((st().prob || {})[p.id] || {}).ok;
    return `<div class="pmeta"><span class="tag">${esc(modName(p.mod))}</span>${!exam && window.STKTags ? window.STKTags.bar('prob:' + p.id) : ''}<span class="tag lv${p.lvl}">Nivå ${p.lvl}</span>${exam ? '' : `<span class="small faint">${statLine(p.id)}</span>`}${solvedP ? '<span class="solved-badge">✓ Løst</span>' : (!exam && ((st().prob || {})[p.id] || {}).n ? '<span class="failed-badge">✗ Ikke fått til ennå</span>' : '')}</div>
      <h4 class="ptitle">${esc(p.title)}</h4><div class="pq prose">${p.q(c.P)}</div>
      <div class="pfields">${fieldsHTML(c)}</div>
      ${exam ? '' : `<div class="row pbtns"><button class="btn primary sm" data-pc="check">Sjekk svar</button><button class="btn sm" data-pc="hint">Hint</button><button class="btn sm" data-pc="step">Neste steg</button><button class="btn sm" data-pc="sol">Vis full løsning</button>${c.mode === 'free' ? '<button class="btn sm" data-pc="new">Ny variant</button>' : ''}<button class="btn sm" data-pc="ask">Spør Claude</button></div>`}
      <div class="pmsg small"></div><div class="psteps prose"></div>`;
  }
  function statLine(pid) { const r = (st().prob || {})[pid]; return r ? `Løst ${r.ok} av ${r.n} forsøk${r.last ? ' · sist riktig' : ' · sist feil'}` : 'Ikke prøvd ennå'; }
  function cardHTML(p, mode) { const id = newCard(p, mode); const sv = mode !== 'exam' && mode !== 'set' && ((st().prob || {})[p.id] || {}).ok; return `<div class="pcard${sv ? ' solved' : ''}" data-card="${id}">${cardInner(id)}${cardNote(p, mode)}</div>`; }
  const cardNote = (p, mode) => mode === 'free' && window.STKTags ? window.STKTags.note('prob:' + p.id, 'Notat til oppgaven') : '';
  function grade(el, c) { const ans = c.p.ans(c.P); let all = true;
    ans.forEach((a, k) => { const inp = el.querySelector(`[data-pf="${k}"]`), x = parseVal(inp.value), ok = close(x, a.v, a.tol); all = all && ok; const m = el.querySelector(`[data-pm="${k}"]`); m.textContent = inp.value.trim() ? (ok ? '✓' : '✗') : ''; m.className = 'pmark ' + (ok ? 'ok' : 'bad'); inp.classList.toggle('okf', ok); inp.classList.toggle('badf', !ok && !!inp.value.trim()); });
    return all; }
  function solutionHTML(c) { const p = c.p, P = c.P; return `<div class="psol"><b>Løsning</b><ol>${p.steps(P).map(s => `<li>${s}</li>`).join('')}</ol><p><b>Svar:</b> ${p.ans(P).map(a => `${a.l} = $${window.STAT.fk(a.v, 4)}$`).join(' · ')}</p>${p.interp ? `<p class="callout small">${p.interp(P)}</p>` : ''}</div>`; }
  function onCard(btn) {
    const el = btn.closest('[data-card]'), id = el.dataset.card, c = CARDS[id]; if (!c) return; const a = btn.dataset.pc, msg = el.querySelector('.pmsg'), stp = el.querySelector('.psteps');
    if (a === 'check' && ![...el.querySelectorAll('[data-pf]')].some(i => i.value.trim())) { msg.innerHTML = '<span class="faint">Skriv inn et svar først.</span>'; return; }
    if (a === 'check') { const ok = grade(el, c); if (!c.done) { c.done = true; record('g', c.p.id, ok && !c.shown); } if (ok && !c.shown && c.mode === 'free') { const fb = el.querySelector('.pmeta .failed-badge'); if (fb) fb.remove(); markSolved(el); } else if (!ok && c.mode === 'free' && !((st().prob || {})[c.p.id] || {}).ok && !el.querySelector('.pmeta .failed-badge')) el.querySelector('.pmeta').insertAdjacentHTML('beforeend', '<span class="failed-badge">✗ Ikke fått til ennå</span>'); el.dispatchEvent(new CustomEvent('stk:answered', { bubbles: true }));
      msg.innerHTML = ok ? '<span class="good">Riktig!</span> ' + (c.p.interp ? 'Se tolkningen under løsningen.' : '') : '<span class="bad">Ikke riktig ennå.</span> Prøv igjen, ta et hint eller se neste steg.' + diagnose(c.p.errs && c.p.errs(c.P), el); math(msg); if (ok) { stp.innerHTML = solutionHTML(c); math(stp); } }
    else if (a === 'hint') { msg.innerHTML = '<b>Hint:</b> ' + c.p.hint(c.P); math(msg); }
    else if (a === 'step') { const S2 = c.p.steps(c.P); if (c.step < S2.length) c.step++; if (c.step >= S2.length) c.shown = true; stp.innerHTML = `<ol>${S2.slice(0, c.step).map(s => `<li>${s}</li>`).join('')}</ol>`; math(stp); }
    else if (a === 'sol') { c.shown = true; if (!c.done) { c.done = true; record('g', c.p.id, false); el.dispatchEvent(new CustomEvent('stk:answered', { bubbles: true })); } stp.innerHTML = solutionHTML(c); math(stp); }
    else if (a === 'new') { CARDS[id] = { p: c.p, P: c.p.gen(), step: 0, done: false, mode: c.mode, shown: false }; el.innerHTML = cardInner(id) + cardNote(c.p, c.mode); math(el); }
    else if (a === 'ask') { const txt = el.querySelector('.pq').innerText; window.STKChat && window.STKChat.open({ key: 'prob:' + c.p.id + ':' + JSON.stringify(c.P).length, title: 'Regneoppgave: ' + c.p.title, text: 'OPPGAVE (med tallene studenten har fått):\n' + txt + '\n\nFASIT (ikke avslør før studenten ber om det): ' + c.p.ans(c.P).map(x => x.l.replace(/\$/g, '') + ' = ' + (+x.v.toFixed(4))).join('; ') }, null); }
  }

  /* ---------- øvingsoppgaver underveis i teksten ---------- */
  function inlineHTML(mid, ch) { const key = mid + ':' + ch.id; const r = ch.isVar ? null : (st().inl || {})[key];
    const mc = ch.opts; const body = mc ? `<div class="ovopts">${ch.opts.map((o, k) => `<button class="opt" data-ovo="${k}">${o}</button>`).join('')}</div><div class="row">${window.STKTags ? window.STKTags.bar('inl:' + key) : ''}</div>`
      : `<div class="pfields">${ch.ans.map((a, k) => `<label class="pfield"><span>${a.l}</span><input type="text" inputmode="decimal" autocomplete="off" data-pf="${k}" placeholder="svar"><i class="pmark" data-pm="${k}"></i></label>`).join('')}</div><div class="row pbtns"><button class="btn primary sm" data-ov="check">Sjekk</button>${ch.hint ? '<button class="btn sm" data-ov="hint">Hint</button>' : ''}${ch.steps ? '<button class="btn sm" data-ov="step">Neste steg</button>' : ''}<button class="btn sm" data-ov="sol">${ch.steps ? 'Vis full løsning' : 'Vis løsning'}</button>${hasGen(mid + ':' + ch.id) ? '<button class="btn sm newnum" data-ov="new" title="Samme oppgave med nye tall">🎲 Nye tall</button>' : ''}<span class="spacer"></span>${window.STKTags ? window.STKTags.bar('inl:' + mid + ':' + ch.id) : ''}</div>`;
    return `<div class="ov${r && r.ok ? ' solved' : ''}" data-ovk="${esc(key)}"><div class="ovh">✎ Øv underveis${ch.isVar ? '<span class="tag gen">Nye tall</span>' : ''}${r && r.ok ? `<span class="solved-badge">✓ Løst</span>` : ''}${r ? `<span class="small faint"> · ${r.last ? 'sist riktig' : 'sist feil'}${r.n > 1 ? ` · ${r.ok} av ${r.n} forsøk riktig` : ''}</span>` : ''}</div><div class="prose">${ch.q}</div>${body}<div class="pmsg small"></div>${ch.steps ? '<ol class="steps ovsteps"></ol>' : ''}<div class="ovsol prose" hidden>${ch.steps ? '<b>Full løsning</b>' : ''}${ch.sol}</div>${window.STKTags ? window.STKTags.note('inl:' + key, 'Notat til oppgaven') : ''}</div>`; }
  /* Nye tall: STK.gen[mid][id] = { gen(r) → P, q(P), ans(P), hint?(P), sol(P), errs?(P) } */
  const VAR = new WeakMap();
  const hasGen = key => { const [mid, id] = key.split(':'); return !!(S.gen && S.gen[mid] && S.gen[mid][id]); };
  function variantOf(key, seed) { const [mid, id] = key.split(':'); const g = S.gen && S.gen[mid] && S.gen[mid][id]; const base = findInline(key); if (!g || !base) return null;
    const r = window.STAT.rng(seed || (1 + Math.floor(Math.random() * 2e9))); const P = g.gen(r);
    const steps = g.steps ? g.steps(P) : null;
    return Object.assign({}, base, { q: g.q(P), ans: g.ans(P), hint: g.hint ? g.hint(P) : base.hint, steps, sol: g.sol ? g.sol(P) : `<ol class="steps">${(steps || []).map(x => `<li>${x}</li>`).join('')}</ol>`, errs: g.errs ? g.errs(P) : null, isVar: true }); }
  /* oppgavesett i avsnittet: nye tall fra generatorene til avsnittets øvingsoppgaver */
  function sectionSetFill(box) { const [mid, si] = box.dataset.sset.split(':'); const x = S.deep[mid] && S.deep[mid].sections[+si]; if (!x) return;
    const ids = (x.checks || []).filter(ch => hasGen(mid + ':' + ch.id)).map(ch => ch.id); if (!ids.length) { box.remove(); return; }
    const n = Math.max(3, Math.min(4, ids.length)); const list = box.querySelector('.ssetlist'); list.innerHTML = '';
    for (let k = 0; k < n; k++) { const v = variantOf(mid + ':' + ids[k % ids.length]); const t = document.createElement('div'); t.innerHTML = inlineHTML(mid, v).replace('✎ Øv underveis', `Oppgave ${k + 1}`); const el = t.firstElementChild; list.appendChild(el); VAR.set(el, v); }
    math(list); }
  const findInline = key => { const [mid, id] = key.split(':'); const d = S.deep[mid]; if (!d) return null; for (const x of d.sections) for (const ch of x.checks || []) if (ch.id === id) return ch; return null; };
  function markSolved(el) { if (!el || el.classList.contains('solved')) return; el.classList.remove('failed'); el.classList.add('solved'); const h = el.querySelector('.ovh, .pmeta'); if (h && !h.querySelector('.solved-badge')) h.insertAdjacentHTML('beforeend', '<span class="solved-badge">✓ Løst</span>'); refreshToc(); }
  function refreshToc() { /* oppdater tellerne i innholdslisten uten å tegne siden på nytt */
    const m = /#\/modul\/(\w+)\/grundig/.exec(location.hash); if (!m || !S.deep[m[1]]) return; const d = S.deep[m[1]];
    const lis = document.querySelectorAll('.toc li'); d.sections.forEach((x, i) => { const li = lis[i]; if (!li || !(x.checks || []).length) return; const n = x.checks.length, k = x.checks.filter(ch => ((st().inl || {})[m[1] + ':' + ch.id] || {}).ok).length; const sp = li.querySelector('span.small'); if (sp) { sp.className = 'small ' + (k === n ? 'good' : 'faint'); sp.textContent = `· ${k}/${n} løst${k === n ? ' ✓' : ''}`; } }); }
  function onInline(btn) {
    let el = btn.closest('.ov'); const key = el.dataset.ovk; const ch = VAR.get(el) || findInline(key); if (!ch) return;
    if (btn.dataset.ov === 'newset') return;
    if (btn.dataset.ov === 'new') { const v = variantOf(key); if (!v) return; const t = document.createElement('div'); t.innerHTML = inlineHTML(key.split(':')[0], v); const ne = t.firstElementChild; el.replaceWith(ne); VAR.set(ne, v); math(ne); const ix = ne.closest('[data-ix]'); if (ix) ix.classList.add('ixvar'); const f = ne.querySelector('[data-pf="0"]'); if (f) f.focus({ preventScroll: true }); return; } const msg = el.querySelector('.pmsg'), sol = el.querySelector('.ovsol');
    if (btn.dataset.ovo !== undefined) { if (el.dataset.done) return; el.dataset.done = 1; const j = +btn.dataset.ovo, ok = j === ch.a; el.querySelectorAll('[data-ovo]').forEach((o, k) => { if (k === ch.a) o.classList.add('right'); else if (k === j) o.classList.add('wrong'); }); record('d', key, ok); if (ok) markSolved(el); else el.classList.add('failed'); el.dispatchEvent(new CustomEvent('stk:answered', { bubbles: true })); msg.innerHTML = ok ? '<span class="good">Riktig.</span>' : '<span class="bad">Ikke riktig.</span>' + (ch.why && ch.why[j] ? `<div class="diag">${ch.why[j]}</div>` : ''); math(msg); sol.hidden = false; math(sol); return; }
    const a = btn.dataset.ov;
    if (a === 'check' && ![...el.querySelectorAll('[data-pf]')].some(i => i.value.trim())) { msg.innerHTML = '<span class="faint">Skriv inn et svar først.</span>'; return; }
    if (a === 'check') { let all = true; ch.ans.forEach((x, k) => { const inp = el.querySelector(`[data-pf="${k}"]`), ok = close(parseVal(inp.value), x.v, x.tol); all = all && ok; const m = el.querySelector(`[data-pm="${k}"]`); m.textContent = inp.value.trim() ? (ok ? '✓' : '✗') : ''; m.className = 'pmark ' + (ok ? 'ok' : 'bad'); });
      if (!el.dataset.done) { el.dataset.done = 1; record('d', key, all); } if (all) markSolved(el); else if (!(st().inl[key] || {}).ok) el.classList.add('failed'); el.dispatchEvent(new CustomEvent('stk:answered', { bubbles: true })); msg.innerHTML = all ? '<span class="good">Riktig!</span>' : '<span class="bad">Ikke riktig ennå.</span> Prøv igjen eller se løsningen.' + diagnose(ch.errs, el); math(msg); if (all) { sol.hidden = false; math(sol); } }
    else if (a === 'hint') { msg.innerHTML = '<b>Hint:</b> ' + ch.hint; math(msg); }
    else if (a === 'step') { const ol = el.querySelector('.ovsteps'); const k = ol.children.length; if (k < ch.steps.length) { if (!el.dataset.done && k === ch.steps.length - 1) { el.dataset.done = 1; record('d', key, false); el.dispatchEvent(new CustomEvent('stk:answered', { bubbles: true })); } const li = document.createElement('li'); li.innerHTML = ch.steps[k]; ol.appendChild(li); math(li); } if (ol.children.length >= ch.steps.length) btn.disabled = true; }
    else if (a === 'sol') { if (!el.dataset.done) { el.dataset.done = 1; record('d', key, false); } sol.hidden = false; math(sol); el.dispatchEvent(new CustomEvent('stk:answered', { bubbles: true })); }
  }

  /* ---------- øvingssett ---------- */
  function pool(cfg) {
    const out = []; const mods = cfg.mod === 'ALL' ? S.modules.map(m => m.id) : [cfg.mod];
    mods.forEach(mid => { const m = S.modules.find(x => x.id === mid); if (!m) return;
      if (cfg.type === 'alle' || cfg.type === 'mc') m.quiz.forEach((q, i) => out.push({ t: 'q', mod: mid, i, lvl: 1 }));
      if (cfg.type === 'alle' || cfg.type === 'reg') PR().filter(p => p.mod === mid).forEach(p => out.push({ t: 'g', mod: mid, id: p.id, lvl: p.lvl }));
      if (cfg.type === 'alle' || cfg.type === 'inl') { const d = S.deep[mid]; if (d) d.sections.forEach(x => (x.checks || []).forEach(ch => out.push({ t: 'd', mod: mid, key: mid + ':' + ch.id, lvl: 2 }))); } });
    return cfg.lvl ? out.filter(r => r.lvl === +cfg.lvl) : out;
  }
  function makeSet(cfg, only) {
    let P0 = only ? only.slice() : pool(cfg);
    P0 = P0.map(r => [rankOf(r), Math.random(), r]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(x => x[2]);
    const list = P0.slice(0, cfg.n); const gens = P0.filter(r => r.t === 'g'); let k = 0; while (list.length < cfg.n && gens.length) list.push(gens[k++ % gens.length]);
    return { cfg, list: shuffle(list), i: 0, res: [], done: false, cur: null };
  }
  const SETS = {};
  function taskHTML(ref) {
    if (ref.t === 'q') { const q = S.modules.find(m => m.id === ref.mod).quiz[ref.i]; return { html: `<div class="pmeta"><span class="tag">${esc(modName(ref.mod))}</span><span class="tag">Flervalg</span></div><div class="prose">${q.q}</div><div class="ovopts">${q.opts.map((o, k) => `<button class="opt" data-so="${k}">${o}</button>`).join('')}</div>`, q }; }
    if (ref.t === 'd') { const ch = variantOf(ref.key) || findInline(ref.key); const mc = !!ch.opts;
      return { html: `<div class="pmeta"><span class="tag">${esc(modName(ref.mod))}</span><span class="tag">Fra grundig gjennomgang</span></div><div class="prose">${ch.q}</div>` + (mc ? `<div class="ovopts">${ch.opts.map((o, k) => `<button class="opt" data-so="${k}">${o}</button>`).join('')}</div>` : `<div class="pfields">${ch.ans.map((a, k) => `<label class="pfield"><span>${a.l}</span><input type="text" inputmode="decimal" autocomplete="off" data-pf="${k}"><i class="pmark" data-pm="${k}"></i></label>`).join('')}</div><div class="row pbtns"><button class="btn primary sm" data-sa="check">Sjekk svar</button></div>`), ch }; }
    const p = PR().find(x => x.id === ref.id); const id = newCard(p, 'set'); const c = CARDS[id];
    return { html: `<div data-card="${id}">${cardInner(id).replace(/<div class="row pbtns">[\s\S]*?<\/div>/, '<div class="row pbtns"><button class="btn primary sm" data-sa="check">Sjekk svar</button><button class="btn sm" data-pc="hint">Hint</button></div>')}</div>`, card: id, c }; }
  function mountSets(root) {
    root.querySelectorAll('.pset').forEach(el => {
      if (el.dataset.mounted) return; el.dataset.mounted = '1'; const bid = el.dataset.sid || el.dataset.smod || 'ALL';
      let S1 = SETS[bid] || null; const cfg = S1 ? S1.cfg : { mod: el.dataset.smod || 'ALL', type: el.dataset.stype || 'alle', lvl: '', n: +el.dataset.sn || 10 };
      const modSel = () => `<select data-sc="mod" aria-label="Modul"><option value="ALL"${cfg.mod === 'ALL' ? ' selected' : ''}>Alle moduler</option>${S.modules.map(m => `<option value="${m.id}"${m.id === cfg.mod ? ' selected' : ''}>Modul ${m.num}: ${esc(m.short)}</option>`).join('')}</select>`;
      function setup() {
        const all = pool(cfg), unseen = all.filter(r => rankOf(r) === 0).length, wrong = all.filter(r => rankOf(r) === 1).length;
        el.innerHTML = `<h3 style="margin-top:0">Øvingssett</h3><p class="small muted" style="margin-top:0">Velg hva du vil øve på og hvor mange spørsmål. Spørsmål du ikke har sett før, kommer først, deretter de du svarte feil på sist. Til slutt får du poengsum og gjennomgang.</p>
          <div class="row filters">${modSel()}<select data-sc="type" aria-label="Type"><option value="alle"${cfg.type === 'alle' ? ' selected' : ''}>Alle typer</option><option value="mc"${cfg.type === 'mc' ? ' selected' : ''}>Flervalg (kunnskapstest)</option><option value="reg"${cfg.type === 'reg' ? ' selected' : ''}>Regneoppgaver (nye tall)</option><option value="inl"${cfg.type === 'inl' ? ' selected' : ''}>Fra grundig gjennomgang</option></select>
          <select data-sc="lvl" aria-label="Nivå"><option value="">Alle nivåer</option>${[1, 2, 3].map(l => `<option value="${l}"${String(cfg.lvl) === String(l) ? ' selected' : ''}>${LV[l]}</option>`).join('')}</select>
          <select data-sc="n" aria-label="Antall">${[5, 10, 15, 20, 30, 50].map(n => `<option${n === cfg.n ? ' selected' : ''}>${n}</option>`).join('')}</select><button class="btn primary" data-sa="start"${all.length ? '' : ' disabled'}>Start sett</button></div>
          <p class="small muted">${all.length} spørsmål og oppgavetyper passer valget · <b>${unseen}</b> ikke sett · ${wrong} feil sist${all.some(r => r.t === 'g') ? ' · regneoppgaver får nye tall hver gang' : ''}.</p>`;
      }
      function show() { const ref = S1.list[S1.i]; const T = S1.cur = taskHTML(ref); S1.done = false; const right = S1.res.filter(x => x.ok).length;
        el.innerHTML = `<div class="setbar"><b>Spørsmål ${S1.i + 1} av ${S1.list.length}</b><span class="small muted">${right} riktige så langt</span><span class="spacer"></span><button class="btn sm" data-sa="quit">Avslutt settet</button></div><div class="track"><div class="fill" style="width:${Math.round(100 * S1.i / S1.list.length)}%"></div></div><div class="settask">${T.html}</div><div class="setsol"></div>`;
        math(el); const f0 = el.querySelector('[data-pf]'); if (f0) f0.focus({ preventScroll: true }); }
      function finish(ok, html) { if (S1.done) return; S1.done = true; const ref = S1.list[S1.i]; record(ref.t, ref.t === 'g' ? ref.id : ref.t === 'd' ? ref.key : ref.mod + '#' + ref.i, ok); S1.res.push({ ok, ref, cur: S1.cur });
        const last = S1.i + 1 >= S1.list.length, sol = el.querySelector('.setsol'); sol.innerHTML = `<div class="${ok ? 'good' : 'bad'}"><b>${ok ? 'Riktig.' : 'Ikke riktig.'}</b></div>${html}<div class="row"><button class="btn primary" data-sa="${last ? 'end' : 'next'}">${last ? 'Se resultat' : `Neste (${S1.i + 2} av ${S1.list.length}) →`}</button></div>`; math(sol); sol.querySelector('[data-sa]').focus({ preventScroll: true }); }
      function explain(r) { if (r.ref.t === 'q') return `<div class="prose small">${r.cur.q.expl}</div>`; if (r.ref.t === 'd') return `<div class="prose small">${r.cur.ch.sol}</div>`; return solutionHTML(CARDS[r.cur.card]); }
      function summary() { const n = S1.res.length, right = S1.res.filter(x => x.ok).length, wrong = S1.res.filter(x => !x.ok);
        const s = st(); s.setsLog = s.setsLog || []; s.setsLog.push({ t: new Date().toISOString(), mod: cfg.mod, type: cfg.type, n, ok: right }); if (s.setsLog.length > 200) s.setsLog.shift(); save();
        el.innerHTML = `<h3 style="margin-top:0">Resultat</h3><div class="cards3"><div class="card"><div class="big">${right}<small>/${n}</small></div><div class="small muted">riktige</div></div><div class="card"><div class="big">${n ? Math.round(100 * right / n) : 0}<small> %</small></div><div class="small muted">treff</div></div></div>
          ${wrong.length ? `<h4>Gå gjennom de du bommet på</h4>${wrong.map((x, k) => `<details class="rev"><summary>${k + 1}. ${esc(modName(x.ref.mod))} · ${x.ref.t === 'g' ? 'Regneoppgave' : x.ref.t === 'd' ? 'Grundig gjennomgang' : 'Flervalg'}</summary><div class="prose">${x.ref.t === 'q' ? x.cur.q.q + `<p><b>Riktig svar:</b> ${x.cur.q.opts[x.cur.q.a]}</p>` : x.ref.t === 'd' ? x.cur.ch.q : CARDS[x.cur.card].p.q(CARDS[x.cur.card].P)}</div>${explain(x)}</details>`).join('')}` : '<p class="good">Alt riktig – godt jobbet!</p>'}
          <div class="row"><button class="btn primary" data-sa="again">Nytt sett med samme oppsett</button>${wrong.length ? `<button class="btn" data-sa="retry">Øv på de ${wrong.length} feile</button>` : ''}<button class="btn" data-sa="setup">Endre oppsett</button></div>`; math(el); }
      const start = only => { S1 = SETS[bid] = makeSet(Object.assign({}, cfg), only); if (!S1.list.length) { S1 = SETS[bid] = null; setup(); return; } show(); };
      el.addEventListener('change', e => { const k = e.target.dataset.sc; if (!k) return; cfg[k] = k === 'n' ? +e.target.value : e.target.value; setup(); });
      el.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return; const a = b.dataset.sa;
        if (a === 'start' || a === 'again') start();
        else if (a === 'retry') { const only = S1.res.filter(x => !x.ok).map(x => x.ref); cfg.n = only.length; start(only); }
        else if (a === 'setup' || a === 'quit') { S1 = SETS[bid] = null; setup(); }
        else if (a === 'next') { S1.i++; show(); el.scrollIntoView({ block: 'nearest' }); }
        else if (a === 'end') summary();
        else if (S1 && !S1.done && b.dataset.so !== undefined) { const j = +b.dataset.so, ref = S1.list[S1.i], q = ref.t === 'q' ? S1.cur.q : S1.cur.ch; const corr = q.a; el.querySelectorAll('[data-so]').forEach((o, k) => { if (k === corr) o.classList.add('right'); else if (k === j) o.classList.add('wrong'); }); finish(j === corr, ref.t === 'q' ? `<div class="prose small">${q.expl}</div>` : `<div class="prose small">${q.sol}</div>`); }
        else if (S1 && !S1.done && a === 'check') { const ref = S1.list[S1.i]; let ok;
          if (ref.t === 'g') { const c = CARDS[S1.cur.card]; ok = grade(el.querySelector('[data-card]'), c) && !c.hinted; finish(ok, solutionHTML(c)); }
          else { const ch = S1.cur.ch; ok = ch.ans.every((x, k) => close(parseVal(el.querySelector(`[data-pf="${k}"]`).value), x.v, x.tol)); finish(ok, `<div class="prose small">${ch.sol}</div>`); } }
      });
      el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset.pf !== undefined && S1 && !S1.done) { e.preventDefault(); const b = el.querySelector('[data-sa=check]'); if (b) b.click(); } });
      if (!S1) setup(); else if (S1.res.length >= S1.list.length) summary(); else show();
    });
  }

  /* ---------- prøve på tid ---------- */
  let EXAM = null, tick = null;
  function examStart(n, min, mod) { const ps = shuffle(PR().filter(p => mod === 'ALL' || p.mod === mod)); const list = []; let k = 0; while (list.length < n && ps.length) list.push(ps[k++ % ps.length]);
    EXAM = { end: Date.now() + min * 60000, min, cards: list.map(p => newCard(p, 'exam')), done: false, mod }; }
  function examHTML() { return `<div class="setbar"><b>Prøve på tid</b><span class="spacer"></span><span id="exTimer" class="timer"></span><button class="btn primary sm" data-ex="submit">Lever</button></div>
      <p class="small muted">Ingen hint eller løsninger før du leverer. Svar med tall, brøk eller uttrykk (komma eller punktum).</p>${EXAM.cards.map((id, i) => `<div class="pcard" data-card="${id}"><div class="small faint">Oppgave ${i + 1}</div>${cardInner(id)}</div>`).join('')}<div class="row"><button class="btn primary" data-ex="submit">Lever prøven</button></div>`; }
  function examTick() { const t = document.getElementById('exTimer'); if (!t || !EXAM || EXAM.done) { clearInterval(tick); return; } const left = Math.max(0, EXAM.end - Date.now()); t.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')} igjen`; t.classList.toggle('low', left < 5 * 60000); if (!left) examSubmit(t.closest('.examhost')); }
  function examSubmit(host) { if (!EXAM || EXAM.done) return; EXAM.done = true; clearInterval(tick); let pts = 0, tot = 0;
    EXAM.cards.forEach(id => { const el = host.querySelector(`[data-card="${id}"]`), c = CARDS[id]; const ans = c.p.ans(c.P); let okAll = true; ans.forEach((a, k) => { const inp = el.querySelector(`[data-pf="${k}"]`); const ok = close(parseVal(inp.value), a.v, a.tol); tot++; if (ok) pts++; else okAll = false; const m = el.querySelector(`[data-pm="${k}"]`); m.textContent = ok ? '✓' : '✗'; m.className = 'pmark ' + (ok ? 'ok' : 'bad'); inp.disabled = true; });
      record('g', c.p.id, okAll); el.querySelector('.psteps').innerHTML = solutionHTML(c); });
    const s = st(); s.examsLog = s.examsLog || []; s.examsLog.push({ t: new Date().toISOString(), pts, tot, n: EXAM.cards.length, min: EXAM.min }); save();
    host.querySelector('.setbar').innerHTML = `<b>Resultat: ${pts} av ${tot} delsvar riktige (${Math.round(100 * pts / Math.max(tot, 1))} %)</b><span class="spacer"></span><button class="btn sm" data-ex="close">Ny prøve</button>`; host.querySelectorAll('[data-ex=submit]').forEach(b => { if (!b.closest('.setbar')) b.remove(); }); math(host); host.scrollIntoView({ block: 'start' }); }
  function mountExam(root) { root.querySelectorAll('.examhost').forEach(host => { if (host.dataset.mounted) return; host.dataset.mounted = 1;
    const setup = () => { host.innerHTML = `<h3 style="margin-top:0">Prøve på tid</h3><p class="small muted" style="margin-top:0">Et sett regneoppgaver med nye tall og en klokke. Ingen hint underveis; du får fasit og løsninger når du leverer.</p>
      <div class="row filters"><select data-xc="mod" aria-label="Modul"><option value="ALL">Alle moduler</option>${S.modules.map(m => `<option value="${m.id}">Modul ${m.num}: ${esc(m.short)}</option>`).join('')}</select><select data-xc="n" aria-label="Antall">${[4, 6, 8, 10].map(n => `<option${n === 6 ? ' selected' : ''}>${n}</option>`).join('')}</select><select data-xc="min" aria-label="Tid">${[20, 30, 45, 60, 90].map(n => `<option value="${n}"${n === 45 ? ' selected' : ''}>${n} min</option>`).join('')}</select><button class="btn primary" data-ex="start">Start prøven</button></div>`; };
    const run = () => { host.innerHTML = examHTML(); math(host); clearInterval(tick); tick = setInterval(examTick, 1000); examTick(); };
    host.addEventListener('click', e => { const b = e.target.closest('[data-ex]'); if (!b) return; const a = b.dataset.ex;
      if (a === 'start') { examStart(+host.querySelector('[data-xc=n]').value, +host.querySelector('[data-xc=min]').value, host.querySelector('[data-xc=mod]').value); run(); }
      else if (a === 'submit') { if (b.dataset.sure || EXAM.end <= Date.now()) examSubmit(host); else { b.dataset.sure = 1; b.textContent = 'Sikker? Trykk igjen for å levere'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Lever'; } }, 4000); } }
      else if (a === 'close') { EXAM = null; setup(); } });
    if (EXAM && !EXAM.done) run(); else { EXAM = null; setup(); } }); }

  /* ---------- sider og faner ---------- */
  function todayStats() { const d = (st().trainDay || {})[todayKey()] || { n: 0, ok: 0 }; return d; }
  function treningPage() {
    const d = todayStats(), probs = PR(), solved = probs.filter(p => ((st().prob || {})[p.id] || {}).ok).length;
    return `<h1>Trening</h1><p class="lead">${probs.length} oppgavemaler som gir nye tall hver gang, ${S.modules.reduce((s, m) => s + m.quiz.length, 0)} flervalgsspørsmål og øvingsoppgavene fra de grundige gjennomgangene. Lag egne øvingssett, eller ta en prøve på tid.</p>
      <div class="cards3"><div class="card"><div class="big">${d.n}</div><div class="small muted">oppgaver i dag</div></div><div class="card"><div class="big">${d.ok}</div><div class="small muted">riktige i dag</div></div><div class="card"><div class="big">${solved}<small>/${probs.length}</small></div><div class="small muted">oppgavemaler løst minst én gang</div></div></div>
      <div class="card pset" data-smod="ALL"></div><div class="card examhost"></div>
      <h2>Alle regneoppgaver</h2><p class="small muted">Velg en modul for å se oppgavemalene. Trykk «Ny variant» for nye tall.</p>
      <div class="row filters"><select id="probMod">${S.modules.map(m => `<option value="${m.id}">Modul ${m.num}: ${esc(m.short)}</option>`).join('')}</select></div><div id="probList"></div>`;
  }
  function probListHTML(mid) { const ps = PR().filter(p => p.mod === mid); return ps.length ? ps.map(p => cardHTML(p, 'free')).join('') : '<p class="small muted">Ingen regneoppgaver for denne modulen ennå.</p>'; }
  function modTrainHTML(m) { const ps = PR().filter(p => p.mod === m.id);
    return `<h2 id="x-reg">Regneoppgaver med nye tall</h2><p class="small muted">${ps.length} oppgavemaler. Svarene sjekkes automatisk; du kan be om hint, ett steg om gangen, eller hele løsningen.</p>${ps.map(p => cardHTML(p, 'free')).join('')}
      <div class="card pset" data-smod="${m.id}"></div>`; }
  function modellerPage(id) {
    const L = window.LABS; if (!L) return '<p>Modellene lastes …</p>';
    if (id) { const l = L.list.find(x => x.id === id); if (!l) return '<p>Fant ikke modellen.</p>'; return `<p class="small"><a href="#/modeller">← Alle modeller</a> · <a href="#/modul/${l.mod}/modell">${esc(modName(l.mod))}</a></p><div class="labhost" data-labid="${l.id}"></div>`; }
    return `<h1>Interaktive modeller</h1><p class="lead">Endre parametre med glidebryterne og se kurver, feil og formler oppdatere seg. Alle data simuleres i nettleseren.</p>
      ${S.modules.map(m => { const ls = L.forModule(m.id); return ls.length ? `<h2>Modul ${m.num}: ${esc(m.title)}</h2><div class="mgrid">${ls.map(l => `<a class="card mcard" href="#/modeller/${l.id}"><b>${esc(l.title)}</b><span class="small muted">${l.intro.replace(/\$[^$]*\$/g, '…').slice(0, 140)}…</span></a>`).join('')}</div>` : ''; }).join('')}`;
  }
  function modellTab(m) { const ls = window.LABS ? window.LABS.forModule(m.id) : []; return ls.length ? ls.map(l => `<div class="labhost" data-labid="${l.id}"></div>`).join('') : '<p class="small muted">Ingen interaktiv modell for denne modulen ennå.</p>'; }

  function mount(root) {
    root.querySelectorAll('.labhost').forEach(h => { if (!h.dataset.mounted) { h.dataset.mounted = 1; window.LABS.mount(h, h.dataset.labid); } });
    mountSets(root); mountExam(root);
    root.querySelectorAll('.sset').forEach(b => { if (!b.dataset.mounted) { b.dataset.mounted = 1; sectionSetFill(b); } });
    const pm = root.querySelector('#probMod'); if (pm && !pm.dataset.mounted) { pm.dataset.mounted = 1; const lst = root.querySelector('#probList'); const draw = () => { lst.innerHTML = probListHTML(pm.value); math(lst); }; pm.addEventListener('change', draw); draw(); }
  }
  document.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.pc && !b.closest('.pset')) onCard(b); else if (b.dataset.pc === 'hint' && b.closest('.pset')) { const el = b.closest('[data-card]'), c = CARDS[el.dataset.card]; c.hinted = true; const msg = el.querySelector('.pmsg'); msg.innerHTML = '<b>Hint:</b> ' + c.p.hint(c.P) + ' <span class="faint">(Med hint teller oppgaven ikke som riktig i settet.)</span>'; math(msg); }
    else if (b.dataset.sset !== undefined) { const box = b.closest('.sset'); sectionSetFill(box); }
    else if ((b.dataset.ov || b.dataset.ovo !== undefined) && b.closest('.ov')) onInline(b); });
  document.addEventListener('keydown', e => { if (e.key !== 'Enter') return; const t = e.target; if (!t.dataset || t.dataset.pf === undefined) return; if (t.closest('.pset') || t.closest('.examhost')) return; e.preventDefault(); const host = t.closest('[data-card]') || t.closest('.ov'); const b = host && host.querySelector('[data-pc=check],[data-ov=check]'); if (b) b.click(); });

  window.TRAIN = { cardHTML, mount, _var: el => VAR.get(el), treningPage, modellerPage, modellTab, modTrainHTML, inlineHTML, parseVal, close, rankOf, pool };
})();
