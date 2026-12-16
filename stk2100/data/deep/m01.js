(function () {
const R = String.raw;
window.STK.deep.m01 = {
intro: R`Denne fanen går dypere enn «Matematisk fundament»-fanen: først forkunnskapene du trenger, så intuisjonen i ord, deretter hver utledning med alle mellomregninger og flere gjennomregnede eksempler. Les den med penn og papir – regn med før du ser på neste linje.`,
sections: [
{ title: 'Forkunnskaper: forventning, betinget forventning og varians', html: R`
<p>Nesten alt i modul 1 bygger på fire regler fra STK1100. Det lønner seg å ha dem helt på plass.</p>
<div class="def"><b>1. Forventning er lineær</b><br>$\E(aX+bY+c)=a\E X+b\E Y+c$, uansett om $X$ og $Y$ er avhengige.</div>
<div class="def"><b>2. Betinget forventning</b><br>$\E(Y\mid X=x)$ er gjennomsnittet av $Y$ blant de utfallene der $X=x$. For diskrete variabler: $\E(Y\mid X=x)=\sum_yy\Pr(Y=y\mid X=x)$. Som funksjon av $x$ kalles den <b>regresjonsfunksjonen</b>. Skriver vi $\E(Y\mid X)$ (uten «$=x$»), er det en tilfeldig variabel – en funksjon av $X$.</div>
<div class="def"><b>3. Dobbelt forventning (tårnegenskapen)</b><br>$\E(Y)=\E\big[\E(Y\mid X)\big]$. «Gjennomsnittet av gruppegjennomsnittene, vektet med gruppestørrelsene, er totalgjennomsnittet.» Mer generelt: $\E[g(X,Y)]=\E_X\big[\E\big(g(X,Y)\mid X\big)\big]$.</div>
<div class="def"><b>4. «Ta ut det som er kjent»</b><br>Gitt $X$, er enhver funksjon $h(X)$ en konstant: $\E\big(h(X)Y\mid X\big)=h(X)\E(Y\mid X)$.</div>
<p>Av disse følger <b>variansdekomponeringen</b> $\Var Y=\E[\Var(Y\mid X)]+\Var[\E(Y\mid X)]$: total variasjon = variasjon <i>innad</i> i grupper + variasjon <i>mellom</i> gruppegjennomsnittene. Den første delen er det ingen prediktor basert på $X$ kan fjerne. Oppgave <a href="#/matte/oppgaver">mx-sf-1</a> regner gjennom et talleksempel.</p>
<p><b>Liten sjekk:</b> En klasse har 60 % jenter med gjennomsnittshøyde 168 cm og 40 % gutter med 181 cm. Da er $\E(\text{høyde})=0{,}6\cdot168+0{,}4\cdot181=100{,}8+72{,}4=173{,}2$ cm – dobbelt forventning i praksis.</p>
` },
{ title: 'Hva prøver vi egentlig å lære? Redusibel og irredusibel feil', html: R`
<p>Vi tenker oss at dataene er generert av $Y=f(X)+\varepsilon$, der $\varepsilon$ har forventning 0 og er uavhengig av $X$. $f$ er den «systematiske» delen – det som i prinsippet kan forutsies fra $X$. $\varepsilon$ er alt annet: målefeil, variabler vi ikke har, ren tilfeldighet.</p>
<p>Når vi predikerer med et estimat $\hat f$, er feilen for en ny observasjon i et punkt $x$</p>
$$\E\big[(Y-\hat f(x))^2\big]=\underbrace{\big(f(x)-\hat f(x)\big)^2}_{\text{redusibel}}+\underbrace{\Var(\varepsilon)}_{\text{irredusibel}}\qquad(\hat f\text{ holdt fast}).$$
<p><b>Mellomregning:</b> $Y-\hat f(x)=\big(f(x)-\hat f(x)\big)+\varepsilon$. Kvadrer: $(f-\hat f)^2+2(f-\hat f)\varepsilon+\varepsilon^2$. Ta forventning over $\varepsilon$: midtleddet blir $2(f-\hat f)\E\varepsilon=0$, og $\E\varepsilon^2=\Var\varepsilon$ fordi $\E\varepsilon=0$.</p>
<p><b>Talleksempel.</b> La $f(x)=2+3x$ og $\Var\varepsilon=1$. Selv om vi kjente $f$ perfekt, ville forventet kvadratfeil vært 1. Hvis estimatet er $\hat f(x)=2{,}5+2{,}8x$, er $\hat f(1)=5{,}3$ mot sann $f(1)=5$: redusibel feil $0{,}09$, total $1{,}09$. I $x=10$ er $\hat f(10)=30{,}5$ mot $f(10)=32$: redusibel feil $2{,}25$, total $3{,}25$. Et dårlig estimert stigningstall gjør mest skade langt fra midten av dataene.</p>
<p><b>Hovedpoenget for resten av faget:</b> Målet er å gjøre den redusible feilen liten <i>for nye data</i>. Den kan vi ikke måle på treningsdataene, fordi $\hat f$ er tilpasset nettopp dem.</p>
` },
{ title: 'Hvorfor er betinget forventning den beste prediktoren? (alle steg)', html: R`
<p><b>Spørsmålet:</b> Blant alle funksjoner $g$ av $X$, hvilken minimerer $\E\big[(Y-g(X))^2\big]$?</p>
<p><b>Intuisjon:</b> For et fast $x$ skal vi velge ett tall $c$ som ligger «nærmest» alle mulige $Y$-verdier i den gruppen. Under kvadratisk avstand er det gjennomsnittet – akkurat som at gjennomsnittet minimerer kvadratsummen $\sum(y_i-c)^2$ i et utvalg.</p>
<div class="deriv">
<p><b>Steg 1 – del opp med dobbelt forventning.</b> $\E\big[(Y-g(X))^2\big]=\E_X\Big[\E\big((Y-g(X))^2\mid X\big)\Big]$.</p>
<p><b>Steg 2 – optimer punktvis.</b> Det ytre er et gjennomsnitt over $X$ av ikke-negative tall. Hvis vi minimerer det indre for <i>hver</i> $x$, minimerer vi også gjennomsnittet. Gitt $X=x$ er $g(x)$ bare et tall $c$.</p>
<p><b>Steg 3 – legg til og trekk fra.</b> La $m=\E(Y\mid X=x)$. Da er $(Y-c)^2=\big((Y-m)+(m-c)\big)^2=(Y-m)^2+2(Y-m)(m-c)+(m-c)^2$.</p>
<p><b>Steg 4 – ta betinget forventning ledd for ledd.</b> $\E\big((Y-m)^2\mid X=x\big)=\Var(Y\mid X=x)$. $\E\big(2(Y-m)(m-c)\mid X=x\big)=2(m-c)\big(\E(Y\mid X=x)-m\big)=2(m-c)\cdot0=0$. $\E\big((m-c)^2\mid X=x\big)=(m-c)^2$ (konstant).</p>
<p><b>Steg 5 – konkluder.</b> $\E\big((Y-c)^2\mid X=x\big)=\Var(Y\mid X=x)+(m-c)^2$, minimert når $c=m$. Altså $g^*(x)=\E(Y\mid X=x)$, og minimal EPE er $\E[\Var(Y\mid X)]$.</p>
</div>
<p><b>Hvorfor «legge til og trekke fra»?</b> Trikset gjør at kryssleddet blir noe med forventning null. Det samme grepet brukes i bias–varians-dekomponeringen, i optimisme-utledningen og i bagging-ulikheten. Lær det som et reflekstrekk.</p>
<p><b>Med absolutt tap</b> $|Y-c|$ blir svaret medianen (se oppgave m01-3). Med 0–1-tap for kategoriske utfall blir svaret den mest sannsynlige klassen (neste avsnitt). Tapsfunksjonen bestemmer hva «beste prediksjon» betyr.</p>
` },
{ title: 'Klassifikasjon: Bayes-klassifikatoren i et talleksempel', html: R`
<p>Med to klasser og 0–1-tap koster hver feil 1 og hver riktig prediksjon 0. Forventet tap ved å predikere klasse $g$ i punktet $x$ er sannsynligheten for at det er <i>feil</i>: $1-\Pr(G=g\mid X=x)$. Dette minimeres ved å velge den klassen som er mest sannsynlig.</p>
<p><b>Eksempel.</b> En kovariat $X$ har tre verdier, og vi kjenner sannsynlighetene:</p>
<table><thead><tr><th>$x$</th><th>$\Pr(X=x)$</th><th>$\Pr(G=1\mid x)$</th><th>Bayes-klasse</th><th>Feilsannsynlighet i $x$</th></tr></thead><tbody>
<tr><td>A</td><td>0,5</td><td>0,9</td><td>1</td><td>0,1</td></tr>
<tr><td>B</td><td>0,3</td><td>0,4</td><td>0</td><td>0,4</td></tr>
<tr><td>C</td><td>0,2</td><td>0,2</td><td>0</td><td>0,2</td></tr></tbody></table>
<p>Bayes-raten er gjennomsnittet av feilsannsynlighetene: $0{,}5\cdot0{,}1+0{,}3\cdot0{,}4+0{,}2\cdot0{,}2=0{,}05+0{,}12+0{,}04=0{,}21$. Til sammenligning gir «alltid klasse 1» feil $0{,}5\cdot0{,}1+0{,}3\cdot0{,}6+0{,}2\cdot0{,}8=0{,}39$. Ingen regel basert på $X$ kan gjøre det bedre enn 0,21, fordi klassene overlapper (i B er 40 % av klasse 1).</p>
<p><b>I praksis</b> kjenner vi ikke $\Pr(G=g\mid x)$. Alle klassifikasjonsmetoder i faget er måter å <i>estimere</i> den på: $k$-NN med andeler i nabolaget, logistisk regresjon med en lineær log-odds, LDA via Bayes' formel med normalfordelte klasser, trær med andeler i bladene.</p>
<p><b>Med ulike kostnader</b> (f.eks. er det mye dyrere å godkjenne en som misligholder enn å avvise en som ville betalt) blir regelen: velg klasse 1 når $\Pr(G=1\mid x)>\frac{c_{01}}{c_{01}+c_{10}}$, der $c_{01}$ er kostnaden ved å si 1 når sannheten er 0, og $c_{10}$ omvendt. Med like kostnader er terskelen 1/2. Det er dette som gjør at ROC-kurven (modul 5) ser på alle terskler.</p>
` },
{ title: 'Minste kvadrater og k-NN på samme datasett', html: R`
<p>For å se forskjellen konkret, ta seks observasjoner:</p>
<table><thead><tr><th>$x$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead><tbody><tr><td>$y$</td><td>1,2</td><td>1,9</td><td>3,2</td><td>3,8</td><td>5,3</td><td>5,8</td></tr></tbody></table>
<h4>Minste kvadrater</h4>
<p>$\bar x=3{,}5$, $\bar y=21{,}2/6=3{,}533$. $S_{xx}=\sum x_i^2-6\bar x^2=91-73{,}5=17{,}5$. $S_{xy}=\sum x_iy_i-6\bar x\bar y=91{,}1-74{,}2=16{,}9$. Så $\hat\beta_1=16{,}9/17{,}5=0{,}966$ og $\hat\beta_0=3{,}533-0{,}966\cdot3{,}5=0{,}153$. I $x_0=3{,}4$: $\hat f(3{,}4)=0{,}153+0{,}966\cdot3{,}4=3{,}44$.</p>
<p>(På matriseform: $\bX^T\bX=\begin{pmatrix}6&21\\21&91\end{pmatrix}$ og $\bX^T\by=\begin{pmatrix}21{,}2\\91{,}1\end{pmatrix}$ – løs normallikningene og få samme svar.)</p>
<h4>$k$ nærmeste naboer</h4>
<p>Avstander fra $x_0=3{,}4$: $|3-3{,}4|=0{,}4$, $|4-3{,}4|=0{,}6$, $|2-3{,}4|=1{,}4$, $1{,}6$, $2{,}4$, $2{,}6$. Ordnet: $x=3,4,2,5,1,6$.</p>
<ul><li>$k=1$: $\hat f=3{,}2$ (bare $x=3$).</li><li>$k=3$: $\frac{3{,}2+3{,}8+1{,}9}3=2{,}97$.</li><li>$k=6$: alle, $\hat f=\bar y=3{,}53$ – $k$-NN med $k=N$ er bare gjennomsnittet.</li></ul>
<p><b>Hva ser vi?</b> Dataene ligger nesten på en rett linje, så minste kvadrater (som antar linearitet) gir et stabilt svar. $3$-NN er skjevt nedover fordi to av tre naboer ligger til venstre ($x=2$ og $3$) – asymmetrisk nabolag gir bias når $f$ stiger. $1$-NN følger støyen i én enkelt observasjon.</p>
<h4>$k$-NN som lineær glatter og «effektivt antall parametre»</h4>
<p>Prediksjonene i treningspunktene kan skrives $\hat\by=\bS\by$, der rad $i$ i $\bS$ har $1/k$ i kolonnene til de $k$ naboene til $x_i$ og 0 ellers. Hvert punkt er sin egen nærmeste nabo, så diagonalelementet er $S_{ii}=1/k$. Da er</p>
$$\tr\bS=\sum_{i=1}^N\frac1k=\frac Nk.$$
<p>I modul 3 lærer du at $\tr\bS$ er det effektive antall parametre. For OLS er $\tr\bH=p+1$. Med $N=6$ og $k=3$ har $k$-NN altså 2 effektive parametre – like mange som linjen – men bruker dem lokalt.</p>
` },
{ title: 'Forbannelsen ved høy dimensjon – fire innfallsvinkler', html: R`
<p>Lokale metoder bygger på en antakelse om at det finnes mange treningspunkter <i>nær</i> ethvert punkt vi vil predikere i. I mange dimensjoner er det ikke sant. Her er fire måter å se det på.</p>
<h4>1. Nabolaget er ikke lokalt</h4>
<p>Data uniformt i $[0,1]^p$. En delkube med sidekant $e$ har volum $e^p$, og inneholder i forventning en andel $e^p$ av dataene. For å fange andelen $r$: $e^p=r$ ⇒ $e=r^{1/p}$. Med $r=0{,}1$: $p=1$ gir $0{,}10$; $p=2$ gir $0{,}32$; $p=10$ gir $0{,}79$. Vi må dekke 79 % av hver akse for å finne 10 % av punktene.</p>
<h4>2. Nesten alt ligger nær randen</h4>
<p>Andelen av enhetskuben som ligger lenger enn $\epsilon$ fra alle sidene, er $(1-2\epsilon)^p$. Med $\epsilon=0{,}05$ ligger andelen $1-0{,}9^p$ nær randen: 19 % for $p=2$, 65 % for $p=10$, 99,5 % for $p=50$. Prediksjon nær randen er ekstrapolasjon – naboene ligger på én side – og lokale metoder har størst bias der.</p>
<h4>3. Avstanden til nærmeste nabo</h4>
<div class="deriv">
<p><b>Vil vise:</b> For $N$ punkter uniformt i enhetskulen i $\R^p$ er median avstand fra origo til nærmeste punkt $d(p,N)=\big(1-(1/2)^{1/N}\big)^{1/p}$.</p>
<p><b>Steg 1.</b> Kulevolum med radius $r$ er $c_pr^p$. For ett punkt: $\Pr(\lVert X\rVert\le r)=\frac{c_pr^p}{c_p\cdot1^p}=r^p$.</p>
<p><b>Steg 2.</b> Minste avstand $D=\min_i\lVert X_i\rVert$ er større enn $r$ hvis og bare hvis <i>alle</i> punkter er lenger unna: $\Pr(D>r)=\prod_i\Pr(\lVert X_i\rVert>r)=(1-r^p)^N$ (uavhengighet).</p>
<p><b>Steg 3.</b> Medianen $d$ oppfyller $\Pr(D>d)=1/2$: $(1-d^p)^N=1/2$.</p>
<p><b>Steg 4.</b> Ta $N$-te rot: $1-d^p=(1/2)^{1/N}$. Løs: $d^p=1-(1/2)^{1/N}$ ⇒ $d=\big(1-(1/2)^{1/N}\big)^{1/p}$.</p>
</div>
<p>For $N=500$: $1-(1/2)^{1/500}=0{,}00139$. Da er $d=0{,}00139^{1/p}$: $0{,}0014$ ($p=1$), $0{,}037$ ($p=2$), $0{,}52$ ($p=10$). I ti dimensjoner er nærmeste nabo typisk mer enn halvveis ut mot kanten.</p>
<h4>4. Hvor mye data trengs?</h4>
<p>Hvis 100 punkter gir tett nok dekning i én dimensjon, trengs $100^p$ for samme tetthet i $p$ dimensjoner – $10^{20}$ for $p=10$. Det er derfor vi i høy dimensjon må anta <i>struktur</i>: linearitet (modul 2), additivitet (modul 8), sparsitet (lasso, modul 4) eller lav dimensjon i dataene (PCA).</p>
` },
{ title: 'Bias–varians for k-NN: hver mellomregning', html: R`
<p><b>Oppsett:</b> $y_i=f(x_i)+\varepsilon_i$, uavhengige $\varepsilon_i$ med forventning 0 og varians $\sigma^2$. Treningspunktene $x_i$ er faste. Vi predikerer en ny observasjon $Y_0=f(x_0)+\varepsilon_0$ med $\hat f(x_0)=\frac1k\sum_{\ell=1}^ky_{(\ell)}$, der $y_{(\ell)}$ er responsen til den $\ell$-te nærmeste naboen.</p>
<div class="deriv">
<p><b>Steg 1 – forventning og varians av estimatet.</b> $\E\hat f(x_0)=\frac1k\sum_\ell\E y_{(\ell)}=\frac1k\sum_\ell f(x_{(\ell)})$. Siden feilene er uavhengige: $\Var\hat f(x_0)=\frac1{k^2}\sum_\ell\Var(y_{(\ell)})=\frac1{k^2}\cdot k\sigma^2=\frac{\sigma^2}k$.</p>
<p><b>Steg 2 – del opp feilen.</b> Skriv $\bar f=\E\hat f(x_0)$. Da er $Y_0-\hat f=\underbrace{\varepsilon_0}_{a}+\underbrace{\big(f(x_0)-\bar f\big)}_{b}+\underbrace{\big(\bar f-\hat f\big)}_{c}$.</p>
<p><b>Steg 3 – kvadrer.</b> $(a+b+c)^2=a^2+b^2+c^2+2ab+2ac+2bc$.</p>
<p><b>Steg 4 – forventning av hvert ledd.</b> $\E a^2=\sigma^2$. $b$ er en konstant, så $\E b^2=b^2$. $\E c^2=\Var\hat f=\sigma^2/k$. $\E(2ab)=2b\E\varepsilon_0=0$. $\E(2ac)=2\E(\varepsilon_0)\E(c)=0$, fordi $\varepsilon_0$ (ny observasjon) er uavhengig av treningsdataene. $\E(2bc)=2b\E(\bar f-\hat f)=0$.</p>
<p><b>Steg 5 – samle.</b> $\mathrm{EPE}_k(x_0)=\sigma^2+\Big[f(x_0)-\frac1k\sum_\ell f(x_{(\ell)})\Big]^2+\frac{\sigma^2}k$.</p>
</div>
<p><b>Les formelen i ord:</b> Det første leddet er støyen vi aldri blir kvitt. Det andre er hvor langt gjennomsnittet av $f$ over nabolaget ligger fra $f(x_0)$ – null hvis $f$ er konstant eller lineær og naboene ligger symmetrisk. Det tredje er støyen i estimatet, som halveres når $k$ dobles.</p>
<p><b>Talleksempel</b> ($f(x)=x^2$, $\sigma^2=1$, $x_0=0$, punkter i $\pm0{,}1,\pm0{,}2,\dots$, to per avstand):</p>
<table><thead><tr><th>$k$</th><th>naboer</th><th>$\frac1k\sum f$</th><th>bias²</th><th>varians</th><th>EPE</th></tr></thead><tbody>
<tr><td>2</td><td>$\pm0{,}1$</td><td>0,01</td><td>0,0001</td><td>0,5</td><td>1,500</td></tr>
<tr><td>10</td><td>$\pm0{,}1..0{,}5$</td><td>0,11</td><td>0,0121</td><td>0,1</td><td>1,112</td></tr>
<tr><td>20</td><td>$\pm0{,}1..1{,}0$</td><td>0,385</td><td>0,148</td><td>0,05</td><td>1,198</td></tr>
<tr><td>40</td><td>$\pm0{,}1..2{,}0$</td><td>1,435</td><td>2,059</td><td>0,025</td><td>3,084</td></tr></tbody></table>
<p>For $k=20$: $\frac{2\cdot0{,}01(1+4+\dots+100)}{20}=\frac{0{,}02\cdot385}{20}=0{,}385$. Minimum ligger rundt $k=10$–$15$: avveiningen mellom bias og varians.</p>
<h4>Simuler selv i R</h4>
<pre>set.seed(1); f &lt;- function(x) x^2; x &lt;- seq(-2, 2, by = 0.1)
res &lt;- sapply(c(2, 10, 20, 40), function(k) {
  pred &lt;- replicate(2000, { y &lt;- f(x) + rnorm(length(x))
    nb &lt;- order(abs(x - 0))[1:k]; mean(y[nb]) })
  c(k = k, bias2 = (mean(pred) - f(0))^2, var = var(pred))
}); t(res)</pre>
<p>(Merk at $x=0$ selv er et treningspunkt her, så tallene avviker litt fra tabellen.)</p>
` },
{ title: 'Vanlige misforståelser', html: R`
<ul>
<li><b>«En modell som passer treningsdataene godt, er en god modell.»</b> 1-NN passer perfekt og kan likevel være svært dårlig. Det er feil på <i>nye</i> data som teller.</li>
<li><b>«Mer fleksibilitet er alltid bedre med nok data.»</b> Med fast $N$ og økende $p$ blir lokale metoder dårligere, ikke bedre.</li>
<li><b>«Bayes-klassifikatoren er det samme som naive Bayes.»</b> Bayes-klassifikatoren er det teoretiske optimum med sanne sannsynligheter. Naive Bayes er én bestemt (forenklet) estimeringsmetode.</li>
<li><b>«Irredusibel feil kan reduseres med en bedre metode.»</b> Bare med flere eller bedre kovariater – da endres selve problemet.</li>
<li><b>«Bias og varians er egenskaper ved dataene.»</b> De er egenskaper ved <i>estimatoren</i> (metoden + datastørrelsen) i et gitt punkt.</li>
</ul>
` }
]};
})();
