// Modul M8 – Pengepolitikk og IS–RR–PK. Fullstendig innhold.
window.MODULES = window.MODULES || {};

MODULES.M8 = {
  id: "M8", title: "Pengepolitikk: IS–RR–PK-modellen", status: "full", weight: "Svært høy",
  chapters: "Holden kap. 9 og 10",
  lectures: "F8 Pengepolitikk I · F9 Pengepolitikk II · F15 Oppsummering (repetisjon av IS–RR–PK)",
  seminars: "Seminar 7 (Pengepolitikk I) · Seminar 8 (Pengepolitikk II) · Seminar 9 (ii)–(iii) (finanspolitikk i IS–RR)",
  intro: String.raw`
<p>I 2021 var styringsrenten i Norge 0 %. Så kom prisveksten etter pandemien og energikrisen, og Norges Bank satte renten opp i rask rekkefølge, til 4,5 % i desember 2023. Ifølge forelesningsfoilene lå den på 4 % i mars 2026. Hvorfor gjorde banken det, og hvorfor ble det ikke en dyp krise?</p>
<p>Svaret ligger i modellen du lærer her, og som er <strong>selve eksamensmodellen</strong> i ECON1310. Alle sju ordinære eksamenssett fra 2023 til 2026 har en modelloppgave i IS–RR–PK som teller 50–60 %. Modellen setter sammen tre ting du allerede kjenner:</p>
<ul>
<li><strong>IS</strong>: Keynes-modellen (M5) der konsum og investeringer avhenger negativt av realrenta.</li>
<li><strong>PK</strong>: Phillips-kurven (M7). Høyt aktivitetsnivå gir press i arbeidsmarkedet og høyere inflasjon.</li>
<li><strong>RR</strong>: sentralbankens renteregel. Banken setter renta opp når inflasjonen er over målet og når BNP er over potensielt nivå.</li>
</ul>
<p>Modellen viser hvordan sentralbanken <em>demper</em> etterspørselssjokk, hvorfor et kostnadssjokk gir et vanskelig valg mellom lav inflasjon og høy aktivitet, og hvorfor finanspolitikk virker svakere når sentralbanken følger en renteregel.</p>`,
  goals: [
    "Gjøre rede for Norges Banks mandat, styringsrenten, rentekorridoren og de tre rentekanalene",
    "Utlede IS-kurven fra Keynes-modellen med rente og forklare helningen",
    "Utlede RR-kurven ved å sette PK inn i renteregelen, og skille direkte ($d_2$) og indirekte ($d_1\\beta$) BNP-effekt på renta",
    "Løse IS–RR–PK grafisk i to steg og avgjøre for hvert sjokk hvilke kurver som skifter",
    "Analysere sjokk i $z^C$, $z^I$, $G$, $z^T$, $\\pi^*$, $\\pi^e$, $z^\\pi$ og $z^i$ med fortegn, mekanismer og figur",
    "Forklare hvorfor renteregelen demper etterspørselssjokk og hvorfor finanspolitikk virker svakere i IS–RR–PK",
    "Kjenne modellens begrensninger: nullgrensen, forventninger og finansielle friksjoner (kap. 10)"
  ],
  concepts: [
    ["Inflasjonsmålet $\\pi^*$", "Det operative målet er en årsvekst i konsumprisene som over tid er nær 2 %. Målet er fleksibelt: Norges Bank skal også bidra til høy og stabil produksjon og sysselsetting og motvirke finansielle ubalanser."],
    ["Styringsrenten (foliorenten)", "Renten bankene får på innskudd i Norges Bank opp til en kvote. Den smitter over på pengemarkedsrentene og dermed på utlåns- og innskuddsrentene."],
    ["Rentekorridoren", "D-lånsrenten (normalt 1 prosentpoeng over styringsrenten) og reserverenten (normalt 1 prosentpoeng under). Bankene låner heller til hverandre til styringsrenten."],
    ["Rentekanalene", "Etterspørselskanalen (lån blir dyrere, etterspørselen faller), valutakanalen (sterkere krone, billigere import) og forventningskanalen (prisforventninger påvirker pris- og lønnssetting)."],
    ["Realrente", "$r = i - \\pi^e$. Det er realrenta som påvirker konsum og investeringer."],
    ["Substitusjons- og inntektseffekt", "Høyere rente gjør det dyrere å låne og mer lønnsomt å spare (substitusjon, negativ for konsum). Låntakere blir fattigere og sparere rikere (inntekt, uklar). Modellen antar at substitusjonseffekten dominerer."],
    ["IS-kurven", "Kombinasjoner av $Y$ og $i$ som gir likevekt i varemarkedet. Fallende i $(Y,i)$-diagrammet."],
    ["Renteregel", "$i = d_1(\\pi - \\pi^*) + d_2\\frac{Y-Y^n}{Y^n} + z^i$. Beskriver hvordan sentralbanken setter renta."],
    ["RR-kurven", "Renteregelen med PK satt inn, slik at renta bare avhenger av $Y$. Stigende i $(Y,i)$-diagrammet."],
    ["Streng inflasjonsstyring", "Sentralbanken bryr seg bare om inflasjonen: $d_2 = 0$."],
    ["Kostnadssjokk $z^\\pi$", "Eksogen økning i inflasjonen, for eksempel høyere olje- eller energipriser. Skifter PK opp."],
    ["Nullgrensen", "Styringsrenten kan ikke settes (særlig) under null. Da mister sentralbanken sitt viktigste verktøy (kap. 10)."]
  ],
  math: String.raw`
<h4>1. IS: Keynes-modellen med rente (F8)</h4>
$$\begin{aligned}
Y &= C + I + G\\
C &= z^C + c_1(Y-T) - c_2(i-\pi^e)\\
I &= z^I + b_1Y - b_2(i-\pi^e)\\
T &= z^T + tY
\end{aligned}\qquad 0< c_1<1,\; c_2>0,\; 0< b_1<1,\; b_2>0,\; 0< t<1$$
<p>Innsetting som i M5 gir</p>
$$Y = \frac{z^C - c_1z^T + z^I + G + (c_2+b_2)\pi^e - (c_2+b_2)\,i}{1-c_1(1-t)-b_1}.$$
<p>På tilvekstform med bare $\Delta i$: $\Delta Y = -\dfrac{c_2+b_2}{1-c_1(1-t)-b_1}\,\Delta i < 0$. Renta påvirker BNP gjennom konsum ($c_2$) og investeringer ($b_2$), og effekten forsterkes av multiplikatoren.</p>
<p><strong>Helning.</strong> Med $i$ på andreaksen er $\dfrac{\Delta i}{\Delta Y}\Big|_{IS} = -\dfrac{1-c_1(1-t)-b_1}{c_2+b_2}$. Store $c_2$, $b_2$ eller stor multiplikator gir <em>slakere</em> IS (renta har stor effekt på BNP). Endringer i $i$ gir bevegelse langs IS. Endringer i $z^C, z^I, G, z^T, \pi^e$ gir skift. Positiv $\Delta Y$ for gitt $i$ betyr skift mot høyre (= oppover).</p>
<p class="note">Åpen økonomi (V23, H23, V24): legg til $+X$ i telleren og $+a$ i nevneren.</p>

<h4>2. PK: Phillips-kurven (fra M7)</h4>
$$\pi = \pi^e + \beta\,\frac{Y-Y^n}{Y^n} + z^\pi,\qquad \beta>0 .$$
<p>Positivt BNP-gap gir lav ledighet, høyere lønnsvekst og høyere prisvekst. $Y^n$ og $\pi^e$ holdes konstante (kortsiktig, statisk analyse).</p>

<h4>3. Renteregelen og RR (F9)</h4>
$$i = d_1(\pi-\pi^*) + d_2\,\frac{Y-Y^n}{Y^n} + z^i,\qquad d_1>0,\; d_2>0 .$$
<p>Høyresiden har to endogene variabler, $\pi$ og $Y$. Vi setter inn PK for $\pi$:</p>
$$\begin{aligned}
i &= d_1\Bigl(\pi^e + \beta\frac{Y-Y^n}{Y^n} + z^\pi - \pi^*\Bigr) + d_2\frac{Y-Y^n}{Y^n} + z^i\\
&= d_1(\pi^e - \pi^*) + d_1z^\pi + (d_1\beta + d_2)\,\frac{Y-Y^n}{Y^n} + z^i .
\end{aligned}$$
<p>BNP påvirker renta på to måter: <strong>direkte</strong> via $d_2$ (sentralbanken reagerer på aktiviteten) og <strong>indirekte</strong> via $d_1\beta$ (høyere aktivitet gir høyere inflasjon, som sentralbanken reagerer på). Å blande disse er en typisk eksamensfeil (V25).</p>
<p>RR skifter ved endring i $\pi^e$, $\pi^*$, $z^\pi$ og $z^i$. Endring i $Y$ gir bevegelse langs RR.</p>

<h4>4. Løsning i to steg</h4>
<ol>
<li><strong>IS og RR</strong> har bare $Y$ og $i$ som endogene variabler: to ligninger, to ukjente. Skjæringen gir $Y$ og $i$.</li>
<li><strong>PK</strong> gir deretter $\pi$ for den $Y$ du fant.</li>
</ol>
<p>I forelesningen løses modellen grafisk, men ligningene trengs for å avgjøre hvilke kurver som skifter og i hvilken retning.</p>

<h4>5. Algebraisk løsning (utover forelesningen – nyttig kontroll for deg)</h4>
<p>La $M \equiv 1-c_1(1-t)-b_1$, $h \equiv c_2+b_2$ og $k \equiv (d_1\beta + d_2)/Y^n$. På tilvekstform:</p>
$$\text{IS: } M\Delta Y = \Delta z^C - c_1\Delta z^T + \Delta z^I + \Delta G + h\Delta\pi^e - h\Delta i$$
$$\text{RR: } \Delta i = d_1(\Delta\pi^e - \Delta\pi^*) + d_1\Delta z^\pi + k\,\Delta Y + \Delta z^i$$
<p>Sett RR inn i IS og samle $\Delta Y$:</p>
$$\boxed{\;\Delta Y = \frac{\Delta z^C - c_1\Delta z^T + \Delta z^I + \Delta G + h(1-d_1)\Delta\pi^e + hd_1\Delta\pi^* - hd_1\Delta z^\pi - h\Delta z^i}{M + hk}\;}$$
<p>Deretter $\Delta i$ fra RR og $\Delta\pi = \Delta\pi^e + \beta\Delta Y/Y^n + \Delta z^\pi$ fra PK. To innsikter du kan bruke i drøftinger:</p>
<ul>
<li>Nevneren $M + hk$ er større enn $M$. Renteregelen <em>demper</em> alle etterspørselssjokk og også finanspolitikken: $\Delta Y = \Delta G/(M+hk) < \Delta G/M$ (Seminar 9 iii).</li>
<li>Økte inflasjonsforventninger gir lavere BNP bare hvis $d_1>1$. Da øker sentralbanken nominell rente mer enn forventningene, slik at <em>realrenta</em> øker. Dette er Taylor-prinsippet. Grafisk skifter alle tre kurvene (F9 eksempel 3), og nettoeffekten på $Y$ er uklar uten denne betingelsen.</li>
</ul>`,
  graph: String.raw`
<p>Øverste panel: IS og RR i $(Y, i)$-diagrammet. Nederste panel: PK i $(Y, \pi)$-diagrammet. Den stiplede loddrette linjen er $Y^n$. Velg et sjokk og se hvilke kurver som flytter seg (heltrukket ny, stiplet gammel). A er utgangspunktet og B den nye likevekten.</p>
<div class="widget" data-widget="isrrpk"></div>
<p>Øv slik: velg et sjokk, <em>forutsi</em> først hvilke kurver som skifter og hvilken vei $Y$, $i$ og $\pi$ går, og trykk så «Vis». Prøv $d_2 = 0$ (streng inflasjonsstyring) med kostnadssjokk, og sammenlign med høy $d_2$.</p>
<p><strong>Enheter i simulatoren:</strong> $Y^n = 100$, så BNP-gapet i prosent er $Y - 100$. Renter og inflasjon er i prosent, $\beta$ er prosentpoeng inflasjon per prosent BNP-gap, og $h = c_2+b_2$ er BNP-enheter per prosentpoeng realrente.</p>`,
  derivations: String.raw`
<h4>Sjokktabell (F9 og eksamen)</h4>
<table class="tbl stack">
<thead><tr><th>Sjokk</th><th>IS</th><th>RR</th><th>PK</th><th>$Y$</th><th>$i$</th><th>$\pi$</th></tr></thead>
<tbody>
<tr><td>$\Delta z^I>0$ (eller $z^C$, $G$)</td><td>høyre</td><td>–</td><td>–</td><td>+</td><td>+</td><td>+</td></tr>
<tr><td>$\Delta z^T>0$</td><td>venstre</td><td>–</td><td>–</td><td>−</td><td>−</td><td>−</td></tr>
<tr><td>$\Delta \pi^*<0$</td><td>–</td><td>opp</td><td>–</td><td>−</td><td>+</td><td>−</td></tr>
<tr><td>$\Delta z^\pi>0$ (kostnadssjokk)</td><td>–</td><td>opp</td><td>opp</td><td>−</td><td>+</td><td>+</td></tr>
<tr><td>$\Delta \pi^e>0$</td><td>høyre</td><td>opp</td><td>opp</td><td>− hvis $d_1>1$</td><td>+</td><td>+</td></tr>
<tr><td>$\Delta z^i>0$</td><td>–</td><td>opp</td><td>–</td><td>−</td><td>+</td><td>−</td></tr>
</tbody></table>

<h4>Eksempel 1: Økte investeringer, $\Delta z^I>0$ (F9, eksamen V26 med motsatt fortegn i V24)</h4>
$$\text{IS: } \Delta Y = \frac{\Delta z^I}{1-c_1(1-t)-b_1}>0 \text{ for gitt } i \;\Rightarrow\; \text{IS skifter mot høyre}$$
$$\text{RR: } \Delta i = (d_1\beta+d_2)\frac{\Delta Y}{Y^n}>0 \;\Rightarrow\; \text{bevegelse langs RR}$$
$$\text{PK: } \Delta\pi = \beta\frac{\Delta Y}{Y^n}>0 \;\Rightarrow\; \text{bevegelse langs PK}$$
<p><strong>Mekanismer:</strong> Økte investeringer øker etterspørselen direkte og via multiplikatoren (høyere inntekt, høyere konsum og høyere investeringer gjennom $b_1$). Høyere aktivitet gir lavere ledighet, lønnspress og høyere inflasjon (PK). Sentralbanken setter renta opp både fordi inflasjonen stiger ($d_1\beta$) og fordi BNP-gapet øker ($d_2$). Høyere realrente demper konsum ($c_2$) og investeringer ($b_2$). Ny likevekt B har høyere $Y$, $i$ og $\pi$, men lavere $Y$ og $\pi$ enn om renta var holdt fast.</p>

<h4>Eksempel 2: Lavere inflasjonsmål, $\Delta\pi^*<0$ (F9)</h4>
<p>RR: $\Delta i = -d_1\Delta\pi^* > 0$ for gitt $Y$, så RR skifter opp. Langs IS faller $Y$ fordi renta øker. Langs PK faller $\pi$. Utenfor modellen: på sikt faller trolig $\pi^e$, og da kan renta settes ned igjen.</p>

<h4>Eksempel 3: Kostnadssjokk, $\Delta z^\pi > 0$ (eksamen V25)</h4>
<p>PK skifter opp med $\Delta z^\pi$. RR skifter opp med $d_1\Delta z^\pi$. IS ligger fast. Resultat: $Y$ faller og $\pi$ øker (men mindre enn $\Delta z^\pi$). Sentralbanken står i en <strong>avveining</strong>: å bekjempe inflasjonen koster aktivitet. Med $d_2 = 0$ reagerer banken kraftigere, og BNP faller mer. Med høy $d_2$ tillates mer inflasjon. Dette er kjernen i drøftingen i V25 (sentralbanksjef med inflasjon over målet).</p>
<p>Algebraisk: $\Delta\pi = \Delta z^\pi\Bigl(1 - \dfrac{\beta h d_1/Y^n}{M + hk}\Bigr)$, og siden $hk \ge h d_1\beta/Y^n$ ligger parentesen mellom 0 og 1.</p>

<h4>Eksempel 4: Skatteøkning med og uten renteregel (eksamen H25)</h4>
<p>Fast rente: $\Delta Y = -c_1\Delta z^T/M$. Med renteregel: $\Delta Y = -c_1\Delta z^T/(M+hk)$. Sentralbanken setter renta <em>ned</em> og demper fallet. Rollen til $t$: høyere $t$ gir større $M$ og mindre utslag. Det er den automatiske stabilisatoren igjen.</p>`,
  examples: [
    { level: "Intuitivt", title: "Hvorfor setter Norges Bank opp renta når økonomien går godt?",
      q: String.raw`Forklar uten matematikk hvorfor sentralbanken setter opp renta når bedriftene investerer mye og ledigheten er lav.`,
      a: String.raw`Høy aktivitet betyr at bedriftene konkurrerer om arbeidskraften. Lønningene stiger, og bedriftene veltrer kostnadene over i prisene. Inflasjonen kan bli liggende over målet. Høyere rente gjør lån dyrere og sparing mer attraktivt, slik at etterspørselen dempes og presset avtar. Banken «lener seg mot vinden».` },
    { level: "Matematisk", title: "Investeringssjokk i tall",
      q: String.raw`$M = 0{,}5$, $h = c_2+b_2 = 2$, $d_1 = 1{,}5$, $d_2 = 0{,}5$, $\beta = 0{,}4$ (BNP-gapet målt i prosent, $Y^n = 100$). Investeringene øker med $\Delta z^I = 3$. Finn $\Delta Y$, $\Delta i$ og $\Delta\pi$, og sammenlign med fast rente.`,
      a: String.raw`$k = d_1\beta + d_2 = 0{,}6 + 0{,}5 = 1{,}1$ (per prosent gap). $\Delta Y = 3/(0{,}5 + 2\cdot 1{,}1) = 3/2{,}7 \approx 1{,}11$. $\Delta i = 1{,}1\cdot 1{,}11 \approx 1{,}22$ prosentpoeng. $\Delta\pi = 0{,}4\cdot 1{,}11 \approx 0{,}44$ prosentpoeng.<br>Kontroll i IS: $0{,}5\cdot 1{,}11 = 0{,}56$ og $3 - 2\cdot 1{,}22 = 0{,}56$ ✓.<br>Med fast rente: $\Delta Y = 3/0{,}5 = 6$ og $\Delta\pi = 2{,}4$. Renteregelen fjerner over 80 % av utslaget.` },
    { level: "Eksamensnivå", title: "Økt sparing (V25-type)",
      q: String.raw`Husholdningene blir mer forsiktige: $\Delta z^C<0$. (a) Vis matematisk hvilke kurver som skifter. (b) Forklar mekanismene og tegn figur. (c) Hva er direkte og indirekte effekt på renta? (d) Hvordan påvirker $c_1$ utslaget?`,
      a: String.raw`(a) IS: $\Delta Y = \Delta z^C/(1-c_1(1-t)-b_1) < 0$ for gitt $i$, så IS skifter mot venstre. RR og PK skifter ikke ($z^C$ står ikke i dem). Bevegelse langs RR: $\Delta i = (d_1\beta+d_2)\Delta Y/Y^n<0$. Langs PK: $\Delta\pi = \beta\Delta Y/Y^n < 0$.<br>
(b) Lavere konsum gir lavere produksjon og inntekt, så konsum og investeringer faller ytterligere (multiplikatoren, forsterket av $b_1$ og dempet av $t$). Høyere ledighet gir lavere lønnsvekst og lavere inflasjon. Sentralbanken setter ned renta, og lavere realrente stimulerer konsum og investeringer og demper fallet. Figur: IS₁→IS₂ mot venstre, A→B langs RR ned til venstre; i PK-panelet A→B langs PK ned. Merk aksene ($Y$, $i$ og $Y$, $\pi$), $Y^n$ og $\pi^e$.<br>
(c) Direkte: $d_2\Delta Y/Y^n$ (respons på aktivitet). Indirekte: $d_1\beta\Delta Y/Y^n$ (respons på inflasjonen som aktiviteten skaper).<br>
(d) Høyere $c_1$ gir større multiplikator og slakere IS. Det samme sjokket gir et større horisontalt skift i IS og et større fall i $Y$, $i$ og $\pi$.` }
  ],
  tasks: [
    { id: "M8-1", level: 1, src: "gen", q: String.raw`Hva er forskjellen på styringsrenten, D-lånsrenten og reserverenten? Hvorfor påvirker styringsrenten boliglånsrenten, selv om bare bankene har konto i Norges Bank?`,
      a: String.raw`Styringsrenten: rente på bankenes innskudd i Norges Bank opp til en kvote. D-lånsrenten (normalt +1 pp): rente når bankene låner over natten. Reserverenten (normalt −1 pp): rente på innskudd over kvoten. Banker med for mye innskudd låner heller ut til banker med for lite, til omtrent styringsrenten. Dermed styrer den pengemarkedsrentene, som er bankenes finansieringskostnad og smitter over på kunderentene.` },
    { id: "M8-2", level: 1, src: "gen", q: String.raw`Hvorfor heller IS-kurven nedover, og hva avgjør hvor slak den er?`,
      a: String.raw`Høyere rente gir høyere realrente, som demper konsum ($c_2$) og investeringer ($b_2$). For å ha likevekt i varemarkedet må da produksjonen være lavere. Kurven er slakere jo større $c_2 + b_2$ og jo større multiplikatoren $1/(1-c_1(1-t)-b_1)$ er.` },
    { id: "M8-3", level: 2, src: "gen", q: String.raw`Utled RR-kurven fra renteregelen og Phillips-kurven. Hvilke eksogene variabler skifter RR, og i hvilken retning?`,
      a: String.raw`Se del C3: $i = d_1(\pi^e - \pi^*) + d_1z^\pi + (d_1\beta + d_2)\frac{Y-Y^n}{Y^n} + z^i$. Opp ved $\Delta\pi^e>0$, $\Delta\pi^*<0$, $\Delta z^\pi>0$, $\Delta z^i>0$, og motsatt ved motsatte fortegn.` },
    { id: "M8-4", level: 2, src: "gen", q: String.raw`Med tallene fra eksempel 2 (men $\Delta z^I = 0$): et kostnadssjokk $\Delta z^\pi = 1$. Finn $\Delta Y$, $\Delta i$ og $\Delta\pi$. Gjenta med $d_2 = 0$.`,
      a: String.raw`$\Delta Y = -hd_1\Delta z^\pi/(M + hk) = -2\cdot 1{,}5/(0{,}5 + 2\cdot 1{,}1) = -3/2{,}7 \approx -1{,}11$. $\Delta i = d_1\Delta z^\pi + k\Delta Y = 1{,}5 - 1{,}22 = 0{,}28$. $\Delta\pi = 1 + 0{,}4(-1{,}11) \approx 0{,}56$.<br>
$d_2 = 0$: $k = 0{,}6$, $\Delta Y = -3/(0{,}5+1{,}2) \approx -1{,}76$, $\Delta i = 1{,}5 - 0{,}6\cdot 1{,}76 \approx 0{,}44$, $\Delta\pi = 1 - 0{,}4\cdot 1{,}76 \approx 0{,}29$. Streng inflasjonsstyring gir lavere inflasjon, men et større fall i BNP.` },
    { id: "M8-5", level: 3, src: "gen", q: String.raw`Vis at økt offentlig bruk $\Delta G$ gir mindre BNP-effekt i IS–RR–PK enn i Keynes-modellen med fast rente, og forklar hvorfor. Hva skjer i det ekstreme tilfellet der renta settes slik at $Y = Y^n$ hele tiden?`,
      a: String.raw`Fast rente: $\Delta Y = \Delta G/M$. Renteregel: $\Delta Y = \Delta G/(M + hk) < \Delta G/M$. Høyere $G$ gir høyere aktivitet og inflasjon, og sentralbanken setter opp renta, slik at privat konsum og investeringer fortrenges (rentebasert crowding out). Ekstremtilfellet ($k\to\infty$): $\Delta Y \to 0$. Finanspolitikken fortrenger da like mye privat etterspørsel som den tilfører.` },
    { id: "M8-6", level: 3, src: "gen", q: String.raw`Drøft: Inflasjonen er over målet, men ledigheten stiger, og markedet har ventet rentekutt (V25-type drøfting). Hva bør sentralbanken gjøre? Bruk modellen og trekk inn forhold utenfor modellen.`,
      a: String.raw`Struktur: (1) Diagnose: kostnadssjokk ($z^\pi$) eller etterspørselssvikt? Et kostnadssjokk gir høy inflasjon og lav aktivitet samtidig. (2) Avveining i modellen: høy $d_1$ gir raskere inflasjonsfall, men større BNP-fall. Høy $d_2$ gir det motsatte. (3) Forventninger: hvis inflasjonsforventningene stiger ($\pi^e$), skifter PK opp, og det blir dyrere å få inflasjonen ned senere. Troverdighet taler mot å kutte for tidlig. (4) Kronekursen: et kutt kan svekke kronen og gi importert inflasjon (valutakanalen). (5) Et overraskende kutt kan svekke troverdigheten, mens å holde renta kan stramme inn mer enn ventet. (6) Konklusjon: avhenger av om sjokket er midlertidig, hvor forankrede forventningene er og hvor raskt ledigheten stiger. Begrunn valget ditt.` },
    { id: "M8-U1", level: 2, src: "uio", q: String.raw`<strong>Seminar 7 (V26)</strong>: IS-helning og $c_2$, IS–PK med fast rente, renteregel og $d_2$ ved streng inflasjonsstyring, IS–RR–PK med $\Delta z^I<0$. Diskusjon om renteutsiktene for boligkjøp.`, a: String.raw`Løsningsforslag i Canvas (Seminar 7 – løsning).` },
    { id: "M8-U2", level: 2, src: "uio", q: String.raw`<strong>Seminar 8 (V26)</strong>: rentekanalene, kostnadssjokket 2021–22, kostnader ved inflasjon, lese Pengepolitisk rapport (KPI vs. KPI-JAE).`, a: String.raw`Løsningsforslag i Canvas (Seminar 8 – løsning).` },
    { id: "M8-U3", level: 3, src: "uio", q: String.raw`<strong>Seminar 9 (V26)</strong> (ii)–(iii): positivt konsumsjokk i IS–RR med eksogent og endogent nettoskattebeløp. Hvorfor virker finanspolitikken svakere i IS–RR–PK?`, a: String.raw`Løsningsforslag i Canvas (Seminar 9 – løsning). Se oppgave M8-5.` }
  ],
  examRel: String.raw`
<p>Modelloppgaven i <strong>alle</strong> sju ordinære eksamenssett V23–V26 bruker denne modellen (se Tidligere eksamener). Fast mønster:</p>
<ol>
<li>Tolk ligningene og parameterne. Er modellen determinert?</li>
<li>Vis matematisk hvordan et sjokk påvirker IS, RR og PK (skift eller bevegelse).</li>
<li>Forklar alle mekanismene og tegn figuren (IS–RR og PK, med A→B).</li>
<li>Rollen til én parameter ($b_1$, $t$, $c_1$, $c_2$, $d_1$, $d_2$).</li>
<li>Ofte: direkte og indirekte effekt på renta, eller hva som skjer om $\pi^e$ tilpasser seg.</li>
</ol>
<p>Sensor trekker for figur uten aksenavn og kurvenavn, for manglende mekanismer og for å blande $d_2$ og $d_1\beta$.</p>`,
  summary: String.raw`
<ul>
<li>IS: $Y = \frac{z^C - c_1z^T + z^I + G + (c_2+b_2)(\pi^e - i)}{1-c_1(1-t)-b_1}$, fallende i $(Y,i)$.</li>
<li>PK: $\pi = \pi^e + \beta\frac{Y-Y^n}{Y^n} + z^\pi$, stigende i $(Y,\pi)$.</li>
<li>RR: $i = d_1(\pi^e-\pi^*) + d_1z^\pi + (d_1\beta+d_2)\frac{Y-Y^n}{Y^n} + z^i$, stigende i $(Y,i)$.</li>
<li>Skift: bare når en variabel som ikke står på aksene endres.</li>
<li>Renteregelen demper etterspørselssjokk og finanspolitikk: nevneren blir $M + hk$.</li>
<li>Kostnadssjokk gir en avveining mellom inflasjon og aktivitet. $d_2$ bestemmer fordelingen.</li>
</ul>`,
  quiz: [
    { type: "Grafisk", q: "Et positivt konsumsjokk $\\Delta z^C>0$ i IS–RR–PK. Hvilke kurver skifter?", opts: ["IS, RR og PK", "Bare IS", "Bare RR", "IS og PK"], c: 1, why: "$z^C$ står bare i IS-ligningen. RR og PK påvirkes gjennom $Y$, som gir bevegelse langs kurvene." },
    { type: "Grafisk", q: "Et kostnadssjokk $\\Delta z^\\pi>0$. Hvilke kurver skifter?", opts: ["Bare PK", "PK og RR", "IS og PK", "Alle tre"], c: 1, why: "$z^\\pi$ står i PK, og fordi RR er renteregelen med PK satt inn, står $d_1z^\\pi$ også i RR. IS påvirkes ikke direkte." },
    { type: "Begrep", q: "Hva er den indirekte effekten av økt BNP på renta i RR?", opts: ["$d_2$", "$d_1\\beta$", "$c_2+b_2$", "$d_1$"], c: 1, why: "Økt BNP øker inflasjonen med $\\beta$ (via PK), og sentralbanken reagerer på inflasjonen med $d_1$. $d_2$ er den direkte effekten." },
    { type: "Resonnement", q: "Hvorfor gir økt $G$ mindre BNP-effekt i IS–RR–PK enn med fast rente?", opts: ["Fordi skattene øker", "Fordi sentralbanken setter opp renta, slik at privat etterspørsel fortrenges", "Fordi importen øker", "Fordi PK skifter"], c: 1, why: "Renteregelen gir $\\Delta i>0$ når $Y$ og $\\pi$ øker. Høyere realrente demper $C$ og $I$. Nevneren blir $M + hk$ i stedet for $M$." },
    { type: "Begrep", q: "Hva betyr streng inflasjonsstyring i renteregelen?", opts: ["$d_1 = 0$", "$d_2 = 0$", "$\\pi^* = 0$", "$z^i = 0$"], c: 1, why: "Ved streng inflasjonsstyring reagerer sentralbanken bare på inflasjonsavviket, ikke på produksjonsgapet." },
    { type: "Beregning", q: "$M = 0{,}5$, $h = 2$, $k = d_1\\beta + d_2 = 1{,}1$ (BNP-gap i %). $\\Delta G = 5{,}4$. Hva er $\\Delta Y$?", opts: ["10,8", "2,0", "5,4", "1,1"], c: 1, why: "$\\Delta Y = 5{,}4/(0{,}5 + 2\\cdot 1{,}1) = 5{,}4/2{,}7 = 2$. Med fast rente ville det vært 10,8." },
    { type: "Resonnement", q: "Økte inflasjonsforventninger $\\Delta\\pi^e>0$. Når faller BNP i modellen?", opts: ["Alltid", "Aldri", "Når $d_1>1$, fordi realrenta da øker", "Når $d_2>1$"], c: 2, why: "$\\Delta Y \\propto h(1-d_1)\\Delta\\pi^e$. Med $d_1>1$ øker nominell rente mer enn forventningene, slik at realrenta stiger og etterspørselen faller." }
  ]
};
