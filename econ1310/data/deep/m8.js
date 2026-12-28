// Grundig gjennomgang M8 – IS–RR–PK. Laget for plattformen.
// Format: sections: [{ title, html, checks: [{ id, q, opts, a, why } | { id, q, fields: [{ label, ans, tol }], why }] }]
// <div data-ov="id"></div> i html plasserer en øvingsoppgave i teksten; resten legges til slutt i avsnittet.
(function () {
const R = String.raw; window.DEEP = window.DEEP || {};
DEEP.M8 = {
intro: R`Denne gjennomgangen går dypere enn modulsiden: først byggeklossene du trenger, så hver kurve med alle mellomregninger, deretter løsningen av modellen og alle sjokktypene eksamen spør om. Regn med penn og papir, og løs øvingsoppgavene i teksten før du leser videre. Tallene i eksemplene bruker samme enheter som IS–RR–PK-simulatoren under <a href="#m8" data-jump="s-graf">Grafer på modulsiden for M8</a>: $Y^n = 100$, slik at en endring i $Y$ på 1 er 1 prosent BNP-gap.`,
sections: [
{ title: 'Byggeklossene: multiplikatoren og realrenta', html: R`
<p>IS–RR–PK setter sammen tre ting du har sett før. Før vi begynner, må to begreper sitte.</p>
<div class="def"><b>1. Nevneren i Keynes-modellen</b><br>Med $C = z^C + c_1(Y-T)$, $T = z^T + tY$ og $I = z^I + b_1Y$ er
$$M \equiv 1 - c_1(1-t) - b_1 .$$
En økning i autonom etterspørsel på 1 gir $\Delta Y = 1/M$. Vi antar $M > 0$, ellers ville modellen ikke ha noen stabil likevekt.</div>
<div class="def"><b>2. Realrenta</b><br>$r = i - \pi^e$. Det er realrenta som påvirker konsum og investeringer: hvis renta er 5 % og prisene ventes å stige 5 %, gir sparing ingen økning i kjøpekraft.</div>
<p><b>Liten sjekk:</b> med $c_1 = 0{,}8$, $t = 0{,}25$ og $b_1 = 0{,}1$ er $c_1(1-t) = 0{,}6$, så $M = 1 - 0{,}6 - 0{,}1 = 0{,}3$ og multiplikatoren $1/0{,}3 \approx 3{,}3$.</p>
<div data-ov="m8-1a"></div>
<p>Den nye ingrediensen i M8 er at <b>renta ikke er fast</b>. Sentralbanken setter den etter en regel som reagerer på inflasjon og aktivitet. Det gjør at renta blir en endogen variabel, og det er grunnen til at vi trenger tre kurver i stedet for én.</p>
<div data-ov="m8-1b"></div>`,
checks: [
{ id: 'm8-1a', q: R`Finn $M$ når $c_1 = 0{,}75$, $t = 0{,}2$ og $b_1 = 0{,}15$.`, fields: [{ label: 'M', ans: 0.25, tol: 0.005 }], why: R`$c_1(1-t) = 0{,}75\cdot 0{,}8 = 0{,}6$. $M = 1 - 0{,}6 - 0{,}15 = 0{,}25$, og multiplikatoren er $4$.` },
{ id: 'm8-1b', q: R`Nominell rente er 4 %, og forventet inflasjon øker fra 2 % til 3 %. Renta holdes fast. Hva skjer med realrenta og etterspørselen?`, opts: [R`Realrenta faller med 1 prosentpoeng, og etterspørselen øker`, R`Realrenta øker med 1 prosentpoeng, og etterspørselen faller`, R`Realrenta er uendret fordi nominell rente er uendret`, R`Realrenta faller, men etterspørselen påvirkes ikke`], a: 0, why: R`$r = i - \pi^e$ går fra $2$ til $1$ prosent. Lavere realrente gjør sparing mindre attraktivt og lån billigere, så konsum og investeringer øker. Derfor må sentralbanken heve renta når forventningene stiger.` }
] },

{ title: 'IS-kurven: utledning, helning og skift', html: R`
<p>Vi legger renta inn i konsum- og investeringsfunksjonene:</p>
$$\begin{aligned}
C &= z^C + c_1(Y - T) - c_2(i - \pi^e)\\
I &= z^I + b_1Y - b_2(i - \pi^e)\\
T &= z^T + tY,\qquad Y = C + I + G .
\end{aligned}$$
<p><b>Mellomregning.</b> Sett alt inn i $Y = C + I + G$:</p>
$$Y = z^C + c_1(Y - z^T - tY) - c_2(i-\pi^e) + z^I + b_1Y - b_2(i-\pi^e) + G .$$
<p>Samle $Y$-leddene på venstre side: $Y - c_1(1-t)Y - b_1Y = Y\,\big(1 - c_1(1-t) - b_1\big) = MY$. Skriv $h \equiv c_2 + b_2$ for samlet rentefølsomhet. Da er</p>
$$\boxed{\,MY = z^C - c_1z^T + z^I + G + h\pi^e - h\,i\,}\qquad\text{(IS)}$$
<p><b>Helningen.</b> Holder vi alt annet fast, er $M\Delta Y = -h\Delta i$, altså</p>
$$\frac{\Delta i}{\Delta Y}\Big|_{IS} = -\frac{M}{h} .$$
<p>IS heller nedover: høyere rente gir lavere etterspørsel. Den er <b>slak</b> når $h$ er stor (etterspørselen er rentefølsom) eller $M$ er liten (stor multiplikator). Da gir en liten renteendring et stort utslag i BNP, og pengepolitikken er kraftig.</p>
<div data-ov="m8-2a"></div>
<p><b>Skift eller bevegelse?</b> $Y$ og $i$ står på aksene, så endringer i dem er bevegelser langs kurven. Endringer i $z^C$, $z^I$, $G$, $z^T$ og $\pi^e$ skifter kurven. Horisontalt skift for gitt rente: $\Delta Y = \Delta A/M$, der $\Delta A$ er endringen i autonom etterspørsel (med $-c_1\Delta z^T$ for skatt og $+h\Delta\pi^e$ for forventninger).</p>
<p><b>Talleksempel.</b> Med $M = 0{,}3$ og $\Delta G = 1{,}5$ skifter IS $1{,}5/0{,}3 = 5$ enheter mot høyre. Det er så mye BNP ville økt <em>hvis renta sto stille</em>. Hvor mye BNP faktisk øker, avhenger av RR.</p>
<div data-ov="m8-2b"></div>`,
checks: [
{ id: 'm8-2a', q: R`$M = 0{,}3$, $c_2 = 1$ og $b_2 = 1{,}5$. Finn helningen $\Delta i/\Delta Y$ på IS.`, fields: [{ label: 'Δi/ΔY', ans: -0.12, tol: 0.002 }], why: R`$h = c_2 + b_2 = 2{,}5$. Helningen er $-M/h = -0{,}3/2{,}5 = -0{,}12$. En renteøkning på 1 prosentpoeng gir $\Delta Y = -h/M = -8{,}33$ for gitt alt annet.` },
{ id: 'm8-2b', q: R`Hvilken endring gir et <em>skift</em> i IS (og ikke bare en bevegelse langs den)?`, opts: [R`Sentralbanken hever renta`, R`BNP øker`, R`Husholdningene venter høyere inflasjon`, R`Inflasjonsmålet senkes`], a: 2, why: R`$\pi^e$ står i IS (leddet $h\pi^e$): for gitt nominell rente gir høyere forventninger lavere realrente og høyere etterspørsel, så IS skifter mot høyre. Renta og BNP står på aksene, og inflasjonsmålet står bare i renteregelen.` }
] },

{ title: 'Renteregelen og RR: direkte og indirekte effekt', html: R`
<p>Phillips-kurven fra M7 og renteregelen er</p>
$$\pi = \pi^e + \beta\,\text{gap} + z^\pi,\qquad i = d_1(\pi - \pi^*) + d_2\,\text{gap} + z^i ,$$
<p>der $\text{gap} = (Y - Y^n)/Y^n$ (i prosent). Renteregelen har to endogene variabler på høyresiden, $\pi$ og $Y$. For å tegne den i $(Y, i)$-diagrammet setter vi inn PK for $\pi$:</p>
$$\begin{aligned}
i &= d_1\big(\pi^e + \beta\,\text{gap} + z^\pi - \pi^*\big) + d_2\,\text{gap} + z^i\\
&= d_1(\pi^e - \pi^*) + d_1z^\pi + \underbrace{(d_1\beta + d_2)}_{k}\,\text{gap} + z^i .\qquad\text{(RR)}
\end{aligned}$$
<p>RR stiger med helning $k = d_1\beta + d_2$ (per prosent gap). Aktiviteten påvirker renta på to måter:</p>
<ul><li><b>Direkte</b> ($d_2$): sentralbanken reagerer på aktiviteten i seg selv.</li>
<li><b>Indirekte</b> ($d_1\beta$): høyere aktivitet gir høyere inflasjon via PK, og sentralbanken reagerer på inflasjonen.</li></ul>
<p>Sensorveiledningen til V25 trekker for å blande de to. Skriv dem alltid hver for seg.</p>
<div data-ov="m8-3a"></div>
<p><b>Skift.</b> RR skifter når $\pi^e$, $\pi^*$, $z^\pi$ eller $z^i$ endres. Legg merke til $d_1z^\pi$: et kostnadssjokk skifter <em>både</em> PK og RR. Det er den vanligste feilen i figuroppgavene.</p>
<div data-ov="m8-3b"></div>`,
checks: [
{ id: 'm8-3a', q: R`$d_1 = 2$, $\beta = 0{,}3$ og $d_2 = 0{,}4$. Finn helningen $k$ på RR, og hvor mye av den som er indirekte effekt.`, fields: [{ label: 'k', ans: 1.0, tol: 0.005 }, { label: 'Indirekte del', ans: 0.6, tol: 0.005 }], why: R`$k = d_1\beta + d_2 = 0{,}6 + 0{,}4 = 1{,}0$. Indirekte del: $d_1\beta = 0{,}6$, direkte del: $d_2 = 0{,}4$. Et gap på 1 % gir altså 1 prosentpoeng høyere rente.` },
{ id: 'm8-3b', q: R`Energiprisene stiger ($\Delta z^\pi > 0$). Hvilke kurver skifter?`, opts: [R`Bare PK`, R`PK og RR`, R`IS og PK`, R`Alle tre`], a: 1, why: R`$z^\pi$ står i PK og, etter innsetting, i RR med koeffisient $d_1$. IS inneholder ikke $z^\pi$ og ligger fast.` }
] },

{ title: 'Løs modellen: to steg og den algebraiske løsningen', html: R`
<p><b>Steg 1: IS og RR</b> har bare $Y$ og $i$ som ukjente. To ligninger, to ukjente. <b>Steg 2: PK</b> gir så $\pi$.</p>
<p>På tilvekstform, med $Y^n = 100$ slik at $\Delta\text{gap} = \Delta Y$:</p>
$$\text{IS: } M\Delta Y = \Delta A - h\Delta i,\qquad \text{RR: } \Delta i = k\Delta Y + \Delta B ,$$
<p>der $\Delta A$ samler etterspørselsskiftene og $\Delta B = d_1(\Delta\pi^e - \Delta\pi^*) + d_1\Delta z^\pi + \Delta z^i$ samler RR-skiftene.</p>
<p><b>Mellomregning.</b> Sett RR inn i IS: $M\Delta Y = \Delta A - hk\Delta Y - h\Delta B$. Flytt over: $(M + hk)\Delta Y = \Delta A - h\Delta B$. Altså</p>
$$\boxed{\,\Delta Y = \frac{\Delta A - h\,\Delta B}{M + hk}\,},\qquad \Delta i = k\Delta Y + \Delta B,\qquad \Delta\pi = \Delta\pi^e + \beta\Delta Y + \Delta z^\pi .$$
<p><b>Talleksempel</b> (brukes resten av gjennomgangen): $M = 0{,}5$, $h = 2$, $d_1 = 1{,}5$, $d_2 = 0{,}5$, $\beta = 0{,}4$. Da er $k = 1{,}5\cdot 0{,}4 + 0{,}5 = 1{,}1$ og $M + hk = 0{,}5 + 2{,}2 = 2{,}7$.</p>
<p>Investeringene øker med $\Delta z^I = 3$: $\Delta Y = 3/2{,}7 \approx 1{,}11$. $\Delta i = 1{,}1\cdot 1{,}11 \approx 1{,}22$. $\Delta\pi = 0{,}4\cdot 1{,}11 \approx 0{,}44$.</p>
<p><b>Kontroll i IS:</b> venstre side $0{,}5\cdot 1{,}11 = 0{,}56$, høyre side $3 - 2\cdot 1{,}22 = 0{,}56$. Det stemmer. Gjør alltid en slik kontroll på eksamen; den avslører fortegnsfeil.</p>
<div data-ov="m8-4a"></div>
<div data-ov="m8-4b"></div>`,
checks: [
{ id: 'm8-4a', lv: 3, q: R`Med tallene over: husholdningene blir mer forsiktige, $\Delta z^C = -2{,}7$. Finn $\Delta Y$, $\Delta i$ og $\Delta\pi$.`, fields: [{ label: 'ΔY', ans: -1, tol: 0.01 }, { label: 'Δi', ans: -1.1, tol: 0.01 }, { label: 'Δπ', ans: -0.4, tol: 0.01 }], why: R`$\Delta Y = -2{,}7/2{,}7 = -1$. $\Delta i = 1{,}1\cdot(-1) = -1{,}1$. $\Delta\pi = 0{,}4\cdot(-1) = -0{,}4$. Kontroll: $0{,}5\cdot(-1) = -0{,}5$ og $-2{,}7 - 2\cdot(-1{,}1) = -0{,}5$ ✓.` },
{ id: 'm8-4b', q: R`Hvorfor kan vi løse IS og RR før vi ser på PK?`, opts: [R`Fordi PK ikke påvirker renta`, R`Fordi RR allerede har PK innsatt, så IS og RR inneholder bare $Y$ og $i$ som ukjente`, R`Fordi inflasjonen er eksogen`, R`Fordi PK er vannrett`], a: 1, why: R`RR er renteregelen med PK satt inn for $\pi$. Dermed er inflasjonens rolle allerede med i RR, og systemet IS–RR har to ukjente. PK brukes etterpå for å regne ut $\pi$ for den $Y$ vi fant.` }
] },

{ title: 'Etterspørselssjokk: hvorfor renteregelen demper', html: R`
<p>Med fast rente ($\Delta i = 0$) gir IS $\Delta Y = \Delta A/M$. Med renteregel er nevneren $M + hk$. Siden $hk > 0$, blir utslaget mindre:</p>
$$\frac{\Delta Y^{\text{regel}}}{\Delta Y^{\text{fast}}} = \frac{M}{M + hk} .$$
<p>I talleksemplet er forholdet $0{,}5/2{,}7 \approx 0{,}19$: renteregelen fjerner om lag 81 % av utslaget. Investeringssjokket på 3 ville gitt $\Delta Y = 6$ og $\Delta\pi = 2{,}4$ med fast rente, mot $1{,}11$ og $0{,}44$ med regel.</p>
<p><b>Mekanismene i ord.</b> Økt etterspørsel gir høyere produksjon og inntekt, og via multiplikatoren enda mer konsum og investering. Lavere ledighet gir lønnspress og høyere inflasjon. Sentralbanken hever renta, både direkte fordi gapet øker og indirekte fordi inflasjonen øker. Høyere realrente demper konsum og investering. Ny likevekt har høyere $Y$, $i$ og $\pi$, men mindre enn med fast rente.</p>
<p><b>Hvorfor ikke null utslag?</b> Renta øker bare <em>fordi</em> gapet faktisk øker. Hvis utslaget var null, ville renta ikke steget, og da ville sjokket gitt utslag. Likevekten ligger derfor mellom.</p>
<div data-ov="m8-5a"></div>
<p><b>Ingen målkonflikt.</b> Ved etterspørselssjokk beveger $Y$ og $\pi$ seg samme vei. Den samme renteendringen stabiliserer begge.</p>
<div data-ov="m8-5b"></div>`,
checks: [
{ id: 'm8-5a', q: R`Sentralbanken blir mer aggressiv: $d_2 = 1{,}0$ (resten som i eksemplet). Investeringene øker med $\Delta z^I = 3{,}7$. Finn $\Delta Y$ med renteregel og med fast rente.`, fields: [{ label: 'ΔY med regel', ans: 1.0, tol: 0.01 }, { label: 'ΔY fast rente', ans: 7.4, tol: 0.02 }], why: R`$k = 0{,}6 + 1{,}0 = 1{,}6$, $M + hk = 0{,}5 + 3{,}2 = 3{,}7$. $\Delta Y = 3{,}7/3{,}7 = 1{,}0$. Med fast rente: $3{,}7/0{,}5 = 7{,}4$. Høyere $d_2$ gir brattere RR og sterkere demping.` },
{ id: 'm8-5b', q: R`Hvorfor står sentralbanken ikke overfor en målkonflikt ved et etterspørselssjokk?`, opts: [R`Fordi inflasjonen ikke endres`, R`Fordi BNP og inflasjon går samme vei, så samme renteendring stabiliserer begge`, R`Fordi renta er fast`, R`Fordi forventningene alltid er forankret`], a: 1, why: R`Et positivt etterspørselssjokk øker både gapet og inflasjonen. En renteøkning demper begge. Ved kostnadssjokk går de hver sin vei, og da oppstår avveiningen.` }
] },

{ title: 'Kostnadssjokk og avveiningen', html: R`
<p>Et kostnadssjokk $\Delta z^\pi > 0$ skifter PK opp med $\Delta z^\pi$ og RR opp med $d_1\Delta z^\pi$. IS ligger fast. Fra løsningen med $\Delta A = 0$ og $\Delta B = d_1\Delta z^\pi$:</p>
$$\Delta Y = -\frac{hd_1\Delta z^\pi}{M + hk},\qquad \Delta\pi = \Delta z^\pi + \beta\Delta Y = \Delta z^\pi\Big(1 - \frac{\beta h d_1}{M + hk}\Big).$$
<p><b>Mellomregning for parentesen:</b> $hk = h d_1\beta + hd_2 \geq hd_1\beta$, så $\beta hd_1/(M + hk) < 1$. Inflasjonen øker altså, men mindre enn sjokket.</p>
<p><b>Talleksempel</b> med $\Delta z^\pi = 1$: $\Delta Y = -2\cdot 1{,}5/2{,}7 \approx -1{,}11$. $\Delta\pi = 1 - 0{,}4\cdot 1{,}11 \approx 0{,}56$. $\Delta i = d_1\Delta z^\pi + k\Delta Y = 1{,}5 - 1{,}22 \approx 0{,}28$.</p>
<p><b>Avveiningen.</b> Inflasjonen stiger og BNP faller. Ingen rente stabiliserer begge. Hvor mye vekt sentralbanken legger på produksjonen, styres av $d_2$:</p>
<div data-ov="m8-6a"></div>
<p>Med $d_2 = 0$ (streng inflasjonsstyring) faller BNP mer, men inflasjonen stiger mindre. Med høy $d_2$ (fleksibel styring) tillates mer inflasjon for å skåne produksjonen. Dette var kjernen i drøftingen i V25: en sentralbanksjef med inflasjon over målet og svak økonomi.</p>
<div data-ov="m8-6b"></div>`,
checks: [
{ id: 'm8-6a', lv: 3, q: R`Samme kostnadssjokk ($\Delta z^\pi = 1$), men streng inflasjonsstyring: $d_2 = 0$. Finn $\Delta Y$ og $\Delta\pi$.`, fields: [{ label: 'ΔY', ans: -1.765, tol: 0.01 }, { label: 'Δπ', ans: 0.294, tol: 0.01 }], why: R`$k = 1{,}5\cdot 0{,}4 = 0{,}6$, $M + hk = 0{,}5 + 1{,}2 = 1{,}7$. $\Delta Y = -3/1{,}7 \approx -1{,}76$. $\Delta\pi = 1 - 0{,}4\cdot 1{,}76 \approx 0{,}29$. Sammenlignet med $d_2 = 0{,}5$ faller BNP mer ($-1{,}76$ mot $-1{,}11$), men inflasjonen stiger mindre ($0{,}29$ mot $0{,}56$).` },
{ id: 'm8-6b', q: R`Hvilken påstand om et midlertidig kostnadssjokk er mest i tråd med fleksibel inflasjonsstyring?`, opts: [R`Renta må heves så mye at inflasjonen er uendret`, R`Sentralbanken kan se gjennom noe av sjokket hvis forventningene er forankret, og dermed skåne produksjonen`, R`Renta bør settes ned for å motvirke fallet i BNP`, R`Kostnadssjokk påvirker ikke inflasjonen på sikt uansett hva banken gjør`], a: 1, why: R`Med forankrede forventninger forsvinner et midlertidig sjokk av seg selv. Å holde inflasjonen helt uendret ville kreve et stort fall i BNP. Er sjokket stort eller varig, må banken likevel reagere for å beskytte forventningene.` }
] },

{ title: 'Forventningssjokk og Taylor-prinsippet', html: R`
<p>Økte inflasjonsforventninger $\Delta\pi^e > 0$ skifter <b>alle tre kurvene</b>:</p>
<ul><li><b>IS</b> skifter mot høyre med $h\Delta\pi^e/M$: for gitt nominell rente er realrenta lavere.</li>
<li><b>RR</b> skifter opp med $d_1\Delta\pi^e$: sentralbanken reagerer på at inflasjonen ventes høyere.</li>
<li><b>PK</b> skifter opp med $\Delta\pi^e$.</li></ul>
<p>Nettoeffekten på $Y$ står i telleren: $\Delta A - h\Delta B = h\Delta\pi^e - hd_1\Delta\pi^e = h(1 - d_1)\Delta\pi^e$. Altså</p>
$$\Delta Y = \frac{h(1 - d_1)\,\Delta\pi^e}{M + hk} .$$
<p>BNP faller bare hvis $d_1 > 1$. Det er <b>Taylor-prinsippet</b>: renta må øke mer enn inflasjonen for at realrenta skal øke.</p>
<p><b>Talleksempel</b> ($d_1 = 1{,}5$, $\Delta\pi^e = 1$): $\Delta Y = 2\cdot(-0{,}5)/2{,}7 \approx -0{,}37$. $\Delta i = 1{,}5 + 1{,}1\cdot(-0{,}37) \approx 1{,}09$. Realrenta øker med $1{,}09 - 1 = 0{,}09$ prosentpoeng, og det er derfor BNP faller. $\Delta\pi = 1 + 0{,}4\cdot(-0{,}37) \approx 0{,}85$.</p>
<div data-ov="m8-7a"></div>
<div data-ov="m8-7b"></div>`,
checks: [
{ id: 'm8-7a', q: R`Anta $d_1 = 0{,}8$ (resten som før, men $k = 0{,}8\cdot 0{,}4 + 0{,}5 = 0{,}82$). Forventningene øker med 1. Hva skjer med BNP?`, opts: [R`BNP øker, fordi realrenta faller`, R`BNP faller, fordi nominell rente øker`, R`BNP er uendret`, R`BNP faller, fordi PK skifter opp`], a: 0, why: R`Telleren er $h(1 - d_1)\Delta\pi^e = 2\cdot 0{,}2 = 0{,}4 > 0$. Nominell rente øker mindre enn forventningene, så realrenta faller og etterspørselen øker. Inflasjonen stiger da ytterligere: politikken er destabiliserende.` },
{ id: 'm8-7b', lv: 3, q: R`Med $d_1 = 1{,}5$ og $\Delta\pi^e = 2$ (resten som i eksemplet): finn $\Delta Y$.`, fields: [{ label: 'ΔY', ans: -0.741, tol: 0.01 }], why: R`$\Delta Y = h(1 - d_1)\Delta\pi^e/(M + hk) = 2\cdot(-0{,}5)\cdot 2/2{,}7 = -2/2{,}7 \approx -0{,}74$.` }
] },

{ title: 'Pengepolitiske skift: inflasjonsmål og z^i', html: R`
<p>To sjokk kommer fra sentralbanken selv, og begge skifter bare RR.</p>
<p><b>Lavere inflasjonsmål</b>, $\Delta\pi^* < 0$: $\Delta B = -d_1\Delta\pi^* > 0$, så RR skifter opp. Med $\Delta\pi^* = -1$: $\Delta Y = -h\cdot 1{,}5/2{,}7 \approx -1{,}11$, $\Delta i = 1{,}5 - 1{,}22 \approx 0{,}28$, $\Delta\pi = 0{,}4\cdot(-1{,}11) \approx -0{,}44$.</p>
<p>Inflasjonen faller bare $0{,}44$ på kort sikt, selv om målet falt med 1. Resten kommer gradvis når forventningene tilpasser seg det nye målet. Da skifter PK ned, og renta kan settes ned igjen. Dette er et poeng du kan ta med «utenfor modellen».</p>
<p><b>Høyere $z^i$</b> (for eksempel bekymring for finansielle ubalanser): RR skifter opp med $\Delta z^i$. Med $\Delta z^i = 1$: $\Delta Y = -2/2{,}7 \approx -0{,}74$, $\Delta i = 1 - 0{,}81 \approx 0{,}19$, $\Delta\pi \approx -0{,}30$.</p>
<p>Legg merke til at renta i den nye likevekten øker <em>mindre</em> enn skiftet i RR. Når aktiviteten faller, beveger vi oss ned langs den nye RR-kurven.</p>
<div data-ov="m8-8a"></div>`,
checks: [
{ id: 'm8-8a', q: R`Sentralbanken øker $z^i$ med 0,5 (tallene fra eksemplet). Finn $\Delta Y$ og $\Delta i$.`, fields: [{ label: 'ΔY', ans: -0.370, tol: 0.01 }, { label: 'Δi', ans: 0.093, tol: 0.01 }], why: R`$\Delta Y = -h\cdot 0{,}5/2{,}7 = -1/2{,}7 \approx -0{,}37$. $\Delta i = 0{,}5 + 1{,}1\cdot(-0{,}37) \approx 0{,}09$. Renta øker mye mindre enn RR-skiftet fordi aktiviteten faller.` }
] },

{ title: 'Finanspolitikk i IS–RR: rentebasert fortrengning', html: R`
<p>Økt offentlig bruk $\Delta G$ skifter IS mot høyre med $\Delta G/M$. Med renteregel blir</p>
$$\Delta Y = \frac{\Delta G}{M + hk} < \frac{\Delta G}{M} .$$
<p>Sentralbanken svarer på økt aktivitet og inflasjon med høyere rente. Den høyere realrenta reduserer privat konsum og investering. Dette er <b>rentebasert crowding out</b>.</p>
<p><b>Mellomregning: hvor mye fortrenges?</b> I en lukket økonomi er $\Delta Y = \Delta C + \Delta I + \Delta G$, så endringen i privat etterspørsel er $\Delta C + \Delta I = \Delta Y - \Delta G$.</p>
<p>Med $\Delta G = 2{,}7$: $\Delta Y = 2{,}7/2{,}7 = 1$, så $\Delta C + \Delta I = 1 - 2{,}7 = -1{,}7$. Privat etterspørsel faller, selv om inntekten øker. Med fast rente ville $\Delta Y = 2{,}7/0{,}5 = 5{,}4$, og privat etterspørsel ville <em>økt</em> med $2{,}7$.</p>
<div data-ov="m8-9a"></div>
<p><b>For drøftingen:</b> finanspolitikken er svakere når sentralbanken motvirker den, men sterkere ved nullgrensen eller fast valutakurs, der renta ikke reagerer (vannrett RR). Det er argumentet for at finanspolitikken tar en større rolle i dype kriser.</p>
<div data-ov="m8-9b"></div>`,
checks: [
{ id: 'm8-9a', lv: 3, q: R`$\Delta G = 5{,}4$ med tallene fra eksemplet. Finn $\Delta Y$ og endringen i privat etterspørsel $\Delta C + \Delta I$.`, fields: [{ label: 'ΔY', ans: 2.0, tol: 0.01 }, { label: 'ΔC + ΔI', ans: -3.4, tol: 0.01 }], why: R`$\Delta Y = 5{,}4/2{,}7 = 2$. $\Delta C + \Delta I = 2 - 5{,}4 = -3{,}4$. Renta øker med $1{,}1\cdot 2 = 2{,}2$ prosentpoeng, og det trekker privat etterspørsel ned.` },
{ id: 'm8-9b', q: R`Når virker finanspolitikk sterkest i denne modellen?`, opts: [R`Når RR er bratt`, R`Når renta står fast, for eksempel ved nullgrensen`, R`Når $h$ er stor`, R`Når $d_1$ er stor`], a: 1, why: R`Med fast rente er $k = 0$ i praksis, og multiplikatoren blir $1/M$. En bratt RR, stor $h$ eller stor $d_1$ gir alle mer fortrengning.` }
] },

{ title: 'Slik skriver du modelloppgaven på eksamen', html: R`
<p>Modelloppgaven teller typisk 50–60 %. Sensorveiledningene belønner de samme tingene år etter år:</p>
<ol><li><b>Vis matematisk hvilke kurver som skifter.</b> Skriv tilvekstformen av hver kurve og se om sjokket står i den. Si om det er skift eller bevegelse langs.</li>
<li><b>Forklar mekanismene i rekkefølge.</b> Sjokket først, så multiplikatoren, så arbeidsmarkedet og inflasjonen, så sentralbankens reaksjon (direkte og indirekte), så hvordan renta virker tilbake på etterspørselen.</li>
<li><b>Tegn figuren riktig.</b> To paneler med felles $Y$-akse: IS–RR øverst med $i$ loddrett, PK nederst med $\pi$ loddrett. Navn på akser og kurver, stiplet gammel og heltrukket ny kurve, likevektspunkt A og B, $Y^n$ markert.</li>
<li><b>Konkluder</b> med fortegn for $\Delta Y$, $\Delta i$ og $\Delta\pi$, og hvordan svaret avhenger av parametrene.</li></ol>
<p><b>Typiske trekk:</b> å glemme at RR skifter ved kostnadssjokk, å blande direkte og indirekte effekt, å påstå at BNP faller ved økte forventninger uten å nevne $d_1 > 1$, og å skifte IS når inflasjonsmålet endres.</p>
<div data-ov="m8-10a"></div>
<div data-ov="m8-10b"></div>`,
checks: [
{ id: 'm8-10a', q: R`Oppgaven: «Inflasjonsmålet senkes. Vis hvilke kurver som skifter.» Hvilket svar gir full uttelling?`, opts: [R`IS skifter mot venstre fordi renta øker`, R`RR skifter opp fordi $\pi^*$ står i renteregelen; IS og PK skifter ikke, og vi beveger oss langs dem`, R`Alle tre kurvene skifter`, R`PK skifter ned fordi målet er lavere`], a: 1, why: R`$\pi^*$ står bare i renteregelen og dermed i RR (leddet $-d_1\pi^*$). Lavere mål gir høyere rente for gitt $Y$. BNP faller langs IS, og inflasjonen faller langs PK. På sikt kan forventningene falle, men det er en tilleggseffekt.` },
{ id: 'm8-10b', q: R`Hvilket element er det vanligst å mangle i figuren?`, opts: [R`Fargene`, R`Navn på kurvene og merking av gammel og ny likevekt`, R`Tall på aksene`, R`En tredje figur`], a: 1, why: R`Sensor må kunne se hvilke kurver som skifter og hvor likevekten flytter seg. Uten navn og A/B er figuren vanskelig å vurdere. Tall på aksene er ikke nødvendig.` }
] }
]
};
})();
