/* Grundig gjennomgang, modul 5 (id m06): basisutvidelser og splines, ESL 5.1–5.5.
   Talleksemplene er kontrollert i Python. */
(function () {
const R = String.raw;
window.STK.deep.m06 = {
intro: R`Splines fra grunnen av: hvorfor vi utvider basisen, hvordan stykkevise polynomer limes sammen, hvor mange frihetsgrader hver variant har, og hvordan glattende splines blir en lineær glatter der $\lambda$ styrer kompleksiteten. Underveis regner du på frihetsgrader, basisfunksjoner, en liten glatter for hånd og LOOCV-snarveien.`,
sections: [
{ key: 'basis', title: 'Basisutvidelser: lineær modell i nye variabler', html: R`
<p>Idé: erstatt $X$ med transformerte variabler $h_1(X),\dots,h_M(X)$ og tilpass en <b>lineær</b> modell i dem:
$$f(X)=\sum_{m=1}^M\beta_mh_m(X).$$
Modellen er ikke-lineær i $X$, men lineær i $\beta$ – så alt fra modul 2 (minste kvadrater, hattmatrise, standardfeil) og modul 3 (ridge, CV) gjelder direkte, med designmatrisen $\mathbf B$ der $B_{im}=h_m(x_i)$.</p>
<ul><li>$h_m(X)=X^m$: polynomregresjon. Globalt: et punkt langt unna påvirker tilpasningen overalt, og endene «vifter» ut.</li>
<li>$h_m(X)=I(L_m\le X\lt U_m)$: stykkevis konstant.</li>
<li>Stykkevise polynomer og splines: lokale, fleksible og glatte – temaet i resten av modulen.</li></ul>
<p>Tre måter å styre kompleksiteten på (ESL 5.1): <b>begrensning</b> (velg få basisfunksjoner, f.eks. additivitet), <b>seleksjon</b> (ta med bare de som bidrar, som i modul 3) og <b>regularisering</b> (ta med mange, men straff koeffisientene – glattende splines).</p>
<div data-ov="b1"></div>`,
checks: [{ id: 'b1', q: R`<p>Hvorfor kan vi bruke minste kvadrater for en basisutvidelse $f(x)=\sum_m\beta_mh_m(x)$?</p>`, opts: [R`Fordi $h_m$ alltid er lineære`, R`Fordi modellen er lineær i parametrene $\beta$, selv om den er ikke-lineær i $x$`, R`Fordi $x$ er normalfordelt`, R`Det kan vi ikke; vi må bruke Newton–Raphson`], a: 1, sol: R`<p>Minste kvadrater krever bare at $f$ er lineær i parametrene: $\hat\beta=(\mathbf B^T\mathbf B)^{-1}\mathbf B^T\by$.</p>` }] },

{ key: 'stykkevis', title: 'Stykkevise polynomer og kontinuitetsbetingelser, regnet med frihetsgrader', html: R`
<p>Del aksen med knuter $\xi_1\lt\dots\lt\xi_K$ i $K+1$ intervaller og tilpass et polynom av grad $M-1$ i hvert ($M$ = orden; kubisk betyr $M=4$).</p>
<div class="deriv">
<p><b>Tell parametre.</b> Uten betingelser: $(K+1)\cdot M$ parametre.</p>
<p><b>Legg på betingelser.</b> Ved hver knute krever vi at funksjonen og de $M-2$ første deriverte er kontinuerlige: $M-1$ betingelser per knute.</p>
<p><b>Resultat:</b> $(K+1)M-K(M-1)=M+K$ frihetsgrader. For kubisk spline: $K+4$.</p>
<p><b>Eksempel:</b> to knuter, kubisk: $3\cdot4=12$ parametre, $2\cdot3=6$ betingelser, $12-6=6=K+4$. ✓</p>
</div>
<p>Hvorfor stoppe ved kontinuerlig andrederivert? Øyet ser ikke diskontinuitet i tredjederiverte, og kubiske splines er de laveste der knutene er usynlige. Høyere orden gir sjelden noe ekstra.</p>
<div data-ov="s1"></div><div data-ov="s2"></div><div data-prob="g-sdf"></div>`,
checks: [
{ id: 's1', errs: [{ v: 24, m: R`$(K+1)M=24$ er antall parametre <i>før</i> kontinuitetsbetingelsene. Trekk fra $K(M-1)=15$.` }, { v: 5, m: R`Husk at kubisk betyr orden $M=4$, ikke 3.` }], q: R`<p>Hvor mange frihetsgrader har en kubisk spline med $K=5$ indre knuter?</p>`, ans: [{ l: 'df', v: 9, tol: 0 }], hint: R`$M+K$ med $M=4$.`, sol: R`<p>$4+5=9$.</p>` },
{ id: 's2', q: R`<p>En stykkevis <i>lineær</i> funksjon ($M=2$) som er kontinuerlig, med $K=3$ knuter: hvor mange frihetsgrader?</p>`, ans: [{ l: 'df', v: 5, tol: 0 }], hint: R`$(K+1)M-K(M-1)$.`, sol: R`<p>$4\cdot2-3\cdot1=5=M+K$.</p>` }] },

{ key: 'trunkert', title: 'Den trunkerte potensbasisen og B-splines', html: R`
<p>En basis for kubiske splines med knuter $\xi_1,\dots,\xi_K$:
$$h_1=1,\ h_2=x,\ h_3=x^2,\ h_4=x^3,\qquad h_{4+k}(x)=(x-\xi_k)_+^3,\ k=1,\dots,K,$$
der $(u)_+=\max(u,0)$. Det er $K+4$ funksjoner – stemmer med tellingen.</p>
<p><b>Hvorfor fungerer $(x-\xi_k)_+^3$?</b> Den er null til venstre for $\xi_k$ og $(x-\xi_k)^3$ til høyre. I $\xi_k$ er funksjonen, førstederivert ($3(x-\xi_k)^2$) og andrederivert ($6(x-\xi_k)$) alle 0 fra begge sider – kontinuerlige. Tredjederiverte hopper fra 0 til 6. Koeffisienten $\beta_{4+k}$ styrer altså hvor mye kurven «knekker» i tredjederiverte i knuten.</p>
<div class="deriv"><p><b>Eksempel:</b> knuter $1$ og $2$, $\beta=(1;\,0{,}5;\,0;\,0;\,2;\,-1)$. I $x=2{,}5$:
$h=(1;\ 2{,}5;\ 6{,}25;\ 15{,}625;\ (1{,}5)^3=3{,}375;\ (0{,}5)^3=0{,}125)$ og
$f(2{,}5)=1+1{,}25+2\cdot3{,}375-0{,}125=8{,}875$.</p></div>
<p><b>B-splines</b> (ESL kap. 5, appendiks) spenner ut samme rom, men hver basisfunksjon er null utenfor $M$ nabointervaller. Det gir en godt kondisjonert $\mathbf B^T\mathbf B$ (båndmatrise), mens den trunkerte potensbasisen er numerisk ustabil. I R: <code>bs(x, knots = ...)</code> og <code>ns(x, knots = ...)</code> i pakken splines.</p>
<div data-ov="t1"></div><div data-prob="g-trunc"></div><div data-prob="g-knotcoef"></div>`,
checks: [{ id: 't1', q: R`<p>Samme basis og $\beta$ som i eksemplet. Regn ut $f(1{,}5)$.</p>`, ans: [{ l: R`$f(1{,}5)$`, v: 1 + 0.75 + 2 * 0.125 }], hint: R`Bare knuten i 1 er aktiv: $(1{,}5-1)_+^3=0{,}125$, og $(1{,}5-2)_+^3=0$.`, sol: R`<p>$1+0{,}5\cdot1{,}5+2\cdot0{,}125-1\cdot0=1+0{,}75+0{,}25=2$.</p>` }] },

{ key: 'naturlig', title: 'Naturlige kubiske splines: hvorfor og hvor mange frihetsgrader', html: R`
<p><b>Problemet ved kantene:</b> utenfor ytterste knute er en kubisk spline et fritt kubisk polynom, som tilpasses med få datapunkter. Variansen til $\hat f(x)$ eksploderer ved endene (ESL fig. 5.3).</p>
<p><b>Løsning:</b> krev at funksjonen er <b>lineær</b> utenfor randknutene. Det er to ekstra betingelser i hver ende (andre- og tredjederiverte lik null), altså 4 betingelser.</p>
<div class="deriv"><p><b>Frihetsgrader:</b> en kubisk spline med $K$ knuter har $K+4$ df; minus 4 gir $K$ df for en naturlig kubisk spline med $K$ knuter (der de to ytterste regnes med blant knutene).</p></div>
<p>Den frigjorte kompleksiteten kan brukes på flere knuter i midten. Prisen er litt bias ved kantene hvis sann $f$ krummer der – men det er sjelden vi har data til å avsløre det uansett.</p>
<div data-ov="n1"></div><div data-ov="n2"></div>`,
checks: [
{ id: 'n1', q: R`<p>Du vil ha 6 frihetsgrader. Hvor mange knuter bruker en naturlig kubisk spline (der randknutene er med i tellingen)?</p>`, ans: [{ l: 'Knuter', v: 6, tol: 0 }], hint: R`Naturlig kubisk spline: df $=K$.`, sol: R`<p>$K=6$. En vanlig kubisk spline med 6 df ville bare hatt 2 knuter.</p>` },
{ id: 'n2', q: R`<p>Hvorfor er variansen til en vanlig kubisk spline stor ved endene?</p>`, opts: [R`Fordi knutene ligger der`, R`Fordi et fritt kubisk polynom tilpasses utenfor ytterste knute med få observasjoner`, R`Fordi støyen er større der`, R`Fordi $\lambda$ er for stor`], a: 1, sol: R`<p>Utenfor randknutene er det lite data, og et kubisk polynom kan svinge mye. Lineær ekstrapolasjon (naturlig spline) demper dette.</p>` }] },

{ key: 'glattende', title: 'Glattende splines: kriteriet og hvorfor løsningen er en naturlig spline', html: R`
<p>Unngå knutevalget helt: minimer over <i>alle</i> to ganger deriverbare funksjoner
$$\mathrm{RSS}(f,\lambda)=\sum_{i=1}^N\big(y_i-f(x_i)\big)^2+\lambda\int\big(f''(t)\big)^2dt.$$</p>
<ul><li>Første ledd: tilpasning til data.</li><li>Andre ledd: straff for krumning.</li>
<li>$\lambda=0$: enhver funksjon som interpolerer dataene (svært ujevn). $\lambda=\infty$: $f''\equiv0$, altså minste kvadraters <b>rette linje</b>.</li></ul>
<div class="deriv"><p><b>Resultat (ESL 5.4, øv. 5.7):</b> minimeringen har en entydig løsning som er en <b>naturlig kubisk spline med knuter i alle unike $x_i$</b>.</p>
<p><b>Skisse:</b> ta en vilkårlig $\tilde f$. La $f$ være den naturlige kubiske splinen som interpolerer $\tilde f(x_i)$ i alle $x_i$. Da har de samme RSS-ledd, og man kan vise (delvis integrasjon) at $\int(f'')^2\le\int(\tilde f'')^2$. Altså er det aldri dårligere å bruke en naturlig spline.</p>
<p><b>Konsekvens:</b> skriv $f(x)=\sum_{j=1}^NN_j(x)\theta_j$ med naturlig spline-basis $N_j$. Kriteriet blir
$$(\by-\mathbf N\theta)^T(\by-\mathbf N\theta)+\lambda\theta^T\mathbf\Omega_N\theta,\qquad\{\mathbf\Omega_N\}_{jk}=\int N_j''(t)N_k''(t)dt,$$
og løsningen er en generalisert ridge: $\hat\theta=(\mathbf N^T\mathbf N+\lambda\mathbf\Omega_N)^{-1}\mathbf N^T\by$.</p></div>
<p>Selv om modellen har $N$ parametre, holdes den i sjakk av straffen – akkurat som ridge i modul 3.</p>
<div data-ov="g1"></div>`,
checks: [{ id: 'g1', q: R`<p>Hva blir den glattende splinen når $\lambda\to\infty$?</p>`, opts: [R`Gjennomsnittet $\bar y$`, R`Minste kvadraters rette linje`, R`En interpolerende spline`, R`Null`], a: 1, sol: R`<p>Straffen tvinger $f''=0$, så $f$ er lineær, og blant lineære funksjoner er det minste kvadraters linje som minimerer RSS. Merk: lineære funksjoner straffes ikke i det hele tatt.</p>` }] },

{ key: 'glatter', title: 'Glattematrisen $\mathbf S_\lambda$ og effektive frihetsgrader – et lite eksempel for hånd', html: R`
<p>De tilpassede verdiene er lineære i $\by$: $\hat{\mathbf f}=\mathbf N(\mathbf N^T\mathbf N+\lambda\mathbf\Omega_N)^{-1}\mathbf N^T\by=\mathbf S_\lambda\by$. Analogt med hattmatrisen definerer vi
$$\mathrm{df}_\lambda=\tr(\mathbf S_\lambda).$$</p>
<p>For å kunne regne for hånd bruker vi en diskret versjon (Whittaker-glatter): $\mathbf B=\bI$ og straff på andre differanser, $\mathbf D=\begin{pmatrix}1&-2&1&0\\0&1&-2&1\end{pmatrix}$, så $\mathbf S_\lambda=(\bI+\lambda\mathbf D^T\mathbf D)^{-1}$. Dette er den samme strukturen som en glattende spline med like avstander.</p>
<div class="deriv"><p><b>Data:</b> $y=(1,3,2,4)$.</p>
<p><b>$\lambda=0$:</b> $\mathbf S=\bI$, $\hat f=y$, df $=4$.</p>
<p><b>$\lambda=1$:</b> $\hat f=(1{,}273;\ 2{,}182;\ 2{,}818;\ 3{,}727)$, diagonal $(0{,}788;\ 0{,}424;\ 0{,}424;\ 0{,}788)$, df $=2{,}424$.</p>
<p><b>$\lambda=10$:</b> $\hat f=(1{,}297;\ 2{,}109;\ 2{,}891;\ 3{,}703)$, df $=2{,}058$.</p>
<p><b>$\lambda\to\infty$:</b> linjen $(1{,}3;\ 2{,}1;\ 2{,}9;\ 3{,}7)$, df $=2$.</p></div>
<p><b>Egenverdier:</b> $\mathbf D^T\mathbf D$ har egenverdier $d=(0,0,2,10)$. Da er $\mathbf S_\lambda$ sine egenverdier $1/(1+\lambda d_k)$ og
$$\mathrm{df}_\lambda=\sum_k\frac1{1+\lambda d_k}=1+1+\frac1{1+2\lambda}+\frac1{1+10\lambda}.$$
For $\lambda=1$: $2+\frac13+\frac1{11}=2{,}424$ ✓. De to egenverdiene lik 0 svarer til konstant og lineær trend – de straffes aldri. Glatteren <b>krymper</b> komponentene med mye krumning, slik ridge krymper små hovedkomponenter.</p>
<div data-ov="d1"></div><div data-ov="d2"></div><div data-lab="spline"></div>`,
checks: [
{ id: 'd1', q: R`<p>Bruk egenverdiformelen: hva er $\mathrm{df}_\lambda$ for $\lambda=0{,}5$?</p>`, ans: [{ l: 'df', v: 2 + 1 / 2 + 1 / 6 }], hint: R`$2+\frac1{1+2\lambda}+\frac1{1+10\lambda}$.`, sol: R`<p>$2+\frac12+\frac16=2{,}667$.</p>` },
{ id: 'd2', q: R`<p>Hvilke frihetsgrader kan en glattende spline aldri komme under, uansett $\lambda$?</p>`, ans: [{ l: 'Minste df', v: 2, tol: 0 }], hint: R`Hvilke funksjoner straffes ikke av $\int(f'')^2$?`, sol: R`<p>2: konstant og lineær del straffes ikke, så $\mathbf S_\lambda$ har alltid to egenverdier lik 1.</p>` }] },

{ key: 'velge', title: 'Valg av $\lambda$: forhåndsvalgte df og LOOCV-snarveien', html: R`
<p><b>Angi df direkte:</b> fordi $\mathrm{df}_\lambda$ er monotont avtagende i $\lambda$, kan vi velge f.eks. df $=5$ og løse for $\lambda$ (i R: <code>smooth.spline(x, y, df = 5)</code>). Det gjør det enkelt å sammenligne med andre metoder.</p>
<div class="deriv"><p><b>LOOCV uten å tilpasse $N$ ganger.</b> For lineære glattere $\hat{\mathbf f}=\mathbf S_\lambda\by$ (som tilfredsstiller en enkel betingelse) gjelder
$$\mathrm{CV}(\lambda)=\frac1N\sum_{i=1}^N\big(y_i-\hat f^{(-i)}_\lambda(x_i)\big)^2=\frac1N\sum_{i=1}^N\left(\frac{y_i-\hat f_\lambda(x_i)}{1-S_\lambda(i,i)}\right)^2.$$
Samme formel som for lineær regresjon med $h_{ii}$. Punkter med stor $S_{ii}$ (de som trekker sin egen tilpasning mye) får residualen sin blåst opp.</p>
<p><b>I eksemplet</b> med $y=(1,3,2,4)$: $\lambda=1$ gir CV $=1{,}836$ og $\lambda=10$ gir CV $=1{,}383$. Mer glatting er bedre her.</p></div>
<p><b>GCV</b> erstatter $S_{ii}$ med gjennomsnittet $\tr(\mathbf S)/N$: $\mathrm{GCV}=\frac1N\sum\big(\frac{y_i-\hat f_i}{1-\tr(\mathbf S)/N}\big)^2$.</p>
<div data-ov="v1"></div><div data-ov="v2"></div>`,
checks: [
{ id: 'v1', errs: [{ v: (0.25+1+0.09)/3, m: R`Du har tatt gjennomsnittet av de kvadrerte residualene uten å dele på $1-S_{ii}$ – det er treningsfeilen, ikke LOOCV.` }], q: R`<p>Residualer $(0{,}5;\,-1;\,0{,}3)$ og diagonalelementer $S_{ii}=(0{,}5;\,0{,}6;\,0{,}4)$. Regn ut LOOCV.</p>`, ans: [{ l: 'CV', v: 2.5 }], hint: R`Del hver residual på $1-S_{ii}$, kvadrer og ta gjennomsnittet.`, sol: R`<p>$\frac{0{,}5}{0{,}5}=1$, $\frac{-1}{0{,}4}=-2{,}5$, $\frac{0{,}3}{0{,}6}=0{,}5$. CV $=\frac{1+6{,}25+0{,}25}3=2{,}5$.</p>` },
{ id: 'v2', q: R`<p>Samme residualer, men bruk GCV med $\tr(\mathbf S)/N=0{,}5$.</p>`, ans: [{ l: 'GCV', v: (0.25 + 1 + 0.09) / 3 / 0.25 }], hint: R`Alle nevnere blir $1-0{,}5$.`, sol: R`<p>$\frac13\cdot\frac{0{,}25+1+0{,}09}{0{,}25}=1{,}787$.</p>` }] },

{ key: 'biasvarians', title: 'Bias–varians for glattende splines', html: R`
<p>Siden $\hat{\mathbf f}=\mathbf S_\lambda\by$ og $\by=\mathbf f+\varepsilon$:</p>
<ul><li>$\E\hat{\mathbf f}=\mathbf S_\lambda\mathbf f$, så bias $=\mathbf S_\lambda\mathbf f-\mathbf f$.</li>
<li>$\Cov(\hat{\mathbf f})=\sigma^2\mathbf S_\lambda\mathbf S_\lambda^T$.</li></ul>
<p>Liten $\lambda$ (stor df): lav bias, høy varians – kurven følger støyen. Stor $\lambda$: høy bias, lav varians. ESL fig. 5.9 viser at df rundt 9 var best i et simulert eksempel, og at LOOCV-kurven gjenspeiler den sanne EPE-kurven. Prøv selv i den interaktive modellen «Splines».</p>
<div data-ov="bv1"></div>`,
checks: [{ id: 'bv1', q: R`<p>Hva er $\tr(\Cov(\hat{\mathbf f}))$ uttrykt med $\mathbf S_\lambda$?</p>`, opts: [R`$\sigma^2\tr(\mathbf S_\lambda)$`, R`$\sigma^2\tr(\mathbf S_\lambda\mathbf S_\lambda^T)$`, R`$\sigma^2N$`, R`$\tr(\mathbf S_\lambda)^2$`], a: 1, sol: R`<p>$\Cov(\mathbf S\by)=\mathbf S\Cov(\by)\mathbf S^T=\sigma^2\mathbf S\mathbf S^T$. For en projeksjon (vanlig regresjon) er dette $\sigma^2\tr(\mathbf H)=\sigma^2p$, men for en glatter er $\tr(\mathbf S\mathbf S^T)\lt\tr(\mathbf S)$.</p>` }] },

{ key: 'r-kode', title: 'I R og eksamensoppskrift', html: R`
<pre><code>library(splines)
fit1 &lt;- lm(y ~ bs(x, knots = c(25, 40, 60)))   # kubisk spline, K+4 df (inkl. konst.)
fit2 &lt;- lm(y ~ ns(x, df = 4))                   # naturlig kubisk spline
fit3 &lt;- smooth.spline(x, y, cv = TRUE)          # glattende spline, LOOCV
fit3$df; fit3$lambda</code></pre>
<p><b>Typiske eksamensspørsmål:</b></p>
<ol><li>Tell frihetsgrader for (naturlige) kubiske splines.</li><li>Skriv opp en basis og forklar hvorfor den gir kontinuitet.</li>
<li>Forklar kriteriet for glattende spline og grensetilfellene $\lambda=0,\infty$.</li>
<li>Definer $\mathrm{df}_\lambda=\tr(\mathbf S_\lambda)$ og forklar at den er mellom 2 og $N$.</li><li>Bruk LOOCV-formelen.</li></ol>` }
]
};
})();
