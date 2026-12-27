/* Oppgavemaler med tilfeldige parametere. Hver mal: (u) => {tittel, kap, deler:[{t, kap, svar?, los}]}.
   Fasiten regnes ut i kode (matte.js), ikke for hånd. Uten svar: selvvurdering. */
(function (root) {
const M = root.M, r = String.raw, MAL = {};
const sfd = M.gcd;
const pick = (u, a) => a[Math.floor(u() * a.length)], hel = (u, a, b) => a + Math.floor(u() * (b - a + 1));
const n = (x, d = 4) => { let s = (+x.toFixed(d)).toString(); return s.replace('.', '{,}'); };
const fr = (a, b) => { const g = sfd(Math.abs(a), b) || 1; a /= g; b /= g; return b === 1 ? '' + a : r`\tfrac{` + a + '}{' + b + '}'; };
const radTilf = (u, k, D, min1) => { // rad av heltall >= min1 med sum D
  const a = Array(k).fill(min1); let rest = D - k * min1; while (rest-- > 0) a[hel(u, 0, k - 1)]++; return a; };
const mat = (A, D) => r`\begin{pmatrix}` + A.map(x => x.map(v => fr(v, D)).join('&')).join(r`\\[1mm]`) + r`\end{pmatrix}`;
const matn = (A) => r`\begin{pmatrix}` + A.map(x => x.map(v => n(v)).join('&')).join(r`\\`) + r`\end{pmatrix}`;
const S = (l, v, tol) => ({ l, v, tol });
MAL.hjelp = { n, fr, mat, matn };

MAL.reduserbar = (u) => {
  const D = 6, a = radTilf(u, 3, D, 1), b = radTilf(u, 3, D, 1), c1 = hel(u, 1, 5), c2 = hel(u, 1, 5);
  // tilstand 1,2 transiente; {3} absorberende; {4,5} lukket
  const A = [[0, a[0], a[1], a[2], 0], [b[0], 0, b[1], 0, b[2]], [0, 0, D, 0, 0], [0, 0, 0, D - c1, c1], [0, 0, 0, c2, D - c2]];
  const P = A.map(x => x.map(v => v / D)), h = M.hit(P, [2]), k = M.hitTime(P, [2, 3, 4]), p45 = c2 / (c1 + c2);
  return { tittel: 'Kjede med flere klasser', kap: 'treffetider', deler: [
    { kap: 'rekurrens', t: r`En Markovkjede på $\{1,2,3,4,5\}$ har $$P=` + mat(A, D) + r`.$$ Tegn tilstandsdiagrammet. Hvor mange kommuniserende klasser er det, og hvor mange av dem er rekurrente? Begrunn.`, svar: [S('Antall klasser', 3), S('Rekurrente klasser', 2)],
      los: r`$1\leftrightarrow2$, og fra begge kan kjeden gå ut uten å komme tilbake. $\{1,2\}$ er ikke lukket ⇒ transient. $\{3\}$ er absorberende og $\{4,5\}$ er lukket, begge endelige ⇒ rekurrente.` },
    { kap: 'treffetider', t: r`Finn sannsynligheten for å bli absorbert i 3 når kjeden starter i 1.`, svar: [S('h₁', h[0])],
      los: r`$h_1=` + fr(a[0], D) + 'h_2+' + fr(a[1], D) + r`$ og $h_2=` + fr(b[0], D) + 'h_1+' + fr(b[1], D) + r`$. Innsetting: $h_1=\dfrac{` + fr(a[1], D) + '+' + fr(a[0], D) + r`\cdot` + fr(b[1], D) + '}{1-' + fr(a[0], D) + r`\cdot` + fr(b[0], D) + r`}\approx` + n(h[0]) + '$.' },
    { kap: 'treffetider', t: r`Finn forventet tid fra 1 til kjeden når en rekurrent tilstand.`, svar: [S('k₁', k[0])],
      los: r`$k_1=1+` + fr(a[0], D) + r`k_2$ og $k_2=1+` + fr(b[0], D) + r`k_1$. Altså $k_1=\dfrac{1+` + fr(a[0], D) + '}{1-' + fr(a[0], D) + r`\cdot` + fr(b[0], D) + r`}\approx` + n(k[0]) + '$.' },
    { kap: 'konvergens', t: r`Finn $\lim_{n\to\infty}p^{(n)}_{14}$ og begrunn at grensen finnes.`, svar: [S('Grense', (1 - h[0]) * p45)],
      los: r`Klassen $\{4,5\}$ er endelig, lukket og aperiodisk (sløyfer), med $\pi_4=` + fr(c2, c1 + c2) + r`$ fra balansen $` + fr(c1, D) + r`\pi_4=` + fr(c2, D) + r`\pi_5$. Grensen er sannsynligheten for å havne der ganger likevekten: $(1-h_1)\pi_4\approx` + n(1 - h[0]) + r`\cdot` + n(p45) + '=' + n((1 - h[0]) * p45) + '$.' } ] };
};

MAL.ergodisk = (u) => {
  const D = pick(u, [4, 5, 6, 10]); let A;
  do { A = [radTilf(u, 3, D, 0), radTilf(u, 3, D, 0), radTilf(u, 3, D, 0)]; }
  while (M.classes(A).length !== 1 || M.period(A, 0) !== 1 || A.flat().filter(x => !x).length > 2 || A.flat().includes(D));
  const P = A.map(x => x.map(v => v / D)), pi = M.stat(P), P2 = M.mul(P, P), i = hel(u, 0, 2), j = hel(u, 0, 2), f = [hel(u, 5, 12) * 10, hel(u, 1, 5) * 10, -hel(u, 2, 9) * 10];
  return { tittel: 'Likevekt i en irredusibel kjede', kap: 'stasjonaer', deler: [
    { kap: 'markovkjeder', t: r`En maskin er hver dag i tilstand 1 (bra), 2 (slitt) eller 3 (stans), med $$P=` + mat(A, D) + r`.$$ Finn $\mathbb P(X_2=` + (j + 1) + r`\mid X_0=` + (i + 1) + ')$.', svar: [S('Sannsynlighet', P2[i][j])],
      los: r`Chapman–Kolmogorov: $\sum_kp_{` + (i + 1) + 'k}p_{k' + (j + 1) + '}=' + [0, 1, 2].map(k => fr(A[i][k], D) + r`\cdot` + fr(A[k][j], D)).join('+') + '=' + n(P2[i][j]) + '$.' },
    { kap: 'stasjonaer', t: r`Finn den stasjonære fordelingen.`, svar: [S('π₁', pi[0]), S('π₂', pi[1]), S('π₃', pi[2])],
      los: 'Kolonneligningene er ' + [0, 1].map(c => r`$\pi_` + (c + 1) + '=' + [0, 1, 2].map(k => fr(A[k][c], D) + r`\pi_` + (k + 1)).join('+') + '$').join(' og ') + r`, sammen med $\pi_1+\pi_2+\pi_3=1$. Løsningen er $\pi\approx(` + pi.map(x => n(x)).join(r`,\ `) + r`)$. Kontroller i kolonne 3.` },
    { kap: 'konvergens', t: r`Konvergerer $\mathbb P(X_n=j)$ mot $\pi_j$ for enhver startfordeling? Nevn alle betingelsene du bruker.`,
      los: r`Ja. Kjeden er endelig og **irredusibel** (alle tilstander når hverandre, vis veiene), så $\pi$ finnes og er entydig. Den er **aperiodisk**: ` + (A.some((x, k) => x[k]) ? r`det finnes en tilstand med $p_{ii}>0$, og periode er en klasseegenskap.` : r`det finnes returveier med lengde uten felles faktor (2 og 3).`) + r` Konvergensteoremet gir resultatet.` },
    { kap: 'konvergens', t: r`Dagsgevinsten er ` + f[0] + ', ' + f[1] + ' og ' + (f[2] + '').replace('-', '−') + r` (kr) i tilstand 1, 2 og 3. Hva blir gjennomsnittlig gevinst per dag i det lange løp, og hvor mange dager går det i snitt mellom starten på to besøk i tilstand 3?`, svar: [S('Gevinst per dag', pi.reduce((s, x, k) => s + x * f[k], 0)), S('Returtid til 3', 1 / pi[2])],
      los: r`Ergodeteoremet: $\sum_i\pi_if(i)\approx` + n(pi.reduce((s, x, k) => s + x * f[k], 0), 2) + r`$. Returtiden er $m_3=1/\pi_3\approx` + n(1 / pi[2], 3) + r`$ (ett «besøk» er hver dag i tilstand 3).` } ] };
};

MAL.ruin = (u) => {
  const N = hel(u, 5, 9), i = hel(u, 2, N - 2), p = pick(u, [.4, .45, .55, .6]), q = +(1 - p).toFixed(2), rr = q / p, h = 1 - M.ruin(i, N, p), kk = i / (q - p) - N / (q - p) * h;
  return { tittel: 'Spillerens ruin', kap: 'treffetider', deler: [
    { kap: 'treffetider', t: r`En spiller starter med ` + i + r` kr og satser 1 kr per runde. Hun vinner hver runde med sannsynlighet $p=` + n(p) + r`$ og slutter når hun har ` + N + r` kr eller er blakk. Sett opp og løs differensligningen for $h_i=\mathbb P_i(\text{når }` + N + r`\text{ kr})$. Oppgi $h_{` + i + '}$.', svar: [S('h', h)],
      los: r`$h_i=ph_{i+1}+qh_{i-1}$, $h_0=0$, $h_{` + N + r`}=1$. Differansene er geometriske med kvotient $r=q/p=` + n(rr) + r`$. $h_{` + i + r`}=\dfrac{1-r^{` + i + '}}{1-r^{' + N + r`}}\approx` + n(h) + '$.' },
    { kap: 'treffetider', t: r`Finn forventet antall runder.`, svar: [S('Runder', kk)],
      los: r`$\dfrac{i}{q-p}-\dfrac{N}{q-p}h_i=\dfrac{` + i + '-' + N + r`\cdot` + n(h) + '}{' + n(q - p) + r`}\approx` + n(kk, 3) + r`$. Kontroll med betinging: forventet endring per runde er $p-q$, så forventet sluttformue er $i+(p-q)\,\mathbb E[T]=Nh_i$.` },
    { kap: 'rekurrens', t: r`Anta at spilleren aldri stopper frivillig ($N=\infty$). Hva er sannsynligheten for at hun til slutt blir blakk?`, svar: [S('Sannsynlighet', p > .5 ? rr ** i : 1)],
      los: p > .5 ? r`$p>\frac12$, så ruinsannsynligheten er $(q/p)^{` + i + r`}\approx` + n(rr ** i) + r`$: minste ikke-negative løsning av ligningene.` : r`$p\le\frac12$ gir $h_i\to0$ når $N\to\infty$, så ruin er sikker: 1.` } ] };
};

MAL.lager = (u) => {
  const D = 8, d = radTilf(u, 4, D, 1), a = pick(u, [1, 2, 3, 4]), c = 2, pd = d.map(x => x / D);
  const E = i => pd.reduce((s, x, k) => s + x * Math.max(k - i, 0), 0), rad = i => { const v = [0, 0, 0]; pd.forEach((x, k) => v[Math.max(i - k, 0)] += x); return v; };
  const L = [0, 1].map(m => { const P = [0, 1, 2].map(i => rad(i <= m ? c : i)), pi = M.stat(P); return { P, pi, g: pi.slice(0, m + 1).reduce((x, y) => x + y), f: pi.reduce((s, x, i) => s + x * E(i <= m ? c : i), 0) }; });
  const b = a * (L[1].g - L[0].g) / (L[0].f - L[1].f), h = P => mat(P.map(x => x.map(v => Math.round(v * D))), D);
  return { tittel: 'Optimal lagerstyring', kap: 'lagerstyring', deler: [
    { kap: 'lagerstyring', t: r`Et lager har kapasitet 2. Etterspørselen per uke er $D\in\{0,1,2,3\}$ med sannsynligheter $` + d.map(x => fr(x, D)).join(r`,\ `) + r`$, uavhengig fra uke til uke. Er beholdningen ved ukeslutt $\le m$, fylles lageret helt opp før neste uke. Sett opp overgangsmatrisen for $m=0$ og $m=1$ og finn stasjonær sannsynlighet for tomt lager i hvert tilfelle.`, svar: [S('π₀ for m=0', L[0].pi[0]), S('π₀ for m=1', L[1].pi[0])],
      los: r`$$P^{(0)}=` + h(L[0].P) + r`,\quad P^{(1)}=` + h(L[1].P) + r`$$ $\pi^{(0)}\approx(` + L[0].pi.map(x => n(x)).join(',\\ ') + r`)$ og $\pi^{(1)}\approx(` + L[1].pi.map(x => n(x)).join(',\\ ') + r`)$ (alle radene er like for $m=1$).` },
    { kap: 'lagerstyring', t: r`Finn $g(m)$, andel uker med påfyll, og $f(m)$, gjennomsnittlig udekket etterspørsel per uke.`, svar: [S('g(0)', L[0].g), S('g(1)', L[1].g), S('f(0)', L[0].f), S('f(1)', L[1].f)],
      los: r`$\mathbb E[(D-2)^+]=` + n(E(2)) + r`$ og $\mathbb E[(D-1)^+]=` + n(E(1)) + r`$. $g(0)=\pi^{(0)}_0$, $g(1)=\pi_0^{(1)}+\pi^{(1)}_1$. $f(0)=(\pi^{(0)}_0+\pi^{(0)}_2)\cdot` + n(E(2)) + r`+\pi_1^{(0)}\cdot` + n(E(1)) + r`\approx` + n(L[0].f) + r`$ og $f(1)=` + n(L[1].f) + r`$ (alltid full ved ukestart).` },
    { kap: 'konvergens', t: r`Hvert påfyll koster ` + a + r` og hver udekket enhet koster $b$. For hvilke $b$ er $m=1$ best? Begrunn at langtidskostnaden kan regnes ut med $\pi$.`, svar: [S('b større enn', b)],
      los: r`Ergodeteoremet (irredusibel, endelig) gir at tidsgjennomsnittet går mot forventningen under $\pi$ med sannsynlighet 1. $m=1$ er best når $` + a + r`(g(1)-g(0))\lt b(f(0)-f(1))$, altså $b>\dfrac{` + a + r`\cdot` + n(L[1].g - L[0].g) + '}{' + n(L[0].f - L[1].f) + r`}\approx` + n(b, 3) + '$.' } ] };
};

MAL.poisson2 = (u) => {
  const a = hel(u, 2, 6), b = hel(u, 1, 4), k = hel(u, 2, 3), m1 = hel(u, 2, 5), s1 = 1, m2 = hel(u, 6, 12), s2 = 2, t = hel(u, 2, 5), L = a + b;
  const EZ = (a * m1 + b * m2) / L, EZ2 = (a * (m1 * m1 + s1) + b * (m2 * m2 + s2 * s2)) / L;
  return { tittel: 'Kunder i to strømmer', kap: 'poisson', deler: [
    { kap: 'poisson', t: r`Kunder av type A og B kommer som uavhengige Poissonprosesser med ` + a + ' og ' + b + r` per time. Hvor mange minutter går det i snitt til første kunde, og hva er sannsynligheten for at de ` + k + r` første kundene alle er av type A?`, svar: [S('Minutter', 60 / L), S('Sannsynlighet', (a / L) ** k)],
      los: r`Superposisjon: rate $` + L + r`$ per time, snitt $60/` + L + '=' + n(60 / L, 2) + r`$ min. Typene er uavhengige, $\left(` + fr(a, L) + r`\right)^{` + k + r`}\approx` + n((a / L) ** k) + '$.' },
    { kap: 'poisson', t: r`Det kom ` + (L + 1) + r` kunder den første timen. Hva er sannsynligheten for at nøyaktig 2 av dem kom de første 20 minuttene?`, svar: [S('Sannsynlighet', M.binPmf(2, L + 1, 1 / 3))],
      los: r`Betinget på antallet er tidspunktene uavhengige og uniforme: $\binom{` + (L + 1) + r`}2\left(\tfrac13\right)^2\left(\tfrac23\right)^{` + (L - 1) + r`}\approx` + n(M.binPmf(2, L + 1, 1 / 3)) + '$.' },
    { kap: 'grunnlag', t: r`Kjøpesummen har forventning ` + m1 + ' og standardavvik ' + s1 + ' for type A, og ' + m2 + ' og ' + s2 + r` for type B (hundre kr). Finn forventning og standardavvik for kjøpesummen $Z$ til første kunde.`, svar: [S('Forventning', EZ), S('Standardavvik', Math.sqrt(EZ2 - EZ * EZ))],
      los: r`Betinging på type: $\mathbb E[Z]=` + fr(a, L) + r`\cdot` + m1 + '+' + fr(b, L) + r`\cdot` + m2 + '=' + n(EZ) + r`$. $\mathbb E[Z^2]=` + fr(a, L) + '(' + m1 + '^2+' + s1 + '^2)+' + fr(b, L) + '(' + m2 + '^2+' + s2 + '^2)=' + n(EZ2) + r`$. Standardavvik $\sqrt{\mathbb E[Z^2]-\mathbb E[Z]^2}\approx` + n(Math.sqrt(EZ2 - EZ * EZ)) + '$.' },
    { kap: 'poisson', t: r`Begrunn at samlet omsetning på ` + t + r` timer er en sammensatt Poissonvariabel, og finn forventning og standardavvik.`, svar: [S('Forventning', L * t * EZ), S('Standardavvik', Math.sqrt(L * t * EZ2))],
      los: r`Den samlede strømmen er Poisson med rate ` + L + r`, og kjøpesummene er uavhengige, likt fordelte som $Z$ og uavhengige av tidspunktene. $\mathbb E=` + L * t + r`\cdot` + n(EZ) + '=' + n(L * t * EZ, 2) + r`$, $\operatorname{Var}=` + L * t + r`\cdot\mathbb E[Z^2]$, standardavvik $\approx` + n(Math.sqrt(L * t * EZ2), 3) + '$.' } ] };
};

MAL.inhomogen = (u) => {
  const T = pick(u, [6, 8, 10, 12]), c = pick(u, [1, 2, 3]), m = t => c * (T * t * t / 2 - t ** 3 / 3), s = 1, maks = c * T * T / 4;
  return { tittel: 'Varierende ankomstrate', kap: 'poisson', deler: [
    { kap: 'poisson', t: r`Kunder kommer til en butikk som en inhomogen Poissonprosess med intensitet $\lambda(t)=` + (c > 1 ? c : '') + 't(' + T + r`-t)$ for $0\le t\le` + T + r`$. Når er intensiteten størst, og hvor stor er den?`, svar: [S('Tidspunkt', T / 2), S('Største intensitet', maks)], los: r`$\lambda'(t)=` + c + '(' + T + '-2t)=0$ gir $t=' + n(T / 2) + r`$, og $\lambda=` + n(maks) + '$.' },
    { kap: 'poisson', t: r`Finn middelverdifunksjonen $m(t)$ og forventning og standardavvik til antall kunder på en dag.`, svar: [S('Forventning', m(T)), S('Standardavvik', Math.sqrt(m(T)))], los: r`$m(t)=` + (c > 1 ? c : '') + r`\left(` + n(T / 2) + r`t^2-\tfrac{t^3}3\right)$. $m(` + T + r`)=` + n(m(T), 2) + r`$. Poisson: varians lik forventning, standardavvik $` + n(Math.sqrt(m(T)), 3) + '$.' },
    { kap: 'poisson', t: r`Finn sannsynligheten for høyst én kunde i løpet av den første timen.`, svar: [S('Sannsynlighet', M.poisCdf(1, m(s)))], los: r`$m(1)=` + n(m(1)) + r`$, så $e^{-m(1)}(1+m(1))\approx` + n(M.poisCdf(1, m(1))) + '$.' } ] };
};

MAL.ctmc = (u) => {
  const s = pick(u, [.1, .2, .3, .5]), d0 = pick(u, [.05, .1, .2]), f = pick(u, [.5, 1, 2]), d1 = pick(u, [.2, .4, .5]);
  const Q = [[-(s + d0), s, d0], [f, -(f + d1), d1], [0, 0, 0]], q0 = s + d0, q1 = f + d1, k0 = (1 / q0 + s / q0 / q1) / (1 - s / q0 * f / q1), tidS = (s / q0) / (1 - s / q0 * f / q1) / q1;
  return { tittel: 'Frisk – syk – død', kap: 'kontinuerlig', deler: [
    { kap: 'kontinuerlig', t: r`En person er frisk (0), syk (1) eller død (2). Rater per år: $0\to1$: $` + n(s) + r`$, $0\to2$: $` + n(d0) + r`$, $1\to0$: $` + n(f) + r`$, $1\to2$: $` + n(d1) + r`$. Skriv opp generatoren. Hvor lenge varer en sykdomsperiode i snitt, og hva er sannsynligheten for at den ender med død?`, svar: [S('Snittlengde (år)', 1 / q1), S('P(død)', d1 / q1)], los: r`$Q=` + matn(Q) + r`$. Opphold i 1 er $\text{Exp}(` + n(q1) + r`)$ med snitt $` + n(1 / q1) + r`$, og $\mathbb P(\text{død})=` + n(d1) + '/' + n(q1) + '=' + n(d1 / q1) + '$.' },
    { kap: 'kontinuerlig', t: r`Utled Kolmogorovs foroverligning $P'(t)=P(t)Q$, og skriv ut ligningen for $p_{00}(t)$.`, los: r`$\frac{P(t+h)-P(t)}h=P(t)\frac{P(h)-I}h\to P(t)Q$ fordi $P(h)=I+hQ+o(h)$. Element $(0,0)$: $p_{00}'=-` + n(q0) + 'p_{00}+' + n(f) + r`p_{01}$.` },
    { kap: 'kontinuerlig', t: r`Finn forventet levetid for en frisk person.`, svar: [S('År', k0)], los: r`$k_0=\frac1{` + n(q0) + '}+' + n(s / q0) + r`k_1$ og $k_1=\frac1{` + n(q1) + '}+' + n(f / q1) + r`k_0$. Løsningen er $k_0\approx` + n(k0, 3) + '$ år.' },
    { kap: 'kontinuerlig', t: r`Finn forventet samlet tid som syk for en person som er frisk nå.`, svar: [S('År', tidS)], los: r`Forventet antall sykdomsperioder $M$ oppfyller $\mathbb E[M]=` + n(s / q0) + r`(1+` + n(f / q1) + r`\,\mathbb E[M])$, så $\mathbb E[M]\approx` + n(tidS * q1) + r`$. Ganget med snittlengden $` + n(1 / q1) + r`$ gir $` + n(tidS) + '$ år.' } ] };
};

MAL.mm1 = (u) => {
  const la = hel(u, 3, 9), min = pick(u, [4, 5, 6]), mu = 60 / min; if (la >= mu) return MAL.mm1(u); const ro = la / mu;
  return { tittel: 'Kø med én betjent', kap: 'fodselsdod', deler: [
    { kap: 'fodselsdod', t: r`Kunder kommer til en kiosk som en Poissonprosess med ` + la + r` per time. Betjening er eksponentialfordelt med snitt ` + min + r` minutter, én betjent. La $X_t$ være antall kunder i kiosken. Begrunn at $X$ er en fødsels- og dødsprosess, og finn sannsynligheten for at neste ankomst kommer før neste avgang når kiosken ikke er tom.`, svar: [S('Sannsynlighet', la / (la + mu))], los: r`Ankomster og betjening er uavhengige og hukommelsesløse og endrer $X$ med én om gangen: $\lambda_n=` + la + r`$, $\mu_n=60/` + min + '=' + n(mu) + r`$ per time. Konkurrerende eksponentialer: $\frac{` + la + '}{' + la + '+' + n(mu) + r`}\approx` + n(la / (la + mu)) + '$.' },
    { kap: 'fodselsdod', t: r`Finn i likevekt sannsynligheten for tom kiosk og for nøyaktig 2 kunder.`, svar: [S('π₀', 1 - ro), S('π₂', (1 - ro) * ro * ro)], los: r`$\pi_n\lambda=\pi_{n+1}\mu$ gir $\pi_n=(1-\rho)\rho^n$ med $\rho=` + n(ro) + r`$. $\pi_0=` + n(1 - ro) + r`$, $\pi_2\approx` + n((1 - ro) * ro * ro) + '$.' },
    { kap: 'fodselsdod', t: r`Finn forventet antall kunder som *venter* (ikke medregnet den som betjenes), og forventet total tid i kiosken (minutter).`, svar: [S('L_q', ro * ro / (1 - ro)), S('W (min)', 60 / (mu - la))], los: r`$L_q=\frac{\rho^2}{1-\rho}\approx` + n(ro * ro / (1 - ro)) + r`$. $W=\frac1{\mu-\lambda}=\frac1{` + n(mu - la) + r`}$ time $\approx` + n(60 / (mu - la), 2) + r`$ min. Kontroll: $\lambda(W-\frac1\mu)=L_q$.` } ] };
};

MAL.fodselsdod = (u) => {
  const s = pick(u, [1, 2]), K = pick(u, [3, 4]), la = hel(u, 2, 5), mu = hel(u, 2, 4), v = [1]; for (let i = 1; i <= K; i++) v.push(v[i - 1] * la / (Math.min(i, s) * mu));
  const Z = v.reduce((a, b) => a + b), pi = v.map(x => x / Z), L = pi.reduce((a, x, i) => a + i * x, 0), le = la * (1 - pi[K]);
  return { tittel: 'Kø med begrenset plass', kap: 'fodselsdod', deler: [
    { kap: 'fodselsdod', t: r`La $(X_t)$ være en fødsels- og dødsprosess med rater $\lambda_n$ og $\mu_n$ og stasjonær fordeling $\pi$. Vis at $\pi_n\lambda_n=\pi_{n+1}\mu_{n+1}$ for alle $n\ge0$.`, los: r`Balansen i 0 gir $\pi_0\lambda_0=\pi_1\mu_1$. For $n\ge1$: $\pi_n(\lambda_n+\mu_n)=\pi_{n-1}\lambda_{n-1}+\pi_{n+1}\mu_{n+1}$. Med induksjonshypotesen $\pi_{n-1}\lambda_{n-1}=\pi_n\mu_n$ strykes to ledd, og påstanden følger. (Snittargumentet er også fullgodt: kryssinger opp og ned avviker med høyst 1.)` },
    { kap: 'fodselsdod', t: r`Et verksted har ` + s + (s > 1 ? ' mekanikere' : ' mekaniker') + ' og plass til i alt ' + K + r` biler. Biler kommer med rate ` + la + r` per dag og avvises når det er fullt. Hver reparasjon er eksponentialfordelt med rate ` + mu + r` per dag. Finn $\pi_0$ og andelen biler som avvises.`, svar: [S('π₀', pi[0]), S('Avvist', pi[K])], los: r`$\pi_n/\pi_0=` + v.map(x => n(x)).join(r`,\ `) + r`$ for $n=0,\dots,` + K + r`$. Summen er $` + n(Z) + r`$, så $\pi_0\approx` + n(pi[0]) + r`$. Poissonankomster ser $\pi$ (PASTA): andel avvist $=\pi_{` + K + r`}\approx` + n(pi[K]) + '$.' },
    { kap: 'fodselsdod', t: r`Finn forventet antall biler i verkstedet og forventet oppholdstid (dager) for en bil som slipper inn.`, svar: [S('L', L), S('W', L / le)], los: r`$L=\sum n\pi_n\approx` + n(L) + r`$. Effektiv ankomstrate $\lambda(1-\pi_{` + K + r`})\approx` + n(le) + r`$. Little: $W\approx` + n(L / le) + '$ dager.' } ] };
};

MAL.forgrening = (u) => {
  const D = pick(u, [6, 8, 10]); let a; do a = radTilf(u, 3, D, 1); while (a[2] <= a[0]);
  const [p0, p1, p2] = a.map(x => x / D), mu = p1 + 2 * p2, q = p0 / p2, k = hel(u, 2, 4), G = s => p0 + p1 * s + p2 * s * s;
  return { tittel: 'Overlever populasjonen?', kap: 'forgrening', deler: [
    { kap: 'forgrening', t: r`I en forgreningsprosess med $X_0=1$ får hvert individ 0, 1 eller 2 avkom med sannsynligheter $` + a.map(x => fr(x, D)).join(r`,\ `) + r`$. Finn $\mathbb E[X_n]$ generelt og verdien for $n=4$.`, svar: [S('E[X₄]', mu ** 4)], los: r`$\mu=` + n(mu) + r`$. Total forventning gir $\mathbb E[X_{n+1}]=\mu\mathbb E[X_n]$, så $\mathbb E[X_n]=\mu^n$ og $\mathbb E[X_4]\approx` + n(mu ** 4) + '$.' },
    { kap: 'forgrening', t: r`Vis at utdøingssannsynligheten er den minste ikke-negative løsningen av $s=G(s)$.`, los: r`$q_n=\mathbb P(X_n=0)$ oppfyller $q_{n+1}=\sum_kp_kq_n^k=G(q_n)$, $q_0=0$, og vokser mot $q$. Kontinuitet gir $q=G(q)$. For en løsning $s\ge0$ er $q_0\le s$, og $q_n\le s$ gir $q_{n+1}=G(q_n)\le G(s)=s$, så $q\le s$.` },
    { kap: 'forgrening', t: r`Finn utdøingssannsynligheten for start med ett individ og med ` + k + r` individer, og sannsynligheten for utdøing innen to generasjoner fra ett individ.`, svar: [S('Ett individ', q), S(k + ' individer', q ** k), S('Innen 2 generasjoner', G(G(0)))], los: r`$s=` + a.map((x, i) => fr(x, D) + ['', 's', 's^2'][i]).join('+') + r`$ har røttene $1$ og $p_0/p_2=` + fr(a[0], a[2]) + r`$. Minste rot: $q\approx` + n(q) + r`$. Uavhengige grener: $q^{` + k + r`}\approx` + n(q ** k) + r`$. $G(G(0))=G(` + n(p0) + r`)\approx` + n(G(G(0))) + '$.' } ] };
};

MAL.mcmc = (u) => {
  let w; do w = [hel(u, 1, 6), hel(u, 1, 6), hel(u, 1, 6)]; while (new Set(w).size < 3);
  const Z = w[0] + w[1] + w[2], P = w.map((x, i) => w.map((y, j) => i === j ? 0 : .5 * Math.min(1, y / x))); P.forEach((x, i) => x[i] = 1 - x.reduce((a, b) => a + b));
  const i = w.indexOf(Math.max(...w)), j = (i + 1) % 3;
  return { tittel: 'Metropolis-kjede', kap: 'reversibilitet', deler: [
    { kap: 'reversibilitet', t: r`Målfordelingen på $\{1,2,3\}$ er proporsjonal med $(` + w.join(r`,\ `) + r`)$. Forslaget er en av de to andre tilstandene med sannsynlighet $\tfrac12$ hver. Finn $p_{` + (i + 1) + (j + 1) + '}$ og $p_{' + (i + 1) + (i + 1) + '}$ i Metropolis-kjeden.', svar: [S('p til nabo', P[i][j]), S('p bli stående', P[i][i])], los: r`Symmetrisk forslag gir aksept $\min(1,\pi_j/\pi_i)$. $p_{` + (i + 1) + (j + 1) + r`}=\tfrac12\cdot` + fr(w[j], w[i]) + '=' + n(P[i][j]) + r`$. Resten av raden: $p_{` + (i + 1) + (i + 1) + '}=' + n(P[i][i]) + '$.' },
    { kap: 'reversibilitet', t: r`Vis at Metropolis–Hastings-kjeden generelt er i detaljert balanse med $\pi$, og forklar hvorfor normeringskonstanten ikke trengs.`, los: r`For $i\ne j$: $\pi_iq_{ij}\min\left(1,\frac{\pi_jq_{ji}}{\pi_iq_{ij}}\right)=\min(\pi_iq_{ij},\pi_jq_{ji})$, som er symmetrisk. Bare forholdet $\pi_j/\pi_i$ inngår, så konstanten kansellerer.` },
    { kap: 'konvergens', t: r`Hvor stor andel av tiden er kjeden i tilstand 1 i det lange løp? Hvor mange steg går det i snitt mellom besøk der?`, svar: [S('Andel', w[0] / Z), S('Returtid', Z / w[0])], los: r`Detaljert balanse ⇒ $\pi$ er invariant, og kjeden er irredusibel. Ergodeteoremet: $\pi_1=` + fr(w[0], Z) + r`$, returtid $1/\pi_1=` + n(Z / w[0]) + '$.' } ] };
};

MAL.brownsk = (u) => {
  const t = pick(u, [4, 9, 16]), a = hel(u, 1, 3), s = 1, x = pick(u, [-1, 1, 2]), b = hel(u, 1, 4), c = hel(u, 1, 4);
  return { tittel: 'Brownsk bevegelse', kap: 'brownsk', deler: [
    { kap: 'brownsk', t: r`La $B$ være en standard Brownsk bevegelse. Finn $\mathbb P(B_{` + t + '}>' + a + r`)$ og $\mathbb P(B_{` + t + '}>' + a + r`\mid B_1=` + x + ')$.', svar: [S('Ubetinget', 1 - M.Phi(a / Math.sqrt(t))), S('Betinget', 1 - M.Phi((a - x) / Math.sqrt(t - s)))], los: r`$1-\Phi(` + a + '/' + Math.sqrt(t) + r`)\approx` + n(1 - M.Phi(a / Math.sqrt(t))) + r`$. Inkrementet $B_{` + t + '}-B_1\\sim N(0,' + (t - 1) + ')$ må overstige $' + (a - x) + r`$: $\approx` + n(1 - M.Phi((a - x) / Math.sqrt(t - 1))) + '$.' },
    { kap: 'brownsk', t: r`Utled refleksjonsprinsippet, og finn $\mathbb P(\max_{s\le` + t + '}B_s\\ge' + a + ')$.', svar: [S('Sannsynlighet', 2 * (1 - M.Phi(a / Math.sqrt(t))))], los: r`$\{B_t\ge a\}\subseteq\{T_a\le t\}$, og sterk Markov og symmetri gir $\mathbb P(B_t\ge a\mid T_a\le t)=\frac12$. Altså $2\mathbb P(B_t\ge a)\approx` + n(2 * (1 - M.Phi(a / Math.sqrt(t)))) + '$.' },
    { kap: 'brownsk', t: r`Finn sannsynligheten for at $B$ når $` + b + r`$ før $-` + c + r`$, forventet tid til ett av nivåene nås, og $\operatorname{Var}(B_1+B_{` + t + '})$.', svar: [S('Sannsynlighet', c / (b + c)), S('Forventet tid', b * c), S('Varians', 3 + t)], los: r`$\frac{` + c + '}{' + b + '+' + c + '}=' + n(c / (b + c)) + r`$, $\mathbb E[T]=` + b + r`\cdot` + c + '=' + b * c + r`$, $\operatorname{Var}=1+` + t + r`+2\min(1,` + t + ')=' + (3 + t) + '$.' } ] };
};

MAL.fornyelse = (u) => {
  const a = hel(u, 1, 4), b = a + 2 * hel(u, 1, 4), c = hel(u, 2, 6), d = hel(u, 1, 3), m = (a + b) / 2, m2 = (a * a + a * b + b * b) / 3;
  return { tittel: 'Bytte av komponent', kap: 'fornyelse', deler: [
    { kap: 'fornyelse', t: r`Definer en fornyelsesprosess, og vis at $\mathbb P(N(t)=n)=F_n(t)-F_{n+1}(t)$, der $F_n$ er fordelingsfunksjonen til $S_n$.`, los: r`$S_n=\tau_1+\dots+\tau_n$ med uavhengige, likt fordelte $\tau_i\ge0$, $N(t)=\max\{n:S_n\le t\}$. $N(t)\ge n\iff S_n\le t$, så $\mathbb P(N(t)=n)=\mathbb P(N(t)\ge n)-\mathbb P(N(t)\ge n+1)=F_n(t)-F_{n+1}(t)$.` },
    { kap: 'fornyelse', t: r`En komponent har levetid uniform på $[` + a + ',' + b + r`]$ måneder. Hvert bytte koster ` + c + r` og fører til en stans på ` + d + r` måned(er) før ny komponent er i drift. Finn kostnad per måned og andel tid i drift i det lange løp.`, svar: [S('Kostnad per måned', c / (m + d)), S('Andel i drift', m / (m + d))], los: r`Syklus = levetid + stans, snitt $` + n(m) + '+' + d + '=' + n(m + d) + r`$. Fornyelsesbelønning: $\frac{` + c + '}{' + n(m + d) + r`}\approx` + n(c / (m + d)) + r`$ og $\frac{` + n(m) + '}{' + n(m + d) + r`}\approx` + n(m / (m + d)) + '$.' },
    { kap: 'fornyelse', t: r`Anta i stedet at byttet er øyeblikkelig. Du inspiserer på et tilfeldig tidspunkt langt ute. Hva er forventet gjenværende levetid?`, svar: [S('Måneder', m2 / 2 / m)], los: r`$\mathbb E[\tau^2]=\frac{a^2+ab+b^2}3=` + n(m2) + r`$ og $\frac{\mathbb E[\tau^2]}{2\mathbb E[\tau]}\approx` + n(m2 / 2 / m) + r`$. Mer enn halve snittet, fordi lange levetider dekker mer av tidslinjen.` } ] };
};

MAL.PROFIL = {
  norris: { navn: 'Som 2025–2026 (Norris/Proske)', maler: ['reduserbar', 'ergodisk', 'ruin', 'lager', 'forgrening', 'mcmc', 'poisson2', 'ctmc', 'fodselsdod'], krav: ['reduserbar', 'lager'] },
  durrett: { navn: 'Som 2024 (Durrett/Lindstrøm)', maler: ['reduserbar', 'ergodisk', 'ruin', 'poisson2', 'inhomogen', 'mm1', 'fodselsdod', 'ctmc', 'fornyelse', 'brownsk'], krav: ['reduserbar', 'poisson2'] },
  alt: { navn: 'Hele faget', maler: ['reduserbar', 'ergodisk', 'ruin', 'lager', 'forgrening', 'mcmc', 'poisson2', 'inhomogen', 'ctmc', 'mm1', 'fodselsdod', 'fornyelse', 'brownsk'], krav: [] } };
MAL.sett = (seed, profil, ant) => { // reproduserbart sett fra et settnummer
  const u = M.rng(seed), P = MAL.PROFIL[profil], valgt = P.krav.slice(0, Math.max(0, ant - 1)), rest = P.maler.filter(x => !valgt.includes(x));
  while (valgt.length < ant) valgt.push(rest.splice(Math.floor(u() * rest.length), 1)[0]);
  return valgt.map(k => MAL[k](u));
};
root.MAL = MAL; if (typeof module !== 'undefined') module.exports = MAL;
})(typeof window !== 'undefined' ? window : globalThis);
