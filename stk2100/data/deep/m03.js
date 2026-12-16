(function () {
const R = String.raw;
window.STK.deep.m03 = {
intro: R`Modellvalg er det temaet som oftest dukker opp på eksamen. Her får du hvert resultat bygget opp i små steg, med et lite datasett der du kan regne trenings-, CV- og LOOCV-feil for hånd og se optimismen med egne øyne.`,
sections: [
{ title: 'Forkunnskaper: kovarians, varians av differanser og log-likelihood', html: R`
<ul>
<li>$\Cov(X,Y)=\E[(X-\E X)(Y-\E Y)]=\E(XY)-\E X\E Y$. Uavhengige variabler har kovarians 0.</li>
<li>$\Var(X-Y)=\Var X+\Var Y-2\Cov(X,Y)$. <b>Denne formelen er nøkkelen til optimisme:</b> hvis $\hat y_i$ og $y_i$ er positivt korrelert, blir $y_i-\hat y_i$ mindre variabel enn den ville vært for en ny observasjon.</li>
<li>$\E(Z^2)=\Var Z+(\E Z)^2$ for enhver $Z$.</li>
<li>Log-likelihood $\ell(\theta)=\sum_i\log f(y_i;\theta)$. For normalfordelte feil er $-2\ell=N\log(2\pi\hat\sigma^2)+N$ ved $\hat\sigma^2=\mathrm{RSS}/N$, så lavere RSS gir høyere likelihood.</li>
<li>Deviance (avvik) $=-2\ell$ (opp til en konstant). Lavere er bedre tilpasning.</li>
</ul>
` },
{ title: 'Hvorfor er treningsfeilen optimistisk? Et lite eksempel', html: R`
<p>Data: $x=(1,2,3,4,5,6)$, $y=(3,1,4,1,5,9)$. To modeller: konstant (bare gjennomsnitt) og lineær.</p>
<table><thead><tr><th>Modell</th><th>Treningsfeil $\overline{\mathrm{err}}$</th><th>3-fold CV</th><th>LOOCV</th></tr></thead><tbody>
<tr><td>Konstant</td><td>7,47</td><td>12,13</td><td>10,76</td></tr>
<tr><td>Lineær</td><td>3,85</td><td>9,86</td><td>10,49</td></tr></tbody></table>
<p>Treningsfeilen sier at den lineære modellen er dobbelt så god. CV-estimatene sier at den bare er litt bedre. Og legg merke til hvor mye større alle CV-tallene er enn treningsfeilen: med seks observasjoner er optimismen stor. Utregningene står i avsnitt 5.</p>
<p><b>Intuisjon:</b> Modellen er tilpasset for å passe <i>disse</i> $y$-ene. Har en observasjon tilfeldigvis stor positiv støy, trekkes $\hat y_i$ oppover mot den, og residualen blir mindre enn den «burde». For en ny observasjon i samme $x$ er det ingen slik hjelp. Jo mer fleksibel modellen er, desto mer kan den følge støyen – og desto større optimisme.</p>
` },
{ title: 'Optimisme: utledningen steg for steg', html: R`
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
{ title: 'Fra optimisme til $C_p$, AIC og BIC – med et talleksempel', html: R`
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
{ title: 'Kryssvalidering regnet for hånd', html: R`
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
{ title: 'Bias–varians med et estimat du kan regne på', html: R`
<p>Estimer forventningen $\mu$ med $\hat\mu_c=c\bar Y$ der $0\le c\le1$, fra $n$ observasjoner med varians $\sigma^2$.</p>
<div class="deriv">
<p><b>Bias:</b> $\E\hat\mu_c-\mu=c\mu-\mu=-(1-c)\mu$. <b>Varians:</b> $c^2\sigma^2/n$. <b>MSE:</b> $(1-c)^2\mu^2+c^2\sigma^2/n$.</p>
<p><b>Optimal $c$:</b> derivert $-2(1-c)\mu^2+2c\sigma^2/n=0$ ⇒ $c^*=\dfrac{\mu^2}{\mu^2+\sigma^2/n}$.</p>
</div>
<p>Med $\mu=1$, $\sigma^2=4$, $n=10$: $\sigma^2/n=0{,}4$. Forventningsrett ($c=1$): MSE $=0{,}4$. Optimal $c^*=1/1{,}4=0{,}714$: MSE $=0{,}286^2\cdot1+0{,}714^2\cdot0{,}4=0{,}082+0{,}204=0{,}286$. Krymping kutter MSE med 29 %.</p>
<p><b>Dette er ridge i miniatyr:</b> en forventningsskjev estimator som krymper mot null kan slå den forventningsrette. Problemet er at $c^*$ avhenger av ukjente $\mu$ og $\sigma^2$ – derfor velges krympingen med kryssvalidering i praksis.</p>
` },
{ title: 'Bootstrap og 0.632 – hva estimerer hva?', html: R`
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
{ title: 'Oppskrift: hvordan svare på modellvalgsspørsmål på eksamen', html: R`
<ol>
<li><b>Hva skal estimeres?</b> Si eksplisitt om du velger modell (sammenligning) eller vurderer den valgte (absolutt feilnivå).</li>
<li><b>Hvorfor ikke treningsfeil?</b> Én setning: den avtar med kompleksitet og fanger ikke overtilpasning.</li>
<li><b>Kriteriet:</b> skriv formelen (AIC/BIC/CV), forklar hvert ledd i ord, og sett inn tall hvis de er gitt.</li>
<li><b>Konklusjon:</b> «Lavest verdi er best; BIC velger X fordi …». Kommenter hvis kriteriene er uenige.</li>
<li><b>Forbehold:</b> CV er tilfeldig og dyr; AIC/BIC krever likelihood og parameter-telling; testsett brukes bare én gang.</li>
</ol>
<p>Løsningsforslagene fra 2025 og 2026 gir full uttelling for kortfattede, presise forklaringer – ikke lange essays.</p>
` }
]};
})();
