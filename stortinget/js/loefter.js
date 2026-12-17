/* Valgløfter mot stemmer: utfall per parti, partienes egne budsjetter og filtrerbar tabell. */
{
const L = window.LOEFTER, PR = window.PROGRAM, RA = window.RAMMER;
const ORDEN = ["A", "SV", "Sp", "R", "MDG", "KrF", "V", "H", "FrP"];
const FARGE = { R: "#7d0b14", SV: "#c8236e", MDG: "#5b8c1a", A: "#e4202c", Sp: "#008542", KrF: "#e6b800", V: "#00807a", H: "#1f6fd1", FrP: "#003a78", Vedtatt: "var(--ink)" };
const STATUS = [
  ["ja", "Gjennomslag"],
  ["lenger", "Vedtaket gikk lenger"],
  ["delvis", "Delvis eller på vei"],
  ["nei", "Ikke gjennomslag"]
];
const SNAVN = Object.fromEntries(STATUS);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const kortNavn = p => p === "A" ? "Ap" : p;

/* utfall per parti */
const maks = Math.max(...ORDEN.map(p => L.filter(x => x.p === p).length));
document.getElementById("lbars").innerHTML = ORDEN.map(p => {
  const mine = L.filter(x => x.p === p);
  const seg = STATUS.map(([k, t]) => {
    const n = mine.filter(x => x.s === k).length;
    return n ? `<span class="seg s-${k}" style="width:${(n / maks) * 100}%" title="${esc(PR[p].navn)}: ${n} ${esc(t.toLowerCase())}">${n}</span>` : "";
  }).join("");
  return `<button type="button" class="lrow" data-p="${p}"><span class="lname"><i style="background:${FARGE[p]}"></i>${esc(kortNavn(p))}</span><span class="ltrack">${seg}</span></button>`;
}).join("");
document.getElementById("lkey").innerHTML = STATUS.map(([k, t]) => `<span><i class="s-${k}"></i>${esc(t)}</span>`).join("");

/* partienes egne budsjetter */
const prikker = (felt, tittel, enhet) => {
  const ved = RA.find(r => r.p === "Vedtatt")[felt];
  const verdier = RA.map(r => r[felt]);
  const lo = Math.min(...verdier), hi = Math.max(...verdier), pad = (hi - lo) * .08;
  const x = v => ((v - lo + pad) / (hi - lo + 2 * pad)) * 100;
  const rader = RA.filter(r => r.p !== "Vedtatt").map(r => {
    const d = r[felt] - ved;
    const diff = (d > 0 ? "+" : "−") + Math.abs(d).toFixed(1).replace(".", ",");
    return `<div class="drow"><span class="dname">${esc(kortNavn(r.p))}</span><span class="dtrack"><span class="dref" style="left:${x(ved)}%"></span><span class="dot" style="left:${x(r[felt])}%;background:${FARGE[r.p]}"></span></span><span class="dval">${diff}</span></div>`;
  }).join("");
  return `<div class="dgroup"><b>${esc(tittel)}</b><span class="note">Vedtatt: ${ved.toFixed(1).replace(".", ",")} ${esc(enhet)}. Avvik i mrd. kr.</span>${rader}</div>`;
};
document.getElementById("dots").innerHTML =
  prikker("utenriks", "Utenriks (rammeområde 4)", "mrd. kr") +
  prikker("skatt", "Skatter og avgifter (rammeområde 21)", "mrd. kr");

/* tabell med filtre */
const selP = document.getElementById("lparti"), selS = document.getElementById("lstatus");
selP.innerHTML += ORDEN.map(p => `<option value="${p}">${esc(PR[p].navn)}</option>`).join("");
selS.innerHTML += STATUS.map(([k, t]) => `<option value="${k}">${esc(t)}</option>`).join("");
const tab = document.getElementById("ltab");
const lenke = x => {
  const u = PR[x.p].url, side = x.side ? ` s. ${x.side}` : "";
  const href = x.side && /\.pdf/i.test(u) ? `${u}#page=${x.side}` : u;
  return `<a href="${esc(href)}">Program${esc(side)}</a>`;
};
const tegn = () => {
  const p = selP.value, s = selS.value;
  const rader = L.filter(x => (!p || x.p === p) && (!s || x.s === s))
    .sort((a, b) => ORDEN.indexOf(a.p) - ORDEN.indexOf(b.p));
  document.getElementById("lcnt").textContent = `${rader.length} av ${L.length} løfter`;
  tab.innerHTML = `<thead><tr><th>Parti</th><th>Tema</th><th>Løfte</th><th>Utfall</th><th>Hva skjedde</th><th></th></tr></thead><tbody>` +
    (rader.length ? rader.map(x => `<tr>
      <td data-l="Parti"><div><span class="pp"><i style="background:${FARGE[x.p]}"></i>${esc(kortNavn(x.p))}</span></div></td>
      <td data-l="Tema"><div>${esc(x.tema)}</div></td>
      <td data-l="Løfte"><div>${esc(x.l)} <span class="src">${lenke(x)}</span></div></td>
      <td data-l="Utfall"><div><span class="st s-${x.s}">${esc(SNAVN[x.s])}</span></div></td>
      <td data-l="Hva skjedde"><div>${esc(x.u)}</div></td>
      <td data-l=""><div>${x.v == null ? "" : `<button type="button" class="vbtn" data-v="${x.v}">Se voteringen</button>`}</div></td>
    </tr>`).join("") : `<tr><td colspan="6">Ingen løfter passer filteret.</td></tr>`) + "</tbody>";
};
selP.addEventListener("change", tegn);
selS.addEventListener("change", tegn);
document.getElementById("lbars").addEventListener("click", e => {
  const b = e.target.closest(".lrow"); if (!b) return;
  selP.value = selP.value === b.dataset.p ? "" : b.dataset.p;
  document.querySelectorAll(".lrow").forEach(r => r.setAttribute("aria-pressed", r.dataset.p === selP.value));
  tegn();
});
tab.addEventListener("click", e => {
  const b = e.target.closest(".vbtn"); if (!b) return;
  const knapp = document.querySelector(`.vlist button[data-i="${b.dataset.v}"]`);
  if (knapp) { knapp.click(); document.getElementById("hallfig").scrollIntoView({ behavior: "smooth", block: "center" }); }
});
tegn();
}
