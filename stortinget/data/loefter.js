/* Valgløfter fra partiprogrammene 2025–2029, koblet mot budsjettvoteringene for 2027.
   Løftene er gjengitt med egne ord; sidetall gjelder PDF-sidene i partienes egne program.
   s: "ja" = gjennomslag, "delvis" = delvis eller på vei, "lenger" = vedtaket går lenger enn programmet,
      "nei" = ikke gjennomslag.
   v: indeks i window.VOTERINGER for voteringen som viser utfallet (null = ingen egen votering). */
window.PROGRAM = {
  A: { navn: "Arbeiderpartiet", url: "https://www.arbeiderpartiet.no/om/program/" },
  SV: { navn: "SV", url: "https://www.sv.no/wp-content/uploads/2025/10/arbeidsprogram-2025-interaktiv-bokmal.pdf" },
  Sp: { navn: "Senterpartiet", url: "https://www.senterpartiet.no/politikk/program-uttaler/Nytt%20prinsipp-%20og%20handlingsprogram%202025-2029/_/attachment/inline/ea7e4063-1374-47bf-8b10-839bf68904c0:3c54bc9ec99b5e017f069f2312b3962bd934c78a/Senterpartiets%20stortingsvalgprogram%202025-2029%20bokm%C3%A5l%20i%20PDF.pdf" },
  R: { navn: "Rødt", url: "https://roedt.no/fil/7393ab981e025ec77c5c78797892dfc9f020fc17.pdf", merk: "Lest via utdrag på overstortinget.no; roedt.no avviste nedlasting." },
  MDG: { navn: "MDG", url: "https://mdg.no/_service/505809/download/id/1506077/name/MDGs+arbeidsprogram+2025-2029.pdf" },
  KrF: { navn: "KrF", url: "https://krf.no/content/uploads/2025/05/Partiprogram-2025-2029.pdf" },
  V: { navn: "Venstre", url: "https://www.venstre.no/content/uploads/venstre-stortingsprogram-2025-2029.pdf" },
  H: { navn: "Høyre", url: "https://hoyre.no/partiprogram-nettmodus/", merk: "Nettversjon uten sidetall." },
  FrP: { navn: "FrP", url: "https://www.frp.no/files/Program/2025/Program-2025-2029.pdf" }
};

window.LOEFTER = [
  { p: "A", tema: "Tannhelse", l: "Prioritere nødvendig tannregulering for barn", side: 86, s: "delvis", u: "Romertall III: regjeringen skal komme med forslag om gratis tannregulering til og med 18 år fra 2028.", v: 14 },
  { p: "A", tema: "Barnehage", l: "Holde barnehageprisen lav", side: 51, s: "ja", u: "Barnehageprisen går ned 200 kr fra 1. august, ifølge Ap.", v: 14 },
  { p: "A", tema: "Olje og iskant", l: "Holde nordgrensen for petroleum ved 15 % isfrekvens", side: 119, s: "lenger", u: "Forslag 76: grensen flyttes sørover, til 0,5 % isfrekvens i april. Kravet kom fra MDG og SV.", v: 14 },
  { p: "A", tema: "Bolig", l: "Registreringsordning for korttidsutleie", side: 42, s: "lenger", u: "Romertall XXIV: kommunene skal kunne forby korttidsutleie innen september 2027.", v: 14 },

  { p: "SV", tema: "Olje og iskant", l: "Stanse leting etter olje og gass", side: 32, s: "nei", u: "Letingen fortsetter. Bare iskantsonen ble vernet (forslag 76).", v: 14 },
  { p: "SV", tema: "Tannhelse", l: "Fortsette tannhelsereformen og likestille tannbehandling med annen helsehjelp", side: 18, s: "delvis", u: "1,9 mrd. kr og romertall VI–VIII. Over 75 år får 75 % dekket fra 1. juli.", v: 14 },
  { p: "SV", tema: "Bistand", l: "Minst 1 % av BNI til utviklingsfinansiering", side: 46, s: "nei", u: "SVs eget budsjett (forslag 57) hadde 64,6 mrd. kr til utenriks. Fikk 5 stemmer.", v: 3 },
  { p: "SV", tema: "Kollektiv", l: "Nasjonalt månedskort for unge under 20 år", side: 9, s: "delvis", u: "Romertall XI: modeller for et nasjonalt reisekort. XII: månedskort til 499 kr.", v: 14 },

  { p: "Sp", tema: "Drivstoff", l: "Redusere elavgift og drivstoffavgifter", side: 109, s: "ja", u: "Kutt i drivstoffavgiften kom med i forliket. Beløpet er ikke oppgitt i kildene.", v: 14 },
  { p: "Sp", tema: "Distrikt", l: "Opprettholde eksisterende lufthavner", side: 117, s: "ja", u: "Romertall XIV: dagens lufthavnstruktur skal bestå i neste FOT-anbud i nord.", v: 14 },
  { p: "Sp", tema: "Beredskap", l: "Beredskapslager for såkorn og såfrø", side: 70, s: "delvis", u: "Romertall XLII: utrede nasjonale beredskapslagre for såfrø, med plan i budsjettet for 2028.", v: 14 },
  { p: "Sp", tema: "Kommuner", l: "Ikke tvangssammenslå kommuner", side: 10, s: "ja", u: "Romertall XLIV: regjeringen skal ikke innføre et nytt oppstartstilskudd for sammenslåing.", v: 14 },

  { p: "R", tema: "Tannhelse", l: "Universell tannhelsetjeneste der tennene behandles som en del av kroppen", side: 16, s: "delvis", u: "Over 75 år får 75 % dekket fra 1. juli. Rødt kaller det sitt største gjennomslag.", v: 14 },
  { p: "R", tema: "Bolig", l: "Begrense korttidsutleie", side: 71, s: "ja", u: "Romertall XXIV: kommunene skal kunne forby korttidsutleie.", v: 14 },

  { p: "MDG", tema: "Kollektiv", l: "Norgeskortet: nasjonalt månedskort til 499 kr", side: 91, s: "delvis", u: "Romertall XII: fylkene kan tilby 499 kr. XI: nasjonalt kort skal utredes.", v: 14 },
  { p: "MDG", tema: "Olje og iskant", l: "Stanse all leting etter olje og gass umiddelbart", side: 45, s: "nei", u: "Letingen fortsetter. Iskantsonen ble vernet (forslag 76).", v: 14 },
  { p: "MDG", tema: "Klima", l: "Trappe opp CO2-avgiften på petroleum", side: 45, s: "delvis", u: "Forslag 80: regjeringen skal legge fram et mål for økt CO2-pris på sokkelen til 2035.", v: 14 },

  { p: "KrF", tema: "Bistand", l: "Minst 1 % av BNI til fattigdomsreduserende bistand", side: 80, s: "nei", u: "KrFs budsjett (forslag 59) hadde 64,1 mrd. kr til utenriks. Fikk 4 stemmer.", v: 2 },
  { p: "V", tema: "Bistand", l: "Minst 1 % av BNI til bistand", side: 67, s: "nei", u: "Venstres budsjett (forslag 60) hadde 61,8 mrd. kr til utenriks. Fikk 2 stemmer.", v: 0 },
  { p: "V", tema: "Velferd", l: "Statlig finansiert BPA", side: 57, s: "nei", u: "Forslag 65 om å utrede statlig BPA fikk 31 stemmer, med støtte fra FrP. Falt.", v: 1 },

  { p: "H", tema: "Skatt", l: "Senke skattene betydelig for alle", side: null, s: "nei", u: "Høyres budsjett hadde 20 mrd. kr lavere skatte- og avgiftsinntekter enn vedtaket. Fikk 14 stemmer.", v: 4 },
  { p: "H", tema: "Politi", l: "2 politifolk per 1000 innbyggere", side: null, s: "nei", u: "Ingen egen votering. Høyre stemte mot FrPs forslag 40 om 3 per 1000.", v: 9 },

  { p: "FrP", tema: "Bompenger", l: "Mot bompenger", side: 97, s: "nei", u: "Forslag 33 om å avvikle bompengene falt med 29 mot 72.", v: 8 },
  { p: "FrP", tema: "Bistand", l: "Redusere bistandsbudsjettet kraftig", side: 12, s: "nei", u: "FrPs budsjett hadde 46,2 mrd. kr til utenriks, mot 59,4 mrd. i vedtaket. Fikk 29 stemmer.", v: 6 },
  { p: "FrP", tema: "Klima", l: "Mot økt CO2-avgift", side: 92, s: "nei", u: "Forslag 41 om å fjerne CO2-avgiften i petroleumssektoren falt med 29 mot 72.", v: 9 },
  { p: "FrP", tema: "Drivstoff", l: "Redusere bil- og drivstoffavgiftene", side: 42, s: "delvis", u: "Kuttet kom gjennom Sp i forliket, men FrP stemte mot budsjettet som helhet.", v: 14 }
];

/* Rammeområde 4 (Utenriks) og 21 (Skatter og avgifter) i hvert partis rammeforslag, mrd. kr.
   Hentet fra forslagstekstene i data/voteringer.js. Utenriks dekker mer enn bistand. */
window.RAMMER = [
  { p: "SV", utenriks: 64.593, skatt: 1968.554, v: 3 },
  { p: "KrF", utenriks: 64.110, skatt: 1919.243, v: 2 },
  { p: "V", utenriks: 61.787, skatt: 1916.283, v: 0 },
  { p: "Vedtatt", utenriks: 59.351, skatt: 1915.293, v: 14 },
  { p: "H", utenriks: 56.096, skatt: 1895.120, v: 4 },
  { p: "FrP", utenriks: 46.214, skatt: 1869.623, v: 6 }
];
