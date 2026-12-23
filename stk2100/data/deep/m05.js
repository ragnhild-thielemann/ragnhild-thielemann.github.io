/* Grundig gjennomgang, modul 4 (id m05): lineære metoder for klassifikasjon, ESL 4.1–4.4.
   Alle talleksempler er regnet ut og kontrollert i Python. Øvingsoppgavene underveis (checks) sjekkes automatisk. */
(function () {
const R = String.raw;
window.STK.deep.m05 = {
intro: R`Klassifikasjon bygget opp fra bunnen: Bayes' regel, hvordan LDA og QDA følger av normalfordelingen, logistisk regresjon med Newton–Raphson regnet ut for hånd, og hvordan klassifikatorer evalueres. Ha penn og papir klar – hvert avsnitt har øvingsoppgaver du kan svare på direkte.`,
sections: [
{ key: 'forkunnskaper', title: 'Forkunnskaper: Bayes\' regel, odds og multivariat normalfordeling', html: R`
<p>Tre verktøy går igjen i hele modulen.</p>
<div class="def"><b>1. Bayes' regel for klasser</b><br>Med klasser $k=1,\dots,K$, a priori-sannsynligheter $\pi_k=\Pr(G=k)$ og klassetettheter $f_k(x)$:
$$\Pr(G=k\mid X=x)=\frac{\pi_kf_k(x)}{\sum_{l=1}^K\pi_lf_l(x)}.$$
Nevneren er den samme for alle $k$, så for å <i>klassifisere</i> holder det å sammenligne tellerne $\pi_kf_k(x)$.</div>
<div class="def"><b>2. Odds og log-odds</b><br>$\text{odds}=\frac p{1-p}$ og $\text{logit}(p)=\log\frac p{1-p}$. Logit går fra $-\infty$ til $\infty$ når $p$ går fra 0 til 1, og har invers $p=\frac{e^\eta}{1+e^\eta}=\frac1{1+e^{-\eta}}$ (den logistiske funksjonen).</div>
<div class="def"><b>3. Multivariat normalfordeling</b><br>$X\sim N_p(\mu,\Sigma)$ har tetthet
$$f(x)=\frac1{(2\pi)^{p/2}|\Sigma|^{1/2}}\exp\Big(-\tfrac12(x-\mu)^T\Sigma^{-1}(x-\mu)\Big).$$
Størrelsen $(x-\mu)^T\Sigma^{-1}(x-\mu)$ er den kvadrerte <b>Mahalanobis-avstanden</b>: avstand målt i «standardavvik», justert for korrelasjon.</div>
<p><b>Tolkning av Bayes' regel som klassifikator.</b> Med 0–1-tap er den optimale regelen å velge klassen med størst $\Pr(G=k\mid X=x)$ (modul 1). Alle metodene i denne modulen er måter å <i>estimere</i> disse sannsynlighetene på: LDA og QDA ved å modellere $f_k$ og bruke Bayes, logistisk regresjon ved å modellere $\Pr(G=k\mid X=x)$ direkte.</p>
<div data-ov="bayes1"></div>`,
checks: [
{ id: 'bayes1', q: R`<p>En test for en sykdom med forekomst 2 % har sensitivitet 0,95 og spesifisitet 0,90. Hva er sannsynligheten for sykdom gitt positiv test?</p>`, ans: [{ l: R`$\Pr(\text{syk}\mid +)$`, v: 0.02 * 0.95 / (0.02 * 0.95 + 0.98 * 0.10) }], errs: [{ v: 0.95, m: R`Du har svart med sensitiviteten $\Pr(+\mid\text{syk})$. Spørsmålet er det motsatte: $\Pr(\text{syk}\mid+)$, og da må forekomsten inn via Bayes.` }, { v: 0.019, m: R`Du har regnet ut telleren $\pi\cdot\Pr(+\mid\text{syk})$, men glemt å dele på $\Pr(+)$.` }], hint: R`$\Pr(+\mid\text{frisk})=1-0{,}90=0{,}10$. Bruk Bayes med $\pi_{\text{syk}}=0{,}02$.`,
  sol: R`<p>$\Pr(\text{syk}\mid+)=\frac{0{,}02\cdot0{,}95}{0{,}02\cdot0{,}95+0{,}98\cdot0{,}10}=\frac{0{,}019}{0{,}019+0{,}098}=0{,}162$. Selv en god test gir lav posterior når sykdommen er sjelden – a priori-sannsynligheten betyr mye. Det samme skjer i LDA når $\pi_k$ er liten.</p>` }] },

{ key: 'lda-utledning', title: 'Fra Bayes til LDA: diskriminantfunksjonen, alle steg', html: R`
<p><b>Antakelse (LDA):</b> $X\mid G=k\sim N_p(\mu_k,\Sigma)$ med <i>samme</i> kovariansmatrise $\Sigma$ i alle klasser.</p>
<div class="deriv">
<p><b>Steg 1 – ta logaritmen.</b> Vi sammenligner $\pi_kf_k(x)$. Logaritmen er voksende, så vi kan like gjerne sammenligne
$$\log\pi_k+\log f_k(x)=\log\pi_k-\tfrac p2\log(2\pi)-\tfrac12\log|\Sigma|-\tfrac12(x-\mu_k)^T\Sigma^{-1}(x-\mu_k).$$</p>
<p><b>Steg 2 – fjern det som er likt for alle klasser.</b> $-\frac p2\log(2\pi)$ og $-\frac12\log|\Sigma|$ avhenger ikke av $k$ (felles $\Sigma$!) og kan droppes.</p>
<p><b>Steg 3 – gang ut kvadratformen.</b> $(x-\mu_k)^T\Sigma^{-1}(x-\mu_k)=x^T\Sigma^{-1}x-2x^T\Sigma^{-1}\mu_k+\mu_k^T\Sigma^{-1}\mu_k$ (bruker at $\Sigma^{-1}$ er symmetrisk, så $\mu_k^T\Sigma^{-1}x=x^T\Sigma^{-1}\mu_k$).</p>
<p><b>Steg 4 – $x^T\Sigma^{-1}x$ er felles</b> for alle klasser og faller bort. Det som er igjen er den <b>lineære diskriminantfunksjonen</b>
$$\delta_k(x)=x^T\Sigma^{-1}\mu_k-\tfrac12\mu_k^T\Sigma^{-1}\mu_k+\log\pi_k,\qquad\hat G(x)=\arg\max_k\delta_k(x).$$</p>
<p><b>Steg 5 – grensen er lineær.</b> Mellom klasse $k$ og $l$: $\delta_k(x)=\delta_l(x)\iff x^T\Sigma^{-1}(\mu_k-\mu_l)=\tfrac12(\mu_k+\mu_l)^T\Sigma^{-1}(\mu_k-\mu_l)-\log\frac{\pi_k}{\pi_l}$. Dette er et hyperplan $a^Tx=c$.</p>
</div>
<p><b>Log-odds er lineær i $x$.</b> Samme regning gir $\log\frac{\Pr(G=k\mid x)}{\Pr(G=l\mid x)}=\delta_k(x)-\delta_l(x)$, som er lineær i $x$. LDA og logistisk regresjon har altså <i>samme form</i> på log-oddsen; forskjellen er hvordan parametrene estimeres (se avsnittet «Logistisk eller LDA?»).</p>
<p><b>Estimering:</b> $\hat\pi_k=N_k/N$, $\hat\mu_k=\frac1{N_k}\sum_{g_i=k}x_i$, og den <i>sammenslåtte</i> kovariansen $\hat\Sigma=\frac1{N-K}\sum_{k=1}^K\sum_{g_i=k}(x_i-\hat\mu_k)(x_i-\hat\mu_k)^T$. Nevneren $N-K$ gjør estimatoren forventningsrett (vi har estimert $K$ forventninger).</p>
<div data-ov="ldaform"></div>`,
checks: [
{ id: 'ldaform', why: [R`Sentrering endrer ikke at $x^T\Sigma^{-1}x$ er et kvadratisk ledd.`, null, R`$x^T\Sigma^{-1}x\gt0$ for $x\ne0$ når $\Sigma$ er positivt definitt.`, R`Leddet forsvinner allerede i sammenligningen av $\delta_k$-ene; log-odds er en konsekvens.`], q: R`<p>Hvorfor forsvinner leddet $x^T\Sigma^{-1}x$ i LDA, men ikke i QDA?</p>`, opts: [R`Fordi $x$ er sentrert`, R`Fordi det er likt for alle klasser når $\Sigma$ er felles, men med $\Sigma_k$ avhenger det av $k$`, R`Fordi det alltid er null`, R`Fordi vi bruker log-odds i stedet for sannsynligheter`], a: 1,
  sol: R`<p>Med felles $\Sigma$ er $x^T\Sigma^{-1}x$ det samme tallet for alle klasser og påvirker ikke hvilken klasse som vinner. I QDA er det $x^T\Sigma_k^{-1}x$, som er forskjellig fra klasse til klasse – derfor blir grensen kvadratisk.</p>` }] },

{ key: 'lda-1d', title: 'LDA i én dimensjon regnet for hånd', html: R`
<p>Data: klasse 1 har $x=1,2,3,4$ og klasse 2 har $x=6,7,9$. Vi bygger hele LDA-klassifikatoren.</p>
<div class="deriv">
<p><b>Steg 1 – a priori:</b> $N_1=4$, $N_2=3$, $N=7$, så $\hat\pi_1=4/7=0{,}571$ og $\hat\pi_2=3/7=0{,}429$.</p>
<p><b>Steg 2 – forventninger:</b> $\hat\mu_1=10/4=2{,}5$ og $\hat\mu_2=22/3=7{,}333$.</p>
<p><b>Steg 3 – sammenslått varians:</b> klasse 1: $(1-2{,}5)^2+(2-2{,}5)^2+(3-2{,}5)^2+(4-2{,}5)^2=2{,}25+0{,}25+0{,}25+2{,}25=5$. Klasse 2: $(6-7{,}333)^2+(7-7{,}333)^2+(9-7{,}333)^2=1{,}778+0{,}111+2{,}778=4{,}667$. $\hat\sigma^2=\frac{5+4{,}667}{7-2}=1{,}933$.</p>
<p><b>Steg 4 – diskriminantfunksjoner:</b> i én dimensjon er $\delta_k(x)=x\frac{\hat\mu_k}{\hat\sigma^2}-\frac{\hat\mu_k^2}{2\hat\sigma^2}+\log\hat\pi_k$.</p>
<p>For $x=5$: $\delta_1=5\cdot\frac{2{,}5}{1{,}933}-\frac{6{,}25}{3{,}867}+\log0{,}571=6{,}466-1{,}616-0{,}560=4{,}290$; $\delta_2=5\cdot\frac{7{,}333}{1{,}933}-\frac{53{,}78}{3{,}867}+\log0{,}429=18{,}966-13{,}908-0{,}847=4{,}210$. Klasse 1 vinner knepent.</p>
<p><b>Steg 5 – grensen:</b> $\delta_1(x)=\delta_2(x)$ gir
$$x^*=\frac{\hat\mu_1+\hat\mu_2}2+\frac{\hat\sigma^2\log(\hat\pi_2/\hat\pi_1)}{\hat\mu_1-\hat\mu_2}=4{,}917+\frac{1{,}933\cdot(-0{,}288)}{-4{,}833}=4{,}917+0{,}115=5{,}032.$$</p>
<p><b>Steg 6 – posterior:</b> $\Pr(G=1\mid x)=\frac{e^{\delta_1}}{e^{\delta_1}+e^{\delta_2}}$. I $x=5$: $\frac{1}{1+e^{4{,}210-4{,}290}}=0{,}520$. I $x=4{,}5$: $\delta_1=3{,}643$, $\delta_2=2{,}314$, posterior $0{,}791$.</p>
</div>
<p><b>Merk:</b> uten a priori-leddet ville grensen ligget midt mellom forventningene, $4{,}917$. Fordi klasse 1 er vanligere, flyttes grensen litt mot klasse 2: klasse 1 får et større område.</p>
<div data-ov="lda1a"></div><div data-ov="lda1b"></div><div data-prob="g-lda1"></div>`,
checks: [
{ id: 'lda1a', q: R`<p>Samme data, men anta like a priori-sannsynligheter $\pi_1=\pi_2=0{,}5$. Hvor ligger grensen nå?</p>`, ans: [{ l: R`$x^*$`, v: (2.5 + 22 / 3) / 2 }], hint: R`Logleddet forsvinner når $\pi_1=\pi_2$.`, sol: R`<p>$x^*=\frac{2{,}5+7{,}333}{2}=4{,}917$ – midt mellom forventningene.</p>` },
{ id: 'lda1b', q: R`<p>Med de opprinnelige estimatene: hva er $\Pr(G=2\mid x=6)$? (Regn ut $\delta_1(6)$ og $\delta_2(6)$ med $\hat\sigma^2=1{,}933$.)</p>`, ans: [{ l: R`$\Pr(G=2\mid x=6)$`, v: (() => { const s2 = 29 / 15, d = (x, m, p) => x * m / s2 - m * m / (2 * s2) + Math.log(p); const a = d(6, 2.5, 4 / 7), b = d(6, 22 / 3, 3 / 7); return Math.exp(b) / (Math.exp(a) + Math.exp(b)); })(), tol: 0.02 }],
  hint: R`$\delta_k(6)=6\hat\mu_k/\hat\sigma^2-\hat\mu_k^2/(2\hat\sigma^2)+\log\hat\pi_k$.`,
  sol: R`<p>$\delta_1(6)=7{,}759-1{,}616-0{,}560=5{,}583$ og $\delta_2(6)=22{,}759-13{,}908-0{,}847=8{,}004$. $\Pr(G=2\mid6)=\frac1{1+e^{5{,}583-8{,}004}}=\frac1{1+e^{-2{,}421}}=0{,}918$.</p>` }] },

{ key: 'lda-2d', title: 'LDA i to dimensjoner: retning, terskel og Mahalanobis-avstand', html: R`
<p>Anta $\hat\mu_1=(0,0)^T$, $\hat\mu_2=(2,1)^T$, $\hat\Sigma=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ og like a priori-sannsynligheter.</p>
<div class="deriv">
<p><b>Steg 1 – inverter:</b> $\det\hat\Sigma=4-1=3$, $\hat\Sigma^{-1}=\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$.</p>
<p><b>Steg 2 – retning:</b> $a=\hat\Sigma^{-1}(\hat\mu_2-\hat\mu_1)=\frac13\begin{pmatrix}2\cdot2-1\cdot1\\-2+2\end{pmatrix}=\begin{pmatrix}1\\0\end{pmatrix}$.</p>
<p><b>Steg 3 – terskel:</b> $c=\frac12(\hat\mu_1+\hat\mu_2)^Ta=\frac12(2,1)\cdot(1,0)^T=1$. Klassifiser til klasse 2 hvis $a^Tx\gt c$, dvs. $x_1\gt1$.</p>
<p><b>Steg 4 – sjekk med Mahalanobis:</b> for $x=(1{,}5;\,0)$: $(x-\hat\mu_1)^T\hat\Sigma^{-1}(x-\hat\mu_1)=\frac13(2\cdot2{,}25)=1{,}5$ og $(x-\hat\mu_2)^T\hat\Sigma^{-1}(x-\hat\mu_2)$ med $x-\hat\mu_2=(-0{,}5;\,-1)$: $\frac13(2\cdot0{,}25-2\cdot0{,}5\cdot1+2\cdot1)\!=\!\frac13(0{,}5-1+2)=0{,}5$. Punktet er nærmest $\hat\mu_2$ i Mahalanobis-avstand → klasse 2, og $a^Tx=1{,}5\gt1$. ✓</p>
</div>
<p><b>Legg merke til:</b> retningen $a=(1,0)$ er <i>ikke</i> parallell med $\hat\mu_2-\hat\mu_1=(2,1)$. Korrelasjonen i $\hat\Sigma$ gjør at $x_2$ inneholder lite ekstra informasjon når vi kjenner $x_1$, så LDA ser bare på $x_1$. Med like a priori og felles $\Sigma$ er LDA det samme som «nærmeste forventning i Mahalanobis-avstand».</p>
<p><b>Beregning i praksis (ESL 4.3.2):</b> skriv $\hat\Sigma=UDU^T$ (egenverdier). Transformer $X^*=D^{-1/2}U^TX$ («sfæring»): da er kovariansen identitetsmatrisen, og LDA blir å klassifisere til nærmeste sentroide i vanlig euklidsk avstand, justert med $\log\pi_k$.</p>
<div data-ov="lda2a"></div>`,
checks: [
{ id: 'lda2a', q: R`<p>Med samme $\hat\Sigma$, men $\hat\mu_2=(1,2)^T$: finn retningen $a=\hat\Sigma^{-1}(\hat\mu_2-\hat\mu_1)$ og terskelen $c$ (like a priori).</p>`, ans: [{ l: '$a_1$', v: 0 }, { l: '$a_2$', v: 1 }, { l: '$c$', v: 1 }], hint: R`$\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix}$.`,
  sol: R`<p>$a=\frac13(2-2;\,-1+4)=(0;\,1)$ og $c=\frac12(1,2)\cdot(0,1)^T=1$. Klasse 2 når $x_2\gt1$ – symmetrisk med eksemplet over.</p>` }] },

{ key: 'qda-rda', title: 'QDA og regularisert diskriminantanalyse', html: R`
<p><b>QDA</b> lar hver klasse ha sin egen kovarians $\Sigma_k$. Da faller ikke $\log|\Sigma_k|$ og $x^T\Sigma_k^{-1}x$ bort, og
$$\delta_k(x)=-\tfrac12\log|\Sigma_k|-\tfrac12(x-\mu_k)^T\Sigma_k^{-1}(x-\mu_k)+\log\pi_k,$$
som er <b>kvadratisk</b> i $x$. Grensene er kjeglesnitt (ellipser, parabler, hyperbler).</p>
<p><b>Antall parametre</b> (utover $K-1$ a priori-sannsynligheter og $Kp$ forventninger):</p>
<table><thead><tr><th></th><th>Kovariansparametre</th><th>$p=10$, $K=3$</th></tr></thead><tbody>
<tr><td>LDA</td><td>$p(p+1)/2$</td><td>55</td></tr><tr><td>QDA</td><td>$K\,p(p+1)/2$</td><td>165</td></tr></tbody></table>
<p>Med mange kovariater og få observasjoner per klasse får QDA svært høy varians. <b>Regularisert diskriminantanalyse</b> (ESL 4.3.1) er et kompromiss:
$$\hat\Sigma_k(\alpha)=\alpha\hat\Sigma_k+(1-\alpha)\hat\Sigma,\qquad\alpha\in[0,1],$$
der $\alpha=1$ er QDA og $\alpha=0$ er LDA. Man kan også krympe $\hat\Sigma$ mot en skalar: $\hat\Sigma(\gamma)=\gamma\hat\Sigma+(1-\gamma)\hat\sigma^2\bI$. Begge parametrene velges med kryssvalidering – samme logikk som ridge i modul 3.</p>
<p><b>Når vinner hvem?</b> LDA er ofte bedre enn QDA selv når kovariansene er litt ulike, fordi den lavere variansen veier opp for biasen. Prøv den interaktive modellen «LDA og QDA i to dimensjoner» under fanen Interaktiv modell.</p>
<div data-ov="qdapar"></div><div data-lab="ldaqda"></div><div data-prob="g-ldapar"></div>`,
checks: [
{ id: 'qdapar', q: R`<p>Hvor mange kovariansparametre estimerer QDA med $K=4$ klasser og $p=5$ kovariater?</p>`, ans: [{ l: 'Antall', v: 60, tol: 0 }], hint: R`Hver $\Sigma_k$ har $p(p+1)/2$ frie elementer.`, sol: R`<p>$4\cdot\frac{5\cdot6}{2}=60$. LDA ville hatt 15.</p>` }] },

{ key: 'indikator', title: 'Regresjon på indikatormatrisen og maskering (ESL 4.2)', html: R`
<p>En naiv tilnærming: kod klassen som $K$ indikatorvariabler $Y_k=I(G=k)$, tilpass minste kvadrater for hver og klassifiser til den med størst $\hat Y_k(x)$.</p>
<ul>
<li>Fordel: enkelt, og $\sum_k\hat Y_k(x)=1$ for alle $x$ (hvis modellen har skjæringsledd).</li>
<li>Ulempe 1: $\hat Y_k(x)$ kan være negativ eller over 1 – det er ikke sannsynligheter.</li>
<li>Ulempe 2 – <b>maskering</b>: med $K\ge3$ klasser på rad langs en akse (f.eks. sentrert i $-1$, $0$ og $1$) blir den lineære tilpasningen for midtklassen nesten flat. Midtklassen vinner da aldri og «maskeres» bort, selv om den er godt separert. Løsningen er å legge til polynomledd (opptil grad $K-1$), eller bruke LDA/logistisk regresjon.</li>
</ul>
<p>For <b>to klasser</b> gir indikatorregresjonen samme <i>retning</i> som LDA (ESL 4.2, ukeoppgave), men en annen terskel når $N_1\ne N_2$.</p>
<div data-ov="mask"></div>`,
checks: [
{ id: 'mask', q: R`<p>Tre klasser ligger langs $x$-aksen med forventninger $-2$, $0$ og $2$. Hva skjer typisk med lineær regresjon på indikatormatrisen?</p>`, opts: [R`Den klassifiserer perfekt`, R`Midtklassen får en nesten flat tilpasset funksjon og blir sjelden eller aldri valgt`, R`Den gir de samme grensene som LDA`, R`Den kan ikke tilpasses`], a: 1, sol: R`<p>Dette er maskering. Indikatoren for midtklassen er 1 i midten og 0 i begge ender – en lineær funksjon av $x$ kan ikke fange det, så tilpasningen blir omtrent konstant ($\approx1/3$) og taper alltid mot en av de andre.</p>` }] },

{ key: 'logit-modell', title: 'Logistisk regresjon: modell, likelihood, score og Hesse-matrise', html: R`
<p>For to klasser koder vi $y_i\in\{0,1\}$ og modellerer
$$p(x;\beta)=\Pr(Y=1\mid X=x)=\frac{e^{\beta^Tx}}{1+e^{\beta^Tx}},\qquad\log\frac{p(x)}{1-p(x)}=\beta^Tx,$$
der $x$ inneholder et 1-tall for skjæringsleddet.</p>
<div class="deriv">
<p><b>Log-likelihood.</b> $y_i$ er Bernoulli($p_i$), så $L(\beta)=\prod_ip_i^{y_i}(1-p_i)^{1-y_i}$ og
$$\ell(\beta)=\sum_i\big[y_i\log p_i+(1-y_i)\log(1-p_i)\big]=\sum_i\big[y_i\beta^Tx_i-\log(1+e^{\beta^Tx_i})\big].$$
Siste likhet: $\log p_i-\log(1-p_i)=\beta^Tx_i$ og $\log(1-p_i)=-\log(1+e^{\beta^Tx_i})$.</p>
<p><b>Score (gradient).</b> $\frac{\partial}{\partial\beta}\log(1+e^{\beta^Tx_i})=\frac{e^{\beta^Tx_i}}{1+e^{\beta^Tx_i}}x_i=p_ix_i$, så
$$\frac{\partial\ell}{\partial\beta}=\sum_ix_i(y_i-p_i)=\bX^T(\by-\mathbf p).$$</p>
<p><b>Hesse-matrise.</b> $\frac{\partial p_i}{\partial\beta}=p_i(1-p_i)x_i$, så
$$\frac{\partial^2\ell}{\partial\beta\,\partial\beta^T}=-\sum_ip_i(1-p_i)x_ix_i^T=-\bX^T\bW\bX,\qquad\bW=\mathrm{diag}\big(p_i(1-p_i)\big).$$
Den er negativt semidefinitt, så $\ell$ er konkav: et lokalt maksimum er globalt.</p>
</div>
<p><b>Tolkning av score-likningen.</b> $\bX^T(\by-\hat{\mathbf p})=0$ betyr blant annet (første rad, skjæringsleddet) at $\sum_i\hat p_i=\sum_iy_i$: modellen treffer antall «1» i treningsdataene eksakt.</p>
<p><b>Når finnes ikke SME?</b> Hvis klassene kan skilles perfekt av et hyperplan, kan $\ell$ alltid økes ved å skalere opp $\beta$ – estimatene går mot $\pm\infty$. Dette ser du i den interaktive modellen når klassene er langt fra hverandre.</p>
<div data-ov="loglik"></div><div data-lab="logit"></div>`,
checks: [
{ id: 'loglik', q: R`<p>Data: $x=(-1,0,1,2)$ og $y=(0,1,0,1)$. Regn ut log-likelihooden i $\beta=(\beta_0,\beta_1)=(0,1)$.</p>`, ans: [{ l: R`$\ell(0,1)$`, v: -2.4466, tol: 0.003 }], hint: R`$p_i=1/(1+e^{-x_i})$: $(0{,}269;\,0{,}5;\,0{,}731;\,0{,}881)$. Bruk $\log(1-p_i)$ når $y_i=0$ og $\log p_i$ når $y_i=1$.`,
  sol: R`<p>$\ell=\log(1-0{,}269)+\log0{,}5+\log(1-0{,}731)+\log0{,}881=-0{,}313-0{,}693-1{,}313-0{,}127=-2{,}447$.</p>` }] },

{ key: 'irls', title: 'Newton–Raphson (IRLS) regnet ut for hånd', html: R`
<p>Newtons metode oppdaterer $\beta^{\text{ny}}=\beta^{\text{gml}}+(\bX^T\bW\bX)^{-1}\bX^T(\by-\mathbf p)$. Skrevet om:
$$\beta^{\text{ny}}=(\bX^T\bW\bX)^{-1}\bX^T\bW\mathbf z,\qquad\mathbf z=\bX\beta^{\text{gml}}+\bW^{-1}(\by-\mathbf p),$$
altså en <b>vektet minste kvadraters</b> regresjon av en «justert respons» $\mathbf z$ – derav navnet IRLS (iteratively reweighted least squares).</p>
<div class="deriv">
<p><b>Data:</b> $x=(-1,0,1,2)$, $y=(0,1,0,1)$, start i $\beta=(0,0)$.</p>
<p><b>Steg 1:</b> alle $p_i=0{,}5$, så $w_i=0{,}25$ og $\by-\mathbf p=(-0{,}5;\,0{,}5;\,-0{,}5;\,0{,}5)$.</p>
<p><b>Steg 2 – gradient:</b> $\bX^T(\by-\mathbf p)=\begin{pmatrix}\sum(y_i-p_i)\\\sum x_i(y_i-p_i)\end{pmatrix}=\begin{pmatrix}0\\0{,}5+0-0{,}5+1\end{pmatrix}=\begin{pmatrix}0\\1\end{pmatrix}$.</p>
<p><b>Steg 3 – Hesse:</b> $\bX^T\bX=\begin{pmatrix}4&2\\2&6\end{pmatrix}$, så $\bX^T\bW\bX=0{,}25\bX^T\bX=\begin{pmatrix}1&0{,}5\\0{,}5&1{,}5\end{pmatrix}$, $\det=1{,}25$.</p>
<p><b>Steg 4 – Newton-steg:</b> $\frac1{1{,}25}\begin{pmatrix}1{,}5&-0{,}5\\-0{,}5&1\end{pmatrix}\begin{pmatrix}0\\1\end{pmatrix}=\begin{pmatrix}-0{,}4\\0{,}8\end{pmatrix}$. Ny $\beta=(-0{,}4;\,0{,}8)$, og $\ell$ øker fra $-2{,}773$ til $-2{,}353$.</p>
<p><b>Videre:</b> neste steg gir $(-0{,}452;\,0{,}904)$, deretter $(-0{,}454;\,0{,}908)$ – konvergens etter 3–4 iterasjoner, $\hat\ell=-2{,}347$. Newton konvergerer kvadratisk nær løsningen.</p>
</div>
<p><b>Startverdi:</b> $\beta=0$ er et godt valg; algoritmen konvergerer nesten alltid fordi $\ell$ er konkav (unntak: separerbare data). <b>Standardfeil</b> fås fra den inverse Hesse-matrisen i løsningen: $\widehat{\Var}(\hat\beta)=(\bX^T\hat\bW\bX)^{-1}$.</p>
<div data-ov="irls1"></div><div data-ov="irls2"></div>`,
checks: [
{ id: 'irls1', q: R`<p>Ved $\beta=(0,0)$: hva er vektene $w_i$ og diagonalen i $\bW$ for hver observasjon, uansett data?</p>`, ans: [{ l: '$w_i$', v: 0.25 }], hint: R`$w_i=p_i(1-p_i)$ og $p_i=0{,}5$.`, sol: R`<p>$0{,}5\cdot0{,}5=0{,}25$. Derfor er første Newton-steg alltid $4(\bX^T\bX)^{-1}\bX^T(\by-\frac12\mathbf1)$ – en vanlig minste kvadraters regresjon!</p>` },
{ id: 'irls2', q: R`<p>Med SME-en $\hat\beta=(-0{,}454;\,0{,}908)$: med hvilken faktor endres oddsen for $Y=1$ når $x$ øker med 1?</p>`, ans: [{ l: 'Faktor', v: Math.exp(0.9082) }], hint: R`Oddsratio $=e^{\hat\beta_1}$.`, sol: R`<p>$e^{0{,}908}=2{,}48$: oddsen blir ca. 2,5 ganger så stor.</p>` }] },

{ key: 'tolkning', title: 'Tolkning og inferens: oddsratio, Wald-test og devians', html: R`
<ul>
<li><b>Koeffisient:</b> $\beta_j$ er endringen i log-odds når $x_j$ øker med én enhet og de andre holdes fast. $e^{\beta_j}$ er <b>oddsratioen</b>. Sannsynligheten endres ikke med en fast faktor – effekten på $p$ er størst nær $p=0{,}5$ (der helningen til den logistiske kurven er $\beta_j/4$).</li>
<li><b>Wald-test:</b> $z_j=\hat\beta_j/\widehat{\mathrm{SE}}(\hat\beta_j)$ er tilnærmet $N(0,1)$ under $H_0:\beta_j=0$. Konfidensintervall: $\hat\beta_j\pm1{,}96\,\widehat{\mathrm{SE}}$, og for oddsratioen $e^{\hat\beta_j\pm1{,}96\widehat{\mathrm{SE}}}$.</li>
<li><b>Devians:</b> $D=-2\ell(\hat\beta)$. For nøstede modeller er $D_{\text{liten}}-D_{\text{stor}}$ tilnærmet $\chi^2$ med antall ekstra parametre som frihetsgrader (likelihood-ratio-test).</li>
<li><b>Sør-afrikansk hjertesykdom (ESL 4.4.2):</b> i den fulle modellen er blodtrykk ikke signifikant, selv om det marginalt henger sammen med sykdom – det er korrelert med andre risikofaktorer. Samme lærdom som kollinearitet i lineær regresjon: tolk koeffisienter <i>gitt de andre</i>.</li>
</ul>
<div data-ov="wald"></div><div data-ov="slope"></div><div data-prob="g-odds"></div><div data-prob="g-logp"></div>`,
checks: [
{ id: 'wald', q: R`<p>$\hat\beta_j=0{,}62$ med $\widehat{\mathrm{SE}}=0{,}25$. Finn nedre og øvre grense i et 95 % konfidensintervall for oddsratioen $e^{\beta_j}$.</p>`, ans: [{ l: 'Nedre', v: Math.exp(0.62 - 1.96 * 0.25) }, { l: 'Øvre', v: Math.exp(0.62 + 1.96 * 0.25) }], hint: R`Lag intervallet for $\beta_j$ først og ta eksponentialfunksjonen av grensene.`,
  sol: R`<p>$0{,}62\pm0{,}49=[0{,}13;\,1{,}11]$, så $[e^{0{,}13};\,e^{1{,}11}]=[1{,}139;\,3{,}034]$. Intervallet inneholder ikke 1, så effekten er signifikant på 5 %-nivå.</p>` },
{ id: 'slope', q: R`<p>Hva er helningen $\partial p/\partial x_j$ i et punkt der $p=0{,}5$, når $\beta_j=2$?</p>`, ans: [{ l: 'Helning', v: 0.5 }], hint: R`$\partial p/\partial x_j=p(1-p)\beta_j$.`, sol: R`<p>$0{,}5\cdot0{,}5\cdot2=0{,}5$. Der $p$ er nær 0 eller 1, er effekten på sannsynligheten mye mindre.</p>` }] },

{ key: 'multinom', title: 'Flere klasser og L1-regularisert logistisk regresjon', html: R`
<p><b>Multinomisk logistisk regresjon.</b> Med $K$ klasser og klasse $K$ som referanse:
$$\log\frac{\Pr(G=k\mid x)}{\Pr(G=K\mid x)}=\beta_{k0}+\beta_k^Tx,\quad k=1,\dots,K-1,\qquad\Pr(G=k\mid x)=\frac{e^{\beta_{k0}+\beta_k^Tx}}{1+\sum_{l=1}^{K-1}e^{\beta_{l0}+\beta_l^Tx}}.$$
Valget av referanseklasse påvirker parametrene, men ikke sannsynlighetene. Antall parametre: $(K-1)(p+1)$.</p>
<p><b>L1-regularisering (ESL 4.4.4).</b> Maksimer $\sum_i\big[y_i\beta^Tx_i-\log(1+e^{\beta^Tx_i})\big]-\lambda\sum_{j\ge1}|\beta_j|$. Akkurat som lasso i modul 3 gir dette variabelseleksjon; skjæringsleddet straffes ikke, kovariatene standardiseres, og $\lambda$ velges med kryssvalidering (i R: <code>glmnet(x, y, family = "binomial")</code>). Løsningsstien er stykkevis glatt i stedet for stykkevis lineær.</p>
<div data-ov="multipar"></div>`,
checks: [
{ id: 'multipar', q: R`<p>Hvor mange parametre har multinomisk logistisk regresjon med $K=4$ klasser og $p=6$ kovariater?</p>`, ans: [{ l: 'Antall', v: 21, tol: 0 }], hint: R`$(K-1)(p+1)$.`, sol: R`<p>$3\cdot7=21$.</p>` }] },

{ key: 'lda-vs-logit', title: 'Logistisk regresjon eller LDA? (ESL 4.4.5)', html: R`
<p>Begge gir lineær log-odds: $\log\frac{\Pr(G=k\mid x)}{\Pr(G=K\mid x)}=\alpha_{k0}+\alpha_k^Tx$. Forskjellen ligger i hva som maksimeres.</p>
<table><thead><tr><th></th><th>Logistisk regresjon</th><th>LDA</th></tr></thead><tbody>
<tr><td>Modellerer</td><td>bare $\Pr(G\mid X)$</td><td>hele den simultane fordelingen $\Pr(X,G)$</td></tr>
<tr><td>Likelihood</td><td>betinget</td><td>full (betinget × marginal for $X$)</td></tr>
<tr><td>Antakelse om $X$</td><td>ingen</td><td>normal i hver klasse, felles $\Sigma$</td></tr>
<tr><td>Hvis antakelsen holder</td><td>litt større varians (ca. 30 % i ESLs eksempel)</td><td>mest effektiv</td></tr>
<tr><td>Uteliggere i $X$</td><td>robust</td><td>sårbar (påvirker $\hat\Sigma$)</td></tr>
<tr><td>Separerbare data</td><td>SME finnes ikke</td><td>fungerer fint</td></tr>
<tr><td>Kvalitative kovariater</td><td>naturlig</td><td>bryter normalitet</td></tr></tbody></table>
<p><b>Praktisk råd fra ESL:</b> de gir ofte svært like resultater. Logistisk regresjon er tryggere når normalitetsantakelsen er tvilsom; LDA kan være bedre med få observasjoner eller godt separerte klasser.</p>
<div data-ov="lvl"></div>`,
checks: [
{ id: 'lvl', q: R`<p>Klassene i treningsdataene er perfekt separerbare. Hvilken metode får problemer?</p>`, opts: [R`LDA`, R`Logistisk regresjon (SME finnes ikke)`, R`Begge`, R`Ingen av dem`], a: 1, sol: R`<p>Logistisk regresjon: log-likelihooden kan alltid økes ved å skalere opp $\beta$, så estimatene divergerer. LDA estimerer forventninger og kovarians og påvirkes ikke på samme måte. (Regularisering, f.eks. L1 eller L2, løser problemet for logistisk regresjon.)</p>` }] },

{ key: 'evaluering', title: 'Evaluering: forvekslingsmatrise, terskel, ROC og AUC regnet ut', html: R`
<p>En klassifikator som gir en skår (f.eks. $\hat p(x)$) blir en regel først når vi velger en terskel $t$: «positiv hvis skår $\gt t$».</p>
<div class="deriv">
<p><b>Eksempel:</b> fire positive med skår $0{,}9;\ 0{,}8;\ 0{,}55;\ 0{,}4$ og fem negative med skår $0{,}7;\ 0{,}35;\ 0{,}3;\ 0{,}2;\ 0{,}1$.</p>
<p><b>Terskel 0,5:</b> sanne positive 3 av 4 (TPR $=0{,}75$), falske positive 1 av 5 (FPR $=0{,}2$).</p>
<p><b>Terskel 0,3:</b> alle fire positive er over (TPR $=1$), og to negative er over 0,3 (0,7 og 0,35), så FPR $=0{,}4$.</p>
<p><b>ROC-kurven</b> er alle punktene (FPR, TPR) når terskelen går fra $\infty$ til $-\infty$.</p>
<p><b>AUC</b> = sannsynligheten for at en tilfeldig positiv har høyere skår enn en tilfeldig negativ. Tell parene: av $4\cdot5=20$ par er det bare to der den negative vinner (0,7 slår 0,55 og 0,4). AUC $=18/20=0{,}9$.</p>
</div>
<ul><li><b>Sensitivitet</b> = TPR = TP/(TP+FN). <b>Spesifisitet</b> = 1 − FPR = TN/(TN+FP). <b>Presisjon</b> = TP/(TP+FP).</li>
<li>Terskel 0,5 minimerer feilraten bare når $\hat p$ er godt kalibrert og feiltypene koster like mye. Er falske negative dyrere (f.eks. sykdom), senk terskelen.</li>
<li>Med sjeldne positive kan treffsikkerheten være høy selv for en ubrukelig klassifikator («alltid negativ»). Se på sensitivitet, presisjon og AUC.</li></ul>
<div data-ov="auc"></div><div data-ov="tpr"></div><div data-lab="roc"></div><div data-prob="g-conf"></div>`,
checks: [
{ id: 'auc', errs: [{ v: 1 / 3, m: R`Du har talt parene der den <i>negative</i> vinner. AUC teller der den positive har høyest skår.` }], q: R`<p>Tre positive har skår $0{,}9;\ 0{,}6;\ 0{,}3$ og tre negative har $0{,}7;\ 0{,}4;\ 0{,}2$. Finn AUC.</p>`, ans: [{ l: 'AUC', v: 6 / 9, tol: 0.01 }], hint: R`Tell, for hvert av de 9 parene (positiv, negativ), om den positive har høyest skår.`,
  sol: R`<p>0,9 slår alle tre (3), 0,6 slår 0,4 og 0,2 (2), 0,3 slår 0,2 (1). Til sammen 6 av 9: AUC $=0{,}667$.</p>` },
{ id: 'tpr', q: R`<p>Med skårene i eksemplet over (fire positive, fem negative): hva er TPR og FPR med terskel 0,6?</p>`, ans: [{ l: 'TPR', v: 0.5 }, { l: 'FPR', v: 0.2 }], hint: R`Positive over 0,6: 0,9 og 0,8. Negative over 0,6: 0,7.`, sol: R`<p>TPR $=2/4=0{,}5$, FPR $=1/5=0{,}2$.</p>` }] },

{ key: 'misforstaelser', title: 'Vanlige misforståelser', html: R`
<ul>
<li><b>«LDA forutsetter at klassene har samme forventning.»</b> Nei – samme <i>kovarians</i>. Forventningene er forskjellige; det er hele poenget.</li>
<li><b>«$e^{\beta_j}$ er endringen i sannsynlighet.»</b> Nei – det er faktoren oddsen ganges med.</li>
<li><b>«QDA er alltid bedre fordi den er mer fleksibel.»</b> Bare med nok data. Ellers vinner LDA på lavere varians.</li>
<li><b>«Høy treffsikkerhet betyr god klassifikator.»</b> Ikke med skjeve klasser – sammenlign med «alltid flertallsklassen».</li>
<li><b>«Logistisk regresjon gir alltid et svar.»</b> Ikke med separerbare data uten regularisering.</li>
<li><b>«Indikatorregresjon og LDA er like.»</b> Retningen er lik for to klasser, men terskelen og egenskapene (maskering for $K\ge3$) er forskjellige.</li>
</ul>` }
]
};
})();
