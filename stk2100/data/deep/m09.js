/* Grundig gjennomgang, modul 8 (id m09): bagging og random forests, ESL 8.7, 15.1–15.3.1 og 15.3.4.
   Talleksemplene er kontrollert i Python. */
(function () {
const R = String.raw;
window.STK.deep.m09 = {
intro: R`Trær har lav bias og høy varians. Bagging og random forests utnytter det: gjennomsnitt av mange trær reduserer variansen, og tilfeldig variabelutvalg gjør trærne mindre korrelerte, slik at gjennomsnittet virker enda bedre. Du regner variansformelen, sannsynligheten for out-of-bag og «flertallets visdom».`,
sections: [
{ key: 'bootstrap', title: 'Bootstrap-utvalg og out-of-bag-observasjoner', html: R`
<p>Et bootstrap-utvalg $\mathbf Z^{*b}$ trekkes ved å trekke $N$ observasjoner <b>med tilbakelegging</b> fra treningsdataene.</p>
<div class="deriv"><p><b>Hvor mange observasjoner blir aldri trukket?</b> En bestemt observasjon trekkes ikke i én trekning med sannsynlighet $1-\frac1N$, og ikke i noen av de $N$ trekningene med sannsynlighet
$$\Big(1-\frac1N\Big)^N\ \xrightarrow{N\to\infty}\ e^{-1}=0{,}368.$$
For $N=10$: $0{,}9^{10}=0{,}349$. For $N=100$: $0{,}366$.</p></div>
<p>Altså er omtrent <b>en tredjedel</b> av dataene utenfor hvert bootstrap-utvalg. Disse kalles <b>out-of-bag</b> (OOB), og de gir en gratis testmengde for treet som ble tilpasset uten dem.</p>
<div data-ov="bo1"></div><div data-ov="bo2"></div>`,
checks: [
{ id: 'bo1', q: R`<p>Med $N=5$: hva er sannsynligheten for at en gitt observasjon er med i et bootstrap-utvalg?</p>`, ans: [{ l: 'Sannsynlighet', v: 1 - 0.8 ** 5 }], hint: R`$1-(1-1/N)^N$.`, errs: [{ v: 0.8 ** 5, m: R`Det er sannsynligheten for å <i>ikke</i> være med (OOB).` }, { v: 0.2, m: R`$1/N$ er sannsynligheten i én trekning; det er $N$ trekninger.` }], sol: R`<p>$1-0{,}8^5=1-0{,}328=0{,}672$.</p>` },
{ id: 'bo2', q: R`<p>Omtrent hvor mange trær er en gitt observasjon OOB for, når $B=500$ og $N$ er stor?</p>`, ans: [{ l: 'Antall trær', v: 500 * Math.exp(-1), tol: 0.02 }], hint: R`Hvert tre: sannsynlighet $e^{-1}$.`, sol: R`<p>$500\cdot0{,}368\approx184$ trær.</p>` }] },

{ key: 'bagging', title: 'Bagging: definisjon og hvorfor det reduserer varians', html: R`
<p><b>Bagging</b> (bootstrap aggregation, ESL 8.7): tilpass modellen på $B$ bootstrap-utvalg og ta gjennomsnittet,
$$\hat f_{\text{bag}}(x)=\frac1B\sum_{b=1}^B\hat f^{*b}(x).$$
For klassifikasjon: flertallsstemme over de $B$ klassifikatorene, eller gjennomsnitt av sannsynlighetene (gir ofte bedre resultater og bedre kalibrering).</p>
<div class="deriv"><p><b>Idealisert argument:</b> trekk $B$ uavhengige treningssett fra den sanne fordelingen. Da er $f_{\text{ag}}(x)=\E_{\mathcal P}\hat f^*(x)$ og
$$\E\big(Y-\hat f^*(x)\big)^2=\E\big(Y-f_{\text{ag}}(x)\big)^2+\E\big(\hat f^*(x)-f_{\text{ag}}(x)\big)^2\ \ge\ \E\big(Y-f_{\text{ag}}(x)\big)^2.$$
Det ekte aggregatet har aldri større kvadratisk feil. Bootstrap er en tilnærming til dette.</p></div>
<ul><li>Bagging hjelper mest for <b>ustabile</b> metoder med høy varians (dype trær). For lineær regresjon eller $k$-NN med stor $k$ gjør det lite.</li>
<li>Biasen endres ikke: det baggede treet har samme forventning som ett tre (tilpasset på bootstrap-data).</li>
<li>Med <b>0–1-tap</b> gjelder ikke dekomponeringen over: bagging av en dårlig klassifikator kan gjøre den <i>verre</i> (ESL 8.7.1).</li>
<li>Prisen: vi mister tolkbarheten til ett tre.</li></ul>
<div data-lab="bagging"></div><div data-ov="bg1"></div>`,
checks: [
{ id: 'bg1', q: R`<p>Hvilken metode har mest å tjene på bagging?</p>`, opts: [R`Minste kvadraters lineær regresjon med få kovariater`, R`Et dypt, ubeskåret regresjonstre`, R`Et tre med én splitt (stump)`, R`$k$-NN med $k=N$`], a: 1,
  why: [R`Lineær regresjon er stabil – bootstrap-tilpasningene ligner hverandre, og gjennomsnittet endrer lite.`, null, R`En stump har høy bias og ganske lav varians; bagging fjerner ikke bias.`, R`$k=N$ gir $\bar y$ – helt stabilt.`], sol: R`<p>Dype trær har lav bias og høy varians, akkurat det bagging forbedrer.</p>` }] },

{ key: 'korrelasjon', title: 'Variansen til et gjennomsnitt av korrelerte trær', html: R`
<p>La $\hat f^{*1},\dots,\hat f^{*B}$ være identisk fordelte med varians $\sigma^2$ og parvis korrelasjon $\rho$. Da er</p>
<div class="deriv"><p>$$\Var\Big(\frac1B\sum_b\hat f^{*b}\Big)=\frac1{B^2}\Big[B\sigma^2+B(B-1)\rho\sigma^2\Big]=\rho\sigma^2+\frac{1-\rho}B\sigma^2.$$</p>
<p><b>Utledning:</b> variansen av en sum er summen av alle kovarianser. Det er $B$ ledd $\Var=\sigma^2$ og $B(B-1)$ ledd $\Cov=\rho\sigma^2$. Del på $B^2$.</p></div>
<p><b>Konsekvens:</b> når $B\to\infty$ forsvinner andre ledd, men $\rho\sigma^2$ står igjen. Korrelasjonen mellom trærne setter et <b>gulv</b> for hvor mye bagging kan hjelpe. Bootstrap-trær er sterkt korrelerte, fordi de samme sterke variablene velges øverst i nesten alle trærne.</p>
<table><thead><tr><th>$\sigma^2$</th><th>$\rho$</th><th>$B$</th><th>Varians</th></tr></thead><tbody>
<tr><td>1</td><td>0,5</td><td>10</td><td>0,55</td></tr><tr><td>1</td><td>0,5</td><td>1000</td><td>0,50</td></tr><tr><td>1</td><td>0</td><td>25</td><td>0,04</td></tr></tbody></table>
<div data-ov="ko1"></div><div data-ov="ko2"></div><div data-prob="g-rhovar"></div>`,
checks: [
{ id: 'ko1', q: R`<p>$\sigma^2=4$, $\rho=0{,}2$, $B=25$. Hva er variansen til gjennomsnittet?</p>`, ans: [{ l: 'Varians', v: 0.928 }], hint: R`$\rho\sigma^2+(1-\rho)\sigma^2/B$.`, errs: [{ v: 0.16, m: R`Du har brukt $\sigma^2/B$, som om trærne var uavhengige. Ta med korrelasjonsleddet $\rho\sigma^2$.` }, { v: 0.8, m: R`Det er bare gulvet $\rho\sigma^2$. Legg til $(1-\rho)\sigma^2/B$.` }], sol: R`<p>$0{,}2\cdot4+0{,}8\cdot4/25=0{,}8+0{,}128=0{,}928$.</p>` },
{ id: 'ko2', q: R`<p>Med $\sigma^2=1$ og $\rho=0{,}3$: hva er den minste variansen et gjennomsnitt kan oppnå, uansett $B$?</p>`, ans: [{ l: 'Grense', v: 0.3 }], hint: R`La $B\to\infty$.`, sol: R`<p>$\rho\sigma^2=0{,}3$. For å komme lavere må korrelasjonen ned – det er ideen bak random forests.</p>` }] },

{ key: 'random-forest', title: 'Random forests: tilfeldig variabelutvalg i hver splitt', html: R`
<p><b>Algoritme (ESL 15.1):</b> for $b=1,\dots,B$:</p>
<div class="deriv"><ol><li>Trekk et bootstrap-utvalg av størrelse $N$.</li>
<li>Voks et tre: i hver node, velg tilfeldig $m$ av de $p$ variablene, finn beste splitt blant disse, og del noden. Fortsett til minste nodestørrelse $n_{\min}$.</li></ol>
<p>Prediksjon: gjennomsnitt (regresjon) eller flertallsstemme (klassifikasjon).</p></div>
<p><b>Hvorfor det virker:</b> med $m\lt p$ får også de svakere variablene sjansen, så trærne blir ulike og $\rho$ synker. Variansen til hvert tre øker litt, men gjennomsnittet blir bedre.</p>
<p><b>Standardvalg:</b> klassifikasjon $m=\lfloor\sqrt p\rfloor$ og $n_{\min}=1$; regresjon $m=\lfloor p/3\rfloor$ og $n_{\min}=5$. $m=p$ er vanlig bagging. I praksis bør $m$ justeres, f.eks. med OOB-feil.</p>
<div data-ov="rf1"></div><div data-ov="rf2"></div>`,
checks: [
{ id: 'rf1', q: R`<p>Et klassifikasjonsproblem har $p=30$ kovariater. Hva er standardverdien for $m$?</p>`, ans: [{ l: '$m$', v: 5, tol: 0 }], hint: R`$\lfloor\sqrt{30}\rfloor$.`, errs: [{ v: 10, m: R`$\lfloor p/3\rfloor$ er standard for <i>regresjon</i>.` }], sol: R`<p>$\sqrt{30}=5{,}48$, så $m=5$.</p>` },
{ id: 'rf2', q: R`<p>Hva er random forest med $m=p$?</p>`, opts: [R`Ett enkelt tre`, R`Bagging av trær`, R`Boosting`, R`Lasso`], a: 1, sol: R`<p>Når alle variablene er kandidater i hver splitt, er den eneste tilfeldigheten bootstrap-utvalget – det er bagging.</p>` }] },

{ key: 'oob', title: 'OOB-feil: kryssvalidering uten ekstra arbeid', html: R`
<p>For hver observasjon $i$: lag en prediksjon ved å bruke <b>bare trærne der $i$ var OOB</b> (omtrent $B/3$ trær). OOB-feilen er gjennomsnittet av tapet over alle $i$.</p>
<ul><li>Den er nesten identisk med $N$-fold (leave-one-out-lignende) kryssvalidering (ESL 15.3.1).</li>
<li>Den kommer «gratis» mens skogen vokser, så vi kan følge feilen og stoppe når den har flatet ut.</li>
<li>Den brukes til å velge $m$ og $n_{\min}$.</li></ul>
<p><b>Merk:</b> random forests overtilpasser ikke når $B$ øker – feilen stabiliserer seg. Men med svært dype trær og mange støyvariabler kan hver enkelt prediksjon fortsatt ha høy varians.</p>
<div data-ov="oo1"></div>`,
checks: [
{ id: 'oo1', q: R`<p>En observasjon er OOB for 4 trær, som predikerer klasse $(A,B,A,A)$. Sann klasse er $B$. Bidrar observasjonen til OOB-feilraten?</p>`, opts: [R`Ja, flertallet av OOB-trærne sier $A$`, R`Nei, ett av trærne sa $B$`, R`Nei, OOB bruker alle trærne`, R`Det kan ikke avgjøres`], a: 0, sol: R`<p>OOB-prediksjonen er flertallet blant OOB-trærne: $A$. Den er feil, så observasjonen teller som en feil.</p>` }] },

{ key: 'flertall', title: 'Flertallets visdom: hvorfor stemmegivning virker', html: R`
<p>ESL 8.7 og 15.3.4 bruker et enkelt argument: anta $B$ <b>uavhengige</b> klassifikatorer som hver har riktig svar med sannsynlighet $p\gt\frac12$ (to klasser). Antall riktige er binomisk, og flertallet har rett med sannsynlighet
$$\Pr\Big(\text{Bin}(B,p)\gt\tfrac B2\Big)\ \xrightarrow{B\to\infty}\ 1.$$</p>
<div class="deriv"><p><b>Eksempel:</b> $p=0{,}6$. Med $B=5$: $\Pr(\ge3)=\binom53(0{,}6)^3(0{,}4)^2+\binom54(0{,}6)^4(0{,}4)+(0{,}6)^5=0{,}346+0{,}259+0{,}078=0{,}683$. Med $B=25$: $0{,}846$.</p>
<p>Men med $p=0{,}4$ og $B=5$ faller den til $0{,}317$: stemmegivning gjør svake klassifikatorer (under 50 %) <b>verre</b>.</p></div>
<p>I praksis er trærne ikke uavhengige – korrelasjonen begrenser gevinsten, akkurat som i variansformelen.</p>
<div data-ov="fl1"></div><div data-prob="g-vote"></div>`,
checks: [
{ id: 'fl1', q: R`<p>Tre uavhengige klassifikatorer har hver 70 % treffsikkerhet. Hva er sannsynligheten for at flertallet har rett?</p>`, ans: [{ l: 'Sannsynlighet', v: 3 * 0.7 ** 2 * 0.3 + 0.7 ** 3 }], hint: R`Flertall = minst 2 av 3.`, errs: [{ v: 0.343, m: R`Du har bare tatt med tilfellet der alle tre har rett. Minst 2 av 3 holder.` }], sol: R`<p>$3\cdot0{,}49\cdot0{,}3+0{,}343=0{,}441+0{,}343=0{,}784$.</p>` }] },

{ key: 'analyse', title: 'Analyse av random forests: bias, varians og $m$ (ESL 15.3.4)', html: R`
<ul><li><b>Bias:</b> biasen til skogen er den samme som biasen til ett tre (på bootstrap-data med tilfeldig $m$). Mindre $m$ gir typisk litt høyere bias, fordi trærne er mer begrenset.</li>
<li><b>Varians:</b> $\Var\hat f_{\text{rf}}(x)=\rho(x)\sigma^2(x)$ når $B\to\infty$. Mindre $m$ gir lavere $\rho(x)$.</li>
<li><b>Avveiningen:</b> lav $m$ → lavere korrelasjon, men hvert tre er svakere. Optimum ligger ofte rundt standardverdiene, men kan være langt unna når det er få relevante variabler blant mange støyvariabler (da bør $m$ være større, ellers velges sjelden de gode variablene).</li>
<li><b>Overtilpasning:</b> økt $B$ gir ikke overtilpasning, men grunne trær (stor $n_{\min}$) kan noen ganger hjelpe i regresjon med mye støy.</li></ul>
<div data-ov="an1"></div>`,
checks: [
{ id: 'an1', q: R`<p>$p=100$ variabler, der bare 3 har effekt. Hva er risikoen ved å bruke $m=\lfloor\sqrt p\rfloor=10$?</p>`, opts: [R`Trærne blir for korrelerte`, R`I mange splitter er ingen av de relevante variablene blant kandidatene, så trærne blir svake`, R`Skogen overtilpasser når $B$ øker`, R`Det er ingen risiko`], a: 1, sol: R`<p>Sannsynligheten for at ingen av de 3 er blant 10 tilfeldige av 100 er ca. $0{,}73$. Mange splitter blir da gjort på støy. En større $m$ kan være bedre her.</p>` }] }
]
};
})();
