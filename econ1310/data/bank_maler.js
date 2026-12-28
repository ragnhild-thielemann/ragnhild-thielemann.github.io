// Oppgavebank: eksamensoppgaver med delspørsmål. Alle er laget for plattformen (ikke kopiert fra UiO).
// Maler med tall: lag(u) gir {intro, deler:[{t, svar?:[{l,v,tol}], hint?:[..], steg:[..]}]}. Fasit regnes i koden.
// Faste oppgaver (drøfting/kortsvar): deler uten svar, vurderes mot stegene (sensorpunkter).
(function () {
const R = String.raw;
const pick = (u, a) => a[Math.floor(u() * a.length)];
const f = (x, d = 2) => { const v = +(+x).toFixed(d); return (Object.is(v, -0) ? 0 : v).toString().replace("-", "−").replace(".", "{,}"); };
const ft = (x, d = 2) => { const v = +(+x).toFixed(d); return (Object.is(v, -0) ? 0 : v).toString().replace(".", ","); };
const S = (l, v, tol) => ({ l, v, tol });
const sg = x => (x >= 0 ? "+" : "−") + f(Math.abs(x));
const MAL = [];
const mal = (id, mod, goals, niva, type, tittel, lag) => MAL.push({ id, mod, goals, niva, type, tittel, lag });

/* ===================== M5 ===================== */
mal("m5-eksport", "M5", [1, 2, 3, 6], 4, "modell", "Modell 3: eksportsvikt og motvirkende finanspolitikk", u => {
  const c1 = pick(u, [0.75, 0.8]), t = pick(u, [0.2, 0.25, 0.3]), b1 = pick(u, [0.05, 0.1]), a = pick(u, [0.15, 0.2, 0.25]), dX = pick(u, [-10, -12, -15, -20]);
  const cy = c1 * (1 - t), M = 1 - cy - b1 + a, dY = dX / M, dC = cy * dY, dI = b1 * dY, dB = t * dY, dNX = dX - a * dY, dzT = dX / c1;
  return { intro: R`Vi ser på modell 3: $Y = C + I + G + X - Q$, $C = z^C + c_1(Y - T)$, $I = z^I + b_1Y$, $T = z^T + tY$ og $Q = aY$. Parameterne er $c_1 = ${f(c1)}$, $t = ${f(t)}$, $b_1 = ${f(b1)}$ og $a = ${f(a)}$. Eksporten faller med $\Delta X = ${f(dX)}$ (mrd. kr).`,
  deler: [
   { t: R`Løs modellen for $Y$, og finn nevneren $M$ i multiplikatoren.`, svar: [S("M", M)], hint: [R`Sett $T$ inn i $C$, og alt inn i likevektsbetingelsen. Samle $Y$-leddene.`],
     steg: [R`Setter inn: $Y = z^C + c_1(Y - z^T - tY) + z^I + b_1Y + G + X - aY$.`, R`Samler $Y$: $Y\,[1 - c_1(1-t) - b_1 + a] = z^C - c_1z^T + z^I + G + X$.`, R`$M = 1 - c_1(1-t) - b_1 + a = 1 - ${f(cy)} - ${f(b1)} + ${f(a)} = ${f(M, 3)}$, så $Y = (z^C - c_1z^T + z^I + G + X)/M$ og multiplikatoren er $1/M \approx ${f(1 / M)}$.`, R`Tolker leddene: $c_1(1-t)$ og $b_1$ forsterker (inntekt gir mer konsum og investering), $a$ demper (lekkasje til import), og skatten gjør $c_1(1-t) < c_1$.`] },
   { t: R`Finn $\Delta Y$, $\Delta C$ og $\Delta I$.`, svar: [S("ΔY", dY), S("ΔC", dC), S("ΔI", dI)], hint: [R`$\Delta C = c_1(1-t)\Delta Y$ fordi $z^C$ og $z^T$ er uendret.`],
     steg: [R`$\Delta Y = \Delta X/M = ${f(dX)}/${f(M, 3)} \approx ${f(dY)}$.`, R`$\Delta C = c_1(1-t)\Delta Y = ${f(cy)}\cdot(${f(dY)}) \approx ${f(dC)}$.`, R`$\Delta I = b_1\Delta Y \approx ${f(dI)}$.`, R`Fortegn: siden $M > 0$ og $\Delta X < 0$ faller både $Y$, $C$ og $I$.`] },
   { t: R`Hva skjer med budsjettbalansen $B = T - G$ og nettoeksporten $X - Q$?`, svar: [S("ΔB", dB), S("Δ(X−Q)", dNX)],
     steg: [R`$\Delta B = \Delta T = t\Delta Y \approx ${f(dB)}$: budsjettet svekkes automatisk.`, R`$\Delta Q = a\Delta Y \approx ${f(a * dY)}$, så $\Delta(X - Q) = ${f(dX)} - (${f(a * dY)}) \approx ${f(dNX)}$.`, R`Nettoeksporten faller mindre enn eksporten fordi importen også faller når inntekten faller.`] },
   { t: R`Regjeringen vil holde $Y$ uendret. Hvor mye må $G$ økes, og hva blir endringen i budsjettbalansen (sammenlignet med før eksportfallet)?`, svar: [S("ΔG", -dX), S("ΔB", dX)],
     steg: [R`$\Delta Y = (\Delta G + \Delta X)/M = 0 \Rightarrow \Delta G = -\Delta X = ${f(-dX)}$.`, R`Med $\Delta Y = 0$ er $\Delta T = 0$, så $\Delta B = -\Delta G = ${f(dX)}$.`] },
   { t: R`Alternativt brukes skattelette ($\Delta z^T$). Hvor stor må den være, og hva blir $\Delta B$? Forklar forskjellen fra (d).`, svar: [S("Δzᵀ", dzT), S("ΔB", dzT)],
     steg: [R`$\Delta Y = (-c_1\Delta z^T + \Delta X)/M = 0 \Rightarrow \Delta z^T = \Delta X/c_1 = ${f(dzT)}$.`, R`$\Delta B = \Delta z^T + t\cdot 0 = ${f(dzT)}$, som er svakere enn med $G$.`, R`Forklaring: skatteletten virker via disponibel inntekt, og husholdningene sparer andelen $1 - c_1$. Økt $G$ er selv etterspørsel.`] }
  ] };
});

mal("m5-budsjettmaal", "M5", [3, 5], 4, "modell", "Mål om balansert budsjett i en lavkonjunktur", u => {
  const c1 = pick(u, [0.75, 0.8]), t = pick(u, [0.25, 0.3]), b1 = pick(u, [0.05, 0.1]), a = pick(u, [0.15, 0.2]), dz = pick(u, [-6, -8, -10, -12]);
  const M = 1 - c1 * (1 - t) - b1 + a, dY0 = dz / M, dB0 = t * dY0, D = M - c1 * t, dzT = -t * dz / D, dY1 = dz / D;
  return { intro: R`Modell 3 med $c_1 = ${f(c1)}$, $t = ${f(t)}$, $b_1 = ${f(b1)}$ og $a = ${f(a)}$. Investeringene faller: $\Delta z^I = ${f(dz)}$.`,
  deler: [
   { t: R`Finn $\Delta Y$ og $\Delta B$ når myndighetene ikke gjør noe.`, svar: [S("ΔY", dY0), S("ΔB", dB0)],
     steg: [R`$M = 1 - c_1(1-t) - b_1 + a = ${f(M, 3)}$.`, R`$\Delta Y = \Delta z^I/M \approx ${f(dY0)}$.`, R`$\Delta B = t\Delta Y \approx ${f(dB0)}$: de automatiske stabilisatorene svekker budsjettet.`] },
   { t: R`Myndighetene justerer $z^T$ slik at budsjettbalansen holdes uendret. Finn $\Delta z^T$.`, svar: [S("Δzᵀ", dzT)], hint: [R`Krav: $\Delta z^T + t\Delta Y = 0$, med $\Delta Y = (\Delta z^I - c_1\Delta z^T)/M$.`],
     steg: [R`$\Delta B = \Delta z^T + t\Delta Y = 0$ og $\Delta Y = (\Delta z^I - c_1\Delta z^T)/M$.`, R`Setter inn og ganger med $M$: $M\Delta z^T + t\Delta z^I - c_1t\Delta z^T = 0$.`, R`$\Delta z^T = -t\Delta z^I/(M - c_1t) = ${f(dzT)}$: skattene settes <em>opp</em> i lavkonjunkturen.`] },
   { t: R`Finn $\Delta Y$ med budsjettmålet, og sammenlign med (a).`, svar: [S("ΔY", dY1)],
     steg: [R`$\Delta Y = \Delta z^I/(M - c_1t) = ${f(dz)}/${f(D, 3)} \approx ${f(dY1)}$.`, R`Fallet er større enn i (a) (${f(dY0)}) fordi nevneren er mindre: den automatiske stabilisatoren er slått av, og skatteøkningen trekker etterspørselen ytterligere ned.`] },
   { t: R`Drøft kort om et krav om balansert budsjett hvert år er god politikk.`,
     steg: [R`Kravet gjør finanspolitikken prosyklisk: innstramming i nedgang, lettelser i oppgang.`, R`Det forsterker svingningene i produksjon og ledighet (vist i (c)).`, R`Argument for regler: disiplin og bærekraftig gjeld. Bedre løsning: regler for strukturell balanse (som handlingsregelen), som lar stabilisatorene virke.`] }
  ] };
});

mal("m5-sparepar", "M5", [4], 3, "modell", "Spareparadokset i modell 2", u => {
  const c1 = pick(u, [0.6, 0.65, 0.7]), b1 = pick(u, [0.1, 0.15, 0.2]), dz = pick(u, [-2, -3, -4, -5]);
  const D = 1 - c1 - b1, dY = dz / D, dC = dz + c1 * dY, dS = dY - dC, dI = b1 * dY;
  return { intro: R`Modell 2: $Y = C + I + G$, $C = z^C + c_1(Y - T)$, $I = z^I + b_1Y$, med $G$ og $T$ gitt. $c_1 = ${f(c1)}$ og $b_1 = ${f(b1)}$. Husholdningene blir mer forsiktige: $\Delta z^C = ${f(dz)}$.`,
  deler: [
   { t: R`Finn multiplikatoren og $\Delta Y$.`, svar: [S("1/(1−c₁−b₁)", 1 / D), S("ΔY", dY)], steg: [R`$1 - c_1 - b_1 = ${f(D)}$, multiplikator $\approx ${f(1 / D)}$.`, R`$\Delta Y = \Delta z^C/(1 - c_1 - b_1) \approx ${f(dY)}$.`] },
   { t: R`Finn $\Delta C$, endringen i privat sparing $\Delta S$ og $\Delta I$.`, svar: [S("ΔC", dC), S("ΔS", dS), S("ΔI", dI)], hint: [R`$S = Y - T - C$.`],
     steg: [R`$\Delta C = \Delta z^C + c_1\Delta Y \approx ${f(dC)}$.`, R`$\Delta S = \Delta Y - \Delta C \approx ${f(dS)}$ (eller $b_1\Delta z^C/(1-c_1-b_1)$).`, R`$\Delta I = b_1\Delta Y \approx ${f(dI)} = \Delta S$, som det må være når $S = I + (G - T)$ og $G$, $T$ er uendret.`] },
   { t: R`Forklar spareparadokset med ord, og si når det ikke gjelder.`,
     steg: [R`Ønsket om å spare mer gir lavere etterspørsel, lavere produksjon og inntekt.`, R`Lavere inntekt gir lavere investeringer, og i lukket økonomi med fast $G$, $T$ er $S = I$, så sparingen faller.`, R`Gjelder ikke når økt sparing møtes av lavere rente (IS–RR–PK), når økonomien er på kapasitetsgrensen, eller i en åpen økonomi der sparingen kan gå til utlandet.`] }
  ] };
});

/* ===================== M8 ===================== */
const isrrpk = u => { const M = pick(u, [0.4, 0.5, 0.6]), h = pick(u, [1.5, 2, 2.5]), d1 = pick(u, [1.5, 2]), d2 = pick(u, [0.25, 0.5, 1]), be = pick(u, [0.2, 0.3, 0.4]); const k = d1 * be + d2; return { M, h, d1, d2, be, k, N: M + h * k }; };
const isTxt = p => R`IS: $M\Delta Y = \Delta A - h\Delta i$, RR: $\Delta i = k\Delta Y + \Delta B$ med $k = d_1\beta + d_2$, PK: $\Delta\pi = \Delta\pi^e + \beta\Delta Y + \Delta z^\pi$, der $Y^n = 100$ slik at $\Delta Y$ er endringen i BNP-gapet i prosent. Parametere: $M = ${f(p.M)}$, $h = ${f(p.h)}$, $d_1 = ${f(p.d1)}$, $d_2 = ${f(p.d2)}$, $\beta = ${f(p.be)}$.`;
mal("m8-inv", "M8", [2, 3, 4, 5], 4, "modell", "IS–RR–PK: økte investeringer", u => {
  const p = isrrpk(u), dz = pick(u, [1, 1.5, 2, 3]), dY = dz / p.N, di = p.k * dY, dp = p.be * dY, dYf = dz / p.M;
  return { intro: R`Tilvekstform av IS–RR–PK. ${isTxt(p)} Bedriftene blir mer optimistiske: $\Delta z^I = ${f(dz)}$.`,
  deler: [
   { t: R`Finn helningen $k$ på RR, og skill direkte og indirekte effekt.`, svar: [S("k", p.k)], steg: [R`$k = d_1\beta + d_2 = ${f(p.d1 * p.be)} + ${f(p.d2)} = ${f(p.k)}$.`, R`Direkte: $d_2$, sentralbanken reagerer på aktiviteten. Indirekte: $d_1\beta$, høyere aktivitet gir høyere inflasjon via PK, og banken reagerer på inflasjonen.`] },
   { t: R`Hvilke kurver skifter? Finn $\Delta Y$.`, svar: [S("ΔY", dY)], hint: [R`$\Delta Y = (\Delta A - h\Delta B)/(M + hk)$.`],
     steg: [R`Bare IS skifter (mot høyre med $\Delta z^I/M$). RR og PK ligger fast; vi beveger oss langs dem.`, R`$M + hk = ${f(p.M)} + ${f(p.h)}\cdot${f(p.k)} = ${f(p.N, 3)}$.`, R`$\Delta Y = ${f(dz)}/${f(p.N, 3)} \approx ${f(dY, 3)}$.`] },
   { t: R`Finn $\Delta i$ og $\Delta\pi$.`, svar: [S("Δi", di), S("Δπ", dp)], steg: [R`$\Delta i = k\Delta Y \approx ${f(di, 3)}$.`, R`$\Delta\pi = \beta\Delta Y \approx ${f(dp, 3)}$.`, R`Kontroll i IS: $M\Delta Y = ${f(p.M * dY, 3)}$ og $\Delta z^I - h\Delta i = ${f(dz - p.h * di, 3)}$ ✓.`] },
   { t: R`Hva ville $\Delta Y$ vært med fast rente? Forklar forskjellen.`, svar: [S("ΔY fast rente", dYf)], steg: [R`Med $\Delta i = 0$: $\Delta Y = \Delta z^I/M = ${f(dYf)}$.`, R`Med renteregel øker renta fordi gapet og inflasjonen øker; høyere realrente demper konsum og investering. Utslaget blir $M/(M + hk) \approx ${f(p.M / p.N)}$ av utslaget med fast rente.`] },
   { t: R`Tegn figuren og beskriv mekanismene i rekkefølge.`, steg: [R`To paneler med felles $Y$-akse: IS–RR øverst ($i$ loddrett), PK nederst ($\pi$ loddrett). Navngi akser og kurver.`, R`IS skifter til høyre (stiplet gammel, heltrukket ny); likevekt fra A til B langs RR; $Y$ og $i$ øker.`, R`I PK beveger vi oss oppover langs kurven: $\pi$ øker.`, R`Mekanisme: investeringer → produksjon og inntekt → konsum (multiplikator) → lavere ledighet, lønnspress og inflasjon → renta økes (direkte og indirekte) → dempet etterspørsel.`] }
  ] };
});

mal("m8-kost", "M8", [3, 4], 4, "modell", "Kostnadssjokk: streng og fleksibel inflasjonsstyring", u => {
  const p = isrrpk(u), dz = pick(u, [0.5, 1, 1.5, 2]);
  const dY = -p.h * p.d1 * dz / p.N, dp = dz + p.be * dY, di = p.d1 * dz + p.k * dY;
  const k0 = p.d1 * p.be, N0 = p.M + p.h * k0, dY0 = -p.h * p.d1 * dz / N0, dp0 = dz + p.be * dY0;
  return { intro: R`${isTxt(p)} Energiprisene stiger: $\Delta z^\pi = ${f(dz)}$.`,
  deler: [
   { t: R`Hvilke kurver skifter, og hvorfor?`, steg: [R`PK skifter opp med $\Delta z^\pi$.`, R`RR skifter opp med $d_1\Delta z^\pi$, fordi $z^\pi$ står i renteregelen etter at PK er satt inn.`, R`IS skifter ikke.`] },
   { t: R`Finn $\Delta Y$, $\Delta\pi$ og $\Delta i$.`, svar: [S("ΔY", dY), S("Δπ", dp), S("Δi", di)],
     steg: [R`$\Delta B = d_1\Delta z^\pi = ${f(p.d1 * dz)}$, $M + hk = ${f(p.N, 3)}$.`, R`$\Delta Y = -h\Delta B/(M + hk) \approx ${f(dY, 3)}$.`, R`$\Delta\pi = \Delta z^\pi + \beta\Delta Y \approx ${f(dp, 3)}$.`, R`$\Delta i = \Delta B + k\Delta Y \approx ${f(di, 3)}$.`] },
   { t: R`Gjør det samme med streng inflasjonsstyring, $d_2 = 0$. Finn $\Delta Y$ og $\Delta\pi$.`, svar: [S("ΔY", dY0), S("Δπ", dp0)],
     steg: [R`$k = d_1\beta = ${f(k0)}$, $M + hk = ${f(N0, 3)}$.`, R`$\Delta Y \approx ${f(dY0, 3)}$ og $\Delta\pi \approx ${f(dp0, 3)}$.`, R`Streng styring: BNP faller mer, inflasjonen stiger mindre.`] },
   { t: R`Drøft avveiningen sentralbanken står overfor.`, steg: [R`Ved kostnadssjokk går $Y$ og $\pi$ hver sin vei: ingen rente stabiliserer begge (målkonflikt).`, R`Hvor mye vekt produksjonen får, styres av $d_2$ (fleksibel inflasjonsstyring).`, R`Med forankrede forventninger og et midlertidig sjokk kan banken se gjennom noe av det; er sjokket varig eller forventningene i fare, må den reagere sterkere.`] }
  ] };
});

mal("m8-forv", "M8", [3, 4], 4, "modell", "Økte inflasjonsforventninger og Taylor-prinsippet", u => {
  const p = isrrpk(u), dpe = pick(u, [0.5, 1, 1.5]);
  const dY = p.h * (1 - p.d1) * dpe / p.N, di = p.d1 * dpe + p.k * dY, dp = dpe + p.be * dY;
  return { intro: R`${isTxt(p)} Inflasjonsforventningene øker: $\Delta\pi^e = ${f(dpe)}$.`,
  deler: [
   { t: R`Vis hvilke kurver som skifter.`, steg: [R`IS: $+h\Delta\pi^e$ i telleren, skifter mot høyre (lavere realrente for gitt $i$).`, R`RR: skifter opp med $d_1\Delta\pi^e$.`, R`PK: skifter opp med $\Delta\pi^e$.`] },
   { t: R`Finn $\Delta Y$, $\Delta i$ og endringen i realrenta $\Delta(i - \pi^e)$.`, svar: [S("ΔY", dY), S("Δi", di), S("Δr", di - dpe)],
     steg: [R`Teller: $h\Delta\pi^e - hd_1\Delta\pi^e = h(1 - d_1)\Delta\pi^e = ${f(p.h * (1 - p.d1) * dpe, 3)}$.`, R`$\Delta Y \approx ${f(dY, 3)}$; $\Delta i = d_1\Delta\pi^e + k\Delta Y \approx ${f(di, 3)}$.`, R`$\Delta r = \Delta i - \Delta\pi^e \approx ${f(di - dpe, 3)} > 0$: realrenta øker, og derfor faller BNP.`] },
   { t: R`Finn $\Delta\pi$.`, svar: [S("Δπ", dp)], steg: [R`$\Delta\pi = \Delta\pi^e + \beta\Delta Y \approx ${f(dp, 3)}$, mindre enn økningen i forventningene.`] },
   { t: R`Hva skjer hvis $d_1 < 1$? Forklar Taylor-prinsippet.`, steg: [R`Med $d_1 < 1$ er $1 - d_1 > 0$, så BNP øker: renta stiger mindre enn forventningene, og realrenta faller.`, R`Høyere aktivitet gir høyere inflasjon, som kan løfte forventningene videre: ustabilt.`, R`Taylor-prinsippet: $d_1 > 1$, slik at realrenta øker når inflasjonen øker.`] }
  ] };
});

mal("m8-maal", "M8", [3, 4], 3, "modell", "Lavere inflasjonsmål", u => {
  const p = isrrpk(u), dps = pick(u, [-0.5, -1]);
  const dB = -p.d1 * dps, dY = -p.h * dB / p.N, di = dB + p.k * dY, dp = p.be * dY;
  return { intro: R`${isTxt(p)} Sentralbanken senker inflasjonsmålet: $\Delta\pi^* = ${f(dps)}$. Forventningene er uendret på kort sikt.`,
  deler: [
   { t: R`Hvilke kurver skifter?`, steg: [R`Bare RR, opp med $-d_1\Delta\pi^* = ${f(dB)}$, fordi $\pi^*$ bare står i renteregelen.`, R`IS og PK ligger fast; BNP faller langs IS, inflasjonen faller langs PK.`] },
   { t: R`Finn $\Delta Y$, $\Delta i$ og $\Delta\pi$.`, svar: [S("ΔY", dY), S("Δi", di), S("Δπ", dp)], steg: [R`$\Delta Y = -h\cdot${f(dB)}/${f(p.N, 3)} \approx ${f(dY, 3)}$.`, R`$\Delta i = ${f(dB)} + k\Delta Y \approx ${f(di, 3)}$, mindre enn RR-skiftet fordi aktiviteten faller.`, R`$\Delta\pi = \beta\Delta Y \approx ${f(dp, 3)}$.`] },
   { t: R`Hva skjer over tid hvis forventningene tilpasser seg det nye målet?`, steg: [R`$\pi^e$ faller: PK skifter ned, RR skifter ned ($d_1\Delta\pi^e$) og IS mot venstre ($h\Delta\pi^e$).`, R`Netto på BNP: $h(1-d_1)\Delta\pi^e > 0$ når $d_1 > 1$, så BNP går tilbake mot $Y^n$ og inflasjonen nærmer seg det nye målet.`] }
  ] };
});

/* ===================== M7 ===================== */
mal("m7-adaptiv", "M7", [1, 2], 4, "modell", "Adaptive forventninger og disinflasjon", u => {
  const b = pick(u, [0.4, 0.5, 0.6]), un = pick(u, [3.5, 4, 4.5]), p0 = pick(u, [2, 2.5]), d = pick(u, [1, 1.5, 2]), n = pick(u, [3, 4]);
  const pn = p0 + n * b * d, pp = (pn - 2) / b, uy = un + pp / 2;
  return { intro: R`Phillips-kurven er $\pi_t = \pi^e_t - b(u_t - u^n)$ med $b = ${f(b)}$ og $u^n = ${f(un)}$ %. Forventningene er adaptive, $\pi^e_t = \pi_{t-1}$, og $\pi_0 = ${f(p0)}$ %. Myndighetene holder ledigheten på $${f(un - d)}$ % i $${n}$ år.`,
  deler: [
   { t: R`Finn inflasjonen etter $${n}$ år.`, svar: [S("πₙ (%)", pn)], steg: [R`$\Delta\pi_t = -b(u_t - u^n) = -${f(b)}\cdot(${f(-d)}) = ${f(b * d)}$ per år.`, R`$\pi_{${n}} = ${f(p0)} + ${n}\cdot${f(b * d)} = ${f(pn)}$ %.`] },
   { t: R`Nå skal inflasjonen tilbake til 2 %. Hvor mange prosentpoeng-år med ledighet over $u^n$ trengs? Hvor høy må ledigheten være hvert år hvis det skal skje på to år?`, svar: [S("Prosentpoeng-år", pp), S("u hvert år (%)", uy)],
     steg: [R`$\sum(u_t - u^n) = (\pi_{${n}} - 2)/b = ${f(pn - 2)}/${f(b)} = ${f(pp)}$.`, R`Over to år: $${f(pp / 2)}$ per år, så $u = ${f(un)} + ${f(pp / 2)} = ${f(uy)}$ %.`] },
   { t: R`Forklar hvorfor den langsiktige Phillips-kurven er loddrett, og hvordan troverdighet kan redusere kostnaden i (b).`,
     steg: [R`Stabil inflasjon krever $\pi_t = \pi_{t-1}$, altså $u = u^n$: ledigheten kan ikke holdes varig under $u^n$.`, R`Under $u^n$ stiger inflasjonen år for år fordi forventningene tar igjen faktisk inflasjon (lønns- og prisspiral).`, R`Er forventningene forankret i målet, faller de raskere enn fjorårets inflasjon, PK skifter ned, og mindre ledighet trengs.`] }
  ] };
});

/* ===================== M6 ===================== */
mal("m6-likevekt", "M6", [2, 3], 3, "modell", "Likevektsledighet fra lønns- og priskurven", u => {
  const w0 = pick(u, [1, 1.05, 1.1]), s = pick(u, [0.04, 0.05]), mu = pick(u, [0.2, 0.25]), A = pick(u, [400, 500, 600]), dz = pick(u, [0.02, 0.03]), mu2 = pick(u, [0.3, 1 / 3]);
  const wp = A / (1 + mu), un = (w0 - 1 / (1 + mu)) / s, un2 = (w0 + dz - 1 / (1 + mu)) / s, un3 = (w0 - 1 / (1 + mu2)) / s;
  return { intro: R`Lønnskurven er $W/P^e = A^e\mathcal W(u, z^W)$ med $\mathcal W = ${f(w0)} - ${f(s)}u + z^W$ ($u$ i prosent, $z^W = 0$ i utgangspunktet). Priskurven er $W/P = A/(1+\mu)$ med $\mu = ${f(mu)}$ og $A = ${A}$.`,
  deler: [
   { t: R`Finn reallønnen i likevekt og likevektsledigheten $u^n$.`, svar: [S("W/P", wp), S("uⁿ (%)", un)], steg: [R`$W/P = ${A}/${f(1 + mu)} \approx ${f(wp)}$.`, R`Likevekt: $1/(1+\mu) = \mathcal W(u^n, 0)$, altså $${f(1 / (1 + mu), 4)} = ${f(w0)} - ${f(s)}u^n$.`, R`$u^n = (${f(w0)} - ${f(1 / (1 + mu), 4)})/${f(s)} \approx ${f(un)}$ %.`] },
   { t: R`Lønnspresset øker: $z^W = ${f(dz)}$. Finn ny $u^n$. Hva skjer med reallønnen?`, svar: [S("uⁿ (%)", un2)], steg: [R`$${f(w0)} + ${f(dz)} - ${f(s)}u^n = ${f(1 / (1 + mu), 4)}$ gir $u^n \approx ${f(un2)}$ %.`, R`Reallønnen er uendret, fordi den bestemmes av priskurven.`] },
   { t: R`Tilbake til $z^W = 0$. Påslaget øker til $\mu = ${f(mu2, 3)}$. Finn ny $u^n$ og reallønn.`, svar: [S("uⁿ (%)", un3), S("W/P", A / (1 + mu2))], steg: [R`$1/(1+\mu) \approx ${f(1 / (1 + mu2), 4)}$, så $u^n \approx ${f(un3)}$ %.`, R`$W/P = ${A}/${f(1 + mu2, 3)} \approx ${f(A / (1 + mu2))}$: lavere reallønn.`] },
   { t: R`Forklar hvorfor økt produktivitet $A$ ikke endrer $u^n$ i modellen.`, steg: [R`Både lønnskurven ($A\mathcal W$) og priskurven ($A/(1+\mu)$) skaleres med $A$.`, R`$A$ forkortes bort i likevektsbetingelsen $1/(1+\mu) = \mathcal W(u^n, z^W)$; bare reallønnen øker.`] }
  ] };
});

/* ===================== M9 ===================== */
mal("m9-realrente", "M9", [2], 3, "modell", "KPI, reallønn og realrente", u => {
  const k0 = pick(u, [120, 125, 130]), pi = pick(u, [2, 3, 4, 5]), k1 = k0 * (1 + pi / 100), w0 = pick(u, [40000, 45000, 50000]), gw = pick(u, [3, 4, 5, 6]), w1 = w0 * (1 + gw / 100), i = pick(u, [3, 4, 5]), pe = pick(u, [1.5, 2, 2.5]);
  const rl = ((1 + gw / 100) / (1 + pi / 100) - 1) * 100, rex = ((1 + i / 100) / (1 + pe / 100) - 1) * 100;
  return { intro: R`KPI var $${f(k0)}$ i fjor og $${f(k1)}$ i år. En månedslønn økte fra $${w0}$ til $${f(w1, 0)}$ kr. Et lån har fast nominell rente $${f(i)}$ %, og ved låneopptaket var forventet inflasjon $${f(pe)}$ %.`,
  deler: [
   { t: R`Finn inflasjonen og reallønnsveksten i prosent.`, svar: [S("π (%)", pi), S("Reallønnsvekst (%)", rl)], steg: [R`$\pi = (${f(k1)} - ${f(k0)})/${f(k0)} = ${f(pi)}$ %.`, R`Reallønnsvekst: $(1{,}${String(gw).padStart(2, "0")}/1{,}${String(pi).padStart(2, "0")}) - 1 \approx ${f(rl)}$ %.`] },
   { t: R`Finn forventet realrente med tilnærmingen og eksakt, og realisert (ex post) realrente med tilnærmingen.`, svar: [S("r ex ante, tilnærmet", i - pe), S("r ex ante, eksakt", rex), S("r ex post, tilnærmet", i - pi)],
     steg: [R`Tilnærmet: $i - \pi^e = ${f(i - pe)}$ %. Eksakt: $(1 + i)/(1 + \pi^e) - 1 \approx ${f(rex)}$ %.`, R`Ex post: $i - \pi = ${f(i - pi)}$ %.`] },
   { t: R`Hvem tapte og hvem vant på at inflasjonen ble ${pi > pe ? "høyere" : "lavere"} enn ventet?`, steg: [pi > pe ? R`Låntaker vant: realverdien av gjelden falt mer enn ventet. Långiver tapte.` : R`Långiver vant: realrenta ble høyere enn ventet. Låntaker tapte.`, R`Uventet inflasjon omfordeler vilkårlig mellom långivere og låntakere og gir usikkerhet; derfor er lav og stabil inflasjon et mål.`] }
  ] };
});

/* ===================== M10 ===================== */
mal("m10-struktur", "M10", [0, 1], 4, "modell", "Handlingsregelen, strukturelt underskudd og budsjettimpuls", u => {
  const ok = pick(u, [360, 380, 420, 450]), hoy = u() < 0.5, x = pick(u, [15, 20, 25, 30]), y = hoy ? 0 : pick(u, [5, 10]), prev = pick(u, [370, 390, 400]), tb = pick(u, [4000, 4200, 4500]), fond = pick(u, [17000, 18000, 20000]);
  const st = hoy ? ok + x : ok - x - y, imp = (st - prev) / tb * 100;
  return { intro: R`Det oljekorrigerte underskuddet er $${ok}$ mrd. kr. Økonomien er i en ${hoy ? "høykonjunktur: skatteinngangen er" : "lavkonjunktur: skatteinngangen er"} $${x}$ mrd. ${hoy ? "høyere" : "lavere"} enn normalt${hoy ? "" : R`, og utgiftene til dagpenger er $${y}$ mrd. høyere enn normalt`}. Fjorårets strukturelle oljekorrigerte underskudd var $${prev}$ mrd., og trend-BNP for Fastlands-Norge er $${tb}$ mrd. Fondet var $${fond}$ mrd. ved inngangen til året.`,
  deler: [
   { t: R`Hva sier handlingsregelen? Finn 3 % av fondet.`, svar: [S("3 % av fondet (mrd.)", 0.03 * fond)], steg: [R`Bruken av oljepenger, målt ved det strukturelle oljekorrigerte underskuddet, skal over tid følge forventet realavkastning av SPU, anslått til 3 %.`, R`Avvik er tillatt for å jevne ut svingninger i økonomien og fondsverdien.`, R`$0{,}03\cdot${fond} = ${f(0.03 * fond, 0)}$ mrd.`] },
   { t: R`Finn det strukturelle oljekorrigerte underskuddet.`, svar: [S("Strukturelt (mrd.)", st)], steg: [hoy ? R`I høykonjunktur er skatteinngangen ekstra høy, så det faktiske underskuddet er lavere enn det underliggende: $${ok} + ${x} = ${st}$.` : R`I lavkonjunktur øker det faktiske underskuddet av seg selv; vi trekker fra konjunkturvirkningene: $${ok} - ${x} - ${y} = ${st}$.`, R`Det strukturelle målet fjerner virkningen av de automatiske stabilisatorene.`] },
   { t: R`Finn budsjettimpulsen i prosent av trend-BNP for Fastlands-Norge, og tolk den.`, svar: [S("Impuls (%)", imp)], steg: [R`Impuls $= (${st} - ${prev})/${tb} \approx ${f(imp, 3)}$ %.`, imp > 0 ? R`Positiv impuls: ekspansiv finanspolitikk.` : R`Negativ impuls: kontraktiv finanspolitikk.`] },
   { t: R`Er bruken i tråd med handlingsregelen? Drøft kort.`, steg: [st > 0.03 * fond ? R`Strukturelt underskudd ${st} er over 3 % av fondet (${f(0.03 * fond, 0)}): bruken er høyere enn regelen tilsier.` : R`Strukturelt underskudd ${st} er under 3 % av fondet (${f(0.03 * fond, 0)}): bruken er innenfor regelen.`, R`Regelen gjelder over tid; avvik kan forsvares i en lavkonjunktur, men i en høykonjunktur bør bruken heller ligge under.`, R`Hensyn: fondet kan falle kraftig, og F11 peker på at det kan være klokt å sikte under 3 % i normale tider.`] }
  ] };
});

mal("m10-gjeld", "M10", [0], 3, "modell", "Gjeldsdynamikk og bærekraft", u => {
  const b = pick(u, [60, 80, 100, 120]), r = pick(u, [2, 3, 4]), g = pick(u, [1, 1.5, 2]), s = pick(u, [0, 0.5, 1]);
  const sst = (r - g) / 100 * b, bn = b + (r - g) / 100 * b - s, bex = b * (1 + r / 100) / (1 + g / 100) - s;
  return { intro: R`Et land har statsgjeld lik $${b}$ % av BNP. Realrenta på gjelden er $${f(r)}$ %, realveksten $${f(g)}$ %, og primæroverskuddet er $${f(s)}$ % av BNP. Bruk $b_{t+1} = b_t(1 + r)/(1 + g) - s \approx b_t + (r - g)b_t - s$.`,
  deler: [
   { t: R`Hvor stort primæroverskudd trengs for stabil gjeldsandel (tilnærmet)?`, svar: [S("s (% av BNP)", sst)], steg: [R`$s = (r - g)b = ${f((r - g) / 100)}\cdot ${b} = ${f(sst)}$ % av BNP.`] },
   { t: R`Finn gjeldsandelen neste år, tilnærmet og eksakt.`, svar: [S("b tilnærmet (%)", bn), S("b eksakt (%)", bex)], steg: [R`Tilnærmet: $${b} + ${f(sst)} - ${f(s)} = ${f(bn)}$ %.`, R`Eksakt: $${b}\cdot${f(1 + r / 100, 3)}/${f(1 + g / 100, 3)} - ${f(s)} \approx ${f(bex)}$ %.`] },
   { t: R`Forklar hvorfor forholdet mellom rente og vekst er så viktig, og hvorfor Norge står annerledes.`, steg: [R`Er $r > g$, vokser gjeldsandelen av seg selv uten primæroverskudd; er $r < g$, kan små primærunderskudd tåles.`, R`Stigende renter (som under eurokrisen) kan gjøre høy gjeld uholdbar og kreve kraftig innstramming.`, R`Norge har lav netto statsgjeld fordi SPU er langt større enn bruttogjelden.`] }
  ] };
});

/* ===================== M2, M11, M12, M13, M4, M0 ===================== */
mal("m2-bnp", "M2", [0, 1], 3, "modell", "BNP med tre metoder", u => {
  const P1 = pick(u, [800, 900, 1000]), I1 = pick(u, [300, 350, 400]), P2 = pick(u, [600, 700]), I2 = pick(u, [200, 250]);
  const bnp = P1 - I1 + P2 - I2, C = Math.round(bnp * pick(u, [0.45, 0.5])), I = Math.round(bnp * 0.2), G = Math.round(bnp * 0.25), X = Math.round(bnp * pick(u, [0.35, 0.4])), Q = C + I + G + X - bnp;
  const L = Math.round(bnp * 0.55), KS = Math.round(bnp * 0.15), PS = Math.round(bnp * 0.1), DR = bnp - L - KS - PS;
  return { intro: R`En økonomi har to næringer. Næring 1 har produksjonsverdi $${P1}$ og produktinnsats $${I1}$; næring 2 har $${P2}$ og $${I2}$. Anvendelsene er $C = ${C}$, $I = ${I}$, $G = ${G}$ og $X = ${X}$. Lønnskostnadene er $${L}$, kapitalslitet $${KS}$ og netto produktskatter $${PS}$.`,
  deler: [
   { t: R`Finn BNP med produksjonsmetoden.`, svar: [S("BNP", bnp)], steg: [R`Bearbeidingsverdi: $(${P1} - ${I1}) + (${P2} - ${I2}) = ${bnp}$.`] },
   { t: R`Finn importen $Q$ slik at anvendelsesmetoden gir samme BNP.`, svar: [S("Q", Q)], steg: [R`$BNP = C + I + G + X - Q \Rightarrow Q = ${C} + ${I} + ${G} + ${X} - ${bnp} = ${Q}$.`] },
   { t: R`Finn driftsresultatet med inntektsmetoden, og netto nasjonalprodukt.`, svar: [S("Driftsresultat", DR), S("NNP", bnp - KS)], steg: [R`$BNP = $ lønn $+$ driftsresultat $+$ kapitalslit $+$ netto produktskatter.`, R`Driftsresultat $= ${bnp} - ${L} - ${KS} - ${PS} = ${DR}$.`, R`NNP $= BNP - $ kapitalslit $= ${bnp - KS}$.`] },
   { t: R`Påvirker (i) kjøp av en brukt bil og (ii) en ny sykehusbygning BNP? Begrunn.`, steg: [R`(i) Nei: bilen ble produsert og talt med tidligere; kjøpet er bare et eierskifte (en eventuell forhandlermargin er en tjeneste som telles).`, R`(ii) Ja: ny produksjon, føres som offentlig investering i $G$ (bruttoinvestering).`] }
  ] };
});

mal("m11-oblig", "M11", [1], 3, "modell", "Obligasjoner: kurs og effektiv rente", u => {
  const c = pick(u, [3, 4, 5]), r = pick(u, [3, 4, 5, 6]), r2 = r + 1, P1 = 1000 * (1 + c / 100) / (1 + r / 100);
  const P2 = c * 10 / (1 + r / 100) + 1000 * (1 + c / 100) / (1 + r / 100) ** 2, P2b = c * 10 / (1 + r2 / 100) + 1000 * (1 + c / 100) / (1 + r2 / 100) ** 2, Pk = pick(u, [960, 980, 990, 1010]), eff = (1000 * (1 + c / 100) / Pk - 1) * 100;
  return { intro: R`En obligasjon har pålydende 1000 kr og årlig kupongrente $${c}$ % (kupong $${c * 10}$ kr, utbetalt ved slutten av hvert år). Markedsrenta er $${r}$ %.`,
  deler: [
   { t: R`Finn kursen på en ettårig obligasjon.`, svar: [S("Kurs", P1)], steg: [R`Kurs $= (1000 + ${c * 10})/${f(1 + r / 100, 2)} \approx ${f(P1)}$ kr.`] },
   { t: R`Finn kursen på en toårig obligasjon, og kursen hvis markedsrenta stiger til $${r2}$ %.`, svar: [S("Kurs", P2), S("Kurs etter renteøkning", P2b)], steg: [R`$${c * 10}/${f(1 + r / 100)} + ${1000 + c * 10}/${f(1 + r / 100)}^2 \approx ${f(P2)}$.`, R`Med $${r2}$ %: $\approx ${f(P2b)}$. Kursen faller når renta stiger, fordi den faste kontantstrømmen diskonteres hardere.`] },
   { t: R`Du kjøper den ettårige obligasjonen for $${Pk}$ kr. Hva er effektiv rente?`, svar: [S("Effektiv rente (%)", eff)], steg: [R`Effektiv rente løser $${Pk} = ${1000 + c * 10}/(1 + r_e)$: $r_e = ${1000 + c * 10}/${Pk} - 1 \approx ${f(eff)}$ %.`] },
   { t: R`Forklar forskjellen på å finansiere seg med obligasjonslån og med aksjer.`, steg: [R`Obligasjon: gjeld med avtalt rente og løpetid; långiver får fast betaling og har fortrinn ved konkurs.`, R`Aksje: egenkapital; eieren får utbytte og verdistigning, men ingen garanti, og bærer risikoen først.`] }
  ] };
});

mal("m12-real", "M12", [1, 2], 3, "modell", "Reell valutakurs og kjøpekraftsparitet", u => {
  const E0 = pick(u, [10, 10.5, 11]), dE = pick(u, [-5, -3, 3, 5, 8]), E1 = E0 * (1 + dE / 100), ps = pick(u, [2, 3]), p = pick(u, [3, 4, 5]);
  const apx = dE + ps - p, ex = ((1 + dE / 100) * (1 + ps / 100) / (1 + p / 100) - 1) * 100;
  return { intro: R`Kronekursen mot euro går fra $${f(E0)}$ til $${f(E1, 3)}$ kr per euro. Prisene i euroområdet stiger med $${ps}$ % og i Norge med $${p}$ %. Realvalutakursen er $R = EP^*/P$.`,
  deler: [
   { t: R`Finn den prosentvise endringen i $E$. Ble krona sterkere eller svakere?`, svar: [S("ΔE/E (%)", dE)], steg: [R`$(${f(E1, 3)} - ${f(E0)})/${f(E0)} = ${f(dE)}$ %.`, dE > 0 ? R`Høyere $E$: flere kroner per euro, svakere krone (depresiering).` : R`Lavere $E$: færre kroner per euro, sterkere krone (appresiering).`] },
   { t: R`Finn endringen i realvalutakursen, tilnærmet og eksakt.`, svar: [S("ΔR/R tilnærmet (%)", apx), S("ΔR/R eksakt (%)", ex)], steg: [R`Tilnærmet: $\Delta E/E + \pi^* - \pi = ${f(dE)} + ${ps} - ${p} = ${f(apx)}$ %.`, R`Eksakt: $(1 + \Delta E/E)(1 + \pi^*)/(1 + \pi) - 1 \approx ${f(ex)}$ %.`, apx > 0 ? R`$R$ øker: bedre kostnadsmessig konkurranseevne for Norge.` : R`$R$ faller: svekket kostnadsmessig konkurranseevne.`] },
   { t: R`Hva sier kjøpekraftsparitet (KKP), og hvorfor holder den dårlig på kort sikt?`, steg: [R`KKP: like varer koster det samme i felles valuta, så $R$ er konstant på lang sikt; Big Mac-indeksen er en enkel test.`, R`På kort sikt drives kursen av renteforskjeller, risikovilje og oljepris; mange varer og tjenester handles ikke internasjonalt, og prisene er stive.`] }
  ] };
});

mal("m13-vekst", "M13", [0, 2], 2, "modell", "Vekst per innbygger og doblingstid", u => {
  const g = pick(u, [2, 2.5, 3, 3.5]), n = pick(u, [0.5, 1, 1.5]), T = pick(u, [20, 30, 40]);
  const gp = g - n, dob = 70 / gp, lvl = (Math.pow(1 + g / 100, T) / Math.pow(1 + n / 100, T)) * 100;
  return { intro: R`BNP vokser med $${f(g)}$ % per år, og befolkningen med $${f(n)}$ % per år.`,
  deler: [
   { t: R`Finn veksten i BNP per innbygger (tilnærmet) og doblingstiden med 70-regelen.`, svar: [S("Vekst per innbygger (%)", gp), S("Doblingstid (år)", dob)], steg: [R`$g_{Y/N} \approx ${f(g)} - ${f(n)} = ${f(gp)}$ %.`, R`Doblingstid $\approx 70/${f(gp)} \approx ${f(dob, 1)}$ år.`] },
   { t: R`BNP per innbygger er 100 i dag. Hva er det om $${T}$ år (eksakt)?`, svar: [S("Nivå", lvl)], steg: [R`$100\cdot\big(${f(1 + g / 100, 3)}/${f(1 + n / 100, 3)}\big)^{${T}} \approx ${f(lvl, 1)}$.`] },
   { t: R`Hvorfor krever varig vekst i BNP per innbygger teknologisk fremgang?`, steg: [R`Mer realkapital per arbeider gir avtakende avkastning; investeringene må etter hvert bare dekke kapitalslitet.`, R`Varig vekst krever at produktiviteten (teknologi, organisering, humankapital) øker.`, R`Institusjoner og tillit påvirker hvor godt ressursene brukes og om det lønner seg å investere og innovere.`] }
  ] };
});

mal("m4-rente", "M4", [0, 1], 3, "modell", "Konsum, investering og renta", u => {
  const zc = pick(u, [100, 150]), c1 = pick(u, [0.6, 0.7, 0.8]), c2 = pick(u, [10, 15, 20]), zi = pick(u, [80, 100]), b1 = pick(u, [0.1, 0.15]), b2 = pick(u, [15, 20, 25]);
  const Y = pick(u, [2000, 2500]), T = pick(u, [500, 600]), i = pick(u, [3, 4]), pe = pick(u, [2, 2.5]), di = pick(u, [0.5, 1]);
  const r = i - pe, C = zc + c1 * (Y - T) - c2 * r, I = zi + b1 * Y - b2 * r;
  return { intro: R`$C = z^C + c_1(Y - T) - c_2(i - \pi^e)$ og $I = z^I + b_1Y - b_2(i - \pi^e)$, med $z^C = ${zc}$, $c_1 = ${f(c1)}$, $c_2 = ${c2}$, $z^I = ${zi}$, $b_1 = ${f(b1)}$, $b_2 = ${b2}$. I dag er $Y = ${Y}$, $T = ${T}$, $i = ${f(i)}$ % og $\pi^e = ${f(pe)}$ %.`,
  deler: [
   { t: R`Finn realrenta, konsumet og investeringene.`, svar: [S("r (%)", r), S("C", C), S("I", I)], steg: [R`$r = ${f(i)} - ${f(pe)} = ${f(r)}$.`, R`$C = ${zc} + ${f(c1)}\cdot${Y - T} - ${c2}\cdot${f(r)} = ${f(C)}$.`, R`$I = ${zi} + ${f(b1)}\cdot${Y} - ${b2}\cdot${f(r)} = ${f(I)}$.`] },
   { t: R`Renta øker med $${f(di)}$ prosentpoeng og $\pi^e$ er uendret. Finn den direkte virkningen på $C$ og $I$ (for gitt $Y$).`, svar: [S("ΔC", -c2 * di), S("ΔI", -b2 * di)], steg: [R`$\Delta C = -c_2\Delta i = ${f(-c2 * di)}$ og $\Delta I = -b_2\Delta i = ${f(-b2 * di)}$.`, R`I Keynes-modellen ville dette i neste omgang gi lavere $Y$ og ytterligere fall via multiplikatoren.`] },
   { t: R`Tolk $c_2$: hvilke effekter av en renteøkning ligger bak, og hvorfor er nettoeffekten negativ?`, steg: [R`Substitusjonseffekt: høyere realrente gjør det mer lønnsomt å spare og utsette konsum.`, R`Inntektseffekt: for nettosparere øker renteinntekten (mer konsum); for låntakere øker rentekostnaden (mindre konsum).`, R`Norske husholdninger har mye gjeld med flytende rente, så inntektseffekten forsterker substitusjonseffekten: $c_2 > 0$.`] }
  ] };
});

mal("m0-komp", "M0", [0, 1, 2, 3, 4], 2, "modell", "Løs en modell og bruk tilvekstform", u => {
  const c1 = pick(u, [0.6, 0.75, 0.8]), t = pick(u, [0.2, 0.25]), zc = pick(u, [50, 100]), zt = pick(u, [20, 40]), G = pick(u, [300, 400]), dG = pick(u, [10, 20]);
  const D = 1 - c1 * (1 - t), Y = (zc - c1 * zt + G) / D, dY = dG / D;
  return { intro: R`Modell: $Y = C + G$, $C = z^C + c_1(Y - T)$, $T = z^T + tY$, med $z^C = ${zc}$, $z^T = ${zt}$, $G = ${G}$, $c_1 = ${f(c1)}$ og $t = ${f(t)}$.`,
  deler: [
   { t: R`Hvilke variabler er endogene og eksogene, og er modellen determinert?`, steg: [R`Endogene: $Y$, $C$, $T$. Eksogene: $z^C$, $z^T$, $G$. Parametere: $c_1$, $t$.`, R`Tre ligninger og tre endogene: determinert.`] },
   { t: R`Løs modellen for $Y$ og finn tallverdien.`, svar: [S("Y", Y)], steg: [R`$Y = z^C + c_1(Y - z^T - tY) + G \Rightarrow Y[1 - c_1(1-t)] = z^C - c_1z^T + G$.`, R`$Y = (${zc} - ${f(c1 * zt)} + ${G})/${f(D, 3)} \approx ${f(Y)}$.`] },
   { t: R`Skriv løsningen på tilvekstform og finn $\Delta Y$ når $\Delta G = ${dG}$. Begrunn fortegnet.`, svar: [S("ΔY", dY)], steg: [R`$\Delta Y = (\Delta z^C - c_1\Delta z^T + \Delta G)/[1 - c_1(1-t)]$.`, R`$\Delta Y = ${dG}/${f(D, 3)} \approx ${f(dY)}$.`, R`Positivt fordi $0 < c_1 < 1$ og $0 < t < 1$ gir $0 < c_1(1-t) < 1$, så nevneren er positiv.`] }
  ] };
});

/* ===================== Faste eksamensoppgaver: kortsvar og drøfting ===================== */
const FAST = [];
const fast = (id, mod, goals, niva, type, tittel, intro, deler) => FAST.push({ id, mod, goals, niva, type, tittel, intro, deler });

fast("k-penger-hr-rente", "M9", [0], 2, "kortsvar", "Kortsvar: penger, handlingsregelen og styringsrenten",
 R`Svar kort og presist, som i oppgave 1 på eksamen (ca. 5–8 linjer per spørsmål).`,
 [{ t: R`Hvilke funksjoner har penger?`, steg: [R`Betalingsmiddel: aksepteres i bytte, løser kravet om dobbelt sammenfall av behov.`, R`Regneenhet: priser i samme enhet gjør verdier sammenlignbare.`, R`Verdioppbevaringsmiddel: flytter kjøpekraft over tid, forutsetter lav inflasjon.`] },
  { t: R`Hva er handlingsregelen for finanspolitikken?`, steg: [R`Bruken av oljepenger måles ved det strukturelle oljekorrigerte underskuddet.`, R`Den skal over tid følge forventet realavkastning av SPU, anslått til 3 %.`, R`Avvik er tillatt for å jevne ut svingninger i økonomien.`] },
  { t: R`Hvordan påvirker styringsrenten rentene bankene tilbyr?`, steg: [R`Styringsrenten (foliorenten) er renta bankene får på innskudd i Norges Bank, innenfor en rentekorridor.`, R`Den styrer pengemarkedsrentene, fordi bankene ikke vil låne ut til andre banker billigere enn de får i Norges Bank, eller låne dyrere enn D-lånsrenten.`, R`Bankenes utlåns- og innskuddsrenter følger pengemarkedsrentene, med raskt gjennomslag i Norge fordi de fleste lån har flytende rente.`] }]);

fast("k-mk-potensielt", "M3", [0, 1, 3], 2, "kortsvar", "Kortsvar: marginalkostnad og potensielt BNP",
 R`Svar kort og presist.`,
 [{ t: R`Hva er marginalkostnad, og hvordan henger den sammen med prisen bedriftene setter?`, steg: [R`Marginalkostnad: kostnaden ved å produsere én enhet til, lik lønn delt på marginalproduktiviteten til arbeid.`, R`Med monopolistisk konkurranse er prisen et påslag på marginalkostnaden, $P = (1+\mu)MC$.`, R`Påslaget er større jo mindre priselastisk etterspørselen er.`, R`Siden prisen er over marginalkostnaden, tjener bedriftene på å selge mer til gitt pris, og produksjonen kan følge etterspørselen på kort sikt.`] },
  { t: R`Hva er potensielt BNP, og hva er BNP-gapet?`, steg: [R`Potensielt BNP: produksjonen når ledigheten er lik likevektsledigheten, forenlig med stabil inflasjon.`, R`BNP-gap $= (Y - Y^n)/Y^n$; positivt gap betyr høykonjunktur og press.`, R`Okuns lov: positivt gap går sammen med ledighet under likevektsledigheten.`] }]);

fast("k-valuta", "M12", [0, 1, 3], 3, "kortsvar", "Kortsvar: kronekursen og fast kurs",
 R`Svar kort og presist.`,
 [{ t: R`Hva bestemmer kronekursen på kort sikt?`, steg: [R`Tilbud og etterspørsel etter kroner.`, R`Renteforskjellen mot utlandet: høyere norsk rente gjør det mer attraktivt å plassere i kroner, sterkere krone.`, R`Oljeprisen og risikovilje: krona svekkes typisk ved uro og fallende oljepris.`, R`Forventninger om framtidig kurs.`] },
  { t: R`Hva er forskjellen på nominell og reell valutakurs?`, steg: [R`Nominell $E$: kroner per enhet utenlandsk valuta.`, R`Reell $R = EP^*/P$: prisnivået ute relativt til hjemme i felles valuta.`, R`Høyere $R$ betyr bedre kostnadsmessig konkurranseevne.`] },
  { t: R`Hvorfor kan et land ikke ha både fast valutakurs, fri kapitalflyt og selvstendig pengepolitikk?`, steg: [R`Med fri kapitalflyt flytter kapital seg dit avkastningen er høyest.`, R`Setter landet renta under utlandets, selger investorer valutaen; for å holde kursen fast må renta følge utlandets.`, R`Altså må ett av de tre målene gis opp (det umulige triangelet).`] }]);

fast("k-finanskrise", "M11", [2, 3], 3, "kortsvar", "Bankenes sårbarhet og finanskrisen",
 R`Svar kort og presist.`,
 [{ t: R`Hvorfor er banker sårbare?`, steg: [R`Løpetidstransformasjon: kortsiktige innskudd finansierer langsiktige lån.`, R`Hvis mange innskytere vil ta ut samtidig (innskuddsflukt), har banken ikke likvide midler.`, R`Høy gjeldsgrad: små tap på utlån kan spise opp egenkapitalen.`] },
  { t: R`Beskriv kort forløpet i finanskrisen 2008–09 og hva den lærte oss om regulering.`, steg: [R`Boligboble i USA og utlån til låntakere med lav betjeningsevne, pakket i verdipapirer.`, R`Fall i boligprisene ga tap, tillit forsvant og bankene sluttet å låne til hverandre (Lehman Brothers).`, R`Kredittinnstramming smittet over til realøkonomien: kraftig fall i investeringer og BNP verden over.`, R`Lærdom: strengere egenkapital- og likviditetskrav, makrotilsyn og motsykliske buffere.`] }]);

fast("d-eksport", "M14", [0, 1, 2], 4, "drøfting", "Drøfting: liten åpen økonomi med eksportsvikt",
 R`Norge rammes av en kraftig nedgang i etterspørselen etter norsk eksport. Ledigheten øker, og inflasjonen er nær målet. Drøft hvilke virkemidler myndighetene kan bruke, med fordeler og ulemper.`,
 [{ t: R`Diagnose: hva slags sjokk er dette, og hva skjer hvis ingen gjør noe?`, steg: [R`Negativt etterspørselssjokk: lavere $X$ gir lavere produksjon via multiplikatoren, lavere investeringer og konsum.`, R`Ledigheten øker, lønnsveksten og etter hvert inflasjonen dempes; ingen målkonflikt for sentralbanken.`, R`Automatiske stabilisatorer svekker budsjettet og demper fallet.`] },
  { t: R`Pengepolitikk: hva gjør Norges Bank, og gjennom hvilke kanaler?`, steg: [R`Renta settes ned (renteregelen: lavere gap og inflasjon).`, R`Etterspørselskanalen: lavere realrente gir mer konsum og investering.`, R`Valutakanalen: svakere krone styrker konkurranseevnen og demper eksportfallet, men løfter importprisene.`, R`Forventningskanalen; begrensninger: nullgrensen, høy gjeld og boligpriser.`] },
  { t: R`Finanspolitikk: hvilke tiltak, og hvilke hensyn?`, steg: [R`La de automatiske stabilisatorene virke (ikke stram inn).`, R`Målrettede tiltak mot rammede næringer og regioner, omstilling og kompetanse (strukturledighet).`, R`Handlingsregelen åpner for økt bruk i nedgang; men tidsetterslep, vanskelig å reversere, og ekspansiv finanspolitikk kan gi sterkere krone.`] },
  { t: R`Konklusjon: rollefordeling og liten åpen økonomi.`, steg: [R`Pengepolitikken er førstelinjeforsvaret; finanspolitikken støtter når sjokket er stort eller skjevt fordelt.`, R`I en liten åpen økonomi er valutakanalen viktig, og en del av stimulansen lekker ut via import.`, R`Er eksportfallet varig, trengs omstilling, ikke bare stabilisering.`] }]);

fast("d-stagflasjon", "M14", [0, 1], 4, "drøfting", "Drøfting: inflasjon over målet og svak økonomi",
 R`Inflasjonen har lenge vært over målet på grunn av høye energipriser og svak krone, samtidig som veksten er svak og ledigheten stiger. Du er sentralbanksjef. Drøft hva du bør gjøre med renta.`,
 [{ t: R`Diagnose med IS–RR–PK.`, steg: [R`Kostnadssjokk: PK og RR skifter opp; BNP faller og inflasjonen stiger (stagflasjon).`, R`Målkonflikt: renta kan ikke stabilisere både inflasjon og produksjon.`] },
  { t: R`Argumenter for å heve renta.`, steg: [R`Inflasjon over målet lenge kan løsne forventningene; da skifter PK opp igjen og blir dyrere å få ned.`, R`Troverdighet: å vise at målet gjelder demper lønns- og prisspiral.`, R`Høyere rente styrker krona og demper importert inflasjon.`] },
  { t: R`Argumenter for å holde renta eller heve forsiktig.`, steg: [R`Er sjokket midlertidig og forventningene forankret, kan banken se gjennom det (fleksibel inflasjonsstyring).`, R`Høyere rente forsterker nedgangen og ledigheten (hysterese), og rammer husholdninger med mye gjeld.`, R`Renta virker med tidsetterslep; energiprisene kan snu før effekten kommer.`] },
  { t: R`Konklusjon.`, steg: [R`Avveiningen avhenger av forventningene, hvor varig sjokket er og hvor svak økonomien er.`, R`Et typisk svar: moderat innstramming og tydelig kommunikasjon om at inflasjonen skal ned over tid, mens finanspolitikken kan skjerme de mest utsatte målrettet.`] }]);

fast("d-hoykonj", "M14", [0, 1, 2], 4, "drøfting", "Drøfting: høykonjunktur og stramt arbeidsmarked",
 R`Ledigheten er rekordlav, bedriftene melder om mangel på arbeidskraft, og lønnsveksten tiltar. Regjeringen vurderer å øke bruken av oljepenger for å finansiere nye satsinger. Drøft.`,
 [{ t: R`Hva sier modellene om situasjonen?`, steg: [R`Positivt BNP-gap og ledighet under $u^n$: økende lønns- og prisvekst (PK).`, R`Norges Bank vil heve renta (renteregelen), som styrker krona.`] },
  { t: R`Konsekvenser av økt oljepengebruk nå.`, steg: [R`Mer press i arbeidsmarkedet og høyere inflasjon; renta må opp mer (finanspolitikk og pengepolitikk drar i hver sin retning).`, R`Sterkere krone og høyere kostnader svekker konkurranseutsatt sektor (hollandsk syke).`, R`Prosyklisk: handlingsregelen gjelder over tid, og i høykonjunktur bør bruken heller være under 3 %.`] },
  { t: R`Alternativer og konklusjon.`, steg: [R`Prioriter innenfor uendret ramme, eller utsett satsinger til presset avtar.`, R`Tilbudssidetiltak: arbeidsinnvandring, kompetanse, høyere sysselsetting demper presset.`, R`God rollefordeling: finanspolitikken bør ikke gjøre jobben vanskeligere for pengepolitikken.`] }]);

fast("d-fastkurs", "M12", [3, 4], 4, "drøfting", "Drøfting: fast kurs, flytende kurs eller valutaunion",
 R`Drøft fordeler og ulemper for Norge ved å gå over fra flytende kronekurs til fast kurs mot euro, eller å bli med i euroen.`,
 [{ t: R`Fordeler med fast kurs eller valutaunion.`, steg: [R`Mindre valutausikkerhet for handel og investeringer; lavere transaksjonskostnader i en union.`, R`Kan gi et troverdig nominelt anker for inflasjonen.`] },
  { t: R`Ulemper.`, steg: [R`Med fri kapitalflyt må renta følge utlandets: selvstendig pengepolitikk forsvinner.`, R`Norske sjokk (oljepris) er ofte annerledes enn i euroområdet; krona fungerer som støtdemper.`, R`Mer av stabiliseringen må tas av finanspolitikken og lønnsdannelsen.`] },
  { t: R`Historikk og konklusjon.`, steg: [R`Norge hadde fastkursregimer fram til 1992 og gikk gradvis over til inflasjonsmål og flytende kurs (formelt 2001).`, R`Konklusjon: for en råvareeksportør med asymmetriske sjokk taler mye for flytende kurs, men svaret avhenger av vekten på stabilitet i kursen mot fleksibilitet.`] }]);

fast("d-vekst", "M13", [0, 1], 3, "drøfting", "Drøfting: hva skaper vekst og velstand?",
 R`Hvorfor er noen land rike og andre fattige? Drøft rollen til kapital, kompetanse, teknologi og institusjoner.`,
 [{ t: R`Kildene til vekst i BNP per innbygger.`, steg: [R`Realkapital per arbeider, men med avtakende avkastning.`, R`Humankapital: utdanning og ferdigheter.`, R`Teknologi og effektiv organisering (totalfaktorproduktivitet), som er kilden til varig vekst.`] },
  { t: R`Institusjoner og tillit.`, steg: [R`Eiendomsrett, rettsstat og lite korrupsjon gjør det lønnsomt å investere og innovere.`, R`Tillit senker transaksjonskostnader og gjør samarbeid lettere.`, R`Eksempler: sammenligning av nabostater med ulike institusjoner (Nord- og Sør-Korea).`] }]);

fast("k-bnp-velferd", "M2", [3], 2, "kortsvar", "BNP som velferdsmål",
 R`Svar kort og presist.`,
 [{ t: R`Hvorfor er BNP et ufullstendig mål på velferd?`, steg: [R`Fritid, ubetalt arbeid i hjemmet og svart arbeid telles ikke.`, R`Miljøskader og utarming av naturressurser trekkes ikke fra.`, R`Fordelingen av inntekt kommer ikke fram; BNP per innbygger sier lite om de fleste.`, R`Likevel er BNP godt korrelert med mange velferdsmål og nyttig for konjunkturanalyse.`] },
  { t: R`Hvorfor brukes BNP for Fastlands-Norge?`, steg: [R`Olje- og gassproduksjonen svinger med priser og felt og sier lite om aktiviteten i resten av økonomien.`, R`Fastlands-BNP gir et bedre bilde av konjunkturene og av grunnlaget for handlingsregelen.`] }]);

fast("k-parametre", "M4", [0, 2], 2, "kortsvar", "Parametertolkning i konsum- og investeringsfunksjonen",
 R`Gi en kort økonomisk tolkning, slik sensor ber om i modelloppgavene.`,
 [{ t: R`Tolk $c_1$ og $b_1$.`, steg: [R`$c_1$: marginal konsumtilbøyelighet, hvor mye konsumet øker når disponibel inntekt øker med én krone; høy for likviditetsbeskrankede husholdninger.`, R`$b_1$: hvor mye investeringene øker når produksjonen øker; bedriftene trenger mer kapasitet og har bedre inntjening og finansiering.`] },
  { t: R`Hvorfor gjør forventninger etterspørselen ustabil?`, steg: [R`$z^C$ og $z^I$ fanger opp forventninger om framtidig inntekt og lønnsomhet.`, R`Forventningene kan svinge raskt (tillit, usikkerhet), og investeringer kan utsettes.`, R`Multiplikatoren forsterker svingningene.`] }]);

window.BANKMAL = MAL; window.BANKFAST = FAST;
})();
