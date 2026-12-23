/* Grundig gjennomgang, modul 7 (id m08): additive modeller og trær, ESL 9.1–9.2.
   Talleksemplene er kontrollert i Python. */
(function () {
const R = String.raw;
window.STK.deep.m08 = {
intro: R`To måter å bli fleksibel på uten å drukne i dimensjoner: additive modeller, som glatter én variabel om gangen, og trær, som deler opp rommet i bokser. Du regner backfitting for hånd, finner beste splitt i et regresjonstre, sammenligner Gini, entropi og feilrate, og beskjærer et tre med kostnad–kompleksitet.`,
sections: [
{ key: 'gam-modell', title: 'Additive modeller: modellen og tolkningen', html: R`
<p>En generalisert additiv modell (GAM) for kvantitativ respons:
$$Y=\alpha+f_1(X_1)+f_2(X_2)+\dots+f_p(X_p)+\varepsilon,$$
der hver $f_j$ er en glatt, ukjent funksjon. For binær respons: $\log\frac{\mu(X)}{1-\mu(X)}=\alpha+\sum_jf_j(X_j)$.</p>
<ul><li><b>Fleksibelt per variabel</b>, men <b>ingen samspill</b>: effekten av $X_1$ er den samme uansett verdien av $X_2$.</li>
<li><b>Tolkbart:</b> hver $\hat f_j$ kan plottes for seg – «effekten av $X_j$ når de andre holdes fast».</li>
<li><b>Unngår dimensjonsforbannelsen</b>: vi glatter i én dimensjon av gangen.</li>
<li>Hver $f_j$ er bare bestemt opp til en konstant, så vi krever $\sum_if_j(x_{ij})=0$. Da er $\hat\alpha=\bar y$.</li></ul>
<p>Modellen kan blandes: noen ledd lineære, noen glatte, noen kategoriske, og samspill kan legges til eksplisitt ($f_{12}(X_1,X_2)$).</p>
<div data-ov="ga1"></div>`,
checks: [
{ id: 'ga1', q: R`<p>Hva kan en additiv modell $\alpha+f_1(X_1)+f_2(X_2)$ <i>ikke</i> fange?</p>`, opts: [R`At effekten av $X_1$ er ikke-lineær`, R`At effekten av $X_1$ avhenger av nivået på $X_2$`, R`At $X_2$ ikke har noen effekt`, R`En lineær effekt av $X_1$`], a: 1,
  why: [R`Det er nettopp det $f_1$ gjør.`, null, R`Da er bare $\hat f_2\approx0$.`, R`Lineære funksjoner er et spesialtilfelle av glatte $f_1$.`], sol: R`<p>Samspill. Hver $f_j$ avhenger bare av sin egen variabel.</p>` }] },

{ key: 'backfitting', title: 'Backfitting: algoritmen og et eksempel for hånd', html: R`
<p>Kriteriet er penalisert RSS: $\sum_i\big(y_i-\alpha-\sum_jf_j(x_{ij})\big)^2+\sum_j\lambda_j\int f_j''(t)^2dt$. Løsningen finnes med <b>backfitting</b>:</p>
<div class="deriv"><ol>
<li>Start: $\hat\alpha=\bar y$, $\hat f_j\equiv0$.</li>
<li>Gå gjennom $j=1,\dots,p,1,\dots,p,\dots$: <br>beregn partielle residualer $r_i=y_i-\hat\alpha-\sum_{k\ne j}\hat f_k(x_{ik})$, <br>glatt dem mot $x_j$: $\hat f_j\leftarrow\mathcal S_j[\{x_{ij},r_i\}]$, <br>sentrer: $\hat f_j\leftarrow\hat f_j-\frac1N\sum_i\hat f_j(x_{ij})$.</li>
<li>Stopp når $\hat f_j$ slutter å endre seg.</li></ol></div>
<p><b>Ideen:</b> hvis alle de andre funksjonene var kjent, ville $r_i$ inneholde bare $f_j(x_{ij})$ pluss støy – så glatt den.</p>
<div class="deriv"><p><b>Eksempel med lineære «glattere»</b> (da må backfitting konvergere mot vanlig minste kvadrater):</p>
<p>$x_1=(-1,0,1,0)$, $x_2=(-1,1,1,-1)$, $y=(-2,1,3,-2)$. $\bar y=0$, og minste kvadrater gir $\hat\beta=(1;\,1{,}5)$.</p>
<p><b>Runde 1, $j=1$:</b> $r=y$, $\hat\beta_1=\frac{x_1^Tr}{x_1^Tx_1}=\frac{2+0+3+0}{2}=2{,}5$.</p>
<p><b>Runde 1, $j=2$:</b> $r=y-2{,}5x_1=(0{,}5;\ 1;\ 0{,}5;\ -2)$, $\hat\beta_2=\frac{-0{,}5+1+0{,}5+2}4=0{,}75$.</p>
<p><b>Videre:</b> $(1{,}75;\ 1{,}125)$, $(1{,}375;\ 1{,}3125)$, $(1{,}1875;\ 1{,}406)$, … → $(1;\ 1{,}5)$.</p></div>
<p>Fordi $x_1$ og $x_2$ er korrelerte ($x_1^Tx_2=2$), tar første runde «for mye» på $x_1$. Backfitting retter det opp gradvis – samme fenomen som Gauss–Seidel og koordinatvis nedstigning for lasso (modul 3). Med ukorrelerte variabler ville den konvergert etter én runde.</p>
<div data-ov="bf1"></div><div data-ov="bf2"></div>`,
checks: [
{ id: 'bf1', q: R`<p>Fortsett eksemplet: i runde 2 er $\hat\beta_2=0{,}75$ fra runde 1. Regn ut $\hat\beta_1$ i runde 2.</p>`, ans: [{ l: R`$\hat\beta_1$`, v: 1.75 }], hint: R`$r=y-0{,}75x_2=(-1{,}25;\ 0{,}25;\ 2{,}25;\ -1{,}25)$. Del $x_1^Tr$ på $x_1^Tx_1=2$.`, errs: [{ v: 2.5, m: R`Du har brukt $r=y$ igjen. I runde 2 skal den nyeste $\hat f_2$ trekkes fra.` }],
  sol: R`<p>$x_1^Tr=1{,}25+0+2{,}25+0=3{,}5$, så $\hat\beta_1=1{,}75$.</p>` },
{ id: 'bf2', q: R`<p>Hvorfor sentrerer vi $\hat f_j$ i hvert steg?</p>`, opts: [R`For å gjøre glattingen raskere`, R`Fordi $\alpha$ og en konstant i $f_j$ ikke kan skilles fra hverandre (identifiserbarhet)`, R`For å få $\hat f_j\ge0$`, R`Fordi glatteren krever sentrerte $x$`], a: 1, sol: R`<p>$\alpha+f_j$ er uendret om vi legger $c$ til $f_j$ og trekker $c$ fra $\alpha$. Med $\sum_if_j(x_{ij})=0$ blir løsningen entydig og $\hat\alpha=\bar y$.</p>` }] },

{ key: 'gam-logit', title: 'Additiv logistisk regresjon og GAM i praksis', html: R`
<p>For binær $Y$ kombineres Newton–Raphson (IRLS fra modul 4) med backfitting: i hver Newton-iterasjon lager vi den justerte responsen $z_i=\hat\eta_i+\frac{y_i-\hat p_i}{\hat p_i(1-\hat p_i)}$ og vektene $w_i=\hat p_i(1-\hat p_i)$, og tilpasser en <b>vektet</b> additiv modell til $z$ med backfitting (ESL algoritme 9.2).</p>
<p><b>Spam-eksemplet (ESL 9.1.2):</b> 57 kovariater, hver glattet med 4 frihetsgrader. Feilrate 5,5 % mot 7,6 % for lineær logistisk regresjon. Plottene av $\hat f_j$ viser f.eks. at forekomsten av «remove» og dollartegnet øker spam-sannsynligheten kraftig opp til et nivå, så flater ut – noe en lineær modell ikke fanger.</p>
<pre><code>library(gam)
fit &lt;- gam(spam ~ s(remove, 4) + s(free, 4) + ..., family = binomial, data = d)
plot(fit, se = TRUE)</code></pre>
<p><b>Begrensninger:</b> med mange variabler kan GAM overtilpasse (hver har sin df), og samspill må legges inn for hånd. Det er her trær og boosting (modul 8–9) kommer inn.</p>
<div data-ov="gl1"></div>`,
checks: [
{ id: 'gl1', q: R`<p>En GAM har 10 kovariater, hver glattet med 4 frihetsgrader, pluss konstantledd. Hvor mange effektive frihetsgrader bruker modellen omtrent?</p>`, ans: [{ l: 'df', v: 41, tol: 0 }], hint: R`Summer frihetsgradene og legg til 1 for $\alpha$.`, errs: [{ v: 40, m: R`Husk konstantleddet $\alpha$.` }], sol: R`<p>$10\cdot4+1=41$ (ofte rapporteres df per ledd som 4 inkludert den lineære delen).</p>` }] },

{ key: 'tre-ide', title: 'Trær: oppdeling i bokser og rekursiv binær splitting', html: R`
<p>Et regresjonstre deler kovariatrommet i rektangler $R_1,\dots,R_M$ og predikerer en konstant i hver:
$$\hat f(x)=\sum_{m=1}^M\hat c_m\,I(x\in R_m),\qquad\hat c_m=\mathrm{ave}(y_i\mid x_i\in R_m).$$</p>
<p>Å finne den beste oppdelingen globalt er beregningsmessig umulig, så vi bruker en <b>grådig</b> algoritme: finn den ene splitten (variabel $j$, punkt $s$) som minimerer
$$\min_{j,s}\Big[\sum_{x_i\in R_1(j,s)}(y_i-\hat c_1)^2+\sum_{x_i\in R_2(j,s)}(y_i-\hat c_2)^2\Big],\quad R_1=\{X_j\le s\},\ R_2=\{X_j\gt s\},$$
og gjenta i hver del. For hver variabel trenger vi bare å prøve $N-1$ splittpunkter (midt mellom sorterte verdier).</p>
<p><b>Fordeler:</b> tolkbare, håndterer kategoriske variabler og manglende data, fanger samspill automatisk. <b>Ulemper:</b> høy varians (en liten endring i data kan gi et helt annet tre), og hakkete $\hat f$.</p>
<div data-ov="tr1"></div>`,
checks: [
{ id: 'tr1', q: R`<p>Med $N=100$ observasjoner og $p=5$ kontinuerlige kovariater: hvor mange kandidatsplitter må vurderes ved roten?</p>`, ans: [{ l: 'Antall', v: 495, tol: 0 }], hint: R`$N-1$ splittpunkter per variabel.`, sol: R`<p>$5\cdot99=495$ (forutsatt ulike verdier).</p>` }] },

{ key: 'tre-regnet', title: 'Beste splitt regnet ut for hånd', html: R`
<div class="deriv"><p><b>Data:</b> $x=(1,2,3,4,5,6)$ og $y=(1;\ 2;\ 1{,}5;\ 6;\ 7;\ 6{,}5)$. Total RSS ved roten: $\bar y=4$, RSS $=38{,}5$.</p>
<table><thead><tr><th>Splitt $s$</th><th>$\hat c_1$</th><th>$\hat c_2$</th><th>RSS</th></tr></thead><tbody>
<tr><td>1,5</td><td>1</td><td>4,6</td><td>27,7</td></tr>
<tr><td>2,5</td><td>1,5</td><td>5,25</td><td>19,75</td></tr>
<tr><td><b>3,5</b></td><td><b>1,5</b></td><td><b>6,5</b></td><td><b>1,0</b></td></tr>
<tr><td>4,5</td><td>2,625</td><td>6,75</td><td>15,81</td></tr>
<tr><td>5,5</td><td>3,5</td><td>6,5</td><td>31,0</td></tr></tbody></table>
<p><b>Utregning for $s=3{,}5$:</b> venstre $(1;\ 2;\ 1{,}5)$ har snitt $1{,}5$ og RSS $0{,}25+0{,}25+0=0{,}5$; høyre $(6;\ 7;\ 6{,}5)$ har snitt $6{,}5$ og RSS $0{,}5$. Totalt $1{,}0$.</p>
<p>Splitten reduserer RSS fra 38,5 til 1,0 – den forklarer 97 % av variasjonen.</p></div>
<p>Prøv å bygge trær selv og se hvordan dybden påvirker tilpasningen:</p>
<div data-lab="tre"></div><div data-ov="tr2"></div><div data-prob="g-split"></div>`,
checks: [
{ id: 'tr2', q: R`<p>Regn ut RSS for splitten $s=2{,}5$ i eksemplet.</p>`, ans: [{ l: 'RSS', v: 19.75 }], hint: R`Venstre: $(1;\,2)$ med snitt 1,5. Høyre: $(1{,}5;\ 6;\ 7;\ 6{,}5)$ med snitt 5,25.`, errs: [{ v: 0.5, m: R`Du har bare tatt med venstre del. Legg til RSS for høyre del.` }],
  sol: R`<p>Venstre: $0{,}25+0{,}25=0{,}5$. Høyre: $(1{,}5-5{,}25)^2+(0{,}75)^2+(1{,}75)^2+(1{,}25)^2=14{,}0625+0{,}5625+3{,}0625+1{,}5625=19{,}25$. Totalt $19{,}75$.</p>` }] },

{ key: 'urenhet', title: 'Klassifikasjonstrær: Gini, entropi og feilrate sammenlignet', html: R`
<p>I node $m$ med andeler $\hat p_{mk}$ av klasse $k$ bruker vi et urenhetsmål $Q_m$:</p>
<ul><li>Feilrate: $1-\max_k\hat p_{mk}$</li><li>Gini-indeks: $\sum_k\hat p_{mk}(1-\hat p_{mk})=1-\sum_k\hat p_{mk}^2$</li><li>Entropi (devians): $-\sum_k\hat p_{mk}\log\hat p_{mk}$</li></ul>
<p>En splitt vurderes med den vektede urenheten $\frac{N_L}NQ_L+\frac{N_R}NQ_R$.</p>
<div class="deriv"><p><b>Eksempel (ESL 9.2.3):</b> 100 observasjoner, 50 i hver klasse. To kandidatsplitter:</p>
<p><b>A:</b> venstre $(40,10)$, høyre $(10,40)$. <b>B:</b> venstre $(30,0)$, høyre $(20,50)$.</p>
<table><thead><tr><th></th><th>A</th><th>B</th></tr></thead><tbody>
<tr><td>Feilrate</td><td>$0{,}5\cdot0{,}2+0{,}5\cdot0{,}2=0{,}20$</td><td>$0{,}3\cdot0+0{,}7\cdot\frac{20}{70}=0{,}20$</td></tr>
<tr><td>Gini</td><td>$0{,}5\cdot0{,}32+0{,}5\cdot0{,}32=0{,}320$</td><td>$0{,}3\cdot0+0{,}7\cdot0{,}408=0{,}286$</td></tr>
<tr><td>Entropi</td><td>$0{,}500$</td><td>$0{,}419$</td></tr></tbody></table></div>
<p><b>Lærdom:</b> feilraten kan ikke skille A og B, men Gini og entropi foretrekker B fordi den lager en helt <b>ren</b> node. Gini og entropi er glatte (deriverbare) og mer følsomme for nodesannsynligheter – derfor brukes de til å <i>vokse</i> treet, mens feilrate ofte brukes til å <i>beskjære</i>.</p>
<div data-ov="ur1"></div><div data-ov="ur2"></div><div data-prob="g-gini"></div><div data-prob="g-ginidec"></div>`,
checks: [
{ id: 'ur1', q: R`<p>Regn ut Gini-indeksen i en node med klassefordeling $(20,50)$.</p>`, ans: [{ l: 'Gini', v: 1 - (2 / 7) ** 2 - (5 / 7) ** 2 }], hint: R`$1-(2/7)^2-(5/7)^2$.`, errs: [{ v: 2 / 7, m: R`Det er feilraten $1-\max_k\hat p_k$, ikke Gini.` }], sol: R`<p>$1-0{,}0816-0{,}5102=0{,}408$.</p>` },
{ id: 'ur2', q: R`<p>Hvorfor foretrekkes Gini eller entropi framfor feilrate når treet vokser?</p>`, opts: [R`De er raskere å regne ut`, R`De belønner rene noder og er mer følsomme for endringer i nodesannsynlighetene`, R`De gir alltid færre bladnoder`, R`Feilrate er ikke definert for to klasser`], a: 1, sol: R`<p>Feilraten er stykkevis lineær og kan være flat over mange splitter (som A og B over). Gini og entropi er strengt konkave og skiller dem.</p>` }] },

{ key: 'beskjaering', title: 'Kostnad–kompleksitet-beskjæring regnet ut', html: R`
<p>Et stort tre $T_0$ overtilpasser. Vi beskjærer ved å minimere
$$C_\alpha(T)=\sum_{m=1}^{|T|}N_mQ_m(T)+\alpha|T|,$$
der $|T|$ er antall bladnoder. $\alpha=0$ gir $T_0$; stor $\alpha$ gir bare roten.</p>
<p><b>Svakeste ledd:</b> for hver $\alpha$ finnes et entydig minste optimalt subtre $T_\alpha$, og disse ligger i en nøstet sekvens. Den finnes ved å fjerne den indre noden som øker RSS minst per fjernet blad.</p>
<div class="deriv"><p><b>Eksempel:</b> sekvensen av subtrær har</p>
<table><thead><tr><th>Tre</th><th>$|T|$</th><th>RSS</th></tr></thead><tbody><tr><td>$T_0$</td><td>5</td><td>10</td></tr><tr><td>$T_1$</td><td>3</td><td>14</td></tr><tr><td>$T_2$</td><td>2</td><td>20</td></tr><tr><td>$T_3$</td><td>1</td><td>40</td></tr></tbody></table>
<p><b>Overgangspunktene:</b> $T_0\to T_1$ lønner seg når $\alpha\gt\frac{14-10}{5-3}=2$, $T_1\to T_2$ når $\alpha\gt\frac{20-14}{3-2}=6$, og $T_2\to T_3$ når $\alpha\gt\frac{40-20}{2-1}=20$.</p>
<p><b>For $\alpha=4$:</b> $C=(30;\ 26;\ 28;\ 44)$, så $T_1$ velges. ✓ (mellom 2 og 6).</p></div>
<p>$\alpha$ velges med kryssvalidering, ofte med «1-SE-regelen»: det minste treet med CV-feil innenfor ett standardavvik av minimum.</p>
<div data-ov="bs1"></div><div data-ov="bs2"></div><div data-prob="g-alpha"></div>`,
checks: [
{ id: 'bs1', q: R`<p>Hvilket tre velges i eksemplet for $\alpha=10$? Oppgi antall bladnoder $|T|$.</p>`, ans: [{ l: '$|T|$', v: 2, tol: 0 }], hint: R`Regn $C_\alpha=\text{RSS}+10|T|$ for alle fire, eller bruk overgangspunktene.`, sol: R`<p>$C=(60;\ 44;\ 40;\ 50)$, så $T_2$ med 2 blader. $\alpha=10$ ligger mellom 6 og 20.</p>` },
{ id: 'bs2', q: R`<p>Ved hvilken $\alpha$ blir det like godt å fjerne alt og bare beholde roten ($T_2\to T_3$)?</p>`, ans: [{ l: R`$\alpha$`, v: 20 }], hint: R`Økning i RSS delt på antall fjernede blader.`, sol: R`<p>$\frac{40-20}{2-1}=20$.</p>` }] },

{ key: 'tre-vs', title: 'Trær, GAM og lineære modeller – når passer hva?', html: R`
<table><thead><tr><th></th><th>Lineær</th><th>GAM</th><th>Tre</th></tr></thead><tbody>
<tr><td>Ikke-linearitet</td><td>nei</td><td>ja, glatt</td><td>ja, trappetrinn</td></tr>
<tr><td>Samspill</td><td>bare eksplisitt</td><td>bare eksplisitt</td><td>automatisk</td></tr>
<tr><td>Tolkbarhet</td><td>høy</td><td>høy (plott)</td><td>høy for små trær</td></tr>
<tr><td>Varians</td><td>lav</td><td>middels</td><td>høy</td></tr>
<tr><td>Sann $f$ lineær</td><td>best</td><td>nesten like bra</td><td>dårlig (trapper)</td></tr></tbody></table>
<p><b>Andre detaljer fra ESL 9.2.4:</b> kategoriske variabler med $q$ nivåer har $2^{q-1}-1$ mulige splitter, men for binær respons kan nivåene sorteres etter andel i klasse 1, og da holder $q-1$. Manglende verdier håndteres med <b>surrogatsplitter</b>. Trærnes høye varians er motivasjonen for bagging og random forests i neste modul.</p>
<div data-ov="tv1"></div>`,
checks: [
{ id: 'tv1', q: R`<p>Hvor mange mulige binære splitter har en kategorisk variabel med $q=5$ nivåer (uten sorteringstrikset)?</p>`, ans: [{ l: 'Antall', v: 15, tol: 0 }], hint: R`$2^{q-1}-1$.`, sol: R`<p>$2^4-1=15$.</p>` }] }
]
};
})();
