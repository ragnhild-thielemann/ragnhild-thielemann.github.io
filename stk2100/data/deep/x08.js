/* Utvidede forklaringer, modul 7 (id m08): additive modeller og trær. */
(function () {
const R = String.raw; const X = window.STK.ext;

X('m08', 'gam-modell', {
  pre: R`En additiv modell er som lineær regresjon, men hver variabel får sin egen kurve i stedet for en rett linje. Du kan fortsatt si «når alder øker, endres $y$ slik – uansett hva de andre variablene er». Det du gir opp, er samspill: modellen kan ikke si at effekten av alder er annerledes for menn og kvinner, med mindre du legger det inn selv.`,
  post: R`<h3>Hvorfor unngår additivitet dimensjonsforbannelsen?</h3>
<p>En fullt fleksibel $f(X_1,\dots,X_p)$ må estimeres lokalt i et $p$-dimensjonalt rom, og nabolagene blir tomme (modul 1). En additiv modell estimerer $p$ funksjoner av <i>én</i> variabel hver. Hver av dem kan bruke alle $N$ observasjonene sortert langs sin akse, så den effektive datamengden per funksjon er stor. Prisen er bias hvis sann $f$ har sterke samspill.</p>
<h3>Hvordan leser du et GAM-plott?</h3>
<p>Plottet av $\hat f_j(x_j)$ viser bidraget til (log-odds av) responsen, sentrert rundt null. En kurve som stiger fra $-0{,}5$ til $0{,}5$ betyr at $X_j$ fra laveste til høyeste verdi flytter prediksjonen med omtrent 1 enhet, alt annet likt. Konfidensbåndene (to standardfeil) viser hvor sikker formen er; brede bånd ved endene skyldes få data der.</p>`
});

X('m08', 'backfitting', {
  pre: R`Backfitting er «én om gangen, om og om igjen». Lat som du kjenner alle funksjonene unntatt én. Trekk de kjente fra $y$; det som er igjen, er (omtrent) bare den ukjente funksjonen pluss støy. Glatt det. Gå til neste variabel og gjør det samme. Etter noen runder slutter funksjonene å endre seg.`,
  post: R`<h3>Hvorfor konvergerer backfitting?</h3>
<p>For lineære glattere $\mathcal S_j$ er backfitting det samme som Gauss–Seidel-metoden for å løse et lineært likningssystem (ESL 9.1.1). Hvert steg minimerer kriteriet over én funksjon med de andre holdt fast, så kriteriet kan aldri øke. Med glattere som krymper (som glattende splines) konvergerer metoden mot den unike løsningen.</p>
<h3>Hvorfor tar det flere runder når variablene er korrelerte?</h3>
<p>Med ukorrelerte variabler har partielle residualer etter første runde ingen informasjon om $X_1$ igjen, så $\hat f_1$ blir riktig med en gang. Når $X_1$ og $X_2$ er korrelerte, «stjeler» $\hat f_1$ i første runde litt av effekten som egentlig tilhører $X_2$. Når $\hat f_2$ så tilpasses, tar den bare det som er igjen, og $\hat f_1$ må justeres ned i neste runde. Jo sterkere korrelasjon, jo flere runder – samme fenomen som gjør koordinatvis nedstigning treg med korrelerte kovariater.</p>`
});

X('m08', 'gam-logit', {
  pre: R`For binær respons modellerer vi log-oddsen additivt. Algoritmen bytter mellom to ting du allerede kjenner: Newton–Raphson fra logistisk regresjon (som lager en «arbeidsrespons» og vekter), og backfitting (som tilpasser en additiv modell til arbeidsresponsen med disse vektene).`
});

X('m08', 'tre-ide', {
  pre: R`Et tre stiller ja/nei-spørsmål: «er $X_3\le5$?», så «er $X_1\gt2$?», og så videre. Hvert svar sender observasjonen videre ned i treet, og i bunnen (bladet) predikerer vi gjennomsnittet av treningsdataene som havnet der. Det er som et flytskjema laget automatisk fra data.`,
  post: R`<h3>Hvorfor grådig?</h3>
<p>Antall mulige trær vokser eksplosivt med dybden. Grådig splitting velger den beste splitten <i>nå</i> uten å se fremover. Det kan bomme: en splitt som er dårlig alene, kan åpne for en veldig god splitt neste gang (som i et «XOR»-mønster). Løsningen er å vokse et stort tre og beskjære etterpå, i stedet for å stoppe tidlig.</p>
<h3>Hvorfor fanger trær samspill automatisk?</h3>
<p>Etter en splitt på $X_1$ vokser hver gren videre for seg. Hvis venstre gren deretter splitter på $X_2$ og høyre ikke gjør det, har effekten av $X_2$ blitt avhengig av $X_1$ – det er et samspill, uten at vi ba om det.</p>`
});

X('m08', 'tre-regnet', {
  pre: R`For hver mulig splitt deler vi dataene i to, regner ut gjennomsnittet i hver del og summerer kvadratavvikene. Den splitten som gir lavest sum vinner. Det er alt – resten er bare å gjøre dette for alle variabler og alle splittpunkter.`,
  post: R`<h3>Raskere utregning</h3>
<div class="deriv"><p>RSS i en del med $n$ punkter er $\sum y_i^2-n\bar y^2$. Total $\sum y_i^2$ er den samme for alle splitter, så å minimere RSS er det samme som å <b>maksimere</b> $n_L\bar y_L^2+n_R\bar y_R^2$.</p>
<p>I eksemplet: $s=3{,}5$ gir $3\cdot1{,}5^2+3\cdot6{,}5^2=6{,}75+126{,}75=133{,}5$; $s=2{,}5$ gir $2\cdot1{,}5^2+4\cdot5{,}25^2=4{,}5+110{,}25=114{,}75$. Største verdi vinner: $s=3{,}5$.</p>
<p>Sorterer vi $x$ først, kan vi oppdatere summene med ett punkt om gangen. Da koster det å sjekke alle $N-1$ splitter for én variabel bare $O(N)$ etter sorteringen.</p></div>`
});

X('m08', 'urenhet', {
  pre: R`En node er «ren» hvis alle observasjonene der har samme klasse. Urenhetsmålene sier hvor blandet en node er: 0 for en ren node, størst når klassene er like vanlige. En god splitt lager barn som er renere enn foreldrenoden.`,
  post: R`<h3>Hvordan ser målene ut for to klasser?</h3>
<p>Med andel $p$ i klasse 1: feilrate $\min(p,1-p)$, Gini $2p(1-p)$, entropi $-p\log p-(1-p)\log(1-p)$. Alle er 0 i $p=0$ og $p=1$ og størst i $p=\frac12$. Feilraten er en «spiss» trekant; Gini og entropi er glatte, buede kurver.</p>
<p><b>Hvorfor betyr krumningen noe?</b> Fordi urenheten i barna vektes med andelene, er urenheten etter en splitt et vektet gjennomsnitt. For en strengt konkav kurve (Gini, entropi) er gjennomsnittet av urenhetene <i>alltid</i> mindre enn urenheten i snittet, så enhver splitt som endrer andelene, gir en gevinst. For feilraten, som er lineær på hver side av $\frac12$, gir mange splitter null gevinst – selv nyttige splitter som lager en ren node.</p>`
});

X('m08', 'beskjaering', {
  pre: R`Et stort tre har lav treningsfeil, men overtilpasser. Kostnad–kompleksitet setter en pris $\alpha$ per blad. Et blad (eller en gren) beholdes bare hvis det reduserer feilen med mer enn prisen det koster. Høy pris gir små trær.`,
  post: R`<h3>Hvordan finner vi sekvensen av trær? (svakeste ledd)</h3>
<div class="deriv"><p>For en indre node $t$ med undertre $T_t$: å fjerne grenen og gjøre $t$ til et blad øker feilen med $R(t)-R(T_t)$ og fjerner $|T_t|-1$ blader. Beskjæringen lønner seg når
$$\alpha\gt g(t)=\frac{R(t)-R(T_t)}{|T_t|-1}.$$
Vi beskjærer noden med <b>minst</b> $g(t)$ først – det «svakeste leddet» – og gjentar. Overgangsverdiene $\alpha_1\lt\alpha_2\lt\dots$ gir en endelig, nøstet sekvens av trær.</p></div>
<h3>Hvordan velges $\alpha$ med kryssvalidering?</h3>
<p>For hver fold: vokse et stort tre på resten, lag beskjæringssekvensen og mål feilen på folden for hver $\alpha$. Snitt over foldene gir CV-kurven. Velg $\alpha$ (gjerne med én-SE-regelen) og beskjær treet tilpasset på alle data med denne $\alpha$.</p>`
});
})();
