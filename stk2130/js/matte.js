/* Matematikkmotor: rene funksjoner uten avhengighet til nettsiden (testes i test/test.js). */
(function (root) {
  const M = {};
  // --- Tilfeldige tall ---
  M.rng = function (seed) { // mulberry32
    let a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  M.exp = (u, rate) => -Math.log(1 - u()) / rate;
  M.normal = (u) => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
  M.trekk = function (u, p) { // trekk indeks fra sannsynlighetsvektor
    let r = u(), i = 0;
    for (; i < p.length - 1; i++) { r -= p[i]; if (r < 0) return i; }
    while (i > 0 && p[i] === 0) i--;
    return i;
  };
  M.poisson = function (u, m) { // eksakt: tell eksponentialfordelte ankomster
    let n = 0, t = M.exp(u, 1);
    while (t < m) { n++; t += M.exp(u, 1); }
    return n;
  };
  // --- Fordelinger ---
  M.lfak = function (n) { let s = 0; for (let i = 2; i <= n; i++) s += Math.log(i); return s; };
  M.fak = (n) => Math.round(Math.exp(M.lfak(n)));
  M.poisPmf = (k, m) => m === 0 ? (k === 0 ? 1 : 0) : Math.exp(-m + k * Math.log(m) - M.lfak(k));
  M.poisCdf = (k, m) => { let s = 0; for (let i = 0; i <= k; i++) s += M.poisPmf(i, m); return s; };
  M.binom = (n, k) => Math.round(Math.exp(M.lfak(n) - M.lfak(k) - M.lfak(n - k)));
  M.binPmf = (k, n, p) => M.binom(n, k) * p ** k * (1 - p) ** (n - k);
  M.npdf = (x, m = 0, s = 1) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
  M.Phi = function (x) { // Hart/West, ca. 1e-15
    const z = Math.abs(x); let c = 0;
    if (z <= 37) {
      const e = Math.exp(-z * z / 2);
      if (z < 7.07106781186547) {
        let b = 0.0352624965998911 * z + 0.700383064443688;
        b = b * z + 6.37396220353165; b = b * z + 33.912866078383; b = b * z + 112.079291497871;
        b = b * z + 221.213596169931; b = b * z + 220.206867912376; c = e * b;
        b = 0.0883883476483184 * z + 1.75566716318264; b = b * z + 16.064177579207;
        b = b * z + 86.7807322029461; b = b * z + 296.564248779674; b = b * z + 637.333633378831;
        b = b * z + 793.826512519948; b = b * z + 440.413735824752; c /= b;
      } else c = e / (z + 1 / (z + 2 / (z + 3 / (z + 4 / (z + 0.65))))) / 2.506628274631;
    }
    return x > 0 ? 1 - c : c;
  };
  // --- Lineær algebra ---
  M.id = (n) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => +(i === j)));
  M.mul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, a, k) => s + a * B[k][j], 0)));
  M.vm = (v, P) => P[0].map((_, j) => v.reduce((s, a, i) => s + a * P[i][j], 0));
  M.pow = function (P, n) { let R = M.id(P.length); while (n > 0) { if (n & 1) R = M.mul(R, P); P = M.mul(P, P); n >>= 1; } return R; };
  M.solve = function (A, b) { // Gauss med pivotering; null hvis singulær
    const n = A.length, a = A.map((r, i) => [...r, b[i]]);
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r;
      if (Math.abs(a[p][c]) < 1e-12) return null;
      [a[c], a[p]] = [a[p], a[c]];
      for (let r = 0; r < n; r++) if (r !== c) {
        const f = a[r][c] / a[c][c];
        if (f) for (let k = c; k <= n; k++) a[r][k] -= f * a[c][k];
      }
    }
    return a.map((r, i) => r[n] / r[i]);
  };
  // --- Markovkjeder ---
  M.nbr = (P) => P.map((r, i) => r.map((p, j) => (p > 0 && i !== j) ? j : -1).filter(j => j >= 0));
  M.reach = function (P, i) { const N = M.nbr(P), S = new Set([i]), q = [i]; while (q.length) for (const j of N[q.pop()]) if (!S.has(j)) { S.add(j); q.push(j); } return S; };
  M.classes = function (P) { // [{states, closed}]
    const R = P.map((_, i) => M.reach(P, i)), seen = new Set(), out = [];
    P.forEach((_, i) => {
      if (seen.has(i)) return;
      const C = P.map((_, j) => j).filter(j => R[i].has(j) && R[j].has(i));
      C.forEach(j => seen.add(j));
      out.push({ states: C, closed: [...R[i]].every(j => C.includes(j)) });
    });
    return out;
  };
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  M.gcd = gcd;
  M.period = function (P, i) { // sfd av returlengder via BFS-nivåer i klassen; 0 hvis ingen retur
    const C = M.classes(P).find(c => c.states.includes(i)).states, d = { [i]: 0 }, q = [i]; let g = 0;
    while (q.length) { const x = q.shift(); for (const y of C) if (P[x][y] > 0) { if (d[y] === undefined) { d[y] = d[x] + 1; q.push(y); } else g = gcd(g, Math.abs(d[x] + 1 - d[y])); } }
    return g;
  };
  M.stat = function (P) { // entydig stasjonær fordeling, ellers null
    if (M.classes(P).filter(c => c.closed).length !== 1) return null;
    const n = P.length, A = M.id(n).map((_, j) => P.map((r, i) => r[j] - (i === j ? 1 : 0)));
    A[n - 1] = Array(n).fill(1);
    const x = M.solve(A, [...Array(n - 1).fill(0), 1]);
    return x && x.map(v => Math.abs(v) < 1e-14 ? 0 : v);
  };
  M.hit = function (P, A) { // P_i(H^A < oo), minimal løsning
    const n = P.length, inA = i => A.includes(i), can = P.map((_, i) => [...M.reach(P, i)].some(inA));
    const S = P.map((_, i) => i).filter(i => !inA(i) && can[i]);
    const x = S.length ? M.solve(S.map(i => S.map(j => +(i === j) - P[i][j])), S.map(i => A.reduce((s, j) => s + P[i][j], 0))) : [];
    return P.map((_, i) => inA(i) ? 1 : can[i] ? x[S.indexOf(i)] : 0);
  };
  M.hitTime = function (P, A, r) { // E_i[H^A] (evt. med kostnad r_i per steg)
    const h = M.hit(P, A), S = P.map((_, i) => i).filter(i => !A.includes(i) && h[i] > 1 - 1e-9);
    const x = S.length ? M.solve(S.map(i => S.map(j => +(i === j) - P[i][j])), S.map(i => r ? r[i] : 1)) : [];
    return P.map((_, i) => A.includes(i) ? 0 : S.includes(i) ? x[S.indexOf(i)] : Infinity);
  };
  M.tv = (a, b) => a.reduce((s, x, i) => s + Math.abs(x - b[i]), 0) / 2;
  // --- Kontinuerlig tid ---
  M.expm = function (Q, t) { // uniformisering med dobling
    const n = Q.length, L = Math.max(1e-12, ...Q.map((r, i) => -r[i])); let k = 0, s = t;
    while (L * s > 1) { s /= 2; k++; }
    const P = Q.map((r, i) => r.map((q, j) => +(i === j) + q / L));
    let R = M.id(n).map(r => r.map(() => 0)), T = M.id(n);
    for (let m = 0; m < 30; m++) { const w = M.poisPmf(m, L * s); R = R.map((r, i) => r.map((v, j) => v + w * T[i][j])); T = M.mul(T, P); }
    while (k--) R = M.mul(R, R);
    return R;
  };
  M.statQ = function (Q) { const L = 1.1 * Math.max(...Q.map((r, i) => -r[i])); return M.stat(Q.map((r, i) => r.map((q, j) => +(i === j) + q / L))); };
  M.mms = function (la, mu, s, N = 400) { // stasjonær fordeling i M/M/s
    if (la >= s * mu) return null;
    const p = [1]; for (let n = 1; n < N; n++) p.push(p[n - 1] * la / (Math.min(n, s) * mu));
    const Z = p.reduce((a, b) => a + b); return p.map(x => x / Z);
  };
  // --- Forgrening: minste rot av G(s)=s ---
  M.utdoing = function (p) { let s = 0; for (let i = 0; i < 200000; i++) { const t = p.reduceRight((a, c) => a * s + c, 0); if (Math.abs(t - s) < 1e-15) return t; s = t; } return s; };
  M.ruin = (i, N, p) => Math.abs(p - .5) < 1e-12 ? 1 - i / N : (((1 - p) / p) ** i - ((1 - p) / p) ** N) / (1 - ((1 - p) / p) ** N);
  root.M = M;
  if (typeof module !== 'undefined') module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
