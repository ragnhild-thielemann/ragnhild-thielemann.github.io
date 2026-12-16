// Pensumoversikt og pensummatrise. Kilder: Leganto V27, semestersidene V26/V27, Canvas V26.
// kind: kap | matte | fore | sem | verk | oblig | eks | ekstern
// src: "V27" bekreftet pensum vår 2027 · "V26" materiale fra vår 2026 · "Supp" supplerende · "Eldre" eldre eksamen
// Kapittelteksten etter «tema:» er en temabeskrivelse, ikke bokas egen kapitteltittel.
// found: funnet | gjennomgått | integrert | mangler   (status for KILDEN, ikke for din egen progresjon)

window.PENSUM = [
  // Lærebok – Holden, Makroøkonomi (Cappelen Damm 2016)
  { id: "k1",  kind: "kap", src: "V27", title: "Holden kap. 1 · tema: Innledning", mod: ["M1"], found: "funnet" },
  { id: "k2",  kind: "kap", src: "V27", title: "Holden kap. 2 · tema: Nasjonalregnskapet", mod: ["M2"], found: "funnet" },
  { id: "k3",  kind: "kap", src: "V27", title: "Holden kap. 3 · tema: Produksjon og tilbud", mod: ["M3"], found: "funnet" },
  { id: "k4",  kind: "kap", src: "V27", title: "Holden kap. 4 · tema: Konsum og investering", mod: ["M4"], found: "funnet" },
  { id: "k5",  kind: "kap", src: "V27", title: "Holden kap. 5 · tema: Keynes-modellen", mod: ["M5"], found: "funnet" },
  { id: "k6",  kind: "kap", src: "V27", title: "Holden kap. 6 · tema: Keynes-modell for åpen økonomi, finanspolitikk", mod: ["M5","M10"], found: "funnet" },
  { id: "k7",  kind: "kap", src: "V27", title: "Holden kap. 7 · tema: Arbeidsmarkedet", mod: ["M6"], found: "funnet" },
  { id: "k8",  kind: "kap", src: "V27", title: "Holden kap. 8 · tema: Phillips-kurven", mod: ["M7"], found: "funnet" },
  { id: "k9",  kind: "kap", src: "V27", title: "Holden kap. 9 · tema: Pengepolitikk (IS–RR–PK)", mod: ["M8"], found: "funnet" },
  { id: "k10", kind: "kap", src: "V27", title: "Holden kap. 10 · tema: Pengepolitikk videre", mod: ["M8"], found: "funnet" },
  { id: "k11", kind: "kap", src: "V27", title: "Holden kap. 11 · tema: Penger og inflasjon", mod: ["M9"], found: "funnet" },
  { id: "k12", kind: "kap", src: "V27", title: "Holden kap. 12 · tema: Finanspolitikk", mod: ["M10"], found: "funnet" },
  { id: "k13", kind: "kap", src: "V27", title: "Holden kap. 13 · tema: Finansmarkedet", mod: ["M11"], found: "funnet" },
  { id: "k14", kind: "kap", src: "V27", title: "Holden kap. 14 · tema: Valuta (uten vedlegget)", mod: ["M12"], found: "funnet" },
  { id: "k18", kind: "kap", src: "V27", title: "Holden kap. 18 · tema: Økonomisk vekst", mod: ["M13"], found: "funnet" },
  { id: "mat", kind: "matte", src: "V27", title: "Holden s. 494–500 – Enkel matematikk for økonomer, del 1", mod: ["M0"], found: "funnet" },

  // Forelesninger V26 (forelesningene er pensum)
  { id: "f1",  kind: "fore", src: "V26", title: "F1 Introduksjon", mod: ["M1"], found: "gjennomgått" },
  { id: "f2",  kind: "fore", src: "V26", title: "F2 Nasjonalregnskapet (gjest, SSB)", mod: ["M2"], found: "gjennomgått" },
  { id: "f3",  kind: "fore", src: "V26", title: "F3 Tilbud og etterspørsel", mod: ["M3","M4"], found: "gjennomgått" },
  { id: "f4",  kind: "fore", src: "V26", title: "F4 Introduksjon til Keynes-modeller", mod: ["M5"], found: "integrert" },
  { id: "f5",  kind: "fore", src: "V26", title: "F5 Keynes-modeller", mod: ["M5","M10"], found: "integrert" },
  { id: "f6",  kind: "fore", src: "V26", title: "F6 Arbeidsmarkedet", mod: ["M6"], found: "gjennomgått" },
  { id: "f7",  kind: "fore", src: "V26", title: "F7 Arbeidsmarkedet videre (Phillips-kurven)", mod: ["M7"], found: "gjennomgått" },
  { id: "f8",  kind: "fore", src: "V26", title: "F8 Pengepolitikk I", mod: ["M8"], found: "integrert" },
  { id: "f9",  kind: "fore", src: "V26", title: "F9 Pengepolitikk II", mod: ["M8"], found: "integrert" },
  { id: "f10", kind: "fore", src: "V26", title: "F10 Penger, inflasjon, valuta", mod: ["M9","M11","M12"], found: "gjennomgått" },
  { id: "f11", kind: "fore", src: "V26", title: "F11 Finanspolitikk (gjest, Finansdepartementet)", mod: ["M10"], found: "gjennomgått" },
  { id: "f12", kind: "fore", src: "V26", title: "F12 Finansmarkedet", mod: ["M11"], found: "gjennomgått" },
  { id: "f13", kind: "fore", src: "V26", title: "F13 Valuta og valutamarkedet", mod: ["M12"], found: "gjennomgått" },
  { id: "f14", kind: "fore", src: "V26", title: "F14 Økonomisk vekst", mod: ["M13"], found: "gjennomgått" },
  { id: "f15", kind: "fore", src: "V26", title: "F15 Oppsummering og eksamen", mod: ["M14","M5","M8"], found: "integrert" },

  // Seminarer V26
  { id: "s1",  kind: "sem", src: "V26", title: "Seminar 1 – Nasjonalregnskap (+ Excel)", mod: ["M2"], found: "gjennomgått" },
  { id: "s2",  kind: "sem", src: "V26", title: "Seminar 2 – Tilbud og etterspørsel", mod: ["M3","M4"], found: "gjennomgått" },
  { id: "s3",  kind: "sem", src: "V26", title: "Seminar 3 – Enkel Keynes-modell", mod: ["M5"], found: "integrert" },
  { id: "s4",  kind: "sem", src: "V26", title: "Seminar 4 – Spareparadokset + diskusjon", mod: ["M5"], found: "integrert" },
  { id: "s5",  kind: "sem", src: "V26", title: "Seminar 5 – Keynes i åpen økonomi", mod: ["M5","M10"], found: "integrert" },
  { id: "s6",  kind: "sem", src: "V26", title: "Seminar 6 – Arbeidsmarkedet", mod: ["M6","M7"], found: "gjennomgått" },
  { id: "s7",  kind: "sem", src: "V26", title: "Seminar 7 – Pengepolitikk I", mod: ["M8"], found: "integrert" },
  { id: "s8",  kind: "sem", src: "V26", title: "Seminar 8 – Pengepolitikk II", mod: ["M8","M9"], found: "gjennomgått" },
  { id: "s9",  kind: "sem", src: "V26", title: "Seminar 9 – Finanspolitikk", mod: ["M10","M8"], found: "gjennomgått" },
  { id: "s10", kind: "sem", src: "V26", title: "Seminar 10 – NR, valuta, finansmarked (løsning mangler)", mod: ["M2","M11","M12"], found: "gjennomgått" },
  { id: "s11", kind: "sem", src: "V26", title: "Seminar 11 – Eksamen H25", mod: ["M14"], found: "gjennomgått" },
  { id: "v1",  kind: "verk", src: "V26", title: "Verksted 1–4 med løsningsforslag", mod: ["M14"], found: "mangler" },
  { id: "fnr", kind: "verk", src: "V26", title: "Forberedelsesoppgaver nasjonalregnskap", mod: ["M2"], found: "mangler" },
  { id: "ob",  kind: "oblig", src: "V26", title: "Obligatorisk oppgave V26 + løsning", mod: ["M5","M8"], found: "mangler" },
  { id: "ob27",kind: "oblig", src: "V27", title: "Obligatorisk øvelsesoppgave V27 (Canvas)", mod: ["M14"], found: "mangler" },

  // Støttelitteratur og eksterne kilder
  { id: "r3",  kind: "ekstern", src: "V27", title: "Fasit til oppgavene i Makroøkonomi (Leganto)", mod: ["M14"], found: "mangler" },
  { id: "r4",  kind: "ekstern", src: "V27", title: "Holden m.fl.: Makroøkonomi – oppgaver og løsningsforslag (2016)", mod: ["M14"], found: "mangler" },
  { id: "r5",  kind: "ekstern", src: "Supp", title: "Blanchard, Giavazzi, Amighini: Macroeconomics – a European perspective, kap. 1–11", mod: ["M1","M5","M8"], found: "funnet" },
  { id: "r6",  kind: "ekstern", src: "V27", title: "SSB: Økonomiske analyser, KPI, nasjonalregnskap og konjunkturer", mod: ["M2","M9"], found: "funnet" },
  { id: "r7",  kind: "ekstern", src: "V27", title: "Hvinden & Nordbø (2016): Oljeprisfallet og arbeidsmarkedet", mod: ["M6","M14"], found: "funnet" },
  { id: "r8",  kind: "ekstern", src: "V27", title: "Norges Bank: pengepolitikk og Pengepolitisk rapport", mod: ["M8"], found: "funnet" },
  { id: "r10", kind: "ekstern", src: "V27", title: "Finansdepartementet: statsbudsjettet, Det norske finansielle systemet", mod: ["M10","M11"], found: "funnet" },
  { id: "r11", kind: "ekstern", src: "V27", title: "To online-referanser i Leganto som ikke lastet", mod: [], found: "mangler" },

  // Eksamen
  { id: "e-v26", kind: "eks", src: "V26", title: "Eksamen V26 + sensorveiledning", mod: ["M14","M8"], found: "integrert" },
  { id: "e-h25", kind: "eks", src: "Eldre", title: "Eksamen H25 + sensorveiledning", mod: ["M14","M8"], found: "integrert" },
  { id: "e-v25", kind: "eks", src: "Eldre", title: "Eksamen V25 + sensorveiledning", mod: ["M14","M8"], found: "integrert" },
  { id: "e-h24", kind: "eks", src: "Eldre", title: "Eksamen H24 + sensorveiledning", mod: ["M14","M8"], found: "integrert" },
  { id: "e-v24", kind: "eks", src: "Eldre", title: "Eksamen V24 + sensorveiledning", mod: ["M14","M8"], found: "integrert" },
  { id: "e-h23", kind: "eks", src: "Eldre", title: "Eksamen H23 + sensorveiledning", mod: ["M14","M5"], found: "integrert" },
  { id: "e-v23", kind: "eks", src: "Eldre", title: "Eksamen V23 + sensorveiledning", mod: ["M14","M5"], found: "integrert" },
  { id: "e-uts", kind: "eks", src: "Eldre", title: "Utsatte eksamener 2023–2025 og eldre sett (2003–2022)", mod: ["M14"], found: "funnet" }
];

window.KINDS = { kap: "Lærebok", matte: "Lærebok", fore: "Forelesning", sem: "Seminar", verk: "Verksted", oblig: "Obligatorisk", ekstern: "Støtte/ekstern", eks: "Eksamen" };
window.SRC = { V27: "Bekreftet V27", V26: "Fra V26", Supp: "Supplerende", Eldre: "Eldre eksamen" };
