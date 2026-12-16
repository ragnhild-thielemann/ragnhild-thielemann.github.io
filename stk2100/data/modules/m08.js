(function () {
const R = String.raw;
const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
const L = U + 'v26/undervisningsmateriell/losningsforslag/';
window.STK.modules.push({
id: 'm08', num: 8, title: 'Additive modeller og beslutningstrær', short: 'GAM og trær',
eslShort: 'ESL 9.1–9.2', deps: ['m06', 'm05'],
esl: R`9.1 Generalized Additive Models (s. 295): 9.1.1 Fitting Additive Models (s. 297), 9.1.2 Additive Logistic Regression (s. 299), 9.1.3 Summary (s. 304). 9.2 Tree-Based Methods (s. 305): 9.2.1 Background, 9.2.2 Regression Trees (s. 307), 9.2.3 Classification Trees (s. 308), 9.2.4 Other Issues (s. 310), 9.2.5 Spam Example (s. 313). <span class="faint">2025-pensum hadde også 9.4 (MARS); det var ikke med i 2026-foliene.</span>`,
islr: R`7.7 (GAM), 8.1 (Basics of Decision Trees).`,
lectures: [{ label: 'STK2100-8: Generalised additive models and tree based methods (v26)', url: U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-8.pdf' }],
intro: R`<p>To svært forskjellige måter å bli kvitt linearitetsantakelsen på. <b>Additive modeller</b> lar hver kovariat få sin egen glatte effekt, men beholder additiviteten – de er tolkbare og unngår forbannelsen ved høy dimensjon. <b>Beslutningstrær</b> deler kovariatrommet i rektangler og predikerer en konstant i hvert; de fanger interaksjoner automatisk og er lette å forklare, men har høy varians. Begge har vært med på nesten alle eksamener: GAM-plott og ANOVA-tabeller, og trær der du skal lese av prediksjoner og forklare splitter.</p>`,
goals: [
 'Formulere additive modeller og GAM med lenkefunksjon, og beskrive backfitting-algoritmen.',
 'Tolke GAM-utskrift: effektive frihetsgrader, partielle effektplott og ANOVA for ikke-parametriske ledd.',
 'Beskrive rekursiv binær splitting for regresjons- og klassifikasjonstrær.',
 'Regne ut beste splitt, Gini-indeks og kryssentropi for små eksempler.',
 'Forklare kostnadskompleksitets-beskjæring og valg av $\\alpha$ med CV.',
 'Lese av prediksjoner fra et tre og forklare hvordan trær fanger interaksjoner.',
 'Diskutere fordeler og ulemper ved trær (tolkbarhet, varians, glatthet, additiv struktur).'
],
prereq: ['Modul 6 (glattende splines, df).', 'Modul 5 (logistisk regresjon, log-odds).', 'Modul 3 (CV).'],
intuition: R`
<h2>Additive modeller: fleksibilitet uten å miste oversikten</h2>
<p>En bank vil vite hvordan misligholdsrisiko avhenger av inntekt, alder og gjeldsgrad – men risikoen er neppe lineær i alder. En additiv modell $\log\text{odds}=\alpha+f_1(\text{inntekt})+f_2(\text{alder})+f_3(\text{gjeld})$ lar hver effekt ha sin egen form, og hver $f_j$ kan plottes og tolkes «alt annet likt». Prisen er at interaksjoner ikke fanges automatisk.</p>
<h2>Trær: som en serie ja/nei-spørsmål</h2>
<p>«Er boligen større enn 80 m²? Hvis ja: ligger den sentralt?» Et regresjonstre stiller slike spørsmål etter tur og gir en prediksjon i hver ende (blad). Trær ligner menneskelig beslutningstaking, håndterer kategoriske kovariater naturlig og fanger interaksjoner: effekten av «sentralt» kan være forskjellig i grenen for store og små boliger. Men trær er ustabile – litt endrede data kan gi et helt annet tre. Det løses i modul 9 og 10 ved å kombinere mange trær.</p>
`,
theory: R`
<h2>Additive modeller (ESL 9.1)</h2>
<div class="def"><b>Modell</b><br>$Y=\alpha+\sum_{j=1}^pf_j(X_j)+\varepsilon$, med $\E\varepsilon=0$. Generalisert: $g(\mu(X))=\alpha+\sum_jf_j(X_j)$, f.eks. logit-lenke for binær respons (formelarket 4d). Noen ledd kan være lineære eller faktorer.</div>
<div class="def"><b>Tilpasningskriterium</b><br>$\mathrm{PRSS}(\alpha,f_1,\dots,f_p)=\sum_i\Big(y_i-\alpha-\sum_jf_j(x_{ij})\Big)^2+\sum_j\lambda_j\int f_j''(t_j)^2\,dt_j$.<br>Hver $f_j$ blir en kubisk glattende spline. For identifiserbarhet kreves $\sum_if_j(x_{ij})=0$ for alle $j$, slik at $\hat\alpha=\bar y$.</div>
<div class="deriv"><div class="head"><b>Backfitting-algoritmen</b></div>
<ol><li>Initialiser $\hat\alpha=\bar y$, $\hat f_j\equiv0$.</li>
<li>Gjenta for $j=1,\dots,p,1,\dots,p,\dots$:
<br>(a) Partielle residualer: $r_{ij}=y_i-\hat\alpha-\sum_{k\ne j}\hat f_k(x_{ik})$.
<br>(b) Glatt: $\hat f_j\leftarrow\mathcal S_j[\{r_{ij}\}_i]$ (f.eks. glattende spline av $r_{ij}$ mot $x_{ij}$).
<br>(c) Sentrer: $\hat f_j\leftarrow\hat f_j-\frac1N\sum_i\hat f_j(x_{ij})$.</li>
<li>Stopp når alle $\hat f_j$ endrer seg mindre enn en terskel (de «stabiliserer seg»).</li></ol>
<p><b>Hvorfor det virker:</b> Hvis modellen stemmer, er $\E\big(Y-\alpha-\sum_{k\ne j}f_k(X_k)\mid X_j\big)=f_j(X_j)$, så å glatte partielle residualer mot $x_j$ estimerer $f_j$. Med lineære glattere er backfitting Gauss–Seidel-iterasjon for et lineært likningssystem. (Faglærers presisering 19.03.2026: sentreringen gjør hver $f_j$ til gjennomsnitt null, og konvergens betyr at $f_j$-ene stabiliserer seg.)</p></div>
<p><b>Frihetsgrader:</b> Hver glatter $\bS_j$ har $\mathrm{df}_j=\tr\bS_j$; R rapporterer gjerne df per ledd inkludert den lineære delen. Modellens totale df ≈ $1+\sum_j\mathrm{df}_j$, og det er dette som inngår i AIC/BIC (eksamen 2021 2a: regn ut effektivt antall parametre fra log-likelihood og AIC: $|\theta|=(\mathrm{AIC}+2\ell)/2$).</p>
<p><b>Additiv logistisk regresjon (9.1.2)</b> tilpasses med <i>local scoring</i>: Newton–Raphson/IRLS der det vektede lineære regresjonssteget erstattes av vektet backfitting på den justerte responsen $z_i=\hat\eta_i+\frac{y_i-\hat p_i}{\hat p_i(1-\hat p_i)}$ med vekter $\hat p_i(1-\hat p_i)$.</p>
<p><b>Tolkning av utskrift</b> (R-pakken gam): «Anova for Parametric Effects» tester den lineære delen av hvert ledd; «Anova for Nonparametric Effects» tester om den <i>ikke-lineære</i> delen er null. Lav p-verdi i den siste ⇒ evidens for ikke-lineær effekt. Partielle effektplott viser $\hat f_j$ med punktvise standardfeilbånd; se etter om en rett linje passer innenfor båndene.</p>

<h2>Trebaserte metoder (ESL 9.2)</h2>
<div class="def"><b>Regresjonstre</b><br>$f(x)=\sum_{m=1}^Mc_mI(x\in R_m)$ (formelarket 3f), der $R_1,\dots,R_M$ er rektangler fra rekursiv binær splitting. Med kvadratisk tap er $\hat c_m=\mathrm{gjennomsnitt}(y_i\mid x_i\in R_m)$.</div>
<div class="deriv"><div class="head"><b>Grådig splitting.</b> Å finne den globalt beste partisjonen er beregningsmessig umulig, så vi splitter én node om gangen.</div>
<ol><li>For kovariat $j$ og splittpunkt $s$: $R_1(j,s)=\{X\mid X_j\le s\}$, $R_2(j,s)=\{X\mid X_j\gt s\}$.</li>
<li>Velg $(j,s)$ som løser $\min_{j,s}\Big[\min_{c_1}\sum_{x_i\in R_1}(y_i-c_1)^2+\min_{c_2}\sum_{x_i\in R_2}(y_i-c_2)^2\Big]$, der indre minimum er gjennomsnittene $\hat c_1,\hat c_2$.</li>
<li>For hver $j$ trengs bare $N-1$ kandidat-$s$ (midtpunkter mellom sorterte verdier), så søket er raskt.</li>
<li>Gjenta i hver av de to nye regionene.</li></ol></div>
<p><b>Hvilke partisjoner kan et tre lage?</b> Bare de som kan oppnås ved gjentatte splitter parallelt med aksene, der hver splitt deler <i>én eksisterende region</i> i to (oblig 2, 2026, oppgave 1). En «nålehjul»-partisjon med fire rektangler som griper inn i hverandre kan ikke lages, fordi første splitt må gå tvers gjennom hele rommet.</p>
<h3>Hvor stort tre? Kostnadskompleksitets-beskjæring</h3>
<p>Å stoppe når en splitt gir liten forbedring er kortsynt – en tilsynelatende verdiløs splitt kan følges av en svært god. Strategien er å vokse et stort tre $T_0$ (f.eks. til hver node har ≤ 5 observasjoner), og deretter beskjære:</p>
$$C_\alpha(T)=\sum_{m=1}^{|T|}N_mQ_m(T)+\alpha|T|,\qquad Q_m(T)=\frac1{N_m}\sum_{x_i\in R_m}(y_i-\hat c_m)^2.$$
<p>For hver $\alpha$ finnes et entydig minste deltre $T_\alpha\subseteq T_0$. Det finnes ved <i>weakest link pruning</i>: kollaps etter tur den interne noden som gir minst økning i $\sum N_mQ_m$ per fjernet blad. Dette gir en nøstet følge av trær, og $\alpha$ (eller treets størrelse) velges med $K$-fold CV. $\alpha=0$ gir $T_0$; stor $\alpha$ gir mindre trær.</p>

<h3>Klassifikasjonstrær (9.2.3)</h3>
<p>I node $m$ er $\hat p_{mk}=\frac1{N_m}\sum_{x_i\in R_m}I(y_i=k)$, og noden klassifiseres til $k(m)=\argmax_k\hat p_{mk}$. Urenhetsmål $Q_m(T)$:</p>
<ul><li>Feilklassifisering: $1-\hat p_{mk(m)}$.</li>
<li>Gini-indeks: $\sum_k\hat p_{mk}(1-\hat p_{mk})$.</li>
<li>Kryssentropi (avvik): $-\sum_k\hat p_{mk}\log\hat p_{mk}$.</li></ul>
<p>Gini og kryssentropi er deriverbare og mer følsomme for endringer i nodesannsynlighetene, så de brukes til å <b>vokse</b> treet; feilklassifiseringsraten brukes ofte ved <b>beskjæring</b>. Eksempel (ESL): 400/400 kan splittes i (300,100)+(100,300) eller (200,400)+(200,0). Begge gir feilrate 0,25, men den andre gir en ren node og lavere Gini – den foretrekkes.</p>
<p><b>Samme klasse i to søsterblader</b> (eksamen 2024 3c): Splitten kan likevel redusere Gini/avvik fordi den gjør nodene renere (f.eks. 55 % og 95 % i stedet for 75 %). Treet estimerer en sannsynlighet i hvert blad; klassen er bare sannsynligheten avrundet ved 0,5.</p>

<h3>Andre forhold (9.2.4)</h3>
<ul><li><b>Kategoriske kovariater</b> med $q$ nivåer: $2^{q-1}-1$ mulige splitter, men for binær respons kan nivåene sorteres etter andel i klasse 1, og da er det nok å se på $q-1$ splitter.</li>
<li><b>Tapsmatrise:</b> ulike kostnader for feilklassifisering kan bygges inn ved å vekte observasjonene.</li>
<li><b>Manglende verdier:</b> egen kategori «mangler», eller surrogatsplitter (kovariater som etterligner primærsplitten).</li>
<li><b>Hvorfor binære splitter?</b> Flerveissplitter fragmenterer data for raskt; de kan uansett oppnås med flere binære.</li>
<li><b>Ustabilitet / høy varians:</b> en liten endring i data kan endre første splitt, og hele treet under. Bagging og random forests reduserer dette (modul 9).</li>
<li><b>Manglende glatthet:</b> prediksjonsflaten er stykkevis konstant.</li>
<li><b>Vanskelig å fange additiv struktur:</b> $Y=c_1I(X_1\lt t_1)+c_2I(X_2\lt t_2)+\varepsilon$ krever at splitten på $X_2$ gjentas i begge grener.</li></ul>
<h3>Trær og interaksjoner</h3>
<p>Hver vei fra rot til blad er et produkt av indikatorer på flere kovariater, så effekten av én kovariat kan avhenge av en annen. Typisk tegn på interaksjon: grenene etter en splitt på $X_1$ splitter på $X_2$ ved ulike punkter eller med ulike effekter (eksamen 2025 1e: splitt på time ved 10,5 i én gren og 9,5 i en annen avhengig av arbeidsdag). Men trær kan også «late som» de finner interaksjoner fordi de ikke kan representere additive effekter effektivt – sjekk alltid mot testfeilen (eksamen 2026 1d).</p>
<h3>Likelihood for trær</h3>
<p>Et regresjonstre med $M$ blader og normalfordelte feil er en normal lineær modell med indikatorer for bladene som kovariater: $M$ forventningsparametre + $\sigma$ (eksamen 2017 1d). For et klassifikasjonstre med to klasser er log-likelihooden $\sum_m\sum_{x_i\in R_m}\big[y_i\log\hat p_m+(1-y_i)\log(1-\hat p_m)\big]$ med ett parameter per blad (eksamen 2018 1e). Splittvalgene gjør at antall «effektive» parametre egentlig er større enn antall blader, så AIC basert bare på blader er for optimistisk.</p>
`,
examples: R`
<h2>Eksempel 1 (intuisjon): beste splitt for hånd</h2>
<p>Seks observasjoner: $x=(1,2,3,4,5,6)$, $y=(5,6,5,12,13,11)$. Kandidatsplitter $s\in\{1{,}5;2{,}5;3{,}5;4{,}5;5{,}5\}$.</p>
<table><thead><tr><th>$s$</th><th>venstre (gj.sn.)</th><th>høyre (gj.sn.)</th><th>RSS</th></tr></thead><tbody>
<tr><td>1,5</td><td>{5} (5)</td><td>{6,5,12,13,11} (9,4)</td><td>0+(11,56+19,36+6,76+12,96+2,56)=53,2</td></tr>
<tr><td>2,5</td><td>{5,6} (5,5)</td><td>{5,12,13,11} (10,25)</td><td>0,5+(27,56+3,06+7,56+0,56)=39,25</td></tr>
<tr><td>3,5</td><td>{5,6,5} (5,33)</td><td>{12,13,11} (12)</td><td>0,667+2=2,67</td></tr>
<tr><td>4,5</td><td>{5,6,5,12} (7)</td><td>{13,11} (12)</td><td>(4+1+4+25)+2=36</td></tr>
<tr><td>5,5</td><td>{5,6,5,12,13} (8,2)</td><td>{11} (11)</td><td>(10,24+4,84+10,24+14,44+23,04)=62,8</td></tr></tbody></table>
<p>Beste splitt: $x\le3{,}5$, med prediksjoner 5,33 og 12.</p>

<h2>Eksempel 2 (universitetsnivå): Gini, entropi og feilrate</h2>
<p>En node med 100 observasjoner (60 A, 40 B) kan splittes som (i) $(50A,10B)+(10A,30B)$ eller (ii) $(60A,25B)+(0A,15B)$.</p>
<p>Foreldrenode: Gini $=2\cdot0{,}6\cdot0{,}4=0{,}48$; feilrate 0,40.</p>
<p>(i): venstre $p=5/6$: Gini $2\cdot\frac56\cdot\frac16=0{,}278$; høyre $p_A=0{,}25$: Gini $0{,}375$. Vektet: $0{,}6\cdot0{,}278+0{,}4\cdot0{,}375=0{,}317$. Feilrate: $(10+10)/100=0{,}20$.</p>
<p>(ii): venstre $p_A=60/85=0{,}706$: Gini $2\cdot0{,}706\cdot0{,}294=0{,}415$; høyre ren: 0. Vektet: $0{,}85\cdot0{,}415=0{,}353$. Feilrate: $25/100=0{,}25$.</p>
<p>Her foretrekker både Gini og feilrate splitt (i). Kryssentropi (naturlig log) for (i): venstre $-(\frac56\ln\frac56+\frac16\ln\frac16)=0{,}451$, høyre $-(0{,}25\ln0{,}25+0{,}75\ln0{,}75)=0{,}562$, vektet $0{,}496$; for (ii): venstre $0{,}606$, vektet $0{,}515$. Også entropi foretrekker (i).</p>

<h2>Eksempel 3: lese prediksjon fra et tre og sammenligne med lineær modell</h2>
<p>Et tre for betongstyrke splitter først på alder ≤ 21 dager, deretter (for eldre betong) på sement ≤ 355, og deretter på superplastifiserer ≤ 6,5. For en prøve på 70 dager, 400 kg sement og 8 kg superplastifiserer følger vi høyre–høyre–høyre og leser av bladverdien. Med superplastifiserer 0,7 går vi til venstre i siste splitt. Forskjellen mellom bladene er treets «effekt» av superplastifiserer – men bare i denne grenen. I en lineær modell er effekten derimot den samme uansett alder: $\hat\beta\cdot(8-0{,}7)$. (Konstruert eksempel; eksamen 2025 1e og 2026 1d spør om akkurat slike utfyllinger.)</p>
`,
connections: R`
<ul><li><b>Modul 6:</b> Hver $f_j$ i en GAM er en glattende spline (eller regresjonsspline med <code>ns()</code>).</li>
<li><b>Modul 7:</b> Additiv struktur er en måte å unngå forbannelsen ved høy dimensjon på: hver glatting er endimensjonal.</li>
<li><b>Modul 5:</b> Additiv logistisk regresjon generaliserer logistisk regresjon; klassifikasjonstrær gir ikke-lineære grenser.</li>
<li><b>Modul 3:</b> Treets størrelse ($\alpha$) og GAM-ens df velges med CV eller AIC/BIC.</li>
<li><b>Modul 9–10:</b> Trær er byggeklossene i bagging, random forests og boosting, som reduserer variansen eller biasen.</li></ul>
`,
summary: R`
<h2>Viktigste formler</h2>
<div class="formula-box">$$g(\mu)=\alpha+\sum_jf_j(x_j),\qquad r_{ij}=y_i-\hat\alpha-\sum_{k\ne j}\hat f_k(x_{ik})$$
$$f(x)=\sum_mc_mI(x\in R_m),\quad \hat c_m=\bar y_{R_m},\quad C_\alpha(T)=\sum_mN_mQ_m(T)+\alpha|T|$$
$$\text{Gini}=\sum_k\hat p_{mk}(1-\hat p_{mk}),\quad \text{entropi}=-\sum_k\hat p_{mk}\log\hat p_{mk},\quad \text{feilrate}=1-\max_k\hat p_{mk}$$</div>
<h2>Du må kunne forklare</h2><ul><li>Backfitting (sentrering, konvergens).</li><li>Hvordan df beregnes for GAM og hvordan ikke-linearitet testes.</li><li>Rekursiv binær splitting, beskjæring og valg av $\alpha$ med CV.</li><li>Hvorfor trær fanger interaksjoner, og hvorfor de har høy varians.</li><li>Hvorfor to søsterblader kan ha samme klasse.</li><li>Fordeler ved trær framfor logistisk regresjon (tolkbarhet, interaksjoner, kategoriske kovariater uten dummyer, robusthet mot monotone transformasjoner).</li></ul>
<h2>Du må kunne regne ut</h2><ul><li>Beste splitt for et lite datasett.</li><li>Gini, entropi og feilrate.</li><li>Prediksjon fra et tre; antall parametre i et tre.</li></ul>
<h2>Typiske eksamensfeller</h2><ul><li>Tolke rekkefølgen av splitter som eneste mål på viktighet (variabler kan også være viktige lenger ned eller i surrogatsplitter).</li><li>Glemme at et tre kan dele samme kovariat flere ganger.</li><li>Konkludere med interaksjon fra treet når treet er dårligst på testfeil.</li></ul>
`,
exercises: [
{ id: 'm08-1', level: 1, title: 'GAM eller tre?', q: R`<p>For hvert scenario, foreslå GAM eller tre og begrunn: (a) effekten av temperatur på strømforbruk er U-formet og antas ikke å avhenge av andre variabler; (b) effekten av rabatt på salg er helt forskjellig for nye og eksisterende kunder; (c) du skal forklare modellen for en kunde uten statistikkbakgrunn.</p>`, sol: R`<p>(a) GAM – glatt, ikke-lineær hovedeffekt uten interaksjon. (b) Tre – sterk interaksjon fanges naturlig (eller GAM med eksplisitt interaksjonsledd). (c) Et lite, beskåret tre er lettest å forklare som en serie spørsmål; en GAM med få plott kan også fungere.</p>` },
{ id: 'm08-2', level: 1, title: 'Backfitting i ord', q: R`<p>Forklar hvorfor backfitting sentrerer hver $\hat f_j$, og hva som går galt uten sentrering.</p>`, sol: R`<p>Modellen $\alpha+\sum f_j$ er ikke identifiserbar: man kan legge til en konstant til $f_1$ og trekke den fra $f_2$ uten å endre tilpasningen. Sentreringen ($\sum_if_j(x_{ij})=0$) fjerner denne friheten, slik at $\hat\alpha=\bar y$ og hver $\hat f_j$ tolkes som avvik fra gjennomsnittet. Uten sentrering kan konstanter «drive» mellom leddene og algoritmen konvergere dårlig.</p>` },
{ id: 'm08-3', level: 2, title: 'Beste splitt', q: R`<p>Data: $(x_1,x_2,y)$ = (1,1,3), (2,1,4), (3,2,10), (4,2,11), (1,2,9), (2,2,10). Finn beste første splitt blant $x_1\le1{,}5$, $x_1\le2{,}5$, $x_2\le1{,}5$.</p>`, sol: R`<p>$x_1\le1{,}5$: venstre {3,9} (6), høyre {4,10,11,10} (8,75): RSS $=18+(22{,}56+1{,}56+5{,}06+1{,}56)=48{,}75$. $x_1\le2{,}5$: venstre {3,4,9,10} (6,5), høyre {10,11} (10,5): RSS $=(12{,}25+6{,}25+6{,}25+12{,}25)+0{,}5=37{,}5$. $x_2\le1{,}5$: venstre {3,4} (3,5), høyre {10,11,9,10} (10): RSS $=0{,}5+2=2{,}5$. Beste: $x_2\le1{,}5$.</p>` },
{ id: 'm08-4', level: 2, title: 'Gini vs. feilrate', q: R`<p>En node har 80 av klasse A og 20 av klasse B. Splitt 1: (70A,0B)+(10A,20B). Splitt 2: (40A,10B)+(40A,10B). Beregn vektet feilrate og Gini for begge, og kommenter.</p>`, sol: R`<p>Foreldre: feilrate 0,2, Gini $2\cdot0{,}8\cdot0{,}2=0{,}32$. Splitt 1: feilrate $(0+10)/100=0{,}10$; Gini: venstre 0, høyre $2\cdot\frac13\cdot\frac23=0{,}444$, vektet $0{,}3\cdot0{,}444=0{,}133$. Splitt 2: nodene er identiske med foreldrenoden: feilrate 0,2, Gini 0,32 – ingen gevinst. Splitt 1 er klart best med begge mål.</p>` },
{ id: 'm08-5', level: 3, title: 'Beskjæring', q: R`<p>Et tre $T_0$ har fire blader med $N_mQ_m$ (RSS per blad) 10, 12, 8, 15. Bladene 1 og 2 er søsken med forelder $A$ (RSS hvis kollapset: 30), bladene 3 og 4 er søsken med forelder $B$ (RSS hvis kollapset: 25). Roten har RSS 120. (a) Hvilken node kollapses først ved weakest link pruning? (b) For hvilke $\alpha$ er hvert deltre optimalt?</p>`, sol: R`<p>(a) Økning per fjernet blad: $A$: $30-22=8$; $B$: $25-23=2$. Kollaps $B$ først (svakeste ledd, $\alpha=2$).</p><p>(b) Etter å ha kollapset $B$: blader 1, 2, $B$ med RSS 47. Neste: $A$ gir $30+25=55$, økning 8 ⇒ $\alpha=8$. Deretter roten: $120-55=65$ over 1 blad ⇒ $\alpha=65$. Altså: $T_0$ for $0\le\alpha\le2$; tre blader for $2\le\alpha\le8$; to blader ($A$,$B$) for $8\le\alpha\le65$; bare roten for $\alpha\ge65$. Hvilken $\alpha$ som brukes, bestemmes med CV.</p>` },
{ id: 'm08-6', level: 3, title: 'Eksamenstrening: trær, likelihood og interaksjon', q: R`<p>Et regresjonstre med 9 blader tilpasses $N=400$ observasjoner med normalfordelte feil. Log-likelihooden er $-697{,}5$. En GAM har $\ell=-690{,}0$ og effektive df 12 (inkl. skjæringsledd), og en lineær modell har $\ell=-760{,}0$ med 7 parametre (inkl. $\sigma$). (a) Hvor mange parametre har treet? (b) Beregn AIC for alle tre. (c) Hvorfor er AIC for treet egentlig for optimistisk? (d) Hvordan kan et tre fange interaksjoner, og hvorfor kan det være dårlig til å fange additive effekter?</p>`, sol: R`<p>(a) 9 bladkonstanter + $\sigma$ = 10.</p><p>(b) Tre: $1395+20=1415$. GAM: $1380+2\cdot13=1406$ (12 df + $\sigma$). Lineær: $1520+14=1534$. GAM er best, treet nær.</p><p>(c) Splittkovariatene og splittpunktene er også valgt fra dataene, men telles ikke. Det effektive parameterantallet er større enn 10.</p><p>(d) Ulike grener kan splitte på forskjellige kovariater og ved forskjellige punkter, så effekten av én kovariat avhenger av verdien til en annen. En ren additiv effekt av $X_2$ må derimot gjentas i hver gren under en splitt på $X_1$, noe som krever mange blader og data.</p>` }
],
bookExercises: [
 { label: 'ESL 9.6 (i b: bare tre)', note: 'ozon-data: <a href="' + U + 'data/ozone.data" target="_blank">ozone.data</a>, <a href="' + U + 'data/ozone.info.txt" target="_blank">info</a>', sol: [{ t: 'R-løsning', url: L + 'hastie_exer9.6.r' }] },
 { label: 'ISLR 8.4, 8.8 (a–c, e)', note: 'tegne trær/partisjoner; Carseats-data', sol: [{ t: '8.4', url: L + 'islr-8.4.pdf' }, { t: '8.8 (R)', url: L + 'islr-exer-8.8.r' }] },
 { label: 'Oblig 2 2026, oppgave 1 og 2c', note: 'hvilke partisjoner et tre kan gi; tre og beskjæring på Wage-data', sol: [] }
],
examRefs: ['2026-1', '2025-1', '2024-3', '2023-1', '2023-2', '2022-1', '2022-3', '2021-2', '2019-1', '2018-1', '2017-1'],
checklist: [
 'Jeg kan skrive opp en GAM og backfitting-algoritmen.',
 'Jeg kan tolke GAM-plott og ANOVA for ikke-parametriske effekter.',
 'Jeg kan beregne beste splitt og urenhetsmål for små eksempler.',
 'Jeg kan forklare kostnadskompleksitets-beskjæring og valg av $\\alpha$.',
 'Jeg kan lese av prediksjoner fra et tre og fylle ut en prediksjonstabell.',
 'Jeg kan forklare trær og interaksjoner, og fordeler/ulemper ved trær.',
 'Jeg kan telle parametre og skrive likelihooden for et tre.'
],
quiz: [
 { q: 'I backfitting glatter vi', opts: ['$y_i$ mot $x_{ij}$', 'partielle residualer mot $x_{ij}$', 'residualer fra full modell mot $\\hat y$', 'alle kovariater samtidig'], a: 1, expl: '$r_{ij}=y_i-\\hat\\alpha-\\sum_{k\\ne j}\\hat f_k(x_{ik})$.' },
 { q: 'I et regresjonstre med kvadratisk tap er prediksjonen i et blad', opts: ['medianen', 'gjennomsnittet av $y$ i bladet', 'en lineær regresjon i bladet', 'den mest vanlige verdien'], a: 1, expl: '$\\hat c_m=\\bar y_{R_m}$ minimerer kvadratsummen.' },
 { q: 'Gini-indeksen for en node med 50/50 fordeling (to klasser) er', opts: ['0', '0,25', '0,5', '1'], a: 2, expl: '$2\\cdot0{,}5\\cdot0{,}5=0{,}5$.' },
 { q: 'Økende $\\alpha$ i kostnadskompleksitets-beskjæring gir', opts: ['større trær', 'mindre trær', 'samme tre', 'flere splitter per node'], a: 1, expl: 'Straffen $\\alpha|T|$ blir større.' },
 { q: 'Hvorfor brukes Gini/entropi heller enn feilrate for å vokse trær?', opts: ['De er raskere å beregne', 'De er mer følsomme for endringer i nodesannsynlighetene og belønner rene noder', 'De gir alltid færre blader', 'Feilrate er ikke definert for to klasser'], a: 1, expl: 'Se 400/400-eksemplet i ESL 9.2.3.' },
 { q: 'Hvilken påstand om trær er feil?', opts: ['De håndterer kategoriske kovariater naturlig', 'De har lav varians', 'De fanger interaksjoner', 'Prediksjonsflaten er stykkevis konstant'], a: 1, expl: 'Trær har høy varians – det er motivasjonen for bagging og random forests.' }
]
});
})();
