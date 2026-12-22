// Flere regneoppgaver for hele pensum. Hver generator gir { title, q, fields, sol, lv, exp }.
// lv: 1 = lett, 2 = middels, 3 = vanskelig. exp = utfyllende forklaring (HTML med LaTeX).
// Bruk "< " med mellomrom i LaTeX. Krever js/drill.js (DRILL._h).
(function () {
  const { R, P, S, f, p5, par5 } = DRILL._h;
  const X = (k, arr) => { DRILL[k] = (DRILL[k] || []).concat(arr); };
  const ex = (test, how, why, err) => `<p><b>Hva oppgaven tester:</b> ${test}</p><p><b>Framgangsmåte:</b> ${how}</p><p><b>Intuisjon:</b> ${why}</p>${err ? `<p><b>Vanlig feil:</b> ${err}</p>` : ""}`;

  // ---------- M1 Hva er makroøkonomi? ----------
  X("M1", [
    () => { const gY = R(0.5, 4, 0.1), gn = R(0.2, 1.5, 0.1), ex1 = ((1 + gY / 100) / (1 + gn / 100) - 1) * 100;
      return { lv: 1, title: "BNP per innbygger", q: `BNP vokser ${f(gY, 1)} % og befolkningen ${f(gn, 1)} %. Hvor mye vokser BNP per innbygger (eksakt)?`,
        fields: [{ label: "Vekst per innbygger (%)", ans: ex1 }], sol: `$\\dfrac{1 + ${f(gY / 100, 3)}}{1 + ${f(gn / 100, 3)}} - 1 = ${f(ex1, 3)}$ %. Tilnærmet ${f(gY - gn, 1)} %.`,
        exp: ex("at levestandard måles per innbygger, ikke som samlet BNP.", "BNP per innbygger er $Y/N$. Vekstfaktoren til en brøk er vekstfaktoren til telleren delt på vekstfaktoren til nevneren. Tilnærmet er veksten $g_Y - g_N$.", "Et land med rask befolkningsvekst kan ha høy BNP-vekst uten at folk flest får det bedre. Derfor sammenligner vi levestandard med BNP per innbygger (ofte justert for kjøpekraft).", "å trekke fra befolkningsveksten fra nivået i stedet for fra vekstraten.") }; },
    () => { const n = P([5, 10, 20]), g = R(0.5, 4, 0.5), A = R(100, 400, 10), B = +(A * (1 + g / 100) ** n * (1 + R(-1, 1, 0.5) / 100)).toFixed(0), gg = ((B / A) ** (1 / n) - 1) * 100;
      return { lv: 2, title: "Gjennomsnittlig årlig vekst", q: `BNP per innbygger var ${A} for ${n} år siden og er ${B} i dag. Hva er den gjennomsnittlige årlige vekstraten?`,
        fields: [{ label: "Årlig vekst (%)", ans: gg }], sol: `$\\left(\\dfrac{${B}}{${A}}\\right)^{1/${n}} - 1 = ${f(gg, 3)}$ %.`,
        exp: ex("geometrisk gjennomsnitt av vekstrater.", "løs $A(1+g)^n = B$ for $g$: $g = (B/A)^{1/n} - 1$.", "veksten akkumuleres (renters rente), så den samlede økningen delt på antall år overvurderer den årlige veksten.", "å regne $(B/A - 1)/n$, som gir for høy årlig vekst.") }; },
    () => { const w = R(2, 7, 0.1), pi = R(0.5, 6, 0.1), rw = ((1 + w / 100) / (1 + pi / 100) - 1) * 100;
      return { lv: 1, title: "Reallønnsvekst", q: `Nominell lønn øker ${f(w, 1)} % og konsumprisene ${f(pi, 1)} %. Hva er reallønnsveksten (eksakt)?`,
        fields: [{ label: "Reallønnsvekst (%)", ans: rw }], sol: `$\\dfrac{${f(1 + w / 100, 3)}}{${f(1 + pi / 100, 3)}} - 1 = ${f(rw, 3)}$ %. ${rw < 0 ? "Kjøpekraften faller." : "Kjøpekraften øker."}`,
        exp: ex("hvordan inflasjon spiser opp nominelle lønnstillegg.", "reallønn er $W/P$. Vekstfaktoren er $(1+w)/(1+\\pi)$. Tilnærmet $w - \\pi$.", "i 2022–2023 steg prisene raskere enn lønningene i Norge, slik at reallønnen falt selv om lønnsoppgjørene var høye. Frontfagsmodellen handler om at lønnsveksten skal tilpasses konkurranseutsatt sektor.", "å bruke lønnsveksten direkte som mål på kjøpekraft.") }; },
    () => { const b = R(80, 200, 5), v = +(b * (1 + R(-15, 25, 1) / 100)).toFixed(1), idx = v / b * 100;
      return { lv: 1, title: "Indeks med basisår", q: `En serie har verdien ${f(b)} i basisåret og ${f(v, 1)} i år. Hva er indeksen i år når basisåret = 100?`,
        fields: [{ label: "Indeks", ans: idx }], sol: `$100\\cdot ${f(v, 1)}/${f(b)} = ${f(idx)}$.`,
        exp: ex("å omregne en tidsserie til indeks.", "del hver verdi på verdien i basisåret og gang med 100.", "indekser gjør det lett å sammenligne utvikling i serier med ulike enheter, for eksempel BNP og sysselsetting. Indeksen minus 100 er prosentvis endring siden basisåret.", "å dele basisåret på årets verdi.") }; },
    () => { const u0 = R(2.5, 6, 0.1), u1 = +(u0 + S() * R(0.2, 1.5, 0.1)).toFixed(1), pp = u1 - u0, pc = pp / u0 * 100;
      return { lv: 1, title: "Ledighet: prosentpoeng og prosent", q: `Ledighetsraten går fra ${f(u0, 1)} % til ${f(u1, 1)} %. Finn endringen i prosentpoeng og i prosent.`,
        fields: [{ label: "Prosentpoeng", ans: pp }, { label: "Prosent", ans: pc }], sol: `$${f(u1, 1)} - ${f(u0, 1)} = ${f(pp, 1)}$ prosentpoeng. $${f(pp, 1)}/${f(u0, 1)}\\cdot 100 = ${f(pc)}$ %.`,
        exp: ex("presis språkbruk om endringer i rater.", "prosentpoeng er differansen, prosent er differansen delt på startverdien.", "ledighet, inflasjon og renter er alle rater. I konjunkturanalyse er prosentpoeng det vanlige målet.", "å si at ledigheten «økte med 0,5 %» når den økte med 0,5 prosentpoeng.") }; }
  ]);

  // ---------- M2 Nasjonalregnskapet ----------
  X("M2", [
    () => { const Y = R(4000, 6000, 100), petro = Math.round(Y * R(0.12, 0.25, 0.01)), sj = Math.round(Y * R(0.01, 0.02, 0.005)), F = Y - petro - sj;
      return { lv: 1, title: "BNP Fastlands-Norge", q: `BNP er ${Y} milliarder. Petroleumsvirksomhet og rørtransport utgjør ${petro} og utenriks sjøfart ${sj}. Finn BNP for Fastlands-Norge og andelen av BNP.`,
        fields: [{ label: "BNP Fastlands-Norge", ans: F }, { label: "Andel (%)", ans: F / Y * 100 }], sol: `$${Y} - ${petro} - ${sj} = ${F}$, som er ${f(F / Y * 100)} % av BNP.`,
        exp: ex("hvorfor Norge ser på fastlandsøkonomien.", "trekk petroleum og utenriks sjøfart fra samlet BNP.", "oljeproduksjonen bestemmes av geologi og verdensmarkedet og gir lite sysselsetting. Konjunkturer, potensielt BNP og handlingsregelen måles derfor mot BNP for Fastlands-Norge.", "å trekke fra bare olje og glemme sjøfarten.") }; },
    () => { const Y = R(4000, 6000, 100), d = Math.round(Y * R(0.12, 0.18, 0.01)), N = Y - d;
      return { lv: 1, title: "Netto nasjonalprodukt", q: `BNP er ${Y} og kapitalslitet ${d}. Finn netto nasjonalprodukt (NNP).`, fields: [{ label: "NNP", ans: N }], sol: `$NNP = BNP - \\text{kapitalslit} = ${Y} - ${d} = ${N}$.`,
        exp: ex("skillet mellom brutto og netto mål.", "trekk kapitalslitet (verdien av realkapitalen som slites eller blir foreldet) fra BNP.", "en del av produksjonen må brukes til å erstatte maskiner og bygg som slites ut. NNP er bedre som mål på hva som kan konsumeres uten å tære på kapitalen.", "å trekke fra bruttoinvesteringene i stedet for kapitalslitet.") }; },
    () => { const Y = R(4000, 6000, 100), rf = S() * R(20, 200, 10), ov = -R(10, 60, 5), BNI = Y + rf, Dis = BNI + ov;
      return { lv: 2, title: "BNI og disponibel inntekt", q: `BNP er ${Y}. Netto renter, utbytte og lønn fra utlandet er ${rf}, og netto løpende overføringer til utlandet gir ${ov}. Finn bruttonasjonalinntekten (BNI) og disponibel inntekt for Norge (brutto).`,
        fields: [{ label: "BNI", ans: BNI }, { label: "Disponibel inntekt", ans: Dis }], sol: `$BNI = ${Y} ${rf >= 0 ? "+" : "-"} ${Math.abs(rf)} = ${BNI}$. Disponibel inntekt $= ${BNI} - ${-ov} = ${Dis}$.`,
        exp: ex("forskjellen på hva som produseres i Norge og hva nordmenn får av inntekt.", "BNP + netto formues- og lønnsinntekter fra utlandet = BNI. Legg til netto løpende overføringer (bistand, overføringer fra innvandrere osv.) for å få disponibel inntekt.", "Norge har store fordringer i utlandet gjennom oljefondet, så rente- og utbytteinntektene gjør BNI høyere enn BNP. Et land med mye utenlandsk eid næringsliv har det motsatte.", "å blande BNI med BNP, eller å glemme at overføringer til utlandet er negative.") }; },
    () => { const p0a = R(10, 20, 1), p0b = R(30, 60, 5), qa0 = R(50, 100, 5), qb0 = R(20, 40, 2), qa1 = Math.round(qa0 * (1 + R(-5, 10, 1) / 100)), qb1 = Math.round(qb0 * (1 + R(-5, 10, 1) / 100)), p1a = +(p0a * (1 + R(0, 10, 1) / 100)).toFixed(1), p1b = +(p0b * (1 + R(-3, 8, 1) / 100)).toFixed(1);
      const Y0 = p0a * qa0 + p0b * qb0, Y1 = p1a * qa1 + p1b * qb1, Yr = p0a * qa1 + p0b * qb1, vg = (Yr / Y0 - 1) * 100, dfl = Y1 / Yr * 100;
      return { lv: 3, title: "Faste priser med to varer", q: `Økonomien lager to varer. År 0: A ${qa0} enheter til ${p0a} kr, B ${qb0} enheter til ${p0b} kr. År 1: A ${qa1} enheter til ${f(p1a, 1)} kr, B ${qb1} enheter til ${f(p1b, 1)} kr. Finn nominelt BNP i år 1, volumveksten (år 0-priser) og deflatoren i år 1.`,
        fields: [{ label: "BNP år 1 (løpende)", ans: Y1 }, { label: "Volumvekst (%)", ans: vg }, { label: "Deflator", ans: dfl }],
        sol: `$Y_0 = ${p0a}\\cdot ${qa0} + ${p0b}\\cdot ${qb0} = ${f(Y0)}$. $Y_1 = ${f(p1a, 1)}\\cdot ${qa1} + ${f(p1b, 1)}\\cdot ${qb1} = ${f(Y1)}$. I år 0-priser: $${p0a}\\cdot ${qa1} + ${p0b}\\cdot ${qb1} = ${f(Yr)}$. Volumvekst $${f(Yr)}/${f(Y0)} - 1 = ${f(vg)}\\,\\%$. Deflator $100\\cdot ${f(Y1)}/${f(Yr)} = ${f(dfl)}$.`,
        exp: ex("hele beregningen bak volum- og prisvekst i nasjonalregnskapet.", "1) Nominelt BNP hvert år = sum av pris ganger mengde. 2) Volum: verdsett år 1-mengdene med år 0-priser og sammenlign med år 0. 3) Deflator = løpende priser delt på faste priser ganger 100.", "når vi holder prisene fast, er det bare mengdene som kan endre verdien. Alt som da står igjen av den nominelle veksten, er prisvekst. SSB bruker kjedede indekser med skiftende basisår for å unngå at gamle priser vrir bildet.", "å bruke år 1-prisene på år 0-mengdene og år 0-prisene på år 1-mengdene om hverandre.") }; },
    () => { const S0 = R(600, 1200, 50), I = R(400, 900, 50), CA = S0 - I;
      return { lv: 1, title: "Finansiell sparing", q: `Samlet sparing i Norge er ${S0} og realinvesteringene ${I}. Hvor stor er nettofinansinvesteringen overfor utlandet (driftsbalansen)?`,
        fields: [{ label: "Driftsbalanse", ans: CA }], sol: `$S - I = ${S0} - ${I} = ${CA}$.`,
        exp: ex("at sparing kan brukes til realinvesteringer hjemme eller finansinvesteringer i utlandet.", "nettofinansinvesteringen er sparing minus realinvestering.", "positiv driftsbalanse betyr at Norge låner ut til resten av verden og bygger opp fordringer. Summen over alle land er null: noen må låne for at andre skal kunne spare.", "å legge sammen sparing og investering.") }; }
  ]);

  // ---------- M3 Produksjon og potensielt BNP ----------
  X("M3", [
    () => { const A = R(1, 3, 0.5), a = P([0.3, 0.33, 0.35]), K = R(100, 500, 50), N = R(50, 200, 10), Y = A * K ** a * N ** (1 - a);
      return { lv: 1, title: "Cobb–Douglas-produksjon", q: `$Y = AK^{\\alpha}N^{1-\\alpha}$ med $A = ${f(A)}$, $\\alpha = ${f(a)}$, $K = ${K}$ og $N = ${N}$. Finn $Y$.`,
        fields: [{ label: "Y", ans: Y }], sol: `$Y = ${f(A)}\\cdot ${K}^{${f(a)}}\\cdot ${N}^{${f(1 - a)}} = ${f(Y)}$.`,
        exp: ex("produktfunksjonen som brukes for potensielt BNP og vekstregnskap.", "sett inn tallene og regn ut potensene (bruk kalkulator).", "eksponentene summerer seg til 1, så funksjonen har konstant skalautbytte: dobles både $K$ og $N$, dobles $Y$. Men hver faktor for seg har avtakende grenseproduktivitet.", "å legge sammen bidragene i stedet for å multiplisere.") }; },
    () => { const a = P([0.3, 0.33, 0.35]), Y = R(500, 2000, 50), N = R(50, 200, 10), mpl = (1 - a) * Y / N;
      return { lv: 2, title: "Grenseproduktivitet for arbeid", q: `Med Cobb–Douglas er $MPL = (1-\\alpha)Y/N$. Finn $MPL$ når $\\alpha = ${f(a)}$, $Y = ${Y}$ og $N = ${N}$. Finn også gjennomsnittsproduktiviteten $Y/N$.`,
        fields: [{ label: "MPL", ans: mpl }, { label: "Y/N", ans: Y / N }], sol: `$MPL = ${f(1 - a)}\\cdot ${Y}/${N} = ${f(mpl)}$. $Y/N = ${f(Y / N)}$.`,
        exp: ex("forskjellen på marginal og gjennomsnittlig produktivitet.", "deriver $Y = AK^\\alpha N^{1-\\alpha}$ med hensyn på $N$: $MPL = (1-\\alpha)AK^\\alpha N^{-\\alpha} = (1-\\alpha)Y/N$.", "marginalproduktet er lavere enn gjennomsnittet fordi hver ny arbeider har mindre kapital å jobbe med. Det er marginalproduktet som bestemmer kostnaden ved å produsere én enhet til ($MC = W/MPL$).", "å bruke gjennomsnittsproduktiviteten som marginalproduktivitet.") }; },
    () => { const a = P([0.3, 0.35]), m = P([0.1, 0.2, 0.25, 0.3]), ws = (1 - a) / (1 + m) * 100;
      return { lv: 3, title: "Lønnsandel og påslag", q: `Bedriftene setter $P = (1 + m)\\,W/MPL$ med $MPL = (1-\\alpha)Y/N$. Finn lønnsandelen $WN/(PY)$ i prosent når $\\alpha = ${f(a)}$ og $m = ${f(m)}$.`,
        fields: [{ label: "Lønnsandel (%)", ans: ws }], sol: `$W/P = MPL/(1+m) = \\dfrac{(1-\\alpha)Y/N}{1+m}$, så $\\dfrac{WN}{PY} = \\dfrac{1-\\alpha}{1+m} = \\dfrac{${f(1 - a)}}{${f(1 + m)}} = ${f(ws)}$ %.`,
        exp: ex("hvordan markedsmakt fordeler inntekten mellom arbeid og kapital.", "fra prisettingen er reallønnen $MPL/(1+m)$. Gang med $N$ og del på $Y$.", "uten markedsmakt ($m = 0$) får arbeidstakerne sitt grenseprodukt, og lønnsandelen er $1-\\alpha$. Påslaget flytter inntekt til eierne (profitt). Svakere konkurranse gir altså lavere lønnsandel for gitt teknologi.", "å glemme at $MPL$ må uttrykkes med $Y/N$ før man forkorter.") }; },
    () => { const A = 1, a = 0.33, K = R(200, 400, 20), Nn = R(90, 110, 2), N = +(Nn * (1 + S() * R(0.5, 4, 0.5) / 100)).toFixed(1), Yn = A * K ** a * Nn ** (1 - a), Y = A * K ** a * N ** (1 - a), g = (Y / Yn - 1) * 100;
      return { lv: 3, title: "Potensielt BNP og gap", q: `$Y = K^{0{,}33}N^{0{,}67}$ med $K = ${K}$. Sysselsettingen ved likevektsledighet er $N^n = ${Nn}$, mens faktisk sysselsetting er $N = ${f(N, 1)}$. Finn potensielt BNP, faktisk BNP og BNP-gapet.`,
        fields: [{ label: "Yⁿ", ans: Yn }, { label: "Y", ans: Y }, { label: "Gap (%)", ans: g }],
        sol: `$Y^n = ${K}^{0{,}33}\\cdot ${Nn}^{0{,}67} = ${f(Yn)}$. $Y = ${K}^{0{,}33}\\cdot ${f(N, 1)}^{0{,}67} = ${f(Y)}$. Gap $= ${f(g)}$ %. Merk at gapet $\\approx 0{,}67\\cdot ${f((N / Nn - 1) * 100)}$ %.`,
        exp: ex("hvordan potensielt BNP er knyttet til likevektsledigheten.", "potensielt BNP er produksjonen når sysselsettingen er på sitt likevektsnivå $N^n$, med gitt kapital og teknologi. Sett inn både $N^n$ og $N$ og sammenlign.", "på kort sikt er kapitalen gitt, så konjunkturene viser seg i sysselsettingen. Et gap i sysselsettingen på $x$ % gir et BNP-gap på omtrent $(1-\\alpha)x$ %. Det er bakgrunnen for Okuns lov.", "å la kapitalen variere mellom de to beregningene.") }; }
  ]);

  // ---------- M4 Konsum og investering ----------
  X("M4", [
    () => { const Yd = R(400, 800, 10), C = Math.round(Yd * R(0.85, 0.98, 0.01)), s = (Yd - C) / Yd * 100;
      return { lv: 1, title: "Sparerate", q: `Husholdningenes disponible inntekt er ${Yd} og konsumet ${C}. Hva er spareraten?`, fields: [{ label: "Sparerate (%)", ans: s }], sol: `$(${Yd} - ${C})/${Yd}\\cdot 100 = ${f(s)}$ %.`,
        exp: ex("definisjonen av husholdningenes sparerate.", "sparing er disponibel inntekt minus konsum, og spareraten er sparingen som andel av disponibel inntekt.", "spareraten steg kraftig under pandemien fordi mulighetene til å konsumere var begrenset. Høy usikkerhet og høye renter gir også ofte høyere sparing.", "å dele på konsumet i stedet for på inntekten.") }; },
    () => { const c3 = P([0.02, 0.03, 0.04, 0.05]), dW = -R(50, 400, 50), dC = c3 * dW;
      return { lv: 1, title: "Formueseffekt", q: `Konsumet avhenger av formuen med en marginal konsumtilbøyelighet av formue på ${f(c3)}. Boligprisfall reduserer formuen med ${-dW} milliarder. Hvor mye faller konsumet?`,
        fields: [{ label: "ΔC", ans: dC }], sol: `$\\Delta C = ${f(c3)}\\cdot(${dW}) = ${f(dC)}$ milliarder.`,
        exp: ex("hvordan formue påvirker konsumet.", "gang endringen i formue med tilbøyeligheten til å konsumere av formue.", "husholdningene sprer formuen over resten av livet, så bare en liten andel brukes hvert år. Men fordi boligformuen er enorm i Norge, kan selv små tilbøyeligheter gi store konsumutslag. Boligpriser er derfor viktige for konjunkturene.", "å bruke den marginale konsumtilbøyeligheten av inntekt.") }; },
    () => { const K = R(80, 120, 5), X1 = R(40, 70, 5), r = R(2, 10, 1), npv = -K + X1 / (1 + r / 100) + X1 / (1 + r / 100) ** 2;
      return { lv: 2, title: "Nåverdi av en investering", q: `Et prosjekt koster ${K} i dag og gir ${X1} om ett år og ${X1} om to år. Realrenta er ${r} %. Finn nåverdien.`,
        fields: [{ label: "Nåverdi", ans: npv }], sol: `$-${K} + \\dfrac{${X1}}{${f(1 + r / 100, 2)}} + \\dfrac{${X1}}{${f(1 + r / 100, 2)}^2} = ${f(npv)}$. ${npv > 0 ? "Positiv: lønnsom." : "Negativ: ulønnsom."}`,
        exp: ex("hvorfor investeringene faller når renta stiger.", "diskonter hver framtidig kontantstrøm med $(1+r)^t$ og trekk fra investeringskostnaden.", "høyere rente gjør framtidige inntekter mindre verdt i dag. Prosjekter som var så vidt lønnsomme, blir ulønnsomme, og samlet investering faller. Det er dette $b_2$ i investeringsfunksjonen fanger opp.", "å diskontere med nominell rente når kontantstrømmene er i faste priser.") }; },
    () => { const pK = R(80, 120, 5), r = R(1, 6, 0.5), d = R(5, 15, 1), uc = (r + d) / 100 * pK;
      return { lv: 2, title: "Kapitalkostnad", q: `En maskin koster ${pK} (tusen kr). Realrenta er ${f(r)} % og depresieringsraten ${d} %. Hva koster det å bruke maskinen ett år?`,
        fields: [{ label: "Kapitalkostnad", ans: uc }], sol: `$(r + \\delta)\\,p_K = (${f(r / 100, 3)} + ${f(d / 100, 2)})\\cdot ${pK} = ${f(uc)}$.`,
        exp: ex("brukerkostnaden for kapital.", "kostnaden består av rentekostnaden (alternativ avkastning) pluss slitasjen: $(r + \\delta)p_K$.", "bedriften investerer helt til det marginale produktet av kapital er lik kapitalkostnaden. Høyere rente øker kostnaden og reduserer ønsket kapitalbeholdning.", "å glemme depresieringen.") }; },
    () => { const K0 = R(800, 1200, 50), d = P([0.05, 0.08, 0.1]), I = R(60, 150, 5), K1 = (1 - d) * K0 + I;
      return { lv: 1, title: "Kapitalakkumulasjon", q: `Realkapitalen er ${K0}, depresieringsraten ${f(d)} og bruttoinvesteringene ${I}. Finn kapitalen neste år og nettoinvesteringen.`,
        fields: [{ label: "K neste år", ans: K1 }, { label: "Nettoinvestering", ans: K1 - K0 }], sol: `$K_1 = (1 - ${f(d)})\\cdot ${K0} + ${I} = ${f(K1)}$. Netto: $${I} - ${f(d)}\\cdot ${K0} = ${f(K1 - K0)}$.`,
        exp: ex("forskjellen på brutto- og nettoinvestering.", "kapitalen neste periode er det som er igjen etter slitasje pluss nye investeringer: $K_{t+1} = (1-\\delta)K_t + I_t$.", "investeringene må dekke slitasjen bare for å holde kapitalen konstant. Dette er også byggeklossen i Solow-modellen.", "å trekke depresieringsraten fra investeringene i stedet for fra kapitalen.") }; }
  ]);

  // ---------- M5 Keynes ----------
  X("M5", [
    () => { const c1 = P([0.5, 0.6, 0.75, 0.8]), d = S() * R(10, 60, 5);
      return { lv: 2, title: "Balansert budsjett-multiplikator", q: `Enkleste Keynes-modell med $c_1 = ${f(c1)}$. $G$ og $T$ øker begge med ${d}. Finn $\\Delta Y$.`,
        fields: [{ label: "ΔY", ans: d }], sol: `$\\Delta Y = \\dfrac{1}{1-c_1}\\Delta G - \\dfrac{c_1}{1-c_1}\\Delta T = \\dfrac{1 - c_1}{1 - c_1}\\cdot ${d} = ${d}$.`,
        exp: ex("at en budsjettnøytral ekspansjon likevel øker produksjonen.", "legg sammen effekten av $\\Delta G$ og $\\Delta T$ med de to multiplikatorene.", "skatteøkningen reduserer bare konsumet med $c_1\\Delta T$, mens $G$ øker etterspørselen med hele $\\Delta G$. Netto øker etterspørselen med $(1-c_1)\\Delta G$, som multipliseres opp til nøyaktig $\\Delta G$. Med proporsjonale skatter og import blir resultatet annerledes.", "å tro at effektene opphever hverandre.") }; },
    () => { const c1 = P([0.6, 0.7, 0.75, 0.8]), zC = R(50, 150, 10), T = R(100, 300, 10), I = R(100, 300, 10), G = R(200, 400, 10), Y = (zC - c1 * T + I + G) / (1 - c1);
      return { lv: 1, title: "Likevekt i enkel Keynes-modell", q: `$Y = C + I + G$, $C = ${zC} + ${f(c1)}(Y - T)$, $T = ${T}$, $I = ${I}$, $G = ${G}$. Finn $Y$.`,
        fields: [{ label: "Y", ans: Y }], sol: `$Y = \\dfrac{${zC} - ${f(c1)}\\cdot ${T} + ${I} + ${G}}{1 - ${f(c1)}} = ${f(Y)}$.`,
        exp: ex("å finne likevekten i en Keynes-modell.", "sett konsumfunksjonen inn i likevektsbetingelsen, samle $Y$-leddene og løs.", "i likevekt er produksjonen lik den samlede etterspørselen. Bedriftene produserer det de får solgt; tilbudssiden og prisene holdes faste på kort sikt.", "å glemme å gange $c_1$ med $T$.") }; },
    () => { const p = p5(), dX = S() * R(10, 80, 10), dY = dX / p.M, dQ = p.a * dY, dNX = dX - dQ;
      return { lv: 2, title: "Eksportsjokk og handelsbalanse", q: `Modell 3 med ${par5(p)}. Eksporten øker: $\\Delta X = ${dX}$. Finn $\\Delta Y$, $\\Delta Q$ og endringen i handelsbalansen $\\Delta(X - Q)$.`,
        fields: [{ label: "ΔY", ans: dY }, { label: "ΔQ", ans: dQ }, { label: "Δ(X−Q)", ans: dNX }], sol: `$\\Delta Y = ${dX}/${f(p.M, 4)} = ${f(dY)}$. $\\Delta Q = ${f(p.a)}\\cdot ${f(dY)} = ${f(dQ)}$. $\\Delta(X - Q) = ${dX} - ${f(dQ)} = ${f(dNX)}$.`,
        exp: ex("hvordan et sjokk fra utlandet spres til innenlandsk aktivitet og import.", "finn $\\Delta Y$ med multiplikatoren, deretter importen fra $Q = aY$, og trekk fra.", "økt eksport gir inntekter i Norge, og en del av dem brukes på importvarer. Handelsbalansen bedres derfor mindre enn eksportøkningen. Høy importandel betyr at mye av stimulansen «lekker» ut.", "å sette $\\Delta(X - Q) = \\Delta X$.") }; },
    () => { const p = p5(), zC = R(100, 200, 10), zT = R(-50, 50, 10), zI = R(150, 300, 10), G = R(400, 600, 10), X0 = R(300, 500, 10), A = zC - p.c1 * zT + zI + G + X0, Y = A / p.M, T = zT + p.t * Y;
      return { lv: 2, title: "Likevekt i modell 3", q: `Modell 3 med ${par5(p)}, $z^C = ${zC}$, $z^T = ${zT}$, $z^I = ${zI}$, $G = ${G}$ og $X = ${X0}$. Finn $Y$, $T$ og budsjettbalansen $B = T - G$.`,
        fields: [{ label: "Y", ans: Y }, { label: "T", ans: T }, { label: "B", ans: T - G }], sol: `Autonom etterspørsel: $${zC} - ${f(p.c1)}\\cdot(${zT}) + ${zI} + ${G} + ${X0} = ${f(A)}$. $Y = ${f(A)}/${f(p.M, 4)} = ${f(Y)}$. $T = ${zT} + ${f(p.t)}\\cdot ${f(Y)} = ${f(T)}$, $B = ${f(T - G)}$.`,
        exp: ex("nivåløsningen av modell 3.", "samle de autonome leddene i telleren (med $-c_1z^T$ for skattens konstantledd) og del på $M$. Finn så skattene og budsjettbalansen.", "nivåene avhenger av alle de autonome størrelsene, men i analyser er det endringene som er interessante. Nivåoppgaven er likevel en god kontroll på at du kan sette opp modellen.", "å ta med $z^T$ med positivt fortegn i telleren.") }; }
  ]);

  // ---------- M6 Arbeidsmarkedet ----------
  X("M6", [
    () => { const B = R(4000, 4400, 50), L = Math.round(B * R(0.68, 0.74, 0.01)), U = Math.round(L * R(0.03, 0.06, 0.005)), N = L - U;
      return { lv: 1, title: "Yrkesdeltakelse og sysselsettingsrate", q: `Befolkningen 15–74 år er ${B} tusen. Arbeidsstyrken er ${L} tusen og ${U} tusen er ledige. Finn yrkesdeltakelsen, sysselsettingsraten og ledighetsraten.`,
        fields: [{ label: "Yrkesdeltakelse (%)", ans: L / B * 100 }, { label: "Sysselsettingsrate (%)", ans: N / B * 100 }, { label: "Ledighet (%)", ans: U / L * 100 }],
        sol: `$${L}/${B} = ${f(L / B * 100)}$ %. Sysselsatte $${L} - ${U} = ${N}$, $${N}/${B} = ${f(N / B * 100)}$ %. $${U}/${L} = ${f(U / L * 100)}$ %.`,
        exp: ex("de tre sentrale nøkkeltallene fra AKU.", "yrkesdeltakelse og sysselsettingsrate måles mot befolkningen, ledighetsraten mot arbeidsstyrken.", "sysselsettingsraten påvirkes ikke av om folk søker arbeid eller ikke, så den er ofte et mer robust mål på arbeidsmarkedet enn ledighetsraten.", "å dele de ledige på befolkningen.") }; },
    () => { const s = R(0.5, 2, 0.1), fr = R(15, 40, 1), u = s / (s + fr) * 100;
      return { lv: 2, title: "Strømmer og likevektsledighet", q: `Hver måned mister ${f(s, 1)} % av de sysselsatte jobben, og ${fr} % av de ledige får jobb. Hva er ledighetsraten i stasjonær tilstand?`,
        fields: [{ label: "u (%)", ans: u }], sol: `I likevekt er tilstrømming lik avgang: $sN = fU$. Da er $u = \\dfrac{s}{s + f} = \\dfrac{${f(s / 100, 3)}}{${f(s / 100, 3)} + ${f(fr / 100, 2)}} = ${f(u)}$ %.`,
        exp: ex("arbeidsmarkedet som strømmer inn og ut av ledighet.", "sett tilstrømmingen $sN$ lik avgangen $fU$ og bruk $N = L - U$. Løs for $u = U/L$.", "ledigheten er lav når folk raskt finner nye jobber. Selv i gode tider er det mange som skifter jobb, så friksjonsledighet forsvinner aldri. Bedre matching (NAV, mobilitet) og lavere jobbtap senker likevektsledigheten.", "å regne med prosenttall i stedet for desimaler, eller å bytte om $s$ og $f$.") }; },
    () => { const N = R(2700, 2900, 20), U = R(80, 150, 5), s = R(0.5, 1.5, 0.1), fr = R(15, 35, 1), dU = s / 100 * N - fr / 100 * U;
      return { lv: 2, title: "Endring i antall ledige", q: `${N} tusen er sysselsatte og ${U} tusen ledige. Denne måneden mister ${f(s, 1)} % av de sysselsatte jobben og ${fr} % av de ledige får jobb. Hvor mye endres antall ledige (tusen)?`,
        fields: [{ label: "ΔU", ans: dU }], sol: `$\\Delta U = sN - fU = ${f(s / 100, 3)}\\cdot ${N} - ${f(fr / 100, 2)}\\cdot ${U} = ${f(dU)}$ tusen.`,
        exp: ex("dynamikken bak ledighetstallene.", "tilstrømmingen er $sN$, avgangen $fU$. Endringen er differansen.", "store brutto strømmer ligger bak små netto endringer. I en lavkonjunktur faller jobbsannsynligheten $f$, og ledigheten stiger selv om oppsigelsene ikke øker mye.", "å glemme at $s$ gjelder de sysselsatte og $f$ de ledige.") }; },
    () => { const b = R(2, 5, 0.5), m = P([0.15, 0.2, 0.25]), mpl = R(1.2, 1.5, 0.05), wp = mpl / (1 + m), u0 = R(2.5, 7, 0.5), a = +(wp + b / 100 * u0).toFixed(3), u = (a - wp) / (b / 100);
      return { lv: 3, title: "Likevektsledighet fra lønns- og prissetting", q: `Lønnsfastsettelsen gir reallønnskravet $W/P = ${f(a)} - ${f(b / 100, 3)}u$ ($u$ i prosent). Prissettingen gir $W/P = MPL/(1+m)$ med $MPL = ${f(mpl)}$ og $m = ${f(m)}$. Finn reallønnen og likevektsledigheten.`,
        fields: [{ label: "W/P", ans: wp }, { label: "uⁿ (%)", ans: u, tol: 0.06 }], sol: `Prissetting: $W/P = ${f(mpl)}/${f(1 + m)} = ${f(wp, 4)}$. Sett lik lønnskravet: $${f(a)} - ${f(b / 100, 3)}u = ${f(wp, 4)}$, så $u = (${f(a)} - ${f(wp, 4)})/${f(b / 100, 3)} = ${f(u)}$ %.`,
        exp: ex("hvordan likevektsledigheten bestemmes av lønns- og prisdannelsen.", "prissettingen gir den reallønnen bedriftene «tilbyr». Lønnsfastsettelsen gir reallønnskravet, som faller med ledigheten. Likevekten er der de to er like.", "ledigheten må være så høy at lønnskravet blir forenlig med det bedriftene er villige til å betale. Sterkere fagforeninger eller sjenerøse trygder (høyere $a$) og mer markedsmakt hos bedriftene (høyere $m$) gir høyere likevektsledighet. Høyere produktivitet gir lavere.", "å glemme at $b$ er per prosentpoeng ledighet.") }; }
  ]);

  // ---------- M7 Phillips-kurven ----------
  X("M7", [
    () => { const gam = P([0.4, 0.5]), g = S() * R(0.5, 3, 0.5), un = R(3, 4.5, 0.1), u = un - gam * g;
      return { lv: 1, title: "Okuns lov", q: `Anta $u - u^n = -${f(gam)}\\cdot\\text{gap}$ med $u^n = ${f(un, 1)}$ %. BNP-gapet er ${f(g)} %. Finn ledighetsraten.`, fields: [{ label: "u (%)", ans: u }], sol: `$u = ${f(un, 1)} - ${f(gam)}\\cdot(${f(g)}) = ${f(u)}$ %.`,
        exp: ex("koblingen mellom BNP-gap og ledighetsgap.", "gang gapet med Okun-koeffisienten og trekk fra (fortegnet er negativt).", "når produksjonen er høy, trengs flere arbeidere, og ledigheten faller under likevektsnivået. Koeffisienten er mindre enn 1 fordi bedriftene også justerer arbeidstid, produktivitet og innleie, og fordi yrkesdeltakelsen varierer.", "å legge til i stedet for å trekke fra.") }; },
    () => { const pe = R(1.5, 3, 0.5), al = R(0.3, 0.8, 0.1), un = R(3, 4.5, 0.1), u = +(un + S() * R(0.2, 1.5, 0.1)).toFixed(1), z = R(-0.5, 1, 0.5), pi = pe - al * (u - un) + z;
      return { lv: 1, title: "Phillips-kurven med ledighet", q: `$\\pi = \\pi^e - \\alpha(u - u^n) + z^\\pi$ med $\\pi^e = ${f(pe)}$, $\\alpha = ${f(al)}$, $u^n = ${f(un, 1)}$, $u = ${f(u, 1)}$ og $z^\\pi = ${f(z)}$. Finn inflasjonen.`,
        fields: [{ label: "π (%)", ans: pi }], sol: `$\\pi = ${f(pe)} - ${f(al)}\\cdot(${f(u - un, 1)}) + ${f(z)} = ${f(pi)}$ %.`,
        exp: ex("den opprinnelige Phillips-kurven, formulert med ledighet.", "beregn ledighetsgapet $u - u^n$ og sett inn.", "lav ledighet gir sterk forhandlingsposisjon for arbeidstakerne, høyere lønnsvekst og dermed høyere prisvekst. Formen med BNP-gap og formen med ledighet henger sammen via Okuns lov.", "å bruke feil fortegn: ledighet <em>over</em> likevektsnivået gir lavere inflasjon.") }; },
    () => { const b = R(0.2, 0.5, 0.1), dpi = R(1, 4, 0.5), sum = -dpi / b;
      return { lv: 2, title: "Kostnaden ved desinflasjon", q: `Med adaptive forventninger ($\\pi_t - \\pi_{t-1} = \\beta\\cdot\\text{gap}_t$) og $\\beta = ${f(b)}$: hvor stor må summen av BNP-gapene over årene være for å få inflasjonen ned ${f(dpi)} prosentpoeng?`,
        fields: [{ label: "Sum gap (%-år)", ans: sum }], sol: `Summerer vi $\\Delta\\pi_t = \\beta\\,\\text{gap}_t$ over årene: $-${f(dpi)} = ${f(b)}\\cdot\\sum\\text{gap}$, så $\\sum\\text{gap} = ${f(sum)}$ prosentpoeng-år.`,
        exp: ex("offerforholdet: hvor mye produksjon som må ofres for å redusere inflasjonen.", "summer Phillips-kurven over alle årene. Hvert år bidrar med $\\beta\\cdot\\text{gap}$, så det samlede fallet i inflasjonen er $\\beta$ ganger summen av gapene.", "med adaptive forventninger spiller det ingen rolle om nedgangen tas raskt eller langsomt; den samlede kostnaden er den samme. Med troverdig politikk og forankrede forventninger kan kostnaden bli mye lavere, fordi $\\pi^e$ faller av seg selv.", "å glemme å dele på $\\beta$, eller å tro at ett års nedgang er nok.") }; },
    () => { const ps = 2, b = R(0.2, 0.5, 0.1), g1 = R(1, 3, 0.5), g2 = R(0, 2, 0.5), z = R(0, 1, 0.5), p1 = ps + b * g1 + z, p2 = ps + b * g2;
      return { lv: 2, title: "Forankrede forventninger", q: `Forventningene er forankret i målet: $\\pi^e = 2$. $\\beta = ${f(b)}$. År 1 er gapet ${f(g1)} % og $z^\\pi = ${f(z)}$; år 2 er gapet ${f(g2)} % og $z^\\pi = 0$. Finn inflasjonen i de to årene.`,
        fields: [{ label: "π år 1", ans: p1 }, { label: "π år 2", ans: p2 }], sol: `År 1: $2 + ${f(b)}\\cdot ${f(g1)} + ${f(z)} = ${f(p1)}$ %. År 2: $2 + ${f(b)}\\cdot ${f(g2)} = ${f(p2)}$ %.`,
        exp: ex("forskjellen mellom forankrede og adaptive forventninger.", "med forankrede forventninger er $\\pi^e$ alltid 2, uansett hva inflasjonen var året før. Sett inn hvert år for seg.", "når forventningene er forankret, gir et sjokk bare et midlertidig avvik fra målet. Inflasjonen vender tilbake når gapet og sjokket forsvinner. Det er derfor sentralbanker er så opptatt av troverdighet.", "å bruke fjorårets inflasjon som forventning (det er adaptive forventninger).") }; },
    () => { const w = R(3, 7, 0.1), q = R(0.5, 2, 0.1), pi = w - q;
      return { lv: 2, title: "Lønnsvekst, produktivitet og inflasjon", q: `Med konstant påslag stiger prisene om lag like mye som lønnskostnadene per produsert enhet. Lønnsveksten er ${f(w, 1)} % og produktivitetsveksten ${f(q, 1)} %. Hva blir prisveksten (tilnærmet)?`,
        fields: [{ label: "π (%)", ans: pi }], sol: `Enhetskostnad $W/MPL$ vokser med $${f(w, 1)} - ${f(q, 1)} = ${f(pi, 1)}$ %, og med konstant påslag stiger prisene like mye.`,
        exp: ex("koblingen fra lønnsdannelse til inflasjon.", "pris = påslag ganger $W/MPL$. Vekstraten er lønnsvekst minus produktivitetsvekst pluss eventuell endring i påslaget.", "lønnsvekst er ikke inflasjonsdrivende hvis den bare tilsvarer produktivitetsveksten. Det er derfor partene i frontfaget ser på produktivitet og konkurranseevne.", "å bruke lønnsveksten direkte som inflasjon.") }; }
  ]);

  // ---------- M8 IS–RR–PK ----------
  X("M8", [
    () => { const M = R(0.4, 0.8, 0.05), h = R(0.5, 1.5, 0.1), A = R(-2, 3, 0.5), i = R(1, 5, 0.25), g = (A - h * i) / M;
      return { lv: 2, title: "Les av IS-kurven", q: `IS på gap-form: $M\\cdot\\text{gap} = A - h\\,i$, med $M = ${f(M)}$, $h = ${f(h)}$ og autonomt ledd $A = ${f(A)}$. Hvilket gap gir en rente på ${f(i)} %?`,
        fields: [{ label: "Gap (%)", ans: g }], sol: `$\\text{gap} = (${f(A)} - ${f(h)}\\cdot ${f(i)})/${f(M)} = ${f(g)}$ %.`,
        exp: ex("hvordan IS-kurven gir sammenhengen mellom rente og aktivitet.", "løs IS for gapet ved gitt rente.", "IS sier hvor stor etterspørselen blir for hver rente. Sentralbanken kan velge renta og dermed punktet på IS, men sjokk i $A$ flytter hele kurven.", "å glemme fortegnet foran $h\\,i$.") }; },
    () => { const r = R(0.5, 2, 0.25), ps = 2;
      return { lv: 1, title: "Nøytral nominell rente", q: `Den nøytrale realrenta anslås til ${f(r)} % og inflasjonsmålet er ${ps} %. Hva er den nøytrale nominelle renta?`, fields: [{ label: "i* (%)", ans: r + ps }], sol: `$i^* = r^* + \\pi^* = ${f(r)} + ${ps} = ${f(r + ps)}$ %.`,
        exp: ex("begrepet nøytral rente.", "bruk Fisher-sammenhengen med inflasjonsmålet: nøytral nominell rente = nøytral realrente + inflasjonsmål.", "den nøytrale renta er den renta som verken stimulerer eller demper økonomien når den er i balanse. Norges Bank vurderer om renta er over eller under nøytralt nivå når de beskriver hvor stram politikken er.", "å trekke fra inflasjonsmålet.") }; },
    () => { const d1 = R(1.2, 2, 0.1), dpi = R(0.5, 2, 0.5), di = d1 * dpi, dr = di - dpi;
      return { lv: 2, title: "Taylor-prinsippet", q: `Renteregelen har $d_1 = ${f(d1)}$. Inflasjonen og den forventede inflasjonen stiger med ${f(dpi)} prosentpoeng (gapet uendret). Hvor mye endres nominell rente og realrenta?`,
        fields: [{ label: "Δi", ans: di }, { label: "Δr", ans: dr }], sol: `$\\Delta i = ${f(d1)}\\cdot ${f(dpi)} = ${f(di)}$. $\\Delta r = \\Delta i - \\Delta\\pi^e = ${f(dr)}$.`,
        exp: ex("hvorfor $d_1$ må være større enn 1.", "nominell rente endres med $d_1\\Delta\\pi$. Realrenta endres med $(d_1 - 1)\\Delta\\pi$ når forventningene følger inflasjonen.", "hvis renta økte mindre enn inflasjonen, ville realrenta falle når inflasjonen stiger. Det ville øke etterspørselen og gi enda høyere inflasjon. Taylor-prinsippet sikrer at politikken virker stabiliserende.", "å tro at det er nok at nominell rente øker.") }; },
    () => { const be = R(0.2, 0.5, 0.1), d1 = R(1.2, 2, 0.1), d2 = R(0.3, 1, 0.1), k = d1 * be + d2, g = S() * R(0.5, 2, 0.5), zi = R(1.5, 3, 0.5), di = k * g;
      return { lv: 2, title: "RR med Phillips-kurven innsatt", q: `$\\pi = \\pi^* + \\beta\\,\\text{gap}$ (forankrede forventninger, ingen sjokk) og $i = d_1(\\pi - \\pi^*) + d_2\\,\\text{gap} + z^i$ med $\\beta = ${f(be)}$, $d_1 = ${f(d1)}$, $d_2 = ${f(d2)}$, $z^i = ${f(zi)}$. Finn $k$ og renta når gapet er ${f(g)} %.`,
        fields: [{ label: "k", ans: k }, { label: "i (%)", ans: zi + di }], sol: `$i = (d_1\\beta + d_2)\\,\\text{gap} + z^i$, $k = ${f(d1)}\\cdot ${f(be)} + ${f(d2)} = ${f(k, 3)}$. $i = ${f(k, 3)}\\cdot(${f(g)}) + ${f(zi)} = ${f(zi + di)}$ %.`,
        exp: ex("hvordan RR-kurven framkommer.", "sett Phillips-kurven inn for $\\pi - \\pi^*$ i renteregelen og samle gapleddene.", "RR-kurven viser renta sentralbanken setter for hvert gap. Den er stigende fordi høyt gap gir både høyere inflasjon (via $\\beta$) og direkte respons ($d_2$). Brattere RR betyr en mer aggressiv sentralbank.", "å glemme at gapet påvirker renta også via inflasjonen.") }; }
  ]);

  // ---------- M9 Penger og inflasjon ----------
  X("M9", [
    () => { const mu = R(3, 10, 0.5), g = R(0.5, 4, 0.5), v = R(-1, 1, 0.5), pi = mu + v - g;
      return { lv: 1, title: "Kvantitetsteorien", q: `$MV = PY$. Pengemengden vokser ${f(mu)} %, omløpshastigheten endres ${f(v)} % og realt BNP vokser ${f(g)} %. Hva blir inflasjonen (tilnærmet)?`,
        fields: [{ label: "π (%)", ans: pi }], sol: `På vekstform: $\\mu + g_V = \\pi + g_Y$, så $\\pi = ${f(mu)} + ${f(v)} - ${f(g)} = ${f(pi)}$ %.`,
        exp: ex("kvantitetsligningen på vekstform.", "ta vekstrater av begge sider av $MV = PY$: $\\mu + g_V = \\pi + g_Y$. Løs for $\\pi$.", "på lang sikt, når omløpshastigheten er stabil, gir rask pengevekst høy inflasjon. Det er forklaringen på hyperinflasjoner. På kort sikt er sammenhengen svak, og sentralbankene styrer derfor renta, ikke pengemengden.", "å legge til BNP-veksten i stedet for å trekke den fra.") }; },
    () => { const cu = R(0.05, 0.2, 0.05), rr = R(0.01, 0.1, 0.01), B = R(100, 300, 10), mm = (1 + cu) / (cu + rr);
      return { lv: 2, title: "Pengemultiplikatoren", q: `Publikum holder kontanter lik ${f(cu)} av innskuddene, og bankene holder reserver lik ${f(rr)} av innskuddene. Basispengene er ${B}. Finn pengemultiplikatoren og pengemengden.`,
        fields: [{ label: "Multiplikator", ans: mm }, { label: "Pengemengde", ans: mm * B }], sol: `$m = \\dfrac{1 + cu}{cu + rr} = \\dfrac{${f(1 + cu)}}{${f(cu + rr)}} = ${f(mm, 3)}$. $M = ${f(mm, 3)}\\cdot ${B} = ${f(mm * B)}$.`,
        exp: ex("hvordan bankene skaper penger når de låner ut.", "pengemengden er kontanter pluss innskudd, basispengene er kontanter pluss reserver. Uttrykk begge ved innskuddene og del.", "når en bank låner ut, oppstår et nytt innskudd. Lavere reserve- eller kontantandel gir mer utlån per krone basispenger. I praksis er det etterspørselen etter lån og bankenes kapitalkrav som begrenser pengeskapingen, ikke reservene.", "å bruke $1/rr$, som overser kontantlekkasjen.") }; },
    () => { const mu = R(2, 10, 0.5), pi = R(1, 8, 0.5), rm = ((1 + mu / 100) / (1 + pi / 100) - 1) * 100;
      return { lv: 1, title: "Reale pengebeholdninger", q: `Pengemengden øker ${f(mu)} % og prisene ${f(pi)} %. Hvor mye endres de reale pengebeholdningene $M/P$ (eksakt)?`,
        fields: [{ label: "Endring (%)", ans: rm }], sol: `$\\dfrac{${f(1 + mu / 100, 3)}}{${f(1 + pi / 100, 3)}} - 1 = ${f(rm, 3)}$ %.`,
        exp: ex("skillet mellom nominelle og reale pengemengder.", "realverdien er $M/P$, så vekstfaktoren er $(1+\\mu)/(1+\\pi)$.", "det er de reale pengebeholdningene som bestemmer hvor mye man kan kjøpe for pengene. Når inflasjonen er høyere enn pengeveksten, faller kjøpekraften til pengemengden.", "å legge sammen vekstratene.") }; },
    () => { const i = R(2, 8, 0.25), pe = R(1, 6, 0.25), r = ((1 + i / 100) / (1 + pe / 100) - 1) * 100;
      return { lv: 2, title: "Eksakt Fisher-ligning", q: `Nominell rente ${f(i)} %, forventet inflasjon ${f(pe)} %. Finn den eksakte realrenta og avviket fra tilnærmingen $i - \\pi^e$.`,
        fields: [{ label: "r eksakt (%)", ans: r, tol: 0.011 }, { label: "Avvik (pp)", ans: (i - pe) - r, tol: 0.011 }], sol: `$r = \\dfrac{${f(1 + i / 100, 4)}}{${f(1 + pe / 100, 4)}} - 1 = ${f(r, 3)}$ %. Tilnærmet ${f(i - pe)} %, avvik ${f(i - pe - r, 3)}.`,
        exp: ex("presisjonen i Fisher-tilnærmingen.", "$1 + r = (1+i)/(1+\\pi^e)$. Tilnærmingen ignorerer produktet $r\\pi^e$.", "ved lav inflasjon er avviket ubetydelig, men ved høy inflasjon blir det stort. Derfor bruker man den eksakte formen i høyinflasjonsland.", "å regne med prosenttall i stedet for desimaler.") }; }
  ]);

  // ---------- M10 Finanspolitikk ----------
  X("M10", [
    () => { const b = R(30, 120, 5), r = R(1, 5, 0.5), g = R(1, 5, 0.5), ps = R(-2, 3, 0.5), db = (r - g) / 100 * b - ps;
      return { lv: 3, title: "Gjeldsdynamikk", q: `Statsgjelden er ${b} % av BNP. Realrenta er ${f(r)} %, realveksten ${f(g)} % og primæroverskuddet ${f(ps)} % av BNP. Hvor mye endres gjeldsgraden neste år (tilnærmet)?`,
        fields: [{ label: "Δb (pp)", ans: db }], sol: `$\\Delta b \\approx (r - g)b - s = (${f(r / 100, 3)} - ${f(g / 100, 3)})\\cdot ${b} - ${f(ps)} = ${f(db)}$ prosentpoeng.`,
        exp: ex("hva som bestemmer om statsgjelden som andel av BNP vokser.", "gjeldsgraden øker med renteutgiftene og faller med primæroverskuddet og med BNP-veksten (som øker nevneren): $\\Delta b \\approx (r - g)b - s$.", "når renta er lavere enn veksten, kan en stat ha et visst primærunderskudd og likevel holde gjeldsgraden stabil. Når renta stiger over veksten, kreves overskudd. Det er grunnen til at mange land med høy gjeld ble sårbare da rentene steg.", "å glemme at gjeldsgraden kan falle selv med underskudd når veksten er høy.") }; },
    () => { const B = S() * R(10, 60, 5), t = P([0.3, 0.4, 0.45, 0.5]), Y = R(4000, 5000, 50), Yn = +(Y * (1 + S() * R(0.5, 3, 0.5) / 100)).toFixed(0), Bs = B - t * (Y - Yn);
      return { lv: 2, title: "Strukturell budsjettbalanse", q: `Faktisk budsjettbalanse er ${B}. BNP er ${Y} og potensielt BNP ${Yn}. Skattenes følsomhet er $t = ${f(t)}$. Finn den strukturelle balansen.`,
        fields: [{ label: "Strukturell balanse", ans: Bs }], sol: `$B^s = B - t(Y - Y^n) = ${B} - ${f(t)}\\cdot(${Y - Yn}) = ${f(Bs)}$.`,
        exp: ex("hvordan konjunkturene renses ut av budsjettbalansen.", "trekk fra den delen av balansen som skyldes at BNP avviker fra potensialet: $t(Y - Y^n)$.", "i høykonjunktur ser budsjettet bedre ut enn det er, fordi skatteinntektene er midlertidig høye. Den strukturelle balansen viser hvordan budsjettet ville sett ut i en normal konjunktursituasjon, og er derfor riktig mål for handlingsregelen.", "å legge til konjunkturleddet i stedet for å trekke det fra.") }; },
    () => { const F = R(15000, 20000, 500), r = R(2, 6, 0.5), u = R(2.5, 3.5, 0.1), F1 = F * (1 + r / 100) - u / 100 * F;
      return { lv: 2, title: "Fondsutvikling", q: `Fondet er ${F.toLocaleString("nb-NO")} milliarder. Realavkastningen er ${f(r)} % og bruken ${f(u, 1)} % av fondet (ingen nye oljeinntekter). Hva er fondet verdt neste år (realt)?`,
        fields: [{ label: "Fond neste år", ans: F1, tol: 2 }], sol: `$${F}\\cdot(1 + ${f(r / 100, 3)} - ${f(u / 100, 3)}) = ${f(F1, 0)}$ milliarder.`,
        exp: ex("hvorfor handlingsregelen bevarer fondets realverdi i forventning.", "fondet vokser med avkastningen og reduseres med uttaket.", "når uttaket er lik forventet realavkastning, holdes fondets realverdi konstant over tid. I år med lavere avkastning krymper fondet, i gode år vokser det. Risikoen i aksjemarkedet gjør at uttaket i kroner kan svinge mye.", "å trekke uttaket fra før avkastningen beregnes på hele fondet. (I oppgaven er begge beregnet på inngangsverdien.)") }; },
    () => { const Yf = R(3500, 4500, 50), u0 = R(250, 400, 5), u1 = u0 + S() * R(5, 40, 5), imp = (u1 - u0) / Yf * 100;
      return { lv: 1, title: "Finanspolitisk impuls", q: `Det strukturelle oljekorrigerte underskuddet øker fra ${u0} til ${u1} milliarder. Trend-BNP for Fastlands-Norge er ${Yf} milliarder. Finn budsjettimpulsen i prosent av trend-BNP.`,
        fields: [{ label: "Impuls (%)", ans: imp }], sol: `$(${u1} - ${u0})/${Yf}\\cdot 100 = ${f(imp)}$ %. ${imp > 0 ? "Ekspansiv." : imp < 0 ? "Kontraktiv." : "Nøytral."}`,
        exp: ex("hvordan regjeringen måler om budsjettet stimulerer økonomien.", "budsjettimpulsen er endringen i det strukturelle oljekorrigerte underskuddet målt som andel av trend-BNP for Fastlands-Norge.", "det er endringen, ikke nivået, som gir en impuls til etterspørselen. Et stort underskudd som er uendret fra året før, gir ingen ny stimulans.", "å dele på samlet BNP inkludert petroleum.") }; }
  ]);

  // ---------- M11 Finansmarkedet ----------
  X("M11", [
    () => { const D = R(5, 20, 1), r = R(6, 12, 0.5), g = R(1, 4, 0.5), Pp = D / ((r - g) / 100);
      return { lv: 2, title: "Aksjeverdi (Gordons formel)", q: `En aksje gir utbytte ${D} kr neste år, og utbyttet vokser ${f(g)} % i året. Avkastningskravet er ${f(r)} %. Hva er aksjen verdt?`,
        fields: [{ label: "Kurs", ans: Pp }], sol: `$P = \\dfrac{D}{r - g} = \\dfrac{${D}}{${f((r - g) / 100, 3)}} = ${f(Pp)}$ kr.`,
        exp: ex("nåverdien av en voksende evig kontantstrøm.", "summen av $D/(1+r) + D(1+g)/(1+r)^2 + \\dots$ er $D/(r - g)$ når $r > g$.", "aksjekursene er svært følsomme for renta og vekstforventningene fordi nevneren $r - g$ er liten. En liten økning i renta kan gi et stort kursfall. Det forklarer hvorfor børsene reagerer kraftig på rentebeslutninger.", "å bruke dagens utbytte når formelen krever neste års utbytte, eller å dele på $r$ alene.") }; },
    () => { const ra = R(3, 7, 0.5), rd = R(2, 5, 0.5), L = P([5, 10, 15, 20]), roe = ra + (L - 1) * (ra - rd);
      return { lv: 3, title: "Gearing og egenkapitalavkastning", q: `En bank har eiendeler lik ${L} ganger egenkapitalen. Eiendelene gir ${f(ra)} % avkastning, og gjelden koster ${f(rd)} %. Hva er avkastningen på egenkapitalen?`,
        fields: [{ label: "ROE (%)", ans: roe }], sol: `Per krone egenkapital: eiendeler ${L}, gjeld ${L - 1}. $ROE = ${L}\\cdot ${f(ra)} - ${L - 1}\\cdot ${f(rd)} = ${f(roe)}$ %.`,
        exp: ex("hvorfor høy gearing forsterker både gevinster og tap.", "avkastning på eiendelene minus rentekostnaden på gjelden, alt per krone egenkapital: $ROE = r_A + (L - 1)(r_A - r_D)$.", "med høy gearing gir en liten rentemargin høy egenkapitalavkastning, men et lite fall i verdien av eiendelene kan spise opp egenkapitalen. Strengere kapitalkrav reduserer gearingen og risikoen, men også bankenes avkastning.", "å glemme at gjelden er $L - 1$, ikke $L$.") }; },
    () => { const i1 = R(2, 5, 0.25), i2 = R(1.5, 6, 0.25), y2 = (i1 + i2) / 2;
      return { lv: 2, title: "Rentekurven og forventninger", q: `Ettårig rente er ${f(i1)} %, og markedet venter en ettårig rente på ${f(i2)} % neste år. Hva er den toårige renta etter forventningshypotesen (tilnærmet)?`,
        fields: [{ label: "2-årig rente (%)", ans: y2 }], sol: `$(${f(i1)} + ${f(i2)})/2 = ${f(y2)}$ %.`,
        exp: ex("hvordan lange renter avhenger av forventede korte renter.", "uten risikopremie må det lønne seg like mye å binde i to år som å ta to ettårige plasseringer etter hverandre. Tilnærmet er den lange renta gjennomsnittet av de forventede korte rentene.", "når markedet venter rentekutt, blir rentekurven fallende (invertert). Sentralbankens kommunikasjon om framtidig rente påvirker derfor de lange rentene allerede i dag.", "å bruke bare dagens korte rente.") }; },
    () => { const st = R(2, 5, 0.1), pr = R(0.3, 2.5, 0.1);
      return { lv: 1, title: "Risikopåslag", q: `Statsobligasjonsrenta er ${f(st, 1)} %, og en bedriftsobligasjon med samme løpetid gir ${f(st + pr, 1)} %. Hva er kredittpåslaget?`,
        fields: [{ label: "Påslag (pp)", ans: pr }], sol: `$${f(st + pr, 1)} - ${f(st, 1)} = ${f(pr, 1)}$ prosentpoeng.`,
        exp: ex("hvordan risiko prises i rentene.", "påslaget er differansen mellom renta på det risikable lånet og en tilnærmet risikofri rente med samme løpetid.", "i finansuro øker påslagene, slik at bedriftenes lånekostnader stiger selv om sentralbanken holder renta uendret. Dette er en av kanalene der finansmarkedene forsterker en nedgang.", "å oppgi påslaget i prosent av statsrenta.") }; }
  ]);

  // ---------- M12 Valuta ----------
  X("M12", [
    () => { const E = R(9.5, 12, 0.05), i = R(2, 5, 0.25), is = R(0.5, 4, 0.25), Ee = E * (1 + (i - is) / 100);
      return { lv: 2, title: "Udekket renteparitet", q: `Norsk rente er ${f(i)} % og euro-renta ${f(is)} %. Kursen er ${f(E)} kr per euro. Hvilken kurs om ett år gjør investorene indifferente (udekket renteparitet)?`,
        fields: [{ label: "Eᵉ", ans: Ee }], sol: `$\\dfrac{E^e - E}{E} \\approx i - i^* = ${f(i - is)}$ %, så $E^e = ${f(E)}\\cdot ${f(1 + (i - is) / 100, 4)} = ${f(Ee, 3)}$.`,
        exp: ex("sammenhengen mellom rentedifferanse og forventet valutakursendring.", "forventet avkastning i kroner skal være lik for kronesparing og eurosparing: $i \\approx i^* + (E^e - E)/E$.", "en høyere norsk rente må kompenseres med forventet svekkelse av kronen, ellers ville alle plassert i kroner. Når Norges Bank hever renta, styrkes kronen gjerne i dag, slik at det er rom for en forventet svekkelse etterpå.", "å snu fortegnet: høyere norsk rente betyr forventet <em>svekkelse</em> med denne notasjonen (høyere $E$).") }; },
    () => { const Ps = R(10, 50, 1), E = R(9.5, 12, 0.1), dE = S() * R(2, 10, 1), P0 = E * Ps, P1 = E * (1 + dE / 100) * Ps;
      return { lv: 1, title: "Importpris i kroner", q: `En vare koster ${Ps} euro. Kursen er ${f(E)} kr per euro og endres med ${dE} %. Finn prisen i kroner før og etter (uendret europris).`,
        fields: [{ label: "Pris før", ans: P0 }, { label: "Pris etter", ans: P1 }], sol: `$${f(E)}\\cdot ${Ps} = ${f(P0)}$. $${f(E * (1 + dE / 100), 3)}\\cdot ${Ps} = ${f(P1)}$.`,
        exp: ex("hvordan kronekursen slår ut i importprisene.", "kronepris = kurs ganger europris.", "når kronen svekkes, blir importvarene dyrere, og KPI stiger. Gjennomslaget er ikke fullt eller umiddelbart fordi importørene ofte tar noe av endringen i marginene og fordi en del av prisen er norske kostnader (frakt, handel).", "å dele på kursen.") }; },
    () => { const pi = R(1, 6, 0.5), ps = R(0.5, 4, 0.5), dE = pi - ps;
      return { lv: 2, title: "Relativ kjøpekraftsparitet", q: `Norsk inflasjon er ${f(pi)} % og inflasjonen hos handelspartnerne ${f(ps)} %. Hvor mye må kronekursen (kr per euro) endres for at realvalutakursen skal være uendret?`,
        fields: [{ label: "%ΔE", ans: dE }], sol: `$\\%\\Delta R = \\%\\Delta E + \\pi^* - \\pi = 0$, så $\\%\\Delta E = ${f(pi)} - ${f(ps)} = ${f(dE)}$ %.`,
        exp: ex("relativ KKP: valutakursen kompenserer for inflasjonsforskjeller.", "sett endringen i realvalutakursen lik null og løs for endringen i nominell kurs.", "et land med høyere inflasjon enn handelspartnerne må få en svakere valuta over tid for å beholde konkurranseevnen. Relativ KKP holder bedre på lang sikt enn på kort sikt.", "å snu fortegnet.") }; },
    () => { const sh = R(20, 35, 1), dE = R(3, 12, 1), pass = R(0.3, 0.8, 0.1), dpi = sh / 100 * pass * dE;
      return { lv: 2, title: "Kronekurs og KPI", q: `Importvarer utgjør ${sh} % av KPI. Kronen svekkes ${dE} %, og ${f(pass * 100, 0)} % av svekkelsen slår ut i importprisene. Hvor mye øker KPI som følge av dette?`,
        fields: [{ label: "ΔKPI (%)", ans: dpi }], sol: `$${f(sh / 100, 2)}\\cdot ${f(pass)}\\cdot ${dE} = ${f(dpi)}$ %.`,
        exp: ex("valutakurskanalen i pengepolitikken.", "importprisene stiger med gjennomslaget ganger svekkelsen, og KPI stiger med importandelen ganger dette.", "valutakursen er en viktig kanal for pengepolitikken i en liten åpen økonomi. Lav rente svekker gjerne kronen og øker inflasjonen også via importprisene, ikke bare via etterspørselen. I Phillips-kurven fanges dette opp i $z^\\pi$.", "å glemme gjennomslagsgraden eller importandelen.") }; }
  ]);

  // ---------- M13 Vekst ----------
  X("M13", [
    () => { const s = P([0.15, 0.2, 0.25, 0.3]), n = P([0.01, 0.02]), d = P([0.04, 0.05, 0.06]), a = P([0.3, 0.33, 0.35]), k = (s / (n + d)) ** (1 / (1 - a)), y = k ** a;
      return { lv: 3, title: "Solow: stasjonær tilstand", q: `Solow-modellen med $y = k^{\\alpha}$ (per arbeider, $A = 1$), $\\alpha = ${f(a)}$, sparerate $s = ${f(s)}$, befolkningsvekst $n = ${f(n)}$ og depresiering $\\delta = ${f(d)}$. Finn $k^*$ og $y^*$.`,
        fields: [{ label: "k*", ans: k }, { label: "y*", ans: y }], sol: `I stasjonær tilstand er $sk^\\alpha = (n + \\delta)k$, så $k^* = \\left(\\dfrac{s}{n + \\delta}\\right)^{1/(1-\\alpha)} = \\left(\\dfrac{${f(s)}}{${f(n + d)}}\\right)^{${f(1 / (1 - a), 3)}} = ${f(k)}$. $y^* = ${f(k)}^{${f(a)}} = ${f(y)}$.`,
        exp: ex("likevekten i Solow-modellen.", "kapital per arbeider er konstant når investeringene $sy$ akkurat dekker det som trengs for å utstyre nye arbeidere og erstatte slitasje, $(n+\\delta)k$. Løs for $k$.", "høyere sparerate gir høyere inntektsnivå, men ikke varig høyere vekst, fordi avtakende avkastning på kapital gjør at gevinsten flater ut. Varig vekst i inntekt per innbygger krever teknologisk framgang.", "å glemme eksponenten $1/(1-\\alpha)$.") }; },
    () => { const g1 = R(4, 8, 0.5), g2 = R(1, 2, 0.5), ratio = P([2, 4, 5, 8, 10]), T = Math.log(ratio) / Math.log((1 + g1 / 100) / (1 + g2 / 100));
      return { lv: 3, title: "Konvergens", q: `Et rikt land har ${ratio} ganger så høy inntekt per innbygger som et fattig land. Det fattige vokser ${f(g1)} % i året og det rike ${f(g2)} %. Hvor mange år tar det før det fattige landet tar igjen det rike?`,
        fields: [{ label: "År", ans: T, tol: 0.5 }], sol: `$${ratio} = \\left(\\dfrac{${f(1 + g1 / 100, 3)}}{${f(1 + g2 / 100, 3)}}\\right)^T$ gir $T = \\dfrac{\\ln ${ratio}}{\\ln(${f((1 + g1 / 100) / (1 + g2 / 100), 4)})} = ${f(T, 1)}$ år.`,
        exp: ex("hvor lang tid innhenting tar.", "forholdet mellom landene endres med faktoren $(1+g_1)/(1+g_2)$ hvert år. Løs for $T$ med logaritmer.", "Solow-modellen predikerer betinget konvergens: fattige land med samme fundamentale egenskaper vokser raskere fordi kapitalen har høyere avkastning der. Men selv med høy vekst tar innhenting flere tiår.", "å bruke differansen i vekstrater lineært, eller glemme å ta logaritmen.") }; },
    () => { const gY = R(1, 4, 0.1), n = R(0.2, 1.5, 0.1);
      return { lv: 1, title: "Vekst per arbeider", q: `BNP vokser ${f(gY, 1)} % og antall arbeidere ${f(n, 1)} %. Hva er veksten i BNP per arbeider (tilnærmet)?`, fields: [{ label: "Vekst (%)", ans: gY - n }], sol: `$${f(gY, 1)} - ${f(n, 1)} = ${f(gY - n, 1)}$ %.`,
        exp: ex("skillet mellom samlet vekst og vekst per arbeider.", "vekstraten i en brøk er tilnærmet differansen mellom vekstratene.", "i stasjonær tilstand i Solow-modellen vokser BNP med befolkningsveksten pluss teknologiveksten, mens BNP per arbeider bare vokser med teknologien.", "å legge sammen vekstratene.") }; },
    () => { const n = P([0.01, 0.015, 0.02]), d = P([0.04, 0.05, 0.06]), K = R(500, 1500, 50), req = (n + d) * K;
      return { lv: 2, title: "Investeringsbehov", q: `Kapitalen er ${K}, arbeidsstyrken vokser ${f(n * 100, 1)} % og depresieringsraten er ${f(d * 100)} %. Hvor store bruttoinvesteringer trengs for å holde kapital per arbeider konstant?`,
        fields: [{ label: "I", ans: req }], sol: `$I = (n + \\delta)K = (${f(n, 3)} + ${f(d, 2)})\\cdot ${K} = ${f(req)}$.`,
        exp: ex("break-even-investeringen i Solow-modellen.", "investeringene må erstatte slitt kapital ($\\delta K$) og gi nye arbeidere like mye kapital som de eksisterende ($nK$).", "rask befolkningsvekst krever mye investering bare for å stå stille. Det er en grunn til at land med høy befolkningsvekst ofte har lavere inntekt per innbygger.", "å glemme befolkningsveksten.") }; }
  ]);

  // ---------- M14 Syntese ----------
  X("M14", [DRILL.M5[DRILL.M5.length - 2], DRILL.M10[DRILL.M10.length - 3], DRILL.M8[DRILL.M8.length - 2], DRILL.M12[DRILL.M12.length - 1]]);
})();
