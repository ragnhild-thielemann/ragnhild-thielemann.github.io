/* Utvidede forklaringer, modul 8 (id m09): bagging og random forests. */
(function () {
const R = String.raw; const X = window.STK.ext;

X('m09', 'bootstrap', {
  pre: R`Vi har bare ett datasett, men vil vite hvordan modellen ville sett ut på mange datasett. Bootstrap later som om dataene våre <i>er</i> populasjonen og trekker nye datasett fra den. Noen observasjoner kommer med flere ganger, andre ikke i det hele tatt – omtrent en tredjedel blir utelatt hver gang.`,
  post: R`<h3>Hvorfor nettopp $e^{-1}$?</h3>
<div class="deriv"><p>$\log\big(1-\frac1N\big)^N=N\log\big(1-\frac1N\big)$. Bruk $\log(1-u)\approx-u$ for liten $u$: $\approx N\cdot(-\frac1N)=-1$. Altså $\big(1-\frac1N\big)^N\to e^{-1}=0{,}368$.</p>
<p>Et bootstrap-utvalg inneholder derfor i snitt $0{,}632N$ <i>ulike</i> observasjoner. Det er opphavet til tallet 0,632 i bootstrap-estimatoren fra modul 3.</p></div>`
});

X('m09', 'bagging', {
  pre: R`Ett dypt tre er som én person med sterke, men ustabile meninger: litt andre data gir et helt annet tre. Spør mange slike «personer» (trær på ulike bootstrap-utvalg) og ta gjennomsnittet – de tilfeldige svingningene kansellerer hverandre, mens det de er enige om, står igjen.`,
  post: R`<h3>Hvorfor hjelper bagging lite for stabile metoder?</h3>
<p>Er metoden nesten lineær i dataene, er gjennomsnittet av tilpasningene på bootstrap-utvalg nesten det samme som tilpasningen på det opprinnelige datasettet. For lineær regresjon er $\frac1B\sum_b\hat f^{*b}\approx\hat f$, så det er ingenting å vinne. Trær er svært ikke-lineære i dataene (en liten endring kan flytte en splitt øverst i treet), og da kan gjennomsnittet bli vesentlig bedre enn hvert enkelt tre.</p>
<h3>Hvorfor kan bagging skade med 0–1-tap?</h3>
<p>Anta at en klassifikator har rett med sannsynlighet $0{,}4$ i et punkt, og at bootstrap-versjonene er nesten uavhengige. Flertallsstemmen vil da nesten alltid gi <i>feil</i> svar (se avsnittet om flertallets visdom). Gjennomsnitt hjelper bare når hver enkelt modell er bedre enn tilfeldig i det punktet.</p>`
});

X('m09', 'korrelasjon', {
  pre: R`Gjennomsnitt hjelper bare så mye som modellene er uenige. Hvis alle trærne gjør de samme feilene, hjelper det ikke å spørre flere av dem. Korrelasjonen $\rho$ måler hvor like feilene er – og $\rho\sigma^2$ er variansen som aldri forsvinner, uansett hvor mange trær vi tar med.`,
  post: R`<h3>Utledningen i detalj</h3>
<div class="deriv"><p>$\Var\big(\sum_b\hat f_b\big)=\sum_b\sum_{b'}\Cov(\hat f_b,\hat f_{b'})$. Det er $B$ diagonalledd med $\Cov(\hat f_b,\hat f_b)=\sigma^2$ og $B^2-B$ ledd utenfor diagonalen med $\rho\sigma^2$. Summen er $B\sigma^2+(B^2-B)\rho\sigma^2$.</p>
<p>Del på $B^2$: $\frac{\sigma^2}B+\rho\sigma^2-\frac{\rho\sigma^2}B=\rho\sigma^2+\frac{(1-\rho)\sigma^2}B$.</p></div>
<p><b>To spaker:</b> øk $B$ (fjerner andre ledd, gratis bortsett fra regnetid) eller reduser $\rho$ (krever å gjøre trærne mer ulike – random forests).</p>`
});

X('m09', 'random-forest', {
  pre: R`I bagging velger nesten alle trærne den samme sterke variabelen i toppen, og blir derfor like. Random forests tvinger fram mangfold: i hver splitt får treet bare velge blant noen få tilfeldige variabler. Noen ganger er den sterke variabelen ikke med, og treet må finne en annen vei. Hvert tre blir litt dårligere, men skogen blir bedre.`,
  post: R`<h3>Et tankeeksperiment</h3>
<p>Anta én veldig sterk variabel $X_1$ og ti middels sterke. Med bagging ($m=p=11$) splitter nesten alle trær på $X_1$ øverst, og trærne blir svært like ($\rho$ høy). Med $m=3$ er $X_1$ blant kandidatene i bare $3/11\approx27\,\%$ av splittene. De andre gangene brukes de middels sterke variablene, og trærne utforsker ulike deler av informasjonen. Snittet utnytter dermed flere variabler enn hvert enkelt tre gjør.</p>`
});

X('m09', 'oob', {
  pre: R`Hver observasjon er utelatt fra omtrent en tredjedel av trærne. Disse trærne har aldri sett den, så de kan brukes som en ærlig test. Gjør dette for alle observasjoner, og du har et estimat av testfeilen uten å sette av egne testdata og uten å tilpasse modellen på nytt.`
});

X('m09', 'flertall', {
  pre: R`Hvis hver velger har litt over 50 % sjanse for å stemme riktig, og velgerne er uavhengige, blir flertallet nesten alltid riktig når det er mange velgere – loven om store tall. Men under 50 % snur det: da blir flertallet nesten alltid feil.`
});

X('m09', 'analyse', {
  pre: R`Gjennomsnitt endrer ikke forventningen, bare spredningen. Skogen har derfor samme bias som ett tre, men lavere varians. Valget av $m$ er en avveiing: lav $m$ gir mindre like trær (lavere varians i snittet), men hvert tre blir svakere (høyere bias).`
});
})();
