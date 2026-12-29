/* Utvidede forklaringer, modul 3 (id m03): modellvalg, ridge, lasso, PCR. Talleksemplene er kontrollert i Python. */
(function () {
const R = String.raw; const X = window.STK.ext;

X('m03', '0', {
  notes: [
    [R`Kovarians $\Cov(X,Y)$`, R`$\E\big[(X-\E X)(Y-\E Y)\big]=\E(XY)-\E X\,\E Y$. Positiv når store $X$ ofte kommer sammen med store $Y$. $\Cov(X,X)=\Var X$.`],
    [R`Likelihood og log-likelihood`, R`Likelihooden er sannsynligheten (tettheten) for dataene vi faktisk observerte, sett som funksjon av parametrene. Vi tar logaritmen fordi produktet over observasjoner da blir en sum.`]],
  pre: R`Hele modul 3 handler om å måle hvor godt en modell vil gjøre det på <i>nye</i> data, og om å gjøre modeller enklere når de er for fleksible. Kovarians trengs fordi treningsfeilen er for optimistisk akkurat så mye som $\hat y_i$ «henger sammen med» $y_i$. Log-likelihood trengs fordi AIC og BIC er definert ut fra den.`,
  ex: [
    { lvl: 1, t: 'Kovarians fra en tabell', q: R`<p>$(X,Y)$ er $(0,0)$ med sannsynlighet 0,4, $(1,1)$ med 0,4 og $(1,0)$ med 0,2. Finn $\Cov(X,Y)$.</p>`,
      sol: R`<p>$\E X=0{,}4+0{,}2=0{,}6$, $\E Y=0{,}4$, $\E(XY)=1\cdot1\cdot0{,}4=0{,}4$.</p><p>$\Cov=0{,}4-0{,}6\cdot0{,}4=0{,}16\gt0$: når $X=1$ er det mer sannsynlig at $Y=1$.</p>` },
    { lvl: 2, t: 'Log-likelihood for normalfordelte data', q: R`<p>To observasjoner $y=(1,3)$ fra $N(\mu,1)$. Regn ut log-likelihooden i $\mu=2$.</p>`,
      sol: R`<p>$\ell(\mu)=\sum_i\log\phi(y_i;\mu,1)=-\frac n2\log(2\pi)-\frac12\sum(y_i-\mu)^2$.</p><p>Med $\mu=2$: $\sum(y_i-2)^2=1+1=2$, så $\ell=-\log(2\pi)-1=-1{,}838-1=-2{,}838$.</p><p>For normalfordelt støy er $-2\ell$ altså RSS/$\sigma^2$ pluss en konstant – derfor blir AIC og $C_p$ det samme i lineær regresjon.</p>` }]
});

X('m03', '1', {
  pre: R`Når vi tilpasser en modell, «drar» vi prediksjonene mot de observerte verdiene – også mot støyen i dem. Da ser modellen bedre ut på dataene den ble laget fra enn på nye. Jo mer fleksibel modellen er, jo mer drar den, og jo mer lyver treningsfeilen.`,
  ex: [
    { lvl: 1, t: 'Den enkleste modellen av alle', q: R`<p>Modellen er bare gjennomsnittet. Data $y=(1,3,5)$. Regn ut treningsfeilen og LOOCV-feilen.</p>`,
      sol: R`<p><b>Trening:</b> $\bar y=3$, feil $\frac{4+0+4}3=2{,}67$.</p><p><b>LOOCV:</b> uten 1: snitt 4, feil $9$. Uten 3: snitt 3, feil $0$. Uten 5: snitt 2, feil $9$. Snitt $6$.</p><p>Testfeilen er over dobbelt så stor. For gjennomsnittet er forholdet nøyaktig $\big(\frac N{N-1}\big)^2=2{,}25$: $2{,}67\cdot2{,}25=6$. Selv en modell med én parameter er optimistisk på egne data.</p>` }]
});

X('m03', 'hva-estimeres', {
  notes: [
    [R`$\mathrm{Err}_{\mathcal T}$`, R`Testfeilen for <i>akkurat</i> modellen vi har tilpasset på vårt treningssett $\mathcal T$.`],
    [R`$\mathrm{Err}$`, R`Gjennomsnittet av $\mathrm{Err}_{\mathcal T}$ over alle tenkte treningssett av samme størrelse – en egenskap ved metoden.`],
    [R`$\mathrm{Err_{in}}$`, R`Feil når nye $y$ trekkes i de samme $x$-ene som i treningsdataene. Det er denne optimisme-formlene handler om.`]],
  pre: R`«Testfeil» kan bety tre litt ulike ting. Det vi helst vil vite, er hvor godt <i>vår</i> modell gjør det. Det de fleste metodene faktisk estimerer, er hvor godt <i>metoden</i> gjør det i snitt. Forskjellen er viktig når man tolker resultater: kryssvalidering sier noe om oppskriften, ikke garantert om den ene modellen du endte med.`
});

X('m03', '2', {
  pre: R`Optimismen er nøyaktig hvor mye modellen «lærer» av hvert enkelt punkt: om $y_i$ var litt større, hvor mye større ville $\hat y_i$ blitt? For lineær regresjon summerer dette seg til antall parametre ganger støynivået. Flere parametre = mer optimisme.`,
  ex: [
    { lvl: 2, t: 'Optimisme for polynomer av ulik grad', q: R`<p>$N=30$, $\sigma^2=2$. Hva er forventet optimisme $\frac{2d\sigma^2}N$ for en rett linje ($d=2$) og et femtegradspolynom ($d=6$)?</p>`,
      sol: R`<p>Linje: $\frac{2\cdot2\cdot2}{30}=0{,}267$. Femtegrad: $\frac{2\cdot6\cdot2}{30}=0{,}8$.</p><p>Har femtegradspolynomet treningsfeil 0,5 lavere enn linjen, er det likevel forventet å være dårligere på nye data, fordi optimismen øker med 0,53.</p>` }]
});

X('m03', '3', {
  notes: [
    [R`$C_p$`, R`Treningsfeil + $2\frac dN\hat\sigma^2$: et estimat av $\mathrm{Err_{in}}$.`],
    [R`AIC og BIC`, R`$-2\ell+2d$ og $-2\ell+(\log N)d$. BIC straffer hver parameter med $\log N$ i stedet for 2, og velger derfor mindre modeller når $N\gt7$.`]],
  pre: R`Alle disse kriteriene har samme form: «hvor godt passer modellen» + «straff for hvor stor den er». De skiller seg bare i hvor hard straffen er. BIC er strengest og foretrekker enkle modeller; AIC og $C_p$ prøver å treffe prediksjonsfeilen.`,
  ex: [
    { lvl: 3, t: 'AIC og BIC kan velge forskjellig', q: R`<p>$N=100$, $\hat\sigma^2=1$. Modell A: treningsfeil 1,10 med $d=3$. Modell B: 1,02 med $d=8$. Sammenlign med $C_p=\overline{\mathrm{err}}+2\frac dN\hat\sigma^2$ og den tilsvarende BIC-formen $\overline{\mathrm{err}}+(\log N)\frac dN\hat\sigma^2$.</p>`,
      sol: R`<p><b>$C_p$:</b> A: $1{,}10+0{,}06=1{,}16$. B: $1{,}02+0{,}16=1{,}18$. A vinner så vidt.</p><p><b>BIC:</b> $\log100=4{,}61$. A: $1{,}10+0{,}138=1{,}238$. B: $1{,}02+0{,}368=1{,}388$. A vinner klart.</p><p>Med litt lavere treningsfeil for B (for eksempel 0,99) ville $C_p$ valgt B mens BIC fortsatt valgte A.</p>` }]
});

X('m03', '4', {
  pre: R`Kryssvalidering lager «nye data» av de gamle: vi holder av en del, tilpasser på resten, og måler på delen vi holdt av. Så bytter vi, slik at alle observasjoner får være testdata én gang. Gjennomsnittet av feilene er et ærlig estimat av testfeilen.`,
  ex: [
    { lvl: 2, t: '3-fold kryssvalidering for gjennomsnittet', q: R`<p>Data $y=(2,4,6,8,10,12)$. Fold 1 = observasjon 1 og 4, fold 2 = 2 og 5, fold 3 = 3 og 6. Modellen er gjennomsnittet. Regn ut CV-feilen.</p>`,
      sol: R`<p><b>Fold 1</b> (test 2 og 8): trening $(4,6,10,12)$, snitt 8. Feil $(2-8)^2=36$ og $0$.</p><p><b>Fold 2</b> (test 4 og 10): trening $(2,6,8,12)$, snitt 7. Feil $9$ og $9$.</p><p><b>Fold 3</b> (test 6 og 12): trening $(2,4,8,10)$, snitt 6. Feil $0$ og $36$.</p><p><b>CV</b> $=\frac{36+0+9+9+0+36}6=15$, mot treningsfeil $\frac{25+9+1+1+9+25}6=11{,}67$.</p>` }]
});

X('m03', 'kfold', {
  pre: R`Regelen er enkel, men lett å bryte: <i>alt</i> som bruker $y$ – også å velge variabler – må gjøres på nytt inne i hver fold. Ellers har valideringsdataene allerede «hjulpet til» med å bygge modellen, og CV-feilen blir for lav.`,
  ex: [
    { lvl: 3, t: 'Den feile måten med tall', q: R`<p>$N=50$, $p=5000$ kovariater som alle er ren støy, og $y$ er tilfeldige klasser (50/50). Du velger de 100 kovariatene som korrelerer mest med $y$, og kjører så 5-fold CV med 1-NN på disse. Hva forventer du å se, og hva er den sanne feilraten?</p>`,
      sol: R`<p><b>Sann feilrate:</b> 50 %, fordi kovariatene ikke har noen informasjon.</p><p><b>CV-feilen</b> blir likevel langt lavere (ESL rapporterer rundt 3 %), fordi de 100 kovariatene er valgt nettopp fordi de tilfeldigvis henger sammen med $y$ – også i valideringsfoldene.</p><p><b>Riktig:</b> gjør utvelgelsen av de 100 inne i hver fold, med bare treningsdelen. Da blir CV-feilen omtrent 50 %.</p>` }]
});

X('m03', '6', {
  notes: [[R`Bootstrap-utvalg`, R`$N$ trekninger <i>med tilbakelegging</i> fra dataene. Noen observasjoner kommer med flere ganger, omtrent en tredjedel ikke i det hele tatt.`]],
  pre: R`Bootstrap later som om dataene er hele populasjonen, og trekker nye «datasett» fra dem. Hvor mye et estimat varierer mellom bootstrap-utvalgene, er et estimat av hvor mye det ville variert mellom ekte nye datasett.`,
  ex: [
    { lvl: 2, t: 'Bootstrap for hånd med to observasjoner', q: R`<p>Data $(1,3)$. Skriv opp alle fire bootstrap-utvalg (med rekkefølge), regn ut snittet i hvert, og finn bootstrap-standardfeilen til gjennomsnittet.</p>`,
      sol: R`<p>Utvalgene $(1,1),(1,3),(3,1),(3,3)$ har snitt $1,2,2,3$, hvert med sannsynlighet $\frac14$.</p><p>Snittet av snittene er 2; variansen er $\frac{1+0+0+1}4=0{,}5$, og SE $=\sqrt{0{,}5}=0{,}71$.</p><p><b>Kontroll:</b> med varians målt med nevner $N$, $\hat\sigma^2=1$, gir formelen $\hat\sigma^2/N=0{,}5$. Bootstrap gjenskaper formelen – men virker også for estimatorer uten formel.</p>` }]
});

X('m03', '5', {
  pre: R`Et estimat som er litt skjevt, men mye mer stabilt, kan totalt sett bomme mindre. Det er hele ideen bak ridge, lasso og PCR: vi aksepterer litt bias for å få ned variansen.`,
  ex: [
    { lvl: 2, t: 'Hvor mye skal vi krympe?', q: R`<p>Estimer $\theta$ med $c\bar X$, der $\Var\bar X=V$. Vis at MSE minimeres av $c^*=\frac{\theta^2}{\theta^2+V}$, og regn ut for $\theta=2$, $V=1$.</p>`,
      sol: R`<p>$\mathrm{MSE}(c)=(c-1)^2\theta^2+c^2V$. Deriver: $2(c-1)\theta^2+2cV=0\Rightarrow c^*=\frac{\theta^2}{\theta^2+V}$.</p><p>$\theta=2$, $V=1$: $c^*=0{,}8$ og MSE $=0{,}16+0{,}64=0{,}8\lt1$.</p><p>Jo mer støy ($V$ stor) i forhold til signalet ($\theta^2$), jo mer lønner det seg å krympe. Problemet i praksis er at vi ikke kjenner $\theta$ – derfor velges straffen med kryssvalidering.</p>` }]
});

X('m03', 'rl-oversikt', {
  notes: [
    [R`$\lVert\beta\rVert_2^2$ og $\lVert\beta\rVert_1$`, R`$\sum_j\beta_j^2$ (ridge-straffen) og $\sum_j|\beta_j|$ (lasso-straffen).`],
    [R`$\lambda$ (tuning-parameter)`, R`Hvor hardt vi straffer store koeffisienter. $\lambda=0$ gir minste kvadrater; $\lambda\to\infty$ gir alle koeffisienter null.`]],
  pre: R`Ridge og lasso er minste kvadrater med en «strafferegning» for store koeffisienter. Ridge krymper alle jevnt mot null og beholder alle variablene. Lasso krymper også, men setter mange koeffisienter eksakt til null – den velger variabler. $\lambda$ er knotten mellom en full modell og ingen modell.`
});

X('m03', 'm4-0', {
  notes: [
    [R`Egenverdi og egenvektor`, R`$A\mathbf v=d\mathbf v$: matrisen strekker vektoren $\mathbf v$ med faktoren $d$ uten å endre retning.`],
    [R`Ortogonal matrise`, R`Kolonnene står vinkelrett på hverandre og har lengde 1, så $V^TV=\bI$. Den roterer uten å strekke.`],
    [R`SVD`, R`$\bX=UDV^T$: enhver matrise kan skrives som rotasjon · strekking · rotasjon. Kolonnene i $V$ er retningene i $x$-rommet, $D$ er hvor mye dataene varierer langs dem.`]],
  pre: R`Egenverdier og SVD er måten å finne de «naturlige aksene» i dataene på: retningene der punktene sprer seg mest og minst. Ridge krymper mest langs retningene med lite spredning, og PCR kaster dem. Uten disse aksene er det vanskelig å se hva metodene gjør.`,
  ex: [
    { lvl: 1, t: 'Egenverdier og egenvektorer', q: R`<p>Finn egenverdiene og egenvektorene til $A=\begin{pmatrix}3&1\\1&3\end{pmatrix}$, og kontroller.</p>`,
      sol: R`<p>$(3-d)^2-1=0\Rightarrow d=4$ eller $d=2$.</p><p>$d=4$: $(3-4)v_1+v_2=0\Rightarrow v=(1,1)/\sqrt2$. $d=2$: $v=(1,-1)/\sqrt2$.</p><p><b>Kontroll:</b> $A(1,1)^T=(4,4)^T=4\cdot(1,1)^T$ ✓. Egenvektorene står vinkelrett på hverandre, som de alltid gjør for symmetriske matriser.</p>` }]
});

X('m03', 'm4-3', { pre: R`Straffen skal handle om hvor sterkt $y$ avhenger av kovariatene, ikke om hvilket nivå $y$ ligger på. Sentrerer vi dataene, blir skjæringsleddet bare $\bar y$ og kan skilles helt fra resten. Standardisering sørger for at alle kovariatene straffes på samme skala.` });

X('m03', 'ridge-regnet', {
  notes: [[R`$(\bX^T\bX+\lambda\bI)^{-1}$`, R`Ridge legger $\lambda$ til diagonalen før inverteringen. Det gjør matrisen inverterbar også når kovariatene er sterkt korrelerte eller $p\gt N$.`]],
  pre: R`Regningen er den samme som for minste kvadrater; den eneste forskjellen er at vi legger $\lambda$ til diagonalen i $\bX^T\bX$. Det virker som å legge til litt «falske data» som drar koeffisientene mot null.`
});

X('m03', 'm4-1', { pre: R`Når to kovariater er sterkt korrelerte, er det vanskelig for minste kvadrater å avgjøre hvem av dem som skal ha æren. Koeffisientene kan bli store med motsatt fortegn. Ridge deler æren mer jevnt og gjør estimatene stabile.` });
X('m03', 'm4-2', { pre: R`Ridge virker forskjellig i ulike retninger: langs retningen der dataene varierer mye, endrer den nesten ingenting; langs retningen der dataene varierer lite (og minste kvadrater er usikkert), krymper den mye.` });
X('m03', 'ridge-df', { pre: R`Antall parametre er ikke lenger et heltall: en kraftig krympet koeffisient «teller» bare litt. Effektive frihetsgrader summerer hvor mye hver retning får beholde, og ligger mellom 0 og $p$.` });
X('m03', 'ridge-velg', { pre: R`Vi trenger et estimat av testfeilen for hver $\lambda$, og velger den laveste. LOOCV, GCV og $C_p$ er tre måter å gjøre det på uten å tilpasse modellen på nytt mange ganger.` });

X('m03', 'lasso-ortogonal', {
  notes: [[R`Myk terskling $S(z,\lambda)$`, R`$\mathrm{sign}(z)(|z|-\lambda)_+$: flytt $z$ en avstand $\lambda$ mot null, og stopp i null.`]],
  pre: R`Når kovariatene er ortogonale, kan hver koeffisient behandles for seg. Ridge deler den på et tall – den blir mindre, men aldri null. Lasso trekker et fast beløp fra – er koeffisienten mindre enn beløpet, blir den null. Det er derfor lasso velger variabler.`,
  ex: [
    { lvl: 2, t: 'Ridge og lasso side om side', q: R`<p>$\bX^T\bX=\bI$ og $\hat\beta^{\text{OLS}}=(3;\ 0{,}5)$. Regn ut ridge ($\hat\beta/(1+\lambda)$) og lasso (myk terskling) med $\lambda=1$.</p>`,
      sol: R`<p><b>Ridge:</b> $(3/2;\ 0{,}5/2)=(1{,}5;\ 0{,}25)$ – begge halveres.</p><p><b>Lasso:</b> $(3-1;\ 0)=(2;\ 0)$ – den store reduseres med 1, den lille blir null.</p><p>Ridge krymper store koeffisienter mest i absolutt verdi; lasso krymper alle like mye og fjerner de små.</p>` }]
});

X('m03', 'm4-4', { pre: R`$|\beta|$ har en knekk i null, så den vanlige deriverte finnes ikke der. Subderiverten sier at i null kan «helningen» være hva som helst mellom $-1$ og $1$. Det er denne fleksibiliteten som gjør at null kan være den optimale løsningen.` });
X('m03', 'lasso-cd', { pre: R`Lasso har ingen formel når kovariatene er korrelerte. Koordinatvis nedstigning løser den likevel enkelt: hold alle koeffisientene fast unntatt én, løs for den (myk terskling), gå til neste, og gjenta til ingenting endrer seg.` });
X('m03', 'lasso-sti', { pre: R`Lasso-stien viser hvordan koeffisientene endrer seg når $\lambda$ går fra stor (alt er null) til null (minste kvadrater). Variablene kommer inn én etter én, i rekkefølgen etter hvor viktige de er.` });

X('m03', 'pcr-utledning', {
  notes: [[R`Hovedkomponent $z_m=\bX v_m$`, R`En ny variabel laget som en vektet sum av de opprinnelige, i retningen $v_m$ der dataene varierer mest (etter de forrige).`]],
  pre: R`PCR gjør to ting. Først lager den nye variabler (hovedkomponenter) som er ukorrelerte og sortert etter hvor mye de varierer. Så gjør den regresjon på bare de første $M$ av dem. Hvis $y$ avhenger mest av retningene der $\bX$ varierer mye, mister vi lite og vinner mye stabilitet.`
});

X('m03', 'm4-5', { pre: R`Med bare fire punkter kan hele PCA og PCR gjøres for hånd. Det er verdt å gjøre én gang: da ser du at hovedkomponentene bare er en rotasjon av aksene, og at PCR-koeffisientene er vanlige enkle regresjoner på de nye aksene.` });
X('m03', 'pcr-regnet', { pre: R`Fordi hovedkomponentene er ortogonale, påvirker de ikke hverandre: koeffisienten til hver komponent er den samme uansett hvor mange andre komponenter som er med. Å velge $M$ er derfor bare å bestemme hvor mange ledd vi tar med.` });
X('m03', 'pcr-velg', { pre: R`Ridge, lasso og PCR er tre måter å krympe på: glatt i alle retninger (ridge), ved å fjerne variabler (lasso) eller ved å fjerne retninger (PCR). Hvilken som vinner, avhenger av hvordan den sanne sammenhengen ser ut.` });
X('m03', 'lambda-cv', { pre: R`CV-kurven er ofte flat nær minimum, og forskjellene der er innenfor støyen. Én-SE-regelen sier: velg den enkleste modellen som ikke er påviselig dårligere enn den beste.` });
X('m03', 'sammenligning', { pre: R`Ingen metode er best overalt. Få store effekter: lasso eller delmengdeseleksjon. Mange små effekter: ridge. Sterkt korrelerte kovariater der signalet følger hovedretningene: PCR eller ridge.` });
})();
