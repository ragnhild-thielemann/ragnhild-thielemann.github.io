/* Statistikksiden. Alle resultater er beregnet i Python-prosjektet og ligger i statistikk.js og magasin.js. */
(function () {
  'use strict';
  const { $, F, tall, dato, sum, ramme, tegn, tipsrad, linje, trykk, vedBredde } = window.KI, T = window.STATISTIKK, M = window.MAGASIN;
  const Z = ['NO1', 'NO2', 'NO3', 'NO4', 'NO5'], UT = { DE_LU: 'Tyskland', DK1: 'Vest-Danmark', NL: 'Nederland', SE3: 'Midt-Sverige', NO2_NSL: 'NO2, britisk auksjon' }, S = { z: 'NO2' };
  const intervall = (k, d) => `${tall(k.lav, d)} til ${tall(k.hoy, d)}`;

  function magasin() {
    const m = M.soner[S.z], sist = m.iaar.reduce((a, v, i) => v == null ? a : i, 0), d = m.iaar[sist] - m.snitt[sist];
    $('#magTekst').textContent = `${dato(M.siste_dato)} var magasinene i ${S.z} ${tall(m.iaar[sist])} % fulle. Det er ${tall(Math.abs(d))} prosentpoeng ${d < 0 ? 'under' : 'over'} snittet for samme uke i ${M.referanse[0]}–${M.referanse[1]}.`;
    $('#magTegn').innerHTML = `<span><i class="strek" style="background:${F.spot}"></i>${M.aar}</span><span><i class="strek" style="background:${F.np}"></i>${M.aar - 1}</span><span><i class="strek" style="background:#4d656b"></i>Snitt ${M.referanse.join('–')}</span><span><i style="background:#dfe5e4"></i>Lavest til høyest ${M.referanse.join('–')}</span>`;
    const el = $('#magGraf'), R = ramme(el, { hoyde: 330, min: 0, maks: 100, enhet: 'prosent fylt' }), x = i => R.v + R.bredde * i / 51, I = [...Array(52).keys()];
    const strek = (a, c, w, e) => { const i = I.filter(k => a[k] != null); return linje(i.map(x), i.map(k => R.y(a[k])), c, w, e); };
    let o = `<path d="${I.map(i => `${i ? 'L' : 'M'}${x(i)} ${R.y(m.maks[i])}`).join('')}${I.slice().reverse().map(i => `L${x(i)} ${R.y(m.min[i])}`).join('')}Z" fill="#dfe5e4"/>` + strek(m.snitt, '#4d656b', 1.6) + strek(m.ifjor, F.np, 2) + strek(m.iaar, F.spot, 3);
    [1, 10, 20, 30, 40, 50].forEach(u => o += `<text x="${x(u - 1)}" y="${R.hoyde - 8}" text-anchor="middle">${u === 1 ? 'Uke 1' : u}</text>`);
    tegn(el, R, o, `Magasinfylling i ${S.z}`, 52, x, i => `<b>Uke ${i + 1}</b>` + tipsrad(F.spot, M.aar, m.iaar[i] == null ? 'ikke publisert' : tall(m.iaar[i], 1) + ' %') + tipsrad(F.np, M.aar - 1, tall(m.ifjor[i], 1) + ' %') + tipsrad('#8fa3a8', 'Snitt', tall(m.snitt[i], 1) + ' %'));
  }
  function sam() {
    const d = T.samvariasjon.filter(r => r.norsk === S.z), aar = [...new Set(d.map(r => r.aar))], c = r => { const p = Math.max(0, Math.min(1, r)); return `background:rgba(8,100,155,${(p * .6).toFixed(2)})`; };
    const tysk = d.filter(r => r.utland === 'DE_LU' && r.r != null).map(r => r.r), s = sum(tysk) / tysk.length;
    $('#samTekst').textContent = `Prisendringene i ${S.z} ${s > .6 ? 'følger Tyskland tett' : s > .35 ? 'følger Tyskland delvis' : 'følger i liten grad Tyskland'}. Korrelasjonen har ligget mellom ${tall(Math.min(...tysk), 2)} og ${tall(Math.max(...tysk), 2)} siden 2021.`;
    $('#samTab').innerHTML = `<table><thead><tr><th>Sammenlignet med</th>${aar.map(a => `<th>${a}</th>`).join('')}</tr></thead><tbody>` + Object.entries(UT).map(([u, n]) => `<tr><td>${n}</td>${aar.map(a => { const r = d.find(q => q.utland === u && q.aar === a).r; return r == null ? '<td>mangler</td>' : `<td style="${c(r)}">${tall(r, 2)}</td>`; }).join('')}</tr>`).join('') + '</tbody></table>';
    const L = T.forsinkelse, v = L.r[S.z], g = 1.96 / Math.sqrt(L.n), topp = L.lag[v.indexOf(Math.max(...v))];
    $('#lagTekst').textContent = topp === 0 ? `Nei, ikke i disse dataene. Sammenhengen mellom ${S.z} og Tyskland er klart sterkest samme dag (${tall(Math.max(...v), 2)}). Det er ventet, fordi prisene settes i samme auksjon.` : `Sammenhengen er sterkest med ${Math.abs(topp)} døgns forskyvning.`;
    const el = $('#lagGraf'), R = ramme(el, { hoyde: 240, min: -.4, maks: 1, enhet: 'korrelasjon', des: 1 }), w = R.bredde / v.length, x = i => R.v + w * (i + .5);
    let o = `<rect x="${R.v}" width="${R.bredde}" y="${R.y(g)}" height="${R.y(-g) - R.y(g)}" fill="#dfe5e4"/>`; v.forEach((r, i) => { o += `<rect x="${x(i) - w * .32}" y="${R.y(Math.max(0, r))}" width="${w * .64}" height="${Math.max(.8, Math.abs(R.y(r) - R.y(0)))}" fill="${F.spot}"/>`; if (R.B > 560 || i % 7 === 0) o += `<text x="${x(i)}" y="${R.hoyde - 8}" text-anchor="middle">${L.lag[i] === 0 ? 'samme' : tall(L.lag[i])}</text>`; });
    tegn(el, R, o, `Korrelasjon med Tyskland ved ulik forskyvning`, v.length, x, i => `<b>${L.lag[i] === 0 ? 'Samme dag' : `Tyskland ${Math.abs(L.lag[i])} døgn ${L.lag[i] > 0 ? 'før' : 'etter'}`}</b><br>Korrelasjon ${tall(v[i], 2)}`);
  }
  function reg() {
    const k = T.endring[S.z].koeff[0], e = Z.map(z => T.endring[z].koeff[0]);
    $('#regTekst').textContent = `På dager da tysk pris steg med 10 øre/kWh, steg prisen i ${S.z} med ${tall(k.b * 10, 1)} øre i snitt (95 % usikkerhet: ${intervall({ lav: k.lav * 10, hoy: k.hoy * 10 }, 1)}). Modellen forklarer ${tall(T.endring[S.z].r2 * 100)} % av variasjonen fra dag til dag.`;
    const el = $('#regGraf'), R = ramme(el, { hoyde: 240, min: 0, maks: 7, enhet: 'øre/kWh når tysk pris stiger 10 øre' }), w = R.bredde / 5, x = i => R.v + w * (i + .5); let o = '';
    e.forEach((q, i) => { const a = Z[i] === S.z, c = a ? F.spot : '#7a8f95'; o += `<line x1="${x(i)}" x2="${x(i)}" y1="${R.y(q.lav * 10)}" y2="${R.y(q.hoy * 10)}" stroke="${c}" stroke-width="3"/><circle cx="${x(i)}" cy="${R.y(q.b * 10)}" r="7" fill="${c}"/><text x="${x(i) + 13}" y="${R.y(q.b * 10) + 4}" style="fill:#10262c">${tall(q.b * 10, 1)}</text><text x="${x(i)}" y="${R.hoyde - 8}" text-anchor="middle">${Z[i]}</text>`; });
    tegn(el, R, o, 'Sammenheng med tysk pris per prisområde', 5, x, i => `<b>${Z[i]}</b><br>${tall(e[i].b * 10, 1)} øre (${intervall({ lav: e[i].lav * 10, hoy: e[i].hoy * 10 }, 1)})`);
    const N = T.nivaa[S.z], [ty, ma] = N.koeff, sikkerT = ty.lav > 0, sikkerM = ma.hoy < 0, svak = N.adf_p_residual > .05;
    $('#nivTekst').textContent = `Når magasinene i ${S.z} var 10 prosentpoeng fullere enn normalt, var ukeprisen ${tall(Math.abs(ma.b * 10))} euro per MWh ${ma.b < 0 ? 'lavere' : 'høyere'} ved samme tyske pris og måned${sikkerM ? '' : ', men usikkerheten er for stor til å si om sammenhengen er reell'}. ${sikkerT ? `En tysk pris som var 10 euro høyere, hang sammen med ${tall(ty.b * 10, 1)} euro høyere pris.` : 'Sammenhengen med tysk pris er for usikker til å tolkes.'} Modellen forklarer ${tall(N.r2 * 100)} % av variasjonen, men bommer ofte i samme retning flere uker på rad.` + (svak ? ` For ${S.z} kan sammenhengen være tilfeldig, fordi modellens feil ikke går tilbake mot null.` : '');
    const n = N.dato.length, g = $('#nivGraf'), Q = ramme(g, { hoyde: 320, min: Math.min(0, ...N.faktisk, ...N.modell), maks: Math.max(...N.faktisk, ...N.modell) * 1.05, enhet: 'euro per MWh, snitt per uke' }), xx = i => Q.v + Q.bredde * i / (n - 1), X = N.dato.map((_, i) => xx(i));
    let p = N.dato.map((d, i) => i && d.slice(0, 4) !== N.dato[i - 1].slice(0, 4) ? `<text x="${xx(i)}" y="${Q.hoyde - 8}" text-anchor="middle">${d.slice(0, 4)}</text>` : '').join('') + linje(X, N.faktisk.map(Q.y), F.spot, 2) + linje(X, N.modell.map(Q.y), F.np, 1.8);
    tegn(g, Q, p, `Faktisk og beregnet ukepris i ${S.z}`, n, xx, i => `<b>Uken til ${dato(N.dato[i])}</b>` + tipsrad(F.spot, 'Faktisk', tall(N.faktisk[i], 1)) + tipsrad(F.np, 'Modell', tall(N.modell[i], 1)));
    $('#nivTab').innerHTML = `<table><thead><tr><th>Område</th><th>Tysk pris</th><th>95 % KI</th><th>Magasin, per pp.</th><th>95 % KI</th><th>R²</th><th>Durbin–Watson</th><th>ADF, p-verdi</th><th>Uker</th></tr></thead><tbody>` + Z.map(z => { const q = T.nivaa[z], [a, b] = q.koeff; return `<tr><td>${z}</td><td>${tall(a.b, 2)}</td><td>${intervall(a, 2)}</td><td>${tall(b.b, 2)}</td><td>${intervall(b, 2)}</td><td>${tall(q.r2, 2)}</td><td>${tall(q.dw, 2)}</td><td>${q.adf_p_residual < .001 ? '< 0,001' : tall(q.adf_p_residual, 3)}</td><td>${q.n}</td></tr>`; }).join('') + '</tbody></table><p class="small muted">Durbin–Watson langt under 2 betyr at feilene henger sammen fra uke til uke. ADF tester om modellens feil går tilbake mot null. Testen er her for optimistisk, siden den brukes på beregnede feil.</p>';
  }
  function prog() {
    const p = T.prognose[S.z], m = p.mae, ned = (1 - m.modell / m.igaar) * 100, sikker = p.forskjell_p < .05;
    $('#progTekst').textContent = `Modellen ble prøvd på ${tall(p.n)} dager fra ${dato(p.fra)} til ${dato(p.til)}, uten å kjenne prisene på forhånd. I ${S.z} bommet den med ${tall(m.modell, 1)} euro per MWh i snitt. Det er ${tall(ned)} % mindre enn å gjette på samme pris som i går${sikker ? '' : ', men forskjellen er ikke statistisk sikker'}. Snittprisen i perioden var ${tall(p.snittpris)} euro, så bommen er fortsatt stor.`;
    const r = [['Modellen', m.modell, F.spot], ['Samme pris som i går', m.igaar, '#7a8f95'], ['Samme pris som for en uke siden', m.uke, '#7a8f95']], h = Math.max(...r.map(q => q[1]));
    $('#progGraf').innerHTML = r.map(([n, v, c]) => `<div><span>${n}</span><i><i style="width:${v / h * 100}%;background:${c}"></i></i><b>${tall(v, 1)} euro</b></div>`).join('');
  }
  const vis = () => { magasin(); sam(); reg(); prog(); };
  const so = $('#soner'); so.innerHTML = Z.map(z => `<button type="button" data-z="${z}" aria-pressed="${z === S.z}" class="${z === S.z ? 'on' : ''}">${z}</button>`).join('');
  so.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.z = b.dataset.z; trykk(so, b); vis(); });
  $('#statDato').textContent = `Statistikken bygger på døgnpriser fra ${dato(T.fra)} til ${dato(T.til)}. Magasintallene går til ${dato(M.siste_dato)}. 1 euro per MWh tilsvarer omtrent 1,1 øre/kWh.`;
  vis(); vedBredde(vis);
})();
