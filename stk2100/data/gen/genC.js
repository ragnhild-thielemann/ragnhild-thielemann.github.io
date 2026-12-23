/* Nye tall og steg-for-steg-løsninger, modul 8–11 (id m09–m12). */
(function () {
const R = String.raw; const F = (x, d) => window.STAT.fk(x, d == null ? 3 : d);
const pick = (r, a) => a[r.int(0, a.length - 1)]; const sum = a => a.reduce((s, v) => s + v, 0); const mean = a => sum(a) / a.length;
const sig = v => 1 / (1 + Math.exp(-v)); const C = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c; };
const G = window.STK.gen = window.STK.gen || {};

/* ---------- Modul 8: bagging og random forests ---------- */
G.m09 = {
  bo1: { gen: r => ({ N: r.int(3, 30) }), q: P => R`<p>Med $N=${P.N}$: hva er sannsynligheten for at en gitt observasjon er med i et bootstrap-utvalg?</p>`,
    ans: P => [{ l: 'Sannsynlighet', v: 1 - (1 - 1 / P.N) ** P.N }], hint: P => R`$1-(1-1/N)^N$.`,
    errs: P => [{ v: (1 - 1 / P.N) ** P.N, m: R`Det er sannsynligheten for å <i>ikke</i> være med.` }, { v: 1 / P.N, m: R`$1/N$ gjelder én trekning; det er $N$ trekninger.` }],
    steps: P => [R`<b>Én trekning:</b> sannsynligheten for å <i>ikke</i> trekke observasjonen er $1-\frac1{${P.N}}=${F(1 - 1 / P.N, 4)}$.`, R`<b>$N$ uavhengige trekninger med tilbakelegging:</b> aldri trukket med sannsynlighet $${F(1 - 1 / P.N, 4)}^{${P.N}}=${F((1 - 1 / P.N) ** P.N, 4)}$.`, R`<b>Komplement:</b> med i utvalget med sannsynlighet $${F(1 - (1 - 1 / P.N) ** P.N)}$. Når $N\to\infty$ går dette mot $1-e^{-1}=0{,}632$.`] },
  bo2: { gen: r => ({ B: pick(r, [100, 200, 300, 500, 1000, 2000]) }), q: P => R`<p>Omtrent hvor mange trær er en gitt observasjon OOB for, når $B=${P.B}$ og $N$ er stor?</p>`, ans: P => [{ l: 'Antall trær', v: P.B * Math.exp(-1), tol: 0.02 }], hint: P => R`Hvert tre: OOB med sannsynlighet $e^{-1}$.`,
    steps: P => [R`<b>Forventet antall</b> = antall trær × sannsynligheten for OOB i hvert: $${P.B}\cdot e^{-1}=${P.B}\cdot0{,}368=${F(P.B * Math.exp(-1), 0)}$.`, R`Det er nok trær til å gi en stabil OOB-prediksjon for hver observasjon.`] },
  ko1: { gen: r => ({ s2: r.int(1, 9), rho: r.int(1, 8) / 10, B: pick(r, [5, 10, 20, 25, 50, 100]) }), q: P => R`<p>$\sigma^2=${P.s2}$, $\rho=${F(P.rho)}$, $B=${P.B}$. Hva er variansen til gjennomsnittet av trærne?</p>`,
    ans: P => [{ l: 'Varians', v: P.rho * P.s2 + (1 - P.rho) * P.s2 / P.B }], hint: P => R`$\rho\sigma^2+(1-\rho)\sigma^2/B$.`,
    errs: P => [{ v: P.s2 / P.B, m: R`Det forutsetter uavhengige trær. Ta med $\rho\sigma^2$.` }, { v: P.rho * P.s2, m: R`Det er bare gulvet; legg til $(1-\rho)\sigma^2/B$.` }],
    steps: P => [R`<b>Gulvet</b> fra korrelasjonen: $\rho\sigma^2=${F(P.rho)}\cdot${P.s2}=${F(P.rho * P.s2)}$.`, R`<b>Delen som forsvinner med flere trær:</b> $(1-\rho)\sigma^2/B=${F(1 - P.rho)}\cdot${P.s2}/${P.B}=${F((1 - P.rho) * P.s2 / P.B, 4)}$.`, R`<b>Sum:</b> $${F(P.rho * P.s2 + (1 - P.rho) * P.s2 / P.B, 4)}$. Med så mange trær er nesten all variansen igjen i gulvet – å redusere $\rho$ hjelper mer enn å øke $B$.`] },
  ko2: { gen: r => ({ s2: r.int(1, 9), rho: r.int(1, 9) / 10 }), q: P => R`<p>Med $\sigma^2=${P.s2}$ og $\rho=${F(P.rho)}$: hva er den minste variansen et gjennomsnitt av trær kan oppnå?</p>`, ans: P => [{ l: 'Grense', v: P.rho * P.s2 }], hint: P => R`La $B\to\infty$.`,
    steps: P => [R`Når $B\to\infty$ går $(1-\rho)\sigma^2/B\to0$, og $\rho\sigma^2=${F(P.rho * P.s2)}$ står igjen.`, R`Random forests senker $\rho$ ved å velge tilfeldige variabler i hver splitt.`] },
  rf1: { gen: r => ({ p: r.int(5, 200) }), q: P => R`<p>Et klassifikasjonsproblem har $p=${P.p}$ kovariater. Hva er standardverdien for $m$? Og for regresjon?</p>`,
    ans: P => [{ l: 'Klassifikasjon', v: Math.floor(Math.sqrt(P.p)), tol: 0 }, { l: 'Regresjon', v: Math.floor(P.p / 3), tol: 0 }], hint: P => R`$\lfloor\sqrt p\rfloor$ og $\lfloor p/3\rfloor$.`,
    steps: P => [R`<b>Klassifikasjon:</b> $\sqrt{${P.p}}=${F(Math.sqrt(P.p), 2)}$, rundet ned: $${Math.floor(Math.sqrt(P.p))}$.`, R`<b>Regresjon:</b> $${P.p}/3=${F(P.p / 3, 2)}$, rundet ned: $${Math.floor(P.p / 3)}$.`, R`Dette er tommelfingerregler; $m$ bør justeres med OOB-feil.`] },
  fl1: { gen: r => ({ p: r.int(55, 90) / 100, B: pick(r, [3, 5]) }), q: P => R`<p>$${P.B}$ uavhengige klassifikatorer har hver $${F(P.p * 100, 0)}$ % treffsikkerhet. Hva er sannsynligheten for at flertallet har rett?</p>`,
    ans: P => { let s = 0; for (let k = Math.ceil((P.B + 1) / 2); k <= P.B; k++) s += C(P.B, k) * P.p ** k * (1 - P.p) ** (P.B - k); return [{ l: 'Sannsynlighet', v: s }]; },
    hint: P => R`Flertall = minst $${Math.ceil((P.B + 1) / 2)}$ av $${P.B}$. Bruk binomialfordelingen.`,
    steps: P => { const ks = []; for (let k = Math.ceil((P.B + 1) / 2); k <= P.B; k++) ks.push(k); const t = ks.map(k => C(P.B, k) * P.p ** k * (1 - P.p) ** (P.B - k)); return [R`<b>Antall riktige</b> er binomisk: $\text{Bin}(${P.B},${F(P.p)})$.`, ...ks.map((k, i) => R`$\Pr(${k}\text{ riktige})=\binom{${P.B}}{${k}}${F(P.p)}^{${k}}${F(1 - P.p)}^{${P.B - k}}=${F(t[i], 4)}$.`), R`<b>Sum:</b> $${F(sum(t))}$ – høyere enn $${F(P.p)}$ for én klassifikator.`]; } }
};

/* ---------- Modul 9: boosting ---------- */
G.m10 = {
  ad1: { gen: r => ({ e: r.int(5, 45) / 100 }), q: P => R`<p>En klassifikator har vektet feilrate $\mathrm{err}_m=${F(P.e)}$. Hva er $\alpha_m=\log\frac{1-\mathrm{err}_m}{\mathrm{err}_m}$?</p>`, ans: P => [{ l: R`$\alpha_m$`, v: Math.log((1 - P.e) / P.e) }], hint: P => R`$\log\frac{${F(1 - P.e)}}{${F(P.e)}}$.`,
    steps: P => [R`$\frac{1-${F(P.e)}}{${F(P.e)}}=${F((1 - P.e) / P.e)}$ – oddsen for at klassifikatoren har rett.`, R`$\alpha_m=\log${F((1 - P.e) / P.e)}=${F(Math.log((1 - P.e) / P.e))}$. Lavere feilrate gir større stemmevekt.`] },
  ar1: { gen: r => { const N = pick(r, [10, 20, 25, 40, 50]); return { N, m: r.int(2, Math.floor(N * 0.4)) }; },
    q: P => R`<p>$N=${P.N}$ med like vekter, og $G_1$ feilklassifiserer $${P.m}$ punkter. Hva blir den normaliserte vekten til ett <i>feilklassifisert</i> punkt etter oppdateringen?</p>`,
    ans: P => [{ l: 'Vekt', v: 1 / (2 * P.m) }], hint: P => R`Etter oppdateringen har de feilklassifiserte til sammen vekt $\frac12$.`,
    errs: P => [{ v: (1 / P.N) * (P.N - P.m) / P.m, m: R`Det er vekten før normalisering.` }],
    steps: P => { const e = P.m / P.N, f = (1 - e) / e; return [R`$\mathrm{err}_1=${P.m}/${P.N}=${F(e)}$, så feil ganges med $e^{\alpha}=\frac{1-\mathrm{err}}{\mathrm{err}}=${F(f)}$.`,
      R`<b>Før normalisering:</b> feil $${F(1 / P.N, 4)}\cdot${F(f)}=${F(f / P.N, 4)}$ hver, riktige $${F(1 / P.N, 4)}$. Sum: $${P.m}\cdot${F(f / P.N, 4)}+${P.N - P.m}\cdot${F(1 / P.N, 4)}=${F(2 * (1 - e))}$.`,
      R`<b>Normalisert:</b> $${F(f / P.N, 4)}/${F(2 * (1 - e))}=${F(1 / (2 * P.m), 4)}=\frac1{2\cdot${P.m}}$. De feilklassifiserte har til sammen vekt $\frac12$.`]; } },
  sw1: { gen: r => ({ y: [r.int(0, 9), r.int(0, 9)], f: [r.int(0, 9), r.int(0, 9)] }), q: P => R`<p>Med kvadratisk tap er $y=(${P.y.join(',')})$ og $f_{m-1}=(${P.f.join(',')})$. Hvilke residualer tilpasses neste basisfunksjon til?</p>`,
    ans: P => [{ l: '$r_1$', v: P.y[0] - P.f[0] }, { l: '$r_2$', v: P.y[1] - P.f[1] }], hint: P => R`$r_i=y_i-f_{m-1}(x_i)$.`,
    steps: P => [R`<b>Hvorfor residualer?</b> $(y_i-f_{m-1}-\beta b)^2=(r_i-\beta b)^2$, så å tilpasse $\beta b$ er vanlig minste kvadrater mot $r_i$.`, R`$r=(${P.y[0] - P.f[0]},${P.y[1] - P.f[1]})$.`] },
  st1: { gen: r => ({ y: [0, 0, 0, 0].map(() => r.int(0, 9)), nu: pick(r, [0.1, 0.5, 1]) }),
    q: P => R`<p>$x=(1,2,3,4)$, $y=(${P.y.join(',')})$. Start med $f_0=\bar y$ og legg til én stump (splitt i 1,5, 2,5 eller 3,5) tilpasset residualene, med krymping $\nu=${F(P.nu)}$. Hva blir $f_1(4)$?</p>`,
    ans: P => { const yb = mean(P.y), r = P.y.map(v => v - yb); let best = null; [1, 2, 3].forEach(k => { const L = r.slice(0, k), Rr = r.slice(k), rs = a => sum(a.map(v => (v - mean(a)) ** 2)), t = rs(L) + rs(Rr); if (!best || t < best.t - 1e-12) best = { t, k, l: mean(L), r: mean(Rr) }; }); return [{ l: R`$f_1(4)$`, v: yb + P.nu * best.r }]; },
    hint: P => R`Regn residualene $y-\bar y$, finn stumpen med minst RSS, og legg $\nu\cdot$(høyre snitt) til $\bar y$.`,
    steps: P => { const yb = mean(P.y), r = P.y.map(v => v - yb); const rows = [1, 2, 3].map(k => { const L = r.slice(0, k), Rr = r.slice(k), rs = a => sum(a.map(v => (v - mean(a)) ** 2)); return { k, t: rs(L) + rs(Rr), l: mean(L), r: mean(Rr) }; }); let best = rows[0]; rows.forEach(x => { if (x.t < best.t - 1e-12) best = x; }); return [
      R`<b>Start:</b> $f_0=\bar y=${F(yb)}$, residualer $r=(${r.map(v => F(v)).join(';\\ ')})$.`, ...rows.map(x => R`Splitt i $${x.k}{,}5$: snitt $${F(x.l)}$ / $${F(x.r)}$, RSS $${F(x.t)}$.`),
      R`<b>Beste</b> er splitten i $${best.k}{,}5$. For $x=4$ (høyre side) gir stumpen $${F(best.r)}$.`, R`$f_1(4)=${F(yb)}+${F(P.nu)}\cdot${F(best.r)}=${F(yb + P.nu * best.r)}$. Krympingen gjør at bare en del av stumpen legges til.`]; } }
};

/* ---------- Modul 10: nevrale nett ---------- */
const net = x => { const v1 = 0 + 1 * x[0] - 1 * x[1], v2 = 0.5 + 0.5 * x[0] + 0.5 * x[1], z1 = sig(v1), z2 = sig(v2); return { v1, v2, z1, z2, f: 0.2 + z1 - z2 }; };
const NETTXT = R`$\alpha_1=(0;\ 1,-1)$, $\alpha_2=(0{,}5;\ 0{,}5,\ 0{,}5)$, $\beta=(0{,}2;\ 1,-1)$, sigmoid i skjult lag og identitet ut`;
G.m11 = {
  pa1: { gen: r => ({ p: r.int(2, 300), M: r.int(2, 30), K: r.int(1, 10) }), q: P => R`<p>Et nett har $p=${P.p}$ innputt, $M=${P.M}$ skjulte enheter og $K=${P.K}$ utganger. Hvor mange parametre?</p>`,
    ans: P => [{ l: 'Antall', v: P.M * (P.p + 1) + P.K * (P.M + 1), tol: 0 }], hint: P => R`$M(p+1)+K(M+1)$.`, errs: P => [{ v: P.M * P.p + P.K * P.M, m: R`Konstantleddene mangler.` }],
    steps: P => [R`<b>Skjult lag:</b> hver av de $${P.M}$ enhetene har $${P.p}$ vekter + 1 konstantledd: $${P.M}\cdot${P.p + 1}=${P.M * (P.p + 1)}$.`, R`<b>Utgangslag:</b> hver av de $${P.K}$ utgangene har $${P.M}$ vekter + 1: $${P.K}\cdot${P.M + 1}=${P.K * (P.M + 1)}$.`, R`<b>Totalt:</b> $${P.M * (P.p + 1) + P.K * (P.M + 1)}$.`] },
  fw1: { gen: r => ({ x: [r.int(-3, 3), r.int(-3, 3)] }), q: P => R`<p>Nettet har ${NETTXT}. Regn ut $f(x)$ for $x=(${P.x.join(',')})$.</p>`,
    ans: P => [{ l: R`$f(x)$`, v: net(P.x).f }], hint: P => R`$v_m=\alpha_{0m}+\alpha_m^Tx$, $z_m=\sigma(v_m)$, $f=\beta_0+\beta_1z_1+\beta_2z_2$.`,
    errs: P => { const n = net(P.x); return [{ v: 0.2 + n.v1 - n.v2, m: R`Du har brukt $v_m$ i stedet for $z_m=\sigma(v_m)$.` }]; },
    steps: P => { const n = net(P.x); return [R`<b>Lineære kombinasjoner:</b> $v_1=${P.x[0]}-(${P.x[1]})=${F(n.v1)}$ og $v_2=0{,}5+0{,}5\cdot${P.x[0]}+0{,}5\cdot${P.x[1]}=${F(n.v2)}$.`, R`<b>Aktiveringer:</b> $z_1=\sigma(${F(n.v1)})=${F(n.z1)}$ og $z_2=\sigma(${F(n.v2)})=${F(n.z2)}$.`, R`<b>Utgang:</b> $f=0{,}2+${F(n.z1)}-${F(n.z2)}=${F(n.f)}$.`]; } },
  bp1: { gen: r => ({ v: r.int(-30, 30) / 10 }), q: P => R`<p>Hva er $\sigma'(v)$ for sigmoiden i $v=${F(P.v)}$?</p>`, ans: P => [{ l: R`$\sigma'(v)$`, v: sig(P.v) * (1 - sig(P.v)) }], hint: P => R`$\sigma'(v)=\sigma(v)(1-\sigma(v))$.`,
    steps: P => [R`$\sigma(${F(P.v)})=\frac1{1+e^{${F(-P.v)}}}=${F(sig(P.v), 4)}$.`, R`$\sigma'=${F(sig(P.v), 4)}\cdot${F(1 - sig(P.v), 4)}=${F(sig(P.v) * (1 - sig(P.v)), 4)}$. Den er størst ($0{,}25$) i $v=0$ og liten langt ute – der lærer nettet sakte.`] },
  bp2: { gen: r => ({ x: [r.int(-2, 2), pick(r, [-2, -1, 1, 2])], y: r.int(-2, 3) }),
    q: P => R`<p>Nettet har ${NETTXT}. Innputt $x=(${P.x.join(',')})$, respons $y=${P.y}$, tap $(y-f)^2$. Finn $\partial R/\partial\alpha_{22}$ (vekten fra $x_2$ til skjult enhet 2).</p>`,
    ans: P => { const n = net(P.x), d = -2 * (P.y - n.f), s2 = n.z2 * (1 - n.z2) * (-1) * d; return [{ l: 'Gradient', v: s2 * P.x[1] }]; },
    hint: P => R`$\delta=-2(y-f)$, $s_2=\sigma'(v_2)\beta_2\delta$, gradient $=s_2x_2$.`,
    errs: P => { const n = net(P.x), d = -2 * (P.y - n.f), s2 = n.z2 * (1 - n.z2) * (-1) * d; return [{ v: s2, m: R`Gang med innputtet $x_2$.` }]; },
    steps: P => { const n = net(P.x), d = -2 * (P.y - n.f), s2 = n.z2 * (1 - n.z2) * (-1) * d; return [R`<b>Framover:</b> $z_2=${F(n.z2)}$ og $f=${F(n.f)}$.`, R`<b>Utgangsfeil:</b> $\delta=-2(y-f)=-2(${P.y}-${F(n.f)})=${F(d)}$.`, R`<b>Send bakover:</b> $s_2=\sigma'(v_2)\,\beta_2\,\delta=${F(n.z2 * (1 - n.z2), 4)}\cdot(-1)\cdot${F(d)}=${F(s2, 4)}$.`, R`<b>Gradient:</b> $s_2x_2=${F(s2, 4)}\cdot${P.x[1]}=${F(s2 * P.x[1], 4)}$.`]; } },
  wd1: { gen: r => ({ b: pick(r, [-1, 1]) * r.int(5, 30) / 10, g: pick(r, [-1, 1]) * r.int(1, 10) / 10, l: pick(r, [0.01, 0.05, 0.1, 0.2]), gm: pick(r, [0.05, 0.1, 0.2]) }),
    q: P => R`<p>En vekt er $\beta=${F(P.b)}$, gradienten av tapet er $${F(P.g)}$, $\lambda=${F(P.l)}$ og læringsrate $\gamma=${F(P.gm)}$. Hva er $\beta$ etter ett steg med weight decay?</p>`,
    ans: P => [{ l: R`$\beta$`, v: P.b - P.gm * (P.g + 2 * P.l * P.b) }], hint: P => R`$\beta-\gamma(\partial R/\partial\beta+2\lambda\beta)$.`, errs: P => [{ v: P.b - P.gm * P.g, m: R`Weight decay-leddet $2\lambda\beta$ mangler.` }],
    steps: P => [R`<b>Penalisert gradient:</b> $${F(P.g)}+2\cdot${F(P.l)}\cdot${F(P.b)}=${F(P.g + 2 * P.l * P.b, 4)}$.`, R`<b>Steg:</b> $${F(P.b)}-${F(P.gm)}\cdot${F(P.g + 2 * P.l * P.b, 4)}=${F(P.b - P.gm * (P.g + 2 * P.l * P.b), 4)}$. Straffen trekker alltid vekten mot null.`] },
  sk1: { gen: r => ({ T: [r.int(-20, 30) / 10, r.int(-20, 30) / 10, r.int(-20, 30) / 10] }), q: P => R`<p>Utgangene er $T=(${P.T.map(v => F(v)).join(';\\ ')})$. Hva er softmax-sannsynligheten for klasse 1?</p>`,
    ans: P => [{ l: R`$g_1(T)$`, v: Math.exp(P.T[0]) / sum(P.T.map(Math.exp)) }], hint: P => R`$\frac{e^{T_1}}{\sum_le^{T_l}}$.`,
    steps: P => [R`<b>Eksponenter:</b> $(${P.T.map(v => F(Math.exp(v))).join(';\\ ')})$.`, R`<b>Normaliser:</b> $${F(Math.exp(P.T[0]))}/${F(sum(P.T.map(Math.exp)))}=${F(Math.exp(P.T[0]) / sum(P.T.map(Math.exp)))}$. Eksponentieringen gjør alle positive; divisjonen gjør at de summerer til 1.`] }
};

/* ---------- Modul 11: klyngeanalyse ---------- */
G.m12 = {
  av1: { gen: r => ({ a: [r.int(-3, 5), r.int(-3, 5)], b: [r.int(-3, 5), r.int(-3, 5)] }), q: P => R`<p>Hva er den kvadrerte euklidske avstanden mellom $(${P.a.join(',')})$ og $(${P.b.join(',')})$?</p>`,
    ans: P => [{ l: R`$d$`, v: (P.a[0] - P.b[0]) ** 2 + (P.a[1] - P.b[1]) ** 2, tol: 0 }], hint: P => R`Summen av kvadrerte koordinatforskjeller.`,
    errs: P => [{ v: Math.sqrt((P.a[0] - P.b[0]) ** 2 + (P.a[1] - P.b[1]) ** 2), m: R`Kvadrert avstand tar ikke roten.` }],
    steps: P => [R`$(${P.b[0]}-(${P.a[0]}))^2+(${P.b[1]}-(${P.a[1]}))^2=${(P.a[0] - P.b[0]) ** 2}+${(P.a[1] - P.b[1]) ** 2}=${(P.a[0] - P.b[0]) ** 2 + (P.a[1] - P.b[1]) ** 2}$.`] },
  av2: { gen: r => ({ v1: r.int(1, 10), v2: pick(r, [10, 25, 50, 100, 400]) }), q: P => R`<p>Variabel 1 har varians $${P.v1}$ og variabel 2 har varians $${P.v2}$. Med kvadrert euklidsk avstand og like vekter: hvor mange ganger større innflytelse har variabel 2?</p>`,
    ans: P => [{ l: 'Faktor', v: P.v2 / P.v1 }], hint: P => R`$\bar d_j=2\,\mathrm{var}_j$.`,
    steps: P => [R`<b>Snittavstand per variabel:</b> $\E(X_j-X_j')^2=2\Var X_j$. Innflytelsen er proporsjonal med dette.`, R`$\frac{2\cdot${P.v2}}{2\cdot${P.v1}}=${F(P.v2 / P.v1)}$. Uten standardisering bestemmer variabelen med størst varians nesten alene.`] },
  ko1: { gen: r => ({ N: r.int(3, 10) }), q: P => R`<p>Regn ut $S(${P.N},2)$: antall måter å dele $${P.N}$ objekter i 2 ikke-tomme grupper.</p>`, ans: P => [{ l: R`$S(N,2)$`, v: 2 ** (P.N - 1) - 1, tol: 0 }], hint: P => R`$\frac{2^N-2}{2}$.`,
    errs: P => [{ v: 2 ** P.N - 2, m: R`Del på 2: gruppene har ingen rekkefølge.` }],
    steps: P => [R`<b>Hvert objekt</b> velger gruppe A eller B: $2^{${P.N}}=${2 ** P.N}$ måter.`, R`<b>Trekk fra</b> de 2 der en gruppe er tom: $${2 ** P.N - 2}$.`, R`<b>Del på 2</b> fordi A/B kan byttes: $${2 ** (P.N - 1) - 1}$.`] },
  km1: { gen: r => { const A = [[r.int(0, 2), r.int(0, 2)], [r.int(0, 2), r.int(0, 2)]], B = [[r.int(5, 7), r.int(4, 6)], [r.int(5, 7), r.int(4, 6)]]; return { X: [A[0], A[1], B[0], B[1]] }; },
    q: P => R`<p>Punktene $${P.X.map(p => `(${p[0]},${p[1]})`).join(',\\ ')}$, $K=2$, startsentre $m_1=(${P.X[0].join(',')})$ og $m_2=(${P.X[3].join(',')})$. Hva er $m_1$ etter første oppdatering?</p>`,
    ans: P => { const d = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; const c1 = P.X.filter(p => d(p, P.X[0]) <= d(p, P.X[3])); return [{ l: R`$m_{1,1}$`, v: mean(c1.map(p => p[0])) }, { l: R`$m_{1,2}$`, v: mean(c1.map(p => p[1])) }]; },
    hint: P => R`Tilordne hvert punkt til nærmeste senter, og ta snittet av punktene i klynge 1.`,
    steps: P => { const d = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; const c1 = P.X.filter(p => d(p, P.X[0]) <= d(p, P.X[3])); return [R`<b>Tilordning:</b> kvadrerte avstander til $(m_1,m_2)$: ${P.X.map(p => `$(${d(p, P.X[0])};${d(p, P.X[3])})$`).join(', ')}.`, R`<b>Klynge 1:</b> $${c1.map(p => `(${p[0]},${p[1]})`).join(',')}$.`, R`<b>Nytt senter:</b> $m_1=(${F(mean(c1.map(p => p[0])))};\ ${F(mean(c1.map(p => p[1])))})$ – snittet minimerer summen av kvadrerte avstander i klyngen.`]; } },
  km2: { gen: r => ({ a: [r.int(0, 6), r.int(0, 6)], b: [r.int(0, 6), r.int(0, 6)] }), q: P => R`<p>En klynge består av $(${P.a.join(',')})$ og $(${P.b.join(',')})$. Hva er innen-kvadratsummen $\sum\|x_i-\bar x\|^2$?</p>`,
    ans: P => [{ l: 'Kvadratsum', v: ((P.a[0] - P.b[0]) ** 2 + (P.a[1] - P.b[1]) ** 2) / 2 }], hint: P => R`Senteret er midtpunktet.`,
    errs: P => [{ v: (P.a[0] - P.b[0]) ** 2 + (P.a[1] - P.b[1]) ** 2, m: R`Det er avstanden mellom punktene; mål til senteret.` }],
    steps: P => { const c = [(P.a[0] + P.b[0]) / 2, (P.a[1] + P.b[1]) / 2]; return [R`<b>Senter:</b> $(${F(c[0])};\ ${F(c[1])})$.`, R`Hvert punkt ligger halve avstanden unna, så kvadratsummen er $2\cdot\frac{d^2}{4}=\frac{d^2}2$ med $d^2=${(P.a[0] - P.b[0]) ** 2 + (P.a[1] - P.b[1]) ** 2}$: $${F(((P.a[0] - P.b[0]) ** 2 + (P.a[1] - P.b[1]) ** 2) / 2)}$.`]; } },
  bl1: { gen: r => ({ m: r.int(2, 6), x: r.int(5, 40) / 10 }), q: P => R`<p>Blandingsmodell med $\mu_1=0$, $\mu_2=${P.m}$, $\sigma=1$ og like $\pi_k$. Hva er ansvarligheten $r_1$ for $x=${F(P.x)}$?</p>`,
    ans: P => [{ l: R`$r_1$`, v: 1 / (1 + Math.exp(-((P.x - P.m) ** 2 - P.x ** 2) / 2)) }], hint: P => R`$r_1=\frac1{1+\exp\big(-\frac{(x-\mu_2)^2-(x-\mu_1)^2}2\big)}$.`,
    steps: P => { const e = ((P.x - P.m) ** 2 - P.x ** 2) / 2; return [R`<b>Del teller og nevner på $\phi(x;\mu_1)$:</b> $r_1=\frac1{1+\phi(x;\mu_2)/\phi(x;\mu_1)}$, og forholdet er $\exp\big(-\frac{(x-\mu_2)^2-(x-\mu_1)^2}2\big)$.`, R`$\frac{(${F(P.x)}-${P.m})^2-${F(P.x)}^2}{2}=${F(e)}$.`, R`$r_1=\frac1{1+e^{${F(-e)}}}=${F(1 / (1 + Math.exp(-e)))}$.`]; } },
  mk1: { gen: r => { const e = r.int(2, 4); const W = [r.int(80, 120)]; for (let k = 2; k <= 6; k++) W.push(W[k - 2] - (k <= e ? r.int(18, 30) : r.int(2, 5))); return { W, e }; },
    q: P => R`<p>$W_K$ for $K=1,\dots,6$: $${P.W.join(';\\ ')}$. Hvilken $K$ peker albuen på?</p>`, ans: P => [{ l: '$K$', v: P.e, tol: 0 }], hint: P => R`Se på reduksjonene $W_{K-1}-W_K$.`,
    steps: P => [R`<b>Reduksjoner:</b> $(${P.W.slice(1).map((w, i) => P.W[i] - w).join(';\\ ')})$.`, R`Store fall fram til $K=${P.e}$, deretter små. Albuen er ved $K=${P.e}$: flere klynger gir lite ekstra.`] },
  hi1: { gen: r => ({ p: r.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]).slice(0, 5).sort((a, b) => a - b) }), q: P => R`<p>Fullstendig kobling på punktene $${P.p.join(',')}$. I hvilken høyde skjer den siste sammenslåingen?</p>`,
    ans: P => [{ l: 'Høyde', v: P.p[4] - P.p[0], tol: 0 }], hint: P => R`Fullstendig kobling = største avstand mellom et punkt i hver klynge.`,
    steps: P => [R`<b>Siste sammenslåing</b> forener alle punktene. Med fullstendig kobling er høyden den største avstanden mellom et punkt i hver av de to klyngene.`, R`<b>Nøkkel:</b> med fullstendig kobling er høyden til en sammenslåing lik diameteren (største innbyrdes avstand) i den nye klyngen. Siste sammenslåing gir klyngen med alle punktene, og diameteren er avstanden mellom ytterpunktene: $${P.p[4]}-${P.p[0]}=${P.p[4] - P.p[0]}$.`] }
};
})();
