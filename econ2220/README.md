# ECON2220 – personlig studieplattform

Statisk studieside for ECON2220 Mikroøkonomi 2 (UiO, vår 2027). Ingen byggesteg, ingen server og ingen avhengigheter å installere: åpne `index.html`, eller kjør `python3 -m http.server` i mappen.

KaTeX og Plotly ligger lokalt i `vendor/`, så formler og figurer virker uten nett.

## Innhold

- 12 moduler som følger forelesningsrekkefølgen (Varian & Melitz + GL-notatet), hver med oversikt, intuisjon, grundig gjennomgang, matematisk fundament, eksempler, interaktive modeller, sammenhenger, oppgaver, oppsummering og kunnskapstest med begrunnelser
- Studieplan uke for uke fram til eksamen 18. mai 2027
- Oppgaver: seminarbaserte oppgaver med løsningsforslag og oppgavemaler som lager nye tall hver gang, med hint, steg og økonomisk tolkning
- Trening: drill med valgfritt antall oppgaver, modul og nivå, og prøver på tid
- Tidligere eksamener med lenker til UiO, temaoversikt og uoffisielle løsningsskisser
- Repetisjon med økende intervaller, progresjon, begreper og formler, notater

## Struktur

```
index.html              skall og scriptrekkefølge
css/style.css           all stil (lyst/mørkt tema, mobil)
js/app.js               ruting (#dashboard, #m01 …), lagring, alle sider, chat
js/problems*.js         oppgavemaler (gen, q, ans/opts/expect, hint, steps, interp)
js/labs.js              interaktive modeller (Plotly)
js/figs.js              figurer (SVG) i teksten
js/exfigs.js            figurer i løsningsforslagene, regnet ut fra tallene i hver oppgave
data/figplace.js        hvor figurene står i modulene
data/modules/m01–m12.js modulinnhold
data/ext/m01–m12.js     fordypning per modul: lang gjennomgang, eksempler, vanlige feil, ekstra quiz og oppgaver
data/math.js            matematisk fundament og øvingsoppgaver
data/plan.js            eksamensdato, forelesninger og ukeplan (id-er på avkrysninger må ikke endres)
data/exams.js           eksamensbank, eksamenstips og kilder
data/reference.js       formelsamling og begreper
vendor/                 KaTeX og Plotly
```

## Lagring

Fremdriften lagres i `localStorage` i nettleseren. Når siden kjører som artefakt på claude.ai, lagres den også på Claude-kontoen og «Chat med Claude» svarer direkte. På GitHub Pages kopierer chatten spørsmålet og åpner claude.ai.

## Kilder

Innholdet bygger på emnesidene til ECON2220 og Canvas-materiale fra V25 og V26 (seminaroppgaver, oblig, GL-notatet, notater og forelesningsplan), omskrevet med egne ord. Originalfilene fra Canvas er ikke lagt ut her.
