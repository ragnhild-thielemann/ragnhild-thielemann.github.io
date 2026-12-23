(function () {
const R = String.raw;
const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
const L = U + 'v26/undervisningsmateriell/r-kode/';
window.STK.modules.push({
id: 'm11', num: 11, title: 'Nevrale nettverk', short: 'Nevrale nett',
eslShort: 'ESL 11.1, 11.3–11.8, 11.10', deps: ['m03', 'm05'],
esl: R`11.1 Introduction (s. 389), 11.3 Neural Networks (s. 392), 11.4 Fitting Neural Networks (s. 395), 11.5 Some Issues in Training Neural Networks (s. 397: startverdier, overtilpasning, skalering, antall skjulte enheter og lag, flere minima), 11.6 Example: Simulated Data (s. 401), 11.7 Example: ZIP Code Data (s. 404), 11.8 Discussion (s. 408), 11.10 Computational Considerations (s. 414). <span class="faint">11.2 (Projection Pursuit Regression) og 11.9 er unntatt i 2025/2026. 2024 hadde bare 11.1–11.3. 2025-pensum nevnte i tillegg et eget notat om nevrale nett.</span>`,
islr: R`Kap. 10 (Deep Learning), særlig 10.1–10.2 og 10.7.`,
lectures: [{ label: 'STK2100-11: Neural networks (v26)', url: U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-11.pdf' }],
intro: R`<p>Et nevralt nettverk med ett skjult lag er en ikke-lineær regresjons- eller klassifikasjonsmodell der vi lager <b>avledede kovariater</b> $Z_m=\sigma(\alpha_{0m}+\alpha_m^TX)$ og modellerer responsen som en lineær funksjon av dem. Forskjellen fra PCR og basisutvidelser er at retningene $\alpha_m$ <i>læres</i> fra data. Nevrale nett var med på eksamen 2018 (kort), 2021 (en hel oppgave) og 2023 (valg av antall skjulte noder).</p>`,
goals: [
 'Skrive opp et nett med ett skjult lag (formelarket 3e) og telle parametre.',
 'Forklare valg av aktiverings- og utgangsfunksjoner (sigmoid, identitet, softmax).',
 'Formulere tapsfunksjonen og utlede tilbakepropagering (back-propagation) for ett skjult lag.',
 'Forklare praktiske utfordringer: startverdier, overtilpasning (weight decay, tidlig stopp), skalering, antall skjulte enheter og flere lokale minima.',
 'Tolke resultater fra gjentatte tilpasninger med ulikt antall noder (eksamen 2023 1e).',
 'Forklare sammenhengen mellom nevrale nett, PCR og lineære modeller.'
],
prereq: ['Modul 3 (PCR, ridge/weight decay).', 'Modul 4 (logistisk regresjon, softmax).', 'Kjerneregelen for derivasjon (MAT1110).'],
intuition: R`
<h2>Avledede kovariater som læres</h2>
<p>I PCR lager vi nye kovariater $Z_m=\mathbf v_m^TX$ fra kovariatenes variasjon, uten å se på $Y$. Et nevralt nett lager også nye kovariater fra lineærkombinasjoner av $X$, men (i) sender dem gjennom en ikke-lineær funksjon og (ii) velger retningene slik at prediksjonen av $Y$ blir best mulig. Det gjør modellen svært fleksibel – en «universell approksimator» når antall skjulte enheter er stort nok.</p>
<h2>En kredittvurderingsanalogi</h2>
<p>Tenk på de skjulte enhetene som en gruppe analytikere som hver ser på en bestemt kombinasjon av søkerens nøkkeltall (f.eks. «høy gjeld relativt til inntekt»), og gir en myk ja/nei-vurdering (sigmoid). Sluttbeslutningen er en vektet sum av analytikernes vurderinger. Nettverket lærer selv både hva hver analytiker skal se på og hvor mye hver skal telle.</p>
<h2>Prisen for fleksibiliteten</h2>
<p>Mange parametre, ikke-konveks optimering (flere lokale minima), lite tolkbarhet, og stor fare for overtilpasning. Regularisering (weight decay), standardisering og gjentatte tilpasninger fra tilfeldige startverdier er nødvendig.</p>
`,
theory: R`
<h2>Modellen (ESL 11.3)</h2>
<div class="def"><b>Ett skjult lag, $M$ skjulte enheter, $K$ utganger</b><br>
$Z_m=\sigma(\alpha_{0m}+\alpha_m^TX)$, $m=1,\dots,M$<br>
$T_k=\beta_{0k}+\beta_k^TZ$, $k=1,\dots,K$<br>
$f_k(X)=g_k(T)$.<br>
Samlet (formelarket 3e, én utgang): $f(x)=g\Big(\beta_0+\sum_m\beta_m\sigma\big(\alpha_{0m}+\sum_j\alpha_{jm}x_j\big)\Big)$.</div>
<ul><li><b>Aktivering:</b> sigmoid $\sigma(v)=1/(1+e^{-v})$ (klassisk); ReLU $\max(0,v)$ er vanlig i dype nett. Skalaen $\sigma(sv)$: liten $s$ gir nesten lineær aktivering, stor $s$ nesten en trappefunksjon.</li>
<li><b>Utgang:</b> regresjon $g(T)=T$ (identitet); klassifikasjon softmax $g_k(T)=e^{T_k}/\sum_\ell e^{T_\ell}$ – samme form som multinomisk logistisk regresjon.</li>
<li><b>Parametre:</b> $M(p+1)+K(M+1)$.</li>
<li><b>Lineær aktivering</b> ($\sigma$ = identitet) gir en lineær modell i $X$ (med rangbegrensning hvis $M\lt \min(p,K)$). Ikke-lineariteten er altså det som gjør nettet mer enn en lineær modell. Eksamen 2021 3a: med lineær $f$ blir modellen en regresjon på avledede retninger (som PCR/redusert rang), med sigmoid og stor $q$ et nevralt nett.</li></ul>

<h2>Tilpasning (ESL 11.4)</h2>
<p>Tap: $R(\theta)=\sum_k\sum_i(y_{ik}-f_k(x_i))^2$ (regresjon) eller kryssentropi $-\sum_i\sum_ky_{ik}\log f_k(x_i)$ (klassifikasjon; gir logistisk regresjon i de skjulte enhetene). Det globale minimum overtilpasser nesten alltid, så vi regulariserer.</p>
<div class="deriv"><div class="head"><b>Tilbakepropagering</b> (kvadratisk tap, regresjon med identitetsutgang). La $z_{mi}=\sigma(\alpha_{0m}+\alpha_m^Tx_i)$ og $R_i=\sum_k(y_{ik}-f_k(x_i))^2$.</div>
<ol><li>Utgangsvekter (kjerneregel én gang): $\dfrac{\partial R_i}{\partial\beta_{km}}=-2\big(y_{ik}-f_k(x_i)\big)g_k'(\beta_k^Tz_i)\,z_{mi}=\delta_{ki}z_{mi}$.</li>
<li>Skjulte vekter (kjerneregel gjennom $z_{mi}$): $\dfrac{\partial R_i}{\partial\alpha_{m\ell}}=-\sum_k2\big(y_{ik}-f_k(x_i)\big)g_k'(\beta_k^Tz_i)\,\beta_{km}\,\sigma'(\alpha_m^Tx_i)\,x_{i\ell}=s_{mi}x_{i\ell}$.</li>
<li>Tilbakepropageringslikningen: $s_{mi}=\sigma'(\alpha_m^Tx_i)\sum_k\beta_{km}\delta_{ki}$ – feilene i skjult lag beregnes fra feilene i utgangslaget.</li>
<li>Gradientnedstigning: $\beta_{km}\leftarrow\beta_{km}-\gamma_r\sum_i\delta_{ki}z_{mi}$, $\alpha_{m\ell}\leftarrow\alpha_{m\ell}-\gamma_r\sum_is_{mi}x_{i\ell}$ med læringsrate $\gamma_r$.</li></ol>
<p><b>Betydning:</b> Algoritmen har et <i>forlengs</i> pass (beregn $z$ og $f$ med gjeldende vekter) og et <i>baklengs</i> pass (beregn $\delta$, deretter $s$). Alle beregninger er lokale – hver enhet trenger bare informasjon fra enhetene den er koblet til, noe som gjør metoden svært parallelliserbar. Med $\sigma'(v)=\sigma(v)(1-\sigma(v))$ er deriverte billige.</p></div>
<p>Oppdateringen over (alle observasjoner) kalles batch-læring; oppdatering etter én eller noen få observasjoner (stokastisk gradientnedstigning) er standard for store data. En gjennomgang av alle data kalles en <i>epoke</i>.</p>

<h2>Praktiske utfordringer (ESL 11.5)</h2>
<ul><li><b>Startverdier:</b> små tilfeldige verdier nær null. Da er sigmoiden nesten lineær, og modellen starter nær en lineær modell og blir gradvis mer ikke-lineær. Eksakt null gir null gradient (alle enheter blir like); store verdier gir ofte dårlige løsninger.</li>
<li><b>Overtilpasning:</b> (i) <i>tidlig stopp</i> basert på et valideringssett; (ii) <b>weight decay</b>: minimer $R(\theta)+\lambda J(\theta)$ med $J(\theta)=\sum_{km}\beta_{km}^2+\sum_{m\ell}\alpha_{m\ell}^2$ – ridge-straff på vektene (<code>decay</code> i <code>nnet</code>). $\lambda$ velges med CV.</li>
<li><b>Skalering:</b> standardiser kovariatene (gjennomsnitt 0, standardavvik 1), slik at straffen og startverdiene virker likt på alle kovariater.</li>
<li><b>Antall skjulte enheter og lag:</b> det er generelt bedre med for mange enn for få enheter (5–100), og la weight decay ta seg av regulariseringen. Med for få enheter kan modellen ikke fange ikke-lineariteten.</li>
<li><b>Flere minima:</b> $R(\theta)$ er ikke-konveks. Tilpass flere ganger med ulike tilfeldige startverdier og velg den med lavest (straffet) feil, eller ta gjennomsnittet av prediksjonene (eller bagging).</li></ul>
<div class="callout small"><b>Eksamen 2023 1e i praksis:</b> For hvert antall skjulte noder tilpasses nettet 20 ganger fra ulike startverdier, og test-RMSE rapporteres. Velg antall noder ut fra gjennomsnittlig (eller median) valideringsfeil og spredningen mellom gjentakelsene – helst med CV, ikke på testsettet. Endelig modell: tilpass med det valgte antallet på alle treningsdata, gjerne som gjennomsnitt over flere starter, og rapporter feilen på et uavhengig testsett.</div>

<h2>Eksempler og diskusjon (ESL 11.6–11.8, 11.10)</h2>
<ul><li><b>Simulerte data (11.6):</b> En sum av to sigmoider passer perfekt til nettets struktur, og nettet gjør det godt. En radial funksjon $\prod_j\phi(X_j)$ er vanskelig: nettet trenger mange enheter og gjør det knapt bedre enn gjennomsnittet. Weight decay på 0,0005 er klart bedre enn ingen.</li>
<li><b>ZIP-koder (11.7):</b> Strukturerte nett med lokale forbindelser og delte vekter (forløpere til konvolusjonsnett) er mye bedre enn fullt koblede nett med samme antall parametre.</li>
<li><b>Diskusjon (11.8):</b> Nevrale nett er gode når signal-støy-forholdet er høyt og målet er prediksjon, ikke tolkning. De er «svarte bokser».</li>
<li><b>Beregning (11.10):</b> Tilbakepropagering koster $O(NpML)$ operasjoner per epoke ($L$ = antall epoker).</li>
<li><b>Dype nett:</b> flere skjulte lag, der hvert lag lager nye avledede kovariater fra det forrige. Teknikker som dropout og batch-normalisering (eksamen 2021 3b) stabiliserer og regulariserer treningen.</li></ul>
`,
examples: R`
<h2>Eksempel 1 (intuisjon): et forlengs pass</h2>
<p>To kovariater, to skjulte enheter, én utgang (regresjon). $\alpha_1=(\alpha_{01},\alpha_{11},\alpha_{21})=(0;\,1;\,-1)$, $\alpha_2=(-1;\,0{,}5;\,0{,}5)$, $\beta=(\beta_0,\beta_1,\beta_2)=(1;\,2;\,-3)$. For $x=(2,1)$:</p>
<p>$v_1=0+2-1=1$, $z_1=\sigma(1)=0{,}731$. $v_2=-1+1+0{,}5=0{,}5$, $z_2=\sigma(0{,}5)=0{,}622$. $f(x)=1+2\cdot0{,}731-3\cdot0{,}622=1+1{,}462-1{,}866=0{,}596$.</p>
<p>Antall parametre: $M(p+1)+K(M+1)=2\cdot3+1\cdot3=9$.</p>

<h2>Eksempel 2 (universitetsnivå): én gradient</h2>
<p>Fortsett eksempel 1 med $y=1$ og tap $R=(y-f)^2$. $\delta=-2(1-0{,}596)\cdot1=-0{,}808$ (identitetsutgang, $g'=1$).</p>
<p>$\partial R/\partial\beta_1=\delta z_1=-0{,}808\cdot0{,}731=-0{,}591$; $\partial R/\partial\beta_0=\delta=-0{,}808$.</p>
<p>For skjult enhet 1: $\sigma'(1)=0{,}731\cdot0{,}269=0{,}197$, $s_1=0{,}197\cdot\beta_1\cdot\delta=0{,}197\cdot2\cdot(-0{,}808)=-0{,}318$. $\partial R/\partial\alpha_{11}=s_1x_1=-0{,}636$, $\partial R/\partial\alpha_{21}=s_1x_2=-0{,}318$.</p>
<p>Med læringsrate 0,1 øker $\beta_1$ til $2{,}059$ og $\alpha_{11}$ til $1{,}064$ – begge i retning av å øke $f(x)$ mot $y=1$.</p>

<h2>Eksempel 3: parametertelling for MNIST-lignende data</h2>
<p>$p=784$ piksler, $M=100$ skjulte enheter, $K=10$ klasser: $100\cdot785+10\cdot101=78\,500+1\,010=79\,510$ parametre. Med 60 000 treningsbilder er weight decay eller tidlig stopp nødvendig.</p>
`,
connections: R`
<ul><li><b>Modul 3:</b> Weight decay = ridge-straff. Lineær aktivering gir regresjon på avledede retninger (som PCR, men retningene velges med tanke på $Y$).</li>
<li><b>Modul 4:</b> Softmax-utgang med kryssentropi er multinomisk logistisk regresjon på de skjulte enhetene. Et nett uten skjult lag er logistisk regresjon.</li>
<li><b>Modul 5:</b> Nevrale nett er basisutvidelser der basisfunksjonene $\sigma(\alpha_m^Tx)$ tilpasses.</li>
<li><b>Modul 3:</b> $M$, $\lambda$ og antall epoker velges med CV/validering.</li>
<li><b>Modul 8:</b> Gjennomsnitt over tilfeldige starter eller bagging reduserer variansen fra lokale minima.</li></ul>
`,
summary: R`
<h2>Viktigste formler</h2>
<div class="formula-box">$$Z_m=\sigma(\alpha_{0m}+\alpha_m^TX),\quad f_k(X)=g_k(\beta_{0k}+\beta_k^TZ),\quad \sigma(v)=\frac1{1+e^{-v}},\quad \sigma'=\sigma(1-\sigma)$$
$$\#\text{par}=M(p+1)+K(M+1),\qquad R(\theta)+\lambda\Big(\sum\beta^2+\sum\alpha^2\Big)$$
$$\frac{\partial R_i}{\partial\beta_{km}}=\delta_{ki}z_{mi},\quad \frac{\partial R_i}{\partial\alpha_{m\ell}}=s_{mi}x_{i\ell},\quad s_{mi}=\sigma'(\alpha_m^Tx_i)\sum_k\beta_{km}\delta_{ki}$$</div>
<h2>Du må kunne forklare</h2><ul><li>Modellens struktur og rollen til aktiverings- og utgangsfunksjonen.</li><li>Tilbakepropagering i ord og formel.</li><li>Weight decay, tidlig stopp, startverdier, skalering, flere minima.</li><li>Hvordan antall skjulte noder velges, og hvordan resultater fra gjentatte tilpasninger tolkes.</li><li>Fordeler og ulemper ved nevrale nett.</li></ul>
<h2>Du må kunne regne ut</h2><ul><li>Et forlengs pass og antall parametre.</li><li>Gradienten for én observasjon i et lite nett.</li></ul>
<h2>Typiske eksamensfeller</h2><ul><li>Starte med vekter eksakt lik null.</li><li>Velge antall noder på testsettet og deretter rapportere testfeilen som ærlig.</li><li>Påstå at globalt minimum av treningsfeilen er målet.</li></ul>
`,
exercises: [
{ id: 'm11-1', level: 1, title: 'Parametertelling', q: R`<p>Hvor mange parametre har et nett med $p=8$ kovariater, $M=5$ skjulte enheter og (a) én regresjonsutgang, (b) $K=3$ klasser med softmax?</p>`, sol: R`<p>(a) $5\cdot9+1\cdot6=51$. (b) $5\cdot9+3\cdot6=63$ (i praksis er én klasse overflødig med softmax, som i multinomisk logistisk regresjon).</p>` },
{ id: 'm11-2', level: 1, title: 'Lineær aktivering', q: R`<p>Vis at hvis $\sigma(v)=v$, er $f(x)$ en lineær funksjon av $x$. Hva er da poenget med det skjulte laget?</p>`, sol: R`<p>$f(x)=\beta_0+\sum_m\beta_m(\alpha_{0m}+\alpha_m^Tx)=\big(\beta_0+\sum_m\beta_m\alpha_{0m}\big)+\big(\sum_m\beta_m\alpha_m\big)^Tx$ – lineær. Uten ikke-linearitet gir det skjulte laget ingen ekstra fleksibilitet (bare en rangbegrensning hvis $M$ er liten, som i regresjon på avledede retninger). Ikke-lineariteten er hele poenget.</p>` },
{ id: 'm11-3', level: 2, title: 'Forlengs pass og sigmoid-skala', q: R`<p>Ett skjult nevron: $z=\sigma(s\cdot(x-1))$, $f=2z$. (a) Beregn $f$ for $x=0;1;2$ med $s=1$ og $s=10$. (b) Hva skjer når $s\to\infty$ og når $s\to0$? Knytt til startverdier.</p>`, sol: R`<p>(a) $s=1$: $\sigma(-1)=0{,}269$, $\sigma(0)=0{,}5$, $\sigma(1)=0{,}731$ ⇒ $f=0{,}538;\,1;\,1{,}462$. $s=10$: $\sigma(-10)\approx0{,}0000454$, $0{,}5$, $0{,}99995$ ⇒ $f\approx0;\,1;\,2$.</p><p>(b) $s\to\infty$: trappefunksjon (terskel i $x=1$). $s\to0$: $\sigma(sv)\approx\frac12+\frac{sv}4$ – nesten lineær. Små startverdier gir altså en nesten lineær startmodell.</p>` },
{ id: 'm11-4', level: 2, title: 'Gradient for klassifikasjon', q: R`<p>Ett skjult lag, to klasser med sigmoid-utgang $f=\sigma(T)$, $T=\beta_0+\beta^Tz$, og kryssentropitap $R_i=-[y_i\log f_i+(1-y_i)\log(1-f_i)]$. Vis at $\partial R_i/\partial T_i=f_i-y_i$, og finn $\partial R_i/\partial\beta_m$.</p>`, sol: R`<p>$\partial R_i/\partial f=-\frac{y_i}{f_i}+\frac{1-y_i}{1-f_i}=\frac{f_i-y_i}{f_i(1-f_i)}$ og $\partial f/\partial T=f(1-f)$. Produktet er $f_i-y_i$. Da er $\partial R_i/\partial\beta_m=(f_i-y_i)z_{mi}$ – samme form som score-funksjonen i logistisk regresjon, med $z$ i stedet for $x$.</p>` },
{ id: 'm11-5', level: 3, title: 'Eksamenstrening: velge antall skjulte noder', q: R`<p>Et nett med decay 1 tilpasses 20 ganger for $M\in\{5,20,50,100,200\}$. Gjennomsnittlig test-RMSE: 640, 590, 575, 560, 554; standardavvik over de 20 gjentakelsene: 15, 20, 30, 45, 60. (a) Kommenter resultatene. (b) Hvordan bør endelig modell velges og evalueres? (c) Hvorfor varierer resultatene mellom gjentakelsene, og hva kan gjøres?</p>`, sol: R`<p>(a) Feilen synker med $M$, men flater ut; forskjellen mellom 100 og 200 er liten sammenlignet med spredningen. Spredningen øker med $M$ – større nett er mer følsomme for startverdier.</p><p>(b) Valget bør gjøres med CV eller et valideringssett, ikke testsettet. Med decay er det ofte trygt å velge en stor $M$, men 100 kan være like god som 200 med lavere variasjon. Tilpass endelig modell på alle treningsdata, gjerne som gjennomsnitt av flere starter, og evaluer én gang på et uavhengig testsett.</p><p>(c) Ikke-konveks optimering med tilfeldige startverdier gir ulike lokale minima. Ta gjennomsnittet av prediksjonene fra flere starter, eller velg den med lavest valideringsfeil.</p>` },
{ id: 'm11-6', level: 3, title: 'Tilbakepropagering for to observasjoner', q: R`<p>Nett med én kovariat, ett skjult nevron uten bias: $z=\sigma(\alpha x)$, $f=\beta z$. Data $(x,y)=(1,1)$ og $(-1,0)$. Start $\alpha=0$, $\beta=1$, tap $\sum(y-f)^2$. (a) Beregn gradientene. (b) Forklar hvorfor $\alpha=0$ er et dårlig startpunkt her selv om gradienten for $\alpha$ ikke er null.</p>`, sol: R`<p>(a) $z=\sigma(0)=0{,}5$ for begge, $f=0{,}5$. Residualer $y-f$: $0{,}5$ og $-0{,}5$. $\partial R/\partial\beta=\sum-2(y_i-f_i)z_i=-2(0{,}5)(0{,}5)-2(-0{,}5)(0{,}5)=0$. $\partial R/\partial\alpha=\sum-2(y_i-f_i)\beta\sigma'(0)x_i=-2(0{,}5)(0{,}25)(1)-2(-0{,}5)(0{,}25)(-1)=-0{,}25-0{,}25=-0{,}5$. Så $\alpha$ øker og skiller observasjonene.</p><p>(b) Med bare ett nevron går det bra. Men med flere nevroner som alle starter i null, får de identiske gradienter og forblir identiske gjennom hele treningen (symmetri) – nettet oppfører seg som om det hadde ett nevron. Derfor brukes små <i>tilfeldige</i> startverdier.</p>` }
],
bookExercises: [
 { label: 'Ekstraoppgaver 12 og 13 (uke 16, 2026)', note: 'nevrale nett i R med nnet() og mlp(); eksempelskript zip_nn.R på <a href="' + U + 'v22/r-scripts/" target="_blank">v22-siden</a>', sol: [{ t: 'oppg. 12', url: L + 'extra_12_berit.r' }, { t: 'oppg. 13', url: L + 'extra_13_berit.r' }] }
],
examRefs: ['2023-1', '2021-3', '2022-3', '2018-1'],
checklist: [
 'Jeg kan skrive modellen med ett skjult lag og telle parametre.',
 'Jeg kan forklare aktiverings- og utgangsfunksjoner.',
 'Jeg kan utlede tilbakepropageringslikningene.',
 'Jeg kan forklare weight decay, tidlig stopp, startverdier og skalering.',
 'Jeg kan forklare hvordan antall skjulte noder velges og hvordan resultater fra gjentatte tilpasninger tolkes.',
 'Jeg kan forklare sammenhengen med PCR og logistisk regresjon.'
],
quiz: [
 { q: 'Hvor mange parametre har et nett med $p=3$, $M=4$ og én utgang?', opts: ['16', '21', '12', '20'], a: 1, expl: '$4\\cdot4+1\\cdot5=21$.' },
 { q: 'Weight decay tilsvarer', opts: ['lasso på vektene', 'ridge-straff på vektene', 'tidlig stopp', 'dropout'], a: 1, expl: '$J(\\theta)=\\sum\\beta^2+\\sum\\alpha^2$.' },
 { q: 'Hvorfor startes vektene nær (men ikke lik) null?', opts: ['For å få raskere konvergens til globalt minimum', 'Modellen starter nesten lineær og blir gradvis ikke-lineær; eksakt null gir symmetri/null gradient', 'For å unngå negative prediksjoner', 'Det spiller ingen rolle'], a: 1, expl: 'ESL 11.5.1.' },
 { q: 'Et nevralt nett med identitetsaktivering i skjult lag er', opts: ['en lineær modell i $x$', 'et regresjonstre', 'en glattende spline', 'en kjerneglatter'], a: 0, expl: 'Sammensetning av lineære funksjoner er lineær.' },
 { q: 'I tilbakepropagering beregnes feilene $s_{mi}$ i skjult lag fra', opts: ['inndataene direkte', 'utgangsfeilene $\\delta_{ki}$ og vektene $\\beta_{km}$', 'tilfeldige tall', 'testsettet'], a: 1, expl: '$s_{mi}=\\sigma\'(\\alpha_m^Tx_i)\\sum_k\\beta_{km}\\delta_{ki}$.' }
]
});
})();
