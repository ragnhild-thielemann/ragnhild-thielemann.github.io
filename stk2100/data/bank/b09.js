/* Oppgavebank modul 8 – bagging og random forests. */
(function () {
  const R = String.raw, U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/', L = U + 'v26/undervisningsmateriell/losningsforslag/';
  const add = o => window.STK.bank.push(Object.assign({ mod: 'm09' }, o));

  add({ id: 'b09-islr8-5', kind: 'bok', src: 'ISLR 8.5', level: 1, title: 'Flertallsstemme eller gjennomsnitt av sannsynligheter?',
    q: R`<p>Ti bootstrap-utvalg gir ti klassifikasjonstrær. For et testpunkt gir trærne disse estimatene av $\Pr(\text{Rød}\mid X)$:</p><p style="text-align:center">0,1 &nbsp; 0,15 &nbsp; 0,2 &nbsp; 0,2 &nbsp; 0,55 &nbsp; 0,6 &nbsp; 0,6 &nbsp; 0,65 &nbsp; 0,7 &nbsp; 0,75</p><p>Klassifiser punktet med (a) flertallsstemme og (b) gjennomsnittlig sannsynlighet.</p>`,
    sol: R`<p>(a) Seks av ti trær gir $\gt0{,}5$, altså stemmer seks for Rød: <b>Rød</b>.</p><p>(b) Gjennomsnittet er $4{,}5/10=0{,}45\lt0{,}5$: <b>Grønn</b>.</p><p>De to reglene kan altså gi ulike svar. Gjennomsnitt av sannsynligheter bruker mer informasjon og gir ofte lavere varians.</p>` });

  add({ id: 'b09-esl15-1', kind: 'bok', src: 'ESL 15.1', level: 2, title: 'Variansen til et gjennomsnitt av korrelerte trær',
    q: R`<p>La $T_1,\dots,T_B$ være identisk fordelte med varians $\sigma^2$ og parvis korrelasjon $\rho$. Vis at</p>$$\Var\Big(\frac1B\sum_bT_b\Big)=\rho\sigma^2+\frac{1-\rho}B\sigma^2.$$<p>Formelen ser ut til å kunne bli negativ hvis $\rho\lt0$. Forklar hvorfor det ikke skjer. Hva betyr formelen for random forests?</p>`,
    sol: R`<p>$\Var\big(\sum_bT_b\big)=\sum_b\Var T_b+\sum_{b\ne b'}\Cov(T_b,T_{b'})=B\sigma^2+B(B-1)\rho\sigma^2$. Del på $B^2$: $\frac{\sigma^2}B+\frac{B-1}B\rho\sigma^2=\rho\sigma^2+\frac{1-\rho}B\sigma^2$.</p><p><b>Negativ $\rho$:</b> kovariansmatrisen $\sigma^2[(1-\rho)\bI+\rho\mathbf1\mathbf1^T]$ har egenverdiene $\sigma^2(1-\rho)$ og $\sigma^2(1+(B-1)\rho)$. Den må være positivt semidefinitt, så $\rho\ge-1/(B-1)$. Da er variansen $\frac{\sigma^2}{B}(1+(B-1)\rho)\ge0$. Man kan ikke ha mange variabler som alle er sterkt negativt korrelert med hverandre.</p><p><b>Random forests:</b> når $B\to\infty$ går variansen mot $\rho\sigma^2$, ikke mot 0. Å legge til flere trær hjelper bare på det andre leddet. Random forests senker $\rho$ ved å bare vurdere $m\lt p$ tilfeldige variabler i hver splitt, slik at trærne blir mindre like.</p>` });

  add({ id: 'b09-islr8-7', kind: 'bok', src: 'ISLR 8.7', level: 2, data: true, title: 'Random forest på Boston: mtry og antall trær',
    q: R`<p>Prediker <code>medv</code> i <code>Boston</code> med random forest. Lag et plott av test-MSE mot antall trær for flere verdier av <code>mtry</code>, og beskriv resultatene.</p>`,
    sol: R`<pre>library(ISLR2); library(randomForest)
set.seed(1); tr &lt;- sample(nrow(Boston), nrow(Boston)/2)
p &lt;- ncol(Boston) - 1; te &lt;- Boston[-tr, ]
res &lt;- sapply(c(p, p/2, round(sqrt(p))), function(m) {
  rf &lt;- randomForest(medv ~ ., Boston, subset = tr, mtry = m, ntree = 500,
                     xtest = te[, -ncol(te)], ytest = te$medv)
  rf$test$mse })
matplot(1:500, res, type = "l", lty = 1, xlab = "Antall trær", ylab = "Test-MSE")</pre><p>Med <code>Boston</code> i ISLR2 (12 forklaringsvariabler) og én 50/50-deling fikk vi test-MSE etter 500 trær: <code>mtry</code> = 12 (bagging) ca. 11,7, <code>mtry</code> = 6 ca. 11,8, <code>mtry</code> = 4 ca. 12,1 og <code>mtry</code> = 2 ca. 15,2. Til sammenligning ga lineær regresjon ca. 23,6 på samme deling.</p><p>Mønster: test-MSE faller raskt de første 20–50 trærne og flater så ut. Flere trær gir aldri overtilpasning, bare mindre Monte Carlo-støy. For små <code>mtry</code> (2) blir hvert tre for svakt; mellomverdier og bagging er omtrent like gode her. Nøyaktige tall avhenger av frø og deling.</p>` });

  add({ id: 'b09-extra10', kind: 'ekstra', week: 'uke 15', src: 'Modifisert ekstraoppgave 10', level: 3, title: 'Gjenskap ISLRs figurer 8.6 og 8.8 med Heart-dataene',
    ext: [{ t: 'Løsning (R)', url: L + 'extra_10.r' }],
    q: R`<p>Bruk <code>Heart.csv</code> (fra emnets datamappe; responsen er <code>AHD</code>, hjertesykdom ja/nei, med 13 forklaringsvariabler).</p><ol type="a"><li>Tilpass et klassifikasjonstre, beskjær det med kryssvalidering og tolk det (jf. ISLR figur 8.6).</li><li>Gjenskap en figur som ISLR figur 8.8: test- og OOB-feil mot antall trær for bagging og random forest. Ta utgangspunkt i forelesningsskriptet fra 19. mars.</li><li>Bruk <code>mtry</code> = $p$ for kurven som tilsvarer bagging.</li><li>(Valgfritt) Bruk skriptet fra 8. april.</li><li>Legg til kurver for gradient-boostede trær (bare testfeil), basert på skriptet fra 26. mars (<code>r-code-week13.R</code>), med ulike trestørrelser.</li></ol>`,
    sol: R`<pre>heart &lt;- na.omit(read.csv("Heart.csv", stringsAsFactors = TRUE))[, -1]
library(tree); library(randomForest); library(gbm)
set.seed(1); tr &lt;- sample(nrow(heart), 150); te &lt;- heart[-tr, ]
t1 &lt;- tree(AHD ~ ., heart, subset = tr); cv &lt;- cv.tree(t1, FUN = prune.misclass)
t2 &lt;- prune.misclass(t1, best = cv$size[which.min(cv$dev)]); plot(t2); text(t2, pretty = 0)
p &lt;- ncol(heart) - 1
fit &lt;- function(m) randomForest(AHD ~ ., heart, subset = tr, mtry = m, ntree = 300,
                                xtest = te[, names(te) != "AHD"], ytest = te$AHD)
bag &lt;- fit(p); rf &lt;- fit(round(sqrt(p)))
plot(bag$test$err.rate[, 1], type = "l", ylim = c(0.1, 0.35), ylab = "Feil")
lines(bag$err.rate[, 1], col = 2); lines(rf$test$err.rate[, 1], col = 3); lines(rf$err.rate[, 1], col = 4)
heart$y &lt;- as.integer(heart$AHD == "Yes")
for (d in 1:3) { b &lt;- gbm(y ~ . - AHD, data = heart[tr, ], distribution = "bernoulli",
                         n.trees = 300, interaction.depth = d, shrinkage = 0.05)
  err &lt;- sapply(1:300, function(n) mean((predict(b, te, n.trees = n, type = "response") &gt; 0.5) != (te$AHD == "Yes")))
  lines(err, col = 4 + d, lty = 2) }</pre><p>Hva du bør se (som i ISLR 8.8): OOB-feilen følger testfeilen tett, så OOB er et godt estimat uten eget testsett. Random forest ($m\approx\sqrt p$) ligger typisk litt under bagging. Feilene stabiliserer seg etter rundt 100 trær. Boosting med små trær (dybde 1–2) og liten læringsrate når et nivå som er sammenlignbart, men kan begynne å overtilpasse når antallet trær blir stort.</p><p class="small faint">Merk: datasettet er lite (297 fullstendige observasjoner), så kurvene er støyete og varierer mye med delingen.</p>` });
})();
