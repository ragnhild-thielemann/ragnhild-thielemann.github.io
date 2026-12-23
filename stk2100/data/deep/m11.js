/* Grundig gjennomgang, modul 10 (id m11): nevrale nett, ESL 11.1 og 11.3–11.8, 11.10.
   Talleksemplene er kontrollert i Python. */
(function () {
const R = String.raw;
window.STK.deep.m11 = {
intro: R`Et nevralt nett med ett skjult lag er en ikke-lineær regresjonsmodell der basisfunksjonene selv estimeres. Du teller parametre, regner et framoverpass og et bakoverpass (backpropagation) for hånd på et lite nett, tar ett gradientsteg, og går gjennom de praktiske valgene: startverdier, weight decay, skalering og antall skjulte enheter.`,
sections: [
{ key: 'modell', title: 'Modellen: ett skjult lag', html: R`
<p>Med innputt $X\in\mathbb R^p$, $M$ skjulte enheter og $K$ utganger (ESL 11.3):</p>
<div class="deriv">$$Z_m=\sigma(\alpha_{0m}+\alpha_m^TX),\quad m=1,\dots,M$$
$$T_k=\beta_{0k}+\beta_k^TZ,\quad k=1,\dots,K$$
$$f_k(X)=g_k(T),\quad k=1,\dots,K$$</div>
<ul><li><b>Aktiveringsfunksjon:</b> typisk sigmoiden $\sigma(v)=\frac1{1+e^{-v}}$. Hvis $\sigma$ var identiteten, ville hele modellen vært lineær i $X$ – ikke-lineariteten er hele poenget.</li>
<li><b>Utgangsfunksjon:</b> regresjon: $g_k(T)=T_k$. Klassifikasjon: <b>softmax</b> $g_k(T)=\frac{e^{T_k}}{\sum_le^{T_l}}$, som gir sannsynligheter som summerer til 1.</li>
<li>Hver $Z_m$ er en basisfunksjon $\sigma(\alpha_{0m}+\alpha_m^TX)$, en «rygg» i retningen $\alpha_m$. Modellen er altså $f(X)=\beta_0+\sum_m\beta_m\sigma(\alpha_{0m}+\alpha_m^TX)$ – en basisutvidelse der basisen tilpasses dataene.</li>
<li><b>Universell approksimasjon:</b> med nok skjulte enheter kan slike nett tilnærme enhver kontinuerlig funksjon på et kompakt område.</li></ul>
<div data-ov="mo1"></div>`,
checks: [
{ id: 'mo1', q: R`<p>Hva blir et nevralt nett med ett skjult lag og regresjonsutgang hvis aktiveringsfunksjonen er $\sigma(v)=v$?</p>`, opts: [R`En lineær regresjonsmodell`, R`En logistisk regresjonsmodell`, R`En glattende spline`, R`Et regresjonstre`], a: 0, sol: R`<p>Lineære funksjoner av lineære funksjoner er lineære: $f(X)=\beta_0+\sum_m\beta_m(\alpha_{0m}+\alpha_m^TX)$, som er $c+d^TX$.</p>` }] },

{ key: 'parametre', title: 'Telle parametre', html: R`
<div class="deriv"><p><b>Skjult lag:</b> hver av de $M$ enhetene har $p$ vekter pluss ett konstantledd: $M(p+1)$.</p>
<p><b>Utgangslag:</b> hver av de $K$ utgangene har $M$ vekter pluss konstantledd: $K(M+1)$.</p>
<p><b>Totalt:</b> $M(p+1)+K(M+1)$.</p>
<p><b>Eksempel:</b> $p=4$, $M=3$, $K=2$: $3\cdot5+2\cdot4=23$ parametre.</p></div>
<p>Antallet vokser raskt, og nettet har ofte flere parametre enn observasjoner. Det krever regularisering (avsnittet om weight decay).</p>
<div data-ov="pa1"></div><div data-prob="g-nnpar"></div>`,
checks: [
{ id: 'pa1', q: R`<p>Et nett for klassifikasjon av håndskrevne sifre har $p=256$ innputt, $M=12$ skjulte enheter og $K=10$ klasser. Hvor mange parametre?</p>`, ans: [{ l: 'Antall', v: 12 * 257 + 10 * 13, tol: 0 }], hint: R`$M(p+1)+K(M+1)$.`, errs: [{ v: 12 * 256 + 10 * 12, m: R`Du har glemt konstantleddene (bias) i begge lag.` }], sol: R`<p>$12\cdot257+10\cdot13=3084+130=3214$.</p>` }] },

{ key: 'framover', title: 'Framoverpass regnet ut for hånd', html: R`
<div class="deriv"><p><b>Nett:</b> $p=2$, $M=2$, $K=1$ (regresjon), sigmoid i skjult lag.</p>
<p>$\alpha_1=(\alpha_{01};\ \alpha_{11},\alpha_{21})=(0;\ 1,-1)$, $\alpha_2=(0{,}5;\ 0{,}5,\ 0{,}5)$, $\beta=(\beta_0;\ \beta_1,\beta_2)=(0{,}2;\ 1,-1)$. Innputt $x=(1,2)$.</p>
<p><b>Steg 1 – lineære kombinasjoner:</b> $v_1=0+1\cdot1-1\cdot2=-1$ og $v_2=0{,}5+0{,}5\cdot1+0{,}5\cdot2=2$.</p>
<p><b>Steg 2 – aktiveringer:</b> $z_1=\sigma(-1)=0{,}269$ og $z_2=\sigma(2)=0{,}881$.</p>
<p><b>Steg 3 – utgang:</b> $f(x)=0{,}2+1\cdot0{,}269-1\cdot0{,}881=-0{,}412$.</p>
<p><b>Steg 4 – tap:</b> med $y=1$ er $(y-f)^2=(1{,}412)^2=1{,}993$.</p></div>
<div data-ov="fw1"></div><div data-prob="g-nnfwd"></div>`,
checks: [
{ id: 'fw1', q: R`<p>Samme nett, men innputt $x=(0,0)$. Hva er $f(x)$?</p>`, ans: [{ l: R`$f(0,0)$`, v: 0.2 + 0.5 - 1 / (1 + Math.exp(-0.5)) }], hint: R`$v_1=0$, $v_2=0{,}5$. $\sigma(0)=0{,}5$ og $\sigma(0{,}5)=0{,}622$.`, errs: [{ v: 0.2 + 0 - 0.5, m: R`Du har brukt $v_m$ i stedet for $z_m=\sigma(v_m)$ i utgangslaget.` }],
  sol: R`<p>$z=(0{,}5;\ 0{,}622)$, $f=0{,}2+0{,}5-0{,}622=0{,}078$.</p>` }] },

{ key: 'backprop', title: 'Backpropagation: utledning og tallene i eksemplet', html: R`
<p>Med kvadratisk tap $R_i=\sum_k(y_{ik}-f_k(x_i))^2$ og $z_{mi}=\sigma(\alpha_{0m}+\alpha_m^Tx_i)$ gir kjerneregelen (ESL 11.4):</p>
<div class="deriv"><p><b>Utgangslaget:</b> $\frac{\partial R_i}{\partial\beta_{km}}=-2(y_{ik}-f_k(x_i))g_k'(\beta_k^Tz_i)\,z_{mi}=\delta_{ki}z_{mi}$.</p>
<p><b>Skjult lag:</b> $\frac{\partial R_i}{\partial\alpha_{m\ell}}=-\sum_k2(y_{ik}-f_k(x_i))g_k'(\beta_k^Tz_i)\beta_{km}\sigma'(\alpha_m^Tx_i)x_{i\ell}=s_{mi}x_{i\ell}$.</p>
<p><b>Back-propagation-likningene:</b> $s_{mi}=\sigma'(\alpha_m^Tx_i)\sum_k\beta_{km}\delta_{ki}$. Feilene $\delta$ ved utgangen sendes <b>bakover</b> gjennom vektene $\beta$ for å gi feilene $s$ i skjult lag.</p></div>
<div class="deriv"><p><b>I eksemplet</b> ($g$ = identitet, så $g'=1$): $\delta=-2(1-(-0{,}412))=-2{,}824$.</p>
<p><b>Gradienter for $\beta$:</b> $\delta\cdot(1;\ z_1;\ z_2)=(-2{,}824;\ -0{,}759;\ -2{,}487)$.</p>
<p><b>Feil i skjult lag:</b> $\sigma'(v)=\sigma(v)(1-\sigma(v))$, så
$s_1=0{,}269\cdot0{,}731\cdot1\cdot(-2{,}824)=-0{,}555$ og $s_2=0{,}881\cdot0{,}119\cdot(-1)\cdot(-2{,}824)=0{,}296$.</p>
<p><b>Gradienter for $\alpha_1$:</b> $s_1\cdot(1;\ x_1;\ x_2)=(-0{,}555;\ -0{,}555;\ -1{,}110)$.</p></div>
<div class="deriv"><p><b>Gradientsteg</b> med læringsrate $\gamma=0{,}1$: $\beta\leftarrow\beta-\gamma\nabla_\beta R=(0{,}2;\,1;\,-1)+0{,}1\cdot(2{,}824;\ 0{,}759;\ 2{,}487)=(0{,}482;\ 1{,}076;\ -0{,}751)$. Alle tre øker $f(x)$ mot $y=1$, som de skal.</p></div>
<div data-ov="bp1"></div><div data-ov="bp2"></div><div data-prob="g-gd"></div>`,
checks: [
{ id: 'bp1', q: R`<p>Hva er $\sigma'(0)$ for sigmoiden?</p>`, ans: [{ l: R`$\sigma'(0)$`, v: 0.25 }], hint: R`$\sigma'(v)=\sigma(v)(1-\sigma(v))$.`, sol: R`<p>$0{,}5\cdot0{,}5=0{,}25$ – den største verdien $\sigma'$ kan ha.</p>` },
{ id: 'bp2', q: R`<p>Bruk tallene i eksemplet: hva er gradienten $\partial R/\partial\alpha_{22}$ (vekten fra $x_2$ til skjult enhet 2)?</p>`, ans: [{ l: 'Gradient', v: 0.29647 * 2, tol: 0.01 }], hint: R`$s_2\cdot x_2$ med $s_2=0{,}296$ og $x_2=2$.`, errs: [{ v: 0.29647, m: R`Du har glemt å gange med innputtet $x_2=2$.` }], sol: R`<p>$0{,}296\cdot2=0{,}593$.</p>` }] },

{ key: 'trening', title: 'Trening i praksis: startverdier, flere minima og epoker', html: R`
<ul>
<li><b>Startverdier:</b> vektene startes tilfeldig nær null. Da er sigmoiden nesten lineær ($\sigma(v)\approx\frac12+\frac v4$), og nettet starter som en nesten lineær modell som blir mer ikke-lineær etter hvert. Starter vi <i>eksakt</i> i null, er alle gradienter til $\alpha$ null og algoritmen kommer aldri i gang (symmetri). Store startverdier gir ofte dårlige løsninger.</li>
<li><b>Flere lokale minima:</b> $R(\theta)$ er ikke konveks. Prøv flere startverdier og velg den med lavest (penalisert) feil, eller midle prediksjonene (ESL 11.5.4). Bagging av nett er også et alternativ.</li>
<li><b>Gradientnedstigning:</b> $\theta^{(r+1)}=\theta^{(r)}-\gamma_r\nabla R$. Én gjennomgang av alle data er en <b>epoke</b>. Oppdatering per observasjon (stokastisk) eller per minibatch er vanlig og billig.</li>
<li><b>Tidlig stopp:</b> stopp treningen når feilen på valideringsdata begynner å øke – en implisitt regularisering, siden vektene starter nær null.</li></ul>
<div data-ov="tn1"></div>`,
checks: [
{ id: 'tn1', q: R`<p>Hvorfor startes vektene nær null, men ikke eksakt i null?</p>`, opts: [R`For at nettet skal starte nær en lineær modell, men gradientene til de skjulte vektene ikke skal være null og alle enheter ikke skal bli like`, R`For å unngå at sigmoiden blir negativ`, R`Fordi null gir et globalt minimum`, R`Det spiller ingen rolle`], a: 0, sol: R`<p>Nær null er $\sigma$ nesten lineær. Eksakt null gir symmetri: alle skjulte enheter får samme oppdatering og forblir like (og med $\beta=0$ er gradientene til $\alpha$ null).</p>` }] },

{ key: 'weight-decay', title: 'Overtilpasning og weight decay', html: R`
<p>Legg til en straff, analogt med ridge (modul 3):
$$R(\theta)+\lambda J(\theta),\qquad J(\theta)=\sum_{k,m}\beta_{km}^2+\sum_{m,\ell}\alpha_{m\ell}^2.$$</p>
<ul><li>Gradientsteget får et ekstra ledd $2\lambda\theta$: vektene «forfaller» mot null i hvert steg – derav navnet.</li>
<li>$\lambda$ velges med kryssvalidering. ESL fig. 11.4 viser at weight decay gir mye bedre testfeil enn uten, og at resultatet er robust for antall skjulte enheter når $\lambda$ er valgt godt.</li>
<li><b>Weight elimination</b>: $J(\theta)=\sum\frac{\beta^2}{1+\beta^2}+\sum\frac{\alpha^2}{1+\alpha^2}$ krymper små vekter mer, som lasso-aktig seleksjon.</li></ul>
<div data-ov="wd1"></div>`,
checks: [
{ id: 'wd1', q: R`<p>En vekt er $\beta=2$, gradienten av tapet er $0{,}5$, $\lambda=0{,}1$ og $\gamma=0{,}1$. Hva er $\beta$ etter ett steg med weight decay?</p>`, ans: [{ l: R`$\beta$`, v: 2 - 0.1 * (0.5 + 2 * 0.1 * 2) }], hint: R`$\beta-\gamma\big(\partial R/\partial\beta+2\lambda\beta\big)$.`, errs: [{ v: 1.95, m: R`Du har bare tatt med tapsgradienten. Weight decay legger til $2\lambda\beta=0{,}4$.` }], sol: R`<p>$2-0{,}1(0{,}5+0{,}4)=1{,}91$.</p>` }] },

{ key: 'skalering', title: 'Skalering, antall skjulte enheter og lag', html: R`
<ul>
<li><b>Skalering av innputt:</b> standardiser alle $X_j$ til gjennomsnitt 0 og standardavvik 1. Da har startverdiene og straffen samme betydning for alle variabler (ESL anbefaler tilfeldige startvekter uniformt i $[-0{,}7;\ 0{,}7]$).</li>
<li><b>Antall skjulte enheter:</b> det er generelt bedre med for mange enn for få – for få gir for lite fleksibilitet, mens for mange tas hånd om av weight decay. Typisk 5–100.</li>
<li><b>Flere lag:</b> gir hierarkiske trekk og brukes i dyp læring. Valg av arkitektur er en kunst, styrt av forkunnskap og eksperimentering.</li>
<li><b>Klassifikasjon:</b> bruk softmax-utgang og kryssentropi $-\sum_i\sum_ky_{ik}\log f_k(x_i)$. Da er modellen en multinomisk logistisk regresjon i de skjulte enhetene.</li></ul>
<div data-ov="sk1"></div><div data-prob="g-softmax"></div>`,
checks: [
{ id: 'sk1', q: R`<p>Utgangene i et klassifikasjonsnett er $T=(2,1,0)$. Hva er softmax-sannsynligheten for klasse 1?</p>`, ans: [{ l: R`$g_1(T)$`, v: Math.exp(2) / (Math.exp(2) + Math.exp(1) + 1) }], hint: R`$\frac{e^2}{e^2+e^1+e^0}$.`, errs: [{ v: 2 / 3, m: R`Du har normalisert $T$ direkte. Softmax eksponentierer først.` }], sol: R`<p>$\frac{7{,}389}{7{,}389+2{,}718+1}=0{,}665$.</p>` }] },

{ key: 'zip', title: 'Eksempler: simulerte data og håndskrevne sifre (ESL 11.6–11.7)', html: R`
<p><b>Simulerte data (11.6):</b> summen av sigmoider og en radial funksjon. Med weight decay $\lambda\approx0{,}1$ og 10 skjulte enheter kommer nettet nær Bayes-feilen; uten weight decay overtilpasser det. Testfeilen varierer mye mellom startverdier – derfor flere starter.</p>
<p><b>ZIP-koder (11.7):</b> $16\times16$ piksler. Fem nett sammenlignes. Et fullt koblet nett med 12 skjulte enheter gir rundt 87 % treffsikkerhet. Nett med <b>lokal tilkobling</b> og <b>delte vekter</b> (forløperen til konvolusjonsnett) gjør det mye bedre: et nett med delte vekter og bare omtrent en tredjedel så mange frie vekter når rundt 94 %, og det beste nettet rundt 98 %. Lærdom: struktur som passer problemet (her: bilder er lokale og translasjonsinvariante) slår rå fleksibilitet.</p>
<p><b>Diskusjon (11.8):</b> nevrale nett fungerer best når prediksjon er målet og tolkning er mindre viktig, med mye data og høyt signal-støy-forhold. De er vanskelige å tolke.</p>
<div data-ov="zp1"></div>`,
checks: [
{ id: 'zp1', q: R`<p>Hvorfor kan et nett med delte vekter ha færre frie parametre og likevel predikere bedre enn et fullt koblet nett?</p>`, opts: [R`Det trenes lenger`, R`Strukturen speiler problemet (samme mønster kan dukke opp hvor som helst i bildet), så variansen synker uten at biasen øker mye`, R`Det bruker ikke sigmoid`, R`Det har flere skjulte enheter`], a: 1, sol: R`<p>Delte vekter er en sterk, men riktig antakelse. Færre frie parametre gir lavere varians.</p>` }] },

{ key: 'eksamen', title: 'I R og eksamensoppskrift', html: R`
<pre><code>library(nnet)
x &lt;- scale(x)                                   # standardiser!
fit &lt;- nnet(x, y, size = 10, decay = 0.1, linout = TRUE, maxit = 500)
# klassifikasjon: nnet(class ~ ., data = d, size = 10, decay = 0.01)</code></pre>
<p><b>Typiske eksamensspørsmål:</b></p>
<ol><li>Skriv opp modellen og tell parametre.</li><li>Regn et framoverpass for gitte vekter.</li>
<li>Utled gradienten for $\beta$ og $\alpha$ (backpropagation) for kvadratisk tap.</li>
<li>Forklar startverdier, weight decay, skalering og valg av antall skjulte enheter.</li>
<li>Sammenlign med lineære modeller, GAM og trær.</li></ol>
<div data-lab="nn"></div>` }
]
};
})();
