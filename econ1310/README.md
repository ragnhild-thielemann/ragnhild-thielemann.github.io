# ECON1310 – personlig studieplattform

Statisk nettside for ECON1310 Makroøkonomi 1 (UiO, vår 2027). Den trenger ingen byggesteg, ingen server og ingen avhengigheter å installere.

## Kom i gang

```bash
# fra prosjektmappen
python3 -m http.server 8000
# åpne http://localhost:8000
```

Du kan også åpne `index.html` direkte i nettleseren. I VS Code fungerer utvidelsen *Live Server* godt.

KaTeX ligger lokalt i `vendor/katex`, så ligningene virker også uten nett. Bare tekstfonten (Inter) hentes fra Google Fonts.

## Struktur

```
index.html          skall: toppmeny, scriptrekkefølge
css/style.css       all stil (mørkt tema, mobiltilpasset)
js/app.js           ruting (#dashboard, #plan, #m5 …), lagring, alle sider
js/widgets.js       interaktive figurer: line, keynes, isrrpk
js/drill.js         treningsgeneratorer: nye regneoppgaver med nye tall per modul
data/forstaelse.js  forståelsesbank (flervalg) per modul – legg nye spørsmål til på slutten
data/uq/m0–m14.js   utvidelser av forståelsesbanken (minst 100 per modul, 1513 totalt)
vendor/katex/       KaTeX lagt inn lokalt (virker uten nett og uten CDN)
data/plan.js        studieplan uke for uke (id-er på avkrysninger må ikke endres)
data/pensum.js      pensummatrise: ressurs, kilde, modul, kildestatus
data/m0_m5.js       modul M0 og M5 (fullt innhold)
data/m8.js          modul M8 (fullt innhold)
data/others.js      M1–M4, M6, M7, M9–M14 (rammeverk) + MODULE_ORDER
data/models.js      «Modeller og matematisk fundament» + sentrale skiller
data/exams.js       eksamensbank (metadata og analyse, ikke originaltekst)
```

## Bygge ut en modul

En modul er et objekt i `window.MODULES`. Feltene som vises når de finnes:

| Felt | Innhold |
|---|---|
| `intro`, `math`, `graph`, `derivations`, `examRel`, `summary` | HTML med LaTeX (`$…$`, `$$…$$`) i `String.raw\`…\`` |
| `goals` | liste med læringsmål |
| `concepts` | `[["Begrep", "Forklaring"], …]` |
| `examples` | `{ level, title, q, a }` |
| `tasks` | `{ id, level: 1–3, src: "gen" \| "uio", q, a }` (id må være unik og stabil) |
| `quiz` | `{ type, q, opts: [...], c: indeksForRiktig, why }` |
| `status` | `"full"` eller `"skisse"` |

Figurer settes inn med `<div class="widget" data-widget="keynes"></div>` (eller `line`, `isrrpk`).

**Fallgruve:** Skriv `0 < c_1` med mellomrom etter `<` i LaTeX. `<c_1` eller `<a` blir tolket som en HTML-tagg og «spiser» resten av formelen. Unngå også `${` inne i `String.raw`-maler.

## Trening (oppgavegenerator)

`js/drill.js` har generatorer per modul. Hver generator er en funksjon som returnerer
`{ title, q, fields: [{ label, ans, tol? }], sol }`. Legg til en ny ved å skrive en funksjon i riktig modulliste.
Toleransen er som standard maks(0,011, 1 % av svaret). Begrepsspørsmål lages automatisk fra modulens `concepts`.
25 riktige treningssvar i en modul teller fullt i progresjonen (`DRILL_GOAL` i app.js).

## Lagring

Fremdriften lagres alltid i `localStorage` (nøkkel `econ1310-v1`). Når siden kjører som artefakt på claude.ai, synkroniseres den også til Claude-kontoen (db-dokumentet `data/users/<id>/progress`), slik at den følger deg mellom enheter. Lokalt (VS Code) brukes bare nettleseren. Bruk **Progresjon → Sikkerhetskopi** for å kopiere den ut. Du kan gjerne lagre den i repoet (for eksempel `backup/progresjon.json`).

## Kilder og opphavsrett

Forklaringene, eksemplene og oppgavene merket «Generert» er skrevet for plattformen. UiO-oppgaver og eksamener er bare referert. Originaltekstene ligger i Canvas og i UiOs eksamensarkiv. Ikke legg inn kopier av læreboken eller annet opphavsrettsbeskyttet materiale i repoet.

## Neste steg

- [ ] Oppdater `data/plan.js` når timeplanen for 2027 publiseres
- [ ] Bygg ut M6 og M7 (lønns- og priskurve, Phillips-kurven) til fullt innhold
- [ ] Bygg ut M2, M4 og M10–M12
- [ ] Analyser utsatte eksamener og legg dem i `data/exams.js`
- [ ] Legg inn verksted 1–4 og oblig når de er lastet ned
