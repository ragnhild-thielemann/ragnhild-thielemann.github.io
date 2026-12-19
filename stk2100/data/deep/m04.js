(function () {
const R = String.raw;
window.STK.deep.m04 = {
intro: R`Regularisering er lettest å forstå når du ser hva som skjer med tallene. Her regner vi ridge for hånd på to korrelerte kovariater, ser det samme gjennom egenverdiene, utleder lasso-tersklingen med subderiverter, og gjør en komplett PCA og PCR på fire punkter.`,
sections: [
{ title: 'Forkunnskaper: egenverdier, ortogonale matriser og SVD', html: R`
<ul>
<li><b>Egenverdi og egenvektor:</b> $A\mathbf v=\gamma\mathbf v$ med $\mathbf v\ne\mathbf0$. For en $2\times2$-matrise løser du $\det(A-\gamma\bI)=0$, dvs. $\gamma^2-\tr(A)\gamma+\det A=0$.</li>
<li><b>Symmetriske matriser</b> har reelle egenverdier og ortogonale egenvektorer: $A=\mathbf V\Lambda\mathbf V^T$ med $\mathbf V^T\mathbf V=\bI$. Da er $A^{-1}=\mathbf V\Lambda^{-1}\mathbf V^T$ og $A+\lambda\bI=\mathbf V(\Lambda+\lambda\bI)\mathbf V^T$ – samme egenvektorer, egenverdiene flyttes med $\lambda$.</li>
<li><b>Ortogonal matrise:</b> kolonnene er ortonormale; multiplikasjon med $\mathbf V^T$ er en rotasjon (bytte av koordinatsystem) som bevarer lengder.</li>
<li><b>SVD:</b> $\bX=\mathbf U\mathbf D\mathbf V^T$. Tolkning: $\mathbf V$ gir de naturlige retningene i kovariatrommet, $d_j$ hvor mye dataene strekker seg langs dem, og $\mathbf U$ koordinatene til observasjonene langs dem. $\bX^T\bX=\mathbf V\mathbf D^2\mathbf V^T$.</li>
<li><b>Positivt definit:</b> alle egenverdier positive ⇔ $\mathbf v^TA\mathbf v>0$ for $\mathbf v\ne\mathbf0$ ⇔ inverterbar og «skålformet» kvadratisk form.</li>
</ul>
<p>Øv i <a href="#/matte/oppgaver">matteoppgavene</a> mx-la-4 til mx-la-7.</p>
` },
{ title: 'Ridge for hånd med to korrelerte kovariater', html: R`
<p>Sentrerte og standardiserte data med $\bX^T\bX=\begin{pmatrix}10&8\\8&10\end{pmatrix}$ (korrelasjon 0,8) og $\bX^T\by=\begin{pmatrix}10\\6\end{pmatrix}$.</p>
<h4>OLS ($\lambda=0$)</h4>
<p>$\det=100-64=36$; $(\bX^T\bX)^{-1}=\frac1{36}\begin{pmatrix}10&-8\\-8&10\end{pmatrix}$; $\hat\beta=\frac1{36}(100-48,\;-80+60)=(1{,}444;\;-0{,}556)$.</p>
<p>Begge kovariatene korrelerer positivt med $y$ ($\bX^T\by$ er positiv), men OLS gir $\beta_2$ <i>negativ</i>: når kovariatene er så like, «forklarer» OLS $y$ med en stor positiv og en negativ koeffisient som delvis kansellerer. Små endringer i dataene kan snu dette.</p>
<h4>Ridge med $\lambda=2$</h4>
<p>$\bX^T\bX+2\bI=\begin{pmatrix}12&8\\8&12\end{pmatrix}$, $\det=144-64=80$, $\hat\beta=\frac1{80}(120-48,\;-80+72)=(0{,}9;\;-0{,}1)$.</p>
<h4>Ridge med $\lambda=10$</h4>
<p>$\begin{pmatrix}20&8\\8&20\end{pmatrix}$, $\det=400-64=336$, $\hat\beta=\frac1{336}(200-48,\;-80+120)=(0{,}452;\;0{,}119)$.</p>
<table><thead><tr><th>$\lambda$</th><th>$\hat\beta_1$</th><th>$\hat\beta_2$</th><th>$\hat\beta_1+\hat\beta_2$</th><th>$\hat\beta_1-\hat\beta_2$</th><th>df</th></tr></thead><tbody>
<tr><td>0</td><td>1,444</td><td>−0,556</td><td>0,889</td><td>2,000</td><td>2,0</td></tr>
<tr><td>2</td><td>0,900</td><td>−0,100</td><td>0,800</td><td>1,000</td><td>1,4</td></tr>
<tr><td>10</td><td>0,452</td><td>0,119</td><td>0,571</td><td>0,333</td><td>0,8</td></tr></tbody></table>
<p>Summen (effekten i «felles» retning) krymper lite; differansen (som er dårlig bestemt) krymper mye. Neste avsnitt viser hvorfor.</p>
` },
{ title: 'Samme eksempel gjennom egenverdiene', html: R`
<p>$\bX^T\bX=\begin{pmatrix}10&8\\8&10\end{pmatrix}$ har egenverdier $18$ og $2$ med egenvektorer $\mathbf v_1=\frac1{\sqrt2}(1,1)^T$ og $\mathbf v_2=\frac1{\sqrt2}(1,-1)^T$. Altså $d_1^2=18$, $d_2^2=2$.</p>
<div class="deriv">
<p><b>Steg 1 – skriv ridge i egenbasisen.</b> $(\bX^T\bX+\lambda\bI)^{-1}=\sum_j\frac1{d_j^2+\lambda}\mathbf v_j\mathbf v_j^T$. Derfor $\hat\beta^{\rm ridge}=\sum_j\frac{\mathbf v_j^T\bX^T\by}{d_j^2+\lambda}\mathbf v_j$.</p>
<p><b>Steg 2 – projiser $\bX^T\by$.</b> $\mathbf v_1^T(10,6)^T=16/\sqrt2$ og $\mathbf v_2^T(10,6)^T=4/\sqrt2$.</p>
<p><b>Steg 3 – koeffisient langs hver retning.</b> Langs $\mathbf v_1$: $\frac{16/\sqrt2}{18+\lambda}$. Langs $\mathbf v_2$: $\frac{4/\sqrt2}{2+\lambda}$.</p>
<p><b>Steg 4 – sett sammen for $\lambda=2$.</b> $\frac{16}{20\sqrt2}\cdot\frac1{\sqrt2}(1,1)+\frac4{4\sqrt2}\cdot\frac1{\sqrt2}(1,-1)=(0{,}4;0{,}4)+(0{,}5;-0{,}5)=(0{,}9;\,-0{,}1)$ – som før.</p>
</div>
<p><b>Sammenlignet med OLS</b> krympes komponenten langs $\mathbf v_1$ med faktoren $\frac{18}{18+\lambda}$ og langs $\mathbf v_2$ med $\frac2{2+\lambda}$. For $\lambda=2$: $0{,}9$ mot $0{,}5$. Retningen med lite variasjon i dataene ($d_2^2=2$) krympes mest. Det er nettopp der OLS har størst varians: $\Var(\text{koeffisient langs }\mathbf v_j)=\sigma^2/d_j^2$.</p>
<p><b>Frihetsgrader:</b> $\mathrm{df}(\lambda)=\sum_j\frac{d_j^2}{d_j^2+\lambda}$: $\lambda=2$ gir $0{,}9+0{,}5=1{,}4$; $\lambda=10$ gir $0{,}643+0{,}167=0{,}81$.</p>
<h4>Generell bias og varians for ridge</h4>
<p>Med $\mathbf W_\lambda=(\bX^T\bX+\lambda\bI)^{-1}$: $\E\hat\beta^{\rm ridge}=\mathbf W_\lambda\bX^T\bX\beta$ (forventningsskjev mot null), og $\Var\hat\beta^{\rm ridge}=\sigma^2\mathbf W_\lambda\bX^T\bX\mathbf W_\lambda$. I egenbasisen: komponent $j$ har forventning $\frac{d_j^2}{d_j^2+\lambda}\theta_j$ og varians $\sigma^2\frac{d_j^2}{(d_j^2+\lambda)^2}$, sammenlignet med $\theta_j$ og $\sigma^2/d_j^2$ for OLS.</p>
` },
{ title: 'Hvorfor sentrere og hvorfor ikke straffe skjæringsleddet', html: R`
<div class="deriv">
<p><b>Oppsett:</b> minimer $\sum_i(y_i-\beta_0-\sum_jx_{ij}\beta_j)^2+\lambda\sum_{j\ge1}\beta_j^2$.</p>
<p><b>Steg 1 – reparametriser.</b> Skriv $\beta_0+\sum_jx_{ij}\beta_j=\beta_0^c+\sum_j(x_{ij}-\bar x_j)\beta_j$ med $\beta_0^c=\beta_0+\sum_j\bar x_j\beta_j$. Straffen er uendret (den inneholder ikke skjæringsleddet).</p>
<p><b>Steg 2 – deriver mht. $\beta_0^c$.</b> $-2\sum_i\big(y_i-\beta_0^c-\sum_j(x_{ij}-\bar x_j)\beta_j\big)=-2\big(N\bar y-N\beta_0^c-0\big)=0$, fordi de sentrerte kovariatene summerer til null. Altså $\hat\beta_0^c=\bar y$ – uavhengig av $\beta_1,\dots,\beta_p$.</p>
<p><b>Steg 3 – sett inn.</b> Problemet for de andre koeffisientene blir ridge på sentrerte data: $\min(\tilde\by-\tilde\bX\beta)^T(\tilde\by-\tilde\bX\beta)+\lambda\beta^T\beta$ med $\tilde y_i=y_i-\bar y$.</p>
</div>
<p><b>Hva om vi straffet $\beta_0$?</b> Da ville $\hat\beta_0$ blitt krympet mot 0, og prediksjonene ville endret seg på en annen måte enn ved en ren forskyvning hvis vi la en konstant til alle $y_i$ (f.eks. målte temperatur i Kelvin i stedet for Celsius). Det gir ingen mening.</p>
<p><b>Hvorfor standardisere?</b> Straffen $\lambda\beta_j^2$ avhenger av skalaen til $x_j$. Måles $x_j$ i gram i stedet for kilo, blir $\beta_j$ 1000 ganger mindre og nesten ustraffet. Standardisering (sd = 1) gjør at alle koeffisienter straffes på lik linje.</p>
` },
{ title: 'Lasso: myk terskling utledet med subderivert', html: R`
<p>I det ortonormale tilfellet ($\bX^T\bX=\bI$) skiller lasso-problemet seg i ett endimensjonalt problem per koeffisient: minimer $g(b)=(z-b)^2+\lambda|b|$, der $z=\hat\beta_j^{\rm ls}$.</p>
<div class="deriv">
<p><b>Steg 1 – $b>0$:</b> $g'(b)=-2(z-b)+\lambda=0$ ⇒ $b=z-\lambda/2$. Gyldig (positiv) bare hvis $z>\lambda/2$.</p>
<p><b>Steg 2 – $b\lt0$:</b> $g'(b)=-2(z-b)-\lambda=0$ ⇒ $b=z+\lambda/2$. Gyldig bare hvis $z\lt-\lambda/2$.</p>
<p><b>Steg 3 – $b=0$:</b> $|b|$ er ikke deriverbar i 0, men subderiverten er intervallet $[-1,1]$. Subderiverten til $g$ i 0 er $-2z+\lambda[-1,1]=[-2z-\lambda,\;-2z+\lambda]$. Null ligger i intervallet ⇔ $|z|\le\lambda/2$. Siden $g$ er konveks, er $b=0$ da minimum.</p>
<p><b>Steg 4 – samlet:</b> $\hat\beta_j^{\rm lasso}=\mathrm{sign}(z)\big(|z|-\lambda/2\big)_+$.</p>
</div>
<p><b>Intuisjon:</b> Straffen $\lambda|b|$ har konstant helning $\lambda$ uansett hvor liten $b$ er. Når koeffisienten er nær null, er gevinsten i RSS ved å gjøre den litt større (helning $2|z-b|\approx2|z|$) ikke stor nok til å betale for straffen hvis $2|z|\lt\lambda$. For ridge er helningen til $\lambda b^2$ lik $2\lambda b$, som går mot 0 nær null – så det lønner seg alltid med en liten ikke-null verdi.</p>
<h4>Lasso-sti i et eksempel</h4>
<p>OLS-estimater $z=(2{,}4;\,-0{,}9;\,0{,}3)$ i ortonormalt tilfelle:</p>
<table><thead><tr><th>$\lambda$</th><th>$\beta_1$</th><th>$\beta_2$</th><th>$\beta_3$</th><th>antall ikke-null</th></tr></thead><tbody>
<tr><td>0</td><td>2,4</td><td>−0,9</td><td>0,3</td><td>3</td></tr><tr><td>0,6</td><td>2,1</td><td>−0,6</td><td>0</td><td>2</td></tr><tr><td>1,8</td><td>1,5</td><td>0</td><td>0</td><td>1</td></tr><tr><td>4,8</td><td>0</td><td>0</td><td>0</td><td>0</td></tr></tbody></table>
<p>Variablene forsvinner én og én når $\lambda/2$ passerer $|z_j|$. Med korrelerte kovariater er stien mer komplisert, og løses numerisk (koordinatvis nedstigning i glmnet: optimer én koeffisient om gangen med myk terskling på partielle residualer).</p>
` },
{ title: 'PCA og PCR fullstendig på fire punkter', html: R`
<p>Sentrerte data: $(x_1,x_2)=(2,3),(0,1),(-2,-3),(0,-1)$ og respons $y=(5,1,-4,-2)$.</p>
<h4>1. Kovariansmatrise</h4>
<p>Med divisor $N=4$: $s_{11}=\frac{4+0+4+0}4=2$, $s_{22}=\frac{9+1+9+1}4=5$, $s_{12}=\frac{6+0+6+0}4=3$. $\bS=\begin{pmatrix}2&3\\3&5\end{pmatrix}$.</p>
<h4>2. Egenverdier og egenvektorer</h4>
<p>$\gamma^2-7\gamma+1=0$ ⇒ $\gamma=\frac{7\pm\sqrt{45}}2=6{,}854$ og $0{,}146$. Egenvektor for $6{,}854$: $(2-6{,}854)a_1+3a_2=0$ ⇒ $a_2=1{,}618a_1$; normert $\mathbf a_1=(0{,}526;\;0{,}851)$. Andel forklart varians: $6{,}854/7=97{,}9\,\%$ – dataene ligger nesten på en linje.</p>
<h4>3. Skårer</h4>
<p>$z_{i1}=0{,}526x_{i1}+0{,}851x_{i2}$: $3{,}60;\;0{,}85;\;-3{,}60;\;-0{,}85$. Variansen til skårene er $6{,}854$ – egenverdien, som den skal.</p>
<h4>4. PCR med $M=1$</h4>
<p>$\hat\theta_1=\frac{\langle\mathbf z_1,\by\rangle}{\langle\mathbf z_1,\mathbf z_1\rangle}=\frac{3{,}60\cdot5+0{,}85\cdot1+3{,}60\cdot4+0{,}85\cdot2}{2(3{,}60^2+0{,}85^2)}=\frac{35{,}0}{27{,}4}=1{,}276$. Tilbake til de opprinnelige kovariatene: $\hat\beta^{\rm pcr}=\hat\theta_1\mathbf a_1=(0{,}671;\;1{,}085)$.</p>
<h4>5. Sammenligning med OLS</h4>
<p>OLS gir $\hat\beta=(0;\;1{,}5)$ med RSS $=1{,}0$; PCR med én komponent gir RSS $=1{,}36$. PCR fordeler effekten på begge (sterkt korrelerte) kovariater, slik ridge også ville gjort, i stedet for å legge alt på $x_2$. Med flere og mer støyete data er det ofte dette som gir bedre prediksjoner.</p>
<pre>X &lt;- cbind(c(2,0,-2,0), c(3,1,-3,-1)); y &lt;- c(5,1,-4,-2)
pc &lt;- prcomp(X, center = FALSE); pc$rotation; pc$sdev^2 * 3/4  # prcomp deler på N-1
z &lt;- pc$x[, 1]; theta &lt;- sum(z * y) / sum(z^2); theta * pc$rotation[, 1]</pre>
<p>(Fortegnet på en egenvektor er vilkårlig; R kan gi $-\mathbf a_1$, og da får $\hat\theta_1$ motsatt fortegn, men $\hat\beta^{\rm pcr}$ blir den samme.)</p>
` },
{ title: R`Velge $\lambda$ i praksis med glmnet`, html: R`
<pre>library(glmnet)
X &lt;- model.matrix(y ~ ., data = train)[, -1]   # uten skjæringsleddkolonne
cv_r &lt;- cv.glmnet(X, train$y, alpha = 0, nfolds = 10)  # ridge
cv_l &lt;- cv.glmnet(X, train$y, alpha = 1, nfolds = 10)  # lasso
plot(cv_l); cv_l$lambda.min; cv_l$lambda.1se
coef(cv_l, s = "lambda.1se")                    # sparsom modell
Xt &lt;- model.matrix(y ~ ., data = test)[, -1]
mean((test$y - predict(cv_l, Xt, s = "lambda.min"))^2)</pre>
<ul><li>glmnet standardiserer kovariatene internt (<code>standardize = TRUE</code>) og rapporterer koeffisientene på opprinnelig skala.</li>
<li><code>lambda.min</code> minimerer CV-feilen; <code>lambda.1se</code> er den største $\lambda$ innenfor én standardfeil – en enklere modell med nesten like god feil.</li>
<li>glmnet bruker $\frac1{2N}\mathrm{RSS}+\lambda\big[\frac{1-\alpha}2\lVert\beta\rVert_2^2+\alpha\lVert\beta\rVert_1\big]$ – en annen skalering av $\lambda$ enn formelarket, så tallverdiene kan ikke sammenlignes direkte med ESL.</li>
<li>For logistisk regresjon: <code>family = "binomial"</code>, og <code>type.measure = "auc"</code> eller <code>"deviance"</code>.</li></ul>
` },
{ title: 'Vanlige misforståelser', html: R`
<ul>
<li><b>«Ridge velger variabler.»</b> Nei, ingen koeffisient blir eksakt null.</li>
<li><b>«Lasso er alltid bedre enn ridge.»</b> Når mange kovariater har små effekter, er ridge ofte bedre.</li>
<li><b>«PCR bruker $y$ til å velge komponentene.»</b> Nei, komponentene bestemmes av $\bX$ alene; bare antallet $M$ velges med $y$ (CV).</li>
<li><b>«Regularisering trengs bare når $p>N$.»</b> Den hjelper også når $p\lt N$ men kovariatene er korrelerte eller signalet svakt.</li>
<li><b>«En regularisert modell har like mange frihetsgrader som koeffisienter.»</b> Effektive frihetsgrader er færre (eksamen 2026 2a).</li>
</ul>
` }
]};
})();
