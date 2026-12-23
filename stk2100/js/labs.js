/* Interaktive modeller (Plotly). Hver modell: kontroller -> draw(v, els, info, ctx).
   v: verdier fra glidebrytere/valg, els: plottfelt, info: tekstfelt (KaTeX tillatt), ctx: {seed, state, ev}. */
(function () {
  'use strict';
  const A = window.STAT; const R = String.raw; const { fm, fk, lin, mean, mse } = A;
  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim() || '#333';
  const C = () => ({ acc: css('--accent'), ink: css('--ink'), mut: css('--faint'), line: css('--line'), ok: css('--ok'), bad: css('--bad'), warn: css('--warn'), gen: css('--gen'), uio: css('--uio') });
  const PAL = ['#1f5c73', '#c2410c', '#2f7a4b', '#7a3e8f', '#a2620f', '#2f5fb3', '#8a929b', '#a33a3a'];
  function plot(el, tr, lay) {
    const c = C(); const base = { paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)', font: { family: 'system-ui, sans-serif', size: 12.5, color: c.ink },
      margin: { l: 52, r: 14, t: 10, b: 44 }, legend: { orientation: 'h', y: 1.13, x: 0 }, hovermode: 'closest', dragmode: false, height: 360 };
    const ax = a => Object.assign({ zeroline: false, gridcolor: c.line, linecolor: c.mut, showline: true, ticks: 'outside', separatethousands: false }, a || {});
    lay = Object.assign(base, lay || {}); lay.xaxis = ax(lay.xaxis); lay.yaxis = ax(lay.yaxis);
    window.Plotly.react(el, tr, lay, { displayModeBar: false, responsive: true, locale: 'no' });
  }
  const Ln = (x, y, name, color, o = {}) => Object.assign({ x, y, name, mode: 'lines', line: { color, width: o.w || 2.4, dash: o.dash || 'solid', shape: o.shape || 'linear' }, opacity: o.op || 1, hoverinfo: o.hover || 'skip', showlegend: name !== undefined && name !== '' }, o.extra || {});
  const Pts = (x, y, name, color, o = {}) => Object.assign({ x, y, name, mode: 'markers', marker: { color, size: o.size || 6, opacity: o.op || 0.75, symbol: o.sym || 'circle', line: o.lw ? { width: o.lw, color: o.lc || '#fff' } : undefined }, hoverinfo: 'skip', showlegend: name !== undefined && name !== '' }, o.extra || {});
  const VL = (x, y0, y1, color, dash = 'dot', name) => Ln([x, x], [y0, y1], name, color, { w: 1.6, dash });
  const truth = x => Math.sin(2 * Math.PI * x) + 0.6 * x; // sann f for 1D-eksemplene
  function data1d(seed, n, sig, f = truth) { const r = A.rng(seed); const x = Array.from({ length: n }, () => r.u()); return { x, y: x.map(t => f(t) + sig * r.n()) }; }
  const grid = lin(0, 1, 201);
  const knnPred = (x, y, t, k) => { const d = x.map((v, i) => [Math.abs(v - t), y[i]]).sort((a, b) => a[0] - b[0]); let s = 0; for (let i = 0; i < k; i++) s += d[i][1]; return s / k; };
  function polyFit(x, y, d, lam = 0) { const X = x.map(t => A.cheb(2 * t - 1, d)); const b = A.lstsq(X, y, lam); return t => A.cheb(2 * t - 1, d).reduce((s, v, j) => s + v * b[j], 0); }
  const cvFolds = (n, K, seed) => { const r = A.rng(seed); const idx = r.shuffle(Array.from({ length: n }, (_, i) => i)); return Array.from({ length: K }, (_, k) => idx.filter((_, i) => i % K === k)); };
  const sigmoid = z => 1 / (1 + Math.exp(-z));

  const LABS = [
  /* ---------------- Modul 1 ---------------- */
  { id: 'knn', mod: 'm01', title: 'K-nærmeste naboer og fleksibilitet', plots: 2,
    intro: 'Endre $k$, støyen og antall observasjoner. Liten $k$ gir en ujevn kurve som følger dataene (lav bias, høy varians); stor $k$ gir en glatt kurve (høy bias, lav varians). Den nederste figuren viser trenings- og testfeil for alle $k$.',
    ctrls: [{ id: 'k', l: 'Antall naboer k', min: 1, max: 60, step: 1, v: 10 }, { id: 'n', l: 'Observasjoner n', min: 20, max: 300, step: 10, v: 100 }, { id: 'sig', l: 'Støy σ', min: 0.05, max: 1, step: 0.05, v: 0.4 }],
    btns: [{ id: 'nye', l: 'Nye data' }],
    draw(v, els, info, ctx) {
      const { k, n, sig } = v; const K = Math.min(k, n); const D = data1d(ctx.seed, n, sig), Te = data1d(ctx.seed + 999, 400, sig); const c = C();
      const fit = grid.map(t => knnPred(D.x, D.y, t, K));
      plot(els[0], [Pts(D.x, D.y, 'Data', c.mut), Ln(grid, grid.map(truth), 'Sann f', c.ink, { dash: 'dash', w: 1.6 }), Ln(grid, fit, `kNN, k = ${K}`, c.acc, { shape: 'hv' })], { xaxis: { title: 'x' }, yaxis: { title: 'y' } });
      // feilkurver for alle k (sorterte nabolister + prefikssummer)
      const kmax = Math.min(60, n); const cum = pts => pts.map(t => { const d = D.x.map((v2, i) => [Math.abs(v2 - t), D.y[i]]).sort((a, b) => a[0] - b[0]); const s = [0]; for (let i = 0; i < kmax; i++) s.push(s[i] + d[i][1]); return s; });
      const ctr = cum(D.x), cte = cum(Te.x); const ks = Array.from({ length: kmax }, (_, i) => i + 1);
      const tr = ks.map(kk => mean(D.y.map((yy, i) => (yy - ctr[i][kk] / kk) ** 2))), te = ks.map(kk => mean(Te.y.map((yy, i) => (yy - cte[i][kk] / kk) ** 2)));
      const best = ks[te.indexOf(Math.min(...te))]; const ymax = Math.max(...te.slice(0), sig * sig * 3);
      plot(els[1], [Ln(ks, tr, 'Treningsfeil', c.ok), Ln(ks, te, 'Testfeil', c.acc), Ln([1, kmax], [sig * sig, sig * sig], 'Irredusibel feil σ²', c.mut, { dash: 'dot', w: 1.4 }), VL(K, 0, ymax, c.ink)],
        { xaxis: { title: 'k (fleksibiliteten øker mot venstre)', autorange: 'reversed' }, yaxis: { title: 'MSE', range: [0, ymax] }, height: 300 });
      info.innerHTML = R`<p>Med $k=${K}$: treningsfeil <b>${fm(tr[K - 1])}</b>, testfeil <b>${fm(te[K - 1])}</b>. Lavest testfeil ved $k=${best}$ (${fm(Math.min(...te))}). Testfeilen kan aldri komme under $\sigma^2=${fk(sig * sig)}$.</p><p class="small muted">Prøv: sett $k=1$ – treningsfeilen blir 0, men testfeilen er høy. Øk støyen: da lønner det seg med større $k$.</p>`;
    } },
  { id: 'biasvar', mod: 'm01', title: 'Bias og varians, simulert', plots: 2,
    intro: 'Vi trekker 40 treningssett fra samme modell og tilpasser et polynom av valgt grad til hvert. De tynne kurvene viser hvor mye tilpasningen varierer (varians); avstanden mellom gjennomsnittskurven og den sanne $f$ er biasen.',
    ctrls: [{ id: 'd', l: 'Polynomgrad', min: 0, max: 10, step: 1, v: 3 }, { id: 'n', l: 'Observasjoner per sett', min: 15, max: 100, step: 5, v: 30 }, { id: 'sig', l: 'Støy σ', min: 0.1, max: 1, step: 0.05, v: 0.4 }],
    btns: [{ id: 'nye', l: 'Nye simuleringer' }],
    draw(v, els, info, ctx) {
      const { d, n, sig } = v; const c = C(); const S = 40, g = lin(0, 1, 101), ft = g.map(truth);
      const key = `${n}|${sig}|${ctx.seed}`; if (ctx.state.key !== key) { ctx.state.key = key; ctx.state.sets = Array.from({ length: S }, (_, s) => data1d(ctx.seed * 100 + s, n, sig)); ctx.state.cache = {}; }
      const fitsFor = dd => ctx.state.cache[dd] || (ctx.state.cache[dd] = ctx.state.sets.map(D => { const f = polyFit(D.x, D.y, dd); return g.map(f); }));
      const stats = dd => { const F = fitsFor(dd); const m = g.map((_, j) => mean(F.map(r => r[j]))); const b2 = mean(g.map((_, j) => (m[j] - ft[j]) ** 2)); const va = mean(g.map((_, j) => mean(F.map(r => (r[j] - m[j]) ** 2)))); return { m, b2, va }; };
      const F = fitsFor(d), st = stats(d);
      const tr = F.slice(0, 25).map(r => Ln(g, r, '', c.acc, { w: 1, op: 0.22 }));
      plot(els[0], tr.concat([Ln(g, st.m, 'Gjennomsnitt av tilpasningene', c.acc, { w: 3 }), Ln(g, ft, 'Sann f', c.ink, { dash: 'dash', w: 1.8 })]), { xaxis: { title: 'x' }, yaxis: { title: 'y', range: [-2, 2.2] } });
      const ds = Array.from({ length: 11 }, (_, i) => i), all = ds.map(stats);
      plot(els[1], [Ln(ds, all.map(s => s.b2), 'Kvadrert bias', c.bad), Ln(ds, all.map(s => s.va), 'Varians', c.gen), Ln(ds, all.map(s => s.b2 + s.va + sig * sig), 'Forventet testfeil', c.acc, { w: 3 }), Ln(ds, ds.map(() => sig * sig), 'σ²', c.mut, { dash: 'dot', w: 1.4 }), VL(d, 0, 1.5, c.ink)],
        { xaxis: { title: 'Polynomgrad (fleksibilitet)' }, yaxis: { title: 'Snitt over x', range: [0, Math.min(1.5, Math.max(...all.map(s => s.b2 + s.va + sig * sig)) * 1.1)] }, height: 300 });
      const bestd = ds[all.map(s => s.b2 + s.va).indexOf(Math.min(...all.map(s => s.b2 + s.va)))];
      info.innerHTML = R`<p>Grad ${d}: kvadrert bias <b>${fm(st.b2)}</b> + varians <b>${fm(st.va)}</b> + $\sigma^2=${fk(sig * sig)}$ gir forventet testfeil <b>${fm(st.b2 + st.va + sig * sig)}</b>. Beste grad her: ${bestd}.</p><p class="small muted">Lav grad: kurvene er like hverandre, men treffer feil (bias). Høy grad: i snitt riktig, men hver tilpasning svinger kraftig (varians), særlig i endene. Flere observasjoner flytter optimum mot høyere grad.</p>`;
    } },

  /* ---------------- Modul 2 ---------------- */
  { id: 'olsinf', mod: 'm02', title: 'Enkel lineær regresjon: estimat, konfidens- og prediksjonsintervall', plots: 1,
    intro: 'Data fra $y=1+\\beta_1x+\\varepsilon$. Det mørke båndet er 95 % konfidensintervall for $\\E(y\\mid x)$, det lyse er 95 % prediksjonsintervall for en ny observasjon. Flytt $x_0$ og se hvordan intervallene blir bredere langt fra $\\bar x$.',
    ctrls: [{ id: 'n', l: 'Observasjoner n', min: 5, max: 150, step: 1, v: 20 }, { id: 'sig', l: 'Støy σ', min: 0.2, max: 4, step: 0.1, v: 1.5 }, { id: 'b1', l: 'Sann helning β₁', min: -1, max: 1.5, step: 0.05, v: 0.5 }, { id: 'x0', l: 'Punkt x₀', min: 0, max: 10, step: 0.1, v: 8 }],
    btns: [{ id: 'nye', l: 'Nye data' }],
    draw(v, els, info, ctx) {
      const { n, sig, b1, x0 } = v; const c = C(); const r = A.rng(ctx.seed); const x = Array.from({ length: n }, () => 1 + 8 * r.u()), y = x.map(t => 1 + b1 * t + sig * r.n());
      const xb = mean(x), yb = mean(y), Sxx = A.sum(x.map(t => (t - xb) ** 2)), Sxy = A.sum(x.map((t, i) => (t - xb) * (y[i] - yb)));
      const bh = Sxy / Sxx, ah = yb - bh * xb, rss = A.sum(y.map((v2, i) => (v2 - ah - bh * x[i]) ** 2)), s = Math.sqrt(rss / (n - 2)), tq = A.qt(0.975, n - 2);
      const g = lin(0, 10, 101), se = t => s * Math.sqrt(1 / n + (t - xb) ** 2 / Sxx), sp = t => s * Math.sqrt(1 + 1 / n + (t - xb) ** 2 / Sxx);
      const band = (f, name, col, op) => ({ x: g.concat(g.slice().reverse()), y: g.map(t => ah + bh * t + tq * f(t)).concat(g.slice().reverse().map(t => ah + bh * t - tq * f(t))), fill: 'toself', mode: 'lines', line: { width: 0 }, fillcolor: col, opacity: op, name, hoverinfo: 'skip' });
      plot(els[0], [band(sp, '95 % prediksjonsintervall', c.acc, 0.12), band(se, '95 % konfidensintervall', c.acc, 0.3), Pts(x, y, 'Data', c.ink, { size: 6, op: 0.7 }), Ln(g, g.map(t => ah + bh * t), 'Tilpasset linje', c.acc), Ln(g, g.map(t => 1 + b1 * t), 'Sann linje', c.bad, { dash: 'dash', w: 1.6 }), VL(x0, -50, 50, c.mut)],
        { xaxis: { title: 'x', range: [0, 10] }, yaxis: { title: 'y', range: [Math.min(...y) - 3, Math.max(...y) + 3] }, height: 400 });
      const seb = s / Math.sqrt(Sxx), t = bh / seb, p = 2 * (1 - A.pt(Math.abs(t), n - 2)), R2 = 1 - rss / A.sum(y.map(v2 => (v2 - yb) ** 2));
      const y0 = ah + bh * x0;
      info.innerHTML = R`<p>$\hat\beta_0=${fk(ah)}$, $\hat\beta_1=${fk(bh)}$ med $\widehat{\mathrm{SE}}(\hat\beta_1)=${fk(seb)}$, $t=${fk(t, 2)}$, $p=${fk(p, 4)}$, $R^2=${fk(R2)}$, $\hat\sigma=${fk(s)}$ ($t_{${n - 2};0{,}975}=${fk(tq)}$).</p>
        <p>I $x_0=${fk(x0, 1)}$: $\hat y_0=${fk(y0)}$. KI: $[${fk(y0 - tq * se(x0))},\ ${fk(y0 + tq * se(x0))}]$. PI: $[${fk(y0 - tq * sp(x0))},\ ${fk(y0 + tq * sp(x0))}]$.</p>
        <p class="small muted">KI krymper mot null når $n$ øker; PI krymper bare mot $\pm1{,}96\sigma$. Begge er smalest i $x_0=\bar x=${fk(xb, 2)}$.</p>`;
    } },
  { id: 'kollin', mod: 'm02', title: 'Kollinearitet: hvorfor koeffisientene blir ustabile', plots: 1,
    intro: 'To standardiserte kovariater med korrelasjon $\\rho$ og sann modell $y=x_1+x_2+\\varepsilon$. Hvert punkt er $(\\hat\\beta_1,\\hat\\beta_2)$ fra ett simulert datasett. Øk $\\rho$ og se skyen strekke seg langs linjen $\\beta_1+\\beta_2=2$.',
    ctrls: [{ id: 'rho', l: 'Korrelasjon ρ', min: 0, max: 0.99, step: 0.01, v: 0.8 }, { id: 'n', l: 'Observasjoner n', min: 20, max: 300, step: 10, v: 50 }],
    btns: [{ id: 'nye', l: 'Nye simuleringer' }],
    draw(v, els, info, ctx) {
      const { rho, n } = v; const c = C(); const r = A.rng(ctx.seed); const B1 = [], B2 = [];
      for (let s = 0; s < 300; s++) { const X = [], y = []; for (let i = 0; i < n; i++) { const z0 = r.n(), z1 = r.n(); const x1 = z0, x2 = rho * z0 + Math.sqrt(1 - rho * rho) * z1; X.push([1, x1, x2]); y.push(x1 + x2 + r.n()); } const b = A.lstsq(X, y); B1.push(b[1]); B2.push(b[2]); }
      const sd = a => Math.sqrt(mean(a.map(t => (t - mean(a)) ** 2))); const cor = mean(B1.map((t, i) => (t - mean(B1)) * (B2[i] - mean(B2)))) / (sd(B1) * sd(B2));
      const L = 2.2; plot(els[0], [Pts(B1, B2, 'Estimater fra 300 datasett', c.acc, { size: 5, op: 0.5 }), Pts([1], [1], 'Sann verdi (1, 1)', c.bad, { size: 12, sym: 'x' }), Ln([1 - L, 1 + L], [1 + L, 1 - L], 'β₁ + β₂ = 2', c.mut, { dash: 'dot', w: 1.4 })],
        { xaxis: { title: 'β̂₁', range: [1 - L, 1 + L] }, yaxis: { title: 'β̂₂', range: [1 - L, 1 + L], scaleanchor: 'x' }, height: 420 });
      const vif = 1 / (1 - rho * rho);
      info.innerHTML = R`<p>$\mathrm{VIF}=1/(1-\rho^2)=${fk(vif, 2)}$, så $\mathrm{SE}(\hat\beta_j)$ blir $\sqrt{\mathrm{VIF}}=${fk(Math.sqrt(vif), 2)}$ ganger større enn med ukorrelerte kovariater. Teori: $\mathrm{SD}(\hat\beta_1)\approx1/\sqrt{n(1-\rho^2)}=${fk(1 / Math.sqrt(n * (1 - rho * rho)))}$; simulert: ${fm(sd(B1))}. Korrelasjonen mellom $\hat\beta_1$ og $\hat\beta_2$: ${fm(cor, 2)} (teori $-\rho$).</p><p class="small muted">Summen $\hat\beta_1+\hat\beta_2$ er godt bestemt; fordelingen mellom dem er det ikke. Det er derfor ridge hjelper: den demper nettopp retningen langs den stiplede linjen.</p>`;
    } },

  /* ---------------- Modul 3 ---------------- */
  { id: 'cvpoly', mod: 'm03', title: 'Treningsfeil, kryssvalidering og testfeil', plots: 2,
    intro: 'Polynomregresjon med økende grad. Treningsfeilen synker alltid, mens 10-fold kryssvalidering og testfeilen (på 1000 nye punkter) er U-formet. Legg merke til hvor godt CV følger testfeilen.',
    ctrls: [{ id: 'd', l: 'Polynomgrad', min: 1, max: 14, step: 1, v: 4 }, { id: 'n', l: 'Observasjoner n', min: 20, max: 200, step: 10, v: 50 }, { id: 'sig', l: 'Støy σ', min: 0.1, max: 1, step: 0.05, v: 0.4 }],
    btns: [{ id: 'nye', l: 'Nye data' }],
    draw(v, els, info, ctx) {
      const { d, n, sig } = v; const c = C(); const D = data1d(ctx.seed, n, sig), Te = data1d(ctx.seed + 7, 1000, sig); const folds = cvFolds(n, 10, ctx.seed + 3);
      const key = `${n}|${sig}|${ctx.seed}`; if (ctx.state.key !== key) { ctx.state.key = key; const ds = Array.from({ length: 14 }, (_, i) => i + 1);
        ctx.state.curves = ds.map(dd => { const f = polyFit(D.x, D.y, dd); const tr = mse(D.y, D.x.map(f)), te = mse(Te.y, Te.x.map(f));
          const fe = folds.map(fo => { const inF = new Set(fo); const xi = D.x.filter((_, i) => !inF.has(i)), yi = D.y.filter((_, i) => !inF.has(i)); const g2 = polyFit(xi, yi, dd); return mean(fo.map(i => (D.y[i] - g2(D.x[i])) ** 2)); });
          const cv = mean(fe), se = Math.sqrt(mean(fe.map(e => (e - cv) ** 2)) * 10 / 9 / 10); return { dd, tr, te, cv, se }; }); }
      const cu = ctx.state.curves, f = polyFit(D.x, D.y, d);
      plot(els[0], [Pts(D.x, D.y, 'Data', c.mut), Ln(grid, grid.map(truth), 'Sann f', c.ink, { dash: 'dash', w: 1.6 }), Ln(grid, grid.map(f), `Grad ${d}`, c.acc)], { xaxis: { title: 'x' }, yaxis: { title: 'y', range: [-2, 2.3] } });
      const ds = cu.map(o => o.dd), ymax = Math.min(Math.max(...cu.map(o => o.te)) * 1.1, 2);
      plot(els[1], [Ln(ds, cu.map(o => o.tr), 'Treningsfeil', c.ok), Ln(ds, cu.map(o => o.cv), '10-fold CV', c.gen, { extra: { error_y: { type: 'data', array: cu.map(o => o.se), visible: true, color: c.gen, thickness: 1 } } }), Ln(ds, cu.map(o => o.te), 'Testfeil', c.acc, { w: 3 }), Ln([1, 14], [sig * sig, sig * sig], 'σ²', c.mut, { dash: 'dot', w: 1.3 }), VL(d, 0, ymax, c.ink)],
        { xaxis: { title: 'Polynomgrad' }, yaxis: { title: 'MSE', range: [0, ymax] }, height: 300 });
      const o = cu[d - 1], bcv = cu.reduce((a, b) => (b.cv < a.cv ? b : a)), thr = bcv.cv + bcv.se, one = cu.find(x => x.cv <= thr);
      info.innerHTML = R`<p>Grad ${d}: trening ${fm(o.tr)}, CV ${fm(o.cv)} (SE ${fm(o.se)}), test ${fm(o.te)}. CV velger grad <b>${bcv.dd}</b>; én-SE-regelen velger grad <b>${one.dd}</b> (laveste grad med CV under ${fm(thr)}).</p><p class="small muted">Treningsfeilen ville alltid valgt høyeste grad. CV-kurven er støyete; klikk «Nye data» og se at valgt grad kan endre seg.</p>`;
    } },
  { id: 'rlsti', mod: 'm03', title: 'Ridge- og lassostien med kryssvalidering', plots: 2,
    intro: 'Åtte standardiserte kovariater med parvis korrelasjon $\\rho$; bare de tre første har effekt ($\\beta=(3,\\,-2,\\,1{,}5,\\,0,\\dots,0)$). Kriteriet er $\\mathrm{RSS}+\\lambda\\sum\\beta_j^2$ (ridge) eller $\\mathrm{RSS}+\\lambda\\sum|\\beta_j|$ (lasso). Dra $\\lambda$ og se koeffisientene krympe.',
    sel: [{ id: 'met', l: 'Metode', o: [['lasso', 'Lasso'], ['ridge', 'Ridge']] }],
    ctrls: [{ id: 'll', l: 'log₁₀ λ', min: -1, max: 3.5, step: 0.05, v: 1.5 }, { id: 'rho', l: 'Korrelasjon ρ', min: 0, max: 0.95, step: 0.05, v: 0.5 }, { id: 'n', l: 'Observasjoner n', min: 20, max: 200, step: 10, v: 60 }],
    btns: [{ id: 'nye', l: 'Nye data' }],
    draw(v, els, info, ctx) {
      const { met, ll, rho, n } = v; const c = C(); const p = 8, beta = [3, -2, 1.5, 0, 0, 0, 0, 0];
      const key = `${rho}|${n}|${ctx.seed}|${met}`;
      if (ctx.state.key !== key) { ctx.state.key = key; const r = A.rng(ctx.seed); const gen = m => { const X = [], y = []; for (let i = 0; i < m; i++) { const z0 = r.n(); const row = beta.map(() => Math.sqrt(rho) * z0 + Math.sqrt(1 - rho) * r.n()); X.push(row); y.push(row.reduce((s, x, j) => s + x * beta[j], 0) + 3 * r.n()); } return { X, y }; };
        const D = gen(n), Te = gen(1000); const mu = beta.map((_, j) => mean(D.X.map(rw => rw[j]))), sd = beta.map((_, j) => Math.sqrt(mean(D.X.map(rw => (rw[j] - mu[j]) ** 2)))), yb = mean(D.y);
        const std = X => X.map(rw => rw.map((x, j) => (x - mu[j]) / sd[j])); const Xs = std(D.X), ys = D.y.map(t => t - yb), Xt = std(Te.X);
        const L = lin(-1, 3.5, 46).map(t => 10 ** t).reverse();
        const fitPath = (X, y) => { let b = null; return L.map(l => { b = met === 'lasso' ? A.lasso(X, y, l, b) : A.lstsq(X, y, l); return b.slice(); }); };
        const path = fitPath(Xs, ys); const folds = cvFolds(n, 10, ctx.seed + 5);
        const cvE = L.map(() => []); folds.forEach(fo => { const inF = new Set(fo); const Xi = Xs.filter((_, i) => !inF.has(i)), yi = ys.filter((_, i) => !inF.has(i)); const P = fitPath(Xi, yi); P.forEach((b, li) => cvE[li].push(mean(fo.map(i => (ys[i] - Xs[i].reduce((s, x, j) => s + x * b[j], 0)) ** 2)))); });
        const cv = cvE.map(e => mean(e)), cse = cvE.map((e, i) => Math.sqrt(mean(e.map(x => (x - cv[i]) ** 2)) / 9));
        const te = path.map(b => mean(Te.y.map((yy, i) => (yy - yb - Xt[i].reduce((s, x, j) => s + x * b[j], 0)) ** 2)));
        const ev = A.eigSym(A.xtx(Xs)).values; ctx.state.d = { L, path, cv, cse, te, Xs, ys, ev, sd };
      }
      const S = ctx.state.d, lam = 10 ** ll, b = met === 'lasso' ? A.lasso(S.Xs, S.ys, lam) : A.lstsq(S.Xs, S.ys, lam); const lx = S.L.map(l => Math.log10(l));
      const yr = [Math.min(...S.path.flat(), 0) * 1.1 - 0.2, Math.max(...S.path.flat()) * 1.1 + 0.2];
      plot(els[0], beta.map((_, j) => Ln(lx, S.path.map(pp => pp[j]), j < 3 ? `x${j + 1}` : (j === 3 ? 'støyvariabler' : ''), j < 3 ? PAL[j] : c.mut, { w: j < 3 ? 2.4 : 1.2 })).concat([VL(ll, yr[0], yr[1], c.ink)]),
        { xaxis: { title: 'log₁₀ λ' }, yaxis: { title: 'Koeffisient (standardisert skala)', range: yr }, height: 340 });
      const imin = S.cv.indexOf(Math.min(...S.cv)), thr = S.cv[imin] + S.cse[imin]; let i1 = imin; for (let i = 0; i < S.L.length; i++) if (S.cv[i] <= thr) { i1 = i; break; }
      const ymax = Math.max(...S.cv) * 1.05;
      plot(els[1], [Ln(lx, S.cv, '10-fold CV', c.gen, { extra: { error_y: { type: 'data', array: S.cse, visible: true, color: c.gen, thickness: 1 } } }), Ln(lx, S.te, 'Testfeil', c.acc), VL(ll, 0, ymax, c.ink), VL(lx[imin], 0, ymax, c.gen, 'dash')],
        { xaxis: { title: 'log₁₀ λ' }, yaxis: { title: 'MSE', range: [Math.min(...S.te, ...S.cv) * 0.9, ymax] }, height: 280 });
      const nz = b.filter(t => Math.abs(t) > 1e-8).length, df = met === 'lasso' ? nz : A.sum(S.ev.map(e => e / (e + lam)));
      info.innerHTML = R`<p>$\lambda=${fk(lam, lam < 1 ? 3 : 1)}$: $\hat\beta=(${b.map(t => fk(t, 2)).join(';\\ ')})$. ${met === 'lasso' ? `${nz} av 8 koeffisienter er ulik null.` : 'Ingen koeffisient blir eksakt null.'} Effektive frihetsgrader: ${fm(df, 2)}.</p><p>CV-minimum ved $\log_{10}\lambda=${fk(lx[imin], 2)}$; én-SE-regelen gir $\log_{10}\lambda=${fk(lx[i1], 2)}$.</p><p class="small muted">Koeffisientene er på standardisert skala (kovariatene har standardavvik 1). Med høy $\rho$ blir lasso-stiene mer urolige: korrelerte kovariater konkurrerer om å komme inn.</p>`;
    } },
  { id: 'geometri', mod: 'm03', title: 'Geometrien bak ridge og lasso', plots: 1,
    intro: 'Ellipsene er nivåkurver for RSS rundt minste kvadraters løsning $\\hat\\beta$. Løsningen med budsjett $s$ er der den minste ellipsen berører området $\\beta_1^2+\\beta_2^2\\le s^2$ (ridge) eller $|\\beta_1|+|\\beta_2|\\le s$ (lasso). Lasso treffer ofte et hjørne, og da blir en koeffisient eksakt null.',
    sel: [{ id: 'norm', l: 'Begrensning', o: [['l1', 'Lasso (diamant)'], ['l2', 'Ridge (sirkel)']] }],
    ctrls: [{ id: 's', l: 'Budsjett s', min: 0.1, max: 4, step: 0.05, v: 1.2 }, { id: 'b1', l: 'β̂₁ (minste kvadrater)', min: -1, max: 4, step: 0.1, v: 2.5 }, { id: 'b2', l: 'β̂₂ (minste kvadrater)', min: -1, max: 4, step: 0.1, v: 1 }, { id: 'r', l: 'Korrelasjon i XᵀX', min: -0.9, max: 0.9, step: 0.05, v: 0.4 }],
    draw(v, els, info) {
      const { norm, s, b1, b2, r } = v; const c = C(); const G = [[1, r], [r, 1]]; const Q = (x, y) => { const d1 = x - b1, d2 = y - b2; return d1 * d1 + 2 * r * d1 * d2 + d2 * d2; };
      const inside = norm === 'l1' ? Math.abs(b1) + Math.abs(b2) <= s : Math.hypot(b1, b2) <= s; let sol = [b1, b2];
      if (!inside) { let best = Infinity; for (let i = 0; i < 4000; i++) { const t = 2 * Math.PI * i / 4000; let x, y; if (norm === 'l2') { x = s * Math.cos(t); y = s * Math.sin(t); } else { const ct = Math.cos(t), st = Math.sin(t), m = Math.abs(ct) + Math.abs(st); x = s * ct / m; y = s * st / m; } const q = Q(x, y); if (q < best) { best = q; sol = [x, y]; } } }
      const E = A.eigSym(G); const ell = lev => { const t = lin(0, 2 * Math.PI, 160); return { x: t.map(a => b1 + Math.sqrt(lev) * (E.vectors[0][0] * Math.cos(a) / Math.sqrt(E.values[0]) + E.vectors[1][0] * Math.sin(a) / Math.sqrt(E.values[1]))), y: t.map(a => b2 + Math.sqrt(lev) * (E.vectors[0][1] * Math.cos(a) / Math.sqrt(E.values[0]) + E.vectors[1][1] * Math.sin(a) / Math.sqrt(E.values[1]))) }; };
      const q0 = Q(sol[0], sol[1]); const levels = inside ? [0.3, 1, 2.5] : [q0, q0 * 2.2, q0 * 4];
      const reg = norm === 'l2' ? (() => { const t = lin(0, 2 * Math.PI, 200); return { x: t.map(a => s * Math.cos(a)), y: t.map(a => s * Math.sin(a)) }; })() : { x: [s, 0, -s, 0, s], y: [0, s, 0, -s, 0] };
      const tr = [{ x: reg.x, y: reg.y, fill: 'toself', mode: 'lines', line: { color: c.acc, width: 1.5 }, fillcolor: c.acc, opacity: 0.18, name: 'Tillatt område', hoverinfo: 'skip' }];
      levels.forEach((lv, i) => { const e = ell(lv); tr.push(Ln(e.x, e.y, i === 0 ? 'RSS-nivåkurver' : '', c.bad, { w: i === 0 ? 2.2 : 1.1, dash: i === 0 ? 'solid' : 'dot' })); });
      tr.push(Pts([b1], [b2], 'β̂ (minste kvadrater)', c.bad, { size: 10 }), Pts([sol[0]], [sol[1]], 'Løsning', c.acc, { size: 13, sym: 'diamond' }));
      plot(els[0], tr, { xaxis: { title: 'β₁', range: [-4.5, 4.5], zeroline: true, zerolinecolor: c.mut }, yaxis: { title: 'β₂', range: [-4.5, 4.5], scaleanchor: 'x', zeroline: true, zerolinecolor: c.mut }, height: 460 });
      const zero = Math.abs(sol[0]) < 0.02 || Math.abs(sol[1]) < 0.02;
      info.innerHTML = R`<p>${inside ? 'Minste kvadraters løsning ligger innenfor området, så begrensningen er ikke aktiv og estimatet er uendret.' : R`Løsning: $(\hat\beta_1,\hat\beta_2)=(${fk(sol[0], 2)};\ ${fk(sol[1], 2)})$.`} ${!inside && norm === 'l1' && zero ? '<b>Hjørneløsning:</b> én koeffisient er null – lasso har valgt bort en variabel.' : ''}</p><p class="small muted">Prøv lasso med $\hat\beta=(2{,}5;\,1)$ og minsk $s$: løsningen glir inn i hjørnet på $\beta_1$-aksen. Med ridge (sirkel) skjer ikke det – sirkelen har ingen hjørner.</p>`;
    } },
  { id: 'pcr', mod: 'm03', title: 'Prinsipalkomponenter og PCR', plots: 2,
    intro: 'Øverst: to korrelerte kovariater med prinsipalkomponentretningene (pilene er skalert med standardavviket langs retningen). Nederst: testfeil for PCR med $M$ komponenter på data med 10 kovariater, sammenlignet med minste kvadrater. Velg om signalet ligger i retningene med stor eller liten varians.',
    sel: [{ id: 'sig', l: 'Hvor ligger signalet?', o: [['stor', 'I de første komponentene'], ['liten', 'I de siste komponentene']] }],
    ctrls: [{ id: 'M', l: 'Antall komponenter M', min: 0, max: 10, step: 1, v: 3 }, { id: 'rho', l: 'Korrelasjon (øverste figur)', min: -0.95, max: 0.95, step: 0.05, v: 0.8 }, { id: 'n', l: 'Observasjoner n', min: 20, max: 200, step: 10, v: 50 }],
    btns: [{ id: 'nye', l: 'Nye data' }],
    draw(v, els, info, ctx) {
      const { M, rho, n, sig } = v; const c = C(); const r = A.rng(ctx.seed);
      const P = Array.from({ length: 150 }, () => { const z0 = r.n(), z1 = r.n(); return [z0, rho * z0 + Math.sqrt(1 - rho * rho) * z1]; });
      const E2 = A.eigSym(A.xtx(P).map(rw => rw.map(x => x / 150))); const arrows = [];
      E2.vectors.forEach((vec, m) => { const L = 2 * Math.sqrt(E2.values[m]); arrows.push(Ln([0, vec[0] * L], [0, vec[1] * L], `PC${m + 1} (${fm(100 * E2.values[m] / (E2.values[0] + E2.values[1]), 0)} % av variansen)`, m ? c.gen : c.acc, { w: 4 })); });
      plot(els[0], [Pts(P.map(p => p[0]), P.map(p => p[1]), 'Data', c.mut, { size: 5, op: 0.5 })].concat(arrows), { xaxis: { title: 'x₁', range: [-3.5, 3.5] }, yaxis: { title: 'x₂', range: [-3.5, 3.5], scaleanchor: 'x' }, height: 340 });
      const key = `${n}|${sig}|${ctx.seed}`;
      if (ctx.state.key !== key) { ctx.state.key = key; const r2 = A.rng(ctx.seed + 11), p = 10; const lamv = Array.from({ length: p }, (_, j) => 4 * 0.6 ** j);
        const Q = A.eigSym(Array.from({ length: p }, (_, i) => Array.from({ length: p }, (_, j) => (i === j ? 1 : 0) + 0.3 * Math.cos(i * j + 1)))).vectors; // tilfeldig ortonormal basis
        const gen = m => { const X = [], y = []; for (let i = 0; i < m; i++) { const z = lamv.map(l => Math.sqrt(l) * r2.n()); const row = Array.from({ length: p }, (_, j) => z.reduce((s, zz, k) => s + zz * Q[k][j], 0)); X.push(row);
          const sigz = sig === 'stor' ? z[0] / Math.sqrt(lamv[0]) * 2 + z[1] / Math.sqrt(lamv[1]) : z[9] / Math.sqrt(lamv[9]) * 2 + z[8] / Math.sqrt(lamv[8]); y.push(sigz + r2.n()); } return { X, y }; };
        const D = gen(n), Te = gen(1000); const mu = D.X[0].map((_, j) => mean(D.X.map(rw => rw[j]))), yb = mean(D.y);
        const Xc = D.X.map(rw => rw.map((x, j) => x - mu[j])), yc = D.y.map(t => t - yb), Tc = Te.X.map(rw => rw.map((x, j) => x - mu[j]));
        const E = A.eigSym(A.xtx(Xc)); const th = E.vectors.map((vv, m) => A.xty(Xc, yc).reduce((s, x, j) => s + x * vv[j], 0) / E.values[m]);
        const te = Array.from({ length: 11 }, (_, MM) => { const b = new Array(p).fill(0); for (let m = 0; m < MM; m++) for (let j = 0; j < p; j++) b[j] += th[m] * E.vectors[m][j]; return mean(Te.y.map((yy, i) => (yy - yb - Tc[i].reduce((s, x, j) => s + x * b[j], 0)) ** 2)); });
        const pve = E.values.map(e => e / A.sum(E.values)); ctx.state.d = { te, pve };
      }
      const S = ctx.state.d, Ms = Array.from({ length: 11 }, (_, i) => i), ymax = Math.max(...S.te) * 1.08;
      plot(els[1], [Ln(Ms, S.te, 'PCR testfeil', c.acc, { extra: { mode: 'lines+markers' } }), Ln([0, 10], [S.te[10], S.te[10]], 'Minste kvadrater (M = 10)', c.mut, { dash: 'dot', w: 1.4 }), Ln([0, 10], [1, 1], 'σ² = 1', c.ok, { dash: 'dot', w: 1.2 }), VL(M, 0, ymax, c.ink)],
        { xaxis: { title: 'Antall komponenter M', dtick: 1 }, yaxis: { title: 'Test-MSE', range: [0, ymax] }, height: 280 });
      const cum = A.sum(S.pve.slice(0, M));
      info.innerHTML = R`<p>Med $M=${M}$ forklarer komponentene ${fm(100 * cum, 1)} % av variansen i $\bX$, og test-MSE er <b>${fm(S.te[M])}</b> (minste kvadrater: ${fm(S.te[10])}).</p><p class="small muted">${sig === 'stor' ? 'Signalet ligger i retningene med stor varians, så få komponenter holder – PCR slår minste kvadrater fordi variansen fra de svake retningene kuttes bort.' : 'Signalet ligger i retningene med <b>minst</b> varians. PCR med få komponenter kaster nettopp dem bort og bommer kraftig – PCR velger retninger uten å se på y.'}</p>`;
    } },

  /* ---------------- Modul 4 (klassifikasjon) ---------------- */
  { id: 'logit', mod: 'm05', title: 'Logistisk regresjon og terskel', plots: 1,
    intro: 'Data fra $\\Pr(Y=1\\mid x)=\\sigma(\\beta_0+\\beta_1x)$. Den heltrukne kurven er SME-tilpasningen (Newton–Raphson), den stiplede den sanne. Terskelen $c$ bestemmer klassifiseringen og dermed forvekslingsmatrisen.',
    ctrls: [{ id: 'b0', l: 'Sann β₀', min: -3, max: 3, step: 0.1, v: -0.5 }, { id: 'b1', l: 'Sann β₁', min: 0, max: 5, step: 0.1, v: 1.5 }, { id: 'n', l: 'Observasjoner n', min: 20, max: 500, step: 10, v: 120 }, { id: 'c', l: 'Terskel c', min: 0.05, max: 0.95, step: 0.01, v: 0.5 }],
    btns: [{ id: 'nye', l: 'Nye data' }],
    draw(v, els, info, ctx) {
      const { b0, b1, n, c: th } = v; const c = C(); const r = A.rng(ctx.seed); const x = Array.from({ length: n }, () => 1.6 * r.n()), y = x.map(t => (r.u() < sigmoid(b0 + b1 * t) ? 1 : 0));
      let b = [0, 0]; for (let it = 0; it < 30; it++) { const g = [0, 0], H = [[0, 0], [0, 0]]; x.forEach((t, i) => { const p = sigmoid(b[0] + b[1] * t), w = p * (1 - p); g[0] += y[i] - p; g[1] += (y[i] - p) * t; H[0][0] += w; H[0][1] += w * t; H[1][1] += w * t * t; }); H[1][0] = H[0][1]; H[0][0] += 1e-8; H[1][1] += 1e-8; const d = A.solve(H, g); b = [b[0] + d[0], b[1] + d[1]]; if (Math.hypot(d[0], d[1]) < 1e-9) break; }
      const sep = !isFinite(b[1]) || Math.abs(b[1]) > 50; const g = lin(-4.5, 4.5, 181); const xc = (Math.log(th / (1 - th)) - b[0]) / b[1];
      const jit = y.map(() => (r.u() - 0.5) * 0.06);
      plot(els[0], [Pts(x, y.map((t, i) => t + jit[i]), 'Data (Y = 0 eller 1)', c.mut, { size: 6, op: 0.6 }), Ln(g, g.map(t => sigmoid(b0 + b1 * t)), 'Sann sannsynlighet', c.ink, { dash: 'dash', w: 1.6 }), Ln(g, g.map(t => sigmoid(b[0] + b[1] * t)), 'Tilpasset p̂(x)', c.acc), Ln([-4.5, 4.5], [th, th], 'Terskel c', c.warn, { dash: 'dot', w: 1.5 }), VL(xc, -0.1, 1.1, c.warn)],
        { xaxis: { title: 'x', range: [-4.5, 4.5] }, yaxis: { title: 'Pr(Y = 1 | x)', range: [-0.1, 1.1] }, height: 380 });
      let TP = 0, FP = 0, TN = 0, FN = 0; x.forEach((t, i) => { const yh = sigmoid(b[0] + b[1] * t) > th ? 1 : 0; if (yh && y[i]) TP++; else if (yh) FP++; else if (y[i]) FN++; else TN++; });
      info.innerHTML = R`<p>$\hat\beta_0=${fk(b[0], 2)}$, $\hat\beta_1=${fk(b[1], 2)}$: én enhet økning i $x$ ganger oddsen med $e^{\hat\beta_1}=${fk(Math.exp(b[1]), 2)}$. Klassifiser som 1 når $x\gt${fk(xc, 2)}$.${sep ? ' <b>Dataene er (nesten) separerbare – SME eksisterer ikke.</b>' : ''}</p>
        <table class="small"><tr><th></th><th>Sann 1</th><th>Sann 0</th></tr><tr><th>Predikert 1</th><td>${TP}</td><td>${FP}</td></tr><tr><th>Predikert 0</th><td>${FN}</td><td>${TN}</td></tr></table>
        <p>Sensitivitet ${fm(TP / Math.max(TP + FN, 1))}, spesifisitet ${fm(TN / Math.max(TN + FP, 1))}, feilrate ${fm((FP + FN) / n)}.</p>`;
    } },
  { id: 'ldaqda', mod: 'm05', title: 'LDA og QDA i to dimensjoner', plots: 1,
    intro: 'To normalfordelte klasser. Bakgrunnsfargen viser klassifiseringen fra valgt metode. LDA antar felles kovarians og gir en rett grense; QDA estimerer en kovarians per klasse og gir en kurvet grense. Gjør klasse 2 mer spredt eller korrelert og se når QDA vinner.',
    sel: [{ id: 'met', l: 'Metode', o: [['lda', 'LDA'], ['qda', 'QDA']] }],
    ctrls: [{ id: 'd', l: 'Avstand mellom klassene', min: 0.5, max: 4, step: 0.1, v: 2 }, { id: 's2', l: 'Spredning klasse 2 (faktor)', min: 0.3, max: 3, step: 0.1, v: 1 }, { id: 'rho', l: 'Korrelasjon i klasse 2', min: -0.85, max: 0.85, step: 0.05, v: 0 }, { id: 'n', l: 'Observasjoner per klasse', min: 10, max: 200, step: 10, v: 60 }],
    btns: [{ id: 'nye', l: 'Nye data' }],
    draw(v, els, info, ctx) {
      const { met, d, s2, rho, n } = v; const c = C(); const r = A.rng(ctx.seed);
      const gen = (m, k) => Array.from({ length: m }, () => { const z1 = r.n(), z2 = r.n(); if (!k) return [-d / 2 + z1, z2]; const a = z1, b = rho * z1 + Math.sqrt(1 - rho * rho) * z2; return [d / 2 + s2 * a, s2 * b]; });
      const X0 = gen(n, 0), X1 = gen(n, 1), T0 = gen(1500, 0), T1 = gen(1500, 1);
      const stat = X => { const m = [mean(X.map(p => p[0])), mean(X.map(p => p[1]))]; const S = [[0, 0], [0, 0]]; X.forEach(p => { const a = p[0] - m[0], b = p[1] - m[1]; S[0][0] += a * a; S[0][1] += a * b; S[1][1] += b * b; }); S[1][0] = S[0][1]; return { m, S, n: X.length }; };
      const s0 = stat(X0), s1 = stat(X1); const Sp = [[0, 0], [0, 0]].map((rw, i) => rw.map((_, j) => (s0.S[i][j] + s1.S[i][j]) / (2 * n - 2)));
      const cov = s => s.S.map(rw => rw.map(x => x / (s.n - 1)));
      const qd = (p, m, S) => { const I = A.inv(S), a = p[0] - m[0], b = p[1] - m[1]; return -0.5 * (a * (I[0][0] * a + I[0][1] * b) + b * (I[1][0] * a + I[1][1] * b)) - 0.5 * Math.log(S[0][0] * S[1][1] - S[0][1] * S[1][0]); };
      const cls = (p, mm) => mm === 'lda' ? (qd(p, s1.m, Sp) > qd(p, s0.m, Sp) ? 1 : 0) : (qd(p, s1.m, cov(s1)) > qd(p, s0.m, cov(s0)) ? 1 : 0);
      const err = (mm, A0, A1) => (A0.filter(p => cls(p, mm) === 1).length + A1.filter(p => cls(p, mm) === 0).length) / (A0.length + A1.length);
      const gx = lin(-5, 6, 56), gy = lin(-5, 5, 51), G0 = [], G1 = []; gx.forEach(x => gy.forEach(y => { (cls([x, y], met) ? G1 : G0).push([x, y]); }));
      plot(els[0], [Pts(G0.map(p => p[0]), G0.map(p => p[1]), '', c.acc, { size: 7, op: 0.12, sym: 'square' }), Pts(G1.map(p => p[0]), G1.map(p => p[1]), '', c.bad, { size: 7, op: 0.12, sym: 'square' }),
        Pts(X0.map(p => p[0]), X0.map(p => p[1]), 'Klasse 1', c.acc, { size: 7, op: 0.9, lw: 0.5 }), Pts(X1.map(p => p[0]), X1.map(p => p[1]), 'Klasse 2', c.bad, { size: 7, op: 0.9, sym: 'triangle-up', lw: 0.5 })],
        { xaxis: { title: 'x₁', range: [-5, 6] }, yaxis: { title: 'x₂', range: [-5, 5] }, height: 430 });
      info.innerHTML = R`<p>Treningsfeil: LDA ${fm(err('lda', X0, X1))}, QDA ${fm(err('qda', X0, X1))}. Testfeil (3000 nye punkter): LDA <b>${fm(err('lda', T0, T1))}</b>, QDA <b>${fm(err('qda', T0, T1))}</b>.</p><p class="small muted">Med spredning 1 og korrelasjon 0 er LDA-antakelsen riktig, og LDA er like god eller bedre (færre parametre). Med ulik kovarians er Bayes-grensen kurvet, og QDA vinner – særlig når $n$ er stor.</p>`;
    } },
  { id: 'roc', mod: 'm05', title: 'Terskel, forvekslingsmatrise og ROC-kurve', plots: 2,
    intro: 'Skåren er $N(0,1)$ for negative og $N(d,1)$ for positive. Flytt terskelen og se sann positiv rate (sensitivitet) og falsk positiv rate (1 − spesifisitet) endre seg langs ROC-kurven.',
    ctrls: [{ id: 'd', l: 'Separasjon d', min: 0, max: 4, step: 0.1, v: 1.5 }, { id: 'c', l: 'Terskel c', min: -3, max: 6, step: 0.05, v: 0.75 }, { id: 'pi', l: 'Andel positive π', min: 0.01, max: 0.5, step: 0.01, v: 0.2 }],
    draw(v, els, info) {
      const { d, c: t, pi } = v; const c = C(); const g = lin(-4, 7, 300);
      const neg = g.map(x => A.dnorm(x)), pos = g.map(x => A.dnorm(x, d)); const gr = g.filter(x => x >= t);
      plot(els[0], [{ x: gr, y: gr.map(x => A.dnorm(x)), fill: 'tozeroy', mode: 'none', fillcolor: c.acc, opacity: 0.25, name: 'FPR (areal)', hoverinfo: 'skip' }, { x: gr, y: gr.map(x => A.dnorm(x, d)), fill: 'tozeroy', mode: 'none', fillcolor: c.bad, opacity: 0.25, name: 'TPR (areal)', hoverinfo: 'skip' },
        Ln(g, neg, 'Negative', c.acc), Ln(g, pos, 'Positive', c.bad), VL(t, 0, 0.45, c.ink, 'solid', 'Terskel')], { xaxis: { title: 'Skår' }, yaxis: { title: 'Tetthet', range: [0, 0.45] }, height: 280 });
      const tt = lin(-5, 9, 300); const fpr = tt.map(x => 1 - A.pnorm(x)), tpr = tt.map(x => 1 - A.pnorm(x - d));
      const F = 1 - A.pnorm(t), Tp = 1 - A.pnorm(t - d), auc = A.pnorm(d / Math.SQRT2);
      plot(els[1], [Ln(fpr, tpr, 'ROC-kurve', c.acc), Ln([0, 1], [0, 1], 'Tilfeldig', c.mut, { dash: 'dot', w: 1.2 }), Pts([F], [Tp], 'Valgt terskel', c.bad, { size: 12 })], { xaxis: { title: 'Falsk positiv rate', range: [0, 1] }, yaxis: { title: 'Sann positiv rate', range: [0, 1], scaleanchor: 'x' }, height: 360 });
      const prec = pi * Tp / (pi * Tp + (1 - pi) * F || 1), err = pi * (1 - Tp) + (1 - pi) * F;
      info.innerHTML = R`<p>TPR (sensitivitet) $=1-\Phi(c-d)=${fk(Tp)}$, FPR $=1-\Phi(c)=${fk(F)}$, spesifisitet ${fm(1 - F)}. AUC $=\Phi(d/\sqrt2)=${fk(auc)}$.</p><p>Med andel positive $\pi=${fk(pi, 2)}$: presisjon $\Pr(\text{positiv}\mid\text{flagget})=${fk(prec)}$, total feilrate ${fm(err)}.</p><p class="small muted">Sjeldne positive (lav $\pi$) gir lav presisjon selv med god TPR og FPR – mange av de flaggede er falske alarmer. Bayes-terskelen for 0–1-tap er $c^*=d/2+\log\frac{1-\pi}{\pi}/d=${fk(d / 2 + Math.log((1 - pi) / pi) / Math.max(d, 1e-6), 2)}$.</p>`;
    } },

  /* ---------------- Modul 5 (splines) ---------------- */
  { id: 'spline', mod: 'm06', title: 'Basisutvidelser: polynom, trappefunksjon og splines', plots: 1,
    intro: 'Samme data, ulike basisfunksjoner med like mange knuter. Kurvene tegnes litt utenfor dataområdet (grå felt) for å vise hvordan de oppfører seg i endene. Naturlige splines er lineære utenfor randknutene.',
    sel: [{ id: 'typ', l: 'Basis', o: [['ncs', 'Naturlig kubisk spline'], ['cs', 'Kubisk spline'], ['ls', 'Lineær spline'], ['step', 'Trappefunksjon'], ['poly', 'Globalt polynom (samme df som kubisk spline)']] }],
    ctrls: [{ id: 'K', l: 'Antall indre knuter K', min: 1, max: 15, step: 1, v: 4 }, { id: 'n', l: 'Observasjoner n', min: 20, max: 200, step: 10, v: 60 }, { id: 'sig', l: 'Støy σ', min: 0.1, max: 1, step: 0.05, v: 0.35 }],
    btns: [{ id: 'nye', l: 'Nye data' }],
    draw(v, els, info, ctx) {
      const { typ, K, n, sig } = v; const c = C(); const D = data1d(ctx.seed, n, sig), Te = data1d(ctx.seed + 5, 800, sig);
      const xs = D.x.slice().sort((a, b) => a - b); const q = p => xs[Math.min(n - 1, Math.floor(p * (n - 1)))]; const kn = Array.from({ length: K }, (_, k) => q((k + 1) / (K + 1)));
      const lo = xs[0], hi = xs[n - 1]; const pp = t => (t > 0 ? t : 0);
      let basis, df;
      if (typ === 'poly') { df = K + 4; basis = t => A.cheb(2 * t - 1, K + 3); }
      else if (typ === 'step') { df = K + 1; basis = t => { const b = new Array(K + 1).fill(0); let j = 0; while (j < K && t >= kn[j]) j++; b[j] = 1; return b; }; }
      else if (typ === 'ls') { df = K + 2; basis = t => [1, t].concat(kn.map(k => pp(t - k))); }
      else if (typ === 'cs') { df = K + 4; basis = t => [1, t, t * t, t ** 3].concat(kn.map(k => pp(t - k) ** 3)); }
      else { const kk = [lo].concat(kn, [hi]); const KK = kk.length; df = KK; const dk = (t, k) => (pp(t - kk[k]) ** 3 - pp(t - kk[KK - 1]) ** 3) / (kk[KK - 1] - kk[k]); basis = t => [1, t].concat(Array.from({ length: KK - 2 }, (_, k) => dk(t, k) - dk(t, KK - 2))); }
      const X = D.x.map(basis), b = A.lstsq(X, D.y, 1e-9); const f = t => basis(t).reduce((s, x, j) => s + x * b[j], 0);
      const g = lin(-0.12, 1.12, 260); const fit = g.map(f);
      const tr = mse(D.y, D.x.map(f)), te = mse(Te.y.filter((_, i) => Te.x[i] >= lo && Te.x[i] <= hi), Te.x.filter(t => t >= lo && t <= hi).map(f));
      plot(els[0], [{ x: [-0.12, lo, lo, -0.12], y: [-3, -3, 3, 3], fill: 'toself', mode: 'none', fillcolor: c.line, opacity: 0.6, showlegend: false, hoverinfo: 'skip' }, { x: [hi, 1.12, 1.12, hi], y: [-3, -3, 3, 3], fill: 'toself', mode: 'none', fillcolor: c.line, opacity: 0.6, showlegend: false, hoverinfo: 'skip' },
        Pts(D.x, D.y, 'Data', c.mut), Ln(g, g.map(truth), 'Sann f', c.ink, { dash: 'dash', w: 1.5 }), Ln(g, fit, 'Tilpasning', c.acc, { shape: typ === 'step' ? 'hv' : 'linear' })].concat(kn.map((k, i) => VL(k, -3, 3, c.warn, 'dot', i ? '' : 'Knuter'))),
        { xaxis: { title: 'x', range: [-0.12, 1.12] }, yaxis: { title: 'y', range: [-2.2, 2.6] }, height: 400 });
      info.innerHTML = R`<p>Frihetsgrader (antall parametre): <b>${df}</b>. Treningsfeil ${fm(tr)}, testfeil i dataområdet ${fm(te)}.</p><p class="small muted">Kubisk spline: $K+4$ parametre; naturlig: $K+2$ med knutene i endepunktene medregnet (her ${K + 2}); trappefunksjon: $K+1$; lineær spline: $K+2$. Sammenlign globalt polynom og kubisk spline med mange knuter: polynomet svinger mye mer i endene.</p>`;
    } },

  /* ---------------- Modul 6 (kjerner) ---------------- */
  { id: 'kjerne', mod: 'm07', title: 'Kjerneglatting: Nadaraya–Watson og lokal lineær regresjon', plots: 1,
    intro: 'Punktstørrelsen viser vekten hver observasjon får når vi estimerer i $x_0$. Lokal lineær regresjon tilpasser en vektet rett linje (vist i $x_0$) i stedet for et vektet gjennomsnitt, og fjerner skjevheten ved randen.',
    sel: [{ id: 'met', l: 'Metode', o: [['ll', 'Lokal lineær'], ['nw', 'Nadaraya–Watson (lokalt konstant)']] }, { id: 'ker', l: 'Kjerne', o: [['epa', 'Epanechnikov'], ['tri', 'Tri-kube'], ['gau', 'Gauss']] }],
    ctrls: [{ id: 'lam', l: 'Båndbredde λ', min: 0.02, max: 0.5, step: 0.01, v: 0.12 }, { id: 'x0', l: 'Punkt x₀', min: 0, max: 1, step: 0.01, v: 0.03 }, { id: 'n', l: 'Observasjoner n', min: 20, max: 200, step: 10, v: 80 }],
    btns: [{ id: 'nye', l: 'Nye data' }],
    draw(v, els, info, ctx) {
      const { met, ker, lam, x0, n } = v; const c = C(); const f = t => 2.2 * t + 0.4 * Math.sin(3 * Math.PI * t); const D = data1d(ctx.seed, n, 0.25, f);
      const Kf = { epa: t => (Math.abs(t) <= 1 ? 0.75 * (1 - t * t) : 0), tri: t => (Math.abs(t) <= 1 ? (1 - Math.abs(t) ** 3) ** 3 : 0), gau: t => Math.exp(-t * t / 2) }[ker];
      const W = t0 => D.x.map(x => Kf((x - t0) / lam));
      const est = t0 => { const w = W(t0), sw = A.sum(w); if (sw < 1e-12) return { v: NaN, l: null };
        if (met === 'nw') { const vv = A.sum(w.map((wi, i) => wi * D.y[i])) / sw; return { v: vv, l: w.map(wi => wi / sw) }; }
        const s1 = A.sum(w.map((wi, i) => wi * (D.x[i] - t0))), s2 = A.sum(w.map((wi, i) => wi * (D.x[i] - t0) ** 2)), den = sw * s2 - s1 * s1; if (Math.abs(den) < 1e-14) return { v: NaN, l: null };
        const l = w.map((wi, i) => wi * (s2 - s1 * (D.x[i] - t0)) / den); return { v: A.sum(l.map((li, i) => li * D.y[i])), l, slope: (sw * A.sum(w.map((wi, i) => wi * (D.x[i] - t0) * D.y[i])) - s1 * A.sum(w.map((wi, i) => wi * D.y[i]))) / den }; };
      const g = lin(0, 1, 201), fit = g.map(t => est(t).v); const e0 = est(x0), w0 = W(x0), mw = Math.max(...w0, 1e-9);
      const tr = [Pts(D.x, D.y, 'Data (størrelse = vekt i x₀)', c.mut, { extra: { marker: { color: D.x.map((_, i) => (w0[i] > 0 ? c.acc : c.mut)), size: w0.map(w => 4 + 14 * w / mw), opacity: 0.75 } } }), Ln(g, g.map(f), 'Sann f', c.ink, { dash: 'dash', w: 1.5 }), Ln(g, fit, met === 'nw' ? 'Nadaraya–Watson' : 'Lokal lineær', c.acc), VL(x0, -1, 3.2, c.warn)];
      if (met === 'll' && isFinite(e0.v)) { const xx = [Math.max(0, x0 - lam), Math.min(1, x0 + lam)]; tr.push(Ln(xx, xx.map(t => e0.v + e0.slope * (t - x0)), 'Lokal linje i x₀', c.bad, { w: 2 })); }
      tr.push(Pts([x0], [e0.v], 'f̂(x₀)', c.bad, { size: 11 }));
      plot(els[0], tr, { xaxis: { title: 'x', range: [-0.02, 1.02] }, yaxis: { title: 'y', range: [-1, 3.2] }, height: 420 });
      let df = 0, loo = 0, ok = 0; D.x.forEach((x, i) => { const e = est(x); if (!e.l) return; df += e.l[i]; const res = (D.y[i] - e.v) / (1 - e.l[i]); if (isFinite(res)) { loo += res * res; ok++; } });
      info.innerHTML = R`<p>$\hat f(x_0)=${fk(e0.v)}$, sann $f(x_0)=${fk(f(x0))}$ (feil ${fm(e0.v - f(x0))}). Effektive frihetsgrader $\tr\bS=${fk(df, 1)}$, LOOCV ${fm(loo / Math.max(ok, 1))}.</p><p class="small muted">Sett $x_0$ nær 0: Nadaraya–Watson ligger systematisk over den sanne kurven (bare naboer til høyre, der $f$ er større), mens lokal lineær treffer. Liten $\lambda$: ujevn kurve, mange frihetsgrader; stor $\lambda$: glatt, få frihetsgrader.</p>`;
    } },

  /* ---------------- Modul 7 (trær) ---------------- */
  { id: 'tre', mod: 'm08', title: 'Regresjonstrær: dybde og overtilpasning', plots: 2,
    intro: 'Et regresjonstre deler $x$-aksen i intervaller og predikerer gjennomsnittet i hvert. Dypere trær gir flere trinn: treningsfeilen synker alltid, mens testfeilen etter hvert øker.',
    ctrls: [{ id: 'dep', l: 'Maks dybde', min: 1, max: 10, step: 1, v: 3 }, { id: 'ml', l: 'Minste antall i blad', min: 1, max: 20, step: 1, v: 3 }, { id: 'n', l: 'Observasjoner n', min: 20, max: 300, step: 10, v: 100 }, { id: 'sig', l: 'Støy σ', min: 0.1, max: 1, step: 0.05, v: 0.35 }],
    btns: [{ id: 'nye', l: 'Nye data' }],
    draw(v, els, info, ctx) {
      const { dep, ml, n, sig } = v; const c = C(); const D = data1d(ctx.seed, n, sig), Te = data1d(ctx.seed + 3, 800, sig);
      const t = A.tree1d(D.x, D.y, dep, ml); const g = lin(0, 1, 401);
      plot(els[0], [Pts(D.x, D.y, 'Data', c.mut), Ln(g, g.map(truth), 'Sann f', c.ink, { dash: 'dash', w: 1.5 }), Ln(g, g.map(t.pred), `Tre, ${t.leaves} blader`, c.acc, { shape: 'hv' })], { xaxis: { title: 'x' }, yaxis: { title: 'y', range: [-2, 2.4] } });
      const ds = Array.from({ length: 10 }, (_, i) => i + 1), cur = ds.map(dd => { const tt = A.tree1d(D.x, D.y, dd, ml); return { tr: mse(D.y, D.x.map(tt.pred)), te: mse(Te.y, Te.x.map(tt.pred)), L: tt.leaves }; });
      const ymax = Math.max(...cur.map(o => o.te)) * 1.1;
      plot(els[1], [Ln(ds, cur.map(o => o.tr), 'Treningsfeil', c.ok), Ln(ds, cur.map(o => o.te), 'Testfeil', c.acc, { w: 3 }), Ln([1, 10], [sig * sig, sig * sig], 'σ²', c.mut, { dash: 'dot', w: 1.3 }), VL(dep, 0, ymax, c.ink)], { xaxis: { title: 'Maks dybde', dtick: 1 }, yaxis: { title: 'MSE', range: [0, ymax] }, height: 280 });
      const best = cur.indexOf(cur.reduce((a, b) => (b.te < a.te ? b : a))) + 1;
      info.innerHTML = R`<p>Dybde ${dep}: ${t.leaves} blader, treningsfeil ${fm(cur[dep - 1].tr)}, testfeil <b>${fm(cur[dep - 1].te)}</b>. Lavest testfeil ved dybde ${best}.</p><p class="small muted">Et tre med dybde $d$ har høyst $2^d$ blader. Minste bladstørrelse er en annen måte å begrense treet på – sammenlign dybde 10 med 1 og 15 observasjoner per blad. I praksis vokser man et stort tre og beskjærer med kostnadskompleksitet valgt ved CV.</p>`;
    } },

  /* ---------------- Modul 8 (bagging) ---------------- */
  { id: 'bagging', mod: 'm09', title: 'Bagging: gjennomsnitt av bootstrap-trær', plots: 2,
    intro: 'Hvert grå trinn er et dypt tre tilpasset et bootstrap-utvalg. Gjennomsnittet (bagging) er mye glattere enn et enkelt tre. Nederst: testfeil og OOB-feil (out-of-bag) som funksjon av antall trær $B$.',
    ctrls: [{ id: 'B', l: 'Antall trær B', min: 1, max: 200, step: 1, v: 50 }, { id: 'n', l: 'Observasjoner n', min: 30, max: 300, step: 10, v: 100 }, { id: 'sig', l: 'Støy σ', min: 0.1, max: 1, step: 0.05, v: 0.4 }],
    btns: [{ id: 'nye', l: 'Nye data' }],
    draw(v, els, info, ctx) {
      const { B, n, sig } = v; const c = C(); const key = `${n}|${sig}|${ctx.seed}`; const g = lin(0, 1, 201);
      if (ctx.state.key !== key) { ctx.state.key = key; const D = data1d(ctx.seed, n, sig), Te = data1d(ctx.seed + 9, 600, sig); const r = A.rng(ctx.seed + 2);
        const single = A.tree1d(D.x, D.y, 12, 2); const trees = [];
        for (let b = 0; b < 200; b++) { const idx = Array.from({ length: n }, () => r.int(0, n - 1)), inb = new Set(idx); const t = A.tree1d(idx.map(i => D.x[i]), idx.map(i => D.y[i]), 12, 2); trees.push({ t, oob: D.x.map((_, i) => !inb.has(i)), g: g.map(t.pred), te: Te.x.map(t.pred), tr: D.x.map(t.pred) }); }
        const te = [], oob = []; const sumTe = new Array(Te.x.length).fill(0), sumO = new Array(n).fill(0), cntO = new Array(n).fill(0);
        trees.forEach((T, b) => { T.te.forEach((p, i) => { sumTe[i] += p; }); T.tr.forEach((p, i) => { if (T.oob[i]) { sumO[i] += p; cntO[i]++; } }); te.push(mean(Te.y.map((yy, i) => (yy - sumTe[i] / (b + 1)) ** 2))); const ok = D.y.map((_, i) => i).filter(i => cntO[i]); oob.push(ok.length ? mean(ok.map(i => (D.y[i] - sumO[i] / cntO[i]) ** 2)) : NaN); });
        ctx.state.d = { D, trees, te, oob, single: { g: g.map(single.pred), te: mse(Te.y, Te.x.map(single.pred)) } }; }
      const S = ctx.state.d; const avg = g.map((_, j) => mean(S.trees.slice(0, B).map(T => T.g[j])));
      const tr = S.trees.slice(0, Math.min(B, 12)).map(T => Ln(g, T.g, '', c.mut, { w: 1, op: 0.35, shape: 'hv' }));
      plot(els[0], tr.concat([Pts(S.D.x, S.D.y, 'Data', c.ink, { size: 4, op: 0.35 }), Ln(g, S.single.g, 'Ett dypt tre', c.warn, { w: 1.4, shape: 'hv', dash: 'dot' }), Ln(g, avg, `Bagging, B = ${B}`, c.acc, { w: 3 }), Ln(g, g.map(truth), 'Sann f', c.bad, { dash: 'dash', w: 1.4 })]), { xaxis: { title: 'x' }, yaxis: { title: 'y', range: [-2, 2.4] } });
      const bs = Array.from({ length: 200 }, (_, i) => i + 1), ymax = Math.max(S.single.te, ...S.te) * 1.1;
      plot(els[1], [Ln(bs, S.te, 'Testfeil (bagging)', c.acc, { w: 2.6 }), Ln(bs, S.oob, 'OOB-feil', c.gen), Ln([1, 200], [S.single.te, S.single.te], 'Ett tre', c.warn, { dash: 'dot', w: 1.4 }), Ln([1, 200], [sig * sig, sig * sig], 'σ²', c.mut, { dash: 'dot', w: 1.2 }), VL(B, 0, ymax, c.ink)], { xaxis: { title: 'Antall trær B' }, yaxis: { title: 'MSE', range: [0, ymax] }, height: 280 });
      info.innerHTML = R`<p>Med $B=${B}$: testfeil <b>${fm(S.te[B - 1])}</b> mot ${fm(S.single.te)} for ett tre. OOB-estimatet er ${fm(S.oob[B - 1])}.</p><p class="small muted">Feilen faller raskt og flater ut; flere trær gir aldri overtilpasning, bare mindre tilfeldig støy. OOB-feilen følger testfeilen uten at vi bruker et eget testsett: hver observasjon predikeres bare av trær som ikke så den (ca. 37 % av trærne).</p>`;
    } },

  /* ---------------- Modul 9 (boosting) ---------------- */
  { id: 'boosting', mod: 'm10', title: 'Gradient boosting med små trær', plots: 2,
    intro: 'Hvert steg tilpasser et lite tre til residualene og legger til $\\nu$ ganger treet. Liten læringsrate $\\nu$ krever mange trær, men overtilpasser senere. Nederst: trenings- og testfeil for $m=1,\\dots,500$.',
    ctrls: [{ id: 'M', l: 'Antall trær M', min: 1, max: 500, step: 1, v: 100 }, { id: 'nu', l: 'Læringsrate ν', min: 0.01, max: 1, step: 0.01, v: 0.1 }, { id: 'dep', l: 'Tredybde', min: 1, max: 4, step: 1, v: 1 }, { id: 'sig', l: 'Støy σ', min: 0.1, max: 1, step: 0.05, v: 0.4 }],
    btns: [{ id: 'nye', l: 'Nye data' }],
    draw(v, els, info, ctx) {
      const { M, nu, dep, sig } = v; const c = C(); const n = 100, g = lin(0, 1, 201); const key = `${nu}|${dep}|${sig}|${ctx.seed}`;
      if (ctx.state.key !== key) { ctx.state.key = key; const D = data1d(ctx.seed, n, sig), Te = data1d(ctx.seed + 4, 600, sig); const f0 = mean(D.y);
        let F = D.y.map(() => f0), FT = Te.y.map(() => f0), FG = g.map(() => f0); const tr = [], te = [], snaps = {};
        for (let m = 1; m <= 500; m++) { const res = D.y.map((yy, i) => yy - F[i]); const t = A.tree1d(D.x, res, dep, 3); F = F.map((v2, i) => v2 + nu * t.pred(D.x[i])); FT = FT.map((v2, i) => v2 + nu * t.pred(Te.x[i])); FG = FG.map((v2, j) => v2 + nu * t.pred(g[j]));
          tr.push(mse(D.y, F)); te.push(mse(Te.y, FT)); if ([1, 2, 3, 5, 10].includes(m) || m % 5 === 0) snaps[m] = FG.slice(); }
        ctx.state.d = { D, tr, te, snaps }; }
      const S = ctx.state.d; const mm = M <= 10 ? (S.snaps[M] ? M : 5 * Math.round(M / 5)) : 5 * Math.round(M / 5) || 5; const fit = S.snaps[mm] || S.snaps[5];
      plot(els[0], [Pts(S.D.x, S.D.y, 'Data', c.mut), Ln(g, g.map(truth), 'Sann f', c.ink, { dash: 'dash', w: 1.5 }), Ln(g, fit, `Boosting, M = ${mm}`, c.acc, { shape: 'hv' })], { xaxis: { title: 'x' }, yaxis: { title: 'y', range: [-2, 2.4] } });
      const ms = Array.from({ length: 500 }, (_, i) => i + 1), best = S.te.indexOf(Math.min(...S.te)) + 1, ymax = Math.min(Math.max(...S.te), 1.5);
      plot(els[1], [Ln(ms, S.tr, 'Treningsfeil', c.ok), Ln(ms, S.te, 'Testfeil', c.acc, { w: 2.6 }), Ln([1, 500], [sig * sig, sig * sig], 'σ²', c.mut, { dash: 'dot', w: 1.2 }), VL(M, 0, ymax, c.ink), VL(best, 0, ymax, c.gen, 'dash')], { xaxis: { title: 'Antall trær m', type: 'log' }, yaxis: { title: 'MSE', range: [0, ymax] }, height: 280 });
      info.innerHTML = R`<p>Med $M=${M}$: treningsfeil ${fm(S.tr[M - 1])}, testfeil <b>${fm(S.te[M - 1])}</b>. Lavest testfeil ved $M=${best}$ (${fm(S.te[best - 1])}).</p><p class="small muted">Dybde 1 (stubber) gir en additiv modell. Prøv $\nu=1$: rask tilpasning og tidlig overtilpasning. Prøv $\nu=0{,}01$: 500 trær er knapt nok. Derfor velges $M$ med CV eller tidlig stopp.</p>`;
    } },

  /* ---------------- Modul 10 (nevrale nett) ---------------- */
  { id: 'nn', mod: 'm11', title: 'Nevralt nett med ett skjult lag', plots: 2,
    intro: 'Nettet $f(x)=\\beta_0+\\sum_{m=1}^M\\beta_m\\,g(w_{m0}+w_mx)$ trenes med gradientnedstigning (Adam) på kvadratisk tap pluss vektreduksjon $\\lambda\\sum w^2$. Øk antall enheter og epoker, og se hvordan vektreduksjon temmer overtilpasningen.',
    sel: [{ id: 'act', l: 'Aktivering g', o: [['tanh', 'tanh'], ['relu', 'ReLU'], ['sig', 'Sigmoid']] }],
    ctrls: [{ id: 'M', l: 'Skjulte enheter M', min: 1, max: 30, step: 1, v: 8 }, { id: 'ep', l: 'Epoker', min: 50, max: 4000, step: 50, v: 1500 }, { id: 'wd', l: 'Vektreduksjon λ', min: 0, max: 0.05, step: 0.001, v: 0 }],
    btns: [{ id: 'nye', l: 'Ny start (nye startvekter)' }],
    draw(v, els, info, ctx) {
      const { act, M, ep, wd } = v; const c = C(); const D = data1d(4242, 40, 0.3), Te = data1d(4243, 500, 0.3); const n = D.x.length;
      const key = `${act}|${M}|${wd}|${ctx.seed}`; const gf = { tanh: [Math.tanh, a => 1 - Math.tanh(a) ** 2], relu: [a => (a > 0 ? a : 0), a => (a > 0 ? 1 : 0)], sig: [sigmoid, a => sigmoid(a) * (1 - sigmoid(a))] }[act];
      if (ctx.state.key !== key) { ctx.state.key = key; const r = A.rng(ctx.seed + 31); const P = { w0: [], w1: [], b: [], b0: 0 };
        for (let m = 0; m < M; m++) { P.w1.push(r.n() * 4); P.w0.push(r.n() * 2); P.b.push(r.n() * 0.5); }
        const params = () => [P.b0].concat(P.w0, P.w1, P.b); const set = th => { P.b0 = th[0]; P.w0 = th.slice(1, 1 + M); P.w1 = th.slice(1 + M, 1 + 2 * M); P.b = th.slice(1 + 2 * M); };
        let th = params(); const mA = th.map(() => 0), vA = th.map(() => 0); const lr = 0.02, b1 = 0.9, b2 = 0.999; const loss = [], tl = [];
        const fwd = (x, t) => { const z = t.slice(1, 1 + M).map((w0, m) => w0 + t[1 + M + m] * x); return { z, out: t[0] + z.reduce((s, zz, m) => s + t[1 + 2 * M + m] * gf[0](zz), 0) }; };
        for (let e = 1; e <= 4000; e++) { const gr = th.map(() => 0); let L = 0;
          D.x.forEach((x, i) => { const F = fwd(x, th), d = 2 * (F.out - D.y[i]) / n; L += (F.out - D.y[i]) ** 2 / n; gr[0] += d; F.z.forEach((zz, m) => { const bm = th[1 + 2 * M + m]; gr[1 + 2 * M + m] += d * gf[0](zz); const dz = d * bm * gf[1](zz); gr[1 + m] += dz; gr[1 + M + m] += dz * x; }); });
          for (let j = 1; j < th.length; j++) { gr[j] += 2 * wd * th[j]; L += wd * th[j] ** 2; }
          for (let j = 0; j < th.length; j++) { mA[j] = b1 * mA[j] + (1 - b1) * gr[j]; vA[j] = b2 * vA[j] + (1 - b2) * gr[j] ** 2; th[j] -= lr * (mA[j] / (1 - b1 ** e)) / (Math.sqrt(vA[j] / (1 - b2 ** e)) + 1e-8); }
          if (e % 50 === 0) { loss.push(mse(D.y, D.x.map(x => fwd(x, th).out))); tl.push(mse(Te.y, Te.x.map(x => fwd(x, th).out))); ctx.state['s' + e] = th.slice(); } }
        ctx.state.loss = loss; ctx.state.tl = tl; ctx.state.fwd = fwd; set(th); }
      const th = ctx.state['s' + ep] || ctx.state['s4000']; const g = lin(0, 1, 201); const fwd = ctx.state.fwd;
      plot(els[0], [Pts(D.x, D.y, 'Treningsdata (n = 40)', c.mut, { size: 7 }), Ln(g, g.map(truth), 'Sann f', c.ink, { dash: 'dash', w: 1.5 }), Ln(g, g.map(x => fwd(x, th).out), `Nett etter ${ep} epoker`, c.acc, { w: 2.8 })], { xaxis: { title: 'x' }, yaxis: { title: 'y', range: [-2, 2.4] } });
      const es = ctx.state.loss.map((_, i) => 50 * (i + 1)), ymax = Math.min(1.5, Math.max(...ctx.state.tl) * 1.1);
      plot(els[1], [Ln(es, ctx.state.loss, 'Treningsfeil', c.ok), Ln(es, ctx.state.tl, 'Testfeil', c.acc, { w: 2.6 }), Ln([50, 4000], [0.09, 0.09], 'σ²', c.mut, { dash: 'dot', w: 1.2 }), VL(ep, 0, ymax, c.ink)], { xaxis: { title: 'Epoker' }, yaxis: { title: 'MSE', range: [0, ymax] }, height: 260 });
      const i = ep / 50 - 1; const np = 3 * M + 1;
      info.innerHTML = R`<p>${np} parametre ($3M+1$) og bare 40 observasjoner. Etter ${ep} epoker: treningsfeil ${fm(ctx.state.loss[i])}, testfeil <b>${fm(ctx.state.tl[i])}</b>.</p><p class="small muted">Uten vektreduksjon og med mange enheter faller treningsfeilen mot null mens testfeilen stiger – overtilpasning. Tidlig stopp (færre epoker) og vektreduksjon er to måter å regularisere på. Tapet er ikke konvekst: «Ny start» kan gi en annen løsning.</p>`;
    } },

  /* ---------------- Modul 11 (klustring) ---------------- */
  { id: 'kmeans', mod: 'm12', title: 'K-means steg for steg', plots: 2,
    intro: 'Trykk «Neste steg» for å veksle mellom de to stegene i Lloyds algoritme: (1) tilordne hvert punkt til nærmeste sentroide, (2) flytt hver sentroide til gjennomsnittet av punktene sine. Målfunksjonen $W$ (sum av kvadrerte avstander) kan aldri øke.',
    ctrls: [{ id: 'K', l: 'Antall klynger K', min: 1, max: 8, step: 1, v: 3 }, { id: 'sp', l: 'Spredning i gruppene', min: 0.2, max: 2, step: 0.1, v: 0.7 }],
    btns: [{ id: 'steg', l: 'Neste steg' }, { id: 'kjør', l: 'Kjør til konvergens' }, { id: 'start', l: 'Ny tilfeldig start' }, { id: 'nye', l: 'Nye data' }],
    draw(v, els, info, ctx) {
      const { K, sp } = v; const c = C(); const S = ctx.state; const dkey = `${sp}|${ctx.seed}`;
      if (S.dkey !== dkey) { S.dkey = dkey; const r = A.rng(ctx.seed); const cen = [[-2, -1], [2, -1.5], [0, 2.2], [3, 2.5]]; S.P = []; cen.forEach(cc => { for (let i = 0; i < 40; i++) S.P.push([cc[0] + sp * r.n(), cc[1] + sp * r.n()]); });
        S.elbow = Array.from({ length: 8 }, (_, kk) => { let best = Infinity; for (let s = 0; s < 8; s++) { const r2 = A.rng(ctx.seed * 13 + s * 7 + kk); let Cc = r2.shuffle(S.P).slice(0, kk + 1).map(p => p.slice()); let o; for (let it = 0; it < 50; it++) { o = A.kmeansStep(S.P, Cc); Cc = o.C; } best = Math.min(best, o.W); } return best; }); S.ck = null; }
      const P = S.P; if (S.ck !== `${K}|${dkey}` || ctx.ev === 'start') { S.ck = `${K}|${dkey}`; const r = A.rng((ctx.seed + (S.restart = (S.restart || 0) + (ctx.ev === 'start' ? 1 : 0))) * 31 + K); S.C = r.shuffle(P).slice(0, K).map(p => p.slice()); S.lab = null; S.it = 0; S.phase = 'tilordne'; S.hist = []; }
      const Wof = (lab, Cc) => P.reduce((s, p, i) => s + (p[0] - Cc[lab[i]][0]) ** 2 + (p[1] - Cc[lab[i]][1]) ** 2, 0);
      const assign = () => P.map(p => { let b = 0, bd = Infinity; S.C.forEach((cc, k) => { const d = (p[0] - cc[0]) ** 2 + (p[1] - cc[1]) ** 2; if (d < bd) { bd = d; b = k; } }); return b; });
      const step = () => { if (S.phase === 'tilordne') { S.lab = assign(); S.phase = 'flytt'; } else { S.C = S.C.map((cc, k) => { const m = P.filter((_, i) => S.lab[i] === k); return m.length ? [mean(m.map(p => p[0])), mean(m.map(p => p[1]))] : cc; }); S.phase = 'tilordne'; S.it++; } S.hist.push(Wof(S.lab, S.C)); };
      if (ctx.ev === 'steg') step(); if (ctx.ev === 'kjør') { for (let i = 0; i < 100; i++) { const prev = S.lab ? S.lab.join() : ''; step(); step(); if (S.lab.join() === prev) break; } }
      const lab = S.lab || P.map(() => -1); const tr = [];
      for (let k = -1; k < K; k++) { const m = P.filter((_, i) => lab[i] === k); if (m.length) tr.push(Pts(m.map(p => p[0]), m.map(p => p[1]), k < 0 ? 'Ikke tilordnet' : `Klynge ${k + 1}`, k < 0 ? c.mut : PAL[k % 8], { size: 7 })); }
      tr.push(Pts(S.C.map(p => p[0]), S.C.map(p => p[1]), 'Sentroider', c.ink, { size: 16, sym: 'x', op: 1 }));
      plot(els[0], tr, { xaxis: { title: 'x₁', range: [-5, 6] }, yaxis: { title: 'x₂', range: [-5, 6], scaleanchor: 'x' }, height: 420 });
      const ks = Array.from({ length: 8 }, (_, i) => i + 1);
      plot(els[1], [Ln(ks, S.elbow, 'Minste W (8 starter)', c.acc, { extra: { mode: 'lines+markers' } }), Pts([K], [S.elbow[K - 1]], 'Valgt K', c.bad, { size: 12 })], { xaxis: { title: 'K', dtick: 1 }, yaxis: { title: 'W (innenfor-klynge-sum)' }, height: 260 });
      const W = S.lab ? Wof(S.lab, S.C) : NaN;
      info.innerHTML = R`<p>Iterasjon ${S.it}, neste steg: <b>${S.phase === 'tilordne' ? 'tilordne punkter til nærmeste sentroide' : 'flytte sentroidene til gjennomsnittene'}</b>. ${S.lab ? R`$W=${fk(W, 1)}$.` : ''} ${S.hist.length > 1 ? `Utvikling av W: ${S.hist.slice(-6).map(x => fm(x, 1)).join(' → ')}.` : ''}</p><p class="small muted">Dataene har fire grupper. «Albuen» i den nederste figuren – der W slutter å falle bratt – peker på et rimelig K. Ulike starter kan gi ulike lokale minima; prøv K = 4 med flere starter.</p>`;
    } }
  ];

  // ---------- Montering ----------
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const STATES = {};
  function waitPlotly(cb, n = 0) { if (window.Plotly) cb(); else if (n < 200) setTimeout(() => waitPlotly(cb, n + 1), 50); }
  function mount(host, id, opts = {}) {
    const L = LABS.find(l => l.id === id); if (!L) return; const st = STATES[id] = STATES[id] || { seed: 7, state: {}, vals: {} };
    L.ctrls.forEach(c => { if (st.vals[c.id] === undefined) st.vals[c.id] = c.v; }); (L.sel || []).forEach(s => { if (st.vals[s.id] === undefined) st.vals[s.id] = s.o[0][0]; });
    host.innerHTML = `<div class="lab" data-lab="${id}">${opts.title === false ? '' : `<h3>${L.title}</h3>`}<p class="small muted lab-intro">${L.intro}</p>
      <div class="lab-grid"><div class="lab-ctrl">${(L.sel || []).map(s => `<label class="lab-row"><span>${esc(s.l)}</span><select data-k="${s.id}">${s.o.map(o => `<option value="${o[0]}"${o[0] === st.vals[s.id] ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select></label>`).join('')}
        ${L.ctrls.map(c => `<label class="lab-row"><span>${esc(c.l)} <b data-o="${c.id}">${String(st.vals[c.id]).replace('.', ',')}</b></span><input type="range" data-k="${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${st.vals[c.id]}"></label>`).join('')}
        <div class="lab-btns">${(L.btns || []).map(b => `<button class="btn" data-b="${b.id}">${esc(b.l)}</button>`).join('')}<button class="btn" data-b="reset">Tilbakestill</button></div></div>
        <div class="lab-out">${Array.from({ length: L.plots || 1 }, (_, i) => `<div class="lab-plot" data-p="${i}"></div>`).join('')}<div class="lab-info prose small"></div></div></div></div>`;
    const root = host.querySelector('.lab'), els = [...root.querySelectorAll('.lab-plot')], info = root.querySelector('.lab-info'); let pending = null, ev = null;
    const run = () => { pending = null; if (!document.body.contains(root)) return; const e = ev; ev = null;
      try { L.draw(Object.assign({}, st.vals), els, info, { seed: st.seed, state: st.state, ev: e }); } catch (err) { info.textContent = 'Feil i modellen: ' + err.message; console.error(err); }
      if (window.renderMathIn) window.renderMathIn(info); };
    const schedule = () => { if (!pending) pending = requestAnimationFrame(() => waitPlotly(run)); };
    root.addEventListener('input', e => { const k = e.target.dataset.k; if (!k) return; const val = e.target.tagName === 'SELECT' ? e.target.value : +e.target.value; st.vals[k] = val; const o = root.querySelector(`[data-o="${k}"]`); if (o) o.textContent = String(val).replace('.', ','); schedule(); });
    root.addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (!b) return; const id2 = b.dataset.b;
      if (id2 === 'nye') { st.seed++; st.state = {}; } else if (id2 === 'reset') { L.ctrls.forEach(c => { st.vals[c.id] = c.v; }); (L.sel || []).forEach(s => { st.vals[s.id] = s.o[0][0]; }); st.state = {}; mount(host, id, opts); return; } else ev = id2; schedule(); });
    if (window.renderMathIn) window.renderMathIn(root.querySelector('.lab-intro')); schedule();
  }
  window.LABS = { list: LABS, mount, forModule: mid => LABS.filter(l => l.mod === mid) };
})();
