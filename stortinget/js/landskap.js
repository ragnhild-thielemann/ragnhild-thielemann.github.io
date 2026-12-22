/* «PCA – det politiske landskapet». Leser bare window.LANDSKAP (generert av
   nettside/lag_landskapdata.py i stortinget-budsjett). Ingen nettkall. */
(function () {
  var D = window.LANDSKAP;
  if (!D) { document.getElementById("status").innerHTML = '<div class="callout warn">Datafilen mangler.</div>'; return; }
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var pst = function (x, d) { return x == null ? "–" : (x * 100).toFixed(d == null ? 0 : d).replace(".", ",") + " %"; };
  var tall = function (x, d) { return x == null ? "–" : Number(x).toFixed(d == null ? 2 : d).replace(".", ",").replace("-", "−"); };
  var int = function (x) { return x == null ? "–" : String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0"); };
  var F = { A: "#e4202c", Sp: "#00843d", SV: "#eb4b8a", R: "#8b0000", MDG: "#6a9325", H: "#0065f1", FrP: "#024c93", V: "#006666", KrF: "#e0a800" };
  var NAVN = { A: "Ap", Sp: "Sp", SV: "SV", R: "Rødt", MDG: "MDG", H: "Høyre", FrP: "FrP", V: "Venstre", KrF: "KrF" };
  var PARTIER = ["R", "SV", "MDG", "A", "Sp", "KrF", "V", "H", "FrP"];
  var PER = D.forklart_periode.map(function (r) { return r.periode; });
  var NS = "http://www.w3.org/2000/svg";
  var tip = document.createElement("div"); tip.className = "ltip"; document.body.appendChild(tip);
  function vis(e, h) { tip.innerHTML = h; tip.style.display = "block"; tip.style.left = (e.pageX + 12) + "px"; tip.style.top = (e.pageY + 12) + "px"; }
  function skjul() { tip.style.display = "none"; }
  function sv(tag, a, p) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function opts(sel, vals, lab, valgt) { sel.innerHTML = vals.map(function (v, i) { return '<option value="' + esc(v) + '"' + (v === valgt ? " selected" : "") + ">" + esc(lab ? lab[i] : v) + "</option>"; }).join(""); }
  function dt(s) { return new Date(s.length === 7 ? s + "-15" : s); }
  var utv = function (t) { return '<p class="utv">' + t + "</p>"; };

  /* ---------- linjediagram med hendelser ---------- */
  function linje(svg, serier, o) {
    o = o || {}; svg.innerHTML = "";
    var W = o.W || 760, H = o.h || 300, m = { l: 46, r: 14, t: 14, b: 28 };
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var alle = []; serier.forEach(function (s) { s.p.forEach(function (p) { if (p[1] != null) alle.push(p); }); });
    if (!alle.length) return;
    var x0 = o.x0 || Math.min.apply(null, alle.map(function (p) { return +p[0]; })), x1 = o.x1 || Math.max.apply(null, alle.map(function (p) { return +p[0]; }));
    var y0 = o.y0 != null ? o.y0 : Math.min.apply(null, alle.map(function (p) { return p[1]; })), y1 = o.y1 != null ? o.y1 : Math.max.apply(null, alle.map(function (p) { return p[1]; }));
    if (y1 === y0) y1 = y0 + 1;
    var X = function (v) { return m.l + (W - m.l - m.r) * (v - x0) / (x1 - x0); }, Y = function (v) { return H - m.b - (H - m.t - m.b) * (v - y0) / (y1 - y0); };
    for (var i = 0; i <= 4; i++) { var yv = y0 + (y1 - y0) * i / 4; sv("line", { x1: m.l, x2: W - m.r, y1: Y(yv), y2: Y(yv), stroke: "var(--line)" }, svg); var t = sv("text", { x: m.l - 6, y: Y(yv) + 4, "text-anchor": "end", "font-size": 11, fill: "var(--muted)" }, svg); t.textContent = o.pst ? pst(yv) : (y1 - y0 > 20 ? int(yv) : tall(yv, 2)); }
    for (var yr = new Date(x0).getFullYear() + 1; yr <= new Date(x1).getFullYear(); yr++) { var xv = X(+new Date(yr, 0, 1)); if (xv < m.l) continue; sv("line", { x1: xv, x2: xv, y1: H - m.b, y2: H - m.b + 4, stroke: "var(--muted)" }, svg); if (yr % (o.aarSteg || 2) === 0) { var tx = sv("text", { x: xv, y: H - 8, "text-anchor": "middle", "font-size": 11, fill: "var(--muted)" }, svg); tx.textContent = yr; } }
    (o.hendelser || []).forEach(function (h) {
      var xv = X(+dt(h.dato)); if (xv < m.l || xv > W - m.r) return;
      var l = sv("line", { x1: xv, x2: xv, y1: m.t, y2: H - m.b, stroke: "var(--faint)", "stroke-dasharray": "3 3" }, svg);
      var hit = sv("rect", { x: xv - 4, y: m.t, width: 8, height: H - m.t - m.b, fill: "transparent" }, svg);
      hit.addEventListener("mousemove", function (e) { vis(e, "<b>" + esc(h.dato) + "</b><br>" + esc(h.tittel)); }); hit.addEventListener("mouseleave", skjul);
    });
    serier.forEach(function (s) {
      var d = ""; s.p.forEach(function (p, i) { if (p[1] == null) return; d += (d ? "L" : "M") + X(+p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); });
      sv("path", { d: d, fill: "none", stroke: s.c, "stroke-width": s.w || 2, "stroke-dasharray": s.dash || "" }, svg);
      s.p.forEach(function (p) { if (p[1] == null) return; var c = sv("circle", { cx: X(+p[0]), cy: Y(p[1]), r: 6, fill: "transparent" }, svg); c.addEventListener("mousemove", function (e) { vis(e, "<b>" + esc(s.n) + "</b><br>" + esc(p[2] || "") + ": " + (o.pst ? pst(p[1], 1) : tall(p[1], 3))); }); c.addEventListener("mouseleave", skjul); });
    });
    if (o.leg) o.leg.innerHTML = serier.map(function (s) { return '<span><i style="background:' + s.c + '"></i>' + esc(s.n) + "</span>"; }).join("");
  }

  /* ---------- 0 nøkkeltall ---------- */
  var M = D.meta, FP = D.forklart_periode;
  $("nokkel").innerHTML = [[int(M.stemmer), "enkeltstemmer"], [int(M.omstridte), "omstridte voteringer"], [M.sesjoner.length, "sesjoner (" + esc(M.sesjoner[0].slice(0, 4)) + "–" + esc(M.sesjoner[M.sesjoner.length - 1].slice(5)) + ")"],
    [pst(FP[0].andel_d1) + " → " + pst(FP[FP.length - 1].andel_d1), "PC1s andel av variansen, første og siste periode"]].map(function (k) { return '<div class="card stat"><div class="num">' + k[0] + '</div><div class="lbl">' + k[1] + "</div></div>"; }).join("");

  /* ---------- 1 kartet ---------- */
  var kP = $("kPer"), kX = $("kX"), kY = $("kY");
  opts(kP, PER, null, PER[PER.length - 1]); opts(kX, ["d1", "d2", "d3"], ["PC1", "PC2", "PC3"], "d1"); opts(kY, ["d1", "d2", "d3"], ["PC1", "PC2", "PC3"], "d2");
  function kart() {
    var per = kP.value, x = kX.value, y = kY.value, svg = $("kart"); svg.innerHTML = "";
    var R = D.reps.filter(function (r) { return r.periode === per; }), P = D.partier.filter(function (r) { return r.periode === per; });
    var W = 640, H = 440, m = 30, X = function (v) { return m + (W - 2 * m) * (v + 1.05) / 2.1; }, Y = function (v) { return H - m - (H - 2 * m) * (v + 1.05) / 2.1; };
    sv("line", { x1: X(0), x2: X(0), y1: m, y2: H - m, stroke: "var(--line)" }, svg); sv("line", { x1: m, x2: W - m, y1: Y(0), y2: Y(0), stroke: "var(--line)" }, svg);
    var lx = sv("text", { x: W - m, y: Y(0) - 6, "text-anchor": "end", "font-size": 12, fill: "var(--muted)" }, svg); lx.textContent = "PC" + x.slice(1) + " →";
    var ly = sv("text", { x: X(0) + 6, y: m + 4, "font-size": 12, fill: "var(--muted)" }, svg); ly.textContent = "↑ PC" + y.slice(1);
    if ($("kReps").checked) R.forEach(function (r) { var c = sv("circle", { cx: X(r[x]), cy: Y(r[y]), r: 3.2, fill: F[r.parti_id] || "#8a929b", "fill-opacity": .45 }, svg); c.addEventListener("mousemove", function (e) { vis(e, "<b>" + esc(r.navn) + "</b> (" + esc(NAVN[r.parti_id] || r.parti_id) + ")<br>PC1 " + tall(r.d1) + " · PC2 " + tall(r.d2) + " · PC3 " + tall(r.d3)); }); c.addEventListener("mouseleave", skjul); });
    P.forEach(function (p) {
      if (p[x + "_lav"] != null) sv("line", { x1: X(p[x + "_lav"]), x2: X(p[x + "_hoy"]), y1: Y(p[y]), y2: Y(p[y]), stroke: F[p.parti_id], "stroke-width": 2 }, svg);
      if (p[y + "_lav"] != null) sv("line", { x1: X(p[x]), x2: X(p[x]), y1: Y(p[y + "_lav"]), y2: Y(p[y + "_hoy"]), stroke: F[p.parti_id], "stroke-width": 2 }, svg);
      var c = sv("circle", { cx: X(p[x]), cy: Y(p[y]), r: 8, fill: F[p.parti_id] || "#8a929b", stroke: "#fff", "stroke-width": 2 }, svg);
      c.addEventListener("mousemove", function (e) { vis(e, "<b>" + esc(NAVN[p.parti_id] || p.parti_id) + "</b>, " + p.n + " repr.<br>PC1 " + tall(p.d1) + " · PC2 " + tall(p.d2) + " · PC3 " + tall(p.d3) + "<br>Spredning " + tall(p.spredning)); }); c.addEventListener("mouseleave", skjul);
      var t = sv("text", { x: X(p[x]) + 11, y: Y(p[y]) + 4, "font-size": 12, "font-weight": 600, fill: "var(--ink)" }, svg); t.textContent = NAVN[p.parti_id] || p.parti_id;
    });
    var f = FP.filter(function (r) { return r.periode === per; })[0];
    $("kInfo").textContent = f ? int(f.representanter) + " representanter, " + int(f.voteringer) + " voteringer. PC1 " + pst(f.andel_d1, 1) + ", PC2 " + pst(f.andel_d2, 1) + ", PC3 " + pst(f.andel_d3, 1) + " av variansen." : "";
    var tk = $("tolkning-" + per.replace("–", "-")); Array.prototype.forEach.call(document.querySelectorAll(".tolk"), function (e) { e.hidden = true; }); if (tk) tk.hidden = false;
  }
  [kP, kX, kY, $("kReps")].forEach(function (e) { e.addEventListener("change", kart); }); kart();
  $("kLeg").innerHTML = PARTIER.map(function (p) { return '<span><i style="background:' + F[p] + '"></i>' + NAVN[p] + "</span>"; }).join("");

  /* ---------- 2 dimensjonene over tid ---------- */
  var V = D.vinduer.map(function (r) { r._t = +dt(r.midt); return r; });
  var lab = function (r) { return r.fra + " – " + r.til; };
  var H_ = D.hendelser;
  linje($("varians"), [
    { n: "PC1", c: "var(--accent)", p: V.map(function (r) { return [r._t, r.andel_d1, lab(r)]; }) },
    { n: "PC2", c: "#e0a800", p: V.map(function (r) { return [r._t, r.andel_d2, lab(r)]; }) },
    { n: "PC3", c: "#8a929b", p: V.map(function (r) { return [r._t, r.andel_d3, lab(r)]; }) }], { pst: true, y0: 0, hendelser: H_, leg: $("variansLeg") });
  linje($("hvaPc1"), [
    { n: "PC1 mot blokk (venstre/høyre)", c: "#0065f1", p: V.map(function (r) { return [r._t, r.r_d1_blokk, lab(r)]; }) },
    { n: "PC1 mot regjering/opposisjon", c: "#e4202c", p: V.map(function (r) { return [r._t, r.r_d1_regjering, lab(r)]; }) },
    { n: "PC2 mot blokk", c: "#0065f1", dash: "4 3", w: 1.5, p: V.map(function (r) { return [r._t, r.r_d2_blokk, lab(r)]; }) },
    { n: "PC2 mot regjering/opposisjon", c: "#e4202c", dash: "4 3", w: 1.5, p: V.map(function (r) { return [r._t, r.r_d2_regjering, lab(r)]; }) }], { y0: 0, y1: 1, hendelser: H_, leg: $("hvaPc1Leg") });
  linje($("forslagPc1"), [
    { n: "PC1, alle voteringer", c: "var(--accent)", p: V.map(function (r) { return [r._t, r.andel_d1, lab(r)]; }) },
    { n: "PC1, bare innstillinger og lover", c: "#00843d", p: V.map(function (r) { return [r._t, r.andel_d1_innstilling, lab(r)]; }) },
    { n: "PC1, bare løse forslag", c: "#e0a800", p: V.map(function (r) { return [r._t, r.andel_d1_forslag, lab(r)]; }) },
    { n: "Andel løse forslag", c: "#8a929b", dash: "4 3", w: 1.5, p: V.map(function (r) { return [r._t, r.andel_forslag, lab(r)]; }) }], { pst: true, y0: 0, hendelser: H_, leg: $("forslagPc1Leg") });
  linje($("dekomp"), [
    { n: "Parti", c: "var(--ink)", p: V.map(function (r) { return [r._t, r.r2_parti, lab(r)]; }) },
    { n: "Blokk × regjering", c: "#6a9325", p: V.map(function (r) { return [r._t, r.r2_blokk_regjering, lab(r)]; }) },
    { n: "Blokk", c: "#0065f1", p: V.map(function (r) { return [r._t, r.r2_blokk, lab(r)]; }) },
    { n: "Regjering/opposisjon", c: "#e4202c", p: V.map(function (r) { return [r._t, r.r2_regjering, lab(r)]; }) }], { pst: true, y0: 0, hendelser: H_, leg: $("dekompLeg") });
  var FPa = D.forslag_parti || [], sesF = Array.from(new Set(FPa.map(function (r) { return r.sesjon; }))).sort();
  linje($("forslagParti"), PARTIER.map(function (p) { return { n: NAVN[p], c: F[p], w: 1.6, p: sesF.map(function (s) { var r = FPa.filter(function (x) { return x.sesjon === s && x.p === p; })[0]; return [+new Date(+s.slice(0, 4), 9, 1) + 182 * 864e5, r ? r.antall : 0, s]; }) }; }), { y0: 0, hendelser: H_, leg: $("forslagPartiLeg") });
  var MK = [["mønster_blokk", "Blokk mot blokk", "#0065f1"], ["mønster_blokk minus én", "Blokk, minus ett parti", "#7fa7e8"], ["mønster_regjering–opposisjon", "Regjering mot opposisjon", "#e4202c"], ["mønster_ett parti alene", "Ett parti alene", "#e0a800"], ["mønster_annet", "Andre koalisjoner", "#8a929b"]];
  linje($("monster"), MK.map(function (k) { return { n: k[1], c: k[2], p: V.map(function (r) { return [r._t, r[k[0]], lab(r)]; }) }; }), { pst: true, y0: 0, W: 480, h: 320, aarSteg: 3, hendelser: H_, leg: $("monsterLeg") });
  linje($("alene"), PARTIER.map(function (p) { return { n: NAVN[p] + " alene", c: F[p], w: 1.6, p: V.map(function (r) { return [r._t, r["alene_" + p], lab(r)]; }) }; }), { pst: true, y0: 0, W: 480, h: 320, aarSteg: 3, hendelser: H_, leg: $("aleneLeg") });
  $("forklartTab").innerHTML = '<table><thead><tr><th>Periode</th><th class="num">Voteringer</th><th class="num">Repr.</th><th class="num">PC1</th><th class="num">PC2</th><th class="num">PC3</th><th class="num">λ1/λ2</th></tr></thead><tbody>' +
    FP.map(function (r) { return "<tr><td>" + esc(r.periode) + '</td><td class="num">' + int(r.voteringer) + '</td><td class="num">' + r.representanter + '</td><td class="num">' + pst(r.andel_d1, 1) + '</td><td class="num">' + pst(r.andel_d2, 1) + '</td><td class="num">' + pst(r.andel_d3, 1) + '</td><td class="num">' + tall(r.egenverdi_forhold_1_2, 1) + "</td></tr>"; }).join("") + "</tbody></table>";

  /* ---------- 2b hva lader på komponentene ---------- */
  var lP = $("lPer"), lK = $("lKomp");
  opts(lP, PER, null, PER[PER.length - 1]); opts(lK, ["PC1", "PC2", "PC3"], null, "PC1");
  function laster() {
    var per = lP.value, k = lK.value;
    var kom = D.topp_komiteer.filter(function (r) { return r.periode === per && r.komponent === k; });
    var mx = Math.max.apply(null, kom.map(function (r) { return r.andel; }).concat([.01]));
    $("lKom").innerHTML = kom.map(function (r) { return '<div class="hbar"><span title="' + esc(r.komite) + '">' + esc(String(r.komite).replace("komiteen", "")) + '</span><span class="track"><i style="width:' + (100 * r.andel / mx).toFixed(1) + '%"></i></span><span class="v">' + pst(r.andel) + ' <span class="faint">×' + tall(r.overrepresentasjon, 1) + "</span></span></div>"; }).join("") + utv("Andel av komponenten (sum av kvadrerte loadings). ×-tallet er andelen delt på komiteens andel av voteringene: over 1 betyr at komiteens saker lader sterkere enn gjennomsnittet.");
    var sk = D.topp_saker.filter(function (r) { return r.periode === per && r.komponent === k; });
    $("lSak").innerHTML = '<table><thead><tr><th>Sak</th><th>Komité</th><th class="num">Voteringer</th><th class="num">Andel</th></tr></thead><tbody>' + sk.map(function (r) { return '<tr><td><a href="https://www.stortinget.no/no/Saker-og-publikasjoner/Saker/Sak/?p=' + r.sak_id + '" target="_blank" rel="noopener">' + esc(r.sakstittel) + "</a></td><td>" + esc(String(r.komite || "").replace("komiteen", "")) + '</td><td class="num">' + r.voteringer + '</td><td class="num">' + pst(r.andel, 1) + "</td></tr>"; }).join("") + "</tbody></table>" + utv("Sakene med størst samlet andel av komponenten. En sak med mange voteringer kan dominere. Se robusthetstesten med lik vekt per sak.");
    var t = D.topp.filter(function (r) { return r.periode === per && r.komponent === k; });
    var rad = function (r) { return "<tr><td>" + esc(r.dato) + '</td><td><a href="https://www.stortinget.no/no/Saker-og-publikasjoner/Saker/Sak/?p=' + r.sak_id + '" target="_blank" rel="noopener">' + esc(r.sakstittel) + '</a><div class="faint small">' + esc(r.tema) + '</div></td><td class="small">' + esc(String(r.for || "").split(",").map(function (p) { return NAVN[p] || p; }).join(", ")) + '</td><td class="small">' + esc(String(r.mot || "").split(",").map(function (p) { return NAVN[p] || p; }).join(", ")) + '</td><td class="num">' + tall(r.loading, 3) + "</td></tr>"; };
    var hode = '<table><thead><tr><th>Dato</th><th>Sak og votering</th><th>For</th><th>Mot</th><th class="num">Loading</th></tr></thead><tbody>';
    $("lTopp").innerHTML = "<h4>Positiv side</h4>" + hode + t.filter(function (r) { return r.retning === "positiv"; }).map(rad).join("") + "</tbody></table><h4>Negativ side</h4>" + hode + t.filter(function (r) { return r.retning === "negativ"; }).map(rad).join("") + "</tbody></table>" + utv("De ti voteringene med størst positiv og negativ loading. «For» og «mot» er partienes flertallslinje. Fortegnet er satt slik at FrP er positiv på PC1, Sp på PC2 og KrF på PC3.");
  }
  [lP, lK].forEach(function (e) { e.addEventListener("change", laster); }); laster();

  /* ---------- 3 talene ---------- */
  var T = D.taler || [], tP = $("tPer"), tK = $("tKomp");
  var tPer = PER.filter(function (p) { return T.some(function (x) { return x.periode === p; }); });
  opts(tP, tPer, null, tPer[tPer.length - 1]); opts(tK, ["PC1", "PC2"], null, "PC1");
  function taler() {
    var d = T.filter(function (x) { return x.periode === tP.value && x.komponent === tK.value; });
    $("tSaker").innerHTML = d.map(function (x) {
      if (!x.partier) return '<div class="card"><h4>' + esc(x.sakstittel) + '</h4><p class="muted small">' + esc(x.merknad) + "</p></div>";
      var ps = PARTIER.filter(function (p) { return x.partier[p]; });
      return '<details class="card sakkort"><summary><b>' + esc(x.sakstittel) + '</b> <span class="faint small">' + esc(x.dato) + " · " + esc(String(x.komite || "").replace("komiteen", "")) + " · " + pst(x.andel_av_komponent, 1) + " av " + esc(x.komponent) + " · " + x.n_taler + " innlegg</span></summary>" +
        ps.map(function (p) { var v = x.partier[p], s = v.sitat; return '<div class="parti" style="border-left:4px solid ' + F[p] + '"><b>' + NAVN[p] + '</b> <span class="faint small">' + v.innlegg + " innlegg</span>" + (v.særpreg.length ? '<div class="small">Særpregede ord: ' + v.særpreg.map(function (w) { return '<span class="tag">' + esc(w) + "</span>"; }).join("") + "</div>" : "") + (s ? '<blockquote>«' + esc(s.sitat) + '»<footer>– ' + esc(s.navn) + ", " + esc(s.type === "Replikk" ? "replikk" : "innlegg") + ' · <a href="' + esc(s.lenke) + '" target="_blank" rel="noopener">referatet</a></footer></blockquote>' : "") + "</div>"; }).join("") +
        '<p class="small muted">Referater: ' + x.referater.map(function (r) { return '<a href="' + esc(r[1]) + '" target="_blank" rel="noopener">' + esc(r[0]) + "</a>"; }).join(", ") + "</p></details>";
    }).join("") || '<p class="muted">Ingen debatterte saker i utvalget.</p>';
  }
  [tP, tK].forEach(function (e) { e.addEventListener("change", taler); }); taler();
  // stemmer likt, argumenterer ulikt
  var par = [], settSak = {}; T.forEach(function (x) { if (settSak[x.sak_id]) return; settSak[x.sak_id] = 1; (x.par || []).forEach(function (p) { if (p.stemmeenighet != null && x.partier && x.partier[p.p] && x.partier[p.q] && x.partier[p.p].ord > 300 && x.partier[p.q].ord > 300) par.push({ x: x, p: p }); }); });
  (function () {
    var svg = $("likhet"), W = 640, H = 360, m = 40; svg.innerHTML = ""; svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var X = function (v) { return m + (W - 2 * m) * v; }, Y = function (v) { var lo = .0, hi = .6; return H - m - (H - 2 * m) * (Math.min(v, hi) - lo) / (hi - lo); };
    sv("line", { x1: m, x2: W - m, y1: H - m, y2: H - m, stroke: "var(--line)" }, svg); sv("line", { x1: m, x2: m, y1: m, y2: H - m, stroke: "var(--line)" }, svg);
    var a = sv("text", { x: W - m, y: H - 10, "text-anchor": "end", "font-size": 11, fill: "var(--muted)" }, svg); a.textContent = "Stemte likt i sakens voteringer →";
    var b = sv("text", { x: m + 4, y: m - 8, "font-size": 11, fill: "var(--muted)" }, svg); b.textContent = "↑ Likhet i ordbruk (TF-IDF, cosinus)";
    [0, .5, 1].forEach(function (v) { var t = sv("text", { x: X(v), y: H - m + 14, "text-anchor": "middle", "font-size": 11, fill: "var(--muted)" }, svg); t.textContent = pst(v); });
    par.forEach(function (o) { var c = sv("circle", { cx: X(o.p.stemmeenighet), cy: Y(o.p.tekstlikhet), r: 4, fill: F[o.p.p], stroke: F[o.p.q], "stroke-width": 2, "fill-opacity": .7 }, svg); c.addEventListener("mousemove", function (e) { vis(e, "<b>" + NAVN[o.p.p] + " og " + NAVN[o.p.q] + "</b><br>" + esc(o.x.sakstittel) + "<br>Stemte likt " + pst(o.p.stemmeenighet) + ", tekstlikhet " + tall(o.p.tekstlikhet)); }); c.addEventListener("mouseleave", skjul); });
    var xs = par.map(function (o) { return o.p.stemmeenighet; }), ys = par.map(function (o) { return o.p.tekstlikhet; });
    var n = xs.length, mx = xs.reduce(function (s, v) { return s + v; }, 0) / n, my = ys.reduce(function (s, v) { return s + v; }, 0) / n;
    var cov = 0, vx = 0, vy = 0; for (var i = 0; i < n; i++) { cov += (xs[i] - mx) * (ys[i] - my); vx += (xs[i] - mx) * (xs[i] - mx); vy += (ys[i] - my) * (ys[i] - my); }
    $("likhetInfo").textContent = n ? "Korrelasjon mellom stemmelikhet og ordlikhet: r = " + tall(cov / Math.sqrt(vx * vy)) + " (n = " + n + " partipar i " + T.filter(function (x) { return x.par && x.par.length; }).filter(function (x, i, a) { return a.findIndex(function (y) { return y.sak_id === x.sak_id; }) === i; }).length + " saker)." : "";
    var ulik = par.filter(function (o) { return o.p.stemmeenighet >= .9; }).sort(function (a, b) { return a.p.tekstlikhet - b.p.tekstlikhet; }).slice(0, 10);
    $("ulikTab").innerHTML = '<table><thead><tr><th>Par</th><th>Sak</th><th class="num">Stemte likt</th><th class="num">Ordlikhet</th></tr></thead><tbody>' + ulik.map(function (o) { return "<tr><td>" + NAVN[o.p.p] + " og " + NAVN[o.p.q] + "</td><td>" + esc(o.x.sakstittel) + " <span class='faint small'>" + esc(o.x.periode) + '</span></td><td class="num">' + pst(o.p.stemmeenighet) + '</td><td class="num">' + tall(o.p.tekstlikhet) + "</td></tr>"; }).join("") + "</tbody></table>";
  })();

  /* ---------- 4 nyhetsbildet ---------- */
  var EP = D.endringspunkter, EPN = { andel_d1: "PC1s andel av variansen", r_d1_blokk: "PC1 som blokkakse", r_d1_regjering: "PC1 som regjeringsakse", blokkgrad: "Blokkgrad i voteringene" };
  $("endring").innerHTML = '<table><thead><tr><th>Serie</th><th>Brudd ved vindu som slutter</th><th class="num">Før</th><th class="num">Etter</th><th class="num">Forklart</th></tr></thead><tbody>' +
    Object.keys(EP).map(function (k) { return EP[k].slice(0, 3).map(function (p) { var w = V[p.indeks]; return "<tr><td>" + EPN[k] + "</td><td>" + (w ? esc(w.til) : esc(p.tid)) + '</td><td class="num">' + tall(p.før, 2) + '</td><td class="num">' + tall(p.etter, 2) + '</td><td class="num">' + pst(p.andel_forklart) + "</td></tr>"; }).join(""); }).join("") + "</tbody></table>" +
    utv("Binær segmentering av 12-månedersvinduene (steg én måned). Datoen er slutten av det første vinduet i det nye nivået. Vinduet dekker de tolv månedene før, så skiftet ligger i det året. «Forklart» er andelen av seriens totale variasjon som bruddet fjerner.");
  $("tidslinje").innerHTML = H_.map(function (h) { return '<li><span class="dato">' + esc(h.dato) + "</span> " + esc(h.tittel) + ' <a class="small" href="' + esc(h.url) + '" target="_blank" rel="noopener">' + esc(h.kilde) + "</a></li>"; }).join("");

  /* ---------- 5 partiene ---------- */
  var eP = $("eP"), eQ = $("eQ");
  opts(eP, PARTIER, PARTIER.map(function (p) { return NAVN[p]; }), "A"); opts(eQ, PARTIER, PARTIER.map(function (p) { return NAVN[p]; }), "H");
  var EN = D.enighet;
  function enighet() {
    var valgt = [[eP.value, eQ.value]].concat(Array.prototype.map.call(document.querySelectorAll(".epar:checked"), function (c) { return c.value.split("-"); }));
    var ser = valgt.map(function (pq, i) {
      var p = pq[0], q = pq[1], a = PARTIER.indexOf(p) < PARTIER.indexOf(q) ? [p, q] : [q, p];
      var d = EN.filter(function (r) { return (r.p === a[0] && r.q === a[1]) || (r.p === a[1] && r.q === a[0]); });
      return { n: NAVN[p] + " og " + NAVN[q], c: i === 0 ? "var(--ink)" : F[q], w: i === 0 ? 2.6 : 1.6, p: d.map(function (r) { return [+dt(r.fra) + 182 * 864e5, r.enighet, r.fra + " – " + r.til + ", n = " + r.n]; }) };
    });
    linje($("enighet"), ser, { pst: true, y0: 0, y1: 1, hendelser: H_, leg: $("enighetLeg") });
  }
  [eP, eQ].forEach(function (e) { e.addEventListener("change", enighet); });
  Array.prototype.forEach.call(document.querySelectorAll(".epar"), function (c) { c.addEventListener("change", enighet); }); enighet();
  // Procrustes-baner
  var PR = D.procrustes, prSel = $("prAkse");
  function baner() {
    var k = prSel.value;
    linje($("baner"), PARTIER.map(function (p) { return { n: NAVN[p], c: F[p], p: PR.filter(function (r) { return r.parti_id === p; }).map(function (r) { return [+dt(r.fra) + 182 * 864e5, r[k], r.fra + " – " + r.til]; }) }; }), { hendelser: H_, leg: $("banerLeg") });
  }
  prSel.addEventListener("change", baner); baner();
  // samhold
  var S = D.samhold, ses = Array.from(new Set(S.map(function (r) { return r.sesjon; }))).sort();
  linje($("samhold"), PARTIER.map(function (p) { return { n: NAVN[p], c: F[p], w: 1.6, p: ses.map(function (s) { var r = S.filter(function (x) { return x.sesjon === s && x.parti_id === p; })[0]; return [+new Date(+s.slice(0, 4), 9, 1) + 182 * 864e5, r && r.voteringer >= 30 ? r.rice : null, s]; }) }; }), { y0: .9, y1: 1, W: 480, h: 320, aarSteg: 3, hendelser: H_, leg: $("samholdLeg") });
  // spredning per periode
  $("spredning").innerHTML = '<table><thead><tr><th>Parti</th>' + PER.map(function (p) { return '<th class="num">' + p + "</th>"; }).join("") + "</tr></thead><tbody>" + PARTIER.map(function (p) { return "<tr><td>" + NAVN[p] + "</td>" + PER.map(function (per) { var r = D.partier.filter(function (x) { return x.periode === per && x.parti_id === p; })[0]; return '<td class="num">' + (r && r.n >= 3 ? tall(r.spredning) : "–") + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>" + utv("Gjennomsnittlig avstand fra representantene til partiets snitt i PC1–PC2-planet. Skalaen er relativ innen perioden. Partier med færre enn tre representanter er utelatt.");
  // avvikere
  var aP = $("aPer"); opts(aP, PER, null, PER[PER.length - 1]);
  function avv() { $("avvik").innerHTML = '<table><thead><tr><th>Representant</th><th>Parti</th><th class="num">PC1</th><th class="num">PC2</th><th class="num">Avstand</th><th class="num">z</th></tr></thead><tbody>' + D.avvikere.filter(function (r) { return r.periode === aP.value; }).map(function (r) { return '<tr><td><a href="https://www.stortinget.no/no/Representanter-og-komiteer/Representantene/Representant/?perid=' + esc(r.representant_id) + '" target="_blank" rel="noopener">' + esc(r.navn) + "</a></td><td>" + (NAVN[r.parti_id] || esc(r.parti_id)) + '</td><td class="num">' + tall(r.d1) + '</td><td class="num">' + tall(r.d2) + '</td><td class="num">' + tall(r.avstand) + '</td><td class="num">' + tall(r.z, 1) + "</td></tr>"; }).join("") + "</tbody></table>"; }
  aP.addEventListener("change", avv); avv();
  // klynger
  var grp = function (g) { return g.map(function (gr) { return '<span class="gruppe">' + gr.map(function (x) { return '<span class="tag" style="border-color:' + F[x] + '">' + (NAVN[x] || x) + "</span>"; }).join("") + "</span>"; }).join(' <span class="faint">|</span> '); };
  $("klynger").innerHTML = '<table><thead><tr><th>Periode</th><th>To grupper</th><th>Tre grupper</th></tr></thead><tbody>' + PER.map(function (p) { var k = D.klynger[p]; return k ? "<tr><td>" + p + "</td><td>" + grp(k.grupper2) + "</td><td>" + grp(k.grupper3) + "</td></tr>" : ""; }).join("") + "</tbody></table>" + utv("Hierarkisk gruppering med gjennomsnittlig kobling på avstanden 1 − andel like partilinjer, kuttet ved to og tre grupper. Fram til 2021 er de to gruppene blokkene. Fra 2021 står Rødt, SV og MDG mot resten.");

  /* ---------- 6 robusthet ---------- */
  var RB = D.robusthet, spes = Array.from(new Set(RB.map(function (r) { return r.spesifikasjon; })));
  var hoved = spes.filter(function (s) { return s.indexOf("uten sesjon") !== 0; }), jack = spes.filter(function (s) { return s.indexOf("uten sesjon") === 0; });
  $("robust").innerHTML = '<table><thead><tr><th>Spesifikasjon</th>' + PER.map(function (p) { return '<th class="num">' + p + "</th>"; }).join("") + "</tr></thead><tbody>" + hoved.map(function (s) { return "<tr><td>" + esc(s) + "</td>" + PER.map(function (p) { var r = RB.filter(function (x) { return x.spesifikasjon === s && x.periode === p; })[0]; return '<td class="num">' + (r ? pst(r.andel_d1) + '<div class="faint small">r = ' + tall(r.r_partier_d1) + " / " + tall(r.r_partier_d2) + "</div>" : "–") + "</td>"; }).join("") + "</tr>"; }).join("") +
    "<tr><td>Jackknife: én sesjon utelatt (spenn)</td>" + PER.map(function (p) { var r = RB.filter(function (x) { return jack.indexOf(x.spesifikasjon) >= 0 && x.periode === p; }); if (!r.length) return '<td class="num">–</td>'; var a = r.map(function (x) { return x.andel_d1; }), q = r.map(function (x) { return x.r_partier_d1; }); return '<td class="num">' + pst(Math.min.apply(null, a)) + "–" + pst(Math.max.apply(null, a)) + '<div class="faint small">r ≥ ' + tall(Math.min.apply(null, q)) + "</div></td>"; }).join("") + "</tr></tbody></table>" +
    utv("Hovedtallet er PC1s andel av variansen. Under står korrelasjonen mellom partienes posisjon i varianten og i basisanalysen, på PC1 og PC2. Nær 1 betyr samme rekkefølge og avstand mellom partiene.");
})();
