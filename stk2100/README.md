# STK2100 – personlig studieplattform, vår 2027

Interaktiv studieplattform for STK2100 (Maskinlæring og statistiske metoder for prediksjon og klassifikasjon, UiO). Ren HTML/CSS/JavaScript – ingen byggesteg og ingen avhengigheter utover KaTeX, som ligger i `vendor/`.

## Kjøre lokalt

Åpne `index.html` direkte i nettleseren, eller start en enkel server i mappen:

```bash
python3 -m http.server 8000   # gå til http://localhost:8000
```

## Publisere med GitHub Pages

1. Push mappen til et GitHub-repo.
2. Settings → Pages → «Deploy from a branch» → velg `main` og mappen `/ (root)` (eller mappen plattformen ligger i).
3. Etter 1–2 minutter ligger siden på `https://<brukernavn>.github.io/<repo>/`. Hver push oppdaterer siden automatisk.

`.nojekyll` gjør at GitHub serverer filene uendret.

## Struktur

```
index.html            skall og navigasjon
css/style.css         design (lys/mørk modus, responsivt)
js/app.js             ruting, rendering, localStorage, repetisjonslogikk, quiz
data/meta.js          emneinfo, TP-timeplan v27, kildekartlegging, eksamensanalyse
data/modules/mNN.js   de 12 modulene (teori, utledninger, eksempler, oppgaver, quiz, sjekkliste)
data/math.js          seksjonen «Matematisk fundament»
data/mathex.js        28 øvingsoppgaver i matematisk fundament
data/deep/mNN.js      «Grundig gjennomgang» for modul 1–4
data/exams.js         eksamensbank 2017–2026 med lenker til UiO
data/plan.js          ukeplan 14.12.2026–26.05.2027
data/sources.js       forelesninger, ESL-lesepensum, dokumenter (for PDF-leseren)
last-ned-kilder.*     nedlastingsskript for PDF-ene til kilder/
vendor/katex/         KaTeX 0.16 (offline matematikk)
```

Innholdet skrives med `String.raw` slik at LaTeX kan skrives med enkle backslasher. Bruk `\lt` og `\gt` i stedet for `<` og `>` inne i matematikk (ellers tolkes de som HTML).

## Forelesningsfoiler, bøker og eksamener i plattformen

Siden «Forelesninger og bøker» har en innebygd PDF-leser. PDF-ene er UiOs og forfatternes materiale og ligger derfor ikke i repoet. Last dem ned én gang:

```bash
bash last-ned-kilder.sh                                        # Mac/Linux
powershell -ExecutionPolicy Bypass -File .\last-ned-kilder.ps1  # Windows
```

Skriptene henter 50 PDF-er fra UiO (foiler 2026, formelark, obliger, eksamener 2017–2026 med løsninger, utvalgte løsningsforslag) og ESL/ISLR fra forfatternes offisielle lenker til `kilder/`. Mappen står i `.gitignore`. Kalibrer sidetallsforskyvningen for bøkene under «Oppsett» i plattformen, slik at «Les i ESL» åpner riktig side.

## Notater og stjerner

- Knappen «Notater» nederst til høyre åpner et notatfelt for siden du står på (lagres automatisk).
- Hver oppgave og eksamensoppgave har feltet «Mine notater».
- ☆ stjernemerker sider, moduler, oppgaver, eksamensoppgaver, forelesninger, ESL-seksjoner, utledninger, ukeplaner og avsnitt.
- Alt samles på «Notater og stjerner», med søk og nedlasting som Markdown.

## Spør Claude

Marker tekst hvor som helst (eller trykk «Forklar mer» / «Spør Claude» ved avsnitt, oppgaver og eksamensoppgaver) for å få en mer utfyllende forklaring eller chatte om innholdet. Dette bruker Claude-funksjonen i claude.ai-artefaktet (`js/claude.js`, capability `sample`). Lokalt og på GitHub Pages finnes ikke den. Der kan du enten legge inn en egen API-nøkkel fra console.anthropic.com (lagres bare i nettleseren, sendes bare til api.anthropic.com, faktureres på API-kontoen), eller kopiere spørsmålet med kontekst til claude.ai. Knappen «Chat med Claude» øverst åpner en samtale om siden du står på. Svar kan lagres i notatene.

## Fremdrift

All fremdrift (status, avkrysninger, quizresultater, notater) lagres i nettleserens `localStorage` under nøkkelen `stk2100.v27.state`. Den følger nettleser + nettadresse. Bruk «Progresjon → Last ned sikkerhetskopi» før du bytter maskin/nettleser eller flytter siden til ny adresse, og «Gjenopprett fra fil» etterpå.

## Kilder

UiOs semestersider (v24–v27), TP-timeplanen v27, eksamensarkivet og ESLs offisielle innholdsfortegnelse. Pensum for v27 var ikke publisert per 12.12.2026; modulene følger forelesningsfoliene fra 2026. Se siden «Kilder og kartlegging».
