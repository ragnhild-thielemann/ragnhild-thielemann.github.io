/* Oppgavebank modul 7 – GAM og trær. */
(function () {
  const R = String.raw, U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/', L = U + 'v26/undervisningsmateriell/losningsforslag/';
  const add = o => window.STK.bank.push(Object.assign({ mod: 'm08' }, o));

  add({ id: 'b08-islr8-1', kind: 'bok', src: 'ISLR 8.1', level: 1, title: 'Tegn en partisjon og det tilhørende treet',
    q: R`<p>Tegn et eksempel (ditt eget) på en partisjon av et todimensjonalt rom $(X_1,X_2)$ som kan komme fra rekursiv binær splitting, med minst seks regioner. Tegn treet som svarer til partisjonen. Merk regionene $R_1,R_2,\dots$, splittpunktene $t_1,t_2,\dots$ og indre noder.</p>`,
    sol: R`<p>Ett mulig svar: split først $X_1\lt t_1$. Venstre: split $X_2\lt t_2$ gir $R_1$ (under) og $R_2$ (over). Høyre: split $X_1\lt t_3$ ($t_3\gt t_1$). I midtfeltet $t_1\le X_1\lt t_3$: split $X_2\lt t_4$ gir $R_3$ og $R_4$. Lengst til høyre: split $X_2\lt t_5$ gir $R_5$, og over $t_5$ split $X_1\lt t_6$ gir $R_6$ og $R_7$.</p><p>Poenget å sjekke: <b>hver splitt deler ett eksisterende rektangel i to</b> med en linje parallell med en akse, og hver bladnode svarer til nøyaktig én region. En partisjon der linjene «krysser» rektangler uten å følge en slik hierarkisk deling, kan ikke komme fra et tre.</p>` });

  add({ id: 'b08-islr8-3', kind: 'bok', src: 'ISLR 8.3', level: 1, title: 'Gini-indeks, entropi og feilklassifikasjonsrate',
    q: R`<p>For to klasser, la $\hat p_{m1}$ være andelen av klasse 1 i node $m$. Plott Gini-indeksen, feilklassifikasjonsraten og entropien som funksjon av $\hat p_{m1}$ på samme figur. Hvorfor foretrekkes Gini og entropi når treet vokser?</p>`,
    sol: R`<p>Med $p=\hat p_{m1}$: feilrate $E=1-\max(p,1-p)$, Gini $G=2p(1-p)$, entropi $D=-p\log p-(1-p)\log(1-p)$. Alle er 0 i $p=0$ og $p=1$ og maksimale i $p=\frac12$ ($E=G=0{,}5$, $D=\log2\approx0{,}693$).</p><pre>p &lt;- seq(0.001, 0.999, length = 200)
matplot(p, cbind(1 - pmax(p, 1 - p), 2*p*(1 - p), -p*log(p) - (1 - p)*log(1 - p)),
        type = "l", lty = 1, col = 1:3, ylab = "")
legend("topright", c("Feilrate", "Gini", "Entropi"), col = 1:3, lty = 1)</pre><p>Gini og entropi er strengt konkave og glatte, så de belønner splitter som gjør nodene renere selv når flertallsklassen ikke endres. Feilraten er stykkevis lineær og ofte ufølsom for slike forbedringer. Til beskjæring brukes gjerne feilraten, fordi det er den vi til slutt bryr oss om.</p>` });

  add({ id: 'b08-islr8-4', kind: 'uke', week: 'uke 13', src: 'ISLR 8.4', level: 2, title: 'Fra partisjon til tre og fra tre til partisjon',
    ext: [{ t: 'UiO-løsning', url: L + 'islr-8.4.pdf' }],
    q: R`<p>Oppgaven bruker figur 8.14 i ISLR (åpne boka ved siden av).</p><ol type="a"><li>Tegn treet som svarer til partisjonen i venstre panel. Tallene i boksene er gjennomsnittet av $Y$ i hver region.</li><li>Tegn partisjonen som svarer til treet i høyre panel. Skriv gjennomsnittet i hver region.</li></ol>`,
    hint: R`<p>(a) Finn først en linje som går tvers over <i>hele</i> rektangelet – det er rotsplitten. Fortsett rekursivt i hver del. (b) Gå ned treet: hver splitt deler bare den delen av planet som tilhører den noden.</p>`,
    sol: R`<p><b>Fremgangsmåte (a):</b> En splitt i roten må gå gjennom hele området; let etter en slik linje. Deretter deler du hver halvdel på samme måte. Hver region blir en bladnode med gjennomsnittet som verdi. Treet blir ikke entydig dersom to splitter kan tas i vilkårlig rekkefølge.</p><p><b>Fremgangsmåte (b):</b> Start med hele planet. Rotsplitten (f.eks. $X_2\lt c$) gir en vannrett linje over hele planet. Neste splitt i venstre gren tegnes bare i den delen. Bladene gir regionene, og verdien i bladet skrives i regionen.</p><p>Sammenlign tegningen din med UiOs løsning (lenke over) – den viser begge figurene.</p>` });

  add({ id: 'b08-islr8-8', kind: 'uke', week: 'uke 13', src: 'ISLR 8.8 (a–c, e)', level: 2, data: true, title: 'Regresjonstrær, beskjæring og random forest på Carseats',
    ext: [{ t: 'UiO-løsning (R)', url: L + 'islr-exer-8.8.r' }],
    q: R`<p>Prediker <code>Sales</code> i <code>Carseats</code> (400 butikker).</p><ol type="a"><li>Del i trenings- og testsett.</li><li>Tilpass et regresjonstre, plott det og tolk. Hva er test-MSE?</li><li>Bruk kryssvalidering til å velge treets kompleksitet. Hjelper beskjæring?</li><li>(e) Bruk random forest. Hva er test-MSE? Hvilke variabler er viktigst (<code>importance()</code>)? Hvordan påvirker $m$ (antall variabler vurdert per splitt) feilraten?</li></ol>`,
    sol: R`<pre>library(ISLR2); library(tree); library(randomForest)
set.seed(1); tr &lt;- sample(nrow(Carseats), 200)
t1 &lt;- tree(Sales ~ ., Carseats, subset = tr); plot(t1); text(t1, pretty = 0)
mean((predict(t1, Carseats[-tr, ]) - Carseats$Sales[-tr])^2)
cv &lt;- cv.tree(t1); plot(cv$size, cv$dev, type = "b")
t2 &lt;- prune.tree(t1, best = cv$size[which.min(cv$dev)])
mean((predict(t2, Carseats[-tr, ]) - Carseats$Sales[-tr])^2)
for (m in c(3, 5, 10)) { rf &lt;- randomForest(Sales ~ ., Carseats, subset = tr, mtry = m, importance = TRUE)
  print(c(m, mean((predict(rf, Carseats[-tr, ]) - Carseats$Sales[-tr])^2))) }
importance(rf); varImpPlot(rf)</pre><p>Typiske resultater (én 50/50-deling; tallene varierer med frø og implementasjon): et enkeltre har test-MSE rundt 4,5–5,5. De viktigste splittene er <code>ShelveLoc</code> (god hylleplassering) og <code>Price</code>, deretter <code>Age</code> og <code>CompPrice</code>.</p><p>(c) CV velger ofte et tre med 6–10 blader. Beskjæring gir et mye enklere tre, men test-MSE endres lite (kan gå litt opp eller ned). Gevinsten er tolkbarhet.</p><p>(e) Random forest og bagging halverer omtrent feilen: i vår kjøring ca. 2,8–3,0 (mot ca. 5,3 for et beskåret tre). Viktigst: <code>Price</code> og <code>ShelveLoc</code>, så <code>Age</code>. Her er $m=p$ (bagging) like god eller litt bedre enn $m=p/3$, fordi få variabler er sterke og ofte må velges. Til sammenligning ga lineær regresjon test-MSE ca. 1,05: salg henger nesten lineært sammen med prisene.</p>` });

  add({ id: 'b08-esl9-6', kind: 'uke', week: 'uke 13', src: 'ESL 9.6 (i b: bare tre)', level: 2, title: 'Additiv modell og tre for ozondataene',
    ext: [{ t: 'Løsning (R)', url: L + 'hastie_exer9.6.r' }, { t: 'ozone.data', url: U + 'data/ozone.data' }, { t: 'info', url: U + 'data/ozone.info.txt' }],
    q: R`<p>Ozondataene (ESL figur 6.9) har ozonkonsentrasjon og tre forklaringsvariabler: temperatur, vindhastighet og solstråling.</p><ol type="a"><li>Tilpass en additiv modell for kubikkroten av ozon som funksjon av de tre variablene. Sammenlign med behandlingen i ESL kapittel 6.</li><li>Tilpass et regresjonstre til de samme dataene og sammenlign med (a). (I v26 ble MARS og PRIM utelatt.)</li></ol>`,
    sol: R`<pre>oz &lt;- read.table("ozone.data", header = TRUE)
library(gam); library(tree)
g &lt;- gam(I(ozone^(1/3)) ~ s(temperature, 4) + s(wind, 4) + s(radiation, 4), data = oz)
par(mfrow = c(1, 3)); plot(g, se = TRUE)
t1 &lt;- tree(I(ozone^(1/3)) ~ temperature + wind + radiation, data = oz)
cv &lt;- cv.tree(t1); t2 &lt;- prune.tree(t1, best = cv$size[which.min(cv$dev)])
plot(t2); text(t2)</pre><p>Hva du bør se (kjør koden og sjekk mot UiO-løsningen): (a) De additive leddene viser at ozon øker kraftig med temperatur, avtar med vind (bratt for lave vindstyrker, så flatt) og øker svakere med stråling (og flater ut). Kubikkroten stabiliserer variansen. Dette stemmer med de lokale regresjonene i kap. 6.</p><p>(b) Treet splitter typisk først på temperatur og deretter på vind. Treet gir en grov trappetrinnstilnærming til de glatte kurvene i GAM-en og har typisk høyere residualvarians, men det fanger interaksjoner (f.eks. at vind betyr mest når det er varmt), noe den additive modellen ikke kan.</p>` });

  add({ id: 'b08-islr7-11', kind: 'bok', src: 'ISLR 7.11', level: 2, data: true, title: 'Backfitting for hånd',
    q: R`<p>GAM tilpasses med backfitting: ett ledd oppdateres om gangen mens de andre holdes faste. Vi gjør det med multippel lineær regresjon.</p><ol type="a"><li>Simuler $Y$, $X_1$, $X_2$ med $n=100$.</li><li>Velg en startverdi for $\hat\beta_1$.</li><li>Hold $\hat\beta_1$ fast og tilpass $Y-\hat\beta_1X_1=\beta_0+\beta_2X_2+\varepsilon$.</li><li>Hold $\hat\beta_2$ fast og tilpass $Y-\hat\beta_2X_2=\beta_0+\beta_1X_1+\varepsilon$.</li><li>Gjenta (c) og (d) 1000 ganger; plott estimatene mot iterasjon.</li><li>Sammenlign med multippel regresjon direkte.</li><li>Hvor mange iterasjoner trengs for en god tilnærming?</li></ol>`,
    sol: R`<pre>set.seed(1); n &lt;- 100; x1 &lt;- rnorm(n); x2 &lt;- rnorm(n)
y &lt;- 2 + 3*x1 - 1.5*x2 + rnorm(n)
b1 &lt;- 10; B &lt;- matrix(NA, 1000, 3)
for (i in 1:1000) {
  a &lt;- y - b1*x1; b2 &lt;- coef(lm(a ~ x2))[2]
  a &lt;- y - b2*x2; f &lt;- coef(lm(a ~ x1)); b1 &lt;- f[2]
  B[i, ] &lt;- c(f[1], b1, b2) }
coef(lm(y ~ x1 + x2)); B[1:5, ]</pre><p>Backfitting konvergerer mot minste kvadraters estimater. Når $X_1$ og $X_2$ er (nesten) ukorrelerte, er den i praksis ferdig etter 1–2 iterasjoner. Sterk korrelasjon gir langsommere konvergens, fordi hvert steg bare kan korrigere den delen av $X_j$ som ikke forklares av den andre variabelen. Kurvene i plottet ligger da oppå de vannrette linjene for <code>lm</code>-estimatene etter få steg.</p>` });
})();
