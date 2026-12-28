// Grundig gjennomgang M7 – Phillips-kurven. Følger notasjonen i F7 (V26).
(function () {
const R = String.raw; window.DEEP = window.DEEP || {};
DEEP.M7 = {
intro: R`Phillips-kurven forklarer hvorfor lav ledighet gir høy inflasjon, og hvorfor dette ikke kan utnyttes på lang sikt. Vi utleder den fra lønns- og prisdannelsen i M6, ser på statiske og adaptive forventninger, og skriver den til slutt om med BNP-gap slik at den passer inn i IS–RR–PK. Alle tall er i prosent eller prosentpoeng.`,
sections: [
{ title: 'Lønnsveksten og ledighetsgapet', html: R`
<p>Fra M6: lønnskurven $W = P^eA^e\,\mathcal{W}(u, z^w)$ sier at arbeidstakerne krever en lønn som avhenger av forventet prisnivå, forventet produktivitet og ledigheten. Lav ledighet gir sterkere forhandlingsmakt.</p>
<p>Skrevet som vekstrater (med $z^w$ konstant):</p>
$$\frac{\Delta W}{W} = \frac{\Delta P^e}{P} + \frac{\Delta A^e}{A} - b\,(u - u^n) .$$
<p>Lønnsveksten er forventet prisvekst pluss forventet produktivitetsvekst, justert for <b>ledighetsgapet</b> $u - u^n$. Er ledigheten under likevektsnivået ($u < u^n$), blir lønnsveksten høyere enn det som «trengs». Parameteren $b > 0$ måler hvor sterkt.</p>
<p><b>Talleksempel.</b> Forventet prisvekst 2, forventet produktivitetsvekst 1,5, $b = 0{,}5$, $u^n = 4$. Med $u = 3$: $\Delta W/W = 2 + 1{,}5 - 0{,}5\cdot(3 - 4) = 4$ %.</p>
<div data-ov="m7-1a"></div>`,
checks: [
{ id: 'm7-1a', q: R`Samme tall, men ledigheten er $u = 5{,}5$ %. Finn lønnsveksten.`, fields: [{ label: 'ΔW/W (%)', ans: 2.75, tol: 0.01 }], why: R`$2 + 1{,}5 - 0{,}5\cdot(5{,}5 - 4) = 3{,}5 - 0{,}75 = 2{,}75$ %. Høy ledighet svekker arbeidstakernes forhandlingsmakt, og lønnsveksten blir lavere.` }
] },

{ title: 'Priskurven og utledningen av Phillips-kurven', html: R`
<p>Bedriftene setter pris med påslag på enhetskostnaden: $P = (1 + \mu)W/A$. Med konstant $\mu$ er prisveksten</p>
$$\frac{\Delta P}{P} = \frac{\Delta W}{W} - \frac{\Delta A}{A} .$$
<p><b>Mellomregning.</b> Sett lønnsveksten inn:</p>
$$\frac{\Delta P}{P} = \frac{\Delta P^e}{P} - b(u - u^n) + \Big(\frac{\Delta A^e}{A} - \frac{\Delta A}{A}\Big) .$$
<p>Med $\pi = \Delta P/P$, $\pi^e = \Delta P^e/P$ og $z^\pi$ for parentesen pluss andre prissjokk får vi <b>Phillips-kurven</b>:</p>
$$\boxed{\,\pi = \pi^e - b(u - u^n) + z^\pi\,}$$
<p><b>Hva er $z^\pi$?</b> Hvis produktiviteten vokser <em>mindre</em> enn forventet, er lønningene satt for høyt i forhold til produktiviteten, og bedriftene øker prisene mer. Da er $z^\pi > 0$. Også energipriser og andre kostnadssjokk ligger i $z^\pi$.</p>
<div data-ov="m7-2a"></div>
<div data-ov="m7-2b"></div>`,
checks: [
{ id: 'm7-2a', q: R`Forventet produktivitetsvekst er 2 %, men faktisk vekst ble 1 %. Ingen andre sjokk. $\pi^e = 2$ og $u = u^n$. Finn $z^\pi$ og inflasjonen.`, fields: [{ label: 'z^π', ans: 1, tol: 0.01 }, { label: 'π (%)', ans: 3, tol: 0.01 }], why: R`$z^\pi = 2 - 1 = 1$. $\pi = 2 - 0 + 1 = 3$ %. Lønningene ble satt for en produktivitetsvekst som ikke kom, og enhetskostnadene steg mer enn ventet.` },
{ id: 'm7-2b', q: R`Hvorfor står $\pi^e$ med koeffisient 1 i Phillips-kurven?`, opts: [R`Fordi sentralbanken bestemmer forventningene`, R`Fordi arbeidstakerne bryr seg om reallønn og krever full kompensasjon for forventet prisvekst`, R`Fordi bedriftene alltid setter prisene lik forventningene`, R`Det er en tilfeldig normalisering`], a: 1, why: R`Lønnskravet er formulert i reallønn: høyere forventet prisvekst gir krone for krone høyere lønnskrav, og bedriftene velter det over i prisene. Det er dette som gjør kurven loddrett på lang sikt.` }
] },

{ title: 'Kurven grafisk: bevegelse og skift', html: R`
<p>I et diagram med $u$ på førsteaksen og $\pi$ på andreaksen er PK en fallende linje med helning $-b$. Den går gjennom punktet $(u^n,\ \pi^e + z^\pi)$.</p>
<ul><li>Endret ledighet, for eksempel fordi etterspørselen øker, gir <b>bevegelse langs</b> kurven.</li>
<li>Endret $\pi^e$ eller $z^\pi$ <b>skifter</b> kurven opp eller ned.</li>
<li>Endret $u^n$ (for eksempel økt lønnspress $z^w$) skifter kurven <b>mot høyre</b>: samme inflasjon krever nå høyere ledighet.</li></ul>
<p><b>Mekanismen ved et positivt etterspørselssjokk</b> (F7): bedriftene ansetter flere, $u$ faller under $u^n$, arbeidstakerne får mer forhandlingsmakt og $W$ stiger mye, bedriftene øker $P$. Fordi prisene er noe rigide, øker reallønnen likevel litt.</p>
<div data-ov="m7-3a"></div>`,
checks: [
{ id: 'm7-3a', q: R`Fagforeningene får sterkere forhandlingsmakt ($z^w$ øker). Hva skjer med PK i $(u, \pi)$-diagrammet?`, opts: [R`Bevegelse langs kurven`, R`Kurven skifter mot høyre fordi likevektsledigheten øker`, R`Kurven blir brattere`, R`Ingen endring, fordi $z^w$ ikke står i PK`], a: 1, why: R`Økt lønnspress flytter lønnskurven og gir høyere $u^n$ (M6). I PK betyr det at $u - u^n$ blir mindre for gitt $u$: kurven skifter mot høyre. Det er F15-eksemplet om økt lønnspress.` }
] },

{ title: 'Statiske forventninger: en varig avveining?', html: R`
<p>Med <b>statiske</b> forventninger er $\pi^e = \bar\pi$ konstant, uansett hva som skjer:</p>
$$\pi_t = \bar\pi - b(u_t - u^n) + z^\pi_t .$$
<p>Da kan myndighetene velge et punkt på kurven og bli der. Med $\bar\pi = 2$, $b = 0{,}5$ og $u^n = 4$ gir $u = 3$ en inflasjon på $2{,}5$ % – i år, neste år og alle år framover.</p>
<p>Dette var tolkningen på 1960-tallet (Samuelson og Solow): en meny med lav ledighet og høy inflasjon, eller omvendt. Friedman innvendte at arbeidstakerne vil oppdage at inflasjonen er høyere enn ventet og kreve kompensasjon. Forventningene kan ikke være statiske hvis inflasjonen hele tiden avviker fra dem.</p>
<div data-ov="m7-4a"></div>`,
checks: [
{ id: 'm7-4a', q: R`$\bar\pi = 2$, $b = 0{,}5$, $u^n = 4$. Myndighetene vil ha inflasjon 3 %. Hvilken ledighet må de holde med statiske forventninger?`, fields: [{ label: 'u (%)', ans: 2, tol: 0.01 }], why: R`$3 = 2 - 0{,}5(u - 4) \Rightarrow u - 4 = -2 \Rightarrow u = 2$ %. Med statiske forventninger kan denne kombinasjonen holdes for alltid.` }
] },

{ title: 'Adaptive forventninger og den loddrette kurven', html: R`
<p>Med <b>adaptive</b> forventninger venter folk at inflasjonen blir som i fjor: $\pi^e_t = \pi_{t-1}$. Da er</p>
$$\pi_t = \pi_{t-1} - b(u_t - u^n) + z^\pi_t \quad\Longleftrightarrow\quad \Delta\pi_t = -b(u_t - u^n) + z^\pi_t .$$
<p>Ledighetsgapet bestemmer nå <b>endringen</b> i inflasjonen, ikke nivået.</p>
<p><b>Talleksempel.</b> Start med $\pi_0 = 2$, $b = 0{,}5$, $u^n = 4$, og hold $u = 3$ hvert år: $\Delta\pi = 0{,}5$ per år, så $\pi_1 = 2{,}5$, $\pi_2 = 3$, $\pi_3 = 3{,}5$, … PK skifter opp hvert år fordi forventningene tar igjen faktisk inflasjon. Dette er <b>lønns- og prisspiralen</b>.</p>
<p><b>Lang sikt.</b> Inflasjonen er stabil bare når $\Delta\pi = 0$, altså når $u = u^n$ (uten sjokk). Den langsiktige Phillips-kurven er derfor <b>loddrett</b> ved $u^n$. Politikken kan flytte ledigheten midlertidig, men ikke varig. Derfor beskrives likevektsledigheten også som den ledigheten som er forenelig med stabil inflasjon.</p>
<div data-ov="m7-5a"></div>
<div data-ov="m7-5b"></div>`,
checks: [
{ id: 'm7-5a', lv: 3, q: R`Adaptive forventninger, $\pi_0 = 2$, $b = 0{,}5$, $u^n = 4$. Ledigheten holdes på 2 % i fire år. Finn inflasjonen i år 4.`, fields: [{ label: 'π₄ (%)', ans: 6, tol: 0.01 }], why: R`$\Delta\pi = -0{,}5\cdot(2 - 4) = 1$ prosentpoeng per år. Etter fire år: $2 + 4 = 6$ %.` },
{ id: 'm7-5b', q: R`Hva er hovedforskjellen på statiske og adaptive forventninger for politikken?`, opts: [R`Med adaptive forventninger finnes ingen avveining, heller ikke på kort sikt`, R`Med adaptive forventninger finnes avveiningen bare på kort sikt; på lang sikt er ledigheten gitt av $u^n$`, R`Med statiske forventninger er kurven loddrett`, R`Det er ingen forskjell på lang sikt`], a: 1, why: R`Med adaptive forventninger kan ledigheten holdes under $u^n$ en stund, men da stiger inflasjonen år for år. Etter hvert må politikken strammes inn, og ledigheten går tilbake mot $u^n$.` }
] },

{ title: 'Å få inflasjonen ned igjen: offerforholdet', html: R`
<p>Anta at inflasjonen har kommet opp i 6 %, og at målet er 2 %. Med adaptive forventninger må $\Delta\pi$ summere seg til $-4$:</p>
$$\sum_t \Delta\pi_t = -b\sum_t (u_t - u^n) = -4 \quad\Longrightarrow\quad \sum_t (u_t - u^n) = \frac{4}{b} .$$
<p>Med $b = 0{,}5$ trengs 8 <b>prosentpoeng-år</b> med ledighet over likevektsnivået: for eksempel 2 prosentpoeng i fire år, eller 4 prosentpoeng i to år. Den samlede kostnaden er den samme; politikken velger bare fordelingen over tid.</p>
<p><b>Troverdighet.</b> Hvis forventningene er <b>forankret</b> i inflasjonsmålet og faller av seg selv, skifter PK ned uten at ledigheten må opp like mye. Det er et hovedargument for et troverdig inflasjonsmål.</p>
<div data-ov="m7-6a"></div>`,
checks: [
{ id: 'm7-6a', lv: 3, q: R`$b = 0{,}4$. Inflasjonen skal ned fra 5 % til 2 % med adaptive forventninger. Hvor mange prosentpoeng-år med ledighet over $u^n$ trengs? Og hvor høy må ledigheten være hvert år hvis det skal skje på tre år og $u^n = 4$?`, fields: [{ label: 'Prosentpoeng-år', ans: 7.5, tol: 0.01 }, { label: 'u hvert år (%)', ans: 6.5, tol: 0.01 }], why: R`$\sum(u - u^n) = 3/0{,}4 = 7{,}5$. Fordelt på tre år: $2{,}5$ per år, så $u = 4 + 2{,}5 = 6{,}5$ %.` }
] },

{ title: 'Mekanismer tilbake mot likevekt, asymmetri og hysterese', html: R`
<p>Hva trekker ledigheten tilbake mot $u^n$? F7 nevner tre ting:</p>
<ol><li><b>Sjokk er ofte midlertidige</b>, for eksempel boliginvesteringer som svinger med konjunkturene.</li>
<li><b>Tilpasninger i økonomien:</b> lav ledighet gir høyere reallønn, svakere konkurranseevne, lavere eksport og høyere ledighet: $u\downarrow \Rightarrow W/P\uparrow \Rightarrow X\downarrow \Rightarrow Y\downarrow \Rightarrow u\uparrow$.</li>
<li><b>Pengepolitikk:</b> $u\downarrow \Rightarrow W\uparrow \Rightarrow P\uparrow \Rightarrow i\uparrow \Rightarrow Y\downarrow \Rightarrow u\uparrow$. Dette er koblingen til M8.</li></ol>
<p><b>Argumenter for å stabilisere i nedgang.</b> Lønningene er mindre fleksible nedover (<b>asymmetri</b>), så høy ledighet trenger ikke gi lavere lønn, og mekanismene over virker svakt. Langvarig ledighet kan svekke kompetansen og få folk til å forlate arbeidsstyrken (<b>hysterese</b>), slik at $u^n$ selv øker.</p>
<p><b>Argumenter for å stabilisere i oppgang:</b> å unngå en brå nedgang senere, og å stoppe inflasjonen før den biter seg fast.</p>
<div data-ov="m7-7a"></div>`,
checks: [
{ id: 'm7-7a', q: R`Hva er hysterese?`, opts: [R`At inflasjonen reagerer tregt på renta`, R`At faktisk ledighet påvirker likevektsledigheten, for eksempel fordi langtidsledige mister kompetanse`, R`At lønningene er mer fleksible nedover enn oppover`, R`At forventningene er forankret`], a: 1, why: R`Med hysterese er $u^n$ ikke uavhengig av historien. En lang lavkonjunktur kan gi varig høyere ledighet, og det styrker argumentet for å motvirke nedganger raskt.` }
] },

{ title: 'Fra ledighetsgap til BNP-gap', html: R`
<p>I Keynes-modellen har vi BNP, ikke ledighet. Koblingen går via produksjonen $Y = AN = A(1 - u)L$: lavere ledighet betyr flere sysselsatte og mer produksjon. Forenklet (Okuns lov):</p>
$$u - u^n = -\gamma\,\frac{Y - Y^n}{Y^n},\qquad \gamma > 0 .$$
<p><b>Mellomregning.</b> Sett inn i PK:</p>
$$\pi = \pi^e - b\Big(-\gamma\,\frac{Y - Y^n}{Y^n}\Big) + z^\pi = \pi^e + \underbrace{b\gamma}_{\beta}\,\frac{Y - Y^n}{Y^n} + z^\pi .$$
<p>Det er PK-kurven i IS–RR–PK, med $\beta = b\gamma > 0$. Positivt BNP-gap betyr ledighet under $u^n$ og høyere inflasjon. (Holden kap. 8 viser utregningen i detalj.)</p>
<div data-ov="m7-8a"></div>`,
checks: [
{ id: 'm7-8a', lv: 3, q: R`$b = 0{,}5$, $\gamma = 0{,}4$, $u^n = 4$, $\pi^e = 2$, $z^\pi = 0$. BNP-gapet er 2 %. Finn $\beta$, ledigheten og inflasjonen.`, fields: [{ label: 'β', ans: 0.2, tol: 0.005 }, { label: 'u (%)', ans: 3.2, tol: 0.01 }, { label: 'π (%)', ans: 2.4, tol: 0.01 }], why: R`$\beta = 0{,}5\cdot 0{,}4 = 0{,}2$. $u = 4 - 0{,}4\cdot 2 = 3{,}2$ %. $\pi = 2 + 0{,}2\cdot 2 = 2{,}4$ %. Kontroll med ledighetsformen: $2 - 0{,}5(3{,}2 - 4) = 2{,}4$ ✓.` }
] },

{ title: 'PK på eksamen: skift og intuisjon', html: R`
<p>I $(Y, \pi)$-diagrammet stiger PK med helning $\beta/Y^n$ og går gjennom $(Y^n,\ \pi^e + z^\pi)$.</p>
<p><b>Fall i forventet inflasjon</b>, $\Delta\pi^e < 0$: PK skifter ned. Lavere forventet prisvekst gir lavere lønnskrav og lavere prisvekst. Med $Y = Y^n$ faller $\pi$ like mye som $\pi^e$.</p>
<p><b>Fall i energiprisene</b>, $\Delta z^\pi < 0$: PK skifter ned. Hva som skjer med $\pi$ og $Y$, avhenger av resten av modellen: uten reaksjon i etterspørselen faller bare inflasjonen; hvis sentralbanken setter ned renta (M8), kan vi i stedet få høyere produksjon og mindre fall i inflasjonen.</p>
<p><b>Intuisjon i ord (V26, H24):</b> inflasjon = forventet inflasjon (lønnskrav som kompensasjon) + $\beta\cdot$gap (forhandlingsmakt i et stramt arbeidsmarked) + kostnadssjokk (energi, produktivitet).</p>
<p><b>«Hva om $\pi^e \to \pi$?» (V24):</b> med adaptive forventninger vil et varig positivt gap skifte PK opp periode for periode, og bare $Y = Y^n$ gir stabil inflasjon.</p>
<div data-ov="m7-9a"></div>
<div data-ov="m7-9b"></div>`,
checks: [
{ id: 'm7-9a', q: R`Økonomien er i $Y = Y^n$ med $\pi = \pi^e = 2$. Forventningene faller til 1,5, og BNP er uendret. Hva blir inflasjonen?`, fields: [{ label: 'π (%)', ans: 1.5, tol: 0.01 }], why: R`Med gap lik null og $z^\pi = 0$ er $\pi = \pi^e = 1{,}5$ %. PK har skiftet ned med 0,5.` },
{ id: 'm7-9b', q: R`Med adaptive forventninger holdes BNP-gapet på $+1$ % år etter år, med $\beta = 0{,}3$. Hva skjer?`, opts: [R`Inflasjonen stabiliserer seg 0,3 prosentpoeng over utgangsnivået`, R`Inflasjonen stiger med 0,3 prosentpoeng hvert år`, R`Inflasjonen faller tilbake mot målet`, R`Inflasjonen er uendret fordi forventningene tilpasser seg`], a: 1, why: R`$\pi_t = \pi_{t-1} + 0{,}3\cdot 1$. Hvert år blir fjorårets inflasjon den nye forventningen, og gapet legger på 0,3. Inflasjonen stabiliseres bare om gapet lukkes.` }
] }
]
};
})();
