// Treningsgenerator: uendelig mange regneoppgaver per modul, med nye tall hver gang.
// Hver generator returnerer { title, q, fields: [{ label, ans, unit?, tol? }], sol }.
// q og sol er HTML med LaTeX. Bruk "< " med mellomrom i LaTeX.
// Moduler med lite regning får i tillegg begrepsspørsmål fra begrepslisten (se app.js).
window.DRILL = (function () {
  const R = (a, b, s = 1) => { const n = Math.round((b - a) / s); return +(a + s * Math.floor(Math.random() * (n + 1))).toFixed(6); };
  const P = arr => arr[Math.floor(Math.random() * arr.length)];
  const S = () => (Math.random() < 0.5 ? -1 : 1);
  const f = (x, d = 2) => { const v = Math.round(x * 10 ** d) / 10 ** d; return (Object.is(v, -0) ? 0 : v).toLocaleString("nb-NO", { maximumFractionDigits: d }); };
  const sg = x => (x >= 0 ? "+" + f(x) : f(x));

  // ---------- M0 ----------
  const M0 = [
    () => { const a = R(80, 200, 5), b = +(a * (1 + R(-8, 12, 0.5) / 100)).toFixed(2), p = (b - a) / a * 100;
      return { title: "Prosentvis endring", q: `En indeks går fra ${f(a)} til ${f(b)}. Hvor mange prosent endret den seg?`,
        fields: [{ label: "Endring (%)", ans: p }], sol: `$\\dfrac{${f(b)} - ${f(a)}}{${f(a)}}\\cdot 100 = ${f(p)}\\,\\%$.` }; },
    () => { const r1 = R(1, 6, 0.25), r2 = +(r1 + S() * R(0.25, 1.5, 0.25)).toFixed(2), pp = r2 - r1, pc = pp / r1 * 100;
      return { title: "Prosent og prosentpoeng", q: `Renta går fra ${f(r1)} % til ${f(r2)} %. Finn endringen i prosentpoeng og i prosent.`,
        fields: [{ label: "Prosentpoeng", ans: pp }, { label: "Prosent", ans: pc }], sol: `Prosentpoeng: $${f(r2)} - ${f(r1)} = ${f(pp)}$. Prosent: $${f(pp)}/${f(r1)}\\cdot 100 = ${f(pc)}\\,\\%$.` }; },
    () => { const a = R(20, 80, 5), b = R(0.3, 0.7, 0.1), c = R(1, 4, 0.5), d = R(1, 4, 0.5), e = R(0.01, 0.05, 0.01);
      const Y = (a - c * d) / (1 - b + c * e), i = d + e * Y;
      return { title: "Løs et ligningssystem", q: `$Y = ${f(a)} + ${f(b)}Y - ${f(c)}i$ og $i = ${f(d)} + ${f(e)}Y$. Finn $Y$ og $i$.`,
        fields: [{ label: "Y", ans: Y }, { label: "i", ans: i }], sol: `Sett inn $i$: $Y = ${f(a)} + ${f(b)}Y - ${f(c)}(${f(d)} + ${f(e)}Y)$, så $Y(1 - ${f(b)} + ${f(c * e, 3)}) = ${f(a - c * d)}$ og $Y = ${f(Y)}$. Da er $i = ${f(d)} + ${f(e)}\\cdot ${f(Y)} = ${f(i)}$.` }; },
    () => { const b = R(-3, 4, 0.5) || 2, c = R(-3, 3, 0.5) || -1, dx = R(-5, 5, 1) || 2, dz = R(-5, 5, 1) || 1, dy = b * dx + c * dz;
      return { title: "Tilvekstform", q: `$y = ${R(1, 20)} + ${f(b)}x ${c >= 0 ? "+" : "-"} ${f(Math.abs(c))}z$. Finn $\\Delta y$ når $\\Delta x = ${f(dx)}$ og $\\Delta z = ${f(dz)}$.`,
        fields: [{ label: "Δy", ans: dy }], sol: `$\\Delta y = ${f(b)}\\cdot(${f(dx)}) ${c >= 0 ? "+" : "-"} ${f(Math.abs(c))}\\cdot(${f(dz)}) = ${f(dy)}$. Konstantleddet faller bort.` }; },
    () => { const Yn = R(1800, 3000, 50), Y = +(Yn * (1 + R(-4, 4, 0.5) / 100)).toFixed(0), g = (Y - Yn) / Yn * 100;
      return { title: "BNP-gap", q: `Faktisk BNP er ${f(Y, 0)} og potensielt BNP ${f(Yn, 0)}. Hva er BNP-gapet i prosent?`,
        fields: [{ label: "Gap (%)", ans: g }], sol: `$\\dfrac{${f(Y, 0)} - ${f(Yn, 0)}}{${f(Yn, 0)}}\\cdot 100 = ${f(g)}\\,\\%$. ${g > 0 ? "Positivt: høykonjunktur." : g < 0 ? "Negativt: lavkonjunktur." : "Null: normal kapasitetsutnytting."}` }; },
    () => { const c1 = P([0.5, 0.6, 0.7, 0.75, 0.8]), n = P([2, 3, 4]); let s = 0; for (let k = 0; k <= n; k++) s += c1 ** k; const tot = 1 / (1 - c1), sh = s / tot * 100;
      return { title: "Multiplikatoren som rekke", q: `$c_1 = ${f(c1)}$. Hvor mange prosent av den totale multiplikatoreffekten er nådd etter den direkte effekten og ${n} konsumrunder?`,
        fields: [{ label: "Andel (%)", ans: sh }], sol: `Totalt $1/(1-${f(c1)}) = ${f(tot)}$. De første leddene: $${Array.from({ length: n + 1 }, (_, k) => f(c1 ** k, 4)).join(" + ")} = ${f(s, 4)}$. Andel: $${f(s, 4)}/${f(tot, 4)} = ${f(sh)}\\,\\%$.` }; }
  ];
  M0.push(() => { const g = R(2, 12, 0.5), pi = R(0.5, 6, 0.5), ex = ((1 + g / 100) / (1 + pi / 100) - 1) * 100;
    return { title: "Realvekst", q: `Nominelt BNP vokser ${f(g)} % og prisene ${f(pi)} %. Hva er realveksten (eksakt)?`,
      fields: [{ label: "Realvekst (%)", ans: ex }], sol: `$\\dfrac{1 + ${f(g / 100, 4)}}{1 + ${f(pi / 100, 4)}} - 1 = ${f(ex / 100, 4)}$, altså ${f(ex)} %. Tilnærmet: $${f(g)} - ${f(pi)} = ${f(g - pi)}$ %.` }; });

  // ---------- M2 ----------
  const M2 = [
    () => { const r = R(60, 200, 10), w1 = Math.round(r * R(0.4, 0.8, 0.05)), F = r + R(100, 400, 10), w2 = Math.round((F - r) * R(0.5, 0.8, 0.05));
      return { title: "BNP med tre metoder", q: `Bedrift A lager råvarer for ${r} uten produktinnsats og betaler ${w1} i lønn. Bedrift B kjøper alle råvarene og lager ferdigvarer for ${F}, som husholdningene kjøper. B betaler ${w2} i lønn. Finn BNP, bearbeidingsverdien i B og samlet overskudd.`,
        fields: [{ label: "BNP", ans: F }, { label: "Bearbeidingsverdi B", ans: F - r }, { label: "Samlet overskudd", ans: F - w1 - w2 }],
        sol: `Produksjon: $${r} + (${F} - ${r}) = ${F}$. Anvendelse: konsum $= ${F}$. Inntekt: lønn $${w1} + ${w2} = ${w1 + w2}$, overskudd $${F} - ${w1 + w2} = ${F - w1 - w2}$.` }; },
    () => { const L0 = R(4000, 6000, 100), v = R(-2, 5, 0.5), p = R(0, 8, 0.5), F1 = Math.round(L0 * (1 + v / 100)), L1 = Math.round(F1 * (1 + p / 100)), dfl = 100 * L1 / F1;
      return { title: "Volum, pris og deflator", q: `BNP var ${L0} i år 0 (basisår). I år 1 var BNP ${L1} i løpende priser og ${F1} i år 0-priser. Finn volumveksten, BNP-deflatoren i år 1 og prisveksten.`,
        fields: [{ label: "Volumvekst (%)", ans: (F1 / L0 - 1) * 100 }, { label: "Deflator (år 0 = 100)", ans: dfl }, { label: "Prisvekst (%)", ans: dfl - 100 }],
        sol: `Volum: $${F1}/${L0} - 1 = ${f((F1 / L0 - 1) * 100)}\\,\\%$. Deflator: $100\\cdot ${L1}/${F1} = ${f(dfl)}$, altså ${f(dfl - 100)} % prisvekst.` }; },
    () => { const C = R(1000, 1600, 50), I = R(300, 600, 25), G = R(400, 700, 25), X = R(400, 900, 50), Q = R(400, 900, 50), Y = C + I + G + X - Q, ask = P(["Y", "I"]);
      return ask === "Y" ? { title: "Realligningen", q: `$C = ${C}$, $I = ${I}$, $G = ${G}$, $X = ${X}$ og $Q = ${Q}$. Finn BNP.`, fields: [{ label: "Y", ans: Y }], sol: `$Y = C + I + G + X - Q = ${C} + ${I} + ${G} + ${X} - ${Q} = ${Y}$.` }
        : { title: "Realligningen", q: `$Y = ${Y}$, $C = ${C}$, $G = ${G}$, $X = ${X}$ og $Q = ${Q}$. Hvor store er realinvesteringene?`, fields: [{ label: "I", ans: I }], sol: `$I = Y - C - G - X + Q = ${Y} - ${C} - ${G} - ${X} + ${Q} = ${I}$.` }; },
    () => { const Y = R(3000, 5000, 100), C = Math.round(Y * R(0.4, 0.55, 0.01)), G = Math.round(Y * R(0.2, 0.3, 0.01)), I = Math.round(Y * R(0.15, 0.25, 0.01)), S = Y - C - G, NX = S - I;
      return { title: "Sparing og driftsbalanse", q: `$Y = ${Y}$, $C = ${C}$, $G = ${G}$ og $I = ${I}$. Finn samlet sparing $S = Y - C - G$ og nettoeksporten $X - Q$.`,
        fields: [{ label: "S", ans: S }, { label: "X − Q", ans: NX }], sol: `$S = ${Y} - ${C} - ${G} = ${S}$. Fra $S = I + (X - Q)$: $X - Q = ${S} - ${I} = ${NX}$.${NX > 0 ? " Landet sparer mer enn det investerer og har overskudd mot utlandet." : ""}` }; }
  ];

  // ---------- M3 ----------
  const M3 = [
    () => { const W = R(200, 500, 10), mpl = R(1, 5, 0.5), m = R(10, 40, 5), mc = W / mpl;
      return { title: "Marginalkostnad og pris", q: `Timelønnen er ${W} kr, og én ekstra time gir ${f(mpl)} enheter. Påslaget er ${m} %. Finn marginalkostnaden og prisen.`,
        fields: [{ label: "MC (kr)", ans: mc }, { label: "Pris (kr)", ans: mc * (1 + m / 100) }], sol: `$MC = W/MPL = ${W}/${f(mpl)} = ${f(mc)}$. $P = ${f(1 + m / 100)}\\cdot ${f(mc)} = ${f(mc * (1 + m / 100))}$.` }; },
    () => { const e = P([2, 3, 4, 5, 6, 8, 11, 21]), mk = (e / (e - 1) - 1) * 100;
      return { title: "Påslag og elastisitet", q: `Med konstant priselastisitet gir profittmaksimering $P = \\frac{\\varepsilon}{\\varepsilon - 1}MC$. Hvor stort er påslaget (i %) når $\\varepsilon = ${e}$?`,
        fields: [{ label: "Påslag (%)", ans: mk }], sol: `$\\frac{${e}}{${e - 1}} = ${f(e / (e - 1), 4)}$, så påslaget er ${f(mk)} %. Mer elastisk etterspørsel gir lavere påslag.` }; }
  ];

  // ---------- M4 ----------
  const M4 = [
    () => { const zC = R(100, 300, 25), c1 = P([0.6, 0.7, 0.75, 0.8]), c2 = R(5, 30, 5), Y = R(800, 1500, 50), T = R(100, 400, 25), i = R(1, 6, 0.5), pe = R(0, 4, 0.5), C = zC + c1 * (Y - T) - c2 * (i - pe);
      return { title: "Konsumfunksjonen", q: `$C = ${zC} + ${f(c1)}(Y - T) - ${c2}(i - \\pi^e)$ med $Y = ${Y}$, $T = ${T}$, $i = ${f(i)}$ og $\\pi^e = ${f(pe)}$. Finn $C$. Hvor mye endres $C$ hvis renta øker med 1 prosentpoeng?`,
        fields: [{ label: "C", ans: C }, { label: "ΔC", ans: -c2 }], sol: `$C = ${zC} + ${f(c1)}\\cdot ${Y - T} - ${c2}\\cdot ${f(i - pe)} = ${f(C)}$. $\\Delta C = -c_2\\Delta i = -${c2}$.` }; },
    () => { const b1 = P([0.05, 0.1, 0.15, 0.2]), b2 = R(5, 25, 5), dY = R(-100, 100, 10) || 50, di = R(-1.5, 1.5, 0.25) || 0.5, dI = b1 * dY - b2 * di;
      return { title: "Investeringsfunksjonen", q: `$I = z^I + ${f(b1)}Y - ${b2}(i - \\pi^e)$. BNP endres med ${dY} og renta med ${f(di)} prosentpoeng ($\\pi^e$ uendret). Finn $\\Delta I$.`,
        fields: [{ label: "ΔI", ans: dI }], sol: `$\\Delta I = ${f(b1)}\\cdot(${dY}) - ${b2}\\cdot(${f(di)}) = ${f(dI)}$.` }; }
  ];

  // ---------- M5 ----------
  const p5 = () => { let c1, t, b1, a, M; do { c1 = P([0.6, 0.7, 0.75, 0.8, 0.85]); t = P([0.2, 0.25, 0.3, 0.4]); b1 = P([0, 0.05, 0.1]); a = P([0.1, 0.2, 0.25, 0.3]); M = 1 - c1 * (1 - t) - b1 + a; } while (M < 0.3); return { c1, t, b1, a, M }; };
  const par5 = p => `$c_1 = ${f(p.c1)}$, $t = ${f(p.t)}$, $b_1 = ${f(p.b1)}$, $a = ${f(p.a)}$`;
  const M5 = [
    () => { const c1 = P([0.5, 0.6, 0.75, 0.8, 0.9]), what = P(["G", "T"]), d = S() * R(10, 100, 10), dY = what === "G" ? d / (1 - c1) : -c1 * d / (1 - c1);
      return { title: "Enkel Keynes-modell", q: `$Y = C + I + G$, $C = z^C + c_1(Y - T)$ med $c_1 = ${f(c1)}$ og eksogene $I$, $G$, $T$. ${what === "G" ? "Offentlig bruk" : "Skattene"} endres med ${d}. Finn $\\Delta Y$.`,
        fields: [{ label: "ΔY", ans: dY }], sol: what === "G" ? `$\\Delta Y = \\dfrac{\\Delta G}{1 - c_1} = \\dfrac{${d}}{${f(1 - c1)}} = ${f(dY)}$.` : `$\\Delta Y = \\dfrac{-c_1\\Delta T}{1 - c_1} = \\dfrac{-${f(c1)}\\cdot(${d})}{${f(1 - c1)}} = ${f(dY)}$.` }; },
    () => { const p = p5();
      return { title: "Multiplikatoren i åpen økonomi", q: `Modell 3 med ${par5(p)}. Finn nevneren $M = 1 - c_1(1-t) - b_1 + a$ og multiplikatoren $1/M$.`,
        fields: [{ label: "M", ans: p.M, tol: 0.006 }, { label: "1/M", ans: 1 / p.M }], sol: `$M = 1 - ${f(p.c1)}\\cdot ${f(1 - p.t)} - ${f(p.b1)} + ${f(p.a)} = ${f(p.M, 4)}$, multiplikator $= ${f(1 / p.M)}$.` }; },
    () => { const p = p5(), k = P(["X", "zI", "G", "zT"]), d = S() * R(10, 80, 10);
      const dY = k === "zT" ? -p.c1 * d / p.M : d / p.M, dT = (k === "zT" ? d : 0) + p.t * dY, dB = dT - (k === "G" ? d : 0), dQ = p.a * dY;
      const nm = { X: "$\\Delta X", zI: "$\\Delta z^I", G: "$\\Delta G", zT: "$\\Delta z^T" }[k];
      return { title: "Sjokk i modell 3", q: `Modell 3 med ${par5(p)}. ${nm} = ${d}$. Finn $\\Delta Y$, $\\Delta T$, $\\Delta B$ og $\\Delta Q$.`,
        fields: [{ label: "ΔY", ans: dY }, { label: "ΔT", ans: dT }, { label: "ΔB", ans: dB }, { label: "ΔQ", ans: dQ }],
        sol: `$M = ${f(p.M, 4)}$. $\\Delta Y = \\dfrac{${k === "zT" ? `-c_1\\Delta z^T` : nm.slice(1)}}{M} = \\dfrac{${k === "zT" ? `-${f(p.c1)}\\cdot(${d})` : d}}{${f(p.M, 4)}} = ${f(dY)}$.<br>$\\Delta T = ${k === "zT" ? `${d} + ` : ""}${f(p.t)}\\cdot(${f(dY)}) = ${f(dT)}$. $\\Delta B = \\Delta T${k === "G" ? ` - \\Delta G` : ""} = ${f(dB)}$. $\\Delta Q = ${f(p.a)}\\cdot(${f(dY)}) = ${f(dQ)}$.` }; },
    () => { const p = p5(), dz = -R(10, 60, 5), dG = -dz, dzT = dz / p.c1;
      return { title: "Stabilisering: G eller skatt?", q: `Modell 3 med ${par5(p)}. Investeringene faller: $\\Delta z^I = ${dz}$. Hvor mye må $G$ økes, alternativt $z^T$ endres, for å holde $\\Delta Y = 0$? Finn budsjettvirkningen i hvert tilfelle.`,
        fields: [{ label: "ΔG", ans: dG }, { label: "ΔB med G", ans: dz }, { label: "Δz^T", ans: dzT }, { label: "ΔB med skatt", ans: dzT }],
        sol: `$\\Delta Y = 0 \\Rightarrow \\Delta T = t\\cdot 0 = 0$ fra inntektsleddet. Med $G$: $\\Delta G = -\\Delta z^I = ${dG}$, $\\Delta B = -\\Delta G = ${dz}$. Med skatt: $-c_1\\Delta z^T + \\Delta z^I = 0 \\Rightarrow \\Delta z^T = ${dz}/${f(p.c1)} = ${f(dzT)}$, $\\Delta B = \\Delta z^T = ${f(dzT)}$. Skatteletten svekker budsjettet mest.` }; },
    () => { const p = p5(), dz = -R(10, 60, 5), den = 1 - p.c1 - p.b1 + p.a, dY = dz / den, dYa = dz / p.M;
      return { title: "Budsjettbalansemål", q: `Modell 3 med ${par5(p)}. $\\Delta z^I = ${dz}$. Finn $\\Delta Y$ uten politikk, og $\\Delta Y$ når $z^T$ brukes til å holde budsjettet i balanse.`,
        fields: [{ label: "ΔY uten politikk", ans: dYa }, { label: "ΔY med budsjettmål", ans: dY }],
        sol: `Uten politikk: $${dz}/${f(p.M, 4)} = ${f(dYa)}$. Med budsjettmål: $\\Delta Y = \\dfrac{\\Delta z^I}{1 - c_1 - b_1 + a} = \\dfrac{${dz}}{${f(den, 4)}} = ${f(dY)}$. Den automatiske stabilisatoren settes ut av spill.` }; },
    () => { const m = P([1.25, 1.5, 2, 2.5, 4, 5]);
      return { title: "Finn c₁ fra multiplikatoren", q: `I den enkleste Keynes-modellen er multiplikatoren for $G$ lik ${f(m)}. Finn $c_1$ og skattemultiplikatoren.`,
        fields: [{ label: "c₁", ans: 1 - 1 / m, tol: 0.006 }, { label: "Skattemultiplikator", ans: -(1 - 1 / m) * m }], sol: `$1/(1-c_1) = ${f(m)} \\Rightarrow c_1 = 1 - 1/${f(m)} = ${f(1 - 1 / m, 3)}$. Skattemultiplikator: $-c_1/(1-c_1) = ${f(-(1 - 1 / m) * m)}$.` }; },
    () => { let c1, b1; do { c1 = P([0.5, 0.6, 0.7, 0.75]); b1 = P([0.05, 0.1, 0.15, 0.2]); } while (1 - c1 - b1 < 0.1); const dz = -R(5, 50, 5), den = 1 - c1 - b1, dS = b1 * dz / den;
      return { title: "Spareparadokset", q: `Modell 2 (lukket, eksogen $T$, $I = z^I + b_1Y$) med $c_1 = ${f(c1)}$, $b_1 = ${f(b1)}$. Husholdningene vil spare mer: $\\Delta z^C = ${dz}$. Finn $\\Delta Y$ og endringen i privat sparing $\\Delta S$.`,
        fields: [{ label: "ΔY", ans: dz / den }, { label: "ΔS", ans: dS }], sol: `$\\Delta Y = ${dz}/${f(den)} = ${f(dz / den)}$. $\\Delta S = \\Delta I = b_1\\Delta Y = ${f(b1)}\\cdot(${f(dz / den)}) = ${f(dS)}$. Sparingen faller.` }; }
  ];

  // ---------- M6 ----------
  const M6 = [
    () => { const N = R(2600, 2900, 10), U = R(60, 140, 5), u = U / (N + U) * 100;
      return { title: "Ledighetsraten", q: `Det er ${N} tusen sysselsatte og ${U} tusen arbeidsledige. Hva er arbeidsstyrken og ledighetsraten?`,
        fields: [{ label: "Arbeidsstyrke (tusen)", ans: N + U }, { label: "Ledighet (%)", ans: u }], sol: `Arbeidsstyrke: $${N} + ${U} = ${N + U}$. Ledighet: $${U}/${N + U}\\cdot 100 = ${f(u)}\\,\\%$.` }; },
    () => { const L = R(2700, 3000, 10), u = R(2, 6, 0.1), U = L * u / 100;
      return { title: "Antall ledige", q: `Arbeidsstyrken er ${L} tusen personer og AKU-ledigheten ${f(u, 1)} %. Hvor mange er ledige?`,
        fields: [{ label: "Ledige (tusen)", ans: U }], sol: `$${L}\\cdot ${f(u / 100, 3)} = ${f(U, 1)}$ tusen.` }; }
  ];

  // ---------- M7 ----------
  const M7 = [
    () => { const pe = R(1.5, 3, 0.5), b = P([0.2, 0.3, 0.4, 0.5]), g = R(-3, 3, 0.5), z = P([0, 0, 0.5, 1, -0.5]), pi = pe + b * g + z;
      return { title: "Phillips-kurven", q: `$\\pi = \\pi^e + \\beta\\cdot\\text{gap} + z^\\pi$ med $\\pi^e = ${f(pe)}$, $\\beta = ${f(b)}$, BNP-gap $= ${f(g)}$ % og $z^\\pi = ${f(z)}$. Finn inflasjonen.`,
        fields: [{ label: "π (%)", ans: pi }], sol: `$\\pi = ${f(pe)} + ${f(b)}\\cdot(${f(g)}) + ${f(z)} = ${f(pi)}$ %.` }; },
    () => { const p0 = R(1.5, 3, 0.5), b = P([0.3, 0.4, 0.5]), g = P([-2, -1, 1, 2, 3]), n = P([2, 3, 4, 5]), pn = p0 + n * b * g;
      return { title: "Adaptive forventninger", q: `$\\pi_t = \\pi_{t-1} + \\beta\\cdot\\text{gap}$ (adaptive forventninger), $\\pi_0 = ${f(p0)}$, $\\beta = ${f(b)}$. Gapet holdes på ${g} % i ${n} år. Hva er inflasjonen i år ${n}?`,
        fields: [{ label: `π i år ${n}`, ans: pn }], sol: `Hvert år endres inflasjonen med $\\beta\\cdot\\text{gap} = ${f(b * g)}$. Etter ${n} år: $${f(p0)} + ${n}\\cdot ${f(b * g)} = ${f(pn)}$ %. Et varig gap gir stadig endret inflasjon: PK er loddrett på lang sikt.` }; },
    () => { const pe = R(1.5, 3, 0.5), b = P([0.25, 0.4, 0.5]), tgt = R(1, 5, 0.5), g = (tgt - pe) / b;
      return { title: "Hvilket gap gir målet?", q: `$\\pi^e = ${f(pe)}$, $\\beta = ${f(b)}$, $z^\\pi = 0$. Hvilket BNP-gap gir en inflasjon på ${f(tgt)} %?`,
        fields: [{ label: "Gap (%)", ans: g }], sol: `$${f(tgt)} = ${f(pe)} + ${f(b)}\\cdot\\text{gap} \\Rightarrow \\text{gap} = (${f(tgt)} - ${f(pe)})/${f(b)} = ${f(g)}$ %.` }; }
  ];

  // ---------- M8 ----------
  const p8 = () => { const c1 = P([0.5, 0.6, 0.7]), t = P([0.2, 0.25, 0.3]), b1 = P([0, 0.05, 0.1]); return { c1, t, b1, M: 1 - c1 * (1 - t) - b1, h: P([1, 1.5, 2, 3]), d1: P([1.2, 1.5, 2]), d2: P([0.25, 0.5, 1]), be: P([0.3, 0.4, 0.5]) }; };
  const M8 = [
    () => { const d1 = P([1.2, 1.5, 2]), d2 = P([0.25, 0.5, 1]), ps = 2, pi = R(0, 5, 0.5), g = R(-2, 2, 0.5), zi = P([3, 3.5, 4]), i = d1 * (pi - ps) + d2 * g + zi;
      return { title: "Renteregelen", q: `$i = d_1(\\pi - \\pi^*) + d_2\\cdot\\text{gap} + z^i$ med $d_1 = ${f(d1)}$, $d_2 = ${f(d2)}$, $\\pi^* = 2$, $z^i = ${f(zi)}$. Finn renta når $\\pi = ${f(pi)}$ og gapet er ${f(g)} %.`,
        fields: [{ label: "i (%)", ans: i }], sol: `$i = ${f(d1)}(${f(pi)} - 2) + ${f(d2)}\\cdot(${f(g)}) + ${f(zi)} = ${f(i)}$ %.` }; },
    () => { const p = p8();
      return { title: "Helningen på IS", q: `IS med $c_1 = ${f(p.c1)}$, $t = ${f(p.t)}$, $b_1 = ${f(p.b1)}$ og $h = c_2 + b_2 = ${f(p.h)}$ (BNP-gap i %). Finn $M = 1 - c_1(1-t) - b_1$ og helningen $\\Delta i/\\Delta Y$ langs IS.`,
        fields: [{ label: "M", ans: p.M, tol: 0.006 }, { label: "Δi/ΔY", ans: -p.M / p.h, tol: 0.006 }], sol: `$M = 1 - ${f(p.c1)}\\cdot ${f(1 - p.t)} - ${f(p.b1)} = ${f(p.M, 3)}$. Helning $= -M/h = ${f(-p.M / p.h, 3)}$.` }; },
    () => { const p = p8(), k = P(["zI", "zC", "G", "zT", "ps", "zp", "zi", "pe"]), sz = k === "ps" ? -P([0.5, 1]) : k === "pe" || k === "zi" ? S() * P([0.5, 1]) : S() * P([1, 2, 3]);
      const dA = k === "zI" || k === "zC" || k === "G" ? sz : k === "zT" ? -p.c1 * sz : 0, dpe = k === "pe" ? sz : 0, dps = k === "ps" ? sz : 0, dzp = k === "zp" ? sz : 0, dzi = k === "zi" ? sz : 0;
      const K = p.d1 * p.be + p.d2, den = p.M + p.h * K;
      const dY = (dA + p.h * (1 - p.d1) * dpe + p.h * p.d1 * dps - p.h * p.d1 * dzp - p.h * dzi) / den;
      const di = p.d1 * (dpe - dps) + p.d1 * dzp + K * dY + dzi, dpi = dpe + p.be * dY + dzp;
      const nm = { zI: "\\Delta z^I", zC: "\\Delta z^C", G: "\\Delta G", zT: "\\Delta z^T", ps: "\\Delta\\pi^*", zp: "\\Delta z^\\pi", zi: "\\Delta z^i", pe: "\\Delta\\pi^e" }[k];
      return { title: "IS–RR–PK: sjokk", q: `IS–RR–PK (BNP-gap i %, $Y^n = 100$): $M = ${f(p.M, 3)}$, $h = ${f(p.h)}$, $d_1 = ${f(p.d1)}$, $d_2 = ${f(p.d2)}$, $\\beta = ${f(p.be)}$${k === "zT" ? `, $c_1 = ${f(p.c1)}$` : ""}. Sjokk: $${nm} = ${f(sz)}$. Finn $\\Delta Y$, $\\Delta i$ og $\\Delta\\pi$.`,
        fields: [{ label: "ΔY", ans: dY, tol: 0.02 }, { label: "Δi", ans: di, tol: 0.02 }, { label: "Δπ", ans: dpi, tol: 0.02 }],
        sol: `$k = d_1\\beta + d_2 = ${f(K, 3)}$, nevner $M + hk = ${f(den, 3)}$.<br>$$\\Delta Y = \\frac{\\Delta A + h(1-d_1)\\Delta\\pi^e + hd_1\\Delta\\pi^* - hd_1\\Delta z^\\pi - h\\Delta z^i}{M + hk} = \\frac{${f(dA + p.h * (1 - p.d1) * dpe + p.h * p.d1 * dps - p.h * p.d1 * dzp - p.h * dzi, 3)}}{${f(den, 3)}} = ${f(dY, 3)}$$${dA ? `(${k === "zT" ? `$\\Delta A = -c_1\\Delta z^T = ${f(dA)}$` : `$\\Delta A = ${f(dA)}$`})<br>` : ""}$\\Delta i = d_1(\\Delta\\pi^e - \\Delta\\pi^*) + d_1\\Delta z^\\pi + k\\Delta Y + \\Delta z^i = ${f(di, 3)}$. $\\Delta\\pi = \\Delta\\pi^e + \\beta\\Delta Y + \\Delta z^\\pi = ${f(dpi, 3)}$.` }; },
    () => { const p = p8(), d = S() * P([1, 2, 3, 4]), K = p.d1 * p.be + p.d2, fx = d / p.M, rr = d / (p.M + p.h * K);
      return { title: "Fast rente eller renteregel?", q: `Etterspørselssjokk $\\Delta A = ${d}$. $M = ${f(p.M, 3)}$, $h = ${f(p.h)}$, $d_1 = ${f(p.d1)}$, $d_2 = ${f(p.d2)}$, $\\beta = ${f(p.be)}$. Finn $\\Delta Y$ med fast rente og med renteregel.`,
        fields: [{ label: "ΔY fast rente", ans: fx }, { label: "ΔY renteregel", ans: rr, tol: 0.02 }], sol: `Fast rente: $${d}/${f(p.M, 3)} = ${f(fx)}$. Renteregel: $${d}/(${f(p.M, 3)} + ${f(p.h)}\\cdot ${f(K, 3)}) = ${f(rr, 3)}$. Renteregelen demper ${f((1 - rr / fx) * 100, 0)} % av utslaget.` }; }
  ];

  // ---------- M9 ----------
  const M9 = [
    () => { const i = R(0, 6, 0.25), pe = R(-2, 5, 0.5), r = i - pe;
      return { title: "Realrente (Fisher)", q: `Nominell rente ${f(i)} %, forventet inflasjon ${f(pe)} %. Hva er forventet realrente?`,
        fields: [{ label: "r (%)", ans: r }], sol: `$r \\approx i - \\pi^e = ${f(i)} - (${f(pe)}) = ${f(r)}$ %.${pe < 0 ? " Med deflasjon blir realrenta høy selv med lav nominell rente." : ""}` }; },
    () => { const P0 = R(100, 140, 0.5), pi = R(-1, 8, 0.5), P1 = +(P0 * (1 + pi / 100)).toFixed(2);
      return { title: "Inflasjon fra KPI", q: `KPI var ${f(P0)} i fjor og ${f(P1)} i år. Hva var inflasjonen?`, fields: [{ label: "π (%)", ans: (P1 / P0 - 1) * 100 }], sol: `$(${f(P1)} - ${f(P0)})/${f(P0)}\\cdot 100 = ${f((P1 / P0 - 1) * 100)}$ %.` }; },
    () => { const L = R(1, 5, 0.5) * 1e6, pi = R(1, 6, 0.5), n = P([5, 10, 20]), real = L / (1 + pi / 100) ** n;
      return { title: "Inflasjon og gjeld", q: `Et lån på ${f(L / 1e6, 1)} millioner kroner skal betales tilbake om ${n} år. Inflasjonen er ${f(pi)} % i året. Hva er lånet verdt i dagens kroner (millioner)?`,
        fields: [{ label: "Realverdi (mill.)", ans: real / 1e6, tol: 0.01 }], sol: `$${f(L / 1e6, 1)}/${f(1 + pi / 100, 3)}^{${n}} = ${f(real / 1e6, 3)}$ millioner. Inflasjon flytter formue fra långiver til låntaker.` }; }
  ];

  // ---------- M10 ----------
  const M10 = [
    () => { const F = R(15000, 22000, 500);
      return { title: "Handlingsregelen", q: `SPU er verdt ${F.toLocaleString("nb-NO")} milliarder kroner. Hvor mye kan brukes etter handlingsregelen (3 %)?`, fields: [{ label: "Mrd. kr", ans: 0.03 * F }], sol: `$0{,}03\\cdot ${F} = ${f(0.03 * F, 0)}$ milliarder, målt ved det strukturelle oljekorrigerte underskuddet.` }; },
    () => { const t = P([0.3, 0.35, 0.4, 0.45]), dY = -R(20, 120, 10);
      return { title: "Automatisk budsjettsvekkelse", q: `Nettoskattene er $T = z^T + tY$ med $t = ${f(t)}$. BNP faller med ${-dY} milliarder. Hvor mye svekkes budsjettbalansen automatisk?`, fields: [{ label: "ΔB", ans: t * dY }], sol: `$\\Delta B = t\\Delta Y = ${f(t)}\\cdot(${dY}) = ${f(t * dY)}$. Dette er de automatiske stabilisatorene i arbeid, ikke økt bruk av oljepenger.` }; }
  ];

  // ---------- M11 ----------
  const M11 = [
    () => { const N = 1000, c = R(20, 60, 5), Pp = R(940, 1020, 5), r = ((N + c) / Pp - 1) * 100;
      return { title: "Effektiv rente (1 år)", q: `En obligasjon med pålydende 1000 og kupong ${c} forfaller om ett år. Kursen er ${Pp}. Hva er den effektive renta?`, fields: [{ label: "Rente (%)", ans: r }], sol: `$${N + c}/${Pp} - 1 = ${f(r)}\\,\\%$.` }; },
    () => { const c = R(20, 60, 5), r = R(2, 7, 0.5), pv = c / (1 + r / 100) + (1000 + c) / (1 + r / 100) ** 2;
      return { title: "Obligasjonskurs (2 år)", q: `Toårig obligasjon, pålydende 1000, årlig kupong ${c}. Markedsrenta er ${f(r)} %. Finn kursen.`, fields: [{ label: "Kurs", ans: pv }], sol: `$${c}/${f(1 + r / 100, 3)} + ${1000 + c}/${f(1 + r / 100, 3)}^2 = ${f(pv)}$. ${c / 10 < r ? "Kupongen er lavere enn markedsrenta, så kursen er under pari." : "Kupongen er minst like høy som markedsrenta, så kursen er på eller over pari."}` }; },
    () => { const A = 100, E = R(4, 12, 0.5), L = R(1, Math.min(E - 0.5, 6), 0.5), r = (E - L) / (A - L) * 100;
      return { title: "Egenkapital og tap", q: `En bank har eiendeler på ${A} og egenkapital på ${f(E)}. Den taper ${f(L)} på utlån. Finn ny egenkapital og ny egenkapitalandel.`,
        fields: [{ label: "Egenkapital", ans: E - L }, { label: "Andel (%)", ans: r }], sol: `Egenkapital $${f(E)} - ${f(L)} = ${f(E - L)}$. Eiendeler $${A} - ${f(L)} = ${f(A - L)}$. Andel $= ${f(r)}\\,\\%$.` }; }
  ];

  // ---------- M12 ----------
  const M12 = [
    () => { const E = R(9.5, 12.5, 0.1), Ps = R(95, 115, 1), Pn = R(95, 120, 1), Rr = E * Ps / Pn;
      return { title: "Realvalutakurs", q: `$E = ${f(E)}$ kr per euro, $P^* = ${Ps}$ og $P = ${Pn}$. Finn $R = EP^*/P$.`, fields: [{ label: "R", ans: Rr }], sol: `$R = ${f(E)}\\cdot ${Ps}/${Pn} = ${f(Rr)}$.` }; },
    () => { const e = R(-6, 6, 0.5), ps = R(0, 5, 0.5), p = R(0, 6, 0.5), r = e + ps - p;
      return { title: "Endring i realvalutakursen", q: `Kronekursen $E$ endres ${f(e)} %, utenlandske priser ${f(ps)} % og norske priser ${f(p)} %. Hva er (tilnærmet) prosentvis endring i $R$? Bedres konkurranseevnen?`,
        fields: [{ label: "ΔR (%)", ans: r }], sol: `$\\%\\Delta R \\approx \\%\\Delta E + \\%\\Delta P^* - \\%\\Delta P = ${f(e)} + ${f(ps)} - ${f(p)} = ${f(r)}$ %. ${r > 0 ? "Økt R: bedre kostnadsmessig konkurranseevne." : r < 0 ? "Lavere R: svekket konkurranseevne." : "Uendret."}` }; },
    () => { const pn = R(55, 90, 1), pu = R(4.5, 6.5, 0.1), E = R(9.5, 12, 0.1), kkp = pn / pu, ov = (kkp / E - 1) * 100;
      return { title: "Big Mac-indeksen", q: `En Big Mac koster ${pn} kr i Norge og ${f(pu)} dollar i USA. Kursen er ${f(E)} kr per dollar. Finn KKP-kursen og hvor mye kronen er over- (+) eller undervurdert (−).`,
        fields: [{ label: "KKP-kurs", ans: kkp }, { label: "Overvurdering (%)", ans: ov }], sol: `KKP: $${pn}/${f(pu)} = ${f(kkp)}$ kr per dollar. $${f(kkp)}/${f(E)} - 1 = ${f(ov)}\\,\\%$. ${ov > 0 ? "Burgeren er dyrere i Norge målt i dollar, så kronen er overvurdert." : "Kronen er undervurdert."}` }; }
  ];

  // ---------- M13 ----------
  const M13 = [
    () => { const g = P([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 7]), ex = Math.log(2) / Math.log(1 + g / 100);
      return { title: "Doblingstid", q: `BNP per innbygger vokser ${f(g)} % i året. Hvor mange år tar det å doble den (eksakt)?`, fields: [{ label: "År", ans: ex, tol: 0.3 }], sol: `$\\ln 2/\\ln(${f(1 + g / 100, 3)}) = ${f(ex, 1)}$ år. 70-regelen: $70/${f(g)} = ${f(70 / g, 1)}$.` }; },
    () => { const a = P([0.25, 0.3, 0.35]), gY = R(1, 4, 0.1), gK = R(1, 5, 0.1), gN = R(-0.5, 2, 0.1), gA = gY - a * gK - (1 - a) * gN;
      return { title: "Vekstregnskap", q: `$g_Y = \\alpha g_K + (1-\\alpha)g_N + g_A$ med $\\alpha = ${f(a)}$. $g_Y = ${f(gY, 1)}$ %, $g_K = ${f(gK, 1)}$ % og $g_N = ${f(gN, 1)}$ %. Finn $g_A$.`,
        fields: [{ label: "g_A (%)", ans: gA }], sol: `$g_A = ${f(gY, 1)} - ${f(a)}\\cdot ${f(gK, 1)} - ${f(1 - a)}\\cdot(${f(gN, 1)}) = ${f(gA)}$ %.` }; },
    () => { const g = R(0.5, 4, 0.5), n = P([10, 20, 30, 50]), lvl = 100 * (1 + g / 100) ** n;
      return { title: "Vekst over tid", q: `BNP per innbygger er 100 i dag og vokser ${f(g)} % i året. Hvor høyt er det om ${n} år?`, fields: [{ label: "Nivå", ans: lvl }], sol: `$100\\cdot ${f(1 + g / 100, 3)}^{${n}} = ${f(lvl)}$.` }; }
  ];

  return { _h: { R, P, S, f, sg, p5, par5 }, M0, M1: [], M2, M3, M4, M5, M6, M7, M8, M9, M10, M11, M12, M13, M14: [...M5.slice(2, 5), ...M8.slice(2)] };
})();
