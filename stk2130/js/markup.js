/* Liten markup til HTML. Matematikk settes med KaTeX før resten tolkes.
   ::: type | tittel ... :::   [[lab:navn]]   [[sjekk: spørsmål | svar]]   ## overskrift   - liste   1. liste   | tabell | */
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tex = (s, d) => { try { return katex.renderToString(s, { displayMode: !!d, throwOnError: false, strict: 'ignore' }); } catch (e) { return '<code>' + esc(s) + '</code>'; } };
  const BOKS = { intu: 'Intuisjon', def: 'Definisjon', teo: 'Teorem', bev: 'Utledning', eks: 'Eksempel', merk: 'Merk', feil: 'Vanlige feil', eksamen: 'På eksamen', sum: 'Oppsummering' };
  /* trygg: tekst fra Claude eller brukeren. HTML escapes, og lenker, bokser og laboratorier tolkes ikke. */
  function mdTrygg(s) { return md(String(s).replace(/[\u0000-\u0002]/g, '').replace(/\\\[([\s\S]+?)\\\]/g, (_, a) => '$$' + a + '$$').replace(/\\\((.+?)\\\)/g, (_, a) => '$' + a + '$').replace(/^[ \t]*\|[ \t:|-]+\|[ \t]*\n/gm, '').replace(/^(\s*)\* /gm, '$1- ').replace(/^\s*#{1,6} +(.+)$/gm, '**$1**\n').replace(/^\s*(:::|-{3,}\s*$)/gm, ''), 1); }
  function md(src, trygg) {
    const M = [];
    src = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, a) => { M.push('<span class="scroll disp">' + tex(a, 1) + '</span>'); return '\u0001' + (M.length - 1) + '\u0001'; })
      .replace(/\$([^$]+?)\$/g, (_, a) => { M.push(tex(a)); return '\u0001' + (M.length - 1) + '\u0001'; });
    if (trygg) src = esc(src).replace(/\[/g, '&#91;');
    const inl = s => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*([^*\n]+)\*/g, '<em>$1</em>').replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
    let out = '', p = [], list = null, tab = null; const boks = [];
    const flush = () => {
      if (p.length) { out += '<p>' + inl(p.join(' ')) + '</p>'; p = []; }
      if (list) { out += '<' + list.t + '>' + list.x.map(i => '<li>' + inl(i) + '</li>').join('') + '</' + list.t + '>'; list = null; }
      if (tab) { out += '<div class="scroll"><table>' + tab.map((r, i) => '<tr>' + r.map(c => (i ? '<td>' : '<th>') + inl(c) + (i ? '</td>' : '</th>')).join('') + '</tr>').join('') + '</table></div>'; tab = null; }
    };
    for (const raw of src.trim().split('\n')) {
      const l = raw.trim(); let m;
      if (!l) { flush(); continue; }
      if (m = l.match(/^::: *(\w+)(?: *\| *(.*))?$/)) { flush(); const t = m[1], det = t === 'bev' || t === 'eks'; boks.push(det); const ttl = m[2] ? inl(m[2]) : '';
        const etikett = t === 'bev' ? (ttl || 'Utledning') : '<b>' + BOKS[t] + '</b>' + (ttl ? '<span>' + ttl + '</span>' : '');
        out += det ? `<details class="boks ${t}" open><summary>${etikett}</summary><div>` : `<section class="boks ${t}"><h4>${etikett}</h4>`; }
      else if (l === ':::') { flush(); out += boks.pop() ? '</div></details>' : '</section>'; }
      else if (m = l.match(/^\[\[lab:(\w+)\]\]$/)) { flush(); out += `<div class="labplass" data-lab="${m[1]}"></div>`; }
      else if (m = l.match(/^\[\[sjekk: (.+?) \| (.+)\]\]$/)) { flush(); out += `<details class="sjekk"><summary><b>Sjekk deg selv</b> ${inl(m[1])}</summary><p>${inl(m[2])}</p></details>`; }
      else if (m = l.match(/^## (.+)$/)) { flush(); const id = 'h-' + m[1].toLowerCase().replace(/[^a-z0-9]+/g, '-'); out += `<h2 id="${id}">${inl(m[1])}</h2>`; }
      else if (l[0] === '|') { if (!tab) flush(); (tab = tab || []).push(l.replace(/^\||\|$/g, '').split('|').map(s => s.trim())); }
      else if (m = l.match(/^- (.+)$/)) { if (!list || list.t !== 'ul') { flush(); list = { t: 'ul', x: [] }; } list.x.push(m[1]); }
      else if (m = l.match(/^\d+\. (.+)$/)) { if (!list || list.t !== 'ol') { flush(); list = { t: 'ol', x: [] }; } list.x.push(m[1]); }
      else { if (list || tab) flush(); p.push(l); }
    }
    flush();
    return out.replace(/\u0001(\d+)\u0001/g, (_, i) => M[i]);
  }
  window.md = md; window.mdTrygg = mdTrygg; window.esc = esc; window.tex = tex;
})();
