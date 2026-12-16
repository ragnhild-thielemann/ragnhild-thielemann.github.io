(function () {
const R = String.raw;
const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
window.STK.modules.push({
id: 'm07', num: 7, title: 'Kjerneglatting og lokal regresjon', short: 'Kjernemetoder',
eslShort: 'ESL 6.1–6.3', deps: ['m01', 'm02'],
esl: R`6.1 One-Dimensional Kernel Smoothers (s. 192) med 6.1.1 Local Linear Regression (s. 194) og 6.1.2 Local Polynomial Regression (s. 197), 6.2 Selecting the Width of the Kernel (s. 198), 6.3 Local Regression in $\mathbb R^p$ (s. 200). Samme seksjoner alle år 2024–2026.`,
islr: R`7.6 (Local Regression).`,
lectures: [{ label: 'STK2100-7: Kernel smoothing methods (v26)', url: U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-7.pdf' }],
intro: R`<p>Kjernemetoder er den glatte versjonen av $k$ nærmeste naboer: i stedet for å gi de $k$ nærmeste punktene lik vekt og resten null, gir vi hvert punkt en vekt som avtar jevnt med avstanden til $x_0$. Lokal lineær regresjon tilpasser en rett linje i hvert punkt med slike vekter. Eksamen 2026 hadde en hel oppgave om dette (lokal regresjon på matriseform, spesialtilfellene kjerneglatter og $k$-NN, og forbannelsen ved høy dimensjon), og 2019 spurte om båndbreddens rolle.</p>`,
goals: [
 'Definere Nadaraya–Watson-kjerneglatteren og vanlige kjerner (Epanechnikov, tricube, Gauss).',
 'Skrive kjerneglatteren som et vektet minste kvadraters problem og utlede den lukkede formen.',
 'Utlede lokal lineær regresjon på matriseform og forklare hvorfor den korrigerer for randskjevhet.',
 'Vise at $k$-NN og kjerneglatteren er spesialtilfeller av lokal regresjon (eksamen 2026 3b).',
 'Forklare hvordan båndbredden $\\lambda$ styrer bias og varians, og hvordan den velges.',
 'Forklare hvorfor lokale metoder svikter i høy dimensjon.'
],
prereq: ['Modul 1 ($k$-NN, forbannelsen ved høy dimensjon).', 'Modul 2 (vektet minste kvadrat).', 'Modul 3 (CV, df $=\\tr\\bS$).'],
intuition: R`
<h2>Fra $k$-NN til glatte vekter</h2>
<p>$k$-NN-estimatet er en trappefunksjon: når $x_0$ flyttes, går et punkt plutselig inn eller ut av nabolaget, og estimatet hopper. Det er unaturlig – ingenting i virkeligheten endrer seg brått bare fordi én observasjon blir litt fjernere. En <b>kjerneglatter</b> gir i stedet hvert punkt en vekt som avtar jevnt med avstanden: nære punkter teller mye, fjerne lite eller ingenting.</p>
<p>Tenk på en meglers verdivurdering: man ser på salg av lignende boliger, men legger mest vekt på de mest like. Båndbredden $\lambda$ bestemmer hvor «like» boliger må være for å telle.</p>
<h2>Hvorfor lokal <i>lineær</i>?</h2>
<p>Et vektet gjennomsnitt er skjevt ved randen: helt til venstre i dataene ligger alle naboene til høyre, så hvis funksjonen stiger, blir estimatet for høyt. Ved å tilpasse en rett linje lokalt – i stedet for en konstant – tar vi hensyn til helningen og fjerner denne skjevheten til første orden.</p>
`,
theory: R`
<h2>Endimensjonale kjerneglattere (ESL 6.1)</h2>
<div class="def"><b>Nadaraya–Watson</b><br>$$\hat f(x_0)=\frac{\sum_{i=1}^NK_\lambda(x_0,x_i)\,y_i}{\sum_{i=1}^NK_\lambda(x_0,x_i)},\qquad K_\lambda(x_0,x)=D\Big(\frac{|x-x_0|}{\lambda}\Big).$$
Kjerner: Epanechnikov $D(t)=\tfrac34(1-t^2)$ for $|t|\le1$, ellers 0; tricube $D(t)=(1-|t|^3)^3$ for $|t|\le1$; Gauss $D(t)=\phi(t)$ (ikke kompakt støtte). Mer generelt $K_\lambda(x_0,x)=D(|x-x_0|/h_\lambda(x_0))$, der f.eks. $h_k(x_0)=|x_0-x_{[k]}|$ gir en adaptiv bredde som inneholder de $k$ nærmeste.</div>
<p>Kjernens form betyr lite i praksis; <b>båndbredden</b> betyr mye. Konstant bredde gir konstant bias, men variansen varierer med tettheten av data; adaptiv ($k$-NN-)bredde gir omtrent konstant varians.</p>

<div class="deriv"><div class="head"><b>Kjerneglatteren som minimeringsproblem.</b> Vi vil vise at NW-estimatet minimerer en lokalt vektet kvadratsum.</div>
<ol><li>For fast $x_0$: minimer $g(\theta)=\sum_iK_\lambda(x_0,x_i)(y_i-\theta)^2$ over konstanten $\theta$.</li>
<li>$g'(\theta)=-2\sum_iK_\lambda(x_0,x_i)(y_i-\theta)=0$.</li>
<li>$\hat\theta=\sum_iK_\lambda(x_0,x_i)y_i/\sum_iK_\lambda(x_0,x_i)$.</li></ol>
<p><b>Betydning:</b> NW = lokal konstant regresjon. Problemet løses på nytt for hvert $x_0$.</p></div>

<h2>Lokal regresjon på matriseform (eksamen 2026, oppgave 3)</h2>
<div class="deriv"><div class="head"><b>Generelt oppsett.</b> La $b(x)$ være en vektor av basisfunksjoner (f.eks. $b(x)=(1,x)^T$), $\mathbf B$ matrisen med rader $b(x_i)^T$, og $\bW_{x_0}=\mathrm{diag}\big(w(x_0,x_1),\dots,w(x_0,x_N)\big)$. Vi vil minimere $\sum_iw(x_0,x_i)\big(y_i-b(x_i)^T\theta\big)^2$ og predikere $\hat f(x_0)=b(x_0)^T\hat\theta_{x_0}$.</div>
<ol><li>Matriseform: $\sum_iw_i(y_i-b(x_i)^T\theta)^2=(\by-\mathbf B\theta)^T\bW_{x_0}(\by-\mathbf B\theta)$, fordi $\bW$ er diagonal: $\mathbf r^T\bW\mathbf r=\sum_iw_ir_i^2$.</li>
<li>Gang ut: $\by^T\bW\by-2\theta^T\mathbf B^T\bW\by+\theta^T\mathbf B^T\bW\mathbf B\theta$.</li>
<li>Deriver (formlene $\partial\mathbf a^T\theta/\partial\theta=\mathbf a$, $\partial\theta^TA\theta/\partial\theta=2A\theta$): $-2\mathbf B^T\bW\by+2\mathbf B^T\bW\mathbf B\theta=\mathbf0$.</li>
<li>$\hat\theta_{x_0}=(\mathbf B^T\bW_{x_0}\mathbf B)^{-1}\mathbf B^T\bW_{x_0}\by$ og $\hat f(x_0)=b(x_0)^T(\mathbf B^T\bW_{x_0}\mathbf B)^{-1}\mathbf B^T\bW_{x_0}\by=\sum_il_i(x_0)y_i$.</li></ol>
<p><b>Betydning:</b> Estimatet er lineært i $\by$ med vekter $l_i(x_0)$ – den «ekvivalente kjernen». Dette er vektet minste kvadrat (modul 2) gjentatt i hvert punkt.</p></div>
<div class="thm"><b>Spesialtilfeller</b> (eksamen 2026 3b)<br>
<b>Konstant basis</b> $b(x)=1$: $\mathbf B=\mathbf1$, $\mathbf B^T\bW\mathbf B=\sum_iw_i$, $\mathbf B^T\bW\by=\sum_iw_iy_i$, så $\hat f(x_0)=\sum_iw_iy_i/\sum_iw_i$.<br>
• Med $w(x_0,x_i)=K_\lambda(x_0,x_i)$: Nadaraya–Watson.<br>
• Med $w(x_0,x_i)=I\big(x_i\in N_k(x_0)\big)$: $\hat f(x_0)=\frac1k\sum_{x_i\in N_k(x_0)}y_i$, altså $k$-NN.</div>

<h3>Lokal lineær regresjon (ESL 6.1.1)</h3>
<p>Med $b(x)=(1,x)^T$ løser vi $\min_{\alpha(x_0),\beta(x_0)}\sum_iK_\lambda(x_0,x_i)\big[y_i-\alpha(x_0)-\beta(x_0)x_i\big]^2$ og setter $\hat f(x_0)=\hat\alpha(x_0)+\hat\beta(x_0)x_0$ (formelarket 3d). De ekvivalente vektene oppfyller</p>
$$\sum_il_i(x_0)=1,\qquad\sum_i(x_i-x_0)l_i(x_0)=0.$$
<div class="deriv"><div class="head"><b>Hvorfor fjerner dette randskjevheten til første orden?</b></div>
<p>Taylor: $f(x_i)=f(x_0)+f'(x_0)(x_i-x_0)+\tfrac12f''(x_0)(x_i-x_0)^2+\dots$. Da er</p>
$$\E\hat f(x_0)=\sum_il_i(x_0)f(x_i)=f(x_0)\sum_il_i+f'(x_0)\sum_i(x_i-x_0)l_i+\tfrac12f''(x_0)\sum_i(x_i-x_0)^2l_i+\dots$$
<p>De to første momentbetingelsene gir $\E\hat f(x_0)-f(x_0)=\tfrac12f''(x_0)\sum_i(x_i-x_0)^2l_i(x_0)+\dots$: biasen avhenger bare av krumningen, ikke av helningen – også ved randen. NW oppfyller bare den første betingelsen, så der er biasen proporsjonal med $f'(x_0)$ ved randen, der naboene ligger asymmetrisk.</p>
<p>Begrunnelse for momentbetingelsene: lokal lineær regresjon reproduserer lineære funksjoner eksakt. Med $y_i=1$ for alle $i$ blir $\hat f\equiv1$, så $\sum l_i=1$. Med $y_i=x_i$ blir $\hat f(x_0)=x_0$, så $\sum l_ix_i=x_0$.</p></div>

<h3>Lokal polynomregresjon (ESL 6.1.2)</h3>
<p>Med lokale polynomer av grad $d$ fjernes bias opp til orden $d$. Lokal kvadratisk regresjon korrigerer for krumning (f.eks. i topper og bunner), men <b>variansen øker</b> med graden. Tommelfingerregel: lokal lineær ved randen, lokal kvadratisk i det indre dersom det er tydelig krumning.</p>

<h2>Valg av båndbredde (ESL 6.2)</h2>
<ul><li>Liten $\lambda$: få effektive observasjoner per punkt ⇒ <b>lav bias, høy varians</b> (kurven blir hakkete).</li>
<li>Stor $\lambda$: mange observasjoner, inkludert fjerne ⇒ <b>høy bias, lav varians</b>; $\lambda\to\infty$ gir global lineær regresjon (lokal lineær) eller globalt gjennomsnitt (NW).</li>
<li>Glatteren er lineær: $\hat{\mathbf f}=\bS_\lambda\by$ med $\{\bS_\lambda\}_{ij}=l_j(x_i)$. Effektive frihetsgrader $\tr\bS_\lambda$ kan sammenlignes med splines, og $\lambda$ velges med LOOCV, GCV, $C_p$ eller $K$-fold CV.</li></ul>
<p>Eksamen 2019 3a: Båndbredden er den viktigste tuningparameteren; den bestemmer bias–varians-avveiningen og dermed prediksjonsevnen. Den må velges med data som ikke er brukt i tilpasningen.</p>

<h2>Lokal regresjon i $\mathbb R^p$ (ESL 6.3)</h2>
<p>Med $b(X)$ som inneholder $1,X_1,\dots,X_p$ (eventuelt kvadrater og kryssledd) og radial kjerne $K_\lambda(x_0,x)=D(\lVert x-x_0\rVert/\lambda)$. Kovariatene bør <b>standardiseres</b>, fordi den euklidske normen ellers domineres av kovariaten med størst skala.</p>
<div class="callout bad small"><b>Forbannelsen ved høy dimensjon</b> (eksamen 2019 3b, 2026 3c): For å ha nok observasjoner i et nabolag når $p$ er stor, må nabolaget være enormt (modul 1: $e_p(r)=r^{1/p}$). Da er ikke estimatet lokalt lenger: $k$-NN gjennomsnitter over punkter langt unna, og kjernemetoder trenger så stor båndbredde at biasen blir stor. Velger man liten båndbredde, blir variansen stor fordi nesten ingen punkter får vekt. I tillegg ligger en stor andel av punktene nær randen, der lokale metoder er dårligst. Mulige løsninger: strukturerte modeller som additive modeller (modul 8), dimensjonsreduksjon (modul 4), eller sterkere parametriske antakelser.</div>
<p>Lokal regresjon i to–tre dimensjoner er fortsatt nyttig; ESL anbefaler den sjelden for $p$ mye større enn 3.</p>
`,
examples: R`
<h2>Eksempel 1 (intuisjon): Nadaraya–Watson for hånd</h2>
<p>Data: $x=(1,2,3,4,5)$, $y=(2,4,3,7,8)$. Epanechnikov-kjerne med $\lambda=1{,}5$, estimat i $x_0=3$.</p>
<table><thead><tr><th>$x_i$</th><th>$t=|x_i-3|/1{,}5$</th><th>$K=\frac34(1-t^2)$</th><th>$Ky_i$</th></tr></thead><tbody>
<tr><td>1</td><td>1,333</td><td>0</td><td>0</td></tr><tr><td>2</td><td>0,667</td><td>0,4167</td><td>1,667</td></tr><tr><td>3</td><td>0</td><td>0,75</td><td>2,25</td></tr><tr><td>4</td><td>0,667</td><td>0,4167</td><td>2,917</td></tr><tr><td>5</td><td>1,333</td><td>0</td><td>0</td></tr></tbody></table>
<p>$\hat f(3)=\frac{1{,}667+2{,}25+2{,}917}{0{,}4167+0{,}75+0{,}4167}=\frac{6{,}833}{1{,}583}\approx4{,}32$.</p>
<p>I randpunktet $x_0=5$: vekter $K(4)=0{,}4167$, $K(5)=0{,}75$ (resten 0): $\hat f(5)=\frac{2{,}917+6{,}0}{1{,}167}=7{,}64$ – under $y_5=8$ fordi alle naboene ligger til venstre og funksjonen stiger. Dette er randskjevheten.</p>

<h2>Eksempel 2 (universitetsnivå): lokal lineær i randpunktet</h2>
<p>Samme data, $x_0=5$, men nå med $b(x)=(1,x)^T$. Bare $x=4$ og $x=5$ har positiv vekt, så den vektede linjen går eksakt gjennom $(4,7)$ og $(5,8)$ (to punkter, to parametre): $\hat f(5)=8$. Med en bredere kjerne ($\lambda=2{,}5$) blir vektene for $x=3,4,5$: $t=0{,}8;\,0{,}4;\,0$ ⇒ $K=0{,}27;\,0{,}63;\,0{,}75$. Vektet regresjon: $\sum w=1{,}65$, $\bar x_w=\frac{0{,}81+2{,}52+3{,}75}{1{,}65}=4{,}291$, $\bar y_w=\frac{0{,}81+4{,}41+6{,}0}{1{,}65}=6{,}800$. $S_{xy}=\sum w_i(x_i-\bar x_w)(y_i-\bar y_w)=0{,}27(-1{,}291)(-3{,}8)+0{,}63(-0{,}291)(0{,}2)+0{,}75(0{,}709)(1{,}2)=1{,}3245-0{,}0367+0{,}6381=1{,}926$; $S_{xx}=0{,}27(1{,}667)+0{,}63(0{,}0847)+0{,}75(0{,}5027)=0{,}450+0{,}053+0{,}377=0{,}880$. $\hat\beta=2{,}19$, $\hat f(5)=6{,}800+2{,}19(5-4{,}291)=8{,}35$. NW med samme kjerne gir $\frac{0{,}81+4{,}41+6{,}0}{1{,}65}=6{,}80$ – langt lavere. Lokal lineær følger trenden ut til randen.</p>

<h2>Eksempel 3: $k$-NN som lokal regresjon</h2>
<p>Med $b(x)=1$ og $w(x_0,x_i)=I(x_i\in N_3(x_0))$ er $\mathbf B^T\bW\mathbf B=3$ og $\mathbf B^T\bW\by=$ summen av de tre nærmeste $y$-ene. For $x_0=3$: naboene er $x=2,3,4$, $\hat f(3)=(4+3+7)/3=4{,}67$.</p>
`,
connections: R`
<ul><li><b>Modul 1:</b> $k$-NN er lokal konstant regresjon med indikatorvekter; forbannelsen ved høy dimensjon gjelder alle lokale metoder.</li>
<li><b>Modul 2:</b> Hvert lokale estimat er vektet minste kvadrat.</li>
<li><b>Modul 3 og 6:</b> Kjerneglattere og splines er begge lineære glattere $\bS\by$, med df $=\tr\bS$; båndbredde ↔ $\lambda$ i glattende splines.</li>
<li><b>Modul 8:</b> Additive modeller unngår forbannelsen ved å glatte én kovariat om gangen; backfitting kan bruke kjerneglattere eller splines.</li>
<li><b>Modul 9:</b> Random forests kan tolkes som adaptive nærmeste naboer der nabolaget bestemmes av trærne.</li></ul>
`,
summary: R`
<h2>Viktigste formler</h2>
<div class="formula-box">$$\hat f_{\rm NW}(x_0)=\frac{\sum_iK_\lambda(x_0,x_i)y_i}{\sum_iK_\lambda(x_0,x_i)},\qquad D_{\rm Epan}(t)=\tfrac34(1-t^2)_+$$
$$\hat\theta_{x_0}=(\mathbf B^T\bW_{x_0}\mathbf B)^{-1}\mathbf B^T\bW_{x_0}\by,\qquad \hat f(x_0)=b(x_0)^T\hat\theta_{x_0}=\sum_il_i(x_0)y_i$$
$$\text{lokal lineær: }\sum_il_i(x_0)=1,\ \sum_i(x_i-x_0)l_i(x_0)=0$$</div>
<h2>Du må kunne forklare</h2><ul><li>Rollen til båndbredden og bias–varians.</li><li>Hvorfor lokal lineær korrigerer randskjevhet.</li><li>Hvorfor lokale metoder svikter når $p$ er stor.</li></ul>
<h2>Du må kunne regne ut / utlede</h2><ul><li>Matriseformen og lukket løsning for lokal vektet regresjon.</li><li>Spesialtilfellene NW og $k$-NN.</li><li>NW-estimatet for små datasett.</li></ul>
<h2>Typiske eksamensfeller</h2><ul><li>Glemme å si at estimatet beregnes på nytt for hvert $x_0$.</li><li>Si at kjernens form er det viktigste valget (det er båndbredden).</li><li>Forklare forbannelsen ved høy dimensjon bare med «mer data trengs» uten å nevne at nabolagene ikke lenger er lokale.</li></ul>
`,
exercises: [
{ id: 'm07-1', level: 1, title: 'Vekter i en kjerneglatter', q: R`<p>Med tricube-kjerne og $\lambda=2$, beregn vekten $K_\lambda(x_0,x)$ for $x_0=0$ og $x=0;\,0{,}5;\,1;\,1{,}5;\,2;\,3$.</p>`, sol: R`<p>$t=|x|/2$: $0;\,0{,}25;\,0{,}5;\,0{,}75;\,1;\,1{,}5$. $D(t)=(1-t^3)^3$: $1$; $(1-0{,}0156)^3=0{,}954$; $(0{,}875)^3=0{,}670$; $(1-0{,}4219)^3=(0{,}578)^3=0{,}193$; $0$; $0$.</p>` },
{ id: 'm07-2', level: 1, title: 'Båndbredde', q: R`<p>Beskriv hva som skjer med Nadaraya–Watson-estimatet når $\lambda\to0$ og når $\lambda\to\infty$ (Gauss-kjerne). Knytt svaret til bias og varians.</p>`, sol: R`<p>$\lambda\to0$: bare nærmeste punkt får vekt; estimatet nærmer seg 1-NN (interpolasjon i datapunktene) – lav bias, høy varians. $\lambda\to\infty$: alle vekter blir like; estimatet blir $\bar y$ overalt – høy bias, lav varians.</p>` },
{ id: 'm07-3', level: 2, title: 'Nadaraya–Watson og randskjevhet', q: R`<p>Data $x=(0,1,2,3,4)$, $y=x$ (ingen støy). Beregn NW-estimatet med Epanechnikov-kjerne, $\lambda=2$, i $x_0=0$ og $x_0=2$. Sammenlign med sann verdi.</p>`, sol: R`<p>$x_0=0$: $t=0;\,0{,}5;\,1;\dots$ ⇒ $K=0{,}75;\,0{,}5625;\,0$. $\hat f(0)=\frac{0+0{,}5625}{1{,}3125}=0{,}43$ – skjevt oppover (sann 0). $x_0=2$: $K(1)=K(3)=0{,}5625$, $K(2)=0{,}75$, $K(0)=K(4)=0$. $\hat f(2)=\frac{0{,}5625+1{,}5+1{,}6875}{1{,}875}=2$ – forventningsrett i det indre fordi vektene er symmetriske.</p>` },
{ id: 'm07-4', level: 2, title: 'Momentbetingelser', q: R`<p>Vis at vektene i lokal lineær regresjon oppfyller $\sum_il_i(x_0)=1$ og $\sum_il_i(x_0)x_i=x_0$. (Hint: hva er estimatet når $y_i=a+bx_i$?)</p>`, sol: R`<p>Hvis $\by=a\mathbf1+b\mathbf x=\mathbf B(a,b)^T$, er $\hat\theta=(\mathbf B^T\bW\mathbf B)^{-1}\mathbf B^T\bW\mathbf B(a,b)^T=(a,b)^T$, så $\hat f(x_0)=a+bx_0$. Men $\hat f(x_0)=\sum l_i(a+bx_i)=a\sum l_i+b\sum l_ix_i$. Dette gjelder for alle $a,b$: $a=1,b=0$ gir $\sum l_i=1$; $a=0,b=1$ gir $\sum l_ix_i=x_0$.</p>` },
{ id: 'm07-5', level: 3, title: 'Eksamenstrening: lokal regresjon', q: R`<p>(a) Skriv det vektede kriteriet $\sum_iw(x,x_i)(y_i-b(x_i)^T\theta)^2$ på matriseform og utled $\hat\theta_x$. (b) Vis at valget $b(x)=1$, $w(x,x_i)=K_\lambda(x,x_i)$ gir NW. (c) Finn $b$ og $w$ som gir $k$-NN. (d) Forklar kort hvorfor metodene i (b) og (c) fungerer dårlig med mange kovariater.</p>`, sol: R`<p>(a) $(\by-\mathbf B\theta)^T\bW_x(\by-\mathbf B\theta)$ med $\bW_x=\mathrm{diag}(w(x,x_i))$. Derivasjon: $-2\mathbf B^T\bW_x\by+2\mathbf B^T\bW_x\mathbf B\theta=0$ ⇒ $\hat\theta_x=(\mathbf B^T\bW_x\mathbf B)^{-1}\mathbf B^T\bW_x\by$.</p><p>(b) $\mathbf B=\mathbf1$: $\hat\theta_x=\sum K_\lambda(x,x_i)y_i/\sum K_\lambda(x,x_i)$.</p><p>(c) $b(x)=1$, $w(x,x_i)=I(x_i\in N_k(x))$ ⇒ $\frac1k\sum_{N_k(x)}y_i$.</p><p>(d) Når $p$ øker, må nabolagene bli svært store for å inneholde observasjoner ($e_p(r)=r^{1/p}$); estimatet blir da et gjennomsnitt av fjerne punkter (stor bias), eller med små nabolag et gjennomsnitt av svært få (stor varians). (Jf. eksamen 2026, oppgave 3.)</p>` },
{ id: 'm07-6', level: 3, title: 'Varians av NW-estimatet', q: R`<p>Anta $y_i=f(x_i)+\varepsilon_i$ med uavhengige feil, varians $\sigma^2$, og faste $x_i$. (a) Finn $\Var\hat f_{\rm NW}(x_0)$. (b) Vis at med rektangulær kjerne som inneholder $m$ punkter er variansen $\sigma^2/m$. (c) For fast antall punkter innenfor kjernens støtte, er rektangulær eller Epanechnikov-kjerne best med hensyn på varians?</p>`, sol: R`<p>(a) $\hat f=\sum_il_iy_i$ med $l_i=K_i/\sum_jK_j$: $\Var\hat f=\sigma^2\sum_il_i^2=\sigma^2\frac{\sum K_i^2}{(\sum K_i)^2}$.</p><p>(b) $K_i=c$ for $m$ punkter: $\frac{mc^2}{m^2c^2}=\frac1m$.</p><p>(c) For gitte $m$ minimeres $\sum l_i^2$ under $\sum l_i=1$ av like vekter (Cauchy–Schwarz), så rektangulær har lavest varians. Epanechnikov har til gjengjeld lavere bias fordi fjerne punkter teller mindre, og gir en glatt kurve.</p>` }
],
bookExercises: [],
examRefs: ['2026-3', '2019-3'],
checklist: [
 'Jeg kan skrive opp NW-estimatet og vanlige kjerner.',
 'Jeg kan vise at NW er en lokal konstant vektet minste kvadraters løsning.',
 'Jeg kan utlede $\\hat\\theta_x=(\\mathbf B^T\\bW_x\\mathbf B)^{-1}\\mathbf B^T\\bW_x\\by$.',
 'Jeg kan vise at NW og $k$-NN er spesialtilfeller.',
 'Jeg kan forklare hvorfor lokal lineær regresjon reduserer randskjevhet.',
 'Jeg kan forklare båndbreddens rolle og forbannelsen ved høy dimensjon.'
],
quiz: [
 { q: 'Hvilken parameter har størst betydning for en kjerneglatter?', opts: ['Kjernens form', 'Båndbredden', 'Antall kovariater', 'Kjernens normaliseringskonstant'], a: 1, expl: 'Båndbredden styrer bias–varians; formen betyr lite.' },
 { q: 'Lokal konstant regresjon med indikatorvekter på de $k$ nærmeste er', opts: ['NW', '$k$-NN', 'lokal lineær', 'glattende spline'], a: 1, expl: '$\\hat f=\\frac1k\\sum_{N_k}y_i$.' },
 { q: 'Lokal lineær regresjon fjerner til første orden', opts: ['variansen', 'bias som skyldes helning i $f$ (randskjevhet)', 'bias som skyldes krumning', 'all bias'], a: 1, expl: 'Momentbetingelsen $\\sum(x_i-x_0)l_i=0$ fjerner $f\'(x_0)$-leddet; krumningsleddet gjenstår.' },
 { q: 'Hvorfor bør kovariatene standardiseres i lokal regresjon i $\\R^p$?', opts: ['For å gjøre kjernen symmetrisk', 'Fordi avstanden ellers domineres av kovariaten med størst skala', 'For å redusere $p$', 'Det trengs ikke'], a: 1, expl: 'Euklidsk avstand er ikke skalainvariant.' },
 { q: 'NW med Gauss-kjerne og $\\lambda\\to\\infty$ gir', opts: ['1-NN', '$\\bar y$ overalt', 'OLS-linjen', 'interpolasjon'], a: 1, expl: 'Alle vekter blir like.' }
]
});
})();
