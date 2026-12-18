(function () {
const R = String.raw;
window.STK.deep.m02 = {
intro: R`Her bygger vi lineær regresjon fra bunnen: matrisene du trenger, overgangen fra enkel regresjon til matriseform, hver linje i utledningene, geometrien, og en komplett «R-utskrift» regnet for hånd. Ha papir klart.`,
sections: [
{ title: 'Forkunnskaper: matriser du må kunne', html: R`
<ul>
<li><b>Dimensjoner:</b> $\bX$ er $N\times(p+1)$, $\beta$ er $(p+1)\times1$, $\by$ er $N\times1$. Produktet $AB$ finnes bare når antall kolonner i $A$ er lik antall rader i $B$. Sjekk alltid dimensjonene – det avslører de fleste feil.</li>
<li><b>Transponering:</b> $(AB)^T=B^TA^T$. En skalar er sin egen transponerte, så $\by^T\bX\beta=(\by^T\bX\beta)^T=\beta^T\bX^T\by$.</li>
<li><b>Invers:</b> $A^{-1}A=\bI$ finnes for kvadratiske matriser med determinant $\ne0$. For $2\times2$: $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$. $(AB)^{-1}=B^{-1}A^{-1}$ og $(A^T)^{-1}=(A^{-1})^T$.</li>
<li><b>Rang:</b> antall lineært uavhengige kolonner. $\bX^T\bX$ er inverterbar ⇔ $\bX$ har full kolonnerang ⇔ ingen kovariat er en eksakt lineærkombinasjon av de andre (f.eks. ikke alle dummyer pluss skjæringsledd).</li>
<li><b>Tilfeldige vektorer:</b> $\E\by$ er vektoren av forventninger; $\Var\by=\E[(\by-\E\by)(\by-\E\by)^T]$ er en $N\times N$-matrise med varianser på diagonalen og kovarianser utenfor. $\Var\by=\sigma^2\bI$ betyr uavhengige (ukorrelerte) feil med lik varians.</li>
<li><b>To regler som brukes hele tiden:</b> $\E(A\by)=A\E\by$ og $\Var(A\by)=A\Var(\by)A^T$.</li>
</ul>
<p>Øv på dette i <a href="#/matte/oppgaver">matteoppgavene</a> (mx-la-1 til mx-la-3 og mx-sf-2).</p>
` },
{ title: 'Fra enkel regresjon til matriseform', html: R`
<p>Du kjenner $\hat\beta_1=S_{xy}/S_{xx}$ og $\hat\beta_0=\bar y-\hat\beta_1\bar x$ fra STK1110. La oss se at matriseformelen gir nøyaktig det samme – da blir matriseformen mindre mystisk.</p>
<p>Med $\bX=\begin{pmatrix}1&x_1\\\vdots&\vdots\\1&x_N\end{pmatrix}$ er</p>
$$\bX^T\bX=\begin{pmatrix}N&\sum x_i\\\sum x_i&\sum x_i^2\end{pmatrix},\qquad \bX^T\by=\begin{pmatrix}\sum y_i\\\sum x_iy_i\end{pmatrix}.$$
<p>Determinanten er $N\sum x_i^2-(\sum x_i)^2=N\big(\sum x_i^2-N\bar x^2\big)=NS_{xx}$. Altså</p>
$$(\bX^T\bX)^{-1}=\frac1{NS_{xx}}\begin{pmatrix}\sum x_i^2&-\sum x_i\\-\sum x_i&N\end{pmatrix}.$$
<p>Andre komponent av $\hat\beta=(\bX^T\bX)^{-1}\bX^T\by$:</p>
$$\hat\beta_1=\frac{-\sum x_i\sum y_i+N\sum x_iy_i}{NS_{xx}}=\frac{\sum x_iy_i-N\bar x\bar y}{S_{xx}}=\frac{S_{xy}}{S_{xx}}.$$
<p>Og variansen: $\Var\hat\beta_1=\sigma^2[(\bX^T\bX)^{-1}]_{22}=\sigma^2\frac{N}{NS_{xx}}=\frac{\sigma^2}{S_{xx}}$ – den kjente formelen. Stor spredning i $x$ gir presist stigningstall.</p>
<p>Første diagonalelement gir $\Var\hat\beta_0=\sigma^2\frac{\sum x_i^2}{NS_{xx}}=\sigma^2\Big(\frac1N+\frac{\bar x^2}{S_{xx}}\Big)$ (bruk $\sum x_i^2=S_{xx}+N\bar x^2$).</p>
` },
{ title: 'Minste kvadraters utledning – linje for linje', html: R`
<div class="deriv">
<p><b>Mål:</b> minimer $\mathrm{RSS}(\beta)=\sum_i(y_i-x_i^T\beta)^2=(\by-\bX\beta)^T(\by-\bX\beta)$.</p>
<p><b>Linje 1 – hvorfor er summen lik matriseuttrykket?</b> $\mathbf r=\by-\bX\beta$ er residualvektoren, og $\mathbf r^T\mathbf r=\sum_ir_i^2$.</p>
<p><b>Linje 2 – gang ut.</b> $(\by-\bX\beta)^T(\by-\bX\beta)=\by^T\by-\by^T\bX\beta-\beta^T\bX^T\by+\beta^T\bX^T\bX\beta$. (Bruk $(\bX\beta)^T=\beta^T\bX^T$.)</p>
<p><b>Linje 3 – slå sammen midtleddene.</b> $\by^T\bX\beta$ er en $1\times1$-matrise, altså lik sin transponerte $\beta^T\bX^T\by$. Derfor $\mathrm{RSS}=\by^T\by-2\beta^T\bX^T\by+\beta^T\bX^T\bX\beta$.</p>
<p><b>Linje 4 – deriver ledd for ledd.</b> $\by^T\by$ avhenger ikke av $\beta$: derivert $\mathbf0$. $\beta^T(\bX^T\by)$ er av formen $\beta^T\mathbf a$: derivert $\mathbf a=\bX^T\by$. $\beta^T(\bX^T\bX)\beta$ er av formen $\beta^TA\beta$ med symmetrisk $A$: derivert $2A\beta$. Samlet: $\nabla\mathrm{RSS}=-2\bX^T\by+2\bX^T\bX\beta$.</p>
<p><b>Linje 5 – sett lik null.</b> $\bX^T\bX\beta=\bX^T\by$ (normallikningene).</p>
<p><b>Linje 6 – løs.</b> Med full rang: $\hat\beta=(\bX^T\bX)^{-1}\bX^T\by$.</p>
<p><b>Linje 7 – minimum?</b> Hessematrisen $2\bX^T\bX$ er positivt definit (se mx-la-6), så RSS er strengt konveks og $\hat\beta$ er det entydige globale minimum.</p>
</div>
<p><b>Hvorfor heter de «normallikninger»?</b> Skriv dem som $\bX^T(\by-\bX\hat\beta)=\mathbf0$: residualvektoren er <i>normal</i> (vinkelrett) på hver kolonne i $\bX$. Første kolonne er $\mathbf1$, så $\sum_ie_i=0$: residualene summerer til null, og regresjonslinjen går gjennom $(\bar x,\bar y)$.</p>
` },
{ title: 'Geometri: projeksjon og TSS = ESS + RSS', html: R`
<p>Tenk på $\by$ som et punkt i $\R^N$. Mengden $\{\bX\beta:\beta\in\R^{p+1}\}$ er et plan (underrom) gjennom origo, utspent av kolonnene i $\bX$. Minste kvadrater finner punktet $\hat\by$ i planet som ligger nærmest $\by$, og det er der linjen fra $\by$ treffer planet vinkelrett. $\bH$ er operasjonen «projiser ned på planet».</p>
<ul><li>$\bH\bX=\bX$: et punkt som allerede ligger i planet, flyttes ikke.</li><li>$\bH^2=\bH$: å projisere to ganger er det samme som én gang.</li><li>$\bI-\bH$ projiserer på det ortogonale komplementet; $\mathbf e=(\bI-\bH)\by$.</li></ul>
<div class="deriv">
<p><b>Vil vise:</b> med skjæringsledd er $\sum(y_i-\bar y)^2=\sum(\hat y_i-\bar y)^2+\sum(y_i-\hat y_i)^2$.</p>
<p><b>Steg 1.</b> $\by-\bar y\mathbf1=(\hat\by-\bar y\mathbf1)+\mathbf e$.</p>
<p><b>Steg 2.</b> Kvadrert lengde: $\lVert\by-\bar y\mathbf1\rVert^2=\lVert\hat\by-\bar y\mathbf1\rVert^2+\lVert\mathbf e\rVert^2+2(\hat\by-\bar y\mathbf1)^T\mathbf e$.</p>
<p><b>Steg 3.</b> Kryssleddet er null: $\hat\by=\bX\hat\beta$ og $\mathbf1$ ligger begge i kolonnerommet, og $\mathbf e$ står vinkelrett på hele kolonnerommet.</p>
</div>
<p>Derfor er $R^2=1-\mathrm{RSS}/\mathrm{TSS}=\mathrm{ESS}/\mathrm{TSS}\in[0,1]$, og den kvadrerte korrelasjonen mellom $\by$ og $\hat\by$. Uten skjæringsledd gjelder ikke dekomponeringen, og $R^2$ kan bli misvisende.</p>
` },
{ title: 'Forventning, varians og E(RSS) – alle steg', html: R`
<div class="deriv">
<p><b>Antakelser:</b> $\bX$ fast med full rang, $\E\boldsymbol\varepsilon=\mathbf0$, $\Var\boldsymbol\varepsilon=\sigma^2\bI$.</p>
<p><b>Steg 1 – sett inn modellen.</b> $\hat\beta=(\bX^T\bX)^{-1}\bX^T(\bX\beta+\boldsymbol\varepsilon)=(\bX^T\bX)^{-1}\bX^T\bX\beta+(\bX^T\bX)^{-1}\bX^T\boldsymbol\varepsilon=\beta+A\boldsymbol\varepsilon$, der $A=(\bX^T\bX)^{-1}\bX^T$.</p>
<p><b>Steg 2 – forventning.</b> $\E\hat\beta=\beta+A\E\boldsymbol\varepsilon=\beta$.</p>
<p><b>Steg 3 – varians.</b> $\Var\hat\beta=\Var(A\boldsymbol\varepsilon)=A(\sigma^2\bI)A^T=\sigma^2AA^T$.</p>
<p><b>Steg 4 – forenkle $AA^T$.</b> $A^T=\bX\big((\bX^T\bX)^{-1}\big)^T=\bX(\bX^T\bX)^{-1}$ (symmetrisk invers). $AA^T=(\bX^T\bX)^{-1}\bX^T\bX(\bX^T\bX)^{-1}=(\bX^T\bX)^{-1}$.</p>
<p><b>Steg 5 – residualene.</b> $\mathbf e=(\bI-\bH)\by=(\bI-\bH)(\bX\beta+\boldsymbol\varepsilon)=(\bI-\bH)\boldsymbol\varepsilon$, fordi $(\bI-\bH)\bX=\bX-\bX=\mathbf0$.</p>
<p><b>Steg 6 – E(RSS).</b> $\mathrm{RSS}=\mathbf e^T\mathbf e=\boldsymbol\varepsilon^T(\bI-\bH)^T(\bI-\bH)\boldsymbol\varepsilon=\boldsymbol\varepsilon^T(\bI-\bH)\boldsymbol\varepsilon$ (symmetrisk og idempotent). $\E\,\boldsymbol\varepsilon^T(\bI-\bH)\boldsymbol\varepsilon=\sigma^2\tr(\bI-\bH)=\sigma^2(N-p-1)$ (se mx-sf-4).</p>
</div>
<p><b>Tolkning:</b> Vi «bruker opp» $p+1$ frihetsgrader på å estimere $\beta$; residualene lever i et $(N-p-1)$-dimensjonalt rom. Å dele RSS på $N$ ville undervurdere $\sigma^2$ systematisk.</p>
` },
{ title: 'En komplett R-utskrift regnet for hånd', html: R`
<p>Vi bruker dataene fra modul 1: $x=(1,\dots,6)$, $y=(1{,}2;\,1{,}9;\,3{,}2;\,3{,}8;\,5{,}3;\,5{,}8)$.</p>
<ol>
<li><b>Estimater:</b> $\hat\beta_0=0{,}153$, $\hat\beta_1=0{,}966$ (utregnet i modul 1, grundig gjennomgang).</li>
<li><b>Residualer:</b> $y_i-\hat y_i=0{,}081;\,-0{,}185;\,0{,}150;\,-0{,}216;\,0{,}318;\,-0{,}148$. RSS $=0{,}2328$.</li>
<li><b>Variansestimat:</b> $\hat\sigma^2=0{,}2328/(6-2)=0{,}0582$, $\hat\sigma=0{,}241$ («Residual standard error: 0.2412 on 4 degrees of freedom»).</li>
<li><b>Standardfeil:</b> $\mathrm{SE}(\hat\beta_1)=\hat\sigma/\sqrt{S_{xx}}=0{,}241/\sqrt{17{,}5}=0{,}0577$. $\mathrm{SE}(\hat\beta_0)=\hat\sigma\sqrt{1/6+3{,}5^2/17{,}5}=0{,}241\sqrt{0{,}8667}=0{,}2246$.</li>
<li><b>$t$-verdier:</b> $0{,}966/0{,}0577=16{,}75$ (p ≈ 0,00007) og $0{,}153/0{,}2246=0{,}68$ (p ≈ 0,53). Skjæringsleddet er ikke signifikant forskjellig fra 0 – men det betyr ikke at det skal fjernes.</li>
<li><b>$R^2$:</b> TSS $=\sum(y_i-\bar y)^2=16{,}553$; $R^2=1-0{,}2328/16{,}553=0{,}986$.</li>
<li><b>$F$-test for hele modellen:</b> $F=\frac{(16{,}553-0{,}233)/1}{0{,}0582}=280{,}5$ på (1, 4) frihetsgrader – lik $t^2=16{,}75^2$, som den skal med én kovariat.</li>
<li><b>Intervaller i $x_0=7$:</b> $\hat y_0=0{,}153+0{,}966\cdot7=6{,}91$. $x_0^T(\bX^T\bX)^{-1}x_0=\frac1N+\frac{(x_0-\bar x)^2}{S_{xx}}=0{,}1667+\frac{12{,}25}{17{,}5}=0{,}867$. Med $t_{4;0{,}025}=2{,}776$: KI $6{,}91\pm2{,}776\cdot0{,}241\sqrt{0{,}867}=6{,}91\pm0{,}62$; PI $6{,}91\pm2{,}776\cdot0{,}241\sqrt{1{,}867}=6{,}91\pm0{,}92$.</li>
</ol>
<pre>x &lt;- 1:6; y &lt;- c(1.2, 1.9, 3.2, 3.8, 5.3, 5.8)
fit &lt;- lm(y ~ x); summary(fit)
predict(fit, data.frame(x = 7), interval = "confidence")
predict(fit, data.frame(x = 7), interval = "prediction")</pre>
<p>Kjør koden og sjekk at du får de samme tallene. Legg merke til at $x_0=7$ ligger utenfor dataene: $(x_0-\bar x)^2$ er stor, og intervallene blir bredere enn i midten.</p>
` },
{ title: 'Dummyvariabler: hvorfor koeffisientene er forskjeller i gjennomsnitt', html: R`
<p>Tre grupper A, B, C med to observasjoner hver: A: 4, 6; B: 7, 9; C: 10, 12. Modell $y=\beta_0+\beta_1d_B+\beta_2d_C+\varepsilon$, der $d_B=1$ for gruppe B, $d_C=1$ for C, og A er referanse.</p>
<p>Designmatrisen har rader $(1,0,0)$ for A, $(1,1,0)$ for B og $(1,0,1)$ for C (to av hver). Da er</p>
$$\bX^T\bX=\begin{pmatrix}6&2&2\\2&2&0\\2&0&2\end{pmatrix},\qquad \bX^T\by=\begin{pmatrix}48\\16\\22\end{pmatrix}.$$
<p>Normallikningene: (2) $2\beta_0+2\beta_1=16$ ⇒ $\beta_0+\beta_1=8$ (gjennomsnittet i B). (3) $2\beta_0+2\beta_2=22$ ⇒ $\beta_0+\beta_2=11$ (gjennomsnittet i C). (1) $6\beta_0+2\beta_1+2\beta_2=48$ ⇒ $6\beta_0+2(8-\beta_0)+2(11-\beta_0)=48$ ⇒ $2\beta_0=10$ ⇒ $\beta_0=5$ (gjennomsnittet i A). Så $\hat\beta_1=3$, $\hat\beta_2=6$.</p>
<p><b>Lærdom:</b> Skjæringsleddet er referansegruppens gjennomsnitt, og hver dummy-koeffisient er forskjellen mellom en gruppe og referansen. Med flere kovariater blir tolkningen den samme, men «justert for» de andre kovariatene. Hvis vi hadde tatt med en dummy for A også, ville $d_A+d_B+d_C=\mathbf1$ – en eksakt lineær avhengighet – og $\bX^T\bX$ ville vært singulær. Det er grunnen til at R utelater én kategori.</p>
<h4>Interaksjon</h4>
<p>Tilpasset modell $\hat y=10+2x+3d+1{,}5\,xd$ ($d$ = dummy). For $d=0$: $\hat y=10+2x$. For $d=1$: $\hat y=13+3{,}5x$. Effekten av én enhet i $x$ er 2 i referansegruppen og 3,5 i den andre; forskjellen mellom gruppene er $3+1{,}5x$ og avhenger av $x$. Uten å nevne interaksjonen er det feil å si at «effekten av $x$ er 2».</p>
` },
{ title: 'Delmengdeseleksjon i praksis', html: R`
<p>Tenk deg tre kovariater og følgende RSS for alle modeller (konstruerte tall, $N=50$):</p>
<table><thead><tr><th>Modell</th><th>RSS</th></tr></thead><tbody>
<tr><td>{} (bare skjæringsledd)</td><td>100</td></tr><tr><td>{1}</td><td>60</td></tr><tr><td>{2}</td><td>62</td></tr><tr><td>{3}</td><td>80</td></tr>
<tr><td>{1,2}</td><td>55</td></tr><tr><td>{1,3}</td><td>50</td></tr><tr><td>{2,3}</td><td>40</td></tr><tr><td>{1,2,3}</td><td>39</td></tr></tbody></table>
<ul>
<li><b>Beste delmengde:</b> størrelse 1: {1}; størrelse 2: {2,3}; størrelse 3: {1,2,3}.</li>
<li><b>Forlengs:</b> steg 1 velger {1} (RSS 60). Steg 2: legg til 2 (55) eller 3 (50) ⇒ {1,3}. Steg 3: {1,2,3}. Forlengs finner aldri {2,3}, selv om den er den beste modellen med to kovariater – fordi kovariat 1 ble valgt først og aldri fjernes.</li>
<li><b>Baklengs:</b> fra {1,2,3}: fjern den som øker RSS minst: uten 1 → 40, uten 2 → 50, uten 3 → 55. Fjern 1 ⇒ {2,3}. Deretter {2} eller {3}: uten 2 → 80, uten 3 → 62 ⇒ {2}.</li>
</ul>
<h4>Forlengs seleksjon steg for steg</h4>
<p><b>Ideen:</b> I stedet for å prøve alle $2^p$ modeller bygger vi modellen opp én kovariat om gangen. I hvert steg legger vi til den kovariaten som gir størst reduksjon i RSS <i>gitt de som allerede er med</i>, og vi tar aldri ut noe igjen. Det er en <b>grådig</b> algoritme: den gjør det beste valget her og nå, uten å se framover.</p>
<div class="deriv">
<p><b>Steg 0 – start.</b> Modellen med bare skjæringsledd: $\hat y_i=\bar y$, RSS $=\mathrm{TSS}=100$.</p>
<p><b>Steg 1 – prøv hver kovariat alene.</b> Kandidater: {1} gir 60, {2} gir 62, {3} gir 80. Lavest RSS er {1}, så kovariat 1 tas med. Merk at {2} bare er 2 enheter dårligere – valget er knapt, men det låser resten av stien.</p>
<p><b>Steg 2 – prøv hver gjenværende kovariat i tillegg til 1.</b> Kandidater: {1,2} gir 55, {1,3} gir 50. Vi velger {1,3}. Modellen {2,3} er <i>ikke en kandidat</i> i dette steget, fordi den ikke inneholder kovariat 1.</p>
<p><b>Steg 3 – legg til den siste.</b> Bare {1,2,3} er igjen, RSS 39.</p>
<p><b>Resultat – en sti av nestede modeller:</b> $\{\}\subset\{1\}\subset\{1,3\}\subset\{1,2,3\}$, én for hver størrelse.</p>
</div>
<p><b>Hvorfor er sammenligningen innad i et steg rettferdig?</b> Alle kandidatene i samme steg har like mange parametre. Da er lavest RSS det samme som høyest likelihood, og også lavest AIC/BIC – straffen er lik for alle. Først når vi sammenligner modeller av <i>ulik</i> størrelse trengs et kriterium som straffer kompleksitet.</p>
<h4>Hvorfor finner forlengs aldri {2,3}?</h4>
<p>Beste modell med to kovariater er {2,3} (RSS 40), mye bedre enn {1,3} (RSS 50). Men for å nå {2,3} med forlengs måtte steg 1 ha valgt 2 eller 3, og der vant 1. Siden forlengs aldri fjerner en kovariat, er alle senere modeller tvunget til å inneholde 1.</p>
<p><b>En tenkbar forklaring i data:</b> Tenk deg at $y$ i hovedsak avhenger av $x_2$ og $x_3$ sammen, og at $x_1$ er korrelert med begge (f.eks. omtrent en blanding av dem). Alene fanger $x_1$ litt av begge effektene og ser derfor best ut. Men $x_2$ og $x_3$ utfyller hverandre: sammen forklarer de det $x_1$ bare forklarer delvis. Dette er typisk når kovariatene er korrelerte – den beste enkeltvariabelen er ikke nødvendigvis med i det beste paret.</p>
<p><b>Lærdom:</b> Forlengs seleksjon gir ingen garanti for å finne beste delmengde av noen størrelse over 1. Med ukorrelerte (ortogonale) kovariater gir den derimot samme svar som beste delmengde, fordi bidraget fra hver kovariat da ikke avhenger av hvilke andre som er med.</p>
<h4>Hva koster det?</h4>
<p>Forlengs tilpasser $1+p+(p-1)+\dots+1=1+\frac{p(p+1)}2$ modeller. For $p=3$ er det 7 mot $2^3=8$ for beste delmengde – ingen gevinst. For $p=20$ er det $1+210=211$ mot $2^{20}=1\,048\,576$. Forlengs virker også når $p>N$ (stopp før modellen har $N$ parametre), mens baklengs må starte i full modell og krever $N>p$.</p>
<h4>Når skal forlengs stoppe? AIC langs stien</h4>
<p>Med samme AIC-formel som under ($N=50$):</p>
<table><thead><tr><th>Steg</th><th>Modell</th><th>RSS</th><th>$50\log(\mathrm{RSS}/50)$</th><th>$+2(k+2)$</th><th>AIC</th></tr></thead><tbody>
<tr><td>0</td><td>{}</td><td>100</td><td>34,7</td><td>4</td><td>38,7</td></tr>
<tr><td>1</td><td>{1}</td><td>60</td><td>9,1</td><td>6</td><td>15,1</td></tr>
<tr><td>2</td><td>{1,3}</td><td>50</td><td>0,0</td><td>8</td><td>8,0</td></tr>
<tr><td>3</td><td>{1,2,3}</td><td>39</td><td>−12,4</td><td>10</td><td>−2,4</td></tr></tbody></table>
<p>Langs forlengs-stien er {1,2,3} best (−2,4). Baklengs-stien går {1,2,3} → {2,3} (−3,2) → {2} (16,8) og stopper i {2,3}. Samme data og samme kriterium gir altså ulike sluttmodeller, avhengig av retningen. Beste delmengde med AIC gir {2,3}.</p>
<p><b>Hybrid (begge retninger):</b> I hvert steg vurderes både å legge til og å fjerne en kovariat. Fra {1,3} kunne en hybrid ha byttet ut 1 med 2 i to trekk og dermed nådd {2,3}. Det er dette <code>step(..., direction = "both")</code> i R gjør.</p>
<pre>null &lt;- lm(y ~ 1, data = d); full &lt;- lm(y ~ x1 + x2 + x3, data = d)
step(null, scope = formula(full), direction = "forward")            # AIC
step(null, scope = formula(full), direction = "forward", k = log(nrow(d)))  # BIC
step(full, direction = "backward"); step(null, scope = formula(full), direction = "both")
library(leaps); summary(regsubsets(y ~ ., data = d, method = "forward"))</pre>
<p><b>Eksamenstips:</b> Når du skal beskrive forlengs seleksjon, nevn (1) start i nullmodellen, (2) legg til den kovariaten som reduserer RSS mest (eller AIC/BIC), (3) aldri fjern, (4) velg størrelse med et kriterium som straffer kompleksitet eller med CV, og (5) at metoden er grådig og ikke garanterer beste delmengde.</p>
<p>Til slutt velges størrelse med et kriterium som straffer kompleksitet. Med AIC $\approx N\log(\mathrm{RSS}/N)+2(k+2)$ (konstanter droppet; $k$ kovariater, pluss skjæringsledd og $\sigma$): {2,3} gir $50\log0{,}8+8=-11{,}2+8=-3{,}2$; {1,2,3} gir $50\log0{,}78+10=-12{,}4+10=-2{,}4$. Den ekstra kovariaten reduserer RSS for lite til å betale for seg selv, og {2,3} velges.</p>
<p><b>Hvorfor ikke bare se på p-verdiene i full modell?</b> Med korrelerte kovariater kan to variabler hver for seg være «ikke signifikante» men sammen viktige, og koeffisientene endres når andre fjernes (eksamen 2022 1b, 2023 1c).</p>
` },
{ title: 'Vanlige misforståelser', html: R`
<ul>
<li><b>«Lineær regresjon kan bare modellere rette linjer.»</b> Den er lineær i parametrene; $x^2$, $\log x$ og splines er tillatt.</li>
<li><b>«Ikke-signifikant betyr ingen effekt.»</b> Det betyr at dataene ikke gir sterk evidens for en effekt – kanskje fordi standardfeilen er stor.</li>
<li><b>«$R^2$ måler hvor god modellen er til å predikere.»</b> $R^2$ øker alltid med flere kovariater og er et treningsmål.</li>
<li><b>«Normalfordelte feil kreves for at OLS skal være forventningsrett.»</b> Nei – bare $\E\boldsymbol\varepsilon=0$. Normalitet trengs for eksakte $t$- og $F$-fordelinger.</li>
<li><b>«Gauss–Markov sier at OLS er best.»</b> Bare blant <i>lineære forventningsrette</i> estimatorer.</li>
</ul>
` }
]};
})();
