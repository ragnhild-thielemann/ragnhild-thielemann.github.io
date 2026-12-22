// Utfyllende forklaringer og vanskelighetsnivå for regneoppgavene i js/drill.js.
// Nøkkel = oppgavens tittel. lv: 1 = lett, 2 = middels, 3 = vanskelig.
// exp er HTML med LaTeX (String.raw: én backslash). Unngå dollar-krøllparentes-kombinasjonen.
window.DRILLX = {
"Prosentvis endring": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> den mest brukte formelen i hele faget. Vekst i BNP, inflasjon, lønnsvekst og endring i valutakurs regnes alle slik.</p>
<p><b>Framgangsmåte:</b> ta differansen mellom ny og gammel verdi og del på den <em>gamle</em> verdien: $\%\Delta x = \dfrac{x_1 - x_0}{x_0}\cdot 100$.</p>
<p><b>Vanlig feil:</b> å dele på den nye verdien. En økning fra 100 til 125 er 25 %, men et fall fra 125 til 100 er bare 20 %, fordi utgangspunktet er større.</p>` },
"Prosent og prosentpoeng": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> skillet mellom endring i en <em>rate</em> målt i prosentpoeng og relativ endring målt i prosent. Norges Bank, aviser og eksamensoppgaver bruker begge.</p>
<p><b>Framgangsmåte:</b> prosentpoeng er den enkle differansen $r_1 - r_0$. Prosent er den relative endringen $(r_1 - r_0)/r_0 \cdot 100$.</p>
<p><b>Intuisjon:</b> når renta går fra 2 % til 3 %, er økningen 1 prosentpoeng, men renta har økt med 50 %. Lav startverdi gir store prosenttall.</p>
<p><b>Vanlig feil:</b> å skrive «renta økte med 1 %» når det menes ett prosentpoeng. På eksamen bør du alltid bruke «prosentpoeng» om endringer i renter, ledighetsrater og inflasjon.</p>` },
"Løs et ligningssystem": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> innsettingsmetoden, som er selve teknikken bak IS–RR-modellen. Der bestemmes $Y$ og $i$ simultant fordi renta avhenger av $Y$ og $Y$ av renta.</p>
<p><b>Framgangsmåte:</b> 1) Sett uttrykket for $i$ inn i ligningen for $Y$. 2) Samle alle $Y$-ledd på venstre side og faktoriser ut $Y$. 3) Del på faktoren foran $Y$. 4) Sett $Y$ tilbake i ligningen for $i$.</p>
<p><b>Intuisjon:</b> faktoren foran $Y$ blir større når renta reagerer på $Y$ (leddet $c\cdot e$). Det betyr at likevektsnivået blir lavere enn uten renterespons. Dette er den samme dempingen som en renteregel gir.</p>
<p><b>Vanlig feil:</b> å glemme å gange inn minustegnet foran $i$ når parentesen løses opp.</p>` },
"Tilvekstform": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> å skrive en lineær modell på endringsform, som er standard i alle modellanalyser i ECON1310.</p>
<p><b>Framgangsmåte:</b> skriv modellen for to situasjoner og trekk dem fra hverandre. Konstantleddet forsvinner, og hver koeffisient ganges med endringen i sin variabel: $\Delta y = b\,\Delta x + c\,\Delta z$.</p>
<p><b>Intuisjon:</b> koeffisientene er de marginale effektene. Det er derfor vi ofte ikke trenger å kjenne nivået på konstantleddene for å si hvor mye noe endres.</p>
<p><b>Vanlig feil:</b> å ta med konstantleddet i $\Delta y$, eller å miste fortegnet når $\Delta x$ eller $\Delta z$ er negativ.</p>` },
"BNP-gap": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> definisjonen av produksjonsgapet, $\text{gap} = (Y - Y^n)/Y^n\cdot 100$, som brukes i Phillips-kurven og renteregelen.</p>
<p><b>Framgangsmåte:</b> trekk potensielt BNP fra faktisk BNP og del på potensielt BNP.</p>
<p><b>Intuisjon:</b> positivt gap betyr at ressursene brukes mer enn normalt (høykonjunktur), med press i arbeidsmarkedet og tiltakende inflasjon. Negativt gap betyr ledig kapasitet og høy ledighet.</p>
<p><b>Vanlig feil:</b> å dele på faktisk BNP. Potensielt BNP er referansen. Husk også at $Y^n$ ikke kan observeres direkte; det må anslås, og anslagene revideres ofte.</p>` },
"Multiplikatoren som rekke": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> forståelse av hvor multiplikatoren kommer fra. En økning i etterspørselen gir inntekt, som delvis konsumeres, som gir ny inntekt, og så videre.</p>
<p><b>Framgangsmåte:</b> den direkte effekten er 1. Første konsumrunde gir $c_1$, andre $c_1^2$ osv. Summen av den uendelige rekken er $1 + c_1 + c_1^2 + \dots = 1/(1-c_1)$. Andelen etter $n$ runder er delsummen delt på totalen, som er lik $1 - c_1^{n+1}$.</p>
<p><b>Intuisjon:</b> jo høyere $c_1$, desto saktere går tilpasningen og desto større blir den samlede effekten. Lekkasjer (sparing, skatt, import) gjør at rekka konvergerer.</p>
<p><b>Vanlig feil:</b> å glemme den direkte effekten (leddet 1) og starte summen på $c_1$.</p>` },
"Realvekst": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> sammenhengen mellom nominell vekst, prisvekst og realvekst.</p>
<p><b>Framgangsmåte:</b> nominell verdi er pris ganger volum, så $1 + g^{nom} = (1 + \pi)(1 + g^{real})$. Løs for realveksten: $g^{real} = \dfrac{1+g^{nom}}{1+\pi} - 1$. Tilnærmingen $g^{real} \approx g^{nom} - \pi$ er god når tallene er små.</p>
<p><b>Intuisjon:</b> tilnærmingen overvurderer realveksten litt fordi den ignorerer kryssleddet $\pi\cdot g^{real}$. Samme logikk gir Fisher-ligningen for realrente.</p>
<p><b>Vanlig feil:</b> å regne med prosenttall i stedet for desimaltall i den eksakte formelen (skriv 1,05, ikke 1 + 5).</p>` },
"BNP med tre metoder": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> at BNP kan måles fra produksjonssiden, anvendelsessiden og inntektssiden, og at de tre gir samme tall.</p>
<p><b>Framgangsmåte:</b> <em>Produksjon:</em> summer bearbeidingsverdien (produksjon minus produktinnsats) i hver bedrift. <em>Anvendelse:</em> summer sluttleveransene, her husholdningenes kjøp. <em>Inntekt:</em> lønn pluss overskudd (driftsresultat), der overskuddet er det som blir igjen av bearbeidingsverdien etter lønn.</p>
<p><b>Intuisjon:</b> råvarene teller bare én gang. Å summere omsetningen til A og B ville dobbelttelle råvarene. Hver krone av bearbeidingsverdien ender som inntekt hos noen.</p>
<p><b>Vanlig feil:</b> å legge sammen omsetningen i begge bedriftene, eller å glemme at overskuddet regnes per bedrift før det summeres.</p>` },
"Volum, pris og deflator": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> å dele en nominell endring i volum og pris ved hjelp av faste priser.</p>
<p><b>Framgangsmåte:</b> volumveksten finnes fra BNP i faste priser (basisårets priser): $Y^{fast}_1/Y_0 - 1$. BNP-deflatoren er løpende priser delt på faste priser, ganger 100. Fordi basisåret har deflator 100, er prisveksten deflatoren minus 100.</p>
<p><b>Intuisjon:</b> deflatoren dekker alt som produseres i Norge, også eksport og investeringsvarer. KPI dekker husholdningenes konsum, også importvarer. Derfor kan de to prisindeksene vise ulik prisvekst, særlig i år med store endringer i oljeprisen.</p>
<p><b>Vanlig feil:</b> å bruke løpende priser til å beregne volumvekst, slik at prisveksten blandes inn.</p>` },
"Realligningen": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> nasjonalregnskapets grunnidentitet: tilgang = anvendelse, eller $Y + Q = C + I + G + X$.</p>
<p><b>Framgangsmåte:</b> skriv $Y = C + I + G + X - Q$ og løs for den ukjente. Alle størrelsene er i samme periode og samme prisnivå.</p>
<p><b>Intuisjon:</b> import trekkes fra fordi den allerede ligger inne i $C$, $I$, $G$ og $X$ uten å være produsert i Norge. Identiteten gjelder alltid i regnskapet. I modellene blir den til en likevektsbetingelse.</p>
<p><b>Vanlig feil:</b> å legge til importen i stedet for å trekke den fra, eller å glemme lagerendringer der de er oppgitt (de er en del av $I$).</p>` },
"Sparing og driftsbalanse": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> sparingsidentiteten for en åpen økonomi, $S = I + (X - Q)$.</p>
<p><b>Framgangsmåte:</b> samlet sparing er det som ikke brukes til konsum (privat og offentlig): $S = Y - C - G$. Sett inn i realligningen og løs: $X - Q = S - I$.</p>
<p><b>Intuisjon:</b> et land som sparer mer enn det investerer innenlands, må plassere overskuddet i utlandet. Det er derfor Norge har store overskudd på driftsbalansen og bygger opp fordringer gjennom oljefondet.</p>
<p><b>Vanlig feil:</b> å tro at sparing og investering må være like i en åpen økonomi. Det gjelder bare i en lukket økonomi. (Formelt bør renter og stønader fra utlandet også være med i driftsbalansen; i oppgaven er de satt til null.)</p>` },
"Marginalkostnad og pris": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> prisettingen i modellen for bedrifter med markedsmakt: pris = påslag ganger marginalkostnad.</p>
<p><b>Framgangsmåte:</b> én ekstra time koster $W$ og gir $MPL$ ekstra enheter, så kostnaden per ekstra enhet er $MC = W/MPL$. Prisen er $P = (1 + m)\,MC$ med påslaget $m$ som desimaltall.</p>
<p><b>Intuisjon:</b> høyere lønn eller lavere produktivitet øker marginalkostnaden og dermed prisen. Det er kanalen fra arbeidsmarkedet til inflasjonen som ligger bak Phillips-kurven.</p>
<p><b>Vanlig feil:</b> å dele produktiviteten på lønna ($MPL/W$) eller å bruke påslaget som prosenttall i stedet for desimal.</p>` },
"Påslag og elastisitet": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> sammenhengen mellom markedsmakt og påslag. En bedrift som maksimerer profitt, setter $P = \dfrac{\varepsilon}{\varepsilon - 1}MC$, der $\varepsilon$ er priselastisiteten (i absoluttverdi).</p>
<p><b>Framgangsmåte:</b> regn ut faktoren $\varepsilon/(\varepsilon - 1)$. Påslaget i prosent er faktoren minus 1, ganger 100. Gang faktoren med marginalkostnaden for å få prisen.</p>
<p><b>Intuisjon:</b> når kundene er lite prisfølsomme (lav $\varepsilon$), kan bedriften ta et høyt påslag. Mer konkurranse gir høyere elastisitet, lavere påslag og lavere priser. Med fullkommen konkurranse går faktoren mot 1, slik at $P = MC$.</p>
<p><b>Vanlig feil:</b> å bruke negativt fortegn på elastisiteten i formelen. Den skal være et positivt tall større enn 1.</p>` },
"Konsumfunksjonen": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> konsumfunksjonen med både inntekts- og renteeffekt, $C = z^C + c_1(Y - T) - c_2(i - \pi^e)$.</p>
<p><b>Framgangsmåte:</b> beregn disponibel inntekt $Y - T$ og realrenta $i - \pi^e$, og sett inn. Når bare renta endres, er $\Delta C = -c_2\Delta i$ (forutsatt uendret $\pi^e$).</p>
<p><b>Intuisjon:</b> $c_1$ er den marginale konsumtilbøyeligheten: hvor mye av en ekstra krone i disponibel inntekt som konsumeres. Høyere realrente gjør det mer lønnsomt å spare og dyrere å låne, så konsumet faller. Det er renteeffekten som gjør at pengepolitikken virker på etterspørselen.</p>
<p><b>Vanlig feil:</b> å bruke nominell rente i stedet for realrente, eller å glemme at skattene trekkes fra før $c_1$ ganges inn.</p>` },
"Investeringsfunksjonen": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> investeringsfunksjonen $I = z^I + b_1Y - b_2(i - \pi^e)$, på endringsform.</p>
<p><b>Framgangsmåte:</b> $\Delta I = b_1\Delta Y - b_2\Delta i$ når $\pi^e$ og $z^I$ er uendret. Pass på fortegnene: en renteøkning gir et negativt bidrag.</p>
<p><b>Intuisjon:</b> høyere aktivitet gjør at bedriftene trenger mer kapasitet (akseleratorlogikk, $b_1$). Høyere realrente øker kapitalkostnaden og gjør færre prosjekter lønnsomme ($b_2$). $z^I$ fanger opp forventninger og «animal spirits», som kan svinge kraftig.</p>
<p><b>Vanlig feil:</b> å glemme at endringen i $Y$ og endringen i renta kan trekke i hver sin retning, og at nettoeffekten avhenger av størrelsen på begge.</p>` },
"Enkel Keynes-modell": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> multiplikatorene for offentlig bruk og skatt i den enkleste Keynes-modellen.</p>
<p><b>Framgangsmåte:</b> fra $Y = z^C + c_1(Y - T) + I + G$ får vi $\Delta Y = \dfrac{1}{1-c_1}\Delta G$ og $\Delta Y = \dfrac{-c_1}{1-c_1}\Delta T$.</p>
<p><b>Intuisjon:</b> en økning i $G$ er etterspørsel direkte. En skattelette øker først disponibel inntekt, og bare andelen $c_1$ blir etterspørsel; resten spares. Derfor er skattemultiplikatoren mindre i absoluttverdi enn utgiftsmultiplikatoren. Forskjellen gir den balanserte budsjettmultiplikatoren lik 1.</p>
<p><b>Vanlig feil:</b> å glemme minustegnet for skatt (høyere skatt gir lavere $Y$).</p>` },
"Multiplikatoren i åpen økonomi": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> hvordan skatter, investeringer og import påvirker multiplikatoren i modell 3.</p>
<p><b>Framgangsmåte:</b> med $T = z^T + tY$, $I = z^I + b_1Y$ og $Q = aY$ samles alle $Y$-ledd: $Y\big(1 - c_1(1-t) - b_1 + a\big) = \text{autonome ledd}$. Nevneren er $M$, og multiplikatoren er $1/M$.</p>
<p><b>Intuisjon:</b> alt som gjør at en del av en inntektsøkning «lekker ut» av innenlandsk etterspørsel (skatt via $t$, import via $a$), øker $M$ og gjør multiplikatoren mindre. Investeringer som øker med $Y$ ($b_1$) virker motsatt. Norge er en liten, åpen økonomi med høy importandel, så multiplikatorene er små.</p>
<p><b>Vanlig feil:</b> å gange $c_1$ med $t$ i stedet for med $(1 - t)$, eller å trekke fra $a$ i stedet for å legge den til.</p>` },
"Sjokk i modell 3": { lv: 3, exp: String.raw`<p><b>Hva oppgaven tester:</b> komparativ statikk i modell 3, inkludert virkningen på offentlig budsjett og import.</p>
<p><b>Framgangsmåte:</b> 1) Finn $\Delta Y = \Delta(\text{autonomt ledd})/M$. Et skattesjokk $\Delta z^T$ kommer inn som $-c_1\Delta z^T$. 2) $\Delta T = \Delta z^T + t\Delta Y$. 3) Budsjettbalansen $B = T - G$, så $\Delta B = \Delta T - \Delta G$. 4) $\Delta Q = a\Delta Y$.</p>
<p><b>Intuisjon:</b> når $Y$ endres, endres skatteinntektene automatisk. En finanspolitisk ekspansjon «betaler» derfor delvis seg selv via høyere skatteinntekter, men aldri helt i denne modellen. Importen stiger med aktiviteten, slik at en del av etterspørselsøkningen går til utlandet.</p>
<p><b>Vanlig feil:</b> å glemme den automatiske delen $t\Delta Y$ i $\Delta T$, eller å sette $\Delta B = -\Delta G$.</p>` },
"Stabilisering: G eller skatt?": { lv: 3, exp: String.raw`<p><b>Hva oppgaven tester:</b> hvor mye ulike virkemidler må brukes for å nøytralisere et etterspørselssjokk, og hva det koster budsjettet.</p>
<p><b>Framgangsmåte:</b> målet er $\Delta Y = 0$. Da endres ikke den inntektsavhengige delen av skatten. Med $G$: $\Delta G + \Delta z^I = 0$. Med skatt: $-c_1\Delta z^T + \Delta z^I = 0$, så $\Delta z^T = \Delta z^I/c_1$. Budsjettvirkningen er $\Delta B = \Delta T - \Delta G$.</p>
<p><b>Intuisjon:</b> en skattelette må være større enn sjokket fordi bare andelen $c_1$ av den blir etterspørsel. Derfor svekkes budsjettet mer når skatt brukes enn når $G$ brukes. På eksamen er dette et typisk drøftingspunkt sammen med treghet, målretting og fordelingsvirkninger.</p>
<p><b>Vanlig feil:</b> å bruke multiplikatoren $1/M$ i utregningen. Når $\Delta Y = 0$, trengs ingen multiplikator; det holder at det autonome leddet er uendret.</p>` },
"Budsjettbalansemål": { lv: 3, exp: String.raw`<p><b>Hva oppgaven tester:</b> hva som skjer hvis myndighetene holder budsjettbalansen fast i stedet for å la de automatiske stabilisatorene virke.</p>
<p><b>Framgangsmåte:</b> uten politikk er $\Delta Y = \Delta z^I/M$. Med budsjettmål må $\Delta T = 0$ (når $G$ er uendret). Skattene virker da som om $t = 0$, og nevneren blir $1 - c_1 - b_1 + a$, som er mindre enn $M$.</p>
<p><b>Intuisjon:</b> når BNP faller, faller skatteinntektene. For å holde budsjettet i balanse må skattesatsene økes, noe som forsterker nedgangen. En slik regel er prosyklisk. Det er grunnen til at handlingsregelen er formulert for den <em>strukturelle</em> balansen.</p>
<p><b>Vanlig feil:</b> å tro at budsjettmålet ikke påvirker multiplikatoren. Effekten virker via nevneren.</p>` },
"Finn c₁ fra multiplikatoren": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> å gå baklengs fra en multiplikator til den strukturelle parameteren.</p>
<p><b>Framgangsmåte:</b> $\dfrac{1}{1-c_1} = m$ gir $c_1 = 1 - 1/m$. Skattemultiplikatoren er $-c_1/(1-c_1) = -c_1 m = -(m - 1)$.</p>
<p><b>Intuisjon:</b> skattemultiplikatoren er alltid nøyaktig 1 lavere i absoluttverdi enn utgiftsmultiplikatoren i denne modellen. Derfor er den balanserte budsjettmultiplikatoren lik 1.</p>
<p><b>Vanlig feil:</b> å regne $c_1 = 1/m$.</p>` },
"Spareparadokset": { lv: 3, exp: String.raw`<p><b>Hva oppgaven tester:</b> spareparadokset: når alle prøver å spare mer, kan samlet sparing bli uendret eller falle.</p>
<p><b>Framgangsmåte:</b> økt sparevilje er $\Delta z^C$ negativ. $\Delta Y = \Delta z^C/(1 - c_1 - b_1)$. I en lukket økonomi uten offentlig sparing er $S = I$, så $\Delta S = \Delta I = b_1\Delta Y$.</p>
<p><b>Intuisjon:</b> når husholdningene sparer mer, faller etterspørselen og dermed inntekten. Lavere inntekt reduserer sparingen igjen. Når investeringene avhenger av $Y$, faller investeringene, og fordi sparing må være lik investering, faller faktisk spart beløp. Det som er fornuftig for én husholdning, kan være skadelig for økonomien samlet.</p>
<p><b>Vanlig feil:</b> å tro at sparingen øker med $|\Delta z^C|$. Det ignorerer at inntekten faller.</p>` },
"Ledighetsraten": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> AKU-definisjonene: arbeidsstyrken er sysselsatte pluss arbeidsledige, og ledighetsraten er ledige som andel av arbeidsstyrken.</p>
<p><b>Framgangsmåte:</b> $L = N + U$ og $u = U/L\cdot 100$.</p>
<p><b>Intuisjon:</b> personer som ikke søker arbeid, er utenfor arbeidsstyrken. Hvis motløse arbeidsledige slutter å søke, faller ledighetsraten selv om ingen har fått jobb. Derfor bør ledighetsraten leses sammen med sysselsettingsraten.</p>
<p><b>Vanlig feil:</b> å dele på befolkningen eller på antall sysselsatte.</p>` },
"Antall ledige": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> å bruke ledighetsraten til å finne antallet ledige.</p>
<p><b>Framgangsmåte:</b> $U = u\cdot L$, med $u$ som desimaltall.</p>
<p><b>Intuisjon:</b> én prosentpoengs økning i ledigheten i Norge tilsvarer rundt 30 000 flere ledige, fordi arbeidsstyrken er i underkant av 3 millioner. AKU-ledigheten er høyere enn den registrerte ledigheten hos NAV fordi AKU også fanger opp ledige som ikke er registrert.</p>
<p><b>Vanlig feil:</b> å gange med prosenttallet uten å dele på 100.</p>` },
"Phillips-kurven": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> Phillips-kurven på gap-form, $\pi = \pi^e + \beta\cdot\text{gap} + z^\pi$.</p>
<p><b>Framgangsmåte:</b> sett inn forventet inflasjon, gapet og sjokkleddet. Pass på fortegnet når gapet er negativt.</p>
<p><b>Intuisjon:</b> når produksjonen er høyere enn potensialet, er arbeidsmarkedet stramt. Lønninger og marginalkostnader stiger raskere, og bedriftene setter opp prisene mer enn forventet. $z^\pi$ fanger opp tilbudssjokk som energipriser og kronekurs. $\beta$ sier hvor følsom inflasjonen er for presset i økonomien.</p>
<p><b>Vanlig feil:</b> å glemme $\pi^e$. Uten forventningsleddet ville et konstant gap gi konstant inflasjon, noe som strider mot erfaringene fra 1970-tallet.</p>` },
"Adaptive forventninger": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> den akselererende Phillips-kurven, der $\pi^e_t = \pi_{t-1}$.</p>
<p><b>Framgangsmåte:</b> med adaptive forventninger blir $\pi_t - \pi_{t-1} = \beta\cdot\text{gap}$. Et konstant gap endrer inflasjonen med samme beløp hvert år. Etter $n$ år: $\pi_n = \pi_0 + n\beta\cdot\text{gap}$.</p>
<p><b>Intuisjon:</b> myndighetene kan ikke holde produksjonen varig over potensialet uten at inflasjonen stiger og stiger. På lang sikt er Phillips-kurven derfor loddrett ved potensielt BNP (og likevektsledigheten). Med forankrede forventninger ved inflasjonsmålet blir bildet ganske annerledes; da gir et gap et engangsavvik fra målet.</p>
<p><b>Vanlig feil:</b> å tro at inflasjonen stabiliserer seg på et nytt nivå mens gapet holdes positivt.</p>` },
"Hvilket gap gir målet?": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> å bruke Phillips-kurven baklengs for å finne hvilken aktivitet som er forenlig med en gitt inflasjon.</p>
<p><b>Framgangsmåte:</b> sett $\pi$ lik målet og løs $\text{gap} = (\pi - \pi^e - z^\pi)/\beta$.</p>
<p><b>Intuisjon:</b> hvis forventningene ligger over målet, må sentralbanken skape et negativt gap (lavkonjunktur) for å få inflasjonen ned. Jo lavere $\beta$ (flat Phillips-kurve), desto større må nedgangen være. Det er kostnaden ved å få ned inflasjonen når forventningene har løsnet.</p>
<p><b>Vanlig feil:</b> å glemme å dele på $\beta$.</p>` },
"Renteregelen": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> sentralbankens renteregel, $i = d_1(\pi - \pi^*) + d_2\cdot\text{gap} + z^i$.</p>
<p><b>Framgangsmåte:</b> beregn inflasjonsavviket fra målet og sett inn sammen med gapet.</p>
<p><b>Intuisjon:</b> sentralbanken setter renta opp når inflasjonen er over målet og når økonomien går for fort. $z^i$ fanger opp alt annet, for eksempel nøytralt rentenivå, renter ute og hensyn til finansiell stabilitet. Taylor-prinsippet sier at realrenta bør øke når inflasjonen øker, noe som krever at nominell rente øker mer enn inflasjonen.</p>
<p><b>Vanlig feil:</b> å bruke inflasjonsnivået i stedet for avviket fra målet.</p>` },
"Helningen på IS": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> hvorfor IS-kurven heller nedover, og hva som bestemmer hvor bratt den er.</p>
<p><b>Framgangsmåte:</b> på IS gjelder $M\Delta Y = -h\Delta i$ (med andre ledd uendret), så $\Delta i/\Delta Y = -M/h$.</p>
<p><b>Intuisjon:</b> høyere rente reduserer konsum og investering med $h$ per prosentpoeng, og multiplikatoren $1/M$ forsterker effekten. Stor rentefølsomhet ($h$) eller stor multiplikator (liten $M$) gir en flat IS-kurve: små renteendringer flytter mye produksjon. Da er pengepolitikken kraftig.</p>
<p><b>Vanlig feil:</b> å bytte om teller og nevner. Helningen i et diagram med $i$ på den loddrette aksen er $\Delta i/\Delta Y$.</p>` },
"IS–RR–PK: sjokk": { lv: 3, exp: String.raw`<p><b>Hva oppgaven tester:</b> den fullstendige løsningen av IS–RR–PK-modellen for et sjokk, som er kjernen i eksamensoppgavene.</p>
<p><b>Framgangsmåte:</b> 1) Sett Phillips-kurven inn i renteregelen slik at renta bare avhenger av gapet og eksogene ledd. Renta reagerer da med $k = d_1\beta + d_2$ per enhet gap. 2) Sett renteregelen inn i IS. 3) Samle $\Delta Y$: nevneren blir $M + hk$. 4) Finn $\Delta\pi$ fra PK og $\Delta i$ fra renteregelen.</p>
<p><b>Intuisjon:</b> sentralbankens respons demper sjokket, og dempingen er større jo kraftigere renta reagerer ($k$) og jo mer etterspørselen reagerer på renta ($h$). Et tilbudssjokk ($z^\pi$) gir et dilemma: inflasjonen stiger samtidig som produksjonen faller, fordi renta settes opp.</p>
<p><b>Vanlig feil:</b> å glemme at inflasjonen påvirker renta (leddet $d_1\beta$), eller å glemme fortegnet på $h$ i IS.</p>` },
"Fast rente eller renteregel?": { lv: 3, exp: String.raw`<p><b>Hva oppgaven tester:</b> hvor mye en aktiv pengepolitikk demper et etterspørselssjokk sammenlignet med en passiv (fast rente).</p>
<p><b>Framgangsmåte:</b> med fast rente er $\Delta Y = \Delta A/M$. Med renteregel er $\Delta Y = \Delta A/(M + hk)$ der $k = d_1\beta + d_2$. Andelen av utslaget som dempes, er $1 - \Delta Y^{regel}/\Delta Y^{fast}$.</p>
<p><b>Intuisjon:</b> når etterspørselen øker, stiger gapet og inflasjonen. Sentralbanken setter opp renta, som reduserer konsum og investering. Med fast rente (for eksempel ved fastkurs eller nullrentegrensen) virker hele multiplikatoren, og finanspolitikken blir viktigere.</p>
<p><b>Vanlig feil:</b> å tro at renteregelen fjerner hele sjokket. Renta settes bare opp fordi gapet faktisk øker, så noe av utslaget blir igjen.</p>` },
"Realrente (Fisher)": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> Fisher-ligningen, $r \approx i - \pi^e$.</p>
<p><b>Framgangsmåte:</b> trekk forventet inflasjon fra nominell rente. Den eksakte formen er $1 + r = (1+i)/(1+\pi^e)$.</p>
<p><b>Intuisjon:</b> det er realrenta som påvirker beslutningene om konsum og investering, fordi den måler hvor mye kjøpekraft man faktisk gir opp eller får. Med deflasjon kan realrenta være høy selv om nominell rente er null. Det er faren ved nullrentegrensen.</p>
<p><b>Vanlig feil:</b> å bruke faktisk inflasjon i ettertid i stedet for forventet inflasjon når beslutningen tas.</p>` },
"Inflasjon fra KPI": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> at inflasjonen er prosentvis endring i konsumprisindeksen.</p>
<p><b>Framgangsmåte:</b> $\pi = (KPI_1 - KPI_0)/KPI_0\cdot 100$.</p>
<p><b>Intuisjon:</b> KPI måler prisen på en fast kurv av varer og tjenester husholdningene kjøper. Norges Bank ser også på KPI-JAE (justert for avgifter, uten energi), fordi energipriser svinger mye og kan gi et misvisende bilde av den underliggende prisveksten.</p>
<p><b>Vanlig feil:</b> å bruke differansen i indekspoeng som inflasjon. Indeksnivået har ingen enhet, så det er bare den relative endringen som gir mening.</p>` },
"Inflasjon og gjeld": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> hvordan inflasjon endrer realverdien av nominelle fordringer og gjeld.</p>
<p><b>Framgangsmåte:</b> realverdien i dagens kroner er $L/(1+\pi)^n$.</p>
<p><b>Intuisjon:</b> når prisene stiger, kjøper hver krone mindre. Låntakeren betaler tilbake et nominelt beløp som er verdt mindre enn det som ble lånt. Uventet inflasjon flytter derfor formue fra långivere til låntakere. Forventet inflasjon er priset inn i den nominelle renta (Fisher), så det er særlig overraskelsene som omfordeler.</p>
<p><b>Vanlig feil:</b> å gange med $(1 + \pi)^n$ i stedet for å dele, eller å trekke fra $n\cdot\pi$ (som ignorerer renters rente).</p>` },
"Handlingsregelen": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> handlingsregelen: over tid skal bruken av oljepenger (det strukturelle, oljekorrigerte underskuddet) tilsvare forventet realavkastning av Statens pensjonsfond utland, anslått til 3 %.</p>
<p><b>Framgangsmåte:</b> gang fondsverdien ved inngangen til året med 0,03.</p>
<p><b>Intuisjon:</b> ved å bare bruke avkastningen bevares fondets realverdi, slik at også framtidige generasjoner får glede av oljeformuen. Regelen er fleksibel: bruken kan avvike fra 3 % år for år, for eksempel for å stabilisere økonomien i en krise.</p>
<p><b>Vanlig feil:</b> å tro at regelen gjelder oljeinntektene i året. Inntektene settes inn i fondet; det er fondsavkastningen som danner grunnlaget for bruken.</p>` },
"Automatisk budsjettsvekkelse": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> de automatiske stabilisatorene i statsbudsjettet.</p>
<p><b>Framgangsmåte:</b> med $T = z^T + tY$ er $\Delta T = t\Delta Y$ når $z^T$ er uendret. Budsjettbalansen endres like mye.</p>
<p><b>Intuisjon:</b> i en nedgangstid faller skatteinntektene og trygdeutgiftene (som dagpenger) øker, uten at noen politiske vedtak er gjort. Det demper fallet i disponibel inntekt og dermed nedgangen. Den strukturelle balansen korrigerer for dette, så det er den som brukes til å måle om finanspolitikken er ekspansiv.</p>
<p><b>Vanlig feil:</b> å tolke svekkelsen som en aktiv ekspansiv politikk.</p>` },
"Effektiv rente (1 år)": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> sammenhengen mellom kurs og effektiv rente på en obligasjon.</p>
<p><b>Framgangsmåte:</b> om ett år får investoren pålydende pluss kupong. Effektiv rente er $(N + c)/P - 1$.</p>
<p><b>Intuisjon:</b> kursen og renta beveger seg i motsatt retning. Betaler du mer for den samme framtidige kontantstrømmen, blir avkastningen lavere. Når markedsrentene stiger, faller derfor verdien av obligasjoner man allerede eier.</p>
<p><b>Vanlig feil:</b> å bruke kupongrenta ($c/N$) som effektiv rente. De er bare like når kursen er lik pålydende.</p>` },
"Obligasjonskurs (2 år)": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> nåverdiberegning av en obligasjon med flere betalinger.</p>
<p><b>Framgangsmåte:</b> diskonter hver betaling med markedsrenta: $P = \dfrac{c}{1+r} + \dfrac{N + c}{(1+r)^2}$.</p>
<p><b>Intuisjon:</b> når kupongen er lavere enn markedsrenta, må obligasjonen selges under pari for at kjøperen skal få markedsavkastningen. Jo lenger løpetid, desto mer følsom er kursen for renteendringer. Det er renterisikoen bankene og pensjonsfondene må håndtere.</p>
<p><b>Vanlig feil:</b> å glemme kupongen i siste periode eller å diskontere den siste betalingen bare én gang.</p>` },
"Egenkapital og tap": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> bankens balanse: eiendeler = gjeld + egenkapital, og hvordan tap rammer egenkapitalen.</p>
<p><b>Framgangsmåte:</b> tapet reduserer eiendelene, og fordi gjelden er uendret, tas hele tapet av egenkapitalen. Ny andel er ny egenkapital delt på nye eiendeler.</p>
<p><b>Intuisjon:</b> banker har lite egenkapital i forhold til eiendelene (høy gearing), så selv moderate tap kan spise opp en stor del av buffere. Da må banken enten skaffe ny egenkapital eller redusere utlånene, noe som kan forsterke en nedgang (finansiell akselerator). Derfor stiller myndighetene krav til egenkapital.</p>
<p><b>Vanlig feil:</b> å trekke tapet fra gjelden, eller å beregne den nye andelen med de gamle eiendelene.</p>` },
"Realvalutakurs": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> definisjonen av realvalutakursen, $R = EP^*/P$.</p>
<p><b>Framgangsmåte:</b> gang den nominelle kursen (kroner per euro) med utenlandsk prisnivå og del på norsk prisnivå.</p>
<p><b>Intuisjon:</b> $R$ måler hvor mange norske varekurver én utenlandsk varekurv bytter mot. Høy $R$ betyr at utenlandske varer er relativt dyre, slik at norske varer er konkurransedyktige. Med denne notasjonen betyr økt $R$ en <em>realdepresiering</em> av kronen.</p>
<p><b>Vanlig feil:</b> å blande notasjonen. Noen lærebøker definerer valutakursen motsatt (euro per krone). Sjekk alltid definisjonen.</p>` },
"Endring i realvalutakursen": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> den tilnærmede vekstformelen for realvalutakursen.</p>
<p><b>Framgangsmåte:</b> for et produkt og en brøk kan vekstratene legges sammen og trekkes fra: $\%\Delta R \approx \%\Delta E + \%\Delta P^* - \%\Delta P$.</p>
<p><b>Intuisjon:</b> kronen kan svekkes nominelt, men hvis norsk inflasjon er høyere enn i utlandet, spises konkurransefordelen opp. Det er den reale kursen som betyr noe for eksport og import. Høyere lønnsvekst i Norge enn hos handelspartnerne virker på samme måte som en sterkere krone.</p>
<p><b>Vanlig feil:</b> å trekke fra $\%\Delta P^*$ i stedet for å legge den til.</p>` },
"Big Mac-indeksen": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> kjøpekraftsparitet (KKP): i likevekt skal samme vare koste det samme i to land målt i felles valuta.</p>
<p><b>Framgangsmåte:</b> KKP-kursen er prisen i kroner delt på prisen i dollar. Sammenlign med faktisk kurs: $\text{KKP}/E - 1$ gir over- eller undervurdering.</p>
<p><b>Intuisjon:</b> når KKP-kursen er høyere enn faktisk kurs, er burgeren dyrere i Norge målt i dollar, så kronen er «for sterk» i forhold til KKP. Avvikene er store og varige, blant annet fordi tjenester og lokale kostnader (husleie, lønn) ikke kan handles over landegrensene.</p>
<p><b>Vanlig feil:</b> å snu brøken og få feil fortegn på over- og undervurderingen.</p>` },
"Doblingstid": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> eksponentiell vekst og 70-regelen.</p>
<p><b>Framgangsmåte:</b> løs $(1+g)^T = 2$, som gir $T = \ln 2/\ln(1+g)$. For små $g$ er $\ln(1+g) \approx g$, slik at $T \approx 70/g$ når $g$ er i prosent.</p>
<p><b>Intuisjon:</b> små forskjeller i vekstrate gir store forskjeller over tid. Med 1 % vekst tar det om lag 70 år å doble levestandarden, med 3 % bare om lag 23 år. Derfor er langsiktig vekst kanskje det viktigste spørsmålet i makroøkonomi.</p>
<p><b>Vanlig feil:</b> å bruke 70-regelen der høy vekst gjør den unøyaktig, eller å dele med $g$ som desimal.</p>` },
"Vekstregnskap": { lv: 2, exp: String.raw`<p><b>Hva oppgaven tester:</b> vekstregnskapet fra Cobb–Douglas-funksjonen $Y = AK^\alpha N^{1-\alpha}$: $g_Y = \alpha g_K + (1-\alpha)g_N + g_A$.</p>
<p><b>Framgangsmåte:</b> trekk bidragene fra kapital og arbeid fra BNP-veksten. Det som står igjen, er totalfaktorproduktiviteten $g_A$ (Solow-residualen).</p>
<p><b>Intuisjon:</b> $\alpha$ er kapitalens inntektsandel, typisk rundt en tredjedel. Studier viser at en stor del av veksten i rike land ikke kan forklares med mer kapital og arbeid, men med teknologi, organisering og kunnskap. Residualen er et mål på vår uvitenhet like mye som på teknologi.</p>
<p><b>Vanlig feil:</b> å bytte om vektene $\alpha$ og $1-\alpha$, eller å bruke fortegnet feil når $g_N$ er negativ.</p>` },
"Vekst over tid": { lv: 1, exp: String.raw`<p><b>Hva oppgaven tester:</b> renters-rente-formelen for vekst, $Y_n = Y_0(1+g)^n$.</p>
<p><b>Framgangsmåte:</b> gang startnivået med vekstfaktoren opphøyd i antall år.</p>
<p><b>Intuisjon:</b> veksten skjer på et stadig høyere nivå, så kurven bøyer oppover. Det er grunnen til at et land som vokser 2 % i året, har omtrent sju ganger så høy levestandard etter 100 år.</p>
<p><b>Vanlig feil:</b> å gange vekstraten med antall år ($n\cdot g$) i stedet for å opphøye. Det undervurderer veksten kraftig over lange perioder.</p>` }
};
