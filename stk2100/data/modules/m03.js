(function () {
const R = String.raw;
const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
window.STK.modules.push({
id: 'm03', num: 3, title: 'Modellvurdering og modellvalg', short: 'Modellvalg og CV',
eslShort: 'ESL 7.1–7.7, 7.10–7.11', deps: ['m01', 'm02'],
esl: R`7.1–7.2 Bias, Variance and Model Complexity (s. 219), 7.3 The Bias–Variance Decomposition (s. 223), 7.4 Optimism of the Training Error Rate (s. 228), 7.5 Estimates of In-Sample Prediction Error (s. 230), 7.6 The Effective Number of Parameters (s. 232), 7.7 The Bayesian Approach and BIC (s. 233), 7.10 Cross-Validation (s. 241, inkl. 7.10.2 «The Wrong and Right Way», s. 245), 7.11 Bootstrap Methods (s. 249). <span class="faint">I 2024 var 7.7 bare pensum til s. 233.</span>`,
islr: R`Kap. 5 (Resampling Methods); 6.1.3 (Cp, AIC, BIC).`,
lectures: [{ label: 'STK2100-3: Model assessment and selection (v26)', url: U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-3.pdf' }],
intro: R`<p>Hvordan vet vi om en modell er god, og hvordan velger vi mellom modeller? Denne modulen er limet i hele faget: hver eneste eksamen siden 2017 har spurt om AIC/BIC, kryssvalidering, bootstrap eller test-MSE. To oppgaver skilles: <b>modellvalg</b> (velge kompleksitet, f.eks. $\lambda$, antall kovariater, $k$) og <b>modellvurdering</b> (anslå prediksjonsfeilen til den valgte modellen). Treningsfeilen duger til ingen av dem, fordi den er systematisk for optimistisk.</p>`,
goals: [
 'Definere testfeil $\\mathrm{Err}_{\\mathcal T}$, forventet testfeil Err og treningsfeil $\\overline{\\mathrm{err}}$, og forklare hvorfor $\\overline{\\mathrm{err}}$ er optimistisk.',
 'Utlede bias–varians-dekomponeringen av forventet prediksjonsfeil i et punkt.',
 'Forklare og regne med $C_p$, AIC og BIC, og forklare hvorfor BIC velger mindre modeller enn AIC.',
 'Definere effektivt antall parametre $\\mathrm{df}(\\bS)=\\tr\\bS$ for lineære glattere.',
 'Beskrive $K$-fold CV, LOOCV og GCV, og den riktige og gale måten å kryssvalidere på.',
 'Beskrive bootstrap, leave-one-out bootstrap og 0.632-estimatoren, og når 0.632 svikter.'
],
prereq: ['Modul 1 (bias–varians for $k$-NN) og modul 2 (hattmatrisen, RSS).', 'Log-likelihood og maksimum likelihood (STK1110).', 'Kovarians og varians av summer.'],
intuition: R`
<h2>Hvorfor ikke bare se på treningsfeilen?</h2>
<p>En modell tilpasses for å passe treningsdataene. Treningsfeilen måler derfor hvor godt modellen passer <i>de dataene den har sett</i> – inkludert støyen. Jo mer fleksibel modellen er, desto mer støy kan den tilpasse seg, og desto mer optimistisk blir treningsfeilen. En aksjeanalytiker som tester mange strategier på historiske data og velger den beste, vil nesten alltid bli skuffet fremover: «backtest-avkastningen» er treningsfeil.</p>
<h2>To veier til en ærlig feilestimering</h2>
<ol><li><b>Analytisk korreksjon:</b> legg til et anslag på optimismen ($C_p$, AIC, BIC). Billig, men bygger på modellantakelser og krever at vi kan telle parametre.</li>
<li><b>Gjenbruk av data:</b> hold noe data utenfor tilpasningen og mål feilen der (valideringssett, kryssvalidering, bootstrap). Krever færre antakelser, men er beregningstungt og har selv varians.</li></ol>
<h2>Ideell situasjon</h2>
<p>Med mye data: del tilfeldig i trening (f.eks. 50 %), validering (25 %) og test (25 %). Tilpass på trening, velg modell på validering, og rapporter feilen på test – som bare brukes én gang. Delingen må være tilfeldig, ellers kan systematiske forskjeller mellom delene gi skjeve resultater (eksamen 2017 1a, 2023 1a). Med lite data har vi råd til hverken stor validering eller stor test, og da trenger vi metodene i denne modulen.</p>
`,
theory: R`
<h2>Feilbegreper (ESL 7.2)</h2>
<div class="def"><b>Definisjoner</b><br>
Testfeil (gitt treningssett): $\mathrm{Err}_{\mathcal T}=\E\big[L(Y,\hat f(X))\mid\mathcal T\big]$.<br>
Forventet testfeil: $\mathrm{Err}=\E\big[\mathrm{Err}_{\mathcal T}\big]$ (gjennomsnitt også over treningssett).<br>
Treningsfeil: $\overline{\mathrm{err}}=\frac1N\sum_i L(y_i,\hat f(x_i))$.<br>
Tap: kvadratisk $(y-\hat y)^2$, 0–1 $I(g\ne\hat g)$, eller avvik (deviance) $-2\log\hat p_g(X)$ for klassifikasjon.</div>
<p>De fleste metodene her estimerer egentlig Err, ikke $\mathrm{Err}_{\mathcal T}$ (ESL 7.12, ikke pensum, viser dette).</p>

<h2>Bias–varians-dekomponeringen (ESL 7.3)</h2>
<div class="deriv"><div class="head"><b>Vil vise:</b> For $Y=f(X)+\varepsilon$, $\E\varepsilon=0$, $\Var\varepsilon=\sigma^2_\varepsilon$ og en ny $Y$ i $x_0$ uavhengig av $\hat f$:
$\mathrm{Err}(x_0)=\sigma^2_\varepsilon+[\E\hat f(x_0)-f(x_0)]^2+\Var\hat f(x_0)$.</div>
<ol><li>$Y-\hat f(x_0)=\varepsilon+\big(f(x_0)-\E\hat f(x_0)\big)+\big(\E\hat f(x_0)-\hat f(x_0)\big)$.</li>
<li>Kvadrer. Forventningen av hvert kryssledd er null: $\varepsilon$ er uavhengig av $\hat f$ og har forventning 0; midtleddet er konstant og ganges med noe med forventning 0.</li>
<li>Gjenstår $\E\varepsilon^2+\text{bias}^2+\E(\hat f-\E\hat f)^2$.</li></ol>
<p>For lineær regresjon med $p$ kovariater og faste $x_i$ er $\Var\hat f(x_0)=\lVert\mathbf h(x_0)\rVert^2\sigma^2_\varepsilon$ med $\mathbf h(x_0)^T=x_0^T(\bX^T\bX)^{-1}\bX^T$; gjennomsnittet over treningspunktene er $\frac1N\sum_i\Var\hat f(x_i)=\frac{p}{N}\sigma^2_\varepsilon$ (fordi $\tr\bH=p$). Modellkompleksitet øker variansen lineært i $p$.</p></div>

<h2>Optimisme (ESL 7.4)</h2>
<div class="thm"><b>Resultat</b><br>Definer in-sample-feil $\mathrm{Err_{in}}=\frac1N\sum_i\E_{Y^0}L(Y_i^0,\hat f(x_i))$, der $Y_i^0$ er nye responser i de samme $x_i$. For kvadratisk tap gjelder
$$\E_{\by}(\mathrm{Err_{in}})-\E_{\by}(\overline{\mathrm{err}})=\frac2N\sum_{i=1}^N\Cov(\hat y_i,y_i).$$
For en lineær tilpasning med $d$ parametre og additiv feil er $\sum_i\Cov(\hat y_i,y_i)=d\sigma^2_\varepsilon$, så optimismen er $2\frac dN\sigma^2_\varepsilon$.</div>
<div class="deriv"><div class="head"><b>Hvorfor $\sum\Cov(\hat y_i,y_i)=d\sigma^2$ for lineære glattere.</b> Antakelse: $\hat\by=\bS\by$ med $\bS$ uavhengig av $\by$.</div>
<p>$\Cov(\hat\by,\by)=\Cov(\bS\by,\by)=\bS\Var(\by)=\sigma^2\bS$. Summen av diagonalelementene er $\sigma^2\tr\bS$. For OLS er $\bS=\bH$ og $\tr\bH=d$.</p>
<p><b>Tolkning:</b> Jo sterkere $\hat y_i$ «følger» sin egen $y_i$, desto mer optimistisk er treningsfeilen. Dette motiverer definisjonen av effektivt antall parametre: $\mathrm{df}(\hat\by)=\frac1{\sigma^2}\sum_i\Cov(\hat y_i,y_i)$, som for lineære glattere er $\tr\bS$ (ESL 7.6, og første punkt på formelarket).</p></div>

<h2>$C_p$, AIC og BIC (ESL 7.5 og 7.7)</h2>
<div class="formula-box">$$C_p=\overline{\mathrm{err}}+2\frac dN\hat\sigma^2_\varepsilon,\qquad \mathrm{AIC}=-2\ell(\hat\theta)+2|\theta|,\qquad \mathrm{BIC}=-2\ell(\hat\theta)+(\log N)\,|\theta|$$</div>
<p>Formene over er slik de står på formelarket 2026 (ESL deler AIC med $N$, noe som ikke endrer hvilken modell som velges). Lavest verdi er best. $|\theta|$ er antall estimerte parametre; for en normal lineær modell inkluderer UiO-løsningene typisk $\sigma$ i tellingen, men vær konsistent på tvers av modellene.</p>
<p>For en lineær modell med normalfordelte feil og ML-estimatet $\hat\sigma^2_{ML}=\mathrm{RSS}/N$ er</p>
$$-2\ell(\hat\theta)=N\log(2\pi\hat\sigma^2_{ML})+N,$$
<p>så AIC og BIC er voksende i RSS og i antall parametre.</p>
<div class="thm"><b>Hvorfor er BIC større enn AIC?</b><br>$\mathrm{BIC}-\mathrm{AIC}=(\log N-2)|\theta|$, som er positivt når $\log N\gt 2$, dvs. $N\gt e^2\approx7{,}39$. Med samme log-likelihood straffer BIC hver parameter hardere, og velger derfor <b>mindre modeller</b>. (Eksamen 2025 1b og 2026 1b.)</div>
<ul><li><b>AIC</b> er et (asymptotisk) estimat av in-sample prediksjonsfeil – passer når målet er prediksjon. Den har en tendens til å velge for store modeller når $N$ er stor.</li>
<li><b>BIC</b> er motivert fra bayesiansk modellvalg: $\Pr(M_m\mid\mathcal T)\propto\Pr(M_m)\Pr(\mathcal T\mid M_m)$, og $-2\log\Pr(\mathcal T\mid M_m)\approx\mathrm{BIC}$ (Laplace-tilnærming). BIC er <b>konsistent</b>: hvis den sanne modellen er blant kandidatene, velges den med sannsynlighet mot 1 når $N\to\infty$. For små $N$ kan den velge for enkle modeller.</li>
<li>Gitt BIC-verdier kan man anslå posterior modellsannsynligheter: $\Pr(M_m\mid\mathcal T)\approx e^{-\mathrm{BIC}_m/2}/\sum_\ell e^{-\mathrm{BIC}_\ell/2}$.</li></ul>
<p>Når to modeller har nesten lik AIC, men den ene har klart lavere BIC, velges den enkleste (eksamen 2026 1b).</p>

<h2>Kryssvalidering (ESL 7.10)</h2>
<div class="def"><b>$K$-fold CV</b><br>Del dataene tilfeldig i $K$ omtrent like store deler. La $\kappa(i)$ være delen observasjon $i$ ligger i, og $\hat f^{-k}$ modellen tilpasset uten del $k$:
$$\mathrm{CV}(\hat f)=\frac1N\sum_{i=1}^NL\big(y_i,\hat f^{-\kappa(i)}(x_i)\big).$$
For en tuningparameter $\alpha$ beregnes $\mathrm{CV}(\hat f,\alpha)$ på et rutenett og $\hat\alpha=\argmin$; deretter tilpasses modellen med $\hat\alpha$ på <i>alle</i> data.</div>
<ul><li>$K=N$ (LOOCV): nesten forventningsrett for Err, men kan ha høy varians fordi de $N$ treningssettene er nesten like (korrelerte). Dyrt, unntatt for lineære glattere.</li>
<li>$K=5$ eller $10$: hvert treningssett har $(K-1)N/K$ observasjoner, så CV overestimerer feilen noe (forventningsskjevhet oppover) hvis læringskurven fortsatt er bratt, men variansen er lavere. Et godt kompromiss.</li>
<li>For lineære glattere $\hat\by=\bS\by$ gjelder LOOCV-snarveien og GCV:
$$\frac1N\sum_i\big[y_i-\hat f^{-i}(x_i)\big]^2=\frac1N\sum_i\Big[\frac{y_i-\hat f(x_i)}{1-S_{ii}}\Big]^2,\qquad \mathrm{GCV}=\frac1N\sum_i\Big[\frac{y_i-\hat f(x_i)}{1-\tr(\bS)/N}\Big]^2.$$</li>
<li><b>Ettstandardfeilregelen:</b> velg den enkleste modellen med CV-feil innenfor én standardfeil av minimum.</li></ul>
<div class="callout bad small"><b>Den gale måten (ESL 7.10.2):</b> Velg først de kovariatene som er mest korrelert med responsen ved hjelp av <i>alle</i> data, og kryssvalider deretter bare tilpasningen. Da har kovariatvalget allerede «sett» testfoldene, og CV-feilen blir kraftig undervurdert. <b>Riktig:</b> hele prosedyren – inkludert variabelutvalget – må gjentas inne i hver fold. Eksamen 2020 oppgave 1c handlet om akkurat dette med gen-data.</div>
<p>Til modellvalg i forlengs seleksjon (eksamen 2025 1c): for hver kandidatstørrelse, beregn CV-feil for modellen som ble valgt; velg størrelsen med lavest CV-feil. Fordel framfor AIC/BIC: færre modellantakelser, direkte estimat av prediksjonsfeil, krever ingen telling av parametre. Ulemper: mange tilpasninger (dyrt), tilfeldighet i oppdelingen, og problematisk for avhengige data (tidsrekker – eksamen 2021 1f).</p>

<h2>Bootstrap (ESL 7.11)</h2>
<p>Trekk $B$ bootstrap-utvalg $\mathcal Z^{*b}$ med tilbakelegging, hvert av størrelse $N$, og tilpass modellen $\hat f^{*b}$ på hvert.</p>
<div class="thm"><b>Sannsynligheten for at en observasjon er med i et bootstrap-utvalg</b><br>$\Pr(i\in\mathcal Z^{*b})=1-(1-\tfrac1N)^N\approx1-e^{-1}\approx0{,}632$.</div>
<ul>
<li><b>Naivt bootstrap-estimat</b> $\widehat{\mathrm{Err}}_{\mathrm{boot}}=\frac1B\frac1N\sum_b\sum_iL(y_i,\hat f^{*b}(x_i))$ er for optimistisk: ca. 63 % av observasjonene ble brukt i tilpasningen.</li>
<li><b>Leave-one-out bootstrap</b>: $\widehat{\mathrm{Err}}^{(1)}=\frac1N\sum_i\frac1{|C^{-i}|}\sum_{b\in C^{-i}}L(y_i,\hat f^{*b}(x_i))$, der $C^{-i}$ er utvalgene som <i>ikke</i> inneholder $i$. Hvert utvalg har bare ca. $0{,}632N$ distinkte observasjoner, så $\widehat{\mathrm{Err}}^{(1)}$ er <b>pessimistisk</b> (som 2-fold CV).</li>
<li><b>0.632-estimatoren</b> blander en for optimistisk og en for pessimistisk størrelse:
$$\widehat{\mathrm{Err}}^{(0.632)}=0{,}368\,\overline{\mathrm{err}}+0{,}632\,\widehat{\mathrm{Err}}^{(1)}.$$</li>
<li><b>Svakhet:</b> For svært overtilpassede metoder er $\overline{\mathrm{err}}\approx0$ (f.eks. 1-NN), og da blir 0.632-estimatet for lavt. ESLs eksempel: to klasser uten signal, 1-NN: sann feil 0,5, $\overline{\mathrm{err}}=0$, $\widehat{\mathrm{Err}}^{(1)}=0{,}5$, så $\widehat{\mathrm{Err}}^{(0.632)}=0{,}316$. Dette er grunnen til at 0.632 er et dårlig valg for å tune $k$ i $k$-NN når optimal $k$ er liten (eksamen 2024 1c). Alternativer: 0.632+-estimatoren (tar hensyn til graden av overtilpasning) eller vanlig $K$-fold CV.</li>
</ul>
`,
examples: R`
<h2>Eksempel 1 (intuisjon): AIC og BIC fra log-likelihood</h2>
<p>To modeller på $N=687$ observasjoner: Modell 1 har $\ell=-2398{,}2$ og 12 parametre, Modell 2 har $\ell=-2399{,}2$ og 11 parametre. (Tallene er konstruert.)</p>
<p>AIC$_1=4796{,}4+24=4820{,}4$; AIC$_2=4798{,}4+22=4820{,}4$ – like. $\log687\approx6{,}532$. BIC$_1=4796{,}4+78{,}39=4874{,}8$; BIC$_2=4798{,}4+71{,}86=4870{,}3$. BIC foretrekker Modell 2, AIC er likegyldig ⇒ velg den enkleste. Sammenlign med løsningsforslaget til eksamen 2026 1b, der situasjonen var akkurat slik.</p>
<p>Merk at et tap i log-likelihood på 1 enhet koster 2 i $-2\ell$; én færre parameter sparer 2 i AIC og $\log N$ i BIC. Derfor fjerner BIC en variabel hvis $2\Delta\ell\lt \log N$, mens AIC krever $2\Delta\ell\lt 2$.</p>

<h2>Eksempel 2 (universitetsnivå): $K$-fold CV for å velge $\lambda$ (eksamen 2026 2b)</h2>
<ol><li>Velg et rutenett $\lambda_1\gt \lambda_2\gt \dots\gt \lambda_M$.</li>
<li>Del treningsdataene tilfeldig i $K$ folder (for klassifikasjon gjerne stratifisert slik at klasseandelene er like i alle folder).</li>
<li>For $k=1,\dots,K$ og hver $\lambda_m$: tilpass modellen på alle folder unntatt $k$, prediker fold $k$, og beregn tapet (avvik, feilklassifisering eller AUC for logistisk regresjon; kvadratfeil for regresjon).</li>
<li>$\mathrm{CV}(\lambda_m)$ = gjennomsnittlig tap over alle observasjoner. Velg $\hat\lambda=\argmin$ (eller ettstandardfeilregelen).</li>
<li>Tilpass modellen med $\hat\lambda$ på hele treningssettet. Rapporter testfeilen på et separat testsett som ikke er brukt i noe av dette.</li></ol>

<h2>Eksempel 3: hvor mange distinkte observasjoner?</h2>
<p>For $N=10$: $1-(0{,}9)^{10}=1-0{,}3487=0{,}651$. For $N=100$: $1-0{,}99^{100}=1-0{,}366=0{,}634$. Grensen er $1-e^{-1}=0{,}632$. Forventet antall distinkte observasjoner i et utvalg er derfor $\approx0{,}632N$.</p>
`,
connections: R`
<ul><li><b>Modul 1:</b> 7.3 generaliserer bias–varians fra $k$-NN til alle metoder.</li>
<li><b>Modul 2 og del B:</b> forlengs/baklengs seleksjon trenger et stoppkriterium; ridge og lasso trenger $\lambda$ – begge velges med AIC/BIC/CV. Ridge har $\mathrm{df}(\lambda)=\tr\bS_\lambda\lt p$.</li>
<li><b>Modul 5–7:</b> splines, kjerneglattere og GAM-er er lineære glattere; deres «effektive frihetsgrader» i R-utskriften er $\tr\bS$, og det er disse som inngår i AIC/BIC for GAM (eksamen 2017 1c, 2018 1d, 2021 2a, 2023 1d).</li>
<li><b>Modul 8:</b> Out-of-bag-feilen i random forests bygger på samme idé som leave-one-out bootstrap.</li>
<li><b>Modul 11:</b> Kryssvalidering kan ikke velge $K$ i K-means, fordi det ikke finnes noen respons å predikere og kriteriet $W(C)$ alltid synker med $K$.</li></ul>
`,
summary: R`
<h2>Viktigste formler</h2>
<div class="formula-box">$$\mathrm{Err}(x_0)=\sigma^2_\varepsilon+\mathrm{Bias}^2+\mathrm{Var},\qquad \mathrm{op}=\frac2N\sum_i\Cov(\hat y_i,y_i)=\frac{2d}{N}\sigma^2_\varepsilon$$
$$\mathrm{AIC}=-2\ell+2|\theta|,\quad \mathrm{BIC}=-2\ell+\log N\,|\theta|,\quad C_p=\overline{\mathrm{err}}+2\tfrac dN\hat\sigma^2,\quad \mathrm{df}=\tr\bS$$
$$\mathrm{CV}=\tfrac1N\textstyle\sum_iL(y_i,\hat f^{-\kappa(i)}(x_i)),\qquad \widehat{\mathrm{Err}}^{(0.632)}=0{,}368\,\overline{\mathrm{err}}+0{,}632\,\widehat{\mathrm{Err}}^{(1)}$$</div>
<h2>Du må kunne forklare</h2><ul><li>Modellvalg vs. modellvurdering; trening/validering/test og hvorfor delingen må være tilfeldig.</li><li>Hvorfor BIC > AIC og hvorfor BIC velger mindre modeller; AIC for prediksjon, BIC for «sann modell».</li><li>$K$-fold CV i ord (uten full algoritme) og fordeler/ulemper mot AIC/BIC.</li><li>Den gale og den riktige måten å kryssvalidere på.</li><li>0.632-bootstrap og hvorfor den svikter for overtilpassede metoder.</li><li>Hvorfor treningsfeil ikke er et gyldig mål for prediksjonsevne.</li></ul>
<h2>Du må kunne regne ut</h2><ul><li>AIC og BIC fra log-likelihood og antall parametre.</li><li>$1-(1-1/N)^N$.</li><li>Utledningen av bias–varians og av $\sum\Cov(\hat y_i,y_i)=\sigma^2\tr\bS$.</li></ul>
<h2>Typiske eksamensfeller</h2><ul><li>Velge modell med høyest log-likelihood uten straff.</li><li>Bruke testsettet til å velge modell og så rapportere testfeilen som om den var ærlig.</li><li>Si at CV kan velge antall klynger.</li><li>Glemme at AIC/BIC bare kan sammenlignes for modeller tilpasset på de samme dataene.</li></ul>
`,
exercises: [
{ id: 'm03-1', level: 1, title: 'Trening, validering, test', q: R`<p>Du har 2000 observasjoner og skal velge mellom fem modeller og rapportere hvor godt den valgte modellen predikerer. Foreslå en oppdeling, og forklar hvorfor testsettet bare kan brukes én gang. Hva er en ulempe ved å dele 50/50 i trening og validering når datasettet er lite?</p>`, sol: R`<p>F.eks. 1000/500/500 trukket tilfeldig. Tilpass de fem modellene på trening, velg på validering, rapporter feilen på test. Hvis testsettet brukes til valg, blir den rapporterte feilen optimistisk (vi har valgt den modellen som tilfeldigvis passet testdataene best). Med lite data får vi både en dårligere tilpasset modell (bare halvparten av dataene) og et støyete valideringsestimat; resultatet avhenger mye av den tilfeldige delingen. Da er $K$-fold CV bedre.</p>` },
{ id: 'm03-2', level: 1, title: 'AIC vs. BIC', q: R`<p>Forklar med egne ord (a) hvorfor $\mathrm{BIC}\gt \mathrm{AIC}$ for samme modell når $N\ge8$, og (b) hvilket kriterium du ville valgt hvis målet er best mulig prediksjon, og hvilket hvis du vil identifisere hvilke kovariater som har en reell effekt.</p>`, sol: R`<p>(a) Differansen er $(\log N-2)|\theta|$, positiv når $\log N\gt 2$, dvs. $N\gt e^2\approx7{,}39$. (b) AIC estimerer prediksjonsfeil og passer til prediksjon. BIC er konsistent for modellvalg og passer når man vil finne den «sanne» modellen. I praksis velger BIC færre variabler.</p>` },
{ id: 'm03-3', level: 2, title: 'Når fjerner AIC og BIC en variabel?', q: R`<p>Å fjerne én variabel reduserer log-likelihooden med $\Delta\ell\gt 0$. Med $N=1000$: (a) for hvilke $\Delta\ell$ fjerner AIC variabelen? (b) BIC? (c) Sammenlign med en likelihood-ratio-test på 5 %-nivå ($\chi^2_{1;0{,}05}=3{,}84$).</p>`, sol: R`<p>AIC synker hvis $2\Delta\ell\lt 2$, dvs. $\Delta\ell\lt 1$. BIC synker hvis $2\Delta\ell\lt \log1000=6{,}91$, dvs. $\Delta\ell\lt 3{,}45$. LR-testen beholder variabelen hvis $2\Delta\ell\gt 3{,}84$, dvs. fjerner hvis $\Delta\ell\lt 1{,}92$. Altså: AIC er mest liberal (tilsvarer en test på ca. 15,7 %-nivå, siden $\Pr(\chi^2_1\gt 2)\approx0{,}157$), LR-test i midten, BIC strengest.</p>` },
{ id: 'm03-4', level: 2, title: 'LOOCV-snarveien', q: R`<p>For OLS med hattmatrise $\bH$, vis at LOOCV-residualen er $y_i-\hat f^{-i}(x_i)=\dfrac{y_i-\hat y_i}{1-h_{ii}}$. Bruk at $(A-uv^T)^{-1}=A^{-1}+\dfrac{A^{-1}uv^TA^{-1}}{1-v^TA^{-1}u}$ (Sherman–Morrison).</p>`, sol: R`<p>Uten observasjon $i$: $\hat\beta^{-i}=(\bX^T\bX-x_ix_i^T)^{-1}(\bX^T\by-x_iy_i)$. La $A=\bX^T\bX$; da er $h_{ii}=x_i^TA^{-1}x_i$ og Sherman–Morrison gir $(A-x_ix_i^T)^{-1}=A^{-1}+\frac{A^{-1}x_ix_i^TA^{-1}}{1-h_{ii}}$. Da er</p>
$$x_i^T\hat\beta^{-i}=\Big(x_i^TA^{-1}+\frac{h_{ii}x_i^TA^{-1}}{1-h_{ii}}\Big)(\bX^T\by-x_iy_i)=\frac{x_i^TA^{-1}(\bX^T\by-x_iy_i)}{1-h_{ii}}=\frac{\hat y_i-h_{ii}y_i}{1-h_{ii}}.$$
<p>Så $y_i-x_i^T\hat\beta^{-i}=\frac{y_i(1-h_{ii})-\hat y_i+h_{ii}y_i}{1-h_{ii}}=\frac{y_i-\hat y_i}{1-h_{ii}}$. LOOCV krever derfor bare én tilpasning.</p>` },
{ id: 'm03-5', level: 3, title: '0.632 og 1-NN', q: R`<p>To klasser, 50 av hver, ingen sammenheng mellom $X$ og klasse. Vi bruker 1-NN. (a) Hva er sann feilrate, og hva er $\overline{\mathrm{err}}$? (b) Argumenter for at $\widehat{\mathrm{Err}}^{(1)}\approx0{,}5$. (c) Beregn $\widehat{\mathrm{Err}}^{(0.632)}$ og kommenter. (d) Hva ville 10-fold CV gitt i forventning?</p>`, sol: R`<p>(a) Sann feil 0,5 (gjetting). $\overline{\mathrm{err}}=0$ fordi hvert punkt er sin egen nærmeste nabo.</p><p>(b) For en observasjon som ikke er i bootstrap-utvalget, er nærmeste nabo en annen observasjon, som har riktig klasse med sannsynlighet ca. 0,5 (litt under, fordi utvalget mangler $i$ selv og kanskje andre av samme klasse).</p><p>(c) $0{,}368\cdot0+0{,}632\cdot0{,}5=0{,}316$ – kraftig undervurdert. 0.632-estimatoren antar implisitt at optimismen er moderat.</p><p>(d) Omtrent 0,5: hver testobservasjon klassifiseres av en nabo fra de andre foldene. CV er nesten forventningsrett her.</p>` },
{ id: 'm03-6', level: 3, title: 'Eksamenstrening: variabelutvalg og CV', q: R`<p>Du har $N=60$ pasienter og $p=5000$ gener, men ingen gener har egentlig sammenheng med utfallet. Du velger de 20 genene med størst $|t|$ mot utfallet på alle data, tilpasser logistisk regresjon og estimerer feilen med 10-fold CV. (a) Hva forventer du at CV-feilen blir, og hvorfor? (b) Beskriv riktig prosedyre. (c) Hva er sann feilrate?</p>`, sol: R`<p>(a) Langt under 50 %. Blant 5000 støygener vil noen tilfeldig være sterkt korrelert med utfallet <i>i disse 60 pasientene</i>, også i testfoldene, fordi utvalget ble gjort med dem. Modellen ser god ut, men har lært tilfeldig sammenheng.</p><p>(b) For hver fold $k$: velg de 20 genene bare ved hjelp av de andre foldene, tilpass modellen på de samme foldene, og prediker fold $k$. Gjennomsnittlig feil over foldene er da et ærlig estimat.</p><p>(c) Sann feilrate er ca. 50 % (ingen signal, like klasser). (ESL 7.10.2; eksamen 2020 1c.)</p>` }
],
bookExercises: [
 { label: 'Oblig 1 2026, oppgave 2d–2i', note: 'forlengs/baklengs med AIC/BIC, 10-fold CV, 0.632-bootstrap med $B=1000$', sol: [{ t: 'oppgavetekst', url: U + 'v26/oblig/oblig_1_2026.pdf' }] }
],
examRefs: ['2026-1', '2026-2', '2025-1', '2024-1', '2023-1', '2022-3', '2021-1', '2020-1abc', '2017-1', '2017-2'],
checklist: [
 'Jeg kan definere $\\mathrm{Err}_{\\mathcal T}$, Err og $\\overline{\\mathrm{err}}$ og forklare optimisme.',
 'Jeg kan utlede bias–varians-dekomponeringen i et punkt.',
 'Jeg kan forklare og beregne AIC og BIC, og forklare hvorfor BIC > AIC.',
 'Jeg kan forklare effektivt antall parametre $\\tr\\bS$.',
 'Jeg kan beskrive $K$-fold CV, valg av $K$ og ettstandardfeilregelen.',
 'Jeg kan forklare den gale og den riktige måten å kryssvalidere på.',
 'Jeg kan forklare 0.632-estimatoren og når den svikter.'
],
quiz: [
 { q: 'BIC − AIC for samme modell med $|\\theta|$ parametre er', opts: ['$(\\log N)|\\theta|$', '$(\\log N-2)|\\theta|$', '$2|\\theta|$', '$-2\\ell$'], a: 1, expl: '$-2\\ell$ kansellerer; differansen i straffeledd er $(\\log N-2)|\\theta|$.' },
 { q: 'Sannsynligheten for at observasjon $i$ er med i et bootstrap-utvalg når $N$ er stor er ca.', opts: ['0,368', '0,5', '0,632', '1'], a: 2, expl: '$1-(1-1/N)^N\\to1-e^{-1}\\approx0{,}632$.' },
 { q: 'Hvorfor er LOOCV ofte et estimat med høy varians?', opts: ['Fordi hvert treningssett er lite', 'Fordi de $N$ tilpassede modellene er svært like, så feilene er sterkt korrelerte', 'Fordi den er forventningsskjev', 'Fordi den bruker 0–1-tap'], a: 1, expl: 'Gjennomsnitt av sterkt korrelerte størrelser reduserer ikke variansen mye.' },
 { q: 'Effektivt antall parametre for en lineær glatter $\\hat\\by=\\bS\\by$ er', opts: ['$\\mathrm{rang}(\\bS)$', '$\\tr\\bS$', '$\\tr(\\bS^T\\bS)^{-1}$', '$N-\\tr\\bS$'], a: 1, expl: '$\\mathrm{df}=\\frac1{\\sigma^2}\\sum\\Cov(\\hat y_i,y_i)=\\tr\\bS$.' },
 { q: 'Du velger variabler med alle data og kryssvaliderer bare modelltilpasningen. CV-feilen blir', opts: ['forventningsrett', 'for høy', 'for lav', 'uendret'], a: 2, expl: 'Variabelutvalget har sett testfoldene; seleksjonen må gjentas inne i hver fold.' },
 { q: 'Hvorfor kan ikke treningsfeilen brukes til å velge modell?', opts: ['Den er for vanskelig å beregne', 'Den synker alltid med økende kompleksitet og fanger ikke opp overtilpasning', 'Den er alltid større enn testfeilen', 'Den krever normalfordelte feil'], a: 1, expl: 'Eksamen 2025 1f spør om dette direkte.' }
]
});
})();
