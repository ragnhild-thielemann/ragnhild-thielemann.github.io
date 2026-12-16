// Modul M0 og M5 – fullstendig innhold.
// Innholdet er skrevet som HTML med LaTeX ($...$ og $$...$$), rendret med KaTeX.
// Notasjonen følger forelesningene V26 (Presterud) og seminarene, som bruker Holdens notasjon.
window.MODULES = window.MODULES || {};

MODULES.M0 = {
  id: "M0", title: "Matematisk verktøykasse", status: "full", weight: "Grunnmur",
  chapters: "Holden s. 494–500 (Enkel matematikk for økonomer, del 1)",
  lectures: "F4 (modellbygging og tilvekstform), F15 (eksamenstips)",
  seminars: "Seminar 3 (iv), (vi), (vii) – determinerthet, likevektsløsning og tilvekstform",
  intro: String.raw`
<p>All modellregning i ECON1310 bygger på det samme lille verktøysettet: et lineært ligningssystem, løst ved innsetting, og deretter skrevet på <em>tilvekstform</em> slik at du kan si hva som skjer med de endogene variablene når én eksogen variabel endres. Introforelesningen sier det rett ut: matematikken som kreves er grunnleggende algebra, å løse ligningssett og å bruke og forstå grafer.</p>
<p>For deg som har matematikkbakgrunn er ikke algebraen det vanskelige. Det vanskelige er å <strong>oversette</strong> mellom matematikken og økonomien: å vite hvorfor et ledd står der, hva et fortegn betyr, og å skrive ned mellomregningene slik sensor vil se dem. Denne modulen samler verktøyene og viser hvordan de henger sammen med matematikken du kjenner (lineær algebra, partiellderivasjon og geometriske rekker).</p>`,
  goals: [
    "Skille mellom endogene variabler, eksogene variabler og parametere",
    "Sjekke at en modell er determinert (telleregelen)",
    "Løse et lineært ligningssystem ved innsetting og skrive likevektsløsningen (redusert form)",
    "Skrive en løsning på tilvekstform og bruke den til komparativ statikk",
    "Bestemme fortegnet på en effekt ut fra antakelsene om parameterne",
    "Regne prosentvise endringer, vekstrater, realvekst og BNP-gap"
  ],
  concepts: [
    ["Endogen variabel", "Bestemmes inne i modellen; det modellen skal forklare (for eksempel $Y$, $C$)."],
    ["Eksogen variabel", "Bestemmes utenfor modellen og tas som gitt (for eksempel $G$, $z^C$). Endringer i eksogene variabler er «sjokkene» vi analyserer."],
    ["Parameter", "Fast tall som beskriver hvordan økonomien virker (for eksempel $c_1$). Antas kjent og konstant i analysen."],
    ["Strukturform", "Modellen slik den er skrevet opp: én ligning per sammenheng (definisjoner, adferdsfunksjoner, likevektsbetingelser)."],
    ["Likevektsløsning (redusert form)", "En endogen variabel uttrykt kun ved eksogene variabler og parametere."],
    ["Telleregelen", "En modell er (normalt) determinert når antall uavhengige ligninger er lik antall endogene variabler."],
    ["Tilvekstform", "Ligningen skrevet med endringer: $\\Delta y = b\\,\\Delta x + c\\,\\Delta z$. Konstanter faller bort."],
    ["Komparativ statikk", "Sammenligning av to likevekter før og etter en endring i en eksogen variabel. Sier ingenting om tilpasningsbanen."],
    ["Multiplikator", "Endring i en endogen variabel per enhet endring i en eksogen variabel, for eksempel $\\Delta Y/\\Delta G$."],
    ["BNP-gap", "$\\dfrac{Y-Y^n}{Y^n}$: hvor langt faktisk BNP er fra potensielt BNP, i prosent av potensielt BNP."]
  ],
  math: String.raw`
<h4>1. Modellens byggeklosser</h4>
<p>En makromodell i dette faget består av tre typer ligninger:</p>
<ul>
<li><strong>Likevektsbetingelser</strong> eller definisjoner, som $Y = C + I + G$ (det som produseres, blir brukt).</li>
<li><strong>Adferdsfunksjoner</strong>, som $C = z^C + c_1(Y-T)$ (hvordan husholdningene oppfører seg).</li>
<li><strong>Politikkregler</strong>, som renteregelen $i = d_1(\pi-\pi^*) + d_2\frac{Y-Y^n}{Y^n} + z^i$.</li>
</ul>
<p>Før du regner: list opp endogene og eksogene variabler og parametere, og tell. To ligninger og to endogene variabler ($Y$, $C$) betyr at modellen er determinert.</p>

<h4>2. Løse ved innsetting – fem faste steg</h4>
<p>Med modellen $Y = C + I + G$ og $C = z^C + c_1(Y-T)$:</p>
$$\begin{aligned}
Y &= z^C + c_1(Y-T) + I + G &&\text{sett adferdsfunksjonen inn i likevektsbetingelsen}\\
Y &= z^C + c_1Y - c_1T + I + G &&\text{løs opp parentesen}\\
Y - c_1Y &= z^C - c_1T + I + G &&\text{samle alle } Y\text{-ledd på venstre side}\\
Y(1-c_1) &= z^C - c_1T + I + G &&\text{faktoriser ut } Y\\
Y &= \frac{z^C - c_1T + I + G}{1-c_1} &&\text{del på faktoren (lovlig fordi } 1-c_1>0)
\end{aligned}$$
<p>Nå er $Y$ forklart av eksogene variabler og parametere alene, og modellen er <em>løst</em>. $C$ trenger du ikke løse eksplisitt: når $Y$ er kjent, gir konsumfunksjonen $C$.</p>

<h4>3. Tilvekstform</h4>
<p>Hvis $y = a + bx + cz$ gjelder både før (indeks 1) og etter (indeks 2) en endring, kan du trekke ligningene fra hverandre:</p>
$$y_2 - y_1 = (a + bx_2 + cz_2) - (a + bx_1 + cz_1) = b(x_2-x_1) + c(z_2-z_1)\;\Longrightarrow\; \Delta y = b\,\Delta x + c\,\Delta z.$$
<p>Konstanten $a$ forsvinner. Fordi modellene er lineære, er dette <em>eksakt</em> og ikke en tilnærming. Tilvekstformen er det totale differensialet, og koeffisientene er de partielle deriverte: $\partial Y/\partial G = 1/(1-c_1)$.</p>
<p class="note">Vanlig feil: å skrive $\Delta T = 0$ og tro det betyr $T=0$. Det betyr bare at $T$ ikke endres.</p>

<h4>4. Matriseformen (utover pensum, men nyttig for deg)</h4>
<p>Systemet over kan skrives $A\mathbf{x} = \mathbf{b}$ med de endogene variablene i $\mathbf{x}$:</p>
$$\begin{pmatrix} 1 & -1 \\ -c_1 & 1\end{pmatrix}\begin{pmatrix} Y \\ C\end{pmatrix} = \begin{pmatrix} I + G \\ z^C - c_1T\end{pmatrix},\qquad \det A = 1 - c_1 .$$
<p>Modellen er determinert nøyaktig når $\det A \neq 0$. Det er den presise versjonen av telleregelen: å telle ligninger er ikke nok hvis to ligninger er lineært avhengige. Cramers regel gir $Y = \dfrac{(I+G) + (z^C-c_1T)}{1-c_1}$, altså det samme som innsetting. Multiplikatoren $1/(1-c_1)$ er $1/\det A$. Derfor «eksploderer» multiplikatoren når nevneren nærmer seg null, og derfor antar oppgavene alltid at nevneren er positiv.</p>

<h4>5. Multiplikatoren som geometrisk rekke</h4>
<p>Veien til likevekt: en økning $\Delta G$ gir først $\Delta G$ i inntekt, så $c_1\Delta G$ ekstra konsum, så $c_1^2\Delta G$, og så videre:</p>
$$\Delta Y = \Delta G\,(1 + c_1 + c_1^2 + \dots) = \frac{\Delta G}{1-c_1},\qquad 0< c_1<1 .$$
<p>Modellen er statisk og viser bare summen, altså den endelige effekten. Rekken er intuisjonen bak tallet.</p>

<h4>6. Fortegnsanalyse</h4>
<p>På eksamen får du sjelden tall. Du må argumentere for fortegn ut fra parameterantakelsene. Eksempel: med $0< c_1<1$ er $1-c_1>0$, så $\Delta Y = \Delta G/(1-c_1)$ har samme fortegn som $\Delta G$, og $|\Delta Y| > |\Delta G|$. Skriv alltid hvilken antakelse du bruker («siden $0< c_1<1$ …»).</p>

<h4>7. Prosent, vekst og gap</h4>
<ul>
<li>Prosentvis endring: $\dfrac{X_2-X_1}{X_1}\cdot 100$. Endring i <em>prosentpoeng</em> er differansen mellom to prosenttall (renta går fra 4 % til 4,5 % = +0,5 prosentpoeng, men +12,5 prosent).</li>
<li>Vekstrate: $g_X = \dfrac{\Delta X}{X} \approx \Delta \ln X$ for små endringer.</li>
<li>Nominell og reell vekst: $1+g_{\text{nom}} = (1+g_{\text{real}})(1+\pi)$, slik at $g_{\text{real}} \approx g_{\text{nom}} - \pi$.</li>
<li>Prisindeks: $P_t = 100\cdot \dfrac{\text{kostnad for kurven i år } t}{\text{kostnad i basisåret}}$. Inflasjon: $\pi_t = \dfrac{P_t - P_{t-1}}{P_{t-1}}$.</li>
<li>BNP-gap: $\dfrac{Y-Y^n}{Y^n}$. Positivt gap = høykonjunktur (press), negativt gap = lavkonjunktur (ledig kapasitet).</li>
</ul>`,
  graph: String.raw`
<p>Bevegelse <em>langs</em> en kurve og <em>skift</em> i kurven er det viktigste grafiske skillet i faget. En linje $y = a + bx$ <strong>skifter</strong> når konstantleddet $a$ endres (her samles de eksogene variablene) og <strong>vris</strong> når helningen $b$ endres (en parameter). Endres $x$, beveger vi oss langs linjen. Prøv selv:</p>
<div class="widget" data-widget="line"></div>
<p>Regelen fra forelesningen: en kurve skifter når endringen skyldes en variabel som <em>ikke</em> står på noen av aksene. Endringer i aksevariablene gir bevegelse langs kurven.</p>`,
  derivations: String.raw`
<h4>Utledning: tilvekstform for en løsning med flere eksogene variabler</h4>
<p>Fra $Y = \dfrac{z^C - c_1T + I + G}{1-c_1}$ følger, med samme trekk-fra-hverandre-argument som over (parameteren $c_1$ er uendret):</p>
$$\Delta Y = \frac{\Delta z^C - c_1\Delta T + \Delta I + \Delta G}{1-c_1}.$$
<p>Hver eksogen variabel får sin egen multiplikator: $1/(1-c_1)$ for $z^C$, $I$ og $G$, men $-c_1/(1-c_1)$ for $T$. Skatteendringen virker svakere fordi husholdningene sparer andelen $1-c_1$ av endringen i disponibel inntekt.</p>
<h4>Utledning: balansert budsjett</h4>
<p>Med $\Delta G = \Delta T$:</p>
$$\Delta Y = \frac{-c_1\Delta G + \Delta G}{1-c_1} = \frac{(1-c_1)\Delta G}{1-c_1} = \Delta G .$$
<p>Multiplikatoren for balansert budsjett er 1. Disponibel inntekt $Y-T$ er uendret, så konsumet er uendret. Bare $G$ øker.</p>`,
  examples: [
    { level: "Intuitivt", title: "Prosent eller prosentpoeng?",
      q: String.raw`Norges Bank hever styringsrenten fra 4,00 % til 4,25 %. En avis skriver «renten øker med 0,25 prosent». Hva er riktig?`,
      a: String.raw`Renten øker med 0,25 <strong>prosentpoeng</strong>. Det tilsvarer en økning på $0{,}25/4{,}00 = 6{,}25$ <strong>prosent</strong>. Avisen blander begrepene.` },
    { level: "Matematisk", title: "Løs et lite system",
      q: String.raw`$Y = C + I + G$, $C = 100 + 0{,}75(Y-T)$, med $I = 200$, $G = 300$, $T = 200$. Finn $Y$ og $C$. Hvor mye øker $Y$ hvis $G$ øker med 40?`,
      a: String.raw`$Y = \dfrac{100 - 0{,}75\cdot 200 + 200 + 300}{1-0{,}75} = \dfrac{450}{0{,}25} = 1800$. $C = 100 + 0{,}75(1800-200) = 1300$. Kontroll: $1300+200+300 = 1800$ ✓. Med $\Delta G = 40$: $\Delta Y = 40/0{,}25 = 160$, og $\Delta C = 0{,}75\cdot 160 = 120$.` },
    { level: "Eksamensnivå", title: "Determinert, løst og fortegn",
      q: String.raw`Gitt $Y = C + I + G$, $C = z^C + c_1(Y-T)$, $T = z^T + tY$ med $0< c_1<1$, $0< t<1$. (a) Er modellen determinert? (b) Finn $Y$. (c) Vis matematisk virkningen av $\Delta z^T > 0$ på $Y$, $T$ og $C$, og forklar.`,
      a: String.raw`(a) Endogene: $Y, C, T$ (3). Ligninger: 3. Determinert. Eksogene: $z^C, I, G, z^T$.<br>
(b) Sett $T$ inn i $C$: $C = z^C + c_1(Y - z^T - tY) = z^C - c_1z^T + c_1(1-t)Y$. Inn i likevektsbetingelsen: $Y = z^C - c_1z^T + c_1(1-t)Y + I + G$, så
$$Y = \frac{z^C - c_1 z^T + I + G}{1 - c_1(1-t)}.$$
(c) $\Delta Y = \dfrac{-c_1\Delta z^T}{1-c_1(1-t)} < 0$ fordi $0< c_1(1-t)<1$. $\Delta T = \Delta z^T + t\Delta Y$: direkte økning, men delvis motvirket av lavere inntekt. Fortegnet er positivt siden $\Delta T = \Delta z^T\bigl(1 - \frac{tc_1}{1-c_1(1-t)}\bigr) = \Delta z^T\,\frac{1-c_1}{1-c_1(1-t)} > 0$. $\Delta C = c_1(\Delta Y - \Delta T) < 0$. Mekanisme: høyere skatt gir lavere disponibel inntekt og lavere konsum, som gir lavere produksjon og inntekt og enda lavere konsum (multiplikatoren). Den endogene skatten demper fallet fordi skatteinngangen faller når inntekten faller.` }
  ],
  tasks: [
    { id: "M0-1", level: 1, src: "gen", q: String.raw`Forklar med egne ord forskjellen på en endogen og en eksogen variabel. Hvorfor kan samme variabel være endogen i én modell og eksogen i en annen? Gi et eksempel fra faget.`,
      a: String.raw`Endogene variabler bestemmes av modellen, eksogene tas som gitt. Hva som er hva, er et modelleringsvalg. Eksempel: realinvesteringene $I$ er eksogene i den enkleste Keynes-modellen (F4), men endogene ($I = z^I + b_1Y$) i neste versjon (F5). Renta $i$ er eksogen i IS–PK, men endogen i IS–RR–PK når vi legger til renteregelen.` },
    { id: "M0-2", level: 1, src: "gen", q: String.raw`Inflasjonen går fra 3,0 % til 2,4 %. Hvor mange prosentpoeng og hvor mange prosent falt inflasjonen?`,
      a: String.raw`Fall på 0,6 prosentpoeng. Det er $0{,}6/3{,}0 = 20$ % lavere.` },
    { id: "M0-3", level: 2, src: "gen", q: String.raw`Nominelt BNP vokser 6 % og BNP-deflatoren 4 %. Hva er realveksten, eksakt og tilnærmet?`,
      a: String.raw`Eksakt: $1{,}06/1{,}04 - 1 = 1{,}923\,\%$. Tilnærmet: $6 - 4 = 2\,\%$. Tilnærmingen er god når satsene er små.` },
    { id: "M0-4", level: 2, src: "gen", q: String.raw`Bruk tilvekstform på $y = 5 + 2x - 3z$. Hva blir $\Delta y$ når $\Delta x = 4$ og $\Delta z = 1$? Hvorfor spiller konstantleddet ingen rolle?`,
      a: String.raw`$\Delta y = 2\cdot 4 - 3\cdot 1 = 5$. Konstanten er den samme før og etter endringen og faller bort når vi trekker ligningene fra hverandre.` },
    { id: "M0-5", level: 2, src: "gen", q: String.raw`Skriv systemet $Y = C + I + G$, $C = z^C + c_1(Y-T)$, $I = z^I + b_1Y$ på matriseform med $(Y, C, I)$ som ukjente. Finn determinanten og vis at den er lik nevneren i likevektsløsningen.`,
      a: String.raw`$$\begin{pmatrix}1&-1&-1\\-c_1&1&0\\-b_1&0&1\end{pmatrix}\begin{pmatrix}Y\\C\\I\end{pmatrix}=\begin{pmatrix}G\\z^C-c_1T\\z^I\end{pmatrix}.$$ Kofaktorutvikling langs første rad: $\det = 1\cdot(1) - (-1)\cdot(-c_1\cdot 1 - 0) + (-1)\cdot(0 - (-b_1)\cdot 1) = 1 - c_1 - b_1$. Det er nevneren i $Y = (z^C - c_1T + z^I + G)/(1-c_1-b_1)$.` },
    { id: "M0-6", level: 3, src: "gen", q: String.raw`Vis at multiplikatoren for $G$ i modellen $Y=C+I+G$, $C=z^C+c_1(Y-T)$, $I=z^I+b_1Y$ er større enn i modellen der $I$ er eksogen. Forklar økonomisk hvorfor.`,
      a: String.raw`Multiplikatorene er $1/(1-c_1-b_1)$ og $1/(1-c_1)$. Siden $b_1>0$ er $1-c_1-b_1 < 1-c_1$, og med begge nevnere positive følger $1/(1-c_1-b_1) > 1/(1-c_1)$. Økonomisk: høyere produksjon gir nå både høyere konsum og høyere investeringer (bedriftene forventer høyere salg og får lettere finansiering). Begge deler øker etterspørselen igjen, så hver runde i multiplikatorprosessen blir større.` },
    { id: "M0-U1", level: 2, src: "uio", q: String.raw`<strong>Seminar 3 (V26), deloppgave (iv), (vi) og (vii)</strong>: endogene/eksogene variabler, determinerthet, likevektsløsning og tilvekstform for den enkle Keynes-modellen. Oppgaveteksten ligger i Canvas.`,
      a: String.raw`Løsningsforslaget ligger i Canvas (Seminar 3 – løsning). Plattformens gjennomgang står i M5, del C.` }
  ],
  examRel: String.raw`<p>Hver modelloppgave (50–60 % av eksamen) starter med «Er modellen determinert?», «Finn likevektsløsningen» eller «Vis matematisk virkningen av …». Sensorveiledningene krever at utregningen vises. «Vis matematisk» betyr utledning, ikke bare svar (F15).</p>`,
  summary: String.raw`<ul><li>Tell endogene variabler og ligninger. Den presise betingelsen er $\det A \neq 0$.</li><li>Innsetting: sett inn, løs opp, samle $Y$, faktoriser, del.</li><li>Tilvekstform: konstanter forsvinner, koeffisientene er multiplikatorene.</li><li>Begrunn fortegn med parameterantakelsene.</li><li>Prosent ≠ prosentpoeng. Realvekst ≈ nominell vekst − inflasjon.</li></ul>`,
  quiz: [
    { type: "Begrep", q: "Hva betyr det at en modell er løst?", opts: ["Alle variabler har tallverdier", "Hver endogen variabel er uttrykt ved eksogene variabler og parametere", "Antall ligninger er lik antall eksogene variabler", "Alle ligningene er på tilvekstform"], c: 1, why: "En løsning (redusert form) har bare eksogene variabler og parametere på høyre side. Tallverdier får du først når du setter inn tall." },
    { type: "Beregning", q: "$y = 3 + 4x - 2z$. Hva er $\\Delta y$ når $\\Delta x = 1$ og $\\Delta z = 2$?", opts: ["0", "3", "4", "−1"], c: 0, why: "$\\Delta y = 4\\cdot 1 - 2\\cdot 2 = 0$. Konstanten 3 faller bort." },
    { type: "Begrep", q: "Renta går fra 2 % til 3 %. Hvilket utsagn er riktig?", opts: ["Renta økte med 1 prosent", "Renta økte med 1 prosentpoeng, som er 50 prosent", "Renta økte med 50 prosentpoeng", "Renta økte med 3 prosent"], c: 1, why: "Differansen mellom to prosentsatser måles i prosentpoeng. Relativt er økningen 1/2 = 50 %." },
    { type: "Resonnement", q: "Hvorfor antar oppgavene at $1 - c_1 - b_1 > 0$?", opts: ["For at investeringene skal være positive", "For at likevekten skal finnes og multiplikatoren være positiv og endelig", "Fordi $b_1$ alltid er større enn $c_1$", "For at modellen skal ha flere ligninger enn ukjente"], c: 1, why: "Nevneren er determinanten i systemet. Er den null, finnes ingen entydig løsning. Er den negativ, får multiplikatoren feil fortegn og modellen gir ikke mening økonomisk." },
    { type: "Grafisk", q: "I en graf med $Y$ på førsteaksen: hva skjer med linjen $y = a + bY$ når den eksogene variabelen i $a$ øker?", opts: ["Bevegelse langs linjen", "Parallelt skift oppover", "Linjen blir brattere", "Ingen endring"], c: 1, why: "Endring i konstantleddet (eksogene variabler) gir et parallelt skift. Endring i $Y$ gir bevegelse langs linjen." }
  ]
};

MODULES.M5 = {
  id: "M5", title: "Keynes-modeller og finanspolitisk stabilisering", status: "full", weight: "Svært høy",
  chapters: "Holden kap. 5 og 6",
  lectures: "F4 Introduksjon til Keynes-modeller · F5 Keynes-modeller · F15 Oppsummering",
  seminars: "Seminar 3 (enkel Keynes-modell) · Seminar 4 (spareparadokset) · Seminar 5 (åpen økonomi) · Seminar 9 (i), (iii)",
  intro: String.raw`
<p>Høsten 2008 falt boligprisene i USA, bankene fikk problemer og etterspørselen falt over hele verden. I Norge falt oljeprisen kraftig i 2014–15, og investeringene i oljenæringen stupte. Arbeidsledigheten steg på Sør- og Vestlandet. I begge tilfellene var produksjonskapasiteten der: fabrikker, maskiner og arbeidsfolk forsvant ikke over natten. Det som manglet, var <strong>etterspørsel</strong>.</p>
<p>Keynes-modellen beskriver akkurat slike situasjoner. På kort sikt, når prisene er stive og det er ledig kapasitet, bestemmes produksjonen av hvor mye som etterspørres. Modellen forklarer tre ting som går igjen i hele faget:</p>
<ul>
<li><strong>Multiplikatoreffekten</strong>: et fall i etterspørselen gir et større fall i BNP, fordi lavere produksjon gir lavere inntekt og enda lavere konsum.</li>
<li><strong>Spareparadokset</strong>: når alle prøver å spare mer samtidig, kan samlet sparing ende uendret eller lavere.</li>
<li><strong>Finanspolitikk</strong>: staten kan dempe svingningene, både automatisk gjennom skattesystemet og aktivt gjennom budsjettet. Det er derfor statsbudsjettet blir lagt opp mer ekspansivt i nedgangstider.</li>
</ul>
<p>Denne modulen er grunnmuren under IS–RR–PK (M8). IS-kurven er bare denne modellen med renta lagt til.</p>`,
  goals: [
    "Redegjøre for antakelsene: stive priser, monopolistisk konkurranse og ledig kapasitet, og hvorfor de gjør økonomien etterspørselsdrevet",
    "Løse tre versjoner av modellen: eksogen $I$, endogen $I$, og åpen økonomi med endogene skatter",
    "Utlede og tolke multiplikatoren $\\dfrac{1}{1-c_1(1-t)-b_1+a}$ ledd for ledd",
    "Vise matematisk og forklare virkningen av sjokk og finanspolitikk på $Y$, $C$, $I$, $T$, $Q$, budsjettbalansen og nettoeksporten",
    "Forklare spareparadokset",
    "Skille mellom automatiske stabilisatorer og aktiv finanspolitikk, og vurdere fordeler og ulemper",
    "Vise at skattelette svekker budsjettet mer enn økt $G$ for samme stabiliseringseffekt"
  ],
  concepts: [
    ["Etterspørselsdrevet økonomi", "Produksjonen tilpasser seg etterspørselen. Krever stive priser, at bedriftene tjener på å selge mer (pris over marginalkostnad) og ledig kapasitet."],
    ["Generalbudsjettligningen", "$Y = C + I + G + X - Q$: tilgang på varer = anvendelse. Likevektsbetingelsen i alle Keynes-modellene."],
    ["Marginal konsumtilbøyelighet $c_1$", "Andelen av en ekstra krone disponibel inntekt som går til konsum, $0< c_1<1$."],
    ["Marginal investeringstilbøyelighet $b_1$", "Hvor mye realinvesteringene øker når BNP øker med én enhet (forventet salg, lettere finansiering)."],
    ["Marginal importtilbøyelighet $a$", "Hvor mye importen øker når BNP øker med én enhet."],
    ["Skattesats $t$", "Andelen av inntekten som tas inn i nettoskatt. $T = z^T + tY$."],
    ["Nettoskattebeløp $T$", "Skatter og avgifter minus overføringer (trygd, pensjon, subsidier) fra det offentlige til privat sektor."],
    ["Multiplikator", "Endring i BNP per enhet endring i en eksogen etterspørselskomponent."],
    ["Spareparadokset", "Økt sparevilje ($\\Delta z^C<0$) gir lavere inntekt, slik at samlet sparing ikke øker (eller faller når $I$ er endogen)."],
    ["Automatisk stabilisator", "Regelverk som demper svingningene uten nye vedtak, for eksempel inntektsavhengige skatter og trygd ($t>0$)."],
    ["Aktiv (diskresjonær) finanspolitikk", "Vedtak om å endre $G$, $z^T$ eller $t$ for å stabilisere aktiviteten."],
    ["Budsjettbalanse", "$B = T - G$. Overskudd når $B>0$."]
  ],
  math: String.raw`
<h4>Modell 1: Lukket økonomi, eksogene investeringer og skatter (F4)</h4>
$$Y = C + I + G \quad (1)\qquad C = z^C + c_1(Y-T),\; 0< c_1<1 \quad (2)$$
<p>Endogene: $Y, C$. Eksogene: $I, G, T, z^C$. Parameter: $c_1$. To ligninger, to endogene: determinert.</p>
$$Y = \frac{z^C - c_1T + I + G}{1-c_1},\qquad \Delta Y = \frac{\Delta z^C - c_1\Delta T + \Delta I + \Delta G}{1-c_1}.$$

<h4>Modell 2: Endogene investeringer (F5, Seminar 4)</h4>
$$I = z^I + b_1Y,\quad 0< b_1<1,\quad 1-c_1-b_1>0$$
<p>Sett (2) og $I$ inn i (1):</p>
$$\begin{aligned}
Y &= z^C + c_1Y - c_1T + z^I + b_1Y + G\\
Y(1-c_1-b_1) &= z^C - c_1T + z^I + G\\
Y &= \frac{z^C - c_1T + z^I + G}{1-c_1-b_1}
\end{aligned}$$

<h4>Modell 3: Åpen økonomi med endogene nettoskatter (F5, Seminar 5) – eksamensmodellen</h4>
$$\begin{aligned}
Y &= C + I + G + X - Q &(1)\\
C &= z^C + c_1(Y-T) &(2)\\
I &= z^I + b_1Y &(3)\\
T &= z^T + tY &(4)\\
Q &= aY &(5)
\end{aligned}$$
<p>$0< c_1<1$, $0< b_1<1$, $0< t<1$, $0< a<1$. Endogene: $Y, C, I, T, Q$ (5 ligninger, 5 ukjente). Eksogene: $G, X, z^C, z^I, z^T$. Virkemidler: $G$ og $z^T$ (og $t$).</p>
<p><strong>Løsning, steg for steg.</strong> Sett (4) inn i (2):</p>
$$C = z^C + c_1(Y - z^T - tY) = z^C - c_1z^T + c_1(1-t)Y.$$
<p>Sett $C$, (3) og (5) inn i (1):</p>
$$\begin{aligned}
Y &= z^C - c_1z^T + c_1(1-t)Y + z^I + b_1Y + G + X - aY\\
Y - c_1(1-t)Y - b_1Y + aY &= z^C - c_1z^T + z^I + G + X\\
Y\bigl[1 - c_1(1-t) - b_1 + a\bigr] &= z^C - c_1z^T + z^I + G + X
\end{aligned}$$
$$\boxed{\,Y = \frac{z^C - c_1z^T + z^I + G + X}{1-c_1(1-t)-b_1+a}\,},\qquad 0 < 1-c_1(1-t)-b_1+a < 1 .$$
<p>Når $Y$ er funnet, gir (3), (4) og (5) $I$, $T$ og $Q$, og deretter gir (2) $C$.</p>
<p class="note"><strong>Notasjon.</strong> I F5 kalles <em>nevneren</em> $M \equiv 1-c_1(1-t)-b_1+a$, slik at $\Delta Y = \Delta z^I/M$. I seminar 7 og 9 og i flere sensorveiledninger brukes liten $m$ om <em>multiplikatoren</em>, $m = 1/(1-c_1(1-t)-b_1[+a])$. Skriv alltid hva symbolet ditt betyr.</p>

<h4>Tilvekstform for alle endogene variabler</h4>
$$\begin{aligned}
\Delta Y &= \frac{\Delta z^C - c_1\Delta z^T + \Delta z^I + \Delta G + \Delta X}{M}\\
\Delta C &= \Delta z^C + c_1(\Delta Y - \Delta T) \qquad \Delta I = \Delta z^I + b_1\Delta Y\\
\Delta T &= \Delta z^T + t\Delta Y \qquad\qquad\;\; \Delta Q = a\Delta Y\\
\Delta B &= \Delta T - \Delta G \qquad\qquad\;\;\; \Delta(X-Q) = \Delta X - a\Delta Y
\end{aligned}$$

<h4>Multiplikatoren ledd for ledd</h4>
$$\frac{1}{1-c_1(1-t)-b_1+a}$$
<p>Når produksjonen øker med én krone:</p>
<ul>
<li>øker konsumet med $c_1(1-t)$ (forsterker, minustegn i nevneren),</li>
<li>øker investeringene med $b_1$ (forsterker),</li>
<li>øker skattene med $t$, noe som demper konsumøkningen (svekker: $c_1(1-t) < c_1$),</li>
<li>lekker $a$ ut som import (svekker, plusstegn i nevneren).</li>
</ul>
<p>Sammenligning: $\dfrac{1}{1-c_1} < \dfrac{1}{1-c_1-b_1}$ fordi $b_1>0$. Nevneren i modell 3 kan skrives $(1-c_1-b_1) + c_1t + a$. Siden $c_1t + a > 0$, er multiplikatoren i modell 3 alltid <em>mindre</em> enn i modell 2 for gitte $c_1$ og $b_1$: skatt og import lekker ut av inntektskretsløpet.</p>`,
  graph: String.raw`
<p><strong>Keynes-krysset.</strong> Førsteaksen viser produksjonen $Y$, andreaksen samlet etterspørsel $AD = C + I + G + X - Q$. Etter innsetting er $$AD = A + \bigl(c_1(1-t)+b_1-a\bigr)Y,$$ der $A = z^C - c_1z^T + z^I + G + X$ samler alt eksogent. Likevekt er der etterspørselen er lik produksjonen: skjæringen med 45°-linjen.</p>
<ul>
<li>Helningen på AD-linjen er $c_1(1-t)+b_1-a$ og er mindre enn 1. Jo brattere linje, desto større multiplikator.</li>
<li>En eksogen økning (for eksempel $\Delta G$) skifter AD parallelt opp med $\Delta G$. Likevekten flytter seg <em>mer</em> enn $\Delta G$ mot høyre.</li>
</ul>
<div class="widget" data-widget="keynes"></div>
<p>Prøv: sett $t$ høyere og se at samme sjokk gir mindre utslag. Det er den automatiske stabilisatoren. Sett $a$ høyere: mer av etterspørselen lekker ut av landet.</p>`,
  derivations: String.raw`
<h4>1. Fall i eksporten ($\Delta X<0$) – virkning på BNP, budsjett og nettoeksport (Seminar 5 iii)</h4>
$$\Delta Y = \frac{\Delta X}{M} < 0,\quad \Delta T = t\Delta Y < 0,\quad \Delta B = \Delta T = \frac{t\Delta X}{M} < 0.$$
$$\Delta(X-Q) = \Delta X - a\Delta Y = \Delta X\Bigl(1 - \frac{a}{M}\Bigr) = \Delta X\,\frac{1-c_1(1-t)-b_1}{M} < 0 .$$
<p>Nettoeksporten faller, men mindre enn eksporten, fordi lavere inntekt også gir lavere import. (Fortegnet bruker antakelsen $1-c_1(1-t)-b_1>0$.)</p>
<p>$\Delta C = c_1(\Delta Y - t\Delta Y) = c_1(1-t)\Delta Y < 0$: skatteinngangen faller og demper konsumfallet, men tar ikke hele fallet.</p>

<h4>2. Spareparadokset med endogene investeringer (Seminar 4)</h4>
<p>Modell 2 med $\Delta z^C<0$:</p>
$$\Delta Y = \frac{\Delta z^C}{1-c_1-b_1}<0,\qquad \Delta C = \Delta z^C + c_1\Delta Y = \Delta z^C\,\frac{1-c_1-b_1+c_1}{1-c_1-b_1} = (1-b_1)\frac{\Delta z^C}{1-c_1-b_1}.$$
<p>Privat sparing $S = Y - T - C$, med $\Delta T = 0$:</p>
$$\Delta S = \Delta Y - \Delta C = \frac{\Delta z^C - (1-b_1)\Delta z^C}{1-c_1-b_1} = \frac{b_1\,\Delta z^C}{1-c_1-b_1} < 0 .$$
<p>Kontroll: $\Delta I = b_1\Delta Y$ gir nøyaktig samme uttrykk. I en lukket økonomi med uendret $G$ og $T$ er privat sparing lik realinvesteringene. Sparing kan bare øke hvis investeringene øker, men de <em>faller</em> fordi BNP faller. Ønsket om å spare mer fører til lavere inntekt, lavere investeringer og <em>lavere</em> sparing. (Med eksogene investeringer, $b_1=0$, blir $\Delta S = 0$, slik F5 viser.)</p>

<h4>3. Automatisk stabilisering og budsjettet (F5)</h4>
<p>Med $\Delta z^I<0$ og ingen politikk: $\Delta Y = \Delta z^I/M$, $\Delta B = t\Delta Y = t\Delta z^I/M < 0$. Budsjettet svekkes automatisk, og det er nettopp dette som demper fallet. Jo høyere $t$, desto større $M$ og desto mindre utslag i $Y$.</p>

<h4>4. Aktiv finanspolitikk: G eller skattelette? (F5, eksamen H23)</h4>
<p>Mål: $\Delta Y = 0$ etter $\Delta z^I<0$.</p>
<p><em>Med G:</em> $\Delta Y = (\Delta G + \Delta z^I)/M = 0 \Rightarrow \Delta G = -\Delta z^I$. Siden $\Delta Y=0$ er $\Delta T = 0$, så $\Delta B = -\Delta G = \Delta z^I$.</p>
<p><em>Med $z^T$:</em> $\Delta Y = (-c_1\Delta z^T + \Delta z^I)/M = 0 \Rightarrow \Delta z^T = \Delta z^I/c_1$. $\Delta B = \Delta z^T + t\cdot 0 = \Delta z^I/c_1$.</p>
<p>Siden $0< c_1<1$ er $|\Delta z^I/c_1| > |\Delta z^I|$: <strong>skatteletten svekker budsjettet mer</strong>. Intuisjon: $\Delta G$ er selv etterspørsel, mens husholdningene sparer andelen $1-c_1$ av en skattelette. Da må skatteletten være større for å gi samme etterspørselsøkning.</p>

<h4>5. Mål om budsjettbalanse forsterker svingningene (F5)</h4>
<p>Hvis myndighetene bruker $z^T$ for å holde $\Delta B = 0$ etter $\Delta z^I<0$:</p>
$$\Delta B = \Delta z^T + t\,\frac{\Delta z^I - c_1\Delta z^T}{M} = 0 \;\Rightarrow\; \Delta z^T = -\frac{t\,\Delta z^I}{M - c_1t} > 0,$$
$$\Delta Y = \frac{\Delta z^I}{M - c_1t} = \frac{\Delta z^I}{1 - c_1 - b_1 + a}.$$
<p>Det er multiplikatoren for en modell <em>uten</em> inntektsavhengige skatter: den automatiske stabilisatoren er satt ut av spill, og fallet i BNP blir større. Tilsvarende med $G$: $\Delta G = t\Delta z^I/(M-t) < 0$ og $\Delta Y = \Delta z^I/(M-t)$, et enda større fall.</p>`,
  examples: [
    { level: "Intuitivt", title: "Kafeen som mister kundene",
      q: String.raw`En stor arbeidsplass i en liten by legger ned. Forklar uten matematikk hvorfor fallet i lokal omsetning kan bli større enn lønnsutgiftene som forsvinner.`,
      a: String.raw`De som mister jobben, kutter forbruket. Kafeer og butikker selger mindre og kutter vakter, og de ansatte der får lavere inntekt og kutter også forbruket. Hver runde er mindre enn den forrige (folk sparer litt, noe handles utenbys = «import», og trygd og lavere skatt demper fallet), men summen blir større enn det første fallet. Det er multiplikatoren, og dempingen er $c_1<1$, $a$ og $t$.` },
    { level: "Matematisk", title: "Talleksempel med modell 3",
      q: String.raw`$c_1=0{,}8$, $t=0{,}25$, $b_1=0{,}1$, $a=0{,}3$, $z^C=200$, $z^T=100$, $z^I=150$, $G=500$, $X=400$. Finn $Y$, $C$, $I$, $T$, $Q$ og $B$.`,
      a: String.raw`$M = 1 - 0{,}8\cdot 0{,}75 - 0{,}1 + 0{,}3 = 0{,}6$, multiplikator $1/0{,}6 \approx 1{,}67$.<br>
$A = 200 - 0{,}8\cdot 100 + 150 + 500 + 400 = 1170$, så $Y = 1170/0{,}6 = 1950$.<br>
$T = 100 + 0{,}25\cdot 1950 = 587{,}5$; $C = 200 + 0{,}8(1950-587{,}5) = 1290$; $I = 150 + 195 = 345$; $Q = 585$.<br>
Kontroll: $1290 + 345 + 500 + 400 - 585 = 1950$ ✓. $B = 587{,}5 - 500 = 87{,}5$ (overskudd).` },
    { level: "Eksamensnivå", title: "Eksportfall og stabilisering",
      q: String.raw`Samme økonomi. Eksporten faller med 60. (a) Finn virkningen på $Y$, $C$, $I$, $T$, $Q$, $B$ og nettoeksporten. (b) Myndighetene vil holde BNP uendret. Hvor mye må $G$ økes, alternativt $z^T$ reduseres? Hva blir budsjettvirkningen i hvert tilfelle?`,
      a: String.raw`(a) $\Delta Y = -60/0{,}6 = -100$. $\Delta T = -25$, $\Delta B = -25$, $\Delta Q = -30$, $\Delta(X-Q) = -60 + 30 = -30$, $\Delta C = 0{,}8(-100+25) = -60$, $\Delta I = -10$. Kontroll: $-60 - 10 - 60 + 30 = -100$ ✓.<br>
Mekanismer: lavere eksport gir lavere produksjon og inntekt (direkte effekt). Konsum og investeringer faller (forsterkende). Skatteinngangen faller, slik at disponibel inntekt faller mindre enn BNP (dempende). Importen faller (dempende).<br>
(b) Med $G$: $\Delta G = 60$; $\Delta Y = 0$ gir $\Delta T = 0$, så $\Delta B = -60$. Med $z^T$: $-0{,}8\Delta z^T - 60 = 0 \Rightarrow \Delta z^T = -75$, så $\Delta B = -75$. Skatteletten koster 15 mer fordi 20 % av den spares.` }
  ],
  tasks: [
    { id: "M5-1", level: 1, src: "gen", q: String.raw`Hvilke tre antakelser gjør at økonomien i Keynes-modellen er etterspørselsdrevet? Gi et eksempel på en situasjon der antakelsen om ledig kapasitet ikke holder.`,
      a: String.raw`Stive priser, monopolistisk konkurranse (pris = påslag på marginalkostnad, så bedriftene tjener på å selge mer) og ledig kapasitet. Brudd: koronanedstengningen 2020. Tilbudet ble begrenset av smittevern, så økt etterspørsel kunne ikke gi mer produksjon i stengte bransjer. Et annet eksempel: en høykonjunktur med full kapasitetsutnytting, der økt etterspørsel heller gir høyere priser.` },
    { id: "M5-2", level: 1, src: "gen", q: String.raw`Forklar med ord hvorfor økt $t$ gir lavere multiplikator.`,
      a: String.raw`Når BNP øker, går en større del av inntektsøkningen til skatt, slik at disponibel inntekt og konsum øker mindre. Hver runde i multiplikatorprosessen blir mindre. I formelen: $c_1(1-t)$ blir mindre, og nevneren blir større.` },
    { id: "M5-3", level: 2, src: "gen", q: String.raw`I modell 3: vis matematisk virkningen av en like stor økning i $G$ og $z^T$ ($\Delta G = \Delta z^T > 0$) på $Y$ og $B$. Er multiplikatoren for balansert budsjett fortsatt 1?`,
      a: String.raw`$\Delta Y = \dfrac{\Delta G - c_1\Delta G}{M} = \dfrac{(1-c_1)\Delta G}{M}$. Siden $M = 1 - c_1 + c_1t - b_1 + a$ er dette 1 bare hvis $c_1t - b_1 + a = 0$. Generelt er det ikke 1. $\Delta B = \Delta z^T + t\Delta Y - \Delta G = t\Delta Y$, så budsjettet er ikke balansert lenger fordi skattegrunnlaget endres.` },
    { id: "M5-4", level: 2, src: "gen", q: String.raw`Med tallene i eksempel 2 ($M=0{,}6$): $z^I$ faller med 30. Finn $\Delta Y$, $\Delta B$ og $\Delta(X-Q)$. Hvor stort blir fallet i BNP hvis myndighetene bruker $z^T$ til å holde budsjettet balansert?`,
      a: String.raw`$\Delta Y = -50$, $\Delta B = 0{,}25\cdot(-50) = -12{,}5$, $\Delta(X-Q) = 0 - 0{,}3(-50) = +15$. Med budsjettbalansemål: $\Delta Y = \Delta z^I/(1-c_1-b_1+a) = -30/(1-0{,}8-0{,}1+0{,}3) = -30/0{,}4 = -75$. Fallet blir 50 % større.` },
    { id: "M5-5", level: 3, src: "gen", q: String.raw`Vis at i modell 3 er $\Delta T$ og $\Delta Y$ av samme fortegn ved en endring i $z^C$, men at de kan ha motsatt fortegn ved en endring i $z^T$. Tolk.`,
      a: String.raw`$\Delta z^C$: $\Delta T = t\Delta Y = t\Delta z^C/M$, samme fortegn. $\Delta z^T>0$: $\Delta Y = -c_1\Delta z^T/M < 0$, mens $\Delta T = \Delta z^T + t\Delta Y = \Delta z^T\bigl(1 - \frac{c_1 t}{M}\bigr) = \Delta z^T\,\frac{1-c_1-b_1+a}{M} > 0$ (forutsatt $1-c_1-b_1+a>0$). En skatteøkning gir altså høyere skatteinngang, men lavere BNP. Skatteinngangen øker mindre enn $\Delta z^T$ fordi skattegrunnlaget krymper.` },
    { id: "M5-6", level: 3, src: "gen", q: String.raw`Drøft: «Siden skattelette svekker budsjettet mer enn økt offentlig bruk, bør stabiliseringspolitikk alltid skje gjennom $G$.» Bruk modellen og argumenter utenfor modellen.`,
      a: String.raw`I modellen er påstanden riktig: for $\Delta Y = 0$ er $\Delta B = \Delta z^I$ med $G$ og $\Delta z^I/c_1$ med $z^T$. Utenfor modellen: (1) <em>timing</em> – offentlige prosjekter tar tid å sette i gang, mens skatt og overføringer kan virke raskt. (2) <em>Reversibilitet</em> – økt $G$ er vanskelig å reversere (asymmetri). (3) <em>Treffsikkerhet</em> – målrettede overføringer kan nå husholdninger med høy $c_1$ (likviditetsbeskrankede). (4) <em>Ønsket størrelse på offentlig sektor</em> bør ikke styres av konjunkturen. (5) Pengepolitikken er førstelinjeforsvaret (F5, F11). Konklusjon: modellresultatet er et argument, ikke en regel.` },
    { id: "M5-U1", level: 2, src: "uio", q: String.raw`<strong>Seminar 3 (V26)</strong>, deloppgave (vii) a–d og (viii): virkninger av $\Delta I$, $\Delta G$, $\Delta T$ og balansert budsjett, samt privat, offentlig og total sparing.`, a: String.raw`Løsningsforslag i Canvas (Seminar 3 – løsning).` },
    { id: "M5-U2", level: 2, src: "uio", q: String.raw`<strong>Seminar 4 (V26)</strong>, oppgave 1: spareparadokset med endogene investeringer. Oppgave 2: finanskrisen vs. koronakrisen.`, a: String.raw`Løsningsforslag i Canvas (Seminar 4 – løsning). Den matematiske gjennomgangen står i del C over (utledning 2).` },
    { id: "M5-U3", level: 3, src: "uio", q: String.raw`<strong>Seminar 5 (V26)</strong>: åpen økonomi. Eksportfall, stabilisering med $z^T$ eller $G$, budsjett og nettoeksport, og toll.`, a: String.raw`Løsningsforslag i Canvas (Seminar 5 – løsning). Se utledning 1 og 4 i del C.` }
  ],
  examRel: String.raw`
<p>Keynes-modellen testes sjelden alene. Fra 2023 er modelloppgaven IS–RR–PK, men IS-kurven <em>er</em> Keynes-modellen med rente, og alle deloppgavene om $\Delta C$, $\Delta T$, $\Delta I$ og multiplikatorledd bygger på denne modulen. Direkte relevante deloppgaver:</p>
<ul>
<li><strong>H23</strong>: skattelette i åpen økonomi, og om G eller skattelette koster mest (utledning 4).</li>
<li><strong>V23</strong>: eksportfall, ΔT og ΔC, rollen til $c_1$ (utledning 1).</li>
<li><strong>H25</strong>: skatteøkning, rollen til $t$, ΔC og ΔT (oppgave M5-5).</li>
<li><strong>V26</strong>: rollen til $b_1$, ΔC og ΔI.</li>
<li>Kortsvar: konsumtilbøyelighet (H25).</li>
</ul>
<p>Sensor forventer at du nevner <em>alle</em> mekanismene: multiplikatoren via konsum, forsterkning via $b_1$, demping via $t$ og $a$.</p>`,
  summary: String.raw`
<ul>
<li>Antakelser: stive priser, påslagsprising, ledig kapasitet ⇒ etterspørselen bestemmer $Y$.</li>
<li>$Y = \dfrac{z^C - c_1z^T + z^I + G + X}{1-c_1(1-t)-b_1+a}$. Konsum og investeringer forsterker, skatt og import demper.</li>
<li>Skattemultiplikatoren er $-c_1$ ganger utgiftsmultiplikatoren.</li>
<li>Spareparadokset: $\Delta S = b_1\Delta z^C/(1-c_1-b_1) < 0$.</li>
<li>Automatisk stabilisering svekker budsjettet i nedgangstider. Det er poenget.</li>
<li>For samme $\Delta Y$ koster skattelette mer enn økt $G$: $\Delta B = \Delta z^I/c_1$ mot $\Delta z^I$.</li>
<li>Budsjettbalansemål setter stabilisatoren ut av spill og forsterker svingningene.</li>
</ul>`,
  quiz: [
    { type: "Beregning", q: "$c_1 = 0{,}75$, $t = 0{,}2$, $b_1 = 0{,}1$, $a = 0{,}2$. Hva er multiplikatoren?", opts: ["2,0", "1,25", "2,5", "1,5"], c: 0, why: "Nevner: $1 - 0{,}75\\cdot 0{,}8 - 0{,}1 + 0{,}2 = 1 - 0{,}6 - 0{,}1 + 0{,}2 = 0{,}5$. Multiplikator $= 1/0{,}5 = 2$." },
    { type: "Resonnement", q: "Hvorfor gir et eksportfall en mindre nedgang i nettoeksporten enn i eksporten?", opts: ["Fordi kronekursen svekkes", "Fordi lavere BNP gir lavere import", "Fordi skattene faller", "Fordi $G$ øker automatisk"], c: 1, why: "$\\Delta(X-Q) = \\Delta X - a\\Delta Y$. Med $\\Delta Y<0$ faller importen, noe som delvis motvirker fallet i eksporten. Modellen har ingen valutakurs." },
    { type: "Begrep", q: "Hva er en automatisk stabilisator?", opts: ["En regel om at budsjettet alltid skal balansere", "At sentralbanken endrer renta", "Inntektsavhengige skatter og trygder som demper svingninger uten nye vedtak", "At staten øker $G$ i lavkonjunkturer"], c: 2, why: "Automatisk betyr uten nye vedtak: skatteinngangen faller og trygdeutbetalingene øker når aktiviteten faller. I modellen fanges dette opp av $t>0$." },
    { type: "Resonnement", q: "For å holde $\\Delta Y = 0$ etter et investeringsfall: hvorfor svekker skattelette budsjettet mer enn økt $G$?", opts: ["Fordi skatt har høyere multiplikator", "Fordi husholdningene sparer en andel $1-c_1$ av skatteletten", "Fordi importen øker mer ved skattelette", "Fordi $t$ endres"], c: 1, why: "Krav: $c_1\\Delta z^T = \\Delta z^I$, så skatteletten må være $1/c_1$ ganger større enn en G-økning, og $\\Delta B = \\Delta z^I/c_1$." },
    { type: "Resonnement", q: "Spareparadokset med $I = z^I + b_1Y$: hva skjer med privat sparing når $z^C$ faller?", opts: ["Den øker med $|\\Delta z^C|$", "Den er uendret", "Den faller", "Det avhenger av $t$"], c: 2, why: "$\\Delta S = b_1\\Delta z^C/(1-c_1-b_1) < 0$. Lavere BNP gir lavere investeringer, og i lukket økonomi med uendret $G$ og $T$ er $S = I$." },
    { type: "Grafisk", q: "I Keynes-krysset: hva skjer når $t$ øker?", opts: ["AD-linjen skifter parallelt opp", "AD-linjen blir slakere", "45°-linjen roterer", "Ingenting"], c: 1, why: "Helningen på AD er $c_1(1-t)+b_1-a$. Høyere $t$ gir slakere linje og mindre multiplikator. (Samtidig endres ikke $A$, fordi $t$ ikke står i konstantleddet.)" },
    { type: "Beregning", q: "Med $M = 0{,}5$ (nevneren) og budsjettbalansemål via $z^T$: $c_1 = 0{,}8$, $t = 0{,}25$, $\\Delta z^I = -10$. Hva blir $\\Delta Y$?", opts: ["−20", "−33,3", "−25", "−10"], c: 1, why: "$\\Delta Y = \\Delta z^I/(M - c_1t) = -10/(0{,}5 - 0{,}2) = -10/0{,}3 \\approx -33{,}3$, mot $-20$ uten budsjettmål." }
  ]
};
