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

  /* ---------- egen API-nøkkel (GitHub Pages / lokalt) ---------- */
  const KEYK = 'stk2100.anthropic.key', MODK = 'stk2100.anthropic.model';
  const getKey = () => { try { return localStorage.getItem(KEYK) || ''; } catch (e) { return ''; } };
  const getModel = () => { try { return localStorage.getItem(MODK) || 'claude-sonnet-5-5'; } catch (e) { return 'claude-sonnet-5-5'; } };
  async function apiSample(msgs, opts) {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST', signal: opts.signal,
      headers: { 'content-type': 'application/json', 'x-api-key': getKey(), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: getModel(), max_tokens: 4096, stream: true, messages: msgs })
    });
    if (!res.ok) { let m = 'HTTP ' + res.status; try { const j = await res.json(); m = (j.error && j.error.message) || m; } catch (e) { } const err = new Error(m); err.code = res.status === 401 ? 'bad_key' : res.status === 429 ? 'rate_limited' : 'api'; throw err; }
    const rd = res.body.getReader(), dec = new TextDecoder(); let buf = '', text = '', stop = '';
    for (;;) {
      const { done, value } = await rd.read(); if (done) break;
      buf += dec.decode(value, { stream: true }); let i;
      while ((i = buf.indexOf('\n\n')) >= 0) {
        const ev = buf.slice(0, i); buf = buf.slice(i + 2);
        const line = ev.split('\n').find(l => l.startsWith('data:')); if (!line) continue;
        let d; try { d = JSON.parse(line.slice(5)); } catch (e) { continue; }
        if (d.type === 'content_block_delta' && d.delta && d.delta.type === 'text_delta') { text += d.delta.text; opts.onText && opts.onText({ text, delta: d.delta.text }); }
        else if (d.type === 'message_delta' && d.delta && d.delta.stop_reason) stop = d.delta.stop_reason;
        else if (d.type === 'error') { const err = new Error(d.error && d.error.message || 'API-feil'); err.text = text; throw err; }
      }
    }
    return { text, truncated: stop === 'max_tokens' };
  }
  const backend = () => sample || (getKey() ? apiSample : null);
  function keyUI() {
    const k = getKey(), box = $('#askKey'); if (!box) return;
    $('#askKeyState').textContent = k ? `Bruker din API-nøkkel (…${k.slice(-4)}), modell ${getModel()}.` : '';
    $('#askKeyForm').hidden = !!k; $('#askKeyRemove').hidden = !k; if (k) $('#askKeyDetails').open = false;
    $('#askModel').value = getModel();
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
    $('#askNoCap').hidden = !!backend() || !ready;
    $('#askForm').hidden = !backend() && ready;
    $('#askKey').hidden = !!sample || !ready; keyUI();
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
    const run = backend(); if (!run) { copyFallback(q); return; }
    const msgs = prompt(q);
    chats[cur.key].push({ role: 'user', content: q });
    const ans = { role: 'assistant', content: 'Tenker …' }; chats[cur.key].push(ans);
    busy = true; $('#askStop').hidden = false; draw();
    const box = $('#askMsgs'); const last = () => box.querySelector('.ask-a:last-child');
    ctrl = new AbortController();
    try {
      const r = await run(msgs, { cache: false, modelTier: 'default', signal: ctrl.signal,
        onText: ({ text }) => { ans.content = text || 'Tenker …'; const el = last(); if (el) { el.innerHTML = md(ans.content); renderMath(el); box.scrollTop = box.scrollHeight; } } });
      ans.content = r.text + (r.truncated ? '\n\n*(Svaret ble avkortet.)*' : '');
    } catch (e) {
      if (e && e.code === 'bad_key') ans.content = 'API-nøkkelen ble avvist (401). Sjekk at den er riktig under «Egen API-nøkkel».';
      else if (e && e.code === 'not_granted') { sample = null; ans.content = 'Siden fikk ikke lov til å spørre Claude. Du kan gi tillatelse neste gang du spør, eller kopiere spørsmålet til claude.ai.'; }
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

  function pageCtx() {
    const app = $('#app').cloneNode(true); app.querySelectorAll('.tabs,.askbar,.askbtns,.mynote,select,.star').forEach(n => n.remove());
    const text = fragToText(app).slice(0, 9000);
    const h1 = $('#app h1'); const tab = $('#app .tabs button.on');
    const title = (h1 ? h1.textContent.replace(/[☆★]/g, '').trim() : 'STK2100') + (tab ? ' – ' + tab.textContent.trim() : '');
    return { key: 'page:' + location.hash, title, text: 'Innholdet på siden studenten ser på nå:\n' + text };
  }
  window.STKChat = { openPage: () => open(pageCtx()), open: (ctx, preset) => open(ctx, preset), backend: () => backend(), system: () => SYSTEM };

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
    const bar = $('#selBar'); if (!bar) return; const sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount || !$('#app').contains(sel.getRangeAt(0).commonAncestorContainer) || sel.toString().trim().length < 3) { bar.hidden = true; return; }
    const ae = sel.getRangeAt(0).commonAncestorContainer; const el = ae.nodeType === 1 ? ae : ae.parentElement; if (el && el.closest('textarea,input,.lab-plot,.cmui')) { bar.hidden = true; return; }
    const r = sel.getRangeAt(0).getBoundingClientRect(); bar.hidden = false;
    const cm = document.getElementById('cmadd'); let x, y;
    if (cm && !cm.hidden) { const c = cm.getBoundingClientRect(); x = c.right + 6; y = c.top + (c.height - bar.offsetHeight) / 2; if (x + bar.offsetWidth > innerWidth - 8) { x = Math.max(8, c.left - bar.offsetWidth - 6); } }
    else { x = r.left; y = r.top - bar.offsetHeight - 8; if (y < 70) y = r.bottom + 8; }
    bar.style.left = Math.min(innerWidth - bar.offsetWidth - 8, Math.max(8, x)) + 'px'; bar.style.top = y + 'px';
  }

  /* ---------- init ---------- */
  // Hvit markeringslinje (Forklar mer / Spør Claude) ved siden av den brune kommentarknappen.
  let selT2; document.addEventListener('selectionchange', () => { clearTimeout(selT2); selT2 = setTimeout(showSelBar, 160); });
  window.addEventListener('scroll', () => { const b = $('#selBar'); if (b && !b.hidden) showSelBar(); }, { passive: true });
  document.addEventListener('mousedown', e => { if (e.target.closest('#selBar')) e.preventDefault(); });
  { document.addEventListener('click', e => { const b = e.target.closest('#selBar button'); if (!b) return; const ctx = selectionCtx(); $('#selBar').hidden = true; if (!ctx) return;
      open(ctx, b.dataset.q === 'more' ? 'Forklar den markerte teksten mer utfyllende. Bygg opp forståelsen gradvis, forklar intuisjonen i ord, vis alle mellomregninger, og gi et lite gjennomregnet eksempel.' : null); window.getSelection().removeAllRanges(); }); }
  $('#askClose').addEventListener('click', () => { $('#askPanel').hidden = true; if (ctrl) ctrl.abort(); });
  $('#askStop').addEventListener('click', () => { if (ctrl) ctrl.abort(); });
  $('#askForm').addEventListener('submit', e => { e.preventDefault(); const i = $('#askInput'); const q = i.value; i.value = ''; send(q); });
  $('#askInput').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('#askForm').requestSubmit(); } });
  $('#askQuick').addEventListener('click', e => { const b = e.target.closest('button'); if (b) send(b.dataset.p); });
  $('#askNew').addEventListener('click', () => { if (cur) { chats[cur.key] = []; draw(); } });
  $('#chatBtn').addEventListener('click', () => open(pageCtx()));
  $('#askKeySave').addEventListener('click', () => { const v = $('#askKeyInput').value.trim(); if (!/^sk-ant-/.test(v)) { $('#askKeyMsg').textContent = 'Nøkkelen skal begynne med «sk-ant-».'; return; } try { localStorage.setItem(KEYK, v); localStorage.setItem(MODK, $('#askModel').value); } catch (e) { } $('#askKeyInput').value = ''; $('#askKeyMsg').textContent = ''; draw(); });
  $('#askKeyRemove').addEventListener('click', () => { try { localStorage.removeItem(KEYK); } catch (e) { } draw(); });
  $('#askModel').addEventListener('change', e => { try { localStorage.setItem(MODK, e.target.value); } catch (err) { } keyUI(); });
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
