/* Nye tall og steg-for-steg-løsninger, modul 4–7 (id m05–m08). */
(function () {
const R = String.raw; const F = (x, d) => window.STAT.fk(x, d == null ? 3 : d);
const pick = (r, a) => a[r.int(0, a.length - 1)]; const sum = a => a.reduce((s, v) => s + v, 0); const mean = a => sum(a) / a.length;
const sig = v => 1 / (1 + Math.exp(-v));
const G = window.STK.gen = window.STK.gen || {};

/* ---------- Modul 4: klassifikasjon ---------- */
const lda1 = r => { for (;;) { const c1 = [0, 0, 0, 0].map(() => r.int(0, 5)), c2 = [0, 0, 0].map(() => r.int(5, 11)); const m1 = mean(c1), m2 = mean(c2); const ss = sum(c1.map(v => (v - m1) ** 2)) + sum(c2.map(v => (v - m2) ** 2)); if (ss > 0 && m2 - m1 > 2) return { c1, c2, m1, m2, s2: ss / 5, x0: r.int(Math.ceil(m1), Math.floor(m2)) }; } };
const dl = (x, m, s2, p) => x * m / s2 - m * m / (2 * s2) + Math.log(p);
G.m05 = {
  bayes1: { gen: r => ({ pi: r.int(1, 10) / 100, se: r.int(80, 99) / 100, sp: r.int(80, 98) / 100 }),
    q: P => R`<p>En test for en sykdom med forekomst $${F(P.pi)}$ har sensitivitet $${F(P.se)}$ og spesifisitet $${F(P.sp)}$. Hva er sannsynligheten for sykdom gitt positiv test?</p>`,
    ans: P => [{ l: R`$\Pr(\text{syk}\mid+)$`, v: P.pi * P.se / (P.pi * P.se + (1 - P.pi) * (1 - P.sp)) }], hint: P => R`$\Pr(+\mid\text{frisk})=1-\text{spesifisitet}$.`,
    errs: P => [{ v: P.se, m: R`Det er sensitiviteten $\Pr(+\mid\text{syk})$ – motsatt betinging.` }, { v: P.pi * P.se, m: R`Del på $\Pr(+)$.` }],
    steps: P => { const a = P.pi * P.se, b = (1 - P.pi) * (1 - P.sp); return [R`<b>Oversett ordene:</b> sensitivitet $=\Pr(+\mid\text{syk})=${F(P.se)}$, spesifisitet $=\Pr(-\mid\text{frisk})=${F(P.sp)}$, så $\Pr(+\mid\text{frisk})=${F(1 - P.sp)}$.`,
      R`<b>Total sannsynlighet for positiv test:</b> $\Pr(+)=${F(P.pi)}\cdot${F(P.se)}+${F(1 - P.pi)}\cdot${F(1 - P.sp)}=${F(a, 4)}+${F(b, 4)}=${F(a + b, 4)}$.`,
      R`<b>Bayes:</b> $\Pr(\text{syk}\mid+)=\frac{${F(a, 4)}}{${F(a + b, 4)}}=${F(a / (a + b))}$.`,
      R`<b>Lærdom:</b> når sykdommen er sjelden, er de fleste positive testene falske positive – a priori-sannsynligheten betyr mye. I LDA spiller $\pi_k$ samme rolle.`]; } },
  lda1a: { gen: lda1, q: P => R`<p>Klasse 1 har $x=${P.c1.join(',')}$ og klasse 2 har $x=${P.c2.join(',')}$. Anta like a priori-sannsynligheter. Hvor ligger LDA-grensen?</p>`,
    ans: P => [{ l: R`$x^*$`, v: (P.m1 + P.m2) / 2 }], hint: P => R`Med like $\pi_k$ forsvinner log-leddet; grensen er midt mellom forventningene.`,
    steps: P => [R`<b>Forventninger:</b> $\hat\mu_1=${F(P.m1)}$ og $\hat\mu_2=${F(P.m2)}$.`, R`<b>Hvorfor midtpunktet?</b> $\delta_1(x)=\delta_2(x)$ gir $x(\mu_1-\mu_2)/\sigma^2=(\mu_1^2-\mu_2^2)/(2\sigma^2)+\log(\pi_2/\pi_1)$. Med $\pi_1=\pi_2$ er siste ledd 0, og vi kan dele på $(\mu_1-\mu_2)/\sigma^2$: $x=(\mu_1+\mu_2)/2$. Variansen spiller ingen rolle.`, R`$x^*=\frac{${F(P.m1)}+${F(P.m2)}}2=${F((P.m1 + P.m2) / 2)}$.`] },
  lda1b: { gen: lda1, q: P => R`<p>Klasse 1 har $x=${P.c1.join(',')}$ og klasse 2 har $x=${P.c2.join(',')}$. Bruk LDA med $\hat\pi_k=N_k/N$. Hva er $\Pr(G=2\mid x=${P.x0})$?</p>`,
    ans: P => { const a = dl(P.x0, P.m1, P.s2, 4 / 7), b = dl(P.x0, P.m2, P.s2, 3 / 7); return [{ l: R`$\Pr(G=2\mid x)$`, v: 1 / (1 + Math.exp(a - b)), tol: 0.02 }]; },
    hint: P => R`$\hat\sigma^2=${F(P.s2)}$ (sammenslått). $\delta_k(x)=x\hat\mu_k/\hat\sigma^2-\hat\mu_k^2/(2\hat\sigma^2)+\log\hat\pi_k$.`,
    steps: P => { const a = dl(P.x0, P.m1, P.s2, 4 / 7), b = dl(P.x0, P.m2, P.s2, 3 / 7); return [
      R`<b>Estimater:</b> $\hat\pi_1=4/7$, $\hat\pi_2=3/7$, $\hat\mu_1=${F(P.m1)}$, $\hat\mu_2=${F(P.m2)}$.`,
      R`<b>Sammenslått varians:</b> summer kvadratavvikene rundt hver klasses egen forventning og del på $N-K=5$: $\hat\sigma^2=${F(P.s2)}$. Vi deler på 5 fordi to forventninger er estimert.`,
      R`<b>Diskriminanter:</b> $\delta_1(${P.x0})=${F(a)}$ og $\delta_2(${P.x0})=${F(b)}$.`,
      R`<b>Posterior:</b> $\Pr(G=2\mid x)=\frac{e^{\delta_2}}{e^{\delta_1}+e^{\delta_2}}=\frac1{1+e^{\delta_1-\delta_2}}=${F(1 / (1 + Math.exp(a - b)))}$.`]; } },
  lda2a: { gen: r => { for (;;) { const a = r.int(-3, 4), b = r.int(-3, 4); if (a || b) return { a, b }; } },
    q: P => R`<p>$\hat\Sigma=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, $\hat\mu_1=(0,0)^T$ og $\hat\mu_2=(${P.a},${P.b})^T$, like a priori. Finn retningen $a=\hat\Sigma^{-1}(\hat\mu_2-\hat\mu_1)$ og terskelen $c=\frac12(\hat\mu_1+\hat\mu_2)^Ta$.</p>`,
    ans: P => { const a1 = (2 * P.a - P.b) / 3, a2 = (-P.a + 2 * P.b) / 3; return [{ l: '$a_1$', v: a1 }, { l: '$a_2$', v: a2 }, { l: '$c$', v: 0.5 * (P.a * a1 + P.b * a2) }]; },
    hint: P => R`$\hat\Sigma^{-1}=\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$.`,
    steps: P => { const a1 = (2 * P.a - P.b) / 3, a2 = (-P.a + 2 * P.b) / 3; return [R`<b>Invers:</b> $\det=3$, så $\hat\Sigma^{-1}=\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$.`,
      R`<b>Retning:</b> $a=\frac13\begin{pmatrix}2\cdot${P.a}-${P.b}\\-${P.a}+2\cdot${P.b}\end{pmatrix}=(${F(a1)};\ ${F(a2)})$. Den er ikke parallell med $\hat\mu_2-\hat\mu_1$ – korrelasjonen vrir den.`,
      R`<b>Terskel:</b> $c=\frac12(${P.a}\cdot${F(a1)}+${P.b}\cdot${F(a2)})=${F(0.5 * (P.a * a1 + P.b * a2))}$. Klasse 2 når $a^Tx\gt c$.`]; } },
  qdapar: { gen: r => ({ K: r.int(2, 6), p: r.int(2, 12) }), q: P => R`<p>Hvor mange kovariansparametre estimerer QDA med $K=${P.K}$ klasser og $p=${P.p}$ kovariater? Og LDA?</p>`,
    ans: P => [{ l: 'QDA', v: P.K * P.p * (P.p + 1) / 2, tol: 0 }, { l: 'LDA', v: P.p * (P.p + 1) / 2, tol: 0 }], hint: P => R`En symmetrisk $p\times p$-matrise har $p(p+1)/2$ frie elementer.`,
    steps: P => [R`<b>Én kovariansmatrise:</b> diagonalen har $p$ elementer, og over diagonalen $p(p-1)/2$; under er speilbildet. Totalt $\frac{p(p+1)}2=${P.p * (P.p + 1) / 2}$.`, R`<b>LDA</b> har én felles: $${P.p * (P.p + 1) / 2}$. <b>QDA</b> har én per klasse: $${P.K}\cdot${P.p * (P.p + 1) / 2}=${P.K * P.p * (P.p + 1) / 2}$.`, R`Flere parametre gir høyere varians – grunnen til at LDA ofte vinner med lite data.`] },
  loglik: { gen: r => { for (;;) { const y = [0, 0, 0, 0].map(() => r.int(0, 1)); if (sum(y) > 0 && sum(y) < 4) return { y, b0: r.int(-10, 10) / 10, b1: r.int(-15, 15) / 10 }; } },
    q: P => R`<p>Data $x=(-1,0,1,2)$ og $y=(${P.y.join(',')})$. Regn ut log-likelihooden i $\beta=(${F(P.b0)},${F(P.b1)})$.</p>`,
    ans: P => { const x = [-1, 0, 1, 2]; return [{ l: R`$\ell(\beta)$`, v: sum(x.map((xi, i) => { const p = sig(P.b0 + P.b1 * xi); return P.y[i] ? Math.log(p) : Math.log(1 - p); })), tol: 0.01 }]; },
    hint: P => R`$p_i=1/(1+e^{-(\beta_0+\beta_1x_i)})$. Bruk $\log p_i$ når $y_i=1$ og $\log(1-p_i)$ når $y_i=0$.`,
    steps: P => { const x = [-1, 0, 1, 2], ps = x.map(xi => sig(P.b0 + P.b1 * xi)), t = ps.map((p, i) => P.y[i] ? Math.log(p) : Math.log(1 - p)); return [
      R`<b>Lineær prediktor:</b> $\eta_i=\beta_0+\beta_1x_i=(${x.map(xi => F(P.b0 + P.b1 * xi)).join(';\\ ')})$.`, R`<b>Sannsynligheter:</b> $p_i=\sigma(\eta_i)=(${ps.map(p => F(p)).join(';\\ ')})$.`,
      R`<b>Bidrag:</b> hver observasjon bidrar med log-sannsynligheten for det som faktisk skjedde: $(${t.map(v => F(v)).join(';\\ ')})$.`, R`<b>Sum:</b> $\ell=${F(sum(t))}$. Jo nærmere 0, jo bedre passer $\beta$ dataene.`]; } },
  irls1: { gen: r => ({ p: r.int(5, 95) / 100 }), q: P => R`<p>I en IRLS-iterasjon er $\hat p_i=${F(P.p)}$ for en observasjon. Hva er vekten $w_i$?</p>`, ans: P => [{ l: '$w_i$', v: P.p * (1 - P.p) }], hint: P => R`$w_i=p_i(1-p_i)$.`,
    steps: P => [R`<b>Vekten er Bernoulli-variansen</b> $p_i(1-p_i)$: $${F(P.p)}\cdot${F(1 - P.p)}=${F(P.p * (1 - P.p), 4)}$.`, R`<b>Tolkning:</b> observasjoner med $p_i$ nær 0 eller 1 får liten vekt – modellen er allerede sikker der. Størst vekt ($0{,}25$) får de med $p_i=0{,}5$.`] },
  irls2: { gen: r => ({ b: pick(r, [-1, 1]) * r.int(1, 20) / 10 }), q: P => R`<p>Med $\hat\beta_1=${F(P.b)}$: med hvilken faktor endres oddsen for $Y=1$ når $x$ øker med 1?</p>`, ans: P => [{ l: 'Faktor', v: Math.exp(P.b) }], hint: P => R`Oddsratio $=e^{\hat\beta_1}$.`,
    errs: P => [{ v: P.b, m: R`$\hat\beta_1$ er endringen i <i>log</i>-odds. Ta eksponentialfunksjonen.` }],
    steps: P => [R`<b>Hvorfor $e^{\beta_1}$?</b> $\log\text{odds}(x+1)-\log\text{odds}(x)=\beta_1$, så $\frac{\text{odds}(x+1)}{\text{odds}(x)}=e^{\beta_1}$.`, R`$e^{${F(P.b)}}=${F(Math.exp(P.b))}$: oddsen ${P.b > 0 ? 'øker' : 'synker'} med ${F(Math.abs(Math.exp(P.b) - 1) * 100, 1)} %.`] },
  wald: { gen: r => ({ b: pick(r, [-1, 1]) * r.int(1, 15) / 10, se: r.int(10, 50) / 100 }),
    q: P => R`<p>$\hat\beta_j=${F(P.b)}$ med $\widehat{\mathrm{SE}}=${F(P.se)}$. Finn nedre og øvre grense i et 95 % konfidensintervall for oddsratioen $e^{\beta_j}$.</p>`,
    ans: P => [{ l: 'Nedre', v: Math.exp(P.b - 1.96 * P.se) }, { l: 'Øvre', v: Math.exp(P.b + 1.96 * P.se) }], hint: P => R`Lag intervallet for $\beta_j$ og ta eksponentialfunksjonen av grensene.`,
    steps: P => { const l = P.b - 1.96 * P.se, u = P.b + 1.96 * P.se; return [R`<b>Intervall for $\beta_j$:</b> $${F(P.b)}\pm1{,}96\cdot${F(P.se)}=[${F(l)};\ ${F(u)}]$.`, R`<b>Transformer:</b> $e^x$ er voksende, så grensene kan transformeres direkte: $[${F(Math.exp(l))};\ ${F(Math.exp(u))}]$.`, R`${l > 0 || u < 0 ? 'Intervallet inneholder ikke 1, så effekten er signifikant.' : 'Intervallet inneholder 1, så effekten er ikke signifikant på 5 %-nivå.'} Merk at intervallet ikke er symmetrisk rundt $e^{\hat\beta}$.`]; } },
  slope: { gen: r => ({ p: r.int(5, 95) / 100, b: pick(r, [-1, 1]) * r.int(5, 30) / 10 }), q: P => R`<p>Hva er $\partial p/\partial x_j$ i et punkt der $p=${F(P.p)}$, når $\beta_j=${F(P.b)}$?</p>`, ans: P => [{ l: 'Helning', v: P.p * (1 - P.p) * P.b }], hint: P => R`$\partial p/\partial x_j=p(1-p)\beta_j$.`,
    steps: P => [R`<b>Kjerneregelen:</b> $p=\sigma(\eta)$ og $\sigma'(\eta)=\sigma(1-\sigma)$, så $\frac{\partial p}{\partial x_j}=p(1-p)\beta_j$.`, R`$${F(P.p)}\cdot${F(1 - P.p)}\cdot${F(P.b)}=${F(P.p * (1 - P.p) * P.b)}$.`, R`Effekten på sannsynligheten er størst når $p=0{,}5$ (da $\beta_j/4$) og liten nær 0 og 1.`] },
  multipar: { gen: r => ({ K: r.int(3, 8), p: r.int(2, 15) }), q: P => R`<p>Hvor mange parametre har multinomisk logistisk regresjon med $K=${P.K}$ klasser og $p=${P.p}$ kovariater?</p>`, ans: P => [{ l: 'Antall', v: (P.K - 1) * (P.p + 1), tol: 0 }], hint: P => R`$(K-1)(p+1)$.`,
    errs: P => [{ v: P.K * (P.p + 1), m: R`Referanseklassen har ingen egne parametre: bruk $K-1$.` }],
    steps: P => [R`<b>Én likning per klasse unntatt referansen:</b> $K-1=${P.K - 1}$ log-odds.`, R`<b>Hver likning</b> har skjæringsledd + $p$ koeffisienter $=${P.p + 1}$.`, R`$${P.K - 1}\cdot${P.p + 1}=${(P.K - 1) * (P.p + 1)}$.`] },
  auc: { gen: r => { const s = r.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6).map(v => v / 10); return { pos: s.slice(0, 3).sort((a, b) => b - a), neg: s.slice(3).sort((a, b) => b - a) }; },
    q: P => R`<p>Tre positive har skår $${P.pos.map(v => F(v)).join(';\\ ')}$ og tre negative har $${P.neg.map(v => F(v)).join(';\\ ')}$. Finn AUC.</p>`,
    ans: P => { let c = 0; P.pos.forEach(a => P.neg.forEach(b => { if (a > b) c++; })); return [{ l: 'AUC', v: c / 9, tol: 0.01 }]; }, hint: P => R`Tell, for alle 9 par, om den positive har høyest skår.`,
    errs: P => { let c = 0; P.pos.forEach(a => P.neg.forEach(b => { if (a > b) c++; })); return [{ v: (9 - c) / 9, m: R`Du har talt parene der den negative vinner.` }]; },
    steps: P => { const cs = P.pos.map(a => P.neg.filter(b => a > b).length); return [R`<b>AUC = $\Pr(\text{skår positiv}\gt\text{skår negativ})$</b> for et tilfeldig par. Med 3·3 par kan vi telle direkte.`, ...P.pos.map((a, i) => R`Positiv $${F(a)}$ slår $${cs[i]}$ av de negative.`), R`AUC $=\frac{${cs.join('+')}}{9}=${F(sum(cs) / 9)}$.`]; } },
  tpr: { gen: r => { const s = r.shuffle([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95]).slice(0, 9).map(v => v / 100); return { pos: s.slice(0, 4).sort((a, b) => b - a), neg: s.slice(4).sort((a, b) => b - a), t: pick(r, [0.3, 0.4, 0.5, 0.6, 0.7]) + 0.025 }; },
    q: P => R`<p>Fire positive har skår $${P.pos.map(v => F(v, 2)).join(';\\ ')}$ og fem negative har $${P.neg.map(v => F(v, 2)).join(';\\ ')}$. Hva er TPR og FPR med terskel $${F(P.t)}$ («positiv hvis skår $\gt$ terskel»)?</p>`,
    ans: P => [{ l: 'TPR', v: P.pos.filter(v => v > P.t).length / 4, tol: 0 }, { l: 'FPR', v: P.neg.filter(v => v > P.t).length / 5, tol: 0 }], hint: P => R`TPR = andel positive over terskelen; FPR = andel negative over terskelen.`,
    steps: P => [R`<b>Sanne positive:</b> $${P.pos.filter(v => v > P.t).length}$ av 4 positive har skår over $${F(P.t)}$, så TPR $=${F(P.pos.filter(v => v > P.t).length / 4)}$.`, R`<b>Falske positive:</b> $${P.neg.filter(v => v > P.t).length}$ av 5 negative er over, så FPR $=${F(P.neg.filter(v => v > P.t).length / 5)}$.`, R`Senker du terskelen, øker begge – det er bevegelsen langs ROC-kurven.`] }
};

/* ---------- Modul 5: splines ---------- */
G.m06 = {
  xb1: { gen: r => ({ b2: r.int(-20, 20) / 10, b3: pick(r, [-1, 1]) * r.int(1, 20) / 10, xi: r.int(1, 5) }), q: P => R`<p>Med basisen $1,x,(x-${P.xi})_+$ og $\beta=(1;\ ${F(P.b2)};\ ${F(P.b3)})$: hva er helningen til $f$ for $x\gt${P.xi}$?</p>`,
    ans: P => [{ l: 'Helning', v: P.b2 + P.b3 }], hint: P => R`Helningen er $\beta_2$ til venstre og $\beta_2+\beta_3$ til høyre.`, errs: P => [{ v: P.b3, m: R`$\beta_3$ er <i>endringen</i> i helning.` }],
    steps: P => [R`<b>Til venstre</b> for knuten er $(x-${P.xi})_+=0$, så $f=1+${F(P.b2)}x$ med helning $${F(P.b2)}$.`, R`<b>Til høyre</b> er $(x-${P.xi})_+=x-${P.xi}$ med derivert 1, så helningen blir $${F(P.b2)}+${F(P.b3)}=${F(P.b2 + P.b3)}$.`] },
  s1: { gen: r => ({ K: r.int(1, 15) }), q: P => R`<p>Hvor mange frihetsgrader har en kubisk spline med $K=${P.K}$ indre knuter?</p>`, ans: P => [{ l: 'df', v: P.K + 4, tol: 0 }], hint: P => R`$M+K$ med $M=4$.`,
    errs: P => [{ v: 4 * (P.K + 1), m: R`Det er parametrene før kontinuitetskravene.` }],
    steps: P => [R`<b>Uten krav:</b> $K+1=${P.K + 1}$ stykker, 4 parametre hver: $${4 * (P.K + 1)}$.`, R`<b>Krav:</b> funksjon, 1. og 2. derivert kontinuerlige i hver knute: $3K=${3 * P.K}$.`, R`<b>Igjen:</b> $${4 * (P.K + 1)}-${3 * P.K}=${P.K + 4}$.`] },
  s2: { gen: r => ({ M: r.int(1, 4), K: r.int(1, 10) }), q: P => R`<p>En spline av orden $M=${P.M}$ (stykkevise polynomer av grad $${P.M - 1}$, med kontinuerlige deriverte opp til orden $${P.M - 2}$) har $K=${P.K}$ knuter. Hvor mange frihetsgrader?</p>`,
    ans: P => [{ l: 'df', v: P.M + P.K, tol: 0 }], hint: P => R`$(K+1)M-K(M-1)$.`,
    steps: P => [R`$(K+1)M=${(P.K + 1) * P.M}$ parametre, $K(M-1)=${P.K * (P.M - 1)}$ krav.`, R`$${(P.K + 1) * P.M}-${P.K * (P.M - 1)}=${P.M + P.K}=M+K$.`] },
  t1: { gen: r => ({ b: [r.int(-3, 3), r.int(-10, 10) / 10, 0, 0, r.int(-30, 30) / 10, r.int(-30, 30) / 10], x: r.int(11, 29) / 10 }),
    q: P => R`<p>Basis $1,x,x^2,x^3,(x-1)_+^3,(x-2)_+^3$ med $\beta=(${P.b.map(v => F(v)).join(';\\ ')})$. Regn ut $f(${F(P.x)})$.</p>`,
    ans: P => { const h = [1, P.x, P.x ** 2, P.x ** 3, Math.max(0, P.x - 1) ** 3, Math.max(0, P.x - 2) ** 3]; return [{ l: R`$f(x)$`, v: sum(h.map((v, i) => v * P.b[i])) }]; },
    hint: P => R`Regn ut hver basisfunksjon i $x$; husk at $(u)_+=0$ når $u\lt0$.`,
    steps: P => { const h = [1, P.x, P.x ** 2, P.x ** 3, Math.max(0, P.x - 1) ** 3, Math.max(0, P.x - 2) ** 3]; return [R`<b>Basisfunksjonene i $x=${F(P.x)}$:</b> $(${h.map(v => F(v)).join(';\\ ')})$. ${P.x < 2 ? 'Knuten i 2 er ikke passert, så siste ledd er 0.' : 'Begge knutene er passert.'}`, R`<b>Vektet sum:</b> $f=${F(sum(h.map((v, i) => v * P.b[i])))}$.`]; } },
  n1: { gen: r => ({ df: r.int(3, 12) }), q: P => R`<p>Du vil ha $${P.df}$ frihetsgrader. Hvor mange knuter bruker en naturlig kubisk spline (randknutene medregnet)? Og en vanlig kubisk spline (indre knuter)?</p>`,
    ans: P => [{ l: 'Naturlig', v: P.df, tol: 0 }, { l: 'Vanlig', v: P.df - 4, tol: 0 }], hint: P => R`Naturlig: df $=K$. Vanlig: df $=K+4$.`,
    steps: P => [R`<b>Naturlig kubisk spline:</b> fire ekstra krav (lineær i begge ender) gir df $=K$, så $K=${P.df}$.`, R`<b>Vanlig kubisk spline:</b> df $=K+4$, så $K=${P.df - 4}$. Den naturlige kan altså bruke flere knuter for samme kompleksitet.`] },
  xg1: { gen: r => ({ a: r.int(-3, 3), b: r.int(-2, 2) || 1 }), q: P => R`<p>Regn ut straffen $\int_0^1f''(t)^2dt$ for $f(t)=${P.a}t^2+${P.b}t^3$.</p>`,
    ans: P => [{ l: 'Straff', v: 4 * P.a * P.a + 12 * P.a * P.b + 12 * P.b * P.b }], hint: P => R`$f''(t)=2a+6bt$. Gang ut kvadratet og integrer ledd for ledd.`,
    steps: P => [R`<b>Andrederivert:</b> $f''(t)=${2 * P.a}+${6 * P.b}t$.`, R`<b>Kvadrer:</b> $(${2 * P.a}+${6 * P.b}t)^2=${4 * P.a * P.a}+${24 * P.a * P.b}t+${36 * P.b * P.b}t^2$.`, R`<b>Integrer på $[0,1]$:</b> $${4 * P.a * P.a}+${24 * P.a * P.b}\cdot\frac12+${36 * P.b * P.b}\cdot\frac13=${4 * P.a * P.a + 12 * P.a * P.b + 12 * P.b * P.b}$.`] },
  d1: { gen: r => ({ l: pick(r, [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 5]) }), q: P => R`<p>Glatteren $(\bI+\lambda\mathbf D^T\mathbf D)^{-1}$ har $\mathbf D^T\mathbf D$ med egenverdier $(0,0,2,10)$. Hva er $\mathrm{df}_\lambda$ for $\lambda=${F(P.l)}$?</p>`,
    ans: P => [{ l: 'df', v: 2 + 1 / (1 + 2 * P.l) + 1 / (1 + 10 * P.l) }], hint: P => R`$\sum_k\frac1{1+\lambda d_k}$.`,
    steps: P => [R`<b>Egenverdiene til glatteren</b> er $\frac1{1+\lambda d_k}$: for $d=0$ blir de 1 (ingen krymping), ellers mindre.`, R`$1+1+\frac1{1+2\cdot${F(P.l)}}+\frac1{1+10\cdot${F(P.l)}}=2+${F(1 / (1 + 2 * P.l))}+${F(1 / (1 + 10 * P.l))}=${F(2 + 1 / (1 + 2 * P.l) + 1 / (1 + 10 * P.l))}$.`] },
  v1: { gen: r => ({ e: [0, 1, 2].map(() => pick(r, [-1, 1]) * r.int(1, 12) / 10), s: [0, 1, 2].map(() => r.int(2, 7) / 10) }),
    q: P => R`<p>Residualer $(${P.e.map(v => F(v)).join(';\\ ')})$ og $S_{ii}=(${P.s.map(v => F(v)).join(';\\ ')})$. Regn ut LOOCV.</p>`,
    ans: P => [{ l: 'CV', v: mean(P.e.map((e, i) => (e / (1 - P.s[i])) ** 2)) }], hint: P => R`Del hver residual på $1-S_{ii}$, kvadrer og ta gjennomsnittet.`,
    errs: P => [{ v: mean(P.e.map(e => e * e)), m: R`Det er treningsfeilen.` }],
    steps: P => { const q = P.e.map((e, i) => e / (1 - P.s[i])); return [R`<b>LOOCV-residualer:</b> $(${q.map(v => F(v)).join(';\\ ')})$.`, R`<b>Snitt av kvadratene:</b> $${F(mean(q.map(v => v * v)))}$.`]; } },
  v2: { gen: r => ({ e: [0, 1, 2].map(() => pick(r, [-1, 1]) * r.int(1, 12) / 10), t: r.int(2, 7) / 10 }),
    q: P => R`<p>Residualer $(${P.e.map(v => F(v)).join(';\\ ')})$. Bruk GCV med $\tr(\mathbf S)/N=${F(P.t)}$.</p>`,
    ans: P => [{ l: 'GCV', v: mean(P.e.map(e => e * e)) / (1 - P.t) ** 2 }], hint: P => R`Alle nevnere blir $1-\tr(\mathbf S)/N$.`,
    steps: P => [R`<b>Treningsfeil:</b> $\frac13(${P.e.map(v => F(v * v)).join('+')})=${F(mean(P.e.map(e => e * e)))}$.`, R`<b>Del på</b> $(1-${F(P.t)})^2=${F((1 - P.t) ** 2)}$: GCV $=${F(mean(P.e.map(e => e * e)) / (1 - P.t) ** 2)}$.`] }
};

/* ---------- Modul 6: kjerneglatting ---------- */
const ep = t => Math.abs(t) <= 1 ? 0.75 * (1 - t * t) : 0;
const X5 = [1, 2, 3, 4, 5];
G.m07 = {
  k1: { gen: r => ({ y: X5.map(() => r.int(1, 9)), x0: pick(r, [1.6, 2.4, 2.6, 3.4, 3.6, 4.4]) }),
    q: P => R`<p>$x=1,\dots,5$ og $y=(${P.y.join(',')})$. Hva er 3-NN-estimatet i $x_0=${F(P.x0)}$?</p>`,
    ans: P => { const o = X5.map((x, i) => i).sort((i, j) => Math.abs(X5[i] - P.x0) - Math.abs(X5[j] - P.x0)); return [{ l: R`$\hat f(x_0)$`, v: mean(o.slice(0, 3).map(i => P.y[i])) }]; },
    hint: P => R`Finn de tre $x$-ene med minst $|x_i-x_0|$.`,
    steps: P => { const o = X5.map((x, i) => i).sort((i, j) => Math.abs(X5[i] - P.x0) - Math.abs(X5[j] - P.x0)).slice(0, 3); return [R`<b>Avstander:</b> $(${X5.map(x => F(Math.abs(x - P.x0))).join(';\\ ')})$.`, R`<b>Tre nærmeste:</b> $x=${o.map(i => X5[i]).join(',')}$ med $y=${o.map(i => P.y[i]).join(',')}$.`, R`$\hat f=${F(mean(o.map(i => P.y[i])))}$.`]; } },
  k2: { gen: r => ({ t: r.int(1, 9) / 10 }), q: P => R`<p>Hva er tricube-vekten $D(t)=(1-|t|^3)^3$ for $t=${F(P.t)}$?</p>`, ans: P => [{ l: R`$D(t)$`, v: (1 - P.t ** 3) ** 3 }], hint: P => R`Regn $t^3$ først.`,
    steps: P => [R`$t^3=${F(P.t ** 3, 4)}$, $1-t^3=${F(1 - P.t ** 3, 4)}$.`, R`$(${F(1 - P.t ** 3, 4)})^3=${F((1 - P.t ** 3) ** 3)}$.`] },
  nw1: { gen: r => ({ y: X5.map(() => r.int(1, 9)), x0: pick(r, [2, 3, 4]) }), q: P => R`<p>$x=1,\dots,5$, $y=(${P.y.join(',')})$, Epanechnikov med $\lambda=2$. Regn ut Nadaraya–Watson $\hat f(${P.x0})$.</p>`,
    ans: P => { const w = X5.map(x => ep((x - P.x0) / 2)); return [{ l: R`$\hat f$`, v: sum(w.map((v, i) => v * P.y[i])) / sum(w) }]; },
    hint: P => R`Naboene i avstand 1 får vekt $0{,}5625$, midtpunktet $0{,}75$; avstand 2 gir 0.`,
    errs: P => [{ v: mean([P.y[P.x0 - 2], P.y[P.x0 - 1], P.y[P.x0]]), m: R`Det er et uvektet snitt. Midtpunktet skal veie mer.` }],
    steps: P => { const w = X5.map(x => ep((x - P.x0) / 2)); return [R`<b>Vekter:</b> $t=|x_i-${P.x0}|/2$ gir $D(t)=(${w.map(v => F(v, 4)).join(';\\ ')})$.`, R`<b>Teller:</b> $\sum K_iy_i=${F(sum(w.map((v, i) => v * P.y[i])), 4)}$. <b>Nevner:</b> $\sum K_i=${F(sum(w), 4)}$.`, R`$\hat f=${F(sum(w.map((v, i) => v * P.y[i])) / sum(w))}$.`]; } },
  bw1: { gen: r => ({ a: r.int(5, 40) / 100 }), q: P => R`<p>Ekvivalente vekter $l=(${F(P.a)};\ ${F(1 - 2 * P.a)};\ ${F(P.a)})$. Hva er $\Var\hat f/\sigma^2$?</p>`, ans: P => [{ l: R`$\sum l_i^2$`, v: 2 * P.a * P.a + (1 - 2 * P.a) ** 2 }], hint: P => R`Kvadrer og summer vektene.`,
    errs: P => [{ v: 1, m: R`$\sum l_i=1$; variansen bruker $\sum l_i^2$.` }], steps: P => [R`$\Var(\sum l_iy_i)=\sigma^2\sum l_i^2$ for uavhengige $y_i$.`, R`$2\cdot${F(P.a * P.a, 4)}+${F((1 - 2 * P.a) ** 2, 4)}=${F(2 * P.a * P.a + (1 - 2 * P.a) ** 2)}$. Like vekter ($\frac13$ hver) ville gitt $0{,}333$ – minst mulig.`] },
  xb1: { gen: r => ({ a: r.int(10, 40) / 100, s2: r.int(1, 6) }), q: P => R`<p>Tre punkter får vekter $l=(${F(P.a)};\ ${F(1 - 2 * P.a)};\ ${F(P.a)})$. Hva er $\Var\hat f(x_0)$ når $\sigma^2=${P.s2}$?</p>`,
    ans: P => [{ l: 'Varians', v: P.s2 * (2 * P.a * P.a + (1 - 2 * P.a) ** 2) }], hint: P => R`$\sigma^2\sum l_i^2$.`,
    steps: P => [R`$\sum l_i^2=${F(2 * P.a * P.a + (1 - 2 * P.a) ** 2, 4)}$.`, R`$\Var=${P.s2}\cdot${F(2 * P.a * P.a + (1 - 2 * P.a) ** 2, 4)}=${F(P.s2 * (2 * P.a * P.a + (1 - 2 * P.a) ** 2))}$.`] },
  kb1: { gen: r => ({ y4: r.int(1, 9), y5: r.int(1, 9) }), q: P => R`<p>$x=1,\dots,5$ med $y_4=${P.y4}$ og $y_5=${P.y5}$, Epanechnikov med $\lambda=2$. Hva er Nadaraya–Watson i $x_0=5$?</p>`,
    ans: P => [{ l: R`$\hat f(5)$`, v: (0.5625 * P.y4 + 0.75 * P.y5) / 1.3125 }], hint: P => R`Bare $x=4$ og $x=5$ får vekt: $0{,}5625$ og $0{,}75$.`,
    steps: P => [R`<b>Ved kanten</b> ligger alle naboene på én side. Vekter: $x=4$: $0{,}5625$; $x=5$: $0{,}75$; $x=3$ ligger akkurat i kanten av vinduet og får 0.`, R`$\hat f(5)=\frac{0{,}5625\cdot${P.y4}+0{,}75\cdot${P.y5}}{1{,}3125}=${F((0.5625 * P.y4 + 0.75 * P.y5) / 1.3125)}$.`, R`Hvis kurven stiger mot kanten, blir dette systematisk for lavt (og omvendt) – kantbias.`] },
  ll1: { gen: r => ({ y4: r.int(1, 9), y5: r.int(1, 9) }), q: P => R`<p>Lokal lineær regresjon, $\lambda=2$, $x_0=5$, med $y_4=${P.y4}$ og $y_5=${P.y5}$. Hva blir $\hat f(5)$?</p>`,
    ans: P => [{ l: R`$\hat f(5)$`, v: P.y5 }], hint: P => R`Bare to punkter har vekt. En rett linje gjennom to punkter treffer begge.`,
    errs: P => [{ v: (0.5625 * P.y4 + 0.75 * P.y5) / 1.3125, m: R`Det er Nadaraya–Watson-svaret.` }],
    steps: P => [R`<b>Kun to punkter i vinduet</b> ($x=4$ og $x=5$). Vektet minste kvadrater med en linje har nok frihet til å gå gjennom begge eksakt – vektene spiller da ingen rolle.`, R`Linjen gjennom $(4,${P.y4})$ og $(5,${P.y5})$ lest av i $x_0=5$ gir $${P.y5}$. Lokal lineær tar hensyn til trenden; NW gjør ikke det.`] },
  lp1: { gen: r => ({ a: r.int(2, 12) / 100, b: r.int(25, 35) / 100 }), q: P => R`<p>Regn ut $\sum_il_i^2$ for kjernen $l=(${F(-P.a)};\ ${F(P.b)};\ ${F(1 + 2 * P.a - 2 * P.b)};\ ${F(P.b)};\ ${F(-P.a)})$.</p>`,
    ans: P => [{ l: R`$\sum l_i^2$`, v: 2 * P.a * P.a + 2 * P.b * P.b + (1 + 2 * P.a - 2 * P.b) ** 2 }], hint: P => R`Negative vekter blir positive når de kvadreres.`,
    steps: P => [R`$2\cdot${F(P.a)}^2+2\cdot${F(P.b)}^2+${F(1 + 2 * P.a - 2 * P.b)}^2=${F(2 * P.a * P.a, 4)}+${F(2 * P.b * P.b, 4)}+${F((1 + 2 * P.a - 2 * P.b) ** 2, 4)}$.`, R`$=${F(2 * P.a * P.a + 2 * P.b * P.b + (1 + 2 * P.a - 2 * P.b) ** 2)}$. Negative vekter ytterst øker variansen – prisen for å fange krumning.`] },
  pd1: { gen: r => ({ r: pick(r, [0.01, 0.05, 0.1, 0.2]), p: r.int(2, 20) }), q: P => R`<p>Uniformt fordelte data i $[0,1]^p$. Hvilken kantlengde må et kubisk nabolag ha for å inneholde $${F(P.r * 100, 0)}$ % av dataene når $p=${P.p}$?</p>`,
    ans: P => [{ l: 'Kantlengde', v: P.r ** (1 / P.p) }], hint: P => R`Løs $e^p=r$.`,
    steps: P => [R`Andelen er volumet $e^p$. Vi trenger $e^{${P.p}}=${F(P.r)}$.`, R`$e=${F(P.r)}^{1/${P.p}}=${F(P.r ** (1 / P.p))}$ – en stor del av hver akse.`] }
};

/* ---------- Modul 7: GAM og trær ---------- */
const gini = c => { const n = sum(c); return 1 - sum(c.map(v => (v / n) ** 2)); };
G.m08 = {
  bf1: { gen: r => ({ y: [0, 0, 0, 0].map(() => r.int(-4, 4)) }),
    q: P => R`<p>Backfitting med lineære glattere (uten konstantledd): $x_1=(-1,0,1,0)$, $x_2=(-1,1,1,-1)$, $y=(${P.y.join(',')})$. Runde 1 gir $\hat\beta_1=\frac{x_1^Ty}{2}$ og så $\hat\beta_2=\frac{x_2^T(y-\hat\beta_1x_1)}{4}$. Regn ut $\hat\beta_1$ i runde 2.</p>`,
    ans: P => { const x1 = [-1, 0, 1, 0], x2 = [-1, 1, 1, -1], d = (a, b) => sum(a.map((v, i) => v * b[i])); const b1 = d(x1, P.y) / 2, b2 = d(x2, P.y.map((v, i) => v - b1 * x1[i])) / 4; return [{ l: R`$\hat\beta_1$`, v: d(x1, P.y.map((v, i) => v - b2 * x2[i])) / 2 }]; },
    hint: P => R`Runde 2: $\hat\beta_1=\frac{x_1^T(y-\hat\beta_2x_2)}{2}$ med $\hat\beta_2$ fra runde 1.`,
    steps: P => { const x1 = [-1, 0, 1, 0], x2 = [-1, 1, 1, -1], d = (a, b) => sum(a.map((v, i) => v * b[i])); const b1 = d(x1, P.y) / 2, r1 = P.y.map((v, i) => v - b1 * x1[i]), b2 = d(x2, r1) / 4, r2 = P.y.map((v, i) => v - b2 * x2[i]); return [
      R`<b>Runde 1, $x_1$:</b> $x_1^Ty=${d(x1, P.y)}$, så $\hat\beta_1=${F(b1)}$.`, R`<b>Runde 1, $x_2$:</b> partiell residual $y-\hat\beta_1x_1=(${r1.map(v => F(v)).join(';\\ ')})$, så $\hat\beta_2=${F(d(x2, r1))}/4=${F(b2)}$.`,
      R`<b>Runde 2, $x_1$:</b> trekk fra den nyeste $\hat f_2$: $y-\hat\beta_2x_2=(${r2.map(v => F(v)).join(';\\ ')})$ og $\hat\beta_1=${F(d(x1, r2))}/2=${F(d(x1, r2) / 2)}$.`,
      R`Fordi $x_1$ og $x_2$ er korrelerte ($x_1^Tx_2=2$), endrer $\hat\beta_1$ seg fra runde 1 til 2. Gjentas dette, konvergerer det mot minste kvadrater.`]; } },
  gl1: { gen: r => ({ p: r.int(3, 20), df: r.int(2, 6) }), q: P => R`<p>En GAM har $${P.p}$ kovariater, hver glattet med $${P.df}$ frihetsgrader, pluss konstantledd. Omtrent hvor mange effektive frihetsgrader?</p>`,
    ans: P => [{ l: 'df', v: P.p * P.df + 1, tol: 0 }], hint: P => R`Summer og legg til 1.`, errs: P => [{ v: P.p * P.df, m: R`Husk konstantleddet.` }], steps: P => [R`$${P.p}\cdot${P.df}+1=${P.p * P.df + 1}$. Frihetsgradene i en additiv modell er (omtrent) summen over leddene.`] },
  tr1: { gen: r => ({ N: r.int(20, 500), p: r.int(2, 20) }), q: P => R`<p>$N=${P.N}$ observasjoner (alle ulike verdier) og $p=${P.p}$ kontinuerlige kovariater: hvor mange kandidatsplitter vurderes ved roten?</p>`,
    ans: P => [{ l: 'Antall', v: P.p * (P.N - 1), tol: 0 }], hint: P => R`$N-1$ splittpunkter per variabel.`, steps: P => [R`<b>Per variabel:</b> sorter verdiene; mellom hvert nabopar finnes ett meningsfullt splittpunkt: $N-1=${P.N - 1}$.`, R`<b>Alle variabler:</b> $${P.p}\cdot${P.N - 1}=${P.p * (P.N - 1)}$.`] },
  tr2: { gen: r => ({ y: [0, 0, 0, 0, 0, 0].map(() => r.int(0, 9)), k: r.int(1, 5) }),
    q: P => R`<p>$x=(1,\dots,6)$, $y=(${P.y.join(',')})$. Regn ut RSS for splitten $s=${P.k}{,}5$.</p>`,
    ans: P => { const L = P.y.slice(0, P.k), Rr = P.y.slice(P.k), rs = a => sum(a.map(v => (v - mean(a)) ** 2)); return [{ l: 'RSS', v: rs(L) + rs(Rr) }]; },
    hint: P => R`Snitt i hver del; summer kvadratavvikene i begge delene.`,
    steps: P => { const L = P.y.slice(0, P.k), Rr = P.y.slice(P.k), rs = a => sum(a.map(v => (v - mean(a)) ** 2)); return [R`<b>Venstre</b> ($x\le${P.k}$): $(${L.join(',')})$, snitt $${F(mean(L))}$, RSS $${F(rs(L))}$.`, R`<b>Høyre:</b> $(${Rr.join(',')})$, snitt $${F(mean(Rr))}$, RSS $${F(rs(Rr))}$.`, R`<b>Totalt:</b> $${F(rs(L) + rs(Rr))}$. Den splitten med lavest total RSS velges.`]; } },
  ur1: { gen: r => ({ c: [r.int(1, 60), r.int(1, 60)] }), q: P => R`<p>Regn ut Gini-indeksen i en node med klassefordeling $(${P.c.join(',')})$.</p>`, ans: P => [{ l: 'Gini', v: gini(P.c) }], hint: P => R`$1-\sum_k\hat p_k^2$.`,
    errs: P => [{ v: 1 - Math.max(...P.c) / sum(P.c), m: R`Det er feilraten.` }],
    steps: P => { const n = sum(P.c); return [R`<b>Andeler:</b> $\hat p=(${P.c.map(v => F(v / n)).join(';\\ ')})$.`, R`$1-${P.c.map(v => F((v / n) ** 2, 4)).join('-')}=${F(gini(P.c))}$. For to klasser er det det samme som $2\hat p(1-\hat p)$.`]; } },
  bs1: { gen: r => { for (;;) { const T = [[5, r.int(5, 12)]]; T.push([3, T[0][1] + r.int(1, 8)]); T.push([2, T[1][1] + r.int(3, 10)]); T.push([1, T[2][1] + r.int(8, 25)]); const a = r.int(1, 30) + 0.5, c = T.map(t => t[1] + a * t[0]).sort((x, y) => x - y); if (c[1] - c[0] > 0.4) return { T, a }; } },
    q: P => R`<p>Subtrær: ${P.T.map((t, i) => R`$T_${i}$: $|T|=${t[0]}$, RSS $${t[1]}$`).join('; ')}. Hvilket tre velges for $\alpha=${F(P.a)}$? Oppgi $|T|$.</p>`,
    ans: P => { const c = P.T.map(t => t[1] + P.a * t[0]); return [{ l: '$|T|$', v: P.T[c.indexOf(Math.min(...c))][0], tol: 0 }]; }, hint: P => R`Regn $C_\alpha=\text{RSS}+\alpha|T|$ for alle.`,
    steps: P => { const c = P.T.map(t => t[1] + P.a * t[0]); return [R`<b>Kostnad:</b> $C_\alpha=(${c.map(v => F(v)).join(';\\ ')})$.`, R`<b>Minst:</b> $${F(Math.min(...c))}$, altså treet med $|T|=${P.T[c.indexOf(Math.min(...c))][0]}$.`, R`Større $\alpha$ gjør hvert blad dyrere og flytter valget mot mindre trær.`]; } },
  bs2: { gen: r => { const r2 = r.int(5, 30); return { r2, r3: r2 + r.int(5, 40), n2: r.int(2, 4) }; },
    q: P => R`<p>Et subtre med $|T|=${P.n2}$ blader har RSS $${P.r2}$. Å beskjære til roten gir RSS $${P.r3}$. Ved hvilken $\alpha$ blir det like godt å beskjære?</p>`,
    ans: P => [{ l: R`$\alpha$`, v: (P.r3 - P.r2) / (P.n2 - 1) }], hint: P => R`Økning i RSS delt på antall fjernede blader.`,
    steps: P => [R`<b>Likevekt:</b> $${P.r2}+\alpha\cdot${P.n2}=${P.r3}+\alpha\cdot1$.`, R`$\alpha=\frac{${P.r3}-${P.r2}}{${P.n2}-1}=${F((P.r3 - P.r2) / (P.n2 - 1))}$. Over dette lønner beskjæringen seg.`] },
  tv1: { gen: r => ({ q: r.int(3, 10) }), q: P => R`<p>Hvor mange mulige binære splitter har en kategorisk variabel med $q=${P.q}$ nivåer?</p>`, ans: P => [{ l: 'Antall', v: 2 ** (P.q - 1) - 1, tol: 0 }], hint: P => R`$2^{q-1}-1$.`,
    steps: P => [R`<b>Hvert nivå</b> går til venstre eller høyre: $2^q$ måter. Venstre/høyre kan byttes ($\div2$), og «alle på én side» er ingen splitt ($-1$).`, R`$2^{${P.q - 1}}-1=${2 ** (P.q - 1) - 1}$. For binær respons holder det å sortere nivåene etter andel i klasse 1 og prøve $q-1=${P.q - 1}$ splitter.`] }
};
})();
