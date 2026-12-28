// Grundig gjennomgang M6 – arbeidsmarkedet og likevektsledighet. Følger F6 (V26).
(function () {
const R = String.raw; window.DEEP = window.DEEP || {};
DEEP.M6 = {
intro: R`Hvor lav kan ledigheten bli uten at lønns- og prisveksten tar av? Svaret i kurset er likevektsledigheten, bestemt av samspillet mellom lønnsdannelsen (lønnskurven) og prisdannelsen (priskurven). Vi starter med begrepene og målingen, går gjennom de to kurvene med alle mellomregninger og ser til slutt på skift og politikk. Gjennomgående talleksempel: lønnsfunksjonen $\mathcal W(u, z^W) = 1 - 0{,}05u + z^W$ ($u$ i prosent), påslag $\mu = 0{,}25$ og produktivitet $A = 500$.`,
sections: [
{ title: 'Arbeidsstyrken og ledighetsraten', html: R`
<p>Befolkningen i yrkesaktiv alder deles i <b>arbeidsstyrken</b> og <b>utenfor arbeidsstyrken</b>. Arbeidsstyrken består av sysselsatte $N$ og arbeidsledige $U$:</p>
$$L = N + U,\qquad u = \frac{U}{L} = \frac{U}{N + U} .$$
<p><b>Ledig er ikke det samme som uten jobb.</b> SSB (AKU) regner som ledig den som er uten inntektsgivende arbeid, har søkt arbeid de siste fire ukene og kunne begynt innen om lag to uker. En student som ikke søker jobb, er utenfor arbeidsstyrken. NAVs registrerte ledighet teller bare dem som er registrert som arbeidssøkere, og er derfor normalt lavere enn AKU-ledigheten.</p>
<p><b>Talleksempel.</b> 2 800 000 sysselsatte og 112 000 ledige: $L = 2\,912\,000$ og $u = 112/2912 \approx 3{,}85$ %.</p>
<p><b>Fallgruve:</b> ledighetsraten kan falle uten at noen får jobb, hvis ledige gir opp å søke og går ut av arbeidsstyrken. Derfor ser man også på sysselsettingsraten $N/\text{befolkning}$.</p>
<div data-ov="m6-1a"></div><div data-ov="m6-1b"></div>`,
checks: [
{ id: 'm6-1a', q: R`Det er 2 700 000 sysselsatte og 100 000 ledige. Så gir 10 000 av de ledige opp å søke jobb. Finn ledighetsraten før og etter.`, fields: [{ label: 'u før (%)', ans: 3.571, tol: 0.01 }, { label: 'u etter (%)', ans: 3.225, tol: 0.01 }], why: R`Før: $100/2800 \approx 3{,}57$ %. Etter: $90/2790 \approx 3{,}23$ %. Ledigheten falt uten at én eneste fikk jobb, fordi arbeidsstyrken krympet.` },
{ id: 'm6-1b', q: R`Hvem regnes som arbeidsledig i AKU?`, opts: [R`Alle som ikke har jobb`, R`Den som er uten arbeid, har søkt de siste fire ukene og kan begynne innen om lag to uker`, R`Bare den som er registrert hos NAV`, R`Den som jobber deltid og ønsker mer`], a: 1, why: R`AKU bygger på en spørreundersøkelse og den internasjonale definisjonen. Undersysselsatte deltidsarbeidende regnes som sysselsatte.` }
] },
{ title: 'Friksjons-, struktur- og konjunkturledighet', html: R`
<p>Faktisk ledighet = likevektsledighet + konjunkturledighet.</p>
<ul><li><b>Friksjonsledighet:</b> det tar tid å finne en passende jobb, flytte, eller begynne etter en oppsigelse. Noe slik ledighet er sunt; den gir bedre treff mellom folk og jobber.</li>
<li><b>Strukturledighet:</b> større og mer varige misforhold mellom kompetansen folk har og den bedriftene trenger. F6-eksempler: oljeprisfallet i 2014 (spesialisert oljekompetanse) og maskinskriverne da PC-en kom.</li>
<li><b>Konjunkturledighet:</b> ledighet over eller under likevektsnivået fordi etterspørselen svinger. Det er denne penge- og finanspolitikken kan påvirke.</li></ul>
<p>Friksjons- og strukturledighet utgjør tradisjonelt likevektsledigheten. Politikk mot strukturledighet er tilbudssidepolitikk: omskolering, arbeidsmarkedstiltak, mobilitet.</p>
<div data-ov="m6-2a"></div>`,
checks: [
{ id: 'm6-2a', q: R`En sveiser i Rogaland mister jobben etter oljeprisfallet. Ledige stillinger i regionen krever helsefagkompetanse. Hvilken type ledighet er dette først og fremst?`, opts: [R`Friksjonsledighet`, R`Strukturledighet`, R`Konjunkturledighet`, R`Skjult ledighet`], a: 1, why: R`Det er et varig misforhold mellom kompetansen og jobbene som finnes. Økt etterspørsel alene løser det ikke; omskolering eller flytting trengs.` }
] },
{ title: 'Lønnskurven: lønnsdannelse ved forhandlinger', html: R`
<p>Kurset antar at lønna bestemmes i forhandlinger (rimelig for Norge), at alle får samme lønn, og at produksjonen er $Y = AN$. Lønnsdannelsen beskrives ved</p>
$$W = P^eA^e\,\mathcal W(u, z^W),\qquad \mathcal W_u < 0,\quad \mathcal W_{z} > 0 .$$
<p>Arbeidstakerne bryr seg om reallønnen. Deler vi på $P^e$, får vi <b>lønnskurven</b>:</p>
$$\frac{W}{P^e} = A^e\,\mathcal W(u, z^W) .$$
<ul><li>Høyere ledighet $u$ svekker forhandlingsmakten: lønnskurven heller <b>nedover</b> i $(u, W/P)$-diagrammet.</li>
<li>Lønnspressvariabelen $z^W$ samler alt annet som styrker arbeidstakerne for gitt ledighet: sjenerøse trygder, sterke fagforeninger, streikemulighet, mistilpasning. Koordinert lønnsdannelse kan dempe $z^W$.</li></ul>
<p><b>Talleksempel</b> med $A^e = 500$ og $z^W = 0$: ved $u = 4$ er $\mathcal W = 1 - 0{,}2 = 0{,}8$, så $W/P^e = 400$. Ved $u = 2$: $\mathcal W = 0{,}9$ og kravet er $450$.</p>
<div data-ov="m6-3a"></div><div data-ov="m6-3b"></div>`,
checks: [
{ id: 'm6-3a', q: R`Med eksemplets lønnsfunksjon, $A^e = 500$ og $z^W = 0$: hvilken reallønn krever arbeidstakerne når $u = 6$?`, fields: [{ label: 'W/Pᵉ', ans: 350, tol: 0.5 }], why: R`$\mathcal W = 1 - 0{,}05\cdot 6 = 0{,}7$, så $W/P^e = 500\cdot 0{,}7 = 350$. Høy ledighet gir lavere lønnskrav.` },
{ id: 'm6-3b', q: R`Dagpengene blir mer sjenerøse. Hva skjer med lønnskurven?`, opts: [R`Den skifter ned fordi ledigheten øker`, R`Den skifter opp fordi $z^W$ øker: arbeidstakerne krever mer for gitt ledighet`, R`Bevegelse langs kurven`, R`Ingen endring`], a: 1, why: R`Bedre dagpenger gjør det mindre ille å være ledig og øker reservasjonslønnen. Det styrker forhandlingsposisjonen for gitt $u$, altså høyere $z^W$.` }
] },
{ title: 'Priskurven: prisdannelse med påslag', html: R`
<p>Bedriftene har monopolistisk konkurranse og setter pris med et påslag $\mu$ på marginalkostnaden $W/MPN$. Med $Y = AN$ er $MPN = A$, så</p>
$$P = (1 + \mu)\frac{W}{A} .$$
<p><b>Mellomregning</b> (F6, ekstraplansje): del på $P$: $1 = (1+\mu)\dfrac{W}{PA}$. Gang med $A$: $A = (1+\mu)\dfrac{W}{P}$. Del på $1+\mu$:</p>
$$\boxed{\,\frac{W}{P} = \frac{A}{1 + \mu}\,}\qquad\text{(priskurven)}$$
<p>Reallønnen bedriftene «tillater» avhenger ikke av ledigheten: priskurven er <b>vannrett</b>. Den skifter <em>opp</em> når produktiviteten $A$ øker og <em>ned</em> når påslaget $\mu$ øker.</p>
<p><b>Tall:</b> $A = 500$, $\mu = 0{,}25$: $W/P = 500/1{,}25 = 400$.</p>
<p><b>Hvorfor bestemmer priskurven reallønnen?</b> Hvis forhandlingene gir høyere $W$, setter bedriftene opp $P$ like mye, og $W/P$ blir uendret.</p>
<div data-ov="m6-4a"></div>`,
checks: [
{ id: 'm6-4a', q: R`$A = 600$ og $\mu = 0{,}2$. Finn reallønnen fra priskurven. Hva blir den hvis påslaget øker til $0{,}5$?`, fields: [{ label: 'W/P (μ = 0,2)', ans: 500, tol: 0.5 }, { label: 'W/P (μ = 0,5)', ans: 400, tol: 0.5 }], why: R`$600/1{,}2 = 500$ og $600/1{,}5 = 400$. Høyere påslag betyr at en større del av produksjonsverdien går til bedriftene, og reallønnen faller.` }
] },
{ title: 'Likevektsledigheten', html: R`
<p>I likevekt er det ingen sjokk, og forventningene slår til: $P^e = P$ og $A^e = A$. Da er lønnskurven $W/P = A\,\mathcal W(u, z^W)$. Likevekt krever at lønnskravet er forenlig med prisdannelsen:</p>
$$\frac{A}{1+\mu} = A\,\mathcal W(u^n, z^W)\quad\Longrightarrow\quad \boxed{\,\frac{1}{1+\mu} = \mathcal W(u^n, z^W)\,}$$
<p>$A$ forkortes bort. Likevektsledigheten avhenger altså bare av <b>påslaget</b> $\mu$ og <b>lønnspresset</b> $z^W$.</p>
<p><b>Talleksempel.</b> $\dfrac{1}{1{,}25} = 0{,}8 = 1 - 0{,}05u^n + 0 \Rightarrow 0{,}05u^n = 0{,}2 \Rightarrow u^n = 4$ %. Reallønnen er $400$.</p>
<p><b>Tolkning.</b> Er $u < u^n$, krever arbeidstakerne mer enn bedriftene vil gi, lønningene stiger, bedriftene øker prisene, og vi får lønns- og prisvekst (M7). Er $u > u^n$, er det motsatt. Likevektsledigheten er den ledigheten som er forenlig med stabil lønns- og prisvekst.</p>
<div data-ov="m6-5a"></div><div data-ov="m6-5b"></div>`,
checks: [
{ id: 'm6-5a', lv: 3, q: R`Lønnsfunksjonen er $\mathcal W = 1{,}1 - 0{,}06u + z^W$ med $z^W = 0$, og $\mu = 0{,}25$. Finn likevektsledigheten.`, fields: [{ label: 'uⁿ (%)', ans: 5, tol: 0.01 }], why: R`$1/1{,}25 = 0{,}8$. $1{,}1 - 0{,}06u^n = 0{,}8 \Rightarrow u^n = 0{,}3/0{,}06 = 5$ %.` },
{ id: 'm6-5b', q: R`Hvorfor er likevektsledigheten ikke null?`, opts: [R`Fordi staten alltid vil ha noen ledige`, R`Fordi lønnskravet ved svært lav ledighet er høyere enn den reallønnen prisdannelsen tillater, så lønns- og prisveksten ville øke`, R`Fordi det alltid finnes for få bedrifter`, R`Fordi produktiviteten er for lav`], a: 1, why: R`Ved $u$ under $u^n$ er $\mathcal W(u) > 1/(1+\mu)$. Konflikten mellom lønnskrav og prisdannelse gir stigende lønns- og prisvekst. I tillegg finnes alltid noe friksjonsledighet.` }
] },
{ title: 'Skift: lønnspress, påslag og produktivitet', html: R`
<p>F6 analyserer tre skift. Bruk likevektsbetingelsen $1/(1+\mu) = \mathcal W(u^n, z^W)$:</p>
<p><b>Økt lønnspress, $\Delta z^W > 0$.</b> Lønnskurven skifter opp. For at likheten skal holde, må $\mathcal W$ trekkes ned igjen, og det skjer bare med høyere $u^n$. Med $z^W = 0{,}05$: $1{,}05 - 0{,}05u^n = 0{,}8 \Rightarrow u^n = 5$. Reallønnen er uendret ($400$), fordi den bestemmes av priskurven.</p>
<p><b>Økt påslag, $\Delta\mu > 0$.</b> Priskurven skifter ned. Med $\mu = 1/3$: $1/(1+\mu) = 0{,}75$, så $1 - 0{,}05u^n = 0{,}75 \Rightarrow u^n = 5$. Reallønnen faller til $500/1{,}333 = 375$. Mer konkurranse i produktmarkedene virker motsatt.</p>
<p><b>Økt produktivitet, $\Delta A > 0$.</b> Begge kurvene skifter opp med samme faktor. $A$ står ikke i likevektsbetingelsen, så $u^n$ er uendret, mens reallønnen stiger proporsjonalt. Over tid følger reallønnen produktiviteten.</p>
<div data-ov="m6-6a"></div><div data-ov="m6-6b"></div>`,
checks: [
{ id: 'm6-6a', lv: 3, q: R`Med eksemplet ($\mathcal W = 1 - 0{,}05u + z^W$, $\mu = 0{,}25$, $A = 500$) øker produktiviteten til $A = 550$ samtidig som $z^W$ øker til $0{,}02$. Finn ny $u^n$ og ny reallønn.`, fields: [{ label: 'uⁿ (%)', ans: 4.4, tol: 0.01 }, { label: 'W/P', ans: 440, tol: 0.5 }], why: R`$1{,}02 - 0{,}05u^n = 0{,}8 \Rightarrow u^n = 0{,}22/0{,}05 = 4{,}4$ %. Reallønnen er $550/1{,}25 = 440$. Produktiviteten påvirker bare reallønnen, lønnspresset bare ledigheten.` },
{ id: 'm6-6b', q: R`Hvorfor gir høyere produktivitet ikke lavere likevektsledighet i modellen?`, opts: [R`Fordi bedriftene ikke merker produktiviteten`, R`Fordi både lønnskravet og reallønnen bedriftene tillater øker like mye, slik at $A$ forsvinner fra likevektsbetingelsen`, R`Fordi produktiviteten bare påvirker eksporten`, R`Fordi fagforeningene krever hele gevinsten og litt til`], a: 1, why: R`Lønnskurven er $A\mathcal W(u, z^W)$ og priskurven $A/(1+\mu)$. Begge skaleres med $A$. Merk at hvis forventet produktivitet $A^e$ avviker fra faktisk $A$, får vi midlertidige effekter (M7: $z^\pi$).` }
] },
{ title: 'Politikk mot ledighet og virkeligheten', html: R`
<p><b>Etterspørselspolitikk</b> (rente, budsjett) påvirker konjunkturledigheten. Den kan ikke varig holde $u$ under $u^n$ uten stigende inflasjon (M7).</p>
<p><b>Tilbudssidepolitikk</b> påvirker $u^n$: mindre mistilpasning (utdanning, omskolering, aktiv arbeidsmarkedspolitikk), lavere påslag (mer konkurranse), og et lønnsforhandlingssystem som tar hensyn til konkurranseevnen. I Norge er <b>frontfagsmodellen</b> sentral: konkurranseutsatt industri forhandler først og setter en ramme for de andre. Det demper lønnspresset og bidrar til lav $u^n$.</p>
<p><b>Avveininger.</b> Dagpenger øker $z^W$ og dermed $u^n$, men gir trygghet og bedre jobbmatch. Permitteringsordninger demper ledigheten på kort sikt, men kan hindre omstilling hvis de varer lenge.</p>
<p><b>Hysterese.</b> Langvarig ledighet kan svekke kompetansen og gjøre de langtidsledige mindre relevante i lønnsdannelsen (insider–outsider). Da øker $u^n$ selv.</p>
<div data-ov="m6-7a"></div>`,
checks: [
{ id: 'm6-7a', q: R`Hvilket tiltak påvirker først og fremst likevektsledigheten, ikke konjunkturledigheten?`, opts: [R`Norges Bank setter ned renta`, R`Staten øker offentlige investeringer midlertidig`, R`Kvalifiseringsprogram som gir langtidsledige kompetansen bedriftene etterspør`, R`Midlertidig skattelette`], a: 2, why: R`Bedre kompetansematch reduserer strukturledigheten og dermed $u^n$. De andre tiltakene virker på etterspørselen og påvirker konjunkturledigheten.` }
] },
{ title: 'Slik svarer du på eksamen', html: R`
<ol><li><b>Definer</b> likevektsledighet presist: ledigheten når økonomien ikke er utsatt for sjokk og forventningene slår til, bestemt av lønns- og prisdannelsen, og forenlig med stabil prisvekst.</li>
<li><b>Tegn</b> $(u, W/P)$-diagrammet: fallende lønnskurve, vannrett priskurve, $u^n$ i skjæringspunktet. Navngi akser og kurver.</li>
<li><b>Analyser skiftet</b> med likevektsbetingelsen $1/(1+\mu) = \mathcal W(u^n, z^W)$ og si hva som skjer med både $u^n$ og reallønnen.</li>
<li><b>Mekanismen i ord</b>, for eksempel for økt lønnspress: høyere lønnskrav for gitt ledighet → høyere kostnader → bedriftene øker prisene → reallønnen er uendret, men lønns- og prisveksten øker til ledigheten har steget til ny $u^n$.</li></ol>
<div data-ov="m6-8a"></div>`,
checks: [
{ id: 'm6-8a', q: R`Økt konkurranse i produktmarkedene. Hva er det fullstendige svaret?`, opts: [R`$u^n$ øker og reallønnen faller`, R`Påslaget faller, priskurven skifter opp, $u^n$ faller og reallønnen øker`, R`Lønnskurven skifter ned, $u^n$ faller, reallønnen er uendret`, R`Ingen effekt, fordi $A$ er uendret`], a: 1, why: R`Lavere $\mu$ gir høyere $A/(1+\mu)$: priskurven skifter opp. Skjæringen med den fallende lønnskurven flytter seg mot venstre (lavere $u^n$) og opp (høyere reallønn).` }
] }
]
};
})();
