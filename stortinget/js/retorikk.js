/* Prosjektsiden «Politisk retorikk vs. faktisk handling». Leser bare window.RETORIKK
   (generert av nettside/lag_retorikkdata.py). Ingen kall til Claude eller Stortinget. */
(function () {
  var D = window.RETORIKK || { status: "ikke_kjort" };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var pst = function (x, d) { return x == null ? "–" : (x * 100).toFixed(d || 0).replace(".", ",") + " %"; };
  var tall = function (x, d) { return x == null ? "–" : Number(x).toFixed(d == null ? 2 : d).replace(".", ","); };
  var int = function (x) { return x == null ? "–" : String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0"); };
  var UTF = ["samsvar", "avvik", "uavklart", "fravær", "ingen_individuell_stemme"];
  var UNAVN = { samsvar: "Samsvar", avvik: "Avvik", uavklart: "Uavklart", "fravær": "Ikke til stede", ingen_individuell_stemme: "Ingen individuell stemme" };
  var SNAVN = { "støtter": "støtter", motsetter_seg: "motsetter seg", "betinget_støtte": "betinget støtte", "nøytral": "nøytral", uklart: "uklart", motstridende: "motstridende" };
  var utv = function (t) { return '<p class="utv">Utvalg: ' + t + "</p>"; };
  var tom = function (t) { return '<div class="empty">' + (t || "Resultatene er ikke tilgjengelige ennå. Analysen er ikke kjørt.") + "</div>"; };
  function hbar(navn, v, maks, tekst, gov, ki) {
    var w = maks ? Math.max(0, Math.min(100, 100 * v / maks)) : 0, k = "";
    if (ki && ki[0] != null) k = '<b style="left:' + (100 * ki[0] / maks).toFixed(1) + "%;width:" + (100 * (ki[1] - ki[0]) / maks).toFixed(1) + '%"></b>';
    return '<div class="hbar"><span>' + esc(navn) + '</span><span class="track"><i class="' + (gov ? "gov" : "") + '" style="width:' + w.toFixed(1) + '%"></i>' + k + '</span><span class="v">' + tekst + "</span></div>";
  }
  function stack(r) {
    var n = UTF.reduce(function (s, k) { return s + (r[k] || 0); }, 0);
    if (!n) return "";
    return '<div class="stack" role="img" aria-label="Fordeling av utfall">' + UTF.map(function (k) {
      return r[k] ? '<i class="u-' + k + '" style="width:' + (100 * r[k] / n).toFixed(2) + '%" title="' + UNAVN[k] + ": " + r[k] + '"></i>' : "";
    }).join("") + "</div>";
  }
  var key = '<div class="key">' + UTF.map(function (k) { return '<span><i class="u-' + k + '"></i>' + UNAVN[k] + "</span>"; }).join("") + "</div>";

  // ---- uten resultater ---------------------------------------------------
  if (D.status !== "ferdig") {
    $("status").innerHTML = '<div class="callout warn"><b>Resultatene er ikke klare ennå.</b> Pipelinen er bygget og testet, men analysen er ikke kjørt på ekte data. Siden viser ingen tall før de er beregnet fra Stortingets data. Metoden er beskrevet nederst.</div>';
    $("nokkel").innerHTML = ["Analyserte taler", "Representanter", "Partier", "Saker", "Voteringer med standpunkt", "Konsistensgrad"].map(function (l) {
      return '<div class="card stat"><div class="num muted">–</div><div class="lbl">' + l + '</div><div class="small faint" style="margin-top:6px">ikke tilgjengelig ennå</div></div>';
    }).join("");
    ["hoved", "partier", "regjering", "sentiment", "argumenter", "styrke", "loefter", "repr", "taler", "kvalitet"].forEach(function (id) { $(id).innerHTML = tom(); });
    return;
  }

  var S = D.sammendrag, A = S.antall, K = S.konsistens, E = D.enheter, T = D.taler, TB = D.tabeller;
  var navn = {}; T.forEach(function (t) { navn[t.p] = t.navn; });

  // ---- status og nøkkeltall -----------------------------------------------
  $("status").innerHTML = '<div class="callout">Pilot: ' + esc(S.sesjon) + (S.mote ? ", møte " + esc(S.mote) : "") + ". Språkanalyse med " + esc(S.modell) + " (prompt " + esc(S.promptversjon) + "). Tallene under er beregnet fra Stortingets data og Claudes kodinger, og skiller mellom observasjoner (stemmer), modellens vurderinger (standpunkter) og statistiske beregninger.</div>";
  var kort = [[int(A.taler), "analyserte taler"], [int(A.representanter), "representanter"], [int(A.partier), "partier"],
    [int(A.saker), "saker"], [int(A.voteringer_med_standpunkt), "voteringer med minst ett standpunkt"],
    [pst(K.konsistens, 1), "konsistensgrad (samsvar / (samsvar + avvik))", "95 % KI " + pst(K.ki_klynge_lav != null ? K.ki_klynge_lav : K.ki_lav, 1) + "–" + pst(K.ki_klynge_lav != null ? K.ki_klynge_høy : K.ki_høy, 1) + " · n = " + int((K.samsvar || 0) + (K.avvik || 0))]];
  $("nokkel").innerHTML = kort.map(function (k) { return '<div class="card stat"><div class="num">' + k[0] + '</div><div class="lbl">' + k[1] + "</div>" + (k[2] ? '<div class="small muted" style="margin-top:6px">' + k[2] + "</div>" : "") + "</div>"; }).join("");

  // ---- hovedvisualisering --------------------------------------------------
  var kryss = {}, stemmer = ["for", "mot", "ikke_til_stede", "annet"];
  E.forEach(function (e) {
    var s = stemmer.indexOf(e.stemme) >= 0 ? e.stemme : "annet";
    kryss[e.standpunkt] = kryss[e.standpunkt] || {}; kryss[e.standpunkt][s] = (kryss[e.standpunkt][s] || 0) + 1;
  });
  var rader = Object.keys(SNAVN).filter(function (k) { return kryss[k]; });
  var pl = S.partilinje || {};
  $("hoved").innerHTML = stack(K) + key +
    '<div class="grid g2" style="margin-top:12px"><div class="card"><h3>Uttrykt standpunkt mot faktisk stemme</h3><div class="tblwrap"><table><thead><tr><th>Standpunkt i talen</th><th class="num">Stemte for</th><th class="num">Stemte mot</th><th class="num">Ikke til stede</th><th class="num">Ingen ind. stemme</th></tr></thead><tbody>' +
    rader.map(function (k) { var r = kryss[k]; return "<tr><td>" + SNAVN[k] + '</td><td class="num">' + (r["for"] || 0) + '</td><td class="num">' + (r.mot || 0) + '</td><td class="num">' + (r.ikke_til_stede || 0) + '</td><td class="num">' + (r.annet || 0) + "</td></tr>"; }).join("") +
    "</tbody></table></div>" + utv(int(E.length) + " par av representant og votering") + "</div>" +
    '<div class="card"><h3>Hva tallene betyr</h3><table><tbody>' +
    UTF.map(function (k) { return "<tr><td>" + UNAVN[k] + '</td><td class="num">' + int(K[k]) + "</td></tr>"; }).join("") +
    '</tbody></table><p class="small muted">Til sammenligning stemte ' + pst(pl.andel_stemme_lik_partilinje, 1) + " av de avgitte stemmene i disse parene likt med partilinjen. " + esc(pl.merknad || "") + "</p></div></div>";

  // ---- partier ---------------------------------------------------------------
  var sen = {}; T.forEach(function (t) { if (t.score == null || !t.parti) return; sen[t.parti] = sen[t.parti] || [0, 0]; sen[t.parti][0] += t.score; sen[t.parti][1]++; });
  var par = (TB.parti || []).slice().sort(function (a, b) { return (b.konsistens == null ? -1 : b.konsistens) - (a.konsistens == null ? -1 : a.konsistens); });
  $("partier").innerHTML = par.length ? par.map(function (r) {
    var n = r.samsvar + r.avvik;
    return hbar(r.parti, r.konsistens || 0, 1, n ? pst(r.konsistens) : "–", false, [r.ki_lav, r.ki_høy]);
  }).join("") + '<div class="tblwrap"><table><thead><tr><th>Parti</th><th class="num">Samsvar</th><th class="num">Avvik</th><th class="num">Uavklart</th><th class="num">Fravær</th><th class="num">95 % KI</th><th class="num">Snitt sentiment</th><th class="num">Repr.</th></tr></thead><tbody>' +
    par.map(function (r) { var s = sen[r.parti]; return "<tr><td>" + esc(r.parti) + '</td><td class="num">' + r.samsvar + '</td><td class="num">' + r.avvik + '</td><td class="num">' + r.uavklart + '</td><td class="num">' + r["fravær"] + '</td><td class="num">' + pst(r.ki_lav) + "–" + pst(r.ki_høy) + '</td><td class="num">' + (s ? tall(s[0] / s[1]) : "–") + '</td><td class="num">' + r.n_representanter + "</td></tr>"; }).join("") +
    "</tbody></table></div>" + utv("Søylen viser konsistensgraden, den tynne streken Wilson-intervallet (95 %). Små partier har få observasjoner.") : tom("Ingen partier med standpunkter.");

  // ---- regjering -------------------------------------------------------------
  var rg = TB.regjering || [];
  $("regjering").innerHTML = rg.length ? rg.map(function (r) { var gov = String(r.regjeringsparti) === "true" || r.regjeringsparti === true; return hbar(gov ? "Regjeringsparti" : "Opposisjon", r.konsistens || 0, 1, pst(r.konsistens), gov, [r.ki_lav, r.ki_høy]) + '<p class="utv" style="margin-left:160px">' + r.samsvar + " samsvar, " + r.avvik + " avvik, " + r.n_representanter + " representanter</p>"; }).join("") : tom();

  // ---- sentiment ---------------------------------------------------------------
  var sp = Object.keys(sen).map(function (p) { return [p, sen[p][0] / sen[p][1], sen[p][1]]; }).sort(function (a, b) { return b[1] - a[1]; });
  var datoer = {}; T.forEach(function (t) { if (t.score != null) { datoer[t.dato] = datoer[t.dato] || [0, 0]; datoer[t.dato][0] += t.score; datoer[t.dato][1]++; } });
  var nd = Object.keys(datoer).length;
  var sms = S.sentiment_mot_standpunkt || [];
  $("sentiment").innerHTML = '<div class="grid g2"><div class="card"><h3>Gjennomsnittlig sentiment per parti</h3>' +
    sp.map(function (r) { return '<div class="hbar"><span>' + esc(r[0]) + ' <span class="faint small">n=' + r[2] + '</span></span><span class="track mid"><b class="sen" style="left:' + (50 + Math.min(0, r[1]) * 50).toFixed(1) + "%;width:" + (Math.abs(r[1]) * 50).toFixed(1) + "%;background:" + (r[1] >= 0 ? "var(--ok)" : "var(--bad)") + '"></b></span><span class="v">' + tall(r[1]) + "</span></div>"; }).join("") +
    utv("Skala −1 til 1, midten er 0. " + int(T.length) + " taler.") + '</div><div class="card"><h3>Sentiment etter standpunkt</h3><table><thead><tr><th>Standpunkt</th><th class="num">n</th><th class="num">Snitt</th></tr></thead><tbody>' +
    sms.map(function (r) { return "<tr><td>" + (SNAVN[r.standpunkt] || esc(r.standpunkt)) + '</td><td class="num">' + r.n + '</td><td class="num">' + tall(r.snitt_sentiment) + "</td></tr>"; }).join("") +
    '</tbody></table><p class="small muted">' + (nd < 2 ? "Utvalget har bare én møtedato, så en tidsserie kan ikke lages ennå." : "Utvikling over tid: " + Object.keys(datoer).sort().map(function (d) { return d + ": " + tall(datoer[d][0] / datoer[d][1]); }).join(" · ")) + "</p></div></div>";

  // ---- argumenter (heatmap parti × kategori) -------------------------------------
  var arg = {}, kat = {}, ptal = {};
  T.forEach(function (t) { if (!t.parti) return; ptal[t.parti] = (ptal[t.parti] || 0) + 1; var sett = {}; t.arg.forEach(function (a) { sett[a] = 1; }); Object.keys(sett).forEach(function (a) { kat[a] = (kat[a] || 0) + 1; arg[t.parti] = arg[t.parti] || {}; arg[t.parti][a] = (arg[t.parti][a] || 0) + 1; }); });
  var kats = Object.keys(kat).sort(function (a, b) { return kat[b] - kat[a]; }), ps = Object.keys(ptal).sort();
  $("argumenter").innerHTML = kats.length ? '<div class="tblwrap"><table class="heat"><thead><tr><th></th>' + kats.map(function (k) { return "<th>" + esc(k.replace(/_/g, " ")) + "</th>"; }).join("") + "</tr></thead><tbody>" +
    ps.map(function (p) { return "<tr><th>" + esc(p) + "</th>" + kats.map(function (k) { var a = ((arg[p] || {})[k] || 0) / ptal[p]; return '<td style="background:color-mix(in srgb,var(--accent) ' + Math.round(a * 85) + '%,transparent);color:' + (a > .5 ? "#fff" : "inherit") + '">' + Math.round(a * 100) + "</td>"; }).join("") + "</tr>"; }).join("") +
    "</tbody></table></div>" + utv("Andel av partiets taler (%) der Claude fant minst ett argument i kategorien. " + int(T.length) + " taler.") : tom("Ingen argumenter registrert.");

  // ---- styrke -------------------------------------------------------------------
  var bins = [[0, .4], [.4, .7], [.7, 1.01]].map(function (b) { var d = E.filter(function (e) { return (e.utfall === "samsvar" || e.utfall === "avvik") && e.styrke >= b[0] && e.styrke < b[1]; }); var k = d.filter(function (e) { return e.utfall === "samsvar"; }).length; return [b, k, d.length]; });
  var R = S.regresjon || {};
  $("styrke").innerHTML = '<div class="card">' + bins.map(function (b) { return hbar("Styrke " + tall(b[0][0], 1) + "–" + tall(Math.min(1, b[0][1]), 1), b[2] ? b[1] / b[2] : 0, 1, b[2] ? pst(b[1] / b[2]) + ' <span class="faint">n=' + b[2] + "</span>" : "–"); }).join("") +
    '<p class="small muted">' + (R.estimert ? "Logistisk regresjon (n = " + R.n + ", " + R.n_avvik + " avvik): retorisk styrke " + tall(R.koeffisienter.retorisk_styrke.estimat) + " (95 % KI " + tall(R.koeffisienter.retorisk_styrke.ki_lav) + " til " + tall(R.koeffisienter.retorisk_styrke.ki_høy) + "), regjeringsparti " + tall(R.koeffisienter.regjeringsparti.estimat) + " (" + tall(R.koeffisienter.regjeringsparti.ki_lav) + " til " + tall(R.koeffisienter.regjeringsparti.ki_høy) + "). " + esc(R.merknad) : "Regresjon ikke estimert: " + esc(R.grunn || "") + " (n = " + int(R.n) + ", avvik = " + int(R.n_avvik) + ").") + "</p></div>";

  // ---- løfter ----------------------------------------------------------------------
  var LT = { "konkret_løfte": "Konkrete løfter", generell_ambisjon: "Generelle ambisjoner", kritikk_av_andre: "Kritikk av andres politikk", hypotetisk: "Hypotetiske utsagn" };
  var lt = {}, konkrete = [];
  var stemmeAv = {}; E.forEach(function (e) { stemmeAv[e.person_id + "|" + e.votering_id] = e; });
  T.forEach(function (t) { t.loefter.forEach(function (l) { lt[l.type] = (lt[l.type] || 0) + 1; if (l.type === "konkret_løfte") konkrete.push([t, l]); }); });
  $("loefter").innerHTML = '<div class="grid g4">' + Object.keys(LT).map(function (k) { return '<div class="card stat"><div class="num">' + int(lt[k] || 0) + '</div><div class="lbl">' + LT[k] + "</div></div>"; }).join("") + "</div>" +
    (konkrete.length ? "<h3>Konkrete løfter knyttet til en votering</h3>" + (konkrete.filter(function (x) { return x[1].v; }).map(function (x) { var e = stemmeAv[x[0].p + "|" + x[1].v]; return '<div class="tale"><b>' + esc(x[0].navn) + "</b> (" + esc(x[0].parti) + "): <q>" + esc(x[1].sitat) + "</q> " + (x[1].ok ? "" : '<span class="badge b-avvik">sitat ikke ordrett</span>') + '<div class="small muted">Votering ' + x[1].v + (e ? ": stemte " + esc(String(e.stemme).replace(/_/g, " ")) + ' <span class="badge b-' + e.utfall + '">' + UNAVN[e.utfall] + "</span>" : ": ingen kobling til stemme") + "</div></div>"; }).join("") || tom("Ingen av de konkrete løftene kunne knyttes til en bestemt votering.")) : "") +
    utv("Claude skiller mellom fire typer utsagn. Et løfte kan sammenlignes med stemmegivning bare når det gjelder noe det ble stemt over i samme sak.");

  // ---- representanter --------------------------------------------------------------------
  var reps = (TB.representant || []).slice().sort(function (a, b) { return (navn[a.person_id] || "").localeCompare(navn[b.person_id] || ""); });
  $("repr").innerHTML = '<div class="tools"><select id="rsel" aria-label="Velg representant"><option value="">Velg representant …</option>' + reps.map(function (r) { return '<option value="' + esc(r.person_id) + '">' + esc(navn[r.person_id] || r.person_id) + " (" + esc(r.parti) + ")</option>"; }).join("") +
    '</select><label class="small"><input type="checkbox" id="ravvik"> bare representanter med avvik</label></div><div id="rut"></div>' + utv(reps.length + " representanter med minst ett standpunkt");
  function visRep() {
    var p = $("rsel").value; if (!p) { $("rut").innerHTML = ""; return; }
    var en = E.filter(function (e) { return e.person_id === p; });
    var tl = T.filter(function (t) { return t.p === p; });
    $("rut").innerHTML = '<div class="card"><h3>' + esc(navn[p] || p) + '</h3><div class="tblwrap"><table><thead><tr><th>Votering</th><th>Uttrykt standpunkt</th><th>Stemte</th><th>Utfall</th><th>Sitat</th></tr></thead><tbody>' +
      en.map(function (e) { return "<tr><td>" + esc(e.tema) + '<div class="faint small">' + e.votering_id + "</div></td><td>" + (SNAVN[e.standpunkt] || esc(e.standpunkt)) + ' <span class="faint small">styrke ' + tall(e.styrke, 1) + "</span></td><td>" + esc(String(e.stemme).replace(/_/g, " ")) + '</td><td><span class="badge b-' + e.utfall + '">' + UNAVN[e.utfall] + "</span></td><td><q>" + esc(e.sitat) + "</q></td></tr>"; }).join("") +
      '</tbody></table></div><p class="small muted">' + tl.length + " innlegg: " + tl.map(function (t) { return '<a href="' + esc(t.ref) + '" target="_blank" rel="noopener">' + esc(t.type) + " " + esc(t.id.split("#")[1]) + "</a>"; }).join(" · ") + "</p></div>";
  }
  $("rsel").addEventListener("change", visRep);
  $("ravvik").addEventListener("change", function () {
    var bare = this.checked;
    Array.prototype.forEach.call($("rsel").options, function (o) { if (!o.value) return; var r = reps.find(function (x) { return x.person_id === o.value; }); o.hidden = bare && !(r && r.avvik > 0); });
  });

  // ---- taler --------------------------------------------------------------------------------
  var partier = Array.from(new Set(T.map(function (t) { return t.parti || t.rolle; }))).sort();
  $("taler").innerHTML = '<div class="tools"><input type="text" id="tsok" placeholder="Søk i navn eller sitat" aria-label="Søk"><select id="tparti" aria-label="Parti"><option value="">Alle partier</option>' + partier.map(function (p) { return "<option>" + esc(p) + "</option>"; }).join("") +
    '</select><select id="tst" aria-label="Standpunkt"><option value="">Alle</option><option value="med">Med standpunkt</option><option value="uten">Uten standpunkt</option><option value="feil">Sitat ikke ordrett</option></select></div><p class="small muted" id="tcnt"></p><div id="tliste"></div>';
  function visTaler() {
    var q = $("tsok").value.toLowerCase(), pa = $("tparti").value, st = $("tst").value;
    var d = T.filter(function (t) {
      if (pa && (t.parti || t.rolle) !== pa) return false;
      if (st === "med" && !t.sp.length) return false;
      if (st === "uten" && t.sp.length) return false;
      if (st === "feil" && !t.sp.some(function (s) { return !s.ok; })) return false;
      return !q || (t.navn + " " + t.sp.map(function (s) { return s.sitat; }).join(" ")).toLowerCase().indexOf(q) >= 0;
    });
    $("tcnt").textContent = d.length + " av " + T.length + " taler";
    $("tliste").innerHTML = d.slice(0, 80).map(function (t) {
      return '<details class="tale"><summary>' + esc(t.navn) + " (" + esc(t.parti || t.rolle) + ") · " + esc(t.type) + " · sentiment " + tall(t.score) + " · " + t.sp.length + " standpunkt" + (t.sp.length === 1 ? "" : "er") + '</summary><div class="inner">' +
        (t.sp.length ? t.sp.map(function (s) { return "<p><b>Votering " + s.v + ":</b> " + (SNAVN[s.st] || esc(s.st)) + " · styrke " + tall(s.styrke, 1) + " · konfidens " + tall(s.konf, 1) + (s.ok ? "" : ' <span class="badge b-avvik">sitat ikke ordrett</span>') + (s.gyldig === false ? ' <span class="badge b-avvik">ukjent votering</span>' : "") + "<br><q>" + esc(s.sitat) + '</q><br><span class="small muted">' + esc(s.grunn) + "</span></p>"; }).join("") : '<p class="muted">Claude fant ikke noe standpunkt til en bestemt votering.</p>') +
        (t.arg.length ? '<p class="small">Argumenter: ' + t.arg.map(function (a) { return '<span class="tag">' + esc(a.replace(/_/g, " ")) + "</span>"; }).join("") + "</p>" : "") +
        (t.merknad ? '<p class="small muted">Merknad fra modellen: ' + esc(t.merknad) + "</p>" : "") +
        '<p class="small"><a href="' + esc(t.ref) + '" target="_blank" rel="noopener">Åpne referatet hos Stortinget</a> · ID ' + esc(t.id) + "</p></div></details>";
    }).join("") + (d.length > 80 ? '<p class="small muted">Viser de 80 første. Bruk søket for å finne flere.</p>' : "");
  }
  ["tsok", "tparti", "tst"].forEach(function (id) { $(id).addEventListener("input", visTaler); });
  visTaler();

  // ---- kvalitet -----------------------------------------------------------------------------
  var M = S.manuell_koding || {}, F = S["følsomhet"] || {};
  var fr = function (n, r) { return "<tr><td>" + n + '</td><td class="num">' + pst(r && r.konsistens, 1) + '</td><td class="num">' + int(r ? r.samsvar + r.avvik : null) + "</td></tr>"; };
  $("kvalitet").innerHTML = '<div class="grid g2"><div class="card"><h3>Følsomhetsanalyse</h3><table><thead><tr><th>Variant</th><th class="num">Konsistens</th><th class="num">n</th></tr></thead><tbody>' +
    fr("Hovedmål (bare ordrette sitater)", K) + fr("Betinget støtte regnet som støtte", F.betinget_som_støtte) + fr("Bare konfidens ≥ 0,7", F.bare_konfidens_minst_0_7) + fr("Med sitater som ikke er ordrette", F.med_ikke_ordrette_sitater) +
    '</tbody></table><p class="small muted">' + int(A.standpunkter_forkastet_sitat) + " standpunkter ble forkastet fordi sitatet ikke stod ordrett i talen. Kostnad for språkanalysen: " + tall(A.kostnad_usd) + ' USD.</p></div><div class="card"><h3>Mot manuell koding</h3>' +
    (M.tilgjengelig ? "<p>" + M.n + " innlegg kodet begge veier. Enighet " + pst(M.prosentvis_enighet) + ", Cohens kappa " + tall(M.cohens_kappa) + '.</p><p class="small muted">' + esc(M.merknad) + "</p>" : '<p class="muted">' + esc(M.grunn || "Ikke tilgjengelig.") + "</p>") + "</div></div>";
})();
