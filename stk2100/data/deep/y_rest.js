/* Begreper, notasjon og flere gjennomregnede eksempler for modul 5–11 (id m06–m12).
   Intuisjon i ord ligger allerede i x06–x12. Talleksemplene er kontrollert i Python. */
(function () {
const R = String.raw; const X = window.STK.ext;

/* ---------- Modul 5: splines ---------- */
X('m06', 'basis', {
  notes: [
    [R`Basisfunksjon $h_m(x)$`, R`En fast, kjent funksjon av $x$ som brukes som en ny kolonne i regresjonen, for eksempel $x^2$ eller $(x-3)_+$.`],
    [R`Knute $\xi$`, R`Et punkt på $x$-aksen der den stykkevise funksjonen kan endre form.`],
    [R`$(u)_+$`, R`«Positiv del»: $u$ hvis $u\gt0$, ellers 0. $(x-\xi)_+$ er null til venstre for knuten og stiger lineært til høyre.`]],
  ex: [{ lvl: 1, t: 'Stykkevis konstant regresjon', q: R`<p>Data $x=(1,2,3,4)$, $y=(2,4,7,9)$, med én knute i 2,5 og basisen $I(x\lt2{,}5)$, $I(x\ge2{,}5)$. Hva blir tilpasningen?</p>`,
    sol: R`<p>Med indikatorer for to intervaller er minste kvadrater bare gjennomsnittet i hvert intervall: $\frac{2+4}2=3$ til venstre og $\frac{7+9}2=8$ til høyre.</p><p>Modellen er en trappefunksjon med et hopp i 2,5. Splines lager det samme, men krever at stykkene henger sammen og er glatte.</p>` }]
});
X('m06', 'glattende', { notes: [[R`$\lambda$ (glattingsparameter)`, R`Vekten på krumningsstraffen. Liten $\lambda$: kurven følger dataene. Stor $\lambda$: kurven nærmer seg en rett linje.`], [R`$\int f''(t)^2dt$`, R`Samlet kvadrert krumning over hele aksen; null for rette linjer.`]] });
X('m06', 'glatter', {
  notes: [[R`Glattematrise $\mathbf S_\lambda$`, R`Matrisen som gir de tilpassede verdiene fra dataene: $\hat{\mathbf f}=\mathbf S_\lambda\by$. Rad $i$ er vektene punkt $i$ får fra alle $y$-ene.`], [R`Spor $\tr(A)$`, R`Summen av diagonalelementene. For en glatter er den de effektive frihetsgradene.`]],
  ex: [{ lvl: 1, t: 'To ytterpunkter for frihetsgrader', q: R`<p>Hva er $\tr(\mathbf S)$ når glatteren a) gir hvert punkt sin egen verdi ($\hat f_i=y_i$), og b) gir alle punktene gjennomsnittet $\bar y$?</p>`,
    sol: R`<p>a) $\mathbf S=\bI$, sporet er $N$: én parameter per punkt (interpolasjon, $\lambda=0$).</p><p>b) Alle elementene er $\frac1N$, så diagonalen summerer til $N\cdot\frac1N=1$: én parameter (et gjennomsnitt).</p><p>En glattende spline ligger mellom 2 (rett linje) og $N$.</p>` }]
});
X('m06', 'velge', { notes: [[R`LOOCV`, R`Leave-one-out kryssvalidering: utelat ett punkt om gangen, prediker det, og ta snittet av de kvadrerte feilene.`], [R`GCV`, R`Generalisert kryssvalidering: LOOCV-formelen med alle $S_{ii}$ erstattet av gjennomsnittet $\tr(\mathbf S)/N$.`]] });

/* ---------- Modul 6: kjerneglatting ---------- */
X('m07', 'nw', {
  notes: [[R`Kjerne $K_\lambda(x_0,x)$`, R`En vektfunksjon som er stor når $x$ er nær $x_0$ og avtar med avstanden. $\lambda$ bestemmer hvor raskt.`], [R`Vektet gjennomsnitt`, R`$\frac{\sum w_iy_i}{\sum w_i}$: hver $y_i$ teller i forhold til vekten sin.`]],
  ex: [{ lvl: 2, t: 'Nadaraya–Watson med gaussisk kjerne', q: R`<p>Punktene $x=(-1,0,2)$ med $y=(1,2,5)$. Bruk gaussisk kjerne med $\lambda=1$ og finn $\hat f(0)$.</p>`,
    sol: R`<p><b>Vekter</b> $\phi(x_i-0)$: $\phi(-1)=0{,}242$, $\phi(0)=0{,}399$, $\phi(2)=0{,}054$. Normalisert: $(0{,}348;\ 0{,}574;\ 0{,}078)$.</p><p>$\hat f(0)=0{,}348\cdot1+0{,}574\cdot2+0{,}078\cdot5=1{,}885$.</p><p>Punktet i $x=2$ er langt unna og teller lite, selv om den gaussiske kjernen aldri gir vekt eksakt null.</p>` }]
});
X('m07', 'baandbredde', { notes: [[R`Båndbredde $\lambda$`, R`Vindusbredden. For Epanechnikov og tricube er punkter lenger unna enn $\lambda$ helt utelatt.`], [R`$\sum l_i^2$`, R`Variansfaktoren: $\Var\hat f(x_0)=\sigma^2\sum l_i^2$ når $\hat f=\sum l_iy_i$.`]] });
X('m07', 'lokal-lineaer', { notes: [[R`Vektet minste kvadrater`, R`Minimer $\sum w_i(y_i-\alpha-\beta x_i)^2$: vanlig regresjon der hvert punkt teller med vekten $w_i$. Løsning $(\mathbf B^T\mathbf W\mathbf B)^{-1}\mathbf B^T\mathbf W\by$.`], [R`Ekvivalent kjerne $l_i(x_0)$`, R`De endelige vektene $y_i$ får i $\hat f(x_0)$, etter at den lokale linjen er tilpasset.`]] });

/* ---------- Modul 7: GAM og trær ---------- */
X('m08', 'gam-modell', { notes: [[R`Additiv`, R`Effektene legges sammen: $f_1(X_1)+f_2(X_2)$. Ingen ledd avhenger av to variabler samtidig.`], [R`Partiell residual`, R`$y_i$ minus alle de andre funksjonene: det som er igjen å forklare for én bestemt $f_j$.`]] });
X('m08', 'tre-ide', {
  notes: [[R`Node, gren og blad`, R`Treet starter i roten. Hver indre node stiller et ja/nei-spørsmål («er $X_j\le s$?») og sender observasjonen til venstre eller høyre gren. Bladene (terminalnodene) gir prediksjonen.`], [R`Rekursiv binær splitting`, R`Del i to, og del hver del i to igjen, og så videre.`]],
  ex: [{ lvl: 1, t: 'Prediker med et tre', q: R`<p>Treet: hvis $x_1\lt3$: (hvis $x_2\lt1$: predikér 5, ellers 8); ellers predikér 12. Hva predikeres for $(2,2)$, $(2;\ 0{,}5)$ og $(4,0)$?</p>`,
    sol: R`<p>$(2,2)$: $x_1\lt3$ ja, $x_2\lt1$ nei → 8. $(2;\ 0{,}5)$: ja, ja → 5. $(4,0)$: $x_1\lt3$ nei → 12.</p><p>Merk samspillet: $x_2$ spiller bare en rolle når $x_1\lt3$.</p>` }]
});
X('m08', 'urenhet', { ex: [{ lvl: 2, t: 'Entropi for en jevn og en skjev node', q: R`<p>Regn ut entropien $-\sum_k\hat p_k\log\hat p_k$ (naturlig log) for andeler $(0{,}5;\ 0{,}5)$ og $(0{,}9;\ 0{,}1)$.</p>`,
  sol: R`<p>$(0{,}5;\ 0{,}5)$: $-2\cdot0{,}5\log0{,}5=\log2=0{,}693$ – størst mulig for to klasser.</p><p>$(0{,}9;\ 0{,}1)$: $-(0{,}9\log0{,}9+0{,}1\log0{,}1)=0{,}095+0{,}230=0{,}325$.</p><p>Jo renere node, jo lavere entropi; en helt ren node har 0.</p>` }] });
X('m08', 'beskjaering', { notes: [[R`$|T|$`, R`Antall blader i treet $T$.`], [R`$C_\alpha(T)$`, R`Feil i treet pluss $\alpha$ per blad: $\sum_m N_mQ_m+\alpha|T|$.`]] });

/* ---------- Modul 8: bagging og random forests ---------- */
X('m09', 'bagging', {
  notes: [[R`Bagging`, R`Bootstrap aggregation: tilpass samme metode på mange bootstrap-utvalg og ta gjennomsnittet (eller flertallsstemme).`], [R`Ustabil metode`, R`En metode der små endringer i dataene gir store endringer i modellen, som dype trær.`]],
  ex: [{ lvl: 1, t: 'Bagget prediksjon for hånd', q: R`<p>Tre bootstrap-trær predikerer $2{,}1$, $2{,}9$ og $2{,}4$ i et punkt (regresjon), og i et annet punkt klassene A, B, A (klassifikasjon). Hva blir de baggede prediksjonene?</p>`,
    sol: R`<p>Regresjon: snittet $\frac{2{,}1+2{,}9+2{,}4}3=2{,}467$. Klassifikasjon: flertallsstemme gir A.</p><p>Gir trærne sannsynligheter i stedet for klasser, er det ofte bedre å ta snittet av sannsynlighetene og så velge den største.</p>` }]
});
X('m09', 'random-forest', { notes: [[R`$m$ (mtry)`, R`Antall variabler som trekkes tilfeldig og vurderes i hver splitt.`], [R`$n_{\min}$`, R`Minste antall observasjoner i en node før vi slutter å dele. Små verdier gir dype trær.`]] });
X('m09', 'oob', { notes: [[R`Out-of-bag (OOB)`, R`Observasjonene som ikke kom med i et bestemt bootstrap-utvalg. Treet har aldri sett dem, så de er ærlige testdata for det treet.`]] });

/* ---------- Modul 9: boosting ---------- */
X('m10', 'adaboost', {
  notes: [[R`Svak klassifikator`, R`En enkel regel som bare er litt bedre enn myntkast, for eksempel en stump (et tre med én splitt).`], [R`Vekter $w_i$`, R`Hvor mye hver observasjon teller når neste klassifikator tilpasses.`], [R`$\mathrm{sign}(\cdot)$`, R`$+1$ hvis argumentet er positivt, $-1$ hvis negativt.`]],
  ex: [{ lvl: 1, t: 'Stemmevekter for ulike feilrater', q: R`<p>Regn ut $\alpha=\log\frac{1-\mathrm{err}}{\mathrm{err}}$ for feilratene 0,1, 0,3 og 0,45.</p>`,
    sol: R`<p>0,1: $\log9=2{,}20$. 0,3: $\log2{,}33=0{,}85$. 0,45: $\log1{,}22=0{,}20$.</p><p>En klassifikator med 10 % feil får over ti ganger så stor stemme som en med 45 %.</p>` }]
});
X('m10', 'boosting-traer', { notes: [[R`$J$ (trestørrelse)`, R`Antall blader i hvert tre. Styrer hvor mange variabler som kan virke sammen.`], [R`$M$`, R`Antall trær (iterasjoner).`], [R`$\nu$ (krymping, læringsrate)`, R`Hvor stor del av hvert nye tre som legges til.`]] });

/* ---------- Modul 10: nevrale nett ---------- */
X('m11', 'modell', { notes: [[R`Skjult enhet (nevron)`, R`$Z_m=\sigma(\alpha_{0m}+\alpha_m^TX)$: en vektet sum av innputtene sendt gjennom en aktiveringsfunksjon.`], [R`Vekter og bias`, R`$\alpha_m$ og $\beta_k$ er vekter; $\alpha_{0m}$ og $\beta_{0k}$ er konstantledd (kalt bias i nevrale nett – ikke det samme som statistisk bias).`], [R`Aktiveringsfunksjon`, R`Den ikke-lineære funksjonen $\sigma$, oftest sigmoiden.`]] });
X('m11', 'backprop', {
  notes: [[R`Kjerneregelen`, R`Hvis $L$ avhenger av $f$, som avhenger av $w$, er $\frac{\partial L}{\partial w}=\frac{\partial L}{\partial f}\cdot\frac{\partial f}{\partial w}$. Backpropagation bruker regelen lag for lag, bakfra.`], [R`Gradientnedstigning`, R`Oppdater hver vekt litt i retningen som minsker tapet: $w\leftarrow w-\gamma\,\partial L/\partial w$.`]],
  ex: [{ lvl: 2, t: 'Gradient for ett enkelt nevron', q: R`<p>$f=\sigma(wx)$, tap $L=(y-f)^2$. Med $w=0{,}5$, $x=2$ og $y=1$: finn $\partial L/\partial w$.</p>`,
    sol: R`<p><b>Framover:</b> $wx=1$, $f=\sigma(1)=0{,}731$.</p><p><b>Kjerneregelen:</b> $\frac{\partial L}{\partial f}=-2(y-f)=-0{,}538$; $\frac{\partial f}{\partial w}=f(1-f)x=0{,}731\cdot0{,}269\cdot2=0{,}393$.</p><p>$\frac{\partial L}{\partial w}=-0{,}538\cdot0{,}393=-0{,}212$. Negativ gradient: å øke $w$ minsker tapet, som er rimelig siden $f\lt y$.</p>` }]
});

/* ---------- Modul 11: klyngeanalyse ---------- */
X('m12', 'avstand', { notes: [[R`Ulikhet $d(x_i,x_{i'})$`, R`Et tall som er 0 for like objekter og større jo mer forskjellige de er.`], [R`Standardisering`, R`Trekk fra gjennomsnittet og del på standardavviket for hver variabel, slik at alle får varians 1.`]] });
X('m12', 'kmeans', { notes: [[R`Sentroide $m_k$`, R`Klyngens midtpunkt: gjennomsnittet av punktene i klyngen.`], [R`Tilordning $C(i)$`, R`Hvilken klynge observasjon $i$ hører til.`]] });
X('m12', 'hierarkisk', {
  notes: [[R`Dendrogram`, R`Et tre som viser rekkefølgen av sammenslåinger, med høyden lik avstanden der klyngene ble slått sammen.`], [R`Koblingsmetode`, R`Regelen for avstand mellom to klynger: nærmeste par (enkel), fjerneste par (fullstendig) eller snittet av alle par (gjennomsnittlig).`]],
  ex: [{ lvl: 2, t: 'Enkel mot fullstendig kobling', q: R`<p>Punktene $0,1,3,7$ på en linje. Bygg dendrogrammet med enkel og med fullstendig kobling.</p>`,
    sol: R`<p><b>Enkel:</b> $\{0,1\}$ i høyde 1; $\{0,1\}$ og 3: nærmeste par 1–3 = 2, så $\{0,1,3\}$ i høyde 2; deretter 3–7 = 4, alt i høyde 4.</p><p><b>Fullstendig:</b> $\{0,1\}$ i høyde 1; $\{0,1\}$–3: fjerneste 0–3 = 3, mot 3–7 = 4, så $\{0,1,3\}$ i høyde 3; deretter 0–7 = 7.</p><p>Samme rekkefølge her, men ulike høyder. Kuttes treet i høyde 3,5, gir enkel kobling to klynger $\{0,1,3\},\{7\}$, og det gjør fullstendig kobling også.</p>` }]
});
})();
