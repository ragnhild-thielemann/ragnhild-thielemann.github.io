/* Oppgavebank modul 11 – nevrale nett. */
(function () {
  const R = String.raw, U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/', K = U + 'v26/undervisningsmateriell/r-kode/';
  const add = o => window.STK.bank.push(Object.assign({ mod: 'm11' }, o));

  add({ id: 'b11-islr10-1', kind: 'bok', src: 'ISLR 10.1', level: 2, title: 'Et nett med to skjulte lag',
    q: R`<p>Et nevralt nett har $p=4$ inndata, 2 enheter i første skjulte lag, 3 enheter i andre skjulte lag og én utdata.</p><ol type="a"><li>Tegn nettet.</li><li>Skriv opp uttrykket for $f(X)$ med ReLU-aktivering $g(z)=(z)_+$ i de skjulte lagene.</li><li>Velg egne verdier for koeffisientene og regn ut $f(X)$ for en valgt $X$.</li><li>Hvor mange parametre har nettet?</li></ol>`,
    sol: R`<p>(b) Første lag: $A^{(1)}_k=g\big(w^{(1)}_{k0}+\sum_{j=1}^4w^{(1)}_{kj}X_j\big)$, $k=1,2$. Andre lag: $A^{(2)}_l=g\big(w^{(2)}_{l0}+\sum_{k=1}^2w^{(2)}_{lk}A^{(1)}_k\big)$, $l=1,2,3$. Utdata: $f(X)=\beta_0+\sum_{l=1}^3\beta_lA^{(2)}_l$.</p><p>(c) Eksempel: alle vekter $0{,}5$, alle konstantledd 0, $X=(1,0,0,1)$: $A^{(1)}_k=g(1)=1$, $A^{(2)}_l=g(0{,}5+0{,}5)=1$, $f=0{,}5\cdot3=1{,}5$.</p><p>(d) $(4+1)\cdot2+(2+1)\cdot3+(3+1)\cdot1=10+9+4=23$ parametre.</p>` });

  add({ id: 'b11-islr10-2', kind: 'bok', src: 'ISLR 10.2', level: 2, title: 'Softmax er overparametrisert',
    q: R`<p>(a) Vis at softmax-sannsynlighetene $\Pr(Y=m\mid X)=\dfrac{e^{Z_m}}{\sum_{l}e^{Z_l}}$ er uendret om vi legger samme konstant $c$ til alle $Z_l$.</p><p>(b) I multinomisk logistisk regresjon (ISLR lign. 4.13) er $Z_k=\beta_{k0}+\sum_j\beta_{kj}x_j$. Vis at om vi legger konstanter $c_j$, $j=0,\dots,p$, til de tilsvarende koeffisientene i <i>alle</i> klasser, endres ikke prediksjonene. Hva betyr dette i praksis?</p>`,
    sol: R`<p>(a) $\dfrac{e^{Z_m+c}}{\sum_le^{Z_l+c}}=\dfrac{e^ce^{Z_m}}{e^c\sum_le^{Z_l}}=\dfrac{e^{Z_m}}{\sum_le^{Z_l}}$.</p><p>(b) Å legge $c_j$ til $\beta_{kj}$ for alle $k$ øker hver $Z_k$ med $c(x)=c_0+\sum_jc_jx_j$ – det samme tallet for alle klasser i et gitt punkt $x$. Etter (a) endres ingen sannsynligheter. Parametrene er altså ikke identifiserbare. Statistisk løser man dette med en referanseklasse ($\beta_{K}=0$); i nevrale nett gjør regularisering og stokastisk gradientnedstigning at man i praksis havner i én bestemt løsning, så det skaper ikke problemer.</p>` });

  add({ id: 'b11-islr10-3', kind: 'bok', src: 'ISLR 10.3', level: 2, title: 'Kryssentropi med to klasser er logistisk log-likelihood',
    q: R`<p>Vis at den negative multinomiske log-likelihooden (kryssentropien) $-\sum_i\sum_{m}y_{im}\log f_m(x_i)$ er lik minus log-likelihooden for logistisk regresjon når det er $M=2$ klasser.</p>`,
    sol: R`<p>Med to klasser er $y_{i1}=y_i\in\{0,1\}$, $y_{i2}=1-y_i$, $f_1(x)=p(x)$ og $f_2(x)=1-p(x)$. Kryssentropien blir $-\sum_i\big[y_i\log p(x_i)+(1-y_i)\log(1-p(x_i))\big]$.</p><p>Likelihooden i logistisk regresjon er $\prod_{i:y_i=1}p(x_i)\prod_{i:y_i=0}(1-p(x_i))=\prod_ip(x_i)^{y_i}(1-p(x_i))^{1-y_i}$. Minus logaritmen er nøyaktig uttrykket over. Med softmax og to klasser er $p(x)=e^{Z_1}/(e^{Z_1}+e^{Z_2})=1/(1+e^{-(Z_1-Z_2)})$ – logistisk funksjon av $Z_1-Z_2$.</p>` });

  add({ id: 'b11-islr10-4', kind: 'bok', src: 'ISLR 10.4', level: 2, title: 'Parametre i et konvolusjonslag',
    q: R`<p>Et CNN tar inn $32\times32$ gråtonebilder og har ett konvolusjonslag med tre $5\times5$-filtre (uten utfylling av randen).</p><ol type="a"><li>Skisser inndata og første skjulte lag.</li><li>Hvor mange parametre har modellen?</li><li>Forklar hvordan modellen kan sees som et vanlig fremovernett med pikslene som inndata, med begrensninger på vektene. Hvilke begrensninger?</li><li>Hvor mange vekter ville det vanlige nettet i (c) hatt uten begrensningene?</li></ol>`,
    sol: R`<p>(a) Inndata $32\times32\times1$. Hvert filter gir et kart av størrelse $(32-5+1)^2=28\times28$, så det skjulte laget er $28\times28\times3$.</p><p>(b) Hvert filter har $5\cdot5=25$ vekter pluss ett konstantledd: $3\cdot26=78$ parametre.</p><p>(c) Hver skjult enhet er en lineær kombinasjon av pikslene etterfulgt av en aktiveringsfunksjon, som i et vanlig nett. Begrensningene: (i) <b>lokal tilkobling</b> – vekten er 0 for alle piksler utenfor enhetens $5\times5$-vindu; (ii) <b>delte vekter</b> – alle enhetene i samme kart bruker de samme 25 vektene og samme konstantledd, bare forskjøvet.</p><p>(d) $28\cdot28\cdot3=2352$ skjulte enheter, hver koblet til alle $1024$ piksler pluss konstantledd: $2352\cdot1025=2\,410\,800$ vekter.</p>` });

  add({ id: 'b11-extra12', kind: 'ekstra', week: 'uke 16', src: 'Ekstraoppgaver 12 og 13', level: 2, title: 'Nevrale nett i R med nnet() og mlp()',
    ext: [{ t: 'Løsning 12 (R)', url: K + 'extra_12_berit.r' }, { t: 'Løsning 13 (R)', url: K + 'extra_13_berit.r' }, { t: 'Eksempelskript (zip_nn.R)', url: U + 'v22/r-scripts/' }],
    q: R`<p>Oppgavetekstene står i UiOs <code>exer.pdf</code>. Kort fortalt skal du tilpasse nevrale nett i R med <code>nnet::nnet()</code> (ett skjult lag) og <code>RSNNS::mlp()</code> (flere lag), med eksempelskriptet <code>zip_nn.R</code> (håndskrevne sifre) som utgangspunkt, og studere hvordan antall skjulte enheter og vektreduksjon (<code>decay</code>) påvirker test-feilen.</p>`,
    hint: R`<p>Standardiser inndataene. Bruk <code>size</code> for antall skjulte enheter, <code>decay</code> for L2-straff og <code>maxit</code> for antall iterasjoner i <code>nnet()</code>. Kjør med flere startverdier: tapsflaten har mange lokale minima.</p>`,
    sol: R`<pre>library(nnet)
set.seed(1)
fit &lt;- nnet(y ~ ., data = train, size = 10, decay = 0.01, maxit = 500, MaxNWts = 1e5)
pred &lt;- predict(fit, test, type = "class"); mean(pred != test$y)
for (d in c(0, 0.001, 0.01, 0.1)) { f &lt;- nnet(y ~ ., train, size = 10, decay = d, maxit = 500, trace = FALSE)
  print(c(d, mean(predict(f, test, type = "class") != test$y))) }</pre><p>Hva du bør se: uten vektreduksjon overtilpasser nettet (treningsfeil nær 0, høyere testfeil). En moderat <code>decay</code> gir lavest testfeil. Flere skjulte enheter hjelper til et punkt, deretter må regulariseringen økes. Resultatene varierer mellom kjøringer på grunn av tilfeldige startvekter. Sammenlign med UiOs løsningsskript (lenker over).</p>` });
})();
