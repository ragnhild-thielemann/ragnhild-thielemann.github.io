/* Øvingsoppgaver underveis, interaktive modeller og regneoppgaver i de grundige gjennomgangene for modul 1–3.
   Lastes etter merge34.js (modul 3 har da også nøklene m4-0 … m4-7). Oppgavene har egne tall og er kontrollert i Python. */
(function () {
const R = String.raw; const D = window.STK.deep;
function add(mid, key, o) {
  const d = D[mid]; if (!d) return; const x = d.sections.find((s, i) => (s.key || String(i)) === key); if (!x) return;
  x.checks = (x.checks || []).concat(o.c || []);
  x.html += (o.c || []).map(c => `<div data-ov="${c.id}"></div>`).join('') + (o.lab ? `<div data-lab="${o.lab}"></div>` : '') + (o.p || []).map(p => `<div data-prob="${p}"></div>`).join('');
}

/* ---------------- Modul 1 ---------------- */
add('m01', '0', { c: [
  { id: 'f1', q: R`<p>$X$ tar verdiene $0,1,2$ med sannsynlighet $0{,}2;\ 0{,}5;\ 0{,}3$. Finn $\E X$ og $\Var X$.</p>`, ans: [{ l: R`$\E X$`, v: 1.1 }, { l: R`$\Var X$`, v: 0.49 }], hint: R`$\Var X=\E X^2-(\E X)^2$ med $\E X^2=0\cdot0{,}2+1\cdot0{,}5+4\cdot0{,}3$.`, errs: [{ v: 1.7, k: 1, m: R`$1{,}7$ er $\E X^2$. Trekk fra $(\E X)^2=1{,}21$.` }], sol: R`<p>$\E X=0{,}5+0{,}6=1{,}1$. $\E X^2=0{,}5+1{,}2=1{,}7$, så $\Var X=1{,}7-1{,}21=0{,}49$.</p>` },
  { id: 'f2', q: R`<p>$\Var X=0{,}49$. Hva er $\Var(3X+2)$?</p>`, ans: [{ l: 'Varians', v: 4.41 }], hint: R`$\Var(aX+b)=a^2\Var X$.`, errs: [{ v: 1.47, m: R`Konstanten $a$ skal kvadreres: $a^2=9$.` }, { v: 6.41, m: R`Konstantleddet $b$ påvirker ikke variansen.` }], sol: R`<p>$9\cdot0{,}49=4{,}41$.</p>` }] });
add('m01', '1', { c: [
  { id: 'r1', q: R`<p>$Y=f(X)+\varepsilon$ med $\Var\varepsilon=4$. I et punkt $x_0$ har $\hat f(x_0)$ bias $1$ og varians $0{,}5$. Hva er forventet kvadratisk prediksjonsfeil i $x_0$?</p>`, ans: [{ l: 'EPE', v: 5.5 }], hint: R`Irredusibel + bias$^2$ + varians.`, errs: [{ v: 1.5, m: R`Du har glemt den irredusible feilen $\sigma^2=4$.` }], sol: R`<p>$4+1^2+0{,}5=5{,}5$. Bare $1{,}5$ av dette kan vi gjøre noe med.</p>` }], p: ['g-epe'] });
add('m01', '2', { c: [
  { id: 'b1', q: R`<p>Gitt $X=x$ er $Y$ lik 1 eller 3 med sannsynlighet $\frac12$ hver. Hva er minste mulige $\E[(Y-c)^2\mid X=x]$ over alle konstanter $c$?</p>`, ans: [{ l: 'Minste verdi', v: 1 }], hint: R`Beste $c$ er $\E(Y\mid X=x)=2$. Regn ut variansen.`, errs: [{ v: 2, m: R`Det er feilen med $c=1$ (eller 3). Beste $c$ er forventningen 2.` }], sol: R`<p>Med $c=2$: $\frac12(1+1)=1=\Var(Y\mid X=x)$.</p>` },
  { id: 'b2', q: R`<p>Hva er den beste prediktoren hvis tapet er $|Y-c|$ i stedet for $(Y-c)^2$?</p>`, opts: [R`Den betingede forventningen`, R`Den betingede medianen`, R`Den betingede modusen`, R`Null`], a: 1, sol: R`<p>Absoluttfeil minimeres av medianen. (0–1-tap gir modusen – Bayes-klassifikatoren.)</p>` }] });
add('m01', '3', { c: [
  { id: 'c1', q: R`<p>To klasser med $\pi_1=0{,}3$ og $\pi_2=0{,}7$. I et punkt er tetthetene $f_1(x_0)=0{,}5$ og $f_2(x_0)=0{,}2$. Hva er $\Pr(G=1\mid X=x_0)$, og hvilken klasse velger Bayes-klassifikatoren?</p>`, ans: [{ l: R`$\Pr(G=1\mid x_0)$`, v: 0.15 / 0.29 }, { l: 'Klasse', v: 1, tol: 0 }], hint: R`$\frac{\pi_1f_1}{\pi_1f_1+\pi_2f_2}$.`, errs: [{ v: 0.5 / 0.7, k: 0, m: R`Du har glemt a priori-sannsynlighetene $\pi_k$.` }], sol: R`<p>$\frac{0{,}15}{0{,}15+0{,}14}=0{,}517\gt0{,}5$, så klasse 1 – knepent.</p>` }], p: ['g-bayes'] });
add('m01', '4', { c: [
  { id: 'n1', q: R`<p>Data $x=(1,2,4,5,7)$, $y=(2,3,7,8,6)$. Hva er 2-NN-prediksjonen i $x_0=3$?</p>`, ans: [{ l: R`$\hat f(3)$`, v: 5 }], hint: R`De to nærmeste er $x=2$ og $x=4$.`, sol: R`<p>$\frac{3+7}{2}=5$.</p>` },
  { id: 'n2', q: R`<p>Hva er de effektive frihetsgradene til $k$-NN med $N=200$ og $k=10$?</p>`, ans: [{ l: 'df', v: 20, tol: 0 }], hint: R`$N/k$.`, sol: R`<p>$200/10=20$ – omtrent som 20 «parametre». Liten $k$ gir mange frihetsgrader.</p>` }], lab: 'knn', p: ['g-knn'] });
add('m01', '5', { c: [
  { id: 'd1', q: R`<p>Data uniformt i $[0,1]^p$. Et kubisk nabolag med kantlengde $0{,}1$: hvor stor andel av dataene fanger det når $p=3$?</p>`, ans: [{ l: 'Andel', v: 0.001 }], hint: R`$0{,}1^p$.`, sol: R`<p>$0{,}1^3=0{,}001$. Med $N=1000$ er det i snitt ett punkt.</p>` },
  { id: 'd2', q: R`<p>Medianavstanden fra origo til nærmeste punkt når $N$ punkter er uniformt fordelt i enhetskula i $p$ dimensjoner er $d(p,N)=\big(1-\frac12^{1/N}\big)^{1/p}$. Regn ut $d(10,500)$.</p>`, ans: [{ l: R`$d$`, v: 0.5178 }], hint: R`$\frac12^{1/500}=0{,}99861$.`, sol: R`<p>$(1-0{,}99861)^{0{,}1}=0{,}518$: nærmeste nabo er over halvveis til kanten.</p>` }], p: ['g-curse'] });
add('m01', '6', { c: [
  { id: 'v1', q: R`<p>For $k$-NN er $\mathrm{EPE}(x_0)=\sigma^2+\big[f(x_0)-\frac1k\sum f(x_{(\ell)})\big]^2+\frac{\sigma^2}k$. Med $\sigma^2=4$, $k=8$ og bias $0{,}3$: regn ut EPE.</p>`, ans: [{ l: 'EPE', v: 4.59 }], hint: R`$4+0{,}09+0{,}5$.`, errs: [{ v: 4.8, m: R`Biasen skal kvadreres: $0{,}3^2=0{,}09$.` }], sol: R`<p>$4+0{,}09+0{,}5=4{,}59$.</p>` }], lab: 'biasvar', p: ['g-knnvar'] });
add('m01', '7', { c: [
  { id: 'mm1', q: R`<p>Hvilket utsagn er riktig?</p>`, opts: [R`Lavest treningsfeil gir lavest testfeil`, R`1-NN har treningsfeil 0, men vanligvis høy testfeil`, R`Irredusibel feil kan fjernes med flere data`, R`Lineær regresjon har alltid høyere bias enn $k$-NN`], a: 1, sol: R`<p>1-NN treffer hvert treningspunkt eksakt, men har høy varians. De andre utsagnene er feil.</p>` }] });

/* ---------------- Modul 2 ---------------- */
add('m02', '0', { c: [
  { id: 'a1', q: R`<p>$\bX=\begin{pmatrix}1&1\\1&2\\1&3\end{pmatrix}$. Regn ut $\det(\bX^T\bX)$.</p>`, ans: [{ l: 'det', v: 6, tol: 0 }], hint: R`$\bX^T\bX=\begin{pmatrix}3&6\\6&14\end{pmatrix}$.`, errs: [{ v: 42, m: R`Du har bare tatt $3\cdot14$. Trekk fra $6\cdot6$.` }], sol: R`<p>$3\cdot14-6\cdot6=6$.</p>` }] });
add('m02', '1', { c: [
  { id: 'a2', q: R`<p>En modell med skjæringsledd og $p=4$ kovariater tilpasses på $N=60$ observasjoner. Hvor mange kolonner har $\bX$?</p>`, ans: [{ l: 'Kolonner', v: 5, tol: 0 }], hint: R`Én kolonne med 1-ere for skjæringsleddet.`, sol: R`<p>$p+1=5$, så $\bX$ er $60\times5$.</p>` }] });
add('m02', '2', { c: [
  { id: 'o1', q: R`<p>Data $x=(1,2,3)$, $y=(1,3,4)$. Regn ut $\hat\beta_0$ og $\hat\beta_1$ med $\hat\beta=(\bX^T\bX)^{-1}\bX^T\by$.</p>`, ans: [{ l: R`$\hat\beta_0$`, v: -1 / 3 }, { l: R`$\hat\beta_1$`, v: 1.5 }], hint: R`$\bX^T\bX=\begin{pmatrix}3&6\\6&14\end{pmatrix}$, $(\bX^T\bX)^{-1}=\frac16\begin{pmatrix}14&-6\\-6&3\end{pmatrix}$ og $\bX^T\by=(8,19)^T$.`, sol: R`<p>$\hat\beta_0=\frac{14\cdot8-6\cdot19}{6}=-\frac13$ og $\hat\beta_1=\frac{-6\cdot8+3\cdot19}6=1{,}5$.</p>` }], p: ['g-ols1', 'g-ols2'] });
add('m02', '3', { c: [
  { id: 'g1', q: R`<p>Samme data, $\hat y=(1{,}167;\ 2{,}667;\ 4{,}167)$. Regn ut $R^2$.</p>`, ans: [{ l: R`$R^2$`, v: 0.9643 }], hint: R`TSS $=\sum(y_i-\bar y)^2$ med $\bar y=8/3$; RSS $=\sum(y_i-\hat y_i)^2$.`, errs: [{ v: 0.1667 / 4.6667, m: R`Det er RSS/TSS. $R^2=1-$RSS/TSS.` }], sol: R`<p>TSS $=4{,}667$, RSS $=0{,}028+0{,}111+0{,}028=0{,}167$. $R^2=1-0{,}167/4{,}667=0{,}964$.</p>` }], p: ['g-r2'] });
add('m02', '4', { c: [
  { id: 'e1', q: R`<p>$N=50$, $p=4$ kovariater pluss skjæringsledd, $\sigma^2=2$. Hva er $\E(\mathrm{RSS})$?</p>`, ans: [{ l: R`$\E\,\mathrm{RSS}$`, v: 90 }], hint: R`$\E\,\mathrm{RSS}=\sigma^2(N-p-1)$.`, errs: [{ v: 100, m: R`Husk at $p+1$ frihetsgrader brukes på estimeringen.` }, { v: 92, m: R`Skjæringsleddet bruker også en frihetsgrad.` }], sol: R`<p>$2\cdot45=90$. Derfor deler vi på $N-p-1$ for å få $\hat\sigma^2$ forventningsrett.</p>` }], lab: 'kollin' });
add('m02', '5', { c: [
  { id: 't1', q: R`<p>En R-utskrift viser estimat $0{,}84$ og standardfeil $0{,}30$. Hva er $t$-verdien?</p>`, ans: [{ l: '$t$', v: 2.8 }], hint: R`$t=\hat\beta_j/\widehat{\mathrm{SE}}$.`, sol: R`<p>$0{,}84/0{,}30=2{,}8$. Med mange frihetsgrader gir det $p$-verdi omtrent $0{,}005$.</p>` },
  { id: 't2', q: R`<p>Med $\hat\beta_j=0{,}84$, $\widehat{\mathrm{SE}}=0{,}30$ og $t_{0{,}975;\,40}=2{,}021$: finn øvre grense i 95 % konfidensintervall.</p>`, ans: [{ l: 'Øvre grense', v: 0.84 + 2.021 * 0.3 }], hint: R`$\hat\beta_j+t\cdot\widehat{\mathrm{SE}}$.`, sol: R`<p>$0{,}84+0{,}606=1{,}446$.</p>` }], lab: 'olsinf', p: ['g-tci'] });
add('m02', '6', { c: [
  { id: 'du1', q: R`<p>Gruppe A har gjennomsnitt 10 og gruppe B har 13. Modellen er $y=\beta_0+\beta_1I(\text{B})+\varepsilon$. Hva er $\hat\beta_0$ og $\hat\beta_1$?</p>`, ans: [{ l: R`$\hat\beta_0$`, v: 10 }, { l: R`$\hat\beta_1$`, v: 3 }], hint: R`Referansegruppen er A.`, errs: [{ v: 13, k: 1, m: R`$\hat\beta_1$ er <i>forskjellen</i> mellom B og A, ikke snittet i B.` }], sol: R`<p>$\hat\beta_0=\bar y_A=10$ og $\hat\beta_1=\bar y_B-\bar y_A=3$.</p>` }], p: ['g-inter'] });
add('m02', '7', { c: [
  { id: 'ds1', q: R`<p>$p=10$. Hvor mange modeller tilpasser beste delmengde, og hvor mange tilpasser framover-seleksjon?</p>`, ans: [{ l: 'Beste delmengde', v: 1024, tol: 0 }, { l: 'Framover', v: 56, tol: 0 }], hint: R`$2^p$ og $1+\frac{p(p+1)}2$.`, sol: R`<p>$2^{10}=1024$ og $1+55=56$.</p>` }], p: ['g-vif', 'g-logy'] });
add('m02', '8', { c: [
  { id: 'mm2', q: R`<p>En koeffisient er ikke signifikant i en multippel regresjon. Hva kan du konkludere?</p>`, opts: [R`Variabelen har ingen sammenheng med $Y$`, R`Gitt de andre variablene gir den lite ekstra informasjon (eller det er for lite data)`, R`Variabelen bør alltid fjernes`, R`Modellen er feil`], a: 1, sol: R`<p>Testen gjelder effekten <i>gitt de andre</i>. Med kollinearitet kan en viktig variabel se uviktig ut.</p>` }] });

/* ---------------- Modul 3 ---------------- */
add('m03', '0', { c: [
  { id: 'p0', q: R`<p>$\Var X=4$, $\Var Y=9$, $\Cov(X,Y)=3$. Hva er $\Var(X-Y)$?</p>`, ans: [{ l: 'Varians', v: 7 }], hint: R`$\Var X+\Var Y-2\Cov(X,Y)$.`, errs: [{ v: 13, m: R`Kovariansleddet mangler.` }, { v: 19, m: R`Fortegnet på kovariansleddet er minus for en differanse.` }], sol: R`<p>$4+9-6=7$.</p>` }] });
add('m03', '1', { c: [
  { id: 'p1', q: R`<p>Hvorfor er treningsfeilen et optimistisk estimat av testfeilen?</p>`, opts: [R`Fordi testdata har mer støy`, R`Fordi de samme dataene brukes både til å tilpasse og evaluere, så modellen har tilpasset seg støyen`, R`Fordi treningsfeilen har feil skala`, R`Den er ikke optimistisk`], a: 1, sol: R`<p>Tilpasningen trekker $\hat y_i$ mot $y_i$, også mot støyen. Nye data har annen støy.</p>` }] });
add('m03', 'hva-estimeres', { c: [
  { id: 'p2', q: R`<p>Hva estimerer $K$-fold kryssvalidering best?</p>`, opts: [R`$\mathrm{Err}_{\mathcal T}$, feilen for akkurat vårt treningssett`, R`Forventet testfeil $\mathrm{Err}=\E\,\mathrm{Err}_{\mathcal T}$`, R`Treningsfeilen`, R`$\sigma^2$`], a: 1, sol: R`<p>ESL 7.12 viser at CV estimerer den forventede feilen godt, men følger ikke $\mathrm{Err}_{\mathcal T}$ for det konkrete treningssettet.</p>` }] });
add('m03', '2', { c: [
  { id: 'p3', q: R`<p>En lineær modell med $d=5$ parametre, $\sigma^2=4$ og $N=100$. Hva er forventet optimisme $\omega=\frac2N\sum_i\Cov(\hat y_i,y_i)$?</p>`, ans: [{ l: R`$\omega$`, v: 0.4 }], hint: R`For lineære modeller er $\sum\Cov(\hat y_i,y_i)=d\sigma^2$.`, errs: [{ v: 0.2, m: R`Husk faktoren 2 i $\frac2N$.` }], sol: R`<p>$\frac{2\cdot5\cdot4}{100}=0{,}4$.</p>` }] });
add('m03', '3', { c: [
  { id: 'p4', q: R`<p>$\overline{\mathrm{err}}=3{,}2$, $d=5$, $\hat\sigma^2=4$, $N=100$. Regn ut $C_p=\overline{\mathrm{err}}+2\frac dN\hat\sigma^2$.</p>`, ans: [{ l: R`$C_p$`, v: 3.6 }], hint: R`$3{,}2+2\cdot0{,}05\cdot4$.`, sol: R`<p>$3{,}2+0{,}4=3{,}6$.</p>` }], p: ['g-cp', 'g-bic'] });
add('m03', '4', { c: [
  { id: 'p5', q: R`<p>For en lineær glatter er LOOCV $=\frac1N\sum\big(\frac{y_i-\hat y_i}{1-h_{ii}}\big)^2$. Residualer $(1;\ -0{,}5;\ 0{,}2)$ og $h_{ii}=(0{,}5;\ 0{,}2;\ 0{,}6)$. Regn ut LOOCV.</p>`, ans: [{ l: 'LOOCV', v: 1.546875 }], hint: R`$\frac{1}{0{,}5}=2$, $\frac{-0{,}5}{0{,}8}=-0{,}625$, $\frac{0{,}2}{0{,}4}=0{,}5$.`, errs: [{ v: (1 + 0.25 + 0.04) / 3, m: R`Det er treningsfeilen. Del hver residual på $1-h_{ii}$ først.` }], sol: R`<p>$\frac{4+0{,}391+0{,}25}{3}=1{,}547$.</p>` }], p: ['g-loocv'] });
add('m03', 'kfold', { c: [
  { id: 'p6', q: R`<p>Du velger de 20 variablene som korrelerer mest med $y$ blant 5000, og kjører <i>deretter</i> 10-fold CV på modellen med disse 20. Hva er galt?</p>`, opts: [R`Ingenting`, R`Seleksjonen brukte alle data, også valideringsfoldene, så CV-feilen blir for optimistisk`, R`10 fold er for mange`, R`Man skal bruke LOOCV`], a: 1, sol: R`<p>Variabelseleksjonen må gjøres på nytt inne i hver fold. Ellers har valideringsdataene allerede påvirket modellen (ESL 7.10.2).</p>` }], lab: 'cvpoly' });
add('m03', '6', { c: [
  { id: 'p7', q: R`<p>Treningsfeil $0{,}10$ og leave-one-out-bootstrap-feil $\widehat{\mathrm{Err}}^{(1)}=0{,}30$. Regn ut .632-estimatet.</p>`, ans: [{ l: R`$\widehat{\mathrm{Err}}^{(.632)}$`, v: 0.2264 }], hint: R`$0{,}368\cdot\overline{\mathrm{err}}+0{,}632\cdot\widehat{\mathrm{Err}}^{(1)}$.`, errs: [{ v: 0.368 * 0.3 + 0.632 * 0.1, m: R`Vektene er byttet om: bootstrap-feilen skal ha vekten $0{,}632$.` }], sol: R`<p>$0{,}0368+0{,}1896=0{,}226$.</p>` }], p: ['g-boot'] });
add('m03', '5', { c: [
  { id: 'p8', q: R`<p>Estimer $\theta=2$ med $c\bar X$ der $\Var\bar X=1$ og $c=0{,}8$. Hva er MSE?</p>`, ans: [{ l: 'MSE', v: 0.8 }], hint: R`Bias $=(c-1)\theta=-0{,}4$; varians $=c^2\cdot1$.`, errs: [{ v: 0.64, m: R`Du har bare tatt med variansen. Legg til bias$^2=0{,}16$.` }], sol: R`<p>$0{,}16+0{,}64=0{,}8\lt1$: litt krymping slår det forventningsrette estimatet her.</p>` }] });
add('m03', 'rl-oversikt', { c: [
  { id: 'p9', q: R`<p>Hvilken metode kan sette koeffisienter <i>eksakt</i> lik null?</p>`, opts: [R`Ridge`, R`Lasso`, R`Begge`, R`Ingen av dem`], a: 1, sol: R`<p>Lasso, på grunn av hjørnene i $L_1$-ballen. Ridge krymper, men aldri helt til null (for $\lambda\lt\infty$).</p>` }] });
add('m03', 'm4-0', { c: [
  { id: 'q1', q: R`<p>Finn den største egenverdien til $\begin{pmatrix}2&1\\1&2\end{pmatrix}$.</p>`, ans: [{ l: R`$d_1^2$`, v: 3 }], hint: R`$\det(A-\lambda I)=(2-\lambda)^2-1=0$.`, sol: R`<p>$\lambda=2\pm1$, altså 3 og 1, med egenvektorer $(1,1)/\sqrt2$ og $(1,-1)/\sqrt2$.</p>` }] });
add('m03', 'm4-3', { c: [
  { id: 'q2', q: R`<p>Hvorfor straffes ikke skjæringsleddet i ridge og lasso?</p>`, opts: [R`Fordi det alltid er null`, R`Fordi straffen da ville avhenge av hvor origo for $y$ er plassert – å legge en konstant til $y$ skulle bare flytte $\hat\beta_0$`, R`Fordi det gjør beregningen raskere`, R`Fordi R ikke støtter det`], a: 1, sol: R`<p>Med straffet skjæringsledd ville prediksjonene endre seg på en uønsket måte når $y$ forskyves. Med sentrerte data er $\hat\beta_0=\bar y$.</p>` }] });
add('m03', 'ridge-regnet', { c: [
  { id: 'q3', q: R`<p>Med ortonormale kolonner ($\bX^T\bX=\bI$) er $\hat\beta^{\text{ridge}}=\hat\beta^{\text{OLS}}/(1+\lambda)$. Hva er ridge-estimatet når $\hat\beta^{\text{OLS}}_j=3$ og $\lambda=0{,}5$?</p>`, ans: [{ l: R`$\hat\beta_j^{\text{ridge}}$`, v: 2 }], hint: R`$3/1{,}5$.`, errs: [{ v: 2.5, m: R`Det er myk terskling (lasso), ikke ridge. Ridge skalerer.` }], sol: R`<p>$3/1{,}5=2$.</p>` }], p: ['g-ridge2'] });
add('m03', 'm4-1', { c: [
  { id: 'q4', q: R`<p>$\bX^T\bX=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ og $\bX^T\by=(3,3)^T$. Finn ridge-estimatet med $\lambda=1$ (begge koeffisientene er like).</p>`, ans: [{ l: R`$\hat\beta_1=\hat\beta_2$`, v: 0.75 }], hint: R`Løs $\begin{pmatrix}3&1\\1&3\end{pmatrix}\beta=\begin{pmatrix}3\\3\end{pmatrix}$.`, errs: [{ v: 1, m: R`Det er minste kvadraters løsning ($\lambda=0$).` }], sol: R`<p>$3b+b=3$, så $b=0{,}75$ (mot $1$ for minste kvadrater).</p>` }] });
add('m03', 'm4-2', { c: [
  { id: 'q5', q: R`<p>Ridge krymper komponenten langs egenvektor $j$ med faktoren $\frac{d_j^2}{d_j^2+\lambda}$. Med $d_1^2=3$, $d_2^2=1$ og $\lambda=1$: finn begge faktorene.</p>`, ans: [{ l: 'Faktor 1', v: 0.75 }, { l: 'Faktor 2', v: 0.5 }], hint: R`$\frac{3}{4}$ og $\frac12$.`, sol: R`<p>$0{,}75$ og $0{,}5$: retningen med minst variasjon i $\bX$ krympes mest.</p>` }] });
add('m03', 'ridge-df', { c: [
  { id: 'q6', q: R`<p>Med $d^2=(3,1)$ og $\lambda=1$: hva er $\mathrm{df}(\lambda)=\sum_j\frac{d_j^2}{d_j^2+\lambda}$?</p>`, ans: [{ l: 'df', v: 1.25 }], hint: R`Summen av krympefaktorene.`, sol: R`<p>$0{,}75+0{,}5=1{,}25$.</p>` }], p: ['g-ridgedf'] });
add('m03', 'ridge-velg', { c: [
  { id: 'q7', q: R`<p>RSS $=20$, $N=50$ og $\mathrm{df}(\lambda)=5$. Regn ut $\mathrm{GCV}=\frac{\mathrm{RSS}/N}{(1-\mathrm{df}/N)^2}$.</p>`, ans: [{ l: 'GCV', v: 0.4 / 0.81 }], hint: R`$\frac{0{,}4}{0{,}9^2}$.`, errs: [{ v: 0.4 / 0.9, m: R`Nevneren skal kvadreres.` }], sol: R`<p>$0{,}4/0{,}81=0{,}494$.</p>` }], p: ['g-gcv'] });
add('m03', 'lasso-ortogonal', { c: [
  { id: 'q8', q: R`<p>Kriteriet $\frac12\|\by-\bX\beta\|^2+\lambda\|\beta\|_1$ med $\bX^T\bX=\bI$ gir $\hat\beta_j=\mathrm{sign}(\hat\beta_j^{\text{OLS}})(|\hat\beta_j^{\text{OLS}}|-\lambda)_+$. Med $\lambda=0{,}5$: finn lasso-estimatene for $\hat\beta^{\text{OLS}}=(1{,}3;\ -0{,}3;\ -0{,}9)$.</p>`, ans: [{ l: R`$\hat\beta_1$`, v: 0.8 }, { l: R`$\hat\beta_2$`, v: 0 }, { l: R`$\hat\beta_3$`, v: -0.4 }], hint: R`Trekk $\lambda$ fra absoluttverdien, sett til null hvis negativ, behold fortegnet.`, errs: [{ v: -0.8, k: 1, m: R`Når $|\hat\beta^{\text{OLS}}|\lt\lambda$ blir estimatet null, ikke negativt.` }], sol: R`<p>$(0{,}8;\ 0;\ -0{,}4)$.</p>` }], lab: 'geometri', p: ['g-soft'] });
add('m03', 'm4-4', { c: [
  { id: 'q9', q: R`<p>For én standardisert kovariat og kriteriet $\frac12\|\by-\mathbf x\beta\|^2+\lambda|\beta|$ med $\mathbf x^T\mathbf x=1$: når er $\hat\beta=0$?</p>`, opts: [R`Når $\mathbf x^T\by=0$`, R`Når $|\mathbf x^T\by|\le\lambda$`, R`Når $\lambda=0$`, R`Aldri`], a: 1, sol: R`<p>Subderiverten av $|\beta|$ i 0 er intervallet $[-1,1]$, så $0\in-\mathbf x^T\by+\lambda[-1,1]$ akkurat når $|\mathbf x^T\by|\le\lambda$.</p>` }] });
add('m03', 'lasso-cd', { c: [
  { id: 'q10', q: R`<p>Koordinatvis oppdatering for kriteriet $\frac12\|\by-\bX\beta\|^2+\lambda\|\beta\|_1$: $\hat\beta_j=\frac{S(\mathbf x_j^T\mathbf r_j,\lambda)}{\mathbf x_j^T\mathbf x_j}$ der $\mathbf r_j$ er partiell residual. Med $\mathbf x_j^T\mathbf r_j=2{,}5$, $\mathbf x_j^T\mathbf x_j=2$ og $\lambda=1$: finn $\hat\beta_j$.</p>`, ans: [{ l: R`$\hat\beta_j$`, v: 0.75 }], hint: R`$S(2{,}5;\,1)=1{,}5$.`, errs: [{ v: 1.25, m: R`Det er minste kvadraters oppdatering uten terskling.` }, { v: 1.5, m: R`Husk å dele på $\mathbf x_j^T\mathbf x_j=2$.` }], sol: R`<p>$1{,}5/2=0{,}75$.</p>` }] });
add('m03', 'lasso-sti', { c: [
  { id: 'q11', q: R`<p>Standardiserte kovariater har $\bX^T\by=(4;\ -6;\ 2)$ og kriteriet er $\frac12\|\by-\bX\beta\|^2+\lambda\|\beta\|_1$. For hvilken $\lambda$ kommer den første variabelen inn i modellen, og hvilken er det?</p>`, ans: [{ l: R`$\lambda_{\max}$`, v: 6 }, { l: 'Variabel nr.', v: 2, tol: 0 }], hint: R`$\lambda_{\max}=\max_j|\mathbf x_j^T\by|$.`, sol: R`<p>$\lambda_{\max}=6$, variabel 2 (med negativt fortegn).</p>` }], lab: 'rlsti', p: ['g-lmax'] });
add('m03', 'pcr-utledning', { c: [
  { id: 'q12', q: R`<p>Egenverdiene til $\bX^T\bX$ (sentrert) er $3$ og $1$. Hvor stor andel av variasjonen i $\bX$ forklarer første hovedkomponent?</p>`, ans: [{ l: 'Andel', v: 0.75 }], hint: R`$d_1^2/(d_1^2+d_2^2)$.`, sol: R`<p>$3/4=0{,}75$.</p>` }] });
add('m03', 'm4-5', { c: [
  { id: 'q13', q: R`<p>Første egenvektor er $v_1=(1,1)/\sqrt2$. Hva er skåren $z_1=x^Tv_1$ for det sentrerte punktet $x=(2,0)$?</p>`, ans: [{ l: R`$z_1$`, v: Math.SQRT2 }], hint: R`$(2\cdot1+0\cdot1)/\sqrt2$.`, sol: R`<p>$2/\sqrt2=\sqrt2=1{,}414$.</p>` }] });
add('m03', 'pcr-regnet', { c: [
  { id: 'q14', q: R`<p>Skårene på første hovedkomponent er $z=(1,-1,2,-2)$ og sentrert $y=(2,-1,3,-4)$. Hva er PCR-koeffisienten $\hat\theta_1=\frac{z^Ty}{z^Tz}$?</p>`, ans: [{ l: R`$\hat\theta_1$`, v: 1.7 }], hint: R`$z^Ty=2+1+6+8$.`, errs: [{ v: 17, m: R`Husk å dele på $z^Tz=10$.` }], sol: R`<p>$17/10=1{,}7$. Fordi hovedkomponentene er ortogonale, kan hver $\hat\theta_m$ regnes ut for seg.</p>` }], lab: 'pcr', p: ['g-pcr'] });
add('m03', 'pcr-velg', { c: [
  { id: 'q15', q: R`<p>Hva er forskjellen på hvordan ridge og PCR behandler retninger med liten variasjon i $\bX$?</p>`, opts: [R`Begge fjerner dem helt`, R`Ridge krymper dem gradvis; PCR beholder de $M$ første helt og kaster resten`, R`PCR krymper gradvis; ridge kaster dem`, R`Ingen av dem påvirker slike retninger`], a: 1, sol: R`<p>Ridge: faktor $\frac{d_j^2}{d_j^2+\lambda}$, glatt. PCR: faktor 1 for $j\le M$ og 0 ellers – en «hard» versjon.</p>` }] });
add('m03', 'lambda-cv', { c: [
  { id: 'q16', q: R`<p>10-fold CV gir: $\lambda=0{,}01$: 5,2; $\lambda=0{,}1$: 4,9 (SE 0,2); $\lambda=1$: 5,0; $\lambda=10$: 6,1. Hvilken $\lambda$ velger én-SE-regelen?</p>`, ans: [{ l: R`$\lambda$`, v: 1 }], hint: R`Grensen er $4{,}9+0{,}2=5{,}1$. Velg den <i>største</i> $\lambda$ med CV-feil under grensen.`, errs: [{ v: 0.1, m: R`Det er $\lambda$ med minst CV-feil. Én-SE-regelen velger den enkleste modellen innenfor ett standardavvik.` }], sol: R`<p>$\lambda=1$ har $5{,}0\le5{,}1$; $\lambda=10$ har $6{,}1$. Altså $\lambda=1$.</p>` }] });
add('m03', 'glmnet', { c: [
  { id: 'q17', q: R`<p><code>glmnet</code> minimerer $\frac1{2N}\mathrm{RSS}+\lambda_g\|\beta\|_1$. Hvilken $\lambda_g$ tilsvarer $\lambda=5$ i kriteriet $\frac12\mathrm{RSS}+\lambda\|\beta\|_1$ når $N=100$?</p>`, ans: [{ l: R`$\lambda_g$`, v: 0.05 }], hint: R`Gang glmnet-kriteriet med $N$.`, sol: R`<p>$N\cdot(\frac1{2N}\mathrm{RSS}+\lambda_g\|\beta\|_1)=\frac12\mathrm{RSS}+N\lambda_g\|\beta\|_1$, så $\lambda_g=\lambda/N=0{,}05$.</p>` }] });
add('m03', 'sammenligning', { c: [
  { id: 'q18', q: R`<p>Sann modell: mange variabler med små, omtrent like effekter. Hvilken metode forventer du gjør det best?</p>`, opts: [R`Lasso`, R`Ridge`, R`Beste delmengde`, R`Minste kvadrater uten straff, alltid`], a: 1, sol: R`<p>Ridge krymper alle jevnt og passer når signalet er spredt. Lasso passer best når få variabler har store effekter.</p>` }] });
add('m03', 'm4-7', { c: [
  { id: 'q19', q: R`<p>Hvorfor må kovariatene standardiseres før ridge og lasso?</p>`, opts: [R`For at $\bX^T\bX$ skal være inverterbar`, R`Fordi straffen avhenger av skalaen til $\beta_j$, som igjen avhenger av enhetene til $X_j$`, R`For at $y$ skal være normalfordelt`, R`Det trengs ikke`], a: 1, sol: R`<p>Måles $X_j$ i meter i stedet for kilometer, blir $\beta_j$ 1000 ganger mindre og straffes nesten ikke. Standardisering gir alle like vilkår.</p>` }] });
add('m03', 'eksamen-rl', { c: [
  { id: 'q20', q: R`<p>$\bX^T\bX=\begin{pmatrix}4&0\\0&1\end{pmatrix}$ og $\bX^T\by=(8,2)^T$. Finn ridge-estimatet med $\lambda=1$.</p>`, ans: [{ l: R`$\hat\beta_1$`, v: 1.6 }, { l: R`$\hat\beta_2$`, v: 1 }], hint: R`Diagonal matrise: $\hat\beta_j=\frac{(\bX^T\by)_j}{(\bX^T\bX)_{jj}+\lambda}$.`, errs: [{ v: 2, k: 0, m: R`Det er minste kvadraters estimat. Legg $\lambda$ til diagonalen.` }], sol: R`<p>$\hat\beta_1=8/5=1{,}6$ og $\hat\beta_2=2/2=1$ (OLS: 2 og 2). Koeffisienten med lite informasjon i $\bX$ krympes mest relativt.</p>` }] });
})();
