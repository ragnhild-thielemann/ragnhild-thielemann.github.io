/* Grundig gjennomgang, modul 9 (id m10): boosting, ESL 10.1–10.3 og 10.9.
   Talleksemplene er kontrollert i Python. */
(function () {
const R = String.raw;
window.STK.deep.m10 = {
intro: R`Boosting bygger en sterk modell av mange svake, men – i motsetning til bagging – <i>sekvensielt</i>: hver ny modell konsentrerer seg om det de forrige bommet på. Du regner AdaBoost-vektene for hånd, ser at boosting er en additiv modell tilpasset trinnvis, og kjører to runder med boosting av stumper på et lite datasett.`,
sections: [
{ key: 'adaboost', title: 'AdaBoost.M1: algoritmen linje for linje', html: R`
<p>To klasser kodet $y_i\in\{-1,1\}$ og en svak klassifikator $G(x)\in\{-1,1\}$ (f.eks. en stump).</p>
<div class="deriv"><ol>
<li>Start med like vekter $w_i=1/N$.</li>
<li>For $m=1,\dots,M$:
<ol type="a"><li>Tilpass $G_m$ til treningsdataene med vektene $w_i$.</li>
<li>Vektet feilrate: $\mathrm{err}_m=\frac{\sum_iw_iI(y_i\ne G_m(x_i))}{\sum_iw_i}$.</li>
<li>Stemmevekt: $\alpha_m=\log\frac{1-\mathrm{err}_m}{\mathrm{err}_m}$.</li>
<li>Oppdater: $w_i\leftarrow w_i\exp\big(\alpha_mI(y_i\ne G_m(x_i))\big)$.</li></ol></li>
<li>Endelig klassifikator: $G(x)=\mathrm{sign}\Big(\sum_{m=1}^M\alpha_mG_m(x)\Big)$.</li></ol></div>
<p><b>Tolkning:</b> klassifikatorer med lav feilrate får stor stemmevekt. Feilklassifiserte punkter får vekten ganget med $e^{\alpha_m}=\frac{1-\mathrm{err}_m}{\mathrm{err}_m}\gt1$, så neste klassifikator må ta dem mer på alvor. Riktige punkter beholder sin vekt (og blir relativt mindre viktige).</p>
<div data-ov="ad1"></div>`,
checks: [
{ id: 'ad1', q: R`<p>En klassifikator har vektet feilrate $\mathrm{err}_m=0{,}4$. Hva er $\alpha_m$?</p>`, ans: [{ l: R`$\alpha_m$`, v: Math.log(1.5) }], hint: R`$\log\frac{0{,}6}{0{,}4}$.`, errs: [{ v: 0.5 * Math.log(1.5), m: R`Det er $\frac12\log\frac{1-\mathrm{err}}{\mathrm{err}}$, som er versjonen fra utledningen med eksponentielt tap. ESL algoritme 10.1 bruker uten $\frac12$ – den gir samme klassifikator.` }], sol: R`<p>$\log1{,}5=0{,}405$.</p>` }] },

{ key: 'ada-regnet', title: 'En AdaBoost-runde regnet ut', html: R`
<div class="deriv"><p><b>Oppsett:</b> $N=10$, alle $w_i=0{,}1$. $G_1$ feilklassifiserer 3 punkter.</p>
<p><b>Steg 1:</b> $\mathrm{err}_1=0{,}3$.</p>
<p><b>Steg 2:</b> $\alpha_1=\log\frac{0{,}7}{0{,}3}=0{,}847$, og $e^{\alpha_1}=\frac73=2{,}333$.</p>
<p><b>Steg 3:</b> feilklassifiserte får $0{,}1\cdot2{,}333=0{,}233$; riktige beholder $0{,}1$. Summen er $3\cdot0{,}233+7\cdot0{,}1=1{,}4$.</p>
<p><b>Steg 4 (normalisert):</b> feilklassifiserte $0{,}167$ hver, riktige $0{,}0714$ hver.</p>
<p><b>Observasjon:</b> den vektede feilraten til $G_1$ med de <i>nye</i> vektene er $3\cdot0{,}167=0{,}5$. Det gjelder alltid: etter oppdateringen er den forrige klassifikatoren ikke bedre enn myntkast, så neste runde tvinges til å finne noe nytt.</p></div>
<div class="deriv"><p><b>Vektet stemme:</b> tre klassifikatorer med $\alpha=(0{,}9;\ 0{,}5;\ 0{,}3)$ sier $(+1,-1,-1)$ for et punkt. Flertallet sier $-1$, men $0{,}9-0{,}5-0{,}3=0{,}1\gt0$, så AdaBoost sier $+1$ – den beste klassifikatoren veier tyngst.</p></div>
<div data-ov="ar1"></div><div data-ov="ar2"></div><div data-prob="g-ada"></div>`,
checks: [
{ id: 'ar1', q: R`<p>$N=20$ med like vekter, og $G_1$ feilklassifiserer 4 punkter. Hva blir den normaliserte vekten til ett <i>feilklassifisert</i> punkt etter oppdateringen?</p>`, ans: [{ l: 'Vekt', v: 0.125 }], hint: R`$\mathrm{err}=0{,}2$, så feil ganges med $4$. Normaliser: feilene får til sammen halvparten.`, errs: [{ v: 0.2, m: R`$0{,}05\cdot4=0{,}2$ er vekten <i>før</i> normalisering. Del på totalsummen $4\cdot0{,}2+16\cdot0{,}05=1{,}6$.` }],
  sol: R`<p>Feil: $0{,}05\cdot4=0{,}2$, riktige $0{,}05$. Sum $0{,}8+0{,}8=1{,}6$. Normalisert: $0{,}2/1{,}6=0{,}125$. De fire feilene har til sammen vekt $0{,}5$.</p>` },
{ id: 'ar2', q: R`<p>Hva skjer med $\alpha_m$ hvis $\mathrm{err}_m\gt0{,}5$?</p>`, opts: [R`$\alpha_m\gt0$, klassifikatoren får positiv vekt`, R`$\alpha_m\lt0$, klassifikatoren brukes med motsatt fortegn`, R`$\alpha_m=0$`, R`Algoritmen stopper alltid`], a: 1, sol: R`<p>$\log\frac{1-\mathrm{err}}{\mathrm{err}}\lt0$. En klassifikator som er verre enn myntkast er nyttig snudd. (I praksis klarer en stump alltid $\le0{,}5$ på vektede data.)</p>` }] },

{ key: 'additiv', title: 'Boosting er en additiv modell i basisfunksjoner (ESL 10.2)', html: R`
<p>Endelig prediksjon har formen
$$f(x)=\sum_{m=1}^M\beta_m\,b(x;\gamma_m),$$
der $b(x;\gamma)$ er en enkel basisfunksjon med parametre $\gamma$ – for trær er $\gamma$ splittvariabler, splittpunkter og bladverdier. Dette er den samme typen modell som i modul 5 (splines) og 10 (nevrale nett), men basisfunksjonene er <b>tilpasset dataene</b>.</p>
<p>Å minimere $\sum_iL\big(y_i,\sum_m\beta_mb(x_i;\gamma_m)\big)$ over alle $\beta_m,\gamma_m$ samtidig er svært vanskelig. Løsning: legg til én basisfunksjon av gangen.</p>
<div data-ov="ad2"></div>`,
checks: [
{ id: 'ad2', q: R`<p>Hva er den viktigste forskjellen mellom basisfunksjonene i boosting og i en kubisk spline?</p>`, opts: [R`Boosting bruker færre basisfunksjoner`, R`I boosting estimeres basisfunksjonene selv (parametrene $\gamma_m$) fra data`, R`Splines er ikke additive`, R`Boosting er lineær i alle parametre`], a: 1, sol: R`<p>For splines er $h_m$ faste etter at knutene er valgt; bare koeffisientene estimeres. I boosting velges også formen på hver $b(x;\gamma_m)$.</p>` }] },

{ key: 'stagewise', title: 'Trinnvis framover-tilpasning og kvadratisk tap', html: R`
<div class="deriv"><p><b>Algoritme 10.2 (forward stagewise):</b></p>
<ol><li>$f_0(x)=0$.</li>
<li>For $m=1,\dots,M$: $(\beta_m,\gamma_m)=\arg\min_{\beta,\gamma}\sum_iL\big(y_i,f_{m-1}(x_i)+\beta b(x_i;\gamma)\big)$, og $f_m=f_{m-1}+\beta_mb(\cdot;\gamma_m)$.</li></ol>
<p>Tidligere ledd endres aldri – derfor «trinnvis», ikke «trinnvis med tilbakejustering» som backfitting.</p></div>
<div class="deriv"><p><b>Kvadratisk tap:</b> $L(y,f)=(y-f)^2$ gir
$$L\big(y_i,f_{m-1}(x_i)+\beta b(x_i;\gamma)\big)=\big(\underbrace{y_i-f_{m-1}(x_i)}_{r_{im}}-\beta b(x_i;\gamma)\big)^2.$$
Hvert steg tilpasser altså den nye basisfunksjonen til <b>residualene</b> fra forrige modell.</p></div>
<p>Med eksponentielt tap $L(y,f)=e^{-yf}$ blir trinnvis tilpasning nøyaktig AdaBoost.M1, med $\beta_m=\frac12\alpha_m$ (ESL 10.4). Det forklarer hvorfor AdaBoost virker: den minimerer et tap som straffer negativ margin $yf$ hardt.</p>
<div data-ov="sw1"></div>`,
checks: [
{ id: 'sw1', q: R`<p>Med kvadratisk tap er $y=(3,5)$ og $f_{m-1}=(4,4)$. Hva er residualene som neste basisfunksjon tilpasses?</p>`, ans: [{ l: '$r_1$', v: -1 }, { l: '$r_2$', v: 1 }], hint: R`$r_i=y_i-f_{m-1}(x_i)$.`, sol: R`<p>$r=(-1,1)$.</p>` }] },

{ key: 'stumper-regnet', title: 'To runder boosting med stumper, regnet for hånd', html: R`
<div class="deriv"><p><b>Data:</b> $x=(1,2,3,4)$, $y=(1,3,2,6)$. Start med $f_0=\bar y=3$. Krympingsparameter $\nu=0{,}5$.</p>
<p><b>Runde 1:</b> residualer $r=(-2;\ 0;\ -1;\ 3)$. Prøv stumper:</p>
<table><thead><tr><th>Splitt</th><th>Venstre snitt</th><th>Høyre snitt</th><th>RSS</th></tr></thead><tbody>
<tr><td>1,5</td><td>$-2$</td><td>$0{,}667$</td><td>8,67</td></tr><tr><td>2,5</td><td>$-1$</td><td>$1$</td><td>10</td></tr><tr><td><b>3,5</b></td><td><b>$-1$</b></td><td><b>$3$</b></td><td><b>2</b></td></tr></tbody></table>
<p>$f_1=f_0+0{,}5\,h_1=(2{,}5;\ 2{,}5;\ 2{,}5;\ 4{,}5)$. RSS faller fra $\sum(y-f_0)^2=14$ til $\sum(y-f_1)^2=5$.</p>
<p><b>Runde 2:</b> residualer $r=(-1{,}5;\ 0{,}5;\ -0{,}5;\ 1{,}5)$. Beste stump splitter i $1{,}5$: venstre $-1{,}5$, høyre $0{,}5$.</p>
<p>$f_2=(1{,}75;\ 2{,}75;\ 2{,}75;\ 4{,}75)$, RSS $=2{,}75$.</p></div>
<p>Legg merke til at to stumper med ulike splittpunkter til sammen gir en trappefunksjon med tre nivåer – boosting bygger kompleksitet av enkle biter. Krympingen $\nu$ gjør at vi tar mindre steg og trenger flere runder, men får ofte bedre testfeil.</p>
<div data-ov="st1"></div><div data-lab="boosting"></div><div data-prob="g-gb"></div>`,
checks: [
{ id: 'st1', q: R`<p>Gjenta runde 1, men med $\nu=1$ (ingen krymping). Hva blir $f_1(4)$?</p>`, ans: [{ l: R`$f_1(4)$`, v: 6 }], hint: R`$f_0(4)+1\cdot3$.`, errs: [{ v: 4.5, m: R`Det er svaret med $\nu=0{,}5$. Med $\nu=1$ legges hele stumpen til.` }], sol: R`<p>$3+3=6$, som treffer $y_4$ eksakt. Uten krymping tilpasses dataene raskere – og overtilpasses også raskere.</p>` }] },

{ key: 'boosting-traer', title: 'Boosting av trær: størrelse $J$, antall $M$ og krymping (ESL 10.9)', html: R`
<p>Med trær som basisfunksjon, $T(x;\Theta)=\sum_{j=1}^J\gamma_jI(x\in R_j)$, har vi tre innstillinger:</p>
<ul>
<li><b>Trestørrelse $J$</b> (antall blader): styrer graden av samspill. $J=2$ (stumper) gir en <b>additiv</b> modell – ingen samspill. Et tre med $J$ blader kan fange samspill av orden opptil $J-1$. ESL anbefaler $4\le J\le8$; resultatene er ofte lite følsomme innenfor dette.</li>
<li><b>Antall trær $M$:</b> i motsetning til random forests <b>overtilpasser boosting</b> når $M$ blir stor. $M$ velges med valideringsdata eller kryssvalidering.</li>
<li><b>Krymping $\nu$:</b> $f_m=f_{m-1}+\nu\,T(x;\Theta_m)$ med $0\lt\nu\le1$. Små $\nu$ (f.eks. 0,01–0,1) krever større $M$, men gir nesten alltid bedre testfeil.</li></ul>
<p>Sammenlignet med random forests: RF reduserer varians ved å midle uavhengige dype trær; boosting reduserer først og fremst <b>bias</b> ved å legge sammen mange grunne trær sekvensielt.</p>
<div data-ov="bt1"></div><div data-ov="bt2"></div>`,
checks: [
{ id: 'bt1', q: R`<p>Du vil at boosting-modellen skal være additiv i kovariatene (ingen samspill). Hvor mange blader $J$ bør hvert tre ha?</p>`, ans: [{ l: '$J$', v: 2, tol: 0 }], hint: R`Ett tre med én splitt bruker bare én variabel.`, sol: R`<p>$J=2$ (stumper). Hvert tre avhenger da av én variabel, og summen blir $\sum_jf_j(x_j)$.</p>` },
{ id: 'bt2', q: R`<p>Hvilket utsagn er riktig?</p>`, opts: [R`Både boosting og random forests overtilpasser når antall trær øker`, R`Random forests overtilpasser ikke med flere trær, men boosting kan gjøre det`, R`Boosting overtilpasser aldri`, R`Krymping gjør at boosting trenger færre trær`], a: 1,
  why: [R`Random forests stabiliserer seg; mer midling skader ikke.`, null, R`Boosting tilpasser treningsdataene stadig bedre og kan overtilpasse.`, R`Det er omvendt: liten $\nu$ krever flere trær.`], sol: R`<p>RF midler, så flere trær gir bare mer stabil prediksjon. Boosting legger til nye ledd som tilpasser residualene, og fortsetter til støyen også er tilpasset.</p>` }] },

{ key: 'eksamen', title: 'I R og eksamensoppskrift', html: R`
<pre><code>library(gbm)
fit &lt;- gbm(y ~ ., data = d, distribution = "gaussian",
           n.trees = 5000, interaction.depth = 4, shrinkage = 0.01, cv.folds = 5)
best &lt;- gbm.perf(fit, method = "cv")   # velger M med kryssvalidering</code></pre>
<p>NB: <code>interaction.depth</code> styrer størrelsen på trærne og dermed graden av samspill; verdien 1 gir stumper (additiv modell). Den er ikke det samme som antall blader $J$.</p>
<p><b>Typiske eksamensspørsmål:</b></p>
<ol><li>Skriv opp AdaBoost.M1 og regn én runde med vekter og $\alpha$.</li>
<li>Forklar hvorfor feilklassifiserte punkter får større vekt, og hva $\alpha_m$ betyr.</li>
<li>Vis at kvadratisk tap gir tilpasning til residualer.</li>
<li>Sammenlign bagging, random forests og boosting: bias, varians, overtilpasning, parallell vs. sekvensiell.</li>
<li>Forklar rollen til $J$, $M$ og $\nu$.</li></ol>` }
]
};
})();
