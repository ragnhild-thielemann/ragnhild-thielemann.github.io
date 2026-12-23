/* Felles numerikk for interaktive modeller og regneoppgaver. Ingen avhengigheter. */
(function () {
  'use strict';
  // Reproduserbar tilfeldighet (mulberry32) og normalfordelte tall (Box–Muller).
  function rng(seed) {
    let a = seed >>> 0;
    const u = () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    let spare = null;
    const n = () => { if (spare !== null) { const s = spare; spare = null; return s; } let x, y, r; do { x = 2 * u() - 1; y = 2 * u() - 1; r = x * x + y * y; } while (!r || r >= 1); const m = Math.sqrt(-2 * Math.log(r) / r); spare = y * m; return x * m; };
    return { u, n, int: (a, b) => a + Math.floor(u() * (b - a + 1)), shuffle: arr => { const x = arr.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(u() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; } };
  }
  const lin = (a, b, n = 200) => Array.from({ length: n }, (_, i) => a + (b - a) * i / (n - 1));
  const sum = a => a.reduce((s, x) => s + x, 0);
  const mean = a => sum(a) / a.length;
  const mse = (y, f) => { let s = 0; for (let i = 0; i < y.length; i++) s += (y[i] - f[i]) ** 2; return s / y.length; };

  // Lineær algebra for små matriser (radvis arrays).
  const T = A => A[0].map((_, j) => A.map(r => r[j]));
  const mm = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, a, k) => s + a * B[k][j], 0)));
  const mv = (A, x) => A.map(r => r.reduce((s, a, k) => s + a * x[k], 0));
  function solve(A, b) { // Gauss med delvis pivotering
    const n = A.length, M = A.map((r, i) => r.concat([b[i]]));
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]]; const d = M[c][c] || 1e-12;
      for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / d; if (f) for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
    }
    return M.map((r, i) => r[n] / (r[i] || 1e-12));
  }
  function inv(A) { const n = A.length; const I = A.map((_, i) => A.map((_, j) => +(i === j))); const cols = I.map(e => solve(A, e)); return T(cols); }
  function xtx(X) { const p = X[0].length, G = Array.from({ length: p }, () => new Array(p).fill(0)); for (const r of X) for (let i = 0; i < p; i++) for (let j = i; j < p; j++) G[i][j] += r[i] * r[j]; for (let i = 0; i < p; i++) for (let j = 0; j < i; j++) G[i][j] = G[j][i]; return G; }
  function xty(X, y) { const p = X[0].length, v = new Array(p).fill(0); X.forEach((r, i) => { for (let j = 0; j < p; j++) v[j] += r[j] * y[i]; }); return v; }
  function lstsq(X, y, lam = 0, pen) { // (X'X + lam*D)^{-1} X'y, D = diag(pen) (standard: 1 for alle)
    const G = xtx(X); for (let j = 0; j < G.length; j++) G[j][j] += lam * (pen ? pen[j] : 1) + 1e-10; return solve(G, xty(X, y));
  }
  // Egenverdier/-vektorer for symmetrisk matrise (Jacobi).
  function eigSym(A0) {
    const n = A0.length, A = A0.map(r => r.slice()), V = A.map((_, i) => A.map((_, j) => +(i === j)));
    for (let sweep = 0; sweep < 60; sweep++) {
      let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] ** 2; if (off < 1e-20) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-15) continue; const th = (A[q][q] - A[p][p]) / (2 * A[p][q]);
        const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < n; k++) { const akp = A[k][p], akq = A[k][q]; A[k][p] = c * akp - s * akq; A[k][q] = s * akp + c * akq; }
        for (let k = 0; k < n; k++) { const apk = A[p][k], aqk = A[q][k]; A[p][k] = c * apk - s * aqk; A[q][k] = s * apk + c * aqk; }
        for (let k = 0; k < n; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
      }
    }
    const idx = A.map((_, i) => i).sort((i, j) => A[j][j] - A[i][i]);
    return { values: idx.map(i => A[i][i]), vectors: idx.map(i => V.map(r => r[i])) }; // vectors[m] = m-te egenvektor
  }

  // Fordelinger.
  function erf(x) { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return s * y; }
  const pnorm = x => 0.5 * (1 + erf(x / Math.SQRT2));
  const dnorm = (x, m = 0, s = 1) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
  function qnorm(p) { let lo = -10, hi = 10; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (pnorm(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
  function lgamma(x) { const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; let y = x, t = x + 5.5; t -= (x + 0.5) * Math.log(t); let s = 1.000000000190015; for (const v of c) s += v / ++y; return -t + Math.log(2.5066282746310005 * s / x); }
  function betacf(a, b, x) { let qab = a + b, qap = a + 1, qam = a - 1, c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d; let h = d;
    for (let m = 1; m <= 200; m++) { const m2 = 2 * m; let aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < 1e-30) d = 1e-30; c = 1 + aa / c; if (Math.abs(c) < 1e-30) c = 1e-30; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 3e-12) break; }
    return h; }
  function ibeta(x, a, b) { if (x <= 0) return 0; if (x >= 1) return 1; const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b; }
  const pt = (t, df) => { const x = df / (df + t * t); const p = 0.5 * ibeta(x, df / 2, 0.5); return t > 0 ? 1 - p : p; };
  function qt(p, df) { let lo = -200, hi = 200; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (pt(m, df) < p) lo = m; else hi = m; } return (lo + hi) / 2; }

  // Chebyshev-basis på [-1,1] gir stabile polynomtilpasninger.
  function cheb(x, d) { const r = [1]; if (d >= 1) r.push(x); for (let k = 2; k <= d; k++) r.push(2 * x * r[k - 1] - r[k - 2]); return r; }

  // Lasso med koordinatvis nedstigning: min RSS + lam * sum|b_j| (kolonner antas sentrert, ingen skjæringsledd).
  function lasso(X, y, lam, b0, iters = 300) {
    const p = X[0].length, n = X.length, b = b0 ? b0.slice() : new Array(p).fill(0), nn = new Array(p).fill(0);
    for (let j = 0; j < p; j++) for (let i = 0; i < n; i++) nn[j] += X[i][j] ** 2;
    const r = y.slice(); for (let i = 0; i < n; i++) for (let j = 0; j < p; j++) r[i] -= X[i][j] * b[j];
    for (let it = 0; it < iters; it++) { let mx = 0;
      for (let j = 0; j < p; j++) { let z = 0; for (let i = 0; i < n; i++) z += X[i][j] * (r[i] + X[i][j] * b[j]);
        const nb = Math.sign(z) * Math.max(Math.abs(z) - lam / 2, 0) / nn[j], d = nb - b[j];
        if (d) { for (let i = 0; i < n; i++) r[i] -= X[i][j] * d; b[j] = nb; mx = Math.max(mx, Math.abs(d)); } }
      if (mx < 1e-7) break; }
    return b;
  }

  // Regresjonstre i én dimensjon (grådig, minimerer RSS). Returnerer prediksjonsfunksjon og antall blader.
  function tree1d(x, y, maxDepth, minLeaf = 3) {
    const idx = x.map((_, i) => i).sort((a, b) => x[a] - x[b]); let leaves = 0;
    function grow(ids, depth) {
      const ys = ids.map(i => y[i]), m = mean(ys);
      if (depth >= maxDepth || ids.length < 2 * minLeaf) { leaves++; return { leaf: true, v: m }; }
      let best = null, sL = 0, sL2 = 0; const tot = sum(ys), tot2 = ys.reduce((s, v) => s + v * v, 0);
      for (let k = 0; k < ids.length - 1; k++) { const v = y[ids[k]]; sL += v; sL2 += v * v; const nl = k + 1, nr = ids.length - nl;
        if (nl < minLeaf || nr < minLeaf || x[ids[k]] === x[ids[k + 1]]) continue;
        const rss = (sL2 - sL * sL / nl) + (tot2 - sL2 - (tot - sL) ** 2 / nr); if (!best || rss < best.rss) best = { rss, k }; }
      if (!best) { leaves++; return { leaf: true, v: m }; }
      const s = (x[ids[best.k]] + x[ids[best.k + 1]]) / 2;
      return { s, l: grow(ids.slice(0, best.k + 1), depth + 1), r: grow(ids.slice(best.k + 1), depth + 1) };
    }
    const root = grow(idx, 0);
    const pred = t => { let nd = root; while (!nd.leaf) nd = t < nd.s ? nd.l : nd.r; return nd.v; };
    return { pred, leaves, root };
  }

  // K-means (Lloyd) med gitte startsentroider.
  function kmeansStep(P, C) { const lab = P.map(p => { let b = 0, bd = Infinity; C.forEach((c, k) => { const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2; if (d < bd) { bd = d; b = k; } }); return b; });
    const NC = C.map((c, k) => { const m = P.filter((_, i) => lab[i] === k); return m.length ? [mean(m.map(p => p[0])), mean(m.map(p => p[1]))] : c; });
    const W = P.reduce((s, p, i) => s + (p[0] - NC[lab[i]][0]) ** 2 + (p[1] - NC[lab[i]][1]) ** 2, 0); return { lab, C: NC, W }; }

  // Tallformat: norsk desimalkomma, uten unødvendige nuller. fm(x) for tekst, fk(x) for KaTeX.
  const fm = (x, d = 3) => { if (!isFinite(x)) return '–'; const r = +(+x).toFixed(d); return String(r).replace('.', ','); };
  const fk = (x, d = 3) => fm(x, d).replace(',', '{,}');

  window.STAT = { rng, lin, sum, mean, mse, T, mm, mv, solve, inv, xtx, xty, lstsq, eigSym, erf, pnorm, dnorm, qnorm, pt, qt, cheb, lasso, tree1d, kmeansStep, fm, fk };
})();
