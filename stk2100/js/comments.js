/* Randkommentarer som i ECON2220/Word: marker tekst, trykk «Kommenter», skriv en egen kommentar eller spør Claude.
   Svaret fra Claude lagres under kommentaren. Alle kommentarer vises i et sidepanel til høyre («Denne siden» / «Alle»). */
(function () {
  'use strict';
  const core = () => window.STKApp.core; const S = window.STK;
  const app = document.getElementById('app'), layout = document.querySelector('.layout');
  const cms = () => { const st = core().st; if (!Array.isArray(st.cm)) st.cm = []; return st.cm; };
  const save = () => core().save(); const mathEl = el => { try { core().renderMath(el); } catch (e) { } };
  const OPEN = 'stk2100-cm-open';
  let open = false, filter = 'page', pending = null, editing = null, active = null, obs = null, busy = false, refT = null;
  try { open = localStorage.getItem(OPEN) === '1'; } catch (e) { }
  const h = t => String(t ?? '').replace(/\u200b/g, '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wide = () => matchMedia('(min-width:1150px)').matches;
  const page = () => location.hash.replace(/^#\/?/, '') || 'dashboard';
  const TABL = { oversikt: 'Oversikt', intuisjon: 'Intuisjon', grundig: 'Grundig gjennomgang', teori: 'Matematisk fundament', eksempler: 'Eksempler', modell: 'Interaktiv modell', sammenhenger: 'Sammenhenger', oppgaver: 'Oppgaver', oppsummering: 'Oppsummering', quiz: 'Kunnskapstest' };
  function pageLabel(p) { const seg = p.split('/'); if (seg[0] === 'modul') { const m = S.modules.find(x => x.id === seg[1]); if (m) return `Modul ${m.num}: ${m.short} · ${TABL[seg[2] || 'oversikt'] || seg[2]}`; }
    const a = document.querySelector(`.sidebar a[data-nav="${seg[0]}"]`); return a ? a.textContent.replace(/^\s*[\d★ⓘ]+/, '').trim() : p; }
  function go(p, cid) { active = cid; filter = 'page'; if (page() === p) core().rerender(); else location.hash = '#/' + p; setTimeout(() => focusMark(cid), 600); }
  const fmt = ts => { try { return new Date(ts).toLocaleString('nb-NO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };

  /* ---------- tekstindeks over siden (uten KaTeX-kopier, figurer, skjemaer og knapper) ---------- */
  function walk() { const nodes = []; let txt = '';
    const tw = document.createTreeWalker(app, NodeFilter.SHOW_TEXT, { acceptNode(n) { const p = n.parentElement; if (!p || p.closest('.katex-mathml,svg,script,style,textarea,button,select,option,input,.cmui,.lab-plot,.js-plotly-plot')) return NodeFilter.FILTER_REJECT; return NodeFilter.FILTER_ACCEPT; } });
    let n; while ((n = tw.nextNode())) { nodes.push({ n, s: txt.length }); txt += n.nodeValue; } return { nodes, txt }; }
  function rangeToOffsets(r) { const { nodes, txt } = walk(); let a = -1, b = -1;
    for (const o of nodes) { if (!r.intersectsNode(o.n)) continue; const L = o.n.nodeValue.length; const s0 = o.n === r.startContainer ? o.s + r.startOffset : o.s, e0 = o.n === r.endContainer ? o.s + r.endOffset : o.s + L; if (a < 0) a = s0; b = e0; }
    if (a < 0 || b <= a) return null; while (a < b && /\s/.test(txt[a])) a++; while (b > a && /\s/.test(txt[b - 1])) b--; if (b <= a) return null; return { a, b, txt }; }
  function locate(c, idx) { const { txt } = idx; let best = -1, bs = -1, i = txt.indexOf(c.quote);
    while (i >= 0) { let s = 0; const pre = txt.slice(Math.max(0, i - c.pre.length), i), suf = txt.slice(i + c.quote.length, i + c.quote.length + c.suf.length);
      for (let k = 1; k <= Math.min(pre.length, c.pre.length) && pre[pre.length - k] === c.pre[c.pre.length - k]; k++) s++;
      for (let k = 0; k < Math.min(suf.length, c.suf.length) && suf[k] === c.suf[k]; k++) s++;
      if (s > bs) { bs = s; best = i; } i = txt.indexOf(c.quote, i + 1); }
    return best; }
  function wrapRange(idx, a, b, cid) { const segs = [];
    for (const o of idx.nodes) { const L = o.n.nodeValue.length; if (o.s + L <= a || o.s >= b) continue; const s0 = Math.max(0, a - o.s), e0 = Math.min(L, b - o.s); if (e0 > s0 && o.n.nodeValue.slice(s0, e0).trim()) segs.push([o.n, s0, e0]); }
    segs.forEach(([n, s0, e0]) => { const r = document.createRange(); r.setStart(n, s0); r.setEnd(n, e0); const m = document.createElement('mark'); m.className = 'cmk'; m.dataset.cid = cid; try { r.surroundContents(m); } catch (x) { } }); }
  function unwrapAll() { app.querySelectorAll('mark.cmk').forEach(m => { const p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); }); }

  /* ---------- UI ---------- */
  const btn = document.createElement('button'); btn.id = 'cmb'; btn.className = 'btn sm cmbtn'; btn.type = 'button';
  document.getElementById('chatBtn').before(btn);
  const panel = document.createElement('aside'); panel.id = 'cmp'; panel.className = 'cmp cmui'; panel.setAttribute('aria-label', 'Kommentarer');
  panel.innerHTML = `<div class="cmh"><b>Kommentarer</b><div class="cmf"><button type="button" class="btn sm" data-f="page">Denne siden</button><button type="button" class="btn sm" data-f="all">Alle</button></div><button type="button" class="btn sm" id="cmx" aria-label="Skjul kommentarer">✕</button></div><p class="small muted cmtip">Marker tekst på siden og trykk <b>Kommenter</b> (eller Ctrl+Alt+M).</p><div class="cml" id="cml"></div>`;
  layout.appendChild(panel);
  const add = document.createElement('button'); add.id = 'cmadd'; add.className = 'cmadd cmui'; add.type = 'button'; add.textContent = '💬 Kommenter ▾'; add.hidden = true; document.body.appendChild(add);
  const menu = document.createElement('div'); menu.className = 'cmmenu cmui'; menu.hidden = true;
  menu.innerHTML = '<button type="button" data-k="own"><b>✎ Egen kommentar</b><span>Et notat til deg selv</span></button><button type="button" data-k="claude"><b>✦ Spør Claude om dette</b><span>Svaret lagres under kommentaren</span></button><button type="button" data-k="more"><b>✦ Forklar dette mer utfyllende</b><span>Claude forklarer steg for steg</span></button>';
  document.body.appendChild(menu);
  const list = panel.querySelector('#cml');
  function setOpen(v) { open = v; try { localStorage.setItem(OPEN, v ? '1' : '0'); } catch (e) { } document.body.classList.toggle('cm-open', v); render(); }
  btn.onclick = () => setOpen(!open); panel.querySelector('#cmx').onclick = () => setOpen(false);
  panel.querySelectorAll('[data-f]').forEach(b => { b.onclick = () => { filter = b.dataset.f; render(); }; });
  function updBtn() { const p = page(), n = cms().filter(c => c.page === p).length, N = cms().length;
    btn.innerHTML = `<span class="cmlbl">${open ? 'Skjul' : 'Vis'} kommentarer</span><span class="cmico" aria-hidden="true">💬</span>` + (n ? ` <span class="cmcount">${n}</span>` : (N && !open ? ` <span class="cmcount dim">${N}</span>` : ''));
    btn.title = n ? `${n} kommentarer på denne siden, ${N} totalt` : `${N} kommentarer totalt`; }
  const md = t => { const d = document.createElement('div'); d.textContent = t; return d.innerHTML.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>'); };
  const aiTemp = {};
  function aiBox(c) { const t = aiTemp[c.id];
    if (t) return `<div class="cmai"><div class="cmaih">✦ Claude</div><div class="cmait">${t.html}</div></div>`;
    if (c.ai && c.ai.text) return `<div class="cmai"><div class="cmaih">✦ Claude <span>${fmt(c.ai.ts)}</span></div><div class="cmait">${md(c.ai.text)}</div><div class="cmm"><span></span><button type="button" class="btn sm" data-a="ask">Spør på nytt</button><button type="button" class="btn sm" data-a="aidel">Fjern svar</button></div></div>`;
    return `<div class="cmm cmaskrow"><button type="button" class="btn sm cmask" data-a="ask">✦ Spør Claude om dette</button></div>`; }
  function card(c, isNew) { const ed = isNew || editing === c.id;
    return `<div class="cmc${active === c.id ? ' on' : ''}${c._orphan ? ' orphan' : ''}" data-cid="${h(c.id)}">
      ${c.quote ? `<div class="cmq">«${h(c.quote.length > 140 ? c.quote.slice(0, 140) + '…' : c.quote)}»</div>` : ''}
      ${c._orphan ? '<div class="small cmw">Finner ikke den markerte teksten på siden lenger.</div>' : ''}
      ${c.kind === 'claude' ? '<div class="cmkind">✦ Spørsmål til Claude</div>' : ''}
      ${ed ? `<textarea class="cme" placeholder="${c.kind === 'claude' ? 'Hva lurer du på? (tomt = «Forklar dette grundigere»)' : 'Skriv kommentaren …'}">${h(isNew ? '' : c.text)}</textarea><div class="cma"><button type="button" class="btn sm primary" data-a="ok">${isNew && c.kind === 'claude' ? 'Send til Claude' : 'Lagre'}</button><button type="button" class="btn sm" data-a="no">Avbryt</button></div>`
        : `<div class="cmt">${h(c.text).replace(/\n/g, '<br>')}</div><div class="cmm"><span>${fmt(c.ts)}${c.ed ? ' · endret' : ''}</span><button type="button" class="btn sm" data-a="ed">Rediger</button><button type="button" class="btn sm" data-a="del">Slett</button></div>`}
      ${!ed ? aiBox(c) : ''}</div>`; }
  function render() { updBtn(); document.body.classList.toggle('cm-open', open); if (!open) { list.innerHTML = ''; return; }
    panel.querySelectorAll('[data-f]').forEach(b => b.classList.toggle('primary', b.dataset.f === filter));
    if (filter === 'all') { const groups = {}; cms().forEach(c => { (groups[c.page] = groups[c.page] || []).push(c); }); const ks = Object.keys(groups);
      list.innerHTML = ks.length ? ks.map(p => `<div class="cmg"><a href="#" data-go="${h(p)}">${h(pageLabel(p))}</a> <span class="small">(${groups[p].length})</span>${groups[p].map(c => `<div class="cmc cmli" data-go="${h(p)}" data-cid="${h(c.id)}"><div class="cmq">«${h(c.quote.length > 90 ? c.quote.slice(0, 90) + '…' : c.quote)}»</div><div class="cmt">${c.kind === 'claude' ? '✦ ' : ''}${h(c.text).replace(/\n/g, '<br>')}</div><div class="cmm"><span>${fmt(c.ts)}${c.ai ? ' · ✦ Claude har svart' : ''}</span></div></div>`).join('')}</div>`).join('') : '<p class="small">Ingen kommentarer ennå.</p>';
      list.style.height = ''; list.querySelectorAll('[data-go]').forEach(el => { el.onclick = e => { e.preventDefault(); go(el.dataset.go, el.dataset.cid); }; }); return; }
    const p = page(), mine = cms().filter(c => c.page === p); const items = mine.map(c => ({ c, isNew: false })); if (pending && pending.page === p) items.push({ c: pending, isNew: true });
    list.innerHTML = items.length ? items.map(x => card(x.c, x.isNew)).join('') : '<p class="small muted cmempty">Ingen kommentarer på denne siden.</p>';
    wire(); list.querySelectorAll('.cmait').forEach(mathEl); layoutCards();
    const ta = list.querySelector('.cmc textarea'); if (ta && (pending || editing)) setTimeout(() => ta.focus({ preventScroll: true }), 30); }
  function wire() { list.querySelectorAll('.cmc').forEach(el => { const id = el.dataset.cid;
    el.onmouseenter = () => hl(id, true); el.onmouseleave = () => hl(id, false);
    el.onclick = e => { if (e.target.closest('button,textarea')) return; active = id; list.querySelectorAll('.cmc').forEach(x => x.classList.toggle('on', x.dataset.cid === id)); focusMark(id, true); };
    el.querySelectorAll('[data-a]').forEach(b => { b.onclick = () => { const a = b.dataset.a, ta = el.querySelector('textarea');
      if (a === 'ok') { let t = ta.value.trim(); if (!t && pending && pending.id === id && pending.kind === 'claude') t = 'Forklar dette grundigere.'; if (!t) { ta.focus(); return; }
        if (pending && pending.id === id) { const c = pending; c.text = t; c.ts = Date.now(); cms().push(c); pending = null; active = id; if (c.kind === 'claude') { save(); refresh(); ask(c); return; } }
        else { const c = cms().find(x => x.id === id); if (c) { c.text = t; c.ed = Date.now(); } editing = null; }
        save(); refresh(); return; }
      if (a === 'no') { if (pending && pending.id === id) pending = null; editing = null; refresh(); return; }
      if (a === 'ed') { editing = id; render(); return; }
      if (a === 'ask') { const c = cms().find(x => x.id === id); if (c) ask(c); return; }
      if (a === 'aidel') { const c = cms().find(x => x.id === id); if (c) { delete c.ai; save(); render(); } return; }
      if (a === 'del') { if (b.dataset.sure) { core().st.cm = cms().filter(x => x.id !== id); save(); refresh(); } else { b.dataset.sure = 1; b.textContent = 'Slett?'; b.classList.add('warnbtn'); setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Slett'; b.classList.remove('warnbtn'); } }, 3000); } } }; });
    const ta = el.querySelector('textarea'); if (ta) ta.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); el.querySelector('[data-a=ok]').click(); } if (e.key === 'Escape') el.querySelector('[data-a=no]').click(); }; }); }
  function hl(id, on) { app.querySelectorAll(`mark.cmk[data-cid="${CSS.escape(id)}"]`).forEach(m => m.classList.toggle('hot', on)); }
  function visibleAnchor(el) { while (el && el !== app && !el.getClientRects().length) el = el.parentElement; const d = el && el.closest && el.closest('details:not([open])'); if (d) { const s = d.querySelector('summary'); if (s) return s; } return el; }
  function anchorFor(id) { const m = app.querySelector(`mark.cmk[data-cid="${CSS.escape(id)}"]`); return m ? visibleAnchor(m) : null; }
  function focusMark(id, flash) { const m = app.querySelector(`mark.cmk[data-cid="${CSS.escape(id)}"]`); let d = m && m.closest('details:not([open])'); while (d) { d.open = true; d = d.parentElement && d.parentElement.closest('details:not([open])'); }
    const t = anchorFor(id); if (t) t.scrollIntoView({ block: 'center', behavior: 'smooth' }); if (flash !== false) { hl(id, true); setTimeout(() => hl(id, false), 1400); }
    if (open) { list.querySelectorAll('.cmc').forEach(x => x.classList.toggle('on', x.dataset.cid === id)); setTimeout(layoutCards, 350); } }
  function layoutCards() { if (!open || filter !== 'page') return; const cards = [...list.querySelectorAll('.cmc')];
    if (!wide()) { list.style.height = ''; cards.forEach(c => { c.style.position = ''; c.style.top = ''; }); return; }
    const base = list.getBoundingClientRect().top; const pos = cards.map(el => { const a = anchorFor(el.dataset.cid); return { el, y: a ? a.getBoundingClientRect().top - base : null }; });
    const placed = pos.filter(p => p.y != null).sort((a, b) => a.y - b.y), rest = pos.filter(p => p.y == null); let bottom = 0;
    placed.forEach(p => { p.el.style.position = 'absolute'; p.el.style.top = '0px'; }); placed.forEach(p => { const y = Math.max(p.y, bottom); p.el.style.top = y + 'px'; bottom = y + p.el.offsetHeight + 10; });
    rest.forEach(p => { p.el.style.position = 'absolute'; p.el.style.top = bottom + 'px'; bottom += p.el.offsetHeight + 10; }); list.style.height = bottom + 'px'; }
  function apply() { const p = page(); busy = true; if (obs) obs.disconnect(); unwrapAll();
    cms().filter(c => c.page === p).forEach(c => { const idx = walk(); const i = locate(c, idx); c._orphan = i < 0; if (i >= 0) wrapRange(idx, i, i + c.quote.length, c.id); });
    if (pending && pending.page === p) { const idx = walk(); const i = locate(pending, idx); if (i >= 0) wrapRange(idx, i, i + pending.quote.length, pending.id); }
    app.querySelectorAll('mark.cmk').forEach(m => { m.onclick = () => { const id = m.dataset.cid; active = id; if (!open) setOpen(true); else render(); focusMark(id, true); };
      m.onmouseenter = () => { const c = list.querySelector(`.cmc[data-cid="${CSS.escape(m.dataset.cid)}"]`); if (c) c.classList.add('hot'); }; m.onmouseleave = () => list.querySelectorAll('.cmc.hot').forEach(c => c.classList.remove('hot')); });
    busy = false; observe(); }
  function refresh() { apply(); render(); }
  let lastPage = page();
  function observe() { if (!obs) obs = new MutationObserver(muts => { if (busy) return; if (muts.every(m => m.target.closest && m.target.closest('.lab-plot,.lab-info,.lab-row'))) return; clearTimeout(refT); refT = setTimeout(() => { if (lastPage !== page()) { pending = null; editing = null; lastPage = page(); } refresh(); }, 250); });
    obs.observe(app, { childList: true, subtree: true }); }

  /* ---------- ny kommentar fra markert tekst ---------- */
  let sel = null;
  function onSel() { const s = getSelection(); if (!s || s.isCollapsed || !s.rangeCount) { if (!menu.contains(document.activeElement)) { add.hidden = true; menu.hidden = true; sel = null; } return; }
    const r = s.getRangeAt(0); const ca = r.commonAncestorContainer; const el = ca.nodeType === 1 ? ca : ca.parentElement;
    if (!app.contains(ca) || (el && el.closest('.cmui,textarea,input,.lab-plot'))) { add.hidden = true; sel = null; return; }
    const o = rangeToOffsets(r); if (!o || o.b - o.a < 1) { add.hidden = true; sel = null; return; }
    sel = { o, rect: r.getBoundingClientRect() }; const rc = sel.rect; add.hidden = false;
    const x = Math.min(innerWidth - add.offsetWidth - 8, Math.max(8, rc.left + rc.width / 2 - add.offsetWidth / 2)); let y = rc.top - add.offsetHeight - 8; if (y < 70) y = rc.bottom + 8; add.style.left = x + 'px'; add.style.top = y + 'px'; }
  let selT; document.addEventListener('selectionchange', () => { clearTimeout(selT); selT = setTimeout(onSel, 120); });
  function startNew(kind) { if (!sel) return; menu.hidden = true; const { o } = sel, q = o.txt.slice(o.a, o.b); if (q.length > 2000) return;
    pending = { id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), page: page(), quote: q, pre: o.txt.slice(Math.max(0, o.a - 40), o.a), suf: o.txt.slice(o.b, o.b + 40), text: '', ts: Date.now() };
    if (kind !== 'own') pending.kind = 'claude'; active = pending.id; editing = null; filter = 'page'; add.hidden = true; getSelection().removeAllRanges(); sel = null;
    if (!open) { open = true; try { localStorage.setItem(OPEN, '1'); } catch (e) { } }
    if (kind === 'more') { const c = pending; c.text = 'Forklar dette mer utfyllende, med intuisjon og mellomregninger.'; cms().push(c); pending = null; save(); refresh(); ask(c); return; }
    apply(); render(); if (!wide()) { const ta = list.querySelector(`.cmc[data-cid="${pending.id}"] textarea`); if (ta) ta.scrollIntoView({ block: 'center' }); } }
  add.addEventListener('mousedown', e => e.preventDefault()); menu.addEventListener('mousedown', e => e.preventDefault());
  add.onclick = () => { if (!menu.hidden) { menu.hidden = true; return; } const r = add.getBoundingClientRect(); menu.hidden = false; menu.style.left = Math.min(innerWidth - menu.offsetWidth - 8, Math.max(8, r.left)) + 'px'; const y = r.bottom + 6; menu.style.top = (y + menu.offsetHeight > innerHeight - 8 ? r.top - menu.offsetHeight - 6 : y) + 'px'; };
  menu.querySelectorAll('[data-k]').forEach(b => { b.onclick = () => startNew(b.dataset.k); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') menu.hidden = true; if (e.ctrlKey && e.altKey && (e.key === 'm' || e.key === 'M' || e.code === 'KeyM')) { e.preventDefault(); onSel(); startNew('own'); } });
  addEventListener('scroll', () => { if (!menu.hidden) menu.hidden = true; }, { passive: true });

  /* ---------- spør Claude om den markerte teksten ---------- */
  function where(c) { const seg = c.page.split('/'); if (seg[0] === 'modul') { const m = S.modules.find(x => x.id === seg[1]); if (m) return `Modul ${m.num} «${m.title}», fanen ${TABL[seg[2] || 'oversikt'] || seg[2]}`; } return pageLabel(c.page); }
  function promptFor(c) { const m = app.querySelector(`mark.cmk[data-cid="${CSS.escape(c.id)}"]`); const blk = m && m.closest('p,li,td,details,section,.card,.ov,.pcard,div'); const around = blk ? (blk.innerText || '').slice(0, 1500) : '';
    return `Du er en tålmodig og faglig presis hjelpelærer i STK2100 (Maskinlæring og statistiske metoder) ved UiO, med læreboka ESL (Hastie, Tibshirani og Friedman). Svar på norsk bokmål, presist og pedagogisk (helst under 250 ord). Skriv matematikk med $...$ og $$...$$. Forklar intuisjonen, vis mellomregninger der det hjelper, og si fra hvis du er usikker.\n\nStudenten leser ${where(c)} og har markert denne teksten:\n«${c.quote}»\n\nAvsnittet rundt:\n${around}\n\nStudentens ${c.kind === 'claude' ? 'spørsmål' : 'kommentar (svar på den, rett opp eventuelle misforståelser og forklar)'}: ${c.text}`; }
  async function ask(c) { const sm = window.STKChat && window.STKChat.backend ? window.STKChat.backend() : null; const pr = promptFor(c);
    if (!sm) { let ok = true; try { await navigator.clipboard.writeText(pr); } catch (e) { ok = false; }
      aiTemp[c.id] = { html: ok ? 'Her er ikke Claude koblet til (åpne siden på claude.ai, eller legg inn egen API-nøkkel under «Chat med Claude»). Spørsmålet med den markerte teksten er kopiert – lim det inn i chatten som åpnes, og lim gjerne svaret inn i kommentaren med <b>Rediger</b>.' : 'Her er ikke Claude koblet til, og spørsmålet kunne ikke kopieres automatisk.' };
      render(); if (ok) window.open('https://claude.ai/new', '_blank', 'noopener'); setTimeout(() => { delete aiTemp[c.id]; render(); }, 12000); return; }
    aiTemp[c.id] = { html: '<span class="cmthink">Tenker …</span>' }; active = c.id; if (!open) setOpen(true); else render();
    let last = ''; const upd = () => { const el = list.querySelector(`.cmc[data-cid="${CSS.escape(c.id)}"] .cmait`); if (el) el.innerHTML = md(last); layoutCards(); };
    try { await sm([{ role: 'user', content: pr }], { onText: ({ text }) => { last = text; aiTemp[c.id].html = md(text); upd(); } });
      const cc = cms().find(x => x.id === c.id); if (cc && last) { cc.ai = { text: last, ts: Date.now() }; save(); } delete aiTemp[c.id]; }
    catch (e) { aiTemp[c.id] = { html: '<span class="bad">' + (e && e.code === 'rate_limited' ? 'For mange spørsmål akkurat nå. Prøv igjen om litt.' : 'Kunne ikke få svar (' + h(e && (e.message || e.code) || 'feil') + ').') + '</span>' }; setTimeout(() => { delete aiTemp[c.id]; render(); }, 8000); }
    render(); }

  addEventListener('resize', () => { clearTimeout(refT); refT = setTimeout(layoutCards, 150); });
  document.addEventListener('toggle', () => setTimeout(layoutCards, 30), true);
  addEventListener('load', () => setTimeout(layoutCards, 300));
  addEventListener('hashchange', () => { pending = null; editing = null; });
  setTimeout(refresh, 2500); // kommentarer fra en annen enhet kan komme inn etter oppstart
  document.body.classList.toggle('cm-open', open); refresh();
  window.STK_CM = { refresh, layout: layoutCards };
})();
