(function () {
const R = String.raw;
const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
window.STK.modules.push({
id: 'm10', num: 10, title: 'Boosting og additive trær', short: 'Boosting',
eslShort: 'ESL 10.1–10.3, 10.9', deps: ['m08'],
esl: R`10.1 Boosting Methods (s. 337), 10.2 Boosting Fits an Additive Model (s. 341), 10.3 Forward Stagewise Additive Modeling (s. 342), 10.9 Boosting Trees (s. 353). <span class="faint">2024 hadde 10.1, 10.3 og 10.9. Foliene 2026 omtaler også tapsfunksjoner (ESL-figur 10.4 og 10.5) og krymping/læringsrate, som er beskrevet i senere seksjoner av kap. 10 – les dem som bakgrunn.</span>`,
islr: R`8.2.3 (Boosting).`,
lectures: [{ label: 'STK2100-9: Boosting and Additive Trees (v26)', url: U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-9.pdf' }],
intro: R`<p>Boosting bygger en sterk modell av mange svake: små trær tilpasses <b>sekvensielt</b>, og hvert nytt tre konsentrerer seg om det de forrige gjorde feil. Der random forests tar gjennomsnittet av uavhengige, dype trær for å redusere varians, bygger boosting en additiv modell av grunne trær som gradvis reduserer bias. På eksamen 2026 var boosting med dybde-1-trær den beste modellen, og spørsmålet var hva det sier om interaksjoner.</p>`,
goals: [
 'Beskrive AdaBoost.M1 og forklare vektoppdateringen.',
 'Forklare at boosting tilpasser en additiv modell $\\sum_m\\beta_mb(x;\\gamma_m)$ ved forlengs trinnvis tilpasning.',
 'Vise at forlengs trinnvis tilpasning med kvadratisk tap er å tilpasse residualene.',
 'Forklare boosting av trær, og hvordan tredybden styrer interaksjonsorden.',
 'Forklare tuningparametrene $M$, læringsrate $\\nu$ og tredybde, og hvorfor $M$ må velges med CV.',
 'Sammenligne boosting med enkelt tre og random forests (bias, varians, interaksjoner).'
],
prereq: ['Modul 8 (trær).', 'Modul 3 (CV).', 'Modul 5 (klassifikasjon, tapsfunksjoner).'],
intuition: R`
<h2>Lær av feilene</h2>
<p>Tenk på en student som øver til eksamen: først løser hun alle oppgavene, så bruker hun mest tid på dem hun fikk feil, så på dem hun fortsatt får feil, osv. Boosting gjør det samme: etter hvert steg får observasjonene som modellen predikerer dårlig, mer vekt (AdaBoost), eller det neste treet tilpasses direkte til residualene (gradient/L2-boosting).</p>
<h2>Svake lærere</h2>
<p>Hvert tre er bevisst lite – ofte bare 1–8 splitter – en «svak lærer» med høy bias og lav varians. Summen av hundrevis eller tusenvis av slike trær kan likevel representere svært kompliserte funksjoner. Fordi hvert tre er lite, kontrollerer vi også hvilke interaksjoner modellen kan lage: med trær av dybde 1 («stubber») blir modellen en sum av funksjoner av én kovariat hver – en additiv modell.</p>
<h2>Kan boosting overtilpasse?</h2>
<p>Ja. I motsetning til random forests blir boosting gradvis mer kompleks for hvert tre som legges til. Antall trær $M$ må derfor velges med kryssvalidering eller et valideringssett, og krymping (liten læringsrate) gjør prosessen langsommere og mer robust.</p>
`,
theory: R`
<h2>AdaBoost.M1 (ESL 10.1)</h2>
<div class="def"><b>Algoritme</b> (klasser kodet $y\in\{-1,1\}$)<br>
1. Start med vekter $w_i=1/N$.<br>
2. For $m=1,\dots,M$:<br>
&nbsp;&nbsp;(a) Tilpass klassifikator $G_m(x)$ på dataene med vekter $w_i$.<br>
&nbsp;&nbsp;(b) $\mathrm{err}_m=\dfrac{\sum_iw_iI(y_i\ne G_m(x_i))}{\sum_iw_i}$.<br>
&nbsp;&nbsp;(c) $\alpha_m=\log\big((1-\mathrm{err}_m)/\mathrm{err}_m\big)$.<br>
&nbsp;&nbsp;(d) $w_i\leftarrow w_i\exp\big[\alpha_mI(y_i\ne G_m(x_i))\big]$.<br>
3. $G(x)=\mathrm{sign}\Big[\sum_{m=1}^M\alpha_mG_m(x)\Big]$.</div>
<p>Feilklassifiserte observasjoner får vekten ganget med $e^{\alpha_m}=(1-\mathrm{err}_m)/\mathrm{err}_m\gt 1$ (når $\mathrm{err}_m\lt 1/2$). Gode klassifikatorer (lav $\mathrm{err}_m$) får stor stemmevekt $\alpha_m$. ESL viser at selv stubber (trær med to blader), som alene er knapt bedre enn gjetting, blir svært gode etter noen hundre iterasjoner.</p>

<h2>Boosting som additiv modell (ESL 10.2–10.3)</h2>
<div class="def"><b>Additiv basisutvidelse</b><br>$f(x)=\sum_{m=1}^M\beta_mb(x;\gamma_m)$, der $b(x;\gamma)$ er en enkel funksjon (f.eks. et tre) med parametre $\gamma$ (splittkovariater, splittpunkter, bladverdier). Formelarket 3f: «boosting $f(x)=\sum_mb_m(x;\gamma_m)$, tilpasser residualer sekvensielt».</div>
<div class="def"><b>Forlengs trinnvis additiv tilpasning (Algoritme 10.2)</b><br>
1. $f_0(x)=0$.<br>
2. For $m=1,\dots,M$: $(\beta_m,\gamma_m)=\argmin_{\beta,\gamma}\sum_iL\big(y_i,f_{m-1}(x_i)+\beta b(x_i;\gamma)\big)$, og $f_m(x)=f_{m-1}(x)+\beta_mb(x;\gamma_m)$.<br>
Tidligere ledd <b>justeres ikke</b> – i motsetning til backfitting.</div>
<div class="deriv"><div class="head"><b>Kvadratisk tap ⇒ tilpass residualene.</b></div>
<p>Med $L(y,f)=(y-f)^2$: $L\big(y_i,f_{m-1}(x_i)+\beta b(x_i;\gamma)\big)=\big(r_{im}-\beta b(x_i;\gamma)\big)^2$, der $r_{im}=y_i-f_{m-1}(x_i)$ er residualen fra forrige modell. Hvert steg er altså en vanlig minste kvadraters tilpasning av en basisfunksjon til de gjeldende residualene.</p></div>
<p>Med <b>eksponentielt tap</b> $L(y,f)=\exp(-yf)$ gir forlengs trinnvis tilpasning nøyaktig AdaBoost.M1 (ESL 10.4, ikke pensum, men nevnt på foliene). Eksponentielt tap og binomisk avvik har samme populasjonsminimerer, $f^*(x)=\tfrac12\log\frac{\Pr(Y=1\mid x)}{\Pr(Y=-1\mid x)}$, men avviket straffer store negative marginer mindre og er derfor mer robust mot feilmerkede data (ESL-figur 10.4). For regresjon er kvadratisk tap følsomt for uteliggere; absolutt tap eller Huber-tap er robuste alternativer (figur 10.5).</p>

<h2>Boosting av trær (ESL 10.9)</h2>
<div class="def"><b>Modell</b><br>Et tre er $T(x;\Theta)=\sum_{j=1}^J\gamma_jI(x\in R_j)$ med $\Theta=\{R_j,\gamma_j\}$. Den boostede modellen er $f_M(x)=\sum_{m=1}^MT(x;\Theta_m)$, og hvert steg løser $\hat\Theta_m=\argmin_{\Theta_m}\sum_iL\big(y_i,f_{m-1}(x_i)+T(x_i;\Theta_m)\big)$.</div>
<ul><li>Gitt regionene er optimal bladverdi $\hat\gamma_{jm}=\argmin_\gamma\sum_{x_i\in R_{jm}}L(y_i,f_{m-1}(x_i)+\gamma)$; for kvadratisk tap er det gjennomsnittet av residualene i bladet.</li>
<li>Å finne regionene er det vanskelige steget; for kvadratisk tap er det å vokse et regresjonstre på residualene. For generelle tap brukes gradient boosting: tilpass treet til den negative gradienten $-\partial L/\partial f$ («pseudo-residualer»).</li></ul>
<h3>Tuningparametre</h3>
<ul><li><b>Antall trær $M$:</b> treningsfeilen synker mot null når $M$ øker, så $M$ velges med CV/validering. For stor $M$ gir overtilpasning.</li>
<li><b>Læringsrate/krymping $\nu\in(0,1]$:</b> $f_m=f_{m-1}+\nu\,T(x;\Theta_m)$. Liten $\nu$ (f.eks. 0,01–0,1) krever større $M$, men gir nesten alltid bedre testfeil. (<code>eta</code> i xgboost.)</li>
<li><b>Tredybde / antall blader $J$:</b> styrer interaksjonsorden (se under).</li></ul>
<div class="thm"><b>Tredybde og interaksjoner</b><br>Et tre med dybde $d$ kan bare involvere $d$ kovariater langs en vei fra rot til blad, så summen av slike trær kan ikke inneholde interaksjoner av orden høyere enn $d$. Med <b>dybde 1</b> (stubber) er hvert tre en funksjon av én kovariat, og summen er en <b>additiv modell</b> $\sum_jf_j(x_j)$ – ingen interaksjoner. Med $J$ blader er interaksjonsorden høyst $J-1$; ESL anbefaler $4\le J\le8$.</div>
<p><b>Eksamen 2026 1e:</b> At boosting med dybde-1-trær var best (lavere test-MSE enn det dype regresjonstreet og enn den additive spline-modellen), tyder på at effektene i hovedsak er additive, og at interaksjonene treet så ut til å finne, ikke var viktige. Forskjellen mellom et regresjonstre og boostede trær: treet tilpasses én gang ved rekursiv splitting og beskjæring; boosting tilpasser mange små trær sekvensielt til residualene, der tidligere trær holdes faste.</p>
`,
examples: R`
<h2>Eksempel 1 (intuisjon): L2-boosting med stubber</h2>
<p>Data: $x=(1,2,3,4)$, $y=(1,3,2,6)$. $\nu=1$, start med $f_0=\bar y=3$ (vanlig i praksis).</p>
<p><b>Steg 1:</b> residualer $r=(-2,0,-1,3)$. Beste stubbe: prøv splitter. $x\le1{,}5$: venstre $-2$, høyre $\frac{0-1+3}3=0{,}667$; RSS $=0+(0{,}444+2{,}778+5{,}444)=8{,}67$. $x\le2{,}5$: venstre $-1$, høyre $1$; RSS $=(1+1)+(4+4)=10$. $x\le3{,}5$: venstre $-1$, høyre $3$; RSS $=(1+1+0)+0=2$. Velg $x\le3{,}5$: $f_1=(2,2,2,6)$.</p>
<p><b>Steg 2:</b> residualer $r=(-1,1,0,0)$. $x\le1{,}5$: venstre $-1$, høyre $\frac13$; RSS $=0+(0{,}444+0{,}111+0{,}111)=0{,}667$. $x\le2{,}5$: venstre 0, høyre 0; RSS $=2$. Velg $x\le1{,}5$: $f_2=(1;\,2{,}333;\,2{,}333;\,6{,}333)$. Treningsfeilen synker for hvert steg – derfor må $M$ velges utenfor treningsdataene.</p>

<h2>Eksempel 2 (universitetsnivå): én runde AdaBoost</h2>
<p>$N=10$, startvekter $0{,}1$. Første stubbe feilklassifiserer 3 observasjoner: $\mathrm{err}_1=0{,}3$, $\alpha_1=\log(0{,}7/0{,}3)=0{,}847$. De tre feilklassifiserte får vekt $0{,}1\cdot e^{0{,}847}=0{,}1\cdot2{,}333=0{,}2333$; de sju andre beholder 0,1. Total vekt $=0{,}7+0{,}7=1{,}4$. Etter normalisering har de tre feilklassifiserte til sammen vekt $0{,}7/1{,}4=0{,}5$: neste klassifikator ser en situasjon der den forrige var nøyaktig like god som gjetting, og må derfor finne noe nytt. Dette gjelder generelt: etter oppdateringen er vektet feilrate til $G_m$ alltid $1/2$.</p>

<h2>Eksempel 3: sammenligning av ensembler</h2>
<table><thead><tr><th></th><th>Enkelt tre</th><th>Random forest</th><th>Boosting</th></tr></thead><tbody>
<tr><td>Trær</td><td>1, beskåret</td><td>mange, dype, uavhengige</td><td>mange, grunne, sekvensielle</td></tr>
<tr><td>Hovedeffekt</td><td>–</td><td>reduserer varians</td><td>reduserer bias (og varians via krymping)</td></tr>
<tr><td>Overtilpasning med flere trær</td><td>–</td><td>nei</td><td>ja, velg $M$ med CV</td></tr>
<tr><td>Interaksjoner</td><td>vilkårlige</td><td>vilkårlige</td><td>kontrolleres av dybden</td></tr>
<tr><td>Tolkbarhet</td><td>høy</td><td>lav</td><td>lav (stubber: additive plott)</td></tr></tbody></table>
`,
connections: R`
<ul><li><b>Modul 8:</b> Boosting med stubber er en additiv modell, men tilpasset forlengs trinnvis i stedet for med backfitting og glattende splines. Boosting med dybde-1-trær og en GAM kan derfor sammenlignes direkte (eksamen 2026).</li>
<li><b>Modul 9:</b> Random forests og boosting kombinerer begge trær, men med motsatt strategi (varians vs. bias).</li>
<li><b>Modul 4:</b> Krymping $\nu$ og stopp etter $M$ trær er en form for regularisering; ESL viser sammenhengen mellom inkrementell forlengs trinnvis regresjon og lasso.</li>
<li><b>Modul 5:</b> Tapsfunksjoner for klassifikasjon: eksponentielt tap (AdaBoost) vs. binomisk avvik (logistisk regresjon).</li>
<li><b>Modul 3:</b> $M$, $\nu$ og dybde velges med CV (oblig 2, 3d: rutenett over <code>eta</code> og <code>max_depth</code>, $M$ med 10-fold CV).</li></ul>
`,
summary: R`
<h2>Viktigste formler</h2>
<div class="formula-box">$$\text{AdaBoost: }\mathrm{err}_m=\frac{\sum w_iI(y_i\ne G_m(x_i))}{\sum w_i},\ \alpha_m=\log\frac{1-\mathrm{err}_m}{\mathrm{err}_m},\ w_i\leftarrow w_ie^{\alpha_mI(y_i\ne G_m(x_i))},\ G=\mathrm{sign}\sum\alpha_mG_m$$
$$f_m(x)=f_{m-1}(x)+\nu\,T(x;\Theta_m),\quad \text{kvadratisk tap: tilpass }T\text{ til }r_{im}=y_i-f_{m-1}(x_i)$$</div>
<h2>Du må kunne forklare</h2><ul><li>Hvordan boosting skiller seg fra et enkelt tre og fra random forests.</li><li>Forlengs trinnvis tilpasning og hvorfor tidligere ledd ikke justeres.</li><li>Hva dybde-1-boosting sier om interaksjoner.</li><li>Hvorfor $M$ må velges med CV, og rollen til læringsraten.</li></ul>
<h2>Du må kunne regne ut</h2><ul><li>Ett AdaBoost-steg (feilrate, $\alpha$, nye vekter).</li><li>Et par steg med L2-boosting og stubber.</li><li>Ranger modeller etter test-MSE og begrunn.</li></ul>
<h2>Typiske eksamensfeller</h2><ul><li>Si at boosting ikke kan overtilpasse.</li><li>Blande sammen bagging (parallelle, uavhengige trær) og boosting (sekvensielle).</li><li>Glemme at dybde $d$ begrenser interaksjonsorden til $d$.</li></ul>
`,
exercises: [
{ id: 'm10-1', level: 1, title: 'Boosting vs. random forest', q: R`<p>Forklar med tre–fire setninger hovedforskjellen mellom hvordan random forests og boosting kombinerer trær, og hvilken komponent av feilen hver metode først og fremst reduserer.</p>`, sol: R`<p>Random forests vokser mange dype trær uavhengig av hverandre på bootstrap-utvalg med tilfeldige kovariater, og tar gjennomsnittet: det reduserer varians, mens biasen er som for ett tre. Boosting vokser grunne trær sekvensielt, der hvert tre tilpasses det de forrige ikke forklarte (residualer/vekter), og summerer dem: det reduserer først og fremst bias, mens krymping og begrenset $M$ holder variansen nede.</p>` },
{ id: 'm10-2', level: 1, title: 'Dybde og interaksjon', q: R`<p>Hvilken høyeste interaksjonsorden kan en boostet modell ha med trær av dybde 1, 2 og 4? Hva betyr det hvis dybde 1 gir lavest test-MSE?</p>`, sol: R`<p>1 (ingen interaksjoner, additiv modell), 2 (toveis), 4 (opptil firveis). At dybde 1 er best, tyder på at den sanne sammenhengen er (tilnærmet) additiv; ekstra fleksibilitet til interaksjoner gir bare mer varians.</p>` },
{ id: 'm10-3', level: 2, title: 'AdaBoost-vekter', q: R`<p>(a) Vis at etter oppdateringen i AdaBoost er den vektede feilraten til $G_m$ (med de nye vektene) lik $1/2$. (b) Hva skjer hvis $\mathrm{err}_m=0{,}5$? (c) Hvis $\mathrm{err}_m\gt 0{,}5$?</p>`, sol: R`<p>(a) La $W_f$ og $W_r$ være summen av gamle vekter for feil- og riktigklassifiserte, med $\mathrm{err}=W_f/(W_f+W_r)$. Nye vekter: $W_f'=W_f\frac{1-\mathrm{err}}{\mathrm{err}}=W_f\frac{W_r}{W_f}=W_r$ og $W_r'=W_r$. Vektet feilrate $=W_r/(2W_r)=1/2$.</p><p>(b) $\alpha_m=\log1=0$: klassifikatoren får ingen stemme og vektene endres ikke.</p><p>(c) $\alpha_m\lt 0$: klassifikatoren får negativ stemme (prediksjonen snus), og feilklassifiserte får lavere vekt.</p>` },
{ id: 'm10-4', level: 2, title: 'L2-boosting med krymping', q: R`<p>Gjenta eksempel 1 (data $x=(1,2,3,4)$, $y=(1,3,2,6)$, $f_0=3$) med $\nu=0{,}5$ i to steg. Sammenlign treningsfeilen etter to steg med $\nu=1$.</p>`, sol: R`<p>Steg 1: residualer $(-2,0,-1,3)$; beste stubbe $x\le3{,}5$ (verdier $-1$ og $3$). $f_1=3+0{,}5\cdot(-1,-1,-1,3)=(2{,}5;\,2{,}5;\,2{,}5;\,4{,}5)$. Steg 2: residualer $(-1{,}5;\,0{,}5;\,-0{,}5;\,1{,}5)$. $x\le1{,}5$: venstre $-1{,}5$, høyre $0{,}5$: RSS $=0+(0+1+1)=2$. $x\le2{,}5$: $(-0{,}5)$ og $(0{,}5)$: RSS $=(1+1)+(1+1)=4$. $x\le3{,}5$: venstre $-0{,}5$ (snitt av $-1{,}5;0{,}5;-0{,}5$), høyre $1{,}5$: RSS $=(1+1+0)+0=2$. Uavgjort; velg f.eks. $x\le3{,}5$: $f_2=(2{,}25;\,2{,}25;\,2{,}25;\,5{,}25)$. RSS $=1{,}5625+0{,}5625+0{,}0625+0{,}5625=2{,}75$, mot $0{,}667$ med $\nu=1$. Krymping går langsommere, men er mindre utsatt for overtilpasning.</p>` },
{ id: 'm10-5', level: 3, title: 'Eksamenstrening: rangering av fem modeller', q: R`<p>Test-MSE: lineær modell 1: 110,2; lineær modell 2 (uten én kovariat): 109,8; additiv spline-modell: 84,5; regresjonstre: 131,0; boosting med dybde-1-trær: 72,6. (a) Ranger modellene og begrunn. (b) Hva sier resultatet om ikke-linearitet og interaksjoner? (c) Hvorfor kan ikke treningsfeil brukes til samme rangering?</p>`, sol: R`<p>(a) Boosting (72,6) < additiv (84,5) < lineær 2 ≈ lineær 1 < tre (131,0). Mellom de lineære velges den enkleste (modell 2) fordi forskjellen er neglisjerbar.</p><p>(b) Både boosting med stubber og den additive modellen er additive, men ikke-lineære, og begge slår de lineære modellene klart ⇒ viktige ikke-lineære effekter. Treet kan fange interaksjoner, men er dårligst; boosting uten interaksjoner er best ⇒ ingen tegn til viktige interaksjoner. At boosting slår spline-modellen kan skyldes at stubbene fanger brå sprang/terskler bedre enn glatte splines.</p><p>(c) Treningsfeilen avtar med kompleksitet og belønner overtilpasning; boosting kan få nesten null treningsfeil med mange trær.</p>` },
{ id: 'm10-6', level: 3, title: 'Forlengs trinnvis vs. backfitting', q: R`<p>Både backfitting (modul 8) og forlengs trinnvis tilpasning bygger additive modeller. Forklar forskjellen, og hvorfor forlengs trinnvis med kvadratisk tap og basisfunksjoner $b(x;\gamma)=x_j$ (lineære ledd) og svært liten krymping gir en koeffisientsti som ligner på lasso.</p>`, sol: R`<p>Backfitting går gjentatte ganger gjennom alle ledd og justerer hvert gitt de andre, til konvergens – en simultan løsning. Forlengs trinnvis legger til ett ledd per steg og endrer aldri tidligere ledd – en grådig, sekvensiell løsning der antall steg fungerer som regularisering. Med lineære basisfunksjoner og infinitesimal krymping (inkrementell forlengs trinnvis regresjon) øker koeffisientene i små steg for den kovariaten som er mest korrelert med residualen; ESL viser at stien er (nesten) identisk med lasso-stien når $\lambda$ minker. Å stoppe tidlig tilsvarer stor $\lambda$.</p>` }
],
bookExercises: [
 { label: 'Modifisert ekstraoppgave 10e (uke 15, 2026)', note: 'legg til kurver for gradient-boostede trær med ulike trestørrelser (r-code-week13.R)', sol: [{ t: 'R-løsning', url: U + 'v26/undervisningsmateriell/losningsforslag/extra_10.r' }] },
 { label: 'Oblig 2 2026, oppgave 3d', note: 'xgboost over rutenett av eta og max_depth, $M$ ved 10-fold CV', sol: [] }
],
examRefs: ['2026-1', '2017-1', '2018-1'],
checklist: [
 'Jeg kan skrive AdaBoost.M1 og forklare vektoppdateringen.',
 'Jeg kan forklare forlengs trinnvis additiv tilpasning.',
 'Jeg kan vise at kvadratisk tap gir tilpasning til residualer.',
 'Jeg kan forklare sammenhengen mellom tredybde og interaksjoner.',
 'Jeg kan forklare $M$, $\\nu$ og dybde som tuningparametre.',
 'Jeg kan sammenligne tre, random forest og boosting.'
],
quiz: [
 { q: 'Boosting med stubber (dybde 1) gir', opts: ['en modell med alle toveis interaksjoner', 'en additiv modell', 'en lineær modell', 'en enkelt regresjonslinje'], a: 1, expl: 'Hvert tre avhenger av én kovariat.' },
 { q: 'I AdaBoost er $\\alpha_m$ stor når', opts: ['$\\mathrm{err}_m$ er nær 0,5', '$\\mathrm{err}_m$ er liten', '$M$ er stor', 'vektene er like'], a: 1, expl: '$\\alpha_m=\\log((1-\\mathrm{err}_m)/\\mathrm{err}_m)$.' },
 { q: 'Med kvadratisk tap tilpasser hvert boosting-steg et tre til', opts: ['$y_i$', 'residualene $y_i-f_{m-1}(x_i)$', 'vektene', 'bootstrap-utvalg'], a: 1, expl: 'Se utledningen i 10.3.' },
 { q: 'Hvilken tuningparameter må velges med CV for å unngå overtilpasning i boosting?', opts: ['Bare $\\nu$', 'Antall trær $M$ (sammen med $\\nu$ og dybde)', 'Ingen – boosting overtilpasser ikke', 'Bare dybden'], a: 1, expl: 'Treningsfeilen synker mot 0 når $M$ øker.' },
 { q: 'Forlengs trinnvis tilpasning skiller seg fra backfitting ved at', opts: ['den bruker trær', 'tidligere ledd ikke justeres', 'den krever glattende splines', 'den minimerer et annet tap'], a: 1, expl: 'Algoritme 10.2.' }
]
});
})();
