// Grundig gjennomgang M5 – Keynes-modeller og finanspolitikk. Laget for plattformen.
(function () {
const R = String.raw; window.DEEP = window.DEEP || {};
DEEP.M5 = {
intro: R`Keynes-modellen er grunnmuren for resten av faget: IS-kurven i M8 er Keynes-modellen med rente, og nevneren $M$ dukker opp igjen overalt. Her bygger vi modellen opp trinn for trinn, fra to ligninger til den åpne eksamensmodellen, med alle mellomregninger. Gjennomgående talleksempel: $c_1 = 0{,}8$, $t = 0{,}25$, $b_1 = 0{,}1$ og $a = 0{,}2$, som gir $M = 0{,}5$ og multiplikator $2$. Oppgaver og spørsmål refererer til tre modeller fra forelesningene. De står også samlet under <a href="#m5" data-jump="s-mat">Matematikk på modulsiden for M5</a>:<table class="stack"><thead><tr><th>Modell</th><th>Hva er med</th><th>Multiplikator</th><th>Avsnitt</th></tr></thead><tbody><tr><td><b>Modell 1</b></td><td>Lukket økonomi, $I$, $G$ og $T$ eksogene</td><td>$1/(1-c_1)$</td><td>2–3</td></tr><tr><td><b>Modell 2</b></td><td>Som modell 1, men $I = z^I + b_1Y$</td><td>$1/(1-c_1-b_1)$</td><td>4, 8</td></tr><tr><td><b>Modell 3</b></td><td>Åpen økonomi, $T = z^T + tY$, $I = z^I + b_1Y$, $Q = aY$</td><td>$1/M$</td><td>5–7, 9–10</td></tr></tbody></table>`,
sections: [
{ title: 'Hvorfor etterspørselen bestemmer produksjonen', html: R`
<p>På kort sikt er priser og lønninger stive, og bedriftene har ledig kapasitet. Da produserer de det som etterspørres. Hvis etterspørselen faller, kutter de produksjonen i stedet for å sette ned prisene. Derfor er likevektsbetingelsen</p>
$$Y = C + I + G \quad\text{(lukket økonomi)},\qquad Y = C + I + G + X - Q \quad\text{(åpen økonomi)} .$$
<p>Venstresiden er produksjon (og dermed inntekt), høyresiden er samlet etterspørsel. Modellen bestemmer $Y$ ved at de to må være like.</p>
<p><b>Tre typer ligninger.</b> Likevektsbetingelser (som over), adferdsligninger (som $C = z^C + c_1(Y - T)$) og eventuelle politikkregler. Før du regner: list opp endogene variabler (bestemmes i modellen), eksogene variabler (tas som gitt) og parametere, og sjekk at antall ligninger er lik antall endogene.</p>
<div data-ov="m5-1a"></div>
<p><b>Hva betyr parameterne?</b> $c_1$ er marginal konsumtilbøyelighet: av én krone ekstra disponibel inntekt brukes $c_1$ på konsum og $1 - c_1$ spares. $z^C$ er autonomt konsum, den delen som ikke avhenger av inntekten (forventninger, formue, tillit).</p>
<div data-ov="m5-1b"></div>`,
checks: [
{ id: 'm5-1a', q: R`Modellen $Y = C + I + G$, $C = z^C + c_1(Y - T)$ med $I$, $G$, $T$, $z^C$ gitt. Hvor mange endogene variabler har den, og er den determinert?`, opts: [R`To endogene ($Y$, $C$) og to ligninger: determinert`, R`Én endogen ($Y$): overdeterminert`, R`Fire endogene: underdeterminert`, R`To endogene ($Y$, $T$): determinert`], a: 0, why: R`$Y$ og $C$ bestemmes i modellen. $I$, $G$, $T$ og $z^C$ er eksogene og $c_1$ er en parameter. To ligninger og to ukjente gir en entydig løsning (gitt $c_1 \neq 1$).` },
{ id: 'm5-1b', q: R`Med $c_1 = 0{,}8$ øker disponibel inntekt med 1000 kr. Hvor mye øker sparingen?`, fields: [{ label: 'ΔS (kr)', ans: 200, tol: 0.5 }], why: R`Konsumet øker med $0{,}8\cdot 1000 = 800$, og resten, $1000 - 800 = 200$, spares. Marginal sparetilbøyelighet er $1 - c_1 = 0{,}2$.` }
] },

{ title: 'Modell 1 (lukket økonomi): løs den i fem steg', html: R`
<p><b>Modell 1</b> er $Y = C + I + G$ og $C = z^C + c_1(Y - T)$, med $I$, $G$ og $T$ eksogene (F4). Vi løser den slik:</p>
$$\begin{aligned}
Y &= z^C + c_1(Y-T) + I + G &&\text{1. sett adferdsligningen inn}\\
Y &= z^C + c_1Y - c_1T + I + G &&\text{2. løs opp parentesen}\\
Y - c_1Y &= z^C - c_1T + I + G &&\text{3. samle } Y\text{ til venstre}\\
Y(1-c_1) &= z^C - c_1T + I + G &&\text{4. faktoriser ut } Y\\
Y &= \frac{z^C - c_1T + I + G}{1-c_1} &&\text{5. del (lovlig fordi } 1-c_1>0)
\end{aligned}$$
<p>Høyresiden inneholder bare eksogene variabler og parametere, så modellen er løst. $C$ finner du etterpå ved å sette $Y$ inn i konsumfunksjonen.</p>
<p><b>Talleksempel.</b> $c_1 = 0{,}8$, $z^C = 40$, $T = 100$, $I = 100$, $G = 120$. Telleren er $40 - 80 + 100 + 120 = 180$, så $Y = 180/0{,}2 = 900$. Konsum: $C = 40 + 0{,}8\cdot 800 = 680$. <b>Kontroll:</b> $680 + 100 + 120 = 900$ ✓.</p>
<div data-ov="m5-2a"></div>`,
checks: [
{ id: 'm5-2a', q: R`$c_1 = 0{,}75$, $z^C = 50$, $T = 100$, $I = 100$, $G = 150$. Finn $Y$ og $C$.`, fields: [{ label: 'Y', ans: 900, tol: 0.5 }, { label: 'C', ans: 650, tol: 0.5 }], why: R`Teller: $50 - 0{,}75\cdot 100 + 100 + 150 = 225$. $Y = 225/0{,}25 = 900$. $C = 50 + 0{,}75(900 - 100) = 650$. Kontroll: $650 + 100 + 150 = 900$ ✓.` }
] },

{ title: 'Tilvekstform og multiplikatoren', html: R`
<p>Skriv løsningen før og etter en endring og trekk fra. Konstanter og uendrede variabler forsvinner:</p>
$$\Delta Y = \frac{\Delta z^C - c_1\Delta T + \Delta I + \Delta G}{1-c_1} .$$
<p>Siden modellen er lineær, er dette eksakt. $1/(1-c_1)$ er <b>multiplikatoren</b>.</p>
<p><b>Hvorfor større enn 1?</b> En økning i $G$ på 10 gir 10 i inntekt. Husholdningene bruker $c_1\cdot 10$ av det, som blir inntekt for andre, som bruker $c_1^2\cdot 10$, og så videre:</p>
$$\Delta Y = 10\,(1 + c_1 + c_1^2 + \dots) = \frac{10}{1-c_1} .$$
<p>Med $c_1 = 0{,}8$: $\Delta Y = 10/0{,}2 = 50$. Rekken er intuisjonen; modellen er statisk og viser bare sluttresultatet.</p>
<p><b>Skatt virker svakere.</b> En skatteøkning på 10 reduserer disponibel inntekt med 10, men konsumet faller bare med $c_1\cdot 10$ i første runde. Skattemultiplikatoren er $-c_1/(1-c_1) = -4$ når $c_1 = 0{,}8$.</p>
<div data-ov="m5-3a"></div>
<p><b>Balansert budsjett.</b> Med $\Delta G = \Delta T$: $\Delta Y = (1 - c_1)\Delta G/(1-c_1) = \Delta G$. Multiplikatoren er nøyaktig 1, selv om budsjettet er uendret. Staten bruker hele kronen, mens husholdningene bare ville brukt $c_1$ av den.</p>
<div data-ov="m5-3b"></div>`,
checks: [
{ id: 'm5-3a', q: R`$c_1 = 0{,}75$. Finn $\Delta Y$ når (i) $\Delta G = 10$ og (ii) $\Delta T = 10$ (hver for seg).`, fields: [{ label: '(i) ΔY', ans: 40, tol: 0.05 }, { label: '(ii) ΔY', ans: -30, tol: 0.05 }], why: R`(i) $10/0{,}25 = 40$. (ii) $-0{,}75\cdot 10/0{,}25 = -30$. Skatteøkningen virker svakere fordi husholdningene tar en del av den over sparingen.` },
{ id: 'm5-3b', q: R`Staten øker både $G$ og $T$ med 20 i den enkle modellen. Hva skjer med $Y$?`, opts: [R`$Y$ er uendret fordi budsjettet er uendret`, R`$Y$ øker med 20`, R`$Y$ øker med $20/(1-c_1)$`, R`$Y$ faller fordi skattene øker`], a: 1, why: R`$\Delta Y = (\Delta G - c_1\Delta T)/(1-c_1) = 20(1-c_1)/(1-c_1) = 20$. Balansert-budsjett-multiplikatoren er 1 i den enkle modellen.` }
] },

{ title: 'Modell 2: endogene investeringer', html: R`
<p><b>Modell 2</b> er modell 1 der bedriftene investerer mer når salget går godt: $I = z^I + b_1Y$ (F5, seminar 4). Sett inn i likevektsbetingelsen:</p>
$$\begin{aligned}
Y &= z^C + c_1Y - c_1T + z^I + b_1Y + G\\
Y(1 - c_1 - b_1) &= z^C - c_1T + z^I + G\\
Y &= \frac{z^C - c_1T + z^I + G}{1 - c_1 - b_1} .
\end{aligned}$$
<p>Vi antar $1 - c_1 - b_1 > 0$. Nevneren er mindre enn før, så multiplikatoren er <b>større</b>: et sjokk gir lavere inntekt, som gir lavere konsum <em>og</em> lavere investeringer.</p>
<p><b>Talleksempel.</b> $c_1 = 0{,}6$, $b_1 = 0{,}2$: multiplikator $1/0{,}2 = 5$. Med $c_1 = 0{,}6$ alene ville den vært $1/0{,}4 = 2{,}5$.</p>
<div data-ov="m5-4a"></div>`,
checks: [
{ id: 'm5-4a', q: R`$c_1 = 0{,}6$, $b_1 = 0{,}2$. Autonome investeringer øker, $\Delta z^I = 4$. Finn $\Delta Y$ og samlet endring i investeringene $\Delta I$.`, fields: [{ label: 'ΔY', ans: 20, tol: 0.05 }, { label: 'ΔI', ans: 8, tol: 0.05 }], why: R`$\Delta Y = 4/0{,}2 = 20$. $\Delta I = \Delta z^I + b_1\Delta Y = 4 + 0{,}2\cdot 20 = 8$. Investeringene øker dobbelt så mye som sjokket fordi de følger med inntekten.` }
] },

{ title: 'Modell 3: åpen økonomi med skatt og import (eksamensmodellen)', html: R`
$$\begin{aligned}
Y &= C + I + G + X - Q &(1)\qquad C &= z^C + c_1(Y-T) &(2)\\
I &= z^I + b_1Y &(3)\qquad T &= z^T + tY &(4)\\
Q &= aY &(5)
\end{aligned}$$
<p>Dette er <b>modell 3</b> (F5, seminar 5), den som brukes på eksamen. Fem ligninger, fem endogene ($Y, C, I, T, Q$). Eksogene: $G, X, z^C, z^I, z^T$.</p>
<p><b>Steg 1:</b> sett (4) inn i (2): $C = z^C + c_1(Y - z^T - tY) = z^C - c_1z^T + c_1(1-t)Y$.</p>
<p><b>Steg 2:</b> sett $C$, (3) og (5) inn i (1) og samle $Y$:</p>
$$Y\big[1 - c_1(1-t) - b_1 + a\big] = z^C - c_1z^T + z^I + G + X .$$
$$\boxed{\,Y = \frac{z^C - c_1z^T + z^I + G + X}{M}\,},\qquad M \equiv 1 - c_1(1-t) - b_1 + a .$$
<p><b>Nevneren ledd for ledd.</b> Når $Y$ øker med 1, øker konsumet med $c_1(1-t)$ og investeringene med $b_1$ (forsterker, minus i $M$), mens $a$ lekker ut som import (svekker, pluss i $M$). Skatten gjør $c_1(1-t) < c_1$ og svekker også.</p>
<p><b>Gjennomgående tall:</b> $c_1 = 0{,}8$, $t = 0{,}25$: $c_1(1-t) = 0{,}6$. Med $b_1 = 0{,}1$ og $a = 0{,}2$: $M = 1 - 0{,}6 - 0{,}1 + 0{,}2 = 0{,}5$, multiplikator 2.</p>
<div data-ov="m5-5a"></div>
<div data-ov="m5-5b"></div>`,
checks: [
{ id: 'm5-5a', q: R`Finn $M$ og multiplikatoren når $c_1 = 0{,}75$, $t = 0{,}2$, $b_1 = 0{,}1$ og $a = 0{,}15$.`, fields: [{ label: 'M', ans: 0.45, tol: 0.005 }, { label: '1/M', ans: 2.222, tol: 0.01 }], why: R`$c_1(1-t) = 0{,}75\cdot 0{,}8 = 0{,}6$. $M = 1 - 0{,}6 - 0{,}1 + 0{,}15 = 0{,}45$, og $1/M \approx 2{,}22$.` },
{ id: 'm5-5b', q: R`Hvilken endring gir <em>større</em> multiplikator?`, opts: [R`Høyere skattesats $t$`, R`Høyere importandel $a$`, R`Høyere $b_1$`, R`Lavere $c_1$`], a: 2, why: R`$b_1$ står med minus i $M$. Høyere $b_1$ gir mindre $M$ og større $1/M$: investeringene forsterker svingningene. Høyere $t$ og $a$ gir større $M$, og lavere $c_1$ også.` }
] },

{ title: 'Keynes-krysset', html: R`
<p>Samlet etterspørsel etter innsetting:</p>
$$AD = A + \big(c_1(1-t) + b_1 - a\big)\,Y,\qquad A = z^C - c_1z^T + z^I + G + X .$$
<p>Likevekt er der $AD = Y$, altså skjæringen med 45°-linjen. Helningen på AD er $s = c_1(1-t) + b_1 - a = 1 - M$, som er mellom 0 og 1.</p>
<p><b>Mellomregning:</b> $Y = A + sY \Rightarrow Y(1 - s) = A \Rightarrow Y = A/(1-s) = A/M$. Samme svar som algebraen.</p>
<ul><li>En økning i $G$, $X$, $z^C$ eller $z^I$ <b>skifter</b> AD parallelt opp.</li>
<li>En endring i $c_1$, $t$, $b_1$ eller $a$ <b>vrir</b> AD: helningen endres.</li></ul>
<p>Med $s = 0{,}5$ og $\Delta G = 10$ skifter AD opp med 10, men likevekten flytter seg 20 mot høyre. Jo brattere AD, jo større multiplikator.</p>
<div data-ov="m5-6a"></div>`,
checks: [
{ id: 'm5-6a', q: R`Regjeringen øker skattesatsen $t$. Hva skjer i Keynes-krysset?`, opts: [R`AD skifter parallelt ned`, R`AD blir slakere (vris), og likevekts-BNP faller`, R`45°-linjen flytter seg`, R`Ingen endring, fordi $t$ ikke står i $A$`], a: 1, why: R`$t$ står i helningen $c_1(1-t)$. Høyere $t$ gjør AD slakere. Skjæringen med 45°-linjen flytter seg mot venstre, og multiplikatoren blir mindre.` }
] },

{ title: 'Fall i eksporten: hele kjeden', html: R`
<p>Tilvekstform for alle endogene:</p>
$$\Delta Y = \frac{\Delta X}{M},\quad \Delta C = c_1(1-t)\Delta Y,\quad \Delta I = b_1\Delta Y,\quad \Delta T = t\Delta Y,\quad \Delta Q = a\Delta Y .$$
<p><b>Talleksempel</b> ($M = 0{,}5$), $\Delta X = -10$:</p>
<ul><li>$\Delta Y = -10/0{,}5 = -20$.</li>
<li>$\Delta C = 0{,}6\cdot(-20) = -12$ og $\Delta I = 0{,}1\cdot(-20) = -2$.</li>
<li>$\Delta Q = 0{,}2\cdot(-20) = -4$, så $\Delta(X - Q) = -10 + 4 = -6$.</li>
<li>$\Delta T = 0{,}25\cdot(-20) = -5$, så budsjettbalansen $B = T - G$ svekkes med 5.</li></ul>
<p><b>Kontroll:</b> $\Delta C + \Delta I + \Delta G + \Delta X - \Delta Q = -12 - 2 + 0 - 10 + 4 = -20$ ✓.</p>
<p><b>Generelt:</b> $\Delta(X-Q) = \Delta X(1 - a/M) = \Delta X\,\frac{1 - c_1(1-t) - b_1}{M}$. Nettoeksporten faller, men mindre enn eksporten, fordi også importen faller.</p>
<div data-ov="m5-7a"></div>`,
checks: [
{ id: 'm5-7a', lv: 3, q: R`Samme tall ($c_1 = 0{,}8$, $t = 0{,}25$, $b_1 = 0{,}1$, $a = 0{,}2$). Eksporten faller med 15. Finn $\Delta Y$, endringen i budsjettbalansen $\Delta B$ og $\Delta(X-Q)$.`, fields: [{ label: 'ΔY', ans: -30, tol: 0.05 }, { label: 'ΔB', ans: -7.5, tol: 0.05 }, { label: 'Δ(X−Q)', ans: -9, tol: 0.05 }], why: R`$\Delta Y = -15/0{,}5 = -30$. $\Delta B = \Delta T = 0{,}25\cdot(-30) = -7{,}5$. $\Delta Q = 0{,}2\cdot(-30) = -6$, så $\Delta(X-Q) = -15 + 6 = -9$.` }
] },

{ title: 'Spareparadokset', html: R`
<p>Husholdningene vil spare mer: $\Delta z^C < 0$. Vi bruker modell 2 (lukket økonomi, endogene investeringer, $T$ fast).</p>
$$\Delta Y = \frac{\Delta z^C}{1 - c_1 - b_1},\qquad \Delta C = \Delta z^C + c_1\Delta Y = \frac{(1 - b_1)\Delta z^C}{1 - c_1 - b_1} .$$
<p><b>Mellomregning for $\Delta C$:</b> $\Delta z^C + \dfrac{c_1\Delta z^C}{1-c_1-b_1} = \dfrac{(1 - c_1 - b_1 + c_1)\Delta z^C}{1-c_1-b_1}$.</p>
<p>Privat sparing er $S = Y - T - C$, så</p>
$$\Delta S = \Delta Y - \Delta C = \frac{\Delta z^C - (1-b_1)\Delta z^C}{1-c_1-b_1} = \frac{b_1\Delta z^C}{1 - c_1 - b_1} < 0 .$$
<p>Ønsket om å spare mer gir <b>lavere</b> sparing. Grunnen: i en lukket økonomi med uendret $G$ og $T$ er $S = I$. Investeringene faller når BNP faller, og da må sparingen falle også.</p>
<p><b>Tall:</b> $c_1 = 0{,}6$, $b_1 = 0{,}2$, $\Delta z^C = -4$: $\Delta Y = -20$, $\Delta C = -4 - 12 = -16$, $\Delta S = -20 + 16 = -4$, og $\Delta I = 0{,}2\cdot(-20) = -4$ ✓.</p>
<p>Med eksogene investeringer ($b_1 = 0$) blir $\Delta S = 0$: sparingen er uendret selv om alle prøver å spare mer.</p>
<div data-ov="m5-8a"></div>
<div data-ov="m5-8b"></div>`,
checks: [
{ id: 'm5-8a', q: R`$c_1 = 0{,}7$, $b_1 = 0{,}1$, $\Delta z^C = -2$. Finn $\Delta Y$ og $\Delta S$.`, fields: [{ label: 'ΔY', ans: -10, tol: 0.05 }, { label: 'ΔS', ans: -1, tol: 0.05 }], why: R`Nevner: $1 - 0{,}7 - 0{,}1 = 0{,}2$. $\Delta Y = -2/0{,}2 = -10$. $\Delta S = b_1\Delta z^C/0{,}2 = -0{,}2/0{,}2 = -1$. Kontroll: $\Delta I = 0{,}1\cdot(-10) = -1$ ✓.` },
{ id: 'm5-8b', q: R`Hvorfor kan ikke samlet privat sparing øke når husholdningene sparer mer i en lukket økonomi med fast $G$ og $T$?`, opts: [R`Fordi bankene ikke tar imot mer innskudd`, R`Fordi sparing må være lik investeringer, og investeringene faller når BNP faller`, R`Fordi renta stiger`, R`Fordi skattene øker`], a: 1, why: R`Fra $Y = C + I + G$ og $S = Y - T - C$ følger $S = I + (G - T)$. Med fast $G$ og $T$ beveger sparing og investering seg likt. Lavere inntekt gir lavere investeringer.` }
] },

{ title: 'Automatiske stabilisatorer og aktiv finanspolitikk', html: R`
<p><b>Automatisk.</b> Uten politikk gir $\Delta z^I = -10$: $\Delta Y = -10/0{,}5 = -20$, og $\Delta B = t\Delta Y = -5$. Skatteinngangen faller av seg selv. Uten skatt ($t = 0$) ville $M = 1 - 0{,}8 - 0{,}1 + 0{,}2 = 0{,}3$, og fallet blitt $-33{,}3$. Det er den automatiske stabilisatoren.</p>
<div data-ov="m5-9a"></div>
<p><b>Aktivt: hold $Y$ uendret.</b></p>
<p><em>Med G:</em> $(\Delta G + \Delta z^I)/M = 0 \Rightarrow \Delta G = 10$. Siden $\Delta Y = 0$, er $\Delta T = 0$ og $\Delta B = -10$.</p>
<p><em>Med skattelette:</em> $(-c_1\Delta z^T + \Delta z^I)/M = 0 \Rightarrow \Delta z^T = \Delta z^I/c_1 = -12{,}5$. $\Delta B = \Delta z^T = -12{,}5$.</p>
<p>Skatteletten svekker budsjettet mer, fordi husholdningene sparer andelen $1 - c_1$ av den. $G$ er selv etterspørsel; skatteletten virker via konsumet.</p>
<div data-ov="m5-9b"></div>`,
checks: [
{ id: 'm5-9a', q: R`Hvorfor kalles skattesystemet en automatisk stabilisator?`, opts: [R`Fordi Stortinget vedtar nye skatter i hver lavkonjunktur`, R`Fordi skatteinngangen faller av seg selv når inntekten faller, og det demper fallet i disponibel inntekt og konsum`, R`Fordi skattene alltid er like store`, R`Fordi høyere skatt øker multiplikatoren`], a: 1, why: R`Med $T = z^T + tY$ faller skattene automatisk når $Y$ faller. Høyere $t$ gir større $M$ og mindre utslag, uten noe vedtak.` },
{ id: 'm5-9b', lv: 3, q: R`$c_1 = 0{,}8$. Investeringene faller med 8. Hvor mye må (i) $G$ økes, eller (ii) $z^T$ endres, for å holde $Y$ uendret?`, fields: [{ label: '(i) ΔG', ans: 8, tol: 0.05 }, { label: '(ii) Δz^T', ans: -10, tol: 0.05 }], why: R`(i) $\Delta G = -\Delta z^I = 8$. (ii) $\Delta z^T = \Delta z^I/c_1 = -8/0{,}8 = -10$. Skatteletten må være større og svekker budsjettet med 10 mot 8.` }
] },

{ title: 'Mål om budsjettbalanse forsterker svingningene', html: R`
<p>Anta at myndighetene bruker $z^T$ for å holde $\Delta B = 0$ når investeringene faller. Da må</p>
$$\Delta B = \Delta z^T + t\Delta Y = 0,\qquad \Delta Y = \frac{\Delta z^I - c_1\Delta z^T}{M} .$$
<p><b>Mellomregning.</b> Sett $\Delta Y$ inn: $\Delta z^T + \dfrac{t(\Delta z^I - c_1\Delta z^T)}{M} = 0$. Gang med $M$: $M\Delta z^T + t\Delta z^I - tc_1\Delta z^T = 0$, så</p>
$$\Delta z^T = -\frac{t\Delta z^I}{M - c_1t} > 0,\qquad \Delta Y = \frac{\Delta z^I}{M - c_1t} = \frac{\Delta z^I}{1 - c_1 - b_1 + a} .$$
<p>Nevneren er mindre enn $M$, så fallet blir <b>større</b>. Skattene settes <em>opp</em> i en lavkonjunktur, og den automatiske stabilisatoren slås av.</p>
<p><b>Tall:</b> $M - c_1t = 0{,}5 - 0{,}2 = 0{,}3$. Med $\Delta z^I = -10$: $\Delta Y = -33{,}3$ mot $-20$ uten budsjettmål. $\Delta z^T = 2{,}5/0{,}3 \approx 8{,}33$. Kontroll: $\Delta T = 8{,}33 + 0{,}25\cdot(-33{,}3) = 0$ ✓.</p>
<div data-ov="m5-10a"></div>`,
checks: [
{ id: 'm5-10a', lv: 3, q: R`Samme tall, men $\Delta z^I = -6$. Myndighetene holder budsjettet i balanse. Finn $\Delta Y$ og $\Delta z^T$.`, fields: [{ label: 'ΔY', ans: -20, tol: 0.05 }, { label: 'Δz^T', ans: 5, tol: 0.05 }], why: R`$\Delta Y = -6/0{,}3 = -20$. $\Delta z^T = -0{,}25\cdot(-6)/0{,}3 = 5$. Kontroll: $\Delta T = 5 + 0{,}25\cdot(-20) = 0$ ✓. Uten budsjettmål ville $\Delta Y = -12$.` }
] },

{ title: 'Slik skriver du Keynes-oppgaven på eksamen', html: R`
<ol><li><b>Klassifiser:</b> endogene, eksogene, parametere. Tell ligninger.</li>
<li><b>Løs</b> for $Y$ med innsetting, steg for steg, og skriv hva $M$ (eller $m$) betyr.</li>
<li><b>Tilvekstform</b> for den variabelen som endres, og for $C$, $I$, $T$, $Q$, $B$ og $X - Q$ hvis det spørres.</li>
<li><b>Fortegn med begrunnelse:</b> «siden $0 < c_1 < 1$ og $M > 0$ …».</li>
<li><b>Mekanismen i ord:</b> sjokk → produksjon og inntekt → konsum og investeringer → ny runde (multiplikatoren), dempet av skatt og import.</li></ol>
<p><b>Typiske trekk:</b> å glemme at $T$ er endogen når $t > 0$, å forveksle skift og vridning i Keynes-krysset, og å påstå at sparingen øker i spareparadokset.</p>
<div data-ov="m5-11a"></div>`,
checks: [
{ id: 'm5-11a', q: R`I modellen med $T = z^T + tY$ øker $G$. Hva skjer med budsjettbalansen $B = T - G$?`, opts: [R`Den svekkes med $\Delta G$`, R`Den svekkes, men mindre enn $\Delta G$, fordi skatteinngangen øker når $Y$ øker`, R`Den er uendret`, R`Den styrkes`], a: 1, why: R`$\Delta B = t\Delta Y - \Delta G = \Delta G(t/M - 1)$. Siden $t < M$ med vanlige tall, svekkes budsjettet, men mindre enn $\Delta G$. Med tallene: $\Delta B = \Delta G(0{,}5 - 1) = -0{,}5\Delta G$.` }
] }
]
};
})();
