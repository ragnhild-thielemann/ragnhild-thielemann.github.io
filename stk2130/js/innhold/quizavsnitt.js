/* Testspørsmål per fagavsnitt. Fire linjer per spørsmål: spørsmål (* foran er vanskelig), alternativer skilt med ¦ (det riktige først), forklaring, hint.
   Nye spørsmål legges sist i avsnittet, siden plassen er id-en. SEKTEMA sier hvilket avsnitt hvert tema i quiztema.js hører til. */
window.SEKTEMA = {
  grunnlag: { b: '1.3', v: '1.3', e: '1.5', s: '1.6', g: '1.6', f: '1.4', d: '1.1' }, markovkjeder: { m: '2.1', p: '2.2', n: '2.3', t: '2.4', b: '2.1' },
  treffetider: { k: '3.1', p: '3.1', h: '3.2', t: '3.2', r: '3.4', g: '3.5', m: '3.2' }, rekurrens: { d: '4.2', k: '4.3', s: '4.1', b: '4.2', g: '4.4', n: '4.3' },
  stasjonaer: { d: '5.1', e: '5.4', r: '5.3', b: '5.2', s: '5.3', u: '5.3' }, konvergens: { k: '6.1', p: '6.2', f: '6.1', e: '6.4', l: '6.3' },
  reversibilitet: { d: '7.1', g: '7.2', m: '7.3', c: '7.3', r: '7.1' }, forgrening: { u: '8.3', q: '8.3', m: '8.1', g: '8.2', t: '8.1' },
  lagerstyring: { b: '9.1', p: '9.1', u: '9.2', k: '9.2' }, poisson: { a: '10.3', m: '10.2', k: '10.1', u: '10.4', g: '10.5', s: '10.6', i: '10.6', c: '10.3' },
  kontinuerlig: { q: '11.1', h: '11.2', p: '11.3', l: '11.4', t: '11.5', e: '11.6' }, fodselsdod: { b: '12.1', m: '12.2', w: '12.2', k: '12.2', s: '12.2', y: '12.4', a: '12.3' },
  fornyelse: { n: '13.1', l: '13.2', b: '13.2', v: '13.3', u: '13.2', m: '13.1' }, brownsk: { f: '14.2', c: '14.3', b: '14.1', t: '14.4', m: '14.4', g: '14.3', e: '14.5', s: '14.1' } };
window.QAVSNITT = {};
String.raw`
@1.1
I snitt kommer det 2 e-poster per time, uavhengig av hverandre. Hvilken fordeling har antallet på 3 timer?
Poisson(6) ¦ Poisson(2) ¦ Binomisk(3; 2) ¦ $\text{Exp}(6)$
Antall hendelser i et tidsrom er Poissonfordelt, og forventningen er rate ganger tid: $2\cdot3=6$.
Teller du hendelser, eller måler du en ventetid?
Hvilken størrelse er kontinuerlig fordelt?
Tiden til neste kunde ¦ Antall kunder i løpet av en time ¦ Antall forsøk til første suksess ¦ Antall kron i ti kast
En ventetid kan ha alle positive verdier. De tre andre er antall, altså heltall.
Hvilken av dem kan være 2,37?
$X\sim\text{Poisson}(3)$. Hva er $\mathbb P(X=0)$?
$e^{-3}$ ¦ $1-e^{-3}$ ¦ $3e^{-3}$ ¦ $\tfrac13$
$\mathbb P(X=k)=e^{-3}\frac{3^k}{k!}$, og både $3^0$ og $0!$ er 1.
Sett $k=0$ i Poissonformelen.
*$X\sim\text{Poisson}(2)$ og $Y\sim\text{Poisson}(3)$ er uavhengige. Hva er $\mathbb P(X+Y=1)$?
$5e^{-5}$ ¦ $6e^{-5}$ ¦ $2e^{-2}+3e^{-3}$ ¦ $e^{-5}$
Summen er Poisson(5), og $\mathbb P(1)=5e^{-5}$.
Hva er fordelingen til summen av to uavhengige Poissonvariabler?
*Binomisk$(1000;0{,}002)$ ligner mest på …
Poisson(2) ¦ Poisson(0,002) ¦ Normalfordelingen med varians 2000 ¦ $\text{Exp}(2)$
Med mange forsøk og liten sannsynlighet er antallet omtrent Poisson med forventning $np=2$.
Mange forsøk, sjeldne suksesser. Hva er forventet antall?
*$X$ er geometrisk på $\{1,2,\dots\}$ med $p=\frac14$. Hva er $\operatorname{Var}(X)$?
12 ¦ 4 ¦ 16 ¦ $\tfrac3{16}$
$\frac{1-p}{p^2}=\frac{3/4}{1/16}=12$.
Variansen er $\frac{1-p}{p^2}$.
*$X$ er antall forsøk til første suksess, med $p=\frac14$. Hva er $\mathbb P(X>3)$?
$\tfrac{27}{64}$ ¦ $\tfrac{37}{64}$ ¦ $\tfrac9{64}$ ¦ $\tfrac34$
De tre første må mislykkes: $\left(\frac34\right)^3$.
Hva må skje i de tre første forsøkene?
*$X$ er Poissonfordelt med $\mathbb P(X=0)=0{,}05$. Omtrent hva er $\mathbb EX$?
3 ¦ 20 ¦ 0,95 ¦ 1
$e^{-\lambda}=0{,}05$ gir $\lambda=-\ln0{,}05\approx3$.
Skriv $\mathbb P(X=0)$ ved hjelp av $\lambda$.
@1.2
Hva er en stokastisk prosess?
En samling stokastiske variabler, én for hvert tidspunkt ¦ En stokastisk variabel med kjent fordeling ¦ En funksjon uten tilfeldighet ¦ En følge av uavhengige variabler
$X_t$ er en stokastisk variabel for hver $t$. De er vanligvis avhengige av hverandre.
Hva får du når du fryser tiden?
Hva er en bane (realisasjon) av prosessen?
En funksjon av tiden, for ett bestemt utfall ¦ Fordelingen til $X_t$ ved én tid ¦ Forventningen som funksjon av tiden ¦ Mengden av mulige verdier
Holder du utfallet fast og lar tiden gå, får du én bane. Den er det du ser i en simulering.
Tenk på det du ser når du kjører en simulering én gang.
Antall kunder i en butikk til enhver tid mellom kl. 9 og 17. Hva slags prosess er det?
Kontinuerlig tid, diskret tilstandsrom ¦ Diskret tid, diskret tilstandsrom ¦ Kontinuerlig tid, kontinuerlig tilstandsrom ¦ Diskret tid, kontinuerlig tilstandsrom
Tiden er et intervall, og antallet er et heltall.
Spør om tiden og verdiene hver for seg.
Brownsk bevegelse har …
kontinuerlig tid og kontinuerlig tilstandsrom ¦ diskret tid og kontinuerlig tilstandsrom ¦ kontinuerlig tid og diskret tilstandsrom ¦ diskret tid og diskret tilstandsrom
$B_t$ er definert for alle $t\ge0$ og kan ha alle reelle verdier.
Kan $B_t$ være 0,3718? Og er $B_{1{,}5}$ definert?
*To prosesser har samme fordeling for $X_n$ ved hver $n$. Hva kan du si?
De kan likevel være helt ulike prosesser ¦ De er samme prosess ¦ De har samme baner ¦ Begge er Markovkjeder
Hvordan verdiene ved ulike tider henger sammen, er også en del av prosessen. Samme kast om igjen og nye kast hver gang er et eksempel.
Sammenlign ett kast som gjentas for alltid, med et nytt kast hver gang.
*$S_n$ er en gange med skritt $+1$ og $-1$, sannsynlighet $\frac12$ hver. Hva er $\operatorname{Cov}(S_3,S_7)$?
3 ¦ 0 ¦ 7 ¦ 21
$S_7=S_3+(S_7-S_3)$. Tilveksten er uavhengig av $S_3$, så kovariansen er $\operatorname{Var}(S_3)=3$.
Del opp $S_7$ i det som har skjedd ved tid 3, og resten.
Du holder tiden $t$ fast i en stokastisk prosess. Hva er $X_t$ da?
En stokastisk variabel ¦ Et fast tall ¦ En bane ¦ En funksjon av tiden
Ved fast tid varierer bare utfallet. Det er nettopp en stokastisk variabel.
Hva varierer fortsatt når tiden er låst?
$X_n$ er antall seire etter $n$ kamper. Hva slags prosess er det?
Diskret tid og diskret tilstandsrom ¦ Kontinuerlig tid og diskret tilstandsrom ¦ Diskret tid og kontinuerlig tilstandsrom ¦ Kontinuerlig tid og kontinuerlig tilstandsrom
Kampnummeret er et helt tall, og det er antall seire også.
Se på $n$ først, og så på verdiene.
En gange starter i 0 og har skritt $\pm1$. Hvilke verdier kan $S_3$ ha?
$-3,-1,1,3$ ¦ $-3,-2,-1,0,1,2,3$ ¦ $0,1,2,3$ ¦ $-2,0,2$
Etter et odde antall skritt er posisjonen odde.
Hva skjer med partall og oddetall for hvert skritt?
*En gange starter i 0 og går opp med 0,6 og ned med 0,4. Hva er $\mathbb E S_{50}$?
10 ¦ 0 ¦ 30 ¦ 50
Hvert skritt har forventning $0{,}6-0{,}4=0{,}2$, og $50\cdot0{,}2=10$.
Finn forventningen til ett skritt.
*En symmetrisk gange med skritt $\pm1$ starter i 0. Hva er $\mathbb P(S_4=0)$?
$\tfrac38$ ¦ $\tfrac12$ ¦ $\tfrac14$ ¦ $\tfrac1{16}$
Det må være to opp og to ned. $\binom42=6$ av 16 like sannsynlige veier gjør det.
Hvor mange opp-skritt må det være?
*$\mathbb E X_n=0$ for alle $n$. Hva sier det om én enkelt bane?
Lite, for banen kan havne langt fra 0 ¦ Banen er 0 hele tiden ¦ Banen ender i 0 ¦ Banen krysser 0 i annethvert steg
Forventningen er et snitt over mange baner. En symmetrisk gange har forventning 0, men spredningen vokser som $\sqrt n$.
Tenk på en symmetrisk gange etter 10 000 skritt.
@1.3
$\mathbb E[X\mid Y=1]=4$, $\mathbb E[X\mid Y=2]=10$ og $\mathbb P(Y=1)=\frac23$. Hva er $\mathbb E[X]$?
6 ¦ 7 ¦ 8 ¦ 14
$\frac23\cdot4+\frac13\cdot10=6$.
Vei de to forventningene med sannsynlighetene.
Hva er $\mathbb E[g(Y)X\mid Y]$?
$g(Y)\,\mathbb E[X\mid Y]$ ¦ $\mathbb E[g(Y)]\,\mathbb E[X]$ ¦ $g(X)\,\mathbb E[Y\mid X]$ ¦ $g(Y)\,X$
Når $Y$ er kjent, er $g(Y)$ et vanlig tall og kan settes utenfor.
Hva er tilfeldig når du allerede kjenner $Y$?
$X$ og $Y$ er uavhengige. Hva er $\mathbb E[X\mid Y]$?
$\mathbb E[X]$ ¦ $X$ ¦ $Y$ ¦ 0
$Y$ gir ingen informasjon om $X$, så den beste gjetningen er fortsatt $\mathbb E[X]$.
Hjelper det å kjenne $Y$?
*En boks velges tilfeldig. Boks 1 har 1 rød av 4 kuler, og boks 2 har 3 røde av 4. Du trekker rødt. Hva er sannsynligheten for boks 2?
$\tfrac34$ ¦ $\tfrac12$ ¦ $\tfrac38$ ¦ $\tfrac13$
Bayes: $\frac{\frac12\cdot\frac34}{\frac12\cdot\frac14+\frac12\cdot\frac34}=\frac34$.
Hvor stor del av de røde trekkene kommer fra boks 2?
*$Y$ er 0 eller 1 med $\frac12$ hver. Gitt $Y$ har $X$ forventning $10Y$ og varians 4. Hva er $\operatorname{Var}(X)$?
29 ¦ 4 ¦ 25 ¦ 104
$\mathbb E[\operatorname{Var}]=4$ og $\operatorname{Var}(10Y)=100\cdot\frac14=25$.
Total varians har to ledd. Hva er variansen til $10Y$?
*Hva er $\mathbb E[\mathbb E[X\mid Y,Z]\mid Y]$?
$\mathbb E[X\mid Y]$ ¦ $\mathbb E[X\mid Y,Z]$ ¦ $\mathbb E[X\mid Z]$ ¦ $\mathbb E[X]$
Tårnegenskapen: Den minste informasjonsmengden vinner. Du tar snittet over $Z$ når $Y$ er kjent.
Hva er fortsatt kjent når du er ferdig med å ta snitt?
@1.4
Hva er grunnideen i førstestegsmetoden?
Betinge på hva som skjer i første steg, og bruke at situasjonen starter på nytt ¦ Simulere mange ganger og ta snittet ¦ Regne ut alle mulige baner ¦ Finne fordelingen etter uendelig lang tid
Etter første steg står du i en situasjon av samme type. Det gir ligninger for de ukjente.
Hva vet du etter ett steg?
Et forsøk lykkes med sannsynlighet $p$. La $x$ være forventet antall forsøk. Hvilken ligning gjelder?
$x=1+(1-p)x$ ¦ $x=p+(1-p)x$ ¦ $x=1+px$ ¦ $x=(1-p)(1+x)$
Du bruker alltid ett forsøk. Med sannsynlighet $1-p$ er du tilbake ved start.
Hva koster første forsøk, og når må du begynne på nytt?
$x=3+\frac12x$. Hva betyr 3-tallet i en slik ligning for forventet tid?
Forventet tid som går før du enten er ferdig eller tilbake ved start ¦ Sannsynligheten for å bli ferdig ¦ Antall tilstander ¦ Forventet tid totalt
Ligningen sier: Først går det 3 i snitt, og med sannsynlighet $\frac12$ må du begynne på nytt.
Løs ligningen og se hvilken rolle 3 spiller.
*Du kaster en terning til du får en sekser. Får du en ener, må du betale 1 kr. Hva betaler du i snitt?
1 ¦ $\tfrac16$ ¦ 6 ¦ $\tfrac56$
$b=\frac16\cdot1+\frac56b$ gir $b=1$. Enere og seksere er like vanlige.
La $b$ være svaret, og betinge på første kast.
*A og B kaster terning annenhver gang, og A begynner. Den første som får en sekser, vinner. Hva er sannsynligheten for at A vinner?
$\tfrac6{11}$ ¦ $\tfrac12$ ¦ $\tfrac16$ ¦ $\tfrac5{11}$
$p=\frac16+\frac{25}{36}p$ gir $p=\frac{1/6}{11/36}=\frac6{11}$.
Hva må skje for at A skal stå i samme situasjon igjen?
*Du kaster en mynt til du har fått både kron og mynt. Forventet antall kast?
3 ¦ 2 ¦ 4 ¦ 2,5
Første kast gir det ene utfallet. Deretter venter du i snitt 2 kast på det andre.
Hva gjenstår etter første kast?
$x=2+0{,}75x$. Hva er $x$?
8 ¦ 2,67 ¦ 2,75 ¦ 1,5
$0{,}25x=2$, så $x=8$.
Samle $x$ på én side.
Et forsøk tar 3 minutter og lykkes med sannsynlighet 0,2. Hvor lenge holder du på i snitt til det lykkes?
15 minutter ¦ 5 minutter ¦ 3,6 minutter ¦ 12 minutter
$x=3+0{,}8x$ gir $x=15$.
Hvor mange forsøk trengs i snitt?
Når kan du sette inn samme $x$ på høyre side av ligningen?
Når situasjonen etter første steg er lik den du startet i ¦ Når første steg lykkes ¦ Når $x$ er et helt tall ¦ Når stegene er avhengige
Da har resten samme fordeling som hele forsøket, og dermed samme forventning.
Hva betyr det å starte på nytt?
*Forventet antall myntkast til du får to kron på rad?
6 ¦ 4 ¦ 8 ¦ 3
La $a$ gjelde fra start og $b$ etter én kron. $a=1+\frac12a+\frac12b$ og $b=1+\frac12a$ gir $a=6$.
Du trenger én ukjent til: Etter én kron er du ikke tilbake ved start.
*En mus velger tilfeldig mellom tre dører. Én fører ut etter 2 minutter, og to fører tilbake etter 3 og 5 minutter. Forventet tid før den er ute?
10 minutter ¦ $\tfrac{10}3$ minutter ¦ 5 minutter ¦ 6 minutter
$x=\frac{2+3+5}3+\frac23x$ gir $x=10$.
I to av tre tilfeller må du legge til $x$.
*Forventet antall myntkast til du ser kron fulgt av mynt?
4 ¦ 6 ¦ 2 ¦ 3
Du venter i snitt 2 kast på kron. Så venter du 2 kast på mynt, for flere kron ødelegger ikke.
Hva mister du hvis du får kron igjen?
@1.5
En levetid er eksponentialfordelt med forventning 5 år. Den har vart i 5 år. Hvor lenge varer den i snitt til?
5 år ¦ 0 år ¦ 2,5 år ¦ 10 år
Fordelingen er hukommelsesløs, så gjenværende tid er fordelt som en ny levetid.
Husker en eksponentialfordelt levetid hvor gammel den er?
$T\sim\text{Exp}(2)$. Hva er $\mathbb P(T>1)$?
$e^{-2}$ ¦ $1-e^{-2}$ ¦ $e^{-1/2}$ ¦ $2e^{-2}$
$\mathbb P(T>t)=e^{-\lambda t}$ med $\lambda=2$ og $t=1$.
Halen til eksponentialfordelingen er $e^{-\lambda t}$.
Hvilken diskret fordeling er også hukommelsesløs?
Den geometriske ¦ Poissonfordelingen ¦ Den binomiske ¦ Den uniforme
$\mathbb P(X>n+m\mid X>n)=(1-p)^m$. Tidligere bom endrer ikke sjansen framover.
Hvilken teller forsøk til første suksess?
*To like maskiner har levetid $\text{Exp}(\lambda)$. Når den første svikter, hvor lenge varer den andre i snitt til?
$\tfrac1\lambda$ ¦ $\tfrac1{2\lambda}$ ¦ $\tfrac3{2\lambda}$ ¦ $0$
Den som er igjen, er så god som ny.
Hva vet den gjenværende maskinen om tiden som har gått?
*$T$ er eksponentialfordelt og $\mathbb P(T>3)=0{,}5$. Hva er $\mathbb P(T>9)$?
0,125 ¦ 0,25 ¦ 0,167 ¦ 0,5
$\mathbb P(T>9)=\mathbb P(T>3)^3=0{,}125$.
9 er tre ganger 3. Hva skjer med sannsynligheten for hver gang?
*Levetiden er uniform på $[0,10]$ år. Delen er 6 år gammel. Hvor lenge varer den i snitt til?
2 år ¦ 5 år ¦ 4 år ¦ 3 år
Gitt at den har vart i 6, er levetiden uniform på $[6,10]$ med snitt 8. Denne fordelingen husker alderen.
Hvilke levetider er fortsatt mulige?
@1.6
$X$ er 0 med sannsynlighet 0,3 og 2 med 0,7. Hva er $G(s)$?
$0{,}3+0{,}7s^2$ ¦ $0{,}3s+0{,}7s^2$ ¦ $(0{,}3+0{,}7s)^2$ ¦ $0{,}3+1{,}4s$
$G(s)=\mathbb E[s^X]=0{,}3s^0+0{,}7s^2$.
Hver verdi $k$ gir et ledd $\mathbb P(X=k)\,s^k$.
Hva er koeffisienten foran $s^3$ i $G(s)$?
$\mathbb P(X=3)$ ¦ $\mathbb P(X\le3)$ ¦ $\mathbb E[X^3]$ ¦ $3\,\mathbb P(X=3)$
$G(s)=\sum_k\mathbb P(X=k)\,s^k$.
Skriv ut summen for $G$.
$G(s)=e^{4(s-1)}$. Hvilken fordeling er det?
Poisson(4) ¦ $\text{Exp}(4)$ ¦ Geometrisk med $p=\frac14$ ¦ Binomisk(4; s)
Poisson$(\lambda)$ har genererende funksjon $e^{\lambda(s-1)}$.
Les av $G(0)=e^{-4}$. Hvilken fordeling har $\mathbb P(X=0)=e^{-4}$?
*$G'(1)=3$ og $G''(1)=10$. Hva er $\operatorname{Var}(X)$?
4 ¦ 7 ¦ 10 ¦ 1
$\operatorname{Var}(X)=G''(1)+G'(1)-G'(1)^2=10+3-9=4$.
$G''(1)=\mathbb E[X(X-1)]$, ikke $\mathbb E[X^2]$.
*$X$ har genererende funksjon $G$. Hva er den genererende funksjonen til $2X$?
$G(s^2)$ ¦ $G(s)^2$ ¦ $2G(s)$ ¦ $G(2s)$
$\mathbb E[s^{2X}]=\mathbb E[(s^2)^X]=G(s^2)$. $G(s)^2$ hører til summen av to uavhengige kopier.
Sett inn i definisjonen $\mathbb E[s^{2X}]$.
*Hva er $\frac{1+G(-1)}2$?
Sannsynligheten for at $X$ er et partall ¦ Sannsynligheten for at $X=0$ ¦ Forventningen til $X$ ¦ Sannsynligheten for at $X$ er et oddetall
$G(-1)=\mathbb P(\text{partall})-\mathbb P(\text{oddetall})$. Legg til 1 og del på 2.
Hva er $(-1)^k$ for partall og oddetall?
@2.1
Hva må du vite for å finne fordelingen til $X_{10}$ når du kjenner $P$ og $X_7=2$?
Ingenting mer ¦ $X_6$ ¦ Startfordelingen ¦ Hele banen fram til tid 7
Gitt $X_7=2$ er fremtiden uavhengig av fortiden. Svaret er rad 2 i $P^3$.
Hva sier Markovegenskapen om alt før tid 7?
Hva betyr det at kjeden er tidshomogen?
Overgangssannsynlighetene er de samme til alle tider ¦ Fordelingen til $X_n$ er den samme for alle $n$ ¦ Kjeden bruker like lang tid i alle tilstander ¦ Kjeden kan spilles baklengs
$p_{ij}$ avhenger ikke av $n$. Fordelingen til $X_n$ kan likevel endre seg.
Er det reglene eller fordelingen som ligger fast?
Hva bestemmer en Markovkjede fullstendig?
Startfordelingen og overgangsmatrisen ¦ Bare overgangsmatrisen ¦ Bare startfordelingen ¦ Den invariante fordelingen
Sannsynligheten for enhver bane er $\lambda_{i_0}p_{i_0i_1}p_{i_1i_2}\cdots$.
Hva trenger du for å regne ut sannsynligheten for en bestemt bane?
*$(X_n)$ er en Markovkjede. Hva er sant om $X_1$ og $X_5$?
De er vanligvis avhengige, men uavhengige gitt $X_3$ ¦ De er uavhengige ¦ De er alltid likt fordelte ¦ De er avhengige også gitt $X_3$
All informasjon fra fortiden går gjennom nåtiden. Kjenner du $X_3$, forteller $X_1$ ikke noe mer om $X_5$.
Hva skjer når du kjenner tilstanden mellom dem?
*$Y_1,Y_2,\dots$ er uavhengige og likt fordelte. Hvilken er en Markovkjede uansett fordeling på heltallene?
$S_n=Y_1+\dots+Y_n$ ¦ $Y_n+Y_{n-1}$ ¦ $Y_nY_{n-1}$ ¦ $\max(Y_n,Y_{n-1})$
$S_{n+1}=S_n+Y_{n+1}$, der $Y_{n+1}$ er uavhengig av fortiden. De tre andre deler et ledd med forrige verdi, men viser ikke hvilket.
Skriv neste verdi som en funksjon av nåværende verdi og noe helt nytt.
*Hva er $\mathbb P(X_0=1,X_1=1,X_2=2\mid X_0=1)$?
$p_{11}p_{12}$ ¦ $p_{12}^{(2)}$ ¦ $\lambda_1p_{11}p_{12}$ ¦ $p_{11}+p_{12}$
$X_0=1$ er gitt, så startsannsynligheten skal ikke være med. Banen er fast, så det er et produkt og ikke $p_{12}^{(2)}$.
Er mellomtilstanden gitt, eller skal du summere over den?
@2.2
Hver dag virker en maskin eller ikke. Virker den, svikter den neste dag med 0,1. Er den i stykker, er den reparert neste dag med 0,6. Hva er $P$ (virker først)?
$\begin{pmatrix}0{,}9&0{,}1\\0{,}6&0{,}4\end{pmatrix}$ ¦ $\begin{pmatrix}0{,}1&0{,}9\\0{,}6&0{,}4\end{pmatrix}$ ¦ $\begin{pmatrix}0{,}9&0{,}6\\0{,}1&0{,}4\end{pmatrix}$ ¦ $\begin{pmatrix}0{,}9&0{,}1\\0{,}4&0{,}6\end{pmatrix}$
Rad 1 er fra «virker»: 0,9 og 0,1. Rad 2 er fra «i stykker»: 0,6 tilbake og 0,4 blir.
Rad er «fra». Fyll inn én rad om gangen.
Hva er den vanligste kontrollen når du har satt opp $P$?
At hver rad summerer til 1 ¦ At hver kolonne summerer til 1 ¦ At determinanten er 1 ¦ At diagonalen er positiv
Fra hver tilstand må kjeden gå til et eller annet sted.
Hva må gjelde for tallene i én rad?
Været avhenger av de to siste dagene (sol eller regn). Hvor mange tilstander trenger du?
4 ¦ 2 ¦ 3 ¦ 8
Tilstanden er paret (i går, i dag), og det er $2\cdot2$ muligheter.
Hvor mange kombinasjoner er det av to dager?
*En reparasjon tar nøyaktig 2 dager. Hvordan får du en Markovkjede?
Ha to tilstander for reparasjon, dag 1 og dag 2 ¦ Ha én tilstand for reparasjon med $p=\frac12$ for å bli ferdig ¦ Det er umulig ¦ La kjeden gå i kontinuerlig tid
Med én tilstand vet du ikke hvor lenge reparasjonen har vart. Med $\frac12$ blir tiden geometrisk, ikke nøyaktig 2.
Hva må tilstanden fortelle for at du skal vite hva som skjer i morgen?
*Tre kunder velger hver dag uavhengig mellom to butikker med $\frac12$. $X_n$ er antall i butikk A på dag $n$. Hva er rad $i$ i $P$?
$\left(\frac18,\frac38,\frac38,\frac18\right)$ for alle $i$ ¦ $\left(\frac14,\frac14,\frac14,\frac14\right)$ for alle $i$ ¦ Den avhenger av $i$ ¦ $\left(\frac12,0,0,\frac12\right)$ for alle $i$
Valgene er nye hver dag, så $X_{n+1}$ er binomisk$(3;\frac12)$ uansett $X_n$.
Betyr gårsdagens antall noe her?
*I et brettspill går du 1 eller 2 felt fram ($\frac12$ hver) på en ring med 5 felt. Hvor mange positive tall er det i hver rad?
2 ¦ 5 ¦ 1 ¦ 3
Fra hvert felt kan du bare komme til de to neste.
Hvor kan du stå etter ett kast?
@2.3
Hva er $\mathbb P(X_6=j\mid X_2=i)$?
$p_{ij}^{(4)}$ ¦ $p_{ij}^{(6)}$ ¦ $(p_{ij})^4$ ¦ $p_{ij}^{(2)}$
Det er fire steg fra tid 2 til tid 6.
Tell antall steg.
Hvilken formel er Chapman–Kolmogorov?
$p_{ij}^{(5)}=\sum_kp_{ik}^{(2)}p_{kj}^{(3)}$ ¦ $p_{ij}^{(5)}=p_{ij}^{(2)}p_{ij}^{(3)}$ ¦ $p_{ij}^{(5)}=\sum_kp_{ik}^{(2)}+p_{kj}^{(3)}$ ¦ $p_{ij}^{(5)}=p_{ij}^{(2)}+p_{ij}^{(3)}$
Summer over alle mellomstasjoner $k$ etter to steg, og gang de to bitene.
Banen må være et eller annet sted etter to steg.
$P^2=\begin{pmatrix}0{,}6&0{,}4\\0{,}3&0{,}7\end{pmatrix}$ og kjeden starter i 2. Hva er $\mathbb P(X_2=1)$?
0,3 ¦ 0,4 ¦ 0,6 ¦ 0,7
Rad 2 (fra), kolonne 1 (til).
Hvilken rad og hvilken kolonne?
*$P^2=\begin{pmatrix}0{,}6&0{,}4\\0{,}3&0{,}7\end{pmatrix}$. Hva er $p_{11}^{(4)}$?
0,48 ¦ 0,36 ¦ 0,12 ¦ 0,54
$P^4=(P^2)^2$: $0{,}6\cdot0{,}6+0{,}4\cdot0{,}3=0{,}48$.
Gang $P^2$ med seg selv.
*Du vil ha $\mathbb P(X_3\in\{1,2\}\mid X_0=i)$. Hvordan regner du raskest?
Gang $P$ tre ganger på en kolonne med 1 i plass 1 og 2 og ellers 0 ¦ Regn ut hele $P^3$ og ta diagonalen ¦ Ta $(p_{i1}+p_{i2})^3$ ¦ Gang $P$ tre ganger fra venstre med en rad av enere
Kolonnevektoren $v=\mathbf 1_{\{1,2\}}$ gir $(P^3v)_i=\mathbb P_i(X_3\in\{1,2\})$, og du regner tre tall per steg.
Hva teller en kolonne med 0 og 1 når den ganges med $P^3$?
*Hva er $\mathbb P(X_2=j,X_5=k\mid X_0=i)$?
$p_{ij}^{(2)}p_{jk}^{(3)}$ ¦ $p_{ij}^{(2)}p_{ik}^{(5)}$ ¦ $p_{ik}^{(5)}$ ¦ $p_{ij}^{(2)}p_{jk}^{(5)}$
Først to steg fra $i$ til $j$, så tre steg fra $j$ til $k$.
Del opp i to etapper.
@2.4
Hvilken egenverdi har alle overgangsmatriser?
1 ¦ 0 ¦ $-1$ ¦ $\tfrac12$
Radene summerer til 1, så $P\mathbf 1=\mathbf 1$.
Hva skjer når $P$ ganges med en kolonne av enere?
$p_{11}^{(n)}=0{,}3+0{,}7\cdot0{,}2^n$. Hva er $p_{11}$?
0,44 ¦ 0,3 ¦ 0,14 ¦ 1
$n=1$: $0{,}3+0{,}14=0{,}44$.
Sett $n=1$.
$p_{11}^{(n)}=0{,}3+0{,}7\cdot0{,}2^n$. Hva går den mot?
0,3 ¦ 0 ¦ 1 ¦ 0,7
$0{,}2^n\to0$.
Hvilket ledd forsvinner?
*Egenverdiene er 1 og $-0{,}5$. Hvordan oppfører $p_{11}^{(n)}$ seg?
Den svinger om grensen med stadig mindre utslag ¦ Den nærmer seg grensen fra én side ¦ Den svinger uten å nærme seg noe ¦ Den er konstant
$(-0{,}5)^n$ skifter fortegn for hvert steg, og absoluttverdien halveres.
Regn ut $(-0{,}5)^n$ for $n=1,2,3$.
*En totilstandskjede har $p_{12}=0{,}4$ og $p_{21}=0{,}6$. Hva er spesielt?
Den er i likevekt etter ett steg ¦ Den er periodisk ¦ Den konvergerer aldri ¦ Den har to lukkede klasser
Den andre egenverdien er $1-0{,}4-0{,}6=0$, så begge radene i $P$ er $(0{,}6;0{,}4)$.
Regn ut $1-p_{12}-p_{21}$.
*$P$ er $3\times3$ med tre ulike egenverdier. Hvor mange konstanter må du bestemme i formelen for $p_{11}^{(n)}$?
3 ¦ 1 ¦ 2 ¦ 9
$p_{11}^{(n)}=A+B\lambda_2^n+C\lambda_3^n$. Bruk $n=0,1,2$.
Hvert ledd hører til én egenverdi.
En kjede med to tilstander har $p_{12}=0{,}2$ og $p_{21}=0{,}3$. Hvor stor andel av tiden er den i 1 på lang sikt?
0,6 ¦ 0,4 ¦ 0,5 ¦ 0,2
$\frac{p_{21}}{p_{12}+p_{21}}=\frac{0{,}3}{0{,}5}$.
Strømmen fra 1 til 2 er lik strømmen tilbake.
@2.5
Hvilken test avgjør om $(Y_n)$ er en Markovkjede?
Om mer historie endrer fordelingen til neste verdi når du kjenner nåværende ¦ Om $Y_{n+1}$ og $Y_n$ er uavhengige ¦ Om $Y_n$ konvergerer ¦ Om $Y_n$ har endelig mange verdier
Hvis historien fortsatt hjelper når du kjenner $Y_n$, er det ikke en Markovkjede.
Hva skal nåtiden inneholde?
$Y_n$ er summen av de to siste terningkastene. Er $(Y_n)$ en Markovkjede?
Nei, for den viser ikke hva det siste kastet var ¦ Ja, for kastene er uavhengige ¦ Ja, for den har endelig mange verdier ¦ Nei, for den er periodisk
Neste verdi er siste kast pluss et nytt. Siste kast kan ikke leses av summen.
Hvilket tall trenger du for å finne neste sum?
Hva gjør du vanligvis når en prosess ikke er en Markovkjede?
Utvider tilstanden med det som mangler ¦ Øker antall steg ¦ Bruker $P^2$ i stedet for $P$ ¦ Starter i likevekt
Legg til det fra historien som trengs, for eksempel forrige verdi.
Hva mangler i tilstanden?
*$S_n$ er en symmetrisk gange fra 0. Hva er $(|S_n|)$?
En Markovkjede, for fra $k>0$ går den opp og ned med $\frac12$ uansett fortegn ¦ Ikke en Markovkjede, for fortegnet er glemt ¦ En Markovkjede bare når $S_n>0$ ¦ En kjede med periode 1
Fortegnet betyr ikke noe for hvordan avstanden endrer seg. Fra 0 går den alltid til 1.
Trenger du fortegnet for å finne neste avstand?
*Du slår sammen tilstand 2 og 3. Når er den nye prosessen sikkert en Markovkjede uansett start?
Når 2 og 3 har samme sannsynlighet for å gå til hver av de andre gruppene ¦ Når $p_{23}=p_{32}$ ¦ Når $\pi_2=\pi_3$ ¦ Alltid
Da spiller det ingen rolle hvor i gruppen kjeden er.
Hva må være likt for at det skal være uten betydning hvor i gruppen du er?
*En kø har eksponentialfordelte betjeningstider, og en annen har faste på 5 minutter. $X_t$ er antall kunder. Hvilken er Markov i kontinuerlig tid?
Bare den med eksponentialfordelte ¦ Begge ¦ Bare den med faste ¦ Ingen
Med faste tider må du vite hvor lenge betjeningen har vart. Ankomstene forutsettes å være en Poissonprosess.
Må du vite når betjeningen begynte?
$X_1,X_2,\dots$ er uavhengige terningkast. Er $(X_n)$ en Markovkjede?
Ja, med like rader i $P$ ¦ Nei, for neste verdi avhenger ikke av nåværende ¦ Nei, for den har ingen $P$ ¦ Ja, men bare fra $X_1=1$
Fortiden sier ingenting, og da er kravet oppfylt. Alle radene er $\left(\frac16,\dots,\frac16\right)$.
Kravet er at fortiden ikke gir noe ekstra. Gjør den det?
$M_n$ er det største av de $n$ første terningkastene. Er $(M_n)$ en Markovkjede?
Ja, for neste er det største av $M_n$ og et nytt kast ¦ Nei, for den husker alle kastene ¦ Nei, for den kan ikke synke ¦ Bare når $n\ge6$
$M_{n+1}=\max(M_n,X_{n+1})$, og kastet er uavhengig av fortiden.
Skriv $M_{n+1}$ ved hjelp av $M_n$ og neste kast.
Sol eller regn i morgen avhenger av været de tre siste dagene. Hvor mange tilstander trenger du?
8 ¦ 3 ¦ 6 ¦ 2
Tilstanden er de tre siste dagene, og det gir $2^3=8$.
Hver dag har to muligheter.
*$(X_n)$ er en Markovkjede. Er $Y_n=(X_{n-1},X_n)$ det også?
Ja, for neste par er gitt av $X_n$ og ett nytt steg ¦ Nei, for paret har for mye informasjon ¦ Bare når $X_n$ er uavhengige ¦ Bare når $P$ er symmetrisk
$Y_{n+1}=(X_n,X_{n+1})$. Første del kjenner du, og andre del avhenger bare av $X_n$.
Hva trenger du for å finne neste par?
*Du trekker kort uten tilbakelegging. $X_n$ er fargen (rød eller svart) på kort $n$. Er $(X_n)$ en Markovkjede?
Nei, for tidligere kort påvirker hvor mange røde som er igjen ¦ Ja, for fargen er tilfeldig ¦ Ja, for det er bare to tilstander ¦ Nei, for kortene er uavhengige
Fargen på siste kort er ikke nok. Tar du med antall røde som er trukket, og $n$, går det bra.
Hva må du vite for å finne sannsynligheten for rødt neste gang?
*$(X_n)$ er en Markovkjede, og $f$ er en funksjon. Når er $f(X_n)$ sikkert en Markovkjede?
Når $f$ er en-til-en ¦ Når $f$ er voksende eller konstant på deler ¦ Alltid ¦ Når $f$ er kontinuerlig
Da gir du bare tilstandene nye navn. Slår $f$ sammen tilstander, kan informasjon gå tapt.
Når mister du ikke informasjon?
@3.1
Pilene er $1\to2$, $2\to1$, $2\to3$ og $3\to3$. Hvilken klasse er lukket?
$\{3\}$ ¦ $\{1,2\}$ ¦ $\{1,2,3\}$ ¦ Ingen
Fra $\{1,2\}$ går pilen $2\to3$ ut. Fra 3 kommer du ikke videre.
Hvor går det ingen piler ut?
Hvor mange klasser har en irredusibel kjede med 7 tilstander?
1 ¦ 7 ¦ 0 ¦ 2
Irredusibel betyr at alle kommuniserer med alle.
Hva betyr irredusibel?
Returer til $i$ kan skje etter 6, 9, 12, … steg. Hva er perioden?
3 ¦ 6 ¦ 1 ¦ 9
Største felles divisor av 6, 9 og 12 er 3.
Finn største tall som går opp i alle.
*Hva kan du alltid si om en kjede med endelig mange tilstander?
Den har minst én lukket klasse ¦ Den er irredusibel ¦ Den har en absorberende tilstand ¦ Alle klasser er lukkede
Følg piler ut av åpne klasser. Før eller siden må du stoppe, siden det er endelig mange.
Kan du stadig gå videre til nye klasser?
*$i\to j$, men ikke $j\to i$. Hva vet du om $i$?
Den er transient ¦ Den er rekurrent ¦ Den er absorberende ¦ Den har periode 2
Fra $i$ kan kjeden gå til $j$ og aldri komme tilbake, så retur er ikke sikker.
Hva skjer når kjeden først er i $j$?
*En irredusibel kjede har en løkke på 4 steg og en på 7 steg gjennom samme tilstand. Hva er perioden?
1 ¦ 4 ¦ 7 ¦ 28
Største felles divisor av 4 og 7 er 1.
Bruk største felles divisor, ikke minste felles multiplum.
@3.2
Fra 1 går kjeden til mål med 0,2, til felle med 0,3 og blir med 0,5. Hva er sannsynligheten for å ende i mål?
0,4 ¦ 0,2 ¦ 0,5 ¦ 0,7
$h=0{,}2+0{,}5h$, så $h=0{,}4$.
Se bort fra at kjeden blir stående.
Hvilke randverdier har $h_i=\mathbb P_i(\text{når }A\text{ før }B)$?
1 på $A$ og 0 på $B$ ¦ 0 på $A$ og 1 på $B$ ¦ 1 på begge ¦ 0 på begge
Starter du i $A$, er du allerede framme. Starter du i $B$, har du tapt.
Hva er svaret hvis du starter i $A$?
Fra 1 går kjeden til mål med 0,2, til felle med 0,3 og blir med 0,5. Hvor mange steg varer det i snitt?
2 ¦ 5 ¦ 1 ¦ 0,5
Hvert steg avslutter med sannsynlighet 0,5, så $k=\frac1{0{,}5}=2$.
Hvor stor er sjansen for å bli ferdig i hvert steg?
*Alle steg tar 1 time, men et besøk i tilstand 2 tar 4 timer. Hvordan endres ligningen for forventet tid i 2?
1-tallet byttes med 4: $k_2=4+\sum_jp_{2j}k_j$ ¦ Alle sannsynlighetene ganges med 4 ¦ $k_2$ ganges med 4 til slutt ¦ Ingenting endres
Konstantleddet er kostnaden ved ett opphold i tilstanden.
Hva står 1-tallet for?
*$h_1=\frac12h_2$ og $h_2=\frac12h_1+\frac12$. Hva er $h_1$?
$\tfrac13$ ¦ $\tfrac12$ ¦ $\tfrac23$ ¦ $\tfrac14$
$h_1=\frac14h_1+\frac14$ gir $h_1=\frac13$.
Sett den andre ligningen inn i den første.
*Hvorfor er $k_i$ uendelig når $h_i<1$?
Med positiv sannsynlighet blir ventetiden uendelig ¦ Ligningene mangler løsning ¦ Kjeden er periodisk ¦ Det er for mange tilstander
Når $H=\infty$ har positiv sannsynlighet, er også $\mathbb E[H]=\infty$.
Hva er snittet når noen av verdiene er uendelige?
@3.3
Hva er fordelen med å bruke symmetri i treffetidsproblemer?
Færre ukjente, fordi like tilstander har samme svar ¦ Kjeden blir aperiodisk ¦ Sannsynlighetene blir like ¦ Vi slipper å bruke første steg
Tilstander som ser like ut fra målet, har samme $h$ og $k$.
Hvilke tilstander må ha samme forventede tid?
En gange på en terning (kube) går langs kantene. Hvor mange grupper får du når du sorterer hjørnene etter avstand til målet?
4 ¦ 8 ¦ 3 ¦ 2
Avstandene er 0, 1, 2 og 3.
Hva er lengste avstand mellom to hjørner langs kantene?
På en komplett graf med $n$ noder går du til en tilfeldig annen node. Forventet tid til en bestemt annen node?
$n-1$ ¦ $n$ ¦ $\tfrac n2$ ¦ $n^2$
Sjansen er $\frac1{n-1}$ i hvert steg, så ventetiden er geometrisk med snitt $n-1$.
Er sjansen den samme i hvert steg?
*På en ring med 6 noder går du til en tilfeldig nabo. Forventet tid til den motsatte noden?
9 ¦ 6 ¦ 3 ¦ 12
Klipp ringen ved målet: avstanden er 3 til hver side, og $3\cdot3=9$.
Det er spillerens ruin med rettferdig spill.
*På en stjerne med 4 blader går du fra et blad alltid til sentrum, og derfra til et tilfeldig blad. Forventet tid fra ett blad til et bestemt annet?
8 ¦ 4 ¦ 5 ¦ 2
$k=1+c$ og $c=1+\frac34k$ gir $k=2+\frac34k=8$.
La $c$ være forventet tid fra sentrum.
*Alle hjørner på kuben er like. Hva er forventet returtid til et hjørne?
8 ¦ 7 ¦ 3 ¦ 10
Den invariante fordelingen er uniform, så returtiden er $\frac1{1/8}=8$.
Hva er $\pi$ når alle tilstandene er like?
En gange på en kube går langs en tilfeldig kant. Du er ett steg fra målet. Hva er sannsynligheten for å gå rett dit?
$\tfrac13$ ¦ $\tfrac12$ ¦ $\tfrac14$ ¦ $\tfrac23$
Hvert hjørne har tre kanter, og én av dem går til målet.
Hvor mange kanter møtes i et hjørne?
Når kan du slå sammen to tilstander i et treffetidsproblem?
Når de har samme sannsynlighet for å gå til hver gruppe ¦ Når de er naboer ¦ Når begge er transiente ¦ Når begge har sløyfe
Da oppfyller de samme ligning og får samme svar.
Hva må være likt for at ligningene skal bli like?
En gange på en ring med 5 noder starter i 0 og går til hver nabo med $\frac12$. Hva er sannsynligheten for å treffe 1 før 4?
$\tfrac12$ ¦ $\tfrac15$ ¦ $\tfrac14$ ¦ $\tfrac45$
Ringen kan speiles om 0, så de to naboene er like.
Speil ringen.
*Forventet tid mellom to motsatte hjørner på en kube?
10 ¦ 7 ¦ 8 ¦ 3
La $a_k$ være tiden fra avstand $k$. $a_1=1+\frac23a_2$, $a_2=1+\frac23a_1+\frac13a_3$ og $a_3=1+a_2$ gir 7, 9 og 10.
Bruk avstanden 1, 2 og 3 som tilstander.
*En symmetrisk gange går på en firkant. Forventet tid til det motsatte hjørnet?
4 ¦ 2 ¦ 3 ¦ 8
De to andre hjørnene er like. $a=1+b$ og $b=1+\frac12a$ gir $a=4$.
Sett de to midterste hjørnene lik hverandre.
*Du hopper tilfeldig mellom 5 noder, alltid til en av de fire andre. Omtrent hvor mange hopp går det før alle er besøkt?
8,33 ¦ 5 ¦ 4 ¦ 11,42
Med $k$ ubesøkte igjen er sannsynligheten for en ny $\frac k4$. Summen er $4\left(1+\frac12+\frac13+\frac14\right)=8{,}33$.
Tell antall ubesøkte noder, og legg sammen ventetidene.
@3.4
Rettferdig spill, du har 3 kr og stopper ved 0 eller 9. Hva er sannsynligheten for å nå 9?
$\tfrac13$ ¦ $\tfrac12$ ¦ $\tfrac23$ ¦ $\tfrac19$
I et rettferdig spill er den $\frac iN=\frac39$.
Forventet sluttformue er lik startformuen.
Rettferdig spill, du har 3 kr og stopper ved 0 eller 9. Hvor mange runder varer det i snitt?
18 ¦ 9 ¦ 27 ¦ 6
$i(N-i)=3\cdot6=18$.
Avstand ned ganger avstand opp.
Hva er $r$ i formelen $\frac{1-r^i}{1-r^N}$?
$\tfrac qp$ ¦ $\tfrac pq$ ¦ $p-q$ ¦ $pq$
$r=\frac qp$, sannsynligheten for tap delt på sannsynligheten for gevinst.
Hva må $r$ være når spillet er ugunstig, over eller under 1?
*$p=\frac23$. Du har 1 kr og spiller mot et uendelig rikt kasino. Hva er sannsynligheten for at du aldri blir blakk?
$\tfrac12$ ¦ $\tfrac23$ ¦ $\tfrac13$ ¦ 0
Ruinsannsynligheten er $\frac qp=\frac12$.
Ruin mot uendelig har sannsynlighet $\left(\frac qp\right)^i$.
*Du har 2 kr og stopper ved 0 eller 4, og $\frac qp=2$. Hva er sannsynligheten for å nå 4?
$\tfrac15$ ¦ $\tfrac13$ ¦ $\tfrac12$ ¦ $\tfrac14$
$\frac{1-2^2}{1-2^4}=\frac{3}{15}=\frac15$.
Sett rett inn i formelen.
*I hver runde er det også 40 % sjanse for uavgjort. Hva endres sammenlignet med samme spill uten uavgjort?
Bare varigheten ¦ Bare sannsynligheten for ruin ¦ Begge deler ¦ Ingen av delene
Uavgjort endrer ikke forholdet $\frac qp$, men rundene tar tid.
Påvirker uavgjort hvem som vinner til slutt?
@3.5
$(I-P_T)^{-1}=\begin{pmatrix}3&1\\2&4\end{pmatrix}$. Hva er forventet tid til absorpsjon fra 1?
4 ¦ 3 ¦ 1 ¦ 6
Rad 1 summerer til $3+1=4$.
Hva teller hvert element i raden?
Hva er $P_T$?
Den delen av $P$ som går mellom transiente tilstander ¦ Den delen som går til absorberende tilstander ¦ Hele $P$ uten diagonalen ¦ $P$ opphøyd i tiden $T$
Stryk rader og kolonner for de absorberende tilstandene.
Hvilke tilstander besøkes bare endelig mange ganger?
En tilstand forlates med sannsynlighet 0,25 i hvert steg, for godt. Forventet antall steg der, medregnet det første?
4 ¦ 3 ¦ 0,25 ¦ 1,33
Antallet er geometrisk med snitt $\frac1{0{,}25}$.
Hva er snittet når sjansen for å slutte er 0,25?
*Forventet antall besøk i 2 er 1,5, og fra 2 går kjeden til mål med 0,4. Mål nås bare fra 2. Hva er sannsynligheten for å nå mål?
0,6 ¦ 0,4 ¦ 0,9 ¦ 0,27
Besøk ganger sannsynlighet per besøk: $1{,}5\cdot0{,}4=0{,}6$.
Hvor mange sjanser får kjeden, og hvor god er hver?
*Rekken $I+P_T+P_T^2+\dots$ konvergerer fordi …
kjeden før eller siden forlater de transiente tilstandene ¦ $P_T$ er symmetrisk ¦ radene i $P_T$ summerer til 1 ¦ kjeden er aperiodisk
$P_T^n$ inneholder sannsynligheten for å fortsatt være der etter $n$ steg, og den går mot 0 raskt nok.
Hva er element $(i,j)$ i $P_T^n$?
*Forventet antall besøk i $j$ fra $i$ er $h_{ij}\cdot\frac1{1-f_j}$ når $i\ne j$. Hva er $h_{ij}$?
Sannsynligheten for noen gang å nå $j$ fra $i$ ¦ Forventet tid fra $i$ til $j$ ¦ $p_{ij}$ ¦ Sannsynligheten for retur til $i$
Først må $j$ nås. Deretter er antall besøk geometrisk.
Hva må skje før besøkene i $j$ kan telles?
Hva er element $(i,j)$ i $(I-P_T)^{-1}$?
Forventet antall besøk i $j$ når du starter i $i$ ¦ Sannsynligheten for å bli absorbert i $j$ ¦ Sannsynligheten for å gå fra $i$ til $j$ ¦ Forventet tid fra $i$ til $j$
Matrisen er $I+P_T+P_T^2+\dots$, og hvert ledd er sannsynligheten for å være i $j$ etter $n$ steg.
Skriv den inverse som en sum.
$R$ er delen av $P$ fra transiente til absorberende tilstander. Hva gir $(I-P_T)^{-1}R$?
Sannsynlighetene for å ende i hver absorberende tilstand ¦ Forventede absorpsjonstider ¦ Likevektsfordelingen ¦ Forventet antall besøk
Forventet antall besøk ganget med sannsynligheten for å gå til målet derfra, lagt sammen.
Besøk ganget med utgangssannsynlighet.
Fra $i$ er forventet antall besøk i de tre transiente tilstandene 2, 1,5 og 0,5. Hva er forventet tid til absorpsjon?
4 ¦ 2 ¦ 1,5 ¦ 1,33
Hvert steg før absorpsjon brukes i en transient tilstand, så tiden er $2+1{,}5+0{,}5$.
Legg sammen raden.
*$P_T=\begin{pmatrix}0&0{,}5\\0{,}5&0\end{pmatrix}$. Forventet antall besøk i 1 fra 1?
$\tfrac43$ ¦ $\tfrac23$ ¦ 2 ¦ 1
Determinanten til $I-P_T$ er $0{,}75$, så elementet er $\frac1{0{,}75}=\frac43$.
Inverter $I-P_T$, eller finn sannsynligheten for retur.
*Fra start er det i snitt 2 besøk i A og 5 i B før absorpsjon. Et besøk koster 10 i A og 4 i B. Forventet samlet kostnad?
40 ¦ 14 ¦ 7 ¦ 98
$2\cdot10+5\cdot4=40$.
Gang hvert antall besøk med sin kostnad.
*Forventet antall besøk i $j$ fra $j$ er 2,5, medregnet starten. Hva er sannsynligheten for å komme tilbake?
0,6 ¦ 0,4 ¦ 0,25 ¦ 0,75
$\frac1{1-f}=2{,}5$ gir $f=0{,}6$.
Antall besøk er geometrisk fordelt.
@4.1
Hva er en stoppetid?
En tilfeldig tid der du kan avgjøre om den er nådd, ut fra det som har skjedd så langt ¦ En fast tid bestemt på forhånd, og ingenting annet ¦ Tiden når kjeden slutter å bevege seg ¦ Siste gang noe skjer
$\{T=n\}$ skal være bestemt av $X_0,\dots,X_n$. Faste tider er et spesialtilfelle.
Må du se inn i framtiden?
Hvilken er en stoppetid?
Første gang kjeden er i 5 ¦ Siste gang kjeden er i 5 ¦ Tiden rett før første besøk i 5 ¦ Tidspunktet for høyeste verdi på de 20 første stegene
Første besøk kan avgjøres idet det skjer. De andre krever at du vet hva som kommer.
Hvilken kan du rope «nå!» til med sikkerhet?
Ved stoppetiden $T$ er $X_T=3$. Hvordan oppfører kjeden seg etterpå?
Som en ny kjede som starter i 3 ¦ Som en ny kjede med start i $X_0$ ¦ Den følger andre overganger ¦ Den avhenger av hvordan den kom til 3
Det er den sterke Markovegenskapen.
Hva betyr «sterk» Markovegenskap?
*Hvorfor gjelder ikke den sterke Markovegenskapen fra siste besøk i $i$?
Da vet du at kjeden aldri kommer tilbake, og det endrer overgangene ¦ Fordi siste besøk aldri finnes ¦ Fordi kjeden er periodisk ¦ Fordi $T$ kan være 0
Opplysningen om framtiden er bakt inn i definisjonen av $T$.
Hva vet du om framtiden ved et siste besøk?
*$T$ er første besøk i $A$. Er $\min(T,7)$ en stoppetid?
Ja, for begge deler kan avgjøres underveis ¦ Nei, for 7 er ikke tilfeldig ¦ Nei, for den ser framover ¦ Bare hvis $T<7$
Minimum av to stoppetider er en stoppetid, og en fast tid er en stoppetid.
Vet du ved tid $n$ om den er nådd?
*$T_k$ er tidspunktet for $k$-te besøk i en rekurrent tilstand $i$. Hva er sant om $T_2-T_1,\ T_3-T_2,\dots$?
De er uavhengige og likt fordelte ¦ De er like lange ¦ De blir stadig lengre ¦ De er avhengige
Ved hvert besøk starter kjeden på nytt fra $i$. Derfor er besøkene en fornyelsesprosess.
Bruk den sterke Markovegenskapen ved hvert besøk.
Fra 1 går kjeden til 2 med 0,3 og blir ellers i 1. Tilstand 2 er absorberende. Hva er tilstand 1?
Transient ¦ Rekurrent ¦ Absorberende ¦ Nullrekurrent
Før eller siden går kjeden til 2 og kommer aldri tilbake.
Kan kjeden forlate 1 for godt?
@4.2
$f_i=1$. Hvor mange ganger besøkes $i$ når kjeden starter der?
Uendelig mange, med sannsynlighet 1 ¦ Én gang ¦ Endelig mange ¦ I snitt to ganger
Hver retur er sikker, og etter hver retur starter kjeden på nytt.
Hva skjer etter den første returen?
$f_i=0{,}9$. Hva er sannsynligheten for at kjeden aldri kommer tilbake til $i$?
0,1 ¦ 0,9 ¦ 0 ¦ 0,01
$1-f_i=0{,}1$.
Hva er det motsatte av retur?
$\sum_np_{ii}^{(n)}=3$ (med $n=0$). Hva er $f_i$?
$\tfrac23$ ¦ $\tfrac13$ ¦ 3 ¦ 1
Summen er $\frac1{1-f_i}$, så $1-f_i=\frac13$.
Summen er forventet antall besøk.
*$i$ er transient. Hva går $p_{ii}^{(n)}$ mot?
0 ¦ $f_i$ ¦ $1-f_i$ ¦ Den trenger ikke konvergere
Summen av leddene er endelig, og da må leddene gå mot 0.
Hva må gjelde for leddene i en endelig sum?
*Hvorfor finnes det ingen mellomting mellom transient og rekurrent?
Antall besøk er enten endelig med sannsynlighet 1 eller uendelig med sannsynlighet 1 ¦ Fordi $f_i$ bare kan være 0 eller 1 ¦ Fordi alle kjeder er endelige ¦ Fordi perioden er et heltall
Er $f_i<1$, er antallet geometrisk og endelig. Er $f_i=1$, er det uendelig. $f_i$ selv kan være hva som helst i $[0,1]$.
Hva er fordelingen til antall besøk når $f_i<1$?
*$f_i=\frac12$. Hva er sannsynligheten for minst 3 besøk i $i$, medregnet starten?
$\tfrac14$ ¦ $\tfrac18$ ¦ $\tfrac12$ ¦ $\tfrac34$
Starten er det første. Kjeden må komme tilbake to ganger: $\left(\frac12\right)^2$.
Hvor mange returer trengs?
@4.3
Hva er første steg når du skal klassifisere en endelig kjede?
Tegn pilene og finn klassene ¦ Løs $\pi P=\pi$ ¦ Regn ut $P^{10}$ ¦ Finn egenverdiene
Klassene og om de er lukkede, avgjør alt i en endelig kjede.
Trenger du tallene, eller bare pilene?
En endelig kjede har klassene $\{1,2\}$ (åpen) og $\{3,4\}$ (lukket). Hvilke er rekurrente?
3 og 4 ¦ 1 og 2 ¦ Alle ¦ Ingen
I en endelig kjede er lukkede klasser rekurrente og åpne transiente.
Hvilken klasse kan kjeden ikke forlate?
Hvilken type rekurrens har en endelig, lukket klasse?
Positiv ¦ Null ¦ Det avhenger av perioden ¦ Det kan ikke avgjøres
I en endelig klasse er forventet returtid alltid endelig.
Kan forventet returtid være uendelig med endelig mange tilstander?
*Returtiden har $\mathbb P(T>n)=\frac1{n+1}$. Hva er tilstanden?
Nullrekurrent ¦ Positivt rekurrent ¦ Transient ¦ Absorberende
Sannsynligheten går mot 0, så retur er sikker. $\sum\frac1{n+1}=\infty$, så forventningen er uendelig.
To spørsmål: Går den mot 0? Er summen endelig?
*Returtiden har $\mathbb P(T>n)\to0{,}2$. Hva er tilstanden?
Transient ¦ Nullrekurrent ¦ Positivt rekurrent ¦ Periodisk
Med sannsynlighet 0,2 kommer kjeden aldri tilbake.
Hva er sannsynligheten for at returen aldri skjer?
*Du finner en invariant fordeling for en irredusibel kjede med uendelig mange tilstander. Hva kan du konkludere?
Alle tilstander er positivt rekurrente ¦ Alle er nullrekurrente ¦ Kjeden er aperiodisk ¦ Ingenting om rekurrens
For en irredusibel kjede finnes en invariant fordeling nøyaktig når den er positivt rekurrent.
Hva er sammenhengen mellom $\pi_i$ og returtiden?
@4.4
Hvorfor er en gange på $\mathbb Z$ med $p=0{,}7$ transient?
Den driver mot uendelig, så den kommer bare tilbake endelig mange ganger ¦ Fordi den har periode 2 ¦ Fordi tilstandsrommet er uendelig ¦ Fordi den er irredusibel
Store talls lov gir $\frac{S_n}n\to0{,}4$, så gangen forsvinner til høyre.
Hvor er gangen etter svært lang tid?
Hva er perioden til gangen på $\mathbb Z$?
2 ¦ 1 ¦ 0 ¦ Uendelig
Retur krever like mange skritt opp som ned, altså et partall.
Kan den være tilbake etter et oddetall skritt?
Symmetrisk gange fra 0. Hva er $\mathbb P(S_2=0)$?
$\tfrac12$ ¦ $\tfrac14$ ¦ $\tfrac13$ ¦ 1
Opp–ned eller ned–opp: $2\cdot\frac14$.
Hvilke rekkefølger fører tilbake?
*$p=0{,}6$. Hva er sannsynligheten for noen gang å nå $+5$ fra 0?
1 ¦ $\left(\tfrac23\right)^5$ ¦ 0,6 ¦ $0{,}6^5$
Gangen driver oppover og passerer alle høye nivåer.
Hvilken vei går gangen i det lange løp?
*$\mathbb P(S_{2n}=0)\approx\frac1{\sqrt{\pi n}}$. Omtrent hvor stor er den for $2n=100$?
0,08 ¦ 0,01 ¦ 0,5 ¦ 0,25
$n=50$: $\frac1{\sqrt{157}}=0{,}080$.
Sett $n=50$.
*En symmetrisk gange går i planet. Hva er sant?
Den kommer sikkert tilbake, men forventet tid er uendelig ¦ Den er transient ¦ Den er positivt rekurrent ¦ Den kommer tilbake med sannsynlighet 0,34
I to dimensjoner er den nullrekurrent. 0,34 gjelder i tre dimensjoner.
Hvor går grensen mellom rekurrent og transient når dimensjonen øker?
@5.1
Hvilken er en invariant fordeling for $P=\begin{pmatrix}0{,}6&0{,}4\\0{,}2&0{,}8\end{pmatrix}$?
$\left(\frac13,\frac23\right)$ ¦ $\left(\frac23,\frac13\right)$ ¦ $\left(\frac12,\frac12\right)$ ¦ $\left(0{,}6;0{,}4\right)$
$0{,}4\pi_1=0{,}2\pi_2$ gir $\pi_2=2\pi_1$.
Kjeden er mest der den sjeldnest går fra.
Du har løst balanseligningene og fått $\pi_2=3\pi_1$ og $\pi_3=\pi_1$. Hva er $\pi_1$?
$\tfrac15$ ¦ $\tfrac13$ ¦ $\tfrac14$ ¦ 1
$\pi_1(1+3+1)=1$.
Hva må summen være?
Hvilken ligning hører til tilstand 2 i $\pi P=\pi$?
$\pi_2=\pi_1p_{12}+\pi_2p_{22}+\pi_3p_{32}$ ¦ $\pi_2=\pi_1p_{21}+\pi_2p_{22}+\pi_3p_{23}$ ¦ $\pi_2=p_{12}+p_{22}+p_{32}$ ¦ $\pi_2=\pi_1p_{12}$
Bruk kolonne 2: alt som kommer inn til 2.
Rad eller kolonne?
*$\pi$ er invariant for $P$. Er den invariant for $P^3$?
Ja, alltid ¦ Nei, aldri ¦ Bare hvis kjeden er aperiodisk ¦ Bare hvis $P$ er symmetrisk
$\pi P^3=\pi P^2=\pi P=\pi$.
Gang med $P$ flere ganger.
*Kolonnene i en $4\times4$-overgangsmatrise summerer også til 1. Hva er en invariant fordeling?
$\left(\frac14,\frac14,\frac14,\frac14\right)$ ¦ Den første raden ¦ Diagonalen ¦ Det kan ikke avgjøres uten tallene
Matrisen er dobbeltstokastisk, og da er den uniforme fordelingen invariant.
Prøv like sannsynligheter i $\pi P$.
*Hvorfor er alltid én av balanseligningene overflødig?
Summen av alle er $1=1$, fordi radene i $P$ summerer til 1 ¦ Fordi $\pi$ er entydig ¦ Fordi én tilstand er transient ¦ Fordi determinanten er 1
Legger du sammen alle ligningene, får du $\sum\pi_i=\sum\pi_i$. Derfor trengs normeringen.
Legg sammen alle ligningene.
@5.2
Kjeden går bare mellom naboer, $p_{12}=0{,}3$ og $p_{21}=0{,}1$. Hva er $\frac{\pi_2}{\pi_1}$?
3 ¦ $\tfrac13$ ¦ 0,3 ¦ 0,03
$0{,}3\pi_1=0{,}1\pi_2$.
Strømmen er like stor hver vei.
Når kan du alltid bruke snittbalanse mellom $k$ og $k+1$ med bare to ledd?
Når kjeden bare kan gå til naboer ¦ Når kjeden er aperiodisk ¦ Når matrisen er symmetrisk ¦ Når det er to lukkede klasser
Da krysses grensen bare mellom $k$ og $k+1$.
Hvilke piler krysser grensen?
$P$ er symmetrisk på 10 tilstander. Hva er $\pi$?
$\tfrac1{10}$ på hver ¦ Proporsjonal med diagonalen ¦ Proporsjonal med radnummeret ¦ Kan ikke sies
Symmetrisk betyr at kolonnene også summerer til 1.
Hva er kolonnesummene?
*Sykliske strømmer: På ringen $1\to2\to3\to1$ forlates tilstandene med sannsynlighet 0,2, 0,5 og 0,1. Hvor er kjeden mest?
I 3 ¦ I 1 ¦ I 2 ¦ Like mye overalt
Strømmen er lik, så $\pi_i$ er proporsjonal med $\frac1{\text{sannsynligheten for å gå}}$: 5, 2 og 10.
Der den sjelden går videre, blir den lenge.
*Ringen har vektene 5, 2 og 10 for tilstand 1, 2 og 3. Hva er $\pi_2$?
$\tfrac2{17}$ ¦ $\tfrac15$ ¦ $\tfrac12$ ¦ $\tfrac13$
Normer: $\frac2{5+2+10}$.
Del på summen av vektene.
*Hva er ulempen ved å gjette en $\pi$ og sjekke at $\pi P=\pi$?
Ingen, når kjeden er irredusibel er den da den eneste riktige ¦ Du må også sjekke alle egenverdier ¦ Det er bare en tilnærming ¦ Det gjelder bare reversible kjeder
Entydigheten gjør at en gjetning som stemmer, er fasiten. Husk å sjekke at summen er 1.
Hvor mange invariante fordelinger finnes i en irredusibel kjede?
@5.3
$m_i=4$. Hva er $\pi_i$ i en irredusibel kjede?
0,25 ¦ 4 ¦ 0,2 ¦ 0,75
$\pi_i=\frac1{m_i}$.
Hvor stor andel av stegene er i $i$ når det går 4 steg mellom hver gang?
Hva er betingelsen for at en irredusibel kjede har en invariant fordeling?
At den er positivt rekurrent ¦ At den er aperiodisk ¦ At den er endelig ¦ At den er symmetrisk
Endelig er nok, men ikke nødvendig. Periode har ingenting å si.
Hva må forventet returtid være?
$\pi=(0{,}2;0{,}3;0{,}5)$. Hvor mange besøk i 3 er det i snitt mellom to besøk i 1?
2,5 ¦ 0,4 ¦ 0,5 ¦ 5
$\frac{\pi_3}{\pi_1}=\frac{0{,}5}{0{,}2}$.
Sammenlign hvor ofte de to besøkes.
*En irredusibel kjede på $\mathbb Z$ er nullrekurrent. Hva er $\pi$?
Den finnes ikke ¦ Uniform ¦ 0 overalt ¦ Den finnes, men er ikke entydig
Et invariant mål finnes, men summen er uendelig. 0 overalt er ikke en fordeling.
Kan det invariante målet normeres?
*$\pi_kr$ balanserer som $\pi_{k+1}=r\pi_k$ på $\{0,1,2,\dots\}$ med $r=0{,}8$. Hva er $\pi_0$?
0,2 ¦ 0,8 ¦ 0,25 ¦ 1,25
$\pi_0\cdot\frac1{1-0{,}8}=1$.
Summer den geometriske rekken.
*Returtiden til 1 er 6 steg i snitt. Kjeden blir stående i 1 med sannsynlighet $\frac12$. Hvor lenge varer et fravær fra 1 i snitt, målt fra den forlater 1 til den er tilbake?
10 steg ¦ 6 steg ¦ 5 steg ¦ 12 steg
$6=1+\frac12\cdot0+\frac12\cdot k$ gir $k=10$, målt fra første tilstand utenfor.
Betinge på første steg: Med $\frac12$ er du tilbake etter ett steg.
@5.4
En endelig kjede har tre lukkede klasser. Hvor mange invariante fordelinger har den?
Uendelig mange ¦ 3 ¦ 1 ¦ Ingen
Alle blandinger av de tre er invariante.
Hva skjer når du blander to invariante fordelinger?
Tilstand 4 er transient. Hva er $\pi_4$ i alle invariante fordelinger?
0 ¦ $\tfrac14$ ¦ Den kan variere ¦ $1-f_4$
Kjeden er der bare endelig mange ganger.
Hvor stor andel av tiden er kjeden i en transient tilstand?
Kjeden har én lukket klasse og to transiente tilstander. Hva er sant?
Den invariante fordelingen er entydig ¦ Det finnes uendelig mange ¦ Det finnes ingen ¦ Det finnes tre
Antall lukkede klasser avgjør.
Tell de lukkede klassene.
*$\left(\frac12,\frac12,0\right)$ og $(0,0,1)$ er invariante. Hvilken er *ikke* invariant?
$\left(\frac12,\frac14,\frac14\right)$ ¦ $\left(\frac14,\frac14,\frac12\right)$ ¦ $\left(\frac13,\frac13,\frac13\right)$ ¦ $\left(\frac25,\frac25,\frac15\right)$
Blandingene har alltid $\pi_1=\pi_2$.
Hva er felles for alle blandinger?
*Fra en transient tilstand går kjeden til klasse $A$ med 0,7 og til $B$ med 0,3. I $A$ er $\pi_a=0{,}5$. Hva går sannsynligheten for å være i $a$ mot ($A$ aperiodisk)?
0,35 ¦ 0,5 ¦ 0,7 ¦ 0,2
$0{,}7\cdot0{,}5$.
Gang sannsynligheten for å havne i klassen med likevekten der.
*Hva bestemmer hvilken blanding du får som grense i en reduserbar kjede?
Hvor kjeden starter ¦ Perioden ¦ Antall transiente tilstander ¦ Den andre egenverdien
Starten bestemmer sannsynligheten for å havne i hver av klassene.
Hva avgjør hvilken lukket klasse kjeden havner i?
@6.1
Hvilke tre krav trengs for at $p_{ij}^{(n)}\to\pi_j$ for alle $i$ og $j$?
Irredusibel, aperiodisk og en invariant fordeling ¦ Irredusibel, symmetrisk og endelig ¦ Aperiodisk, absorberende og endelig ¦ Irredusibel, periodisk og rekurrent
For en endelig kjede er det siste kravet automatisk oppfylt.
Hva må utelukkes for at starten skal glemmes?
Hva er sant om radene i $P^n$ når $n$ er stor og kjeden konvergerer?
Alle er omtrent lik $\pi$ ¦ Alle er omtrent 0 ¦ Rad $i$ har nesten alt på plass $i$ ¦ De svinger
Rad $i$ er fordelingen etter $n$ steg fra $i$, og den nærmer seg $\pi$ for alle $i$.
Hva betyr rad $i$ i $P^n$?
En kjede har $|\lambda_2|=0{,}9$ og en annen $|\lambda_2|=0{,}3$. Hvilken konvergerer raskest?
Den med 0,3 ¦ Den med 0,9 ¦ Like raskt ¦ Det avhenger bare av $\pi$
Avstanden til likevekt krymper omtrent som $|\lambda_2|^n$.
Hvilken potens går raskest mot 0?
*$\lambda_2=0{,}8$, og avstanden til likevekt er 0,1. Omtrent hvor stor er den 10 steg senere?
0,011 ¦ 0,08 ¦ 0,001 ¦ 0,05
$0{,}1\cdot0{,}8^{10}=0{,}0107$.
Gang med $\lambda_2$ for hvert steg.
*Alle elementene i $P^5$ er positive (endelig kjede). Hva følger?
Kjeden er irredusibel og aperiodisk ¦ Kjeden er i likevekt etter 5 steg ¦ $P$ er symmetrisk ¦ Alle elementene i $P$ er positive
Alle når alle på 5 steg, og også på 6, 7, … steg. Derfor er returtidene uten felles faktor.
Kan kjeden komme fra alle til alle på nøyaktig 5 steg? Og på 6?
*Kjeden starter i $\pi$. Hva er $\operatorname{Cov}(\mathbf 1\{X_0=1\},\mathbf 1\{X_n=1\})$?
$\pi_1\left(p_{11}^{(n)}-\pi_1\right)$ ¦ 0 for alle $n$ ¦ $\pi_1^2$ ¦ $p_{11}^{(n)}$
$\mathbb P(X_0=1,X_n=1)-\pi_1^2=\pi_1p_{11}^{(n)}-\pi_1^2$. Den går mot 0 når kjeden glemmer starten.
Kovarians er forventningen av produktet minus produktet av forventningene.
@6.2
Hva er den korteste holdbare begrunnelsen for at en irredusibel kjede er aperiodisk?
Den har en sløyfe, $p_{ii}>0$ ¦ Den er endelig ¦ Den har en invariant fordeling ¦ Den er irredusibel
Med $p_{ii}>0$ er retur på ett steg mulig, og perioden er en klasseegenskap.
Hva gir returtid 1?
Hva mangler i svaret «kjeden er irredusibel og endelig, altså går $p_{ij}^{(n)}\to\pi_j$»?
At kjeden er aperiodisk ¦ At kjeden er rekurrent ¦ At $\pi$ finnes ¦ At kjeden er symmetrisk
Endelig og irredusibel gir positivt rekurrent og en entydig $\pi$, men kjeden kan veksle.
Hva gjør kjeden som veksler mellom to tilstander?
Hvordan viser du at en kjede er irredusibel?
Finn en rundtur med positive sannsynligheter innom alle tilstander ¦ Vis at alle $p_{ij}>0$ ¦ Vis at diagonalen er positiv ¦ Vis at $\pi$ er uniform
En slik rundtur viser at alle når alle. At alle $p_{ij}>0$ er nok, men ikke nødvendig.
Hva er nok for at alle kommuniserer?
*Returer til 1 er mulige på 4 og 6 steg, og alle sykler har partall lengde. Hva kan du skrive?
Perioden er 2, og $p_{11}^{(n)}$ konvergerer ikke ¦ Perioden er 4, og $p_{11}^{(n)}\to\pi_1$ ¦ Kjeden er aperiodisk ¦ Perioden er 24
Største felles divisor er 2. Ved oddetall er $p_{11}^{(n)}=0$.
Finn største felles divisor.
*Oppgaven spør om grensen til $\mathbb P(X_n=j)$ når kjeden har periode 2. Hva svarer du?
At den vanligvis ikke finnes, men at andelen tid i $j$ går mot $\pi_j$ ¦ $\pi_j$ ¦ 0 ¦ $2\pi_j$ for alle $n$
For noen starter, som $\pi$ selv, finnes grensen. Fra en bestemt tilstand veksler sannsynligheten.
Hva kan du fortsatt si med ergodeteoremet?
*Hvor i et svar bruker du at kjeden er irredusibel når du skriver «$m_1=\frac1{\pi_1}$»?
For å vite at $\pi$ er entydig og at returtiden er endelig ¦ For å vite at perioden er 1 ¦ For å kunne bruke store talls lov på uavhengige variabler ¦ Det trengs ikke
Uten irredusibilitet kan det finnes flere $\pi$, og da er ikke formelen meningsfull.
Hva kan gå galt med $\pi$ i en reduserbar kjede?
@6.3
Kjeden starter i en transient tilstand og havner i klasse $A$ med 0,25. $\pi^A_a=0{,}4$, og $A$ er aperiodisk. Hva er grensen for å være i $a$?
0,1 ¦ 0,25 ¦ 0,4 ¦ 0,65
$0{,}25\cdot0{,}4$.
Først må kjeden havne i $A$.
Hva går $p_{ij}^{(n)}$ mot når $j$ er transient?
0 ¦ $\pi_i$ ¦ 1 ¦ $f_j$
En transient tilstand forlates for godt.
Hvor mange ganger besøkes $j$?
Kjeden starter inne i den lukkede klassen $B$. Hva er sannsynligheten for å være i klassen $A$ etter lang tid?
0 ¦ $\pi_A$ ¦ $\tfrac12$ ¦ 1
Fra en lukket klasse kommer kjeden aldri ut.
Hva betyr lukket?
*Summen av grensene $\lim p_{1j}^{(n)}$ over alle $j$ i en endelig kjede med aperiodiske lukkede klasser er …
1 ¦ 0 ¦ Sannsynligheten for å være transient ¦ Antall lukkede klasser
Kjeden havner sikkert i en av de lukkede klassene, og likevekten i hver summerer til 1.
Hvor havner all sannsynligheten?
*Fra 1 går kjeden til 1, til absorberende 2 og til absorberende 3 med 0,6, 0,1 og 0,3. Hva går $p_{13}^{(n)}$ mot?
0,75 ¦ 0,3 ¦ 0,25 ¦ 0,9
$\frac{0{,}3}{0{,}1+0{,}3}$.
Å bli stående utsetter bare avgjørelsen.
*Hvor raskt går $p_{11}^{(n)}$ mot 0 når $p_{11}=0{,}6$ og 1 aldri nås igjen etter at den er forlatt?
Som $0{,}6^n$ ¦ Som $0{,}4^n$ ¦ Som $\tfrac1n$ ¦ Den er 0 etter ett steg
Kjeden må ha blitt i alle $n$ steg.
Hva må ha skjedd for at kjeden fortsatt er i 1?
Fra 1 ender kjeden i den absorberende tilstanden $a$ med 0,3 og i $b$ med 0,7. Hva går $p^{(n)}_{1a}$ mot?
0,3 ¦ 0 ¦ 1 ¦ 0,5
Grensen er sannsynligheten for å bli fanget i $a$.
Hvor er kjeden etter svært lang tid?
@6.4
Hva sier ergodeteoremet om andelen tid i $i$ for en irredusibel kjede?
Den går mot $\frac1{m_i}$ med sannsynlighet 1 ¦ Den går mot 1 ¦ Den er alltid lik $\pi_i$ etter endelig tid ¦ Den konvergerer bare når kjeden er aperiodisk
For en positivt rekurrent kjede er $\frac1{m_i}=\pi_i$.
Hvor ofte kommer kjeden tilbake?
$\pi=(0{,}7;0{,}3)$. Hver dag i 1 gir 10 kr, og hver dag i 2 koster 5 kr. Snittinntekt per dag?
5,50 kr ¦ 7 kr ¦ 2,50 kr ¦ 8,50 kr
$0{,}7\cdot10-0{,}3\cdot5=5{,}5$.
Vei beløpene med $\pi$.
Trenger ergodeteoremet at kjeden er aperiodisk?
Nei ¦ Ja ¦ Bare for endelige kjeder ¦ Bare når $f$ er positiv
Tidsgjennomsnittet jevner ut vekslingen.
Hva er andelen tid i 1 for kjeden som veksler mellom 1 og 2?
*Hvor stor andel av stegene går fra 1 til 2 i det lange løp?
$\pi_1p_{12}$ ¦ $p_{12}$ ¦ $\pi_1\pi_2$ ¦ $\pi_2p_{12}$
Andelen steg som starter i 1, er $\pi_1$, og av dem går $p_{12}$ til 2.
Hvor ofte er kjeden i 1, og hva gjør den da?
*En belønning på 6 kr gis hver gang kjeden går fra 1 til 2. $\pi_1=0{,}5$ og $p_{12}=0{,}2$. Snittbelønning per steg?
0,60 kr ¦ 1,20 kr ¦ 3 kr ¦ 6 kr
$6\cdot0{,}5\cdot0{,}2$.
Finn først hvor ofte overgangen skjer.
*Du simulerer kjeden 100 000 steg og finner at andelen tid i 1 er 0,312. Hva anslår du?
$\pi_1\approx0{,}312$ og $m_1\approx3{,}2$ ¦ $p_{11}\approx0{,}312$ ¦ $f_1\approx0{,}312$ ¦ $m_1\approx0{,}312$
Andelen tid er et anslag på $\pi_1$, og returtiden er den inverse.
Hvilken størrelse er andelen tid i det lange løp?
*$\pi=(0{,}25,\ 0{,}75)$. Du får 8 kr for hvert steg i 1 og betaler 2 kr for hvert steg i 2. Omtrent hva har du etter 1000 steg?
500 kr ¦ 3000 kr ¦ 250 kr ¦ 6000 kr
Snittet er $0{,}25\cdot8-0{,}75\cdot2=0{,}5$ kr per steg.
Finn snittet per steg først.
@7.1
Hva er overgangssannsynligheten $\hat p_{ij}$ i kjeden spilt baklengs i likevekt?
$\frac{\pi_jp_{ji}}{\pi_i}$ ¦ $p_{ji}$ ¦ $\frac{\pi_ip_{ij}}{\pi_j}$ ¦ $\frac1{p_{ij}}$
Bayes: $\mathbb P(X_n=j\mid X_{n+1}=i)=\frac{\pi_jp_{ji}}{\pi_i}$.
Bruk Bayes.
En kjede er reversibel når …
$\pi_ip_{ij}=\pi_jp_{ji}$ for alle $i$ og $j$ ¦ $p_{ij}=p_{ji}$ for alle $i$ og $j$ ¦ $\pi$ er uniform ¦ kjeden er aperiodisk
Strømmen er like stor hver vei mellom alle par. $p_{ij}=p_{ji}$ er et spesialtilfelle.
Sammenlign strømmen hver vei.
Hva er den invariante fordelingen til den reverserte kjeden?
Den samme $\pi$ ¦ $\frac1\pi$, normert ¦ Alltid uniform ¦ Den finnes ikke
Andelen tid i hver tilstand endres ikke av å spille filmen baklengs.
Endrer andelen tid seg når filmen spilles baklengs?
*$p_{13}>0$, men $p_{31}=0$ i en irredusibel kjede. Hva vet du?
Kjeden er ikke reversibel ¦ Kjeden er reversibel ¦ Kjeden er periodisk ¦ 3 er transient
$\pi_1p_{13}>0=\pi_3p_{31}$.
Sett inn i detaljert balanse.
*$\pi=(0{,}4;0{,}6)$ og $p_{12}=0{,}3$. Hva er $p_{21}$?
0,2 ¦ 0,3 ¦ 0,45 ¦ 0,18
$0{,}4\cdot0{,}3=0{,}6\,p_{21}$. En kjede med to tilstander er alltid reversibel.
Strømmen er lik hver vei.
*Hvor mange ringer må du sjekke med Kolmogorovs kriterium når grafen er et tre?
Ingen ¦ Én ¦ Én per node ¦ Én per kant
Et tre har ingen løkker, så kjeden er reversibel i likevekt.
Hva er en løkke i et tre?
@7.2
En gange på en graf går til en tilfeldig nabo. Hva er $\pi_i$ proporsjonal med?
Antall naboer til $i$ ¦ $\frac1{\text{antall naboer}}$ ¦ Avstanden til sentrum ¦ Ingenting, den er uniform
Detaljert balanse: $d_i\cdot\frac1{d_i}=d_j\cdot\frac1{d_j}$.
Hvilke noder har flest veier inn?
En graf har 8 kanter, og node A har 2 naboer. Hva er forventet returtid til A?
8 ¦ 4 ¦ 16 ¦ 2
$\pi_A=\frac2{2\cdot8}=\frac18$.
Summen av alle gradene er to ganger antall kanter.
På hvilken graf er den invariante fordelingen uniform?
En ring ¦ En stjerne ¦ En vei (linje) ¦ En trekant med en hale
På en ring har alle nodene to naboer.
Hvor har alle like mange naboer?
*Kantene ut fra node B har vekt 1, 2 og 3. Hva er sannsynligheten for å velge kanten med vekt 3?
$\tfrac12$ ¦ $\tfrac13$ ¦ $\tfrac35$ ¦ $\tfrac16$
$\frac3{1+2+3}$.
Del på summen av vektene i noden.
*Du legger en sløyfe med vekt 2 på node A (den teller én gang i A). Hva skjer med $\pi_A$?
Den øker ¦ Den synker ¦ Den er uendret ¦ Den blir 1
Vekten i A øker, og dermed andelen av totalvekten.
Blir kjeden lenger eller kortere i A?
*En gange på en vei med 5 noder. Hvor mye oftere er den i midten enn i en ende?
Dobbelt så ofte ¦ Like ofte ¦ Fire ganger så ofte ¦ Tre ganger så ofte
Midten har 2 naboer, enden 1.
Sammenlign antall naboer.
@7.3
Hva er målet med MCMC?
Å trekke fra en fordeling ved å kjøre en kjede som har den som likevekt ¦ Å finne den raskeste kjeden ¦ Å regne ut normeringskonstanten ¦ Å gjøre en kjede periodisk
Kjeden bygges slik at $\pi$ er invariant, og verdiene brukes som trekninger.
Hva skal kjedens likevekt være?
Forslaget er symmetrisk, $\pi_i=0{,}2$ og $\pi_j=0{,}1$. Hva er sannsynligheten for å godta $i\to j$?
0,5 ¦ 0,1 ¦ 1 ¦ 0,2
$\min\left(1,\frac{0{,}1}{0{,}2}\right)$.
Ta forholdet mellom ny og gammel.
Forslaget blir avvist. Hva er neste verdi i kjeden?
Den samme som før ¦ Et nytt forslag ¦ En tilfeldig verdi ¦ Steget hoppes over og telles ikke
Kjeden blir stående, og verdien telles en gang til.
Hva må med for at likevekten skal bli riktig?
*Hvorfor trenger ikke Metropolis å kjenne normeringskonstanten?
Den forkortes i forholdet $\frac{\pi_j}{\pi_i}$ ¦ Den er alltid 1 ¦ Den regnes ut underveis ¦ Den er bare viktig i starten
Bare forhold mellom sannsynligheter brukes.
Hva skjer med en felles faktor i en brøk?
*Nesten alle forslag godtas, men kjeden beveger seg sakte. Hva bør du prøve?
Større skritt ¦ Mindre skritt ¦ Flere avvisninger på måfå ¦ Et annet startpunkt
Høy akseptrate betyr ofte at forslagene er for nær. Lengre skritt utforsker raskere.
Hva betyr det når alle forslag ligner på der du er?
*$q_{ij}=0{,}4$, $q_{ji}=0{,}1$ og $\pi_i=\pi_j$. Hva er Hastings-sannsynligheten for å godta $i\to j$?
0,25 ¦ 1 ¦ 0,4 ¦ 0,1
$\min\left(1,\frac{\pi_jq_{ji}}{\pi_iq_{ij}}\right)=\frac{0{,}1}{0{,}4}$.
Korriger for at forslaget ikke er symmetrisk.
@8.1
Hvert individ får 2 barn i snitt. Det starter med 3 individer. Forventet antall i generasjon 4?
48 ¦ 24 ¦ 16 ¦ 96
$3\cdot2^4$.
Gang med 2 for hver generasjon.
Hva er tilstand 0 i en forgreningsprosess?
Absorberende ¦ Transient ¦ Periodisk ¦ Umulig å nå
Er det ingen igjen, kommer det ingen nye.
Kan noen få barn når ingen er igjen?
Barnefordelingen er 0 med 0,5 og 3 med 0,5. Hva er $\mu$?
1,5 ¦ 3 ¦ 0,5 ¦ 1
$0{,}5\cdot3$.
Regn ut snittet.
*$\mu=1$ og $\sigma^2=2$. Hva er $\operatorname{Var}(X_{10})$ fra ett individ?
20 ¦ 2 ¦ 1024 ¦ 200
Når $\mu=1$, er variansen $n\sigma^2$.
Hver generasjon legger til like mye.
*Gitt $X_n=5$, hva er $\operatorname{Var}(X_{n+1})$?
$5\sigma^2$ ¦ $25\sigma^2$ ¦ $\sigma^2$ ¦ $5\mu^2$
Summen av 5 uavhengige barnetall.
Hvor mange uavhengige ledd er det i summen?
*Er en forgreningsprosess en Markovkjede?
Ja, for neste generasjon avhenger bare av hvor mange det er nå ¦ Nei, for slektstreet har hukommelse ¦ Bare når $\mu=1$ ¦ Bare når antallet er begrenset
Individene får barn uavhengig av hvordan generasjonen oppstod.
Hva trenger du for å finne fordelingen til neste generasjon?
@8.2
$G$ er den genererende funksjonen til antall barn. Hva er den til $X_2$?
$G(G(s))$ ¦ $G(s)^2$ ¦ $2G(s)$ ¦ $G(s^2)$
Et tilfeldig antall individer får barn, så funksjonene settes inn i hverandre.
Hvor mange ledd er det i summen som gir $X_2$?
Hva er $G_n(0)$?
Sannsynligheten for at slekten er utdødd senest i generasjon $n$ ¦ Sannsynligheten for at den dør ut akkurat i generasjon $n$ ¦ Forventet antall i generasjon $n$ ¦ Alltid 0
$G_n(0)=\mathbb P(X_n=0)$, og 0 er absorberende.
Hva er $G(0)$ for en vanlig variabel?
$G(s)=\frac12+\frac12s$. Hva er $\mathbb P(X_1=1)$?
$\tfrac12$ ¦ 1 ¦ $\tfrac14$ ¦ 0
Koeffisienten foran $s$.
Les av koeffisienten.
*$G(s)=0{,}2+0{,}8s^2$. Hva er $\mathbb P(X_2=0)$?
0,232 ¦ 0,2 ¦ 0,04 ¦ 0,36
$G(0{,}2)=0{,}2+0{,}8\cdot0{,}04=0{,}232$.
Regn ut $G(G(0))$.
*$G(s)=\frac12+\frac12s^2$. Hva er $\mathbb P(X_2=4)$?
$\tfrac18$ ¦ $\tfrac14$ ¦ $\tfrac12$ ¦ $\tfrac1{16}$
Stamfaren får 2, og begge får 2: $\left(\frac12\right)^3$.
Hva må skje for at det skal bli fire barnebarn?
*Prosessen starter med 3 individer. Hva er den genererende funksjonen til antallet i generasjon $n$?
$G_n(s)^3$ ¦ $3G_n(s)$ ¦ $G_n(s^3)$ ¦ $G_{3n}(s)$
Tre uavhengige slekter, og genererende funksjoner til uavhengige summer ganges.
Hva gjør du med genererende funksjoner når uavhengige variabler legges sammen?
@8.3
Når dør slekten sikkert ut (og ikke alle får nøyaktig ett barn)?
Når $\mu\le1$ ¦ Når $\mu<2$ ¦ Når $p_0>0$ ¦ Alltid
Også i grensetilfellet $\mu=1$ er utdøing sikker.
Hva er grensen for snittet?
$s=G(s)$ har løsningene 0,4 og 1. Hva er utdøingssannsynligheten?
0,4 ¦ 1 ¦ 0,6 ¦ 0
Den minste ikke-negative løsningen.
Hvilken av løsningene skal du velge?
$q=0{,}5$. Hva er sannsynligheten for utdøing når det starter med 3 individer?
0,125 ¦ 0,5 ¦ 1,5 ¦ 0,875
$0{,}5^3$.
Alle slektene må dø ut.
*$p_0=\frac15$ og $p_2=\frac45$. Hva er $q$?
$\tfrac14$ ¦ $\tfrac15$ ¦ $\tfrac45$ ¦ 1
Med bare 0 og 2 barn er $q=\frac{p_0}{p_2}$ når $\mu>1$.
Løs $s=\frac15+\frac45s^2$.
*$q=0{,}3$. Slekten har 2 individer i generasjon 5. Hva er sannsynligheten for at den overlever for alltid?
0,91 ¦ 0,7 ¦ 0,09 ¦ 0,49
$1-0{,}3^2$.
Regn ut sannsynligheten for at begge slektene dør ut.
*Grafen til $G$ ligger over linjen $y=s$ på hele $[0,1)$. Hva betyr det?
Utdøing er sikker ¦ $q=0$ ¦ $\mu>1$ ¦ $p_0=0$
Da er $s=1$ eneste løsning i $[0,1]$, og $q=1$.
Hvor krysser grafen linjen?
@9.1
Lageret har plass til 4 og fylles til 4 når det er høyst 1 igjen. $X_n=1$ og $D=2$. Hva er $X_{n+1}$?
2 ¦ 0 ¦ $-1$ ¦ 4
Først fylles det til 4, så trekkes 2 fra.
Fylles det på først?
Lageret fylles når det er høyst 1 igjen. $X_n=3$ og $D=5$. Hva er $X_{n+1}$?
0 ¦ $-2$ ¦ 3 ¦ 4
Det fylles ikke, og beholdningen kan ikke bli negativ.
Hva skjer når etterspørselen er større enn lageret?
Hvorfor er radene like for alle beholdninger der det fylles på?
Perioden starter da alltid med fullt lager ¦ Etterspørselen er den samme hver dag ¦ Kjeden er i likevekt ¦ $\pi$ er uniform
Det spiller ingen rolle om det var 0 eller 1 igjen når lageret uansett fylles helt opp.
Hva er beholdningen rett etter påfyll?
*Plass 2, påfyll når det er tomt, og $D$ er 0, 1, 2 med $\frac13$ hver. Hva er $p_{10}$?
$\tfrac23$ ¦ $\tfrac13$ ¦ 1 ¦ 0
Fra 1 uten påfyll blir det 0 når $D$ er 1 eller 2.
Hvilke etterspørsler tømmer lageret?
*Plass 2, påfyll når det er tomt, og $D$ er 0, 1, 2 med $\frac13$ hver. Hva er $p_{01}$?
$\tfrac13$ ¦ $\tfrac23$ ¦ 0 ¦ 1
Fra 0 fylles det til 2, og 1 igjen krever $D=1$.
Start perioden med 2.
*Varer som bestilles, kommer først etter to perioder. Hva må tilstanden inneholde?
Beholdningen og hva som er bestilt i de to siste periodene ¦ Bare beholdningen ¦ Bare bestillingene ¦ All tidligere etterspørsel
Du må vite hva som er på vei, og når det kommer.
Hva trenger du for å finne beholdningen neste gang?
@9.2
$\pi=(0{,}2;0{,}5;0{,}3)$ på $\{0,1,2\}$, og lageret fylles i 0. Et påfyll koster 50. Påfyllskostnad per periode?
10 ¦ 50 ¦ 25 ¦ 15
$0{,}2\cdot50$.
Hvor stor andel av periodene har påfyll?
Påfyll skjer i 20 % av periodene. Hvor lenge går det i snitt mellom to påfyll?
5 perioder ¦ 20 perioder ¦ 2 perioder ¦ 4 perioder
$\frac1{0{,}2}$.
Ta den inverse.
Hva trenger du for å sammenligne to terskler?
En egen $\pi$ for hver terskel ¦ Samme $\pi$ for begge ¦ Bare prisene ¦ Bare etterspørselen
Terskelen endrer overgangsmatrisen, og dermed likevekten.
Hva skjer med $P$ når regelen endres?
*Terskel 0 koster $0{,}3a+0{,}2b$, og terskel 1 koster $0{,}5a$. Når er terskel 1 best?
Når $b>a$ ¦ Når $b<a$ ¦ Alltid ¦ Når $a>2b$
$0{,}5a<0{,}3a+0{,}2b$ gir $a<b$.
Sett opp ulikheten.
*Forventet etterspørsel er 2 per periode, og 0,3 blir ikke dekket. Påfyllene er på 3,4 enheter i snitt. Hvor ofte fylles det?
I halvparten av periodene ¦ I 30 % av periodene ¦ I hver periode ¦ I 85 % av periodene
Inn er lik ut: $3{,}4g=1{,}7$, så $g=0{,}5$.
Hvor mye selges per periode?
*Hva sier «inn lik ut» i likevekt for et lager?
Det som fylles på per periode, er lik det som selges per periode ¦ Påfyll er lik etterspørselen ¦ Beholdningen er konstant ¦ Antall påfyll er lik antall salg
Beholdningen vokser ikke over tid. Tapt salg tas aldri ut av lageret.
Hva tas faktisk ut av lageret?
@9.3
En del byttes når den svikter. Levetiden er 5 perioder i snitt, og et bytte koster 200. Kostnad per periode?
40 ¦ 200 ¦ 1000 ¦ 5
$\frac{200}5$.
Kostnad per syklus delt på lengden.
Hva er felles for lager, maskinslitasje og bonusordninger?
Finn $\pi$, og vei kostnaden i hver tilstand ¦ De er alle reversible ¦ De har alle to tilstander ¦ De har alle absorberende tilstander
Oppskriften er tilstander, matrise, likevekt og snittkostnad.
Hvilke fire trinn går igjen?
En maskin er god 80 % av tiden og lager da 100 enheter, ellers 30. Snitt per periode?
86 ¦ 65 ¦ 80 ¦ 130
$0{,}8\cdot100+0{,}2\cdot30$.
Vei produksjonen med andelen tid.
*Planlagt bytte koster 10 per 4 perioder, og å vente koster 30 per 10 perioder. Hva er best?
Planlagt, 2,5 mot 3 per periode ¦ Å vente, 30 mot 40 per syklus ¦ De er like gode ¦ Å vente, for det gir færre bytter
$\frac{10}4=2{,}5$ og $\frac{30}{10}=3$.
Sammenlign per periode, ikke per syklus.
*En bonusordning har klasse 0, 1, 2 med opp 0,8 og ned 0,2 (blir stående i endene). Hva er $\frac{\pi_2}{\pi_0}$?
16 ¦ 4 ¦ 8 ¦ 0,0625
Hvert snitt gir faktoren $\frac{0{,}8}{0{,}2}=4$.
Bruk snittbalanse to ganger.
*Hvorfor er levetid med konstant sviktsannsynlighet et dårlig argument for planlagt bytte?
En gammel del er like god som en ny ¦ Delen svikter aldri ¦ Byttet er alltid gratis ¦ Levetiden er for kort
Geometrisk levetid er hukommelsesløs, så du betaler for et bytte uten å vinne noe.
Hva vinner du på å bytte en del som ikke eldes?
En maskin går i snitt 20 dager og er så til reparasjon i 5. Hvor stor andel av tiden går den?
0,8 ¦ 0,75 ¦ 0,25 ¦ 0,2
$\frac{20}{20+5}=0{,}8$.
Del på lengden av hele syklusen.
En del varer 4 perioder i snitt før den byttes. I hvor stor andel av periodene skjer det et bytte?
0,25 ¦ 0,4 ¦ 0,2 ¦ 0,75
Ett bytte per syklus på 4 perioder.
Hvor mange bytter er det per syklus?
I en bonusordning er $\pi=(0{,}2,\ 0{,}3,\ 0{,}5)$ og premiene 1000, 800 og 600. Hva er snittpremien?
740 ¦ 800 ¦ 600 ¦ 720
$200+240+300=740$.
Vei hver premie med $\pi_i$.
*En del svikter i første periode med 0,3. Ellers byttes den etter to perioder. Hvor lang er en syklus i snitt?
1,7 ¦ 2 ¦ 1,3 ¦ 1,5
$0{,}3\cdot1+0{,}7\cdot2=1{,}7$.
Syklusen varer enten én eller to perioder.
*En del svikter i første periode med 0,3, og det koster 30. Ellers byttes den etter to perioder for 10. Omtrent hva er kostnaden per periode?
9,41 ¦ 16 ¦ 8 ¦ 20
Kostnaden per syklus er $0{,}3\cdot30+0{,}7\cdot10=16$, og syklusen varer 1,7 perioder.
Del forventet kostnad på forventet sykluslengde.
*En maskin går fra god til slitt med 0,1 og blir reparert fra slitt med 0,5. En reparasjon koster 60. Kostnad per periode?
5 ¦ 30 ¦ 10 ¦ 6
$\pi_{\text{slitt}}=\frac{0{,}1}{0{,}6}=\frac16$, og $\frac16\cdot0{,}5\cdot60=5$.
Finn hvor ofte overgangen fra slitt til god skjer.
@10.1
$X\sim\text{Exp}(3)$ og $Y\sim\text{Exp}(1)$ er uavhengige. Hva er $\mathbb P(X<Y)$?
$\tfrac34$ ¦ $\tfrac14$ ¦ $\tfrac13$ ¦ $\tfrac12$
$\frac3{3+1}$.
Sin egen rate delt på summen.
Tre klokker har rate 1, 2 og 3. Hvor lenge går det i snitt til den første ringer?
$\tfrac16$ ¦ $\tfrac13$ ¦ 2 ¦ $1$
Minimum har rate $1+2+3=6$.
Legg sammen ratene.
Påvirker det hvem som vinner, at den første ringingen kom sent?
Nei, de to er uavhengige ¦ Ja, da er den tregeste oftere vinner ¦ Ja, da er den raskeste oftere vinner ¦ Bare når ratene er like
Hvem som ringer først, er uavhengig av når.
Tenk på at klokkene er hukommelsesløse.
*Fire pærer har uavhengige levetider $\text{Exp}(1)$. Forventet tid fra den første til den andre svikter?
$\tfrac13$ ¦ $\tfrac14$ ¦ $\tfrac12$ ¦ 1
Da er det tre igjen, med samlet rate 3.
Hvor mange lever etter den første svikten?
*$X\sim\text{Exp}(2)$ og $Y\sim\text{Exp}(3)$ er uavhengige. Hva er $\mathbb E[\max(X,Y)]$?
$\tfrac{19}{30}$ ¦ $\tfrac56$ ¦ $\tfrac15$ ¦ $\tfrac12$
$\frac12+\frac13-\frac15=\frac{19}{30}$.
$\max=X+Y-\min$.
*Klokke A har rate 1 og B rate 2. Hva er sannsynligheten for at B ringer to ganger før A (B starter på nytt)?
$\tfrac49$ ¦ $\tfrac23$ ¦ $\tfrac13$ ¦ $\tfrac29$
$\left(\frac23\right)^2$, siden kappløpet starter på nytt etter hver ringing.
Hva er sjansen for at B vinner én gang?
@10.2
Hvilken er en definisjon av Poissonprosessen?
Uavhengige, eksponentialfordelte mellomtider med samme rate ¦ Mellomtider som alle er like lange ¦ Poissonfordelte mellomtider ¦ Uniforme mellomtider
Den er ekvivalent med uavhengige, Poissonfordelte tilvekster.
Hva er fordelt hvordan: antall eller ventetid?
Hva er $\{N_t\ge n\}$ det samme som?
$\{J_n\le t\}$ ¦ $\{J_n\ge t\}$ ¦ $\{J_{n+1}\le t\}$ ¦ $\{J_n=t\}$
Minst $n$ hendelser innen $t$ betyr at nummer $n$ er kommet.
Når må hendelse nummer $n$ ha skjedd?
Hva er $\mathbb P(N_h\ge2)$ for svært liten $h$?
$o(h)$ ¦ $\lambda h$ ¦ $1-\lambda h$ ¦ $2\lambda h$
To hendelser i et lite tidsrom er mye mindre sannsynlig enn én.
Hvor stor er den sammenlignet med $\lambda h$?
*Hendelsene kommer én om gangen, med uavhengige tilvekster, men raten varierer med tiden. Hva er det?
En inhomogen Poissonprosess ¦ En vanlig Poissonprosess ¦ En fornyelsesprosess ¦ En Brownsk bevegelse
Den vanlige prosessen krever i tillegg at tilvekstene bare avhenger av lengden på intervallet.
Hvilket krav er brutt?
*Hva er tettheten til $J_2$ i en Poissonprosess med rate $\lambda$?
$\lambda^2te^{-\lambda t}$ ¦ $2\lambda e^{-2\lambda t}$ ¦ $\lambda e^{-\lambda t}$ ¦ $\lambda^2e^{-\lambda t}$
Summen av to uavhengige $\text{Exp}(\lambda)$ er Gamma$(2,\lambda)$.
$J_2$ er en sum av to mellomtider.
*Hva er $\mathbb P(J_1>2,J_2>3)$ når $\lambda=1$?
$2e^{-3}$ ¦ $e^{-5}$ ¦ $e^{-3}$ ¦ $3e^{-3}$
Ingen innen 2, og høyst én i $(2,3]$: $e^{-2}\cdot e^{-1}(1+1)$.
Oversett til antall i $[0,2]$ og $(2,3]$.
@10.3
Raten er 4. Hva er forventet antall hendelser mellom $t=2$ og $t=5$?
12 ¦ 20 ¦ 8 ¦ 4
$4\cdot3$.
Hvor langt er intervallet?
Er $N_3$ og $N_7-N_3$ uavhengige?
Ja, intervallene overlapper ikke ¦ Nei, begge inneholder $N_3$ ¦ Bare når $\lambda=1$ ¦ Nei, for $N_7\ge N_3$
Tilvekster over disjunkte intervaller er uavhengige.
Hvilke tidsrom handler de om?
$\lambda=2$. Hva er $\operatorname{Var}(N_5)$?
10 ¦ 5 ¦ 2 ¦ 50
Variansen er lik forventningen, $2\cdot5$.
Hva vet du om varians i Poissonfordelingen?
*$\lambda=1$. Hva er $\mathbb P(N_2=1,N_3=1)$?
$2e^{-3}$ ¦ $3e^{-3}$ ¦ $2e^{-2}$ ¦ $e^{-3}$
Én i $(0,2]$ og ingen i $(2,3]$: $2e^{-2}\cdot e^{-1}$.
Skriv om til to disjunkte intervaller.
*$\lambda=1$. Hva er $\mathbb E[N_5\mid N_2=3]$?
6 ¦ 5 ¦ 3 ¦ 7,5
$3+1\cdot(5-2)$.
Hvor mange nye kommer i snitt etter tid 2?
*$\lambda=1$. Hva er $\mathbb E[N_2\mid N_5=10]$?
4 ¦ 2 ¦ 5 ¦ 7
Gitt 10 på $[0,5]$ er hver i $[0,2]$ med $\frac25$.
Nå er framtiden kjent. Hvor ligger de 10?
@10.4
Kunder kommer med rate 12 per time, og 25 % betaler kontant. Hva er raten for kontantkunder?
3 per time ¦ 12 per time ¦ 9 per time ¦ 4 per time
$12\cdot0{,}25$.
Uttynning ganger raten.
To uavhengige Poissonprosesser har rate 2 og 5. Hva er mellomtidene i den sammenslåtte?
$\text{Exp}(7)$ ¦ $\text{Exp}(3{,}5)$ ¦ $\text{Exp}(10)$ ¦ Ikke eksponentialfordelte
Ratene legges sammen.
Hva er raten til minimum?
Hva er forholdet mellom antall av de to typene etter uttynning?
De er uavhengige ¦ De er negativt korrelerte ¦ De er positivt korrelerte ¦ De er like
Det er en spesiell egenskap ved Poissonprosessen.
Forteller mange av den ene typen noe om den andre?
*Typene A og B har rate 2 og 3. Hva er sannsynligheten for at de tre neste hendelsene er A, B, A?
$\tfrac{12}{125}$ ¦ $\tfrac{18}{125}$ ¦ $\tfrac6{25}$ ¦ $\tfrac8{125}$
$\frac25\cdot\frac35\cdot\frac25$.
Hver hendelse er A med $\frac2{2+3}$, uavhengig.
*Det kom 8 kontantkunder i dag, og raten for andre kunder er 9 per time. Forventet antall andre kunder på 8 timer?
72 ¦ 24 ¦ 80 ¦ 64
De to typene er uavhengige, så antall kontantkunder er uten betydning.
Påvirker opplysningen den andre typen?
*Hver bil har 1 eller 2 passasjerer med $\frac12$. Er antall passasjerer en Poissonprosess?
Nei, for den kan hoppe med 2 ¦ Ja, med rate $1{,}5\lambda$ ¦ Ja, med rate $2\lambda$ ¦ Bare når $\lambda=1$
Det er en sammensatt Poissonprosess. En Poissonprosess vokser med 1 om gangen.
Hvor mye kan antallet øke på én gang?
@10.5
Det kom én kunde i løpet av en time. Når kom hun?
Uniformt fordelt over timen ¦ Oftest tidlig ¦ Oftest midt i ¦ Eksponentialfordelt over timen
Gitt $N_1=1$ er tidspunktet uniformt på $[0,1]$.
Er noe tidspunkt mer sannsynlig når antallet er kjent?
Det kom 4 kunder på 2 timer. Forventet antall i den første halvtimen?
1 ¦ 2 ¦ 0,5 ¦ 4
Hver er der med $\frac{0{,}5}2=\frac14$.
Hvor stor andel av tiden er det?
Det kom 3 kunder på 1 time. Hva er sannsynligheten for at alle kom i de første 30 minuttene?
$\tfrac18$ ¦ $\tfrac12$ ¦ $\tfrac16$ ¦ $\tfrac14$
$\left(\frac12\right)^3$.
Tidspunktene er uavhengige og uniforme.
*Det kom 4 kunder på 1 time. Forventet tidspunkt for den siste?
48 minutter ¦ 60 minutter ¦ 45 minutter ¦ 30 minutter
Maksimum av 4 uniforme har snitt $\frac45$.
Fire punkter deler timen i fem like lange biter i snitt.
*Hvorfor avhenger ikke fordelingen av tidspunktene av $\lambda$ når antallet er kjent?
$\lambda$ forkortes når du deler på $\mathbb P(N_t=n)$ ¦ Fordi $\lambda$ alltid er 1 ¦ Fordi antallet er lik $\lambda t$ ¦ Fordi mellomtidene er like
All informasjon om $\lambda$ ligger i antallet.
Skriv ut den betingede sannsynligheten.
*Det kom 2 kunder på 1 time. Hva er sannsynligheten for at det var mer enn 30 minutter mellom dem?
$\tfrac14$ ¦ $\tfrac12$ ¦ $\tfrac34$ ¦ $\tfrac18$
For to uavhengige uniforme er $\mathbb P(|U-V|>\frac12)=\left(\frac12\right)^2$.
Tegn kvadratet $[0,1]^2$, og finn området der avstanden er over $\frac12$.
Det kom 6 kunder på 3 timer i en Poissonprosess. Hvor mange av dem kom i den første timen i snitt?
2 ¦ 6 ¦ 3 ¦ Det kommer an på raten
Hver av dem kom i den første timen med sannsynlighet $\frac13$.
Gitt antallet er tidspunktene uniforme.
@10.6
$\lambda(t)=3t^2$. Forventet antall hendelser på $[0,2]$?
8 ¦ 12 ¦ 24 ¦ 6
$\int_0^23t^2\,dt=8$.
Integrer raten.
Skader kommer med rate 10 per år og koster 2 i snitt. Forventet årssum?
20 ¦ 10 ¦ 5 ¦ 12
$10\cdot2$.
Rate ganger snitt.
Hva er variansen til en sammensatt Poissonsum over tiden $t$?
$\lambda t\,\mathbb E[Y^2]$ ¦ $\lambda t\operatorname{Var}(Y)$ ¦ $(\lambda t)^2\operatorname{Var}(Y)$ ¦ $\lambda t\,\mathbb E[Y]^2$
Både antallet og beløpene er usikre, og leddene slår seg sammen til $\mathbb E[Y^2]$.
Total varians med $\mathbb E[N]=\operatorname{Var}(N)$.
*$\lambda(t)=6$ på dagen (12 t) og 1 på natten (12 t). Sannsynligheten for ingen hendelser på en natt?
$e^{-12}$ ¦ $e^{-1}$ ¦ $e^{-84}$ ¦ $e^{-6}$
Forventet antall på natten er $1\cdot12$.
Integrer raten bare over natten.
*Skader har alle samme størrelse $c$. Hva er standardavviket til summen når forventet antall er 25?
$5c$ ¦ $25c$ ¦ 0 ¦ $c$
Variansen er $25c^2$.
Hva er $\mathbb E[Y^2]$ når $Y$ alltid er $c$?
*I en inhomogen prosess er raten lav nå og høy senere. Hvordan er ventetiden til neste hendelse?
Ikke eksponentialfordelt ¦ $\text{Exp}$ med snittraten ¦ $\text{Exp}$ med raten nå ¦ Uniform
$\mathbb P(T>t)=e^{-\int_0^t\lambda(s)ds}$, og det er bare eksponentialfordelt når raten er konstant.
Hva er sannsynligheten for ingen hendelser før $t$?
@11.1
Hva er $q_{11}$ når ratene ut av 1 er 2 til tilstand 2 og 5 til tilstand 3?
$-7$ ¦ 7 ¦ 0 ¦ $-3{,}5$
Diagonalen er minus summen av ratene ut.
Raden skal summere til 0.
$q_{11}=-4$. Hvor lenge blir kjeden i 1 i snitt?
$\tfrac14$ ¦ 4 ¦ $-4$ ¦ 1
Oppholdet er $\text{Exp}(4)$.
Hva er snittet når raten er 4?
Hvilken kan være en generatormatrise?
$\begin{pmatrix}-2&2\\5&-5\end{pmatrix}$ ¦ $\begin{pmatrix}0{,}4&0{,}6\\0{,}5&0{,}5\end{pmatrix}$ ¦ $\begin{pmatrix}2&-2\\-5&5\end{pmatrix}$ ¦ $\begin{pmatrix}-2&3\\5&-5\end{pmatrix}$
Radene summerer til 0, og ratene utenfor diagonalen er ikke negative.
Sjekk radsummen og fortegnene.
*Ratene fra 1 er 2 til 2 og 5 til 3. Hva er sannsynligheten for å gå til 3 når kjeden forlater 1?
$\tfrac57$ ¦ $\tfrac52$ ¦ $\tfrac12$ ¦ $\tfrac27$
Rate delt på samlet rate.
Klokkene konkurrerer.
*Hva er omtrent $p_{12}(0{,}01)$ når $q_{12}=3$?
0,03 ¦ 3 ¦ 0,97 ¦ 0,3
$p_{12}(h)\approx q_{12}h$.
En rate ganget med et lite tidsrom gir omtrent en sannsynlighet.
*Du måler tiden i minutter i stedet for timer. Hva skjer med $Q$?
Alle elementene deles på 60 ¦ Alle elementene ganges med 60 ¦ Ingenting ¦ Bare diagonalen endres
Rate per minutt er $\frac1{60}$ av rate per time. Likevekten er den samme.
Hvor mange hendelser skjer per minutt når det er 60 per time?
*Rad 1 i $Q$ er $(-6,\ 2,\ 4)$. Hva er sannsynligheten for at kjeden har vært i 1 hele tiden fram til $t=\frac16$?
$e^{-1}$ ¦ $e^{-6}$ ¦ $\tfrac16$ ¦ $1-e^{-1}$
Oppholdstiden er eksponentialfordelt med rate 6, og $6\cdot\frac16=1$.
Hva forteller diagonalelementet?
@11.2
Hva er de tre måtene å beskrive samme prosess på?
Opphold og hoppkjede, konkurrerende klokker, og små tidssteg ¦ Egenverdier, sporet og determinanten ¦ Likevekt, periode og klasser ¦ Poisson, binomisk og geometrisk
Alle gir samme prosess, og du velger den som passer oppgaven.
Hvordan kan du simulere kjeden? Og hva skjer på et lite tidsrom?
Hvordan simulerer du oppholdet i en tilstand med rate $q$ fra et uniformt tall $U$?
$-\frac{\ln U}q$ ¦ $-q\ln U$ ¦ $\frac Uq$ ¦ $e^{-qU}$
$\mathbb P\left(-\frac{\ln U}q>t\right)=\mathbb P(U<e^{-qt})=e^{-qt}$.
Løs $u=e^{-qt}$ for $t$.
To maskiner svikter hver med rate 3. Hva er raten ut av «begge virker»?
6 ¦ 3 ¦ 9 ¦ 1,5
To klokker går samtidig.
Hvor mange klokker går?
*Hoppkjeden og oppholdene er kjent. Hva er $q_{ij}$?
$q_i\pi_{ij}$, rate ut ganger hoppsannsynlighet ¦ $\frac{\pi_{ij}}{q_i}$ ¦ $q_i+\pi_{ij}$ ¦ $\pi_{ij}$
Samlet rate ut fordeles etter hoppsannsynlighetene.
Hvordan fordeles den samlede raten?
*En klokke ringer, og kjeden går til 2. Hva skjer med de andre klokkene fra tilstand 1 som ikke ringte?
De kan glemmes, for de nye klokkene er like gode ¦ De må telles videre ¦ De ringer med en gang i 2 ¦ De får dobbelt rate
Hukommelsesløsheten gjør at vi kan starte nye klokker i den nye tilstanden.
Hva husker en eksponentialklokke?
*Reparasjon tar nøyaktig 1 time. Kan antall hele maskiner være en Markovkjede i kontinuerlig tid?
Nei, for du må vite når reparasjonen startet ¦ Ja, med rate 1 ¦ Ja, når det er én maskin ¦ Nei, for det er for få tilstander
Opphold i en Markovkjede må være hukommelsesløse.
Hvilken fordeling må oppholdene ha?
@11.3
Hva er $P(0)$?
Identitetsmatrisen ¦ Nullmatrisen ¦ $Q$ ¦ $\pi$ i alle rader
Etter null tid har kjeden ikke flyttet seg.
Hvor er kjeden etter null tid?
Hva er foroverligningen?
$P'(t)=P(t)Q$ ¦ $P'(t)=Q$ ¦ $P(t)=P'(t)Q$ ¦ $P'(t)=P(t)+Q$
Det siste lille tidsrommet står til høyre.
Hva deles opp, den første eller den siste biten?
Hva er løsningen $P(t)$ for en endelig kjede?
$e^{tQ}$ ¦ $Q^t$ ¦ $tQ$ ¦ $I+tQ$
Matriseeksponentialen løser $P'=PQ$ med $P(0)=I$.
Hva er løsningen på $p'=qp$ med $p(0)=1$?
*To tilstander med rate 1 (fra 1 til 2) og 3 (fra 2 til 1). Hva er $p_{11}(t)$?
$\frac34+\frac14e^{-4t}$ ¦ $\frac14+\frac34e^{-4t}$ ¦ $\frac34+\frac14e^{-t}$ ¦ $e^{-t}$
$\pi_1=\frac34$, og ved $t=0$ skal svaret være 1.
Sjekk $t=0$ og $t\to\infty$.
*Hva er $p_{11}'(0)$?
$q_{11}$ ¦ 0 ¦ 1 ¦ $\pi_1$
$P'(0)=P(0)Q=Q$.
Sett $t=0$ i ligningen.
*$e^{-t}$ er sannsynligheten for å være i 1 ved tid $t$ fra start i 1. Hva kan du lese ut?
Raten ut av 1 er 1, og kjeden kommer aldri tilbake ¦ Likevekten i 1 er $e^{-1}$ ¦ Kjeden har periode 1 ¦ Raten ut av 1 er $e$
$p_{11}(t)=\mathbb P(\text{ikke forlatt innen }t)$ betyr at retur ikke bidrar.
Sammenlign med sannsynligheten for at oppholdet fortsatt varer.
@11.4
Ratene er 2 fra 1 til 2 og 6 fra 2 til 1. Hva er $\pi_1$?
$\tfrac34$ ¦ $\tfrac14$ ¦ $\tfrac13$ ¦ $\tfrac23$
$2\pi_1=6\pi_2$.
Kjeden er mest der den går sjeldnest fra.
Hvilken ligning gir den stasjonære fordelingen?
$\pi Q=0$ ¦ $\pi Q=\pi$ ¦ $Q\pi=0$ ¦ $\pi P=Q$
Rate inn er lik rate ut i alle tilstander.
Hva skal endringen være i likevekt?
Kjeden er 0,2 timer i 1 per besøk, og en hel runde tar 1 time. Hvor stor andel av tiden er den i 1?
0,2 ¦ 0,8 ¦ 5 ¦ 0,25
Opphold delt på tid per runde.
Del oppholdet på hele runden.
*Alle ratene dobles. Hva skjer med $\pi$ og med returtidene?
$\pi$ er uendret, og returtidene halveres ¦ Begge dobles ¦ $\pi$ dobles ¦ Begge er uendret
Kjeden gjør det samme, bare dobbelt så fort.
Hva skjer med en film som spilles i dobbelt tempo?
*$\pi_1=0{,}25$ og $q_1=2$. Hva er forventet tid mellom to ankomster til 1?
2 ¦ 4 ¦ 0,5 ¦ 8
$m_1=\frac1{q_1\pi_1}=\frac1{0{,}5}$.
Andelen tid er oppholdet $\frac12$ delt på returtiden.
*$\pi_1=0{,}25$ og $q_{12}=4$. Hvor mange hopp fra 1 til 2 er det per tidsenhet i det lange løp?
1 ¦ 4 ¦ 0,25 ¦ 16
$\pi_1q_{12}$.
Hvor stor del av tiden er klokken i gang?
@11.5
Hva er konstantleddet i ligningen for forventet tid i tilstand $i$?
$\frac1{q_i}$ ¦ 1 ¦ $q_i$ ¦ $\pi_i$
Forventet opphold i $i$.
Hva erstatter «ett steg» i kontinuerlig tid?
Fra 1 går kjeden til mål med rate 2, og ingen andre steder. Forventet tid til mål?
$\tfrac12$ ¦ 2 ¦ 1 ¦ 4
Ventetiden er $\text{Exp}(2)$.
Hva er snittet av en $\text{Exp}(2)$?
Hva trenger du for å finne treffsannsynligheter i kontinuerlig tid?
Bare hoppkjeden ¦ Bare oppholdene ¦ Likevekten ¦ $P(t)$ for alle $t$
Hvor kjeden ender, avhenger ikke av hvor lang tid den bruker.
Betyr farten noe for hvor den havner?
*Fra 1 er ratene 1 til mål og 3 til felle. Hva er forventet tid til kjeden stopper?
$\tfrac14$ ¦ 1 ¦ $\tfrac13$ ¦ 4
Samlet rate er 4.
Hva er samlet rate ut?
*Kjeden går $1\to2\to3$ med rate 2 og 5. Forventet tid fra 1 til 3?
0,7 ¦ $\tfrac17$ ¦ 7 ¦ 3,5
$\frac12+\frac15$.
Legg sammen oppholdene.
*Du dobler bare raten ut av tilstand 2, med samme hoppsannsynligheter. Hva skjer?
Treffsannsynlighetene er like, og tiden i 2 halveres ¦ Begge deler endres ¦ Ingen av delene endres ¦ Treffsannsynlighetene dobles
Hoppkjeden er uendret.
Hva bestemmes av hoppkjeden, og hva av oppholdene?
Fra 1 kan kjeden bare gå til målet, og det skjer med rate 4. Hva er forventet tid dit?
$\tfrac14$ ¦ 4 ¦ 1 ¦ $e^{-4}$
Tiden er eksponentialfordelt med rate 4, og snittet er $\frac14$.
Hva er snittet i en eksponentialfordeling?
Kjeden går fra 1 til 2 med rate 2 og fra 2 til målet med rate 5. Hva er forventet tid fra 1 til målet?
0,7 ¦ 7 ¦ $\tfrac17$ ¦ 0,1
$\frac12+\frac15=0{,}7$.
Legg sammen oppholdstidene, ikke ratene.
@11.6
Hva må $\Lambda$ minst være i uniformisering?
Den største raten ut av noen tilstand ¦ Den minste raten ut ¦ Summen av alle rater ¦ 1
Ellers får $\hat P=I+\frac Q\Lambda$ negative tall på diagonalen.
Når blir diagonalen negativ?
Hva er $\hat P$ i uniformisering?
$I+\frac Q\Lambda$ ¦ $\Lambda Q$ ¦ $\frac Q\Lambda$ ¦ $e^{\Lambda Q}$
Ved hver ring flytter kjeden seg eller blir stående.
Hva skal radsummene være?
Hva betyr det at en kjede eksploderer?
Den gjør uendelig mange hopp på endelig tid ¦ Den når en uendelig tilstand på første hopp ¦ Den slutter å hoppe ¦ Ratene blir 0
Oppholdene blir korte så raskt at summen er endelig.
Hva er summen av oppholdene?
*$Q=\begin{pmatrix}-1&1\\4&-4\end{pmatrix}$ og $\Lambda=4$. Hva er $\hat p_{11}$?
0,75 ¦ 0,25 ¦ 0 ¦ 1
$1-\frac14$.
Regn ut $1+\frac{q_{11}}\Lambda$.
*En ren fødselsprosess har rater $q_n=n^3$ for $n\ge1$. Eksploderer den?
Ja, for $\sum\frac1{n^3}$ er endelig ¦ Nei, for $\sum\frac1{n^3}$ er uendelig ¦ Nei, for ratene er endelige ¦ Bare når den starter i 1
Forventet samlet tid er endelig.
Summer de forventede oppholdene.
*Hva er fordelingen til antall ringer innen $t$ i uniformisering?
Poisson$(\Lambda t)$ ¦ $\text{Exp}(\Lambda)$ ¦ Binomisk ¦ Geometrisk
Ringene er en Poissonprosess med rate $\Lambda$.
Ringene kommer med konstant rate.
@12.1
$\lambda_0=3$ og $\mu_1=6$. Hva er $\frac{\pi_1}{\pi_0}$?
$\tfrac12$ ¦ 2 ¦ 3 ¦ 18
$3\pi_0=6\pi_1$.
Strøm opp er lik strøm ned.
Hva kjennetegner en fødsels- og dødsprosess?
Den går bare ett steg opp eller ned om gangen ¦ Den kan bare vokse ¦ Den har alltid endelig mange tilstander ¦ Ratene er like i alle tilstander
Ratene kan avhenge av $n$.
Hvilke hopp er lov?
Hvor lenge er prosessen i $n$ i snitt?
$\frac1{\lambda_n+\mu_n}$ ¦ $\frac1{\lambda_n}$ ¦ $\lambda_n+\mu_n$ ¦ $\frac1{\lambda_n\mu_n}$
To klokker konkurrerer.
Hva er samlet rate ut?
*$\lambda_n=2$ for alle $n$ og $\mu_n=n$. Hva er likevekten?
Poisson(2) ¦ Geometrisk ¦ Den finnes ikke ¦ Uniform
$\pi_n=\frac{2^n}{n!}\pi_0$.
Gang sammen forholdene $\frac{\lambda_{k-1}}{\mu_k}$.
*$\lambda_n=\mu_{n+1}$ for alle $n$ på $\{0,1,2,\dots\}$. Hva er sant?
Det finnes ingen stasjonær fordeling ¦ $\pi$ er geometrisk ¦ $\pi$ er Poisson ¦ $\pi_0=1$
Alle $\pi_n$ måtte vært like, og det går ikke med uendelig mange.
Hva blir forholdet mellom nabotilstander?
*$\pi$ på $\{0,1,2\}$ har vektene 1, 3 og 6. Hva er forventet antall?
1,5 ¦ 2 ¦ 1 ¦ 15
$\frac{0\cdot1+1\cdot3+2\cdot6}{10}$.
Normer vektene først.
@12.2
M/M/1 med $\rho=0{,}75$. Hva er $L$?
3 ¦ 0,75 ¦ 4 ¦ 0,25
$\frac{0{,}75}{0{,}25}$.
$L=\frac\rho{1-\rho}$.
Hva sier Littles lov?
$L=\lambda W$ ¦ $W=\lambda L$ ¦ $L=\frac\lambda W$ ¦ $L=W$
Antall i systemet er raten inn ganger tiden hver blir.
Hvor mange er inne når 10 kommer i timen og hver blir i 2 timer?
Hvor stor andel av tiden er betjeneren ledig i en stabil M/M/1-kø?
$1-\tfrac\lambda\mu$ ¦ $\tfrac\lambda\mu$ ¦ $\tfrac1\mu$ ¦ $\mu-\lambda$
Ledig betyr tomt system, og $\pi_0=1-\rho$.
Hvilken tilstand svarer til ledig betjener?
*$\lambda=9$ og $\mu=10$ per time. Hvor lenge er en kunde i systemet i snitt?
1 time ¦ 6 minutter ¦ 9 timer ¦ 54 minutter
$\frac1{\mu-\lambda}=1$.
$W=\frac1{\mu-\lambda}$.
*Hva skjer med $L$ når både $\lambda$ og $\mu$ dobles i en M/M/1-kø?
Den er uendret ¦ Den dobles ¦ Den halveres ¦ Den firedobles
$L$ avhenger bare av $\rho$. Ventetiden $W$ halveres.
Hva avhenger $L$ av?
*En M/M/1/2-kø (plass til 2) har $\rho=1$. Hvor stor andel av kundene avvises?
$\tfrac13$ ¦ $\tfrac12$ ¦ 0 ¦ 1
Alle tre tilstandene er like sannsynlige, og kundene ser likevekten.
Hva blir vektene når $\rho=1$?
@12.3
Hva er avgangene fra en stabil M/M/1-kø i likevekt?
En Poissonprosess med rate $\lambda$ ¦ En Poissonprosess med rate $\mu$ ¦ Ikke en Poissonprosess ¦ En prosess med rate $\mu-\lambda$
Burkes teorem. Like mange går ut som kommer inn.
Hvor mange kan gå ut per time i snitt?
To køer i serie har belastning 0,5 og 0,8. Hva er sannsynligheten for at begge er tomme?
0,1 ¦ 0,4 ¦ 0,7 ¦ 0,2
$0{,}5\cdot0{,}2$.
I likevekt er antallene uavhengige.
Kunder kommer med rate 2 til to køer i serie med $\mu_1=3$ og $\mu_2=4$. Samlet snittid?
1,5 ¦ $\tfrac7{12}$ ¦ 1 ¦ 0,5
$\frac1{3-2}+\frac1{4-2}$.
Legg sammen $\frac1{\mu-\lambda}$ for hver kø.
*Betyr rekkefølgen på to M/M/1-køer i serie noe for samlet snittid?
Nei, summen er den samme ¦ Ja, den raskeste bør være først ¦ Ja, den tregeste bør være først ¦ Bare når $\lambda$ er liten
Begge får rate $\lambda$ inn uansett rekkefølge.
Hvilken rate får hver av køene?
*Halvparten av kundene går fra kø 1 til kø 2, resten går hjem. $\lambda=6$. Hva er raten inn til kø 2?
3 ¦ 6 ¦ 12 ¦ 1,5
Uttynning av en Poissonprosess med rate 6.
Hva er raten ut av kø 1?
*Den andre køen har $\mu_2<\lambda$, mens $\mu_1>\lambda$. Hva skjer?
Kø 2 vokser uten grense, og kø 1 er stabil ¦ Begge er stabile ¦ Kø 1 vokser uten grense ¦ Begge vokser uten grense
Flaskehalsen er i kø 2.
Sammenlign raten inn med kapasiteten i hver kø.
To M/M/1-køer i serie er i likevekt. Hvordan finner du $\mathbb P(N_1=i,\ N_2=j)$?
Gang de to likevektssannsynlighetene ¦ Legg dem sammen ¦ Den kan ikke finnes ¦ Bruk bare den første køen
Ved et fast tidspunkt er de to kølengdene uavhengige i likevekt.
Hva betyr produktform?
Kunder kommer med rate 5 til en kø med $\mu_1=9$, og går videre til kø 2. Hva er raten inn til kø 2?
5 ¦ 9 ¦ 4 ¦ 14
I likevekt går like mange ut som inn.
En stabil kø kan ikke slippe ut flere enn den får inn.
Hvilken kø i en serie er flaskehalsen?
Den med størst $\tfrac\lambda{\mu_i}$ ¦ Den første ¦ Den siste ¦ Den med størst $\mu_i$
Den køen er opptatt mest av tiden, og den blir først ustabil når $\lambda$ øker.
Hvilken blir først full når det kommer flere?
*To køer i serie har $\lambda=4$, $\mu_1=5$ og $\mu_2=8$. Hvor mange kunder er det i systemet i snitt?
5 ¦ 4 ¦ 1,3 ¦ 13
$\frac4{5-4}+\frac4{8-4}=4+1=5$.
Bruk $\frac\lambda{\mu-\lambda}$ for hver kø.
*Etter betjening går hver kunde tilbake i køen med sannsynlighet $\frac14$. Det kommer 3 nye i timen. Hva er samlet rate inn i køen?
4 ¦ 3 ¦ 3,75 ¦ 12
$r=3+\frac14r$ gir $r=4$.
Samlet rate er nye kunder pluss de som kommer tilbake.
*To like køer i serie har $\lambda=8$ og $\mu=10$ per time. Hvor lenge er en kunde i systemet i snitt?
1 time ¦ 30 minutter ¦ 12 minutter ¦ 2 timer
Hver kø tar $\frac1{10-8}=\frac12$ time.
Finn tiden i én kø først.
@12.4
Hva er raten for neste fødsel i en Yule-prosess med $n$ individer?
$n\lambda$ ¦ $\lambda$ ¦ $\lambda^n$ ¦ $\frac\lambda n$
Hvert individ har sin egen klokke.
Hvor mange klokker går?
Yule-prosess med $\lambda=1$ og ett individ. Hva er $\mathbb E[X_t]$?
$e^t$ ¦ $1+t$ ¦ $t$ ¦ $2^t$
$m'=\lambda m$.
Hvilken funksjon vokser proporsjonalt med seg selv?
Når dør en Yule-prosess ut?
Aldri ¦ Når $\lambda<1$ ¦ Alltid ¦ Med sannsynlighet $\frac12$
Det er bare fødsler.
Kan antallet gå ned?
*Forventet tid fra 1 til 3 individer når $\lambda=1$?
1,5 ¦ 2 ¦ 1 ¦ $\ln3$
$\frac11+\frac12$.
Legg sammen oppholdene i 1 og 2.
*Hva er $\mathbb P(X_t=1)$ fra ett individ?
$e^{-\lambda t}$ ¦ $1-e^{-\lambda t}$ ¦ $\lambda te^{-\lambda t}$ ¦ $e^{\lambda t}$
Ingen fødsel innen $t$.
Hva må *ikke* ha skjedd?
*Hvordan er antallet fordelt ved tid $t$ når det starter med ett individ?
Geometrisk ¦ Poisson ¦ Binomisk ¦ Uniform
$\mathbb P(X_t=n)=p(1-p)^{n-1}$ med $p=e^{-\lambda t}$.
Hvilken fordeling har en rekke som krymper med samme faktor for hver $n$?
*Fire individer dør uavhengig med rate 1 hver, og ingen blir født. Omtrent hva er forventet tid til alle er døde?
2,08 ¦ 4 ¦ 0,25 ¦ 1
$\frac14+\frac13+\frac12+1=2{,}08$.
Hva er raten når det er $k$ igjen?
*Tre individer dør uavhengig med rate 1 hver, og ingen blir født. Hva er forventet antall ved tid $t$?
$3e^{-t}$ ¦ $e^{-3t}$ ¦ $3e^{-3t}$ ¦ $3-t$
Hvert individ lever fortsatt med sannsynlighet $e^{-t}$.
Se på ett individ om gangen.
@13.1
Mellomtidene har snitt 4. Omtrent hvor mange fornyelser er det på 200 tidsenheter?
50 ¦ 200 ¦ 800 ¦ 4
$\frac{200}4$.
Hvor mange intervaller får plass?
Hva er $S_n$?
Tidspunktet for fornyelse nummer $n$ ¦ Antall fornyelser ved tid $n$ ¦ Mellomtid nummer $n$ ¦ Tiden siden siste fornyelse
Summen av de $n$ første mellomtidene.
Hva får du når du legger sammen mellomtider?
Hvilket er det samme som $N(10)=3$?
$S_3\le10<S_4$ ¦ $S_3=10$ ¦ $S_3<S_4\le10$ ¦ $10<S_3$
Den tredje er kommet, men ikke den fjerde.
Hva har skjedd, og hva har ikke skjedd?
*Mellomtidene er 1 eller 3 med $\frac12$ hver. Hva er $\mathbb P(N(2)=2)$?
$\tfrac14$ ¦ $\tfrac12$ ¦ $\tfrac34$ ¦ 0
Begge de to første må være 1.
Hvor mange korte mellomtider trengs?
*Hvilken prosess er en fornyelsesprosess?
Besøkene i en rekurrent tilstand, med start der ¦ En inhomogen Poissonprosess ¦ Avgangene fra en kø som ikke er i likevekt ¦ Hoppene i en vilkårlig Markovkjede
Den sterke Markovegenskapen gjør tiden mellom besøkene uavhengig og likt fordelt.
Når er mellomtidene uavhengige og likt fordelte?
*$m(t)=\mathbb E[N(t)]$. Hva er summen $\sum_{n\ge1}\mathbb P(S_n\le t)$?
$m(t)$ ¦ 1 ¦ $N(t)$ ¦ $\frac t{\mathbb E[\tau]}$
$\mathbb E[N(t)]=\sum_n\mathbb P(N(t)\ge n)$.
Skriv forventningen som en sum av haler.
@13.2
En syklus varer 8 timer i snitt og gir 400 kr. Hva er inntekten per time?
50 kr ¦ 400 kr ¦ 3200 kr ¦ 8 kr
$\frac{400}8$.
Belønning per syklus delt på lengden.
En maskin går i 9 timer og står i 1 i snitt. Hvor stor andel av tiden går den?
0,9 ¦ 0,1 ¦ 9 ¦ 0,5
$\frac9{10}$.
Del på hele syklusen.
Hva er formelen for langtidsinntekt per tid?
$\frac{\mathbb E[R]}{\mathbb E[\tau]}$ ¦ $\mathbb E\left[\frac R\tau\right]$ ¦ $\mathbb E[R]\,\mathbb E[\tau]$ ¦ $\mathbb E[R]-\mathbb E[\tau]$
Ta snittene hver for seg, og del så.
Tenk på total inntekt delt på total tid etter mange sykluser.
*Syklusene er 2 timer (gir 10) eller 6 timer (gir 10), like ofte. Inntekt per time?
2,5 ¦ 3,33 ¦ 5 ¦ 1,67
$\frac{10}{4}$. Snittet av $\frac{10}2$ og $\frac{10}6$ er 3,33, og det er feil.
Finn snittlengden først.
*Delen byttes ved svikt eller etter $a$ timer. Hva er forventet sykluslengde?
$\int_0^a\mathbb P(T>t)\,dt$ ¦ $a$ ¦ $\mathbb E[T]$ ¦ $a\,\mathbb P(T>a)$
Lengden er $\min(T,a)$.
Forventningen til en positiv variabel er integralet av halen.
*Kan belønningen avhenge av lengden på samme syklus?
Ja, bare ulike sykluser er uavhengige ¦ Nei, da gjelder ikke teoremet ¦ Bare når lengden er konstant ¦ Bare når belønningen er positiv
Paret $(\tau_n,R_n)$ kan være avhengig innbyrdes.
Hva må være uavhengig av hva?
@13.3
Bussene går nøyaktig hvert 20. minutt. Du kommer tilfeldig. Forventet ventetid?
10 minutter ¦ 20 minutter ¦ 5 minutter ¦ 15 minutter
Du havner i snitt midt i et intervall.
Hvor i intervallet havner du?
Mellomtidene er eksponentialfordelte med snitt 20 minutter. Forventet ventetid?
20 minutter ¦ 10 minutter ¦ 40 minutter ¦ 5 minutter
Hukommelsesløs: Tiden til neste er alltid som en ny mellomtid.
Hjelper det at det har gått en stund?
Hvorfor er intervallet du kommer i, lengre enn et typisk intervall i snitt?
Lange intervaller dekker mer av tiden ¦ Bussene er forsinket ¦ Du kommer alltid rett etter en buss ¦ Intervallene er ikke uavhengige
Sannsynligheten for å treffe et intervall er proporsjonal med lengden.
Hvilke intervaller er lettest å treffe?
*$\mathbb E[\tau]=10$ og $\operatorname{Var}(\tau)=100$. Hva er forventet ventetid?
10 ¦ 5 ¦ 20 ¦ 15
$\mathbb E[\tau^2]=200$, og $\frac{200}{20}=10$.
Finn $\mathbb E[\tau^2]$ først.
*Mellomtidene er 10 eller 30 med $\frac12$ hver. Hva er sannsynligheten for at du kommer i et på 30?
0,75 ¦ 0,5 ¦ 0,25 ¦ 0,9
$\frac{30}{10+30}$.
Vei med lengden.
*Hva er forventet lengde på intervallet du kommer i, når mellomtidene er eksponentialfordelte med snitt $m$?
$2m$ ¦ $m$ ¦ $\tfrac m2$ ¦ $3m$
Tiden bakover og tiden framover er hver $m$ i snitt.
Regn ut $\frac{\mathbb E[\tau^2]}{\mathbb E[\tau]}$.
@14.1
Hva er standardavviket til $B_{16}$?
4 ¦ 16 ¦ 1 ¦ 256
Variansen er 16, så standardavviket er 4.
Variansen er lik tiden.
Hva kreves for at tilvekstene skal passe i en Brownsk bevegelse?
De er uavhengige og $N(0,t-s)$ ¦ De er uavhengige og Poissonfordelte ¦ De er like store ¦ De er positive
Sammen med start i 0 og kontinuerlige baner er det definisjonen.
Hva er fordelingen til $B_t-B_s$?
En tilfeldig gange har skritt $\pm\Delta x$ hvert $\Delta t$. Hva må gjelde for å få Brownsk bevegelse i grensen?
$(\Delta x)^2=\Delta t$ ¦ $\Delta x=\Delta t$ ¦ $\Delta x=(\Delta t)^2$ ¦ $\Delta x$ konstant
Da er variansen etter tid $t$ lik $\frac t{\Delta t}(\Delta x)^2=t$.
Regn ut variansen etter tid $t$.
*Hva er $-B_t$?
En standard Brownsk bevegelse ¦ En Brownsk bevegelse med negativ drift ¦ Ikke gaussisk ¦ En prosess med negativ varians
Normalfordelingen er symmetrisk, og alle kravene er oppfylt.
Hva skjer med tilvekstene når fortegnet snus?
*Hva er $2B_t$?
En gaussisk prosess med varians $4t$ ¦ En standard Brownsk bevegelse ¦ En prosess med varians $2t$ ¦ En prosess med forventning $2t$
$\operatorname{Var}(2B_t)=4t$. $2B_{t/4}$ er derimot standard.
Kvadrer faktoren.
*Skrittene er $\pm0{,}01$. Hvor ofte må de komme for at gangen skal ligne på standard Brownsk bevegelse?
10 000 ganger per tidsenhet ¦ 100 ganger per tidsenhet ¦ 1000 ganger per tidsenhet ¦ 1 000 000 ganger per tidsenhet
$\Delta t=(0{,}01)^2=0{,}0001$.
Kvadrer skrittlengden.
@14.2
Hva er $\mathbb P(B_4>2)$?
$1-\Phi(1)$ ¦ $1-\Phi(0{,}5)$ ¦ $1-\Phi(2)$ ¦ $\Phi(1)$
Standardavviket er $\sqrt4=2$.
Del på standardavviket, ikke variansen.
Hva er $\operatorname{Var}(B_7-B_3)$?
4 ¦ 10 ¦ 7 ¦ 3
Lengden på intervallet.
Hvor langt er tidsrommet?
Hva er $\mathbb P(B_5>B_2)$?
$\tfrac12$ ¦ $\tfrac25$ ¦ $\Phi(3)$ ¦ $\tfrac35$
Tilveksten er symmetrisk om 0.
Skriv det som en tilvekst.
*$B_1=2$ er kjent. Hva er $\mathbb P(B_5>4\mid B_1=2)$?
$1-\Phi(1)$ ¦ $1-\Phi(2)$ ¦ $1-\Phi\left(\tfrac4{\sqrt5}\right)$ ¦ $\tfrac12$
Tilveksten må være over 2, og den er $N(0,4)$.
Hvor mye må den vokse, og på hvor lang tid?
*Hva er $\mathbb P(B_1>0,B_3>B_1,B_6>B_3)$?
$\tfrac18$ ¦ $\tfrac12$ ¦ $\tfrac14$ ¦ $\tfrac38$
Tre uavhengige tilvekster, hver positiv med $\frac12$.
Skriv alt som tilvekster over disjunkte intervaller.
*Hva er $\operatorname{Var}(B_1+B_3)$?
6 ¦ 4 ¦ 2 ¦ 8
$1+3+2\cdot1$, eller $2B_1+(B_3-B_1)$ med varians $4+2$.
Husk kovariansen.
*Hva er $\mathbb P(B_9-B_5>2)$?
0,159 ¦ 0,309 ¦ 0,252 ¦ 0,023
Tilveksten er $N(0,4)$, så standardavviket er 2, og svaret er $1-\Phi(1)$.
Hvor langt er tidsintervallet?
*For hvilken $c>0$ er $cB_{4t}$ en standard Brownsk bevegelse?
$\tfrac12$ ¦ $\tfrac14$ ¦ 2 ¦ 4
Variansen er $c^2\cdot4t$, og den skal være $t$.
Sett variansen lik $t$.
@14.3
Hva er $\operatorname{Cov}(B_2,B_8)$?
2 ¦ 8 ¦ 16 ¦ 4
Den minste av de to tidene.
Hva har de to felles?
$B_{10}=6$. Hva er forventet verdi av $B_5$?
3 ¦ 6 ¦ 0 ¦ 5
Halvveis på den rette linjen.
Trekk en linje fra 0 til endepunktet.
$B_2=5$. Hva er forventet verdi av $B_{10}$?
5 ¦ 25 ¦ 0 ¦ 10
Tilveksten har forventning 0.
Har prosessen noen drift?
*$B_4=x$. Hva er variansen til $B_2$?
1 ¦ 2 ¦ 4 ¦ $x$
$\frac{s(t-s)}t=\frac{2\cdot2}4$. Den avhenger ikke av $x$.
Bruk $\frac{s(t-s)}t$.
*Hva er korrelasjonen mellom $B_1$ og $B_9$?
$\tfrac13$ ¦ $\tfrac19$ ¦ 1 ¦ 0
$\frac1{\sqrt{1\cdot9}}$.
Kovarians delt på produktet av standardavvikene.
*Hva er $\operatorname{Cov}(B_3,B_5-B_3)$?
0 ¦ 3 ¦ 2 ¦ 5
Tilveksten er uavhengig av $B_3$.
Overlapper tidsrommene?
@14.4
Hva sier refleksjonsprinsippet om $\mathbb P(\max_{s\le t}B_s\ge a)$ for $a>0$?
Den er $2\,\mathbb P(B_t\ge a)$ ¦ Den er $\mathbb P(B_t\ge a)$ ¦ Den er $\mathbb P(B_t\ge2a)$ ¦ Den er 1
Har prosessen nådd $a$, ender den over eller under med lik sannsynlighet.
Hvor ender banen etter at nivået er nådd?
Hva er sannsynligheten for å nå 1 før $-3$?
$\tfrac34$ ¦ $\tfrac14$ ¦ $\tfrac13$ ¦ $\tfrac12$
Avstanden til det andre nivået delt på hele: $\frac3{1+3}$.
Det nærmeste nivået er mest sannsynlig.
Hvor lang tid tar det i snitt å forlate $(-2,3)$?
6 ¦ 5 ¦ 1 ¦ Uendelig
$2\cdot3$.
Gang avstandene.
*Hva er sannsynligheten for at $B$ noen gang når 100?
1 ¦ 0 ¦ $\tfrac12$ ¦ Omtrent 0,01
Alle nivåer nås, men forventet tid er uendelig.
La $t\to\infty$ i refleksjonsprinsippet.
*$T_a$ er første tid i $a$. Hva er sammenhengen mellom $T_{2a}$ og $T_a$?
$T_{2a}$ er fordelt som $4T_a$ ¦ $T_{2a}$ er fordelt som $2T_a$ ¦ De er like fordelt ¦ $T_{2a}=T_a+a$
Skalering: Dobbel høyde svarer til fire ganger så lang tid.
Bruk $B_{c^2t}\sim cB_t$.
*$\mathbb P(B_4\ge3)=0{,}067$. Hva er $\mathbb P(\max_{s\le4}B_s<3)$?
0,866 ¦ 0,933 ¦ 0,134 ¦ 0,067
$1-2\cdot0{,}067$.
Finn først sannsynligheten for at 3 er nådd.
@14.5
Hva er geometrisk Brownsk bevegelse?
$S_0e^{\mu t+\sigma B_t}$ ¦ $S_0+\mu t+\sigma B_t$ ¦ $S_0B_t^2$ ¦ $\mu t\,e^{B_t}$
Logaritmen er en Brownsk bevegelse med drift.
Hva må gjelde for at prisen alltid skal være positiv?
Hva er $\mathbb E[e^{\sigma B_t}]$?
$e^{\sigma^2t/2}$ ¦ 1 ¦ $e^{\sigma t}$ ¦ $e^{\sigma^2t}$
Den momentgenererende funksjonen til $N(0,t)$.
Normalfordelt $X$ med varians $v$: $\mathbb E[e^X]=e^{v/2}$.
$S_t=50e^{0{,}2B_t}$. Hva er medianen til $S_t$?
50 ¦ $50e^{0{,}02t}$ ¦ $50e^{0{,}2t}$ ¦ 0
Medianen til $B_t$ er 0.
Hva er medianen til $B_t$?
*$S_t=100e^{0{,}3B_t}$. Hva er $\mathbb P(S_1>100e^{0{,}3})$?
$1-\Phi(1)$ ¦ $1-\Phi(0{,}3)$ ¦ $\tfrac12$ ¦ $1-\Phi(0{,}09)$
Det samme som $B_1>1$.
Ta logaritmen.
*Hvilken $\mu$ gjør at $\mathbb E[e^{\mu t+\sigma B_t}]=1$ for alle $t$?
$-\tfrac{\sigma^2}2$ ¦ 0 ¦ $\tfrac{\sigma^2}2$ ¦ $-\sigma$
$\mu t+\frac{\sigma^2t}2=0$.
Sett eksponenten i forventningen lik 0.
*$\ln S_2-\ln S_1$ og $\ln S_1-\ln S_0$ i geometrisk Brownsk bevegelse er …
uavhengige og normalfordelte ¦ like ¦ avhengige ¦ uniforme
De er tilvekster av $\mu t+\sigma B_t$.
Hva blir logaritmen av kursen?
@1.7
*$X$ og $Y$ er ukorrelerte. Hva følger alltid?
$\mathbb E[XY]=\mathbb EX\cdot\mathbb EY$ ¦ $X$ og $Y$ er uavhengige ¦ $\mathbb E[X\mid Y]=\mathbb EX$ ¦ $\mathbb P(X\le x,\,Y\le y)$ er et produkt
Kovarians 0 betyr nettopp dette. De tre andre krever mer, for eksempel uavhengighet.
Skriv opp definisjonen av kovarians.
*$X$ er 1 eller 3 med sannsynlighet $\frac12$ hver. Hva er $\mathbb E\!\left[\frac1X\right]$?
$\tfrac23$ ¦ $\tfrac12$ ¦ 2 ¦ $\tfrac34$
$\frac12\cdot1+\frac12\cdot\frac13=\frac23$. $\frac1{\mathbb EX}=\frac12$ er noe annet.
Regn ut $\frac1x$ for hver verdi før du tar snittet.
*$\mathbb P(A\mid B)=0{,}9$, $\mathbb P(A)=0{,}5$ og $\mathbb P(B)=0{,}1$. Hva er $\mathbb P(B\mid A)$?
0,18 ¦ 0,9 ¦ 0,45 ¦ 0,09
Bayes gir $\frac{0{,}9\cdot0{,}1}{0{,}5}=0{,}18$.
Betingingen kan ikke snus uten Bayes.
*$S$ er summen av $N$ uavhengige ledd med $\mathbb EX=3$ og $\operatorname{Var}X=2$. $\mathbb EN=10$ og $\operatorname{Var}N=4$. Hva er $\operatorname{Var}S$?
56 ¦ 20 ¦ 32 ¦ 36
$\mathbb EN\operatorname{Var}X+\operatorname{Var}N(\mathbb EX)^2=20+36=56$.
Usikkerheten i antall ledd må også være med.
*En lyspære har eksponentialfordelt levetid med snitt 1000 timer og har lyst i 600. Hvor lenge lyser den til i snitt?
1000 timer ¦ 400 timer ¦ 1600 timer ¦ 600 timer
Eksponentialfordelingen er uten minne, så pæren er like god som ny.
Hva betyr det at fordelingen er uten minne?
@2.6
*Hva gjelder alltid for $X_0$ og $X_2$ i en Markovkjede?
De er uavhengige gitt $X_1$ ¦ De er uavhengige ¦ De har samme fordeling ¦ De er avhengige gitt $X_1$
Markovegenskapen gjelder når du kjenner nåtiden. Uten den kan $X_0$ si noe om $X_2$.
Hva må du kjenne for at fortiden skal bli unødvendig?
*En $3\times3$-matrise har bare tall mellom 0 og 1. Alle kolonnene summerer til 1, men den første raden summerer til 1,1. Kan den være en overgangsmatrise?
Nei, for radene må summere til 1 ¦ Ja, for kolonnene summerer til 1 ¦ Ja, for tallene er mellom 0 og 1 ¦ Nei, for kolonnene må summere til 3
Rad $i$ er fordelingen til neste tilstand fra $i$. Kolonnesummene kan være hva som helst.
Hva betyr en rad?
*$P=\begin{pmatrix}0{,}9&0{,}1\\0{,}4&0{,}6\end{pmatrix}$. Hva er $\mathbb P(X_2=2\mid X_0=1)$?
0,15 ¦ 0,01 ¦ 0,2 ¦ 0,06
$0{,}9\cdot0{,}1+0{,}1\cdot0{,}6=0{,}15$. Du kan ikke kvadrere elementet alene.
Legg sammen over tilstanden etter ett steg.
*Kjeden er tidshomogen med $p^{(2)}_{11}=0{,}3$. Hva er $\mathbb P(X_7=1\mid X_5=1,\ X_4=2)$?
0,3 ¦ 0,09 ¦ 0,6 ¦ Det går ikke an å si
$X_4$ har ingen betydning når $X_5$ er kjent, og det er to steg fra 5 til 7.
Hvilken opplysning kan du stryke?
*$p^{(3)}_{ij}>0$. Hva vet du da om $p^{(4)}_{ij}$?
Ingenting sikkert ¦ Den er også positiv ¦ Den er 0 ¦ Den er mindre enn $p^{(3)}_{ij}$
I en kjede med periode 2 er den 0. Har kjeden en sløyfe i $i$, er den positiv.
Tenk på en kjede som bytter tilstand i hvert steg.
@3.6
*Kjeden treffer $A$ med sannsynlighet 1. Må forventet treffetid være endelig?
Nei, den symmetriske gangen på $\mathbb Z$ er et moteksempel ¦ Ja, alltid ¦ Ja, hvis kjeden er irredusibel ¦ Nei, men bare hvis kjeden er periodisk
Den symmetriske gangen treffer nabotilstanden sikkert, men det tar uendelig lang tid i snitt.
Tenk på en nullrekurrent kjede.
*Ligningene for $h_i$ har flere ikke-negative løsninger. Hvilken er treffsannsynligheten?
Den minste ¦ Den største ¦ Den som summerer til 1 ¦ Den med like verdier
Treffsannsynlighetene er den minste ikke-negative løsningen.
Det samme prinsippet brukes for utdøing.
*Kjeden når målet med sannsynlighet 0,9 og blir ellers fanget i en annen tilstand. Hva er forventet treffetid?
Uendelig ¦ $\tfrac1{0{,}9}$ ¦ 9 ¦ 10
Med sannsynlighet 0,1 er treffetiden uendelig, og da er forventningen det også.
Hva er treffetiden når kjeden aldri kommer fram?
*$\mathbb E_1[T_2]=5$ og $\mathbb E_2[T_3]=4$. Hva vet du om $\mathbb E_1[T_3]$?
Den er høyst 9 ¦ Den er nøyaktig 9 ¦ Den er minst 9 ¦ Den er 20
Å gå via 2 tar 9 i snitt, men kjeden kan nå 3 før den har vært i 2.
Må kjeden innom 2?
*Du har 10 kr og motspilleren 90. Dere spiller rettferdig om 1 kr per runde. Hvor mange runder går det i snitt før noen er blakk?
900 ¦ 100 ¦ 90 ¦ 10
Formelen er $i(N-i)=10\cdot90=900$. De fleste spill er mye kortere, men noen få er svært lange.
Bruk formelen for varighet når $p=\frac12$.
@4.5
*$f_i=1$, men forventet returtid til $i$ er uendelig. Hva er tilstanden?
Nullrekurrent ¦ Transient ¦ Positivt rekurrent ¦ Absorberende
Kjeden kommer sikkert tilbake, så den er rekurrent. Uendelig forventet returtid gjør den nullrekurrent.
Skill mellom om den kommer tilbake, og hvor lang tid det tar.
*Kan kjeden komme tilbake til en transient tilstand?
Ja, men bare endelig mange ganger ¦ Nei, aldri ¦ Ja, uendelig mange ganger ¦ Bare hvis den har en sløyfe
Transient betyr at $f_i<1$. Antall besøk er geometrisk fordelt og dermed endelig.
Hva sier $f_i<1$ om antall besøk?
*Du vet bare at $p^{(n)}_{ii}\to0$. Hva kan du si om tilstand $i$?
Den kan være transient eller nullrekurrent ¦ Den er transient ¦ Den er nullrekurrent ¦ Den er periodisk
Begge typene har denne grensen. Summen av $p^{(n)}_{ii}$ skiller dem.
Går leddene mot null for den symmetriske gangen på $\mathbb Z$?
*Hvilken type tilstand finnes ikke i en endelig kjede?
Nullrekurrent ¦ Transient ¦ Positivt rekurrent ¦ Absorberende
I en endelig kjede er alle rekurrente tilstander positivt rekurrente, for returtiden har endelig forventning.
Hvilken type krever uendelig forventet returtid?
*En gange på $\mathbb Z$ går opp med 0,51 og ned med 0,49. Hva er sannsynligheten for å komme tilbake til start?
0,98 ¦ 1 ¦ 0 ¦ 0,51
Den er $1-|p-q|=1-0{,}02$. Gangen er transient, men den kommer likevel ofte tilbake.
Fra 1 er sannsynligheten for å nå 0 lik $\frac qp$.
@5.5
*En endelig kjede har to lukkede klasser. Hvor mange invariante fordelinger har den?
Uendelig mange ¦ Nøyaktig to ¦ Nøyaktig én ¦ Ingen
Hver klasse har sin egen, og alle vektede snitt av dem er også invariante.
Hva skjer når du blander to invariante fordelinger?
*En kjede bytter mellom tilstand 1 og 2 i hvert steg. $\pi=\left(\frac12,\frac12\right)$. Hva er $\mathbb P(X_{101}=1\mid X_0=1)$?
0 ¦ $\tfrac12$ ¦ 1 ¦ $\tfrac1{101}$
Etter et odde antall steg er kjeden i 2. At $\pi$ finnes, betyr ikke at $P^n$ konvergerer.
Hvor er kjeden etter ett steg? Etter tre?
*En irredusibel kjede på $\mathbb Z$ har $x_i=1$ for alle $i$ som løsning av $xP=x$. Hva følger?
Kjeden har ingen invariant fordeling ¦ Kjeden er positivt rekurrent ¦ $\pi_i=1$ for alle $i$ ¦ Kjeden er periodisk
Summen er uendelig, så løsningen kan ikke normaliseres. En positivt rekurrent kjede hadde bare hatt løsninger med endelig sum.
Kan du dele på summen?
*Kjeden starter i $\pi$. Hva er likt for alle $n$?
Fordelingen til $X_n$ ¦ Verdien av $X_n$ ¦ Banen ¦ Fordelingen til $X_n$ gitt $X_0$
Kjeden fortsetter å flytte seg. Det er sannsynlighetene som står stille.
Hva betyr $\pi P=\pi$ for $X_1$?
*Kan en transient tilstand ha $\pi_i>0$ i en invariant fordeling?
Nei, aldri ¦ Ja, hvis kjeden er endelig ¦ Ja, hvis kjeden er reduserbar ¦ Ja, hvis $f_i>\frac12$
$p^{(n)}_{ji}\to0$ for en transient $i$, og $\pi_i=\sum_j\pi_jp^{(n)}_{ji}$ for alle $n$.
Hvor stor andel av tiden brukes i en transient tilstand?
@6.5
*En endelig, irredusibel kjede har periode 2. Hva konvergerer?
Andelen av tiden i hver tilstand, men ikke $P^n$ ¦ $P^n$, men ikke andelen av tiden ¦ Begge ¦ Ingen av dem
Ergodeteoremet krever ikke aperiodisitet. Det gjør konvergens av $P^n$.
Prøv med en kjede som bytter mellom to tilstander.
*Hvilken av disse betingelsene trenger du ikke i ergodeteoremet?
At kjeden er aperiodisk ¦ At kjeden er irredusibel ¦ At kjeden er positivt rekurrent ¦ At snittet av $|f|$ under $\pi$ er endelig
Tidssnitt jevner ut svingningene, så perioden er uten betydning.
Hvilken betingelse handler bare om $P^n$?
*Kjeden kan komme tilbake til $i$ på 6, 10 og 15 steg. Hva er perioden til $i$?
1 ¦ 2 ¦ 5 ¦ 6
Største felles divisor for alle tre er 1, selv om hvert par har en større felles divisor.
Finn største felles divisor for alle tallene samlet.
*En kjede med to tilstander har $\lambda_2=-0{,}9$. Hva skjer med $P^n$?
Den konvergerer langsomt og svinger om grensen ¦ Den konvergerer ikke ¦ Den konvergerer raskt uten å svinge ¦ Den går mot nullmatrisen
Avviket er en konstant ganger $(-0{,}9)^n$. Det skifter fortegn og krymper med 10 % per steg.
Se på $(-0{,}9)^n$.
*$P^n$ går mot en matrise der radene er ulike. Hva forteller det?
Grensen avhenger av hvor kjeden starter ¦ Kjeden er irredusibel ¦ Kjeden er periodisk ¦ Du har regnet feil
Rad $i$ er fordelingen på lang sikt fra $i$. Ulike rader betyr flere lukkede klasser.
Hva betyr én rad i grensen?
@7.4
*En kjede går $1\to2\to3\to1$ med 0,7 i hvert steg og motsatt vei med 0,3. Hva gjelder?
$\pi$ er uniform, men kjeden er ikke reversibel ¦ $\pi$ er uniform, og kjeden er reversibel ¦ Kjeden har ingen $\pi$ ¦ $\pi$ er ikke uniform
Kolonnene summerer til 1, så $\pi$ er uniform. Men $0{,}7^3\ne0{,}3^3$, så du ser hvilken vei filmen går.
Finn $\pi$ først, og bruk så Kolmogorovs kriterium.
*Hvilken type irredusibel kjede er alltid reversibel?
En med to tilstander ¦ En med tre tilstander ¦ En som er aperiodisk ¦ En som er endelig
Med to tilstander er balansen mellom dem det samme som detaljert balanse.
Hvor mange par må du sjekke?
*Forslaget i Metropolis-algoritmen blir avvist. Hva gjør du?
Blir stående og teller tilstanden én gang til ¦ Trekker nye forslag til ett blir godtatt ¦ Hopper over steget i snittet ¦ Starter kjeden på nytt
Avvisningene er en del av kjeden. Teller du dem ikke, blir fordelingen feil.
Hva er $X_{n+1}$ etter en avvisning?
*En gange går langs tilfeldige kanter i en graf med 10 kanter. En node har grad 4. Hva er $\pi$ der?
0,2 ¦ 0,4 ¦ 0,25 ¦ 0,1
Gradene summerer til to ganger antall kanter, altså 20, og $\frac4{20}=0{,}2$.
Hver kant teller i to noder.
*Kjeden er i detaljert balanse med $\pi_1=0{,}5$, $\pi_2=0{,}25$ og $p_{12}=0{,}2$. Hva er $p_{21}$?
0,4 ¦ 0,2 ¦ 0,1 ¦ 0,05
$0{,}5\cdot0{,}2=0{,}25\,p_{21}$. Reversibel betyr ikke at $p_{12}=p_{21}$.
Sett like strømmer hver vei.
@8.4
*En forgreningsprosess har $m=1$ og $p_1<1$. Hva gjelder?
Den dør sikkert ut, men $\mathbb EX_n=1$ for alle $n$ ¦ Den dør sikkert ut, og $\mathbb EX_n\to0$ ¦ Den kan overleve, for $\mathbb EX_n=1$ ¦ Den har alltid størrelse 1
De få som overlever lenge, er store nok til å holde forventningen på 1.
Skill mellom forventet størrelse og sannsynligheten for å leve.
*$G(s)=s$ har løsningene 0,4 og 1. Prosessen starter med 3 individer. Hva er sannsynligheten for utdøing?
0,064 ¦ 0,4 ¦ 1 ¦ 0,784
Den minste løsningen er riktig, og alle de tre linjene må dø ut: $0{,}4^3$.
Velg rot først, og tenk så på tre uavhengige linjer.
*$p_0=p_2=\frac12$. Hva er sannsynligheten for utdøing?
1 ¦ $\tfrac12$ ¦ $\tfrac14$ ¦ 0
$m=1$, og $\frac12+\frac12s^2=s$ har bare roten 1.
Regn ut $m$.
*$p_0=0$ og $m>1$. Hva er sannsynligheten for utdøing?
0 ¦ 1 ¦ $\tfrac1m$ ¦ Det kommer an på $m$
Alle får minst ett barn, så populasjonen kan aldri bli mindre.
Kan noen få null barn?
*$q=0{,}6$ og $p_0>0$. Hva vet du om $\mathbb P(X_5=0)$ når prosessen starter med ett individ?
Den er positiv og mindre enn 0,6 ¦ Den er 0,6 ¦ Den er større enn 0,6 ¦ Den er $0{,}6^5$
$\mathbb P(X_n=0)$ vokser med $n$ og nærmer seg $q$ nedenfra.
Er det mulig å dø ut etter generasjon 5?
@9.4
*Er lageret 1 eller mindre ved stengetid, fylles det opp til 3 før neste dag. I kveld er det 1, og i morgen vil kundene ha 2. Hva er lageret i morgen kveld?
1 ¦ 0 ¦ 2 ¦ 3
Det fylles opp til 3 først, og $3-2=1$.
Ta med påfyllingen før du trekker fra.
*Lageret er 2 om morgenen. Etterspørselen er 0, 1, 2 eller 3 med $\frac14$ hver. Hva er forventet salg?
1,25 ¦ 1,5 ¦ 2 ¦ 0,75
Du kan ikke selge mer enn 2, så snittet er $\frac{0+1+2+2}4$.
Hva selger du når etterspørselen er 3?
*Etterspørselen er 0 eller 4 med $\frac12$ hver, og du har 2 på lager. Hva er forventet salg?
1 ¦ 2 ¦ 4 ¦ 0
Salget er 0 eller 2. Setter du inn snittetterspørselen 2, får du 2, og det er feil.
Regn ut salget for hver etterspørsel før du tar snittet.
*Plan A gir 20 i salg og koster 5 i lager per uke. Plan B gir 24 i salg og koster 10. Hvilken er best?
A, med 15 mot 14 ¦ B, for den selger mest ¦ B, med 34 mot 25 ¦ De er like gode
Det er salg minus alle kostnader som teller, ikke salget alene.
Regn ut nettoen for hver.
*Hvorfor betyr ikke startlageret noe for snittkostnaden på lang sikt når kjeden er endelig og irredusibel?
Virkningen av starten deles på et stadig større antall perioder ¦ Lageret er konstant ¦ Kjeden går alltid tilbake til start i hver periode ¦ Kostnaden er lik i alle tilstander
Ergodeteoremet gir samme snitt fra alle starttilstander.
Hva skjer med kostnaden fra de første ukene når du deler på $n$?
@10.7
*Busser kommer som en Poissonprosess med 10 minutter mellom i snitt. Du kommer til et tilfeldig tidspunkt, lenge etter start. Hvor langt er intervallet du kommer i, i snitt?
20 minutter ¦ 10 minutter ¦ 5 minutter ¦ 15 minutter
Det er 10 minutter i snitt til neste og 10 siden forrige. Lange intervaller treffes oftere.
Legg sammen tiden bakover og tiden framover.
*$N(2)=3$ i en Poissonprosess. Hva er sannsynligheten for at alle tre kom i den første halvdelen?
$\tfrac18$ ¦ $\tfrac38$ ¦ $\tfrac12$ ¦ Det kommer an på raten
Gitt antallet er tidspunktene uavhengige og uniforme, så raten faller bort: $\left(\frac12\right)^3$.
Hvordan er tidspunktene fordelt når antallet er kjent?
*$N_1$ og $N_2$ er uavhengige Poissonprosesser med rate 5 og 2. Hva er $N_1(t)-N_2(t)$?
Ikke Poissonfordelt, for den kan bli negativ ¦ Poissonfordelt med parameter $3t$ ¦ Poissonfordelt med parameter $7t$ ¦ Poissonfordelt med parameter $2{,}5t$
Summen er Poissonfordelt, men differansen er det ikke.
Hvilke verdier kan differansen ha?
*Kunder kommer som en Poissonprosess, og hver av dem er kvinne med $\frac12$, uavhengig av alt annet. Det kom 30 kvinner i dag. Hva sier det om antall menn?
Ingenting, for antallene er uavhengige ¦ Det er nok omtrent 30 ¦ Det er nok færre enn vanlig ¦ Det er nok flere enn vanlig
Uttynning gir to uavhengige Poissonprosesser. Kjente du totalen, hadde de vært avhengige.
Hva sier teoremet om uttynning om de to prosessene?
*Kunder kommer med rate 4 per time. Det har ikke kommet noen på 20 minutter. Hva er sannsynligheten for at det går minst 15 minutter til?
$e^{-1}$ ¦ $e^{-7/3}$ ¦ $e^{-4}$ ¦ $1-e^{-1}$
Ventetiden er uten minne, og $4\cdot\frac14=1$.
Har de 20 minuttene noe å si?
@11.7
*Fra 1 går kjeden til 2 med rate 2 og til 3 med rate 3. Gitt at den går til 3, hvor lenge var den i 1 i snitt?
$\tfrac15$ ¦ $\tfrac13$ ¦ $\tfrac12$ ¦ 5
Oppholdstiden har rate $2+3=5$ og er uavhengig av hvor kjeden hopper.
Er oppholdstiden avhengig av hvor hoppet går?
*Hoppkjeden har invariant fordeling $\left(\frac12,\frac12\right)$, og $q_1=1$ og $q_2=3$. Hvor stor andel av tiden er kjeden i 1?
$\tfrac34$ ¦ $\tfrac12$ ¦ $\tfrac14$ ¦ $\tfrac13$
Like mange besøk, men de varer 1 og $\frac13$ i snitt: $\frac1{1+\frac13}=\frac34$.
Vei besøkene med hvor lenge de varer.
*$q_{12}=5$. Omtrent hva er $p_{12}(0{,}01)$?
0,05 ¦ 5 ¦ 0,5 ¦ 0,01
For små $t$ er $p_{ij}(t)\approx q_{ij}t$. En rate er ikke en sannsynlighet og kan være større enn 1.
Gang raten med tiden.
*Hoppkjeden til en endelig, irredusibel kjede i kontinuerlig tid har periode 2. Hva skjer med $P(t)$?
Den konvergerer likevel ¦ Den svinger uten å konvergere ¦ Den er 0 annenhver gang ¦ Den går mot nullmatrisen
Oppholdstidene er tilfeldige, så $p_{ij}(t)>0$ for alle $t>0$. Periodisitet finnes ikke i kontinuerlig tid.
Kan du vite hvor mange hopp som har skjedd ved tid $t$?
*$q_1=4$ og $q_{12}=3$. Hva er sannsynligheten for at neste hopp fra 1 går til 2?
$\tfrac34$ ¦ 3 ¦ $\tfrac37$ ¦ $1-e^{-3}$
Del raten på den samlede raten ut: $\frac{q_{12}}{q_1}$.
Hvor stor del av raten ut går til 2?
@12.5
*Belastningen i en M/M/1-kø øker fra 0,9 til 0,95. Hva skjer med $L$?
Den går fra 9 til 19 ¦ Den går fra 9 til 9,5 ¦ Den går fra 9 til 10 ¦ Den øker med 5 %
$L=\frac\rho{1-\rho}$ vokser svært raskt når $\rho$ nærmer seg 1.
Regn ut $\frac\rho{1-\rho}$ for begge.
*Hva gir kortest snittid i systemet: én betjener med rate $2\mu$, eller to med rate $\mu$ hver og felles kø?
Én med rate $2\mu$ ¦ To med rate $\mu$ ¦ Det er likt ¦ Det kommer an på om $\lambda>\mu$
Når det bare er én kunde inne, jobber systemet med to betjenere på halv fart.
Hva skjer når det er nøyaktig én kunde i systemet?
*M/M/1 med $\lambda=4$ og $\mu=6$ per time. Hvor lenge står en kunde i kø i snitt, uten betjeningen?
20 minutter ¦ 30 minutter ¦ 10 minutter ¦ 15 minutter
$W=\frac1{6-4}$ time er 30 minutter, og betjeningen tar 10.
Finn hele tiden i systemet først.
*Hva gjelder for en M/M/1-kø med $\lambda=\mu$?
Den har ingen likevekt, men tømmes likevel igjen og igjen ¦ Den er stabil med $L=1$ ¦ Den tømmes aldri igjen ¦ Den er stabil, men treg
Kjeden er nullrekurrent. Den kommer sikkert tilbake til 0, men det tar uendelig lang tid i snitt.
Hvilken tilfeldig gange ligner dette på?
*I en ren fødselsprosess får hvert individ barn med rate 1. Den starter med ett individ, og ved tid $t$ er forventet antall 4. Hva er sannsynligheten for at det fortsatt bare er ett?
$\tfrac14$ ¦ 0 ¦ $\tfrac12$ ¦ $e^{-4}$
Forventningen er $e^t=4$, og det første individet har ikke fått barn med sannsynlighet $e^{-t}=\frac14$.
Finn $e^t$ fra forventningen.
@13.4
*Levetidene er 1 eller 3 med $\frac12$ hver. Du kommer til et tilfeldig tidspunkt, lenge etter start. Hvor langt er intervallet du treffer, i snitt?
2,5 ¦ 2 ¦ 3 ¦ 1,5
$\frac{\mathbb E[X^2]}{\mathbb EX}=\frac{5}{2}$.
Lange intervaller dekker mer av tiden.
*Levetidene er 1 eller 3 med $\frac12$ hver. Hvor stor andel av tiden ligger i lange intervaller?
$\tfrac34$ ¦ $\tfrac12$ ¦ $\tfrac14$ ¦ $\tfrac23$
I et snitt på to intervaller er 3 av 4 tidsenheter i det lange.
Tenk på ett kort og ett langt intervall etter hverandre.
*En syklus varer 1 eller 3 timer med $\frac12$ hver og gir alltid 6 kr. Hva er inntekten per time på lang sikt?
3 kr ¦ 4 kr ¦ 6 kr ¦ 2 kr
$\frac{\mathbb ER}{\mathbb EX}=\frac62=3$. Snittet av $\frac61$ og $\frac63$ er 4, og det er feil størrelse.
Del forventning på forventning.
*For hvilke levetider er $m(t)=\frac t\mu$ for alle $t$?
Eksponentialfordelte ¦ Alle med endelig $\mu$ ¦ Uniforme ¦ Faste
For andre levetider gjelder det bare i grensen, som $\frac{m(t)}t\to\frac1\mu$.
Hvilken fornyelsesprosess har konstant rate?
*Levetidene har snitt 10. Du kommer til et tilfeldig tidspunkt, lenge etter start. Hvilken fordeling gir kortest snittid til neste fornyelse?
Faste på 10 ¦ Eksponentialfordelte ¦ Uniforme på $[0,20]$ ¦ Det er likt for alle
Snittet er $\frac{\mathbb E[X^2]}{2\mu}$, som er minst når variansen er 0. Da er det 5.
Hvilken rolle spiller variansen?
@14.6
*Hva er $\mathbb P(B_{16}>4)$?
0,159 ¦ 0,401 ¦ 0,023 ¦ 0,317
Standardavviket er $\sqrt{16}=4$, så svaret er $1-\Phi(1)$. Deler du på 16, får du 0,401, og det er feil.
Del på standardavviket, ikke variansen.
*Hva er $\operatorname{Var}(B_2+B_3)$?
9 ¦ 5 ¦ 1 ¦ 13
$2+3+2\operatorname{Cov}(B_2,B_3)=5+4$. De er ikke uavhengige.
Ta med kovariansen.
*Hva er standardavviket til $\frac{B_{t+h}-B_t}h$?
$\tfrac1{\sqrt h}$ ¦ 1 ¦ $\sqrt h$ ¦ $h$
Tilveksten har standardavvik $\sqrt h$. Brøken blåser opp når $h\to0$, og derfor er banene ikke deriverbare.
Finn standardavviket til telleren først.
*Hva er $\mathbb P\!\left(\max_{s\le1}B_s>1\right)$?
0,317 ¦ 0,159 ¦ 0,841 ¦ 0,079
Refleksjonsprinsippet gir $2\,\mathbb P(B_1>1)=2\cdot0{,}159$.
Banen kan ha vært over 1 og gått ned igjen.
*Hva er $\mathbb E\!\left[e^{B_t}\right]$?
$e^{t/2}$ ¦ 1 ¦ $e^t$ ¦ 0
Dette er $\mathbb E[e^Z]$ med $Z\sim N(0,t)$. Svaret er ikke $e^{\mathbb E[B_t]}=1$.
Bruk den momentgenererende funksjonen til normalfordelingen.
`.split(/^@/m).slice(1).forEach(x => { const l = x.trim().split('\n'), a = QAVSNITT[l[0]] = []; for (let i = 1; i < l.length; i += 4) a.push({ vansk: l[i][0] === '*', t: l[i].replace(/^\*/, ''), a: l[i + 1].split(' ¦ '), w: l[i + 2], hint: l[i + 3] }); });
