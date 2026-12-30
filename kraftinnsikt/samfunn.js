/* Tall til siden om høye strømpriser. Skrevet inn for hånd fra kildene som står ved hver blokk. */
window.SAMFUNN = {
  // SSB tabell 13429, millioner kroner. Rekkefølge: 2020–2025
  selskap: { aar: [2020, 2021, 2022, 2023, 2024, 2025],
    alle: { for: [24456, 68193, 130856, 86539, 62982, 65156], skatt: [5905, 33883, 78549, 48492, 31760, 34898], etter: [18551, 34310, 52307, 38047, 31223, 30258], utbytte: [5226, 17048, 22312, 14251, 9736, 15563] },
    etter: { Staten: [3271, 11906, 21865, 11073, 10372, 7963], 'Kommuner og fylker': [6086, 16481, 20771, 25662, 17908, 20474], Private: [9194, 5924, 9671, 1311, 2943, 1820] } },
  // Resultat etter skatt i milliarder kroner, fra selskapenes egne rapporter
  konsern: [
    { n: 'Statkraft', eier: 'Staten', v: { 2021: 16.1, 2022: 28.6, 2023: 26.1, 2024: 7.0, 2025: -0.4 } },
    { n: 'Hafslund', eier: 'Oslo kommune', v: { 2021: 2.6, 2022: 4.3, 2023: 5.2, 2024: 3.8, 2025: 4.2 } },
    { n: 'Lyse', eier: '15 kommuner', v: { 2024: 2.2, 2025: 3.4 } },
    { n: 'Eviny', eier: 'Statkraft og kommuner', v: { 2022: 1.3, 2023: 3.8, 2024: 1.8, 2025: 3.5 } },
    { n: 'Å Energi', eier: 'Statkraft og 47 kommuner', v: { 2021: 1.9, 2022: 1.5, 2023: 2.5, 2024: 1.6, 2025: 2.5 } }],
  // SSB tabell 11011, øre/kWh, husholdninger. KPI fra tabell 14701 (2025 = 100)
  hus: { aar: [2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
    kraft: [39.9, 35.6, 49, 44.5, 29.9, 36, 31.3, 27.2, 32.2, 34.6, 48.1, 49, 20.7, 74.1, 156, 85.8, 61.4, 67.4],
    nett: [24.8, 25.4, 27.7, 28.8, 26.2, 26.3, 26.8, 26.2, 27.2, 28.5, 30.3, 31.6, 31.8, 29.7, 33.9, 35.6, 41.2, 41.9],
    avgift: [27.9, 27.5, 31.4, 30.9, 27.2, 28.8, 28.8, 29.6, 33.4, 34.5, 38.3, 37.8, 31.9, 44, 58.4, 44.2, 41.5, 41],
    stotte: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6.3, 91.2, 25.1, 7.6, null],
    kpi: [63.9, 65.3, 66.9, 67.7, 68.2, 69.6, 71.1, 72.6, 75.2, 76.6, 78.7, 80.4, 81.5, 84.3, 89.2, 94.1, 97.1, 100] },
  // Milliarder kroner. Inntekter: finansministeren til Stortinget 2026. Støtte: regjeringen.no. 2025 er budsjettert strømstøtte pluss utbetalt Norgespris
  stat: { aar: [2021, 2022, 2023, 2024, 2025], inn: [7.6, 39.6, 91.8, 51.7, 32.6], ut: [0, 26.4, 16.4, 3.7, 6.3] },
  // SSB 2022: økt strømkostnad i prosent av omsetningen, 2019 mot januar–juli 2022
  naering: [['Kraftkrevende industri, Nord-Norge', 4.6], ['Kraft- og varmeforsyning', 4.2], ['Eiendom', 3.7], ['Kraftkrevende industri, Sør-Norge', 2.8], ['Kultur og fritid', 2.7], ['Overnatting og servering', 2.6], ['Jordbruk, skogbruk og fiske', 2.1], ['Annen industri', 1.4]],
  // TWh i 2025, SSB. Forbruk er produksjon minus netto eksport og inkluderer tap i nettet
  volum: { prod: 161.8, eksport: 22.8, hus: 40.4 },
  // Elhub 2022–2025, NVE 2030
  datasenter: { aar: ['2022', '2023', '2024', '2025', '2030, anslag'], twh: [0.82, 1.36, 1.97, 3.14, 8] },
  // Statnett 9. november 2026, MW
  nett: [['Koblet til i dag', 800], ['Reservert plass i nettet', 4200], ['Står i kø', 9100], ['Andre henvendelser', 18000]]
};
