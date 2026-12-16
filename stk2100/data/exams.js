/* Eksamensbank: alle åpent tilgjengelige STK2100-eksamener 2017–2026 på UiOs sider.
   Beskrivelsene er korte sammendrag skrevet for plattformen; oppgavetekstene er UiOs. Vanskelighetsgrad (1–3) er en egen vurdering. */
(function () {
  const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
  const O = U + 'oppgaver/';
  const E = (o) => window.STK.exams.push(o);
  const no = 'Norsk', en = 'Engelsk';

  // 2026 (12. juni 2026, Haff)
  E({ id: '2026-1', year: 2026, problem: 1, title: 'Betongstyrke: lineær, AIC/BIC, GAM, tre, boosting', topics: ['m02', 'm03', 'm06', 'm08', 'm10'], skills: ['Tolke R-utskrift', 'AIC/BIC', 'Tolke spline-plott', 'Lese av tre', 'Sammenligne modeller'], diff: 2,
    desc: 'Tolk koeffisienter og faktor; forklar AIC/BIC og hvorfor BIC > AIC; velg modell; tolk additiv modell og test for ikke-linearitet; fyll inn prediksjoner fra tre og lineær modell; forklar boosting med dybde-1-trær og interaksjoner; ranger fem modeller på test-MSE.',
    exam: U + 'v26/eksamensoppgaver/stk2100-2026.pdf', sol: U + 'v26/eksamensoppgaver/stk2100-2026-losning.pdf', lang: en });
  E({ id: '2026-2', year: 2026, problem: 2, title: 'Kredittkort: regularisert logistisk regresjon, CV, ROC/AUC', topics: ['m05', 'm04', 'm03'], skills: ['Frihetsgrader', 'Ridge/lasso', 'Beskrive CV', 'ROC/AUC'], diff: 2,
    desc: 'Frihetsgrader med og uten regularisering; hvorfor regularisere; $q$ for ridge og lasso; sammenlign løsningene; skisser $K$-fold CV for $\\lambda$; konstruer ROC, definer AUC og ranger tre modeller.',
    exam: U + 'v26/eksamensoppgaver/stk2100-2026.pdf', sol: U + 'v26/eksamensoppgaver/stk2100-2026-losning.pdf', lang: en });
  E({ id: '2026-3', year: 2026, problem: 3, title: 'Lokal regresjon (teori)', topics: ['m07', 'm01'], skills: ['Matriseutledning', 'Spesialtilfeller', 'Forbannelsen ved høy dimensjon'], diff: 3,
    desc: 'Skriv vektet kvadratsum på matriseform og utled lukket løsning; vis at konstant basis gir kjerneglatter og finn vekter som gir $k$-NN; forklar hvorfor lokale metoder svikter når $p$ er stor.',
    exam: U + 'v26/eksamensoppgaver/stk2100-2026.pdf', sol: U + 'v26/eksamensoppgaver/stk2100-2026-losning.pdf', lang: en });

  // 2025
  E({ id: '2025-1', year: 2025, problem: 1, title: 'Bikeshare: lineær, seleksjon, CV, GAM, tre, test-MSE', topics: ['m02', 'm03', 'm06', 'm08'], skills: ['Tolke R-utskrift', 'AIC/BIC', 'Beskrive CV', 'Tolke spline-plott', 'Lese av tre', 'Sammenligne modeller'], diff: 2,
    desc: 'Viktige kovariater og tolkning (interaksjon time × dag/natt); AIC/BIC i forlengs seleksjon; CV som kriterium og fordeler/ulemper; spline-effekter og ikke-linearitet; tre, prediksjonstabell og interaksjon; hvorfor treningsfeil er ugyldig; rangering.',
    exam: U + 'v26/eksamensoppgaver/stk2100-2025.pdf', sol: U + 'v26/eksamensoppgaver/stk2100-2025-losning.pdf', lang: en });
  E({ id: '2025-2', year: 2025, problem: 2, title: 'Beslutningsgrenser: logistisk, LDA, diagonal QDA, QDA', topics: ['m05'], skills: ['Utlede grenser', 'Telle parametre'], diff: 3,
    desc: 'Vis at logistisk og LDA-grense er lineær; utled grensen for QDA med betinget uavhengige kovariater; frihetsgrader for alle fire; sammenlign kompleksitet.',
    exam: U + 'v26/eksamensoppgaver/stk2100-2025.pdf', sol: U + 'v26/eksamensoppgaver/stk2100-2025-losning.pdf', lang: en });
  E({ id: '2025-3', year: 2025, problem: 3, title: 'Ionosfære: ROC, AUC og modellkompleksitet', topics: ['m05'], skills: ['ROC/AUC', 'Sammenligne modeller'], diff: 2,
    desc: 'Konstruer og bruk ROC-kurver; kan modellene rangeres når kurvene krysser? Definer AUC; ranger med AUC og feilrate; forklar resultatene med grensenes form og antall parametre ($p=32$).',
    exam: U + 'v26/eksamensoppgaver/stk2100-2025.pdf', sol: U + 'v26/eksamensoppgaver/stk2100-2025-losning.pdf', lang: en });

  // 2024 (De Bin/Kvisgaard)
  const e24 = U + 'v25/eksamensoppgaver/stk2100_2024.pdf', s24 = U + 'v24/eksamen/solution_stk2100_2024.pdf';
  E({ id: '2024-1', year: 2024, problem: 1, title: 'k-NN: overtilpasning, dimensjonsforbannelse, 0.632-bootstrap', topics: ['m01', 'm03'], skills: ['Forklare begreper', 'Regne med formel', 'Bootstrap'], diff: 2,
    desc: 'Hvorfor 1-NN har treningsfeil null; bruk formel for median nærmeste-nabo-avstand; beskriv 0.632-estimatoren, hvorfor den er dårlig for å velge liten $k$, og et alternativ.', exam: e24, sol: s24, lang: en, note: 'v26-siden lenker samme fil for oppgave og løsning; løsningen ligger på v24-siden.' });
  E({ id: '2024-2', year: 2024, problem: 2, title: 'Bagging og random forests', topics: ['m09'], skills: ['Utledning', 'Beskrive algoritme', 'Hypergeometrisk beregning'], diff: 3,
    desc: 'Vis at ideelt bagging-estimat aldri har større MSE; beskriv random forest og steget som reduserer varians; forklar hvorfor støyvariabler skader og regn ut sannsynlighetene.', exam: e24, sol: s24, lang: en });
  E({ id: '2024-3', year: 2024, problem: 3, title: 'Pima-diabetes: logistisk regresjon, ROC, klassifikasjonstre', topics: ['m05', 'm08'], skills: ['Regne sannsynlighet', 'Tolke R-utskrift', 'ROC/AUC', 'Lese av tre'], diff: 2,
    desc: 'Beregn sannsynlighet og glukose-terskel; hvorfor endrer signifikansen seg mellom modeller; velg modell fra ROC; prediksjon fra tre; hvorfor to blader med samme klasse.', exam: e24, sol: s24, lang: en });
  E({ id: '2024-4', year: 2024, problem: 4, title: 'Klustring: K-means og valg av K', topics: ['m12'], skills: ['Beskrive algoritme', 'Velge K'], diff: 1,
    desc: 'Beskriv K-means og en måte å velge $K$ på; forklar hvorfor CV ikke kan brukes.', exam: e24, sol: s24, lang: en });

  // 2023
  const e23 = U + 'v25/eksamensoppgaver/stk2100_2023_1_eng.pdf', s23 = U + 'v25/eksamensoppgaver/stk2100_2023_1_eng_sol.pdf';
  E({ id: '2023-1', year: 2023, problem: 1, title: 'College-data: deling, AIC/BIC, GAM, nevrale nett', topics: ['m03', 'm02', 'm06', 'm08', 'm11'], skills: ['Diskutere design', 'AIC/BIC', 'Tolke R-utskrift', 'Frihetsgrader', 'Sammenligne modeller'], diff: 2,
    desc: 'Fordeler/ulemper ved 50/50-deling; AIC- vs. BIC-kurver og -modeller; hvorfor p-verdier endres; df for GAM; nevralt nett med ulikt antall skjulte noder og valg av endelig modell.', exam: e23, sol: s23, lang: en });
  E({ id: '2023-2', year: 2023, problem: 2, title: 'Opptak (Accept): binomisk modell, aggregerte data, tre', topics: ['m05', 'm08'], skills: ['Modellantakelser', 'Likelihood', 'Lese av tre'], diff: 3,
    desc: 'Binomisk modell for antall opptatte; forvirringsmatrise på kollegenivå; likelihood og reduksjon til kollegesannsynlighet; individdata fra aggregerte data; prediksjon fra tre; fordeler ved trær.', exam: e23, sol: s23, lang: en });
  E({ id: '2023-3', year: 2023, problem: 3, title: 'Vektet minste kvadrat (teori)', topics: ['m02'], skills: ['Matriseutledning', 'Forventning og kovarians'], diff: 2,
    desc: 'Begrunn vektet RSS og skriv på matriseform; utled estimatoren, vis forventningsretthet og finn kovariansen; transformer til homoskedastisk modell.', exam: e23, sol: s23, lang: en });

  // 2022
  E({ id: '2022-1', year: 2022, problem: 1, title: 'Boligpriser i India: lineær, stegvis AIC, tre, GAM', topics: ['m02', 'm03', 'm08', 'm06'], skills: ['Tolke R-utskrift', 'AIC/BIC', 'Lese av tre', 'Sammenligne modeller'], diff: 2,
    desc: 'Dummykoding, $R^2$, $F$ og $t$; hvorfor koeffisienter endres etter seleksjon; viktige variabler og prediksjon fra tre; beregn AIC (GAM med 42,4 df) og ranger.', exam: O + 'STK2100_2022_eng.pdf', sol: O + 'STK2100_2022_sol.pdf', lang: en });
  E({ id: '2022-2', year: 2022, problem: 2, title: 'Ridge-type krymping mot $\\beta_1=1{,}5$', topics: ['m04'], skills: ['Utledning', 'Tolkning'], diff: 2,
    desc: 'Sentrer kovariaten; utled estimatorene; vis at stigningstallet er et vektet snitt av OLS og 1,5 og tolk vekten.', exam: O + 'STK2100_2022_eng.pdf', sol: O + 'STK2100_2022_sol.pdf', lang: en });
  E({ id: '2022-3', year: 2022, problem: 3, title: 'MAGIC-teleskop: logistisk, AIC/BIC, PCA, ROC, beslutningsgrenser, GAM', topics: ['m05', 'm03', 'm04', 'm08', 'm11', 'm01'], skills: ['Tolke R-utskrift', 'AIC/BIC', 'ROC/AUC', 'Sammenligne modeller'], diff: 2,
    desc: 'Signifikante variabler; AIC/BIC for full, redusert og PCA-modell; ROC, AUC, sensitivitet/spesifisitet; koble beslutningsgrenser til ANN, KNN, LDA og tre; tolk GAM.', exam: O + 'STK2100_2022_eng.pdf', sol: O + 'STK2100_2022_sol.pdf', lang: en });

  // 2021
  E({ id: '2021-1', year: 2021, problem: 1, title: 'Covid-innleggelser: bias–varians, AIC/BIC, modellvurdering', topics: ['m01', 'm03', 'm02'], skills: ['Utledning', 'AIC/BIC', 'Diskutere design'], diff: 3,
    desc: 'Dekomponering av forventet kvadratfeil for binomisk modell; AIC vs. BIC; log-transformasjon; antakelser, CV for tidsavhengige data og overføring til annen region.', exam: O + 'STK2100_2021_eng.pdf', sol: O + 'STK2100_2021_fasit.pdf', lang: en });
  E({ id: '2021-2', year: 2021, problem: 2, title: 'GAM: effektivt antall parametre', topics: ['m08', 'm06'], skills: ['Frihetsgrader', 'Tolke spline-plott'], diff: 2,
    desc: 'Beregn effektivt antall parametre fra log-likelihood og AIC; sammenlign feil på to regioner; hvorfor en lineær modell på log-skala holder.', exam: O + 'STK2100_2021_eng.pdf', sol: O + 'STK2100_2021_fasit.pdf', lang: en });
  E({ id: '2021-3', year: 2021, problem: 3, title: 'Hierarkisk modell med sigmoid-lag og batch-normalisering', topics: ['m11', 'm04'], skills: ['Forklare begreper', 'Utledning'], diff: 3,
    desc: 'Lineær vs. sigmoid $f$ (dimensjonsreduksjon vs. nevralt nett); L2-straff og batch-normalisering; estimeringslikninger for $\\beta$.', exam: O + 'STK2100_2021_eng.pdf', sol: O + 'STK2100_2021_fasit.pdf', lang: en });

  // 2020
  E({ id: '2020-1abc', year: 2020, problem: 1, parts: 'a–c', title: 'Leukemi-gener: lasso/ridge-logistisk, lift, genutvalg og CV', topics: ['m05', 'm04', 'm03'], skills: ['Ridge/lasso', 'Beskrive CV', 'Feil CV-bruk'], diff: 2,
    desc: 'Lasso og ridge med $\\lambda$ ved CV; trenings- vs. testfeil; lift-plott; forhåndsvalg av gener på alle data og hvorfor det er feil; riktig prosedyre.', exam: O + 'STK2100_2020.pdf', sol: O + 'STK2100_2020_fasit.pdf', lang: no });
  E({ id: '2020-1de', year: 2020, problem: 1, parts: 'd–e', title: 'Leukemi-gener: K-means, hierarkisk klustring, PCA', topics: ['m12', 'm04'], skills: ['Velge K', 'Tolke dendrogram'], diff: 2,
    desc: 'K-means med ulike starter; valg av $K$ og hvorfor CV ikke virker; complete linkage og dendrogram; forklart varians i PCA; klustring på to komponenter.', exam: O + 'STK2100_2020.pdf', sol: O + 'STK2100_2020_fasit.pdf', lang: no });

  // 2019
  E({ id: '2019-1', year: 2019, problem: 1, title: 'Munnhulekreft: logistisk regresjon, ROC, lift, tre', topics: ['m05', 'm08', 'm03'], skills: ['Tolke R-utskrift', 'ROC/AUC', 'Lese av tre', 'Beskrive CV'], diff: 2,
    desc: 'Beskyttende faktorer og skjæringsledd; ROC, sensitivitet, spesifisitet; lift; fyll ut tabell fra koeffisienter; prediksjon, CV og beskjæring av tre.', exam: O + 'STK2100_2019.pdf', sol: O + 'STK2100_2019_fasit.pdf', lang: no });
  E({ id: '2019-2', year: 2019, problem: 2, title: 'Klustring: $T=W+B$, K-means, dendrogram', topics: ['m12'], skills: ['Utledning', 'Beskrive algoritme', 'Tolke dendrogram', 'Velge K'], diff: 2,
    desc: 'Dekomponering av total ulikhet; normalisering; K-means-steg og begrensninger; single vs. complete; velge $K$ og hvorfor ikke CV.', exam: O + 'STK2100_2019.pdf', sol: O + 'STK2100_2019_fasit.pdf', lang: no });
  E({ id: '2019-3', year: 2019, problem: 3, title: 'Ikke-parametrisk estimering', topics: ['m07', 'm01'], skills: ['Forklare begreper', 'Forbannelsen ved høy dimensjon'], diff: 1,
    desc: 'Båndbreddens rolle i lokal regresjon og bias–varians; forbannelsen ved høy dimensjon og en mulig løsning.', exam: O + 'STK2100_2019.pdf', sol: O + 'STK2100_2019_fasit.pdf', lang: no });

  // 2018
  E({ id: '2018-1', year: 2018, problem: 1, title: 'Titanic: logistisk, GAM, klassifikasjonstrær, CV, ensembler', topics: ['m05', 'm08', 'm06', 'm03', 'm09', 'm11'], skills: ['Tolke R-utskrift', 'AIC/BIC', 'Frihetsgrader', 'Likelihood', 'Sammenligne modeller'], diff: 2,
    desc: 'Faktorkoding; AIC fra log-likelihood; redusert modell; df for GAM; trær og interaksjoner, likelihood for tre; beskjæring; CV-tabell; kort om bagging, RF og nevrale nett.', exam: O + 'STK2100_2018_eng.pdf', sol: O + 'STK2100_2018_fasit.pdf', lang: en + ' (løsning på norsk)' });
  E({ id: '2018-2', year: 2018, problem: 2, title: 'Regresjon med to ridge-straffer', topics: ['m04'], skills: ['Utledning', 'Tolke R-utskrift'], diff: 3,
    desc: 'Sentrering og skjæringsledd; når ulike $\\lambda_1,\\lambda_2$ er nyttige; likningssystem og eksplisitt løsning ved ukorrelerte kovariater; Hitters-data.', exam: O + 'STK2100_2018_eng.pdf', sol: O + 'STK2100_2018_fasit.pdf', lang: en + ' (løsning på norsk)' });

  // 2017
  E({ id: '2017-1', year: 2017, problem: 1, title: 'Boston-boliger: lineær, GAM, tre, ensembler', topics: ['m02', 'm03', 'm06', 'm08', 'm09', 'm10'], skills: ['Tolke R-utskrift', 'Frihetsgrader', 'Likelihood', 'Sammenligne modeller'], diff: 2,
    desc: 'Tilfeldig deling; med/uten AGE; df for GAM (46,12) og sammenligning; trær og interaksjoner, likelihood og parametre; beskriv bagging, RF og boosting og sammenlign testfeil.', exam: O + 'STK2100_2017_eng.pdf', sol: O + 'STK2100_2017_fasit.pdf', lang: en + ' (også norsk)' });
  E({ id: '2017-2', year: 2017, problem: 2, title: 'k-NN-klassifikasjon, Bayes-klassifikator, bias–varians', topics: ['m01', 'm03', 'm05'], skills: ['Forklare begreper', 'Utledning'], diff: 2,
    desc: 'Hvordan $k$-NN virker; koble plott til $k$; vis at argmax av klassesannsynligheter er optimal under 0–1-tap; metoder for å estimere forventet tap; bias–varians for estimert sannsynlighet.', exam: O + 'STK2100_2017_eng.pdf', sol: O + 'STK2100_2017_fasit.pdf', lang: en + ' (også norsk)' });
  E({ id: '2017-3', year: 2017, problem: 3, title: 'Ridge-regresjon (teori)', topics: ['m04'], skills: ['Utledning', 'Forventning og kovarians'], diff: 2,
    desc: 'Hvorfor skalere kovariatene; utled skjæringsledd og ridge-formel; forventning og kovarians i ortonormalt tilfelle og bias–varians.', exam: O + 'STK2100_2017_eng.pdf', sol: O + 'STK2100_2017_fasit.pdf', lang: en + ' (også norsk)' });
})();
