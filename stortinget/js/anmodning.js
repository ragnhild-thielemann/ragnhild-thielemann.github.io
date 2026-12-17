/* Anmodningsvedtak per sesjon, farget etter flertalls- eller mindretallsregjering,
   med regjeringene som et bånd under søylene. */
{
const D = window.ANMODNING;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const snitt = a => Math.round(a.reduce((s, x) => s + x.n, 0) / a.length);
const flertall = D.filter(x => x.f && x.s < "2013"), mindre = D.filter(x => !x.f);
const topp = D.reduce((a, b) => (b.n > a.n ? b : a));
const snittF = snitt(flertall), snittM = snitt(mindre);

document.getElementById("afigs").innerHTML = `
  <div><b>${snittF}</b><span>vedtak i snitt per år under flertallsregjeringen 2009–2013</span></div>
  <div><b>${snittM}</b><span>vedtak i snitt per år under mindretallsregjeringer siden 2013</span></div>
  <div><b>${topp.n}</b><span>vedtak i ${esc(topp.s)}, det høyeste i perioden</span></div>
  <div><b>${D.find(x => x.s === "2018–19").n}</b><span>vedtak i 2018–19, da KrF ga Solberg flertall</span></div>`;

/* regjeringsperioder: slå sammen sesjoner med samme regjering og partisammensetning */
const perioder = [];
D.forEach((x, i) => {
  const navn = `${x.reg} (${x.r.map(p => (p === "A" ? "Ap" : p)).join(", ")})`;
  const siste = perioder[perioder.length - 1];
  if (siste && siste.navn === navn) siste.til = i; else perioder.push({ navn, kort: x.reg, fra: i, til: i, f: x.f });
});

const s = document.getElementById("achart");
const draw = () => {
  const W = s.clientWidth, H = s.clientHeight; if (!W) return;
  const smal = W < 560;
  const m = { l: smal ? 34 : 44, r: 8, t: 22, b: smal ? 78 : 70 };
  const iw = W - m.l - m.r, ih = H - m.t - m.b;
  const bw = iw / D.length, gap = Math.max(2, bw * .22);
  const ymax = 600, y = v => m.t + ih - (v / ymax) * ih;
  let g = "";
  for (const t of [0, 200, 400, 600]) {
    g += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(t)}" y2="${y(t)}" stroke="var(--rule)"/>`;
    g += `<text x="${m.l - 6}" y="${y(t) + 4}" text-anchor="end" class="tick">${t}</text>`;
  }
  D.forEach((x, i) => {
    const bx = m.l + i * bw + gap / 2, w = bw - gap;
    g += `<rect x="${bx}" y="${y(x.n)}" width="${w}" height="${y(0) - y(x.n)}" fill="${x.f ? "var(--maj)" : "var(--acc)"}"><title>${esc(x.s)}: ${x.n} vedtak, ${x.pkt} vedtakspunkter. ${esc(x.reg)}${x.merk ? ". " + esc(x.merk) : ""}</title></rect>`;
    if (!smal || i % 2 === 0 || x === topp) g += `<text x="${bx + w / 2}" y="${y(x.n) - 6}" text-anchor="middle" class="val">${x.n}</text>`;
    if (!smal || i % 2 === 0) g += `<text x="${bx + w / 2}" y="${y(0) + 16}" text-anchor="middle" class="tick">${esc(smal ? x.s.slice(2, 4) : x.s.slice(2))}</text>`;
  });
  /* regjeringsbånd */
  const by = y(0) + 28;
  perioder.forEach(p => {
    const x1 = m.l + p.fra * bw + 1, x2 = m.l + (p.til + 1) * bw - 1;
    g += `<rect x="${x1}" y="${by}" width="${x2 - x1}" height="6" fill="${p.f ? "var(--maj)" : "var(--acc)"}"/>`;
  });
  /* navn på regjeringene under båndet, én etikett per regjering */
  const navn = [];
  perioder.forEach(p => { const n = navn.find(q => q.kort === p.kort); if (n) n.til = p.til; else navn.push({ kort: p.kort, fra: p.fra, til: p.til }); });
  navn.forEach(n => {
    const x1 = m.l + n.fra * bw, x2 = m.l + (n.til + 1) * bw;
    g += `<line x1="${x1 + 1}" x2="${x1 + 1}" y1="${by - 4}" y2="${by + 26}" stroke="var(--mut)"/>`;
    g += `<text x="${x1 + 6}" y="${by + 24}" class="gov">${esc(n.kort)}</text>`;
  });
  s.innerHTML = g;
};
const aRO = new ResizeObserver(draw);
aRO.observe(s);

/* seter bak budsjettforliket for 2027 */
const seter = [
  ["Ap (regjering)", 53, "#e4202c"],
  ["SV", 9, "#c8236e"], ["Sp", 9, "#008542"], ["Rødt", 9, "#7d0b14"], ["MDG", 8, "#5b8c1a"],
  ["Øvrige partier", 81, "var(--empty)"]
];
document.getElementById("seatbar").innerHTML =
  `<div class="sb">${seter.map(([n, v, c]) => `<span style="width:${(v / 169) * 100}%;background:${c}" title="${esc(n)}: ${v} seter"></span>`).join("")}<i class="sb85" style="left:${(85 / 169) * 100}%"></i></div>
   <div class="sblab"><span>Ap alene: 53 seter</span><span>Med SV, Sp, Rødt og MDG: 88 seter</span><span>Flertall: 85</span></div>`;
}
