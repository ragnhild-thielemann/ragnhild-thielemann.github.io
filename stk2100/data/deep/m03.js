(function () {
const R = String.raw;
window.STK.deep.m03 = {
intro: R`Modellvalg er det temaet som oftest dukker opp på eksamen. Her får du hvert resultat bygget opp i små steg, med et lite datasett der du kan regne trenings-, CV- og LOOCV-feil for hånd og se optimismen med egne øyne. Den andre halvdelen viser ridge, lasso og PCR som modellvalg: hvordan estimatene, frihetsgradene og valget av $\lambda$ eller $M$ utledes og regnes ut, først for hånd på fem observasjoner og deretter med 10-fold kryssvalidering på simulerte data.`,
sections: [
{ key: '0', title: 'Forkunnskaper: kovarians, varians av differanser og log-likelihood', html: R`
<ul>
<li>$\Cov(X,Y)=\E[(X-\E X)(Y-\E Y)]=\E(XY)-\E X\E Y$. Uavhengige variabler har kovarians 0.</li>
<li>$\Var(X-Y)=\Var X+\Var Y-2\Cov(X,Y)$. <b>Denne formelen er nøkkelen til optimisme:</b> hvis $\hat y_i$ og $y_i$ er positivt korrelert, blir $y_i-\hat y_i$ mindre variabel enn den ville vært for en ny observasjon.</li>
<li>$\E(Z^2)=\Var Z+(\E Z)^2$ for enhver $Z$.</li>
<li>Log-likelihood $\ell(\theta)=\sum_i\log f(y_i;\theta)$. For normalfordelte feil er $-2\ell=N\log(2\pi\hat\sigma^2)+N$ ved $\hat\sigma^2=\mathrm{RSS}/N$, så lavere RSS gir høyere likelihood.</li>
<li>Deviance (avvik) $=-2\ell$ (opp til en konstant). Lavere er bedre tilpasning.</li>
</ul>
` },
{ key: '1', title: 'Hvorfor er treningsfeilen optimistisk? Et lite eksempel', html: R`
<p>Data: $x=(1,2,3,4,5,6)$, $y=(3,1,4,1,5,9)$. To modeller: konstant (bare gjennomsnitt) og lineær.</p>
<table><thead><tr><th>Modell</th><th>Treningsfeil $\overline{\mathrm{err}}$</th><th>3-fold CV</th><th>LOOCV</th></tr></thead><tbody>
<tr><td>Konstant</td><td>7,47</td><td>12,13</td><td>10,76</td></tr>
<tr><td>Lineær</td><td>3,85</td><td>9,86</td><td>10,49</td></tr></tbody></table>
<p>Treningsfeilen sier at den lineære modellen er dobbelt så god. CV-estimatene sier at den bare er litt bedre. Og legg merke til hvor mye større alle CV-tallene er enn treningsfeilen: med seks observasjoner er optimismen stor. Utregningene står i avsnitt 5.</p>
<p><b>Intuisjon:</b> Modellen er tilpasset for å passe <i>disse</i> $y$-ene. Har en observasjon tilfeldigvis stor positiv støy, trekkes $\hat y_i$ oppover mot den, og residualen blir mindre enn den «burde». For en ny observasjon i samme $x$ er det ingen slik hjelp. Jo mer fleksibel modellen er, desto mer kan den følge støyen – og desto større optimisme.</p>
` },
{ key: 'hva-estimeres', title: R`Hva er det egentlig vi estimerer? Err, $\mathrm{Err}_{\mathcal T}$ og $\mathrm{Err_{in}}$`, html: R`
<p>Det finnes flere «testfeil», og metodene i modulen estimerer ikke den samme. Det er lett å miste poeng på eksamen ved å blande dem.</p>
<table><thead><tr><th>Størrelse</th><th>Definisjon</th><th>I ord</th></tr></thead><tbody>
<tr><td>$\mathrm{Err}_{\mathcal T}$</td><td>$\E\big[L(Y,\hat f(X))\mid\mathcal T\big]$</td><td>Feilen til <i>akkurat denne</i> tilpassede modellen på nye $(X,Y)$. Det er den vi egentlig bryr oss om.</td></tr>
<tr><td>$\mathrm{Err}$</td><td>$\E_{\mathcal T}\,\mathrm{Err}_{\mathcal T}$</td><td>Forventet testfeil over alle mulige treningssett av samme størrelse. Egenskap ved <i>metoden</i>.</td></tr>
<tr><td>$\mathrm{Err_{in}}$</td><td>$\frac1N\sum_i\E_{Y^0}\big[L(Y_i^0,\hat f(x_i))\mid\mathcal T\big]$</td><td>Feil på nye responser i <i>de samme</i> $x_i$ som i treningen.</td></tr>
<tr><td>$\overline{\mathrm{err}}$</td><td>$\frac1N\sum_iL(y_i,\hat f(x_i))$</td><td>Treningsfeilen.</td></tr></tbody></table>
<ul>
<li><b>$C_p$, AIC, BIC</b> korrigerer treningsfeilen med estimert optimisme og estimerer (forventet) $\mathrm{Err_{in}}$.</li>
<li><b>Kryssvalidering og bootstrap</b> estimerer $\mathrm{Err}$ (forventet extra-sample-feil). ESL 7.12 viser at CV i praksis estimerer $\mathrm{Err}_{\mathcal T}$ dårlig: den sier mer om metoden enn om akkurat din tilpasning.</li>
<li><b>Til modellvalg</b> holder det at kriteriet rangerer modellene riktig. Til <b>modellvurdering</b> (hvor god er den valgte?) trenger vi et ærlig absolutt nivå, og da er et urørt testsett best.</li>
</ul>
<div class="callout small"><b>Huskeregel:</b> treningsfeil $\lt$ in-sample-feil $\lesssim$ extra-sample-feil. Optimismen $\mathrm{op}=\mathrm{Err_{in}}-\overline{\mathrm{err}}$ er det $C_p$/AIC legger til.</div>
` },
{ key: '2', title: 'Optimisme: utledningen steg for steg', html: R`
<p><b>Oppsett:</b> Faste $x_i$. Treningsresponsene er $y_i=f(x_i)+\varepsilon_i$. En ny respons i samme punkt er $Y_i^0=f(x_i)+\varepsilon_i^0$, uavhengig av alt i treningsdataene. Begge har varians $\sigma^2$.</p>
<div class="deriv">
<p><b>Steg 1 – ny observasjon.</b> $Y_i^0$ er uavhengig av $\hat y_i$, så $\E(Y_i^0-\hat y_i)^2=\Var(Y_i^0-\hat y_i)+\big(\E(Y_i^0-\hat y_i)\big)^2=\sigma^2+\Var\hat y_i+\big(f(x_i)-\E\hat y_i\big)^2$.</p>
<p><b>Steg 2 – treningsobservasjon.</b> $y_i$ og $\hat y_i$ er avhengige: $\Var(y_i-\hat y_i)=\sigma^2+\Var\hat y_i-2\Cov(y_i,\hat y_i)$. Forventningen er den samme: $f(x_i)-\E\hat y_i$. Så $\E(y_i-\hat y_i)^2=\sigma^2+\Var\hat y_i-2\Cov(y_i,\hat y_i)+\big(f(x_i)-\E\hat y_i\big)^2$.</p>
<p><b>Steg 3 – trekk fra.</b> Alt kansellerer unntatt kovariansleddet: $\E(Y_i^0-\hat y_i)^2-\E(y_i-\hat y_i)^2=2\Cov(\hat y_i,y_i)$.</p>
<p><b>Steg 4 – gjennomsnitt over $i$.</b> $\E(\mathrm{Err_{in}})-\E(\overline{\mathrm{err}})=\frac2N\sum_i\Cov(\hat y_i,y_i)$.</p>
<p><b>Steg 5 – lineære glattere.</b> Hvis $\hat\by=\bS\by$: $\Cov(\hat\by,\by)=\bS\Var(\by)=\sigma^2\bS$, og diagonalen summerer til $\sigma^2\tr\bS$. For OLS er $\tr\bH=d$ (antall parametre), så optimismen er $\frac{2d}N\sigma^2$.</p>
</div>
<p><b>Tolkning av $\tr\bS$:</b> $S_{ii}$ er hvor mye $\hat y_i$ endres når $y_i$ endres med én enhet – hvor sterkt observasjonen «trekker» sin egen prediksjon. Summen er et naturlig mål på modellens kompleksitet: <b>effektivt antall parametre</b>. For $k$-NN er det $N/k$, for ridge $\sum d_j^2/(d_j^2+\lambda)$, for glattende splines $\tr\bS_\lambda$.</p>
` },
{ key: '3', title: 'Fra optimisme til $C_p$, AIC og BIC – med et talleksempel', html: R`
<p>Når vi kjenner optimismen, kan vi korrigere treningsfeilen: $\widehat{\mathrm{Err_{in}}}=\overline{\mathrm{err}}+\widehat{\mathrm{op}}$. Med $\hat\sigma^2$ fra en stor (lite skjev) modell gir dette</p>
$$C_p=\overline{\mathrm{err}}+2\frac dN\hat\sigma^2.$$
<p><b>AIC</b> er den samme ideen formulert med log-likelihood: $\mathrm{AIC}=-2\ell(\hat\theta)+2d$ (formelarkets form). For normalfordelte feil med kjent $\sigma^2$ er $-2\ell=\mathrm{RSS}/\sigma^2+\text{konst}$, så AIC $\propto C_p$.</p>
<p><b>BIC</b> $=-2\ell+(\log N)d$ har en helt annen begrunnelse (bayesiansk modellsannsynlighet), men samme form med hardere straff når $N\ge8$.</p>
<h4>Talleksempel</h4>
<p>Fra delmengdetabellen i modul 2 ($N=50$): full modell {1,2,3} har RSS 39 og $d=4$, så $\hat\sigma^2=39/46=0{,}848$.</p>
<table><thead><tr><th>Modell</th><th>$d$</th><th>$\overline{\mathrm{err}}=\mathrm{RSS}/N$</th><th>$C_p$</th></tr></thead><tbody>
<tr><td>{1}</td><td>2</td><td>1,20</td><td>$1{,}20+\frac{4}{50}0{,}848=1{,}268$</td></tr>
<tr><td>{2,3}</td><td>3</td><td>0,80</td><td>$0{,}80+\frac6{50}0{,}848=0{,}902$</td></tr>
<tr><td>{1,2,3}</td><td>4</td><td>0,78</td><td>$0{,}78+\frac8{50}0{,}848=0{,}916$</td></tr></tbody></table>
<p>$C_p$ velger {2,3}, som AIC gjorde i modul 2. Treningsfeilen alene ville valgt den største modellen.</p>
<h4>Regne AIC og BIC fra en R-utskrift (eksamensformat)</h4>
<p>R gir «log Lik» og antall parametre «df». Eksempel: $\ell=-1203{,}4$, df $=9$, $N=500$. AIC $=2406{,}8+18=2424{,}8$. BIC $=2406{,}8+9\log500=2406{,}8+55{,}9=2462{,}7$. Husk at df i en lineær modell i R inkluderer $\sigma$.</p>
<h4>Når er AIC og BIC uenige?</h4>
<p>Å legge til én parameter som øker $\ell$ med $\Delta$: AIC endres med $-2\Delta+2$, BIC med $-2\Delta+\log N$. For $N=500$ ($\log N=6{,}2$) godtar AIC parameteren når $\Delta>1$, BIC først når $\Delta>3{,}1$. Mellom disse er de uenige – og BIC velger den minste modellen.</p>
` },
{ key: '4', title: 'Kryssvalidering regnet for hånd', html: R`
<p>Samme data: $x=(1,\dots,6)$, $y=(3,1,4,1,5,9)$. Folder: $F_1=\{1,4\}$, $F_2=\{2,5\}$, $F_3=\{3,6\}$ (observasjonsnummer).</p>
<h4>Konstant modell</h4>
<ul><li>Fold 1 ut: tren på $y=1,4,5,9$, gjennomsnitt 4,75. Testfeil: $(3-4{,}75)^2=3{,}06$, $(1-4{,}75)^2=14{,}06$.</li>
<li>Fold 2 ut: tren på $3,4,1,9$, gjennomsnitt 4,25. Testfeil: $(1-4{,}25)^2=10{,}56$, $(5-4{,}25)^2=0{,}56$.</li>
<li>Fold 3 ut: tren på $3,1,1,5$, gjennomsnitt 2,5. Testfeil: $(4-2{,}5)^2=2{,}25$, $(9-2{,}5)^2=42{,}25$.</li></ul>
<p>$\mathrm{CV}=\frac{3{,}06+14{,}06+10{,}56+0{,}56+2{,}25+42{,}25}{6}=\frac{72{,}75}6=12{,}13$.</p>
<h4>Lineær modell</h4>
<p>I hver fold tilpasses en linje på fire punkter og predikeres i de to utelatte. Fold 1 ut: linjen gjennom $(2,1),(3,4),(5,5),(6,9)$ predikerer $-0{,}35$ i $x=1$ og $4{,}75$ i $x=4$; kvadrerte feil $11{,}22$ og $14{,}06$. Fold 2 ut: prediksjoner $2{,}69$ og $5{,}81$; feil $2{,}86$ og $0{,}65$. Fold 3 ut: prediksjoner $2{,}5$ og $3{,}7$; feil $2{,}25$ og $28{,}09$. $\mathrm{CV}=59{,}14/6=9{,}86$.</p>
<p>Legg merke til den store feilen i $x=1$ når fold 1 er ute: linjen ekstrapolerer. Med så små data er CV-estimatet selv svært usikkert – en annen folddeling kunne gitt en annen rangering.</p>
<h4>LOOCV med snarveien</h4>
<p>For den lineære modellen på alle data er $\hat\beta=(-0{,}067;\;1{,}114)$, residualer $e=(1{,}95;\,-1{,}16;\,0{,}72;\,-3{,}39;\,-0{,}50;\,2{,}38)$ og diagonalen i $\bH$ er $h=(0{,}524;\,0{,}295;\,0{,}181;\,0{,}181;\,0{,}295;\,0{,}524)$. LOOCV-residualene er $e_i/(1-h_{ii})$: f.eks. $1{,}95/0{,}476=4{,}10$ for første observasjon. Gjennomsnittet av kvadratene er $10{,}49$ – uten å tilpasse modellen seks ganger.</p>
<p>For den konstante modellen er $h_{ii}=1/N=1/6$, så LOOCV $=\frac{1}{(5/6)^2}\cdot\overline{\mathrm{err}}=1{,}44\cdot7{,}47=10{,}76$.</p>
<p><b>Lærdom:</b> Endepunktene ($h_{ii}=0{,}52$) har stor innflytelse på sin egen tilpasning, så LOOCV «straffer» dem mest. Det er samme mekanisme som optimismen: $\sum h_{ii}=d$.</p>
` },
{ key: 'kfold', title: 'K-fold kryssvalidering: algoritmen, valget av $K$ og den feile måten', html: R`
<h4>Algoritmen</h4>
<ol>
<li>Del indeksene $1,\dots,N$ tilfeldig i $K$ omtrent like store folder $F_1,\dots,F_K$. La $\kappa(i)$ være folden observasjon $i$ ligger i.</li>
<li>For $k=1,\dots,K$: tilpass modellen på alle data <i>unntatt</i> $F_k$, kall den $\hat f^{-k}$.</li>
<li>Regn ut $\mathrm{CV}(\hat f)=\frac1N\sum_{i=1}^NL\big(y_i,\hat f^{-\kappa(i)}(x_i)\big)$.</li>
<li>Har modellen en innstillingsparameter $\alpha$ (antall variabler, $\lambda$, $k$ i $k$-NN), gjenta for hver $\alpha$ med <b>samme folder</b> og velg $\hat\alpha=\arg\min\mathrm{CV}(\hat f,\alpha)$. Tilpass til slutt på alle data med $\hat\alpha$.</li>
</ol>
<p><b>Standardfeil:</b> la $\mathrm{CV}_k$ være feilen i fold $k$. Da er $\widehat{\mathrm{SE}}=\mathrm{sd}(\mathrm{CV}_1,\dots,\mathrm{CV}_K)/\sqrt K$. Den brukes i én-SE-regelen (se avsnittet om å velge $\lambda$).</p>
<h4>Hvilken $K$?</h4>
<table><thead><tr><th></th><th>$K=N$ (LOOCV)</th><th>$K=5$ eller $10$</th><th>$K=2$</th></tr></thead><tbody>
<tr><td>Bias</td><td>Nesten ingen (trener på $N-1$)</td><td>Litt pessimistisk</td><td>Klart pessimistisk</td></tr>
<tr><td>Varians</td><td>Ofte høy: de $N$ modellene er nesten like</td><td>Moderat</td><td>Høy (avhenger av én deling)</td></tr>
<tr><td>Regnetid</td><td>$N$ tilpasninger (unntatt lineære glattere)</td><td>5–10</td><td>2</td></tr></tbody></table>
<p>Biasen kommer fra læringskurven: trenes modellen på færre observasjoner, er den dårligere. Er kurven flat ved $\frac{K-1}KN$ observasjoner, betyr biasen lite.</p>
<h4>Den feile og den riktige måten (ESL 7.10.2)</h4>
<p><b>Feil:</b> (1) Finn de 100 kovariatene av 5000 som korrelerer mest med $y$ i alle data. (2) Kryssvalider en klassifikator som bruker bare disse 100. Når det ikke er noe signal i dataene, gir dette en CV-feil langt under 50 %. Utvalget har allerede «sett» valideringsfoldene.</p>
<p><b>Riktig:</b> gjør utvelgelsen <i>inne i</i> hver fold, med bare treningsdelen. Generelt: <b>alle trinn som bruker $y$</b> (variabelseleksjon, valg av $\lambda$, valg av antall komponenter) må gjentas innenfor hver fold. Trinn som ikke bruker $y$ (f.eks. standardisering), gir svært liten skjevhet, men det er ryddigst å gjøre dem i folden også.</p>
<p><b>Nøstet CV:</b> vil du både velge $\lambda$ og rapportere en ærlig feil for <i>prosedyren</i> «velg $\lambda$ med CV og tilpass», må du ha en ytre CV-løkke rundt den indre.</p>
` },
{ key: '5', title: 'Bias–varians med et estimat du kan regne på', html: R`
<p>Estimer forventningen $\mu$ med $\hat\mu_c=c\bar Y$ der $0\le c\le1$, fra $n$ observasjoner med varians $\sigma^2$.</p>
<div class="deriv">
<p><b>Bias:</b> $\E\hat\mu_c-\mu=c\mu-\mu=-(1-c)\mu$. <b>Varians:</b> $c^2\sigma^2/n$. <b>MSE:</b> $(1-c)^2\mu^2+c^2\sigma^2/n$.</p>
<p><b>Optimal $c$:</b> derivert $-2(1-c)\mu^2+2c\sigma^2/n=0$ ⇒ $c^*=\dfrac{\mu^2}{\mu^2+\sigma^2/n}$.</p>
</div>
<p>Med $\mu=1$, $\sigma^2=4$, $n=10$: $\sigma^2/n=0{,}4$. Forventningsrett ($c=1$): MSE $=0{,}4$. Optimal $c^*=1/1{,}4=0{,}714$: MSE $=0{,}286^2\cdot1+0{,}714^2\cdot0{,}4=0{,}082+0{,}204=0{,}286$. Krymping kutter MSE med 29 %.</p>
<p><b>Dette er ridge i miniatyr:</b> en forventningsskjev estimator som krymper mot null kan slå den forventningsrette. Problemet er at $c^*$ avhenger av ukjente $\mu$ og $\sigma^2$ – derfor velges krympingen med kryssvalidering i praksis.</p>
` },
{ key: 'rl-oversikt', title: 'Ridge og lasso som modellvalg: oversikt', html: R`
<p>Delmengdeseleksjon velger modell ved å skru antall variabler opp og ned i heltall. Ridge og lasso gjør det samme <b>kontinuerlig</b>: en straffeparameter $\lambda\ge0$ styrer hvor mye koeffisientene krympes. Modellvalget blir da: velg $\lambda$.</p>
$$\hat\beta^{\text{ridge}}=\arg\min_\beta\Big\{\underbrace{\sum_{i=1}^N\big(y_i-\beta_0-x_i^T\beta\big)^2}_{\text{RSS}}+\lambda\sum_{j=1}^p\beta_j^2\Big\},\qquad\hat\beta^{\text{lasso}}=\arg\min_\beta\Big\{\text{RSS}+\lambda\sum_{j=1}^p|\beta_j|\Big\}.$$
<ul>
<li>$\lambda=0$: minste kvadrater (størst modell). $\lambda\to\infty$: alle $\beta_j\to0$ (bare skjæringsledd).</li>
<li>Skjæringsleddet straffes ikke. Med sentrerte data er $\hat\beta_0=\bar y$, og resten regnes på sentrerte $\bX$ og $\by$ (bevis i avsnittet om sentrering under, ESL 3.5).</li>
<li>Kovariatene <b>standardiseres</b> nesten alltid først, fordi straffen avhenger av skalaen.</li>
<li>Kompleksiteten måles med <b>effektive frihetsgrader</b> $\mathrm{df}(\lambda)$, som erstatter $d$ i $C_p$/AIC/GCV.</li>
</ul>
<p>Avsnittene under regner alt ut på ett lite datasett du kan følge med blyant, og viser deretter valg av $\lambda$ med 10-fold CV på et større simulert datasett. Utledningene av formlene (SVD, subderivert) står i egne avsnitt like etter.</p>
<h4>Eksempeldataene (allerede sentrert)</h4>
<table><thead><tr><th>$i$</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody>
<tr><td>$x_{i1}$</td><td>$-2$</td><td>$-1$</td><td>0</td><td>1</td><td>2</td></tr>
<tr><td>$x_{i2}$</td><td>$-1$</td><td>$-1$</td><td>0</td><td>1</td><td>1</td></tr>
<tr><td>$y_i$</td><td>$-3$</td><td>$-1$</td><td>0</td><td>2</td><td>2</td></tr></tbody></table>
<p>Alle kolonnene summerer til 0, så $\hat\beta_0=0$ og vi kan se bort fra skjæringsleddet. De to kovariatene er sterkt korrelert ($r=6/\sqrt{40}\approx0{,}95$).</p>
` },
{ key: 'ridge-regnet', title: 'Ridge regnet ut steg for steg', html: R`
<div class="deriv">
<p><b>Steg 1 – kryssprodukter.</b> $\bX^T\bX=\begin{pmatrix}\sum x_{i1}^2&\sum x_{i1}x_{i2}\\\sum x_{i1}x_{i2}&\sum x_{i2}^2\end{pmatrix}=\begin{pmatrix}10&6\\6&4\end{pmatrix}$ og $\bX^T\by=\begin{pmatrix}\sum x_{i1}y_i\\\sum x_{i2}y_i\end{pmatrix}=\begin{pmatrix}6+1+0+2+4\\3+1+0+2+2\end{pmatrix}=\begin{pmatrix}13\\8\end{pmatrix}$.</p>
<p><b>Steg 2 – minste kvadrater ($\lambda=0$).</b> $\det=10\cdot4-6^2=4$, $(\bX^T\bX)^{-1}=\frac14\begin{pmatrix}4&-6\\-6&10\end{pmatrix}$, så $\hat\beta^{\text{ls}}=\frac14\begin{pmatrix}52-48\\-78+80\end{pmatrix}=\begin{pmatrix}1\\0{,}5\end{pmatrix}$.</p>
<p><b>Steg 3 – legg til $\lambda$ på diagonalen.</b> Normallikningene for ridge er $(\bX^T\bX+\lambda\bI)\beta=\bX^T\by$. Med $\lambda=2$: $\begin{pmatrix}12&6\\6&6\end{pmatrix}$, $\det=72-36=36$.</p>
<p><b>Steg 4 – løs.</b> $\hat\beta^{\text{ridge}}(2)=\frac1{36}\begin{pmatrix}6&-6\\-6&12\end{pmatrix}\begin{pmatrix}13\\8\end{pmatrix}=\frac1{36}\begin{pmatrix}30\\18\end{pmatrix}=\begin{pmatrix}0{,}833\\0{,}500\end{pmatrix}$.</p>
<p><b>Steg 5 – tilpassede verdier og RSS.</b> $\hat y=\bX\hat\beta=(-2{,}167;\,-1{,}333;\,0;\,1{,}333;\,2{,}167)$. Residualer $(-0{,}833;\,0{,}333;\,0;\,0{,}667;\,-0{,}167)$, så $\mathrm{RSS}=0{,}694+0{,}111+0+0{,}444+0{,}028=1{,}278$ (mot 1,000 for minste kvadrater).</p>
</div>
<table><thead><tr><th>$\lambda$</th><th>0</th><th>0,5</th><th>1</th><th>2</th><th>4</th><th>8</th><th>16</th></tr></thead><tbody>
<tr><td>$\hat\beta_1$</td><td>1,000</td><td>0,933</td><td>0,895</td><td>0,833</td><td>0,737</td><td>0,600</td><td>0,438</td></tr>
<tr><td>$\hat\beta_2$</td><td>0,500</td><td>0,533</td><td>0,526</td><td>0,500</td><td>0,447</td><td>0,367</td><td>0,269</td></tr>
<tr><td>RSS</td><td>1,000</td><td>1,022</td><td>1,080</td><td>1,278</td><td>1,870</td><td>3,311</td><td>5,933</td></tr></tbody></table>
<p><b>Legg merke til:</b> (i) RSS øker alltid med $\lambda$ – ridge bytter bort treningsfeil mot lavere varians. (ii) $\hat\beta_2$ <i>øker</i> litt først (0,500 → 0,533). Ridge krymper ikke hver koeffisient monotont; den krymper i retningene til egenvektorene og fordeler effekten mellom korrelerte kovariater. (iii) Ingen koeffisient blir eksakt 0.</p>
<p><b>Hvorfor hjelper det?</b> $\Var\hat\beta^{\text{ls}}=\sigma^2(\bX^T\bX)^{-1}$ har elementet $\sigma^2\cdot10/4=2{,}5\sigma^2$ for $\hat\beta_2$ – stort fordi kovariatene nesten er kolineære. Ridge demper nettopp den ustabile retningen (se neste avsnitt).</p>
` },
{ key: 'ridge-df', title: 'Effektive frihetsgrader for ridge regnet ut', html: R`
<p>Ridge er en lineær glatter: $\hat\by=\bS_\lambda\by$ med $\bS_\lambda=\bX(\bX^T\bX+\lambda\bI)^{-1}\bX^T$. Som i optimismeavsnittet er kompleksiteten $\mathrm{df}(\lambda)=\tr\bS_\lambda$.</p>
<div class="deriv">
<p><b>Via egenverdier.</b> La $d_1^2\ge\dots\ge d_p^2$ være egenverdiene til $\bX^T\bX$. Da er $\mathrm{df}(\lambda)=\sum_{j=1}^p\dfrac{d_j^2}{d_j^2+\lambda}$.</p>
<p>Her: $d_1^2+d_2^2=\tr(\bX^T\bX)=14$ og $d_1^2d_2^2=\det=4$, så $d^2=7\pm\sqrt{45}$: $d_1^2=13{,}708$ og $d_2^2=0{,}292$.</p>
<p><b>$\lambda=2$:</b> $\frac{13{,}708}{15{,}708}+\frac{0{,}292}{2{,}292}=0{,}873+0{,}127=1{,}000$. (Eksakt 1: $\frac{2\cdot4+2\cdot14}{4+2\cdot14+4}=\frac{36}{36}$.)</p>
<p><b>Tolkning:</b> retningen med stor egenverdi (begge kovariatene går opp sammen) beholdes nesten helt (faktor 0,87). Den svake retningen ($x_1$ og $x_2$ går i hver sin retning, egenverdi 0,29) krympes til 13 %. Den er dårlig bestemt av dataene, og det er der variansen sitter.</p>
</div>
<table><thead><tr><th>$\lambda$</th><th>0</th><th>0,5</th><th>1</th><th>2</th><th>4</th><th>8</th><th>16</th></tr></thead><tbody>
<tr><td>$\mathrm{df}(\lambda)$</td><td>2,000</td><td>1,333</td><td>1,158</td><td>1,000</td><td>0,842</td><td>0,667</td><td>0,479</td></tr></tbody></table>
<p>df faller raskt fra 2 til ca. 1 (den svake retningen forsvinner) og deretter sakte mot 0.</p>
<p><b>Diagonalen i $\bS_\lambda$</b> trengs til LOOCV. For $\lambda=2$ er $S_{ii}=(\tfrac13,\tfrac16,0,\tfrac16,\tfrac13)$, som summerer til 1 = df. Observasjon 3 ligger i origo og har $S_{33}=0$: den påvirker ikke sin egen tilpasning.</p>
` },
{ key: 'ridge-velg', title: R`Velge $\lambda$ for ridge: LOOCV, GCV og $C_p$ i samme tabell`, html: R`
<p>Ridge er en lineær glatter, så alle tre kriteriene kan regnes fra <b>én</b> tilpasning per $\lambda$:</p>
$$\mathrm{LOOCV}=\frac1N\sum_i\Big(\frac{y_i-\hat y_i}{1-S_{ii}}\Big)^2,\qquad\mathrm{GCV}=\frac{\frac1N\mathrm{RSS}}{\big(1-\mathrm{df}/N\big)^2},\qquad C_p=\frac{\mathrm{RSS}}N+2\frac{\mathrm{df}}N\hat\sigma^2.$$
<div class="deriv">
<p><b>LOOCV for $\lambda=2$:</b> residualene var $(-0{,}833;\,0{,}333;\,0;\,0{,}667;\,-0{,}167)$ og $1-S_{ii}=(\tfrac23,\tfrac56,1,\tfrac56,\tfrac23)$. LOO-residualer: $(-1{,}25;\;0{,}40;\;0;\;0{,}80;\;-0{,}25)$. Kvadrater: $1{,}5625+0{,}16+0+0{,}64+0{,}0625=2{,}425$, så $\mathrm{LOOCV}=2{,}425/5=0{,}485$.</p>
<p><b>GCV for $\lambda=2$:</b> $\frac{1{,}278/5}{(1-1/5)^2}=\frac{0{,}2556}{0{,}64}=0{,}399$.</p>
<p><b>$C_p$ for $\lambda=2$:</b> $\hat\sigma^2$ fra minste kvadrater: $\mathrm{RSS}/(N-p-1)=1/2=0{,}5$ (skjæringsleddet telles her). $C_p=0{,}2556+2\cdot\frac15\cdot0{,}5=0{,}456$.</p>
</div>
<table><thead><tr><th>$\lambda$</th><th>RSS</th><th>df</th><th>LOOCV</th><th>GCV</th><th>$C_p$</th></tr></thead><tbody>
<tr><td>0</td><td>1,000</td><td>2,000</td><td>0,800</td><td>0,556</td><td>0,600</td></tr>
<tr><td>0,5</td><td>1,022</td><td>1,333</td><td>0,476</td><td>0,380</td><td>0,471</td></tr>
<tr><td><b>1</b></td><td>1,080</td><td>1,158</td><td><b>0,449</b></td><td><b>0,366</b></td><td><b>0,448</b></td></tr>
<tr><td>2</td><td>1,278</td><td>1,000</td><td>0,485</td><td>0,399</td><td>0,456</td></tr>
<tr><td>4</td><td>1,870</td><td>0,842</td><td>0,649</td><td>0,541</td><td>0,542</td></tr>
<tr><td>8</td><td>3,311</td><td>0,667</td><td>1,027</td><td>0,882</td><td>0,796</td></tr>
<tr><td>16</td><td>5,933</td><td>0,479</td><td>1,617</td><td>1,452</td><td>1,283</td></tr></tbody></table>
<p><b>Konklusjon:</b> alle tre kriteriene velger $\lambda=1$ blant kandidatene, og alle sier at litt krymping er klart bedre enn minste kvadrater ($\lambda=0$). Treningsfeilen alene (RSS) ville alltid valgt $\lambda=0$.</p>
<p class="small faint">Merk: vi har behandlet de sentrerte dataene som om skjæringsleddet ikke finnes. Teller man det med, legges 1 til df; i $C_p$ øker da alle verdier like mye, så rangeringen endres ikke. LOOCV-snarveien er kontrollert mot å tilpasse modellen fem ganger (samme svar når man ikke sentrerer på nytt i hver fold).</p>
` },
{ key: 'lasso-ortogonal', title: 'Lasso når kovariatene er ortogonale: myk terskling', html: R`
<p>Lasso har ingen lukket formel generelt, men i spesialtilfellet $\bX^T\bX=\bI$ skiller problemet seg i $p$ endimensjonale problemer. Da er $\hat\beta_j^{\text{ls}}=x_j^T\by$, og vi kan sammenligne tre metoder direkte:</p>
<table><thead><tr><th>Metode (kriterium)</th><th>Estimat</th><th>Navn</th></tr></thead><tbody>
<tr><td>Ridge: $\mathrm{RSS}+\lambda\sum\beta_j^2$</td><td>$\hat\beta_j^{\text{ls}}/(1+\lambda)$</td><td>Proporsjonal krymping</td></tr>
<tr><td>Lasso: $\mathrm{RSS}+\lambda\sum|\beta_j|$</td><td>$\mathrm{sign}(\hat\beta_j^{\text{ls}})\big(|\hat\beta_j^{\text{ls}}|-\lambda/2\big)_+$</td><td>Myk terskling</td></tr>
<tr><td>Delmengde: $\mathrm{RSS}+\lambda\cdot\#\{\beta_j\ne0\}$</td><td>$\hat\beta_j^{\text{ls}}\cdot I\big(|\hat\beta_j^{\text{ls}}|\gt\sqrt\lambda\big)$</td><td>Hard terskling</td></tr></tbody></table>
<div class="deriv">
<p><b>Utledning for lasso, én koordinat.</b> Med $\bX^T\bX=\bI$ er $\mathrm{RSS}=\text{konst}+\sum_j(\beta_j-\hat\beta_j^{\text{ls}})^2$. Minimer $g(b)=(b-c)^2+\lambda|b|$ med $c=\hat\beta_j^{\text{ls}}$:</p>
<ul><li>$b\gt0$: $g'(b)=2(b-c)+\lambda=0\Rightarrow b=c-\lambda/2$, gyldig hvis $c\gt\lambda/2$.</li>
<li>$b\lt0$: $b=c+\lambda/2$, gyldig hvis $c\lt-\lambda/2$.</li>
<li>Ellers ($|c|\le\lambda/2$): subderiverten i 0 er $[-2c-\lambda,\,-2c+\lambda]$, som inneholder 0, så $b=0$.</li></ul>
</div>
<h4>Talleksempel</h4>
<p>$\hat\beta^{\text{ls}}=(3;\,-0{,}8;\,0{,}3)$ og $\lambda=1$ (lasso-terskel $\lambda/2=0{,}5$, hard terskel $\sqrt\lambda=1$):</p>
<table><thead><tr><th></th><th>$\beta_1$</th><th>$\beta_2$</th><th>$\beta_3$</th></tr></thead><tbody>
<tr><td>Minste kvadrater</td><td>3</td><td>$-0{,}8$</td><td>0,3</td></tr>
<tr><td>Ridge</td><td>1,5</td><td>$-0{,}4$</td><td>0,15</td></tr>
<tr><td>Lasso</td><td>2,5</td><td>$-0{,}3$</td><td>0</td></tr>
<tr><td>Delmengde</td><td>3</td><td>0</td><td>0</td></tr></tbody></table>
<p>Ridge krymper alle med samme <i>faktor</i> (halverer her). Lasso trekker alle like mye mot 0 (0,5) og setter små til null. Delmengde beholder store uendret og fjerner resten. Lasso er altså både seleksjon og krymping.</p>
<p class="small faint">Merk konstanten: med kriteriet $\frac12\mathrm{RSS}+\lambda\sum|\beta_j|$ (ESL, glmnet) blir terskelen $\lambda$ i stedet for $\lambda/2$. Sjekk alltid hvilken form oppgaven bruker.</p>
` },
{ key: 'lasso-cd', title: 'Lasso regnet ut med koordinatvis nedstigning', html: R`
<p>Når kovariatene er korrelerte, løses lasso numerisk. Den vanligste metoden (brukt i glmnet) er <b>koordinatvis nedstigning</b>: oppdater én koeffisient om gangen med de andre faste. Hver oppdatering er et endimensjonalt problem som løses eksakt med myk terskling.</p>
<div class="deriv">
<p><b>Oppdateringsformelen.</b> Hold alle unntatt $\beta_j$ faste og definer den <i>partielle residualen</i> $r^{(j)}=\by-\sum_{k\ne j}x_k\beta_k$. Kriteriet i $\beta_j$ er $\|r^{(j)}-x_j\beta_j\|^2+\lambda|\beta_j|+\text{konst}$, og minimum er</p>
$$\beta_j\leftarrow\frac{S\big(x_j^Tr^{(j)},\,\lambda/2\big)}{x_j^Tx_j},\qquad S(z,t)=\mathrm{sign}(z)(|z|-t)_+.$$
<p>Gjenta over $j=1,\dots,p,1,\dots$ til estimatene slutter å endre seg. Kriteriet er konvekst, så det konvergerer mot global løsning.</p>
</div>
<h4>Eksempeldataene, $\lambda=4$ (terskel 2)</h4>
<ol>
<li>Start $\beta=(0,0)$.</li>
<li>$\beta_1$: $r^{(1)}=\by$, $x_1^T\by=13$, $S(13,2)=11$, $\beta_1=11/10=1{,}1$.</li>
<li>$\beta_2$: $r^{(2)}=\by-1{,}1x_1$, $x_2^Tr^{(2)}=8-1{,}1\cdot6=1{,}4$. $|1{,}4|\le2$, så $\beta_2=0$.</li>
<li>$\beta_1$ igjen: $r^{(1)}=\by$ (siden $\beta_2=0$), samme som før: $\beta_1=1{,}1$. Ingen endring – ferdig.</li>
</ol>
<p>Løsning $\hat\beta^{\text{lasso}}(4)=(1{,}1;\;0)$. <b>Sjekk av optimalitet (KKT):</b> for en koeffisient som er 0 må $|x_j^T(\by-\bX\hat\beta)|\le\lambda/2$: $|8-6{,}6|=1{,}4\le2$. ✓ For en koeffisient som ikke er 0 må $x_j^T(\by-\bX\hat\beta)=\frac\lambda2\mathrm{sign}(\hat\beta_j)$: $13-11=2$. ✓</p>
<h4>Eksempeldataene, $\lambda=0{,}5$ (terskel 0,25)</h4>
<p>Nå blir begge aktive, og algoritmen trenger mange runder fordi kovariatene er korrelerte:</p>
<table><thead><tr><th>Runde</th><th>$\beta_1$</th><th>$\beta_2$</th></tr></thead><tbody>
<tr><td>1</td><td>$S(13;0{,}25)/10=1{,}275$</td><td>$S(8-7{,}65;\,0{,}25)/4=0{,}025$</td></tr>
<tr><td>2</td><td>1,260</td><td>0,048</td></tr>
<tr><td>3</td><td>1,247</td><td>0,068</td></tr>
<tr><td>…</td><td>…</td><td>…</td></tr>
<tr><td>Grense</td><td>1,125</td><td>0,250</td></tr></tbody></table>
<p>Grensen kan finnes eksakt: når fortegnene er kjent (begge positive), sier KKT at $\bX^T(\by-\bX\beta)=\frac\lambda2(1,1)^T$, altså $\bX^T\bX\beta=\bX^T\by-\frac\lambda2\mathbf1=(12{,}75;\;7{,}75)$. Med inversen fra ridge-avsnittet: $\beta=\frac14\begin{pmatrix}4&-6\\-6&10\end{pmatrix}\begin{pmatrix}12{,}75\\7{,}75\end{pmatrix}=\begin{pmatrix}1{,}125\\0{,}25\end{pmatrix}$. Begge er positive, så fortegnsantakelsen holder.</p>
<p class="small faint">Langsom konvergens ved sterk korrelasjon er typisk. glmnet bruker «warm starts»: løsningen for forrige $\lambda$ på stien er startverdi for neste, så hvert steg tar få runder.</p>
` },
{ key: 'lasso-sti', title: 'Lasso-stien for eksempeldataene', html: R`
<p>Med KKT-betingelsene kan hele stien $\hat\beta(\lambda)$ regnes ut. Den er <b>stykkevis lineær</b> i $\lambda$.</p>
<div class="deriv">
<p><b>Store $\lambda$:</b> alle er 0 så lenge $|x_j^T\by|\le\lambda/2$ for alle $j$, dvs. $\lambda\ge2\max_j|x_j^T\by|=26$.</p>
<p><b>$x_1$ kommer inn ved $\lambda=26$.</b> Med bare $\beta_1$ aktiv: $x_1^T(\by-x_1\beta_1)=\lambda/2\Rightarrow\beta_1=\frac{13-\lambda/2}{10}$.</p>
<p><b>Når kommer $x_2$ inn?</b> Når $|x_2^T(\by-x_1\beta_1)|=\lambda/2$: $8-6\cdot\frac{13-\lambda/2}{10}=0{,}2+0{,}3\lambda=\lambda/2\Rightarrow\lambda=1$.</p>
<p><b>$\lambda\lt1$:</b> begge aktive, $\bX^T\bX\beta=\bX^T\by-\frac\lambda2\mathbf1$ gir $\beta_1=1+0{,}25\lambda$, $\beta_2=0{,}5-0{,}5\lambda$. Ved $\lambda=0$: minste kvadrater $(1;\,0{,}5)$.</p>
</div>
<table><thead><tr><th>$\lambda$</th><th>$\ge26$</th><th>4</th><th>2</th><th>1</th><th>0,5</th><th>0</th></tr></thead><tbody>
<tr><td>$\hat\beta_1$</td><td>0</td><td>1,10</td><td>1,20</td><td>1,25</td><td>1,125</td><td>1,00</td></tr>
<tr><td>$\hat\beta_2$</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0,25</td><td>0,50</td></tr>
<tr><td>Antall $\ne0$</td><td>0</td><td>1</td><td>1</td><td>1</td><td>2</td><td>2</td></tr></tbody></table>
<p><b>Overraskelse:</b> $\hat\beta_1$ er 1,25 ved $\lambda=1$, <i>større</i> enn minste kvadraters 1,00. Når $x_2$ er ute, tar $x_1$ på seg effekten til begge (de er korrelert 0,95). Lasso-stien er ikke monoton for hver koeffisient når kovariatene er korrelerte.</p>
<p><b>Frihetsgrader for lasso:</b> et forventningsrett estimat er antall koeffisienter som ikke er 0 (Zou, Hastie og Tibshirani 2007). Det kan brukes i $C_p$/AIC/GCV på samme måte som $\mathrm{df}(\lambda)$ for ridge.</p>
<p><b>Lasso eller ridge her?</b> Lasso med $\lambda\in[1,26)$ gir modellen «bare $x_1$». Ridge beholder begge med koeffisienter nær 0,9 og 0,5. Hvilken som predikerer best, avgjøres med CV – men vær oppmerksom på at med fem observasjoner er ethvert slikt valg svært usikkert.</p>
` },
{ key: 'lambda-cv', title: R`Velge $\lambda$ med 10-fold CV og én-SE-regelen (simulert eksempel)`, html: R`
<p>Simulerte data: $N=100$, $p=10$ standardnormale kovariater der $x_2$ er korrelert 0,7 med $x_1$, og $y=2x_1+x_2-1{,}5x_3+\varepsilon$ med $\sigma=2$. Kovariatene ble standardisert innenfor hver treningsfold. Feil er gjennomsnittlig kvadrert feil i valideringsfolden, og SE $=\mathrm{sd}(\mathrm{CV}_1,\dots,\mathrm{CV}_{10})/\sqrt{10}$.</p>
<h4>Ridge</h4>
<table><thead><tr><th>$\lambda$</th><th>0</th><th>1</th><th><b>5</b></th><th>20</th><th>50</th><th>100</th><th>300</th></tr></thead><tbody>
<tr><td>CV</td><td>4,27</td><td>4,25</td><td><b>4,23</b></td><td>4,46</td><td>5,28</td><td>6,73</td><td>10,54</td></tr>
<tr><td>SE</td><td>0,53</td><td>0,53</td><td>0,52</td><td>0,53</td><td>0,63</td><td>0,82</td><td>1,27</td></tr></tbody></table>
<h4>Lasso</h4>
<table><thead><tr><th>$\lambda$</th><th>1</th><th>10</th><th><b>30</b></th><th>60</th><th>100</th><th>150</th><th>250</th></tr></thead><tbody>
<tr><td>CV</td><td>4,25</td><td>4,17</td><td><b>4,03</b></td><td>4,15</td><td>4,57</td><td>5,43</td><td>8,17</td></tr>
<tr><td>SE</td><td>0,53</td><td>0,49</td><td>0,48</td><td>0,52</td><td>0,59</td><td>0,72</td><td>1,09</td></tr>
<tr><td>Antall $\ne0$</td><td>10</td><td>9</td><td>7</td><td>4</td><td>3</td><td>3</td><td>3</td></tr></tbody></table>
<div class="deriv">
<p><b>Én-SE-regelen, lasso:</b> minimum er $\mathrm{CV}=4{,}03$ ved $\lambda=30$ med $\mathrm{SE}=0{,}48$. Terskel: $4{,}03+0{,}48=4{,}51$. Største $\lambda$ med CV under terskelen: $\lambda=60$ (4,15). $\lambda=100$ gir 4,57 og er akkurat over.</p>
<p><b>Resultat:</b> $\lambda_{\min}=30$ gir 7 variabler, $\lambda_{1\text{SE}}=60$ gir 4 (de tre sanne pluss én støyvariabel med liten koeffisient). For ridge gir regelen $\lambda_{1\text{SE}}=20$ (terskel $4{,}23+0{,}52=4{,}76$).</p>
</div>
<p><b>Hvorfor én-SE-regelen?</b> CV-kurven er flat rundt minimum, og forskjellene der er mindre enn usikkerheten i estimatet. Da velger vi den enkleste (mest regulariserte) modellen som ikke er påviselig dårligere. Det gir ofte bedre tolkbarhet og færre falske variabler.</p>
<p><b>Lærdom fra tallene:</b> lasso vinner litt her fordi den sanne modellen er sparsom (3 av 10). Hadde alle ti hatt små effekter, ville ridge typisk vunnet. Begge slår minste kvadrater ($\lambda=0$) bare litt, fordi $N=100$ er stort relativt til $p=10$. Gevinsten ved regularisering er størst når $p$ er stor relativt til $N$.</p>
` },
{ key: 'pcr-utledning', title: 'PCR: utledning fra egenverdier og SVD', html: R`
<p>Prinsipalkomponentregresjon (PCR) er en tredje måte å regularisere på. I stedet for å straffe koeffisientene velger vi bort <b>retninger</b> i kovariatrommet med lite variasjon. Innstillingsparameteren er antall komponenter $M$.</p>
<div class="deriv">
<p><b>Steg 1 – første prinsipalkomponentretning.</b> Med sentrert $\bX$ søker vi enhetsvektoren $v$ som gir størst empirisk varians for $z=\bX v$: maksimer $\|\bX v\|^2=v^T\bX^T\bX v$ gitt $v^Tv=1$. Lagrange: $\mathcal L=v^T\bX^T\bX v-\mu(v^Tv-1)$, $\partial\mathcal L/\partial v=2\bX^T\bX v-2\mu v=0$, altså $\bX^T\bX v=\mu v$. Målfunksjonen blir $v^T\bX^T\bX v=\mu$, så maksimum er <b>største egenverdi</b> $d_1^2$ med egenvektor $v_1$.</p>
<p><b>Steg 2 – de neste.</b> $v_2$ maksimerer det samme under tilleggskravet $v_2\perp v_1$, og gir neste egenvektor, osv. Prinsipalkomponentene er $z_m=\bX v_m$, med $\|z_m\|^2=d_m^2$.</p>
<p><b>Steg 3 – komponentene er ortogonale.</b> $z_m^Tz_k=v_m^T\bX^T\bX v_k=d_k^2v_m^Tv_k=0$ for $m\ne k$. Derfor kan regresjonen på $z_1,\dots,z_M$ gjøres <b>én komponent om gangen</b>:</p>
$$\hat\theta_m=\frac{z_m^T\by}{z_m^Tz_m}=\frac{v_m^T\bX^T\by}{d_m^2}.$$
<p><b>Steg 4 – tilbake til $\beta$.</b> $\hat\by^{\text{pcr}}=\sum_{m=1}^M\hat\theta_mz_m=\bX\sum_{m=1}^M\hat\theta_mv_m$, altså</p>
$$\hat\beta^{\text{pcr}}(M)=\sum_{m=1}^M\hat\theta_m\,v_m=\sum_{m=1}^M\frac{v_mv_m^T}{d_m^2}\bX^T\by.$$
<p><b>Steg 5 – sammenheng med minste kvadrater.</b> $(\bX^T\bX)^{-1}=\sum_{m=1}^p\frac{v_mv_m^T}{d_m^2}$ (spektraldekomponering). PCR med $M=p$ er derfor minste kvadrater; med $M\lt p$ kutter vi leddene med minst $d_m^2$ – nettopp de som gir størst varians, fordi $\Var\hat\theta_m=\sigma^2/d_m^2$.</p>
</div>
<h4>PCR og ridge med samme språk</h4>
<p>Med SVD $\bX=\mathbf U\mathbf D\mathbf V^T$ er tilpasningene</p>
$$\hat\by^{\text{ls}}=\sum_{m=1}^pu_m\,u_m^T\by,\qquad\hat\by^{\text{ridge}}=\sum_{m=1}^pu_m\frac{d_m^2}{d_m^2+\lambda}u_m^T\by,\qquad\hat\by^{\text{pcr}}=\sum_{m=1}^pu_m\,I(m\le M)\,u_m^T\by.$$
<ul>
<li>Ridge krymper hver retning <b>glatt</b> med faktor $d_m^2/(d_m^2+\lambda)$; PCR bruker faktor 1 for de $M$ første og 0 for resten (<b>hard</b> krymping).</li>
<li>Begge rammer først retningene med liten $d_m^2$. Ridge er derfor en «glatt versjon» av PCR.</li>
<li>PCR er en projeksjon: $\bS=\sum_{m\le M}u_mu_m^T$ er idempotent, og $\mathrm{df}=\tr\bS=M$ (et heltall).</li>
<li><b>Svakhet:</b> retningene velges uten å se på $y$. En retning med liten varians i $\bX$ kan likevel være den som forklarer $y$ – da kaster PCR den bort. (PLS bruker $y$ når retningene lages.)</li>
<li><b>Standardiser</b> kovariatene først, ellers dominerer variabler med stor skala de første komponentene.</li>
</ul>
` },
{ key: 'pcr-regnet', title: 'PCR regnet ut steg for steg på eksempeldataene', html: R`
<p>Samme fem observasjoner som for ridge og lasso: $\bX^T\bX=\begin{pmatrix}10&6\\6&4\end{pmatrix}$, $\bX^T\by=\begin{pmatrix}13\\8\end{pmatrix}$.</p>
<div class="deriv">
<p><b>Steg 1 – egenverdier.</b> $\det(\bX^T\bX-\mu\bI)=(10-\mu)(4-\mu)-36=\mu^2-14\mu+4=0$, så $\mu=7\pm\sqrt{45}$: $d_1^2=13{,}708$ og $d_2^2=0{,}292$. Andel forklart varians: $13{,}708/14=97{,}9\,\%$ og $2{,}1\,\%$.</p>
<p><b>Steg 2 – egenvektorer.</b> Fra første rad: $(10-d_1^2)a+6b=0$, så $v_1\propto(6,\;d_1^2-10)=(6;\;3{,}708)$. Normert: $v_1=(0{,}851;\;0{,}526)$. $v_2$ står vinkelrett: $v_2=(0{,}526;\;-0{,}851)$. Første komponent er «begge opp sammen», andre er «$x_1$ opp, $x_2$ ned».</p>
<p><b>Steg 3 – komponentskårer.</b> $z_1=\bX v_1$: f.eks. for observasjon 1: $0{,}851\cdot(-2)+0{,}526\cdot(-1)=-2{,}227$. Hele vektoren: $z_1=(-2{,}227;\,-1{,}376;\,0;\,1{,}376;\,2{,}227)$ og $z_2=(-0{,}201;\,0{,}325;\,0;\,-0{,}325;\,0{,}201)$. Kontroll: $\|z_1\|^2=13{,}708=d_1^2$ og $z_1^Tz_2=0$.</p>
<p><b>Steg 4 – regresjon på komponentene.</b> $v_1^T\bX^T\by=0{,}851\cdot13+0{,}526\cdot8=15{,}264$, så $\hat\theta_1=15{,}264/13{,}708=1{,}114$. Tilsvarende $v_2^T\bX^T\by=0{,}029$ og $\hat\theta_2=0{,}029/0{,}292=0{,}100$.</p>
<p><b>Steg 5 – koeffisienter.</b> $M=1$: $\hat\beta^{\text{pcr}}=\hat\theta_1v_1=1{,}114\cdot(0{,}851;\,0{,}526)=(0{,}947;\;0{,}585)$. $M=2$: legg til $\hat\theta_2v_2=(0{,}053;\,-0{,}085)$ og få $(1{,}000;\;0{,}500)$ = minste kvadrater. ✓</p>
<p><b>Steg 6 – tilpasning og RSS for $M=1$.</b> $\hat\by=\hat\theta_1z_1=(-2{,}480;\,-1{,}533;\,0;\,1{,}533;\,2{,}480)$. Residualer $(-0{,}520;\,0{,}533;\,0;\,0{,}467;\,-0{,}480)$, $\mathrm{RSS}=1{,}003$ – nesten like lavt som minste kvadraters 1,000, men med én frihetsgrad i stedet for to.</p>
</div>
<p><b>Hvorfor så lite tap?</b> Nesten all informasjon om $y$ ligger langs $z_1$ ($v_1^T\bX^T\by=15{,}26$ mot $0{,}03$ langs $z_2$). Den andre komponenten bidrar med en ustabil koeffisient ($\Var\hat\theta_2=\sigma^2/0{,}292=3{,}4\sigma^2$, mot $\sigma^2/13{,}7=0{,}07\sigma^2$ for $\hat\theta_1$) og nesten ingen forklaring.</p>
` },
{ key: 'pcr-velg', title: 'Velge $M$ i PCR, og sammenligning med ridge og lasso på samme data', html: R`
<p>PCR er en projeksjon, så LOOCV-snarveien gjelder med $h_{ii}=\sum_{m\le M}z_{im}^2/d_m^2$, og $\mathrm{df}=M$.</p>
<div class="deriv">
<p><b>$M=1$:</b> $h_{ii}=z_{i1}^2/13{,}708=(0{,}362;\;0{,}138;\;0;\;0{,}138;\;0{,}362)$. LOO-residualer $e_i/(1-h_{ii})$: $-0{,}520/0{,}638=-0{,}815$, $0{,}533/0{,}862=0{,}618$, $0$, $0{,}467/0{,}862=0{,}542$, $-0{,}480/0{,}638=-0{,}752$. Kvadrert og midlet: $\mathrm{LOOCV}=0{,}381$.</p>
<p><b>GCV:</b> $\frac{1{,}003/5}{(1-1/5)^2}=0{,}313$. <b>$C_p$:</b> $\frac{1{,}003}5+2\cdot\frac15\cdot0{,}5=0{,}401$.</p>
</div>
<table><thead><tr><th>Modell</th><th>df</th><th>RSS</th><th>LOOCV</th><th>GCV</th><th>$C_p$</th></tr></thead><tbody>
<tr><td>PCR $M=0$ (bare $\bar y$)</td><td>0</td><td>18,000</td><td>3,600</td><td>3,600</td><td>3,600</td></tr>
<tr><td><b>PCR $M=1$</b></td><td>1</td><td>1,003</td><td><b>0,381</b></td><td><b>0,313</b></td><td><b>0,401</b></td></tr>
<tr><td>PCR $M=2$ = minste kvadrater</td><td>2</td><td>1,000</td><td>0,800</td><td>0,556</td><td>0,600</td></tr>
<tr><td>Ridge $\lambda=1$ (beste i rutenettet)</td><td>1,158</td><td>1,080</td><td>0,449</td><td>0,366</td><td>0,448</td></tr>
<tr><td>Ridge $\lambda=2$</td><td>1,000</td><td>1,278</td><td>0,485</td><td>0,399</td><td>0,456</td></tr>
<tr><td>Lasso $\lambda\in[1,26)$: bare $x_1$, f.eks. $\lambda=2$</td><td>1</td><td>1,200</td><td colspan="3">se under</td></tr></tbody></table>
<p><b>Tolkning:</b> på disse dataene vinner PCR med én komponent. Med samme df som ridge ved $\lambda=2$ (df = 1) har PCR lavere RSS (1,003 mot 1,278): PCR beholder den sterke retningen <i>helt</i> uten å krympe den, mens ridge også krymper $z_1$ litt (faktor 0,87). Det er gunstig her fordi signalet ligger nesten bare langs $z_1$. Hadde $y$ avhengt av $z_2$, ville PCR med $M=1$ vært katastrofal, mens ridge hadde beholdt litt av den.</p>
<p><b>Lasso her:</b> modellen «bare $x_1$» med $\lambda=2$ har $\hat\beta=(1{,}2;\,0)$ og RSS 1,2. LOOCV for lasso krever egentlig at lasso tilpasses på nytt i hver fold, fordi lasso ikke er en lineær glatter (snarveien gjelder ikke). Bruk derfor $K$-fold CV for lasso.</p>
<pre># PCR i R (pakken pls)
library(pls)
fit &lt;- pcr(y ~ x1 + x2, data = d, scale = TRUE, validation = "LOO")
summary(fit)                         # CV-feil og % forklart varians per M
validationplot(fit, val.type = "MSEP")
coef(fit, ncomp = 1)                 # beta for M = 1 (på original skala)
# kontroll for hånd (sentrerte, ikke-skalerte data):
e &lt;- eigen(crossprod(X)); v1 &lt;- e$vectors[, 1]
theta1 &lt;- sum(v1 * crossprod(X, y)) / e$values[1]; theta1 * v1</pre>
<p class="small faint">Med <code>scale = TRUE</code> standardiserer pls kovariatene først, så tallene blir litt annerledes enn i håndregningen (som brukte de sentrerte, men ikke standardiserte kovariatene). Fortegnet på egenvektorene er vilkårlig; $\hat\beta$ blir det samme.</p>
` },
{ key: 'sammenligning', title: 'Delmengde, ridge, lasso og PCR som modellvalg – sammenligning', html: R`
<table><thead><tr><th></th><th>Beste delmengde / forlengs</th><th>Ridge</th><th>Lasso</th><th>PCR</th></tr></thead><tbody>
<tr><td>Innstillingsparameter</td><td>Antall variabler $k$ (heltall)</td><td>$\lambda\ge0$ (kontinuerlig)</td><td>$\lambda\ge0$ (kontinuerlig)</td><td>Antall komponenter $M$</td></tr>
<tr><td>Kompleksitet / df</td><td>$k+1$</td><td>$\sum_jd_j^2/(d_j^2+\lambda)$</td><td>ca. antall $\ne0$</td><td>$M$</td></tr>
<tr><td>Variabelseleksjon</td><td>Ja</td><td>Nei</td><td>Ja</td><td>Nei (alle variabler inngår i komponentene)</td></tr>
<tr><td>Stabilitet</td><td>Ustabil (diskrete hopp)</td><td>Stabil</td><td>Mellom</td><td>Stabil, men hopper mellom heltall $M$</td></tr>
<tr><td>Korrelerte kovariater</td><td>Velger vilkårlig én</td><td>Fordeler effekten</td><td>Velger ofte én</td><td>Slår dem sammen i én komponent</td></tr>
<tr><td>Regning</td><td>$2^p$ modeller (forlengs: $\approx p^2/2$)</td><td>Lukket formel</td><td>Koordinatvis nedstigning</td><td>Egenverdier/SVD + regresjon per komponent</td></tr>
<tr><td>Valg</td><td>$C_p$/AIC/BIC/CV</td><td>CV/GCV/$C_p$ med df</td><td>CV (+ én-SE)</td><td>CV/GCV/$C_p$ med df $=M$</td></tr>
<tr><td>Best når</td><td>Få sterke effekter, lite $p$</td><td>Mange små effekter, kollinearitet</td><td>Sparsom sann modell</td><td>Signalet ligger i retningene med stor varians i $\bX$</td></tr></tbody></table>
<p><b>Eksamensformulering:</b> «Ridge, lasso og PCR erstatter det diskrete valget av variabler med en straffeparameter ($\lambda$) eller et antall komponenter ($M$). Den velges med kryssvalidering fordi treningsfeilen alltid er minst for den største modellen ($\lambda=0$ eller $M=p$). Lasso gir i tillegg en sparsom modell fordi L1-straffen har et knekkpunkt i 0.»</p>
` },
{ key: 'glmnet', title: R`I R: glmnet, standardisering og skalaen på $\lambda$`, html: R`
<pre>library(glmnet)
x &lt;- model.matrix(y ~ ., data = d)[, -1]; y &lt;- d$y
set.seed(1)
cv.l &lt;- cv.glmnet(x, y, alpha = 1, nfolds = 10)   # lasso
cv.r &lt;- cv.glmnet(x, y, alpha = 0, nfolds = 10)   # ridge
plot(cv.l)                                         # CV-kurve med SE-stolper
cv.l$lambda.min; cv.l$lambda.1se
coef(cv.l, s = "lambda.1se")                       # sparsom modell
plot(glmnet(x, y, alpha = 1), xvar = "lambda")      # lasso-stien</pre>
<ul>
<li><b>Skalaen på $\lambda$:</b> glmnet minimerer $\frac1{2N}\mathrm{RSS}+\lambda\big[\frac{1-\alpha}2\|\beta\|_2^2+\alpha\|\beta\|_1\big]$. Ganger vi med $2N$, ser vi at glmnets $\lambda$ for lasso svarer til $\lambda_{\text{her}}=2N\lambda_{\text{glmnet}}$ (med $\mathrm{RSS}+\lambda\sum|\beta_j|$), og for ridge til $\lambda_{\text{her}}=N\lambda_{\text{glmnet}}$.</li>
<li><b>Standardisering:</b> <code>standardize = TRUE</code> er standard. Straffen virker da på koeffisientene for standardiserte kovariater, men <code>coef()</code> rapporterer dem på original skala.</li>
<li><b>Kontroll mot håndregning:</b> glmnet skalerer i tillegg $y$ internt for ridge, så tallene kan avvike fra formelen $(\bX^T\bX+\lambda\bI)^{-1}\bX^T\by$ med en faktor. Vil du sjekke en håndregning, regn formelen direkte: <code>solve(crossprod(X) + lam * diag(p), crossprod(X, y))</code>.</li>
<li><b>Folder:</b> <code>cv.glmnet</code> deler tilfeldig. Sett <code>set.seed</code> eller angi <code>foldid</code> for å sammenligne ridge og lasso på de samme foldene.</li>
</ul>
` },
{ key: 'eksamen-rl', title: R`Eksamensøving: ridge, lasso og valg av $\lambda$ fra oppgitte matriser`, html: R`
<p><b>Oppgave.</b> Sentrerte data med $N=20$ og to standardiserte kovariater gir $\bX^T\bX=\begin{pmatrix}20&10\\10&20\end{pmatrix}$ og $\bX^T\by=\begin{pmatrix}30\\0\end{pmatrix}$.</p>
<ol type="a"><li>Finn minste kvadraters estimat.</li><li>Finn ridge-estimatet og $\mathrm{df}(\lambda)$ for $\lambda=10$.</li><li>Lasso med $\mathrm{RSS}+\lambda\sum|\beta_j|$: for hvilke $\lambda$ er begge koeffisientene 0? Finn løsningen for $\lambda=20$.</li><li>Forklar hvordan du ville valgt $\lambda$, og hvorfor ikke ved å minimere RSS.</li><li>Finn PCR-estimatet med $M=1$ komponent. Sammenlign med (a) og kommenter.</li></ol>
<details><summary>Løsning</summary>
<p>(a) $\det=400-100=300$, $(\bX^T\bX)^{-1}=\frac1{300}\begin{pmatrix}20&-10\\-10&20\end{pmatrix}$, $\hat\beta^{\text{ls}}=\frac1{300}(600;\,-300)=(2;\,-1)$. Merk: $x_2$ har ingen marginal sammenheng med $y$ ($x_2^T\by=0$), men får koeffisient $-1$ fordi den korrigerer for $x_1$.</p>
<p>(b) $\bX^T\bX+10\bI=\begin{pmatrix}30&10\\10&30\end{pmatrix}$, $\det=800$. $\hat\beta=\frac1{800}\begin{pmatrix}30&-10\\-10&30\end{pmatrix}\begin{pmatrix}30\\0\end{pmatrix}=(1{,}125;\,-0{,}375)$. Egenverdier til $\bX^T\bX$: $30$ og $10$ (egenvektorer $(1,1)/\sqrt2$ og $(1,-1)/\sqrt2$). $\mathrm{df}(10)=\frac{30}{40}+\frac{10}{20}=1{,}25$.</p>
<p>(c) Alle er 0 når $\lambda\ge2\max_j|x_j^T\by|=60$. For $\lambda=20$ (terskel 10): prøv bare $\beta_1$ aktiv: $\beta_1=\frac{30-10}{20}=1$. Sjekk $\beta_2$: $|x_2^T(\by-x_1\beta_1)|=|0-10\cdot1|=10\le10$ ✓ – akkurat på grensen, så $\hat\beta=(1;\,0)$. (For $\lambda\lt20$ blir også $\beta_2$ aktiv med negativt fortegn.)</p>
<p>(d) Kryssvalidering (f.eks. 10-fold) over et rutenett av $\lambda$, eventuelt med én-SE-regelen, eller GCV/$C_p$ med $\mathrm{df}(\lambda)$ for ridge. RSS er alltid minst for $\lambda=0$ fordi minste kvadrater per definisjon minimerer RSS, så den måler ikke overtilpasning.</p>
<p>(e) Egenverdier 30 og 10 med $v_1=(1,1)/\sqrt2$. $\hat\theta_1=\frac{v_1^T\bX^T\by}{d_1^2}=\frac{30/\sqrt2}{30}=\frac1{\sqrt2}$, så $\hat\beta^{\text{pcr}}=\hat\theta_1v_1=(0{,}5;\;0{,}5)$. PCR gir $x_2$ <i>positiv</i> koeffisient, mens minste kvadrater gir $-1$: effekten av $x_2$ i minste kvadrater ligger i den andre retningen $(1,-1)/\sqrt2$, som PCR med $M=1$ kaster. Her har den kastede retningen faktisk signal ($v_2^T\bX^T\by=30/\sqrt2$, like mye som $v_1$), så PCR med $M=1$ er et dårlig valg. Kryssvalidering ville avslørt det. Ridge med $\lambda=10$ beholdt halvparten av den retningen.</p>
</details>
` },
{ key: '6', title: 'Bootstrap og 0.632 – hva estimerer hva?', html: R`
<p>Bootstrap etterligner «nye datasett fra populasjonen» ved å trekke $N$ observasjoner med tilbakelegging fra dataene vi har.</p>
<ol>
<li><b>Naiv bootstrap-feil:</b> tren på bootstrap-utvalget, test på <i>alle</i> originaldata. Ca. 63 % av testpunktene var med i treningen ⇒ for optimistisk.</li>
<li><b>Leave-one-out bootstrap $\widehat{\mathrm{Err}}^{(1)}$:</b> test hver observasjon bare med modellene der den <i>ikke</i> var med. Ærlig, men hver modell er trent på bare ca. $0{,}632N$ distinkte punkter ⇒ for pessimistisk når læringskurven fortsatt stiger.</li>
<li><b>0.632-estimatet:</b> $0{,}368\,\overline{\mathrm{err}}+0{,}632\,\widehat{\mathrm{Err}}^{(1)}$. Vektene kommer fra at avstanden (i «data») mellom testpunkt og treningssett er omtrent $0{,}632$ av det den er for en virkelig ny observasjon.</li>
</ol>
<p><b>Når feiler 0.632?</b> Når $\overline{\mathrm{err}}\approx0$ uten at modellen er god – f.eks. 1-NN eller svært dype trær. Da trekkes estimatet kraftig ned. Hvis du skal velge $k$ i $k$-NN og små $k$ er kandidater, gir 0.632 systematisk for lave feil for små $k$ og velger dem (eksamen 2024 1c).</p>
<pre>library(boot)  # eller håndlaget:
B &lt;- 200; n &lt;- nrow(d); err1 &lt;- matrix(NA, n, B)
for (b in 1:B) { idx &lt;- sample(n, replace = TRUE); oob &lt;- setdiff(1:n, idx)
  fit &lt;- lm(y ~ x, data = d[idx, ])
  err1[oob, b] &lt;- (d$y[oob] - predict(fit, d[oob, ]))^2 }
Err1 &lt;- mean(rowMeans(err1, na.rm = TRUE))
errbar &lt;- mean(residuals(lm(y ~ x, data = d))^2)
Err632 &lt;- 0.368 * errbar + 0.632 * Err1</pre>
` },
{ key: '7', title: 'Oppskrift: hvordan svare på modellvalgsspørsmål på eksamen', html: R`
<ol>
<li><b>Hva skal estimeres?</b> Si eksplisitt om du velger modell (sammenligning) eller vurderer den valgte (absolutt feilnivå).</li>
<li><b>Hvorfor ikke treningsfeil?</b> Én setning: den avtar med kompleksitet og fanger ikke overtilpasning.</li>
<li><b>Kriteriet:</b> skriv formelen (AIC/BIC/CV), forklar hvert ledd i ord, og sett inn tall hvis de er gitt.</li>
<li><b>Konklusjon:</b> «Lavest verdi er best; BIC velger X fordi …». Kommenter hvis kriteriene er uenige.</li>
<li><b>Regularisering:</b> for ridge/lasso er modellvalget å velge $\lambda$. Si at det gjøres med CV (eller GCV/$C_p$ med $\mathrm{df}(\lambda)$), og at $\lambda=0$ alltid gir lavest treningsfeil.</li>
<li><b>Forbehold:</b> CV er tilfeldig og dyr; AIC/BIC krever likelihood og parameter-telling; testsett brukes bare én gang.</li>
</ol>
<p>Løsningsforslagene fra 2025 og 2026 gir full uttelling for kortfattede, presise forklaringer – ikke lange essays.</p>
` }
]};
})();
