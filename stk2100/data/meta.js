/* Emneinformasjon, timeplan og kildekartlegging. Alle fakta er hentet fra UiOs sider 12.12.2026. */
(function () {
  const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
  // Timeplan vår 2027 fra TP (tp.educloud.no), lest 12.12.2026
  const tt = [];
  const L = (date, type) => tt.push({ date, time: '10:15–12:00', type, room: type === 'Gruppeundervisning' ? 'Vilhelm Bjerknes hus, Aud 5' : 'Vilhelm Bjerknes hus, Aud 1' });
  const weeks = [['2027-01-18', '2027-01-19', '2027-01-22'], ['2027-01-25', '2027-01-26', '2027-01-29'], ['2027-02-01', '2027-02-02', '2027-02-05'], ['2027-02-08', '2027-02-09', '2027-02-12'], ['2027-02-15', '2027-02-16', '2027-02-19'], ['2027-02-22', '2027-02-23', '2027-02-26'], ['2027-03-01', '2027-03-02', '2027-03-05'], ['2027-03-08', '2027-03-09', '2027-03-12'], ['2027-03-15', '2027-03-16', '2027-03-19'], [null, '2027-03-30', '2027-04-02'], ['2027-04-05', '2027-04-06', '2027-04-09'], ['2027-04-12', '2027-04-13', '2027-04-16'], ['2027-04-19', '2027-04-20', '2027-04-23'], ['2027-04-26', '2027-04-27', '2027-04-30'], ['2027-05-03', '2027-05-04', '2027-05-07'], ['2027-05-10', '2027-05-11', '2027-05-14'], [null, '2027-05-18', '2027-05-21']];
  weeks.forEach(([a, b, c]) => { if (a) L(a, 'Forelesning'); if (b) L(b, 'Forelesning'); if (c) L(c, 'Gruppeundervisning'); });

  const sourcesHTML = String.raw`
<h1>Kilder og kartlegging</h1>
<p class="lead">Resultatet av gjennomgangen av UiOs sider før plattformen ble bygget (lest 12. desember 2026). Her står hva som er bekreftet for våren 2027, hva som er historisk materiale, og hva jeg ikke fikk tilgang til.</p>

<h2>Bekreftet for våren 2027</h2>
<dl class="kv">
<dt>Emne</dt><dd>STK2100 – Maskinlæring og statistiske metoder for prediksjon og klassifikasjon, 10 stp. <a href="${U}index.html" target="_blank">Emnesiden</a></dd>
<dt>Faglærere</dt><dd>Ingrid Hobæk Haff og Berit Omli Øksnes (<a href="${U}v27/index.html" target="_blank">semestersiden v27</a>)</dd>
<dt>Undervisning</dt><dd>Forelesning mandag og tirsdag 10:15–12:00 (Vilhelm Bjerknes hus, Aud 1), gruppe fredag 10:15–12:00 (Aud 5). Første forelesning <b>mandag 18. januar 2027</b>, siste tirsdag 18. mai. Ingen undervisning i uke 12 (påske), og bare tirsdag i uke 13. Kilde: <a href="https://tp.educloud.no/uio/timetable/?semester=27v&course=STK2100" target="_blank">TP-timeplanen</a>.</dd>
<dt>Eksamen</dt><dd><b>Onsdag 26. mai 2027 kl. 15:00, 4 timer</b>, skriftlig skoleeksamen, Silurveien 2 (sal 3B/3C/3D – sjekk Studentweb). Oppmøte 30 min før. <a href="${U}v27/eksamen/index.html" target="_blank">Eksamensside v27</a></dd>
<dt>Vurdering</dt><dd>Avsluttende skriftlig eksamen teller 100 %. 2–4 obligatoriske oppgaver må være godkjent. Karakterskala A–F. (Emnebeskrivelsen.)</dd>
<dt>Hjelpemidler</dt><dd>Emnebeskrivelsen oppgir «Formelsamling for STK2100». I 2026 var formelarket vedlagt oppgavesettet, og bare godkjent kalkulator var tillatt i tillegg.</dd>
<dt>Pensum</dt><dd><b>Ikke tilgjengelig.</b> Semestersiden lenker til en Leganto-liste som krever UiO-innlogging, og det finnes ennå ingen pensumside for v27.</dd>
<dt>Beskjeder</dt><dd>«Ingen beskjeder» per 12.12.2026.</dd>
</dl>

<h2>Læringsmål fra emnebeskrivelsen</h2>
<p class="small">Forstå grunnprinsippene i styrt læring og hvordan metoder evalueres; beherske metoder som lineære modeller, logistisk regresjon, trebaserte metoder, bootstrapping, dimensjonsreduksjon, regularisering, bagging, boosting og <i>support vector machines</i>; kjenne utfordringene med høydimensjonale data og store datasett; kjenne til ikke-styrte metoder (klustring). (Parafrasert.)</p>
<div class="callout warn small"><b>Merk:</b> Læringsmålene nevner support vector machines, men SVM sto <b>ikke</b> i pensum eller forelesningsfoliene i 2025 og 2026 – bare i 2024. Se tabellen under.</div>

<h2>Pensum gjennom årene (ESL-seksjoner)</h2>
<p class="small">Alle årene har brukt Hastie, Tibshirani & Friedman (2009), <i>The Elements of Statistical Learning</i>, 2. utg. (ESL) som hovedbok og James mfl., <i>An Introduction to Statistical Learning</i> (ISLR) som støtte. 2026-kolonnen er satt sammen fra seksjonsangivelsene på forsiden av hver av de 12 forelesningspresentasjonene – det fantes ingen egen pensumside for 2026.</p>
<div style="overflow-x:auto"><table class="small">
<thead><tr><th>Kap.</th><th>2024 (<a href="${U}v24/preliminary_curriculum.html" target="_blank">foreløpig pensum</a>)</th><th>2025 (<a href="${U}v25/curriculum.html" target="_blank">endelig pensum</a>)</th><th>2026 (fra foliene)</th></tr></thead>
<tbody>
<tr><td>1</td><td>Hele</td><td>Hele</td><td>Hele</td></tr>
<tr><td>2</td><td>2.1–2.3, 2.5, 2.9</td><td>2.1–2.6, 2.9</td><td>2.1–2.6, 2.9</td></tr>
<tr><td>3</td><td>3.1–3.6 unntatt 3.2.1–3.2.4 og 3.4.4</td><td>3.1–3.4, 3.5.1, 3.6, unntatt 3.2.3, 3.2.4, 3.4.4</td><td>3.1–3.3; 3.4 unntatt 3.4.4; 3.5.1</td></tr>
<tr><td>4</td><td>4.1–4.4 unntatt 4.3.3, 4.4.3</td><td>4.1–4.4 unntatt 4.3.3, 4.4.3</td><td>4.1, 4.2, 4.3 unntatt 4.3.3, 4.4 unntatt 4.4.3</td></tr>
<tr><td>5</td><td>5.1, 5.2, 5.4, 5.5</td><td>5.1–5.6 (5.4: første to avsnitt og likn. (5.16))</td><td>5.1–5.6 (5.4: første to avsnitt og likn. (5.16))</td></tr>
<tr><td>6</td><td>6.1–6.3</td><td>6.1–6.3</td><td>6.1–6.3</td></tr>
<tr><td>7</td><td>7.1–7.7, 7.10, 7.11</td><td>7.1–7.7, 7.10–7.11</td><td>7.1–7.7, 7.10–7.11</td></tr>
<tr><td>8</td><td>8.7 (bagging)</td><td>–</td><td>– (bagging omtales i RF-foliene)</td></tr>
<tr><td>9</td><td>9.1, 9.2</td><td>9.1, 9.2, 9.4</td><td>9.1, 9.2</td></tr>
<tr><td>10</td><td>10.1, 10.3, 10.9</td><td>10.1–10.3, 10.9</td><td>10.1–10.3, 10.9</td></tr>
<tr><td>11</td><td>11.1–11.3</td><td>Hele unntatt 11.2 og 11.9</td><td>11.1, 11.3–11.8, 11.10</td></tr>
<tr><td>12</td><td>12.1–12.3 (SVM)</td><td>–</td><td>–</td></tr>
<tr><td>13</td><td>13.3 (kNN)</td><td>–</td><td>–</td></tr>
<tr><td>14</td><td>14.1, 14.3</td><td>14.1, 14.3 unntatt 14.3.9</td><td>14.1, 14.3 unntatt 14.3.9</td></tr>
<tr><td>15</td><td>15.1–15.3</td><td>15.1–15.3</td><td>15.1–15.3 unntatt 15.3.2 og 15.3.3</td></tr>
<tr><td>18</td><td>18.4</td><td>–</td><td>–</td></tr>
<tr><td>Annet</td><td>Azzalini & Scarpa kap. 6.3 (case)</td><td>Alle gitte oppgaver; notat om nevrale nett</td><td>–</td></tr>
</tbody></table></div>
<div class="callout small"><b>Konklusjon:</b> Kjernen har vært stabil i 2024–2026: ESL kap. 2, 3, 4, 5, 6, 7, 9, 10, 11, 14 og 15. 2025 og 2026 er nesten like, og med samme faglærer som i 2026 er det rimelig å forvente noe lignende i 2027 – men dette er <b>historisk materiale, ikke bekreftet pensum</b>. Plattformen dekker 2026-utvalget, med bagging (8.7) tatt med fordi det trengs for å forstå random forests og ble testet i 2024. SVM, kNN-klassifikasjon (13.3) og 18.4 er ikke egne moduler; se merknadene i modul 1, 3 og 8.</div>

<h2>ISLR-kobling (fra faglærers beskjed 27.02.2026)</h2>
<p class="small">Faglærer publiserte denne koblingen mellom ESL-pensum og ISLR, og presiserte at ISLR bare er et lettere supplement som ikke dekker alt. Kapittelnumrene (f.eks. kap. 10 = nevrale nett, kap. 12 = ikke-styrt læring) passer med <b>2. utgave av ISLR (2021)</b>, selv om beskjeden henviser til James mfl. (2013). Ukeoppgavene bruker også 2. utgave (f.eks. «islr2_4_9»).</p>
<table class="small"><thead><tr><th>ESL</th><th>ISLR</th></tr></thead><tbody>
<tr><td>Kap. 2</td><td>Kap. 2</td></tr><tr><td>3.1</td><td>Kap. 3</td></tr><tr><td>Kap. 4</td><td>4.1–4.4</td></tr><tr><td>Kap. 5</td><td>7.3–7.5</td></tr><tr><td>Kap. 6</td><td>7.6</td></tr><tr><td>7.10–7.11</td><td>Kap. 5</td></tr><tr><td>9.1</td><td>7.7</td></tr><tr><td>9.2</td><td>8.1</td></tr><tr><td>Kap. 10 og 15</td><td>8.2</td></tr><tr><td>Kap. 11</td><td>Kap. 10</td></tr><tr><td>Kap. 14</td><td>Kap. 12</td></tr>
</tbody></table>
<p class="small"><a href="${U}v26/beskjeder/correspondence-between-the-curriculum-and-the-supporting-litterature-islr.html" target="_blank">Beskjeden på UiO</a></p>

<h2>Lærebøkene</h2>
<ul class="small">
<li><b>ESL</b>: Hastie, Tibshirani & Friedman, <i>The Elements of Statistical Learning</i>, 2. utg. (2009). Gratis PDF (korrigert 12. opplag, jan. 2017) fra <a href="https://hastie.su.domains/ElemStatLearn/" target="_blank">hastie.su.domains/ElemStatLearn</a>. Seksjonsnumre og sidetall i plattformen er kontrollert mot den offisielle innholdsfortegnelsen (<a href="https://hastie.su.domains/ElemStatLearn/contents.pdf" target="_blank">contents.pdf</a>).</li>
<li><b>ISLR</b>: James, Witten, Hastie & Tibshirani, <i>An Introduction to Statistical Learning with Applications in R</i>, 2. utg. (2021). Gratis PDF via <a href="https://www.statlearning.com/" target="_blank">statlearning.com</a>.</li>
<li><b>Løsningsmanual (uoffisiell)</b> brukt i ukeoppgavene: <a href="https://waxworksmath.com/Authors/G_M/Hastie/WriteUp/Weatherwax_Epstein_Hastie_Solution_Manual.pdf" target="_blank">Weatherwax & Epstein</a>.</li>
</ul>
<div class="callout warn small"><b>Begrensning:</b> Jeg har kontrollert ESLs innholdsfortegnelse med sidetall, men har ikke lest selve bokteksten side for side. Forklaringene i modulene er skrevet av meg og følger ESL-seksjonene, men er ikke sitater fra boken. Likningsnumre i ESL er bevisst ikke oppgitt (unntatt (5.16), som UiO selv nevner). Sidetall gjelder 12. opplag av 2. utgave.</div>

<h2>Ressurser fra våren 2026 (viktigste historiske referanse)</h2>
<ul class="small">
<li>12 forelesningspresentasjoner i rekkefølge (<a href="${U}v26/beskjeder/presentations-ordered-by-lectures.html" target="_blank">oversikt</a>) – lenket fra hver modul.</li>
<li><a href="${U}v26/weekly-exercises.html" target="_blank">Ukeoppgaver med løsninger</a> (uke 5–18) – fordelt på modulene.</li>
<li>Oblig 1 (<a href="${U}v26/oblig/oblig_1_2026.pdf" target="_blank">PDF</a>): lineær regresjon på «nuclear»-data – KI, prediksjonsintervall, t- og F-test, forlengs/baklengs seleksjon med AIC/BIC, 10-fold CV, 0.632-bootstrap, ridge og lasso.</li>
<li>Oblig 2 (<a href="${U}v26/oblig/oblig_2_2026.pdf" target="_blank">PDF</a>): regresjonstrær (partisjoner), Wage-data (lineær, naturlige splines/GAM, trær med beskjæring) og vertebral-data (logistisk, LDA, QDA, xgboost, random forest).</li>
<li><a href="${U}v26/formelsamling-stk2100-2026.pdf" target="_blank">Formelsamling 2026</a> – gjennomgått i «Matematisk fundament».</li>
<li><a href="${U}v26/beskjeder/information-about-the-exam.html" target="_blank">Eksamensinformasjon 2026</a>: bare godkjent kalkulator; formelarket vedlagt; resultater på formelarket kan brukes uten bevis med mindre oppgaven sier noe annet; alle deloppgaver teller likt; riktig svar uten forklaring gir ikke full uttelling.</li>
<li>R brukes mye (glmnet, leaps, gam, tree/rpart, randomForest, xgboost, nnet). Datafiler: <a href="${U}data/" target="_blank">${U}data/</a>.</li>
</ul>

<h2>Andre semestre</h2>
<ul class="small">
<li><b>2025</b> (Haff og Kvisgaard): <a href="${U}v25/index.html" target="_blank">semesterside</a>, <a href="${U}v25/curriculum.html" target="_blank">endelig pensum</a>, <a href="${U}v25/weekly-exercices.html" target="_blank">ukeoppgaver</a>.</li>
<li><b>2024</b> (De Bin og Kvisgaard): <a href="${U}v24/index.html" target="_blank">semesterside</a>, <a href="${U}v24/forelesninger.html" target="_blank">forelesningsoversikt med seksjoner</a>. Formelarket var da STK1100/1110-arket. Pensum inkluderte SVM.</li>
<li><b>Eldre eksamener (2017–2022)</b>: <a href="${U}oppgaver/" target="_blank">eksamensarkivet</a>. Disse er laget av andre faglærere og har en annen stil (mer drøfting).</li>
</ul>

<h2>Ikke tilgjengelig</h2>
<ul class="small">
<li>Leganto-pensumlistene (v24–v27) krever UiO-innlogging.</li>
<li>Canvas-rommet krever innlogging.</li>
<li>Forelesningsplan og pensumside for v27 er ikke publisert ennå.</li>
<li>2024-eksamen: v26-siden lenker samme fil for oppgave og løsning, men løsningsforslaget ligger på <a href="${U}v24/eksamen/solution_stk2100_2024.pdf" target="_blank">v24-siden</a>.</li>
</ul>
<div class="callout ok small"><b>Hva du kan hjelpe med:</b> Når pensum for v27 publiseres (eller hvis du logger inn på Leganto og tar skjermbilde av listen), kan du laste det opp. Da kan modulene og studieplanen justeres til det bekreftede pensumet.</div>
`;

  const examAnalysisHTML = String.raw`
<h2>Analyse: hvordan testes faget?</h2>
<div class="grid g2">
<div class="card small"><h3>Fast mønster 2023–2026 (Haff)</h3>
<p>Eksamenene har tre (2024: fire) oppgaver som følger samme oppskrift:</p>
<ol>
<li><b>Stor regresjonsoppgave på ekte data</b> (2023 College, 2025 Bikeshare, 2026 Concrete): R-utskrift for lineær modell → tolk koeffisienter og p-verdier → AIC/BIC og modellvalg → additiv modell med splines (tolk plott, ANOVA for ikke-linearitet) → regresjonstre (les av treet, fyll inn prediksjoner) → ensemble/sammenligning på test-MSE.</li>
<li><b>Klassifikasjonsoppgave</b> med logistisk regresjon, regularisering, LDA/QDA og <b>ROC/AUC</b> (2024, 2025, 2026).</li>
<li><b>Ren matematisk utledning</b>: vektet minste kvadrat (2023), bagging-MSE-ulikhet (2024), beslutningsgrenser for logistisk/LDA/QDA og frihetsgrader (2025), lokal regresjon på matriseform (2026).</li>
</ol></div>
<div class="card small"><h3>Tilbakevendende spørsmål</h3>
<ul>
<li>«Forklar hvordan AIC og BIC beregnes, og hvorfor BIC er større enn AIC her» (2025, 2026) – svaret er at $\log N \gt  2$ når $N \gt  e^2 \approx 7{,}4$.</li>
<li>«Tolk koeffisienten for …» – alltid <i>med de andre kovariatene holdt fast</i>, og faktorer relativt til referansenivå.</li>
<li>«Er det grunnlag for ikke-lineære effekter?» – bruk ANOVA-tabellen for ikke-parametriske ledd og plottets konfidensbånd.</li>
<li>«Hva sier treet / dybde-1-boosting om interaksjoner?» (2025, 2026).</li>
<li>«Forklar hvordan ROC-kurven konstrueres og hva AUC er» (2019, 2022, 2024, 2025, 2026).</li>
<li>«Hvorfor er treningsfeil ikke et gyldig mål?» og «ranger modellene på test-MSE».</li>
<li>«Forbannelsen ved høy dimensjon» (2019, 2024, 2026).</li>
<li>«Hvorfor kan ikke kryssvalidering velge $K$ i K-means?» (2019, 2020, 2024).</li>
</ul></div>
</div>
<div class="grid g2" style="margin-top:14px">
<div class="card small"><h3>Hvilke matematiske ferdigheter kreves?</h3>
<ul>
<li>Matrisederivasjon: $\partial(\mathbf a^T\boldsymbol\theta)/\partial\boldsymbol\theta=\mathbf a$, $\partial(\boldsymbol\theta^T A\boldsymbol\theta)/\partial\boldsymbol\theta = 2A\boldsymbol\theta$ (symmetrisk $A$) – til OLS, ridge, WLS, lokal regresjon.</li>
<li>Forventning og kovarians av lineære transformasjoner: $\Var(AZ)=A\Var(Z)A^T$ – til forventningsretthet og varians av estimatorer.</li>
<li>Bayes' regel og logaritmer av normaltettheter – til LDA/QDA-grenser.</li>
<li>Telle parametre – frihetsgrader for logistisk, LDA ($1+2p+p(p+1)/2$), QDA, diagonal QDA.</li>
<li>Bias–varians-dekomponering ved å legge til og trekke fra.</li>
<li>Enkle numeriske beregninger: logistisk sannsynlighet, terskelverdi, AIC/BIC fra log-likelihood, prediksjon fra tre.</li>
</ul></div>
<div class="card small"><h3>Vanlige feil (min vurdering ut fra løsningsforslagene)</h3>
<ul>
<li>Tolke en koeffisient uten «alt annet likt», eller tolke en enkelt dummy uten å si hva referansen er.</li>
<li>Si at lav p-verdi betyr «stor effekt».</li>
<li>Rangere modeller etter treningsfeil eller log-likelihood uten straff for kompleksitet.</li>
<li>Glemme å telle med skjæringsleddet (og $\sigma^2$ der det er relevant) i parameterantallet – UiO bruker $|\theta|$ konsekvent.</li>
<li>Bytte om aksene i ROC (y = sann positiv rate, x = falsk positiv rate).</li>
<li>Utledninger uten å oppgi regel: skriv eksplisitt «deriverer med hensyn på $\boldsymbol\theta$ og setter lik null».</li>
<li>Svare med tall uten forklaring – «riktig svar alene gir ikke full uttelling» (eksamensinfo 2026).</li>
<li>Påstå at et tre som ikke er best på test-MSE «viser interaksjoner» – i 2026 var konklusjonen motsatt.</li>
</ul></div>
</div>
<div class="callout small">Eksamenene 2017–2022 ble laget av andre faglærere og har mer drøfting (f.eks. tidsrekker under covid-19 i 2021, gen-data i 2020). De er fortsatt nyttige, særlig ridge-utledningene (2017, 2018, 2022) og klustring (2019, 2020).</div>
`;

  window.STK.meta = { timetable: tt, sourcesHTML, examAnalysisHTML };
})();
