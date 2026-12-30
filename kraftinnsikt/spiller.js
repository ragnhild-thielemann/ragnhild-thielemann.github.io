/* Strømprisen måned for måned: graf til venstre, kart og hverdagseksempler som endrer seg til høyre. */
(function () {
  'use strict';
  const { $, F, MND, tall, mnd, ramme, tegn, trykk, vedBredde } = window.KI, D = window.KRAFT, K = window.KART, M = D.maaneder;
  const Z = ['NO1', 'NO2', 'NO3', 'NO4', 'NO5'], NAVN = { NO1: 'Sørøst', NO2: 'Sørvest', NO3: 'Midt', NO4: 'Nord', NO5: 'Vest' }, S = { i: M.length - 1, z: 'NO2', k: 'spot' };
  const TING = [['Ti minutter i dusjen', 4], ['Et døgn med panelovn', 24], ['En klesvask på 60 grader', 1], ['Ti mil med elbil', 18]];
  const pris = (z, i) => D.priser[z][S.k][i] * (z === 'NO4' ? 1 : 1 + D.mva), maks = () => Math.max(...Z.flatMap(z => M.map((_, i) => pris(z, i))));
  // Farge etter pris: blå når den er lav, sand i midten, oransje når den er høy
  const bland = (a, b, t) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, t)))) + ')';
  const farge = p => p < 100 ? bland([44, 128, 160], [233, 196, 128], p / 100) : bland([233, 196, 128], [200, 62, 30], (p - 100) / 250);
  const BOBLE = { NO1: [425, 478], NO2: [305, 565], NO3: [385, 340], NO4: [500, 165], NO5: [262, 450] };
  let R, X, top, ur = null;

  function graf() {
    const el = $('#spGraf'); top = maks();
    R = ramme(el, { hoyde: 330, min: Math.min(0, ...Z.flatMap(z => M.map((_, i) => pris(z, i)))), maks: top * 1.05, enhet: 'øre/kWh, snitt per måned' });
    const w = R.bredde / M.length; X = i => R.v + w * (i + .5);
    let o = '';
    Z.filter(z => z !== S.z).forEach(z => o += `<path d="${M.map((_, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + R.y(pris(z, i)).toFixed(1)).join('')}" fill="none" stroke="#b9c6c8" stroke-width="1.3"/>`);
    M.forEach((m, i) => { const p = pris(S.z, i); o += `<rect class="sm" x="${(X(i) - w * .4).toFixed(1)}" y="${R.y(Math.max(0, p)).toFixed(1)}" width="${(w * .8).toFixed(1)}" height="${Math.max(1, Math.abs(R.y(p) - R.y(0))).toFixed(1)}" fill="${farge(p)}"/>`; if (m.endsWith('-01')) o += `<text x="${X(i)}" y="${R.hoyde - 8}" text-anchor="middle">${m.slice(0, 4)}</text>`; });
    tegn(el, R, o, `Strømpris per måned i ${S.z}`, M.length, X, i => `<b>${mnd(M[i])}</b>` + Z.map(z => `<br>${z}: <b>${tall(pris(z, i))}</b>`).join(''));
    el.querySelector('svg').addEventListener('click', e => { const r = el.querySelector('svg').getBoundingClientRect(); stopp(); sett(Math.max(0, Math.min(M.length - 1, Math.floor(((e.clientX - r.left) / r.width * R.B - R.v) / w)))); });
  }
  function kart() {
    $('#spKart').innerHTML = `<svg viewBox="${'165 -10 530 660'}" role="group" aria-label="Velg prisområde"><path d="${K.land.NO}" class="no"/>${Z.map(z => { const [x, y] = BOBLE[z]; return `<g data-z="${z}" role="button" tabindex="0" aria-label="${NAVN[z]}" transform="translate(${x} ${y})"><circle/><text class="p" y="6"></text><text class="n"></text></g>`; }).join('')}</svg>`;
    const valg = e => { const g = e.target.closest('[data-z]'); if (!g || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); S.z = g.dataset.z; graf(); sett(S.i); };
    $('#spKart').addEventListener('click', valg); $('#spKart').addEventListener('keydown', valg);
    $('#spTing').innerHTML = TING.map(([n]) => `<div><span>${n}</span><b></b><i><i></i></i></div>`).join('');
  }
  function sett(i) {
    S.i = i; const p = pris(S.z, i);
    $('#spM').textContent = mnd(M[i]); $('#spP').innerHTML = `${tall(p)}<small>øre/kWh i ${NAVN[S.z].toLowerCase()} (${S.z})</small>`; $('#spI').value = i; $('#spI').setAttribute('aria-valuetext', `${mnd(M[i])}, ${tall(p)} øre`);
    document.querySelectorAll('#spGraf .sm').forEach((r, k) => r.setAttribute('opacity', k === i ? 1 : k < i ? .55 : .25));
    document.querySelectorAll('#spKart g').forEach(g => { const z = g.dataset.z, q = pris(z, i), r = 21 + 27 * Math.sqrt(Math.max(0, q) / top); g.classList.toggle('valgt', z === S.z); g.querySelector('circle').setAttribute('r', r.toFixed(1)); g.querySelector('circle').setAttribute('fill', farge(q)); g.querySelector('.p').textContent = tall(q); const n = g.querySelector('.n'); n.setAttribute('y', (r + 16).toFixed(1)); n.textContent = NAVN[z]; g.setAttribute('aria-label', `${NAVN[z]}, ${tall(q)} øre`); });
    document.querySelectorAll('#spTing>div').forEach((d, k) => { const kr = TING[k][1] * p / 100; d.querySelector('b').textContent = tall(kr, 2) + ' kr'; const b = d.querySelector('i i'); b.style.width = Math.max(0, p / top * 100) + '%'; b.style.background = farge(p); });
  }
  function stopp() { clearInterval(ur); ur = null; $('#spB').textContent = 'Spill av'; }
  $('#spB').addEventListener('click', () => { if (ur) return stopp(); if (S.i === M.length - 1) sett(0); $('#spB').textContent = 'Pause'; ur = setInterval(() => { if (S.i >= M.length - 1) return stopp(); sett(S.i + 1); }, 420); });
  $('#spI').max = M.length - 1; $('#spI').addEventListener('input', e => { stopp(); sett(+e.target.value); });
  $('#spK').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.k = b.dataset.k; trykk(e.currentTarget, b); graf(); sett(S.i); });
  kart(); graf(); sett(S.i); vedBredde(() => { graf(); sett(S.i); });
})();
