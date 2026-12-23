/* Grundig gjennomgang, modul 6 (id m07): kjerneglatting og lokal regresjon, ESL 6.1–6.3.
   Talleksemplene er kontrollert i Python. Data i eksemplene: x = 1,…,5 og y = (2, 4, 3, 6, 5). */
(function () {
const R = String.raw;
window.STK.deep.m07 = {
intro: R`Kjerneglatting er «lokale gjennomsnitt gjort ordentlig». Vi bygger opp fra $k$-nærmeste naboer til Nadaraya–Watson og lokal lineær regresjon, og regner alle vektene for hånd på det samme lille datasettet: $x=1,2,3,4,5$ og $y=(2,4,3,6,5)$. Underveis ser du hvorfor lokal lineær regresjon fjerner kantbias, og hvordan båndbredden styrer bias og varians.`,
sections: [
{ key: 'knn-til-kjerne', title: 'Fra $k$-NN til kjerner: hvorfor vekter?', html: R`
<p>$k$-NN-glatteren er $\hat f(x_0)=\mathrm{Ave}(y_i\mid x_i\in N_k(x_0))$. Den er naturlig, men <b>diskontinuerlig</b>: når $x_0$ flyttes litt, kan ett punkt bytte ut et annet i nabolaget, og $\hat f$ hopper. Alle naboene får dessuten lik vekt, enten de ligger helt inntil eller i kanten.</p>
<p>Løsning: gi punktene vekter som avtar jevnt med avstanden,
$$K_\lambda(x_0,x)=D\Big(\frac{|x-x_0|}{\lambda}\Big),$$
der $\lambda$ er <b>båndbredden</b> (vindusbredden). Vanlige valg av $D$:</p>
<table><thead><tr><th>Kjerne</th><th>$D(t)$</th><th>Støtte</th></tr></thead><tbody>
<tr><td>Epanechnikov</td><td>$\frac34(1-t^2)$</td><td>$|t|\le1$</td></tr>
<tr><td>Tricube</td><td>$(1-|t|^3)^3$</td><td>$|t|\le1$</td></tr>
<tr><td>Gaussisk</td><td>$\phi(t)$</td><td>hele $\mathbb R$</td></tr></tbody></table>
<p>Tricube er flatere på toppen og har to kontinuerlige deriverte i kanten, så den gir glattere kurver enn Epanechnikov.</p>
<div data-ov="k1"></div><div data-ov="k2"></div>`,
checks: [
{ id: 'k1', q: R`<p>Med dataene $x=1,\dots,5$, $y=(2,4,3,6,5)$: hva er 3-NN-estimatet i $x_0=2{,}6$?</p>`, ans: [{ l: R`$\hat f(2{,}6)$`, v: 13 / 3 }], hint: R`Avstandene er $1{,}6;\ 0{,}6;\ 0{,}4;\ 1{,}4;\ 2{,}4$. Velg de tre minste.`, errs: [{ v: 3.5, m: R`Du har bare tatt med de to nærmeste. $k=3$ betyr tre naboer: $x=3$, $2$ og $4$.` }],
  sol: R`<p>De tre nærmeste er $x=3$ ($0{,}4$), $x=2$ ($0{,}6$) og $x=4$ ($1{,}4$). $\hat f=\frac{3+4+6}3=4{,}333$.</p>` },
{ id: 'k2', q: R`<p>Hva er tricube-vekten $D(t)$ for $t=0{,}5$?</p>`, ans: [{ l: R`$D(0{,}5)$`, v: 0.669921875 }], hint: R`$(1-0{,}5^3)^3=0{,}875^3$.`, sol: R`<p>$0{,}875^3=0{,}670$.</p>` }] },

{ key: 'nw', title: 'Nadaraya–Watson regnet ut steg for steg', html: R`
<p>Nadaraya–Watson-estimatoren er det <b>vektede gjennomsnittet</b>
$$\hat f(x_0)=\frac{\sum_{i=1}^NK_\lambda(x_0,x_i)\,y_i}{\sum_{i=1}^NK_\lambda(x_0,x_i)}.$$
Den er løsningen av $\min_\theta\sum_iK_\lambda(x_0,x_i)(y_i-\theta)^2$: vektet minste kvadrater med bare et konstantledd.</p>
<div class="deriv"><p><b>Eksempel:</b> Epanechnikov, $\lambda=2$, $x_0=3$.</p>
<p><b>Steg 1 – skalerte avstander:</b> $t_i=|x_i-3|/2=(1;\ 0{,}5;\ 0;\ 0{,}5;\ 1)$.</p>
<p><b>Steg 2 – vekter:</b> $D(t)=\frac34(1-t^2)$ gir $(0;\ 0{,}5625;\ 0{,}75;\ 0{,}5625;\ 0)$. Punktene i $x=1$ og $5$ ligger akkurat på kanten og får vekt 0.</p>
<p><b>Steg 3 – vektet snitt:</b> $\hat f(3)=\frac{0{,}5625\cdot4+0{,}75\cdot3+0{,}5625\cdot6}{0{,}5625+0{,}75+0{,}5625}=\frac{7{,}875}{1{,}875}=4{,}2$.</p></div>
<p><b>Lineær glatter:</b> $\hat f(x_0)=\sum_il_i(x_0)y_i$ med $l_i(x_0)=K_\lambda(x_0,x_i)/\sum_jK_\lambda(x_0,x_j)$. Her er $l=(0;\ 0{,}3;\ 0{,}4;\ 0{,}3;\ 0)$, som summerer til 1. Akkurat som splines kan vi skrive $\hat{\mathbf f}=\mathbf S_\lambda\by$ og bruke $\tr(\mathbf S_\lambda)$ som frihetsgrader.</p>
<div data-ov="nw1"></div><div data-ov="nw2"></div><div data-prob="g-nw"></div>`,
checks: [
{ id: 'nw1', q: R`<p>Samme data, Epanechnikov med $\lambda=2$. Regn ut $\hat f(4)$.</p>`, ans: [{ l: R`$\hat f(4)$`, v: 4.8 }], hint: R`Vektene på $x=3,4,5$ er $0{,}5625;\ 0{,}75;\ 0{,}5625$.`, errs: [{ v: 14 / 3, m: R`Du har tatt et vanlig gjennomsnitt av $y$ for $x=3,4,5$. Midtpunktet skal veie mer.` }],
  sol: R`<p>$\frac{0{,}5625\cdot3+0{,}75\cdot6+0{,}5625\cdot5}{1{,}875}=\frac{9}{1{,}875}=4{,}8$.</p>` },
{ id: 'nw2', q: R`<p>Hva skjer med Nadaraya–Watson når $\lambda\to\infty$ (Epanechnikov)?</p>`, opts: [R`$\hat f(x_0)$ interpolerer dataene`, R`Alle vekter blir like, og $\hat f(x_0)\to\bar y$`, R`$\hat f(x_0)\to0$`, R`$\hat f$ blir minste kvadraters linje`], a: 1,
  why: [R`Det skjer når $\lambda\to0$.`, null, R`Vektene normaliseres, så nivået forsvinner ikke.`, R`Det er grensen for <i>lokal lineær</i> regresjon, ikke Nadaraya–Watson.`],
  sol: R`<p>Med stort vindu er $D(t)\approx\frac34$ for alle punkter, så $\hat f$ blir det globale gjennomsnittet. (Lokal lineær regresjon går i stedet mot minste kvadraters linje.)</p>` }] },

{ key: 'baandbredde', title: 'Båndbredden: bias–varians regnet for hånd', html: R`
<p>Siden $\hat f(x_0)=\sum_il_iy_i$ med uavhengige $y_i$ og varians $\sigma^2$:
$$\Var\hat f(x_0)=\sigma^2\sum_il_i(x_0)^2=\sigma^2\frac{\sum_iK_i^2}{(\sum_iK_i)^2}.$$</p>
<div class="deriv"><p><b>$\lambda=2$, $x_0=3$:</b> $\sum K_i^2=2\cdot0{,}316+0{,}5625=1{,}195$ og $(\sum K_i)^2=3{,}516$, så $\Var=0{,}34\,\sigma^2$.</p>
<p><b>$\lambda=3$, $x_0=3$:</b> vektene blir $(0{,}417;\ 0{,}667;\ 0{,}75;\ 0{,}667;\ 0{,}417)$, $\hat f(3)=4{,}057$ og $\Var=0{,}211\,\sigma^2$.</p></div>
<p>Større vindu tar med flere punkter og reduserer variansen, men punktene lenger unna har en annen $f(x_i)$, så biasen øker. Med $k$-NN-båndbredde ($\lambda$ = avstand til $k$-te nabo) er variansen tilnærmet konstant, mens biasen varierer med tettheten av data; med fast $\lambda$ er det omvendt.</p>
<p>Prøv selv: dra i båndbredden og se kurven gå fra hakkete til flat.</p>
<div data-lab="kjerne"></div><div data-ov="bw1"></div>`,
checks: [
{ id: 'bw1', q: R`<p>Med $\lambda=2$ og $x_0=3$ er $l=(0;\ 0{,}3;\ 0{,}4;\ 0{,}3;\ 0)$. Hva er $\Var\hat f(3)/\sigma^2$?</p>`, ans: [{ l: R`$\sum l_i^2$`, v: 0.34 }], hint: R`Kvadrer og summer vektene $l_i$.`, errs: [{ v: 1, m: R`$\sum l_i=1$, men variansen avhenger av $\sum l_i^2$.` }], sol: R`<p>$0{,}09+0{,}16+0{,}09=0{,}34$.</p>` }] },

{ key: 'kantbias', title: 'Kantbias: hvorfor Nadaraya–Watson bommer ved endene', html: R`
<p>Ved kanten ligger alle naboene på <i>én</i> side av $x_0$. Hvis $f$ stiger, er alle naboene høyere enn $f(x_0)$ – det vektede gjennomsnittet blir systematisk for høyt.</p>
<div class="deriv"><p><b>Eksempel med kjent sannhet:</b> la $y_i=f(x_i)=1+x_i$ uten støy, $\lambda=2$, $x_0=1$.</p>
<p>Vektene er $0{,}75$ på $x=1$ og $0{,}5625$ på $x=2$ (resten er 0).</p>
<p>$\hat f(1)=\frac{0{,}75\cdot2+0{,}5625\cdot3}{1{,}3125}=2{,}429$, mens $f(1)=2$. Biasen er $0{,}43$ <i>selv uten støy</i>.</p>
<p>I det indre, f.eks. $x_0=3$, er vektene symmetriske og $\hat f(3)=\frac{0{,}5625\cdot3+0{,}75\cdot4+0{,}5625\cdot5}{1{,}875}=4=f(3)$: lineær trend gir ingen bias der.</p></div>
<div data-ov="kb1"></div>`,
checks: [
{ id: 'kb1', q: R`<p>Med de opprinnelige dataene $y=(2,4,3,6,5)$, $\lambda=2$: hva er Nadaraya–Watson i $x_0=5$?</p>`, ans: [{ l: R`$\hat f(5)$`, v: 38 / 7 }], hint: R`Bare $x=4$ og $x=5$ får positiv vekt: $0{,}5625$ og $0{,}75$.`, sol: R`<p>$\frac{0{,}5625\cdot6+0{,}75\cdot5}{1{,}3125}=\frac{7{,}125}{1{,}3125}=5{,}429$.</p>` }] },

{ key: 'lokal-lineaer', title: 'Lokal lineær regresjon: utledning og ekvivalent kjerne', html: R`
<p>Tilpass en <b>rett linje</b> lokalt i stedet for en konstant:
$$\min_{\alpha(x_0),\beta(x_0)}\sum_{i=1}^NK_\lambda(x_0,x_i)\big[y_i-\alpha(x_0)-\beta(x_0)x_i\big]^2,\qquad\hat f(x_0)=\hat\alpha(x_0)+\hat\beta(x_0)x_0.$$</p>
<div class="deriv"><p><b>Matriseform.</b> La $b(x)^T=(1,x)$, $\mathbf B$ være $N\times2$ med rader $b(x_i)^T$ og $\mathbf W(x_0)=\mathrm{diag}(K_\lambda(x_0,x_i))$. Vektet minste kvadrater gir
$$\hat f(x_0)=b(x_0)^T(\mathbf B^T\mathbf W\mathbf B)^{-1}\mathbf B^T\mathbf W\by=\sum_il_i(x_0)y_i.$$
Vektene $l_i(x_0)$ kalles den <b>ekvivalente kjernen</b>.</p>
<p><b>Nøkkelegenskap:</b> $\sum_il_i(x_0)=1$ og $\sum_il_i(x_0)x_i=x_0$. (Fordi metoden reproduserer en linje eksakt: setter vi $y_i=a+bx_i$ får vi $\hat f(x_0)=a+bx_0$.)</p>
<p><b>Konsekvens:</b> Taylor-utvid $f(x_i)=f(x_0)+f'(x_0)(x_i-x_0)+\frac12f''(x_0)(x_i-x_0)^2+\dots$. Da er
$$\E\hat f(x_0)-f(x_0)=f'(x_0)\underbrace{\sum_il_i(x_i-x_0)}_{=0}+\tfrac12f''(x_0)\sum_il_i(x_i-x_0)^2+\dots$$
Førsteordens bias forsvinner – også ved kanten. Bare krumning gir bias.</p></div>
<div class="deriv"><p><b>Eksempel ved kanten:</b> $x_0=1$, $\lambda=2$. Bare $x=1$ og $x=2$ har vekt, og en linje gjennom to punkter treffer begge eksakt: $l=(1;\ 0;\ 0;\ 0;\ 0)$ og $\hat f(1)=y_1=2$. Med sannheten $f=1+x$ gir dette $2$ – ingen bias, mot $2{,}429$ for Nadaraya–Watson.</p>
<p><b>I det indre</b> ($x_0=3$) blir vektene $l=(0;\ 0{,}3;\ 0{,}4;\ 0{,}3;\ 0)$ – de samme som Nadaraya–Watson, fordi kjernen er symmetrisk og $\bar x_w=x_0$.</p></div>
<p>Den ekvivalente kjernen kan få <b>negative</b> vekter ved kanten – det er slik den «ekstrapolerer» trenden.</p>
<div data-ov="ll1"></div><div data-ov="ll2"></div>`,
checks: [
{ id: 'll1', q: R`<p>Lokal lineær regresjon, $\lambda=2$, $x_0=5$ med $y=(2,4,3,6,5)$. Hva blir $\hat f(5)$?</p>`, ans: [{ l: R`$\hat f(5)$`, v: 5 }], hint: R`Bare $x=4$ og $x=5$ har positiv vekt. Hva gjør en rett linje gjennom to punkter?`, errs: [{ v: 38 / 7, m: R`Det er Nadaraya–Watson-svaret. Lokal lineær tilpasser en linje gjennom de to punktene.` }],
  sol: R`<p>Linjen går gjennom $(4,6)$ og $(5,5)$, så $\hat f(5)=5$. Den ekvivalente kjernen er $l=(0,0,0,0,1)$.</p>` },
{ id: 'll2', q: R`<p>Hvilken egenskap ved de ekvivalente vektene gir at lokal lineær regresjon ikke har førsteordens bias?</p>`, opts: [R`$l_i\ge0$ for alle $i$`, R`$\sum_il_i(x_0)(x_i-x_0)=0$`, R`$\sum_il_i^2=1$`, R`$l_i$ er symmetriske rundt $x_0$`], a: 1,
  why: [R`Vektene kan faktisk bli negative ved kanten.`, null, R`Det gjelder ikke; $\sum l_i^2$ er variansfaktoren.`, R`Symmetri hjelper i det indre, men egenskapen holder også ved kanten der vektene ikke er symmetriske.`],
  sol: R`<p>$\sum l_i=1$ og $\sum l_ix_i=x_0$ gir $\sum l_i(x_i-x_0)=0$, slik at leddet med $f'(x_0)$ i Taylor-utviklingen forsvinner.</p>` }] },

{ key: 'lokal-poly', title: 'Lokal polynomregresjon: når lønner kvadratisk seg?', html: R`
<p>Med lokal polynom av grad $d$ er biasen bare avhengig av deriverte av orden $d+1$ og høyere. Lokal <b>kvadratisk</b> fjerner altså også biasen fra krumning: lokal lineær «flater ut» topper og daler, lokal kvadratisk gjør det ikke.</p>
<div class="deriv"><p><b>Eksempel:</b> $\lambda=3$, $x_0=3$, Epanechnikov. Lokal kvadratisk gir ekvivalent kjerne
$l=(-0{,}079;\ 0{,}317;\ 0{,}524;\ 0{,}317;\ -0{,}079)$ og $\hat f(3)=4{,}190$.</p>
<p>Variansfaktoren $\sum l_i^2=0{,}49$ er over dobbelt så stor enn for lokal lineær med samme vindu ($0{,}21$). Negative vekter ytterst er prisen for å fange krumning.</p></div>
<p><b>Tommelfingerregler (ESL 6.1.2):</b></p>
<ul><li>Lokal lineær: fjerner kantbias til en liten varianskostnad. Standardvalget.</li>
<li>Lokal kvadratisk: hjelper på krumning i det indre, men øker variansen, særlig ved kantene.</li>
<li>Odde grader (1, 3) er generelt å foretrekke framfor like.</li></ul>
<div data-ov="lp1"></div>`,
checks: [
{ id: 'lp1', q: R`<p>Regn ut variansfaktoren $\sum_il_i^2$ for den lokalt kvadratiske kjernen $l=(-0{,}079;\ 0{,}317;\ 0{,}524;\ 0{,}317;\ -0{,}079)$.</p>`, ans: [{ l: R`$\sum l_i^2$`, v: 2 * 0.079 ** 2 + 2 * 0.317 ** 2 + 0.524 ** 2, tol: 0.01 }], hint: R`Husk at negative vekter også blir positive når de kvadreres.`, sol: R`<p>$2\cdot0{,}0062+2\cdot0{,}1005+0{,}2746=0{,}488$. Sammenlignet med $0{,}21$ for lokal lineær med samme vindu er det over dobbelt så stor varians.</p>` }] },

{ key: 'flere-dim', title: 'Lokal regresjon i $\mathbb R^p$ og dimensjonsforbannelsen', html: R`
<p>I $p$ dimensjoner bruker vi en radial kjerne $K_\lambda(x_0,x)=D(\|x-x_0\|/\lambda)$ og tilpasser et lokalt lineært (eller kvadratisk) polynom i alle koordinatene. Kovariatene bør <b>standardiseres</b> først, ellers dominerer variablene med stor skala avstanden.</p>
<ul><li><b>Kanteffekter blir mye verre:</b> i høye dimensjoner ligger en stor andel av punktene nær randen av dataområdet.</li>
<li><b>Dimensjonsforbannelsen</b> (modul 1): for å fange en fast andel $r$ av dataene trengs en kantlengde $r^{1/p}$, som raskt nærmer seg hele området. Lokal regresjon er derfor lite nyttig for $p$ større enn 2–3 uten struktur.</li>
<li><b>Strukturerte kjerner</b> (ESL 6.4) lar avstanden vekte koordinatene ulikt, og <b>additive modeller</b> (modul 7) glatter én variabel om gangen.</li></ul>
<div data-ov="pd1"></div>`,
checks: [
{ id: 'pd1', q: R`<p>Uniformt fordelte data i $[0,1]^p$. Hvilken kantlengde må et kubisk nabolag ha for å inneholde 10 % av dataene når $p=10$?</p>`, ans: [{ l: 'Kantlengde', v: Math.pow(0.1, 0.1) }], hint: R`$r^{1/p}$ med $r=0{,}1$.`, sol: R`<p>$0{,}1^{1/10}=0{,}794$: nabolaget må dekke nesten 80 % av hver akse. Det er ikke lenger «lokalt».</p>` }] },

{ key: 'eksamen', title: 'I R og eksamensoppskrift', html: R`
<pre><code>fit &lt;- loess(y ~ x, span = 0.3, degree = 1)    # lokal lineær, tricube, k-NN-vindu
ksmooth(x, y, kernel = "normal", bandwidth = 2)  # Nadaraya–Watson
predict(fit, newdata = data.frame(x = 3))</code></pre>
<p><b>Typiske eksamensspørsmål:</b></p>
<ol><li>Regn ut Nadaraya–Watson for et lite datasett med en gitt kjerne og $\lambda$.</li>
<li>Skriv opp kriteriet for lokal lineær regresjon og løs det med vektet minste kvadrater.</li>
<li>Forklar kantbias og hvorfor lokal lineær regresjon retter den opp.</li>
<li>Diskuter valg av $\lambda$: bias, varians og kryssvalidering (LOOCV-formelen fra modul 5 gjelder også her).</li>
<li>Forklar hvorfor metodene fungerer dårlig når $p$ er stor.</li></ol>` }
]
};
})();
