(function () {
const R = String.raw;
const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
window.STK.modules.push({
id: 'm12', num: 12, title: 'Ikke-styrt læring og klustring', short: 'Klustring',
eslShort: 'ESL 14.1, 14.3 (unntatt 14.3.9)', deps: ['m01', 'm04'],
esl: R`14.1 Introduction (s. 485), 14.3 Cluster Analysis (s. 501): 14.3.1 Proximity Matrices (s. 503), 14.3.2 Dissimilarities Based on Attributes (s. 503), 14.3.3 Object Dissimilarity (s. 505), 14.3.4–14.3.5 Clustering/Combinatorial Algorithms (s. 507), 14.3.6 K-means (s. 509), 14.3.7 Gaussian Mixtures as Soft K-means (s. 510), 14.3.8 Microarray Example (s. 512), 14.3.10 K-medoids (s. 515), 14.3.11 Practical Issues (s. 518), 14.3.12 Hierarchical Clustering (s. 520). <span class="faint">14.3.9 Vector Quantization er unntatt (2025, 2026).</span>`,
islr: R`12.1, 12.4 (Clustering Methods: K-means, hierarchical).`,
lectures: [{ label: 'STK2100-12: Unsupervised learning (v26)', url: U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-12.pdf' }],
intro: R`<p>I ikke-styrt læring finnes ingen respons å predikere – vi vil finne struktur i $X$ alene. <b>Klustring</b> deler observasjonene i grupper som er like innad og ulike mellom. Eksamenene i 2019, 2020 og 2024 hadde klustringsoppgaver, og ett spørsmål går igjen: <i>hvorfor kan ikke kryssvalidering brukes til å velge antall klynger?</i></p>`,
goals: [
 'Forklare forskjellen på styrt og ikke-styrt læring, og hvorfor det er vanskeligere å evaluere ikke-styrte metoder.',
 'Definere ulikhetsmål for kvantitative, ordinale og kategoriske variabler, og forklare standardisering.',
 'Utlede dekomponeringen $T=W(C)+B(C)$ og forklare hvorfor å minimere $W$ er å maksimere $B$.',
 'Beskrive K-means, vise at kriteriet kan skrives med klyngesentroider, og forklare konvergens til lokalt minimum.',
 'Beskrive K-medoids, Gaussiske blandinger og hierarkisk klustring (single, complete, average linkage, dendrogram).',
 'Diskutere valg av $K$ (albue, gap-statistikk) og hvorfor CV ikke virker.'
],
prereq: ['Euklidsk avstand og normer.', 'Gjennomsnitt og varians av vektorer.', 'Modul 4 (PCA brukes ofte før klustring).'],
intuition: R`
<h2>Struktur uten fasit</h2>
<p>En bank vil dele kundene inn i segmenter for å tilpasse produkter: unge med lite sparing, etablerte familier, pensjonister med formue. Ingen har fortalt banken hva segmentene er – de må oppdages fra data (alder, inntekt, saldo, transaksjonsmønster). Det er klustring. Andre eksempler: grupper av gener med lignende uttrykksmønster (eksamen 2020), vintyper (2026-foliene).</p>
<h2>Hvorfor er det vanskelig?</h2>
<ul><li><b>Ingen fasit:</b> I styrt læring måler vi prediksjonsfeil. Her finnes ikke noe tilsvarende objektivt mål – en klustring er «god» hvis den er nyttig og tolkbar.</li>
<li><b>Valg av avstand:</b> Resultatet avhenger helt av hva vi mener med «like». Å endre skalaen på én variabel kan endre klyngene fullstendig.</li>
<li><b>Antall klynger:</b> Kriteriet (spredning innad i klyngene) blir alltid bedre med flere klynger, helt til hver observasjon er sin egen klynge.</li></ul>
`,
theory: R`
<h2>Ulikhetsmål (ESL 14.3.1–14.3.3)</h2>
<p>Klustring baseres på en $N\times N$ ulikhetsmatrise $\mathbf D$ med $d_{ii'}\ge0$, $d_{ii}=0$, typisk symmetrisk. Fra kovariatene: $D(x_i,x_{i'})=\sum_jw_jd_j(x_{ij},x_{i'j})$ med $\sum w_j=1$.</p>
<ul><li><b>Kvantitative:</b> $d_j(x,x')=(x-x')^2$ (kvadrert euklidsk) eller $|x-x'|$. Korrelasjon er et alternativ som måler likhet i profil.</li>
<li><b>Ordinale:</b> erstatt verdi nummer $i$ av $M$ med $(i-\tfrac12)/M$ og bruk kvantitativt mål.</li>
<li><b>Kategoriske:</b> $d=1$ hvis ulike, 0 hvis like (eller en tapsmatrise).</li>
<li><b>Vekting:</b> Med $w_j=1/p$ for alle er bidraget fra variabel $j$ proporsjonalt med dens gjennomsnittlige ulikhet $\bar d_j=2\Var(X_j)$ (for kvadrert avstand). Like vekter betyr altså <i>ikke</i> lik innflytelse. Standardisering ($w_j\propto1/\bar d_j$) gir lik innflytelse – men kan svekke klyngestruktur som finnes i bare noen få variabler (ESL figur 14.5). Om variablene skal standardiseres er et faglig valg (eksamen 2019 2a).</li></ul>

<h2>Kombinatoriske algoritmer (ESL 14.3.5, formelarket 5)</h2>
<div class="def"><b>Klustring</b><br>En avbildning $C:\{1,\dots,N\}\to\{1,\dots,K\}$ (klyngene dekker alle punkter og er disjunkte). Kriterier:
$$W(C)=\frac12\sum_{k=1}^K\sum_{C(i)=k}\sum_{C(i')=k}d_{ii'},\qquad B(C)=\frac12\sum_{k=1}^K\sum_{C(i)=k}\sum_{C(i')\ne k}d_{ii'}.$$</div>
<div class="deriv"><div class="head"><b>Dekomponering</b> (eksamen 2019 2a). Vi vil vise $T=W(C)+B(C)$ der $T=\frac12\sum_i\sum_{i'}d_{ii'}$ ikke avhenger av $C$.</div>
<ol><li>For fast $i$ med $C(i)=k$, del summen over $i'$ i dem i samme klynge og dem i andre: $\sum_{i'}d_{ii'}=\sum_{C(i')=k}d_{ii'}+\sum_{C(i')\ne k}d_{ii'}$.</li>
<li>Summer over $i$ (gruppert etter klynge) og gang med $\tfrac12$: $T=W(C)+B(C)$.</li></ol>
<p><b>Betydning:</b> $T$ er fast for gitte data, så å minimere spredning innad ($W$) er det samme som å maksimere spredning mellom ($B$). Antall mulige klustringer er $S(N,K)=\frac1{K!}\sum_{k=1}^K(-1)^{K-k}\binom Kkk^N$, f.eks. $S(19,4)\approx10^{10}$, så vi bruker iterative grådige algoritmer som bare finner lokale optima.</p></div>

<h2>K-means (ESL 14.3.6)</h2>
<div class="deriv"><div class="head"><b>Kriteriet med sentroider.</b> Med $d_{ii'}=\lVert x_i-x_{i'}\rVert^2$, la $N_k$ være antall i klynge $k$ og $\bar x_k$ gjennomsnittet. Vi vil vise $W(C)=\sum_kN_k\sum_{C(i)=k}\lVert x_i-\bar x_k\rVert^2$.</div>
<ol><li>Skriv $x_i-x_{i'}=(x_i-\bar x_k)-(x_{i'}-\bar x_k)$.</li>
<li>$\lVert x_i-x_{i'}\rVert^2=\lVert x_i-\bar x_k\rVert^2+\lVert x_{i'}-\bar x_k\rVert^2-2(x_i-\bar x_k)^T(x_{i'}-\bar x_k)$.</li>
<li>Summer over $i,i'$ i klynge $k$: de to første leddene gir hver $N_k\sum_i\lVert x_i-\bar x_k\rVert^2$; kryssleddet gir $-2\big(\sum_i(x_i-\bar x_k)\big)^T\big(\sum_{i'}(x_{i'}-\bar x_k)\big)=0$.</li>
<li>Med faktoren $\tfrac12$: $W(C)=\sum_kN_k\sum_{C(i)=k}\lVert x_i-\bar x_k\rVert^2$.</li></ol>
<p>Siden $\bar x_S=\argmin_m\sum_{i\in S}\lVert x_i-m\rVert^2$, kan vi minimere over både $C$ og sentrene $\{m_k\}$: $\min_{C,\{m_k\}}\sum_kN_k\sum_{C(i)=k}\lVert x_i-m_k\rVert^2$.</p></div>
<div class="def"><b>Algoritme 14.1 (K-means)</b><br>
1. Gitt en klustring $C$: sett $m_k=\bar x_k$ (klyngegjennomsnitt).<br>
2. Gitt sentrene: tilordne hver observasjon til nærmeste senter, $C(i)=\argmin_k\lVert x_i-m_k\rVert^2$.<br>
3. Gjenta 1–2 til tilordningene ikke endres.</div>
<p>Hvert steg reduserer (ikke-øker) kriteriet, og det finnes endelig mange klustringer, så algoritmen konvergerer – men til et <b>lokalt minimum</b> som avhenger av startverdiene. Kjør derfor med mange tilfeldige starter og velg løsningen med lavest $W$ (eksamen 2020 1d brukte 10 ulike starter). K-means krever kvantitative variabler, er følsom for uteliggere (kvadrert avstand), og finner best runde klynger av lik størrelse.</p>

<h2>Gaussiske blandinger – «myk» K-means (ESL 14.3.7)</h2>
<p>Modellbasert klustring: $X\sim\sum_k\pi_kN(\mu_k,\sigma^2\bI)$. EM-algoritmen alternerer mellom E-steg (beregn ansvarligheter $\hat r_{ik}=\Pr(\text{klynge }k\mid x_i)$, en myk tilordning) og M-steg (oppdater $\mu_k$ som vektede gjennomsnitt). Når $\sigma\to0$ blir ansvarlighetene 0 eller 1, og vi får K-means. Fordel: sannsynlighetsmodell, så $K$ kan velges med BIC.</p>

<h2>K-medoids (ESL 14.3.10, formelarket 5e)</h2>
<p>Som K-means, men senteret må være en av observasjonene: $i_k^*=\argmin_{\{i:C(i)=k\}}\sum_{C(i')=k}D(x_i,x_{i'})$. Fungerer med vilkårlige ulikheter (også kategoriske) og er mer robust mot uteliggere, men dyrere: $O(N_k^2)$ per klynge.</p>

<h2>Praktiske spørsmål: valg av $K$ (ESL 14.3.11)</h2>
<ul><li>$W_K$ (beste $W$ for $K$ klynger) avtar alltid i $K$. Derfor kan vi ikke bare minimere den.</li>
<li><b>Albuemetoden:</b> plott $W_K$ mot $K$ og se etter en knekk der fallet flater ut – når $K$ passerer det «sanne» antallet, deles naturlige grupper, og gevinsten blir liten (eksamen 2024 4).</li>
<li><b>Gap-statistikken:</b> sammenlign $\log W_K$ med forventet $\log W_K$ for data uten klyngestruktur (uniformt simulert); velg $K$ der gapet er størst (med en standardfeilkorreksjon).</li></ul>
<div class="callout bad small"><b>Hvorfor ikke kryssvalidering?</b> CV estimerer prediksjonsfeil for en respons. I klustring finnes ingen respons. Hvis vi bruker $W$ på et testsett som kriterium (avstand til nærmeste senter fra treningsdata), vil også den synke monotont med $K$, fordi flere sentre alltid gir kortere avstand til nærmeste senter. CV vil derfor alltid velge største $K$ (eksamen 2019 2c, 2020 1d, 2024 4a).</div>

<h2>Hierarkisk klustring (ESL 14.3.12)</h2>
<p>Lager en hel hierarki av klustringer, uten å velge $K$ på forhånd. <b>Agglomerativ</b> (nedenfra): start med $N$ enkeltpunkter; slå i hvert steg sammen de to nærmeste klyngene. Avstand mellom klynger $G$ og $H$:</p>
<ul><li><b>Single linkage:</b> $d_{SL}=\min_{i\in G,i'\in H}d_{ii'}$ – kan gi lange, kjedeformede klynger («chaining»).</li>
<li><b>Complete linkage:</b> $d_{CL}=\max_{i\in G,i'\in H}d_{ii'}$ – kompakte klynger med liten diameter, men kan dele naturlige klynger.</li>
<li><b>Group average:</b> $d_{GA}=\frac1{N_GN_H}\sum_{i\in G}\sum_{i'\in H}d_{ii'}$ – et kompromiss.</li></ul>
<p>Resultatet vises i et <b>dendrogram</b>: høyden der to grener slås sammen er avstanden mellom dem. Å skjære dendrogrammet i en høyde gir en klustring; et stort sprang i sammenslåingshøyde antyder et naturlig antall klynger. <b>Divisiv</b> (ovenfra) klustring starter med alt i én klynge og deler rekursivt.</p>
`,
examples: R`
<h2>Eksempel 1 (intuisjon): K-means for hånd</h2>
<p>Data på en linje: $1,\,2,\,3,\,8,\,9,\,15$. $K=2$, startsentre $m_1=1$, $m_2=2$.</p>
<ol><li>Tilordning: 1 → $m_1$; 2, 3, 8, 9, 15 → $m_2$ (nærmere 2). Nye sentre: $m_1=1$, $m_2=(2+3+8+9+15)/5=7{,}4$.</li>
<li>Tilordning: 1, 2, 3 → $m_1$ (3 har avstand 2 til 1 og 4,4 til 7,4); 8, 9, 15 → $m_2$. Sentre: $m_1=2$, $m_2=32/3=10{,}67$.</li>
<li>Tilordning: uendret ⇒ konvergert. $W/$ sentroideform: $\sum_k\sum_{C(i)=k}(x_i-\bar x_k)^2=(1+0+1)+(7{,}11+2{,}78+18{,}78)=2+28{,}67=30{,}67$.</li></ol>
<p>En annen start, $m_1=5$, $m_2=15$, gir {1,2,3,8,9} og {15}: sum $=(1{-}4{,}6)^2+\dots=12{,}96+6{,}76+2{,}56+11{,}56+19{,}36=53{,}2$ og 0 – altså 53,2, dårligere. Algoritmen konvergerer også her (8 og 9 ligger nærmere 4,6 enn 15), så det er et lokalt minimum. Derfor flere starter.</p>

<h2>Eksempel 2 (universitetsnivå): hierarkisk klustring med ulik linkage</h2>
<p>Fire punkter med avstander $d_{AB}=1$, $d_{AC}=4$, $d_{AD}=6$, $d_{BC}=3$, $d_{BD}=5$, $d_{CD}=2{,}5$.</p>
<p><b>Steg 1</b> (alle metoder): slå sammen A og B (høyde 1).</p>
<p><b>Steg 2:</b> Avstander fra {A,B}: single: $d(\{AB\},C)=\min(4,3)=3$, $d(\{AB\},D)=5$; complete: $\max(4,3)=4$, $\max(6,5)=6$; average: $3{,}5$ og $5{,}5$. I alle tilfeller er $d_{CD}=2{,}5$ minst: slå sammen C og D (høyde 2,5).</p>
<p><b>Steg 3:</b> $d(\{AB\},\{CD\})$: single $\min(4,6,3,5)=3$; complete $\max=6$; average $(4+6+3+5)/4=4{,}5$. Dendrogrammene har samme topologi, men toppen ligger i høyde 3, 6 eller 4,5. Med complete linkage er spranget fra 2,5 til 6 stort, som tyder på to klynger.</p>

<h2>Eksempel 3: standardisering endrer svaret</h2>
<p>Kunder med alder (år) og årsinntekt (kr). Uten standardisering er inntektsforskjeller på 100 000 kr helt dominerende over aldersforskjeller på 30 år, og klyngene blir i praksis inntektsgrupper. Etter standardisering teller begge like mye. Hvilket som er «riktig», avhenger av formålet.</p>
`,
connections: R`
<ul><li><b>Modul 1:</b> K-means-tilordningen ligner 1-NN-klassifikasjon til sentrene.</li>
<li><b>Modul 3:</b> Valg av $K$ er modellvalg, men uten respons kan ikke CV brukes; BIC kan brukes for Gaussiske blandinger.</li>
<li><b>Modul 4:</b> PCA reduserer dimensjonen før klustring og gjør visualisering mulig (eksamen 2020 1e: klustring på de to første komponentene).</li>
<li><b>Modul 5:</b> Gaussiske blandinger med felles kovarians er LDA-modellen uten kjente klasser.</li></ul>
`,
summary: R`
<h2>Viktigste formler</h2>
<div class="formula-box">$$T=\tfrac12\sum_i\sum_{i'}d_{ii'}=W(C)+B(C),\qquad W(C)=\sum_kN_k\sum_{C(i)=k}\lVert x_i-\bar x_k\rVert^2\ \ (d=\lVert\cdot\rVert^2)$$
$$d_{SL}=\min d_{ii'},\quad d_{CL}=\max d_{ii'},\quad d_{GA}=\tfrac1{N_GN_H}\textstyle\sum\sum d_{ii'}$$</div>
<h2>Du må kunne forklare</h2><ul><li>K-means-algoritmen, hva hvert steg gjør, og begrensningene (lokale minima, runde klynger, kvantitative variabler, uteliggere).</li><li>Hvorfor å minimere $W$ er det samme som å maksimere $B$.</li><li>Hvorfor variablene ofte normaliseres.</li><li>Single vs. complete linkage; hvordan $K$ leses av et dendrogram.</li><li>Hvordan $K$ velges, og hvorfor CV ikke virker.</li></ul>
<h2>Du må kunne regne ut</h2><ul><li>Noen iterasjoner med K-means.</li><li>Sammenslåingshøyder med ulik linkage.</li><li>Utledningen av $T=W+B$ og sentroideformen av $W$.</li></ul>
<h2>Typiske eksamensfeller</h2><ul><li>Påstå at K-means finner globalt minimum.</li><li>Velge $K$ som minimerer $W_K$.</li><li>Si at CV «kan brukes hvis man har nok data».</li></ul>
`,
exercises: [
{ id: 'm12-1', level: 1, title: 'Styrt eller ikke-styrt?', q: R`<p>Avgjør om oppgaven er styrt eller ikke-styrt: (a) gruppere nyhetsartikler etter tema uten merkelapper; (b) predikere om en artikkel er sport; (c) finne kundesegmenter; (d) bruke segmentene som kovariat i en modell for kundeavgang.</p>`, sol: R`<p>(a) ikke-styrt, (b) styrt, (c) ikke-styrt, (d) styrt (selv om en kovariat er laget ikke-styrt).</p>` },
{ id: 'm12-2', level: 1, title: 'Hvorfor ikke CV?', q: R`<p>Forklar med egne ord hvorfor kryssvalidering ikke kan brukes til å velge $K$ i K-means, og foreslå to alternativer.</p>`, sol: R`<p>Det finnes ingen respons å predikere, så det finnes ingen prediksjonsfeil å estimere. Bruker man avstanden fra testpunkter til nærmeste senter, synker den monotont med $K$ fordi flere sentre alltid ligger nærmere – CV ville valgt største $K$. Alternativer: albuemetoden på $W_K$, gap-statistikken, eller BIC i en Gaussisk blandingsmodell. Faglig kunnskap om antall grupper er også relevant.</p>` },
{ id: 'm12-3', level: 2, title: 'K-means for hånd', q: R`<p>Punkter i planet: $(0,0),(0,1),(1,0),(5,5),(5,6),(9,9)$. $K=2$, startsentre $(0,0)$ og $(5,5)$. Kjør K-means til konvergens og oppgi sluttsentrene og $\sum_k\sum_{C(i)=k}\lVert x_i-\bar x_k\rVert^2$.</p>`, sol: R`<p>Tilordning 1: de tre første til $(0,0)$; $(5,5),(5,6),(9,9)$ til $(5,5)$. Nye sentre: $(1/3,1/3)$ og $(19/3,20/3)=(6{,}33;\,6{,}67)$. Tilordning 2: uendret (f.eks. $(5,5)$: avstand² til $(6{,}33;6{,}67)$ er $1{,}78+2{,}78=4{,}56$, til $(0{,}33;0{,}33)$ mye større). Konvergert. Klynge 1: avstander² $\frac29+\frac59+\frac59=\frac{12}9=1{,}33$. Klynge 2: $(5,5)$: 4,56; $(5,6)$: $1{,}78+0{,}44=2{,}22$; $(9,9)$: $7{,}11+5{,}44=12{,}56$; sum 19,33. Totalt 20,67.</p>` },
{ id: 'm12-4', level: 2, title: 'Linkage', q: R`<p>Med avstandene $d_{AB}=2$, $d_{AC}=6$, $d_{AD}=10$, $d_{BC}=5$, $d_{BD}=9$, $d_{CD}=4$: lag dendrogrammet (sammenslåingsrekkefølge og høyder) for single og complete linkage.</p>`, sol: R`<p>Begge: først A+B (2). Single: $d(AB,C)=5$, $d(AB,D)=9$, $d(C,D)=4$ ⇒ C+D (4); deretter $d(AB,CD)=\min(6,10,5,9)=5$. Complete: $d(AB,C)=6$, $d(AB,D)=10$, $d(CD)=4$ ⇒ C+D (4); deretter $\max=10$. Samme topologi, toppen i høyde 5 (single) og 10 (complete).</p>` },
{ id: 'm12-5', level: 3, title: 'Dekomponering og normalisering', q: R`<p>(a) Vis at $T=W(C)+B(C)$. (b) Vis at for kvadrert euklidsk avstand er $\frac1{N^2}\sum_i\sum_{i'}(x_{ij}-x_{i'j})^2=2\hat\sigma_j^2$, der $\hat\sigma_j^2$ er (ML-)variansen til variabel $j$. (c) Hva betyr (b) for hvilke variabler som dominerer klustringen uten normalisering?</p>`, sol: R`<p>(a) Se teorien.</p><p>(b) $\sum_i\sum_{i'}(x_i-x_{i'})^2=\sum\sum(x_i^2-2x_ix_{i'}+x_{i'}^2)=2N\sum x_i^2-2(\sum x_i)^2=2N^2\big(\overline{x^2}-\bar x^2\big)=2N^2\hat\sigma^2$.</p><p>(c) Hver variabels bidrag til totale ulikheter er proporsjonal med variansen. Variabler med stor varians (ofte bare på grunn av måleenheten) dominerer, så normalisering er ofte nødvendig – men ikke alltid ønskelig hvis forskjellen i spredning er meningsfull.</p>` },
{ id: 'm12-6', level: 3, title: 'Eksamenstrening: K-means og valg av K', q: R`<p>$W_K$ for $K=1,\dots,7$: 1000, 520, 260, 230, 205, 185, 170. (a) Beskriv K-means-algoritmen. (b) Hvilken $K$ vil du velge, og hvorfor? (c) Hvorfor kan ikke CV brukes? (d) Hvorfor bør algoritmen kjøres flere ganger for hver $K$?</p>`, sol: R`<p>(a) Velg $K$ startsentre; tilordne hver observasjon til nærmeste senter; sett hvert senter lik gjennomsnittet av sine observasjoner; gjenta til tilordningene ikke endres.</p><p>(b) $K=3$: store fall fra 1 til 2 (480) og 2 til 3 (260), deretter små (30, 25, 20, 15) – albuen ligger ved 3.</p><p>(c) Ingen respons; avstand til nærmeste senter synker alltid med $K$.</p><p>(d) Algoritmen finner bare et lokalt minimum som avhenger av startverdiene; man velger kjøringen med lavest $W$. (Jf. eksamen 2024, oppgave 4.)</p>` }
],
bookExercises: [],
examRefs: ['2024-4', '2020-1de', '2019-2'],
checklist: [
 'Jeg kan forklare ulikhetsmål og effekten av standardisering.',
 'Jeg kan utlede $T=W+B$.',
 'Jeg kan beskrive K-means og vise sentroideformen av $W$.',
 'Jeg kan forklare K-medoids og Gaussiske blandinger kort.',
 'Jeg kan lage et dendrogram med single/complete/average linkage.',
 'Jeg kan forklare valg av $K$ og hvorfor CV ikke virker.'
],
quiz: [
 { q: 'Hvorfor er minimering av $W(C)$ ekvivalent med maksimering av $B(C)$?', opts: ['Fordi $W=B$', 'Fordi $T=W+B$ er konstant for gitte data', 'Fordi $B$ er alltid null', 'Det er det ikke'], a: 1, expl: '$T$ avhenger ikke av klustringen.' },
 { q: 'K-means konvergerer til', opts: ['globalt minimum', 'et lokalt minimum som avhenger av startverdiene', 'alltid $K=2$', 'den hierarkiske løsningen'], a: 1, expl: 'Bruk mange tilfeldige starter.' },
 { q: 'Hvilken linkage tenderer mot lange, kjedeformede klynger?', opts: ['Single', 'Complete', 'Average', 'Ward'], a: 0, expl: 'Ett nært par er nok til å slå sammen klynger.' },
 { q: 'Velger man $K$ ved å minimere $W_K$, får man', opts: ['$K=1$', 'det sanne antallet', '$K=N$', '$K=\\sqrt N$'], a: 2, expl: '$W_K$ avtar monotont og er 0 når hver observasjon er egen klynge.' },
 { q: 'K-medoids skiller seg fra K-means ved at', opts: ['sentrene må være observasjoner', 'den bruker hierarkisk sammenslåing', 'den krever kvadrert euklidsk avstand', 'den velger $K$ automatisk'], a: 0, expl: 'Formelarket 5e.' }
]
});
})();
