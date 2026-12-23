/* Hjelper for utvidede forklaringer i grundig gjennomgang.
   STK.ext(mid, key, { pre, post, checks }): pre legges først i avsnittet (typisk «intuisjon i ord»),
   post legges før første øvingsoppgave i avsnittet (eller til slutt), checks legges til avsnittets øvingsoppgaver. */
(function () {
  window.STK.ext = function (mid, key, o) {
    const d = window.STK.deep[mid]; if (!d) return; const x = d.sections.find((s, i) => (s.key || String(i)) === key); if (!x) return;
    if (o.pre) x.html = `<div class="intu"><b>Intuisjon i ord.</b> ${o.pre}</div>` + x.html;
    if (o.post) { const i = x.html.search(/<div data-(ov|lab|prob)="/); x.html = i < 0 ? x.html + o.post : x.html.slice(0, i) + o.post + x.html.slice(i); }
    if (o.checks) { x.checks = (x.checks || []).concat(o.checks); x.html += o.checks.map(c => `<div data-ov="${c.id}"></div>`).join(''); }
  };
})();
