/* Studieplan 14.12.2026 – 26.05.2027. Undervisningsdatoer fra TP v27; forelesningstemaer er en prognose basert på rekkefølgen i v26. */
(function () {
  const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
  const TABN = { intuisjon: 'intuisjon', teori: 'matematisk fundament', eksempler: 'eksempler', oppgaver: 'oppgaver', oppsummering: 'oppsummering', quiz: 'kunnskapstest', sammenhenger: 'sammenhenger' };
  const m = (id, tab) => `<a href="#/modul/${id}${tab ? '/' + tab : ''}">modul ${parseInt(id.slice(1), 10)}${tab ? ' – ' + TABN[tab] : ''}</a>`;
  const mf = (id, txt) => `<a href="#/matte/${id}">${txt}</a>`;
  const ex = (id) => { const x = window.STK.exams.find(e => e.id === id); return x ? `<a href="${x.exam}" target="_blank" rel="noopener">eksamen ${x.year} oppg. ${x.problem}${x.parts ? ' ' + x.parts : ''}</a>${x.sol ? ` (<a href="${x.sol}" target="_blank" rel="noopener">løsning</a>)` : ''}` : id; };
  const exFull = (y, url, sol) => `<a href="${url}" target="_blank" rel="noopener">hele eksamen ${y}</a> (<a href="${sol}" target="_blank" rel="noopener">løsning</a>)`;
  const phases = [
    { name: 'Forberedelse før undervisningsstart', period: '14. des. 2026 – 17. jan. 2027', goal: 'Mål: betydelig faglig forsprang. Repeter forkunnskapene, og arbeid deg grundig gjennom modul 1–3 (grunnprinsipper, lineær regresjon, modellvalg) og starten på modul 4. Dette er fundamentet for alt annet, og det som oftest testes. Prioriter forståelse framfor tempo – juleukene er bevisst lettere.' },
    { name: 'Følge undervisningen aktivt', period: '18. jan. – 21. mars 2027', goal: 'Mål: dypere forståelse av hvert tema. Hver uke: forbered deg før forelesningen, følg med på det som er nytt i forhold til det du har lest, gjør etterarbeid og ukeoppgaver, og repeter en tidligere modul.' },
    { name: 'Konsolidering', period: '22. mars – 25. april 2027', goal: 'Mål: full oversikt og selvstendighet. Påskeuken brukes til å samle trådene fra første halvdel. Undervisningen fortsetter med trær, ensembler og nevrale nett, og du begynner å løse eksamensoppgaver på tvers av temaer.' },
    { name: 'Eksamenstrening', period: '26. april – 26. mai 2027', goal: 'Mål: svært godt forberedt. Fullstendige eksamenssimuleringer på 4 timer med formelarket som eneste hjelpemiddel, feilanalyse, trening i å skrive matematiske begrunnelser, og målrettet repetisjon av svake områder. Eksamen onsdag 26. mai kl. 15:00.' }
  ];
  const weeks = [];
  function W(id, start, phase, label, title, opt, tasks) {
    const s = new Date(start + 'T00:00:00'); const e = new Date(s); e.setDate(e.getDate() + 7);
    const lectures = (window.STK.meta.timetable || []).filter(l => { const d = new Date(l.date + 'T00:00:00'); return d >= s && d < e; });
    weeks.push(Object.assign({ id, start, phase, label, title, lectures, tasks: tasks.map((t, i) => ({ id: id + '-' + (i + 1), k: t[0], t: t[1], min: t[2], mods: t[3] || [] })) }, opt || {}));
  }

  /* ---------------- Fase 1 ---------------- */
  W('w51', '2026-12-14', 1, 'Uke 51', 'Oppstart og grunnprinsipper', {}, [
    ['Oppsett', `Last ned ESL (<a href="https://hastie.su.domains/ElemStatLearn/" target="_blank">gratis PDF</a>) og ISLR 2. utg. (<a href="https://www.statlearning.com/" target="_blank">statlearning.com</a>). Installer R og RStudio, og pakkene <code>ISLR2, leaps, glmnet, gam, tree, randomForest, xgboost, nnet</code>.`, 60],
    ['Les', `<a href="${U}v26/formelsamling-stk2100-2026.pdf" target="_blank">Formelarket 2026</a> fra start til slutt – merk det du ikke kjenner igjen.`, 30],
    ['Forstå', `Matematisk fundament: ${mf('matrisederivasjon', 'matrisederivasjon')}, ${mf('spor', 'spor og projeksjoner')}, ${mf('lineaertransf', 'lineære transformasjoner')} og ${mf('betinget', 'betinget forventning')}.`, 150],
    ['Les', `ESL kap. 1 og 2.1–2.4 (s. 1–22). Les deretter ${m('m01', 'intuisjon')} og ${m('m01', 'teori')}.`, 180, ['m01']],
    ['Regn', `Utled selv at $\\E(Y\\mid X)$ og Bayes-klassifikatoren er optimale (uten å se). Oppgave m01-1, m01-2, m01-3 i ${m('m01', 'oppgaver')}.`, 120, ['m01']],
    ['R', 'ISLR kap. 2, lab (2.3): grunnleggende R. Gjør ISLR 2.8 (College-data).', 90, ['m01']]
  ]);
  W('w52', '2026-12-21', 1, 'Uke 52', 'Høy dimensjon og bias–varians (juleuke, lett)', {}, [
    ['Les', 'ESL 2.5, 2.6 og 2.9 (s. 22–32, 37–39).', 90, ['m01']],
    ['Regn', `Oppgave m01-4, m01-5 og m01-6 i ${m('m01', 'oppgaver')}. Regn selv tabellen i eksempel 3 (forbannelsen ved høy dimensjon).`, 120, ['m01']],
    ['UiO-oppgave', `ESL 2.7 med <a href="${U}v26/undervisningsmateriell/losningsforslag/esl_ch2ex7_slides.pdf" target="_blank">løsningsfoliene</a>.`, 60, ['m01']],
    ['Test', `Kunnskapstest ${m('m01', 'quiz')}. Kryss av sjekklisten for modul 1.`, 20, ['m01']]
  ]);
  W('w53', '2026-12-28', 1, 'Uke 53', 'Lineær regresjon I (romjul, lett)', {}, [
    ['Repeter', 'STK1110: $t$-test, $F$-test, konfidensintervall i enkel regresjon. Les Matematisk fundament: ' + mf('normal', 'normalfordelingen') + ' og ' + mf('ml', 'maksimum likelihood') + '.', 60],
    ['Les', `ESL 3.1–3.2 (s. 43–52) og ${m('m02', 'teori')}.`, 150, ['m02']],
    ['Utled', `${mf('ols', 'OLS-utledningen')} skrevet ut for hånd fra blankt ark, inkl. $\\E\\hat\\beta$ og $\\Var\\hat\\beta$.`, 60, ['m02']],
    ['Regn', `Oppgave m02-1, m02-2 og m02-3 i ${m('m02', 'oppgaver')}.`, 90, ['m02']]
  ]);
  W('w01', '2027-01-04', 1, 'Uke 1', 'Lineær regresjon II og start på modellvalg', {}, [
    ['Les', 'ESL 3.3 (s. 57–61) og 7.1–7.4 (s. 219–230).', 150, ['m02', 'm03']],
    ['Forstå', `${m('m02', 'eksempler')}: tolkning av R-utskrift, dummyer og interaksjoner. Gauss–Markov og ${mf('wls', 'vektet minste kvadrat')}.`, 90, ['m02']],
    ['Regn', `Oppgave m02-4, m02-5, m02-6. ${ex('2023-3')} uten å se på løsningen.`, 150, ['m02']],
    ['R', 'ISLR 3.8, 3.9 (a–c, e–f) og ISLR-labben 3.6. Bruk <code>lm</code>, <code>summary</code>, <code>predict(..., interval="prediction")</code>.', 120, ['m02']],
    ['Test', `Kunnskapstest ${m('m02', 'quiz')}.`, 20, ['m02']]
  ]);
  W('w02', '2027-01-11', 1, 'Uke 2', 'Modellvalg og ridge – siste uke før forelesningene', {}, [
    ['Les', 'ESL 7.5–7.7, 7.10–7.11 (s. 230–235, 241–254).', 180, ['m03']],
    ['Utled', `${mf('biasvar', 'Bias–varians-dekomponeringen')} og ${mf('optimisme', 'optimisme/df')} for hånd.`, 60, ['m03']],
    ['Regn', `Oppgave m03-1 til m03-6 i ${m('m03', 'oppgaver')}.`, 180, ['m03']],
    ['Les', 'ESL 3.4.1 (ridge, s. 61–68) og ' + m('m04', 'intuisjon') + ' – som oppvarming til modul 4.', 60, ['m04']],
    ['Test', `Kunnskapstest ${m('m03', 'quiz')}. Kryss av sjekklistene for modul 2 og 3.`, 30, ['m03']],
    ['Planlegg', 'Sjekk semestersiden v27 for pensumliste, forelesningsplan og første beskjeder. Juster planen ved behov.', 15]
  ]);

  /* ---------------- Fase 2 ---------------- */
  const lect = (pre, know, after, exer, rep, quiz, mods, extra) => [
    ['Forbered', pre, 90, mods],
    ['Før forelesning', know, 20, mods],
    ['Etterarbeid', after, 120, mods],
    ['Regneoppgaver', exer, 180, mods],
    ['Repetisjon', rep, 45],
    ['Test', quiz, 20, mods]
  ].concat(extra || []);
  W('w03', '2027-01-18', 2, 'Uke 3', 'Forelesningsstart: introduksjon', { expected: 'Introduksjon, ESL kap. 1–2 (v26-foil STK2100-1).', watch: 'kursplan, obligfrister, hvilke ESL-seksjoner som er pensum i år, og faglærers syn på ISLR vs. ESL.' },
    lect('Skum ESL 2.1–2.6 på nytt; les foliene <a href="' + U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-1.pdf" target="_blank">STK2100-1</a>.', 'Du skal allerede kunne: regresjon vs. klassifikasjon, $k$-NN, Bayes-klassifikatoren, bias–varians.', 'Sammenlign forelesningsnotatene med ' + m('m01', 'oppsummering') + '. Noter alt som var nytt.', 'ISLR 2.1, 2.2. Eventuelle gruppeoppgaver for uke 3.', 'Repeter matrisederivasjon og OLS-utledningen.', 'Ta ' + m('m01', 'quiz') + ' på nytt – mål: 6/6.', ['m01']));
  W('w04', '2027-01-25', 2, 'Uke 4', 'Lineære modeller for regresjon', { expected: 'Lineære modeller, ESL 3.1–3.3 (v26-foil STK2100-2).', watch: 'tester og intervaller, Gauss–Markov, kvalitative kovariater, delmengdeseleksjon.' },
    lect('Les foliene <a href="' + U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-2.pdf" target="_blank">STK2100-2</a>. Repeter ' + m('m02', 'teori') + '.', 'Utled $\\hat\\beta$, $\\Var\\hat\\beta$ og forklar hattmatrisen.', 'Skriv en egen oppsummering av $t$- og $F$-test og forskjellen KI/PI.', 'ISLR 3.3, 3.4, 3.5, 3.6, 3.7 og ekstraoppgave 1–3 (<a href="' + U + 'v22/exer.pdf" target="_blank">exer.pdf</a>).', 'Repeter modul 1 via ' + m('m01', 'oppsummering') + '.', 'Ta ' + m('m02', 'quiz') + '.', ['m02']));
  W('w05', '2027-02-01', 2, 'Uke 5', 'Variabelseleksjon og modellvurdering', { expected: 'Slutten av kap. 3 og start på kap. 7 (v26-foil STK2100-3).', watch: 'optimisme, $C_p$, AIC/BIC-definisjonene faglærer bruker, CV og bootstrap. Oblig 1 kommer trolig snart.' },
    lect('Les foliene <a href="' + U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-3.pdf" target="_blank">STK2100-3</a>.', 'Forklar hvorfor treningsfeil er optimistisk; regn AIC og BIC fra log-likelihood.', 'Gå gjennom ' + m('m03', 'eksempler') + ' og sammenlign med forelesningen.', 'Ekstraoppgave 4 og 5 (trenger <a href="' + U + 'v26/undervisningsmateriell/losningsforslag/extra4.r" target="_blank">extra4.r</a>). ESL 3.2.', 'Repeter modul 2: R-utskriftstolkning (eksempel 2).', 'Ta ' + m('m03', 'quiz') + '.', ['m03', 'm02']));
  W('w06', '2027-02-08', 2, 'Uke 6', 'Kryssvalidering og bootstrap', { expected: 'Kap. 7 fortsetter: CV, bootstrap, 0.632.', watch: 'den gale og riktige måten å kryssvalidere på; 0.632-estimatoren.' },
    lect('Les ESL 7.10–7.11 på nytt.', 'Forklar $K$-fold CV i ord, og hva 0,632 er.', 'Lag en sammenligningstabell AIC vs. BIC vs. CV (fordeler/ulemper).', `${ex('2024-1')} og ${ex('2017-2')}.`, 'Repeter modul 1: forbannelsen ved høy dimensjon.', 'Ta ' + m('m03', 'quiz') + ' igjen.', ['m03'], [['Oblig', 'Start på oblig 1 straks den er publisert (i 2026 handlet den om lineær regresjon, seleksjon, CV, bootstrap, ridge og lasso; frist 5. mars).', 120, ['m02', 'm03', 'm04']]]));
  W('w07', '2027-02-15', 2, 'Uke 7', 'Regularisering: ridge, lasso, PCR', { expected: 'Lineære modeller del II, ESL 3.4–3.5.1 (v26-foil STK2100-4).', watch: 'standardisering, ridge via SVD og df, lasso-geometri, elastisk nett, PCR.' },
    lect('Les ESL 3.4–3.5.1 og foliene <a href="' + U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-4.pdf" target="_blank">STK2100-4</a>.', 'Utled ridge-estimatoren og forklar myk terskling.', 'Gå gjennom ' + m('m04', 'teori') + ' og ' + mf('pca', 'PCA-utledningen') + '.', `Oppgave m04-1 til m04-6. ESL 3.29. ${ex('2017-3')}.`, 'Repeter modul 3: AIC/BIC.', 'Ta ' + m('m04', 'quiz') + '.', ['m04'], [['Oblig', 'Arbeid med oblig 1.', 180, ['m02', 'm03', 'm04']]]));
  W('w08', '2027-02-22', 2, 'Uke 8', 'Klassifikasjon I: logistisk regresjon', { expected: 'Lineære metoder for klassifikasjon, ESL 4.1–4.2, 4.4 (v26-foil STK2100-5).', watch: 'tolkning av odds, IRLS, multinomisk regresjon, regularisert logistisk regresjon.' },
    lect('Les ESL 4.1, 4.2, 4.4 og ' + m('m05', 'intuisjon') + '.', 'Skriv modellen og log-likelihooden for logistisk regresjon.', 'Utled ' + mf('logistisk', 'score og Hessian') + '.', `ESL 4.1 (<a href="${U}v26/undervisningsmateriell/losningsforslag/esl_ch4_ex1_berit.pdf" target="_blank">løsning</a>), ISLR 4.13 (uten KNN), oppgave m05-1, m05-5. Ekstraoppgave PCR med CV.`, 'Repeter modul 4: det ortonormale tilfellet.', 'Ta ' + m('m05', 'quiz') + '.', ['m05'], [['Oblig', 'Fullfør og lever oblig 1 (sjekk frist).', 120, ['m02', 'm03', 'm04']]]));
  W('w09', '2027-03-01', 2, 'Uke 9', 'Klassifikasjon II: LDA, QDA, ROC', { expected: 'ESL 4.3, 4.4.5; ROC/AUC.', watch: 'LDA- og QDA-grensene, parametertelling, ROC-konstruksjon.' },
    lect('Les ESL 4.3 (unntatt 4.3.3) og 4.4.5.', 'Utled LDA-grensen.', 'Gå gjennom ' + mf('lda', 'beslutningsgrenser') + ' og ROC-eksemplet i ' + m('m05', 'eksempler') + '.', `ESL 4.2, ISLR 4.9 og 4.14 (a–f), oppgave m05-2, m05-3, m05-4, m05-6. ${ex('2025-2')}.`, 'Repeter modul 2: WLS-utledningen.', 'Ta ' + m('m05', 'quiz') + ' igjen.', ['m05']));
  W('w10', '2027-03-08', 2, 'Uke 10', 'Basisutvidelser og splines', { expected: 'ESL kap. 5 (v26-foil STK2100-6).', watch: 'trunkert potensbasis, naturlige splines, glattende splines og df, ikke-parametrisk logistisk regresjon.' },
    lect('Les ESL 5.1–5.2 og ' + m('m06', 'intuisjon') + '.', 'Tell df for kubiske og naturlige splines.', 'Les ESL 5.4 (to første avsnitt + 5.4.1), 5.5, 5.6 og ' + m('m06', 'teori') + '.', 'ESL 5.1, ISLR 7.1, oppgave m06-1 til m06-4.', 'Repeter modul 3: CV og df.', 'Ta ' + m('m06', 'quiz') + '.', ['m06']));
  W('w11', '2027-03-15', 2, 'Uke 11', 'Kjerneglatting og lokal regresjon', { expected: 'ESL 6.1–6.3 (v26-foil STK2100-7). Kan også starte på GAM.', watch: 'lokal lineær regresjon og randskjevhet, valg av båndbredde, lokal regresjon i $\\R^p$.' },
    lect('Les ESL 6.1–6.3 og ' + m('m07', 'intuisjon') + '.', 'Forklar NW-estimatoren og båndbredden.', 'Utled ' + mf('lokalregresjon', 'lokal regresjon på matriseform') + '.', `ESL 5.4, 5.7, ISLR 7.9, ekstraoppgave 7. ${ex('2026-3')} og ${ex('2019-3')}.`, 'Repeter modul 5: ROC/AUC.', 'Ta ' + m('m07', 'quiz') + '.', ['m07', 'm06']));

  /* ---------------- Fase 3 ---------------- */
  W('w12', '2027-03-22', 3, 'Uke 12', 'Påskeuke: konsolidering av første halvdel', {}, [
    ['Utledninger', `Skriv fra blankt ark: ${mf('ols', 'OLS')}, ${mf('wls', 'WLS')}, ${mf('ridge', 'ridge')}, ${mf('biasvar', 'bias–varians')}, ${mf('lda', 'LDA-grensen')}, ${mf('lokalregresjon', 'lokal regresjon')}. Sammenlign med fasit og noter feil.`, 240, ['m02', 'm03', 'm04', 'm05', 'm07']],
    ['Sammenlign', 'Lag din egen tabell over metodene så langt: modell, tuningparameter, hvordan den velges, bias/varians, tolkbarhet.', 90],
    ['Eksamen', `${ex('2022-1')} og ${ex('2022-2')} – tidsbegrenset (ca. 35 min per deloppgavesett).`, 150, ['m02', 'm03', 'm04']],
    ['Repetisjon', 'Gå gjennom ' + '<a href="#/repetisjon">repetisjonskøen</a>' + ' og ta alle moduler som har forfalt.', 90]
  ]);
  W('w13', '2027-03-29', 3, 'Uke 13', 'Additive modeller (kort uke)', { expected: 'ESL 9.1 (v26-foil STK2100-8, første del). Bare forelesning tirsdag (2. påskedag mandag).', watch: 'backfitting, sentrering, df for GAM, additiv logistisk regresjon.' }, [
    ['Forbered', 'Les ESL 9.1 og ' + m('m08', 'intuisjon') + '.', 90, ['m08']],
    ['Etterarbeid', 'Gå gjennom GAM-delen av ' + m('m08', 'teori') + ', og tolk spline-plottene i ' + m('m06', 'eksempler') + '.', 90, ['m08']],
    ['Eksamen', `${ex('2021-2')} og ${ex('2018-1')} (deloppgave a–d).`, 120, ['m08', 'm05']],
    ['Repetisjon', 'Repeter modul 4 (ridge, lasso, PCR).', 45]
  ]);
  W('w14', '2027-04-05', 3, 'Uke 14', 'Trær', { expected: 'ESL 9.2 (resten av STK2100-8).', watch: 'splitting, beskjæring, urenhetsmål, interaksjoner, ulemper ved trær. Oblig 2 kommer trolig (frist 23. april i 2026).' },
    lect('Les ESL 9.2 og ' + m('m08', 'teori') + ' (trær).', 'Regn en splitt for hånd (eksempel 1).', 'Gjør oppgave m08-3, m08-4, m08-5.', `ESL 9.6, ISLR 8.4, 8.8 (a–c, e). ${ex('2019-1')}.`, 'Repeter modul 6 (splines).', 'Ta ' + m('m08', 'quiz') + '.', ['m08'], [['Oblig', 'Start på oblig 2 (i 2026: trær, splines/GAM og klassifikasjon med LDA/QDA, xgboost og random forest).', 180, ['m08', 'm05', 'm09', 'm10']]]));
  W('w15', '2027-04-12', 3, 'Uke 15', 'Boosting', { expected: 'ESL 10.1–10.3, 10.9 (v26-foil STK2100-9).', watch: 'AdaBoost, forlengs trinnvis tilpasning, tredybde og interaksjoner, læringsrate.' },
    lect('Les ESL 10.1–10.3 og 10.9; ' + m('m10', 'intuisjon') + '.', 'Forklar forskjellen på bagging og boosting.', 'Gjør eksempel 1–2 i ' + m('m10', 'eksempler') + ' selv.', `Oppgave m10-1 til m10-5. ${ex('2017-1')}.`, 'Repeter modul 7.', 'Ta ' + m('m10', 'quiz') + '.', ['m10'], [['Oblig', 'Arbeid med oblig 2.', 180, ['m08', 'm05', 'm09', 'm10']]]));
  W('w16', '2027-04-19', 3, 'Uke 16', 'Bagging og random forests', { expected: 'ESL 15.1–15.3 (v26-foil STK2100-10).', watch: 'dekorrelering, valg av $m$, OOB, støyvariabler.' },
    lect('Les ESL 8.7 og 15.1–15.3; ' + m('m09', 'intuisjon') + '.', 'Utled $\\Var(\\bar T)$ for korrelerte trær.', 'Utled ' + mf('bagging', 'bagging-ulikheten') + '.', `Modifisert ekstraoppgave 10. ${ex('2024-2')}.`, 'Repeter modul 5 (LDA/QDA).', 'Ta ' + m('m09', 'quiz') + '.', ['m09'], [['Oblig', 'Fullfør og lever oblig 2 (sjekk frist).', 180, ['m08', 'm05', 'm09', 'm10']]]));

  /* ---------------- Fase 4 ---------------- */
  W('w17', '2027-04-26', 4, 'Uke 17', 'Nevrale nett + første eksamenssimulering', { expected: 'ESL kap. 11 (v26-foil STK2100-11).', watch: 'tilbakepropagering, weight decay, startverdier, valg av antall noder.' }, [
    ['Forbered', 'Les ESL 11.1, 11.3–11.5 og ' + m('m11', 'intuisjon') + '.', 120, ['m11']],
    ['Etterarbeid', 'Les ESL 11.6–11.8, 11.10. Gjør eksempel 2 (gradient) i ' + m('m11', 'eksempler') + ' for hånd.', 120, ['m11']],
    ['Regn', 'Oppgave m11-1 til m11-6; ekstraoppgave 12 og 13 i R.', 150, ['m11']],
    ['Simulering', `${exFull(2023, U + 'v25/eksamensoppgaver/stk2100_2023_1_eng.pdf', U + 'v25/eksamensoppgaver/stk2100_2023_1_eng_sol.pdf')}: 4 timer, bare kalkulator og formelark. Ingen pauser med notater.`, 240, ['m02', 'm03', 'm05', 'm06', 'm08', 'm11']],
    ['Feilanalyse', 'Rett med løsningsforslaget. For hver deloppgave: full/delvis/ingen uttelling og <i>hvorfor</i>. Før svake moduler inn som «vanskelig».', 90]
  ]);
  W('w18', '2027-05-03', 4, 'Uke 18', 'Klustring + eksamen 2024', { expected: 'ESL 14.1, 14.3 (v26-foil STK2100-12).', watch: 'K-means, hierarkisk klustring, valg av $K$.' }, [
    ['Forbered', 'Les ESL 14.1, 14.3 (unntatt 14.3.9) og ' + m('m12', 'intuisjon') + '.', 120, ['m12']],
    ['Regn', `Oppgave m12-1 til m12-6. ${ex('2019-2')} og ${ex('2020-1de')}.`, 180, ['m12']],
    ['Simulering', `${exFull(2024, U + 'v25/eksamensoppgaver/stk2100_2024.pdf', U + 'v24/eksamen/solution_stk2100_2024.pdf')}: 4 timer.`, 240, ['m01', 'm03', 'm05', 'm08', 'm09', 'm12']],
    ['Feilanalyse', 'Rett og analyser. Skriv om de svakeste svarene til fullverdige begrunnelser.', 90],
    ['Formelark', `Gå gjennom <a href="${U}v26/formelsamling-stk2100-2026.pdf" target="_blank">formelarket</a> punkt for punkt: kan du forklare og bruke hver formel?`, 60]
  ]);
  W('w19', '2027-05-10', 4, 'Uke 19', 'Eksamen 2025 + målrettet repetisjon', { expected: 'Siste ordinære forelesninger; oppsummering.', watch: 'alt faglærer sier om eksamen, pensum og formelark for 2027.' }, [
    ['Simulering', `${exFull(2025, U + 'v26/eksamensoppgaver/stk2100-2025.pdf', U + 'v26/eksamensoppgaver/stk2100-2025-losning.pdf')}: 4 timer.`, 240, ['m02', 'm03', 'm05', 'm06', 'm08']],
    ['Feilanalyse', 'Rett og analyser. Sammenlign med feilene fra 2023 og 2024 – hva går igjen?', 90],
    ['Utledninger', 'Alle «Må kunne utlede» i <a href="#/matte">Matematisk fundament</a>, skrevet fra blankt ark på tid (10 min per utledning).', 180],
    ['Svake områder', 'To økter på modulene merket «vanskelig» i <a href="#/repetisjon">Repetisjon</a>: les oppsummering, løs nivå 3-oppgavene.', 180],
    ['Begrunnelser', 'Øv på å skrive korte, fullstendige forklaringer: velg fem «forklar»-spørsmål fra eksamensbanken og skriv svar på maks 6–8 linjer hver.', 60]
  ]);
  W('w20', '2027-05-17', 4, 'Uke 20', 'Generalprøve: eksamen 2026', { expected: 'Siste forelesning tirsdag 18. mai og siste gruppetime fredag 21. mai.', watch: 'eventuelle orakeltimer og eksamensinformasjon på semestersiden.' }, [
    ['Simulering', `${exFull(2026, U + 'v26/eksamensoppgaver/stk2100-2026.pdf', U + 'v26/eksamensoppgaver/stk2100-2026-losning.pdf')}: full generalprøve kl. 15–19 som på eksamensdagen.`, 240, ['m02', 'm03', 'm04', 'm05', 'm06', 'm07', 'm08', 'm10']],
    ['Feilanalyse', 'Rett og analyser grundig.', 90],
    ['Eldre eksamener', `Tidsbegrensede deloppgaver: ${ex('2022-3')}, ${ex('2021-1')} og ${ex('2017-1')}.`, 180],
    ['Repetisjon', 'Ta kunnskapstesten i alle 12 moduler. Repeter de med under 4/5 eller 5/6.', 120]
  ]);
  W('w21', '2027-05-24', 4, 'Uke 21', 'Eksamensuke – onsdag 26. mai kl. 15:00', {}, [
    ['Mandag', 'Lett repetisjon: oppsummeringssidene for modul 1–6 og formelarket. Ingen nye oppgaver.', 120],
    ['Tirsdag', 'Oppsummeringssidene for modul 7–12 og dine egne feilnotater fra simuleringene. Sjekk eksamensrom i Studentweb og at kalkulatoren er godkjent.', 120],
    ['Onsdag', 'Eksamen kl. 15:00–19:00, Silurveien 2. Møt 30 min før. Les hele settet først, fordel tiden etter antall deloppgaver (alle teller likt), og begrunn alltid svarene.', 0]
  ]);

  window.STK.plan = { phases, weeks };
})();
