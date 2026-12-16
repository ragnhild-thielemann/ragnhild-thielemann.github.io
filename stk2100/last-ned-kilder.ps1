# Laster ned STK2100-materiale fra UiO og lærebøkene til mappen kilder\
# Kjør i PowerShell fra prosjektmappen:  powershell -ExecutionPolicy Bypass -File .\last-ned-kilder.ps1
$ErrorActionPreference = 'Continue'
Set-Location $PSScriptRoot
$base = 'https://www.uio.no/studier/emner/matnat/math/STK2100/'
$files = @'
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
'@ -split "`n" | ForEach-Object { $_.Trim() } | Where-Object { $_ }
$ok = 0; $fail = 0
foreach ($f in $files) {
  $out = Join-Path 'kilder' $f
  if ((Test-Path $out) -and (Get-Item $out).Length -gt 0) { Write-Host "finnes: $out"; $ok++; continue }
  New-Item -ItemType Directory -Force -Path (Split-Path $out) | Out-Null
  try { Invoke-WebRequest -Uri ($base + $f) -OutFile $out -UseBasicParsing; Write-Host "lastet ned: $out"; $ok++ }
  catch { Write-Host "FEIL: $f"; Remove-Item $out -ErrorAction SilentlyContinue; $fail++ }
}
New-Item -ItemType Directory -Force -Path 'kilder\boker' | Out-Null
function Get-Drive($id, $out) {
  if (Test-Path $out) { Write-Host "finnes: $out"; return }
  try { Invoke-WebRequest -Uri "https://drive.usercontent.google.com/download?id=$id&export=download&confirm=t" -OutFile $out -UseBasicParsing
        $h = [System.Text.Encoding]::ASCII.GetString([System.IO.File]::ReadAllBytes($out)[0..3]); if ($h -ne '%PDF') { throw 'ikke PDF' }; Write-Host "lastet ned: $out" }
  catch { Remove-Item $out -ErrorAction SilentlyContinue; Write-Host "Klarte ikke $out automatisk – last ned manuelt (se README)" }
}
Get-Drive '1--Wo5Hcl2y_v3DL-tGgcJHRPdtjiVYjS' 'kilder\boker\ESL.pdf'
Get-Drive '1--811-yIIvjT3dvnyFJM20rj_-tbB3bg' 'kilder\boker\ISLR2.pdf'
Write-Host "Ferdig: $ok UiO-filer OK, $fail feilet."
