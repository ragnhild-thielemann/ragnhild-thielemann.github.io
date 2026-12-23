/* Slår sammen modul 3 (modellvurdering og modellvalg) og den tidligere modul 4 (ridge, lasso, PCA/PCR)
   til én modul 3, «Modellvalg og regularisering». Kildefilene m03.js og m04.js er beholdt urørt som
   del A og del B; sammenslåingen skjer her, når siden lastes. Kjøres etter alle datafiler og før app.js.
   Modulene får deretter nye nummer (gamle 5–12 blir 4–11); id-ene (m05 …) er uendret, så lagret fremgang følger med. */
(function () {
  const S = window.STK; const R = String.raw;
  const A = S.modules.find(m => m.id === 'm03'), B = S.modules.find(m => m.id === 'm04');
  if (!A || !B || A.__merged) return;
  const part = (label, html) => `<h2 class="part-head">${label}</h2>` + (html || '');
  const PA = 'Del A: Modellvurdering og modellvalg', PB = 'Del B: Regularisering – ridge, lasso, PCA og PCR';

  // Kunnskapstest: rekkefølgen [m03, m03 ekstra, m04, m04 ekstra] må ligge fast, fordi lagrede svar refererer til posisjon.
  const QM = S.quizMore || {};
  const qa = A.quiz.concat(QM.m03 || []); S.m34QuizOffset = qa.length;
  A.quiz = qa.concat(B.quiz, QM.m04 || []); A.__qm = 1; delete QM.m03; delete QM.m04;
  S.m34CheckOffset = A.checklist.length;

  Object.assign(A, {
    title: 'Modellvalg og regularisering', short: 'Modellvalg, ridge, lasso, PCR',
    eslShort: 'ESL 7.1–7.7, 7.10–7.11 · 3.4 (unntatt 3.4.4), 3.5.1',
    deps: ['m01', 'm02'],
    esl: `<b>Del A:</b> ${A.esl}<br><b>Del B:</b> ${B.esl}`,
    islr: `<b>Del A:</b> ${A.islr}<br><b>Del B:</b> ${B.islr}`,
    lectures: A.lectures.concat(B.lectures),
    intro: R`<p>Modulen har to deler som hører tett sammen. <b>Del A</b> handler om hvordan vi måler hvor god en modell er, og hvordan vi velger mellom modeller: optimisme, $C_p$, AIC, BIC, kryssvalidering og bootstrap. <b>Del B</b> handler om regularisering – ridge, lasso og prinsipalkomponentregresjon – der «modellvalget» er å velge en straffeparameter $\lambda$ eller et antall komponenter $M$, nettopp med verktøyene fra del A.</p>` + `<h3>${PA}</h3>` + A.intro + `<h3>${PB}</h3>` + B.intro,
    goals: A.goals.concat(B.goals), prereq: A.prereq.concat(B.prereq.filter(x => !A.prereq.includes(x))),
    intuition: part(PA, A.intuition) + part(PB, B.intuition),
    theory: part(PA, A.theory) + part(PB, B.theory),
    examples: part(PA, A.examples) + part(PB, B.examples),
    connections: part(PA, A.connections) + part(PB, B.connections),
    summary: part(PA, A.summary) + part(PB, B.summary),
    exercises: A.exercises.concat(B.exercises),
    bookExercises: A.bookExercises.concat(B.bookExercises),
    examRefs: A.examRefs.concat(B.examRefs.filter(x => !A.examRefs.includes(x))),
    checklist: A.checklist.concat(B.checklist),
    __merged: 1
  });

  // Grundig gjennomgang: modul 4s avsnitt får nøklene m4-0 … m4-7 og flettes inn i del B.
  const DA = S.deep && S.deep.m03, DB = S.deep && S.deep.m04;
  if (DA && DB) {
    DB.sections.forEach((x, i) => { x.key = 'm4-' + i; });
    const all = {}; DA.sections.concat(DB.sections).forEach(x => { all[x.key] = x; });
    const order = ['0', '1', 'hva-estimeres', '2', '3', '4', 'kfold', '6', '5',
      'rl-oversikt', 'm4-0', 'm4-3', 'ridge-regnet', 'm4-1', 'm4-2', 'ridge-df', 'ridge-velg',
      'lasso-ortogonal', 'm4-4', 'lasso-cd', 'lasso-sti',
      'pcr-utledning', 'm4-5', 'pcr-regnet', 'pcr-velg',
      'lambda-cv', 'm4-6', 'glmnet', 'sammenligning', 'm4-7', 'eksamen-rl', '7'];
    const seen = new Set(); const secs = [];
    order.forEach(k => { if (all[k]) { secs.push(all[k]); seen.add(k); } });
    DA.sections.concat(DB.sections).forEach(x => { if (!seen.has(x.key)) secs.push(x); });
    const startB = secs.findIndex(x => x.key === 'rl-oversikt');
    secs.forEach((x, i) => { x.part = i < startB ? 'A' : 'B'; });
    DA.sections = secs;
    DA.intro = R`Del A bygger opp modellvalg i små steg: optimisme, $C_p$/AIC/BIC, kryssvalidering og bootstrap, med et lite datasett der du kan regne alt for hånd. Del B viser ridge, lasso og PCR: utledningene (SVD, subderivert, egenvektorer), full utregning på fem observasjoner, effektive frihetsgrader og valg av $\lambda$ eller $M$ med LOOCV, GCV, $C_p$ og 10-fold kryssvalidering.`;
    delete S.deep.m04;
  }

  S.modules.splice(S.modules.indexOf(B), 1);
  S.modules.forEach((m, i) => { m.num = i + 1; });
  (S.bank || []).forEach(e => { if (e.mod === 'm04') e.mod = 'm03'; });
})();
