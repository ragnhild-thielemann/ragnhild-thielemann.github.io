/* Siden om høye strømpriser. Tallene ligger i samfunn.js. */
(function () {
  'use strict';
  const { $, F, tall, sum, ramme, tegn, tipsrad, linje, vedBredde } = window.KI, A = window.SAMFUNN, GRAA = '#7a8f95', SAND = '#d9a441';
  const mrd = x => tall(x / 1000, 1), boks = (t, v, e) => `<div><span>${t}</span><b>${v}<small>${e}</small></b></div>`;
  const fra21 = a => sum(a.slice(1)), G = A.selskap.alle, E = A.selskap.etter, skattedel = fra21(G.skatt) / fra21(G.for), privat = fra21(E.Private) / fra21(G.etter);

  /* Pengestrømmen: hvor blir det av pengene når prisen stiger? */
  const V = A.volum, forbruk = V.prod - V.eksport;
  function strom() {
    const d = +$('#dp').value, m = t => t * d / 100, el = $('#stromG'), B = Math.max(300, el.clientWidth), smal = B < 620, H = smal ? 430 : 400, mx = V.prod, sk = (H - 90) / mx, bw = smal ? 14 : 20;
    const inn = [['Husholdninger', V.hus, F.spot], ['Bedrifter og andre', forbruk - V.hus, '#4c93bd'], ['Kunder i utlandet', V.eksport, GRAA]];
    const eft = V.prod * (1 - skattedel), ut = [['Skatt', V.prod * skattedel, F.st], ['Offentlig eide selskaper', eft * (1 - privat), '#7cc4b8'], ['Private selskaper', eft * privat, F.np]];
    // Tykkelsen følger prisøkningen, slik at figuren vokser når prisen stiger
    const s = .12 + .88 * d / 100, x = [smal ? 92 : 170, B / 2, B - (smal ? 104 : 190)], gap = smal ? 34 : 38, tot = l => sum(l.map(q => q[1])) * sk * s + gap * 2, y0 = l => (H - tot(l)) / 2;
    const ty = smal ? Math.min((H - mx * sk * s) / 2, y0(inn), y0(ut)) : (H - mx * sk * s) / 2;
    let o = '', a = y0(inn), midt = (H - mx * sk * s) / 2, mi = midt;
    const bane = (x1, y1, x2, y2, h, f) => `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}L${x2} ${y2 + h}C${(x1 + x2) / 2} ${y2 + h} ${(x1 + x2) / 2} ${y1 + h} ${x1} ${y1 + h}Z" fill="${f}" opacity=".42"/>`;
    const tekst = (px, py, n, v, anker) => `<text x="${px}" y="${py - 2}" text-anchor="${anker}" style="fill:#10262c;font-weight:600">${tall(v, 1)} mrd.</text>` + n.split('|').map((l, i) => `<text x="${px}" y="${py + 14 + i * 14}" text-anchor="${anker}">${l}</text>`).join('');
    const kort = n => smal ? n.replace(' og andre', '|og andre').replace('Kunder i utlandet', 'Utlandet').replace('Offentlig eide selskaper', 'Offentlig|eide selskaper').replace('Private selskaper', 'Private|selskaper') : n;
    inn.forEach(([n, v, f]) => { const h = v * sk * s; o += bane(x[0], a, x[1], mi, h, f) + `<rect x="${x[0] - bw}" y="${a}" width="${bw}" height="${h}" fill="${f}"/>` + tekst(x[0] - bw - 8, a + h / 2, kort(n), m(v), 'end'); a += h + gap; mi += h; });
    o += `<rect x="${x[1]}" y="${midt}" width="${bw}" height="${mx * sk * s}" fill="#10262c"/><text x="${x[1] + bw / 2}" y="${ty - 26}" text-anchor="middle">Kraftselskapene</text><text x="${x[1] + bw / 2}" y="${ty - 10}" text-anchor="middle" style="fill:#10262c;font-weight:600">${tall(m(mx), 1)} mrd.</text>`;
    let b = y0(ut); mi = midt;
    ut.forEach(([n, v, f]) => { const h = v * sk * s; o += bane(x[1] + bw, mi, x[2], b, h, f) + `<rect x="${x[2]}" y="${b}" width="${bw}" height="${h}" fill="${f}"/>` + tekst(x[2] + bw + 8, b + h / 2, kort(n), m(v), 'start'); b += h + gap; mi += h; });
    el.innerHTML = `<svg viewBox="0 0 ${B} ${H}" role="img" aria-label="Pengestrøm når strømprisen stiger ${d} øre">${o}</svg>`;
    $('#dpT').textContent = d + ' øre/kWh';
    $('#dpS').textContent = `Stiger prisen ${d} øre i et helt år, betaler norske strømkunder ${tall(m(forbruk), 0)} milliarder kroner mer`;
    $('#dpF').textContent = `Husholdningene står for ${tall(m(V.hus), 1)} milliarder før støtte. Kunder i utlandet betaler ${tall(m(V.eksport), 1)} milliarder mer for kraften de får netto fra Norge. Om lag ${tall(skattedel * 100)} % av kraftselskapenes overskudd går til skatt, og det meste av resten havner i selskaper eid av stat og kommune.`;
  }
  $('#dp').addEventListener('input', strom);

  const stolper = (el, rader, enhet, m = Math.max(...rader.map(r => r[1]))) => el.innerHTML = rader.map(([n, v, c]) => `<div><span>${n}</span><i><i style="width:${v / m * 100}%;background:${c || F.spot}"></i></i><b>${enhet(v)}</b></div>`).join('');

  function hus() {
    const H = A.hus, n0 = 11, i = [...Array(H.aar.length - n0).keys()].map(k => k + n0), lag = [['Kraftpris', 'kraft', F.spot], ['Nettleie', 'nett', SAND], ['Avgifter', 'avgift', GRAA]], el = $('#husG'), R = ramme(el, { hoyde: 330, min: 0, maks: 265, enhet: 'øre/kWh, snitt for landet' }), w = R.bredde / i.length, X = k => R.v + w * (k + .5), b = Math.min(64, w * .6);
    let o = ''; i.forEach((q, k) => { let y = 0; lag.forEach(([, s, f]) => { const v = H[s][q]; o += `<rect x="${X(k) - b / 2}" y="${R.y(y + v)}" width="${b}" height="${R.y(y) - R.y(y + v) - 1.5}" fill="${f}"/>`; y += v; }); if (H.stotte[q]) { const e = R.y(y - H.stotte[q]); o += `<line x1="${X(k) - b / 2 - 6}" x2="${X(k) + b / 2 + 6}" y1="${e}" y2="${e}" stroke="#fff" stroke-width="6"/><line x1="${X(k) - b / 2 - 6}" x2="${X(k) + b / 2 + 6}" y1="${e}" y2="${e}" stroke="#10262c" stroke-width="3"/>`; } o += `<text x="${X(k)}" y="${R.y(y) - 7}" text-anchor="middle" style="fill:#10262c">${tall(y)}</text><text x="${X(k)}" y="${R.hoyde - 8}" text-anchor="middle">${H.aar[q]}</text>`; });
    const t = q => H.kraft[q] + H.nett[q] + H.avgift[q];
    tegn(el, R, o, 'Husholdningenes strømpris per år', i.length, X, k => { const q = i[k]; return `<b>${H.aar[q]}</b>` + lag.map(([n, s, f]) => tipsrad(f, n, tall(H[s][q], 1))).join('') + tipsrad('#10262c', 'Etter strømstøtte', H.stotte[q] == null ? 'ikke oppgitt' : tall(t(q) - H.stotte[q], 1)); });
  }
  function stat() {
    const T = A.stat, el = $('#statG'), R = ramme(el, { hoyde: 300, min: 0, maks: 100, enhet: 'milliarder kroner' }), n = T.aar.length, w = R.bredde / n, X = i => R.v + w * (i + .5), b = Math.min(46, w * .32); let o = '';
    T.aar.forEach((a, i) => { [[T.inn[i], F.st, -b - 1], [T.ut[i], F.np, 1]].forEach(([v, f, dx]) => o += `<rect x="${X(i) + dx}" y="${R.y(v)}" width="${b}" height="${R.y(0) - R.y(v)}" fill="${f}"/><text x="${X(i) + dx + b / 2}" y="${R.y(v) - 6}" text-anchor="middle" style="fill:#10262c">${tall(v, 1)}</text>`); o += `<text x="${X(i)}" y="${R.hoyde - 8}" text-anchor="middle">${a}</text>`; });
    tegn(el, R, o, 'Statens krafttinntekter og strømstøtte', n, X, i => `<b>${T.aar[i]}</b>` + tipsrad(F.st, 'Inntekter', tall(T.inn[i], 1) + ' mrd.') + tipsrad(F.np, 'Støtte', tall(T.ut[i], 1) + ' mrd.'));
  }
  function selskap() {
    const T = A.selskap, n = T.aar.length;
    $('#selT').innerHTML = boks('Overskudd før skatt 2021–2025', tall(fra21(G.for) / 1000), 'mrd. kr') + boks('Betalt i skatt', tall(skattedel * 100), '%') + boks('Overskudd etter skatt', tall(fra21(G.etter) / 1000), 'mrd. kr') + boks('Private eieres del', tall(privat * 100), '%');
    const lag = [['Staten', F.spot], ['Kommuner og fylker', '#7cc4b8'], ['Private', F.np]], el = $('#selG'), R = ramme(el, { hoyde: 340, min: 0, maks: 140, enhet: 'milliarder kroner' }), w = R.bredde / n, X = i => R.v + w * (i + .5), b = Math.min(66, w * .6); let o = '';
    T.aar.forEach((a, i) => { let y = 0; [...lag.map(([k, f]) => [E[k][i] / 1000, f]), [G.skatt[i] / 1000, '#c9d2d3']].forEach(([v, f]) => { o += `<rect x="${X(i) - b / 2}" y="${R.y(y + v)}" width="${b}" height="${Math.max(.5, R.y(y) - R.y(y + v) - 1.5)}" fill="${f}"/>`; y += v; }); o += `<text x="${X(i)}" y="${R.y(y) - 7}" text-anchor="middle" style="fill:#10262c">${tall(y)}</text><text x="${X(i)}" y="${R.hoyde - 8}" text-anchor="middle">${a}</text>`; });
    tegn(el, R, o, 'Kraftselskapenes overskudd per år', n, X, i => `<b>${T.aar[i]}</b>` + tipsrad('#c9d2d3', 'Skatt', mrd(G.skatt[i]) + ' mrd.') + lag.slice().reverse().map(([k, f]) => tipsrad(f, k, mrd(E[k][i]) + ' mrd.')).join(''));
    const aar = [2021, 2022, 2023, 2024, 2025];
    $('#konG').innerHTML = A.konsern.map(k => `<figure><figcaption>${k.n} <span>${k.eier}</span></figcaption><div class="graf"></div></figure>`).join('');
    document.querySelectorAll('#konG .graf').forEach((g, k) => { const c = A.konsern[k], r = ramme(g, { hoyde: 190, min: -2, maks: 31, enhet: 'mrd. kr', v: 34, merker: 3 }), q = r.bredde / 5, xx = i => r.v + q * (i + .5); let s = ''; aar.forEach((a, i) => { const v = c.v[a]; s += v == null ? `<text x="${xx(i)}" y="${r.y(0) - 6}" text-anchor="middle">–</text>` : `<rect x="${xx(i) - q * .32}" y="${r.y(Math.max(0, v))}" width="${q * .64}" height="${Math.max(1, Math.abs(r.y(v) - r.y(0)))}" fill="${v < 0 ? F.np : F.spot}"/><text x="${xx(i)}" y="${r.y(Math.max(0, v)) - 5}" text-anchor="middle" style="fill:#10262c">${tall(v, 1)}</text>`; s += `<text x="${xx(i)}" y="${r.hoyde - 6}" text-anchor="middle">${a}</text>`; }); tegn(g, r, s, 'Resultat etter skatt i ' + c.n, 5, xx, i => `<b>${aar[i]}</b><br>${c.v[aar[i]] == null ? 'Ikke funnet' : tall(c.v[aar[i]], 1) + ' mrd. kr'}`); });
  }
  function nett() {
    const H = A.hus, n = H.aar.length, fast = H.nett.map((v, i) => v / H.kpi[i] * 100), el = $('#nettG'), R = ramme(el, { hoyde: 310, min: 0, maks: 50, enhet: 'øre/kWh uten avgifter' }), X = i => R.v + 6 + (R.bredde - 12) * i / (n - 1), xs = H.aar.map((_, i) => X(i));
    let o = linje(xs, fast.map(R.y), F.np, 2, 'stroke-dasharray="6 5"') + linje(xs, H.nett.map(R.y), F.spot, 3); H.aar.forEach((a, i) => { if ((n - 1 - i) % (R.B < 560 ? 4 : 2) === 0) o += `<text x="${X(i)}" y="${R.hoyde - 8}" text-anchor="${i === n - 1 ? 'end' : 'middle'}">${a}</text>`; });
    tegn(el, R, o, 'Nettleie for husholdninger', n, X, i => `<b>${H.aar[i]}</b>` + tipsrad(F.spot, 'Nettleie', tall(H.nett[i], 1) + ' øre') + tipsrad(F.np, 'I 2025-kroner', tall(fast[i], 1) + ' øre'));
    const p = (a, b) => (b / a - 1) * 100, k = 11, s = n - 1;
    $('#nettT').innerHTML = boks('Nettleie 2019–2025', '+' + tall(p(H.nett[k], H.nett[s])), '%') + boks('Alle priser i samme periode', '+' + tall(p(H.kpi[k], H.kpi[s])), '%') + boks('Anslått økning til 2034', '+46', '% ut over prisveksten');
  }
  function data() {
    const T = A.datasenter, el = $('#dataG'), n = T.aar.length, R = ramme(el, { hoyde: 290, min: 0, maks: 9, enhet: 'TWh strøm per år' }), w = R.bredde / n, X = i => R.v + w * (i + .5), b = Math.min(74, w * .6); let o = '';
    T.twh.forEach((v, i) => o += `<rect x="${X(i) - b / 2}" y="${R.y(v)}" width="${b}" height="${R.y(0) - R.y(v)}" fill="${F.spot}" ${i === n - 1 ? `fill-opacity=".25" stroke="${F.spot}" stroke-width="2" stroke-dasharray="5 4"` : ''}/><text x="${X(i)}" y="${R.y(v) - 7}" text-anchor="middle" style="fill:#10262c">${tall(v, 1)}</text><text x="${X(i)}" y="${R.hoyde - 8}" text-anchor="middle">${R.B < 460 ? T.aar[i].replace(', anslag', '*') : T.aar[i]}</text>`);
    tegn(el, R, o, 'Strømforbruk i datasentre', n, X, i => `<b>${T.aar[i]}</b><br>${tall(T.twh[i], 2)} TWh`);
    stolper($('#koG'), A.nett.map(([k, v], i) => [k, v, [F.st, F.spot, '#4c93bd', GRAA][i]]), v => tall(v) + ' MW', 25000);
  }
  stolper($('#naerG'), A.naering, v => tall(v, 1) + ' %');
  const vis = () => { strom(); hus(); stat(); selskap(); nett(); data(); };
  vis(); vedBredde(vis);
})();
