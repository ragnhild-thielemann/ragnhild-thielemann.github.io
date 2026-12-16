/* «Spør Claude»: chatpanel og markeringsverktøy.
   I claude.ai-artefaktet brukes capability «sample». Lokalt/GitHub finnes den ikke, og panelet tilbyr i stedet å kopiere spørsmålet til claude.ai. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let sample = null, ready = false;
  const chats = {};           // kontekstnøkkel -> [{role, content}]
  let cur = null;             // {key, title, text}
  let busy = false, ctrl = null;

  const SYSTEM = `Du er en tålmodig og faglig presis hjelpelærer i STK2100 (Maskinlæring og statistiske metoder for prediksjon og klassifikasjon, UiO). Studenten har bakgrunn fra STK1100, STK1110, MAT1100, MAT1110, MAT1125 og IN1900, men husker ikke nødvendigvis alle detaljer. Hovedboken er Hastie, Tibshirani & Friedman, The Elements of Statistical Learning (2. utg.).
Regler: Svar på norsk bokmål. Skriv matematikk i LaTeX med $...$ (i tekst) og $$...$$ (egen linje). Bygg forklaringen gradvis: intuisjon først, så formler, og vis alle mellomregninger i utledninger. Bruk korte avsnitt, gjerne nummererte steg og et lite talleksempel. Ikke finn på sidetall, likningsnumre eller sitater fra boken. Si fra hvis noe er usikkert. Hold deg til konteksten under når studenten spør om «dette».`;

  function md(text) {
    // trygg minimal Markdown: escape først, beskytt matematikk, deretter enkle regler
    const math = [];
    let s = String(text).replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, m => { math.push(m); return '\u0000' + (math.length - 1) + '\u0000'; });
    s = esc(s);
    s = s.replace(/^### (.*)$/gm, '<h4>$1</h4>').replace(/^## (.*)$/gm, '<h4>$1</h4>').replace(/^# (.*)$/gm, '<h4>$1</h4>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<i>$2</i>').replace(/`([^`]+)`/g, '<code>$1</code>');
    const lines = s.split('\n'); let out = '', list = null;
    for (const ln of lines) {
      const ul = ln.match(/^\s*[-•]\s+(.*)/), ol = ln.match(/^\s*\d+[.)]\s+(.*)/);
      if (ul || ol) { const t = ul ? 'ul' : 'ol'; if (list !== t) { if (list) out += `</${list}>`; out += `<${t}>`; list = t; } out += `<li>${(ul || ol)[1]}</li>`; continue; }
      if (list) { out += `</${list}>`; list = null; }
      if (/^<h4>/.test(ln)) out += ln; else if (ln.trim() !== '') out += `<p>${ln}</p>`;
    }
    if (list) out += `</${list}>`;
    out = out.replace(/(<br>){2,}/g, '<br>');
    return out.replace(/\u0000(\d+)\u0000/g, (_, i) => esc(math[+i]));
  }
  function renderMath(el) { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false, strict: 'ignore', macros: { '\\R': '\\mathbb{R}', '\\E': '\\operatorname{E}', '\\Var': '\\operatorname{Var}', '\\Cov': '\\operatorname{Cov}', '\\tr': '\\operatorname{tr}', '\\argmin': '\\operatorname*{arg\\,min}', '\\argmax': '\\operatorname*{arg\\,max}' } }); }

  function htmlToText(html) {
    const d = document.createElement('div'); d.innerHTML = html;
    d.querySelectorAll('svg,script,style,button,textarea,select').forEach(n => n.remove());
    return d.textContent.replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
  }
  function fragToText(node) {
    // erstatt KaTeX-utdata med LaTeX-kilden
    node.querySelectorAll('.katex-display').forEach(k => { const a = k.querySelector('annotation'); k.replaceWith(document.createTextNode(a ? ` $$${a.textContent}$$ ` : '')); });
    node.querySelectorAll('.katex').forEach(k => { const a = k.querySelector('annotation'); k.replaceWith(document.createTextNode(a ? `$${a.textContent}$` : '')); });
    node.querySelectorAll('button,textarea,select,svg').forEach(n => n.remove());
    return node.textContent.replace(/[ \t]+/g, ' ').trim();
  }

  /* ---------- panel ---------- */
  function open(ctx, preset) {
    cur = ctx; if (!chats[ctx.key]) chats[ctx.key] = [];
    $('#askPanel').hidden = false; $('#askCtx').textContent = ctx.title;
    $('#askCtxText').textContent = ctx.text.length > 600 ? ctx.text.slice(0, 600) + ' …' : ctx.text;
    draw();
    if (preset) send(preset); else $('#askInput').focus();
  }
  function draw() {
    const box = $('#askMsgs'); const msgs = chats[cur.key] || [];
    box.innerHTML = msgs.length ? msgs.map((m, i) => m.role === 'user'
      ? `<div class="ask-u">${esc(m.content)}</div>`
      : `<div class="ask-a" data-i="${i}">${md(m.content)}<div class="row small ask-tools"><button class="btn sm" data-ask="save" data-i="${i}">Lagre i notater</button><button class="btn sm" data-ask="copy" data-i="${i}">Kopier</button></div></div>`).join('')
      : `<p class="small muted">Velg en hurtigknapp eller skriv et spørsmål. Claude får med teksten over som kontekst.</p>`;
    renderMath(box); box.scrollTop = box.scrollHeight;
    $('#askNoCap').hidden = !!sample || !ready;
    $('#askForm').hidden = !sample && ready;
  }
  function prompt(question) {
    const hist = chats[cur.key];
    const ctxBlock = `KONTEKST (fra studieplattformen, side: «${cur.title}»):\n"""\n${cur.text.slice(0, 7000)}\n"""`;
    const msgs = [{ role: 'user', content: `${SYSTEM}\n\n${ctxBlock}\n\nSPØRSMÅL: ${hist.length ? hist[0].content : question}` }];
    if (hist.length) { for (let i = 1; i < hist.length; i++) msgs.push({ role: hist[i].role, content: hist[i].content }); msgs.push({ role: 'user', content: question }); }
    return msgs;
  }
  async function send(q) {
    q = (q || '').trim(); if (!q || busy) return;
    if (!sample) { copyFallback(q); return; }
    const msgs = prompt(q);
    chats[cur.key].push({ role: 'user', content: q });
    const ans = { role: 'assistant', content: 'Tenker …' }; chats[cur.key].push(ans);
    busy = true; $('#askStop').hidden = false; draw();
    const box = $('#askMsgs'); const last = () => box.querySelector('.ask-a:last-child');
    ctrl = new AbortController();
    try {
      const r = await sample(msgs, { cache: false, modelTier: 'default', signal: ctrl.signal,
        onText: ({ text }) => { ans.content = text || 'Tenker …'; const el = last(); if (el) { el.innerHTML = md(ans.content); renderMath(el); box.scrollTop = box.scrollHeight; } } });
      ans.content = r.text + (r.truncated ? '\n\n*(Svaret ble avkortet.)*' : '');
    } catch (e) {
      if (e && e.code === 'not_granted') { sample = null; ans.content = 'Siden fikk ikke lov til å spørre Claude. Du kan gi tillatelse neste gang du spør, eller kopiere spørsmålet til claude.ai.'; }
      else if (e && e.code === 'rate_limited') ans.content = 'Du har nådd grensen for antall spørsmål akkurat nå. Prøv igjen litt senere.';
      else if (e && e.name === 'AbortError') ans.content = (e.text || ans.content) + '\n\n*(Stoppet.)*';
      else ans.content = (e && e.text) ? e.text + '\n\n*(Svaret ble avbrutt.)*' : 'Noe gikk galt: ' + ((e && e.message) || 'ukjent feil');
    }
    busy = false; ctrl = null; $('#askStop').hidden = true; draw();
  }
  function copyFallback(q) {
    const txt = `${SYSTEM}\n\nKONTEKST («${cur.title}»):\n"""\n${cur.text.slice(0, 7000)}\n"""\n\nSPØRSMÅL: ${q}`;
    const ta = $('#askCopyText'); ta.value = txt; $('#askCopyBox').hidden = false;
    try { navigator.clipboard.writeText(txt).then(() => { $('#askCopyMsg').textContent = 'Kopiert! Lim inn i en ny samtale på claude.ai.'; }, () => { ta.select(); }); } catch (e) { ta.select(); }
  }

  /* ---------- markeringsverktøy ---------- */
  function selectionCtx() {
    const sel = window.getSelection(); if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    const range = sel.getRangeAt(0); const app = $('#app'); if (!app.contains(range.commonAncestorContainer)) return null;
    const frag = document.createElement('div'); frag.appendChild(range.cloneContents());
    const text = fragToText(frag); if (text.length < 3) return null;
    const h1 = $('#app h1'); const tab = $('#app .tabs button.on');
    const title = (h1 ? h1.textContent.replace(/[☆★]/g, '').trim() : 'STK2100') + (tab ? ' – ' + tab.textContent.trim() : '');
    let around = '';
    const sec = range.startContainer.parentElement && range.startContainer.parentElement.closest('section, .exercise, .card, .deriv, .def, .thm, details');
    if (sec) { const c = sec.cloneNode(true); around = fragToText(c).slice(0, 4000); }
    return { key: 'sel:' + location.hash + ':' + text.slice(0, 60), title: 'Markert tekst · ' + title, text: `Markert tekst: «${text.slice(0, 2500)}»` + (around ? `\n\nOmkringliggende avsnitt:\n${around}` : '') };
  }
  function showSelBar() {
    const bar = $('#selBar'); const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount || !$('#app').contains(sel.getRangeAt(0).commonAncestorContainer) || sel.toString().trim().length < 3) { bar.hidden = true; return; }
    const r = sel.getRangeAt(0).getBoundingClientRect();
    bar.hidden = false; bar.style.top = Math.max(60, r.top + window.scrollY - 46) + 'px'; bar.style.left = Math.min(window.innerWidth - 260, Math.max(8, r.left + window.scrollX)) + 'px';
  }

  /* ---------- init ---------- */
  document.addEventListener('mouseup', () => setTimeout(showSelBar, 10));
  document.addEventListener('keyup', e => { if (e.key === 'Shift' || e.key.startsWith('Arrow')) showSelBar(); });
  document.addEventListener('touchend', () => setTimeout(showSelBar, 300));
  document.addEventListener('selectionchange', () => { const s = window.getSelection(); if (!s || s.isCollapsed) $('#selBar').hidden = true; });
  $('#selBar').addEventListener('mousedown', e => e.preventDefault());
  $('#selBar').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const ctx = selectionCtx(); if (!ctx) return;
    $('#selBar').hidden = true;
    open(ctx, b.dataset.q === 'more' ? 'Forklar den markerte teksten mer utfyllende: hva betyr den, hvorfor er det slik, og vis eventuelle mellomregninger steg for steg. Avslutt med et lite eksempel.' : null);
  });
  $('#askClose').addEventListener('click', () => { $('#askPanel').hidden = true; if (ctrl) ctrl.abort(); });
  $('#askStop').addEventListener('click', () => { if (ctrl) ctrl.abort(); });
  $('#askForm').addEventListener('submit', e => { e.preventDefault(); const i = $('#askInput'); const q = i.value; i.value = ''; send(q); });
  $('#askInput').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#askForm').requestSubmit(); } });
  $('#askQuick').addEventListener('click', e => { const b = e.target.closest('button'); if (b) send(b.dataset.p); });
  $('#askNew').addEventListener('click', () => { if (cur) { chats[cur.key] = []; draw(); } });
  $('#askNoCapBtn').addEventListener('click', () => copyFallback($('#askInput').value || 'Forklar dette mer utfyllende, steg for steg.'));
  $('#askMsgs').addEventListener('click', e => {
    const b = e.target.closest('[data-ask]'); if (!b) return; const m = chats[cur.key][+b.dataset.i]; if (!m) return;
    if (b.dataset.ask === 'copy') { try { navigator.clipboard.writeText(m.content); b.textContent = 'Kopiert'; } catch (err) { } }
    if (b.dataset.ask === 'save') { if (window.STKApp) { window.STKApp.saveClaudeNote(cur.title, chats[cur.key][+b.dataset.i - 1] ? chats[cur.key][+b.dataset.i - 1].content : '', m.content); b.textContent = 'Lagret i notater'; } }
  });
  // «Spør Claude»-knapper inne i appen
  $('#app').addEventListener('click', e => {
    const b = e.target.closest('[data-askctx]'); if (!b) return; e.preventDefault();
    const ctx = window.STKApp && window.STKApp.context(b.dataset.askctx); if (!ctx) return;
    open(ctx, b.dataset.askq === 'more' ? 'Forklar dette mer utfyllende. Bygg opp forståelsen gradvis, forklar intuisjonen i ord, vis alle mellomregninger, og gi et lite gjennomregnet eksempel.' : null);
  });

  (async () => {
    try { sample = window.claude && typeof window.claude.use === 'function' ? await window.claude.use('sample') : null; } catch (e) { sample = null; }
    ready = true; document.documentElement.classList.toggle('has-claude', !!sample); if (cur) draw();
  })();
  setTimeout(() => { if (!ready) { ready = true; if (cur) draw(); } }, 4000);
})();
