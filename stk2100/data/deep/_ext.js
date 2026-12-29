/* Hjelper for utvidede forklaringer i grundig gjennomgang.
   STK.ext(mid, key, { pre, post, checks }): pre legges først i avsnittet (typisk «intuisjon i ord»),
   post legges før første øvingsoppgave i avsnittet (eller til slutt), checks legges til avsnittets øvingsoppgaver. */
(function () {
  window.STK.ext = function (mid, key, o) {
    const d = window.STK.deep[mid]; if (!d) return; const x = d.sections.find((s, i) => (s.key || String(i)) === key); if (!x) return;
    if (o.notes) x.html = `<details class="notbox"><summary><b>Begreper og notasjon i dette avsnittet</b> <span class="small faint">– trykk hvis noe er ukjent</span></summary><dl>${o.notes.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl></details>` + x.html;
    if (o.pre) x.html = `<div class="intu"><b>Intuisjon i ord.</b> ${o.pre}</div>` + x.html;
    if (o.ex) o.post = (o.post || '') + `<div class="wexs"><h3>Gjennomregnede eksempler</h3><p class="small muted">Prøv selv før du åpner gjennomregningen.</p>${o.ex.map((e, i) => `<div class="wex"><div class="wexh"><span class="tag lv${e.lvl || 1}">${['', 'Enkelt', 'Middels', 'Eksamensnivå'][e.lvl || 1]}</span> <b>Eksempel ${i + 1}: ${e.t}</b></div>${e.q}<details><summary>Vis gjennomregning</summary><div class="wexsol">${e.sol}</div></details></div>`).join('')}</div>`;
    if (o.post) { const i = x.html.search(/<div data-(ov|lab|prob)="/); x.html = i < 0 ? x.html + o.post : x.html.slice(0, i) + o.post + x.html.slice(i); }
    if (o.checks) { x.checks = (x.checks || []).concat(o.checks); x.html += o.checks.map(c => `<div data-ov="${c.id}"></div>`).join(''); }
  };
})();
