(function () {
const R = String.raw;
const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
const L = U + 'v26/undervisningsmateriell/losningsforslag/';
window.STK.modules.push({
id: 'm05', num: 5, title: 'Lineære metoder for klassifikasjon', short: 'Klassifikasjon',
eslShort: 'ESL 4.1–4.4 (unntatt 4.3.3, 4.4.3)', deps: ['m01', 'm02'],
esl: R`4.1 Introduction (s. 101), 4.2 Linear Regression of an Indicator Matrix (s. 103), 4.3 Linear Discriminant Analysis (s. 106) med 4.3.1 Regularized DA (s. 112) og 4.3.2 Computations for LDA (s. 113), 4.4 Logistic Regression (s. 119) med 4.4.1 Fitting (s. 120), 4.4.2 South African Heart Disease (s. 122), 4.4.4 $L_1$ Regularized Logistic Regression (s. 125), 4.4.5 Logistic Regression or LDA? (s. 127). <span class="faint">Unntatt: 4.3.3 Reduced-Rank LDA og 4.4.3 Quadratic Approximations and Inference (alle år).</span> ROC/AUC er ikke en egen ESL-seksjon, men var med i 2026-foliene og på eksamen.`,
islr: R`4.1–4.4 (Classification: logistic regression, LDA, QDA, naive Bayes), 4.4.2/4.4.3 om ROC.`,
lectures: [{ label: 'STK2100-5: Linear models for classification (v26)', url: U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-5.pdf' }],
intro: R`<p>Klassifikasjon er den andre halvdelen av styrt læring, og den har vært med på samtlige eksamener 2017–2026. Målet er å estimere $\Pr(G=k\mid X=x)$ og klassifisere med Bayes-regelen. Vi ser på tre klassiske tilnærminger: lineær regresjon på indikatorer (og hvorfor den svikter), <b>diskriminantanalyse</b> (LDA/QDA – modellerer $X$ gitt klassen) og <b>logistisk regresjon</b> (modellerer klassen gitt $X$ direkte). Til slutt: hvordan klassifikatorer evalueres med forvirringsmatrise, ROC-kurve og AUC.</p>`,
goals: [
 'Forklare hvorfor lineær regresjon på en indikatormatrise kan «maskere» klasser.',
 'Utlede LDA-diskriminantfunksjonene og vise at beslutningsgrensen er lineær; utlede QDA og diagonal QDA.',
 'Telle parametre (frihetsgrader) i logistisk regresjon, LDA, QDA og diagonal QDA.',
 'Formulere logistisk regresjon, tolke koeffisienter som log-oddsratioer, og beregne sannsynligheter og terskler fra R-utskrift.',
 'Utlede score-likningene for logistisk regresjon og forklare Newton–Raphson/IRLS.',
 'Konstruere en ROC-kurve, definere AUC, sensitivitet og spesifisitet, og rangere modeller.'
],
prereq: ['Modul 1 (Bayes-klassifikatoren).', 'Multivariat normalfordeling (formelarket 8f).', 'Maksimum likelihood og Newton–Raphson (formelarket 6).', 'Matrisederivasjon.'],
intuition: R`
<h2>Klassifikasjon i praksis</h2>
<p>En bank skal avgjøre om en kredittkortsøker skal godkjennes (eksamen 2026), en lege om en pasient har diabetes (2024), en radar om et signal er reelt (2025). I alle tilfeller vil vi ha en <i>sannsynlighet</i> – den gir mer informasjon enn bare en klasse, og lar oss velge terskel etter kostnadene ved ulike feil. En bank som taper mye på mislighold, vil avvise søkere allerede ved lav estimert misligholdssannsynlighet.</p>
<h2>To filosofier</h2>
<ul><li><b>Generativ (LDA/QDA):</b> modeller hvordan $X$ fordeler seg i hver klasse ($f_k(x)$), og bruk Bayes' formel. Effektivt hvis normalantakelsen stemmer.</li>
<li><b>Diskriminativ (logistisk regresjon):</b> modeller $\Pr(G=k\mid x)$ direkte. Færre antakelser om $X$, mer robust.</li></ul>
<p>Når klassene er normalfordelte med felles kovarians, gir begge <i>lineære</i> log-odds – men estimatene er forskjellige fordi LDA bruker mer informasjon (hele fordelingen til $X$).</p>
<h2>Hvorfor ikke vanlig regresjon?</h2>
<p>Koder vi $y\in\{0,1\}$ og bruker lineær regresjon, kan prediksjonene havne utenfor $[0,1]$. Med tre eller flere klasser kan en klasse i midten bli «maskert»: dens indikatorregresjon blir nesten flat, og den vinner aldri flertallet (ESL figur 4.2–4.3).</p>
`,
theory: R`
<h2>Diskriminantanalyse (ESL 4.3)</h2>
<p>Med klassetettheter $f_k(x)$ og a priori-sannsynligheter $\pi_k$ gir Bayes' formel (formelarket 4e)</p>
$$\Pr(G=k\mid X=x)=\frac{\pi_kf_k(x)}{\sum_{\ell}\pi_\ell f_\ell(x)}.$$
<div class="deriv"><div class="head"><b>LDA: lineær grense.</b> Antakelse: $f_k$ er $N_p(\mu_k,\Sigma)$ med <i>felles</i> $\Sigma$. Vi vil vise at log-oddsen er lineær i $x$.</div>
<ol><li>$\log\dfrac{\Pr(G=k\mid x)}{\Pr(G=\ell\mid x)}=\log\dfrac{\pi_k}{\pi_\ell}+\log\dfrac{f_k(x)}{f_\ell(x)}$ (nevneren kansellerer).</li>
<li>Normalitetskonstantene $(2\pi)^{-p/2}|\Sigma|^{-1/2}$ er like og kansellerer: $\log\frac{f_k}{f_\ell}=-\tfrac12(x-\mu_k)^T\Sigma^{-1}(x-\mu_k)+\tfrac12(x-\mu_\ell)^T\Sigma^{-1}(x-\mu_\ell)$.</li>
<li>Gang ut: $(x-\mu)^T\Sigma^{-1}(x-\mu)=x^T\Sigma^{-1}x-2x^T\Sigma^{-1}\mu+\mu^T\Sigma^{-1}\mu$. Leddet $x^T\Sigma^{-1}x$ er likt for begge klasser og forsvinner.</li>
<li>Resultat: $\log\dfrac{\Pr(G=k\mid x)}{\Pr(G=\ell\mid x)}=\log\dfrac{\pi_k}{\pi_\ell}-\tfrac12(\mu_k+\mu_\ell)^T\Sigma^{-1}(\mu_k-\mu_\ell)+x^T\Sigma^{-1}(\mu_k-\mu_\ell)$.</li></ol>
<p>Dette er lineært i $x$, så grensen $\{x:\Pr(G=k\mid x)=\Pr(G=\ell\mid x)\}$ er et hyperplan. To klasser (kodet 1 og 0, $\pi_1=\pi$): grensen er $\log\frac{\pi}{1-\pi}-\tfrac12(\mu_1^T\Sigma^{-1}\mu_1-\mu_0^T\Sigma^{-1}\mu_0)+(\mu_1-\mu_0)^T\Sigma^{-1}x=0$ (eksamen 2025 2b).</p></div>
<div class="def"><b>Lineære diskriminantfunksjoner</b><br>$\delta_k(x)=x^T\Sigma^{-1}\mu_k-\tfrac12\mu_k^T\Sigma^{-1}\mu_k+\log\pi_k$, og $\hat G(x)=\argmax_k\delta_k(x)$.<br>Estimater: $\hat\pi_k=N_k/N$, $\hat\mu_k=\frac1{N_k}\sum_{g_i=k}x_i$, $\hat\Sigma=\frac1{N-K}\sum_k\sum_{g_i=k}(x_i-\hat\mu_k)(x_i-\hat\mu_k)^T$.</div>
<div class="def"><b>QDA</b><br>Med klassevise $\Sigma_k$ kansellerer ikke kvadratleddet:
$$\delta_k(x)=-\tfrac12\log|\Sigma_k|-\tfrac12(x-\mu_k)^T\Sigma_k^{-1}(x-\mu_k)+\log\pi_k.$$
Grensen $\delta_k(x)=\delta_\ell(x)$ er kvadratisk i $x$.</div>
<div class="deriv"><div class="head"><b>Diagonal QDA</b> (eksamen 2025 2c). Antakelse: kovariatene er betinget uavhengige gitt klassen, $\Sigma_k=\mathrm{diag}(\sigma_{k1}^2,\dots,\sigma_{kp}^2)$.</div>
<p>Da er $\log|\Sigma_k|=\sum_j\log\sigma_{kj}^2$ og $(x-\mu_k)^T\Sigma_k^{-1}(x-\mu_k)=\sum_j(x_j-\mu_{kj})^2/\sigma_{kj}^2$. Grensen mellom klasse 1 og 0 blir</p>
$$\log\frac{\pi}{1-\pi}-\frac12\sum_j\log\frac{\sigma_{1j}^2}{\sigma_{0j}^2}-\frac12\sum_j\Big[\frac{(x_j-\mu_{1j})^2}{\sigma_{1j}^2}-\frac{(x_j-\mu_{0j})^2}{\sigma_{0j}^2}\Big]=0,$$
<p>som inneholder $x_j^2\big(\frac1{\sigma_{0j}^2}-\frac1{\sigma_{1j}^2}\big)/2$ – kvadratisk, men uten kryssledd $x_jx_k$. Dette er Gaussisk «naive Bayes».</p></div>
<div class="thm"><b>Antall parametre (to klasser, $p$ kovariater)</b><br>
Logistisk regresjon: $p+1$.<br>
LDA: $1+2p+\frac{p(p+1)}2$ ($\pi$, to forventningsvektorer, én symmetrisk $\Sigma$).<br>
Diagonal QDA: $1+2p+2p=4p+1$.<br>
Full QDA: $1+2p+p(p+1)=p^2+3p+1$.<br>
For $p=32$: 33, 593, 129 og 1121 (eksamen 2025 3b). LDA har flere parametre enn diagonal QDA når $p\gt 3$, men grensen er likevel lineær – kompleksiteten i <i>grensen</i> og antall parametre i <i>modellen</i> er ikke det samme.</div>
<p><b>Regularisert DA (4.3.1):</b> $\hat\Sigma_k(\alpha)=\alpha\hat\Sigma_k+(1-\alpha)\hat\Sigma$, $\alpha\in[0,1]$, et kontinuum mellom LDA og QDA; $\alpha$ velges med CV. <b>Beregning (4.3.2):</b> Med egendekomposisjonen $\hat\Sigma=\mathbf U\mathbf D\mathbf U^T$ kan dataene «sfæres» med $x^*=\mathbf D^{-1/2}\mathbf U^Tx$; da klassifiserer LDA til nærmeste sentroid i det transformerte rommet, justert for $\log\pi_k$.</p>

<h2>Logistisk regresjon (ESL 4.4)</h2>
<div class="def"><b>Modell (to klasser)</b><br>$\Pr(Y=1\mid x)=p(x;\beta)=\dfrac{e^{\beta_0+x^T\beta}}{1+e^{\beta_0+x^T\beta}}$, ekvivalent $\log\dfrac{p(x)}{1-p(x)}=\beta_0+x^T\beta$.<br>Flere klasser: $\log\dfrac{\Pr(G=k\mid x)}{\Pr(G=K\mid x)}=\beta_{k0}+x^T\beta_k$, $k=1,\dots,K-1$.</div>
<p><b>Tolkning:</b> $e^{\beta_j}$ er oddsratioen for én enhets økning i $x_j$ med de andre fast. $\beta_j\gt 0$ øker sannsynligheten. Grensen $p(x)=1/2$ er $\beta_0+x^T\beta=0$ – et hyperplan, med $p+1$ frie parametre (eksamen 2025 2a).</p>
<div class="deriv"><div class="head"><b>Score-likningene og Newton–Raphson.</b> Kod $y_i\in\{0,1\}$, la $x_i$ inkludere 1 for skjæringsleddet og $p_i=p(x_i;\beta)$.</div>
<ol><li>Log-likelihood: $\ell(\beta)=\sum_i\big[y_i\log p_i+(1-y_i)\log(1-p_i)\big]=\sum_i\big[y_i\beta^Tx_i-\log(1+e^{\beta^Tx_i})\big]$.</li>
<li>Gradient: $\dfrac{\partial\ell}{\partial\beta}=\sum_ix_i\Big(y_i-\dfrac{e^{\beta^Tx_i}}{1+e^{\beta^Tx_i}}\Big)=\sum_ix_i(y_i-p_i)=\bX^T(\by-\mathbf p)$.</li>
<li>Hessematrisen: $\dfrac{\partial^2\ell}{\partial\beta\partial\beta^T}=-\sum_ix_ix_i^Tp_i(1-p_i)=-\bX^T\bW\bX$, $\bW=\mathrm{diag}(p_i(1-p_i))$. Negativ definit ⇒ $\ell$ konkav, entydig maksimum (hvis det finnes).</li>
<li>Newton–Raphson (formelarket 6d): $\beta^{\rm new}=\beta^{\rm old}+(\bX^T\bW\bX)^{-1}\bX^T(\by-\mathbf p)=(\bX^T\bW\bX)^{-1}\bX^T\bW\mathbf z$, med «justert respons» $\mathbf z=\bX\beta^{\rm old}+\bW^{-1}(\by-\mathbf p)$. Hvert steg er en vektet minste kvadraters regresjon – derav navnet IRLS.</li></ol>
<p><b>Betydning:</b> Score-likningene $\sum_ix_i(y_i-\hat p_i)=0$ sier blant annet at $\sum_i\hat p_i=\sum_iy_i$: forventet antall i klasse 1 er lik observert antall. Asymptotisk er $\hat\beta\approx N(\beta,(\bX^T\bW\bX)^{-1})$ (formelarket 6e), som gir z-verdiene i R-utskriften.</p></div>
<p>Hvis klassene er <b>perfekt separerbare</b>, finnes ikke ML-estimatet ($|\hat\beta|\to\infty$). Regularisering (4.4.4) løser dette: maksimer $\ell(\beta)-\lambda\sum_j|\beta_j|$ (lasso) eller $-\lambda\sum\beta_j^2$ (ridge).</p>
<p><b>Avvik (deviance):</b> $-2\ell(\hat\beta)$. Forskjellen i avvik mellom nøstede modeller er tilnærmet $\chi^2$ med frihetsgrader lik forskjellen i antall parametre. R kaller dette «Residual deviance».</p>

<h2>Logistisk regresjon eller LDA? (ESL 4.4.5)</h2>
<p>Begge gir lineære log-odds. LDA maksimerer den <i>fulle</i> likelihooden $\prod f(x_i,g_i)$, logistisk den <i>betingede</i> $\prod\Pr(g_i\mid x_i)$. Hvis normalantakelsen stemmer, er LDA mer effektiv (opptil ca. 30 % lavere varians). Hvis ikke – f.eks. med kategoriske kovariater eller uteliggere – er logistisk regresjon tryggere. I praksis gir de ofte svært like resultater.</p>

<h2>Evaluering: forvirringsmatrise, ROC og AUC</h2>
<div class="def"><b>Definisjoner</b> (klassifiser som positiv når $\hat p(x)\gt \tau$)<br>
Sensitivitet = sann positiv rate TPR $=\dfrac{\mathrm{TP}}{\mathrm{TP}+\mathrm{FN}}$. Spesifisitet $=\dfrac{\mathrm{TN}}{\mathrm{TN}+\mathrm{FP}}$. Falsk positiv rate FPR $=1-$spesifisitet $=\dfrac{\mathrm{FP}}{\mathrm{FP}+\mathrm{TN}}$.<br>
<b>ROC-kurven:</b> la $\tau$ gå fra 1 til 0 og plott TPR$(\tau)$ mot FPR$(\tau)$. Kurven starter i $(0,0)$ og ender i $(1,1)$.<br>
<b>AUC:</b> arealet under ROC-kurven. 1 = perfekt, 0,5 = tilfeldig gjetting (diagonalen). Ekvivalent: sannsynligheten for at en tilfeldig valgt positiv får høyere $\hat p$ enn en tilfeldig valgt negativ.</div>
<p>ROC og AUC er uavhengige av terskelvalget og av klassebalansen. Krysser to ROC-kurver hverandre, kan ingen av modellene sies å være best for alle terskler (eksamen 2025 3a); da er AUC et oppsummerende mål, men ikke hele historien. Høy AUC betyr ikke nødvendigvis en god klassifikator i praksis – sammenlign med feilklassifiseringsrate og domenekrav (eksamen 2024 3b, 2026 2c). Lift-kurver (eksamen 2019, 2020) viser hvor mye bedre enn tilfeldig modellen gjør det i den andelen som rangeres høyest.</p>
`,
examples: R`
<h2>Eksempel 1 (intuisjon): sannsynlighet og terskel fra en R-utskrift</h2>
<div class="callout gen small">Tall konstruert for plattformen, i samme stil som eksamen 2024 3a.</div>
<p>Modell: $\log\frac{p}{1-p}=-6{,}0+0{,}030\cdot\texttt{glucose}+0{,}12\cdot\texttt{pregnant}$. For glucose 150 og pregnant 2: lineær prediktor $\eta=-6{,}0+4{,}5+0{,}24=-1{,}26$, $p=\frac{e^{-1{,}26}}{1+e^{-1{,}26}}=\frac{0{,}284}{1{,}284}\approx0{,}221$.</p>
<p>Terskel for $p=0{,}5$ (dvs. $\eta=0$) med pregnant 2: $0{,}030\cdot g=6{,}0-0{,}24$ ⇒ $g=192$. Oddsratio for 10 enheter glukose: $e^{0{,}30}\approx1{,}35$ – oddsen øker med 35 %.</p>

<h2>Eksempel 2 (universitetsnivå): ROC og AUC for hånd</h2>
<p>Seks observasjoner med $\hat p$ og sann klasse: $(0{,}9;1),(0{,}8;1),(0{,}7;0),(0{,}6;1),(0{,}4;0),(0{,}2;0)$. Tre positive, tre negative. Senk terskelen gjennom hver verdi:</p>
<table><thead><tr><th>Terskel ($\hat p\ge$)</th><th>TP</th><th>FP</th><th>TPR</th><th>FPR</th></tr></thead><tbody>
<tr><td>&gt;0,9</td><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0,9</td><td>1</td><td>0</td><td>1/3</td><td>0</td></tr><tr><td>0,8</td><td>2</td><td>0</td><td>2/3</td><td>0</td></tr><tr><td>0,7</td><td>2</td><td>1</td><td>2/3</td><td>1/3</td></tr><tr><td>0,6</td><td>3</td><td>1</td><td>1</td><td>1/3</td></tr><tr><td>0,4</td><td>3</td><td>2</td><td>1</td><td>2/3</td></tr><tr><td>0,2</td><td>3</td><td>3</td><td>1</td><td>1</td></tr></tbody></table>
<p>Arealet: fra FPR 0 til 1/3 er TPR 2/3 (areal 2/9); fra 1/3 til 1 er TPR 1 (areal 2/3). AUC $=2/9+6/9=8/9\approx0{,}89$. Kontroll med parvis tolkning: av $3\cdot3=9$ par (positiv, negativ) er det bare paret (0,6; 0,7) der den negative rangeres høyest, så AUC $=8/9$.</p>

<h2>Eksempel 3: LDA i én dimensjon</h2>
<p>Klasse 1: $\hat\mu_1=4$, klasse 0: $\hat\mu_0=1$, $\hat\sigma^2=2{,}25$, $\hat\pi_1=0{,}3$. Grensen: $\log\frac{0{,}3}{0{,}7}+\frac{(\mu_1-\mu_0)}{\sigma^2}x-\frac{\mu_1^2-\mu_0^2}{2\sigma^2}=0$ ⇒ $-0{,}847+1{,}333x-3{,}333=0$ ⇒ $x=3{,}14$. Uten skjevhet i a priori-sannsynlighetene ville grensen vært midtpunktet 2,5; den lave $\pi_1$ flytter grensen mot klasse 1.</p>
`,
connections: R`
<ul><li><b>Modul 1:</b> Alle metodene er forsøk på å etterligne Bayes-klassifikatoren.</li>
<li><b>Modul 2:</b> Logistisk regresjon tolkes som lineær regresjon (på log-odds-skala); IRLS er gjentatt WLS.</li>
<li><b>Modul 4:</b> Ridge/lasso-logistisk regresjon (eksamen 2020, 2026).</li>
<li><b>Modul 6 og 8:</b> Additiv logistisk regresjon erstatter $\beta_jx_j$ med $f_j(x_j)$ (formelarket 4d; eksamen 2022 3f).</li>
<li><b>Modul 8–11:</b> Klassifikasjonstrær, random forests, boosting og nevrale nett gir ikke-lineære grenser; ROC/AUC brukes til å sammenligne dem.</li>
<li><b>Bias–varians:</b> Full QDA har mange parametre og høy varians; diagonal QDA og LDA er to forskjellige måter å redusere variansen på (eksamen 2025 3b).</li></ul>
`,
summary: R`
<h2>Viktigste formler</h2>
<div class="formula-box">$$\delta_k^{\rm LDA}(x)=x^T\Sigma^{-1}\mu_k-\tfrac12\mu_k^T\Sigma^{-1}\mu_k+\log\pi_k,\qquad \delta_k^{\rm QDA}(x)=-\tfrac12\log|\Sigma_k|-\tfrac12(x-\mu_k)^T\Sigma_k^{-1}(x-\mu_k)+\log\pi_k$$
$$p(x)=\frac{e^{\beta_0+x^T\beta}}{1+e^{\beta_0+x^T\beta}},\quad \frac{\partial\ell}{\partial\beta}=\bX^T(\by-\mathbf p),\quad \frac{\partial^2\ell}{\partial\beta\partial\beta^T}=-\bX^T\bW\bX$$
$$\#\text{par}:\ p+1\ (\text{logist.}),\ 1+2p+\tfrac{p(p+1)}2\ (\text{LDA}),\ 4p+1\ (\text{diag. QDA}),\ p^2+3p+1\ (\text{QDA})$$
$$\mathrm{TPR}=\tfrac{\mathrm{TP}}{\mathrm{TP}+\mathrm{FN}},\qquad \mathrm{FPR}=\tfrac{\mathrm{FP}}{\mathrm{FP}+\mathrm{TN}}$$</div>
<h2>Du må kunne forklare</h2><ul><li>Hvorfor LDA-grensen er lineær og QDA-grensen kvadratisk.</li><li>Logistisk vs. LDA.</li><li>ROC-konstruksjon, AUC og hvorfor kryssende kurver gjør rangering vanskelig.</li><li>Hvorfor en koeffisient kan endre signifikans når andre kovariater legges til (eksamen 2024 3b).</li></ul>
<h2>Du må kunne regne ut</h2><ul><li>Sannsynlighet, oddsratio og terskelverdi fra en logistisk modell.</li><li>LDA/QDA-grenser og parametertelling.</li><li>En liten ROC-kurve og AUC.</li><li>Gradient og Hessian for logistisk log-likelihood.</li></ul>
<h2>Typiske eksamensfeller</h2><ul><li>Tolke $\beta_j$ som endring i sannsynlighet (den er endring i log-odds).</li><li>Bytte om aksene i ROC-plottet.</li><li>Telle LDA-parametre uten de to forventningsvektorene eller med to kovariansmatriser.</li><li>Påstå at flere parametre alltid gir mer fleksibel grense (LDA har flere parametre enn diagonal QDA, men lineær grense).</li></ul>
`,
exercises: [
{ id: 'm05-1', level: 1, title: 'Tolkning av logistiske koeffisienter', q: R`<p>En modell for mislighold har koeffisient $0{,}0055$ for saldo (kr 1000) og $-0{,}65$ for dummyen «student». (a) Tolk begge. (b) Hva er oddsratioen for en saldoøkning på 100 (tusen kr)?</p>`, sol: R`<p>(a) Saldo: én enhet høyere saldo øker log-oddsen for mislighold med 0,0055, alt annet likt (oddsen ganges med $e^{0{,}0055}\approx1{,}0055$). Student: ved samme saldo har studenter log-odds 0,65 lavere enn ikke-studenter, dvs. oddsen ganges med $e^{-0{,}65}\approx0{,}52$. (b) $e^{0{,}55}\approx1{,}73$.</p>` },
{ id: 'm05-2', level: 1, title: 'Sensitivitet og spesifisitet', q: R`<p>Forvirringsmatrise for 1000 testpersoner: TP = 80, FN = 20, FP = 90, TN = 810. Beregn sensitivitet, spesifisitet, FPR, feilklassifiseringsrate og positiv prediktiv verdi. Hvorfor kan feilklassifiseringsraten være misvisende her?</p>`, sol: R`<p>Sensitivitet 80/100 = 0,80. Spesifisitet 810/900 = 0,90. FPR 0,10. Feilrate (20+90)/1000 = 0,11. PPV 80/170 = 0,47. Bare 10 % er positive; en klassifikator som alltid sier «negativ» har feilrate 0,10 – lavere enn denne! Feilraten skjuler at vi bryr oss mest om å finne de positive.</p>` },
{ id: 'm05-3', level: 2, title: 'ROC og AUC', q: R`<p>Fem positive og fem negative har $\hat p$: positive $\{0{,}95;\,0{,}85;\,0{,}6;\,0{,}55;\,0{,}3\}$, negative $\{0{,}7;\,0{,}5;\,0{,}4;\,0{,}2;\,0{,}1\}$. (a) Beregn AUC med parvis-tolkningen. (b) Hvilket punkt på ROC-kurven svarer til terskel 0,5 ($\hat p\ge0{,}5$ gir positiv)?</p>`, sol: R`<p>(a) For hver positiv: antall negative med lavere $\hat p$: 0,95 → 5; 0,85 → 5; 0,6 → 4 (alle unntatt 0,7); 0,55 → 4; 0,3 → 2 (0,2 og 0,1). Sum 20 av 25 par: AUC = 0,80.</p><p>(b) Positive klassifisert positivt: 0,95; 0,85; 0,6; 0,55 ⇒ TPR = 4/5 = 0,8. Negative med $\hat p\ge0{,}5$: 0,7 og 0,5 ⇒ FPR = 2/5 = 0,4. Punkt $(0{,}4;\,0{,}8)$.</p>` },
{ id: 'm05-4', level: 2, title: 'Parametertelling', q: R`<p>Tre klasser og $p=10$ kovariater. Tell parametrene i (a) multinomisk logistisk regresjon, (b) LDA, (c) QDA, (d) diagonal QDA.</p>`, sol: R`<p>(a) $(K-1)(p+1)=2\cdot11=22$. (b) $K-1$ a priori + $Kp$ forventninger + $p(p+1)/2$ = $2+30+55=87$. (c) $2+30+3\cdot55=197$. (d) $2+30+3\cdot10=62$.</p>` },
{ id: 'm05-5', level: 3, title: 'Logistisk regresjon: score og Newton', q: R`<p>Modell uten kovariater: $\Pr(Y=1)=p=e^{\beta_0}/(1+e^{\beta_0})$, og $\sum y_i=m$ av $N$. (a) Finn $\hat\beta_0$ fra score-likningen. (b) Finn den observerte informasjonen og den asymptotiske variansen til $\hat\beta_0$. (c) Utfør ett Newton–Raphson-steg fra $\beta_0=0$ når $N=100$, $m=20$.</p>`, sol: R`<p>(a) Score $\sum(y_i-p)=m-Np=0$ ⇒ $\hat p=m/N$, $\hat\beta_0=\log\frac{m}{N-m}$.</p><p>(b) $-\partial^2\ell/\partial\beta_0^2=Np(1-p)$, så $\Var\hat\beta_0\approx\frac1{N\hat p(1-\hat p)}=\frac{N}{m(N-m)}$.</p><p>(c) Ved $\beta_0=0$: $p=0{,}5$, score $=20-50=-30$, informasjon $=100\cdot0{,}25=25$. $\beta_0^{(1)}=0+(-30)/25=-1{,}2$. Sann løsning $\log(20/80)=-1{,}386$; neste steg: $p=e^{-1{,}2}/(1+e^{-1{,}2})=0{,}2315$, score $=20-23{,}15=-3{,}15$, info $=17{,}79$, $\beta_0^{(2)}=-1{,}2-0{,}177=-1{,}377$. Rask (kvadratisk) konvergens.</p>` },
{ id: 'm05-6', level: 3, title: 'Eksamenstrening: LDA-grense og frihetsgrader', q: R`<p>To klasser med $X\mid G=k\sim N_2(\mu_k,\Sigma)$, $\mu_1=(2,1)^T$, $\mu_0=(0,0)^T$, $\Sigma=\begin{pmatrix}1&0{,}5\\0{,}5&1\end{pmatrix}$, $\pi_1=\pi_0=1/2$. (a) Finn LDA-grensen. (b) Klassifiser $x=(1,0)$. (c) Hvor mange parametre har modellen, og hvor mange har logistisk regresjon med de samme kovariatene? (d) Hvis $N=40$, hvilken modell ville du forventet har lavest varians, og når ville du likevel foretrukket logistisk regresjon?</p>`, sol: R`<p>(a) $\Sigma^{-1}=\frac1{0{,}75}\begin{pmatrix}1&-0{,}5\\-0{,}5&1\end{pmatrix}$. $\mathbf w=\Sigma^{-1}(\mu_1-\mu_0)=\frac1{0{,}75}(2-0{,}5,\;-1+1)^T=(2,\,0)^T$. Konstant: $-\frac12(\mu_1+\mu_0)^T\mathbf w=-\frac12(2\cdot2+1\cdot0)=-2$. Grense: $2x_1-2=0$, dvs. $x_1=1$.</p><p>(b) $x=(1,0)$ ligger på grensen: log-odds $=0$, sannsynlighet 1/2 – uavgjort.</p><p>(c) LDA: $1+2\cdot2+3=8$. Logistisk: 3.</p><p>(d) Selv om LDA har flere parametre, bruker den hele fordelingen til $X$ og er mer effektiv hvis normalantakelsen holder. Logistisk regresjon er å foretrekke hvis kovariatene er tydelig ikke-normale (skjeve, kategoriske) eller har uteliggere.</p>` }
],
bookExercises: [
 { label: 'ESL 4.1', note: 'maksimer $a^TBa$ gitt $a^TWa=1$ (egenvektorargument)', sol: [{ t: 'Berit', url: L + 'esl_ch4_ex1_berit.pdf' }] },
 { label: 'ESL 4.2', note: 'LDA og regresjon på koder; i b–c skal $\\mu_1,\\mu_2$ være estimerte', sol: [{ t: 'yuhangzhou88', url: 'https://yuhangzhou88.github.io/ESL_Solution/ESL-Solution/4-Linear-Methods-for-Classification/ex4-2/' }, { t: 'løsningsmanual', url: 'https://waxworksmath.com/Authors/G_M/Hastie/WriteUp/Weatherwax_Epstein_Hastie_Solution_Manual.pdf' }] },
 { label: 'ISLR 4.9, 4.13 (uten KNN), 4.14 (a–f)', note: 'odds, Weekly- og Auto-data', sol: [{ t: '4.9', url: L + 'islr2_4_9.pdf' }, { t: '4.13 (R)', url: L + 'islr2_4_13.r' }] },
 { label: 'Ekstraoppgave 6', note: '', sol: [{ t: 'Vera', url: L + 'extra_6_vera.pdf' }] },
 { label: 'Oblig 2 2026, oppgave 3a–c', note: 'logistisk regresjon, LDA og QDA på vertebral-data', sol: [] }
],
examRefs: ['2026-2', '2025-2', '2025-3', '2024-3', '2023-2', '2022-3', '2020-1abc', '2019-1', '2018-1'],
checklist: [
 'Jeg kan forklare maskering ved regresjon på indikatorer.',
 'Jeg kan utlede LDA-grensen og vise at den er lineær.',
 'Jeg kan skrive opp QDA og diagonal QDA og vise at grensen er kvadratisk.',
 'Jeg kan telle parametre i logistisk, LDA, QDA og diagonal QDA.',
 'Jeg kan tolke logistiske koeffisienter og beregne sannsynligheter og terskler.',
 'Jeg kan utlede score-likningene og Hessian for logistisk regresjon.',
 'Jeg kan konstruere en ROC-kurve og beregne AUC.'
],
quiz: [
 { q: 'I LDA er beslutningsgrensen mellom to klasser lineær fordi', opts: ['klassene har lik forventning', 'kovariansmatrisene er like, så kvadratleddene i $x$ kansellerer', 'a priori-sannsynlighetene er like', 'dataene er standardisert'], a: 1, expl: '$x^T\\Sigma^{-1}x$ forekommer i begge log-tettheter og forsvinner i differansen.' },
 { q: 'Hvor mange parametre har full QDA med to klasser og $p=4$?', opts: ['29', '25', '17', '15'], a: 0, expl: '$p^2+3p+1=16+12+1=29$.' },
 { q: 'Koeffisienten 0,4 i en logistisk modell betyr at én enhets økning i $x_j$', opts: ['øker sannsynligheten med 0,4', 'ganger oddsen med $e^{0{,}4}\\approx1{,}49$', 'ganger sannsynligheten med 1,49', 'øker oddsen med 0,4'], a: 1, expl: 'Koeffisienten er endring i log-odds.' },
 { q: 'En ROC-kurve plotter', opts: ['spesifisitet mot sensitivitet', 'sann positiv rate mot falsk positiv rate', 'presisjon mot recall', 'feilrate mot terskel'], a: 1, expl: 'y-aksen er TPR (sensitivitet), x-aksen er FPR = 1 − spesifisitet.' },
 { q: 'Gradienten til logistisk log-likelihood er', opts: ['$\\bX^T\\bW\\bX$', '$\\bX^T(\\by-\\mathbf p)$', '$\\by-\\bX\\beta$', '$\\sum p_i(1-p_i)$'], a: 1, expl: 'Deriver $y_i\\beta^Tx_i-\\log(1+e^{\\beta^Tx_i})$.' },
 { q: 'AUC = 0,5 betyr', opts: ['perfekt klassifikator', 'like god som tilfeldig rangering', 'halvparten feilklassifisert ved terskel 0,5', 'at modellen er overtilpasset'], a: 1, expl: 'Diagonalen i ROC-plottet har areal 0,5.' }
]
});
})();
