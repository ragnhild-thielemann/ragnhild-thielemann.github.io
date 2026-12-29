/* Utvidede forklaringer, modul 1 (id m01): statistisk læring. Talleksemplene er kontrollert i Python. */
(function () {
const R = String.raw; const X = window.STK.ext;

X('m01', '0', {
  notes: [
    [R`Tilfeldig variabel ($X$, $Y$)`, R`Et tall vi ikke kjenner før forsøket er gjort, for eksempel høyden til en tilfeldig valgt student. Store bokstaver ($X$) står for variabelen, små bokstaver ($x$) for en bestemt verdi den kan ta.`],
    [R`$\Pr(Y=y)$`, R`Sannsynligheten for at $Y$ tar verdien $y$. Alle sannsynlighetene summerer til 1.`],
    [R`Forventning $\E Y$`, R`Det langsiktige gjennomsnittet hvis vi gjentok forsøket uendelig mange ganger: $\E Y=\sum_yy\Pr(Y=y)$. Hver mulig verdi ganges med hvor sannsynlig den er.`],
    [R`Varians $\Var Y$`, R`Gjennomsnittlig kvadrert avstand til forventningen: $\Var Y=\E\big[(Y-\E Y)^2\big]=\E Y^2-(\E Y)^2$. Stor varians betyr stor spredning. Standardavviket er $\sqrt{\Var Y}$, i samme enhet som $Y$.`],
    [R`Betinget: «$\mid$»`, R`Leses «gitt». $\Pr(Y=y\mid X=x)$ er sannsynligheten for $Y=y$ <i>blant</i> utfallene der $X=x$. Man «zoomer inn» på en undergruppe.`],
    [R`$\E(Y\mid X)$ uten «$=x$»`, R`En funksjon av $X$, og dermed selv en tilfeldig variabel: «gruppegjennomsnittet for den gruppen $X$ havnet i».`]],
  pre: R`Nesten hele faget handler om å gjette $Y$ når vi vet $X$. Forventning er «det typiske tallet», varians er «hvor mye det bommer rundt det typiske». Betinget forventning er det typiske tallet <i>i en undergruppe</i> – for eksempel gjennomsnittshøyden blant gutter. Variansdekomponeringen sier at den totale spredningen deles i to: spredning mellom gruppene (som $X$ kan forklare) og spredning innad i gruppene (som ingen prediktor basert på $X$ kan fjerne).`,
  ex: [
    { lvl: 1, t: 'Forventning og varians for en terning', q: R`<p>$Y$ er antall øyne på en vanlig terning. Finn $\E Y$ og $\Var Y$.</p>`,
      sol: R`<p><b>Forventning:</b> hver verdi har sannsynlighet $\frac16$: $\E Y=\frac{1+2+3+4+5+6}6=3{,}5$. Merk at 3,5 aldri kan komme opp – forventning er et gjennomsnitt, ikke et utfall.</p>
<p><b>$\E Y^2$:</b> $\frac{1+4+9+16+25+36}6=\frac{91}6=15{,}167$.</p><p><b>Varians:</b> $15{,}167-3{,}5^2=15{,}167-12{,}25=2{,}917$. Standardavvik $\sqrt{2{,}917}=1{,}71$: et typisk kast ligger omtrent 1,7 fra 3,5.</p>` },
    { lvl: 2, t: 'Betinget forventning og variansdekomponering i en tabell', q: R`<p>$X$ er 0 med sannsynlighet 0,4 og 1 med sannsynlighet 0,6. Gitt $X=0$ er $Y$ lik 1 eller 3 (like sannsynlig); gitt $X=1$ er $Y$ lik 4 eller 6 (like sannsynlig). Finn $\E(Y\mid X=0)$, $\E(Y\mid X=1)$, $\E Y$ og del $\Var Y$ opp i de to leddene.</p>`,
      sol: R`<p><b>Gruppegjennomsnitt:</b> $\E(Y\mid X=0)=\frac{1+3}2=2$ og $\E(Y\mid X=1)=\frac{4+6}2=5$.</p>
<p><b>Tårnegenskapen:</b> $\E Y=0{,}4\cdot2+0{,}6\cdot5=3{,}8$. Vi vekter gruppegjennomsnittene med hvor store gruppene er.</p>
<p><b>Innad i gruppene:</b> i begge gruppene ligger verdiene 1 fra snittet, så $\Var(Y\mid X=0)=\Var(Y\mid X=1)=1$ og $\E[\Var(Y\mid X)]=1$.</p>
<p><b>Mellom gruppene:</b> $\Var[\E(Y\mid X)]=0{,}4(2-3{,}8)^2+0{,}6(5-3{,}8)^2=1{,}296+0{,}864=2{,}16$.</p>
<p><b>Sum:</b> $\Var Y=1+2{,}16=3{,}16$. Kontroll direkte: $\E Y^2=0{,}4\cdot\frac{1+9}2+0{,}6\cdot\frac{16+36}2=17{,}6$ og $17{,}6-3{,}8^2=3{,}16$. ✓</p>
<p><b>Hva betyr det?</b> Uten å vite $X$ er beste gjetning 3,8 med forventet kvadratfeil 3,16. Vet vi $X$, gjetter vi 2 eller 5, og feilen faller til 1. Den siste 1-eren kan ingen metode fjerne.</p>` }]
});

X('m01', '1', {
  notes: [
    [R`$f(x)$`, R`Den sanne, ukjente sammenhengen: forventet $Y$ når $X=x$. Det er dette vi prøver å lære.`],
    [R`$\hat f(x)$ («f-hatt»)`, R`Vårt estimat av $f$, laget fra treningsdata. Hatten betyr alltid «estimert fra data».`],
    [R`$\varepsilon$ (støy)`, R`Alt som påvirker $Y$ men ikke kan forutsies fra $X$. Antas å ha forventning 0, ellers ville den systematiske delen vært en del av $f$.`],
    [R`Treningsdata`, R`De $N$ parene $(x_i,y_i)$ vi bruker til å lage $\hat f$. Testdata er nye par som ikke ble brukt.`]],
  pre: R`Når vi bommer på en ny $Y$, er det av to grunner. Den ene er at vårt estimat $\hat f$ ikke er lik sannheten $f$ – det kan vi gjøre noe med (flere data, bedre metode). Den andre er at $Y$ har tilfeldig støy som ingen kan forutsi – den er der uansett. Faget handler om å gjøre den første delen liten uten å «lære» den andre.`,
  ex: [
    { lvl: 1, t: 'Redusibel og irredusibel feil i tre punkter', q: R`<p>$f(x)=1+2x$, $\Var\varepsilon=0{,}5$ og estimatet er $\hat f(x)=1{,}2+1{,}8x$. Finn forventet kvadratfeil for en ny observasjon i $x=0$, $x=2$ og $x=5$.</p>`,
      sol: R`<p><b>Oppskrift:</b> total feil = $(f(x)-\hat f(x))^2+\Var\varepsilon$.</p>
<p>$x=0$: $f=1$, $\hat f=1{,}2$, redusibel $0{,}04$, total $0{,}54$.</p><p>$x=2$: $f=5$, $\hat f=4{,}8$, redusibel $0{,}04$, total $0{,}54$.</p><p>$x=5$: $f=11$, $\hat f=10{,}2$, redusibel $0{,}64$, total $1{,}14$.</p>
<p><b>Lærdom:</b> estimatet har feil stigningstall (1,8 mot 2), og feilen vokser jo lenger vi går fra området der linjene krysser. Irredusibel feil er lik overalt.</p>` },
    { lvl: 2, t: 'Hvorfor treningsfeilen lyver', q: R`<p>Du tilpasser en svært fleksibel modell som går gjennom alle treningspunktene. Hva er treningsfeilen, og hvorfor sier den ingenting om feilen på nye data?</p>`,
      sol: R`<p><b>Treningsfeil:</b> 0, fordi $\hat f(x_i)=y_i$ for alle $i$.</p><p><b>Men:</b> $y_i=f(x_i)+\varepsilon_i$, så modellen har «lært» støyen $\varepsilon_i$ også. En ny observasjon i samme $x_i$ har en ny, uavhengig støy, og da bommer vi med $\varepsilon_i-\varepsilon_{\text{ny}}$, som har varians $2\sigma^2$ – dobbelt så mye som en modell som kjente $f$ perfekt.</p><p>Derfor måler vi alltid modeller på data de ikke er tilpasset på (testdata eller kryssvalidering, modul 3).</p>` }]
});

X('m01', '2', {
  notes: [
    [R`$\E\big[(Y-g(X))^2\big]$`, R`Forventet kvadrert prediksjonsfeil (EPE) for en regel $g$: gjennomsnittet av $(Y-g(X))^2$ over alle mulige par $(X,Y)$.`],
    [R`«Punktvis optimering»`, R`I stedet for å finne hele funksjonen $g$ på én gang, finner vi det beste tallet $g(x)$ for hver verdi av $x$ for seg. Det går fordi feilene i ulike $x$ ikke påvirker hverandre.`],
    [R`Median`, R`Verdien som deler fordelingen i to like store halvdeler. Den minimerer forventet <i>absolutt</i> feil $\E|Y-c|$.`]],
  pre: R`Skal du gjette ett tall for en gruppe, og straffen er kvadratet av hvor mye du bommer, er gjennomsnittet det beste tallet. Kvadrering straffer store bom hardt, og gjennomsnittet «balanserer» avstandene. Med absolutt feil vinner medianen, som er mindre følsom for ekstreme verdier. Det er derfor regresjon handler om å estimere $\E(Y\mid X=x)$.`,
  ex: [
    { lvl: 2, t: 'Gjennomsnitt eller median?', q: R`<p>Gitt $X=x$ er $Y$ lik 0, 2 eller 10, hver med sannsynlighet $\frac13$. Sammenlign $c=4$ (gjennomsnittet) og $c=2$ (medianen) under kvadratisk og absolutt tap.</p>`,
      sol: R`<p><b>Kvadratisk tap:</b> $c=4$: $\frac{16+4+36}3=18{,}67$. $c=2$: $\frac{4+0+64}3=22{,}67$. Gjennomsnittet vinner.</p>
<p><b>Absolutt tap:</b> $c=4$: $\frac{4+2+6}3=4$. $c=2$: $\frac{2+0+8}3=3{,}33$. Medianen vinner.</p>
<p><b>Hvorfor?</b> Verdien 10 er langt unna. Kvadratisk tap straffer det så hardt at det lønner seg å flytte gjetningen opp mot 10; absolutt tap gjør ikke det.</p>` },
    { lvl: 3, t: 'Eksamensstil: minimal forventet feil', q: R`<p>La $X\sim\text{Unif}\{0,1\}$ og $Y\mid X=x\sim N(2x,\ 1+x)$. Hva er den beste prediktoren under kvadratisk tap, og hva er den minimale forventede kvadratfeilen?</p>`,
      sol: R`<p><b>Beste prediktor:</b> $g^*(x)=\E(Y\mid X=x)=2x$, altså 0 når $x=0$ og 2 når $x=1$.</p><p><b>Minimal feil:</b> $\E[\Var(Y\mid X)]=\frac12\cdot1+\frac12\cdot2=1{,}5$.</p><p>Merk at variansen er ulik i de to gruppene; det endrer ikke den beste prediktoren, bare hvor mye vi bommer.</p>` }]
});

X('m01', '3', {
  notes: [
    [R`$G$ og klasser`, R`Responsen er en kategori (for eksempel «syk/frisk»), skrevet $G\in\{1,\dots,K\}$. $\hat G(x)$ er klassen vi predikerer.`],
    [R`0–1-tap`, R`Tapet er 1 for feil klasse og 0 for riktig. Forventet tap blir da sannsynligheten for å ta feil.`],
    [R`Bayes-rate`, R`Feilraten til Bayes-klassifikatoren – den lavest mulige feilraten for problemet.`]],
  pre: R`Bayes-klassifikatoren gjør det åpenbare: i hvert punkt velger den klassen som er mest sannsynlig. Det er umulig å gjøre det bedre, men vi kan ikke bruke den direkte, fordi vi ikke kjenner sannsynlighetene. Alle klassifikasjonsmetoder er forsøk på å estimere dem.`,
  ex: [
    { lvl: 2, t: 'Ulike kostnader flytter terskelen', q: R`<p>I et punkt $x$ er $\Pr(G=1\mid x)=0{,}3$ (1 = syk). Å overse en syk koster 5, et falskt alarm koster 1. Hva bør vi predikere?</p>`,
      sol: R`<p><b>Forventet kostnad</b> ved å si «frisk»: $0{,}3\cdot5=1{,}5$. Ved å si «syk»: $0{,}7\cdot1=0{,}7$.</p><p>Vi sier «syk», selv om «frisk» er mest sannsynlig. Terskelen er $\frac{c_{01}}{c_{01}+c_{10}}=\frac1{1+5}=0{,}167\lt0{,}3$.</p>` }]
});

X('m01', '4', {
  notes: [
    [R`$N_k(x_0)$`, R`Nabolaget: de $k$ treningspunktene som ligger nærmest $x_0$.`],
    [R`$\hat\beta_0,\hat\beta_1$`, R`Estimert skjæringspunkt og stigningstall i minste kvadraters linje.`],
    [R`$S_{xx}$, $S_{xy}$`, R`$S_{xx}=\sum(x_i-\bar x)^2$ og $S_{xy}=\sum(x_i-\bar x)(y_i-\bar y)$. Stigningstallet er $\hat\beta_1=S_{xy}/S_{xx}$.`]],
  pre: R`Minste kvadrater sier: «sammenhengen er en rett linje overalt» og bruker alle punktene til å finne den. $k$-NN sier: «jeg antar ingenting, men ser bare på de nærmeste punktene». Den første er stabil, men feil hvis sannheten ikke er rett. Den andre er fleksibel, men ustabil og trenger mange data. Resten av faget ligger mellom disse to ytterpunktene.`,
  ex: [
    { lvl: 2, t: '$k$-NN for klassifikasjon', q: R`<p>Punktene $x=(1,2,3,5,6,8)$ har klassene $(0,0,1,1,1,0)$. Klassifiser $x_0=4{,}4$ med $k=3$ og $k=5$.</p>`,
      sol: R`<p><b>Avstander</b> fra 4,4: $x=5$: 0,6; $x=3$: 1,4; $x=6$: 1,6; $x=2$: 2,4; $x=1$: 3,4; $x=8$: 3,6.</p>
<p><b>$k=3$:</b> naboene 5, 3, 6 har klassene 1, 1, 1. Andel i klasse 1: 1 → klasse 1.</p><p><b>$k=5$:</b> naboene 5, 3, 6, 2, 1 har klassene 1, 1, 1, 0, 0. Andel $3/5=0{,}6$ → klasse 1.</p>
<p>Andelen er et estimat av $\Pr(G=1\mid x_0)$. Større $k$ gir et mer stabilt, men mindre lokalt estimat.</p>` }]
});

X('m01', '5', {
  notes: [
    [R`$[0,1]^p$ og $\R^p$`, R`Rommet av vektorer med $p$ koordinater, der hver koordinat ligger mellom 0 og 1 (henholdsvis er et vilkårlig reelt tall). $p$ er antall kovariater.`],
    [R`$\lVert x\rVert$`, R`Lengden (euklidsk norm) av vektoren: $\sqrt{x_1^2+\dots+x_p^2}$.`],
    [R`Enhetskule`, R`Alle punkter med $\lVert x\rVert\le1$.`]],
  pre: R`I én dimensjon er «nær» lett: naboene ligger rett ved siden av. Med mange dimensjoner må du gå langt i alle retninger samtidig for å finne nok punkter, og da er naboene ikke lenger like punktet du vil predikere i. Lokale metoder (som $k$-NN) mister derfor det som gjorde dem gode.`,
  ex: [
    { lvl: 2, t: 'Hvor stort må nabolaget være?', q: R`<p>$N=1000$ punkter uniformt i $[0,1]^p$. Et kubisk nabolag skal inneholde 10 punkter (1 %). Hvor lang må siden være for $p=3$ og $p=20$?</p>`,
      sol: R`<p><b>Andel = volum:</b> $e^p=0{,}01$, så $e=0{,}01^{1/p}$.</p><p>$p=3$: $e=0{,}215$ – litt over en femtedel av hver akse. $p=20$: $e=0{,}794$ – nesten 80 % av hver akse.</p><p>Med 20 kovariater er «de 10 nærmeste» spredt over nesten hele dataområdet. Det er ikke lenger et lokalt gjennomsnitt.</p>` },
    { lvl: 2, t: 'Hvor mye av kuben ligger nær randen?', q: R`<p>Hvor stor andel av $[0,1]^{20}$ ligger innenfor 0,05 fra minst én side?</p>`,
      sol: R`<p>Punktet ligger <i>ikke</i> nær randen hvis alle koordinatene er i $[0{,}05;\ 0{,}95]$: sannsynlighet $0{,}9^{20}=0{,}122$.</p><p>Andelen nær randen er $1-0{,}122=0{,}878$. Nesten 88 % av punktene er «kantpunkter», der prediksjon i praksis er ekstrapolasjon.</p>` }]
});

X('m01', '6', {
  notes: [
    [R`$y_{(\ell)}$`, R`Responsen til den $\ell$-te nærmeste naboen til $x_0$.`],
    [R`Bias`, R`Systematisk feil: hvor langt <i>gjennomsnittet</i> av estimatet (over mange tenkte treningssett) ligger fra sannheten.`],
    [R`Varians (av estimatet)`, R`Hvor mye estimatet ville variert fra treningssett til treningssett.`]],
  pre: R`Liten $k$: du bruker bare de aller nærmeste punktene. De har nesten samme $f$ som $x_0$ (lav bias), men et gjennomsnitt av få støyete tall svinger mye (høy varians). Stor $k$: mange punkter gir et stabilt gjennomsnitt (lav varians), men punktene langt unna har en annen $f$ (høy bias). Den beste $k$ balanserer de to.`,
  ex: [
    { lvl: 3, t: 'Finn beste $k$ i et konkret eksempel', q: R`<p>$f(x)=x^2$, $\sigma^2=1$, treningspunkter $x=1,2,\dots,10$, og vi predikerer i $x_0=5$. Regn ut EPE for $k=1$, $k=3$ og $k=5$ (naboene ligger symmetrisk rundt 5).</p>`,
      sol: R`<p><b>Formel:</b> $\mathrm{EPE}=\sigma^2+\big[f(5)-\frac1k\sum f(x_{(\ell)})\big]^2+\sigma^2/k$ med $f(5)=25$.</p>
<p><b>$k=1$:</b> nabo 5, snitt 25, bias 0, varians 1. EPE $=1+0+1=2$.</p>
<p><b>$k=3$:</b> naboer 4, 5, 6, snitt $\frac{16+25+36}3=25{,}67$, bias$^2=0{,}44$, varians $0{,}33$. EPE $=1{,}78$.</p>
<p><b>$k=5$:</b> naboer 3–7, snitt $\frac{9+16+25+36+49}5=27$, bias$^2=4$, varians $0{,}2$. EPE $=5{,}2$.</p>
<p><b>Konklusjon:</b> $k=3$ er best her. Krumningen i $f$ gjør at biasen vokser raskt med $k$, selv om naboene ligger symmetrisk.</p>` }]
});
})();
