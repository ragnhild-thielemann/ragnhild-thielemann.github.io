// Studieplan ECON1310, 14. des 2026 – 28. mai 2027.
// Forelesningsrekkefølgen våren 2027 er ikke publisert. Planen antar samme rekkefølge som V26
// (markert "antatt"). Oppdater feltene `lecture` når timeplanen for 2027 kommer.
// Hver oppgave i `todo` har en fast id: den brukes til å lagre avkrysning lokalt. Ikke endre id-er.

window.PLAN = {
  examDate: "2027-05-28",
  phases: [
    { id: "f1", name: "Fase 1 · Forberedelse", from: "2026-12-14", to: "2027-01-17",
      goal: "Gå gjennom grunnpensum (kap. 1–7) før første forelesning 20. januar, med matematikken på plass." },
    { id: "f2", name: "Fase 2 · Aktiv undervisning", from: "2027-01-18", to: "2027-04-04",
      goal: "Følg forelesninger og seminarer, men ligg én til to moduler foran. Pengepolitikken (M8) ferdig før forelesningen." },
    { id: "f3", name: "Fase 3 · Konsolidering", from: "2027-04-05", to: "2027-05-02",
      goal: "Siste forelesninger, sammenligning av modellene, eksamensoppgaver sortert etter tema." },
    { id: "f4", name: "Fase 4 · Eksamensforberedelse", from: "2027-05-03", to: "2027-05-28",
      goal: "Fullstendige eksamenssimuleringer på 3 timer, feilanalyse og målrettet repetisjon." }
  ],
  weeks: [
    { id: "w2651", phase: "f1", start: "2026-12-14", title: "Verktøy og oversikt", hours: 8, modules: ["M0","M1"],
      read: ["Holden s. 494–500 (Enkel matematikk for økonomer, del 1)", "Holden kap. 1"],
      goals: ["Løse lineære ligningssystemer med innsetting og skrive dem på tilvekstform", "Forklare forskjellen på endogene og eksogene variabler", "Gjengi hva makroøkonomi studerer: konjunkturer, vekst, de tre markedene"],
      todo: [
        { id: "w2651-1", t: "Les M0 på plattformen og gjør alle M0-oppgavene" },
        { id: "w2651-2", t: "Les Holden s. 494–500" },
        { id: "w2651-3", t: "Les Holden kap. 1 og forelesningsfoil 1 (V26)" },
        { id: "w2651-4", t: "Kunnskapstest M0" }
      ] },
    { id: "w2652", phase: "f1", start: "2026-12-21", title: "Nasjonalregnskapet (jul – lett uke)", hours: 4, modules: ["M2"],
      read: ["Holden kap. 2 (første halvdel)", "Forelesningsfoil 2 (V26, SSB)"],
      goals: ["Regne BNP med produksjons-, inntekts- og anvendelsesmetoden", "Forklare Fastlands-Norge og hvorfor det brukes"],
      todo: [
        { id: "w2652-1", t: "Les Holden kap. 2, første halvdel" },
        { id: "w2652-2", t: "Gå gjennom foil 2 (Nasjonalregnskapet)" }
      ] },
    { id: "w2653", phase: "f1", start: "2026-12-28", title: "Nasjonalregnskap og tilbudssiden", hours: 8, modules: ["M2","M3"],
      read: ["Holden kap. 2 (resten)", "Holden kap. 3"],
      goals: ["Skille løpende og faste priser, regne prisindekser", "Forklare produktfunksjon, marginalkostnad og påslagsprising", "Definere potensielt BNP og BNP-gap"],
      todo: [
        { id: "w2653-1", t: "Les resten av Holden kap. 2" },
        { id: "w2653-2", t: "Seminar 1 (V26) med Excel-arket – løs før du ser på løsningen" },
        { id: "w2653-3", t: "Les Holden kap. 3 og første del av foil 3" }
      ] },
    { id: "w2701", phase: "f1", start: "2027-01-04", title: "Konsum, investering og første Keynes-modell", hours: 10, modules: ["M4","M5"],
      read: ["Holden kap. 4", "Holden kap. 5", "Foil 3 (resten) og foil 4"],
      goals: ["Tolke konsum- og investeringsfunksjonene", "Løse den enkleste Keynes-modellen og forklare multiplikatoren"],
      todo: [
        { id: "w2701-1", t: "Les Holden kap. 4 og seminar 2 (V26)" },
        { id: "w2701-2", t: "Les M5 del 1–3 på plattformen" },
        { id: "w2701-3", t: "Seminar 3 (V26) – enkel Keynes-modell" },
        { id: "w2701-4", t: "Bruk Keynes-krysset og prøv ulike verdier av c₁" }
      ] },
    { id: "w2702", phase: "f1", start: "2027-01-11", title: "Keynes i åpen økonomi og finanspolitikk", hours: 10, modules: ["M5","M6"],
      read: ["Holden kap. 6", "Foil 5", "Holden kap. 7 (start)"],
      goals: ["Utlede multiplikatoren $1/(1-c_1(1-t)-b_1+a)$ og forklare hvert ledd", "Regne automatisk og aktiv stabilisering og budsjettbalansen", "Forklare spareparadokset"],
      todo: [
        { id: "w2702-1", t: "Seminar 4 og 5 (V26)" },
        { id: "w2702-2", t: "Alle M5-oppgaver nivå 1–3" },
        { id: "w2702-3", t: "Modelloppgaven fra V23 (eksportfall) som tidsbegrenset økt, 60 min" },
        { id: "w2702-4", t: "Kunnskapstest M5" }
      ] },
    { id: "w2703", phase: "f2", start: "2027-01-18", title: "Uke 3 – oppstart", hours: 8, modules: ["M1","M6"],
      lecture: "Ons 20. jan: Introduksjon (antatt)", read: ["Holden kap. 7", "Foil 6"],
      goals: ["Lønnskurve, priskurve og likevektsledighet – grafisk og matematisk"],
      todo: [
        { id: "w2703-1", t: "Forelesning 1" },
        { id: "w2703-2", t: "Les Holden kap. 7 og foil 6" },
        { id: "w2703-3", t: "Repeter M5 (formler fra hukommelsen)" }
      ] },
    { id: "w2704", phase: "f2", start: "2027-01-25", title: "Uke 4 – nasjonalregnskap", hours: 8, modules: ["M2","M7"],
      lecture: "Ons 27. jan: Nasjonalregnskapet (antatt)", read: ["Holden kap. 8", "Foil 7"],
      goals: ["Utlede Phillips-kurven fra lønns- og prisdannelsen", "Forklare hvorfor PK er loddrett på lang sikt med adaptive forventninger"],
      todo: [
        { id: "w2704-1", t: "Forelesning 2" },
        { id: "w2704-2", t: "Les Holden kap. 8 og foil 7" },
        { id: "w2704-3", t: "Seminar 6 (V26)" }
      ] },
    { id: "w2705", phase: "f2", start: "2027-02-01", title: "Uke 5 – tilbud og etterspørsel · seminarstart", hours: 9, modules: ["M3","M4","M8"],
      lecture: "Ons 3. feb: Tilbud og etterspørsel (antatt)", read: ["Holden kap. 9", "Foil 8"],
      goals: ["Utlede IS-kurven og forklare helningen", "Kjenne Norges Banks mandat og rentekorridoren"],
      todo: [
        { id: "w2705-1", t: "Forelesning 3 + seminar 1" },
        { id: "w2705-2", t: "Les M8 del 1–2 og foil 8" }
      ] },
    { id: "w2706", phase: "f2", start: "2027-02-08", title: "Uke 6 – Keynes I", hours: 9, modules: ["M5","M8"],
      lecture: "Ons 10. feb: Introduksjon til Keynes-modeller (antatt)", read: ["Holden kap. 9 (resten)", "Foil 9"],
      goals: ["Løse IS–RR–PK grafisk og forklare A→B for alle sjokktypene"],
      todo: [
        { id: "w2706-1", t: "Forelesning 4 + seminar 2" },
        { id: "w2706-2", t: "Les M8 del 3–6 og bruk IS–RR–PK-simulatoren" },
        { id: "w2706-3", t: "Seminar 7 (V26)" }
      ] },
    { id: "w2707", phase: "f2", start: "2027-02-15", title: "Uke 7 – Keynes II · fellesøkt", hours: 10, modules: ["M5","M8"],
      lecture: "Ons 17. feb: Keynes-modeller (antatt) · Fre 19. feb: Oppgavesamling", read: ["Holden kap. 10"],
      goals: ["Regne direkte og indirekte effekt på renta ($d_2$ og $d_1\\beta$)", "Nullgrensen og finansielle friksjoner"],
      todo: [
        { id: "w2707-1", t: "Forelesning 5 + seminar 3 + oppgavesamling fredag" },
        { id: "w2707-2", t: "Alle M8-oppgaver nivå 1–3" },
        { id: "w2707-3", t: "Modelloppgaven fra V26 som tidsbegrenset økt, 75 min" },
        { id: "w2707-4", t: "Kunnskapstest M8" }
      ] },
    { id: "w2708", phase: "f2", start: "2027-02-22", title: "Uke 8 – arbeidsmarkedet · oblig", hours: 10, modules: ["M6","M9"],
      lecture: "Ons 24. feb: Arbeidsmarkedet (antatt)", read: ["Holden kap. 11"],
      goals: ["Pengenes funksjoner, kostnader ved inflasjon, inflasjonsmål"],
      todo: [
        { id: "w2708-1", t: "Forelesning 6 + seminar 4" },
        { id: "w2708-2", t: "Obligatorisk oppgave: sjekk Canvas for frist (V26: ut 23.2, inn 9.3)" },
        { id: "w2708-3", t: "Les Holden kap. 11" }
      ] },
    { id: "w2709", phase: "f2", start: "2027-03-01", title: "Uke 9 – Phillips-kurven", hours: 9, modules: ["M7","M10"],
      lecture: "Ons 3. mar: Arbeidsmarkedet videre (antatt)", read: ["Holden kap. 12", "Seminar 9 (V26)"],
      goals: ["Handlingsregelen, oljekorrigert vs. strukturelt underskudd", "Hvorfor finanspolitikk virker svakere med renteregel"],
      todo: [
        { id: "w2709-1", t: "Forelesning 7 + seminar 5" },
        { id: "w2709-2", t: "Lever oblig (sjekk fristen i Canvas)" },
        { id: "w2709-3", t: "Les Holden kap. 12" }
      ] },
    { id: "w2710", phase: "f2", start: "2027-03-08", title: "Uke 10 – pengepolitikk I", hours: 9, modules: ["M8","M11"],
      lecture: "Ons 10. mar: Pengepolitikk I (antatt)", read: ["Holden kap. 13"],
      goals: ["Obligasjoner, aksjer, bankenes rolle, finanskrisen"],
      todo: [
        { id: "w2710-1", t: "Forelesning 8 + seminar 6" },
        { id: "w2710-2", t: "Les Holden kap. 13" },
        { id: "w2710-3", t: "Repeter M8 med simulatoren: forklar alle seks sjokk muntlig" }
      ] },
    { id: "w2711", phase: "f2", start: "2027-03-15", title: "Uke 11 – pengepolitikk II · fellesøkt", hours: 10, modules: ["M8","M12"],
      lecture: "Ons 17. mar: Pengepolitikk II (antatt) · Fre 19. mar: Oppgavesamling", read: ["Holden kap. 14 (uten vedlegget)"],
      goals: ["Fast vs. flytende kurs, realvalutakurs, kjøpekraftsparitet"],
      todo: [
        { id: "w2711-1", t: "Forelesning 9 + seminar 7 + oppgavesamling fredag" },
        { id: "w2711-2", t: "Les Holden kap. 14" }
      ] },
    { id: "w2712", phase: "f2", start: "2027-03-22", title: "Uke 12 – påske (antatt undervisningsfri)", hours: 6, modules: ["M5","M8"],
      read: ["Ingen ny lesing"],
      goals: ["Lukke hull i M5 og M8"],
      todo: [
        { id: "w2712-1", t: "Modelloppgavene fra H25 og V25 som tidsbegrensede økter" },
        { id: "w2712-2", t: "Gå gjennom repetisjonslisten på plattformen" }
      ] },
    { id: "w2713", phase: "f2", start: "2027-03-29", title: "Uke 13 – penger, inflasjon, valuta", hours: 8, modules: ["M9","M12"],
      lecture: "Ons 31. mar: Penger, inflasjon og valuta (antatt)", read: ["Holden kap. 18"],
      goals: ["Kildene til økonomisk vekst: kapital, humankapital, teknologi, institusjoner"],
      todo: [
        { id: "w2713-1", t: "Forelesning 10 + seminar 8" },
        { id: "w2713-2", t: "Les Holden kap. 18" }
      ] },
    { id: "w2714", phase: "f3", start: "2027-04-05", title: "Uke 14 – finanspolitikk", hours: 10, modules: ["M10","M14"],
      lecture: "Ons 7. apr: Finanspolitikk (antatt)",
      read: ["Pengepolitisk rapport (siste)", "Nasjonalbudsjettet: hovedtrekk"],
      goals: ["Sammenligne aktiv finanspolitikk og pengepolitikk som stabiliseringsverktøy"],
      todo: [
        { id: "w2714-1", t: "Forelesning 11 + seminar 9" },
        { id: "w2714-2", t: "Drøftingsoppgavene fra V23 og H23 – skriv svar på 40 min hver" }
      ] },
    { id: "w2715", phase: "f3", start: "2027-04-12", title: "Uke 15 – finansmarkedet · siste seminar", hours: 10, modules: ["M11","M2"],
      lecture: "Ons 14. apr: Finansmarkedet (antatt)", read: ["Begrepsliste: alle kortsvar-temaer"],
      goals: ["Svare på kortsvarsoppgaver på 3–5 minutter hver"],
      todo: [
        { id: "w2715-1", t: "Forelesning 12 + seminar 10" },
        { id: "w2715-2", t: "Alle kortsvarsoppgaver V23–V26 på tid" }
      ] },
    { id: "w2716", phase: "f3", start: "2027-04-19", title: "Uke 16 – valuta", hours: 10, modules: ["M12","M14"],
      lecture: "Ons 21. apr: Valuta og valutamarkedet (antatt)", read: ["Holden kap. 14 (repetisjon)"],
      goals: ["Liten åpen økonomi i drøfting: krone, importert inflasjon, eksportsvikt"],
      todo: [
        { id: "w2716-1", t: "Forelesning 13" },
        { id: "w2716-2", t: "Drøftingene fra V24 og V26" },
        { id: "w2716-3", t: "Modelloppgaven fra V24 (åpen økonomi) på tid" }
      ] },
    { id: "w2717", phase: "f3", start: "2027-04-26", title: "Uke 17 – vekst og modellsammenligning", hours: 10, modules: ["M13","M14"],
      lecture: "Ons 28. apr: Økonomisk vekst (antatt)", read: ["Plattformen: Matematisk fundament – alle modeller"],
      goals: ["Kunne skrive ned og løse alle kjernemodellene uten hjelpemidler"],
      todo: [
        { id: "w2717-1", t: "Forelesning 14" },
        { id: "w2717-2", t: "Skriv alle modellene fra hukommelsen, sjekk mot plattformen" }
      ] },
    { id: "w2718", phase: "f4", start: "2027-05-03", title: "Uke 18 – oppsummering · simulering 1–2", hours: 12, modules: ["M14"],
      lecture: "Ons 5. mai: Oppsummering (antatt)", read: ["Sensorveiledningene V23–V26"],
      goals: ["Full eksamen på 3 timer uten hjelpemidler"],
      todo: [
        { id: "w2718-1", t: "Forelesning 15" },
        { id: "w2718-2", t: "Simulering: H25 (3 t), deretter feilanalyse mot sensorveiledningen" },
        { id: "w2718-3", t: "Simulering: V25 (3 t) + feilanalyse" }
      ] },
    { id: "w2719", phase: "f4", start: "2027-05-10", title: "Uke 19 – simulering 3–4", hours: 12, modules: ["M14"],
      read: ["Egne feillister"],
      goals: ["Ingen feil i fortegn eller direkte/indirekte effekt"],
      todo: [
        { id: "w2719-1", t: "Simulering: H24 (3 t) + feilanalyse" },
        { id: "w2719-2", t: "Simulering: V24 (3 t) + feilanalyse" },
        { id: "w2719-3", t: "Repetisjon av de tre svakeste modulene på repetisjonslisten" }
      ] },
    { id: "w2720", phase: "f4", start: "2027-05-17", title: "Uke 20 – simulering 5–6", hours: 12, modules: ["M14"],
      read: ["Utsatte eksamener (når analysert)"],
      goals: ["Eksamensfart: modelloppgaven på under 90 minutter"],
      todo: [
        { id: "w2720-1", t: "Simulering: H23 (3 t) + feilanalyse" },
        { id: "w2720-2", t: "Simulering: V23 (3 t) + feilanalyse" },
        { id: "w2720-3", t: "Sjekk eksamenstid og -sted i Studentweb" }
      ] },
    { id: "w2721", phase: "f4", start: "2027-05-24", title: "Uke 21 – eksamensuke", hours: 8, modules: ["M14"],
      lecture: "Fre 28. mai kl. 09–12: EKSAMEN (sjekk i Studentweb)", read: ["Kun egne notater"],
      goals: ["Hvile og selvtillit"],
      todo: [
        { id: "w2721-1", t: "Siste simulering: V26 (3 t), mandag eller tirsdag" },
        { id: "w2721-2", t: "Lett repetisjon av formler og begreper onsdag–torsdag" }
      ] }
  ]
};
