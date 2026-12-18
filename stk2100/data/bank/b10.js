/* Oppgavebank modul 10 – boosting. */
(function () {
  const R = String.raw, U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/', L = U + 'v26/undervisningsmateriell/losningsforslag/';
  const add = o => window.STK.bank.push(Object.assign({ mod: 'm10' }, o));
  const WE = { t: 'Weatherwax & Epstein', url: 'https://waxworksmath.com/Authors/G_M/Hastie/WriteUp/Weatherwax_Epstein_Hastie_Solution_Manual.pdf' };

  add({ id: 'b10-islr8-2', kind: 'bok', src: 'ISLR 8.2', level: 2, title: 'Boosting med stubber gir en additiv modell',
    q: R`<p>Forklar hvorfor boosting med trær med bare én splitt (stubber, $d=1$) gir en additiv modell $f(X)=\sum_{j=1}^pf_j(X_j)$. Ta utgangspunkt i algoritmen (ISLR algoritme 8.2).</p>`,
    sol: R`<p>Boosting gir $\hat f(x)=\sum_{b=1}^B\lambda\hat f^b(x)$. En stubbe splitter på én variabel, så $\hat f^b(x)=c_{b1}I(x_{j_b}\lt t_b)+c_{b2}I(x_{j_b}\ge t_b)$ avhenger bare av $x_{j_b}$. Grupper leddene etter hvilken variabel de bruker:</p>$$\hat f(x)=\sum_{j=1}^p\underbrace{\sum_{b:\,j_b=j}\lambda\hat f^b(x_j)}_{f_j(x_j)}.$$<p>Hver $f_j$ er en trappefunksjon av $x_j$ alene, og det er ingen ledd som involverer to variabler: modellen er additiv. Med $d=2$ kan et tre bruke to variabler, og modellen får toveis interaksjoner.</p>` });

  add({ id: 'b10-esl10-1', kind: 'bok', src: 'ESL 10.1', level: 3, title: R`Utled vekten $\beta_m$ i AdaBoost`, ext: [WE],
    q: R`<p>I forlengs trinnvis additiv modellering med eksponentielt tap, $L(y,f)=e^{-yf}$ og $y\in\{-1,1\}$, skal vi i trinn $m$ minimere $\sum_iw_i^{(m)}\exp\big(-\beta y_iG(x_i)\big)$ over $\beta$ og klassifikatoren $G$, der $w_i^{(m)}=\exp(-y_if_{m-1}(x_i))$. Vis at</p>$$\beta_m=\frac12\log\frac{1-\text{err}_m}{\text{err}_m},\qquad\text{err}_m=\frac{\sum_iw_i^{(m)}I(y_i\ne G_m(x_i))}{\sum_iw_i^{(m)}}.$$`,
    sol: R`<p>Siden $y_iG(x_i)=\pm1$:</p>$$\sum_iw_ie^{-\beta y_iG(x_i)}=e^{-\beta}\sum_{y_i=G(x_i)}w_i+e^{\beta}\sum_{y_i\ne G(x_i)}w_i=(e^\beta-e^{-\beta})\sum_iw_iI(y_i\ne G(x_i))+e^{-\beta}\sum_iw_i.$$<p>For fast $\beta\gt0$ minimeres dette av $G$ som minimerer den vektede feilraten. Med $W=\sum w_i$ og $\text{err}=\sum w_iI(\cdot)/W$ skal vi minimere $W\big[(e^\beta-e^{-\beta})\text{err}+e^{-\beta}\big]$. Derivert: $(e^\beta+e^{-\beta})\text{err}-e^{-\beta}=0\iff e^{2\beta}\text{err}=1-\text{err}$, altså $\beta=\frac12\log\frac{1-\text{err}}{\text{err}}$. (AdaBoost bruker $\alpha_m=2\beta_m$.)</p>` });

  add({ id: 'b10-esl10-2', kind: 'bok', src: 'ESL 10.2', level: 2, title: 'Eksponentielt tap estimerer halve log-oddsen', ext: [WE],
    q: R`<p>Vis at $f^*(x)=\arg\min_{f(x)}\E_{Y\mid x}\big(e^{-Yf(x)}\big)=\frac12\log\dfrac{\Pr(Y=1\mid x)}{\Pr(Y=-1\mid x)}$. Hva betyr det for tolkningen av AdaBoost?</p>`,
    sol: R`<p>Med $p=\Pr(Y=1\mid x)$: $\E(e^{-Yf}\mid x)=pe^{-f}+(1-p)e^{f}$. Derivert: $-pe^{-f}+(1-p)e^f=0\iff e^{2f}=\frac p{1-p}$, så $f^*=\frac12\log\frac p{1-p}$. Andrederivert $pe^{-f}+(1-p)e^f\gt0$, så det er et minimum.</p><p>Tolkning: AdaBoost estimerer halve log-oddsen, og fortegnet til $f$ er Bayes-regelen. Vi kan regne om: $\Pr(Y=1\mid x)=\dfrac1{1+e^{-2f(x)}}$. Samme populasjonsminimum som for binomial devians (logistisk tap), men det eksponentielle tapet straffer feilklassifiserte punkter mye hardere og er derfor mer sårbart for feilmerkede data.</p>` });

  add({ id: 'b10-islr8-10', kind: 'bok', src: 'ISLR 8.10', level: 2, data: true, title: 'Boosting på Hitters',
    q: R`<p>Prediker log-lønn i <code>Hitters</code>.</p><ol type="a"><li>Fjern spillere med ukjent lønn og log-transformer lønnen.</li><li>Lag et treningssett med de 200 første observasjonene og et testsett med resten.</li><li>Boost med 1000 trær for en rekke verdier av læringsraten $\lambda$. Plott treningsfeil mot $\lambda$.</li><li>Plott test-MSE mot $\lambda$.</li><li>Sammenlign med to regresjonsmetoder fra kap. 3 og 6.</li><li>Hvilke variabler er viktigst i den boostede modellen?</li><li>Bruk bagging og rapporter test-MSE.</li></ol>`,
    sol: R`<pre>library(ISLR2); library(gbm); library(randomForest); library(glmnet)
H &lt;- na.omit(Hitters); H$Salary &lt;- log(H$Salary)
tr &lt;- 1:200; te &lt;- H[-tr, ]
lam &lt;- 10^seq(-3, -0.2, length = 15)
err &lt;- sapply(lam, function(l) { b &lt;- gbm(Salary ~ ., H[tr, ], distribution = "gaussian",
          n.trees = 1000, interaction.depth = 1, shrinkage = l)
  c(mean((predict(b, H[tr, ], n.trees = 1000) - H$Salary[tr])^2),
    mean((predict(b, te, n.trees = 1000) - te$Salary)^2)) })
matplot(lam, t(err), type = "b", log = "x")
mean((predict(lm(Salary ~ ., H[tr, ]), te) - te$Salary)^2)
summary(b)                                   # relativ innflytelse
bag &lt;- randomForest(Salary ~ ., H[tr, ], mtry = 19); mean((predict(bag, te) - te$Salary)^2)</pre><p>(a) 263 spillere har kjent lønn; testsettet får 63.</p><p>(c) Treningsfeilen avtar monotont mot 0 når $\lambda$ øker (flere effektive frihetsgrader).</p><p>(d) Test-MSE i vår kjøring (stubber, 1000 trær): $\lambda=0{,}001$: 0,34; $0{,}01$: 0,22; $0{,}05$: 0,24; $0{,}1$: 0,24. For liten $\lambda$ har ikke modellen rukket å lære nok på 1000 trær.</p><p>(e) Lineær regresjon: 0,49. Lasso og ridge (λ ved 10-fold CV) gir ca. 0,47 og 0,46. Boosting er klart bedre: lønn avhenger ikke-lineært av karrierestatistikken.</p><p>(f) Viktigst er karrierevariablene: <code>CAtBat</code>, deretter <code>CHits</code>, <code>CRuns</code> og <code>CWalks</code>.</p><p>(g) Bagging: ca. 0,23, omtrent som den beste boostede modellen.</p><p class="small faint">Tallene er regnet ut i Python (scikit-learn); R/gbm gir litt andre verdier, men samme mønster.</p>` });
})();
