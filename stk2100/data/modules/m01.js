(function () {
const R = String.raw;
const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
window.STK.modules.push({
id: 'm01', num: 1, title: 'Grunnprinsipper i statistisk læring', short: 'Statistisk læring',
eslShort: 'ESL kap. 1, 2.1–2.6, 2.9', deps: [],
esl: R`Kap. 1 Introduction (s. 1). Kap. 2 Overview of Supervised Learning: 2.1–2.2 (s. 9), 2.3 Least Squares and Nearest Neighbors (s. 11), 2.4 Statistical Decision Theory (s. 18), 2.5 Local Methods in High Dimensions (s. 22), 2.6 Statistical Models, Supervised Learning and Function Approximation (s. 28), 2.9 Model Selection and the Bias–Variance Tradeoff (s. 37).`,
islr: R`Kap. 2 (Statistical Learning).`,
lectures: [{ label: 'STK2100-1: Introduction (v26)', url: U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-1.pdf' }],
intro: R`<p>Denne modulen legger begrepsgrunnlaget for hele faget. Vi formulerer styrt læring som et statistisk problem: Vi observerer par $(x_i, y_i)$ og vil lære en funksjon $f$ slik at $f(x)$ predikerer $Y$ godt for <i>nye</i> $x$. To ytterpunkter – lineær regresjon (sterke antakelser, lav varians) og $k$ nærmeste naboer (svake antakelser, høy varians) – illustrerer den sentrale spenningen i faget: <b>bias mot varians</b>.</p><p>Du lærer også hvorfor betinget forventning er den optimale prediktoren under kvadratisk tap, hvorfor Bayes-klassifikatoren er optimal under 0–1-tap, og hvorfor lokale metoder bryter sammen i høy dimensjon.</p>`,
goals: [
 'Skille mellom styrt og ikke-styrt læring, regresjon og klassifikasjon, prediksjon og inferens.',
 'Utlede at $f(x)=\\E(Y\\mid X=x)$ minimerer forventet kvadratisk prediksjonsfeil, og at Bayes-klassifikatoren minimerer forventet 0–1-tap.',
 'Forklare og sammenligne minste kvadraters metode og $k$-NN, inkludert hvorfor 1-NN har treningsfeil null.',
 'Forklare forbannelsen ved høy dimensjon og regne med $e_p(r)=r^{1/p}$ og median nærmeste-nabo-avstand.',
 'Utlede bias–varians-dekomponeringen for $k$-NN og forklare hvordan $k$ styrer avveiningen.'
],
prereq: [
 'Forventning, varians, betinget forventning og dobbelt forventning $\\E(Y)=\\E[\\E(Y\\mid X)]$ (STK1100).',
 'Minste kvadraters metode for enkel lineær regresjon (STK1110).',
 'Normalfordelingen og Bayes\' formel.',
 'Volum av kuler/kuber i $\\R^p$ (MAT1110).'
],
intuition: R`
<h2>Hvilket problem løser vi?</h2>
<p>Tenk deg en bank som vil forutsi om en lånesøker vil misligholde lånet, eller en eiendomsmegler som vil anslå salgsprisen på en bolig. I begge tilfeller har vi historiske data – søkere med kjent utfall, solgte boliger med kjent pris – og vi vil bruke dem til å si noe om <i>nye</i> tilfeller. Dette er <b>styrt læring</b>: hver observasjon har en kjent respons $y$ som «styrer» læringen.</p>
<p>Modellen vi tenker oss er</p>
$$Y = f(X) + \varepsilon,\qquad \E(\varepsilon)=0,$$
<p>der $f$ er den systematiske delen og $\varepsilon$ er støy som ikke kan forutsies fra $X$. Selv om vi kjente $f$ perfekt, ville vi gjort feil på grunn av $\varepsilon$ – den <b>irredusible feilen</b>. Feilen som skyldes at vi bare har et <i>estimat</i> $\hat f$, er <b>redusibel</b>.</p>

<h2>To grunnleggende strategier</h2>
<ul>
<li><b>Global, parametrisk modell</b> (lineær regresjon): anta $f(x)=\beta_0+x^T\beta$. Få parametre ⇒ stabile estimater, men stor feil hvis antakelsen er gal.</li>
<li><b>Lokal, ikke-parametrisk metode</b> ($k$-NN): predikér med gjennomsnittet av de $k$ nærmeste treningspunktene. Nesten ingen antakelser, men estimatet blir ustabilt (særlig for liten $k$) og svært dårlig i høy dimensjon.</li>
</ul>
<p>Nesten alt annet i faget – regularisering, splines, kjernemetoder, trær, ensembler – kan sees som måter å plassere seg mellom disse ytterpunktene, eller kombinere styrkene deres.</p>

<h2>Regresjon og klassifikasjon</h2>
<p>Når $Y$ er kvantitativ (pris, avkastning), er det <b>regresjon</b>. Når $Y$ er kategorisk (mislighold ja/nei, siffer 0–9), er det <b>klassifikasjon</b>. Klassifikasjon handler i praksis ofte om å estimere sannsynligheter $\Pr(Y=k\mid X=x)$ og deretter velge klassen med høyest sannsynlighet.</p>

<h2>Bias og varians – et finanseksempel</h2>
<p>Anta at du skal predikere neste måneds avkastning for en aksje fra 50 nøkkeltall. En fleksibel modell vil «finne» mønstre i støyen i historiske data (lav bias, høy varians) og predikere dårlig fremover. En svært enkel modell (f.eks. bare gjennomsnittet) har lav varians, men overser reelle sammenhenger (høy bias). Den beste prediktoren ligger et sted imellom – og hvor, avgjøres av data, ikke av hvor godt modellen passer treningsdataene.</p>
${''}`,
theory: R`
<h2>Notasjon</h2>
<p>Inndata $X=(X_1,\dots,X_p)^T\in\R^p$, respons $Y$ (regresjon) eller $G\in\mathcal G=\{1,\dots,K\}$ (klassifikasjon). Treningsdata $\mathcal T=\{(x_i,y_i)\}_{i=1}^N$. Matrisen $\bX$ er $N\times p$ (eller $N\times(p+1)$ med en kolonne enere).</p>

<h2>To enkle metoder (ESL 2.3)</h2>
<div class="def"><b>Definisjon – minste kvadrater</b><br>$\hat f(x)=x^T\hat\beta$ der $\hat\beta=\argmin_\beta \sum_i (y_i-x_i^T\beta)^2 = (\bX^T\bX)^{-1}\bX^T\by$ (forutsatt at $\bX^T\bX$ er inverterbar).</div>
<div class="def"><b>Definisjon – $k$ nærmeste naboer</b><br>$\hat f(x)=\dfrac1k\sum_{x_i\in N_k(x)} y_i$, der $N_k(x)$ er de $k$ treningspunktene nærmest $x$ (vanligvis euklidsk avstand). For klassifikasjon: flertallsstemme, eller andelen $\frac1k\sum_{x_i\in N_k(x)} I(y_i=g)$ som sannsynlighetsestimat.</div>
<p>Den <b>effektive antall parametre</b> i $k$-NN er omtrent $N/k$: med $N/k$ ikke-overlappende nabolag estimeres ett gjennomsnitt per nabolag. Derfor kan vi ikke velge $k$ ved å minimere treningsfeilen: for $k=1$ er hver $x_i$ sin egen nærmeste nabo, så $\hat f(x_i)=y_i$ og treningsfeilen er null.</p>

<h2>Statistisk beslutningsteori (ESL 2.4)</h2>
<div class="thm"><b>Resultat 1 – optimal prediktor under kvadratisk tap</b><br>Med tapsfunksjon $L(Y,f(X))=(Y-f(X))^2$ minimeres forventet prediksjonsfeil $\mathrm{EPE}(f)=\E(Y-f(X))^2$ av $f(x)=\E(Y\mid X=x)$.</div>
<div class="deriv"><div class="head"><b>Utledning.</b> Vi vil vise at $f(x)=\E(Y\mid X=x)$ er optimal. Antakelse: $\E(Y^2)\lt \infty$. Regler: dobbelt forventning og at en funksjon av $X$ er konstant gitt $X=x$.</div>
<ol>
<li>Betinging på $X$: $\mathrm{EPE}(f)=\E_X\big[\E_{Y\mid X}\big((Y-f(X))^2\mid X\big)\big]$.</li>
<li>Det holder derfor å minimere det indre uttrykket punktvis: for fast $x$, finn $c$ som minimerer $g(c)=\E\big((Y-c)^2\mid X=x\big)$.</li>
<li>Skriv $m=\E(Y\mid X=x)$ og legg til og trekk fra $m$: $\E((Y-m+m-c)^2\mid X=x)=\E((Y-m)^2\mid X=x)+2(m-c)\E(Y-m\mid X=x)+(m-c)^2$.</li>
<li>Midtleddet er null fordi $\E(Y-m\mid X=x)=0$. Altså $g(c)=\Var(Y\mid X=x)+(m-c)^2$, som minimeres av $c=m$.</li>
</ol>
<p><b>Statistisk betydning:</b> Den beste mulige prediktoren er regresjonsfunksjonen. Både lineær regresjon og $k$-NN er forsøk på å estimere den: lineær regresjon ved å anta at den er (tilnærmet) lineær, $k$-NN ved å erstatte forventningen med et gjennomsnitt og betingingen på $X=x$ med betinging på et nabolag rundt $x$.</p></div>
<p>Med absolutt tap $|Y-f(X)|$ blir løsningen den betingede <b>medianen</b>, som er mer robust mot uteliggere.</p>

<div class="thm"><b>Resultat 2 – Bayes-klassifikatoren</b><br>Med 0–1-tap $L(G,\hat G(X))=I(G\neq\hat G(X))$ minimeres forventet tap av $\hat G(x)=\argmax_{g}\Pr(G=g\mid X=x)$.</div>
<div class="deriv"><div class="head"><b>Utledning.</b> For fast $x$ og et valg $\hat G(x)=g$ er forventet betinget tap</div>
$$\E\big(I(G\ne g)\mid X=x\big)=\sum_{k\ne g}\Pr(G=k\mid X=x)=1-\Pr(G=g\mid X=x).$$
<p>Dette minimeres ved å velge $g$ med størst $\Pr(G=g\mid X=x)$. Feilraten til denne klassifikatoren kalles <b>Bayes-raten</b>; den er den lavest mulige for problemet og er sjelden null fordi klassene overlapper.</p></div>

<h2>Lokale metoder i høy dimensjon (ESL 2.5)</h2>
<p>La dataene være uniformt fordelt i enhetskuben $[0,1]^p$. For å fange en andel $r$ av dataene med en delkube trengs sidekant</p>
$$e_p(r)=r^{1/p}.$$
<p>For $p=10$ og $r=0{,}01$ er $e_{10}(0{,}01)=0{,}01^{0{,}1}\approx0{,}63$: «nabolaget» som skal inneholde 1 % av dataene, strekker seg over 63 % av hver akse. Det er ikke lenger lokalt.</p>
<p>For $N$ punkter uniformt i enhetskulen i $\R^p$ er median avstand fra origo til nærmeste punkt</p>
$$d(p,N)=\Big(1-\big(\tfrac12\big)^{1/N}\Big)^{1/p}.$$
<div class="deriv"><div class="head"><b>Utledning.</b> Volumet av en kule med radius $r$ er proporsjonalt med $r^p$, så for ett uniformt punkt er $\Pr(\lVert X\rVert\le r)=r^p$.</div>
<ol><li>Alle $N$ punkter har avstand $\gt r$ med sannsynlighet $(1-r^p)^N$ (uavhengighet).</li>
<li>Medianen $d$ til minste avstand oppfyller $(1-d^p)^N=\tfrac12$.</li>
<li>Løs: $1-d^p=(1/2)^{1/N}$ ⇒ $d=\big(1-(1/2)^{1/N}\big)^{1/p}$.</li></ol>
<p>For $N=500$, $p=10$: $(1/2)^{1/500}\approx 0{,}99861$, så $d\approx (0{,}00139)^{0{,}1}\approx0{,}52$ – nærmeste punkt ligger typisk mer enn halvveis ut mot kanten. Prediksjon nær kanten blir ekstrapolasjon, og det trengs eksponentielt mange observasjoner for å fylle rommet ($N_1^p$ for å få samme tetthet som $N_1$ punkter i én dimensjon).</p></div>

<h2>Statistisk modell og funksjonstilnærming (ESL 2.6)</h2>
<p>Den additive feilmodellen $Y=f(X)+\varepsilon$, med $\varepsilon$ uavhengig av $X$, gir $\E(Y\mid X)=f(X)$. Forutsetningen om at feilen er additiv og uavhengig av $X$ er en <i>modellantakelse</i>. For klassifikasjon modellerer vi i stedet $\Pr(G=k\mid X)$ direkte. Minste kvadrater er maksimum likelihood når $\varepsilon\sim N(0,\sigma^2)$:</p>
$$\ell(\theta)=-\tfrac N2\log(2\pi\sigma^2)-\tfrac1{2\sigma^2}\sum_i (y_i-f_\theta(x_i))^2,$$
<p>så å maksimere $\ell$ over $\theta$ er det samme som å minimere residualkvadratsummen.</p>

<h2>Bias–varians-avveiningen (ESL 2.9)</h2>
<div class="thm"><b>Resultat 3 – EPE for $k$-NN</b><br>Anta $Y=f(X)+\varepsilon$, $\E\varepsilon=0$, $\Var\varepsilon=\sigma^2$, og betrakt treningspunktene $x_i$ som faste. Da er
$$\mathrm{EPE}_k(x_0)=\E\big[(Y-\hat f_k(x_0))^2\mid X=x_0\big]=\sigma^2+\Big[f(x_0)-\tfrac1k\sum_{\ell=1}^k f(x_{(\ell)})\Big]^2+\frac{\sigma^2}{k}.$$</div>
<div class="deriv"><div class="head"><b>Utledning.</b> $Y$ er en ny observasjon i $x_0$, uavhengig av treningsdata. $\hat f_k(x_0)=\frac1k\sum_\ell y_{(\ell)}$ der $x_{(\ell)}$ er de $k$ naboene.</div>
<ol><li>Skriv $Y-\hat f=(Y-f(x_0))+(f(x_0)-\E\hat f)+(\E\hat f-\hat f)$.</li>
<li>Kvadrer og ta forventning. Kryssleddene forsvinner: $Y-f(x_0)=\varepsilon_0$ er uavhengig av $\hat f$ og har forventning 0, og $\E(\E\hat f-\hat f)=0$.</li>
<li>Første ledd: $\E\varepsilon_0^2=\sigma^2$ (irredusibel).</li>
<li>Andre ledd: $\E\hat f=\frac1k\sum_\ell f(x_{(\ell)})$, så biasen er $f(x_0)-\frac1k\sum_\ell f(x_{(\ell)})$.</li>
<li>Tredje ledd: $\Var\hat f=\frac1{k^2}\sum_\ell\Var(y_{(\ell)})=\frac{\sigma^2}{k}$ (uavhengige feil).</li></ol>
<p><b>Betydning:</b> Liten $k$ gir liten bias (naboene er nær $x_0$) men stor varians $\sigma^2/k$. Stor $k$ gir liten varians, men naboene ligger lenger unna, så biasen vokser. Treningsfeilen avtar monotont med kompleksiteten (synkende $k$), mens testfeilen er U-formet.</p></div>
<svg class="svgfig" viewBox="0 0 520 250" width="520" role="img" aria-label="Trenings- og testfeil som funksjon av modellkompleksitet">
<line x1="50" y1="210" x2="500" y2="210" stroke="currentColor" opacity=".5"/><line x1="50" y1="20" x2="50" y2="210" stroke="currentColor" opacity=".5"/>
<path d="M60,70 C150,150 260,185 490,200" fill="none" stroke="#1f5c73" stroke-width="2.5"/>
<path d="M60,80 C150,150 240,150 300,145 C380,135 440,95 490,50" fill="none" stroke="#a33a3a" stroke-width="2.5"/>
<line x1="268" y1="30" x2="268" y2="210" stroke="currentColor" stroke-dasharray="4 4" opacity=".4"/>
<text x="275" y="40" font-size="12" fill="currentColor" opacity=".7">optimal kompleksitet</text>
<text x="400" y="190" font-size="13" fill="#1f5c73">treningsfeil</text><text x="420" y="70" font-size="13" fill="#a33a3a">testfeil</text>
<text x="60" y="232" font-size="12" fill="currentColor" opacity=".7">lav kompleksitet (stor k)</text><text x="350" y="232" font-size="12" fill="currentColor" opacity=".7">høy kompleksitet (liten k)</text>
<text x="18" y="120" font-size="12" fill="currentColor" opacity=".7" transform="rotate(-90 18 120)">prediksjonsfeil</text></svg>
<p class="figcap">Skisse av det typiske mønsteret (ikke data). Venstre side: høy bias, lav varians. Høyre side: lav bias, høy varians.</p>
`,
examples: R`
<h2>Eksempel 1 (intuisjon): bias og varians for $k$-NN i tall</h2>
<p>La $f(x)=x^2$, $\sigma^2=1$, $x_0=0$, og anta at treningspunktene ligger på $x=\pm0{,}1,\pm0{,}2,\dots$ (to punkter i hver avstand). Med $k=2$ er naboene $\pm0{,}1$: $\frac12(0{,}01+0{,}01)=0{,}01$, så bias$^2=0{,}0001$ og varians $=1/2$. EPE $=1+0{,}0001+0{,}5=1{,}5001$.</p>
<p>Med $k=10$ er naboene $\pm0{,}1,\dots,\pm0{,}5$: gjennomsnittet av $f$ er $\frac{2(0{,}01+0{,}04+0{,}09+0{,}16+0{,}25)}{10}=0{,}11$. Bias$^2=0{,}0121$, varians $=0{,}1$, EPE $=1{,}1121$.</p>
<p>Med $k=40$ (avstander opp til 2): gjennomsnittet av $x^2$ blir $\frac{2\cdot 0{,}01\sum_{j=1}^{20}j^2}{40}=\frac{0{,}02\cdot 2870}{40}=1{,}435$, bias$^2\approx2{,}06$, varians $0{,}025$, EPE $\approx3{,}08$. Altså er $k=10$ best av disse – et typisk U-formet mønster.</p>

<h2>Eksempel 2 (universitetsnivå): Bayes-klassifikator for to normalfordelte klasser</h2>
<p>La $X\mid G=1\sim N(1,1)$ og $X\mid G=0\sim N(-1,1)$ med $\Pr(G=1)=\pi$. Bayes' formel gir</p>
$$\log\frac{\Pr(G=1\mid x)}{\Pr(G=0\mid x)}=\log\frac{\pi}{1-\pi}-\tfrac12(x-1)^2+\tfrac12(x+1)^2=\log\frac{\pi}{1-\pi}+2x.$$
<p>Bayes-klassifikatoren velger klasse 1 når dette er positivt, altså når $x\gt -\tfrac12\log\frac{\pi}{1-\pi}$. Med $\pi=\tfrac12$ er grensen $x=0$, og Bayes-raten er $\Pr(X\gt 0\mid G=0)=1-\Phi(1)\approx0{,}159$. Med $\pi=0{,}8$ flyttes grensen til $x=-\tfrac12\log 4\approx-0{,}69$: når klasse 1 er vanlig, skal det mer til for å velge klasse 0. Legg merke til at log-oddsen er <i>lineær</i> i $x$ – dette er utgangspunktet for LDA og logistisk regresjon i modul 5.</p>

<h2>Eksempel 3: forbannelsen ved høy dimensjon</h2>
<table><thead><tr><th>$p$</th><th>$e_p(0{,}1)$</th><th>$d(p,500)$</th></tr></thead><tbody>
<tr><td>1</td><td>0,10</td><td>0,0014</td></tr><tr><td>2</td><td>0,32</td><td>0,037</td></tr><tr><td>5</td><td>0,63</td><td>0,27</td></tr><tr><td>10</td><td>0,79</td><td>0,52</td></tr><tr><td>50</td><td>0,95</td><td>0,88</td></tr></tbody></table>
<p>Regn selv: $d(1,500)=1-(1/2)^{1/500}\approx0{,}00139$. Med 10 kovariater må hvert nabolag dekke 79 % av hver akse for å inneholde 10 % av dataene.</p>
`,
connections: R`
<ul>
<li><b>Til lineær regresjon (modul 2):</b> Minste kvadrater er én ytterlighet i avveiningen. Modul 2 gir de statistiske egenskapene (forventningsretthet, varians, tester).</li>
<li><b>Til modellvalg (modul 3):</b> Bias–varians-dekomponeringen generaliseres i ESL 7.3. Problemet «treningsfeil er for optimistisk» er grunnen til at vi trenger AIC, BIC og kryssvalidering.</li>
<li><b>Til klassifikasjon (modul 5):</b> Bayes-klassifikatoren er målet; logistisk regresjon, LDA og QDA er ulike måter å estimere $\Pr(G=k\mid x)$ på.</li>
<li><b>Til kjernemetoder (modul 7):</b> $k$-NN er et spesialtilfelle av lokal regresjon med indikatorvekter (eksamen 2026, oppgave 3b), og forbannelsen ved høy dimensjon gjelder alle lokale metoder (eksamen 2026, 3c).</li>
<li><b>Til trær og ensembler (modul 8–10):</b> Trær er adaptive nabolag; random forests kan tolkes som adaptive nærmeste naboer.</li>
</ul>
<div class="callout small"><b>Om kNN-klassifikasjon og høydimensjonale data:</b> I 2024 var ESL 13.3 (kNN-klassifikatorer) og 18.4 (lineære klassifikatorer med $L_1$-regularisering) egne pensumpunkter. I 2025/2026 dekkes ideene via kap. 2 (her), lasso (modul 4) og regularisert logistisk regresjon (modul 5).</div>
`,
summary: R`
<h2>Viktigste definisjoner</h2>
<ul><li>Styrt læring, regresjon vs. klassifikasjon, treningsdata, testdata.</li><li>$k$-NN: $\hat f(x)=\frac1k\sum_{N_k(x)}y_i$; effektivt antall parametre $\approx N/k$.</li><li>Irredusibel feil, bias, varians.</li></ul>
<h2>Viktigste formler</h2>
<div class="formula-box">$$f^*(x)=\E(Y\mid X=x)\quad(\text{kvadratisk tap}),\qquad \hat G(x)=\argmax_g\Pr(G=g\mid X=x)\quad(0\text{–}1\text{-tap})$$
$$\mathrm{EPE}_k(x_0)=\sigma^2+\Big[f(x_0)-\tfrac1k\textstyle\sum_\ell f(x_{(\ell)})\Big]^2+\sigma^2/k$$
$$e_p(r)=r^{1/p},\qquad d(p,N)=\big(1-(1/2)^{1/N}\big)^{1/p}$$</div>
<h2>Du må kunne forklare</h2><ul><li>Hvorfor 1-NN har treningsfeil null, og hvorfor det illustrerer overtilpasning (eksamen 2024 1a).</li><li>Hvorfor lokale metoder fungerer dårlig når $p$ er stor (eksamen 2019 3b, 2024 1b, 2026 3c).</li><li>Bias–varians-avveiningen i ord og formel.</li></ul>
<h2>Du må kunne regne ut</h2><ul><li>Utledningen av $\E(Y\mid X)$ og Bayes-klassifikatoren.</li><li>$e_p(r)$ og $d(p,N)$ for gitte tall.</li><li>Bayes-grensen for to normalfordelinger.</li></ul>
<h2>Typiske eksamensfeller</h2><ul><li>Å si at treningsfeil kan brukes til å velge $k$.</li><li>Å forveksle Bayes-klassifikatoren (teoretisk optimum) med «naive Bayes».</li><li>Å glemme at bias i $k$-NN avhenger av hvor langt naboene ligger fra $x_0$, ikke bare av $k$.</li></ul>
`,
exercises: [
{ id: 'm01-1', level: 1, title: 'Klassifiser problemene', q: R`<p>Avgjør for hvert tilfelle om det er regresjon eller klassifikasjon, og om målet primært er prediksjon eller inferens: (a) anslå neste års strømforbruk for en husholdning; (b) avgjøre om en e-post er spam; (c) undersøke om utdanningslengde påvirker lønn når alder holdes fast.</p>`, sol: R`<p>(a) Regresjon, prediksjon. (b) Klassifikasjon, prediksjon. (c) Regresjon, inferens – vi er interessert i en bestemt koeffisient og usikkerheten i den, ikke bare i god prediksjon.</p>` },
{ id: 'm01-2', level: 1, title: 'Treningsfeil for 1-NN', q: R`<p>Forklar hvorfor treningsfeilen for 1-NN-regresjon alltid er null (når alle $x_i$ er forskjellige), og hva dette sier om å bruke treningsfeil til å velge $k$.</p>`, sol: R`<p>Hvert treningspunkt $x_i$ er sitt eget nærmeste nabo (avstand 0), så $\hat f(x_i)=y_i$ og residualene er null. Modellen gjengir også støyen i dataene – ekstrem overtilpasning. Treningsfeilen avtar når $k$ minker og vil alltid velge $k=1$, uansett hvor dårlig testfeilen er. $k$ må velges med uavhengige data, f.eks. kryssvalidering. (Jf. eksamen 2024, oppgave 1a.)</p>` },
{ id: 'm01-3', level: 2, title: 'Optimal konstant', q: R`<p>(a) Vis at $c=\E(Y)$ minimerer $\E(Y-c)^2$. (b) Vis at en median $m$ minimerer $\E|Y-c|$ når $Y$ er kontinuerlig. (c) Hva betyr dette for valg av tapsfunksjon når data har tunge haler?</p>`, hint: R`<p>(b) Deriver $g(c)=\int_{-\infty}^c (c-y)f(y)\,dy+\int_c^\infty (y-c)f(y)\,dy$ med hensyn på $c$.</p>`, sol: R`<p>(a) $\E(Y-c)^2=\Var Y+(\E Y-c)^2$ (legg til og trekk fra $\E Y$; kryssleddet har forventning null), minimert av $c=\E Y$.</p><p>(b) $g'(c)=\int_{-\infty}^c f(y)\,dy-\int_c^\infty f(y)\,dy=F(c)-(1-F(c))=2F(c)-1$. Null når $F(c)=1/2$, altså i medianen; $g''(c)=2f(c)\ge0$ gir minimum.</p><p>(c) Medianen påvirkes lite av ekstreme verdier. Med tunge haler gir absolutt tap mer robuste prediksjoner enn kvadratisk tap.</p>` },
{ id: 'm01-4', level: 2, title: 'Høydimensjonale nabolag', q: R`<p>(a) Beregn $e_p(0{,}05)$ for $p=1,3,20$. (b) Beregn $d(p,N)$ for $p=20$ og $N=1000$ og for $N=10^6$. (c) Hvor mange observasjoner trengs i $p=5$ dimensjoner for samme tetthet som 100 observasjoner i én dimensjon?</p>`, sol: R`<p>(a) $0{,}05$; $0{,}05^{1/3}\approx0{,}368$; $0{,}05^{1/20}=e^{\ln 0{,}05/20}=e^{-0{,}1498}\approx0{,}861$.</p><p>(b) $N=1000$: $1-(1/2)^{1/1000}=1-e^{-0{,}000693}\approx0{,}000693$; $d=0{,}000693^{0{,}05}=e^{0{,}05\ln 0{,}000693}=e^{-0{,}3637}\approx0{,}695$. $N=10^6$: $1-(1/2)^{10^{-6}}\approx6{,}93\cdot10^{-7}$; $d=e^{0{,}05\cdot(-14{,}18)}\approx e^{-0{,}709}\approx0{,}49$. Selv med en million punkter er nærmeste nabo typisk halvveis ut.</p><p>(c) $100^5=10^{10}$.</p>` },
{ id: 'm01-5', level: 3, title: 'Bayes-klassifikator med ulike varianser', q: R`<p>La $X\mid G=1\sim N(0,\sigma_1^2)$ og $X\mid G=2\sim N(0,\sigma_2^2)$ med $\sigma_1\lt \sigma_2$ og like a priori-sannsynligheter. (a) Finn Bayes-klassifikatoren. (b) Er grensen lineær? (c) Hva skjer med grensen når $\sigma_2\downarrow\sigma_1$?</p>`, sol: R`<p>(a) Velg klasse 1 når $\phi(x;0,\sigma_1^2)\gt \phi(x;0,\sigma_2^2)$. Logaritmen: $-\log\sigma_1-\frac{x^2}{2\sigma_1^2}\gt -\log\sigma_2-\frac{x^2}{2\sigma_2^2}$, dvs. $x^2\Big(\frac1{\sigma_1^2}-\frac1{\sigma_2^2}\Big)\lt 2\log\frac{\sigma_2}{\sigma_1}$. Klasse 1 hvis $|x|\lt c$ med $c^2=\dfrac{2\log(\sigma_2/\sigma_1)}{1/\sigma_1^2-1/\sigma_2^2}$.</p><p>(b) Nei, grensen er kvadratisk i $x$ (to punkter $\pm c$) – dette er QDA-situasjonen i modul 5.</p><p>(c) Både teller og nevner går mot 0. Sett $\sigma_2=\sigma_1(1+\delta)$: teller $\approx2\delta$, nevner $\approx2\delta/\sigma_1^2$, så $c^2\to\sigma_1^2$, $c\to\sigma_1$. Men samtidig blir fordelingene identiske, så Bayes-raten går mot 1/2 og klassifikatoren blir meningsløs.</p>` },
{ id: 'm01-6', level: 3, title: 'Eksamenstrening: bias–varians for et lineært glatteestimat', q: R`<p>Anta $y_i=f(x_i)+\varepsilon_i$ med uavhengige $\varepsilon_i$, forventning 0 og varians $\sigma^2$, og faste $x_i$. La $\hat f(x_0)=\sum_i \ell_i(x_0)y_i$ for kjente vekter $\ell_i(x_0)$. (a) Utled $\E[(Y_0-\hat f(x_0))^2]$ for en ny uavhengig $Y_0$ i $x_0$. (b) Vis at $k$-NN er et spesialtilfelle og gjenfinn resultatet i ESL 2.9. (c) Forklar hvordan $\sum_i\ell_i(x_0)^2$ kan tolkes.</p>`, sol: R`<p>(a) Samme dekomponering som for $k$-NN: $\sigma^2+\big(f(x_0)-\sum_i\ell_i(x_0)f(x_i)\big)^2+\sigma^2\sum_i\ell_i(x_0)^2$, siden $\E\hat f=\sum\ell_i f(x_i)$ og $\Var\hat f=\sigma^2\sum\ell_i^2$ (uavhengighet).</p><p>(b) $\ell_i(x_0)=1/k$ for $x_i\in N_k(x_0)$, ellers 0. Da er $\sum\ell_i^2=k\cdot k^{-2}=1/k$ og biasen er $f(x_0)-\frac1k\sum f(x_{(\ell)})$.</p><p>(c) $\sum\ell_i^2$ måler hvor mye estimatet «sprer» vekten: få store vekter gir høy varians, mange små gir lav. For lineære glattere $\hat{\mathbf f}=\bS\by$ er $\sum_i\ell_i(x_j)^2$ diagonalen i $\bS\bS^T$, og summen $\tr(\bS\bS^T)$ henger sammen med effektive frihetsgrader (modul 3 og 6).</p>` }
],
bookExercises: [
 { label: 'ESL 2.7', note: 'lineær regresjon og $k$-NN som lineære glattere', sol: [{ t: 'foiler', url: U + 'v26/undervisningsmateriell/losningsforslag/esl_ch2ex7_slides.pdf' }] },
 { label: 'ISLR 2.1, 2.2, 2.8', note: 'fleksible vs. ufleksible metoder; College-data i R', sol: [{ t: 'R-fil', url: U + 'v25/undervisningsmateriell/losningsforslag/exercises-250127-esl2_7-islr2_1-islr2_2-islr2_8.r' }] }
],
examRefs: ['2024-1', '2017-2', '2019-3', '2026-3', '2021-1'],
checklist: [
 'Jeg kan skrive opp modellen $Y=f(X)+\\varepsilon$ og forklare redusibel og irredusibel feil.',
 'Jeg kan utlede at $\\E(Y\\mid X=x)$ minimerer forventet kvadratisk tap.',
 'Jeg kan utlede Bayes-klassifikatoren fra 0–1-tap.',
 'Jeg kan forklare hvorfor 1-NN har treningsfeil null og hvorfor $k$ ikke velges på treningsdata.',
 'Jeg kan regne ut $e_p(r)$ og $d(p,N)$ og forklare forbannelsen ved høy dimensjon.',
 'Jeg kan utlede EPE for $k$-NN og forklare bias og varians som funksjon av $k$.'
],
quiz: [
 { q: 'Hvilken prediktor minimerer $\\E(Y-f(X))^2$?', opts: ['Den betingede medianen av $Y$ gitt $X$', '$\\E(Y\\mid X=x)$', 'Den lineære regresjonslinjen', 'Den betingede modusen'], a: 1, expl: 'Ved å betinge på $X$ og legge til og trekke fra $m(x)=\\E(Y\\mid X=x)$ ser man at det betingede tapet er $\\Var(Y\\mid x)+(m(x)-c)^2$. Medianen er optimal for absolutt tap, modusen for 0–1-tap.' },
 { q: 'I $k$-NN-regresjon, hva skjer typisk når $k$ øker?', opts: ['Bias og varians øker', 'Bias minker, varians øker', 'Bias øker, varians minker', 'Begge minker'], a: 2, expl: 'Variansen er $\\sigma^2/k$ og minker. Naboene ligger lenger unna $x_0$, så biasleddet vokser (gitt at $f$ ikke er konstant).' },
 { q: 'Data er uniforme i $[0,1]^{10}$. Hvilken sidekant må en delkube ha for å inneholde 1 % av dataene?', opts: ['0,01', '0,1', 'ca. 0,63', 'ca. 0,99'], a: 2, expl: '$e_{10}(0{,}01)=0{,}01^{1/10}=10^{-0{,}2}\\approx0{,}63$.' },
 { q: 'Effektivt antall parametre i $k$-NN med $N$ observasjoner er omtrent', opts: ['$k$', '$N/k$', '$N\\cdot k$', '$p$'], a: 1, expl: 'Med $N/k$ ikke-overlappende nabolag estimeres ett gjennomsnitt per nabolag.' },
 { q: 'Bayes-raten er', opts: ['alltid null for et godt problem', 'feilraten til den beste mulige klassifikatoren', 'feilraten til naive Bayes', 'det samme som treningsfeilen til 1-NN'], a: 1, expl: 'Bayes-klassifikatoren er optimal under 0–1-tap; feilraten dens er den lavest oppnåelige og er positiv når klassene overlapper.' },
 { q: 'For to klasser $N(\\mu_k,\\sigma^2)$ med felles varians er log-oddsen $\\log\\frac{\\Pr(G=1\\mid x)}{\\Pr(G=0\\mid x)}$', opts: ['konstant', 'lineær i $x$', 'kvadratisk i $x$', 'eksponentiell i $x$'], a: 1, expl: 'Kvadratleddene $x^2/(2\\sigma^2)$ kansellerer fordi variansen er lik. Med ulike varianser blir den kvadratisk (QDA).' }
]
});
})();
