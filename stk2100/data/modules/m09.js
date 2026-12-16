(function () {
const R = String.raw;
const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
const L = U + 'v26/undervisningsmateriell/losningsforslag/';
window.STK.modules.push({
id: 'm09', num: 9, title: 'Bagging og random forests', short: 'Bagging og RF',
eslShort: 'ESL 8.7, 15.1–15.3', deps: ['m08', 'm03'],
flag: '8.7 kun pensum 2024',
esl: R`8.7 Bagging (s. 282) med 8.7.1 Trees with Simulated Data (s. 283). 15.1 Introduction og 15.2 Definition of Random Forests (s. 587), 15.3 Details of Random Forests (s. 592): 15.3.1 Out of Bag Samples, 15.3.4 Random Forests and Overfitting (s. 596). <span class="faint">2026 unntok 15.3.2 (Variable Importance) og 15.3.3 (Proximity Plots). 8.7 var eget pensumpunkt i 2024; i 2026 ble bagging behandlet som del av random forest-forelesningen.</span>`,
islr: R`8.2.1–8.2.2 (Bagging, Random Forests).`,
curriculumNote: R`ESL 8.7 sto bare eksplisitt på pensumlisten i 2024. Bagging er likevel nødvendig for å forstå random forests (og 2024-eksamen hadde en utledning om bagging), så det er tatt med her. Sjekk pensumlisten for 2027 når den publiseres.`,
lectures: [{ label: 'STK2100-10: Random Forests (v26)', url: U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-10.pdf' }],
intro: R`<p>Et enkelt tre har lav bias (dype trær) men svært høy varians. <b>Bagging</b> (bootstrap aggregation) reduserer variansen ved å tilpasse mange trær på bootstrap-utvalg og ta gjennomsnittet. <b>Random forests</b> går et steg videre: ved å trekke tilfeldige kovariater ved hver splitt blir trærne mindre korrelerte, og gjennomsnittet reduserer variansen enda mer. Random forests er en av de mest brukte «hyllemetodene» i praksis – de krever lite tuning og fungerer godt på mange problemer.</p>`,
goals: [
 'Definere bagging-estimatoren og forklare hvorfor den reduserer varians.',
 'Utlede at det ideelle aggregerte estimatet aldri har større MSE enn et enkelt bootstrap-estimat (eksamen 2024 2a).',
 'Utlede variansen til et gjennomsnitt av korrelerte trær og forklare rollen til $m$.',
 'Beskrive random forest-algoritmen og identifisere steget som skiller den fra bagging.',
 'Forklare out-of-bag-feil og standardvalgene for $m$ og nodestørrelse.',
 'Forklare hvorfor random forests forverres når mange støyvariabler legges til, og regne ut sannsynligheten med den hypergeometriske fordelingen.'
],
prereq: ['Modul 8 (trær).', 'Modul 3 (bootstrap).', 'Varians av summer med kovarians (formelarket 7).', 'Hypergeometrisk fordeling (STK1100).'],
intuition: R`
<h2>«Folkets visdom»</h2>
<p>Spør 100 analytikere om neste års oljepris. Hver for seg er de usikre, men gjennomsnittet av anslagene er ofte bedre enn de fleste enkeltanslagene – forutsatt at de ikke alle gjør de samme feilene. Hvis alle analytikerne leser de samme rapportene og bruker de samme modellene, er feilene deres korrelerte, og gjennomsnittet hjelper lite.</p>
<p>Bagging tilsvarer å la mange trær lære av litt forskjellige versjoner av dataene (bootstrap-utvalg). Men trærne blir fortsatt like: hvis én kovariat er svært sterk, velger alle trærne den i første splitt. Random forests tvinger fram uavhengighet ved at hvert tre bare får se et tilfeldig utvalg kovariater ved hver splitt – som å gi analytikerne ulike rapporter.</p>
<h2>Hva reduseres – bias eller varians?</h2>
<p>Gjennomsnittet av trærne har samme forventning som ett tre (trukket på samme måte), så <b>biasen er uendret</b>. Gevinsten kommer utelukkende fra redusert varians. Derfor bruker man dype, lite beskårede trær (lav bias, høy varians) – variansen tar gjennomsnittet seg av.</p>
`,
theory: R`
<h2>Bagging (ESL 8.7)</h2>
<div class="def"><b>Definisjon</b><br>Trekk $B$ bootstrap-utvalg $\mathcal Z^{*b}$, tilpass $\hat f^{*b}$ på hvert, og bruk
$$\hat f_{\rm bag}(x)=\frac1B\sum_{b=1}^B\hat f^{*b}(x).$$
For klassifikasjon: flertallsstemme blant trærne, eller (bedre) gjennomsnitt av de estimerte klassesannsynlighetene. Dette er en Monte Carlo-tilnærming til det ideelle estimatet $f_{\rm ag}(x)=\E_{\hat{\mathcal P}}\hat f^*(x)$, forventningen over bootstrap-fordelingen.</div>
<div class="deriv"><div class="head"><b>Aggregering reduserer aldri forventet kvadratfeil</b> (eksamen 2024 2a). La $f_{\rm ag}(x)=\E_{\mathcal P}\hat f^*(x)$, der $\hat f^*$ er estimatet fra et tilfeldig utvalg trukket fra fordelingen $\mathcal P$, og $(x,Y)$ en ny observasjon uavhengig av utvalget.</div>
<ol><li>Legg til og trekk fra $f_{\rm ag}(x)$: $Y-\hat f^*(x)=\big(Y-f_{\rm ag}(x)\big)+\big(f_{\rm ag}(x)-\hat f^*(x)\big)$.</li>
<li>Kvadrer og ta forventning over $Y$ og utvalget: $\E\big[(Y-\hat f^*)^2\big]=\E\big[(Y-f_{\rm ag})^2\big]+2\E\big[(Y-f_{\rm ag})(f_{\rm ag}-\hat f^*)\big]+\E\big[(f_{\rm ag}-\hat f^*)^2\big]$.</li>
<li>Kryssleddet er null: $Y$ er uavhengig av $\hat f^*$, og $\E(f_{\rm ag}-\hat f^*)=0$ per definisjon av $f_{\rm ag}$.</li>
<li>Siste ledd er $\Var\hat f^*(x)\ge0$. Altså $\E\big[(Y-\hat f^*(x))^2\big]\ge\E\big[(Y-f_{\rm ag}(x))^2\big]$.</li></ol>
<p><b>Betydning:</b> Gevinsten er nøyaktig variansen til enkeltestimatet. Ustabile metoder (trær) har stor gevinst; stabile metoder (lineær regresjon) har nesten ingen. I praksis trekkes utvalgene fra den empiriske fordelingen $\hat{\mathcal P}$, så resultatet holder bare tilnærmet. <b>Merk:</b> under 0–1-tap holder ikke tilsvarende ulikhet – bagging kan gjøre en dårlig klassifikator (verre enn tilfeldig) enda dårligere.</p></div>

<h2>Random forests (ESL 15.1–15.2)</h2>
<div class="def"><b>Algoritme 15.1</b><br>
For $b=1,\dots,B$:<br>
(a) Trekk et bootstrap-utvalg $\mathcal Z^*$ av størrelse $N$.<br>
(b) Vokse et tre $T_b$ ved å gjenta for hver node til minste nodestørrelse $n_{\min}$ er nådd:<br>
&nbsp;&nbsp;i. <b>Velg $m$ kovariater tilfeldig blant de $p$.</b><br>
&nbsp;&nbsp;ii. Finn beste kovariat og splittpunkt blant disse $m$.<br>
&nbsp;&nbsp;iii. Splitt noden i to.<br>
Prediksjon: regresjon $\hat f^B_{\rm rf}(x)=\frac1B\sum_bT_b(x)$ (formelarket 3f); klassifikasjon: flertallsstemme.<br>
Steg i) er det eneste som skiller random forests fra bagging ($m=p$ gir bagging).</div>
<div class="deriv"><div class="head"><b>Hvorfor dekorrelering hjelper.</b> La $T_1,\dots,T_B$ være identisk fordelte med varians $\sigma^2$ og parvis korrelasjon $\rho\gt 0$.</div>
<ol><li>$\Var\Big(\frac1B\sum_bT_b\Big)=\frac1{B^2}\Big[\sum_b\Var T_b+\sum_{b\ne b'}\Cov(T_b,T_{b'})\Big]$ (formelarket 7).</li>
<li>$=\frac1{B^2}\big[B\sigma^2+B(B-1)\rho\sigma^2\big]=\rho\sigma^2+\frac{1-\rho}{B}\sigma^2$.</li></ol>
<p><b>Betydning:</b> Når $B\to\infty$ forsvinner andre ledd, men $\rho\sigma^2$ står igjen. Å øke $B$ alene kan ikke redusere variansen under $\rho\sigma^2$. Å velge $m\lt p$ gjør trærne mer ulike (lavere $\rho$), på bekostning av noe høyere varians og bias for hvert tre. Liten $m$ gir lav $\rho$.</p></div>
<div class="thm"><b>Standardverdier</b><br>Klassifikasjon: $m=\lfloor\sqrt p\rfloor$, minste nodestørrelse 1. Regresjon: $m=\lfloor p/3\rfloor$, minste nodestørrelse 5. Dette er tuningparametre som bør justeres (f.eks. med OOB-feil) i praksis.</div>

<h2>Detaljer (ESL 15.3)</h2>
<ul><li><b>Out-of-bag (OOB):</b> For hver observasjon $i$, prediker med bare de trærne der $i$ ikke var med i bootstrap-utvalget (ca. 37 % av trærne). OOB-feilen er nesten identisk med $N$-fold CV, men kommer «gratis» mens skogen vokser. Når OOB-feilen stabiliserer seg, kan man stoppe å legge til trær.</li>
<li><b>Overtilpasning (15.3.4):</b> Å øke $B$ gir ikke overtilpasning – gjennomsnittet konvergerer mot $\E_{\Theta}T(x;\Theta,\mathcal Z)$. Men denne grensen kan selv overtilpasse dataene hvis trærne er svært dype; å begrense dybden gir noen ganger små forbedringer.</li>
<li><b>Mange støyvariabler:</b> Hvis bare $j$ av $p$ kovariater er relevante og $m$ er liten, er sannsynligheten for at minst én relevant kovariat er blant de $m$ kandidatene ved en splitt
$$1-\frac{\binom{p-j}{m}}{\binom pm}$$
(hypergeometrisk). Når $p$ øker med fast $j$, synker denne, og mange splitter blir på støy. Skogen forverres. Bagging ($m=p$) og boosting påvirkes mindre av dette.</li>
<li><b>Sammenligning med boosting:</b> Random forests har typisk litt dårligere ytelse enn godt tunet boosting, men er enklere å tune og mer robuste.</li></ul>
`,
examples: R`
<h2>Eksempel 1 (intuisjon): variansreduksjon</h2>
<p>Ett tre har varians $\sigma^2=4$ i et punkt. Med bagging er korrelasjonen mellom trær $\rho=0{,}6$; med random forest ($m=p/3$) er $\rho=0{,}2$. Med $B=500$:</p>
<p>Bagging: $0{,}6\cdot4+\frac{0{,}4}{500}\cdot4=2{,}4+0{,}0032\approx2{,}40$. Random forest: $0{,}2\cdot4+\frac{0{,}8}{500}\cdot4=0{,}8+0{,}0064\approx0{,}81$. Hvis hvert RF-tre har litt høyere varians, f.eks. $\sigma^2=5$, blir det $1{,}01$ – fortsatt mye lavere. Legg merke til at $B=500$ og $B=5000$ gir nesten samme svar: begrensningen er $\rho$.</p>

<h2>Eksempel 2 (universitetsnivå): støyvariabler (som eksamen 2024 2c)</h2>
<p>Anta at $j=2$ kovariater er relevante og at $m=\lfloor\sqrt p\rfloor$.</p>
<ul><li>$p=7$, $m=2$: $1-\frac{\binom52}{\binom72}=1-\frac{10}{21}=0{,}524$.</li>
<li>$p=27$, $m=5$: $1-\frac{\binom{25}5}{\binom{27}5}=1-\frac{22\cdot21}{27\cdot26}=1-\frac{462}{702}=0{,}342$.</li>
<li>$p=152$, $m=12$: $1-\frac{\binom{150}{12}}{\binom{152}{12}}=1-\frac{140\cdot139}{152\cdot151}=1-\frac{19460}{22952}=0{,}152$.</li></ul>
<p>Forenkling: $\binom{p-2}m/\binom pm=\frac{(p-m)(p-m-1)}{p(p-1)}$. Med 150 støyvariabler er det bare 15 % sjanse for at en splitt i det hele tatt <i>kan</i> bruke en relevant kovariat. (Løsningsforslaget til 2024 gir 0,52 og 0,15 for endepunktene.)</p>

<h2>Eksempel 3: OOB-andel</h2>
<p>Med $N=200$ er sannsynligheten for at en observasjon <i>ikke</i> er med i et bootstrap-utvalg $(1-1/200)^{200}=0{,}366$. Med $B=500$ trær er hver observasjon OOB i gjennomsnitt i ca. 183 trær – mer enn nok til en stabil prediksjon.</p>
`,
connections: R`
<ul><li><b>Modul 3:</b> Bootstrap-utvalg; OOB-feil ≈ leave-one-out bootstrap / LOOCV.</li>
<li><b>Modul 8:</b> Trærne er byggeklossene; høy varians i trær er problemet som løses.</li>
<li><b>Modul 10:</b> Boosting kombinerer også trær, men sekvensielt og med grunne trær, for å redusere <i>bias</i>. Random forests reduserer <i>varians</i>.</li>
<li><b>Modul 1 og 7:</b> Random forests kan sees som en adaptiv nærmeste-nabo-metode: prediksjonen er et vektet gjennomsnitt av treningsresponsene, der vektene avhenger av hvor ofte $x_i$ havner i samme blad som $x$.</li></ul>
`,
summary: R`
<h2>Viktigste formler</h2>
<div class="formula-box">$$\hat f_{\rm bag}(x)=\frac1B\sum_b\hat f^{*b}(x),\qquad \E(Y-\hat f^*)^2=\E(Y-f_{\rm ag})^2+\Var\hat f^*\ \ge\ \E(Y-f_{\rm ag})^2$$
$$\Var\Big(\frac1B\sum_bT_b\Big)=\rho\sigma^2+\frac{1-\rho}B\sigma^2,\qquad m=\lfloor\sqrt p\rfloor\ (\text{klass.}),\ \lfloor p/3\rfloor\ (\text{regr.})$$
$$\Pr(\text{minst én relevant blant }m)=1-\binom{p-j}m\Big/\binom pm$$</div>
<h2>Du må kunne forklare</h2><ul><li>Random forest-algoritmen og hvilket steg som reduserer varians sammenlignet med bagging.</li><li>Hvorfor bias er uendret, og hvorfor dype trær brukes.</li><li>OOB-feil.</li><li>Hvorfor økende $B$ ikke gir overtilpasning.</li><li>Hvorfor støyvariabler skader random forests.</li></ul>
<h2>Du må kunne regne/utlede</h2><ul><li>MSE-ulikheten for bagging.</li><li>Variansen til et gjennomsnitt av korrelerte variabler.</li><li>Den hypergeometriske sannsynligheten.</li></ul>
<h2>Typiske eksamensfeller</h2><ul><li>Si at random forests reduserer bias.</li><li>Si at flere trær alltid gir lavere varians uten grense.</li><li>Glemme at bagging-argumentet ikke holder for 0–1-tap.</li></ul>
`,
exercises: [
{ id: 'm09-1', level: 1, title: 'Bagging eller ikke?', q: R`<p>For hvilke metoder forventer du størst gevinst av bagging: (a) lineær regresjon med 3 kovariater og $N=1000$, (b) et dypt, ubeskåret regresjonstre, (c) 1-NN, (d) lasso med mange korrelerte kovariater? Begrunn.</p>`, sol: R`<p>Gevinsten er variansen til enkeltestimatet. (a) Svært liten – stabilt. (b) Stor – trær er ustabile. (c) Liten: 1-NN endres lite av bootstrap-sampling fordi prediksjonen fortsatt er nærmeste distinkte punkt (bagging av nærmeste nabo er kjent for å gi lite). (d) Moderat – lassoens variabelvalg er ustabilt med korrelerte kovariater, så bagging kan stabilisere.</p>` },
{ id: 'm09-2', level: 1, title: 'Algoritmen', q: R`<p>Skriv random forest-algoritmen for regresjon i punktform, og marker steget som skiller den fra bagging. Hva er standardverdien for $m$ når $p=30$?</p>`, sol: R`<p>For $b=1..B$: bootstrap-utvalg; vokse tre der hver node splittes med beste splitt blant <b>$m$ tilfeldig valgte kovariater</b> (dette skiller den fra bagging), til nodestørrelse ≤ 5. Prediker med gjennomsnittet. $m=\lfloor30/3\rfloor=10$.</p>` },
{ id: 'm09-3', level: 2, title: 'Korrelerte gjennomsnitt', q: R`<p>(a) Vis at $\Var(\bar T)=\rho\sigma^2+\frac{1-\rho}B\sigma^2$. (b) Hvor stor $B$ trengs for at andre ledd skal være under 1 % av første når $\rho=0{,}3$? (c) Hva betyr dette for valg av $B$ i praksis?</p>`, sol: R`<p>(a) Se teorien: $\frac1{B^2}[B\sigma^2+B(B-1)\rho\sigma^2]$.</p><p>(b) $\frac{1-\rho}{B}\lt 0{,}01\rho$ ⇒ $B\gt \frac{0{,}7}{0{,}003}\approx234$.</p><p>(c) Etter noen hundre trær har man fått nesten all gevinst; flere trær skader ikke, men gir lite. Overvåk OOB-feilen.</p>` },
{ id: 'm09-4', level: 2, title: 'Støyvariabler', q: R`<p>Med 3 relevante kovariater og $m=\lfloor\sqrt p\rfloor$: finn sannsynligheten for minst én relevant kandidat ved en splitt når $p=9$ og $p=100$.</p>`, sol: R`<p>$p=9$, $m=3$: $1-\binom63/\binom93=1-20/84=0{,}762$. $p=100$, $m=10$: $1-\binom{97}{10}/\binom{100}{10}=1-\frac{90\cdot89\cdot88}{100\cdot99\cdot98}=1-\frac{704880}{970200}=1-0{,}7265=0{,}273$.</p>` },
{ id: 'm09-5', level: 3, title: 'Eksamenstrening: bagging-ulikheten', q: R`<p>La $\hat f^*(x)$ være et tre tilpasset på et tilfeldig utvalg fra populasjonen $\mathcal P$, og $f_{\rm ag}(x)=\E_{\mathcal P}\hat f^*(x)$. (a) Vis at $\E[(Y-\hat f^*(x))^2]\ge\E[(Y-f_{\rm ag}(x))^2]$. Oppgi antakelsene. (b) Når er gevinsten størst? (c) Hvorfor holder resultatet bare tilnærmet for bagging i praksis?</p>`, sol: R`<p>(a) Se utledningen i teorien. Antakelser: $(x,Y)$ er ny, uavhengig av treningsutvalget; forventningen tas over både $Y$ og utvalget. Kryssleddet forsvinner fordi $\E(f_{\rm ag}-\hat f^*)=0$ og uavhengighet.</p><p>(b) Gevinsten er $\Var\hat f^*(x)$: størst for ustabile estimatorer.</p><p>(c) Vi kan ikke trekke nye utvalg fra $\mathcal P$, bare bootstrap-utvalg fra den empiriske fordelingen $\hat{\mathcal P}$. Bootstrap-trærne er dessuten ikke uavhengige av hverandre, og $B$ er endelig.</p>` },
{ id: 'm09-6', level: 3, title: 'Bagging under 0–1-tap', q: R`<p>En klassifikator i et punkt $x$ predikerer klasse 1 med sannsynlighet $q=0{,}4$ (over tilfeldige treningssett), mens sann klasse i $x$ alltid er 1. (a) Hva er feilraten for en enkelt klassifikator? (b) Hva skjer med feilraten for flertallsstemmen når $B\to\infty$? (c) Hva om $q=0{,}6$?</p>`, sol: R`<p>(a) 0,6. (b) Flertallsstemmen velger klassen med høyest $q$, altså klasse 0 når $B\to\infty$ (store talls lov): feilrate 1. Bagging gjorde det verre. (c) Flertallet velger klasse 1, feilrate går mot 0. Konklusjon: under 0–1-tap gjør bagging en god klassifikator bedre og en dårlig verre (ESL 8.7).</p>` }
],
bookExercises: [
 { label: 'Modifisert ekstraoppgave 10 (uke 15, 2026)', note: 'reproduser ESL-figur 8.6/8.8-lignende kurver på Heart-data; legg til boosting', sol: [{ t: 'R-løsning', url: L + 'extra_10.r' }] },
 { label: 'Oblig 2 2026, oppgave 3e', note: 'random forest med ulike mtry på vertebral-data', sol: [] }
],
examRefs: ['2024-2', '2017-1', '2018-1'],
checklist: [
 'Jeg kan definere bagging og forklare hvorfor det reduserer varians, ikke bias.',
 'Jeg kan utlede MSE-ulikheten for det ideelle aggregerte estimatet.',
 'Jeg kan utlede $\\Var(\\bar T)=\\rho\\sigma^2+(1-\\rho)\\sigma^2/B$.',
 'Jeg kan skrive random forest-algoritmen og standardverdiene for $m$.',
 'Jeg kan forklare OOB-feil.',
 'Jeg kan regne ut sannsynligheten for relevante kandidater med mange støyvariabler.'
],
quiz: [
 { q: 'Hva skiller random forests fra bagging av trær?', opts: ['Bootstrap-utvalg', 'Tilfeldig utvalg av $m$ kovariater ved hver splitt', 'Beskjæring av trærne', 'Flertallsstemme'], a: 1, expl: '$m=p$ gir bagging.' },
 { q: 'Når $B\\to\\infty$ går variansen til gjennomsnittet av korrelerte trær mot', opts: ['0', '$\\rho\\sigma^2$', '$\\sigma^2$', '$(1-\\rho)\\sigma^2$'], a: 1, expl: 'Andre ledd $(1-\\rho)\\sigma^2/B$ forsvinner.' },
 { q: 'Standard $m$ for klassifikasjon med $p=64$ er', opts: ['21', '8', '64', '32'], a: 1, expl: '$\\lfloor\\sqrt{64}\\rfloor=8$.' },
 { q: 'Out-of-bag-prediksjonen for observasjon $i$ bruker', opts: ['alle trærne', 'trærne der $i$ ikke var i bootstrap-utvalget', 'bare det første treet', 'trærne der $i$ var med'], a: 1, expl: 'Det gir et nesten forventningsrett estimat av testfeilen.' },
 { q: 'Fører et større antall trær $B$ til overtilpasning i random forests?', opts: ['Ja, alltid', 'Nei, men svært dype trær kan gi noe overtilpasning i grensen', 'Ja, når $B\gt N$', 'Bare for klassifikasjon'], a: 1, expl: 'ESL 15.3.4.' }
]
});
})();
