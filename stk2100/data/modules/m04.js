(function () {
const R = String.raw;
const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
const L = U + 'v26/undervisningsmateriell/losningsforslag/';
window.STK.modules.push({
id: 'm04', num: 4, title: 'Regularisering, PCA og prinsipalkomponentregresjon', short: 'Ridge, lasso, PCR',
eslShort: 'ESL 3.4 (unntatt 3.4.4), 3.5.1', deps: ['m02', 'm03'],
esl: R`3.4 Shrinkage Methods (s. 61): 3.4.1 Ridge (s. 61), 3.4.2 Lasso (s. 68), 3.4.3 Discussion: Subset Selection, Ridge Regression and the Lasso (s. 69). 3.5.1 Principal Components Regression (s. 79). <span class="faint">3.4.4 Least Angle Regression (s. 73) er unntatt alle år. 3.5.2 PLS og 3.6 (s. 82) var med i 2024; 3.6 også i 2025. 18.4 ($L_1$-regularisert klassifikasjon i høy dimensjon) var med i 2024.</span>`,
islr: R`6.2 (Shrinkage Methods), 6.3 (Dimension Reduction Methods), 12.2 (Principal Components Analysis).`,
lectures: [{ label: 'STK2100-4: Linear models for regression, Part II (v26)', url: U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-4.pdf' }],
intro: R`<p>Når det er mange kovariater, eller de er sterkt korrelerte, får minste kvadrater stor varians. Denne modulen handler om å <b>bytte litt bias mot mye mindre varians</b> på en kontinuerlig måte: ridge krymper alle koeffisienter mot null, lasso krymper og setter noen eksakt lik null, og prinsipalkomponentregresjon (PCR) projiserer på de retningene i kovariatrommet med mest variasjon. Regularisering har vært eksamenstema i 2017, 2018, 2020, 2022 og 2026.</p>`,
goals: [
 'Utlede ridge-estimatoren $(\\bX^T\\bX+\\lambda\\bI)^{-1}\\bX^T\\by$ og forklare hvorfor kovariatene standardiseres og skjæringsleddet ikke straffes.',
 'Analysere ridge og lasso i det ortonormale tilfellet (proporsjonal krymping vs. myk terskling).',
 'Forklare geometrisk hvorfor lasso gir eksakte nuller og ridge ikke gjør det.',
 'Uttrykke ridge via singulærverdidekomposisjonen og regne ut $\\mathrm{df}(\\lambda)=\\sum_j d_j^2/(d_j^2+\\lambda)$.',
 'Utlede prinsipalkomponenter som egenvektorer av kovariansmatrisen og forklare PCR.',
 'Forklare hvordan $\\lambda$ og antall komponenter velges med kryssvalidering.'
],
prereq: ['Modul 2 (OLS, hattmatrise) og del A av denne modulen (CV, frihetsgrader).', 'Egenverdier, egenvektorer og spektraldekomposisjon av symmetriske matriser (MAT1120).', 'Lagrange-multiplikatorer (MAT1110).', 'Singulærverdidekomposisjon (se Matematisk fundament).'],
intuition: R`
<h2>Problemet med mange kovariater</h2>
<p>Tenk på en porteføljeforvalter som estimerer forventet avkastning for 100 aksjer fra noen få års data. De estimerte koeffisientene blir ekstreme og hopper fra periode til periode – estimatene har enorm varians. En kjent løsning i finans er å «krympe» estimatene mot et felles gjennomsnitt. Ridge-regresjon gjør akkurat dette: den trekker koeffisientene mot null, slik at ekstreme verdier dempes.</p>
<h2>Tre strategier</h2>
<ul><li><b>Ridge ($L_2$):</b> straff $\lambda\sum\beta_j^2$. Alle koeffisienter krympes, ingen blir null. Spesielt nyttig når kovariatene er korrelerte: ridge fordeler effekten mellom dem i stedet for å gi én stor positiv og én stor negativ koeffisient.</li>
<li><b>Lasso ($L_1$):</b> straff $\lambda\sum|\beta_j|$. Krymper og gjør <i>variabelutvalg</i> – en sparsom, tolkbar modell.</li>
<li><b>PCR:</b> lag nye kovariater (prinsipalkomponenter) som er ukorrelerte og ordnet etter varians, og bruk bare de $M$ første. Kaster bort retninger med lite variasjon, der koeffisientene ville vært dårlig bestemt.</li></ul>
<p>I alle tre styrer en tuningparameter ($\lambda$ eller $M$) avveiningen mellom bias og varians, og den velges med kryssvalidering.</p>
`,
theory: R`
<h2>Ridge-regresjon (ESL 3.4.1)</h2>
<div class="def"><b>Definisjon</b><br>$\hat\beta^{\rm ridge}=\argmin_\beta\Big\{\sum_{i=1}^N\big(y_i-\beta_0-\sum_{j=1}^px_{ij}\beta_j\big)^2+\lambda\sum_{j=1}^p\beta_j^2\Big\}$, $\lambda\ge0$.<br>Ekvivalent: minimer RSS gitt $\sum\beta_j^2\le t$ (det finnes en én-til-én-sammenheng mellom $\lambda$ og $t$).</div>
<p><b>Standardisering:</b> Straffen er ikke skalainvariant – å måle en kovariat i gram i stedet for kilo endrer hvor mye den straffes. Kovariatene standardiseres derfor før tilpasning (glmnet gjør det automatisk). <b>Skjæringsleddet straffes ikke</b>; ellers ville det å legge en konstant til $y$ endre prediksjonene på en annen måte enn en ren forskyvning.</p>
<div class="deriv"><div class="head"><b>Utledning.</b> Vil vise: med sentrerte kovariater er $\hat\beta_0=\bar y$ og $\hat\beta=(\bX^T\bX+\lambda\bI)^{-1}\bX^T\by$ ($\bX$ uten kolonne av enere). Regler: matrisederivasjon som i OLS.</div>
<ol><li>Med $\sum_ix_{ij}=0$ for alle $j$: $\partial/\partial\beta_0$ gir $-2\sum_i(y_i-\beta_0-x_i^T\beta)=-2(N\bar y-N\beta_0)=0$ ⇒ $\hat\beta_0=\bar y$. (Eksamen 2017 3b og 2018/2022 2a: sentrering gjør at skjæringsleddet skilles fra resten.)</li>
<li>Sett inn og skriv på matriseform med sentrert $\by$: $\mathrm{PRSS}(\beta)=(\by-\bX\beta)^T(\by-\bX\beta)+\lambda\beta^T\beta$.</li>
<li>Deriver: $-2\bX^T\by+2\bX^T\bX\beta+2\lambda\beta=\mathbf0$.</li>
<li>$(\bX^T\bX+\lambda\bI)\beta=\bX^T\by$ ⇒ $\hat\beta^{\rm ridge}=(\bX^T\bX+\lambda\bI)^{-1}\bX^T\by$.</li></ol>
<p><b>Betydning:</b> For $\lambda\gt 0$ er $\bX^T\bX+\lambda\bI$ alltid inverterbar (alle egenverdier $\ge\lambda\gt 0$), også når $p\gt N$ eller kovariatene er kolineære. Ridge ble opprinnelig innført nettopp for å håndtere singulære $\bX^T\bX$.</p></div>

<h3>Ridge via SVD og frihetsgrader</h3>
<p>Skriv $\bX=\mathbf U\mathbf D\mathbf V^T$ (SVD), med $\mathbf U$ ($N\times p$) og $\mathbf V$ ($p\times p$) ortonormale kolonner og $d_1\ge\dots\ge d_p\ge0$. Da er</p>
$$\bX\hat\beta^{\rm ls}=\sum_{j=1}^p\mathbf u_j\mathbf u_j^T\by,\qquad \bX\hat\beta^{\rm ridge}=\sum_{j=1}^p\mathbf u_j\frac{d_j^2}{d_j^2+\lambda}\mathbf u_j^T\by.$$
<p>Ridge krymper koordinatene langs $\mathbf u_j$ med faktoren $d_j^2/(d_j^2+\lambda)$ – mest i retninger med liten $d_j$, altså retninger med lite variasjon i kovariatene. Det er de retningene der OLS-koeffisientene er dårligst bestemt. De effektive frihetsgradene er</p>
$$\mathrm{df}(\lambda)=\tr\big[\bX(\bX^T\bX+\lambda\bI)^{-1}\bX^T\big]=\sum_{j=1}^p\frac{d_j^2}{d_j^2+\lambda},$$
<p>som er $p$ for $\lambda=0$ og går mot 0 når $\lambda\to\infty$.</p>

<h3>Det ortonormale tilfellet</h3>
<div class="thm"><b>Resultat</b> (formelarkets skalering, $\bX^T\bX=\bI$)<br>Ridge: $\hat\beta_j^{\rm ridge}=\dfrac{\hat\beta_j}{1+\lambda}$. Lasso: $\hat\beta_j^{\rm lasso}=\mathrm{sign}(\hat\beta_j)\big(|\hat\beta_j|-\lambda/2\big)_+$. Beste delmengde av størrelse $M$: $\hat\beta_jI\big(|\hat\beta_j|\ge|\hat\beta_{(M)}|\big)$ (hard terskel). Her er $\hat\beta_j$ OLS-estimatet.</div>
<div class="deriv"><div class="head"><b>Utledning.</b> Med $\bX^T\bX=\bI$ er $\hat\beta=\bX^T\by$ og $\lVert\by-\bX\beta\rVert^2=\lVert\by-\bX\hat\beta\rVert^2+\lVert\hat\beta-\beta\rVert^2$ (Pythagoras: $\by-\bX\hat\beta$ står vinkelrett på kolonnerommet). Problemet skiller seg i $p$ endimensjonale problemer.</div>
<ol><li>Ridge: minimer $(\hat\beta_j-b)^2+\lambda b^2$. Derivert: $-2(\hat\beta_j-b)+2\lambda b=0$ ⇒ $b=\hat\beta_j/(1+\lambda)$.</li>
<li>Lasso: minimer $g(b)=(\hat\beta_j-b)^2+\lambda|b|$. For $b\gt 0$: $g'(b)=-2(\hat\beta_j-b)+\lambda=0$ ⇒ $b=\hat\beta_j-\lambda/2$, gyldig bare hvis $\hat\beta_j\gt \lambda/2$. Symmetrisk for $b\lt 0$. Ellers ligger minimum i knekkpunktet $b=0$ (subderivert $[-\lambda,\lambda]$ inneholder $2\hat\beta_j$ når $|\hat\beta_j|\le\lambda/2$).</li></ol>
<p><b>Betydning:</b> Ridge krymper proporsjonalt; lasso trekker alle koeffisienter like mye mot null og setter små koeffisienter eksakt lik null.</p></div>
<div class="deriv"><div class="head"><b>Bias og varians for ridge i det ortonormale tilfellet</b> (eksamen 2017 3c). Antakelse: $\Var\by=\sigma^2\bI$.</div>
<p>$\hat\beta^{\rm ridge}=\frac1{1+\lambda}\bX^T\by$. $\E\hat\beta^{\rm ridge}=\frac{\beta}{1+\lambda}$, så bias $=-\frac{\lambda}{1+\lambda}\beta$. $\Var\hat\beta^{\rm ridge}=\frac{\sigma^2}{(1+\lambda)^2}\bI$. Total MSE:
$$\mathrm{MSE}(\lambda)=\frac{p\sigma^2+\lambda^2\lVert\beta\rVert^2}{(1+\lambda)^2}.$$
Derivert i $\lambda=0$ er $-2p\sigma^2\lt 0$, så litt krymping reduserer alltid MSE. Minimum ved $\lambda^*=p\sigma^2/\lVert\beta\rVert^2$ (sjekk ved derivasjon) – mye krymping når signalet er svakt i forhold til støyen.</p></div>

<h2>Lasso (ESL 3.4.2–3.4.3)</h2>
<div class="def"><b>Definisjon</b><br>$\hat\beta^{\rm lasso}=\argmin_\beta\big\{\sum_i(y_i-\beta_0-x_i^T\beta)^2+\lambda\sum_j|\beta_j|\big\}$. Ingen lukket form generelt; løses med koordinatvis nedstigning eller LAR (3.4.4, ikke pensum). Antall ikke-null koeffisienter er et godt anslag på frihetsgradene.</div>
<p><b>Geometri:</b> I begrensningsformen er mulige $\beta$ en ruter ($\sum|\beta_j|\le t$) for lasso og en sirkel ($\sum\beta_j^2\le t$) for ridge. Nivåkurvene til RSS er ellipser rundt $\hat\beta^{\rm ls}$. Ellipsen treffer ofte ruteren i et hjørne – der en koordinat er null. Sirkelen har ingen hjørner.</p>
<svg class="svgfig" viewBox="0 0 520 220" width="520" role="img" aria-label="Lasso- og ridge-begrensning med RSS-ellipser"><g transform="translate(130,110)"><line x1="-100" y1="0" x2="110" y2="0" stroke="currentColor" opacity=".4"/><line x1="0" y1="95" x2="0" y2="-95" stroke="currentColor" opacity=".4"/><polygon points="55,0 0,-55 -55,0 0,55" fill="#1f5c73" fill-opacity=".18" stroke="#1f5c73"/><ellipse cx="62" cy="-78" rx="48" ry="24" transform="rotate(-25 62 -78)" fill="none" stroke="#a33a3a"/><ellipse cx="62" cy="-78" rx="80" ry="40" transform="rotate(-25 62 -78)" fill="none" stroke="#a33a3a" opacity=".6"/><circle cx="0" cy="-55" r="4" fill="#a33a3a"/><circle cx="62" cy="-78" r="3" fill="currentColor"/><text x="68" y="-82" font-size="12" fill="currentColor">β̂ (OLS)</text><text x="-95" y="85" font-size="13" fill="currentColor">Lasso</text></g>
<g transform="translate(390,110)"><line x1="-100" y1="0" x2="110" y2="0" stroke="currentColor" opacity=".4"/><line x1="0" y1="95" x2="0" y2="-95" stroke="currentColor" opacity=".4"/><circle cx="0" cy="0" r="55" fill="#1f5c73" fill-opacity=".18" stroke="#1f5c73"/><ellipse cx="62" cy="-78" rx="56" ry="28" transform="rotate(-25 62 -78)" fill="none" stroke="#a33a3a"/><ellipse cx="62" cy="-78" rx="85" ry="43" transform="rotate(-25 62 -78)" fill="none" stroke="#a33a3a" opacity=".6"/><circle cx="20" cy="-51" r="4" fill="#a33a3a"/><circle cx="62" cy="-78" r="3" fill="currentColor"/><text x="-95" y="85" font-size="13" fill="currentColor">Ridge</text></g></svg>
<p class="figcap">Skisse: Lasso-løsningen havner i hjørnet der $\beta_1=0$; ridge-løsningen har begge koordinatene forskjellige fra null.</p>
<p><b>Generalisering:</b> Formelarket skriver straffen som $\lambda\sum|\beta_j|^q$, med $q=2$ ridge og $q=1$ lasso (eksamen 2026 2a). $q\lt 1$ gir ikke-konvekse problemer; $q=0$ tilsvarer delmengdeseleksjon. <b>Elastisk nett:</b> $\lambda\sum_j\big(\alpha\beta_j^2+(1-\alpha)|\beta_j|\big)$ – velger variabler som lasso, men håndterer grupper av korrelerte kovariater som ridge (i glmnet er alpha=1 lasso og alpha=0 ridge, med motsatt konvensjon av ESL).</p>
<p><b>Bayesiansk tolkning:</b> Med $\beta_j$ uavhengig $N(0,\tau^2)$ a priori og normalfordelte feil er ridge-estimatet posterior-modus (og -forventning) med $\lambda=\sigma^2/\tau^2$. Lasso tilsvarer en dobbelteksponensiell (Laplace) prior.</p>
<p><b>Logistisk regresjon</b> kan regulariseres på samme måte (formelarket 4a): man minimerer $-\ell(\beta)+\lambda\sum|\beta_j|^q$. Lasso-logistisk regresjon gjør variabelutvalg blant tusenvis av gener (eksamen 2020) og reduserer effektive frihetsgrader (eksamen 2026 2a).</p>

<h2>Prinsipalkomponenter (formelarket 1d, ESL 3.5.1)</h2>
<div class="deriv"><div class="head"><b>Vil vise:</b> Retningen $\mathbf a$ med $\mathbf a^T\mathbf a=1$ som maksimerer variansen $\mathbf a^T\bS\mathbf a$ av $z=\mathbf a^Tx$, er egenvektoren til den største egenverdien av kovariansmatrisen $\bS$. Antakelse: $\bS$ symmetrisk positivt semidefinit. Regel: Lagrange-multiplikator.</div>
<ol><li>Lagrange-funksjon: $\mathcal L(\mathbf a,\gamma)=\mathbf a^T\bS\mathbf a-\gamma(\mathbf a^T\mathbf a-1)$.</li>
<li>Deriver: $2\bS\mathbf a-2\gamma\mathbf a=\mathbf0$ ⇒ $\bS\mathbf a=\gamma\mathbf a$: $\mathbf a$ er en egenvektor og $\gamma$ en egenverdi.</li>
<li>Variansen er da $\mathbf a^T\bS\mathbf a=\gamma\mathbf a^T\mathbf a=\gamma$, så den maksimeres av største egenverdi $\gamma_1$.</li>
<li>Neste komponent: maksimer under tilleggskravet $\mathbf a^T\mathbf a_1=0$. Løsningen er egenvektoren til nest største egenverdi, osv.</li></ol>
<p><b>Betydning:</b> Komponentene $z_k=\mathbf a_k^Tx$ er ukorrelerte, og varians forklart av komponent $k$ er $\gamma_k/\sum_j\gamma_j$. Med SVD $\bX=\mathbf U\mathbf D\mathbf V^T$ av sentrert $\bX$ er $\mathbf a_k=\mathbf v_k$ og $\gamma_k=d_k^2/N$.</p></div>
<div class="def"><b>Prinsipalkomponentregresjon (PCR)</b><br>Standardiser kovariatene, beregn $\mathbf z_m=\bX\mathbf v_m$, og regresser $\by$ på $\mathbf z_1,\dots,\mathbf z_M$. Fordi komponentene er ortogonale: $\hat\theta_m=\langle\mathbf z_m,\by\rangle/\langle\mathbf z_m,\mathbf z_m\rangle$ og $\hat\by^{\rm pcr}_{(M)}=\bar y\mathbf1+\sum_{m=1}^M\hat\theta_m\mathbf z_m$. Med $M=p$ får vi OLS.</div>
<p>PCR sammenlignet med ridge: ridge krymper retning $j$ med $d_j^2/(d_j^2+\lambda)$ (glatt), PCR beholder de $M$ største retningene helt og kaster resten (hard terskel). PCR antar implisitt at responsen varierer mest i de retningene der kovariatene varierer mest – noe som ikke trenger å stemme. $M$ velges med CV (ekstraoppgaven uke 9 i 2026).</p>
`,
examples: R`
<h2>Eksempel 1 (intuisjon): krymping i det ortonormale tilfellet</h2>
<p>OLS-estimater $\hat\beta=(3{,}0;\;-1{,}2;\;0{,}4)$ med $\bX^T\bX=\bI$ og $\lambda=1$ (formelarkets skalering):</p>
<table><thead><tr><th></th><th>$\beta_1$</th><th>$\beta_2$</th><th>$\beta_3$</th></tr></thead><tbody>
<tr><td>OLS</td><td>3,0</td><td>−1,2</td><td>0,4</td></tr>
<tr><td>Ridge $\hat\beta/(1+\lambda)$</td><td>1,5</td><td>−0,6</td><td>0,2</td></tr>
<tr><td>Lasso $\mathrm{sign}(\hat\beta)(|\hat\beta|-\lambda/2)_+$</td><td>2,5</td><td>−0,7</td><td>0</td></tr>
<tr><td>Beste delmengde $M=2$</td><td>3,0</td><td>−1,2</td><td>0</td></tr></tbody></table>
<p>Ridge halverer alt; lasso trekker fra 0,5 og nuller den minste; beste delmengde beholder de største uendret.</p>

<h2>Eksempel 2 (universitetsnivå): PCA for hånd</h2>
<p>To standardiserte kovariater med korrelasjon $\rho=0{,}8$: $\bS=\begin{pmatrix}1&0{,}8\\0{,}8&1\end{pmatrix}$. Egenverdiene løser $(1-\gamma)^2-0{,}64=0$ ⇒ $\gamma=1\pm0{,}8$, altså $1{,}8$ og $0{,}2$. Egenvektorer: $\mathbf a_1=\frac1{\sqrt2}(1,1)^T$, $\mathbf a_2=\frac1{\sqrt2}(1,-1)^T$.</p>
<p>Første komponent $z_1=(x_1+x_2)/\sqrt2$ forklarer $1{,}8/2=90\,\%$ av variansen. Hvis responsen faktisk avhenger av forskjellen $x_1-x_2$, vil PCR med $M=1$ kaste bort hele signalet – et eksempel på at PCR kan feile. Ridge ville krympet retning 2 med $d_2^2/(d_2^2+\lambda)$, men ikke fjernet den.</p>

<h2>Eksempel 3: frihetsgrader for ridge</h2>
<p>Med singulærverdier $d=(10,\,3,\,1)$ og $\lambda=1$: $\mathrm{df}=\frac{100}{101}+\frac{9}{10}+\frac{1}{2}=0{,}990+0{,}9+0{,}5=2{,}39$. Med $\lambda=9$: $0{,}917+0{,}5+0{,}1=1{,}52$.</p>
`,
connections: R`
<ul><li><b>Modul 2:</b> Gauss–Markov sier OLS er best <i>blant forventningsrette</i>; ridge viser at forventningsskjevhet kan lønne seg.</li>
<li><b>Del A (modellvalg):</b> $\lambda$ og $M$ velges med CV; $\mathrm{df}(\lambda)=\tr\bS_\lambda$ er et eksempel på effektive frihetsgrader.</li>
<li><b>Modul 4:</b> Regularisert logistisk regresjon (eksamen 2026 oppgave 2).</li>
<li><b>Modul 5:</b> Glattende splines er en ridge-lignende straff på krumning; $\mathrm{df}_\lambda=\tr\bS_\lambda$ igjen.</li>
<li><b>Modul 10:</b> Weight decay i nevrale nett er ridge-straff på vektene. Et nevralt nett med lineær aktivering er beslektet med regresjon på avledede retninger som PCR (eksamen 2021 3a).</li>
<li><b>Modul 11:</b> PCA brukes også før klustring for å redusere dimensjonen (eksamen 2020 1e).</li></ul>
`,
summary: R`
<h2>Viktigste formler</h2>
<div class="formula-box">$$\hat\beta^{\rm ridge}=(\bX^T\bX+\lambda\bI)^{-1}\bX^T\by,\quad \hat\beta_0=\bar y,\quad \mathrm{df}(\lambda)=\sum_j\frac{d_j^2}{d_j^2+\lambda}$$
$$\bX^T\bX=\bI:\quad \frac{\hat\beta_j}{1+\lambda}\ \text{(ridge)},\quad \mathrm{sign}(\hat\beta_j)(|\hat\beta_j|-\lambda/2)_+\ \text{(lasso)}$$
$$\mathbf a_1=\argmax_{\lVert\mathbf a\rVert=1}\mathbf a^T\bS\mathbf a\ \Rightarrow\ \bS\mathbf a_1=\gamma_1\mathbf a_1$$</div>
<h2>Du må kunne forklare</h2><ul><li>Hvorfor standardisere, og hvorfor ikke straffe $\beta_0$.</li><li>Hvorfor lasso gir nuller (geometri eller myk terskel).</li><li>Forskjellen mellom ridge, lasso og beste delmengde; $q=1$ og $q=2$.</li><li>Hvorfor regularisering er fornuftig når antall parametre er stort i forhold til $N$ (eksamen 2026 2a).</li><li>PCR og sammenhengen med ridge.</li></ul>
<h2>Du må kunne regne ut</h2><ul><li>Ridge-utledningen og skjæringsleddet $\bar y$.</li><li>Det ortonormale tilfellet, bias og varians for ridge.</li><li>Egenverdier/egenvektorer for en $2\times2$ kovariansmatrise.</li></ul>
<h2>Typiske eksamensfeller</h2><ul><li>Påstå at ridge gjør variabelutvalg.</li><li>Glemme at regulariserte modeller har færre effektive frihetsgrader enn antall koeffisienter.</li><li>Velge $\lambda$ på testsettet.</li></ul>
`,
exercises: [
{ id: 'm04-1', level: 1, title: 'Ridge, lasso eller ingen av delene?', q: R`<p>For hvert scenario, hvilken metode vil du forvente fungerer best, og hvorfor? (a) 200 kovariater, bare 5 har effekt. (b) 30 kovariater, alle med små effekter, sterkt korrelerte. (c) 5 kovariater, $N=10\,000$.</p>`, sol: R`<p>(a) Lasso – sparsom sann modell, lasso velger variabler. (b) Ridge – mange små effekter; lasso ville valgt tilfeldig blant korrelerte kovariater. Elastisk nett er også et godt valg. (c) OLS – med så mye data er variansen liten, og krymping gir lite gevinst.</p>` },
{ id: 'm04-2', level: 1, title: 'Standardisering', q: R`<p>Forklar hva som skjer med ridge-løsningen hvis én kovariat måles i millimeter i stedet for meter uten at dataene standardiseres.</p>`, sol: R`<p>Kovariaten ganges med 1000, så OLS-koeffisienten deles med 1000. Ridge-straffen $\lambda\beta_j^2$ blir da nesten ubetydelig for denne koeffisienten, mens andre straffes som før. Resultatet avhenger altså av måleenhet. Standardisering gjør straffen lik for alle kovariater.</p>` },
{ id: 'm04-3', level: 2, title: 'Myk terskling', q: R`<p>Med $\bX^T\bX=\bI$, OLS-estimater $(2{,}4;\,-0{,}9;\,0{,}3;\,-0{,}05)$ og lasso med $\lambda=1$ (formelarkets skalering). (a) Finn lasso-estimatene. (b) Finn den minste $\lambda$ som gir bare én ikke-null koeffisient. (c) Finn ridge-estimatene med $\lambda=1$.</p>`, sol: R`<p>(a) Terskel $\lambda/2=0{,}5$: $(1{,}9;\,-0{,}4;\,0;\,0)$.</p><p>(b) Nest største $|\hat\beta|$ er 0,9, så trenger $\lambda/2\ge0{,}9$, dvs. $\lambda\ge1{,}8$ (og $\lambda\lt 4{,}8$ for at $\beta_1$ skal være ikke-null).</p><p>(c) $(1{,}2;\,-0{,}45;\,0{,}15;\,-0{,}025)$.</p>` },
{ id: 'm04-4', level: 2, title: 'Optimal krymping', q: R`<p>I det ortonormale tilfellet er $\mathrm{MSE}(\lambda)=\dfrac{p\sigma^2+\lambda^2\lVert\beta\rVert^2}{(1+\lambda)^2}$. (a) Vis at $\lambda^*=p\sigma^2/\lVert\beta\rVert^2$. (b) Regn ut MSE ved $\lambda=0$ og $\lambda^*$ for $p=10$, $\sigma^2=1$, $\lVert\beta\rVert^2=5$.</p>`, sol: R`<p>(a) La $a=p\sigma^2$, $b=\lVert\beta\rVert^2$. $\frac{d}{d\lambda}\frac{a+b\lambda^2}{(1+\lambda)^2}=\frac{2b\lambda(1+\lambda)-2(a+b\lambda^2)}{(1+\lambda)^3}=\frac{2(b\lambda-a)}{(1+\lambda)^3}$. Null når $\lambda=a/b$; negativ før og positiv etter ⇒ minimum.</p><p>(b) $\lambda=0$: MSE $=10$. $\lambda^*=2$: $\frac{10+4\cdot5}{9}=3{,}33$. Krymping reduserer MSE med to tredjedeler. Generelt er $\mathrm{MSE}(\lambda^*)=\frac{ab}{a+b}$.</p>` },
{ id: 'm04-5', level: 3, title: 'Krymping mot et annet mål enn null', q: R`<p>Enkel regresjon $y_i=\beta_0+\beta_1x_i+\varepsilon_i$. Du har forhåndskunnskap om at $\beta_1\approx b$, og minimerer $\sum_i(y_i-\beta_0-\beta_1x_i)^2+\lambda(\beta_1-b)^2$. (a) Sentrer $x$ og vis at $\hat\beta_0=\bar y-\hat\beta_1\bar x$. (b) Finn $\hat\beta_1$. (c) Vis at $\hat\beta_1$ er et vektet gjennomsnitt av OLS-stigningstallet og $b$, og tolk vekten.</p>`, sol: R`<p>(a) Skriv $\beta_0+\beta_1x_i=\tilde\beta_0+\beta_1(x_i-\bar x)$ med $\tilde\beta_0=\beta_0+\beta_1\bar x$. Derivasjon mhp. $\tilde\beta_0$ gir $\tilde\beta_0=\bar y$ fordi $\sum(x_i-\bar x)=0$. Altså $\hat\beta_0=\bar y-\hat\beta_1\bar x$.</p><p>(b) Med $S_{xx}=\sum(x_i-\bar x)^2$ og $S_{xy}=\sum(x_i-\bar x)(y_i-\bar y)$: deriver $\sum(y_i-\bar y-\beta_1(x_i-\bar x))^2+\lambda(\beta_1-b)^2$: $-2S_{xy}+2\beta_1S_{xx}+2\lambda(\beta_1-b)=0$ ⇒ $\hat\beta_1=\dfrac{S_{xy}+\lambda b}{S_{xx}+\lambda}$.</p><p>(c) $\hat\beta_1=\alpha\hat\beta_1^{\rm ols}+(1-\alpha)b$ med $\alpha=\frac{S_{xx}}{S_{xx}+\lambda}$. Mye informasjon i dataene (stor $S_{xx}$) eller liten $\lambda$ gir vekt på dataene; stor $\lambda$ gir vekt på forhåndskunnskapen. (Samme oppbygning som eksamen 2022, oppgave 2, med $b=1{,}5$.)</p>` },
{ id: 'm04-6', level: 3, title: 'Ridge med duplisert variabel (jf. ESL 3.29)', q: R`<p>Én kovariat $x$ (sentrert, $\mathbf x^T\mathbf x=s$) gir ridge-koeffisient $\hat a=\frac{\mathbf x^T\by}{s+\lambda}$. Du legger inn en eksakt kopi $x^*=x$. (a) Vis at ridge gir to like koeffisienter, og finn dem. (b) Hva skjer med OLS? (c) Hva ville lasso gjort?</p>`, sol: R`<p>(a) Med $\bX=[\mathbf x,\mathbf x]$: $\bX^T\bX+\lambda\bI=\begin{pmatrix}s+\lambda&s\\s&s+\lambda\end{pmatrix}$, $\bX^T\by=(\mathbf x^T\by)(1,1)^T$. Ved symmetri er løsningen $(c,c)$ med $(2s+\lambda)c=\mathbf x^T\by$, så $c=\frac{\mathbf x^T\by}{2s+\lambda}$. Den samlede effekten $2c=\frac{\mathbf x^T\by}{s+\lambda/2}$: ridge deler effekten likt.</p><p>(b) $\bX^T\bX$ er singulær; OLS har uendelig mange løsninger (bare summen er bestemt).</p><p>(c) Lasso har ingen entydig løsning: alle $(c_1,c_2)$ med $c_1,c_2\ge0$ og fast sum gir samme verdi. I praksis velger algoritmen gjerne én av dem. Dette illustrerer hvorfor lasso er ustabil med sterkt korrelerte kovariater.</p>` }
],
bookExercises: [
 { label: 'ESL 3.29', note: 'ridge med duplisert kovariat', sol: [{ t: 'Berit', url: L + 'esl_ch3ex29_berit.pdf' }, { t: 'Vera', url: L + 'esl_ch3ex29_vera.pdf' }] },
 { label: 'Ekstraoppgave uke 9 (2026)', note: 'velg antall komponenter i PCR med CV i stedet for trenings/test-deling', sol: [{ t: 'R-løsning', url: L + 'r-code-week7-with-cv-for-pcr.r' }] },
 { label: 'Eksamen 2018, oppgave 2', note: 'ridge med to straffeparametre (gitt som ukeoppgave uke 10 i 2026)', sol: [{ t: 'løsning (norsk)', url: U + 'oppgaver/STK2100_2018_fasit.pdf' }] },
 { label: 'Oblig 1 2026, oppgave 2h–2i', note: 'ridge og lasso med glmnet, $\\lambda$ ved 10-fold CV', sol: [] }
],
examRefs: ['2026-2', '2022-2', '2018-2', '2017-3', '2020-1abc', '2022-3', '2021-3'],
checklist: [
 'Jeg kan utlede ridge-estimatoren og vise at $\\hat\\beta_0=\\bar y$ med sentrerte data.',
 'Jeg kan forklare hvorfor kovariatene standardiseres.',
 'Jeg kan utlede ridge og lasso i det ortonormale tilfellet.',
 'Jeg kan forklare geometrien bak lasso-nuller.',
 'Jeg kan skrive ridge via SVD og beregne $\\mathrm{df}(\\lambda)$.',
 'Jeg kan utlede prinsipalkomponenter som egenvektorer og forklare PCR.',
 'Jeg vet at $q=2$ er ridge og $q=1$ er lasso.'
],
quiz: [
 { q: 'Hvilken straff gir eksakte nuller i koeffisientene?', opts: ['$\\lambda\\sum\\beta_j^2$', '$\\lambda\\sum|\\beta_j|$', 'Begge', 'Ingen'], a: 1, expl: 'Lasso ($q=1$) gir myk terskling; ridge krymper proporsjonalt.' },
 { q: 'Med $\\bX^T\\bX=\\bI$ og $\\lambda=3$ (formelarkets skalering), hva er ridge-estimatet når $\\hat\\beta_j^{\\rm ls}=2$?', opts: ['0,5', '2/3', '0', '1,5'], a: 0, expl: '$2/(1+3)=0{,}5$.' },
 { q: 'Ridge-krympingen er sterkest langs', opts: ['retningene med størst singulærverdi', 'retningene med minst singulærverdi', 'alle retninger likt', 'responsretningen'], a: 1, expl: 'Faktoren $d_j^2/(d_j^2+\\lambda)$ er minst når $d_j$ er liten.' },
 { q: 'Første prinsipalkomponent er', opts: ['egenvektoren til minste egenverdi av $\\bS$', 'egenvektoren til største egenverdi av $\\bS$', 'kovariaten med størst varians', 'regresjonskoeffisientvektoren'], a: 1, expl: 'Lagrange: $\\bS\\mathbf a=\\gamma\\mathbf a$, variansen er $\\gamma$.' },
 { q: 'Hvorfor straffes ikke skjæringsleddet i ridge?', opts: ['Fordi det alltid er null', 'For at en forskyvning av $y$ bare skal gi en tilsvarende forskyvning av prediksjonene', 'Fordi glmnet ikke tillater det', 'Fordi det gir lavere bias'], a: 1, expl: 'Å straffe $\\beta_0$ ville gjort løsningen avhengig av origo for $y$.' },
 { q: '$\\mathrm{df}(\\lambda)$ for ridge med $d=(2,1)$ og $\\lambda=1$ er', opts: ['2', '1,3', '1,5', '0,8'], a: 1, expl: '$4/5+1/2=0{,}8+0{,}5=1{,}3$.' }
]
});
})();
