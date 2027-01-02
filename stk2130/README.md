# STK2130 læringsplattform

Uavhengig, statisk nettside for STK2130 (UiO). Ingen byggesteg.

## Kjør lokalt
Åpne `index.html`, eller kjør `python3 -m http.server` i mappen.

## Struktur
- `js/innhold/kap*.js` grunntekst, `dyp*.js` grundig gjennomgang med øvinger, `quiz.js` kunnskapstester, `nyetall.js` generatorer, `plan.js` ukeplan og eksamensdato, `oppgaver.js`, `formler.js`
- `js/moduler.js` setter tekst og øvinger sammen til nummererte avsnitt
- `js/eksamensmaler.js` eksamensoppgaver med tilfeldige tall
- `js/lab.js`, `js/graf.js` simuleringer og diagrammer
- `js/matte.js` matematikkmotor
- `js/app.js`, `js/eksamen.js`, `js/markup.js` sider og visning

Fremdrift lagres i nettleserens localStorage.

## Forklaringer og utregninger
- `js/innhold/forklar1.js` og `forklar2.js`: to forklaringer per fagavsnitt (før og etter det formelle stoffet).
- `js/innhold/utregning.js`: utregning steg for steg til øvingene i teksten.
- `js/innhold/nyetall.js` og `nyetall2.js`: oppgavetyper knyttet til avsnitt, sammen med `nyetall3.js`. `fastSett(nr)` gir det faste oppgavesettet til et avsnitt (1472 oppgaver i alt). Nye typer legges sist, så lagrede oppgaver beholder nummeret.
- `js/oppgavekort.js`: oppgave i nedtrekk med hint, steg, ny variant, merking og notat.
- `js/hjelp.js`: panel for «Spør Claude» (krever at siden vises på claude.ai) og egne kommentarer, som lagres i nettleseren.

## Gjennomregnede eksempler
- `js/innhold/eksempler.js`: to eksempler til hvert fagavsnitt, i tillegg til dem i teksten. Formatet står øverst i filen. Tallene kontrollregnes i `test/eksempelsjekk.js`.

## Oppgavebank og quiz
- `js/innhold/varierte.js`: to varierte oppgaver per fagavsnitt, samme format. De vises i banken og i fanen «Oppgavesett».
- `js/innhold/quizavsnitt.js`: testspørsmål per fagavsnitt, og `SEKTEMA` som kobler de andre quizspørsmålene til avsnitt.
- `js/innhold/vanskelige.js`: ti vanskelige oppgaver per modul i seks typer. Formatet står øverst i filen, og fasitene kontrollregnes i `test/vanskeligsjekk.js`. Filteret for oppgavetype ligger i `TYPE` i `js/bank.js`.
- `js/bank.js`: oppgavebanken og oppgavefanen i modulene (åpne oppgaver, filterknapper, avkryssing av steg), quizen og eksamensquizen.
- `js/innhold/quiz2.js`: 112 vanskelige spørsmål og 84 eksamensspørsmål. Nye spørsmål legges sist i listen, siden plassen er id-en.
- `js/innhold/quiztema.js`: tema for hvert quizspørsmål, brukt av knappen «3 nye spørsmål om det samme». Nytt spørsmål sist i en liste krever ny bokstav sist i samme felt. `QNY` lager nye tall når temaet er brukt opp.
- `js/innhold/quizhint.js`: ett hint per quizspørsmål, i samme rekkefølge som `quiztema.js`. Et nytt spørsmål trenger også en linje her.
- `js/innhold/quiz3.js`: flere skrevne spørsmål (`QUIZ3`) og spørsmål med tall fra maler (`QMAL`, faste utgaver fra `QFAST`).
- `js/innhold/nyetall3.js`: tredje pulje oppgavetyper. Eksamensoppgavene i banken lages av `js/eksamensmaler.js`.
