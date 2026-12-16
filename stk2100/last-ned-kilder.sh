#!/usr/bin/env bash
# Laster ned STK2100-materiale fra UiO og lærebøkene (fritt tilgjengelige) til mappen kilder/.
# Kjør fra prosjektmappen:  bash last-ned-kilder.sh
# kilder/ er i .gitignore og blir IKKE lagt på GitHub.
set -u
BASE="https://www.uio.no/studier/emner/matnat/math/STK2100/"
cd "$(dirname "$0")"
ok=0; fail=0
while IFS= read -r f; do
  [ -z "$f" ] && continue
  out="kilder/$f"
  if [ -s "$out" ]; then echo "finnes: $out"; ok=$((ok+1)); continue; fi
  mkdir -p "$(dirname "$out")"
  if curl -fsSL --retry 2 -o "$out" "$BASE$f"; then echo "lastet ned: $out"; ok=$((ok+1)); else echo "FEIL: $f"; rm -f "$out"; fail=$((fail+1)); fi
done <<'LIST'
oppgaver/STK2100_2017_eng.pdf
oppgaver/STK2100_2017_fasit.pdf
oppgaver/STK2100_2018_eng.pdf
oppgaver/STK2100_2018_fasit.pdf
oppgaver/STK2100_2019.pdf
oppgaver/STK2100_2019_fasit.pdf
oppgaver/STK2100_2020.pdf
oppgaver/STK2100_2020_fasit.pdf
oppgaver/STK2100_2021_eng.pdf
oppgaver/STK2100_2021_fasit.pdf
oppgaver/STK2100_2022_eng.pdf
oppgaver/STK2100_2022_sol.pdf
v22/exer.pdf
v24/eksamen/solution_stk2100_2024.pdf
v25/eksamensoppgaver/stk2100_2023_1_eng.pdf
v25/eksamensoppgaver/stk2100_2023_1_eng_sol.pdf
v25/eksamensoppgaver/stk2100_2024.pdf
v25/formelsamling-stk2100-2025.pdf
v26/eksamensoppgaver/stk2100-2025-losning.pdf
v26/eksamensoppgaver/stk2100-2025.pdf
v26/eksamensoppgaver/stk2100-2026-losning.pdf
v26/eksamensoppgaver/stk2100-2026.pdf
v26/formelsamling-stk2100-2026.pdf
v26/oblig/oblig_1_2026.pdf
v26/oblig/oblig_2_2026.pdf
v26/undervisningsmateriell/losningsforslag/esl_5_4_vera.pdf
v26/undervisningsmateriell/losningsforslag/esl_5_7_vera.pdf
v26/undervisningsmateriell/losningsforslag/esl_ch2ex7_slides.pdf
v26/undervisningsmateriell/losningsforslag/esl_ch3ex29_berit.pdf
v26/undervisningsmateriell/losningsforslag/esl_ch3ex29_vera.pdf
v26/undervisningsmateriell/losningsforslag/esl_ch4_ex1_berit.pdf
v26/undervisningsmateriell/losningsforslag/extra_2d.pdf
v26/undervisningsmateriell/losningsforslag/extra_6_vera.pdf
v26/undervisningsmateriell/losningsforslag/islr-8.4.pdf
v26/undervisningsmateriell/losningsforslag/islr2_4_9.pdf
v26/undervisningsmateriell/losningsforslag/stk2100-exercises-from-the-islr-book-solutions.pdf
v26/undervisningsmateriell/losningsforslag/stk2100-extra-exercises-solutions-geir.pdf
v26/undervisningsmateriell/losningsforslag/stk2100-extra-exercises-solutions-vinnie.pdf
v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-1.pdf
v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-10.pdf
v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-11.pdf
v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-12.pdf
v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-2.pdf
v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-3.pdf
v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-4.pdf
v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-5.pdf
v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-6.pdf
v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-7.pdf
v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-8.pdf
v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-9.pdf
LIST
mkdir -p kilder/boker
dl_drive () { # $1 = Google Drive-id, $2 = filnavn
  [ -s "$2" ] && { echo "finnes: $2"; return; }
  if curl -fsSL -o "$2" "https://drive.usercontent.google.com/download?id=$1&export=download&confirm=t" && head -c 4 "$2" | grep -q '%PDF'; then echo "lastet ned: $2"
  else rm -f "$2"; echo "Klarte ikke $2 automatisk – last ned manuelt (se README) og lagre som $2"; fi
}
# Lenkene er hentet fra de offisielle nedlastingssidene (hastie.su.domains), 12.12.2026
dl_drive "1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS" "kilder/boker/ESL.pdf"
dl_drive "1--811-yIIvjT3dvnyFJM20rj_-tbB3bg" "kilder/boker/ISLR2.pdf"
echo "Ferdig: $ok UiO-filer OK, $fail feilet."
