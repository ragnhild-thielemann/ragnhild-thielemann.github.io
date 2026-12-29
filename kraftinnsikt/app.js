/* Kraftinnsikt. Månedstall ligger i data.js. Priser for i dag og i morgen hentes fra hvakosterstrommen.no. */
(function () {
  'use strict';
  const D = window.KRAFT, $ = s => document.querySelector(s);
  const SONER = { NO1: 'Sørøst', NO2: 'Sørvest', NO3: 'Midt', NO4: 'Nord', NO5: 'Vest' };
  const MND = ['jan.', 'feb.', 'mars', 'april', 'mai', 'juni', 'juli', 'aug.', 'sep.', 'okt.', 'nov.', 'des.'];
  const F = { spot: '#08649b', np: '#d9572f', st: '#2a9d8f' };
  const S = { sone: 'NO1', mva: true, dag: 0, bolig: 'bolig', kwh: 1300, periode: '' };
  const mal = {};
  const tall = (x, d = 0) => x == null || !isFinite(x) ? 'mangler' : (Math.abs(x) < .5 * 10 ** -d ? 0 : x).toLocaleString('nb-NO', { minimumFractionDigits: d, maximumFractionDigits: d });
  const mnd = m => MND[+m.slice(5) - 1] + ' ' + m.slice(0, 4);
  const dato = d => +d.slice(8) + '. ' + MND[+d.slice(5, 7) - 1] + ' ' + d.slice(0, 4);
  const sum = a => a.reduce((x, y) => x + y, 0);
  const faktor = () => S.mva ? 1 + D.mva : 1;
  const regel = (liste, dag) => liste.find(r => r.fra <= dag && dag <= r.til);

  // Norsk tid, uansett hvor leseren er
  function osloNaa() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Oslo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { dag: `${p.year}-${p.month}-${p.day}`, time: +p.hour, min: +p.minute };
  }
  const plussDager = (dag, n) => { const d = new Date(dag + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

  /* ---------- Grafverktøy ---------- */
  function trinn(min, maks, antall) {
    const r = (maks - min) / antall || 1, p = 10 ** Math.floor(Math.log10(r)), n = [1, 2, 2.5, 5, 10].find(k => k * p >= r) * p;
    const ut = []; for (let v = Math.ceil(min / n - 1e-9) * n; v <= maks + 1e-9; v += n) ut.push(+v.toFixed(6)); return ut;
  }
  function ramme(el, { hoyde = 300, min, maks, enhet, v = 48, des = 0, merker = 5 }) {
    const B = Math.max(240, el.clientWidth || 800), t = 26, n = 28, h = 8;
    const y = x => t + (maks - x) / (maks - min) * (hoyde - t - n), T = trinn(min, maks, merker);
    const rute = T.map(x => `<line class="${x === 0 ? 'null' : 'rute'}" x1="${v}" x2="${B - h}" y1="${y(x)}" y2="${y(x)}"/><text x="${v - 9}" y="${y(x) + 4}" text-anchor="end">${tall(x, des)}</text>`).join('');
    return { B, v, h, n, hoyde, y, bredde: B - v - h, rute: `<text x="0" y="12">${enhet}</text>` + rute };
  }
  function tegn(el, R, innhold, navn, antall, xAv, tekst) {
    el.innerHTML = `<svg viewBox="0 0 ${R.B} ${R.hoyde}" role="img" aria-label="${navn}">${R.rute}${innhold}<line class="pek" y1="26" y2="${R.hoyde - R.n}" stroke="#4d656b" stroke-width="1" visibility="hidden"/></svg><div class="tips" hidden></div>`;
    const svg = el.querySelector('svg'), tip = el.querySelector('.tips'), pek = el.querySelector('.pek');
    const flytt = e => {
      const r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * R.B;
      let i = 0, best = 1e9; for (let k = 0; k < antall; k++) { const d = Math.abs(xAv(k) - x); if (d < best) { best = d; i = k; } }
      tip.innerHTML = tekst(i); tip.hidden = false; pek.setAttribute('x1', xAv(i)); pek.setAttribute('x2', xAv(i)); pek.setAttribute('visibility', 'visible');
      const px = xAv(i) / R.B * r.width, b = tip.offsetWidth; tip.style.left = Math.max(0, Math.min(r.width - b, px + (px > r.width / 2 ? -b - 14 : 14))) + 'px'; tip.style.top = '30px';
    };
    svg.addEventListener('pointermove', flytt); svg.addEventListener('pointerdown', flytt);
    svg.addEventListener('pointerleave', () => { tip.hidden = true; pek.setAttribute('visibility', 'hidden'); });
  }
  const tipsrad = (farge, navn, v) => `<br><i style="background:${farge}"></i>${navn}: <b>${v}</b>`;
  const linje = (x, y, farge, bredde, ekstra = '') => `<path d="${x.map((a, i) => (i ? 'L' : 'M') + a.toFixed(1) + ' ' + y[i].toFixed(1)).join('')}" fill="none" stroke="${farge}" stroke-width="${bredde}" stroke-linejoin="round" ${ekstra}/>`;

  /* ---------- Prisen nå ---------- */
  const lager = {};
  function hent(sone, dag) {
    const k = sone + dag;
    return lager[k] || (lager[k] = fetch(`https://www.hvakosterstrommen.no/api/v1/prices/${dag.slice(0, 4)}/${dag.slice(5)}_${sone}.json`)
      .then(r => { if (r.status === 404) return null; if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(j => { if (!j) delete lager[k]; return j && j.map(x => ({ t: x.time_start.slice(11, 13), start: Date.parse(x.time_start), slutt: Date.parse(x.time_end), ore: x.NOK_per_kWh * 100 })); })
      .catch(e => { delete lager[k]; throw e; }));
  }
  let nr = 0;
  async function visDag() {
    const min = ++nr, naa = osloNaa(), dag = plussDager(naa.dag, S.dag), graf = $('#idagGraf'), t = $('#idagTall');
    $('#idagH').textContent = (S.dag ? 'Prisene i morgen, ' : 'Prisen nå, ') + dato(dag);
    let p;
    try { p = await hent(S.sone, dag); } catch (e) {
      if (min !== nr) return;
      t.innerHTML = ''; graf.innerHTML = '<div class="feil">Fikk ikke hentet prisene fra Hva koster strømmen.no. <button class="btn" type="button">Prøv igjen</button></div>';
      graf.querySelector('button').addEventListener('click', visDag); return;
    }
    if (min !== nr) return;
    if (!p) { t.innerHTML = ''; graf.innerHTML = `<div class="feil">${S.dag ? 'Prisene for i morgen er ikke klare ennå. De kommer tidligst kl. 13.' : 'Dagens priser er ikke tilgjengelige akkurat nå.'}</div>`; return; }
    const f = faktor(), v = p.map(x => x.ore * f), ms = Date.now(), i = p.findIndex(x => x.start <= ms && ms < x.slutt);
    const n = regel(D.norgespris, dag), s = regel(D.stotte, dag), np = n && n.ore * f;
    const st = ore => s ? ore - Math.max(0, ore - s.terskel) * s.grad : ore;
    const lav = v.indexOf(Math.min(...v)), hoy = v.indexOf(Math.max(...v));
    const boks = (tit, verdi, k = '') => `<div class="${k}"><span>${tit}</span><b>${verdi}<small>øre/kWh</small></b></div>`;
    t.innerHTML = (S.dag || i < 0 ? '' : boks(`Spotpris kl. ${p[i].t}–${p[(i + 1) % p.length].t}`, tall(v[i], 1), 'stor') + (s ? boks('Med strømstøtte', tall(st(p[i].ore) * f, 1)) : ''))
      + boks('Snitt for dagen', tall(sum(v) / v.length, 1)) + boks(`Lavest, kl. ${p[lav].t}`, tall(v[lav], 1)) + boks(`Høyest, kl. ${p[hoy].t}`, tall(v[hoy], 1));
    const R = ramme(graf, { min: Math.min(0, ...v), maks: Math.max(np || 0, ...v) * 1.06, enhet: 'øre/kWh' }), w = R.bredde / p.length, x = k => R.v + k * w;
    let o = '', d = '';
    p.forEach((_, k) => { d += `${k ? 'L' : 'M'}${x(k).toFixed(1)} ${R.y(v[k]).toFixed(1)}L${x(k + 1).toFixed(1)} ${R.y(v[k]).toFixed(1)}`; if (k % (R.B < 520 ? 6 : 3) === 0) o += `<text x="${x(k)}" y="${R.hoyde - 8}" text-anchor="middle">${p[k].t}</text>`; });
    o += `<path d="${d}L${x(p.length)} ${R.y(0)}L${x(0)} ${R.y(0)}Z" fill="${F.spot}" opacity=".08"/>`;
    if (!S.dag && i >= 0) o += `<rect x="${x(i)}" y="${Math.min(R.y(v[i]), R.y(0))}" width="${w}" height="${Math.abs(R.y(0) - R.y(v[i]))}" fill="${F.spot}" opacity=".28"/>`;
    o += `<path d="${d}" fill="none" stroke="${F.spot}" stroke-width="2.5"/>`;
    if (n) o += `<line x1="${R.v}" x2="${R.B - R.h}" y1="${R.y(np)}" y2="${R.y(np)}" stroke="${F.np}" stroke-width="2.5"/><text x="${R.B - R.h}" y="${R.y(np) - 7}" text-anchor="end" style="fill:#10262c">Norgespris ${tall(np, 1)}</text>`;
    tegn(graf, R, o, `Spotpris per time i ${S.sone} ${dato(dag)}`, p.length, k => x(k) + w / 2, k => `<b>kl. ${p[k].t}–${String((+p[k].t + 1) % 24).padStart(2, '0')}</b>` + tipsrad(F.spot, 'Spot', tall(v[k], 1)) + (s ? tipsrad(F.st, 'Med strømstøtte', tall(st(p[k].ore) * f, 1)) : '') + (n ? tipsrad(F.np, 'Norgespris', tall(np, 1)) : ''));
  }

  /* ---------- Kalkulator ---------- */
  const M = D.maaneder, dagerI = m => new Date(Date.UTC(+m.slice(0, 4), +m.slice(5), 0)).getUTCDate();
  // Siste måned regnes bare fram til siste dag med priser
  const andel = m => D.siste_dag.startsWith(m) ? +D.siste_dag.slice(8) / dagerI(m) : 1;
  const alt = () => S.bolig === 'bolig' ? { k: 'spot_med_stotte', navn: 'Spot med strømstøtte', farge: F.st } : { k: 'spot', navn: 'Spotpris', farge: F.spot };
  function perioder() {
    const aar = [...new Set(M.map(m => m.slice(0, 4)))].filter(a => M.filter(m => m.startsWith(a)).length > 1).reverse();
    const valg = aar.map(a => [a, a + (a < D.forste_norgespris.slice(0, 4) ? ' (tenkt)' : a === D.forste_norgespris.slice(0, 4) ? ' (delvis tenkt)' : '')]);
    valg.splice(1, 0, ['np', 'Siden Norgespris kom']);
    $('#periode').innerHTML = valg.map(([v, t]) => `<option value="${v}">${t}</option>`).join(''); S.periode = valg[0][0];
  }
  function visKalk() {
    const ix = M.map((m, i) => i).filter(i => S.periode === 'np' ? M[i] >= D.forste_norgespris : M[i].startsWith(S.periode));
    const A = alt(), P = D.priser[S.sone], f = faktor() / 100, kwh = ix.map(i => S.kwh * andel(M[i]));
    const a = ix.map((i, k) => P[A.k][i] * kwh[k] * f), b = ix.map((i, k) => P.norgespris[i] * kwh[k] * f), diff = sum(a) - sum(b);
    const tenkt = M[ix[0]] < D.forste_norgespris, alleTenkt = M[ix[ix.length - 1]] < D.forste_norgespris;
    $('#kwhT').textContent = tall(S.kwh) + ' kWh';
    $('#svar').textContent = Math.abs(diff) < 1 ? 'Alternativene ble like dyre' : `${diff > 0 ? 'Norgespris' : A.navn} ${alleTenkt ? 'ville vært' : 'ble'} ${tall(Math.abs(diff))} kroner billigere`;
    const boks = (t, v, e) => `<div><span>${t}</span><b>${tall(v)}<small>${e}</small></b></div>`;
    $('#kalkTall').innerHTML = boks(A.navn, sum(a), 'kr') + boks('Norgespris', sum(b), 'kr') + boks('Forbruk i perioden', sum(kwh), 'kWh');
    $('#kalkTegn').innerHTML = `<span><i style="background:${A.farge}"></i>${A.navn}</span><span><i style="background:${F.np}"></i>Norgespris</span>`;
    const el = $('#kalkGraf'), R = ramme(el, { hoyde: 260, min: Math.min(0, ...a, ...b), maks: Math.max(...a, ...b) * 1.06, enhet: 'kr per måned' }), w = R.bredde / ix.length, bb = Math.min(26, w * .36);
    const soyle = (x, v, c) => { const y = R.y(Math.max(0, v)), h = Math.max(1, Math.abs(R.y(v) - R.y(0))); return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bb.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(3, h / 2)}" fill="${c}"/>`; };
    let o = ''; const hopp = Math.ceil(ix.length / (R.B / 52));
    ix.forEach((i, k) => { const m = R.v + w * (k + .5); o += soyle(m - bb - 1, a[k], A.farge) + soyle(m + 1, b[k], F.np); if (k % hopp === 0) o += `<text x="${m}" y="${R.hoyde - 8}" text-anchor="middle">${MND[+M[i].slice(5) - 1]}</text>`; });
    tegn(el, R, o, 'Kostnad per måned for de to alternativene', ix.length, k => R.v + w * (k + .5), k => `<b>${mnd(M[ix[k]])}</b>` + tipsrad(A.farge, A.navn, tall(a[k]) + ' kr') + tipsrad(F.np, 'Norgespris', tall(b[k]) + ' kr'));
    const siste = ix.some(i => andel(M[i]) < 1);
    $('#kalkNote').textContent = `${S.sone}, ${S.mva ? 'med' : 'uten'} mva., med likt forbruk alle timer.` + (siste ? ` ${mnd(D.siste_dag.slice(0, 7)).replace(/^./, c => c.toUpperCase())} er regnet til og med ${dato(D.siste_dag)}.` : '') + (tenkt ? ' Norgespris kom 1. oktober 2025. Tidligere måneder er tenkte tall med 40 øre/kWh uten mva.' : '') + ` Forbruk over ${tall(S.bolig === 'bolig' ? 5000 : 1000)} kWh i måneden dekkes ikke av Norgespris og kan ikke velges her.`;
  }

  /* ---------- Historikk ---------- */
  function visHist() {
    const A = alt(), P = D.priser[S.sone], f = faktor(), v = k => P[k].map(x => x * f), sp = v('spot'), st = v('spot_med_stotte'), np = v('norgespris'), bolig = S.bolig === 'bolig';
    const s = M.indexOf(D.forste_norgespris), bill = P[A.k].filter((x, i) => x > P.norgespris[i]).length;
    $('#histTekst').textContent = `I ${S.sone} hadde Norgespris vært billigst i ${bill} av ${M.length} måneder, sammenlignet med ${bolig ? 'spot med strømstøtte' : 'spotpris'} og likt forbruk alle timer. Den prikkede linjen er tenkt, siden ordningen kom 1. oktober 2025.`;
    $('#histTegn').innerHTML = `<span><i class="strek" style="background:${F.spot}"></i>Spotpris</span>` + (bolig ? `<span><i class="strek" style="background:${F.st}"></i>Spot med strømstøtte</span>` : '') + `<span><i class="strek" style="background:${F.np}"></i>Norgespris</span><span><i class="prikk"></i>Norgespris, tenkt</span>`;
    const el = $('#histGraf'), R = ramme(el, { hoyde: 340, min: Math.min(0, ...sp), maks: Math.max(...sp) * 1.05, enhet: 'øre/kWh, snitt per måned' }), x = i => R.v + R.bredde * i / (M.length - 1), X = M.map((_, i) => x(i)), Y = a => a.map(R.y);
    let o = M.map((m, i) => m.endsWith('-01') ? `<text x="${x(i)}" y="${R.hoyde - 8}" text-anchor="middle">${m.slice(0, 4)}</text>` : '').join('');
    o += linje(X, Y(sp), F.spot, bolig ? 1.6 : 2.6) + (bolig ? linje(X, Y(st), F.st, 2.6) : '') + linje(X.slice(0, s + 1), Y(np).slice(0, s + 1), F.np, 2.4, 'stroke-dasharray="2 5" stroke-linecap="round"') + linje(X.slice(s), Y(np).slice(s), F.np, 2.8);
    tegn(el, R, o, `Snittpriser per måned i ${S.sone}`, M.length, x, i => `<b>${mnd(M[i])}</b>` + tipsrad(F.spot, 'Spot', tall(sp[i], 1)) + (bolig ? tipsrad(F.st, 'Med strømstøtte', tall(st[i], 1)) : '') + tipsrad(F.np, i < s ? 'Norgespris, tenkt' : 'Norgespris', tall(np[i], 1)));
    $('#histTab').innerHTML = `<table><thead><tr><th>Måned</th><th>Spotpris</th>${bolig ? '<th>Med strømstøtte</th>' : ''}<th>Norgespris</th></tr></thead><tbody>` + M.map((m, i) => `<tr><td>${mnd(m)}</td><td>${tall(sp[i], 1)}</td>${bolig ? `<td>${tall(st[i], 1)}</td>` : ''}<td>${tall(np[i], 1)}${i < s ? ' (tenkt)' : ''}</td></tr>`).reverse().join('') + '</tbody></table>';
  }

  /* ---------- Kraftflyt ---------- */
  function visFlyt() {
    const Q = D.flyt.maaneder, L = D.flyt.land, navn = Object.keys(L), netto = Object.fromEntries(navn.map(n => [n, L[n].eksport.map((e, i) => e - L[n].import[i])]));
    const tot = Q.map((_, i) => sum(navn.map(n => netto[n][i]))), aar = [...new Set(Q.map(m => m.slice(0, 4)))], ias = (a, y) => sum(a.filter((_, i) => Q[i].startsWith(y))) / 1000;
    const y1 = aar[aar.length - 1], y0 = aar[aar.length - 2], stop = Q[Q.length - 1].endsWith('-12') && D.siste_dag.endsWith('-31') ? '' : ` til og med ${dato(D.siste_dag)}`;
    const mest = navn.slice().sort((a, b) => ias(netto[b], y1) - ias(netto[a], y1));
    $('#flytTekst').textContent = `Netto eksport var ${tall(ias(tot, y0), 1)} TWh i ${y0} og ${tall(ias(tot, y1), 1)} TWh i ${y1}${stop}. I ${y1} gikk mest ut til ${mest[0]} og mest inn fra ${mest[mest.length - 1]}, målt netto.`;
    const soyler = (el, a, R, hver) => {
      const w = R.bredde / Q.length, x = i => R.v + w * i; let o = '';
      a.forEach((v, i) => { const z = v / 1000, y = R.y(Math.max(0, z)); o += `<rect x="${(x(i) + w * .12).toFixed(1)}" y="${y.toFixed(1)}" width="${(w * .76).toFixed(1)}" height="${Math.max(.6, Math.abs(R.y(z) - R.y(0))).toFixed(1)}" fill="${z >= 0 ? F.spot : F.np}"/>`; if (Q[i].endsWith('-01') && (+Q[i].slice(0, 4) - +aar[0]) % hver === 0) o += `<text x="${x(i)}" y="${R.hoyde - 8}">${Q[i].slice(0, 4)}</text>`; });
      return [o, i => x(i) + w / 2];
    };
    const el = $('#flytSum'), T = tot.map(v => v / 1000), R = ramme(el, { hoyde: 280, min: Math.min(0, ...T) * 1.08, maks: Math.max(...T) * 1.06, enhet: 'TWh per måned', des: 0 }), [o, xm] = soyler(el, tot, R, 1);
    tegn(el, R, o, 'Samlet netto eksport per måned', Q.length, xm, i => `<b>${mnd(Q[i])}</b><br>Netto ${tot[i] >= 0 ? 'eksport' : 'import'}: <b>${tall(Math.abs(tot[i]) / 1000, 2)} TWh</b>`);
    const alle = navn.filter(n => n !== 'Finland').flatMap(n => netto[n]).map(v => v / 1000), lo = Math.min(...alle) * 1.08, hi = Math.max(...alle) * 1.06, boks = $('#flytLand');
    boks.innerHTML = navn.map(n => `<figure><figcaption>${n} <span>${tall(ias(netto[n], y1), 1)} TWh netto i ${y1}</span></figcaption><div class="graf"></div></figure>`).join('');
    boks.querySelectorAll('.graf').forEach((g, k) => { const n = navn[k], r = ramme(g, { hoyde: 170, min: lo, maks: hi, enhet: 'TWh', v: 40, des: 1, merker: 3 }), [u, xx] = soyler(g, netto[n], r, 2);
      tegn(g, r, u, `Netto utveksling med ${n} per måned`, Q.length, xx, i => `<b>${mnd(Q[i])}</b><br>Eksport: <b>${tall(L[n].eksport[i])} GWh</b><br>Import: <b>${tall(L[n].import[i])} GWh</b>`); });
    $('#flytTab').innerHTML = `<table><thead><tr><th>Netto eksport, TWh</th>${aar.map(a => `<th>${a}</th>`).join('')}</tr></thead><tbody>` + [...navn.map(n => [n, netto[n]]), ['Samlet', tot]].map(([n, a]) => `<tr><td>${n === 'Samlet' ? '<b>Samlet</b>' : n}</td>${aar.map(y => `<td>${tall(ias(a, y), 1)}</td>`).join('')}</tr>`).join('') + `</tbody></table><p class="small muted">${stop ? y1 + stop + '. ' : ''}Negative tall er netto import.</p>`;
  }

  /* ---------- Valg ---------- */
  const trykk = (g, k) => g.querySelectorAll('button').forEach(b => { const p = b === k; b.setAttribute('aria-pressed', p); b.classList.toggle('on', p); });
  function priser() { visDag(); visKalk(); visHist(); }
  const so = $('#soner');
  so.innerHTML = Object.entries(SONER).map(([k, n]) => `<button type="button" data-s="${k}" aria-pressed="${k === S.sone}"><b>${k}</b> ${n}</button>`).join('');
  so.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.sone = b.dataset.s; S.mva = S.sone !== 'NO4'; $('#mva').checked = S.mva;
    $('#mvanote').textContent = S.sone === 'NO4' ? 'Mva. er slått av, siden husholdninger i Nordland, Troms og Finnmark er fritatt for mva. på strøm.' : ''; trykk(so, b); priser(); });
  $('#mva').addEventListener('change', e => { S.mva = e.target.checked; $('#mvanote').textContent = ''; priser(); });
  $('#dager').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.dag = +b.dataset.d; trykk(e.currentTarget, b); visDag(); });
  $('#bolig').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.bolig = b.dataset.b; trykk(e.currentTarget, b);
    const k = $('#kwh'); k.max = S.bolig === 'bolig' ? 5000 : 1000; if (S.bolig !== 'bolig') S.kwh = Math.min(S.kwh, 1000); k.value = S.kwh; visKalk(); visHist(); });
  $('#periode').addEventListener('change', e => { S.periode = e.target.value; visKalk(); });
  $('#kwh').addEventListener('input', e => { S.kwh = +e.target.value; visKalk(); });
  $('#oppdatert').textContent = `Månedstall og kraftflyt går til og med ${dato(D.siste_dag)}. Prisene for i dag og i morgen er alltid ferske.`;
  perioder(); priser(); visFlyt();
  let bredde = innerWidth, ur;
  addEventListener('resize', () => { if (innerWidth === bredde) return; bredde = innerWidth; clearTimeout(ur); ur = setTimeout(() => { priser(); visFlyt(); }, 150); });
  let sistTime = osloNaa().time; setInterval(() => { const t = osloNaa().time; if (t !== sistTime) { sistTime = t; visDag(); } }, 30000);
})();
