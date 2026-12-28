/* Ett hint per quizspørsmål, én linje hver. Blank linje skiller gruppene, i samme rekkefølge som i quiztema.js:
   quiz.js, sant/usant, quiz2 v, quiz2 e, quiz3 g, quiz3 v, quiz3 e, maler (QMAL). Nytt hint legges sist i gruppen. */
window.QHINT = {
grunnlag: String.raw`Er $\mathbb E[X\mid Y=y]$ det samme tallet for alle $y$? Hva skjer når $Y$ er tilfeldig?
Den har konstant rate: Sannsynligheten for at noe skjer nå, avhenger ikke av hvor lenge du har ventet.
Raten er én delt på forventningen. Gjør først om 20 minutter til timer.
Bruk $\operatorname{Var}(S)=\mathbb E[N]\operatorname{Var}(X)+\operatorname{Var}(N)\,\mathbb E[X]^2$, og husk hva variansen til en Poissonvariabel er.
Sett $s=1$ rett inn. Deriver så $s^X$ med hensyn på $s$ før du setter inn $1$.
Variansen har to ledd: spredning innenfor hver verdi av $Y$, og spredning mellom gruppene.
Skriv $s^{X+Y}=s^X\cdot s^Y$ og bruk uavhengigheten.
Tenk på Markovegenskapen: Hva har kjeden lov til å huske om oppholdet så langt?

Skriv forventningen som en sum eller et integral. Hvor brukes i så fall uavhengighet?
Prøv $X$ symmetrisk om 0 og $Y=X^2$.
Hva er verdien når du ennå ikke vet hva $Y$ ble?
Høy rate betyr at hendelsene kommer tett. Blir ventetiden da lang eller kort?
Gang sammen de genererende funksjonene $e^{\lambda(s-1)}$ og $e^{\mu(s-1)}$.
Hvor stor er tettheten til summen helt nede ved 0, sammenlignet med en eksponentialtetthet?
Regn ut $\mathbb P(\min>t)$, altså at begge er større enn $t$.
Se på total varians. Kan det andre leddet være negativt?
Tenk på den symmetriske gangen på $\mathbb Z$ og tiden til den er tilbake i 0.
Hva blir summen av alle sannsynlighetene når $s=1$?

Finn $\mathbb P(\min>t)$ ved å gange de to halesannsynlighetene. Hva skjer med eksponentene?
Total varians: $\mathbb E[Y]+\operatorname{Var}(3Y)$. Husk at 3-tallet kvadreres.
Fordelingen er hukommelsesløs. Hva gjenstår i snitt etter tid 5?
Uttynning av en Poissonvariabel gir en ny Poissonvariabel. Hva er da forholdet mellom varians og forventning?
Hver faktor $(0{,}3+0{,}7s)$ er den genererende funksjonen til et 0/1-forsøk. Hvor mange ganges sammen?
Når $X$ er kjent, er det ikke noe tilfeldig igjen.
Bruk $\mathbb E[X\,\mathbb E[X\mid Y]]=\mathbb E\big[\mathbb E[X\mid Y]^2\big]$, ved å betinge på $Y$.
Skriv differansen som $X+(-1)Y$. Hva skjer med $-1$ når variansen regnes ut?

Kall svaret $x$ og betinge på første forsøk: $x=\frac12\cdot2+\frac12(3+x)$.
Gitt $N$ er antall kron binomisk. Bruk total varians, med $\mathbb E[N]=\frac72$ og $\operatorname{Var}(N)=\frac{35}{12}$.
Del opp i tre ventetider: til den første, så den neste, så den siste. Hvor mange klokker går i hver del?
Skriv om til $\frac{1/2}{1-s/2}$ og bruk den geometriske rekken. Se på koeffisienten foran $s^2$.
Betinge på $\Lambda$: Regn ut $\mathbb E[e^{-\Lambda}]$ som et integral.
Gitt $U$ er forventningen $U/2$ og variansen $U^2/12$. Sett inn i total varians.

$\mathbb P(A\cup B)=\mathbb P(A)+\mathbb P(B)-\mathbb P(A\cap B)$. Hva er snittet når de er uavhengige?
Du ser bare på tilfellene der $B$ skjer. Hva må du da dele på?
Hvor mange av 10 forsøk lykkes i snitt når hvert har sjanse 0,3?
Poissonfordelingen har en enkel sammenheng mellom varians og forventning.
For eksponentialfordelingen er standardavviket lik forventningen.
Ta først snittet gitt $Y$, og ta så snittet over $Y$.
Antall kast er geometrisk fordelt. Hva er forventningen når sjansen er $p$?
Skriv ut $G(s)=p_0+p_1s+p_2s^2+\dots$. Hvilken $s$ fjerner alle ledd unntatt det første?

Ukorrelert er svakere enn uavhengig. Hvilken formel trenger bare at kovariansen er 0?
Den geometriske fordelingen er hukommelsesløs. $\mathbb P(X>k)=(1-p)^k$.
Dette er ventetiden til hendelse nummer 2 når hendelser kommer med rate $\lambda$.
Når du kjenner $Y$, er det ingen spredning igjen i $X$.
Betinge på $N=n$: Da er den genererende funksjonen $G_X(s)^n$. Ta så snittet over $N$.
Uavhengighet lar deg dele opp forventningen av et produkt. Hva er $\mathbb E[\mathbf 1_A]$?

Når $N$ er Poisson, er variansen til summen $\mathbb E[N]\,\mathbb E[X^2]$, og $\mathbb E[X^2]=\operatorname{Var}+\text{forventning}^2$.
Tenk på 1000 personer. Hvor mange syke får utslag, og hvor mange friske får utslag?
Betinge på $Y=y$: $\mathbb P(X>2y)=e^{-2y}$. Ta snittet over $Y$.
Først venter du på én av to nye typer, så på den siste. Hver ventetid er geometrisk.
Bruk en 0/1-variabel for hvert par. Hvor sannsynlig er det at ett bestemt par sitter sammen?

Bruk $np(1-p)$.
$\mathbb P(X>t)=e^{-\lambda t}$, der $\lambda$ er én delt på forventningen.
For en Poissonsum er variansen $\mathbb E[N]\,\mathbb E[X^2]$. Finn først $\mathbb E[X^2]$ fra forventning og standardavvik.
Total forventning: Vei de to forventningene med sannsynlighetene.
La $x$ være svaret. Betinge på om første forsøk lykkes. Lykkes det ikke, har du brukt forsøket og ventetiden og starter på nytt.
Forventningen er $G'(1)$. Deriver ledd for ledd.
Koeffisientene kvadreres, og minustegnet forsvinner.`,
markovkjeder: String.raw`Fra en gitt tilstand må kjeden havne et eller annet sted. Er det en rad eller en kolonne?
En radvektor må stå på venstre side av matrisen. Hvor mange ganger ganges den med $P$?
Hva trenger du å vite for å spå neste steg, og hva kan du glemme?
Summen av egenverdiene er lik summen av diagonalen, og én av dem er alltid 1.
Tilstanden må inneholde alt du trenger for å spå neste dag.
Tallet i parentes er antall steg, ikke en potens av $p_{12}$.
Spør for hvert alternativ: Kan du finne fordelingen til neste verdi bare ut fra verdien nå?
Hvor er kjeden på et tidspunkt mellom start og slutt?

Uavhengigheten gjelder *gitt* $X_n$. Hva om du ikke kjenner $X_n$?
Å gå fra $i$ til $j$ på to steg kan skje via mange mellomtilstander.
Tenk på en kjede der alle går til tilstand 1.
Se på kjeden bare annethvert steg. Hvilken matrise styrer den?
$f$ kan slå sammen to tilstander som oppfører seg ulikt.
Hva sier nåtiden om neste verdi når alt er uavhengig? Er det et brudd på Markovegenskapen?
Gang $P$ med en kolonne av bare enere.
Verdiene i $Pv$ er veide snitt av verdiene i $v$. Kan et snitt bli større enn det største tallet?
Hva mangler du for å kunne regne ut $\lambda P^5$?
Tolk produktet som ett steg med den ene kjeden og så ett med den andre.

Bruk at hver rad summerer til 1.
Når mister du ikke informasjon om hvor $X_n$ er?
Regn ut $P^2$ først. Er 101 et partall eller oddetall?
Har det noe å si for neste steg hvor du er nå?
Følg banen $i\to k\to j$ og gang sammen de to stegene.
Tenk på hva du må vite for at maksimum skal kunne øke i neste steg. Er det nok å kjenne maksimum?
Finn $A$ fra grensen. Bruk så at $p_{11}^{(0)}=1$.
Når $X_3$ er kjent, kan $X_1$ glemmes. Hvor mange steg er det fra 3 til 5?

To veier: bli stående to ganger, eller gå ut og tilbake.
Formen er $\pi_1+(1-\pi_1)\lambda^n$ med $\pi_1=\frac{p_{21}}{p_{12}+p_{21}}$ og $\lambda=1-p_{12}-p_{21}$.
Det finnes to baner fra 1 til 1 på to steg. Hvor stor del av samlet sannsynlighet har den som går via 1?
Etter tre steg er du tilbake bare med 0 eller 3 flyttinger.
Fra to og to går kjeden til 1–3 eller 3–1. Hva er så sjansen for å flytte en kule tilbake?
Alle tre kastene må være ulike. Gang sannsynligheten for nytt øyetall i kast 2 og kast 3.

Hva må raden summere til?
Rad er «fra» og kolonne er «til».
Antall steg i tilstanden er geometrisk med sluttsannsynlighet $1-p_{11}$.
All sannsynligheten ligger i én tilstand.
Bruk at $P^4=(P^2)^2$.
Reglene er de samme hele tiden. Ordet beskriver at tiden ikke spiller noen rolle.
Hvor er kjeden etter null steg?
Total sannsynlighet: $\frac12p_{12}+\frac12p_{22}$.

Sjekk radsummene i hvert alternativ.
Ett steg i den nye kjeden er tre steg i den gamle.
Fortid og fremtid er uavhengige gitt nåtiden, begge veier. Men er overgangene de samme til alle tider?
Hvert element i $P^2$ er en sum av produkter av positive tall.
Sporet er summen av egenverdiene.
Anta $Y_n=1$. Vet du da hva kast $n+1$ ble? Trenger du det for neste verdi?

Finn $P^2$ først. Fra 1 er du i 2 etter ett steg, og hvor er du etter to?
Enten stå stille to ganger, eller gå ut og tilbake i den ene eller den andre rekkefølgen.
Bruk $\pi_1+(1-\pi_1)\lambda^n$ med $\pi_1=\frac12$ og $\lambda=1-p_{12}-p_{21}$.
Del opp i $X_1=2$ og så to steg fra 2 til 2.
Med $p=p_{12}=p_{21}$ er $p_{11}^{(2)}=(1-p)^2+p^2$. Løs annengradsligningen.

To veier til 2 på to steg: Bli først og gå så, eller gå først og bli så.
Gang langs banen: startsannsynlighet, så $p_{12}$, så $p_{22}$.
Egenverdiene er 1 og $1-p_{12}-p_{21}$.
Kjeden må bli stående i alle stegene før, og så gå.
Bruk $p_{12}^{(n)}=\frac{p_{12}}{p_{12}+p_{21}}\left(1-\lambda^n\right)$ med $\lambda=1-p_{12}-p_{21}$.`,
treffetider: String.raw`Ta ett steg. Det koster én tidsenhet, og så står du i en ny tilstand.
Sett $h_i=1$ overalt. Passer det i ligningene? Er det alltid riktig svar?
I et rettferdig spill er forventet sluttformue lik startformuen.
For symmetrisk gange er forventet varighet avstand ned ganger avstand opp.
Finn største felles divisor av lengdene på alle rundturer.
Se på pilene ut av klassen.
Element $(i,j)$ er forventet tid i $j$ fra start i $i$. Hva får du når du summerer over $j$?
Spillet er ugunstig, og du har ingen øvre grense å stoppe ved.

Tenk på en gange med drift på et uendelig tilstandsrom.
Kjeden har uendelig mange steg, men bare endelig mange steder å være.
Periode er en klasseegenskap, eller er den ikke det? Bruk veien fra $i$ til $j$ og tilbake.
Tenk på en trekant der du kan gå begge veier.
Hvor mange steg kan kjeden bruke på å være tilbake?
Hva er tiden når kjeden aldri når $A$?
Tenk på den symmetriske gangen på $\mathbb Z$ som skal nå 1.
Hva hvis kjeden har en lukket klasse utenfor $A$?
$p_{ij}$ gjelder ett steg. Hva krever kommunikasjon?
Hva er forventet gevinst i én runde?

Med positiv sannsynlighet er tiden uendelig. Hva gjør det med snittet?
Fra 1 er spillet over etter én runde, uansett.
Se etter en egenskap som deles av alle i en klasse. $p_{ii}$ og $\pi_i$ kan være ulike.
Det holder at det finnes en vei, uansett hvor mange steg.
La $x$ være svaret fra start og $y$ svaret når siste kast var kron. Sett opp to ligninger.
Hvilke tilstander kan ikke forlates?
En sløyfe gir perioden til 1. Hva så med resten av klassen?
$(I-P_T)^{-1}=I+P_T+P_T^2+\dots$. Hva teller element $(i,j)$ i hver potens?

Du venter først på kron, og så på mynt. Taper du noe på å få kron en gang til?
La $g_i$ være antall besøk i 2. $g_1=\frac12g_2$ og $g_2=1+\frac12g_1$.
Sannsynligheten for å treffe 2 er den samme i hvert steg.
Ruinsannsynligheten mot et uendelig rikt kasino er $\left(\frac qp\right)^i$.
Klipp ringen opp ved målet. Da er det en symmetrisk gange med avstand 1 den ene veien og 4 den andre.
Sett $h_1=0{,}5h_1+0{,}3h_2+0{,}2$ og $h_2=0{,}4h_1$.

Det må finnes en vei begge veier.
Ordet betyr at kjeden ikke kan deles opp.
Du er allerede fremme.
Hvor mange steg trenger du når du allerede er i $A$?
Kjeden blir der for alltid. Hva er da $p_{ii}$?
Finn største felles divisor av 4, 6, 8, …
Sannsynligheten er din andel av pengene på bordet.
Antall steg er geometrisk. Forventningen er én delt på sannsynligheten.

Kan kjeden unngå de absorberende tilstandene for alltid når den stadig har en sjanse til å nå dem?
Perioden er største felles divisor av returtidene. Hvilke to returtider har ingen felles faktor?
Flere runder gir de små ulempene mer tid til å virke.
Se på $i(N-i)$ når $N$ vokser.
Når $i\neq j$, teller ikke startstedet som et besøk. Da er det bare å ta ett steg.
Hvor mange steg må det gå før kjeden er tilbake i samme gruppe?

Sett opp $k_1=1+\frac12k_2$ og $k_2=1+k_1$.
Varigheten er avstand til den ene enden ganger avstand til den andre.
Forventet antall kast til $n$ kron på rad er $2^{n+1}-2$. Du kan også utlede det med ligninger.
La $x$ være tiden: $x=\frac13\cdot1+\frac13(2+x)+\frac13(3+x)$.
Får A mynt, bytter de roller. Sett $p=\frac12+\frac12(1-p)$.

Avstand ned ganger avstand opp.
Finn først sannsynligheten for å nå toppen. Den er start delt på mål.
Å bli i 1 utsetter bare avgjørelsen. Sammenlign A med A eller B.
Med suksess $p$ er svaret $\frac1p+\frac1{p^2}+\frac1{p^3}$.
Bruk $\frac{1-r^i}{1-r^N}$ med $r=\frac qp$.
Finn sannsynligheten for ikke å komme tilbake: Gå til en nabo, og derfra helt til enden. Svaret er den inverse.`,
rekurrens: String.raw`Antall besøk er geometrisk, og hver gang er sjansen for ikke å komme tilbake $1-f_i$.
Forventet antall besøk er summen av $p_{ii}^{(n)}$. Hva må den være for en rekurrent tilstand?
Kjeden må være et sted uendelig ofte, og alle tilstandene er av samme slag.
En full person finner hjem, men gjør en full fugl det?
Hvilket av tidspunktene krever at du ser inn i fremtiden?
To ting må vurderes hver for seg: om kjeden kommer tilbake, og hvor lang tid det tar i snitt.
Hvis kjeden kunne gå ut for godt, ville retur vært sikker?
Du trenger en tilnærming til $\binom{2n}{n}$, altså til fakulteter.

Kommuniserer $i$ og $j$, kan uendelig mange besøk i $i$ gi endelig mange i $j$?
Hvor stor kan $f_i$ være for en transient tilstand?
Sammenlign med den symmetriske gangen på $\mathbb Z$, der $p_{00}^{(2n)}\approx\frac1{\sqrt{\pi n}}$.
Nullrekurrente tilstander har $\pi_i=0$. Kan alle ha det når de er endelig mange?
Kan du vite at et besøk var det siste idet det skjer?
$p_{00}^{(2n)}$ er omtrent $\frac1{\pi n}$. Konvergerer den summen?
Etter hver retur starter kjeden på nytt. Hva er sjansen for enda en retur?
Uendelig forventet returtid kan skje selv om retur er sikker.
$\pi_i=\frac1{m_i}$ må være positiv et sted.
Kan du ved tid $n$ avgjøre om $T+1=n$?
Må du se ett steg inn i fremtiden for å vite at $T-1=n$?

Etter hvert besøk er det samme sjanse for å komme tilbake, uavhengig av fortiden.
Hvis kjeden kunne gå til $j$ og aldri tilbake, ville $i$ ikke vært rekurrent.
Den vanlige Markovegenskapen gjelder faste tider. Hva slags tilfeldige tider kan også brukes?
Gangen er nullrekurrent.
$\sum n^{-a}$ konvergerer når $a>1$.
Å aldri komme tilbake betyr å gå opp i hvert eneste steg. Hva er sannsynligheten for det?
Transient betyr at det finnes en vei ut uten vei tilbake.
Summen er forventet antall returer. Hva må den være for en rekurrent kjede?

For en gange med drift er retursannsynligheten $1-|p-q|$.
Forventet antall besøk er $\frac1{1-f}$. Her er $1-f=|p-q|$.
$\mathbb P(T_0>n)=\frac12\cdot\frac23\cdots$ forkortes til noe enkelt. Går det mot 0? Er summen endelig?
Tegn pilene og let etter grupper du ikke kan komme ut av.
Kom tilbake, kom tilbake, og så aldri mer. Gang sammen.
Avstanden fra 0 oppfører seg som $|S_n|$ for den symmetriske gangen på $\mathbb Z$.

Tenk på $f_i$, sannsynligheten for å komme tilbake.
Det er en positiv sjanse for å aldri komme tilbake.
Hver gang er det en fast, positiv sjanse for at det er siste gang.
Kjeden må besøke minst én tilstand uendelig ofte.
Hvor lang er returtiden når kjeden alltid blir stående?
Retur er sikker, men hva er forventet tid?
Store talls lov: Hvor er gangen etter lang tid?
Begge kommer sikkert tilbake. Hva skiller dem da?

Kan du avgjøre at tidspunktet er nådd uten å se fremover?
Prøv å avgjøre ved tid $n$ om uttrykket er lik $n$. Hvilket krever at begge har skjedd, når du bare vet om den første?
Et uendelig tilstandsrom gir flere muligheter enn et endelig. Finnes det eksempler på alle?
Først må du nå $j$. Deretter er antall besøk geometrisk med retur $f_j$.
Se på differansen mellom de to. Er den også en symmetrisk gange?
Med sannsynlighet 0,4 når du $j$. Hvor mange ganger besøkes den da?

I hvert steg er det samme sjanse for å falle til 0. Hva er forventet ventetid?
Sannsynligheten for å nå ett nivå ned er $\frac qp$. Hva skal til for å nå to?
Tell banene på 4 steg som er i 0 på slutten, men ikke i steg 2.
Etter hvert besøk i 1 går kjeden til 2 og er tilbake med sannsynlighet 0,5.
Forventet returtid er $\sum_n\mathbb P(T_i>n)$. Konvergerer summen av $\frac1{(n+1)^2}$?

Antall besøk er $\frac1{1-f}$. Trekk fra starten.
Kjeden må komme tilbake fire ganger på rad.
Svaret er $1-|p-q|$.
I hvert steg faller kjeden til 0 med samme sannsynlighet. Ventetiden er geometrisk.
Å nå ett nivå ned har sannsynlighet $\frac qp$. Gjenta for hvert nivå.`,
stasjonaer: String.raw`Returtiden er den inverse av $\pi_i$.
Fordelingen er uendret etter ett steg. Skriv fordelingen som en radvektor.
Dobbeltstokastisk betyr at kolonnene også summerer til 1. Hvilken fordeling passer da?
I det lange løp er kjeden borte fra tilstanden for godt.
Hver lukket klasse har sin egen fordeling. Hva skjer når du blander dem?
Se på hva som krysser grensen rundt gruppen, inn og ut.
Forventet antall besøk i $j$ mellom to besøk i $k$ er $\frac{\pi_j}{\pi_k}$.
Forventet returtid må være endelig.

Det må finnes minst én lukket klasse, og den er endelig.
Prøv kjeden som veksler mellom 1 og 2. Løs $\pi P=\pi$.
Hva hvis det finnes to absorberende tilstander?
Gang med $P$ én gang til. Hva skjer?
Skiller du mellom kjeden og fordelingen dens?
Hvor stor andel av tiden er kjeden der etter lang tid?
Når $P$ er symmetrisk, er kolonnesummene lik radsummene.
$\frac1{\pi_j}$ er tiden fra $j$ til $j$. Er det det samme som fra $i$?
Sett $\pi=a\nu+(1-a)\rho$ inn i $\pi P$.
Alle tilstander ville hatt samme $\pi_i$. Kan de summere til 1?

Strømmen fra hver tilstand til neste må være den samme rundt hele ringen.
Forventet returtid er uendelig. Hva skjer når du prøver å normere?
Prøv $\mu_i=\frac12\mu_{i-1}+\frac12\mu_{i+1}$.
Krever entydighet at kjeden er aperiodisk?
Sammenlign hvor ofte de to besøkes i det lange løp.
Prøv kjeden som veksler mellom 1 og 2. Hva er $P^2$?
Skill mellom hvilken fordeling hver $X_n$ har, og om de påvirker hverandre.
Strøm fra 1 til 2 er lik strøm tilbake: $\pi_1\alpha=\pi_2\beta$.

Finn $\pi_1=\frac{p_{21}}{p_{12}+p_{21}}$ og ta den inverse.
Alt som går inn i 3, kommer fra 2. Skriv alt uttrykt ved $\pi_1$.
Snittbalanse gir $\pi_{k+1}=\frac12\pi_k$. Summen skal være 1.
Hver blanding $a\nu+(1-a)\rho$ er også invariant. Hvilket alternativ har $\pi_1=\pi_2$?
Alderen er 0 rett etter et bytte. Hvor ofte skjer det?
Legg sammen de to $\pi$-ene og bruk returtid for gruppen.

$\pi$ skal være en fordeling. Hva må tallene oppfylle?
$\pi_i$ er den inverse av returtiden.
Like mye går hver vei når ratene er like.
Hva betyr det at en fordeling er invariant?
Den finnes alltid når kjeden er endelig. Kan det være flere når kjeden er irredusibel?
$\pi_1$ er andelen tid i 1.
Balanseligningene er avhengige av hverandre, så én er overflødig. Hva mangler du da?
Sannsynligheten for å være i $i$ og så gå til $j$.

Hva er $\pi$ i de transiente tilstandene? Hvor mange lukkede klasser er det?
Prøv $\pi PR$ og $\pi(aP+bR)$. Hva hvis valget av matrise avhenger av hvor kjeden er?
Sett inn i strømmen $\pi_ip_{ij}$. Alle ledd får samme faktor.
Tenk på en stjerne der kjeden må innom sentrum i annethvert steg.
Summen teller alle stegene fra du forlater $k$ til du er tilbake.
$\pi_k=\pi_{k-1}\,p$. Kjenner du igjen fordelingen?

Se på strømmen mellom 1 og 2 og mellom 2 og 3. Kjeden går bare mellom naboer.
Finn $\pi_{\text{regn}}$ fra $\pi_{\text{sol}}\cdot0{,}2=\pi_{\text{regn}}\cdot0{,}4$. Ta den inverse.
En ny regnperiode begynner når kjeden går fra sol til regn. Hvor stor er den strømmen?
Bruk $\frac{\pi_2}{\pi_1}$.
Dette er en gange på en graf som er en vei. $\pi_i$ er proporsjonal med antall naboer.

$\pi_1=\frac{p_{21}}{p_{12}+p_{21}}$. Merk hvilken som står i telleren.
Returtiden er den inverse av $\pi_i$.
$\pi_k=(1-r)r^k$ med $r$ lik opp delt på ned.
Finn $\pi_1$ og gang med $p_{12}$.
For en gruppe: Ta den inverse av samlet $\pi$. For antall besøk: Ta forholdet mellom to $\pi$-er.`,
konvergens: String.raw`Hva må utelukkes for at sannsynlighetene ikke skal veksle for alltid?
Tidsgjennomsnitt jevner ut veksling. Hvilket krav blir da unødvendig?
Man lar to utgaver av kjeden gå samtidig. Hva venter man på?
Den andre egenverdien er $1-\alpha-\beta$.
Kjeden har periode 3. Skill mellom sannsynligheten ved tid $n$ og andelen tid.
Sett $\pi$ inn i $\pi\cdot\frac12(I+P)$. Hva gjør sløyfene med perioden?
Du må først være i 1, og så gå til 2.
Er det banen selv eller sannsynlighetene som stabiliserer seg?

Tenk på kjeden som veksler mellom 1 og 2. Hva er andelen tid i 1?
Tenk på kjeden som veksler mellom 1 og 2. Hva er $p_{11}^{(n)}$?
Grensen avhenger ikke av $i$. Hva er rad $i$ i $P^n$?
Hvilken returtid er mulig med en sløyfe?
Likevekt gjelder fordelingen. Husker kjeden fortsatt hvor den var?
Har starten noe å si når tiden går mot uendelig?
Hver tilstand besøkes bare endelig mange ganger.
Regn ut $\pi\cdot\frac12(I+P)$.
Teoremet sier noe om grensen. Sier det noe om farten?
Returer skjer bare hvert tredje steg, men samlet andel tid er fortsatt $\pi_i$.

Tenk på kjeden som veksler mellom to tilstander. Hvilke egenverdier har den?
Avstanden oppfører seg omtrent som $|\lambda_2|^n$.
Hver klasse har sin egen likevekt. Hva avgjør hvilken klasse kjeden havner i?
Andelen tid er $\frac1{m_i}$, men besøkene kan bare komme hvert $d$-te steg.
Forventet returtid er uendelig, eller retur er ikke sikker. Hva er da andelen tid?
Vei verdiene med hvor stor andel av tiden kjeden er i hver tilstand.
Hva kan gå galt med to kopier av kjeden som veksler mellom 1 og 2?
Hvordan ser radene ut når starten ikke spiller noen rolle?

Gang sannsynligheten for å havne i klassen med likevekten inne i klassen.
Finn $\pi=(0{,}6;0{,}4)$ og ta veid snitt av beløpene.
Ved partallstider kan kjeden bare være i to av nodene.
Avstanden er $0{,}4\cdot0{,}5^n$. Prøv deg frem med $n$.
Finn strømmen fra 1 til 2. Hvor stor er strømmen tilbake?
Se på resten ved deling med 4. Det er en irredusibel, aperiodisk kjede med symmetri.

Konvergensteoremet gir svaret direkte.
Rad $i$ er fordelingen etter $n$ steg fra $i$. Avhenger den av $i$ når $n$ er stor?
Skriv opp de første verdiene for $n=0,1,2,3$.
Hva gir returtid 1?
Hva er $\pi_i$ i det lange løp?
Kjeden forlater tilstanden for godt før eller siden.
Den andre egenverdien er $1-p_{12}-p_{21}$. Regn den ut.
Glemmer kjeden hvor den startet?

Hvor mange ganger besøkes hver enkelt tilstand?
Snittet over en hel periode jevner ut vekslingen.
Kan ett steg til med samme regler gjøre fordelingen mer ulik likevekten?
Den egenverdien som dør ut saktest, bestemmer. Hvilken utenom 1 har størst absoluttverdi?
Tenk på en kjede og den late utgaven av den.
For stor $n$ har kjeden glemt starten. Hva er kovariansen mellom uavhengige variabler?

$p_{12}^{(n)}=\pi_2(1-\lambda^n)$ med $\lambda=1-p_{12}-p_{21}$.
Finn sannsynligheten for å ende i 1. Fra 2 er den $\frac13$.
Vei belønningene med $\pi$.
Likevekten er $\frac16$, men ved partallstider er bare halvparten av nodene mulige.
Avstanden ganges med $1-p_{12}-p_{21}=0{,}5$. Hvilken potens av 2 er omtrent 1000?

Vei beløpene med $\pi$.
Alle noder er like. Andelen tid påvirkes ikke av perioden.
Med et partall noder kan kjeden bare være i halvparten av dem ved partallstider.
Gang sannsynligheten for å havne i klassen med likevekten inne i den.
Løs $\lambda^n\le\frac1{1000}$ med logaritmer, og rund opp.`,
reversibilitet: String.raw`Strømmen skal være like stor hver vei mellom to tilstander.
Skill mellom de to egenskapene: Detaljert balanse er sterkere enn $\pi P=\pi$.
$\pi_i$ er graden delt på summen av alle gradene. Hver kant teller to ganger der.
Kjeden blir stående. Skal det steget telles?
Se på akseptbrøken. Hva forkortes bort?
Snu strømmen: $\pi_j\hat p_{ji}$ skal være lik $\pi_ip_{ij}$.
Hver gang kjeden krysser en grense oppover, må den også krysse den nedover.
Små skritt endrer $\pi$ lite. Hva skjer med akseptraten, og hvor langt kommer kjeden?

Summer $\pi_ip_{ij}=\pi_jp_{ji}$ over alle $i$.
Tenk på en ring der kjeden helst går med klokka.
Strømmen fra 1 til 2 må være lik strømmen tilbake. Finnes det andre strømmer?
Kjeden kan bare gå mellom naboer. Hvordan er strømmen over hver grense?
Hva skjer med konstanten i forholdet $\frac{\pi_j}{\pi_i}$?
Hva ville skje med tiden i tilstander med høy $\pi$?
$\pi_i$ er proporsjonal med graden.
Sett uniform $\pi$ inn i detaljert balanse.
Sett tallene inn i $\pi_ip_{ij}=\pi_jp_{ji}$.
Neste verdi ligger ofte nær den forrige, eller er lik.

Sammenlign en rundtur den ene veien med den samme rundturen motsatt vei.
Sett uniform $\pi$ inn i detaljert balanse.
I en vanlig graf teller du kanter. Hva teller du når kantene har vekt?
Brøken har «tilbake» i telleren og «frem» i nevneren.
Spill filmen baklengs. Endres andelen tid i hver tilstand?
Matrisen kan gjøres symmetrisk ved å skalere med $\sqrt{\pi_i}$. Hva vet du om symmetriske matriser?
Et tre har ingen løkker. Hva sier det om strømmen over hver kant?
Forholdet $\frac{\pi_j}{\pi_i}$ er større enn 1. Hva blir minimum av det og 1?

Regn ut gradene: sentrum har 5, og hvert blad har 1. Hva er summen?
Finn $\pi$ i bladet og ta den inverse.
Forslaget til 2 kommer med sannsynlighet $\frac12$. Hvor ofte godtas det når målet er lavere?
Kjeden blir i 3 bare når et forslag avvises. Regn avvisning for begge forslagene.
Se på kolonnesummene for likevekten, og på en runde hver vei for reversibilitet.
Returtiden er summen av gradene delt på graden til ruten. Hvor mange trekk har springeren fra hjørnet?

Hvilken ligning må gjelde for hvert par av tilstander?
Summer ligningen over $i$. Hva står igjen?
Noder med mange naboer besøkes oftere.
Hva gjør du når du ikke kan regne ut normeringskonstanten?
Akseptsannsynligheten er forholdet mellom ny og gammel $\pi$.
Hva blir graden delt på summen når alle er like?
Tenk på en film av kjeden.
Hver kant har to ender.

Hvor starter kjeden, og hvor lang tid tar det å glemme det?
Med to tilstander må antall hopp hver vei være nesten like.
Sett detaljert balanse inn to ganger, via en mellomtilstand.
Når $\pi$-ene er like, står du igjen med $\frac{q_{ji}}{q_{ij}}$.
Sett tallene inn i detaljert balanse for paret.
Skill mellom riktig fordeling for hver trekning og uavhengighet mellom dem.

Gradene er 1, 2, 2, 1. Returtiden er summen delt på graden.
Hjørne A har fått en ekstra kant. Finn graden og summen av alle grader.
Fra 2 foreslås alltid 1. Hvor ofte avvises det?
Legg sammen vektene på kantene ut fra 3, og del på to ganger summen av alle vektene.
Bruk detaljert balanse over hver grense, og uttrykk $\pi_0$ og $\pi_2$ ved $\pi_1$.

Graden delt på to ganger antall kanter.
Forholdet mellom ny og gammel, men aldri over 1.
Returtid er to ganger antall kanter delt på graden.
Løs $\pi_1p_{12}=\pi_2p_{21}$ for $p_{21}$.
Summen av vektene ut fra 2, delt på to ganger summen av alle vektene.`,
forgrening: String.raw`Hvor mange barn får hvert individ i snitt, sammenlignet med 1?
$s=1$ er alltid en løsning. Er det alltid den du skal ha?
Løs $s=0{,}2+0{,}8s^2$. Du vet at $s=1$ er en rot.
Hver av de tre slektene må dø ut, og de er uavhengige.
Betinge på første generasjon. Hvordan henger $G_n$ sammen med $G$?
Forventningen ganges med $\mu$ i hver generasjon.
Kan slekten dø ut hvis alle får minst ett barn?
Slekten kan ikke holde seg på et fast antall for alltid.

Hva hvis stamfaren ikke får barn?
Når kan antallet gå ned til 0?
Hva skjer med $\mu^n$?
Sett inn $s=1$ i $G$.
Sannsynligheten for utdøing senest i generasjon $n$ vokser fra 0 opp mot $q$. Hvilken løsning møter den først?
Hver av de to slektene må dø ut, uavhengig av hverandre.
Snittet kan holdes oppe av noen få store slekter mens de fleste er døde.
Slekten kan dø ut allerede i første generasjon.
Finnes det to fordelinger med samme snitt, men ulik $p_0$?
Hva trenger du å vite om fortiden for å finne neste generasjon?

Hva er $1^n$? Og hva sier teoremet om utdøing når $\mu\le1$?
Hver generasjon legger til like mye varians når $\mu=1$.
Betinge på generasjon $n$: Hvert individ får barn etter $G$. Hva settes inn i hva?
Summer $1+\mu+\mu^2+\dots$
Tegn grafen til $G$ og linjen $y=s$. Hvordan krysser $G$ linjen i $q$?
$\mathbb E[X_n]=\mathbb E[X_n\mid X_n>0]\,\mathbb P(X_n>0)$.
Bayes: Med $k$ barn må alle $k$ slektene dø ut. Del på $q$.
Les av $p_1$ fra $G$. Hvor mange barn får hvert individ?

Løs $s=\frac14+\frac14s+\frac12s^2$. Faktoriser ut $(s-1)$.
Regn ut $G(0)$, og sett det inn i $G$ en gang til.
$G(s)=\frac{1/3}{1-2s/3}$. Løs $s=G(s)$.
Summer forventet antall i alle generasjoner som en geometrisk rekke.
Bruk $\operatorname{Var}(X_{n+1})=\sigma^2\mathbb E[X_n]+\mu^2\operatorname{Var}(X_n)$ to ganger.
Finn $q$ først. Fordelingen gitt utdøing er $p_kq^{k-1}$.

Det er snittet av antall barn.
Antallet dobles i hver generasjon.
Regn $0\cdot p_0+2\cdot p_2$.
Hva sier teoremet om $\mu$ og 1? Husk grensetilfellet.
Betinge på antall barn hos stamfaren.
Da fikk stamfaren ingen barn.
Alle fire slektene må dø ut.
Kan det komme nye individer når ingen er igjen?

En konveks kurve og en rett linje kan møtes høyst to ganger. Hvilken løsning finnes alltid?
Regn ut $\mathbb E[X_n]$ og del.
Mer varians med samme snitt gir gjerne flere som får ingen barn.
Den som får ett barn, bare utsetter avgjørelsen. Skriv om $s=G(s)$ uten leddet $p_1s$.
Dør slekten ut? Og hva er $1+1+1+\dots$?
Barnebarn er barnas barn. Hva settes inn i hva?

Løs $s=0{,}2+0{,}4s+0{,}4s^2$, der $s=1$ er en rot.
Løs $s^3-2s+1=0$. Del på $(s-1)$.
Finn $\mu=G'(1)$ og ta $\mu^3$. Sett $s=0$ for det andre svaret.
Regn ut $G(G(0))-G(0)$.
Med andel $v$ immune smitter hver $4(1-v)$ nye. Hva må det være under?

Startantallet ganger $\mu$ opphøyd i antall generasjoner.
Med bare 0 eller 2 barn er $q=\frac{p_0}{p_2}$ når $\mu>1$.
Finn $q$, opphøy i antall individer, og ta 1 minus svaret.
Summen av alle generasjoner er $\frac1{1-\mu}$. Trekk fra stamfaren.
Regn ut $G(0)=p_0$, og sett det inn i $G$ en gang til.`,
lagerstyring: String.raw`Når bestiller regelen varer? Se på beholdningen ved slutten av periode $n$.
$g(m)$ måler hvor ofte noe skjer i det lange løp.
Du fyller på tidligere. Hva skjer med antall påfyll og med faren for tomt lager?
Kostnaden er et tidsgjennomsnitt langs kjeden.
Udekket er det kundene ville ha utover det som er på lager.
Lageret fylles opp i alle tilfeller. Har beholdningen fra forrige periode da noe å si?
Hva er beholdningen rett etter påfyll?
Hvilket mål prøver man å gjøre minst mulig i det lange løp?

Sammenlign hvor ofte $X_n\le m$ kan skje når $m$ øker.
Endrer terskelen overgangsmatrisen?
Hvilke beholdninger utløser påfyll når $m=c-1$?
Hva sier ergodeteoremet om starten?
Prøv $b=1$ og etterspørsel 0 eller 2, like sannsynlig.
Hva trenger du for å regne ut $X_{n+1}$? Er det noe fra fortiden utenom $X_n$?
Sjeldne påfyll gir mer tapt salg. Hva koster det?
Hvilket teorem handler om tidsgjennomsnitt?
Tenk på hva som lønner seg når tap er nesten gratis, og når tap er svært dyrt.

Lageret er først fullt, og så kommer etterspørselen. Kan det bli negativt?
Neste beholdning avhenger av nåværende og ny etterspørsel. Hva må gjelde for etterspørselen?
Vei $u(i)$ med andelen tid i hver tilstand.
Når påfyll blir dyrere, vil du gjøre det sjeldnere.
Alt som etterspørres, blir enten solgt eller er udekket.
Sett $m=0$ inn i regelen $X_n\le m$.
Skill mellom konvergens av sannsynligheter og av tidsgjennomsnitt.
Hvis påfyll skjer i en andel $g$ av periodene, hvor langt er det mellom dem?

Påfyll skjer når $X_n=0$, så du trenger $\pi_0$. Sett opp $P$: Radene for 0 og 2 er like.
Med $m=1$ og $c=2$ er lageret alltid fullt ved start. Når er $X_n\le1$?
Udekket skjer bare når perioden starter med 1 på lager og etterspørselen er 2.
Regn kostnaden for hver regel: påfyll ganger 2 pluss tap ganger prisen per tap.
Sett de to kostnadene like: $0{,}45K+0{,}1\cdot10=0{,}75K$.
Ta den inverse av andelen perioder med påfyll.

Hva trenger du å vite før neste periode?
$X_n=1$ er ikke større enn terskelen. Hva skjer da?
Er 3 over terskelen? I så fall fylles det ikke på.
Lageret fylles først til 4. Hvor mye mangler?
Hva skjer med kunder som ikke får varen?
Andel ganger pris.
Større lager dekker flere utfall av etterspørselen.
Du trenger hvor ofte kjeden er i hver tilstand, og hva hver tilstand koster.

I hvilke tilstander starter neste periode med fullt lager?
Kan perioden slutte med fullt lager når noe alltid blir solgt?
Hva må du huske for å vite hva som kommer inn neste periode?
Når påfyll er gratis, hvor ofte vil du fylle?
Dette er ergodeteoremet brukt på kostnaden.
Lageret synker med én per periode fra $c$.

Med $c=1$ fylles det alltid opp når lageret er tomt. Når slutter perioden på 0?
Finn overgangene: fra 0 og fra 1. Perioden slutter aldri på 2.
Udekket skjer når perioden starter med 1 og etterspørselen er 2. Du trenger $\pi_1$.
Hvor ofte svikter den per periode?
Ta med én avis til så lenge $5\,\mathbb P(D\ge n)$ er større enn innkjøpsprisen.

Er beholdningen under terskelen? Fyll i så fall til kapasiteten først, og trekk så fra.
Ta den inverse av andelen.
Du kan selge høyst 1. Når selges det noe?
Regn kostnaden for hver regel og velg den laveste.
Forventet tid er summen av $\mathbb P(\text{lever fortsatt etter }k)=0{,}75^k$ for $k=0$ til 4.`,
poisson: String.raw`Skriv $N_5=N_2+(N_5-N_2)$ og bruk uavhengige tilvekster.
Hver hendelse sorteres med et uavhengig myntkast. Hva vet du om de to typene?
Når antallet er kjent, er alle tidspunkter like sannsynlige.
Hva må ha skjedd innen $t$ hvis hendelse nummer 3 allerede er kommet?
Raten til den første delt på samlet rate. Hva er vinnersjansen med lavest rate?
Betinge på antall: $\mathbb E[N]\operatorname{Var}(Y)+\operatorname{Var}(N)\,\mathbb E[Y]^2$. Begge er $\lambda t$.
Integrer raten fra 0 til 2.
Kan to hendelser komme i et svært lite tidsrom? Sammenlign med $\lambda h$.

Hendelsene i $[0,2]$ teller med i begge.
Mellomtidene er hukommelsesløse.
Hva vet du om forventning og varians i Poissonfordelingen?
Tenk på en prosess slått sammen med en kopi av seg selv.
Hva er mellomtiden nå? Summen av to eksponentialvariabler er ikke eksponentialfordelt.
Er noe tidspunkt mer sannsynlig enn et annet?
Hendelse 3 er ikke kommet ennå. Hvor mange er kommet?
Raten endrer seg med tiden. Er ventetiden da hukommelsesløs?
Hva vet du om antallene av de to typene?
Legg sammen $n$ mellomtider med forventning $\frac1\lambda$.

Gitt antallet er alle tidspunkter like sannsynlige.
Tilveksten er Poissonfordelt med lengden av intervallet. Hvor langt er det?
En lang første ventetid betyr at vi er kommet til et annet tidspunkt, med en annen rate. Hva gjør det med neste ventetid?
Avhenger typen til neste hendelse av hvor lenge du har ventet?
Hver av de $n$ hendelsene havner før $s$ med samme sannsynlighet.
Summen av $n$ uavhengige mellomtider, hver med varians $\frac1{\lambda^2}$.
Uttynning gir to uavhengige prosesser.
Hva kan du si om tiden til neste hendelse når du begynner å se på klokka nå?

Du trenger tre hendelser i løpet av de neste 2 timene, med forventning 4.
Gitt tre ankomster er hver av dem i den første timen med sannsynlighet $\frac13$.
Variansen er rate ganger tid ganger $\mathbb E[Y^2]$. Bruk raten for dem som kjøper.
Finn overlappet mellom $[0,2]$ og $[1,5]$.
Hver hendelse er en buss med sannsynlighet $\frac4{10}$. Hva må de to første være?
Finn forventet antall ved å integrere $2t$ fra 1 til 2.

Fordelingen er oppkalt etter prosessen. Hva er forventningen?
Mellomtiden er hukommelsesløs.
10 minutter er en seksdel av en time.
Ta den inverse av raten og gjør om til minutter.
Finn forventet antall, og bruk $\mathbb P(N=0)=e^{-\text{forventning}}$.
Overlapper intervallene?
Hendelsene fra begge telles.
Behold hver bil med sannsynlighet 0,2.

Hvilken av dem har mellomtider som ikke er eksponentialfordelte?
Se prosessen baklengs. Den er like hukommelsesløs den veien.
Hver av de 4 er i første halvdel med sannsynlighet $\frac12$. Vet du noe om den andre halvdelen når du kjenner den første?
Uttynning med en sannsynlighet som endrer seg. Hva blir raten ved tid $t$?
$\mathbb E[X^2]=\operatorname{Var}(X)+\mathbb E[X]^2$.
Den med rate 3 må vinne først. Så gjenstår klokkene 1 og 2.

$\mathbb E[N\mid N\ge1]=\frac{\mathbb E[N]}{\mathbb P(N\ge1)}$.
Én hendelse i $(0,1]$ og én i $(1,3]$. Gang sammen.
Raten uten innleggelse er $\frac23$ av 6.
Variansen er $10\,\mathbb E[Y^2]$. For eksponentialfordelingen er $\mathbb E[Y^2]=2\cdot3^2$.
De som er der nå, kom i løpet av de siste 5 minuttene.

Gjør om til timer, og bruk $e^{-\lambda t}$.
Din rate delt på summen av ratene.
Gitt antallet er hver kunde i det korte intervallet med sannsynlighet lik andelen av tiden. Bruk binomisk fordeling.
Finn lengden på overlappet mellom $[0,s]$ og intervallet, og gang med raten.
Variansen er rate ganger tid ganger $\mathbb E[Y^2]$. Husk $\mathbb E[Y^2]=\text{forventning}^2+\text{standardavvik}^2$.
Legg sammen variansene $\frac1{\lambda^2}$ for hver mellomtid.
Kundene som kjøper, er en Poissonprosess med lavere rate.
Integrer raten over intervallet.`,
kontinuerlig: String.raw`Diagonalen er minus summen av de andre.
Del raten til 2 på samlet rate ut av 1.
Det er det *siste* lille tidsrommet som deles opp. På hvilken side står da $Q$?
Fordelingen skal ikke endre seg. Hva er da den deriverte av $\pi P(t)$?
Kjeden kan alltid bli stående litt til. Hva gir det for $p_{ii}(t)$?
Andelen tid i $i$ er forventet opphold delt på forventet tid mellom besøk.
Tenk på et lite steg av lengde $\frac1\Lambda$. $P\approx I+hQ$.
Total tid er summen av forventede opphold.

Se på diagonalen. Hvilket fortegn har den?
En rate er ikke en sannsynlighet. Hva betyr «3 per time»?
Hoppkjeden teller besøk, ikke tid. Hva hvis oppholdene er ulike lange?
Er $p_{ii}(t)>0$ for alle $t$?
Tenk på klokker som konkurrerer. Avhenger vinneren av tiden?
Hva skjer med $I+tQ$ når $t$ er stor?
Ratene har en øvre grense når det er endelig mange.
Hva er raten ut av en tilstand du aldri forlater?
Sett $2Q$ inn i $\pi Q=0$.
Dette er Chapman–Kolmogorov i kontinuerlig tid.

Ingen rater ut. Hva blir da diagonalen?
Hoppkjeden teller besøk. Antall besøk er tid delt på gjennomsnittlig opphold $\frac1{q_i}$.
$P(t)=e^{tQ}$. Deriver og sett $t=0$.
$Q$ står på venstre side. Er det da starten eller slutten som deles opp?
Strømmen mellom to tilstander, med rater i stedet for sannsynligheter.
Vent først i $i$. Hvor lenge i snitt? Så hopper kjeden etter hoppkjeden.
Sammenlign $Pv=v$ med $Qv$ når $v$ er en kolonne av enere.
Hva hindrer at hoppene kommer raskere og raskere?

Formen er $\pi_0+(1-\pi_0)e^{-(\text{sum av ratene})t}$.
Andelen nede er reparasjonstid delt på hele syklusen.
Forventet opphold i 1 er $\frac13$. Hvor ofte går kjeden via 2, og hvor lenge blir den der?
Samlet rate ut av 1 bestemmer oppholdet. Bruk $e^{-qt}$.
Andelen tid er opphold delt på en hel runde. Oppholdene er $1$, $\frac12$ og $\frac14$.
Sett opp balanse med 0, 1 og 2 maskiner nede. Svikt: 2 og 1. Reparasjon: 2 og 2.

Oppholdet er hukommelsesløst, med rate lik samlet rate ut.
Raten ut er tallet på diagonalen uten minus. Ta den inverse.
Raten til 3 delt på samlet rate.
Raden skal summere til 0.
Hvor er kjeden etter null tid?
Du ser bare på hoppene, ikke på tiden.
Raten tilbake delt på summen av ratene.
Diagonalen er minus samlet rate ut.

Hva skjer med $\pi Q=0$ når alt ganges med 3? Og med tiden?
Finnes det periodisitet i kontinuerlig tid?
Ett hopp har sannsynlighet omtrent $q_ih$. Hvor stor er sjansen for to?
Matrisen $I+\frac Q\Lambda$ har positive tall på diagonalen. Hva betyr de?
Kjeden er først i $s$, så i $t$ til.
Hoppkjeden teller hopp. Kan tiden mellom dem være svært lang i noen tilstander?

Strøm frem er lik strøm tilbake: $2\pi_1=4\pi_2$.
$\pi_2\left(1-e^{-(\text{sum av ratene})t}\right)$.
Sett $k_1=\frac13+k_2$ og $k_2=\frac13+\frac13k_1$.
Først svikter én av tre, så én av to. Legg sammen de forventede tidene.
En hel runde tar 10 timer. Hvor mange runder er det på et døgn?

Legg sammen ratene ut og ta den inverse.
Raten *inn* til 0 delt på summen av ratene.
$\pi_1\left(1-e^{-(\text{sum av ratene})t}\right)$.
Forventet opphold i 1, pluss sannsynligheten for å gå via 2 ganger oppholdet der.
Fødsels- og dødsprosess med antall nede: Vektene er $1,\ \frac{2\lambda}\mu,\ \frac{2\lambda^2}{\mu^2}$.
Raten til 3 delt på samlet rate ut. Diagonalen gir samlet rate.`,
fodselsdod: String.raw`Strømmen opp fra $n$ skal være lik strømmen ned fra $n+1$.
$L=\frac\rho{1-\rho}$.
Hvor mange kommer per time, og hvor lenge blir hver?
Raten ned fra $n$ er $n\mu$. Produktene gir $\frac{(\lambda/\mu)^n}{n!}$.
Tenk på køen spilt baklengs. Hva er ankomstene da?
Alle tre betjentene kan jobbe samtidig. Hva er største betjeningsrate?
Hvert individ formerer seg med rate $\lambda$, så $m'(t)=\lambda m(t)$.
Navnet står for «Poisson arrivals see time averages».

Hva er $\rho$, og hva blir $\frac\rho{1-\rho}$?
I likevekt må like mange gå ut som kommer inn.
Loven gjelder snitt i det lange løp. Brukes fordelingen til ankomstene i utledningen?
Regn ut $\frac\rho{1-\rho}$ for begge.
Antall i betjening er 1 bare når det er noen der. Hvor stor andel av tiden er det?
Dette er Burkes teorem.
Hvor mange tilstander har kjeden?
En kunde tapes når systemet er fullt. Hva ser en som ankommer?
Strømmen over grensen mellom $n$ og $n+1$ må være lik begge veier.
Kan antallet i en ren fødselsprosess gå ned?

Vektene er produkter av opp-rater delt på ned-rater. Hva må gjelde for å kunne normere?
Summer halen av den geometriske fordelingen $(1-\rho)\rho^k$ fra $n$.
Bruk $L=\frac\rho{1-\rho}$ og Littles lov.
Differansen er tiden hos betjenten.
Tilstandsrommet er endelig.
$\rho$ er den samme. Hva skjer med tidsskalaen?
Hva er $\pi_0$?
Loven gjelder kundene som faktisk er i systemet.

$\mathbb P(\text{minst }n)=\rho^n$.
$W_q=\frac\rho{\mu-\lambda}$. Gjør om til minutter.
Vektene er $1,\rho,\rho^2$. Kunder avvises når det er fullt.
Vektene er $1$, $\frac32$, og deretter ganges det med $\frac34$ for hver.
Plassen er en M/M/1/1-kø med $\mu=3$. Finn andelen som avvises, og gang med raten.
Ubegrenset plass gir Poissonfordeling. Hva er forventet antall?

Forholdet mellom hvor fort det kommer kunder og hvor fort de betjenes.
Finn $\rho$ og bruk $\frac\rho{1-\rho}$.
Køen må betjenes raskere enn den fylles.
Littles lov. Gjør om minutter til timer.
Bare ett individ kommer eller går om gangen.
Det siste tallet står for noe det kan være flere av.
Hvor mange betjenter jobber når det er 5 kunder?
Alle kundene betjenes samtidig.

Regn ut $\frac\rho{1-\rho}$ for begge verdiene.
Tenk på Burkes teorem og køen baklengs.
Forventningen er $\frac1{\mu-\lambda}$. Hvilken hukommelsesløs fordeling har den?
Uansett hvor stor $\lambda$ er, blir $n\mu$ større når $n$ vokser.
Hva skjer med kapasiteten når bare én kunde er der?
Kunden ser systemet i likevekt. Når er det ikke plass?

$(1-\rho)\rho^n$ med $n=1$.
$L_q=\frac{\rho^2}{1-\rho}$.
Vektene er $1,\ 2,\ \frac{2\cdot2}{1\cdot2}$. Andelen avviste er andelen fullt.
Tre uavhengige slekter, hver med forventning $e^t$.
Opp og ned har samme rate. Hva blir da vektene på $0,1,2,3$?

Finn $\rho=\frac\lambda\mu$ og bruk $\frac\rho{1-\rho}$.
Littles lov, med tiden i timer.
«Mer enn $n$» betyr minst $n+1$. Bruk $\rho$ opphøyd i det.
Vektene er $1,\rho,\rho^2$. Andelen avviste er vekten for fullt delt på summen.
Med $r=\frac\lambda{2\mu}$ er $\pi_0=\frac{1-r}{1+r}$.
Hvert startindivid gir en egen slekt med forventning $e^{\lambda t}$.
Vektene er $1,\ \frac{\lambda_0}{\mu_1},\ \frac{\lambda_0\lambda_1}{\mu_1\mu_2}$. $\pi_0$ er 1 delt på summen.`,
fornyelse: String.raw`Har det kommet minst $n$ innen $t$? Når kom da nummer $n$?
Hvor mange intervaller på 4 får plass per tidsenhet?
Snitt per syklus: det du tjener og tiden det tar.
$m$ står for snittet av antallet.
Et tilfeldig tidspunkt treffer lettest noen intervaller mer enn andre. Hvilke?
Lange intervaller teller mer, så andremomentet må inn. Hva blir svaret når alle er like lange?
Hvilken mellomtid er hukommelsesløs?
Hva er det første som skjer, og hva skjer etterpå?

Hva kalles prosessen når mellomtidene er hukommelsesløse?
Er snittet av en brøk det samme som brøken av snittene?
Hva kreves for fornyelse med belønning: uavhengighet mellom sykluser, eller inne i dem?
Prøv med svært ulike mellomtider. Hvilke intervaller treffer du oftest?
Bruk at fordelingen er hukommelsesløs, eller regn $\frac{\mathbb E[\tau^2]}{2\,\mathbb E[\tau]}$.
Minst $n$ fornyelser innen $t$ betyr at den $n$-te er kommet.
Er en gammel komponent dårligere enn en ny når levetiden er hukommelsesløs?
Bruk store talls lov på $S_n$.
Hva om du står midt i et intervall? Når er resten fordelt som et nytt intervall?
Hva sier den sterke Markovegenskapen om tiden mellom besøkene?

Teoremet handler om forventet antall per tid.
Langt ute er tettheten av fornyelser konstant. Hvor mange får plass i lengden $h$?
Regn bakover og fremover fra $t$. Hver del er eksponentialfordelt.
Hvilket antall kan du avgjøre uten å se fremover? Du må se den første fornyelsen *etter* $t$.
Bruk Walds ligning med stoppetiden $N(t)+1$.
Se på $\frac{\mathbb E[\tau^2]}{2\,\mathbb E[\tau]}$. Hva gjør mer varians med telleren?
Hva må være uavhengig: ting i samme syklus, eller ulike sykluser?
Store talls lov: Hva skjer med $S_n$ når $n$ vokser?

Finn $\mathbb E[\tau]=1$ og $\mathbb E[\tau^2]=\frac43$, og bruk $\frac{\mathbb E[\tau^2]}{2\,\mathbb E[\tau]}$.
$\mathbb E[\tau]=15$ og $\mathbb E[\tau^2]=250$.
Tid av delt på hele syklusen.
Forventet kostnad delt på forventet lengde. Delen svikter før 1 år med sannsynlighet $\frac12$.
En syklus er låst tid pluss forventet ventetid på neste partikkel.
Betinge på første fornyelse: $m(t)=t+\int_0^tm(u)\,du$ for $t\le1$. Løs ved å derivere.

Legg sammen de $n$ første mellomtidene. Hva får du?
Del tiden på forventet mellomtid.
Etter hver fornyelse starter alt på nytt, på samme måte.
Del belønning på tid.
Tid oppe delt på hele syklusen.
Er det et antall eller et tidspunkt?
Du er like gjerne tidlig som sent i intervallet, og alle er like lange.
Se bakover fra $t$.

Se på formelen for forventet ventetid. Hvilke to momenter er med?
Hva er $\frac1{\mathbb E[\tau]}$ når forventningen er uendelig?
Hva sier den sterke Markovegenskapen om tiden mellom besøkene?
Halvparten av intervallene er lange, men de dekker mer tid. Vei med lengden.
Nøyaktig $n$ er minst $n$, men ikke minst $n+1$.
Lange intervaller har større sjanse for å dekke $t$.

$\mathbb E[\tau]=4$ og $\mathbb E[\tau^2]=20$. Bruk $\frac{\mathbb E[\tau^2]}{2\,\mathbb E[\tau]}$.
Én syklus er tur pluss ventetid. Hvor mange sykluser er det i timen?
Tiden er $\min(T,2)$. Integrer $\mathbb P(T>t)$ fra 0 til 2.
$S_{100}$ er omtrent normalfordelt med forventning 500 og standardavvik $2\cdot10$.
Hva er forventningen til en Gamma(2, $\lambda$)?

Tid nede delt på hele syklusen.
Belønning delt på hele sykluslengden, også pausen.
Regn ut $\mathbb E[\tau]$ og $\mathbb E[\tau^2]$, og bruk $\frac{\mathbb E[\tau^2]}{2\,\mathbb E[\tau]}$.
Vei hvert intervall med lengden: lang delt på summen av kort og lang.
Kostnad per syklus delt på forventet $\min(T,a)$. Med uniform levetid på $[0,b]$ er den $a-\frac{a^2}{2b}$.
Én syklus er levetid pluss leveringstid.
Du kan komme til 2 på to måter: med to korte eller én lang.`,
brownsk: String.raw`Skriv $B_7=B_3+(B_7-B_3)$. Tilveksten er uavhengig av $B_3$.
Variansen til $B_t$ er $t$. Hva er standardavviket?
Variansen etter $\frac t{\Delta t}$ skritt skal være $t$. Hvordan må $\Delta x$ velges?
Refleksjonsprinsippet: Etter at nivået er nådd, er det like sannsynlig å ende over som under.
Nivået nås sikkert, men hva er forventet tid?
Som spillerens ruin: Avstanden til det andre nivået delt på hele avstanden.
Bruk den momentgenererende funksjonen til $N(0,t)$.
Regn ut variansen til $\frac13B_{9t}$.

Sammenlign variansene.
Hva skjer med tilvekstene når du skifter fortegn? Er normalfordelingen symmetrisk?
Overlapper intervallene $[0,2]$ og $[1,3]$?
Kan den hoppe?
Stigningstallet over et lite tidsrom $h$ er omtrent $\frac{\sqrt h}h$. Hva skjer når $h\to0$?
Bruk refleksjonsprinsippet og la $t\to\infty$.
Hvilken forventet tid har den symmetriske gangen til nivå 1?
Hva gjør $e^{\sigma B_t}$ med positive og negative utslag? Regn ut $\mathbb E[e^{\sigma B_t}]$.
Husk kovariansen mellom $B_1$ og $B_2$.
Variansen er $t(1-t)$ på $[0,1]$.

Tilveksten fra $s$ til $t$ har forventning 0, og er uavhengig av $B_s$.
Hver kvadrert tilvekst har forventning lik lengden av biten. Hva blir summen?
Banen har ingen hopp, men er svært ujevn i alle skalaer.
Standardavviket til $\frac{B_t}t$ er $\frac1{\sqrt t}$.
Sammenlign med symmetrisk gange mellom to grenser: avstand ganger avstand.
Hvis nivået er nådd innen $t$, hvor høyt har den da vært?
Sjekk ikke bare fordelingen ved hvert tidspunkt, men også om tilvekstene er uavhengige.
Legg til en konstant og skaler en normalfordelt variabel.

$1+2+2\operatorname{Cov}(B_1,B_2)$.
Korrelasjonen er $\frac1{\sqrt2}$. Bruk $\frac14+\frac{\arcsin\rho}{2\pi}$.
Midt mellom 0 og 2 er forventningen halvveis. Variansen er $\frac{s(t-s)}t$.
Refleksjon: $2\,\mathbb P(B_4\ge2)$. Standardavviket til $B_4$ er 2.
$\mathbb E[e^{B_t}]=e^{t/2}$.
$B_3-1$ er $N(0,2)$. Hvor mange standardavvik er det ned til 0?

Forventningen er 0. Hva er variansen til $B_t$?
Hvor starter en standard Brownsk bevegelse?
Er opp og ned like sannsynlig?
Variansen er lengden på tidsintervallet.
Overlapper intervallene $[0,2]$ og $[3,7]$?
Fordelingen er symmetrisk om 0.
Ta kvadratroten av tiden.
La $t\to\infty$ i refleksjonsprinsippet.

Banen svinger voldsomt i alle skalaer, også helt inntil 0.
Sammenlign $2t$ med $B_t$, som er av størrelse $\sqrt t$.
Bruk refleksjonsprinsippet: $2\,\mathbb P(B_t\ge a)$. Hva annet har den halen?
Del en $N(0,t)$-variabel på standardavviket sitt.
Skriv $B_t=B_s+(B_t-B_s)$ og regn ut $\mathbb E[B_s^2]$.
Bruk den momentgenererende funksjonen til en normalfordelt variabel.

$4\operatorname{Var}(B_1)+\operatorname{Var}(B_3)-4\operatorname{Cov}(B_1,B_3)$.
Avstanden til det andre nivået delt på hele avstanden.
Avstand ned ganger avstand opp.
Skriv om til $\Phi(1)-\Phi(-1)$.
Forventningen er $\frac st$ av sluttverdien, og variansen er $\frac{s(t-s)}t$.

Kovariansen er den minste av de to tidene.
Bare leddet med $B_t$ gir varians. Kvadrer koeffisienten.
Avstanden til det andre nivået delt på hele avstanden.
Forventningen er $\frac st$ av sluttverdien, og variansen er $\frac{s(t-s)}t$.
Refleksjon: $2\,(1-\Phi)$.
Standardavviket er koeffisienten ganger $\sqrt t$.
$e^{\sigma^2t/2}$ med riktig $\sigma$ og $t$.`
};
for (const m in QHINT) QHINT[m] = QHINT[m].split('\n\n').map(g => g.split('\n'));
