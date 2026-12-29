# Studielogg

Personlig studieside for fagene mine ved UiO, inspirert av [katchimed.no](https://katchimed.no/).
Publiseres med GitHub Pages på https://ragnhild-thielemann.github.io

## Sider
- `index.html`: forside med punktsky som formes til en figur fra hvert fag (WebGL), fagfliser, eksamener på tidsakse, dagens spørsmål, øvingssider, prosjekter og endringslogg
- `studier.html`: oversikt over fagene
- `timeplan.html`: timeplan for våren 2027 (ECON2220, ECON1310, STK2100, exphil gruppe 218) med valg av seminargrupper, kollisjoner og .ics-eksport. Data hentet fra TP 19.12.2026.
- `prosjekter.html`: oversikt over prosjektene
- `kraftanalyse.html`: kort omtale av semesterprosjektet i ECON3170 (kode i repoet `Termpaper_ECON3170_2026`)
- `kraftinnsikt/`: strømpriser, Norgespris-kalkulator og kraftflyt. Dagens priser hentes fra hvakosterstrommen.no i nettleseren til den besøkende. Datafilene lages med `python -m kraftinnsikt nettside`. Arbeidsflyten `kraftinnsikt.yml` oppdaterer pris, kraftflyt og magasinfylling hver torsdag når hemmeligheten `ENTSOE_API_KEY` er lagt inn.
- `stortinget/`: hvordan Stortinget stemte over statsbudsjettet for 2027 (kopi av nettsiden i det private repoet `stortinget-budsjett`), og `stortinget/analyse.html` med analysen av taler og stemmer
- `mat1125.html`: MAT1125 Videregående lineær algebra (pensumkart, quiz, eksamensquiz, oppgaver, eksamenssett, teoremer med bevis, spill)
- `stk2100/`: STK2100 studieplattform (moduler, studieplan, eksamensbank, matematisk fundament, repetisjon, notater). Se `stk2100/README.md`. PDF-er til den innebygde leseren lastes ned lokalt til `stk2100/kilder/`, som ikke publiseres.
- `econ1310/`: ECON1310 Makroøkonomi 1 – egen studieplattform (studieplan, moduler, IS–RR–PK-simulator, begreper, notater, trening og eksamensbank). Se `econ1310/README.md`.
- `econ2220/`: ECON2220 Mikroøkonomi 2 – studieplattform (12 moduler, studieplan, interaktive modeller, oppgavegenerator, drill, eksamensbank, repetisjon). Se `econ2220/README.md`.
- `stk2130/`: STK2130 Modellering av stokastiske prosesser – studieplattform (14 moduler, studieplan, oppgavebank, quiz, eksamensquiz, simuleringer, eksamenstrening, formelsamling). Se `stk2130/README.md`.

## Utseende
- `assets/site.css`: felles drakt (toppmeny, søk, mørkt sidehode, bunn). Undersidene laster `style.css` først.
- `assets/site.js`: meny, søk (Ctrl K), eksamensdatoer (`EKSAMENER`) og «Fortsett der du slapp». Nye sider og moduler legges til i listen `sider`.

## Progresjon
Alt lagres i `localStorage` i nettleseren til den som bruker siden. Ingen data sendes noe sted, og hver besøkende har sin egen progresjon.

## Legge til et nytt fag
Lag en ny mappe for faget (som `stk2100/` eller `econ1310/`), og legg til faget i `studier.html` og `index.html`, i menyen på hver side og i `assets/site.js`.
