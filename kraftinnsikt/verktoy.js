/* Felles tall-, tid- og grafverktøy for sidene i Kraftinnsikt. */
window.KI = (function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const MND = ['jan.', 'feb.', 'mars', 'april', 'mai', 'juni', 'juli', 'aug.', 'sep.', 'okt.', 'nov.', 'des.'];
  const F = { spot: '#08649b', np: '#d9572f', st: '#2a9d8f' };
  const tall = (x, d = 0) => x == null || !isFinite(x) ? 'mangler' : (Math.abs(x) < .5 * 10 ** -d ? 0 : x).toLocaleString('nb-NO', { minimumFractionDigits: d, maximumFractionDigits: d });
  const mnd = m => MND[+m.slice(5) - 1] + ' ' + m.slice(0, 4);
  const dato = d => +d.slice(8) + '. ' + MND[+d.slice(5, 7) - 1] + ' ' + d.slice(0, 4);
  const sum = a => a.reduce((x, y) => x + y, 0);

  // Norsk tid, uansett hvor leseren er
  function osloNaa() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Oslo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { dag: `${p.year}-${p.month}-${p.day}`, time: +p.hour, min: +p.minute };
  }
  const plussDager = (dag, n) => { const d = new Date(dag + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const trykk = (g, k) => g.querySelectorAll('button').forEach(b => { const p = b === k; b.setAttribute('aria-pressed', p); b.classList.toggle('on', p); });
  // Tegner på nytt når bredden endres, ikke når mobilens adresselinje flytter seg
  function vedBredde(f) { let b = innerWidth, ur; addEventListener('resize', () => { if (innerWidth === b) return; b = innerWidth; clearTimeout(ur); ur = setTimeout(f, 150); }); }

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
  return { $, F, MND, tall, mnd, dato, sum, osloNaa, plussDager, trykk, vedBredde, ramme, tegn, tipsrad, linje };
})();
