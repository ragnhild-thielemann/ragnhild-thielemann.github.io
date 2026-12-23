/* Utvidede forklaringer, modul 6 (id m07): kjerneglatting. */
(function () {
const R = String.raw; const X = window.STK.ext;

X('m07', 'knn-til-kjerne', {
  pre: R`Alle metodene i denne modulen svarer på samme spørsmål: «hva er $y$ typisk i nærheten av $x_0$?». Forskjellen er hvordan «i nærheten» defineres. $k$-NN sier «de $k$ nærmeste, med lik vekt». En kjerne sier «alle innenfor $\lambda$, men de nærmeste teller mest».`,
  post: R`<h3>Hvorfor er $k$-NN hakkete?</h3>
<p>Flytt $x_0$ sakte mot høyre. Så lenge de samme $k$ punktene er nærmest, er $\hat f(x_0)$ konstant. I det øyeblikket et nytt punkt blir nærmere enn det fjerneste i nabolaget, byttes det ut, og gjennomsnittet hopper med $(y_{\text{ny}}-y_{\text{ut}})/k$. Kurven blir en trappefunksjon. Med en kjerne som går jevnt til null i kanten, kommer nye punkter inn med vekt nesten null og vokser gradvis – kurven blir kontinuerlig.</p>
<h3>Hva betyr $\lambda$?</h3>
<p>For Epanechnikov og tricube er $\lambda$ <b>radien</b> i vinduet: punkter lenger unna enn $\lambda$ får vekt 0. For den gaussiske kjernen er $\lambda$ standardavviket, og alle punkter får (litt) vekt. Sammenlign derfor aldri $\lambda$-verdier på tvers av kjerner direkte.</p>`
});

X('m07', 'nw', {
  pre: R`Nadaraya–Watson er et vektet gjennomsnitt der vektene kommer fra kjernen. Telleren summerer «vekt × $y$», nevneren summerer vektene slik at de til sammen blir 1. Er alle vektene like, får du vanlig gjennomsnitt; er én vekt mye større enn de andre, får du nesten den ene $y$-verdien.`,
  post: R`<h3>Hvorfor er NW et minste kvadraters problem?</h3>
<div class="deriv"><p>Minimer $Q(\theta)=\sum_iK_i(y_i-\theta)^2$ med $K_i=K_\lambda(x_0,x_i)$. Deriver: $Q'(\theta)=-2\sum_iK_i(y_i-\theta)$. Sett lik null: $\sum_iK_iy_i=\theta\sum_iK_i$, altså $\hat\theta=\frac{\sum K_iy_i}{\sum K_i}$.</p>
<p>Dette er nøkkelen til resten av modulen: bytt ut konstanten $\theta$ med en linje $\alpha+\beta x_i$, og du får lokal lineær regresjon – samme idé, bare med en rikere lokal modell.</p></div>
<h3>Ett nytt $x_0$ = én ny regresjon</h3>
<p>Kjernemetoder er «minnebaserte»: det finnes ingen parametre som oppsummerer modellen. For hvert punkt vi vil predikere i, regner vi nye vekter og et nytt gjennomsnitt. Det er billig i én dimensjon, men gjør metodene trege med store datasett og mange prediksjonspunkter.</p>`
});

X('m07', 'baandbredde', {
  pre: R`Smalt vindu: få punkter, alle med nesten samme $f(x)$ som $x_0$ – lite bias, men gjennomsnittet av få støyete tall varierer mye. Bredt vindu: mange punkter gir stabilt gjennomsnitt, men punktene langt unna har en annen sann verdi og trekker estimatet feil vei.`,
  post: R`<h3>Hvor kommer variansformelen fra?</h3>
<div class="deriv"><p>$\hat f(x_0)=\sum_il_iy_i$ der $l_i$ bare avhenger av $x$-ene (som vi betinger på). Med uavhengige $y_i$ og $\Var y_i=\sigma^2$ er
$$\Var\Big(\sum_il_iy_i\Big)=\sum_il_i^2\Var y_i=\sigma^2\sum_il_i^2.$$
Med $m$ like vekter $l_i=1/m$ får vi $\sigma^2/m$ – kjent fra gjennomsnitt. Ujevne vekter gir alltid større varians enn like vekter med samme antall punkter, fordi $\sum l_i^2\ge1/m$ når $\sum l_i=1$.</p></div>
<h3>Hvor kommer biasen fra?</h3>
<div class="deriv"><p>$\E\hat f(x_0)=\sum_il_if(x_i)$. Taylor-utvikl rundt $x_0$:
$$\E\hat f(x_0)-f(x_0)=f'(x_0)\sum_il_i(x_i-x_0)+\tfrac12f''(x_0)\sum_il_i(x_i-x_0)^2+\dots$$
For NW i det indre med symmetriske data er første sum omtrent 0, så biasen er drevet av krumningen $f''$ og av hvor spredt vinduet er – som vokser med $\lambda^2$.</p></div>
<p><b>Oppsummert:</b> bias $\sim\lambda^2$ og varians $\sim\frac1{N\lambda}$. Det optimale vinduet balanserer disse og blir mindre jo mer data vi har.</p>`,
  checks: [{ id: 'xb1', q: R`<p>Tre punkter får vekter $l=(0{,}25;\ 0{,}5;\ 0{,}25)$. Hva er $\Var\hat f(x_0)$ når $\sigma^2=2$? Sammenlign med like vekter.</p>`, ans: [{ l: 'Varians', v: 0.75 }], hint: R`$\sigma^2\sum l_i^2$.`, sol: R`<p>$2(0{,}0625+0{,}25+0{,}0625)=0{,}75$. Med like vekter: $2/3=0{,}667$. Ujevne vekter koster litt varians, men gir mindre bias fordi de nærmeste punktene teller mest.</p>` }]
});

X('m07', 'kantbias', {
  pre: R`Står du helt i venstre kant og ser bare til høyre, ser du bare punkter med større $x$. Stiger kurven, har alle disse punktene høyere $y$ enn der du står – gjennomsnittet blir for høyt. Det er ikke støy, det er en systematisk feil som ikke forsvinner med mer data.`,
  post: R`<h3>Hvorfor forsvinner ikke kantbiasen med flere data?</h3>
<p>Med flere data kan vi krympe $\lambda$, og biasen blir mindre. Men for en fast $\lambda$ er biasen ved kanten proporsjonal med $f'(x_0)\cdot$ (avstanden til tyngdepunktet av vinduet), som er $3\lambda/8$ for Epanechnikov helt i kanten. I det indre er den første-ordens biasen null, og bare $f''$-leddet (av orden $\lambda^2$) står igjen. Kantbiasen er altså av orden $\lambda$, mens indre bias er av orden $\lambda^2$ – kanten er en svakhet i selve metoden.</p>`
});

X('m07', 'lokal-lineaer', {
  pre: R`I stedet for å spørre «hva er gjennomsnittet her?», spør lokal lineær «hvilken rett linje passer best her?» og leser av linjen i $x_0$. En linje kan «vippe» og fange trenden, så den blir ikke lurt av at alle naboene ligger på én side.`,
  post: R`<h3>Normallikningene skrevet ut</h3>
<div class="deriv"><p>Sett $u_i=x_i-x_0$ og $K_i=K_\lambda(x_0,x_i)$. Minimer $\sum K_i(y_i-a-bu_i)^2$. Da er $\hat f(x_0)=\hat a$ (siden $u=0$ i $x_0$). Normallikningene:</p>
<p>$$\begin{pmatrix}\sum K_i&\sum K_iu_i\\\sum K_iu_i&\sum K_iu_i^2\end{pmatrix}\begin{pmatrix}a\\b\end{pmatrix}=\begin{pmatrix}\sum K_iy_i\\\sum K_iu_iy_i\end{pmatrix}.$$</p>
<p>Med $S_j=\sum K_iu_i^j$ gir Cramers regel
$$\hat a=\frac{S_2\sum K_iy_i-S_1\sum K_iu_iy_i}{S_0S_2-S_1^2},\qquad l_i(x_0)=K_i\,\frac{S_2-S_1u_i}{S_0S_2-S_1^2}.$$</p>
<p><b>Spesialtilfelle:</b> er vinduet symmetrisk rundt $x_0$ ($S_1=0$), blir $l_i=K_i/S_0$ – nøyaktig Nadaraya–Watson. Forskjellen viser seg bare der vinduet er skjevt, altså ved kantene og der dataene er ujevnt fordelt.</p>
<p><b>Ved kanten</b> er $S_1\gt0$ (punktene ligger til høyre), og faktoren $S_2-S_1u_i$ blir mindre for store $u_i$ – kan til og med bli negativ. Punktene lengst unna får redusert (eller negativ) vekt, og det er dette som korrigerer for trenden.</p></div>`,
  checks: [{ id: 'xl1', q: R`<p>Ved kanten er $K=(0{,}75;\ 0{,}5625)$ for $u=(0;\ 1)$. Regn ut ekvivalent vekt $l_1$ på punktet i $u=0$ med formelen $l_i=K_i\frac{S_2-S_1u_i}{S_0S_2-S_1^2}$.</p>`, ans: [{ l: R`$l_1$`, v: 1 }], hint: R`$S_0=1{,}3125$, $S_1=0{,}5625$, $S_2=0{,}5625$.`, sol: R`<p>Nevner: $1{,}3125\cdot0{,}5625-0{,}5625^2=0{,}4219$. $l_1=0{,}75\cdot\frac{0{,}5625}{0{,}4219}=1$ og $l_2=0{,}5625\cdot\frac{0{,}5625-0{,}5625}{0{,}4219}=0$. Linjen gjennom to punkter leses av i det ene av dem.</p>` }]
});

X('m07', 'lokal-poly', {
  pre: R`En rett linje kan fange en trend, men ikke en topp. Står du på toppen av en bakke, ligger alle naboene lavere, og en linje (eller et gjennomsnitt) havner under toppen. Et lokalt andregradspolynom kan bøye seg og treffe toppen – men det har flere parametre å estimere fra de samme få punktene, så det blir mer ustabilt.`
});

X('m07', 'flere-dim', {
  pre: R`I én dimensjon er «nærmeste naboer» virkelig nære. I ti dimensjoner må du gå langt i alle retninger for å finne nok punkter, og da er de ikke lenger lokale. Lokale metoder er derfor best i få dimensjoner, eller når vi gir modellen struktur (som additivitet) slik at den bare trenger å glatte i én eller to dimensjoner om gangen.`
});
})();
