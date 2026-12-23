(function () {
const R = String.raw;
const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
const L = U + 'v26/undervisningsmateriell/losningsforslag/';
window.STK.modules.push({
id: 'm02', num: 2, title: 'Lineær regresjon og variabelseleksjon', short: 'Lineær regresjon',
eslShort: 'ESL 3.1–3.3', deps: ['m01'],
esl: R`3.1 Introduction (s. 43), 3.2 Linear Regression Models and Least Squares (s. 44) inkl. 3.2.1 Prostate Cancer (s. 49) og 3.2.2 Gauss–Markov (s. 51), 3.3 Subset Selection (s. 57). <span class="faint">2025 ekskluderte 3.2.3–3.2.4; 2024 ekskluderte 3.2.1–3.2.4.</span>`,
islr: R`Kap. 3 (Linear Regression), 6.1 (Subset Selection).`,
lectures: [{ label: 'STK2100-2: Linear models for regression (v26)', url: U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-2.pdf' }],
intro: R`<p>Lineær regresjon er arbeidshesten i faget og dukker opp på <b>hver eneste eksamen</b> fra 2017 til 2026 – nesten alltid som en R-utskrift du skal tolke. Her bygger vi teorien skikkelig: minste kvadraters estimator på matriseform, den geometriske tolkningen som projeksjon, fordelingen til $\hat\beta$, $t$- og $F$-tester, konfidens- og prediksjonsintervaller, Gauss–Markov, kategoriske kovariater og interaksjoner. Til slutt ser vi på hvordan vi velger delmengder av kovariater.</p>`,
goals: [
 'Utlede $\\hat\\beta=(\\bX^T\\bX)^{-1}\\bX^T\\by$ og forklare hattmatrisen som ortogonal projeksjon.',
 'Vise at $\\hat\\beta$ er forventningsrett med $\\Var\\hat\\beta=\\sigma^2(\\bX^T\\bX)^{-1}$, og bruke $t$- og $F$-tester.',
 'Tolke koeffisienter, dummyvariabler, interaksjoner og p-verdier fra R-utskrift.',
 'Skille mellom konfidensintervall for $\\E(Y\\mid x_0)$ og prediksjonsintervall for $Y_0$.',
 'Beskrive beste delmengde, forlengs og baklengs seleksjon, og hvorfor de trenger et kriterium som straffer kompleksitet.',
 'Utlede vektet minste kvadrat (eksamen 2023, oppgave 3).'
],
prereq: [
 'Matriseregning: transponering, invers, rang, $(AB)^T=B^TA^T$ (MAT1110/MAT1120).',
 'Gradient av lineære og kvadratiske former – se Matematisk fundament.',
 'Normal-, $\\chi^2$-, $t$- og $F$-fordelingen; hypotesetesting (STK1110).',
 '$\\E(AZ+b)=A\\E Z+b$ og $\\Var(AZ+b)=A\\Var(Z)A^T$.'
],
intuition: R`
<h2>Hvorfor lineær regresjon?</h2>
<p>Lineære modeller er enkle, raske og <i>tolkbare</i>: en koeffisient sier hvor mye forventet respons endres når én kovariat øker med én enhet mens de andre holdes fast. I økonomi brukes de til alt fra lønnsligninger (lønn mot utdanning, erfaring, kjønn) til faktormodeller i finans (avkastning mot markeds-, størrelse- og verdifaktorer). Selv når de ikke er den beste prediktoren, er de en referansemodell som alt annet sammenlignes med – akkurat som på eksamen, der den lineære modellen alltid er «Model 1».</p>
<h2>«Lineær» betyr lineær i parametrene</h2>
<p>$f(x)=\beta_0+\beta_1x+\beta_2x^2+\beta_3\log z$ er en lineær modell. Vi kan bruke transformasjoner, polynomer, dummyvariabler og interaksjoner – så lenge parametrene inngår lineært. Oblig 1 i 2026 handlet nettopp om å avgjøre når en ikke-lineær modell kan skrives om til lineær regresjon, f.eks. $Y=\beta_0x^{\beta_1}\varepsilon$ ⇒ $\log Y=\log\beta_0+\beta_1\log x+\log\varepsilon$.</p>
<h2>Geometrien</h2>
<p>Responsvektoren $\by$ lever i $\R^N$. Alle mulige tilpassede verdier $\bX\beta$ utgjør et $(p+1)$-dimensjonalt underrom (kolonnerommet til $\bX$). Minste kvadrater velger punktet i dette rommet som ligger nærmest $\by$ – den ortogonale projeksjonen. Residualvektoren står derfor vinkelrett på alle kolonnene i $\bX$.</p>
<h2>Når mange kovariater er tilgjengelige</h2>
<p>Med mange kovariater får vi høy varians, og tolkningen blir uklar. Delmengdeseleksjon fjerner kovariater for å redusere varians på bekostning av litt bias. Det sentrale poenget: RSS synker alltid når vi legger til en kovariat, så vi trenger et kriterium som straffer kompleksitet (AIC, BIC, kryssvalidering – modul 3).</p>
`,
theory: R`
<h2>Modell og estimator</h2>
<div class="def"><b>Modell</b><br>$\by=\bX\bbeta+\boldsymbol\varepsilon$, der $\bX$ er $N\times(p+1)$ med første kolonne lik 1, og $\E\boldsymbol\varepsilon=\mathbf0$, $\Var\boldsymbol\varepsilon=\sigma^2\bI$. For inferens antas i tillegg $\boldsymbol\varepsilon\sim N(\mathbf0,\sigma^2\bI)$.</div>
<div class="deriv"><div class="head"><b>Utledning av minste kvadraters estimator.</b> Vi vil minimere $\mathrm{RSS}(\beta)=(\by-\bX\beta)^T(\by-\bX\beta)$. Antakelse: $\bX$ har full kolonnerang, så $\bX^T\bX$ er positivt definit. Regler: $\partial(\mathbf a^T\beta)/\partial\beta=\mathbf a$ og $\partial(\beta^TA\beta)/\partial\beta=2A\beta$ for symmetrisk $A$.</div>
<ol>
<li>Gang ut: $\mathrm{RSS}=\by^T\by-2\beta^T\bX^T\by+\beta^T\bX^T\bX\beta$ (bruker at $\by^T\bX\beta=\beta^T\bX^T\by$ er en skalar).</li>
<li>Deriver: $\dfrac{\partial\,\mathrm{RSS}}{\partial\beta}=-2\bX^T\by+2\bX^T\bX\beta$.</li>
<li>Sett lik null: normallikningene $\bX^T\bX\beta=\bX^T\by$.</li>
<li>Løs: $\hat\beta=(\bX^T\bX)^{-1}\bX^T\by$. Hessematrisen $2\bX^T\bX$ er positivt definit, så dette er et globalt minimum.</li>
</ol>
<p><b>Betydning:</b> Normallikningene sier $\bX^T(\by-\bX\hat\beta)=\mathbf0$: residualene er ortogonale på hver kolonne i $\bX$. Med skjæringsledd summerer residualene seg derfor til null.</p></div>
<div class="def"><b>Hattmatrisen</b><br>$\hat\by=\bX\hat\beta=\bH\by$ med $\bH=\bX(\bX^T\bX)^{-1}\bX^T$. $\bH$ er symmetrisk og idempotent ($\bH^2=\bH$), altså ortogonal projeksjon på kolonnerommet til $\bX$. $\tr\bH=p+1$ (bruk $\tr(AB)=\tr(BA)$), og dette tallet er antall frihetsgrader i modellen.</div>

<h2>Egenskaper til $\hat\beta$</h2>
<div class="deriv"><div class="head"><b>Forventning og varians.</b> Antakelser: $\bX$ fast, $\E\boldsymbol\varepsilon=\mathbf0$, $\Var\boldsymbol\varepsilon=\sigma^2\bI$. La $A=(\bX^T\bX)^{-1}\bX^T$.</div>
<ol><li>$\hat\beta=A\by=A(\bX\beta+\boldsymbol\varepsilon)=\beta+A\boldsymbol\varepsilon$ fordi $A\bX=\bI$.</li>
<li>$\E\hat\beta=\beta+A\E\boldsymbol\varepsilon=\beta$ – forventningsrett.</li>
<li>$\Var\hat\beta=A\Var(\boldsymbol\varepsilon)A^T=\sigma^2AA^T=\sigma^2(\bX^T\bX)^{-1}\bX^T\bX(\bX^T\bX)^{-1}=\sigma^2(\bX^T\bX)^{-1}$.</li></ol>
<p>Med normalfordelte feil er $\hat\beta\sim N\big(\beta,\sigma^2(\bX^T\bX)^{-1}\big)$, fordi en lineær transformasjon av en normalfordelt vektor er normalfordelt.</p></div>
<div class="thm"><b>Variansestimat</b><br>$\hat\sigma^2=\dfrac{\mathrm{RSS}}{N-p-1}$, og $(N-p-1)\hat\sigma^2/\sigma^2\sim\chi^2_{N-p-1}$, uavhengig av $\hat\beta$. Nevneren $N-p-1$ gjør $\hat\sigma^2$ forventningsrett: $\E\,\mathrm{RSS}=\E[\boldsymbol\varepsilon^T(\bI-\bH)\boldsymbol\varepsilon]=\sigma^2\tr(\bI-\bH)=\sigma^2(N-p-1)$.</div>

<h2>Tester og intervaller</h2>
<div class="thm"><b>$t$-test (Wald) for én koeffisient</b><br>$z_j=\dfrac{\hat\beta_j}{\hat\sigma\sqrt{v_j}}\sim t_{N-p-1}$ under $H_0:\beta_j=0$, der $v_j$ er diagonalelement $j$ i $(\bX^T\bX)^{-1}$. Konfidensintervall: $\hat\beta_j\pm t_{N-p-1,\,\alpha/2}\,\hat\sigma\sqrt{v_j}$.</div>
<div class="thm"><b>$F$-test for flere koeffisienter</b><br>For å teste at $q$ koeffisienter er null, sammenlign full modell (RSS$_1$, $p_1+1$ parametre) med redusert modell (RSS$_0$):
$$F=\frac{(\mathrm{RSS}_0-\mathrm{RSS}_1)/q}{\mathrm{RSS}_1/(N-p_1-1)}\sim F_{q,\,N-p_1-1}.$$
Med $q=1$ er $F=z_j^2$.</div>
<div class="thm"><b>Konfidens- og prediksjonsintervall i $x_0$</b><br>For $\E(Y\mid x_0)=x_0^T\beta$: $x_0^T\hat\beta\pm t\,\hat\sigma\sqrt{x_0^T(\bX^T\bX)^{-1}x_0}$.<br>For en ny $Y_0=x_0^T\beta+\varepsilon_0$: $x_0^T\hat\beta\pm t\,\hat\sigma\sqrt{1+x_0^T(\bX^T\bX)^{-1}x_0}$. Ekstra «1» kommer fra $\Var(\varepsilon_0)$ – den irredusible feilen.</div>
<p>Hvis responsen er log-transformert, gir eksponensiering av endepunktene et gyldig prediksjonsintervall for $Y_0$ selv, fordi $\exp$ er strengt voksende (oblig 1, 2026, oppgave 2b).</p>

<h2>Gauss–Markov (ESL 3.2.2)</h2>
<div class="thm"><b>Teorem</b><br>Blant alle lineære, forventningsrette estimatorer $\tilde\theta=\mathbf c^T\by$ av $\theta=\mathbf a^T\beta$ har $\hat\theta=\mathbf a^T\hat\beta$ minst varians. Krever bare $\E\boldsymbol\varepsilon=0$ og $\Var\boldsymbol\varepsilon=\sigma^2\bI$, ikke normalitet.</div>
<p><b>Viktig poeng:</b> Gauss–Markov handler om forventningsrette estimatorer. Forventet kvadratfeil er $\mathrm{MSE}=\Var+\text{bias}^2$, og en <i>forventningsskjev</i> estimator med mye mindre varians kan ha lavere MSE. Det er hele motivasjonen for ridge, lasso og delmengdeseleksjon.</p>

<h2>Kategoriske kovariater og interaksjoner</h2>
<p>En faktor med $L$ nivåer kodes med $L-1$ dummyvariabler (behandlingskontraster); referansenivået absorberes i skjæringsleddet. Hver dummy-koeffisient er <b>forskjellen i forventet respons mellom det nivået og referansenivået</b>, med de andre kovariatene fast. Derfor viser R-utskriften én rad mindre enn antall nivåer (eksamen 2018 1a, 2022 1a). En interaksjon $\beta_{12}x_1x_2$ betyr at effekten av $x_1$ er $\beta_1+\beta_{12}x_2$, avhengig av $x_2$ – da kan man ikke tolke $\beta_1$ alene (eksamen 2025 1a: time og dag/natt).</p>

<h2>Mål på tilpasning</h2>
<p>$R^2=1-\mathrm{RSS}/\mathrm{TSS}$ øker alltid når kovariater legges til. Justert $R^2=1-\frac{\mathrm{RSS}/(N-p-1)}{\mathrm{TSS}/(N-1)}$ straffer antall parametre litt. Til modellvalg brukes AIC, BIC, $C_p$ eller kryssvalidering (modul 3).</p>

<h2>Delmengdeseleksjon (ESL 3.3)</h2>
<ul>
<li><b>Beste delmengde:</b> for hver $k$, finn delmengden av størrelse $k$ med minst RSS. Krever $2^p$ tilpasninger (mulig til $p\approx30$–40 med lure algoritmer). Formelarket: minimer RSS gitt $\sum_j I(\beta_j\neq0)\le k$.</li>
<li><b>Forlengs trinnvis:</b> start med bare skjæringsledd; legg i hvert steg til den kovariaten som reduserer RSS mest. $O(p^2)$ modeller, og fungerer også når $p\gt N$.</li>
<li><b>Baklengs trinnvis:</b> start med alle; fjern kovariaten med minst $|z|$ (minst økning i RSS). Krever $N\gt p$.</li>
</ul>
<p>Rekkefølgen gir en sti av modeller $M_0\subset M_1\subset\dots$; den endelige størrelsen velges med AIC, BIC eller CV. Fordi seleksjonen bruker de samme dataene, blir p-verdiene i den valgte modellen for optimistiske. Koeffisientene endres når andre korrelerte kovariater fjernes (eksamen 2022 1b, 2023 1c).</p>

<h2>Vektet minste kvadrat</h2>
<div class="deriv"><div class="head"><b>Eksamen 2023, oppgave 3.</b> Anta $\Var\varepsilon_i=\sigma^2/w_i$ med kjente vekter $w_i\gt 0$. La $\bW=\mathrm{diag}(w_1,\dots,w_N)$.</div>
<ol><li>Kriterium: $\sum_iw_i(y_i-x_i^T\beta)^2=(\by-\bX\beta)^T\bW(\by-\bX\beta)$ – observasjoner med liten varians får stor vekt.</li>
<li>Deriver: $-2\bX^T\bW\by+2\bX^T\bW\bX\beta=\mathbf0$ ⇒ $\hat\beta_W=(\bX^T\bW\bX)^{-1}\bX^T\bW\by$.</li>
<li>Forventningsrett: $\hat\beta_W=\beta+(\bX^T\bW\bX)^{-1}\bX^T\bW\boldsymbol\varepsilon$, så $\E\hat\beta_W=\beta$.</li>
<li>Kovarians: $\Var\boldsymbol\varepsilon=\sigma^2\bW^{-1}$ gir $\Var\hat\beta_W=(\bX^T\bW\bX)^{-1}\bX^T\bW(\sigma^2\bW^{-1})\bW\bX(\bX^T\bW\bX)^{-1}=\sigma^2(\bX^T\bW\bX)^{-1}$.</li>
<li>Transformasjon: gang likning $i$ med $\sqrt{w_i}$: $\tilde y_i=\sqrt{w_i}y_i$, $\tilde x_i=\sqrt{w_i}x_i$, $\tilde\varepsilon_i=\sqrt{w_i}\varepsilon_i$ har varians $\sigma^2$. Vanlig OLS på de transformerte dataene gir nøyaktig $\hat\beta_W$, så Gauss–Markov gjelder.</li></ol></div>
`,
examples: R`
<h2>Eksempel 1 (intuisjon): minste kvadrater for hånd</h2>
<p>Data: $x=(0,1,2,3)$, $y=(1,3,4,8)$. Da er $\bX^T\bX=\begin{pmatrix}4&6\\6&14\end{pmatrix}$ og $\bX^T\by=\begin{pmatrix}16\\35\end{pmatrix}$. Determinanten er $56-36=20$, så</p>
$$\hat\beta=\frac1{20}\begin{pmatrix}14&-6\\-6&4\end{pmatrix}\begin{pmatrix}16\\35\end{pmatrix}=\frac1{20}\begin{pmatrix}224-210\\-96+140\end{pmatrix}=\begin{pmatrix}0{,}7\\2{,}2\end{pmatrix}.$$
<p>Tilpassede verdier $0{,}7;\,2{,}9;\,5{,}1;\,7{,}3$, residualer $0{,}3;\,0{,}1;\,-1{,}1;\,0{,}7$ (summerer til null). RSS $=0{,}09+0{,}01+1{,}21+0{,}49=1{,}8$, $\hat\sigma^2=1{,}8/2=0{,}9$. $\widehat{\mathrm{SE}}(\hat\beta_1)=\sqrt{0{,}9\cdot 4/20}=\sqrt{0{,}18}\approx0{,}424$, så $t=2{,}2/0{,}424\approx5{,}19$ på 2 frihetsgrader ($t_{2;\,0{,}025}=4{,}30$): signifikant på 5 %-nivå.</p>

<h2>Eksempel 2 (eksamensnivå): tolkning av en R-utskrift</h2>
<div class="callout gen small">Utskriften er konstruert for plattformen (ikke UiO-data), men har samme struktur som i eksamen 2025/2026.</div>
<pre>lm(price ~ area + age + region, data = boliger)   # N = 412
              Estimate Std. Error t value Pr(>|t|)
(Intercept)    812.40     95.20     8.53   <2e-16
area            31.75      1.42    22.36   <2e-16
age             -4.10      1.95    -2.10   0.0363
regionVest     -55.30     40.10    -1.38   0.1686
regionNord    -210.80     44.60    -4.73   3.1e-06
Residual standard error: 180.3 on 407 degrees of freedom</pre>
<ul>
<li><b>area:</b> én ekstra kvadratmeter gir i gjennomsnitt 31,75 (tusen kr) høyere pris, gitt samme alder og region. Svært signifikant.</li>
<li><b>age:</b> ett år eldre bolig gir 4,1 lavere forventet pris, alt annet likt; p = 0,036 – signifikant på 5 %, ikke på 1 %.</li>
<li><b>region:</b> tre nivåer ⇒ to dummyer. Referansen (her «Øst») er i skjæringsleddet. Nord er i snitt 210,8 lavere enn Øst; Vest er ikke signifikant forskjellig fra Øst. Om faktoren <i>som helhet</i> betyr noe, testes med en $F$-test på begge dummyene samtidig, ikke ved å se på én p-verdi.</li>
<li>Frihetsgrader: $412-5=407$ ⇒ $p+1=5$ parametre i regresjonen. Med $\sigma$ blir $|\theta|=6$ i AIC/BIC.</li>
<li>95 %-KI for area: $31{,}75\pm1{,}966\cdot1{,}42=[28{,}96;\,34{,}54]$.</li>
</ul>

<h2>Eksempel 3: $F$-test</h2>
<p>Full modell med $p_1=10$ kovariater og $N=32$ gir RSS$_1=2{,}20$. Uten tre av kovariatene er RSS$_0=2{,}95$. $F=\frac{(2{,}95-2{,}20)/3}{2{,}20/21}=\frac{0{,}25}{0{,}1048}\approx2{,}39$. Med $F_{3,21;\,0{,}05}\approx3{,}07$ forkastes ikke $H_0$; de tre kan fjernes samtidig. (Samme type spørsmål som oblig 1, 2026, oppgave 2c.)</p>
`,
connections: R`
<ul>
<li><b>Modul 3:</b> AIC, BIC og CV brukes til å velge modellstørrelse i forlengs/baklengs seleksjon. $\tr\bH=p+1$ er utgangspunktet for «effektivt antall parametre» $\tr\bS$.</li>
<li><b>Modul 3:</b> Ridge og lasso er glatte alternativer til delmengdeseleksjon; Gauss–Markov forklarer hvorfor forventningsskjevhet kan lønne seg.</li>
<li><b>Modul 4:</b> Logistisk regresjon er en lineær modell for log-oddsen; tolkning av koeffisienter og dummyer går helt tilsvarende.</li>
<li><b>Modul 5–7:</b> Basisutvidelser (splines) er lineær regresjon på transformerte kovariater; lokal regresjon er vektet minste kvadrat i hvert punkt (eksamen 2026, 3a).</li>
</ul>
`,
summary: R`
<h2>Viktigste formler</h2>
<div class="formula-box">$$\hat\beta=(\bX^T\bX)^{-1}\bX^T\by,\quad \bH=\bX(\bX^T\bX)^{-1}\bX^T,\quad \Var\hat\beta=\sigma^2(\bX^T\bX)^{-1},\quad \hat\sigma^2=\tfrac{\mathrm{RSS}}{N-p-1}$$
$$t=\frac{\hat\beta_j}{\widehat{\mathrm{SE}}(\hat\beta_j)}\sim t_{N-p-1},\qquad F=\frac{(\mathrm{RSS}_0-\mathrm{RSS}_1)/q}{\mathrm{RSS}_1/(N-p_1-1)}$$
$$\hat\beta_W=(\bX^T\bW\bX)^{-1}\bX^T\bW\by,\quad \Var\hat\beta_W=\sigma^2(\bX^T\bW\bX)^{-1}$$</div>
<h2>Du må kunne forklare</h2><ul><li>Tolkning av koeffisienter, dummyer og interaksjoner («alt annet likt»).</li><li>Hvorfor p-verdier endres når andre variabler fjernes (korrelasjon mellom kovariater).</li><li>Forskjellen på KI og PI.</li><li>Forlengs, baklengs og beste delmengde.</li></ul>
<h2>Du må kunne regne ut</h2><ul><li>Utledningen av $\hat\beta$, $\E\hat\beta$, $\Var\hat\beta$ og WLS.</li><li>KI fra estimat og standardfeil; $F$-test fra to RSS-verdier.</li></ul>
<h2>Typiske eksamensfeller</h2><ul><li>Tolke hovedeffekten i en modell med interaksjon som om interaksjonen ikke fantes.</li><li>Konkludere at en faktor er uviktig fordi én dummy ikke er signifikant.</li><li>Glemme at RSS alltid synker når du legger til variabler.</li><li>Skrive $(\bX^T\bX)^{-1}\bX^T\by$ uten å nevne at $\bX$ må ha full rang.</li></ul>
`,
exercises: [
{ id: 'm02-1', level: 1, title: 'Lineær i parametrene?', q: R`<p>Hvilke modeller kan tilpasses med vanlig lineær regresjon (eventuelt etter transformasjon av $Y$)? (a) $Y=\beta_0+\beta_1\sqrt x+\varepsilon$; (b) $Y=\beta_0e^{\beta_1x}\varepsilon$ med $\varepsilon\gt 0$; (c) $Y=\beta_0+e^{\beta_1x}+\varepsilon$; (d) $Y=\dfrac{1}{\beta_0+\beta_1x+\varepsilon}$.</p>`, sol: R`<p>(a) Ja, med kovariat $\sqrt x$. (b) Ja: $\log Y=\log\beta_0+\beta_1x+\log\varepsilon$. (c) Nei: $\beta_1$ inngår ikke-lineært og ingen transformasjon av $Y$ hjelper. (d) Ja: $1/Y=\beta_0+\beta_1x+\varepsilon$.</p>` },
{ id: 'm02-2', level: 1, title: 'Hattmatrisen', q: R`<p>Vis at $\bH=\bX(\bX^T\bX)^{-1}\bX^T$ er symmetrisk og idempotent, og at $\tr\bH=p+1$. Vis også at residualvektoren $\mathbf e=(\bI-\bH)\by$ er ortogonal på $\hat\by$.</p>`, sol: R`<p>$\bH^T=\bX[(\bX^T\bX)^{-1}]^T\bX^T=\bH$ siden $\bX^T\bX$ er symmetrisk. $\bH^2=\bX(\bX^T\bX)^{-1}\bX^T\bX(\bX^T\bX)^{-1}\bX^T=\bH$. $\tr\bH=\tr\big((\bX^T\bX)^{-1}\bX^T\bX\big)=\tr\bI_{p+1}=p+1$. $\hat\by^T\mathbf e=\by^T\bH(\bI-\bH)\by=\by^T(\bH-\bH^2)\by=0$.</p>` },
{ id: 'm02-3', level: 2, title: 'Prediksjonsintervall for log-respons', q: R`<p>Responsen er $\log(\text{kostnad})$. En modell gir $x_0^T\hat\beta=6{,}10$, $\hat\sigma=0{,}16$, $x_0^T(\bX^T\bX)^{-1}x_0=0{,}25$, med 21 frihetsgrader ($t_{21;0{,}025}=2{,}080$). (a) Finn 95 %-PI for log-kostnaden. (b) Finn 95 %-PI for kostnaden. (c) Er $e^{6{,}10}$ et forventningsrett estimat av forventet kostnad?</p>`, sol: R`<p>(a) $6{,}10\pm2{,}080\cdot0{,}16\sqrt{1{,}25}=6{,}10\pm0{,}372$, altså $[5{,}728;\,6{,}472]$.</p><p>(b) $\Pr(a\le\log Z\le b)=\Pr(e^a\le Z\le e^b)$, så $[e^{5{,}728},e^{6{,}472}]\approx[307{,}5;\,646{,}9]$.</p><p>(c) Nei. Hvis $\log Z\sim N(\mu,\sigma^2)$ er $\E Z=e^{\mu+\sigma^2/2}\gt e^\mu$. $e^{6{,}10}$ estimerer medianen, ikke forventningen.</p>` },
{ id: 'm02-4', level: 2, title: 'Korrelerte kovariater', q: R`<p>I en modell med både «vekt» og «høyde» er ingen av dem signifikante, men en $F$-test for at begge er null gir p = 0,0001. Forklar hvordan dette kan skje, og hva som skjer med standardfeilen til «vekt» når «høyde» fjernes.</p>`, sol: R`<p>Kovariatene er sterkt korrelerte. $(\bX^T\bX)^{-1}$ får store diagonalelementer, så hver enkelt koeffisient er usikker: dataene kan ikke skille effekten av vekt fra effekten av høyde. Til sammen forklarer de mye, derfor er $F$-testen klar. Når høyde fjernes, faller variansinflasjonen og standardfeilen til vekt synker; estimatet endres også fordi vekt nå fanger opp en del av høydeeffekten. (Jf. eksamen 2023 1c og 2024 3b.)</p>` },
{ id: 'm02-5', level: 3, title: 'Gauss–Markov', q: R`<p>La $\tilde\beta=C\by$ være en lineær, forventningsrett estimator av $\beta$, og skriv $C=(\bX^T\bX)^{-1}\bX^T+D$. (a) Vis at forventningsretthet krever $D\bX=\mathbf0$. (b) Vis at $\Var\tilde\beta=\Var\hat\beta+\sigma^2DD^T$. (c) Konkluder.</p>`, sol: R`<p>(a) $\E\tilde\beta=C\bX\beta=\beta+D\bX\beta$; skal være lik $\beta$ for alle $\beta$ ⇒ $D\bX=\mathbf0$.</p><p>(b) $\Var\tilde\beta=\sigma^2CC^T=\sigma^2\big[(\bX^T\bX)^{-1}+(\bX^T\bX)^{-1}\bX^TD^T+D\bX(\bX^T\bX)^{-1}+DD^T\big]$. De to midtre leddene er null fordi $D\bX=\mathbf0$. Altså $\Var\tilde\beta=\sigma^2(\bX^T\bX)^{-1}+\sigma^2DD^T$.</p><p>(c) $DD^T$ er positivt semidefinit, så $\mathbf a^T\Var(\tilde\beta)\mathbf a\ge\mathbf a^T\Var(\hat\beta)\mathbf a$ for alle $\mathbf a$: OLS har minst varians blant lineære forventningsrette estimatorer.</p>` },
{ id: 'm02-6', level: 3, title: 'Eksamenstrening: vektet regresjon med gjennomsnitt', q: R`<p>Modellen er $y_i=x_i^T\beta+\varepsilon_i$, og estimanden – den ukjente størrelsen vi skal estimere – er koeffisientvektoren $\beta$. Hver observasjon $y_i$ er gjennomsnittet av $n_i$ uavhengige målinger med varians $\sigma^2$, så $\Var\varepsilon_i=\sigma^2/n_i$. (a) Hvilke vekter bør brukes, og hvorfor? (b) Skriv opp WLS-estimatoren – den vektede minste kvadraters estimatoren (<i>weighted least squares</i>), der hvert kvadrerte avvik ganges med sin vekt $w_i$ – og dens kovariansmatrise. (c) Anta modellen $y_i=\beta+\varepsilon_i$ (bare et nivå), der estimanden $\beta$ er det felles forventede nivået. Finn $\hat\beta_W$ og tolk.</p>`, sol: R`<p>(a) $w_i=n_i$ (proporsjonal med invers varians): mer presise gjennomsnitt skal telle mer.</p><p>(b) $\hat\beta_W=(\bX^T\bW\bX)^{-1}\bX^T\bW\by$ med $\bW=\mathrm{diag}(n_i)$, $\Var\hat\beta_W=\sigma^2(\bX^T\bW\bX)^{-1}$.</p><p>(c) $\bX=\mathbf1$: $\hat\beta_W=\dfrac{\sum n_iy_i}{\sum n_i}$ – gjennomsnittet av alle de underliggende målingene. Variansen er $\sigma^2/\sum n_i$, som er det samme som om vi hadde alle rådata.</p>` }
],
bookExercises: [
 { label: 'ISLR 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9 (a–c, e–f)', note: 'tolkning, tilpasning i R', sol: [{ t: 'rpubs (lmorgan95)', url: 'https://rpubs.com/lmorgan95/ISLR_CH3_Solutions' }, { t: 'Vinnies løsninger', url: L + 'stk2100-exercises-from-the-islr-book-solutions.pdf' }] },
 { label: 'ESL 3.2', note: 'konfidensbånd for et kubisk polynom', sol: [{ t: 'Vera (R)', url: L + 'esl_ch3ex2_vera.r' }, { t: 'Lars (R)', url: L + 'esl_ch3ex2_lars.r' }] },
 { label: 'Ekstraoppgaver 1–5', note: 'fra <a href="' + U + 'v22/exer.pdf" target="_blank">exer.pdf</a>; trenger extra4.r', sol: [{ t: 'Vinnie', url: L + 'stk2100-extra-exercises-solutions-vinnie.pdf' }, { t: 'Vera 2d', url: L + 'extra_2d.pdf' }, { t: 'Geir (oppg. 1)', url: L + 'stk2100-extra-exercises-solutions-geir.pdf' }] }
],
examRefs: ['2026-1', '2025-1', '2023-1', '2023-3', '2022-1', '2017-1'],
checklist: [
 'Jeg kan utlede normallikningene og $\\hat\\beta$ på matriseform uten å se i notater.',
 'Jeg kan vise $\\E\\hat\\beta=\\beta$ og $\\Var\\hat\\beta=\\sigma^2(\\bX^T\\bX)^{-1}$.',
 'Jeg kan tolke koeffisienter, dummyer og interaksjoner i en R-utskrift.',
 'Jeg kan regne ut KI for en koeffisient og en $F$-test fra to RSS-verdier.',
 'Jeg kan forklare forskjellen på konfidens- og prediksjonsintervall.',
 'Jeg kan beskrive beste delmengde, forlengs og baklengs seleksjon.',
 'Jeg kan utlede WLS-estimatoren, vise at den er forventningsrett og finne kovariansen.'
],
quiz: [
 { q: 'Hva er $\\tr\\bH$ for en lineær modell med skjæringsledd og $p$ kovariater?', opts: ['$N$', '$p$', '$p+1$', '$N-p-1$'], a: 2, expl: '$\\tr\\bH=\\tr((\\bX^T\\bX)^{-1}\\bX^T\\bX)=\\tr\\bI_{p+1}$.' },
 { q: 'En faktor med 4 nivåer gir hvor mange koeffisienter i en modell med skjæringsledd?', opts: ['1', '3', '4', '5'], a: 1, expl: 'Ett nivå er referanse og inngår i skjæringsleddet; de tre andre får hver sin dummy.' },
 { q: 'Hvorfor er prediksjonsintervallet bredere enn konfidensintervallet i samme punkt?', opts: ['Fordi det bruker normalfordeling i stedet for $t$', 'Fordi det også inkluderer variansen til den nye feilen $\\varepsilon_0$', 'Fordi $\\hat\\sigma$ er forventningsskjev', 'Det er det ikke'], a: 1, expl: 'Variansen er $\\sigma^2(1+x_0^T(\\bX^T\\bX)^{-1}x_0)$ mot $\\sigma^2x_0^T(\\bX^T\\bX)^{-1}x_0$.' },
 { q: 'Gauss–Markov-teoremet sier at OLS', opts: ['har minst MSE blant alle estimatorer', 'har minst varians blant lineære forventningsrette estimatorer', 'er maksimum likelihood uten normalitetsantakelse', 'alltid er bedre enn ridge'], a: 1, expl: 'Teoremet gjelder bare forventningsrette lineære estimatorer. Ridge er forventningsskjev og kan ha lavere MSE.' },
 { q: 'Med $N=50$, full modell RSS$_1=40$ med 6 kovariater, og redusert modell RSS$_0=48$ uten 2 av dem. $F$ er', opts: ['$\\approx4{,}3$', '$\\approx2{,}2$', '$\\approx8{,}0$', '$\\approx0{,}2$'], a: 0, expl: '$F=\\frac{(48-40)/2}{40/(50-6-1)}=\\frac{4}{0{,}930}\\approx4{,}3$.' },
 { q: 'Hvilken metode kan brukes når $p\\gt N$?', opts: ['Beste delmengde blant alle $p$', 'Baklengs trinnvis seleksjon', 'Forlengs trinnvis seleksjon', 'Vanlig OLS med alle kovariater'], a: 2, expl: 'Baklengs og full OLS krever $\\bX^T\\bX$ inverterbar, altså $N\gt p$. Forlengs kan stoppe før modellen blir for stor.' }
]
});
})();
