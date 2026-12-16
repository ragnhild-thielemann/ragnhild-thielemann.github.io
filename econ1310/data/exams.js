// Eksamensbank. Kun metadata og egen analyse – originaltekstene ligger i UiOs eksamensarkiv (lenke).
// Temaene for kortsvar er de som ble funnet i analysen av sensorveiledningene; listen er ikke nødvendigvis fullstendig.
window.EXAM_URL = "https://www.uio.no/studier/emner/sv/oekonomi/ECON1310/tidligere-eksamensoppgaver/";

window.EXAMS = [
  // V26
  { id: "v26-1", year: "V26", part: "Kortsvar", type: "kortsvar", diff: 1, model: "–", mods: ["M9","M10","M8"],
    topics: ["Pengenes funksjoner", "Handlingsregelen", "Reserverenten"], skills: ["Presise definisjoner", "Institusjonell kunnskap"] },
  { id: "v26-2", year: "V26", part: "Modelloppgave", type: "modell", diff: 2, model: "IS–RR–PK", mods: ["M8","M5"],
    topics: ["Økte investeringer $\\Delta z^I>0$", "Rollen til $b_1$", "$\\Delta C$ og $\\Delta I$", "PK-intuisjon", "IS–RR–PK-figur"],
    skills: ["Tilvekstform", "Skift og bevegelse", "Figur med A→B", "Mekanismer"],
    note: "Trykkfeil i sensorveiledningen, 2c: $mc_1\\Delta z^I$ skal være $m\\Delta z^I$." },
  { id: "v26-3", year: "V26", part: "Drøfting", type: "drofting", diff: 2, model: "–", mods: ["M14","M10","M12"],
    topics: ["Liten åpen økonomi i lavkonjunktur pga. svikt i eksport: virkemidler"], skills: ["Fordeler og ulemper", "Valutakanalen", "Finans- vs. pengepolitikk"] },
  // H25
  { id: "h25-1", year: "H25", part: "Kortsvar", type: "kortsvar", diff: 1, model: "–", mods: ["M12","M6","M3","M4","M11"],
    topics: ["Krone og realvalutakurs", "AKU-ledighet", "Marginalkostnad", "Konsumtilbøyelighet", "Bedriftsfinansiering", "Fast kurs og fri kapitalflyt"], skills: ["Presise definisjoner"] },
  { id: "h25-2", year: "H25", part: "Modelloppgave", type: "modell", diff: 2, model: "IS–RR–PK", mods: ["M8","M5"],
    topics: ["Skatteøkning $\\Delta z^T>0$", "Rollen til $t$", "$\\Delta C$ og $\\Delta T$", "Tolke RR"],
    skills: ["Automatisk stabilisator", "Tilvekstform", "Figur"],
    note: "Trykkfeil i sensorveiledningen, 2b: $\\Delta z^C$ skal være $\\Delta z^T$." },
  { id: "h25-3", year: "H25", part: "Drøfting", type: "drofting", diff: 3, model: "–", mods: ["M14","M11","M10","M8"],
    topics: ["Gjeldstung boble som sprekker: finanspolitikk og sentralbankens avveining"], skills: ["Finansielle friksjoner", "Avveininger"] },
  // V25
  { id: "v25-1", year: "V25", part: "Kortsvar", type: "kortsvar", diff: 1, model: "–", mods: ["M6","M11"],
    topics: ["Likevektsledighet", "Obligasjoner og aksjer"], skills: ["Presise definisjoner"] },
  { id: "v25-2", year: "V25", part: "Modelloppgave", type: "modell", diff: 3, model: "IS–RR–PK", mods: ["M8","M5","M7"],
    topics: ["Økt sparing $\\Delta z^C<0$", "Determinerthet", "Rollen til $c_1$ og $c_2$", "Direkte og indirekte effekt ($d_2$, $d_1\\beta$)", "Kostnadssjokk $z^\\pi$"],
    skills: ["Skille direkte og indirekte effekt", "Kostnadssjokk med to skift"] },
  { id: "v25-3", year: "V25", part: "Drøfting", type: "drofting", diff: 3, model: "–", mods: ["M14","M8"],
    topics: ["Sentralbanksjef: inflasjon over målet, rentekutt var ventet"], skills: ["Troverdighet", "Forventninger", "Avveining"] },
  // H24
  { id: "h24-1", year: "H24", part: "Kortsvar", type: "kortsvar", diff: 1, model: "–", mods: ["M9","M10","M11","M2","M3"],
    topics: ["Pengenes funksjoner", "Handlingsregelen", "Obligasjoner og aksjer", "BNP-føring av transaksjoner", "Potensielt BNP"], skills: ["Presise definisjoner"] },
  { id: "h24-2", year: "H24", part: "Modelloppgave", type: "modell", diff: 2, model: "IS–RR–PK", mods: ["M8","M7"],
    topics: ["Optimisme $\\Delta z^C>0$", "BNP-gap", "Mekanismer i PK"], skills: ["Mekanismer", "Figur"] },
  { id: "h24-3", year: "H24", part: "Drøfting", type: "drofting", diff: 2, model: "–", mods: ["M14","M10"],
    topics: ["Fantasia: eksportsvikt, finanspolitiske tiltak"], skills: ["Fordeler og ulemper"] },
  // V24
  { id: "v24-1", year: "V24", part: "Kortsvar", type: "kortsvar", diff: 1, model: "–", mods: ["M12","M6"],
    topics: ["Krone og realvalutakurs", "Likevektsledighet"], skills: ["Presise definisjoner"] },
  { id: "v24-2", year: "V24", part: "Modelloppgave", type: "modell", diff: 3, model: "IS–RR–PK (åpen)", mods: ["M8","M5","M7"],
    topics: ["Fall i investeringene $\\Delta z^I<0$, åpen økonomi", "Sammenligning med $t=0$", "$\\pi^e \\to \\pi$"], skills: ["Automatisk stabilisator", "Forventningsjustering"] },
  { id: "v24-3", year: "V24", part: "Drøfting", type: "drofting", diff: 3, model: "–", mods: ["M14","M8","M12"],
    topics: ["Sentralbanksjef: lav aktivitet, men importert inflasjon og svak krone"], skills: ["Valutakanalen", "Avveining"] },
  // H23
  { id: "h23-1", year: "H23", part: "Kortsvar", type: "kortsvar", diff: 1, model: "–", mods: ["M9","M10","M12"],
    topics: ["Pengenes funksjoner", "Handlingsregelen", "Krone og realvalutakurs", "Oljekorrigert vs. strukturelt underskudd"], skills: ["Presise definisjoner"] },
  { id: "h23-2", year: "H23", part: "Modelloppgave", type: "modell", diff: 2, model: "IS–RR–PK (åpen) / Keynes", mods: ["M5","M8","M10"],
    topics: ["Skattelette $\\Delta z^T<0$, åpen økonomi", "Økt $G$ eller skattelette: hva koster mest?"], skills: ["Budsjettbalanse", "Mål–middel-analyse"] },
  { id: "h23-3", year: "H23", part: "Drøfting", type: "drofting", diff: 2, model: "–", mods: ["M14","M10"],
    topics: ["Ricardiansk ekvivalens"], skills: ["Forutsetninger og innvendinger"] },
  // V23
  { id: "v23-1", year: "V23", part: "Kortsvar", type: "kortsvar", diff: 1, model: "–", mods: ["M12","M2"],
    topics: ["Krone og realvalutakurs", "BNP-føring av transaksjoner"], skills: ["Presise definisjoner"] },
  { id: "v23-2", year: "V23", part: "Modelloppgave", type: "modell", diff: 2, model: "IS–RR–PK (åpen)", mods: ["M5","M8"],
    topics: ["Eksportfall $\\Delta X<0$, åpen økonomi", "$\\Delta T$ og $\\Delta C$", "Rollen til $c_1$ og $d_1$"], skills: ["Tilvekstform", "Parametertolkning"] },
  { id: "v23-3", year: "V23", part: "Drøfting", type: "drofting", diff: 2, model: "–", mods: ["M14","M8","M10"],
    topics: ["Hvorfor pengepolitikk og ikke finanspolitikk stabiliserer"], skills: ["Fordeler og ulemper"] }
];

window.EXAM_GENERAL = [
  "Utregningen må vises. $\\Delta Y$ skal utledes fra løsningen, ikke bare oppgis.",
  "«Alle relevante mekanismer»: multiplikatoren via konsum, forsterkning via $b_1$, demping via $t$ og $a$, og rentereaksjonen.",
  "Figur: IS–RR i $(Y,i)$ og PK i $(Y,\\pi)$, med aksenavn, kurvenavn og A→B. Mekanismene skal forklares, ikke bare tegnes.",
  "Direkte ($d_2$) og indirekte ($d_1\\beta$) effekt på renta blandes ofte. Dette er en typisk feil.",
  "Drøfting: fordeler og ulemper for hvert virkemiddel, automatiske stabilisatorer kontra aktiv politikk, tidsetterslep, liten åpen økonomi og arbeidsmarkedstiltak.",
  "Fast struktur: kortsvar (20–30 %), modelloppgave (50–60 %) og drøfting (20–30 %)."
];
