/* Diagrammer på canvas med akser, forklaring og pekerinfo. */
(function () {
  const probe = document.body.appendChild(document.createElement('span')); probe.hidden = true;
  const css = v => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; }; // løser opp light-dark()
  const alle = new Set();
  const fmt = (x, d) => { if (!isFinite(x)) return '∞'; const a = Math.abs(x); return x.toFixed(d ?? (a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3)).replace('.', ',').replace(/^-/, '−'); };
  const ticks = (a, b, n) => { const r = (b - a) / n, m = 10 ** Math.floor(Math.log10(r)), s = [1, 2, 5, 10].map(k => k * m).find(k => k >= r * .999), o = []; for (let t = Math.ceil(a / s - 1e-9) * s; t <= b + s * 1e-6; t += s) o.push(Math.abs(t) < s * 1e-9 ? 0 : t); return { o, d: Math.max(0, -Math.floor(Math.log10(s) + 1e-9)) }; };
  /* spec: {tittel, x:[a,b], y:[a,b], xl, yl, lag:[{t:'linje'|'trapp'|'soyle'|'punkt', p:[[x,y]], f:'--s1', b, a, navn, stiplet, w}], xt:[[x,tekst]]} */
  window.graf = function (el, spec) {
    let g = el._graf;
    if (!g) {
      el.classList.add('graf'); el.innerHTML = '<h5></h5><div class="forkl"></div><div class="flate"><canvas role="img"></canvas><div class="tips" hidden></div></div>';
      g = el._graf = { c: el.querySelector('canvas'), tips: el.querySelector('.tips') };
      const ro = new ResizeObserver(() => tegn(el)); ro.observe(el); alle.add(el);
      const flate = el.querySelector('.flate');
      flate.addEventListener('pointermove', e => pek(el, e)); flate.addEventListener('pointerleave', () => { g.tips.hidden = true; g.hx = null; tegn(el); });
    }
    g.s = spec; el.querySelector('h5').textContent = spec.tittel || ''; g.c.setAttribute('aria-label', (spec.tittel || 'Diagram') + (spec.xl ? '. Vannrett: ' + spec.xl : '') + (spec.yl ? '. Loddrett: ' + spec.yl : ''));
    const nv = spec.lag.filter(l => l.navn);
    el.querySelector('.forkl').innerHTML = nv.length > 1 || spec.forkl ? nv.map(l => `<span><i class="${l.t === 'soyle' ? 'fyll' : l.stiplet ? 'stiplet' : ''}" style="--c:var(${l.f})"></i>${esc(l.navn)}</span>`).join('') : '';
    tegn(el);
  };
  function tegn(el) {
    const g = el._graf, s = g.s, W = el.querySelector('.flate').clientWidth, H = s.h || 230; if (!W) return;
    const dpr = Math.min(2, devicePixelRatio || 1), c = g.c.getContext('2d'); g.c.width = W * dpr; g.c.height = H * dpr; g.c.style.height = H + 'px'; c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.font = '13px "Inter", system-ui, sans-serif'; const [y0, y1] = s.y, yt = ticks(y0, y1, 4), L = Math.max(30, ...yt.o.map(t => c.measureText(fmt(t, yt.d)).width + 12)), T = s.yl ? 24 : 10, B = s.xl ? 42 : 24, R = 12;
    const X = x => L + (x - s.x[0]) / (s.x[1] - s.x[0]) * (W - L - R), Y = y => H - B - (y - y0) / (y1 - y0) * (H - T - B); g.X = X; g.Y = Y; g.L = L; g.R = R; g.W = W;
    const dem = css('--dem'), grid = css('--rute');
    c.lineWidth = 1; c.textBaseline = 'middle'; c.textAlign = 'right';
    yt.o.forEach(t => { c.strokeStyle = grid; c.beginPath(); c.moveTo(L, Y(t)); c.lineTo(W - R, Y(t)); c.stroke(); c.fillStyle = dem; c.fillText(fmt(t, yt.d), L - 7, Y(t)); });
    c.textAlign = 'center'; c.textBaseline = 'top';
    if (s.xt) { let sist = -99; s.xt.forEach(([x, t]) => { const w = c.measureText(t).width; if (X(x) - w / 2 > sist + 6) { c.fillText(t, X(x), H - B + 7); sist = X(x) + w / 2; } }); }
    else { const xt = ticks(s.x[0], s.x[1], W < 380 ? 4 : 7); xt.o.forEach(t => c.fillText(fmt(t, xt.d), Math.min(X(t), W - R - 6), H - B + 7)); }
    if (s.xl) c.fillText(s.xl, (L + W - R) / 2, H - 17); if (s.yl) { c.textAlign = 'left'; c.fillText(s.yl, 2, 3); }
    c.save(); c.beginPath(); c.rect(L - 1, T - 4, W - L - R + 3, H - T - B + 5); c.clip();
    s.lag.forEach(l => {
      const f = css(l.f); c.globalAlpha = l.a ?? 1; c.strokeStyle = c.fillStyle = f; c.lineWidth = l.w || 2; c.lineJoin = 'round'; c.setLineDash(l.stiplet ? [6, 4] : []);
      if (l.t === 'soyle') { const w = Math.max(1, Math.min(46, Math.abs(X(l.b) - X(0)) - 2)); l.p.forEach(([x, y]) => { const h = Y(Math.max(0, y0)) - Y(y); if (h > 0) { c.beginPath(); c.roundRect(X(x) - w / 2, Y(y), w, h, [Math.min(4, w / 3, h), Math.min(4, w / 3, h), 0, 0]); c.fill(); } }); }
      else if (l.t === 'punkt') l.p.forEach(([x, y]) => { c.beginPath(); c.arc(X(x), Y(y), l.r || 4, 0, 7); c.fill(); });
      else { c.beginPath(); l.p.forEach(([x, y], i) => { if (!i) c.moveTo(X(x), Y(y)); else { if (l.t === 'trapp') c.lineTo(X(x), Y(l.p[i - 1][1])); c.lineTo(X(x), Y(y)); } }); c.stroke(); }
    });
    c.restore(); c.setLineDash([]); c.globalAlpha = 1; c.strokeStyle = css('--akse'); c.lineWidth = 1; c.beginPath(); c.moveTo(L, Y(Math.max(y0, 0))); c.lineTo(W - R, Y(Math.max(y0, 0))); c.stroke();
    if (g.hx != null) { c.strokeStyle = dem; c.beginPath(); c.moveTo(X(g.hx), T); c.lineTo(X(g.hx), H - B); c.stroke(); }
  }
  function pek(el, e) {
    const g = el._graf, s = g.s, r = g.c.getBoundingClientRect(), px = e.clientX - r.left, x = s.x[0] + (px - g.L) / (g.W - g.L - g.R) * (s.x[1] - s.x[0]), lag = s.lag.filter(l => l.navn && l.p.length && l.t !== 'punkt'); if (!lag.length || x < s.x[0] - .5 || x > s.x[1] + .5) { g.tips.hidden = true; return; }
    const nær = l => { if (l.t === 'trapp') { let b = l.p[0]; for (const q of l.p) { if (q[0] <= x) b = q; else break; } return b; } return l.p.reduce((b, q) => Math.abs(q[0] - x) < Math.abs(b[0] - x) ? q : b); };
    const v = lag.map(l => [l, nær(l)]), x0 = v[0][0].t === 'trapp' ? x : v[0][1][0]; g.hx = x0; tegn(el);
    const xn = s.xt && s.xt.find(t => t[0] === x0);
    g.tips.innerHTML = `<b>${esc(xn ? xn[1] : (s.xn || 'x') + ' = ' + fmt(x0))}</b>` + v.slice(0, 7).map(([l, q]) => `<div><i style="--c:var(${l.f})"></i>${esc(l.navn)}: ${fmt(q[1], s.yd)}</div>`).join('');
    g.tips.hidden = false; const w = g.tips.offsetWidth; g.tips.style.left = Math.max(0, Math.min(g.X(x0) + 12 + w > g.W ? g.X(x0) - w - 12 : g.X(x0) + 12, g.W - w)) + 'px';
  }
  const omtegn = () => alle.forEach(el => el.isConnected ? tegn(el) : alle.delete(el));
  new MutationObserver(omtegn).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change', omtegn); document.fonts?.ready.then(omtegn);
  window.fmt = fmt; window.cssv = css;
})();
