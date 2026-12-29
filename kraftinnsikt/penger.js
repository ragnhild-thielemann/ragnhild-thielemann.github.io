/* Økonomisiden. Alle beløp ligger i okonomi.js med kilde. */
(function () {
  'use strict';
  const { $, F, tall, sum, ramme, tegn, tipsrad, vedBredde } = window.KI, O = window.OKONOMI, I = O.flaskehalsinntekter, N = 'Mellom norske prisområder';
  const land = Object.keys(I.poster).filter(k => k !== N), helt = 5, kort = I.aar.map(a => a.length > 4 ? '1. halvår 26' : a), ut = I.aar.map((_, i) => sum(land.map(l => I.poster[l][i]))), inne = I.poster[N];
  const mrd = x => tall(x / 1000, 1), boks = (t, v, e) => `<div><span>${t}</span><b>${v}<small>${e}</small></b></div>`;
  const tot = sum(I.oppgitt_sum.slice(0, helt)), utS = sum(ut.slice(0, helt));
  $('#innKilde').href = I.kilde;
  $('#innTall').innerHTML = boks('Samlet 2021–2025', mrd(tot), 'mrd. kr') + boks('Fra utlandet', mrd(utS), 'mrd. kr') + boks('Rekordåret 2022', mrd(I.oppgitt_sum[1]), 'mrd. kr') + boks('Første halvår 2026', mrd(I.oppgitt_sum[5]), 'mrd. kr');
  $('#innTab').innerHTML = `<table><thead><tr><th>Mill. kr</th>${I.aar.map(a => `<th>${a}</th>`).join('')}</tr></thead><tbody>` + Object.entries(I.poster).map(([n, v]) => `<tr><td>${n}</td>${v.map(x => `<td>${tall(x)}</td>`).join('')}</tr>`).join('') + `<tr><td><b>Sum oppgitt i kilden</b></td>${I.oppgitt_sum.map(x => `<td>${tall(x)}</td>`).join('')}</tr></tbody></table>`;

  function grafer() {
    const el = $('#innGraf'), n = I.aar.length, R = ramme(el, { hoyde: 320, min: 0, maks: Math.max(...I.oppgitt_sum) / 1000 * 1.08, enhet: 'milliarder kroner' }), w = R.bredde / n, b = Math.min(70, w * .6), x = i => R.v + w * (i + .5); let o = '';
    I.aar.forEach((a, i) => { const u = ut[i] / 1000, s = inne[i] / 1000, op = i >= helt ? .55 : 1; o += `<rect x="${x(i) - b / 2}" y="${R.y(u)}" width="${b}" height="${R.y(0) - R.y(u)}" fill="${F.spot}" opacity="${op}"/><rect x="${x(i) - b / 2}" y="${R.y(u + s)}" width="${b}" height="${Math.max(0, R.y(u) - R.y(u + s) - 2)}" fill="${F.st}" opacity="${op}"/><text x="${x(i)}" y="${R.y(u + s) - 7}" text-anchor="middle" style="fill:#10262c">${tall(u + s, 1)}</text><text x="${x(i)}" y="${R.hoyde - 8}" text-anchor="middle">${R.B < 520 && i >= helt ? '26 h1' : kort[i]}</text>`; });
    tegn(el, R, o, 'Flaskehalsinntekter per år', n, x, i => `<b>${I.aar[i]}</b>` + tipsrad(F.st, 'Norske prisområder', mrd(inne[i]) + ' mrd.') + tipsrad(F.spot, 'Utlandet', mrd(ut[i]) + ' mrd.'));
    const maks = Math.max(...land.flatMap(l => I.poster[l])) / 1000 * 1.1;
    $('#innLand').innerHTML = land.map(l => `<figure><figcaption>${l} <span>${mrd(sum(I.poster[l].slice(0, helt)))} mrd. kr i 2021–2025</span></figcaption><div class="graf"></div></figure>`).join('');
    document.querySelectorAll('#innLand .graf').forEach((g, k) => { const v = I.poster[land[k]], r = ramme(g, { hoyde: 170, min: 0, maks, enhet: 'mrd. kr', v: 34, merker: 3 }), q = r.bredde / n, xx = i => r.v + q * (i + .5); let s = ''; v.forEach((z, i) => { s += `<rect x="${xx(i) - q * .32}" y="${r.y(z / 1000)}" width="${q * .64}" height="${r.y(0) - r.y(z / 1000)}" fill="${F.spot}" opacity="${i >= helt ? .55 : 1}"/><text x="${xx(i)}" y="${r.hoyde - 8}" text-anchor="middle">${i >= helt ? '26*' : I.aar[i].slice(2)}</text>`; }); tegn(g, r, s, 'Flaskehalsinntekter fra ' + land[k], n, xx, i => `<b>${I.aar[i]}</b><br>${tall(v[i])} mill. kr`); });
    const V = Object.entries(O.investering); $('#kostGraf').innerHTML = V.map(([n2]) => `<figure><figcaption>${n2}</figcaption><div class="graf"></div></figure>`).join('');
    document.querySelectorAll('#kostGraf .graf').forEach((g, k) => { const [navn, d] = V[k]; let a = 0; const v = I.poster[d.land].map(z => (a += z) / 1000), kost = d.statnetts_del / 1000, r = ramme(g, { hoyde: 260, min: 0, maks: 10, enhet: 'milliarder kroner', v: 34 }), q = r.bredde / n, xx = i => r.v + q * (i + .5); let s = ''; v.forEach((z, i) => { s += `<rect x="${xx(i) - q * .34}" y="${r.y(z)}" width="${q * .68}" height="${r.y(0) - r.y(z)}" fill="${F.spot}"/><text x="${xx(i)}" y="${r.hoyde - 8}" text-anchor="middle">${i >= helt ? 'juni 26' : I.aar[i]}</text>`; }); s += `<line x1="${r.v}" x2="${r.B - r.h}" y1="${r.y(kost)}" y2="${r.y(kost)}" stroke="${F.np}" stroke-width="2.5"/><text x="${r.v + 4}" y="${r.y(kost) - 7}" style="fill:#10262c">Om lag ${tall(kost, 1)}</text>`; tegn(g, r, s, `Samlet inntekt og investering for ${navn}`, n, xx, i => `<b>Til og med ${i >= helt ? 'juni 2026' : I.aar[i]}</b><br>${tall(v[i], 1)} mrd. kr`); });
  }
  const samlet = l => sum(I.poster[l]) / 1000;
  $('#kostTekst').textContent = `Statnett betalte om lag 8 milliarder kroner for sin del av NordLink og 7,5 milliarder for North Sea Link. Fra 2021 til og med juni 2026 har Statnetts del av flaskehalsinntektene vært ${tall(samlet('Tyskland'), 1)} milliarder på NordLink og ${tall(samlet('Storbritannia'), 1)} milliarder på North Sea Link.`;

  const stolper = (el, rader, enhet) => { const m = Math.max(...rader.map(r => r[1])); el.innerHTML = rader.map(([n, v, c]) => `<div><span>${n}</span><i><i style="width:${v / m * 100}%;background:${c || F.spot}"></i></i><b>${enhet(v)}</b></div>`).join(''); };
  const U = O.bruk_2024; stolper($('#brukGraf'), Object.entries(U.poster), v => tall(v) + ' mill. kr');
  $('#brukTekst').innerHTML = `Statnett rapporterer hvert år hvordan inntektene fra Sverige, Danmark, Nederland og Tyskland brukes. I 2024 dekket de ${tall(U.inntekt / 1000, 1)} av ${tall(U.relevante_kostnader / 1000, 1)} milliarder kroner i kostnader til nettet som gjør utvekslingen mulig. <a href="${U.kilde}">Se rapporten hos NVE</a>.`;
  const P = O.utbetalt_nettselskap; $('#utbTekst').innerHTML = `Siden 2022 har en midlertidig ordning sendt deler av inntektene videre til nettselskaper i områder med høy kraftpris. Det er utbetalt ${tall(sum(P.filter(Boolean)) / 1000, 1)} milliarder kroner: ${I.aar.map((a, i) => P[i] ? `${tall(P[i] / 1000, 1)} i ${a}` : '').filter(Boolean).join(', ').replace(/, ([^,]*,[^,]*)$/, ' og $1')}. I første halvår 2026 ble det ikke utbetalt noe.`;

  function regn() {
    const n = +$('#pn').value, u = +$('#pu').value, mw = +$('#mw').value, kr = Math.abs(u - n) * 10 * mw, r = n === u ? null : u > n ? 'ut av Norge' : 'inn til Norge';
    $('#pnT').textContent = n + ' øre/kWh'; $('#puT').textContent = u + ' øre/kWh'; $('#mwT').textContent = tall(mw) + ' MW';
    $('#regSvar').textContent = !r || !mw ? 'Ingen inntekt når prisene er like eller ingenting overføres' : `Kraften går ${r} og gir ${tall(kr)} kroner i timen. Statnett får ${tall(kr / 2)} kroner.`;
  }
  ['pn', 'pu', 'mw'].forEach(i => $('#' + i).addEventListener('input', regn)); regn(); grafer(); vedBredde(grafer);
})();
