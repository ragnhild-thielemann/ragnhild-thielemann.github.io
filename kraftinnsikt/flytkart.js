/* Kart og detaljer for forbindelsene. Timeverdier ligger i flyt/ÅÅÅÅ.json som netto eksport i MW. */
(function () {
  'use strict';
  const { $, F, MND, tall, dato, sum, plussDager, ramme, tegn, trykk, vedBredde } = window.KI, B = window.FORBINDELSER, K = window.KART;
  const id = Object.keys(B.forbindelser), S = { m: 'time', dag: '', time: 12, valgt: 'NO2-DE_LU' }, siste = window.KRAFT.siste_dag, forste = '2020-01-01';
  // Endepunkter på kartet. Vekselstrømslinjene går mellom prisområdenes midtpunkt.
  const PUNKT = { 'NO2-DK1': ['krs', 'tjele', -8], 'NO2-NL': ['feda', 'eems', 30], 'NO2-DE_LU': ['tonstad', 'wilster', 17], 'NO2-GB': ['kvilldal', 'blyth', 22], 'NO1-SE3': ['NO1', 'SE3', 0], 'NO3-SE2': ['NO3', 'SE2', 0], 'NO4-SE1': ['NO4', 'SE1', 0], 'NO4-SE2': ['NO4', 'SE2', 30], 'NO4-FI': ['NO4', 'FI', -20] };
  const lager = {};
  const hent = aar => lager[aar] || (lager[aar] = fetch(`flyt/${aar}.json?v=${siste}`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => { j.t0 = Date.parse(j.start); return j; }).catch(e => { delete lager[aar]; throw e; }));

  // Norsk tid uten Intl per time: sommertid går fra kl. 01 UTC siste søndag i mars til siste søndag i oktober
  const sisteSondag = (y, m) => { const d = new Date(Date.UTC(y, m + 1, 0, 1)); d.setUTCDate(d.getUTCDate() - d.getUTCDay()); return +d; };
  const forskyv = ms => { const y = new Date(ms).getUTCFullYear(); return ms >= sisteSondag(y, 2) && ms < sisteSondag(y, 9) ? 72e5 : 36e5; };
  const lokal = ms => new Date(ms + forskyv(ms)).toISOString();
  const start = dag => { const u = Date.parse(dag + 'T00:00:00Z'); return u - forskyv(u - 36e5); };

  function periode() {
    const d = S.dag, y = +d.slice(0, 4), m = +d.slice(5, 7);
    if (S.m === 'aar') return { fra: `${y}-01-01`, til: `${y + 1}-01-01`, navn: String(y) };
    if (S.m === 'maaned') { const n = m === 12 ? [y + 1, 1] : [y, m + 1]; return { fra: d.slice(0, 7) + '-01', til: `${n[0]}-${String(n[1]).padStart(2, '0')}-01`, navn: MND[m - 1] + ' ' + y }; }
    return { fra: d, til: plussDager(d, 1), navn: dato(d) };
  }
  // Grupper for detaljgrafen: timer i et døgn, dager i en måned, måneder i et år
  function grupper(j, k) {
    const p = periode(), a = (start(p.fra) - j.t0) / 36e5, b = Math.min((start(p.til) - j.t0) / 36e5, j.mw[k].length), g = [];
    for (let i = a; i < b; i++) { const l = lokal(j.t0 + i * 36e5), n = S.m === 'aar' ? l.slice(0, 7) : S.m === 'maaned' ? l.slice(0, 10) : l.slice(11, 13) + '-' + i; let s = g[g.length - 1]; if (!s || s.n !== n) g.push(s = { n, l, v: [] }); s.v.push(j.mw[k][i]); }
    return g;
  }
  const gyldig = a => a.filter(x => x != null), snitt = a => a.length ? sum(a) / a.length : null;
  function verdi(j, k) { const g = grupper(j, k); if (S.m === 'time') { const t = g.find(x => +x.l.slice(11, 13) === S.time); return t ? t.v[0] : null; } return snitt(gyldig(g.flatMap(x => x.v))); }

  const retn = v => v == null ? 'mangler' : Math.round(v) === 0 ? 'ingen flyt' : tall(Math.abs(v)) + ' MW ' + (v > 0 ? 'ut' : 'inn');
  function kart(v) {
    const el = $('#kartet'), bredde = el.clientWidth || 600, s = K.B / bredde, fs = 13 * s, smal = bredde < 460;
    const land = ['andre', 'GB', 'DE', 'NL', 'DK', 'FI', 'SE', 'NO'].map(l => `<path class="land ${l === 'NO' ? 'no' : ''}" d="${K.land[l]}"/>`).join('');
    let o = '', t = '';
    id.slice().sort((a, b) => (a === S.valgt) - (b === S.valgt)).forEach(k => {
      const [a, b, bøy] = PUNKT[k], [x1, y1] = K.pkt[a], [x2, y2] = K.pkt[b], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, cx = (x1 + x2) / 2 + nx * bøy * 2, cy = (y1 + y2) / 2 + ny * bøy * 2;
      const mw = v[k], tom = mw == null || Math.round(mw) === 0, w = tom ? 1.5 : 2.5 + Math.abs(mw) / 1700 * 9, farge = tom ? '#7a8f95' : mw > 0 ? F.spot : F.np, q = `M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`;
      const mx = .25 * x1 + .5 * cx + .25 * x2, my = .25 * y1 + .5 * cy + .25 * y2, v0 = Math.atan2(dy, dx) * 180 / Math.PI + (mw < 0 ? 180 : 0), r = Math.max(7, w * 1.35);
      o += `<g class="led${k === S.valgt ? ' valgt' : ''}" data-k="${k}"><path d="${q}" class="treff"/>${k === S.valgt ? `<path d="${q}" fill="none" stroke="#10262c" stroke-width="${w + 5}" stroke-linecap="round"/>` : ''}<path d="${q}" fill="none" stroke="${farge}" stroke-width="${w}" stroke-linecap="round" ${tom ? 'stroke-dasharray="4 5"' : ''}/>${tom ? '' : `<path transform="translate(${mx} ${my}) rotate(${v0})" d="M${-r} ${-r}L${r * 1.1} 0L${-r} ${r}Z" fill="${farge}" stroke="#fff" stroke-width="1.5"/>`}<title>${B.forbindelser[k].navn}: ${retn(mw)}</title></g>`;
    });
    for (const z of ['NO1', 'NO2', 'NO3', 'NO4', 'NO5']) { const [x, y] = K.pkt[z]; t += `<text x="${x}" y="${y + (z === 'NO2' ? -4 : z === 'NO5' ? 0 : -12)}" text-anchor="middle" class="sone" font-size="${fs}">${z}</text>`; }
    if (!smal) for (const [n, [x, y]] of Object.entries({ Storbritannia: [70, 720], Sverige: [505, 450], Finland: [640, 330], Danmark: [330, 672], Nederland: [235, 812], Tyskland: [410, 800] })) t += `<text x="${x}" y="${y}" text-anchor="middle" class="landnavn" font-size="${fs}">${n}</text>`;
    el.innerHTML = `<svg viewBox="0 0 ${K.B} ${K.H}" role="img" aria-label="Kart over kraftflyten. De samme tallene står i listen ved siden av.">${land}${o}${t}</svg>`;
  }
  function liste(v) {
    $('#liste').innerHTML = id.map(k => { const f = B.forbindelser[k], x = v[k], m = f.maks_ntc && f.maks_ntc[x < 0 ? 1 : 0], p = m && x != null ? Math.min(100, Math.abs(x) / m * 100) : 0;
      return `<button type="button" data-k="${k}" aria-pressed="${k === S.valgt}"><span><b>${f.navn}</b><small>${f.land}</small></span><span class="mw">${retn(x)}</span><i class="måler"><i style="width:${p}%;background:${x < 0 ? F.np : F.spot}"></i></i></button>`; }).join('');
  }
  function detalj(j) {
    const k = S.valgt, f = B.forbindelser[k], g = grupper(j, k), alle = gyldig(g.flatMap(x => x.v)), mangler = sum(g.map(x => x.v.length)) - alle.length, p = periode();
    $('#detH').textContent = `${f.navn}, ${p.navn}`;
    $('#detF').textContent = [f.type + ' til ' + f.land, f.eiere && 'Eiere: ' + f.eiere, f.i_drift && 'I drift: ' + f.i_drift[0].toLowerCase() + f.i_drift.slice(1)].filter(Boolean).join('. ') + '.';
    const el = $('#detG');
    if (!alle.length) { $('#detT').innerHTML = ''; el.innerHTML = '<div class="feil">Ingen målt flyt i denne perioden. Forbindelsen var ikke i drift, eller data mangler.</div>'; return; }
    const netto = sum(alle) / 1000, ut = alle.filter(x => x > 0).length / alle.length, boks = (t, v, e) => `<div><span>${t}</span><b>${v}<small>${e}</small></b></div>`, stor = Math.abs(netto) >= 1000;
    $('#detT').innerHTML = boks(netto >= 0 ? 'Netto eksport' : 'Netto import', tall(Math.abs(netto) / (stor ? 1000 : 1), stor ? 2 : 1), stor ? 'TWh' : 'GWh') + boks('Timer med eksport', tall(ut * 100), '%') + boks('Snitt i bruk', tall(snitt(alle.map(Math.abs))), 'MW');
    const v = g.map(x => snitt(gyldig(x.v))), m = f.maks_ntc || [100, 100], R = ramme(el, { hoyde: 300, min: Math.min(-m[1], ...v.map(x => x || 0)) * 1.05, maks: Math.max(m[0], ...v.map(x => x || 0)) * 1.05, enhet: S.m === 'time' || S.m === 'dogn' ? 'MW per time' : S.m === 'maaned' ? 'MW, snitt per døgn' : 'MW, snitt per måned', v: 56 }), w = R.bredde / g.length, x = i => R.v + w * i;
    let o = ''; if (f.maks_ntc) o += [m[0], -m[1]].map(c => `<line x1="${R.v}" x2="${R.B - R.h}" y1="${R.y(c)}" y2="${R.y(c)}" stroke="#4d656b" stroke-width="1.2" stroke-dasharray="5 5"/>`).join('') + `<text x="${R.B - R.h}" y="${R.y(m[0]) + 15}" text-anchor="end">Maksimal handelskapasitet</text>`;
    const merke = q => S.m === 'aar' ? MND[+q.n.slice(5) - 1] : S.m === 'maaned' ? String(+q.n.slice(8)) : q.l.slice(11, 13), hopp = S.m === 'aar' ? (R.B < 560 ? 2 : 1) : S.m === 'maaned' ? (R.B < 560 ? 5 : 2) : (R.B < 560 ? 6 : 3);
    g.forEach((q, i) => { const z = v[i]; if (z != null) o += `<rect x="${(x(i) + w * .1).toFixed(1)}" y="${R.y(Math.max(0, z)).toFixed(1)}" width="${(w * .8).toFixed(1)}" height="${Math.max(.8, Math.abs(R.y(z) - R.y(0))).toFixed(1)}" fill="${z >= 0 ? F.spot : F.np}" ${S.m === 'time' && +q.l.slice(11, 13) !== S.time ? 'opacity=".4"' : ''}/>`; if (i % hopp === 0) o += `<text x="${x(i) + w / 2}" y="${R.hoyde - 8}" text-anchor="middle">${merke(q)}</text>`; });
    tegn(el, R, o, `Kraftflyt på ${f.navn}, ${p.navn}`, g.length, i => x(i) + w / 2, i => `<b>${S.m === 'aar' ? merke(g[i]) : S.m === 'maaned' ? dato(g[i].n) : 'kl. ' + merke(g[i])}</b><br>${retn(v[i])}`);
    if (mangler) el.insertAdjacentHTML('beforeend', `<p class="small muted">${mangler} timer mangler i perioden og er ikke med.</p>`);
  }
  let nr = 0;
  async function vis() {
    const n = ++nr, p = periode();
    $('#kartH').textContent = 'Kraftflyt, ' + p.navn + (S.m === 'time' ? ` kl. ${String(S.time).padStart(2, '0')}–${String(S.time + 1).padStart(2, '0')}` : ''); $('#timeF').hidden = S.m !== 'time'; $('#timeT').textContent = `kl. ${String(S.time).padStart(2, '0')}`; $('#datoI').value = S.dag;
    $('#fram').disabled = p.til > siste; $('#bak').disabled = p.fra <= forste;
    let j; try { j = await hent(S.dag.slice(0, 4)); } catch (e) { if (n === nr) $('#kartet').innerHTML = '<div class="feil">Fikk ikke lastet kraftflyten. Last siden på nytt.</div>'; return; }
    if (n !== nr) return;
    const v = Object.fromEntries(id.map(k => [k, verdi(j, k)])), t = sum(gyldig(Object.values(v)));
    $('#sumT').innerHTML = `Samlet ${S.m === 'time' ? '' : 'i snitt '}<b>${retn(t)}</b>`;
    kart(v); liste(v); detalj(j);
  }
  function flytt(r) {
    if (S.m === 'time' || S.m === 'dogn') S.dag = plussDager(S.dag, r);
    else { let y = +S.dag.slice(0, 4), m = +S.dag.slice(5, 7); if (S.m === 'aar') y += r; else { m += r; if (m < 1) { m = 12; y--; } if (m > 12) { m = 1; y++; } } S.dag = `${y}-${String(m).padStart(2, '0')}-01`; }
    S.dag = S.dag < forste ? forste : S.dag > siste ? siste : S.dag; vis();
  }
  const velg = e => { const b = e.target.closest('[data-k]'); if (!b) return; const fok = b.tagName === 'BUTTON'; S.valgt = b.dataset.k; vis().then(() => { if (fok) $(`#liste [data-k="${S.valgt}"]`).focus({ preventScroll: true }); }); };
  $('#liste').addEventListener('click', velg); $('#kartet').addEventListener('click', velg);
  $('#modus').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.m = b.dataset.m; trykk(e.currentTarget, b); vis(); });
  $('#bak').addEventListener('click', () => flytt(-1)); $('#fram').addEventListener('click', () => flytt(1));
  const dI = $('#datoI'); dI.min = forste; dI.max = siste; dI.addEventListener('change', () => { if (dI.value >= forste && dI.value <= siste) S.dag = dI.value; vis(); });
  $('#timeI').addEventListener('input', e => { S.time = +e.target.value; vis(); });

  // Kapasitetstabell
  const U = B.bruk.grenser;
  $('#kapTab').innerHTML = `<table><thead><tr><th>Forbindelse</th><th>Maks ut</th><th>Maks inn</th><th>Høyest målt ut</th><th>Høyest målt inn</th><th>Snitt i bruk</th><th>Netto</th></tr></thead><tbody>` + id.map(k => { const f = B.forbindelser[k], u = U[k], m = f.maks_ntc; return `<tr><td>${f.navn}</td><td>${m ? tall(m[0]) : '–'}</td><td>${m ? tall(m[1]) : '–'}</td><td>${tall(u.maks_ut)}</td><td>${tall(u.maks_inn)}</td><td>${tall(u.snitt_mw)}</td><td>${tall(u.netto_twh, 1)} TWh</td></tr>`; }).join('') + '</tbody></table>';
  $('#kapNote').textContent = `Kapasitet og flyt i MW. Maks er høyeste handelskapasitet fra 1. januar 2024. Målt flyt gjelder ${dato(B.bruk.fra)} til ${dato(B.bruk.til)}, og de 0,1 % høyeste timene er utelatt. Positiv netto er eksport. Målt flyt kan være høyere enn handelskapasiteten på linjene til Sverige, fordi strøm fordeler seg fysisk i nettet. Tilgjengelig kapasitet er ikke med, siden ENTSO-E bare hadde tallene for NorNed i ukene som ble testet.`;
  S.dag = siste; vis(); vedBredde(vis);
})();
