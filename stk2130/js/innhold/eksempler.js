/* Gjennomregnede eksempler, to per fagavsnitt. Format: @avsnitt tittel, oppgavetekst, linjen --, full utregning.
   Hvert avsnitt (blank linje mellom) er ett steg i visningen. Nye eksempler legges sist i avsnittet, siden plassen er id-en. */
window.EKSEMPLER = {};
String.raw`
@1.1 Et kundesenter, tre fordelinger
Et kundesenter får anrop som en Poissonprosess, i snitt 3 per minutt. Hvert anrop er en klage med sannsynlighet 0,2, uavhengig av de andre.

a) Hva er sannsynligheten for ingen klager på 5 minutter? b) Hva er sannsynligheten for nøyaktig 2 klager blant 10 anrop? c) Hvor mange anrop går det i snitt til og med den første klagen?
--
**Velg fordeling først.** a) teller hendelser i et tidsrom: Poisson. b) teller suksesser i et fast antall forsøk: binomisk. c) teller forsøk til første suksess: geometrisk.

**a)** Klagene kommer med rate $3\cdot0{,}2=0{,}6$ per minutt. På 5 minutter er forventet antall $0{,}6\cdot5=3$. Da er
$$\mathbb P(\text{ingen})=e^{-3}=0{,}0498.$$

**b)** Med $n=10$ og $p=0{,}2$ er
$$\binom{10}2\,0{,}2^2\cdot0{,}8^8=45\cdot0{,}04\cdot0{,}1678=0{,}302.$$

**c)** Forventningen i en geometrisk fordeling er $\frac1p=\frac1{0{,}2}=5$ anrop.

**Merk forskjellen:** I a) er antall anrop tilfeldig. I b) er det bestemt på forhånd. Det avgjør hvilken fordeling du skal bruke.
@1.1 Minimum og maksimum av to ventetider
Buss A kommer om $X\sim\text{Exp}$ med forventning 10 minutter, og buss B om $Y\sim\text{Exp}$ med forventning 15 minutter, uavhengig. Finn sannsynligheten for at ingen buss har kommet etter 5 minutter, og forventet tid til begge har kommet.
--
**Gjør om til rater.** Raten er én delt på forventningen: $\lambda=\frac1{10}$ og $\mu=\frac1{15}$.

**Minimum.** Ingen buss etter 5 minutter betyr at begge ventetidene er over 5:
$$\mathbb P(\min>5)=e^{-5/10}\,e^{-5/15}=e^{-5/6}=0{,}435.$$
Minimum er altså eksponentialfordelt med rate $\frac1{10}+\frac1{15}=\frac16$ og forventning 6 minutter.

**Maksimum.** Uansett hvem som kommer først, er $X+Y=\min+\max$. Ta forventning på begge sider:
$$\mathbb E[\max]=\mathbb E[X]+\mathbb E[Y]-\mathbb E[\min]=10+15-6=19\text{ minutter}.$$

**Kontroll.** Maksimum må være større enn 15, siden det alltid er minst like stort som $Y$. Det stemmer.
@1.2 En gange med drift
$S_n=\xi_1+\dots+\xi_n$, der skrittene er uavhengige og lik $+1$ med sannsynlighet 0,6 og $-1$ med 0,4. Angi tidsmengde og tilstandsrom. Finn $\mathbb E[S_{10}]$, $\operatorname{Var}(S_{10})$ og $\mathbb P(S_4=0)$.
--
**Hva er prosessen?** Tiden er $n=0,1,2,\dots$ (diskret). Tilstandsrommet er $\mathbb Z$ (tellbart). For hver fast $n$ er $S_n$ en vanlig stokastisk variabel.

**Ett skritt.** $\mathbb E[\xi]=0{,}6-0{,}4=0{,}2$. Siden $\xi^2=1$ alltid, er $\operatorname{Var}(\xi)=1-0{,}2^2=0{,}96$.

**Ti skritt.** Forventninger kan alltid legges sammen, og varianser kan legges sammen fordi skrittene er uavhengige:
$$\mathbb E[S_{10}]=10\cdot0{,}2=2,\qquad\operatorname{Var}(S_{10})=10\cdot0{,}96=9{,}6.$$

**Tilbake i 0 etter fire skritt.** Det krever to opp og to ned, og de kan komme i $\binom42=6$ rekkefølger:
$$\mathbb P(S_4=0)=6\cdot0{,}6^2\cdot0{,}4^2=0{,}3456.$$
@1.2 Samme fordeling, ulike prosesser
Prosess A: Kast én mynt, og la $X_n=Z$ for alle $n$, der $Z$ er 1 ved kron og 0 ved mynt. Prosess B: Kast en ny mynt hver gang, og la $X_n=Z_n$. Vis at $X_n$ har samme fordeling i begge, og finn $\mathbb P(X_1=X_2=X_3=1)$ i hver av dem.
--
**Ett tidspunkt.** I begge prosessene er $\mathbb P(X_n=1)=\frac12$. Ser du bare på én $n$, kan du ikke skille dem.

**Prosess A.** Alle $X_n$ er samme kast, så $X_1=X_2=X_3=1$ betyr bare at $Z=1$:
$$\mathbb P(X_1=X_2=X_3=1)=\frac12.$$

**Prosess B.** Kastene er uavhengige:
$$\mathbb P(X_1=X_2=X_3=1)=\left(\frac12\right)^3=\frac18.$$

**Poenget.** En stokastisk prosess er bestemt av hvordan verdiene ved *flere* tidspunkter henger sammen, ikke bare av fordelingen ved hvert enkelt.
@1.3 Antall gjester avhenger av været
På en regndag får kafeen Poisson(20) gjester, ellers Poisson(50). Det regner med sannsynlighet 0,3. Finn forventning og varians for antall gjester $N$.
--
**Hva skal vi betinge på?** Været $V$. Kjenner vi det, er fordelingen enkel.

**Total forventning.** $\mathbb E[N]=0{,}3\cdot20+0{,}7\cdot50=6+35=41$.

**Total varians, første ledd.** For en Poissonvariabel er variansen lik forventningen. Derfor er
$$\mathbb E[\operatorname{Var}(N\mid V)]=0{,}3\cdot20+0{,}7\cdot50=41.$$

**Andre ledd.** $\mathbb E[N\mid V]$ er 20 eller 50. Variansen til en variabel med to verdier er $p(1-p)\cdot(\text{avstand})^2$:
$$\operatorname{Var}(\mathbb E[N\mid V])=0{,}3\cdot0{,}7\cdot30^2=189.$$

**Samlet.** $\operatorname{Var}(N)=41+189=230$.

**Tolkning.** Mesteparten av usikkerheten kommer fra været. $N$ er heller ikke Poissonfordelt, for da ville variansen vært 41.
@1.3 Hvilken maskin kom delen fra?
Maskin A lager 60 % av delene og har 2 % feil. Maskin B lager 40 % og har 5 % feil. a) En del har feil. Hvor sannsynlig er det at den kom fra B? b) Du får to deler fra samme, ukjente maskin, og den første har feil. Hvor sannsynlig er det at den andre også har det?
--
**Total sannsynlighet.** Del opp etter maskin:
$$\mathbb P(F)=0{,}6\cdot0{,}02+0{,}4\cdot0{,}05=0{,}012+0{,}020=0{,}032.$$

**a) Bayes.** Hvor stor del av feilene kommer via B?
$$\mathbb P(B\mid F)=\frac{0{,}020}{0{,}032}=0{,}625.$$

**b) Begge har feil.** Gitt maskinen er delene uavhengige, så
$$\mathbb P(F_1F_2)=0{,}6\cdot0{,}02^2+0{,}4\cdot0{,}05^2=0{,}00024+0{,}00100=0{,}00124.$$
Da er $\mathbb P(F_2\mid F_1)=\frac{0{,}00124}{0{,}032}=0{,}03875$.

**Kontroll.** Den første feilen gjør B mer sannsynlig: $0{,}375\cdot0{,}02+0{,}625\cdot0{,}05=0{,}03875$ ✓. Delene er uavhengige *gitt maskinen*, men ikke uten den.
@1.4 To seksere på rad
Du kaster en terning til du får to seksere på rad. Hva er forventet antall kast?
--
**Velg tilstander.** Det eneste du trenger å huske, er om siste kast var en sekser. La $x$ være forventet antall kast fra start, og $y$ forventet antall når siste kast var en sekser.

**Ta ett kast.** Fra start: sekser med $\frac16$ gir $y$, ellers er du tilbake i $x$. Etter én sekser: en ny sekser gjør deg ferdig, ellers er du tilbake i $x$.
$$x=1+\frac16y+\frac56x,\qquad y=1+\frac56x.$$

**Sett inn $y$ i den første.**
$$x=1+\frac16+\frac5{36}x+\frac{30}{36}x=\frac76+\frac{35}{36}x.$$

**Løs.** $\frac1{36}x=\frac76$, så $x=42$. Da er $y=1+35=36$.

**Kontroll.** Generelt er svaret $\frac1p+\frac1{p^2}=6+36=42$ ✓.
@1.4 Hvem treffer først?
A og B skyter annenhver gang på en blink, og A begynner. A treffer med sannsynlighet 0,3 og B med 0,4. Den som treffer først, vinner. Finn sannsynligheten for at A vinner, og forventet antall skudd.
--
**Når starter spillet på nytt?** Når begge har bommet. Det skjer med sannsynlighet $0{,}7\cdot0{,}6=0{,}42$.

**Sannsynligheten.** La $p$ være sannsynligheten for at A vinner når A skal skyte:
$$p=0{,}3+0{,}42\,p\quad\Rightarrow\quad p=\frac{0{,}3}{0{,}58}=0{,}517.$$

**Forventet antall skudd.** La $t$ være antallet når A skal skyte. Det går alltid ett skudd. Bommer A, går det ett til, og bommer B også, starter alt på nytt:
$$t=1+0{,}7\,(1+0{,}6\,t)=1{,}7+0{,}42\,t\quad\Rightarrow\quad t=\frac{1{,}7}{0{,}58}=2{,}93.$$

**Tolkning.** A vinner litt oftere enn B, selv om A er en dårligere skytter. Det skyldes at A begynner.
@1.5 Først i telefonkøen
To kundebehandlere er opptatt, og du er først i køen. Alle samtaler er eksponentialfordelte med forventning 6 minutter. Hvor lenge er du i systemet i snitt, og hvor sannsynlig er det at du er den siste av dere tre som blir ferdig?
--
**Ventetiden i kø.** Du venter til den første av to samtaler er ferdig. Fordi fordelingen er hukommelsesløs, spiller det ingen rolle hvor lenge de har vart. Samlet rate er $\frac16+\frac16=\frac13$, så ventetiden er 3 minutter i snitt.

**Din egen samtale** tar 6 minutter i snitt. Til sammen:
$$3+6=9\text{ minutter}.$$

**Er du sist?** Når du slipper til, er én av de to andre fortsatt i gang. Den samtalen er hukommelsesløs, så resten av den er fordelt akkurat som din. Ved symmetri er sannsynligheten for at du blir sist, lik $\frac12$.

**Vanlig feil.** Å svare $\frac13$ «fordi dere er tre». Den første som ble ferdig, er allerede ute av bildet.
@1.5 Har den brukte pæren blitt dårligere?
En pære har brent i 500 timer. Finn sannsynligheten for at den varer i minst 300 timer til når levetiden er a) eksponentialfordelt med forventning 1000 timer, b) uniform på $[0,2000]$ timer. Sammenlign med en ny pære.
--
**Hva spørres det om?** Vi skal finne $\mathbb P(T>800\mid T>500)=\dfrac{\mathbb P(T>800)}{\mathbb P(T>500)}$.

**a) Eksponentialfordelt.**
$$\frac{e^{-0{,}8}}{e^{-0{,}5}}=e^{-0{,}3}=0{,}741.$$
For en ny pære er $\mathbb P(T>300)=e^{-0{,}3}$, altså det samme. Pæren «husker» ikke at den er brukt.

**b) Uniform.**
$$\frac{1200/2000}{1500/2000}=\frac{1200}{1500}=0{,}80.$$
For en ny pære er $\mathbb P(T>300)=\frac{1700}{2000}=0{,}85$. Den brukte er altså dårligere.

**Konklusjon.** Bare eksponentialfordelingen er uten hukommelse. Med andre fordelinger må du ta med hvor lenge det har vart.
@1.6 Fra genererende funksjon til fordeling
$X$ har genererende funksjon $G(s)=\dfrac s{3-2s}$. Finn fordelingen til $X$, forventningen og variansen.
--
**Skriv som geometrisk rekke.** Del teller og nevner på 3:
$$G(s)=\frac{s/3}{1-\frac23s}=\frac s3\sum_{k=0}^\infty\left(\frac23\right)^ks^k.$$

**Les av koeffisientene.** Koeffisienten foran $s^n$ er $\mathbb P(X=n)=\frac13\left(\frac23\right)^{n-1}$ for $n\ge1$. Det er den geometriske fordelingen med $p=\frac13$.

**Forventning.** Brøkregelen gir
$$G'(s)=\frac{(3-2s)+2s}{(3-2s)^2}=\frac3{(3-2s)^2},\qquad\mathbb E[X]=G'(1)=3.$$

**Varians.** $G''(s)=\dfrac{12}{(3-2s)^3}$, så $G''(1)=\mathbb E[X(X-1)]=12$. Da er
$$\operatorname{Var}(X)=G''(1)+G'(1)-G'(1)^2=12+3-9=6.$$

**Kontroll.** For den geometriske fordelingen er variansen $\frac{1-p}{p^2}=\frac{2/3}{1/9}=6$ ✓.
@1.6 Et tilfeldig antall terningkast
Du kaster en terning $N$ ganger, der $N\sim\text{Poisson}(12)$. La $S$ være antall seksere. Finn fordelingen til $S$ og $\mathbb P(S=0)$.
--
**Skriv $S$ som en tilfeldig sum.** $S=X_1+\dots+X_N$, der $X_i$ er 1 hvis kast $i$ er en sekser og ellers 0. Da er $G_S(s)=G_N(G_X(s))$.

**De to bitene.**
$$G_X(s)=\frac56+\frac16s,\qquad G_N(s)=e^{12(s-1)}.$$

**Sett inn.**
$$G_S(s)=\exp\left(12\left(\frac56+\frac16s-1\right)\right)=\exp\left(12\cdot\frac{s-1}6\right)=e^{2(s-1)}.$$

**Kjenn igjen.** Dette er den genererende funksjonen til Poisson(2). Siden den bestemmer fordelingen entydig, er $S\sim\text{Poisson}(2)$, og $\mathbb P(S=0)=e^{-2}=0{,}135$.

**Dette er uttynning.** Resultatet kommer igjen i modulen om Poissonprosessen.
@2.1 Det største øyetallet så langt
Du kaster en terning om og om igjen. $X_n$ er det største øyetallet i de $n$ første kastene. Vis at $(X_n)$ er en Markovkjede, sett opp overgangene fra 4, og finn $\mathbb P(X_3=6\mid X_1=4)$.
--
**Skriv neste verdi med ny tilfeldighet.** La $Y_{n+1}$ være neste kast. Da er
$$X_{n+1}=\max(X_n,Y_{n+1}).$$
Høyresiden bruker bare $X_n$ og et kast som er uavhengig av fortiden. Derfor er $(X_n)$ en Markovkjede.

**Overgangene fra 4.** Kast 1–4 endrer ingenting: $p_{44}=\frac46$. Kast 5 og 6 gir nye maksimum: $p_{45}=\frac16$ og $p_{46}=\frac16$. Summen er 1 ✓.

**To steg.** $X_3=6$ betyr at minst ett av kast 2 og 3 er en sekser:
$$\mathbb P(X_3=6\mid X_1=4)=1-\left(\frac56\right)^2=\frac{11}{36}=0{,}306.$$

**Kontroll med matrisen.** $p_{44}p_{46}+p_{45}p_{56}+p_{46}p_{66}=\frac4{36}+\frac1{36}+\frac6{36}=\frac{11}{36}$ ✓.
@2.1 Baner, fordeling og et blikk bakover
En kjede på $\{1,2,3\}$ har startfordeling $\lambda=(0{,}5;0{,}5;0)$ og
$$P=\begin{pmatrix}0{,}2&0{,}5&0{,}3\\0{,}4&0{,}6&0\\0&0{,}5&0{,}5\end{pmatrix}.$$
Finn $\mathbb P(X_0=1,X_1=3,X_2=2)$, $\mathbb P(X_1=2)$ og $\mathbb P(X_0=1\mid X_1=2)$.
--
**Banen.** Gang startsannsynligheten med overgangene langs banen:
$$\lambda_1p_{13}p_{32}=0{,}5\cdot0{,}3\cdot0{,}5=0{,}075.$$

**Fordelingen etter ett steg.** Summer over hvor kjeden startet:
$$\mathbb P(X_1=2)=\lambda_1p_{12}+\lambda_2p_{22}=0{,}5\cdot0{,}5+0{,}5\cdot0{,}6=0{,}55.$$

**Bakover i tid.** Bruk Bayes. Hvor stor del av de 0,55 kom fra tilstand 1?
$$\mathbb P(X_0=1\mid X_1=2)=\frac{0{,}25}{0{,}55}=0{,}455.$$

**Vanlig feil.** Å bruke $p_{21}$ for å gå bakover. $p_{21}$ er sannsynligheten for å gå *til* 1 i neste steg.
@2.2 Paraplyproblemet
Du har to paraplyer og går mellom hjem og jobb. Regner det (sannsynlighet 0,3 per tur), tar du med en paraply hvis det finnes en der du er. Regner det ikke, tar du ingen. Sett opp en Markovkjede. Begge paraplyene er hjemme når du går første gang. Hvor sannsynlig er det at du blir våt på tur 2?
--
**Velg tilstand.** La $X_n$ være antall paraplyer *der du er* rett før tur $n$. Da trenger du ikke å huske hvor du er.

**Finn overgangene.** På det andre stedet er det $2-X_n$ paraplyer.

Fra 0: Du har ingen å ta med, og kommer til 2. $p_{02}=1$.

Fra 1: Uten regn kommer du til den ene som er der, $p_{11}=0{,}7$. Med regn tar du med din, $p_{12}=0{,}3$.

Fra 2: Uten regn kommer du til 0, $p_{20}=0{,}7$. Med regn tar du med én, $p_{21}=0{,}3$.
$$P=\begin{pmatrix}0&0&1\\0&0{,}7&0{,}3\\0{,}7&0{,}3&0\end{pmatrix}$$

**Tur 2.** Du blir våt når tilstanden er 0 *og* det regner. Fra 2 er sannsynligheten for å være i 0 lik 0,7:
$$0{,}7\cdot0{,}3=0{,}21.$$
@2.2 En kø med plass til tre
Hvert minutt blir én kunde ferdig, hvis det er noen der. Deretter kommer 0, 1 eller 2 nye med sannsynlighet 0,5, 0,3 og 0,2. Det er plass til høyst 3. Sett opp overgangsmatrisen for antall kunder ved slutten av hvert minutt.
--
**Skriv regelen som en formel.** Med $A_{n+1}$ nye kunder er
$$X_{n+1}=\min\big(\max(X_n-1,0)+A_{n+1},\,3\big).$$

**Rad 0 og 1.** I begge tilfeller er det 0 igjen etter betjeningen. Da er $X_{n+1}=A_{n+1}$, og radene er like: $(0{,}5;0{,}3;0{,}2;0)$.

**Rad 2.** Én er igjen. $X_{n+1}=1+A_{n+1}$ gir $(0;0{,}5;0{,}3;0{,}2)$.

**Rad 3.** To er igjen. Med 1 eller 2 nye blir det fullt, så de to utfallene slås sammen: $0{,}3+0{,}2=0{,}5$.
$$P=\begin{pmatrix}0{,}5&0{,}3&0{,}2&0\\0{,}5&0{,}3&0{,}2&0\\0&0{,}5&0{,}3&0{,}2\\0&0&0{,}5&0{,}5\end{pmatrix}$$

**Kontroll.** Alle radene summerer til 1 ✓. Glemmer du å slå sammen i rad 3, blir radsummen 0,8. Det er et godt varsel.
@2.3 Tre steg uten å regne ut hele P³
Bruk
$$P=\begin{pmatrix}0{,}2&0{,}5&0{,}3\\0{,}4&0{,}6&0\\0&0{,}5&0{,}5\end{pmatrix}$$
og finn $p_{13}^{(3)}$.
--
**Følg bare én rad.** Du trenger bare rad 1. Start med $(1,0,0)$ og gang med $P$ én gang om gangen.

**Etter ett steg:** $(0{,}2;0{,}5;0{,}3)$.

**Etter to steg:** Vei radene i $P$ med disse tallene:
$$0{,}2\,(0{,}2;0{,}5;0{,}3)+0{,}5\,(0{,}4;0{,}6;0)+0{,}3\,(0;0{,}5;0{,}5)=(0{,}24;0{,}55;0{,}21).$$
Summen er 1 ✓.

**Etter tre steg** trenger du bare kolonne 3:
$$p_{13}^{(3)}=0{,}24\cdot0{,}3+0{,}55\cdot0+0{,}21\cdot0{,}5=0{,}072+0{,}105=0{,}177.$$

**Spart arbeid.** Du regnet 3 tall per steg i stedet for 9.
@2.3 Sannsynligheten for ikke å besøke en tilstand
Kjeden er den samme:
$$P=\begin{pmatrix}0{,}2&0{,}5&0{,}3\\0{,}4&0{,}6&0\\0&0{,}5&0{,}5\end{pmatrix}.$$
Den starter i 1. Hva er sannsynligheten for at den ikke har vært i 3 på de tre første stegene?
--
**Ikke bruk $1-p_{13}^{(3)}$.** Det gir bare sannsynligheten for ikke å være i 3 *ved tid 3*. Kjeden kan ha vært innom tidligere.

**Stryk tilstand 3.** Behold bare overgangene mellom 1 og 2:
$$\tilde P=\begin{pmatrix}0{,}2&0{,}5\\0{,}4&0{,}6\end{pmatrix}.$$
Radsummen er mindre enn 1. Det som mangler, er sannsynligheten for å gå til 3.

**Følg rad 1.** Etter ett steg: $(0{,}2;0{,}5)$. Etter to:
$$(0{,}2\cdot0{,}2+0{,}5\cdot0{,}4;\ 0{,}2\cdot0{,}5+0{,}5\cdot0{,}6)=(0{,}24;0{,}40).$$
Etter tre:
$$(0{,}24\cdot0{,}2+0{,}4\cdot0{,}4;\ 0{,}24\cdot0{,}5+0{,}4\cdot0{,}6)=(0{,}208;0{,}360).$$

**Legg sammen.** $0{,}208+0{,}360=0{,}568$.
@2.4 Tre tilstander med pene egenverdier
Finn $p_{11}^{(n)}$ for alle $n$ når
$$P=\begin{pmatrix}\frac12&\frac12&0\\\frac14&\frac12&\frac14\\0&\frac12&\frac12\end{pmatrix}.$$
--
**Egenverdiene.** Én er alltid 1. Summen er sporet, $\frac32$, og produktet er determinanten:
$$\det P=\frac12\left(\frac14-\frac18\right)-\frac12\cdot\frac18=0.$$
Produkt 0 betyr at én egenverdi er 0. Den siste må da være $\frac32-1-0=\frac12$.

**Formen.** $p_{11}^{(n)}=a+b\left(\frac12\right)^n+c\cdot0^n$, der $0^n$ bare teller når $n=0$.

**Tre startverdier.** $p_{11}^{(0)}=1$, $p_{11}^{(1)}=\frac12$ og $p_{11}^{(2)}=\frac12\cdot\frac12+\frac12\cdot\frac14=\frac38$.

**Løs.** $a+\frac12b=\frac12$ og $a+\frac14b=\frac38$ gir $\frac14b=\frac18$, altså $b=\frac12$ og $a=\frac14$. Fra $n=0$: $c=\frac14$.
$$p_{11}^{(n)}=\frac14+\frac12\left(\frac12\right)^n\quad(n\ge1).$$

**Kontroll.** Grensen $\frac14$ er likevekten: $\pi=\left(\frac14,\frac12,\frac14\right)$ oppfyller $\pi P=\pi$ ✓.
@2.4 Komplekse egenverdier på en ring
På ringen $1\to2\to3\to1$ går kjeden videre med sannsynlighet $\frac12$ og står stille med $\frac12$. Finn $p_{11}^{(n)}$.
--
**Karakteristisk polynom.** $\det(P-\lambda I)=\left(\frac12-\lambda\right)^3+\left(\frac12\right)^3=0$, så $\left(2\lambda-1\right)^3=1$.

**Egenverdiene.** $2\lambda-1$ er en tredje enhetsrot: $1$ eller $e^{\pm2\pi i/3}$. Det gir $\lambda=1$ og
$$\lambda=\frac{1+e^{\pm2\pi i/3}}2=\frac12\,e^{\pm i\pi/3}.$$

**Reell form.** Et komplekst par med lengde $\frac12$ og vinkel $\frac\pi3$ gir
$$p_{11}^{(n)}=\frac13+\left(\frac12\right)^n\left(b\cos\frac{n\pi}3+c\sin\frac{n\pi}3\right).$$
Konstanten er $\frac13$, siden likevekten er uniform.

**Finn $b$ og $c$.** $n=0$: $\frac13+b=1$, så $b=\frac23$. $n=1$: $\frac13+\frac12\left(\frac23\cdot\frac12+c\frac{\sqrt3}2\right)=\frac12$, så $c=0$.
$$p_{11}^{(n)}=\frac13+\frac23\left(\frac12\right)^n\cos\frac{n\pi}3.$$

**Kontroll.** $n=3$: $\frac13-\frac23\cdot\frac18=\frac14$. Direkte: stå stille tre ganger eller gå tre ganger, $2\cdot\frac18=\frac14$ ✓.
@2.5 Kan to tilstander slås sammen?
En kjede på $\{1,2,3\}$ har radene $(0{,}4;0{,}3;0{,}3)$, $(0{,}2;0{,}5;0{,}3)$ og $(0{,}2;0{,}1;0{,}7)$. La $Y_n=1$ når $X_n=1$, og $Y_n=B$ når $X_n\in\{2,3\}$. Er $(Y_n)$ en Markovkjede? Hva om $p_{31}$ i stedet er 0,5 (rad 3: $(0{,}5;0{,}1;0{,}4)$)?
--
**Kravet.** Du må kunne finne neste $Y$ uten å vite *hvor* i $B$ kjeden er. Det går når alle tilstander i $B$ har samme sannsynlighet for å gå til 1.

**Første tilfelle.** $p_{21}=p_{31}=0{,}2$. Da er $(Y_n)$ en Markovkjede med
$$\begin{pmatrix}0{,}4&0{,}6\\0{,}2&0{,}8\end{pmatrix}.$$

**Andre tilfelle.** Nå er $p_{21}=0{,}2$ og $p_{31}=0{,}5$. Vis at historien betyr noe. Start i 1. Gitt at $Y_1=B$, er kjeden i 2 eller 3 med $\frac12$ hver, så
$$\mathbb P(Y_2=1\mid Y_1=B,Y_0=1)=\frac12\cdot0{,}2+\frac12\cdot0{,}5=0{,}35.$$

**Ett steg til i $B$.** Sannsynligheten for å bli i $B$ og stå i 2 er $\frac12\cdot0{,}5+\frac12\cdot0{,}1=0{,}30$, og i 3 er den $\frac12\cdot0{,}3+\frac12\cdot0{,}4=0{,}35$. Da er
$$\mathbb P(Y_3=1\mid Y_2=B,Y_1=B,Y_0=1)=\frac{0{,}30\cdot0{,}2+0{,}35\cdot0{,}5}{0{,}65}=0{,}362.$$

**Konklusjon.** $0{,}35\neq0{,}362$. Sannsynligheten avhenger av hvor lenge kjeden har vært i $B$, så $(Y_n)$ er ikke en (tidshomogen) Markovkjede.
@2.5 Hukommelse på to skudd
En spiller treffer med sannsynlighet 0,8 hvis de to siste skuddene var treff, ellers med 0,5. Lag en Markovkjede. De to siste skuddene var treff. Hva er sannsynligheten for at det tredje skuddet fra nå blir et treff?
--
**Hvorfor holder det ikke med siste skudd?** Etter ett treff trenger du å vite om skuddet før også var treff. Derfor må tilstanden være de *to* siste.

**Tilstandene** er TT, TB, BT og BB, med siste skudd til høyre (T er treff og B er bom). Etter et nytt skudd blir det siste skuddet det nest siste.

| Fra | Treff | Bom |
| TT | TT med 0,8 | TB med 0,2 |
| TB | BT med 0,5 | BB med 0,5 |
| BT | TT med 0,5 | TB med 0,5 |
| BB | BT med 0,5 | BB med 0,5 |

**Tredje skudd.** Det avhenger bare av om de to neste begge er treff. Det skjer med sannsynlighet $0{,}8^2=0{,}64$. Da er sjansen 0,8, ellers 0,5:
$$0{,}64\cdot0{,}8+0{,}36\cdot0{,}5=0{,}512+0{,}180=0{,}692.$$
@3.1 Klasser og perioder fra pilene
En kjede på $\{1,\dots,5\}$ har pilene $1\to2$, $2\to3$, $3\to1$, $3\to4$, $4\to5$ og $5\to4$. Finn klassene, hvilke som er lukkede, og periodene.
--
**Finn rundturer.** $1\to2\to3\to1$ gir at 1, 2 og 3 kommuniserer. $4\to5\to4$ gir at 4 og 5 kommuniserer.

**Henger de to gruppene sammen?** Fra 3 kan du gå til 4, men ingen pil går fra $\{4,5\}$ tilbake. Klassene er derfor $\{1,2,3\}$ og $\{4,5\}$.

**Lukket eller åpen?** $\{1,2,3\}$ er åpen på grunn av $3\to4$. $\{4,5\}$ er lukket.

**Perioder.** I $\{1,2,3\}$ tar hver retur 3, 6, 9, … steg, så perioden er 3. I $\{4,5\}$ tar den 2, 4, 6, … steg, så perioden er 2.

**Konklusjon.** I en endelig kjede er åpne klasser transiente og lukkede rekurrente. Kjeden forlater $\{1,2,3\}$ før eller siden og veksler så mellom 4 og 5 for alltid.
@3.1 Klassifisering fra matrisen
$$P=\begin{pmatrix}0{,}5&0{,}5&0&0\\0{,}5&0{,}5&0&0\\0{,}2&0{,}2&0{,}3&0{,}3\\0&0&0&1\end{pmatrix}$$
Finn klassene. Kjeden starter i 3. Hva er sannsynligheten for å ende i hver av de lukkede klassene?
--
**Les radene.** Rad 1 og 2 har bare positive tall i kolonne 1 og 2, så $\{1,2\}$ er lukket. Rad 4 er absorberende, så $\{4\}$ er lukket. Fra 3 kan kjeden gå ut, og ingen går inn til 3. Derfor er $\{3\}$ en åpen klasse.

**Fra 3.** I hvert steg skjer én av tre ting: til $\{1,2\}$ med $0{,}4$, bli med $0{,}3$, til 4 med $0{,}3$.

**Ligning.** La $h$ være sannsynligheten for å ende i $\{1,2\}$:
$$h=0{,}4+0{,}3h\quad\Rightarrow\quad h=\frac{0{,}4}{0{,}7}=0{,}571.$$

**Den andre klassen.** $1-h=\frac{0{,}3}{0{,}7}=0{,}429$.

**Regel.** Å bli stående utsetter bare avgjørelsen. Du kan derfor se bort fra $p_{33}$ og sammenligne 0,4 med 0,3.
@3.2 Treffsannsynlighet og tid i samme kjede
0 og 3 er absorberende. Fra 1 går kjeden til 0 med 0,4 og til 2 med 0,6. Fra 2 går den til 1 og 3 med 0,5 hver. Finn sannsynligheten for å ende i 3 fra 1, og forventet antall steg til absorpsjon.
--
**Sannsynlighetene.** La $h_i$ være sannsynligheten for å nå 3. Randen er $h_0=0$ og $h_3=1$. Ett steg gir
$$h_1=0{,}6h_2,\qquad h_2=0{,}5h_1+0{,}5.$$

**Sett inn.** $h_1=0{,}6(0{,}5h_1+0{,}5)=0{,}3h_1+0{,}3$, så $h_1=\frac{0{,}3}{0{,}7}=\frac37=0{,}429$. Da er $h_2=\frac57$.

**Tiden.** La $k_i$ være forventet antall steg til 0 eller 3, med $k_0=k_3=0$. Nå koster hvert steg 1:
$$k_1=1+0{,}6k_2,\qquad k_2=1+0{,}5k_1.$$

**Sett inn.** $k_1=1+0{,}6+0{,}3k_1$, så $k_1=\frac{1{,}6}{0{,}7}=\frac{16}7=2{,}29$.

**Se på strukturen.** Ligningene for $h$ og $k$ har samme koeffisienter. Bare det konstante leddet er forskjellig.
@3.2 Gjennom et studium
En student går 1. år på nytt med sannsynlighet 0,1, slutter med 0,1 og går til 2. år med 0,8. Fra 2. år er det 0,1 for å gå på nytt, 0,05 for å slutte og 0,85 for å fullføre. Hvor stor andel av nye studenter fullfører, og hvor mange år er de i snitt ved studiet?
--
**Begynn bakfra.** Fra 2. år går det ingen piler tilbake til 1. år, så tilstand 2 kan løses alene.

**Fullføring fra 2. år.** $h_2=0{,}1h_2+0{,}85$. Samle $h_2$ på venstre side: $0{,}9h_2=0{,}85$, så $h_2=\frac{0{,}85}{0{,}9}=0{,}944$.

**Fullføring fra 1. år.** $h_1=0{,}1h_1+0{,}8h_2$ gir
$$h_1=\frac{0{,}8}{0{,}9}\,h_2=0{,}8889\cdot0{,}9444=0{,}840.$$

**Tiden.** $k_2=1+0{,}1k_2$ gir $k_2=\frac1{0{,}9}=1{,}111$. Videre er $k_1=1+0{,}1k_1+0{,}8k_2$, så
$$k_1=\frac{1+0{,}8\cdot1{,}111}{0{,}9}=2{,}10\text{ år}.$$

**Tolkning.** 84 % fullfører. Snittet på 2,10 år gjelder alle, også dem som slutter.
@3.3 Gange på et oktaeder
Et oktaeder har 6 hjørner. Hvert hjørne har 4 naboer: alle unntatt det motsatte. En maur går til en tilfeldig nabo i hvert steg. Hva er forventet antall steg fra ett hjørne til det motsatte?
--
**Grupper etter avstand.** Alle hjørner med samme avstand til målet oppfører seg likt. Det gir tre grupper: start (avstand 2), de fire i midten (avstand 1) og målet (avstand 0).

**Overganger mellom gruppene.** Fra start går mauren alltid til midten. Fra et hjørne i midten er de fire naboene start, målet og to andre i midten. Sannsynlighetene er $\frac14$, $\frac14$ og $\frac12$.

**Ligninger.**
$$k_s=1+k_m,\qquad k_m=1+\frac14k_s+\frac12k_m.$$

**Løs.** $k_m=1+\frac14+\frac14k_m+\frac12k_m$ gir $\frac14k_m=\frac54$, så $k_m=5$ og $k_s=6$.

**Kontroll.** Kjeden på 6 hjørner har uniform likevekt, så forventet *returtid* er 6. Første steg fra målet går alltid til midten, og $1+k_m=6$ ✓.
@3.3 Fem samlekort
Hver pakke har ett av fem kort, like sannsynlig. Hvor mange pakker må du i snitt kjøpe for å få alle fem?
--
**Bruk symmetri.** Hvilke kort du har, er uten betydning. Tilstanden er bare *antallet* ulike kort. Da går vi fra $2^5=32$ tilstander til 6.

**Overgangene.** Med $i$ ulike kort er sjansen for et nytt $\frac{5-i}5$. Ellers står du stille.

**Tiden i hver tilstand** er geometrisk, med forventning $\frac5{5-i}$. Kjeden går bare oppover, så vi legger sammen:
$$\frac55+\frac54+\frac53+\frac52+\frac51=5\left(1+\frac12+\frac13+\frac14+\frac15\right)=\frac{137}{12}=11{,}4.$$

**Hvor går tiden?** Det siste kortet alene tar 5 pakker i snitt, nesten halvparten av alt.
@3.4 Rulett: forsiktig eller dristig?
Du har 10 kr og vil ha 20. På rødt vinner du med sannsynlighet $\frac{18}{37}$. Sammenlign å satse 1 kr om gangen med å satse alt på én gang. Hvor mange runder varer det forsiktige spillet i snitt?
--
**Forsiktig.** Dette er spillerens ruin med $r=\frac qp=\frac{19}{18}$, $i=10$ og $N=20$:
$$\mathbb P(\text{nå }20)=\frac{1-r^{10}}{1-r^{20}}=\frac1{1+r^{10}}=\frac1{1+1{,}717}=0{,}368.$$
Vi brukte at $1-r^{20}=(1-r^{10})(1+r^{10})$.

**Dristig.** Én runde: $\frac{18}{37}=0{,}486$.

**Hvorfor er dristig best?** Hver runde er litt ugunstig. Jo flere runder, desto sikrere slår ulempen ut.

**Antall runder.** Hver runde endrer formuen med $p-q=-\frac1{37}$ i snitt. Forventet endring i alt er $20\cdot0{,}368-10=-2{,}64$. Da er forventet antall runder
$$\frac{-2{,}64}{-1/37}=97{,}7.$$
@3.4 Utled formelen med differanser
Du vinner 1 kr med sannsynlighet 0,6 og taper 1 kr med 0,4. Du har 1 kr og slutter ved 0 eller 4. Finn sannsynligheten for å nå 4 uten å bruke formelen for ruin.
--
**Ligningen.** $h_i=0{,}6h_{i+1}+0{,}4h_{i-1}$ for $i=1,2,3$, med $h_0=0$ og $h_4=1$.

**Se på differanser.** Skriv $h_i=0{,}6h_i+0{,}4h_i$ på venstre side og flytt om:
$$0{,}6(h_{i+1}-h_i)=0{,}4(h_i-h_{i-1}).$$
Med $u_i=h_{i+1}-h_i$ blir det $u_i=\frac23u_{i-1}$. Differansene er altså en geometrisk følge.

**Summer.** $u_0=h_1$, så $u_1=\frac23h_1$, $u_2=\frac49h_1$ og $u_3=\frac8{27}h_1$. Summen av alle er $h_4-h_0=1$:
$$h_1\left(1+\frac23+\frac49+\frac8{27}\right)=h_1\cdot\frac{65}{27}=1.$$

**Svar.** $h_1=\frac{27}{65}=0{,}415$.

**Kontroll.** Formelen gir $\frac{1-2/3}{1-16/81}=\frac{1/3}{65/81}=\frac{27}{65}$ ✓.
@3.5 Fra besøk til tid og sannsynlighet
0 og 3 er absorberende. Fra 1 går kjeden til 0 med 0,4 og til 2 med 0,6. Fra 2 går den til 1 og 3 med 0,5 hver. Finn forventet antall besøk i 1 og 2 fra start i 1, og bruk det til å finne forventet tid og sannsynligheten for å ende i 3.
--
**Matrisen mellom de transiente.** $P_T=\begin{pmatrix}0&0{,}6\\0{,}5&0\end{pmatrix}$.

**Inverter $I-P_T$.** Determinanten er $1-0{,}3=0{,}7$, så
$$N=(I-P_T)^{-1}=\frac1{0{,}7}\begin{pmatrix}1&0{,}6\\0{,}5&1\end{pmatrix}.$$

**Les rad 1.** Forventet antall besøk i 1 er $\frac1{0{,}7}=1{,}43$ (starten teller med), og i 2 er det $\frac{0{,}6}{0{,}7}=0{,}857$.

**Forventet tid.** Hvert steg før absorpsjon er et besøk i 1 eller 2. Derfor er tiden radsummen: $\frac{1{,}6}{0{,}7}=2{,}29$.

**Ende i 3.** Det skjer bare fra 2, med sannsynlighet 0,5 per besøk:
$$0{,}857\cdot0{,}5=0{,}429.$$

**Én matrise, tre svar.** Begge tallene stemmer med førstestegsanalysen i 3.2.
@3.5 Hva er en kunde verdt?
Hver måned er en kunde aktiv, passiv eller tapt. Fra aktiv: 0,7 aktiv, 0,2 passiv og 0,1 tapt. Fra passiv: 0,3 aktiv, 0,4 passiv og 0,3 tapt. Tapte kommer ikke tilbake. En aktiv måned gir 200 kr. Hva er en ny, aktiv kunde verdt i snitt?
--
**Sett opp.** De transiente tilstandene er aktiv og passiv:
$$I-P_T=\begin{pmatrix}0{,}3&-0{,}2\\-0{,}3&0{,}6\end{pmatrix}.$$

**Determinant.** $0{,}3\cdot0{,}6-0{,}2\cdot0{,}3=0{,}18-0{,}06=0{,}12$.

**Inverter.** Bytt om på diagonalen, og skift fortegn på resten:
$$N=\frac1{0{,}12}\begin{pmatrix}0{,}6&0{,}2\\0{,}3&0{,}3\end{pmatrix}=\begin{pmatrix}5&1{,}67\\2{,}5&2{,}5\end{pmatrix}.$$

**Les av.** En ny, aktiv kunde er aktiv i 5 måneder i snitt, og passiv i 1,67.

**Verdi.** $5\cdot200=1000$ kr. En passiv kunde er verdt $2{,}5\cdot200=500$ kr. Så mye kan det altså lønne seg å bruke på å gjøre en passiv kunde aktiv: høyst $1000-500=500$ kr.
@4.1 Kjeden starter på nytt ved en tilfeldig tid
En kjede på $\{1,2\}$ har $p_{12}=0{,}4$ og $p_{21}=0{,}25$ og starter i 1. La $T$ være første gang den er i 2. Finn $\mathbb P(X_{T+2}=1)$ og forventet tid til *andre* besøk i 2.
--
**Er $T$ en stoppetid?** Ja. Om $T=n$, kan avgjøres ut fra $X_0,\dots,X_n$. Den er også endelig med sannsynlighet 1. Ved $T$ er kjeden i 2.

**Sterk Markovegenskap.** Fra tid $T$ oppfører kjeden seg som en ny kjede som starter i 2. Derfor er
$$\mathbb P(X_{T+2}=1)=p_{21}^{(2)}=p_{21}p_{11}+p_{22}p_{21}=0{,}25\cdot0{,}6+0{,}75\cdot0{,}25=0{,}3375.$$

**Første besøk.** Fra 1 er ventetiden geometrisk: $\frac1{0{,}4}=2{,}5$ steg.

**Fra første til andre besøk.** Det er returtiden til 2. Ett steg, og med sannsynlighet 0,25 havner kjeden i 1 og må vente 2,5 til:
$$1+0{,}25\cdot2{,}5=1{,}625.$$

**Samlet.** $2{,}5+1{,}625=4{,}125$ steg.
@4.1 Hvilke tider er stoppetider?
Avgjør om dette er stoppetider: a) andre gang kjeden er i $A$, b) siste gang kjeden er i $A$ før tid 10, c) første gang kjeden er på sitt høyeste nivå i løpet av de 10 første stegene, d) $\min(T,10)$ når $T$ er en stoppetid.
--
**Testen.** Kan du ved tid $n$, med bare $X_0,\dots,X_n$ foran deg, si om tiden er lik $n$?

**a) Ja.** Tell besøkene underveis. Ved tid $n$ vet du om dette er besøk nummer to.

**b) Nei.** Er kjeden i $A$ ved tid 7, vet du ikke om den kommer tilbake ved tid 8 eller 9.

**c) Nei.** Et nivå kan være det høyeste så langt, men bli slått senere. Du må se alle 10 stegene først.

**d) Ja.** $\min(T,10)=n$ betyr at $T=n$ når $n<10$. Det kan avgjøres, fordi $T$ er en stoppetid. Og $\min(T,10)=10$ betyr at $T$ ikke har skjedd innen tid 9. Det kan også avgjøres.

**Hvorfor det betyr noe.** I b) og c) vet du noe om *fremtiden* ved det tidspunktet. Kjeden starter da ikke på nytt med de vanlige overgangene.
@4.2 Antall besøk i en transient tilstand
Fra 1 går kjeden til 1, 2 og 3 med 0,5, 0,3 og 0,2. Fra 2 går den til 1 og 3 med 0,5 hver. 3 er absorberende. Finn $f_1$, forventet antall besøk i 1 og sannsynligheten for nøyaktig tre besøk, når kjeden starter i 1.
--
**Retursannsynligheten.** Kjeden kommer tilbake til 1 enten rett tilbake eller via 2:
$$f_1=0{,}5+0{,}3\cdot0{,}5=0{,}65.$$
Siden $f_1<1$, er 1 transient.

**Antall besøk er geometrisk.** Ved hvert besøk starter kjeden på nytt. Den kommer tilbake med 0,65 og aldri mer med 0,35.

**Forventet antall,** medregnet starten: $\dfrac1{1-f_1}=\dfrac1{0{,}35}=2{,}86$.

**Nøyaktig tre.** Start, to returer, og så aldri mer:
$$f_1^2(1-f_1)=0{,}65^2\cdot0{,}35=0{,}148.$$

**Kontroll med matrise.** $(I-P_T)^{-1}$ med $P_T=\begin{pmatrix}0{,}5&0{,}3\\0{,}5&0\end{pmatrix}$ har determinant $0{,}5-0{,}15=0{,}35$ og element $(1,1)$ lik $\frac1{0{,}35}$ ✓.
@4.2 Kriteriet med summen
Fra 1 går kjeden alltid til 2. Fra 2 går den til 1 med 0,8 og til den absorberende tilstanden 3 med 0,2. Avgjør om 1 er rekurrent ved å regne ut $\sum_np_{11}^{(n)}$.
--
**Finn $p_{11}^{(n)}$.** Kjeden kan bare være tilbake i 1 etter et partall antall steg. For hver runde må den gå $1\to2\to1$, med sannsynlighet 0,8:
$$p_{11}^{(2k)}=0{,}8^k,\qquad p_{11}^{(2k+1)}=0.$$

**Summer.**
$$\sum_{n=0}^\infty p_{11}^{(n)}=\sum_{k=0}^\infty0{,}8^k=\frac1{1-0{,}8}=5.$$

**Konklusjon.** Summen er endelig, så 1 er transient.

**Sammenheng.** Summen er forventet antall besøk, og den skal være $\frac1{1-f_1}$. Her er $f_1=0{,}8$, og $\frac1{0{,}2}=5$ ✓.
@4.3 Positivt rekurrent med uendelig mange tilstander
Fra $k=0,1,2,\dots$ går kjeden til $k+1$ med sannsynlighet $\frac{k+1}{k+3}$ og ellers til 0. Klassifiser kjeden og finn den invariante fordelingen.
--
**Irredusibel?** Fra alle tilstander kan kjeden gå til 0, og fra 0 kan den klatre til en hvilken som helst $k$. Det holder derfor å se på tilstand 0.

**Sannsynligheten for å være borte lenge.** Returtiden $T$ er større enn $n$ når alle de $n$ første stegene går opp:
$$\mathbb P(T>n)=\frac13\cdot\frac24\cdot\frac35\cdots\frac n{n+2}=\frac{2}{(n+1)(n+2)}.$$
Nesten alt forkortes: Bare $1\cdot2$ står igjen oppe, og $(n+1)(n+2)$ nede.

**Rekurrent?** $\mathbb P(T>n)\to0$, så retur er sikker. Ja.

**Positivt rekurrent?** Skriv $\frac2{(n+1)(n+2)}=\frac2{n+1}-\frac2{n+2}$. Summen teleskoperer:
$$m_0=\sum_{n=0}^\infty\mathbb P(T>n)=2.$$
Den er endelig, så kjeden er positivt rekurrent.

**Invariant fordeling.** $\pi_0=\frac1{m_0}=\frac12$, og $\pi_n=\pi_0\,\mathbb P(T>n)=\dfrac1{(n+1)(n+2)}$. Summen er 1 ✓.
@4.3 Endelig kjede: bruk pilene
En kjede på $\{1,\dots,5\}$ har pilene $1\to2$, $2\to1$, $2\to3$, $3\to3$, $3\to4$, $4\to3$, $5\to5$ og $5\to1$. Klassifiser alle tilstandene med begrunnelse.
--
**Steg 1: klassene.** $1\leftrightarrow2$ og $3\leftrightarrow4$. Ingen andre går til 5. Klassene er $\{1,2\}$, $\{3,4\}$ og $\{5\}$.

**Steg 2: lukket?** $2\to3$ går ut av $\{1,2\}$, og $5\to1$ går ut av $\{5\}$. Fra $\{3,4\}$ går ingen piler ut.

**Steg 3: bruk teoremene.** I en åpen klasse er alle tilstander transiente. I en endelig, lukket klasse er alle positivt rekurrente.

**Svar.** 1, 2 og 5 er transiente. 3 og 4 er positivt rekurrente, og aperiodiske på grunn av sløyfen $3\to3$.

**Merk.** Tilstand 5 har en sløyfe og kan besøkes mange ganger på rad. Den er likevel transient, for før eller siden går kjeden til 1 og kommer aldri tilbake.

**Slik skriver du det.** «$\{3,4\}$ er en endelig, lukket kommuniserende klasse, altså positivt rekurrent.» Én setning med begge ordene, *endelig* og *lukket*, er nok.
@4.4 Gange med drift
En gange på $\mathbb Z$ går opp med 0,6 og ned med 0,4 og starter i 0. Finn sannsynligheten for noen gang å vende tilbake, forventet antall besøk i 0, og sannsynligheten for noen gang å nå $-3$.
--
**Ett nivå ned.** La $a$ være sannsynligheten for noen gang å nå $-1$. Betinge på første steg. Går gangen opp, må den ned *to* nivåer, og det har sannsynlighet $a^2$:
$$a=0{,}4+0{,}6a^2.$$
Løsningene er $a=1$ og $a=\frac{0{,}4}{0{,}6}=\frac23$. Den minste er riktig, siden gangen driver oppover: $a=\frac23$.

**Ett nivå opp** nås med sannsynlighet 1.

**Retur til 0.** Går første steg opp, må den ned ett nivå. Går det ned, må den opp ett:
$$f_0=0{,}6\cdot\frac23+0{,}4\cdot1=0{,}8.$$

**Antall besøk.** $\frac1{1-0{,}8}=5$, medregnet starten.

**Nå $-3$.** Tre nivåer ned, og ved hvert nytt nivå starter gangen på nytt: $\left(\frac23\right)^3=\frac8{27}=0{,}296$.
@4.4 Fra én til tre dimensjoner
La hver koordinat være en uavhengig symmetrisk gange på $\mathbb Z$. Er gangen i $d$ dimensjoner rekurrent for $d=1,2,3$?
--
**Én koordinat.** Den er tilbake i 0 etter $2n$ steg med sannsynlighet
$$u_n=\binom{2n}n\frac1{4^n}\approx\frac1{\sqrt{\pi n}},$$
der tilnærmingen kommer fra Stirlings formel.

**Alle koordinatene samtidig.** De er uavhengige, så $p_{00}^{(2n)}=u_n^d\approx(\pi n)^{-d/2}$.

**Bruk kriteriet.** Tilstanden er rekurrent når $\sum_np_{00}^{(2n)}=\infty$. Summen av $n^{-a}$ er endelig når $a>1$.

| $d$ | Størrelse | Sum | Type |
| 1 | $n^{-1/2}$ | uendelig | rekurrent |
| 2 | $n^{-1}$ | uendelig | rekurrent |
| 3 | $n^{-3/2}$ | endelig | transient |

**Tallkontroll.** For $d=2$ er de første leddene $\left(\frac12\right)^2=0{,}25$ og $\left(\frac38\right)^2=0{,}141$. Tilnærmingen $\frac1{\pi n}$ gir 0,318 og 0,159, og blir bedre når $n$ vokser.

**Er dette den vanlige gangen?** Ikke helt, her flytter alle koordinatene seg samtidig. Men størrelsesordenen, og dermed konklusjonen, er den samme.
@5.1 Fordelingen fra balanseligningene
Finn den invariante fordelingen til
$$P=\begin{pmatrix}0{,}2&0{,}5&0{,}3\\0{,}4&0{,}6&0\\0&0{,}5&0{,}5\end{pmatrix}.$$
--
**Skriv ut kolonnene.** Ligning $j$ i $\pi P=\pi$ bruker *kolonne* $j$:
$$\pi_1=0{,}2\pi_1+0{,}4\pi_2,\quad\pi_2=0{,}5\pi_1+0{,}6\pi_2+0{,}5\pi_3,\quad\pi_3=0{,}3\pi_1+0{,}5\pi_3.$$

**Velg de to enkleste.** Den tredje gir $0{,}5\pi_3=0{,}3\pi_1$, så $\pi_3=0{,}6\pi_1$. Den første gir $0{,}8\pi_1=0{,}4\pi_2$, så $\pi_2=2\pi_1$.

**Normer.** $\pi_1(1+2+0{,}6)=1$ gir $\pi_1=\frac1{3{,}6}=\frac5{18}$. Da er
$$\pi=\left(\frac5{18},\frac{10}{18},\frac3{18}\right)=(0{,}278;0{,}556;0{,}167).$$

**Kontroll med ligningen vi ikke brukte.** $0{,}5\cdot5+0{,}6\cdot10+0{,}5\cdot3=2{,}5+6+1{,}5=10$ ✓.
@5.1 Hvor ofte blir du våt?
Paraplykjeden har tilstander 0, 1 og 2 (antall paraplyer der du er) og
$$P=\begin{pmatrix}0&0&1\\0&0{,}7&0{,}3\\0{,}7&0{,}3&0\end{pmatrix}.$$
Det regner på 30 % av turene. Hvor stor andel av turene blir du våt i det lange løp?
--
**Balanse.** Kolonne 0: $\pi_0=0{,}7\pi_2$. Kolonne 1: $\pi_1=0{,}7\pi_1+0{,}3\pi_2$, så $\pi_1=\pi_2$.

**Normer.** $\pi_2(0{,}7+1+1)=1$, så $\pi_2=\frac1{2{,}7}=\frac{10}{27}$. Dermed er $\pi=\left(\frac7{27},\frac{10}{27},\frac{10}{27}\right)$.

**Våt.** Du blir våt når du ikke har paraply og det regner. Regnet på en tur er uavhengig av tilstanden før turen:
$$\pi_0\cdot0{,}3=\frac7{27}\cdot0{,}3=0{,}0778.$$

**Tolkning.** Omtrent hver 13. tur. Uten paraplyer ville det vært hver tredje, omtrent.
@5.2 Snitt mellom naboer
En kjede på $\{0,1,2,3\}$ går opp med $p_{01}=0{,}6$, $p_{12}=0{,}4$, $p_{23}=0{,}2$ og ned med $p_{10}=0{,}3$, $p_{21}=0{,}4$, $p_{32}=0{,}6$. Ellers står den stille. Finn $\pi$.
--
**Hvorfor snitt?** Kjeden kan bare gå til naboer. Hver gang den krysser grensen mellom $k$ og $k+1$ oppover, må den krysse nedover før neste gang. I likevekt er strømmene like.

**Snitt 0|1.** $0{,}6\pi_0=0{,}3\pi_1$, så $\pi_1=2\pi_0$.

**Snitt 1|2.** $0{,}4\pi_1=0{,}4\pi_2$, så $\pi_2=\pi_1=2\pi_0$.

**Snitt 2|3.** $0{,}2\pi_2=0{,}6\pi_3$, så $\pi_3=\frac13\pi_2=\frac23\pi_0$.

**Normer.** $\pi_0\left(1+2+2+\frac23\right)=\frac{17}3\pi_0=1$, så $\pi_0=\frac3{17}$ og
$$\pi=\frac1{17}(3,6,6,2).$$

**Spart arbeid.** Du trengte ingen sløyfer $p_{ii}$ og løste én ligning om gangen.
@5.2 Delelig med sju
Du kaster en terning om og om igjen. $S_n$ er summen etter $n$ kast. Hva går sannsynligheten for at $S_n$ er delelig med 7 mot?
--
**Lag en endelig kjede.** Det er bare resten som betyr noe: $X_n=S_n\bmod7$ på $\{0,1,\dots,6\}$. Fra $i$ går kjeden til $i+1,\dots,i+6$ (modulo 7) med $\frac16$ hver.

**Rader og kolonner.** Hver rad har seks tall lik $\frac16$. Hver kolonne har det også: Til $j$ kan du komme fra alle rester unntatt $j$ selv. Matrisen er dobbeltstokastisk.

**Invariant fordeling.** Prøv $\pi_i=\frac17$ for alle $i$: $\sum_i\frac17p_{ij}=\frac17\cdot1=\frac17$ ✓.

**Konvergerer det?** Kjeden er irredusibel, for alle ulike rester nås på ett steg. Den er aperiodisk, for den kan komme tilbake på 2 steg ($1+6=7$) og på 3 steg ($1+1+5=7$). Derfor går $\mathbb P(X_n=0)\to\frac17$.

**Svar.** $\frac17=0{,}143$.
@5.3 Besøk mellom to besøk
Kjeden
$$P=\begin{pmatrix}0{,}2&0{,}5&0{,}3\\0{,}4&0{,}6&0\\0&0{,}5&0{,}5\end{pmatrix}$$
har $\pi=\frac1{18}(5,10,3)$. Finn forventet returtid til 1 og forventet antall besøk i 2 og 3 mellom to besøk i 1. Kontroller med førstestegsanalyse.
--
**Fra $\pi$.** $m_1=\frac1{\pi_1}=\frac{18}5=3{,}6$. Mellom to besøk i 1 er antall besøk i $j$ i snitt $\frac{\pi_j}{\pi_1}$: 2 for tilstand 2 og 0,6 for tilstand 3.

**Hvorfor stemmer summen?** Starten i 1 teller som ett steg. $1+2+0{,}6=3{,}6=m_1$ ✓.

**Førstestegsanalyse.** La $k_i$ være forventet tid til 1. Fra 2 er $k_2=1+0{,}6k_2$, så $k_2=2{,}5$. Fra 3 er $k_3=1+0{,}5k_2+0{,}5k_3$, så $k_3=\frac{2{,}25}{0{,}5}=4{,}5$.

**Returtiden.**
$$m_1=1+0{,}2\cdot0+0{,}5\cdot2{,}5+0{,}3\cdot4{,}5=1+1{,}25+1{,}35=3{,}6.\ ✓$$
@5.3 Når finnes likevekten?
En kjede på $\{0,1,2,\dots\}$ går opp med sannsynlighet $p$ og ned med $1-p$. I 0 blir den stående i stedet for å gå ned. Når finnes en invariant fordeling? Ta $p=0{,}3$ og finn $\pi_0$, returtiden til 0 og sannsynligheten for å være i 3 eller høyere.
--
**Snittbalanse.** Mellom $k$ og $k+1$: $\pi_kp=\pi_{k+1}(1-p)$. Med $r=\frac p{1-p}$ er $\pi_k=\pi_0r^k$.

**Kan den normeres?** $\sum_kr^k$ er endelig bare når $r<1$, altså $p<\frac12$. Da er $\pi_0=1-r$ og kjeden positivt rekurrent. For $p=\frac12$ er den nullrekurrent, og for $p>\frac12$ transient.

**Tall.** $p=0{,}3$ gir $r=\frac37$. Da er $\pi_0=\frac47=0{,}571$, og returtiden er $\frac74=1{,}75$ steg.

**Halen.**
$$\sum_{k\ge3}\pi_k=(1-r)\,\frac{r^3}{1-r}=r^3=\left(\frac37\right)^3=0{,}0787.$$
@5.4 To lukkede klasser
En kjede på $\{1,2,3,4\}$ har radene $(0{,}5;0{,}5;0;0)$, $(0{,}25;0{,}75;0;0)$, $(0;0;1;0)$ og $(0{,}3;0;0{,}3;0{,}4)$. Finn alle invariante fordelinger, og grensen til $\mathbb P(X_n=j)$ når kjeden starter i 4.
--
**Klasser.** $\{1,2\}$ og $\{3\}$ er lukkede. $\{4\}$ er transient, så $\pi_4=0$ i enhver invariant fordeling.

**Én fordeling per lukket klasse.** I $\{1,2\}$: $0{,}5\pi_1=0{,}25\pi_2$ gir $\left(\frac13,\frac23\right)$. I $\{3\}$: 1.

**Alle.** For hver $w\in[0,1]$ er
$$\pi=\left(\frac w3,\frac{2w}3,1-w,0\right)$$
invariant, og det finnes ingen andre. Uendelig mange, altså.

**Start i 4.** Kjeden går til $\{1,2\}$ eller 3 med samme sannsynlighet, 0,3. Den havner derfor i hver med $\frac12$. Begge klassene er aperiodiske, så grensen er
$$\frac12\left(\frac13,\frac23,0,0\right)+\frac12(0,0,1,0)=\left(\frac16,\frac13,\frac12,0\right).$$

**Merk.** Starten avgjør hvilken $w$ du får. Det skjer aldri når kjeden er irredusibel.
@5.4 Reduserbar, men likevel entydig
Fra 1 går kjeden til 1 og 2 med 0,5 hver. Fra 2 går den alltid til 3. Fra 3 går den til 2 med 0,4 og blir med 0,6. Finn alle invariante fordelinger.
--
**Klasser.** Ingen går tilbake til 1, så $\{1\}$ er transient. $\{2,3\}$ er lukket. Det er *én* lukket klasse, så den invariante fordelingen er entydig, selv om kjeden ikke er irredusibel.

**Tilstand 1.** Kolonne 1: $\pi_1=0{,}5\pi_1$ gir $\pi_1=0$.

**Tilstand 2 og 3.** Kolonne 2: $\pi_2=0{,}5\pi_1+0{,}4\pi_3=0{,}4\pi_3$. Normering: $1{,}4\pi_3=1$, så
$$\pi=\left(0,\frac27,\frac57\right).$$

**Regel.** Antall lukkede klasser avgjør: Én gir entydighet, to eller flere gir uendelig mange. (I en endelig kjede finnes det alltid minst én.)
@6.1 Hvor mange steg trengs?
En kjede på $\{1,2\}$ har $p_{12}=0{,}1$ og $p_{21}=0{,}4$ og starter i 1. Finn $p_{11}^{(n)}$ og minste $n$ der den er mindre enn 0,001 fra grensen.
--
**Likevekt.** $\pi_1=\frac{0{,}4}{0{,}5}=0{,}8$.

**Den andre egenverdien.** $1-0{,}1-0{,}4=0{,}5$.

**Formelen.** Starten i 1 gir $p_{11}^{(0)}=1$, så
$$p_{11}^{(n)}=0{,}8+0{,}2\cdot0{,}5^n.$$

**Avstanden.** Vi vil ha $0{,}2\cdot0{,}5^n<0{,}001$, altså $0{,}5^n<0{,}005$. Ta logaritmen. Husk å snu ulikheten når du deler på $\ln0{,}5<0$:
$$n>\frac{\ln0{,}005}{\ln0{,}5}=7{,}64.$$

**Svar.** $n=8$. Kontroll: $0{,}2\cdot0{,}5^8=0{,}00078$ ✓ og $0{,}2\cdot0{,}5^7=0{,}00156$ er for stort.
@6.1 Grensen for to steg på rad
Kjeden med
$$P=\begin{pmatrix}0{,}2&0{,}5&0{,}3\\0{,}4&0{,}6&0\\0&0{,}5&0{,}5\end{pmatrix}$$
har $\pi=\frac1{18}(5,10,3)$. Hva går $\mathbb P(X_n=1,X_{n+1}=3)$ mot, uansett start?
--
**Sjekk betingelsene.** $1\to3\to2\to1$ går innom alle, så kjeden er irredusibel. $p_{11}=0{,}2>0$, så den er aperiodisk. Den er endelig, så $\pi$ finnes. Konvergensteoremet gjelder.

**Del opp.** Med Markovegenskapen er
$$\mathbb P(X_n=1,X_{n+1}=3)=\mathbb P(X_n=1)\,p_{13}\to\pi_1p_{13}.$$

**Tall.** $\frac5{18}\cdot0{,}3=0{,}0833=\frac1{12}$.

**Vanlig feil.** Å svare $\pi_1\pi_3$. Det ville vært riktig hvis $X_n$ og $X_{n+1}$ var uavhengige, men det er de ikke, selv i likevekt.
@6.2 En fullgod besvarelse
Fra 1 går kjeden alltid til 2. Fra 2 går den til 1 og 3 med $\frac12$ hver. Fra 3 går den alltid til 1. Vis at $p_{ij}^{(n)}$ konvergerer, og finn grensen.
--
**Irredusibel.** $1\to2\to3\to1$ har positive sannsynligheter og går innom alle tilstandene.

**Aperiodisk.** Ingen tilstand har sløyfe, så vi må se på returtider. Fra 1 kan kjeden komme tilbake på 2 steg ($1\to2\to1$) og på 3 steg ($1\to2\to3\to1$). Største felles divisor av 2 og 3 er 1. Siden kjeden er irredusibel, har alle tilstander samme periode, altså 1.

**Invariant fordeling.** Kolonne 2: $\pi_2=\pi_1$. Kolonne 3: $\pi_3=\frac12\pi_2$. Normering: $\pi_1\left(1+1+\frac12\right)=1$, så $\pi=\left(\frac25,\frac25,\frac15\right)$.

**Konklusjon, slik du kan skrive den.** «Kjeden er irredusibel og aperiodisk og har en invariant fordeling $\pi$. Etter konvergensteoremet går $p_{ij}^{(n)}\to\pi_j$ for alle $i$ og $j$. Altså går $p_{i1}^{(n)}\to\frac25$, $p_{i2}^{(n)}\to\frac25$ og $p_{i3}^{(n)}\to\frac15$.»

**Kontroll av $\pi$.** Kolonne 1: $\frac12\cdot\frac25+\frac15=\frac25$ ✓.
@6.2 Periode 3: hva kan du likevel si?
Fra 1 går kjeden til 2 eller 3 med $\frac12$ hver. Fra 2 og 3 går den alltid til 4, og fra 4 alltid til 1. Konvergerer $p_{12}^{(n)}$? Hva kan du si i stedet?
--
**Perioden.** Hver rundtur er $1\to\{2,3\}\to4\to1$, altså 3 steg. Perioden er 3.

**Regn ut.** Fra 1 er kjeden i 2 med sannsynlighet $\frac12$ ved $n=1,4,7,\dots$ og med sannsynlighet 0 ellers:
$$0,\ \tfrac12,\ 0,\ 0,\ \tfrac12,\ 0,\ \dots$$
Følgen konvergerer ikke.

**Invariant fordeling finnes likevel.** Snittet av strømmen rundt ringen gir $\pi_1=\pi_4=\pi_2+\pi_3$ og $\pi_2=\pi_3$. Da er $\pi=\left(\frac13,\frac16,\frac16,\frac13\right)$.

**Tre ting som er sanne.** Andelen tid i 2 går mot $\frac16$ (ergodeteoremet). Snittet over tre steg på rad er $\frac13\left(0+\frac12+0\right)=\frac16$. Og langs hver tredje $n$ konvergerer sannsynligheten, for eksempel $p_{12}^{(3n+1)}\to3\pi_2=\frac12$.
@6.3 Grensen med to lukkede klasser
1 og 2 er transiente: Fra 1 går kjeden til 1, 2, 3 og 5 med 0,2, 0,3, 0,3 og 0,2. Fra 2 går den til 1 og 5 med 0,5 hver. I klassen $\{3,4\}$ er $p_{33}=p_{34}=0{,}5$ og $p_{43}=1$. 5 er absorberende. Finn grensen til $p_{1j}^{(n)}$.
--
**Oppskriften.** Grensen er (sannsynligheten for å havne i klassen) × (likevekten inne i klassen). Den gjelder når klassen er aperiodisk.

**Steg 1: hvor havner kjeden?** La $h_i$ være sannsynligheten for å ende i $\{3,4\}$:
$$h_1=0{,}2h_1+0{,}3h_2+0{,}3,\qquad h_2=0{,}5h_1.$$
Sett inn: $h_1(1-0{,}2-0{,}15)=0{,}3$, så $h_1=\frac{0{,}3}{0{,}65}=\frac6{13}$.

**Steg 2: likevekt i $\{3,4\}$.** $0{,}5\pi_3=\pi_4$ gir $\left(\frac23,\frac13\right)$. Klassen har en sløyfe i 3, så den er aperiodisk.

**Steg 3: gang sammen.**
$$p_{13}^{(n)}\to\frac6{13}\cdot\frac23=\frac4{13},\quad p_{14}^{(n)}\to\frac2{13},\quad p_{15}^{(n)}\to\frac7{13}.$$
Grensene for 1 og 2 er 0.

**Kontroll.** $\frac{4+2+7}{13}=1$ ✓.
@6.3 Når den lukkede klassen er periodisk
Fra 1 går kjeden til 1, 2 og 3 med 0,25, 0,5 og 0,25. Deretter veksler den mellom 2 og 3 for alltid. Hva skjer med $p_{12}^{(n)}$ når $n$ vokser?
--
**Se på når kjeden kommer inn.** Den går ut av 1 i steg $k$ med sannsynlighet $0{,}25^{k-1}\cdot0{,}75$. Etterpå er alt bestemt av om $k$ er partall eller oddetall.

**Inn i 2 ved oddetall $k$:** $0{,}5\,(1+0{,}25^2+0{,}25^4+\dots)=\dfrac{0{,}5}{1-0{,}0625}=0{,}533$.

**Inn i 2 ved partall $k$:** en firedel av det, $0{,}133$. For tilstand 3 er alt halvparten: 0,267 ved oddetall og 0,067 ved partall.

**Partall $n$.** Kjeden er i 2 hvis den kom inn i 2 ved partall, eller i 3 ved oddetall: $0{,}133+0{,}267=0{,}4$.

**Oddetall $n$.** Inn i 2 ved oddetall, eller i 3 ved partall: $0{,}533+0{,}067=0{,}6$.

**Svar.** $p_{12}^{(n)}$ konvergerer ikke, men nærmer seg en veksling mellom 0,4 og 0,6. Snittet er 0,5, som er andelen tid i 2.
@6.4 Taxi mellom to soner
En taxi er i sone 1 eller 2. Fra sone 1 går neste tur til sone 1 med 0,6 og til sone 2 med 0,4. Fra sone 2 går den til sone 1 med 0,7 og til sone 2 med 0,3. En tur innen samme sone gir 100 kr, og en tur mellom sonene gir 160 kr. Hva er inntekten per tur i det lange løp?
--
**Belønningen hører til overgangen.** Regn derfor først ut forventet inntekt *gitt* sonen du starter i:
$$f(1)=0{,}6\cdot100+0{,}4\cdot160=124,\qquad f(2)=0{,}7\cdot160+0{,}3\cdot100=142.$$

**Likevekt.** $0{,}4\pi_1=0{,}7\pi_2$ gir $\pi=\left(\frac7{11},\frac4{11}\right)$.

**Ergodeteoremet.** Kjeden er irredusibel og positivt rekurrent, så snittet per tur går mot
$$\pi_1f(1)+\pi_2f(2)=\frac{7\cdot124+4\cdot142}{11}=\frac{1436}{11}=130{,}5\text{ kr}.$$

**Kontroll.** Andelen turer mellom sonene er $2\cdot\frac7{11}\cdot0{,}4=0{,}509$. Da er snittet $100+60\cdot0{,}509=130{,}5$ ✓.
@6.4 Regnperioder
Etter en soldag kommer regn med sannsynlighet 0,2. Etter en regndag kommer regn med 0,6. Finn andelen regndager, snittlengden på en regnperiode og forventet antall nye regnperioder på 30 dager i det lange løp.
--
**Andel regndager.** Balanse mellom sol og regn: $0{,}2\pi_s=0{,}4\pi_r$, så $\pi_s=\frac23$ og $\pi_r=\frac13$.

**Lengden på en regnperiode.** Den slutter hver dag med sannsynlighet 0,4, så lengden er geometrisk med snitt $\frac1{0{,}4}=2{,}5$ dager.

**Nye regnperioder.** En ny begynner når sol følges av regn. Andelen slike overganger er
$$\pi_sp_{sr}=\frac23\cdot0{,}2=0{,}133.$$
På 30 dager blir det $30\cdot0{,}133=4$.

**Kontroll.** 4 perioder med 2,5 dager hver gir 10 regndager av 30, altså $\frac13$ ✓.
@7.1 Regn ut den reverserte kjeden
Finn overgangsmatrisen til kjeden spilt baklengs i likevekt når
$$P=\begin{pmatrix}0{,}2&0{,}5&0{,}3\\0{,}4&0{,}6&0\\0&0{,}5&0{,}5\end{pmatrix},\qquad\pi=\frac1{18}(5,10,3).$$
Er kjeden reversibel?
--
**Formelen.** $\hat p_{ij}=\dfrac{\pi_jp_{ji}}{\pi_i}$. Faktoren $\frac1{18}$ forkortes, så bruk vektene 5, 10 og 3.

**Rad 1.** $\hat p_{11}=0{,}2$, $\hat p_{12}=\frac{10\cdot0{,}4}5=0{,}8$, $\hat p_{13}=\frac{3\cdot0}5=0$.

**Rad 2.** $\hat p_{21}=\frac{5\cdot0{,}5}{10}=0{,}25$, $\hat p_{22}=0{,}6$, $\hat p_{23}=\frac{3\cdot0{,}5}{10}=0{,}15$.

**Rad 3.** $\hat p_{31}=\frac{5\cdot0{,}3}3=0{,}5$, $\hat p_{32}=0$, $\hat p_{33}=0{,}5$.
$$\hat P=\begin{pmatrix}0{,}2&0{,}8&0\\0{,}25&0{,}6&0{,}15\\0{,}5&0&0{,}5\end{pmatrix}$$

**Kontroll.** Alle radene summerer til 1 ✓. Det gjør de bare når $\pi$ er riktig.

**Reversibel?** Nei, for $\hat P\neq P$. Du kan se det med en gang: $p_{13}>0$, men $p_{31}=0$. En film av kjeden avslører retningen når den hopper mellom 1 og 3.
@7.1 Kolmogorovs kriterium
Er kjeden med
$$P=\begin{pmatrix}0{,}4&0{,}2&0{,}4\\0{,}1&0{,}6&0{,}3\\0{,}2&0{,}3&0{,}5\end{pmatrix}$$
reversibel i likevekt? Finn $\pi$ på den enkleste måten.
--
**Rundt ringen begge veier.** Med tre tilstander er det bare én ring å sjekke:
$$p_{12}p_{23}p_{31}=0{,}2\cdot0{,}3\cdot0{,}2=0{,}012,\qquad p_{13}p_{32}p_{21}=0{,}4\cdot0{,}3\cdot0{,}1=0{,}012.$$
De er like, så kjeden er reversibel.

**Nå kan du bruke detaljert balanse.** Det er mye enklere enn $\pi P=\pi$:
$$0{,}2\pi_1=0{,}1\pi_2\Rightarrow\pi_2=2\pi_1,\qquad0{,}4\pi_1=0{,}2\pi_3\Rightarrow\pi_3=2\pi_1.$$

**Normer.** $\pi=\left(\frac15,\frac25,\frac25\right)$.

**Kontroll med paret vi ikke brukte.** $\pi_2p_{23}=0{,}4\cdot0{,}3=0{,}12$ og $\pi_3p_{32}=0{,}4\cdot0{,}3=0{,}12$ ✓.
@7.2 Vektet graf med fire noder
En graf har kantvektene $w_{AB}=2$, $w_{BC}=3$, $w_{CD}=1$ og $w_{AD}=4$. Gangen velger kant med sannsynlighet proporsjonal med vekten. Finn $\pi$, $\mathbb P(A\to D)$ og forventet returtid til C.
--
**Summer vektene i hver node.** $w_A=2+4=6$, $w_B=2+3=5$, $w_C=3+1=4$, $w_D=1+4=5$.

**Total.** $6+5+4+5=20$. Kontroll: Hver kant telles to ganger, $2(2+3+1+4)=20$ ✓.

**Invariant fordeling.** $\pi_i=\frac{w_i}{20}$ gir $\pi=(0{,}30;0{,}25;0{,}20;0{,}25)$.

**Hvorfor?** $\pi_ip_{ij}=\frac{w_i}{20}\cdot\frac{w_{ij}}{w_i}=\frac{w_{ij}}{20}$. Det er likt begge veier, så detaljert balanse holder.

**Overgangen.** $\mathbb P(A\to D)=\frac46=0{,}667$.

**Returtid til C.** $\frac1{0{,}20}=5$ steg.
@7.2 Ehrenfests urner
Fire kuler er fordelt på to urner. I hvert steg velges en tilfeldig kule og flyttes til den andre urnen. $X_n$ er antallet i urne 1. Finn den invariante fordelingen, og forventet tid mellom to ganger urne 1 er tom.
--
**Overganger.** Fra $k$ velges en kule fra urne 1 med sannsynlighet $\frac k4$, og da går $X$ ned. Ellers går den opp med $\frac{4-k}4$.

**Detaljert balanse.** $\pi_k\,\frac{4-k}4=\pi_{k+1}\,\frac{k+1}4$, så
$$\pi_{k+1}=\pi_k\,\frac{4-k}{k+1}.$$

**Vekter.** Fra $\pi_0$: $1,\ 4,\ 4\cdot\frac32=6,\ 6\cdot\frac23=4,\ 4\cdot\frac14=1$. Summen er 16. Dette er binomialkoeffisientene, altså $\pi=\text{Binomisk}\left(4,\frac12\right)$.

**Tolkning.** I likevekt ligger hver kule i hver urne med sannsynlighet $\frac12$, uavhengig av de andre.

**Returtid til 0.** $\frac1{\pi_0}=16$ steg. Med 100 kuler ville det vært $2^{100}$ steg. Det er derfor luften i et rom aldri samler seg på den ene siden.
@7.3 Hele Metropolis-matrisen
Målet er $\pi\propto(1,2,4,1)$ på $\{1,2,3,4\}$. Forslaget er en nabo til hver side med $\frac12$. Forslag utenfor mengden avvises. Sett opp overgangsmatrisen, og kontroller den mellom 3 og 4.
--
**Regelen.** For naboer er forslaget symmetrisk, så $p_{ij}=\frac12\min\left(1,\frac{\pi_j}{\pi_i}\right)$. Resten av raden legges på diagonalen.

**Oppover i $\pi$ godtas alltid.** $p_{12}=\frac12$, $p_{23}=\frac12$ og $p_{43}=\frac12$.

**Nedover godtas av og til.** $p_{21}=\frac12\cdot\frac12=\frac14$, $p_{32}=\frac12\cdot\frac24=\frac14$ og $p_{34}=\frac12\cdot\frac14=\frac18$.

**Diagonalen.** $p_{11}=\frac12$, $p_{22}=\frac14$, $p_{33}=1-\frac14-\frac18=\frac58$ og $p_{44}=\frac12$.
$$P=\begin{pmatrix}\frac12&\frac12&0&0\\\frac14&\frac14&\frac12&0\\0&\frac14&\frac58&\frac18\\0&0&\frac12&\frac12\end{pmatrix}$$

**Kontroll.** Vekt ganger overgang: $4\cdot\frac18=\frac12$ og $1\cdot\frac12=\frac12$ ✓.

**Merk.** Du trengte aldri summen $1+2+4+1=8$.
@7.3 Fem steg for hånd
Bruk samme mål, $\pi\propto(1,2,4,1)$, og start i 1. Forslagene blir 2, 1, 3, 4 og 3, og de uniforme tallene er 0,9, 0,7, 0,4, 0,1 og 0,8. Finn banen og anslå forventningen til $\pi$.
--
**Regelen.** Godta forslaget $j$ når $u\le\min\left(1,\frac{\pi_j}{\pi_i}\right)$. Ellers blir du stående, og verdien telles en gang til.

| Steg | Fra | Forslag | Forhold | $u$ | Ny verdi |
| 1 | 1 | 2 | 2 | 0,9 | 2 |
| 2 | 2 | 1 | 0,5 | 0,7 | 2 (avvist) |
| 3 | 2 | 3 | 2 | 0,4 | 3 |
| 4 | 3 | 4 | 0,25 | 0,1 | 4 |
| 5 | 4 | 3 | 4 | 0,8 | 3 |

**Anslaget** er snittet av de fem verdiene, også den som ble gjentatt:
$$\frac{2+2+3+4+3}5=2{,}8.$$

**Fasit.** $\frac{1\cdot1+2\cdot2+3\cdot4+4\cdot1}8=\frac{21}8=2{,}625$.

**Vanlig feil.** Å hoppe over steg 2 fordi forslaget ble avvist. Da ville tilstander med høy $\pi$ blitt telt for sjelden.
@8.1 Kritisk vekst
Hvert individ får 0, 1 eller 2 barn med sannsynlighet 0,3, 0,4 og 0,3. Det starter med ett individ. Finn $\mathbb E[X_5]$ og $\operatorname{Var}(X_5)$.
--
**Momentene for ett individ.** $\mu=0{,}4+2\cdot0{,}3=1$. $\mathbb E[X^2]=0{,}4+4\cdot0{,}3=1{,}6$, så $\sigma^2=1{,}6-1=0{,}6$.

**Forventningen.** $\mathbb E[X_5]=\mu^5=1$.

**Variansen, ett steg.** Total varians, betinget på generasjonen før:
$$\operatorname{Var}(X_{n+1})=\sigma^2\,\mathbb E[X_n]+\mu^2\operatorname{Var}(X_n)=0{,}6+\operatorname{Var}(X_n).$$

**Fem steg.** Start med $\operatorname{Var}(X_0)=0$, og legg til 0,6 fem ganger: $\operatorname{Var}(X_5)=3$.

**Tolkning.** Snittet står stille mens spredningen vokser. Det er mulig fordi de fleste slektene dør ut, mens noen få blir store.
@8.1 Tre stamfedre
Hvert individ får Poisson(1,2) barn. Det starter med 3 individer. Finn forventning og varians for antallet i generasjon 4.
--
**Del i slekter.** De tre slektene er uavhengige og like. Regn på én, og gang med 3.

**Forventning for én slekt.** $1{,}2^4=2{,}0736$. For tre: $6{,}22$.

**Varians for én slekt.** For Poisson er $\sigma^2=\mu=1{,}2$. Bruk $V_{n+1}=1{,}2\cdot1{,}2^n+1{,}44V_n$ med $V_0=0$:

$V_1=1{,}2$

$V_2=1{,}44+1{,}44\cdot1{,}2=3{,}168$

$V_3=1{,}728+1{,}44\cdot3{,}168=6{,}290$

$V_4=2{,}0736+1{,}44\cdot6{,}290=11{,}131$

**Kontroll med formelen.** $\sigma^2\mu^{n-1}\dfrac{\mu^n-1}{\mu-1}=1{,}2\cdot1{,}728\cdot\dfrac{1{,}0736}{0{,}2}=11{,}131$ ✓.

**For tre slekter.** Uavhengighet gir $3\cdot11{,}131=33{,}4$. Standardavviket er 5,8, nesten like stort som forventningen.
@8.2 Når dør slekten ut?
$p_0=0{,}4$ og $p_2=0{,}6$. Finn sannsynligheten for at slekten er utdødd senest i generasjon 3, og for at den dør ut akkurat i generasjon 3.
--
**Genererende funksjon.** $G(s)=0{,}4+0{,}6s^2$.

**Iterer fra 0.** $\mathbb P(X_n=0)=G_n(0)$, og $G_{n+1}(0)=G(G_n(0))$:

$G_1(0)=0{,}4$

$G_2(0)=0{,}4+0{,}6\cdot0{,}4^2=0{,}496$

$G_3(0)=0{,}4+0{,}6\cdot0{,}496^2=0{,}5476$

**Senest i generasjon 3:** 0,548.

**Akkurat i generasjon 3:** Trekk fra dem som allerede var utdødd: $0{,}5476-0{,}496=0{,}0516$.

**Hvor ender det?** Tallene nærmer seg $q=\frac{0{,}4}{0{,}6}=0{,}667$. Hvis slekten overlever de første generasjonene, er det altså gode sjanser videre.
@8.2 Et tilfelle der alt kan regnes ut
Hvert individ får ett barn med sannsynlighet 0,5 og ellers ingen. Finn den genererende funksjonen for $X_n$, og fordelingen til generasjonen der slekten dør ut.
--
**Start.** $G(s)=0{,}5+0{,}5s$.

**Generasjon 2.** $G_2(s)=0{,}5+0{,}5(0{,}5+0{,}5s)=0{,}75+0{,}25s$.

**Mønsteret.** Hver gang halveres koeffisienten foran $s$:
$$G_n(s)=1-\left(\tfrac12\right)^n+\left(\tfrac12\right)^ns.$$
Bevis ved induksjon: $0{,}5+0{,}5\,G_n(s)=1-\left(\frac12\right)^{n+1}+\left(\frac12\right)^{n+1}s$ ✓.

**Les av.** $X_n$ er 1 med sannsynlighet $\left(\frac12\right)^n$ og ellers 0.

**Utdøing.** La $T$ være første generasjon uten individer. $\mathbb P(T>n)=\mathbb P(X_n=1)=\left(\frac12\right)^n$, så $T$ er geometrisk med $p=\frac12$ og forventning 2.
@8.3 En tredjegradsligning
$p_0=\frac14$, $p_1=\frac14$ og $p_3=\frac12$. Finn utdøingssannsynligheten.
--
**Er utdøing sikker?** $\mu=\frac14+3\cdot\frac12=\frac74>1$. Nei, så $q<1$.

**Ligningen.** $s=\frac14+\frac14s+\frac12s^3$. Gang med 4 og samle: $2s^3-3s+1=0$.

**Bruk at $s=1$ er en rot.** $2-3+1=0$ ✓. Polynomdivisjon med $(s-1)$ gir
$$2s^3-3s+1=(s-1)(2s^2+2s-1).$$

**Løs andregradsligningen.**
$$s=\frac{-2\pm\sqrt{4+8}}4=\frac{-1\pm\sqrt3}2.$$

**Velg rot.** $q$ er den minste løsningen i $[0,1]$: $q=\frac{\sqrt3-1}2=0{,}366$. Den andre er negativ.

**Rimelig?** $q$ må være minst $p_0=0{,}25$, siden slekten kan dø ut med en gang. Det stemmer.
@8.3 Tilfeldig antall ved start
Hvert individ får 0 barn med $\frac13$ og 2 barn med $\frac23$. Antall individer ved start er Poisson(2). Hva er sannsynligheten for at alt dør ut?
--
**Én slekt.** $s=\frac13+\frac23s^2$, altså $2s^2-3s+1=0=(s-1)(2s-1)$. Den minste roten er $q=\frac12$.

**Med $k$ stamfedre** må alle slektene dø ut, og de er uavhengige: $q^k$.

**Betinge på antallet.** La $X_0\sim\text{Poisson}(2)$:
$$\mathbb P(\text{utdøing})=\mathbb E\left[q^{X_0}\right]=G_{X_0}(q)=e^{2(q-1)}=e^{-1}=0{,}368.$$

**Merk.** I dette er også sannsynligheten for at det ikke er noen ved start, $e^{-2}=0{,}135$, med.

**Generelt.** Du setter $q$ inn i den genererende funksjonen til startantallet. Med nøyaktig $k$ stamfedre er den $s^k$, og du får $q^k$ igjen.
@9.1 Fra regel til likevekt
Lageret har plass til 3 og fylles til 3 når perioden slutter med høyst 1. Etterspørselen er 0, 1, 2 eller 3 med sannsynlighet 0,2, 0,4, 0,3 og 0,1. Finn likevekten, og hvor ofte lageret fylles.
--
**Beholdning ved periodestart.** Etter 0, 1 og 3 starter perioden med 3. Bare etter 2 starter den med 2. Radene for 0, 1 og 3 er derfor like.

**Fra 3 ved start:** Slutter på 3, 2, 1 og 0 med 0,2, 0,4, 0,3 og 0,1.

**Fra 2 ved start:** Slutter på 2 med 0,2, på 1 med 0,4 og på 0 med $0{,}3+0{,}1=0{,}4$.

**Finn $\pi_2$ først.** Alle andre tilstander oppfører seg likt, med samlet sannsynlighet $1-\pi_2$:
$$\pi_2=0{,}4(1-\pi_2)+0{,}2\pi_2\quad\Rightarrow\quad\pi_2=\frac{0{,}4}{1{,}2}=\frac13.$$

**Resten.** $\pi_3=0{,}2\cdot\frac23=0{,}133$. $\pi_1=0{,}3\cdot\frac23+0{,}4\cdot\frac13=0{,}333$. $\pi_0=0{,}1\cdot\frac23+0{,}4\cdot\frac13=0{,}200$. Summen er 1 ✓.

**Påfyll** skjer når perioden slutter med 0 eller 1: $0{,}200+0{,}333=0{,}533$. Altså omtrent annenhver periode.
@9.1 Kontroll med sykluser
Lageret har plass til 2 og fylles bare når det er tomt. Etterspørselen er 0 eller 1 med sannsynlighet $\frac12$ hver. Finn andelen perioder med påfyll på to måter.
--
**Måte 1: likevekt.** Fra 0 og 2 starter perioden med 2 og slutter på 2 eller 1 med $\frac12$ hver. Fra 1 slutter den på 1 eller 0 med $\frac12$ hver.

Kolonne 1: $\pi_1=\frac12(\pi_0+\pi_2)+\frac12\pi_1=\frac12(1-\pi_1)+\frac12\pi_1=\frac12$.

Kolonne 0: $\pi_0=\frac12\pi_1=\frac14$. Da er $\pi_2=\frac14$.

Påfyll skjer etter tilstand 0, altså i $\frac14$ av periodene.

**Måte 2: sykluser.** En syklus går fra ett påfyll til det neste. I den må det selges 2 enheter. Hver enhet tar i snitt $\frac1{1/2}=2$ perioder. Syklusen varer derfor 4 perioder, og andelen er $\frac14$ ✓.

**Når virker måte 2?** Når du lett kan finne lengden på en syklus. Den er en god kontroll på eksamen.
@9.2 Hvilken terskel er best?
Lageret har plass til 3, og etterspørselen er 0, 1, 2 eller 3 med 0,2, 0,4, 0,3 og 0,1. Påfyll koster 100, og hvert tapt salg koster 150. Sammenlign terskel $m=1$ (der $\pi_2=\frac13$ og andelen påfyll er 0,533) med $m=0$.
--
**Kostnaden for $m=1$.** Perioden starter med 3 eller 2. Starter den med 3, tapes ingenting. Starter den med 2, tapes 1 når etterspørselen er 3: 0,1 i snitt. Tapet per periode er $\frac13\cdot0{,}1=0{,}0333$. Kostnad:
$$100\cdot0{,}5333+150\cdot0{,}0333=53{,}33+5{,}00=58{,}33.$$

**Likevekt for $m=0$.** La $a=\pi_0+\pi_3$ være andelen perioder som starter fullt.

$\pi_2=0{,}4a+0{,}2\pi_2$ gir $\pi_2=0{,}5a$.

$\pi_1=0{,}3a+0{,}4\pi_2+0{,}2\pi_1$ gir $\pi_1=\frac{0{,}5a}{0{,}8}=0{,}625a$.

Normering: $a(1+0{,}5+0{,}625)=1$, så $a=\frac8{17}=0{,}4706$. Siden $\pi_3=0{,}2a$, er $\pi_0=0{,}8a=0{,}3765$.

**Tap for $m=0$.** Fra start 2: 0,1. Fra start 1: $1\cdot0{,}3+2\cdot0{,}1=0{,}5$. Til sammen $0{,}1\cdot0{,}2353+0{,}5\cdot0{,}2941=0{,}1706$.

**Kostnad for $m=0$.** $100\cdot0{,}3765+150\cdot0{,}1706=37{,}65+25{,}59=63{,}24$.

**Svar.** $m=1$ er best. Er tapt salg billigere enn omtrent 114 kr, snur det: $\frac{100(0{,}5333-0{,}3765)}{0{,}1706-0{,}0333}=114$.
@9.2 Når det også koster å ha varer på lager
Lageret har plass til 2 og fylles når det er tomt. Etterspørselen er 0 eller 1 med $\frac12$ hver, så $\pi=\left(\frac14,\frac12,\frac14\right)$ på $\{0,1,2\}$. Påfyll koster 40, og hver enhet som er igjen ved slutten av perioden, koster 5. Finn langtidskostnaden per periode.
--
**Skriv kostnaden som en funksjon av tilstanden.** $f(i)=5i$ for lagring, pluss 40 når $i=0$ (påfyll):
$$f(0)=40,\qquad f(1)=5,\qquad f(2)=10.$$

**Ergodeteoremet.** Langtidssnittet er
$$\sum_i\pi_if(i)=\frac14\cdot40+\frac12\cdot5+\frac14\cdot10=10+2{,}5+2{,}5=15.$$

**Hva med tapt salg?** Perioden starter alltid med minst 1, og etterspørselen er høyst 1. Det blir aldri tap.

**Trengs aperiodisitet?** Nei. Dette er et tidsgjennomsnitt, og da holder det at kjeden er irredusibel og positivt rekurrent.
@9.3 Bonus på bilforsikring
Årspremien er 10 000 kr uten bonus, 7000 kr i klasse 1 og 4000 kr i klasse 2. Et år uten skade gir ett trinn opp (høyst klasse 2). Et år med skade, sannsynlighet 0,1, gir ett trinn ned. Hva er snittpremien i det lange løp?
--
**Samme oppskrift som for lageret:** tilstand, overganger, likevekt, snittkostnad.

**Tilstander.** Klasse 0, 1 og 2, og bare steg til nabo. Bruk snittbalanse.

**Snitt.** $0{,}9\pi_0=0{,}1\pi_1$ gir $\pi_1=9\pi_0$. $0{,}9\pi_1=0{,}1\pi_2$ gir $\pi_2=81\pi_0$.

**Normer.** $\pi_0(1+9+81)=1$, så $\pi=\frac1{91}(1,9,81)$.

**Snittpremie.**
$$\frac{10\,000+9\cdot7000+81\cdot4000}{91}=\frac{397\,000}{91}=4363\text{ kr}.$$

**Tolkning.** Kunden er i beste klasse 89 % av tiden. En feilaktig metode ville vært å ta snittet av de tre premiene, 7000 kr.
@9.3 Når bør delen byttes?
En del svikter i første periode med sannsynlighet 0,1. En del som har overlevd én periode, svikter i den andre med sannsynlighet 0,4. Bytte etter svikt koster 5000, og planlagt bytte 2000. Sammenlign planlagt bytte etter 1 og etter 2 perioder.
--
**Tenk i sykluser.** En syklus er livet til én del. Langtidskostnaden er forventet kostnad per syklus delt på forventet lengde.

**Bytte etter 1 periode.** Lengden er alltid 1. Kostnad: $0{,}1\cdot5000+0{,}9\cdot2000=2300$. Per periode: 2300.

**Bytte etter 2 perioder.** Delen lever inn i periode 2 med sannsynlighet 0,9, så lengden er $1+0{,}9=1{,}9$. Kostnaden er
$$0{,}1\cdot5000+0{,}9\,(0{,}4\cdot5000+0{,}6\cdot2000)=500+0{,}9\cdot3200=3380.$$
Per periode: $\frac{3380}{1{,}9}=1779$.

**Svar.** Bytt etter 2 perioder.

**Vanlig feil.** Å sammenligne 2300 med 3380. Syklusene er ikke like lange, så du må dele på lengden først.
@10.1 To skranker og du er neste
To skranker er opptatt. Skranke 1 betjener med rate 3 per time og skranke 2 med rate 5. Du er først i køen og går til den som blir ledig først. Hvor lenge er du der i snitt?
--
**Ventetiden.** Minimum av to uavhengige eksponentialvariabler har rate $3+5=8$, så du venter $\frac18$ time i snitt.

**Hvilken skranke får du?** Skranke 1 blir ledig først med sannsynlighet $\frac38$, og skranke 2 med $\frac58$. Det er uavhengig av hvor lenge du ventet.

**Din egen betjening.** Betinge på skranken:
$$\frac38\cdot\frac13+\frac58\cdot\frac15=\frac18+\frac18=\frac14\text{ time}.$$

**Samlet.** $\frac18+\frac14=\frac38$ time $=22{,}5$ minutter.

**Se mønsteret.** Med ratene $\lambda$ og $\mu$ blir svaret alltid $\frac3{\lambda+\mu}$: én andel venting og to andeler betjening.
@10.1 Rekkefølge og siste klokke
Tre uavhengige eksponentialklokker har rate 1, 2 og 3. Finn sannsynligheten for at de ringer i rekkefølgen 1, 2, 3, og forventet tid til alle har ringt.
--
**Rekkefølgen, ett valg om gangen.** Klokke 1 ringer først med sannsynlighet $\frac1{1+2+3}=\frac16$. Deretter er de to andre som nye (hukommelsesløshet), og klokke 2 vinner over klokke 3 med $\frac2{2+3}=\frac25$:
$$\frac16\cdot\frac25=\frac1{15}=0{,}0667.$$

**Tiden til den siste.** Bruk at maksimum er lik summen av alle, minus minimum av hvert par, pluss minimum av alle tre:
$$\mathbb E[\max]=\left(1+\frac12+\frac13\right)-\left(\frac13+\frac14+\frac15\right)+\frac16.$$

**Regn ut.** $1{,}8333-0{,}7833+0{,}1667=1{,}217$.

**Hvor kommer leddene fra?** Minimum av klokke 1 og 2 har rate 3, av 1 og 3 rate 4, av 2 og 3 rate 5, og av alle tre rate 6.
@10.2 Fra tidspunkt til antall
Hendelser kommer som en Poissonprosess med rate 1,5 per time. Hva er sannsynligheten for at den tredje hendelsen ikke har kommet etter 2 timer? Hva ville du måttet regne ut uten å bruke antallet?
--
**Oversett.** «Hendelse 3 har ikke kommet etter 2 timer» er det samme som «høyst 2 hendelser på 2 timer»:
$$\{J_3>2\}=\{N_2\le2\}.$$

**Bruk Poissonfordelingen.** $N_2\sim\text{Poisson}(1{,}5\cdot2)=\text{Poisson}(3)$:
$$\mathbb P(N_2\le2)=e^{-3}\left(1+3+\frac{3^2}2\right)=8{,}5\,e^{-3}=0{,}423.$$

**Uten antallet.** $J_3$ er en sum av tre mellomtider, altså Gamma-fordelt. Da måtte du regnet ut
$$\int_2^\infty\frac{1{,}5^3t^2}2e^{-1{,}5t}\,dt,$$
med delvis integrasjon to ganger. Svaret er det samme.

**Vane.** Spør alltid: Er dette lettest som antall eller som tidspunkt?
@10.2 Hva skjer i et lite tidsrom?
Raten er 4 per time. Regn ut $\mathbb P(N_h=1)$ og $\mathbb P(N_h\ge2)$ for $h=0{,}01$ time, og sammenlign med $\lambda h$. Bruk så den infinitesimale definisjonen til å utlede $\mathbb P(N_t=0)=e^{-\lambda t}$.
--
**Tallene.** Forventet antall er $\lambda h=0{,}04$.
$$\mathbb P(N_h=1)=0{,}04\,e^{-0{,}04}=0{,}0384,\qquad\mathbb P(N_h\ge2)=1-1{,}04\,e^{-0{,}04}=0{,}00078.$$
Den første er nesten $\lambda h=0{,}04$. Den andre er omtrent $\frac{(\lambda h)^2}2=0{,}0008$, altså $o(h)$.

**Utledningen.** La $p_0(t)=\mathbb P(N_t=0)$. Ingen hendelser i $[0,t+h]$ betyr ingen i $[0,t]$ og ingen i den siste biten. De er uavhengige:
$$p_0(t+h)=p_0(t)\,(1-\lambda h+o(h)).$$

**Flytt over og del på $h$.**
$$\frac{p_0(t+h)-p_0(t)}h=-\lambda p_0(t)+\frac{o(h)}h.$$

**La $h\to0$.** $p_0'(t)=-\lambda p_0(t)$ med $p_0(0)=1$. Løsningen er $p_0(t)=e^{-\lambda t}$.
@10.3 To opplysninger om antallet
Raten er 2 per time. Finn $\mathbb P(N_1=2,N_3=5)$ og $\mathbb P(N_1=2\mid N_3=5)$.
--
**Skriv om til tilvekster.** $N_1=2$ og $N_3=5$ betyr 2 hendelser i $(0,1]$ og 3 i $(1,3]$. Intervallene overlapper ikke, så antallene er uavhengige.

**Fordelingene.** Poisson(2) i det første og Poisson(4) i det andre:
$$\mathbb P(N_1=2)=\frac{2^2}{2!}e^{-2}=0{,}2707,\qquad\mathbb P(N_3-N_1=3)=\frac{4^3}{3!}e^{-4}=0{,}1954.$$

**Gang sammen.** $0{,}2707\cdot0{,}1954=0{,}0529$.

**Betinget.** $N_3\sim\text{Poisson}(6)$, så $\mathbb P(N_3=5)=\frac{6^5}{5!}e^{-6}=0{,}1606$. Da er
$$\mathbb P(N_1=2\mid N_3=5)=\frac{0{,}0529}{0{,}1606}=0{,}329.$$

**Kontroll.** Gitt 5 hendelser er hver i den første timen med sannsynlighet $\frac13$: $\binom52\left(\frac13\right)^2\left(\frac23\right)^3=\frac{80}{243}=0{,}329$ ✓. Raten er borte.
@10.3 Forventningen til et produkt
Raten er 3. Finn $\mathbb E[N_2N_5]$ og korrelasjonen mellom $N_2$ og $N_5$.
--
**Del opp det siste antallet.** $N_5=N_2+(N_5-N_2)$, der leddene er uavhengige:
$$\mathbb E[N_2N_5]=\mathbb E[N_2^2]+\mathbb E[N_2]\,\mathbb E[N_5-N_2].$$

**Regn ut.** $\mathbb E[N_2]=6$ og $\mathbb E[N_2^2]=6+6^2=42$. $\mathbb E[N_5-N_2]=9$:
$$\mathbb E[N_2N_5]=42+6\cdot9=96.$$

**Kovariansen.** $96-6\cdot15=6$. Det er $\lambda\min(2,5)=6$ ✓.

**Korrelasjonen.**
$$\frac6{\sqrt{6\cdot15}}=\sqrt{\frac25}=0{,}632.$$

**Tolkning.** Korrelasjonen er $\sqrt{s/t}$. Jo lenger fra hverandre tidspunktene er, desto svakere er sammenhengen.
@10.4 Lastebiler og personbiler
Biler passerer som en Poissonprosess med rate 30 per time. Hver er en lastebil med sannsynlighet $\frac13$. Finn sannsynligheten for nøyaktig 2 lastebiler på et kvarter, og forventet antall personbiler i samme kvarter når du vet at det kom 2 lastebiler.
--
**Uttynning.** Lastebilene er en Poissonprosess med rate $30\cdot\frac13=10$, og personbilene en med rate 20. De to er *uavhengige*.

**Lastebilene.** På et kvarter er forventet antall $10\cdot\frac14=2{,}5$:
$$\mathbb P(2)=\frac{2{,}5^2}{2!}e^{-2{,}5}=3{,}125\cdot0{,}0821=0{,}257.$$

**Personbilene.** Opplysningen om lastebiler endrer ingenting. Forventet antall er $20\cdot\frac14=5$.

**Vanlig feil.** Å tenke at 2 lastebiler betyr 6 biler i alt, og dermed 4 personbiler. Det ville krevd at det *totale* antallet var gitt.
@10.4 De neste fem kundene
To uavhengige strømmer kommer til samme kasse: type A med rate 4 og type B med rate 6 per time. Finn sannsynligheten for at minst fire av de fem neste er type B, og forventet tid til tre av type A har kommet.
--
**Slå sammen.** Samlet er det en Poissonprosess med rate 10. Hver ankomst er type B med $\frac6{10}=0{,}6$, uavhengig av de andre og av tidspunktene.

**Fem ankomster.** Antall av type B er binomisk(5; 0,6):
$$5\cdot0{,}6^4\cdot0{,}4+0{,}6^5=0{,}2592+0{,}0778=0{,}337.$$

**Tre av type A.** Type A er en egen Poissonprosess med rate 4. Tiden til nummer 3 er en sum av tre mellomtider: $3\cdot\frac14=0{,}75$ time.

**Merk.** Første spørsmål handler bare om rekkefølge, og da trenger du ikke tiden. Andre handler bare om type A, og da trenger du ikke type B.
@10.5 Seks anrop på en time
Det kom nøyaktig 6 anrop i løpet av en time. Finn sannsynligheten for at alle kom i den siste halvtimen, og forventet tidspunkt for det første anropet.
--
**Bruk teoremet.** Gitt antallet er tidspunktene fordelt som 6 uavhengige, uniforme tall på $[0,1]$, sortert. Raten har ingen betydning.

**Alle i siste halvdel.** Hvert er der med sannsynlighet $\frac12$:
$$\left(\frac12\right)^6=\frac1{64}=0{,}0156.$$

**Det første anropet.** Det er minimum $M$ av de seks. $\mathbb P(M>t)=(1-t)^6$, så
$$\mathbb E[M]=\int_0^1(1-t)^6\,dt=\frac17\text{ time}=8{,}57\text{ minutter}.$$

**Huskeregel.** Seks punkter deler timen i sju biter som er like lange i snitt. Anrop nummer $k$ kommer derfor i snitt etter $\frac k7$ time.
@10.5 Nåverdien av skader
Skader kommer med rate 5 per år. Hver koster 10 (tusen kr) i snitt, uavhengig av tidspunktet. En skade ved tid $t$ har nåverdi (beløp)$\cdot e^{-0{,}1t}$. Hva er forventet nåverdi av alle skader de to første årene?
--
**Betinge på antallet.** Gitt $N_2=n$ er skadetidspunktene uavhengige og uniforme på $[0,2]$. Rekkefølgen betyr ikke noe i en sum.

**Én skade.** Forventet diskontering for et uniformt tidspunkt $U$:
$$\mathbb E[e^{-0{,}1U}]=\frac12\int_0^2e^{-0{,}1t}\,dt=\frac{1-e^{-0{,}2}}{0{,}2}=0{,}9063.$$

**Alle skadene.** Gang med forventet beløp og forventet antall, $\mathbb E[N_2]=10$:
$$10\cdot10\cdot0{,}9063=90{,}6.$$

**Generelt.** $\mathbb E\left[\sum g(J_k)\right]=\lambda\int_0^tg(s)\,ds$. Her: $5\cdot10\int_0^2e^{-0{,}1s}\,ds=90{,}6$ ✓.
@10.6 En rate i to deler
Kunder kommer med rate 4 per time de to første timene. Deretter øker raten jevnt: $\lambda(t)=4+2(t-2)$ for $2\le t\le5$. Finn forventet antall og standardavvik på de fem timene, og sannsynligheten for at ingen kommer den første halvtimen.
--
**Integrer raten i to biter.**
$$\int_0^24\,dt=8,\qquad\int_2^5\big(4+2(t-2)\big)\,dt=4\cdot3+3^2=21.$$
I det andre integralet satte vi $u=t-2$, som gir $\int_0^3(4+2u)\,du=12+9$.

**Forventet antall.** $8+21=29$.

**Standardavvik.** Antallet er Poissonfordelt også når raten varierer, så variansen er 29 og standardavviket $\sqrt{29}=5{,}39$.

**Første halvtime.** Forventet antall er $4\cdot0{,}5=2$, så $\mathbb P(\text{ingen})=e^{-2}=0{,}135$.

**Kontroll av integralet.** Raten går fra 4 til 10 over tre timer. Snittet er 7, og $7\cdot3=21$ ✓.
@10.6 Årets utbetalinger
Et forsikringsselskap får skader med rate 12 per år. Beløpet er uniformt på $[0,100]$ (tusen kr). Finn forventning og standardavvik for årssummen, og anslå sannsynligheten for at den er over 1000.
--
**Ett beløp.** $\mathbb E[Y]=50$. $\mathbb E[Y^2]=\frac1{100}\int_0^{100}y^2\,dy=\frac{100^2}3=3333$.

**Årssummen.**
$$\mathbb E[S]=\lambda\,\mathbb E[Y]=12\cdot50=600,\qquad\operatorname{Var}(S)=\lambda\,\mathbb E[Y^2]=12\cdot3333=40\,000.$$
Standardavviket er 200.

**Vanlig feil.** Å bruke $\operatorname{Var}(Y)=833$ i stedet for $\mathbb E[Y^2]$. Da mangler du usikkerheten i *antall* skader.

**Normaltilnærming.** Med omtrent 12 skader er summen omtrent normalfordelt:
$$\mathbb P(S>1000)\approx1-\Phi\left(\frac{1000-600}{200}\right)=1-\Phi(2)=0{,}023.$$

**Forbehold.** Med så få skader er fordelingen litt skjev, så den virkelige sannsynligheten er noe høyere.
@11.1 En skriver med feil
En ledig skriver får jobb med rate 4 per time. En jobb blir ferdig med rate 10. Mens den skriver, kan den gå i stykker med rate 0,5. Den repareres med rate 2 og blir da ledig. Sett opp $Q$. Finn forventet opphold i «opptatt», og sannsynligheten for at den går i stykker før jobben er ferdig.
--
**Tilstander.** 1 er ledig, 2 er opptatt og 3 er defekt.

**Fyll inn ratene utenfor diagonalen.** $q_{12}=4$, $q_{21}=10$, $q_{23}=0{,}5$ og $q_{31}=2$. Resten er 0.

**Diagonalen** gjør at hver rad summerer til 0:
$$Q=\begin{pmatrix}-4&4&0\\10&-10{,}5&0{,}5\\2&0&-2\end{pmatrix}.$$

**Opphold i 2.** Samlet rate ut er 10,5, så oppholdet er $\text{Exp}(10{,}5)$ med forventning $\frac1{10{,}5}=0{,}0952$ time, altså 5,7 minutter.

**Defekt før ferdig.** De to klokkene konkurrerer: $\dfrac{0{,}5}{10{,}5}=0{,}0476$.
@11.1 Les en ferdig generator
$$Q=\begin{pmatrix}-3&2&1\\0&-4&4\\5&0&-5\end{pmatrix}$$
Finn hoppkjeden, og forventet tid fra kjeden kommer til 1 til neste gang den kommer dit.
--
**Hoppkjeden.** Del hver rad på raten ut, og sett 0 på diagonalen:
$$\Pi=\begin{pmatrix}0&\frac23&\frac13\\0&0&1\\1&0&0\end{pmatrix}.$$

**Forventede opphold.** $\frac13$ i 1, $\frac14$ i 2 og $\frac15$ i 3.

**En runde fra 1.** Kjeden er først i 1. Med sannsynlighet $\frac23$ går den innom 2. Den går alltid innom 3 før den er tilbake:
$$\frac13+\frac23\cdot\frac14+\frac15=0{,}3333+0{,}1667+0{,}2=0{,}7.$$

**Bruk det.** Andelen tid i 1 er $\frac{1/3}{0{,}7}=0{,}476$.
@11.2 To maskiner med hver sin reparatør
Hver av to maskiner svikter med rate 1 og repareres med rate 4, uavhengig av den andre. Beskriv antall som er nede, som en fødsels- og dødsprosess. Hvor stor andel av tiden er begge nede?
--
**Tilstand.** $X_t$ er antall maskiner nede: 0, 1 eller 2.

**Rater, klokke for klokke.** I 0 virker begge, så to sviktklokker går: rate 2 opp. I 1 går én sviktklokke (rate 1) og én reparasjonsklokke (rate 4). I 2 går to reparasjonsklokker: rate 8 ned.
$$Q=\begin{pmatrix}-2&2&0\\4&-5&1\\0&8&-8\end{pmatrix}$$

**Balanse.** $2\pi_0=4\pi_1$ gir $\pi_1=\frac12\pi_0$. $1\cdot\pi_1=8\pi_2$ gir $\pi_2=\frac1{16}\pi_0$. Summen er $\frac{25}{16}\pi_0$, så $\pi_2=\frac1{25}=0{,}04$.

**Kontroll på en annen måte.** Hver maskin er nede en andel $\frac1{1+4}=\frac15$ av tiden. De er uavhengige, så begge er nede $\left(\frac15\right)^2=\frac1{25}$ ✓.

**Med bare én reparatør** ville raten ned fra 2 vært 4, og maskinene ville ikke vært uavhengige.
@11.2 Simuler kjeden for hånd
Bruk $Q=\begin{pmatrix}-3&2&1\\0&-4&4\\5&0&-5\end{pmatrix}$ og start i 1. Bruk de uniforme tallene 0,5, 0,4, 0,3 og 0,6 i rekkefølge, og følg kjeden til den er tilbake i 1.
--
**Oppskriften.** I tilstand $i$: Trekk oppholdet som $-\frac{\ln u}{q_i}$. Trekk så neste tilstand fra hoppkjeden.

**Opphold i 1.** $u=0{,}5$: $\frac{-\ln0{,}5}3=\frac{0{,}693}3=0{,}231$.

**Neste tilstand.** Fra 1 går kjeden til 2 med $\frac23$ og til 3 med $\frac13$. $u=0{,}4<\frac23$, så den går til 2.

**Opphold i 2.** $u=0{,}3$: $\frac{1{,}204}4=0{,}301$. Derfra går den alltid til 3, så du trenger ikke et tall for å velge.

**Opphold i 3.** $u=0{,}6$: $\frac{0{,}511}5=0{,}102$. Så er den tilbake i 1.

**Samlet tid.** $0{,}231+0{,}301+0{,}102=0{,}634$.

**Banen.** 1 på $[0;0{,}231)$, 2 på $[0{,}231;0{,}532)$ og 3 på $[0{,}532;0{,}634)$.
@11.3 To steg mot slutten
Kjeden går $1\to2$ med rate 1 og $2\to3$ med rate 2. 3 er absorberende. Finn $p_{11}(t)$, $p_{12}(t)$ og $p_{13}(t)$, og verdiene ved $t=1$.
--
**Foroverligningen** $P'=PQ$, rad 1:
$$p_{11}'=-p_{11},\qquad p_{12}'=p_{11}-2p_{12}.$$

**Første ligning.** $p_{11}(0)=1$ gir $p_{11}(t)=e^{-t}$.

**Andre ligning.** $p_{12}'+2p_{12}=e^{-t}$. Gang med $e^{2t}$:
$$\left(e^{2t}p_{12}\right)'=e^t\quad\Rightarrow\quad e^{2t}p_{12}=e^t+C.$$
$p_{12}(0)=0$ gir $C=-1$, så $p_{12}(t)=e^{-t}-e^{-2t}$.

**Den siste** er det som gjenstår: $p_{13}(t)=1-2e^{-t}+e^{-2t}=(1-e^{-t})^2$.

**Ved $t=1$:** $0{,}368$, $0{,}233$ og $0{,}400$. Summen er 1 ✓ (avrundet).
@11.3 Forventet nedetid den første timen
En maskin svikter med rate 1 og repareres med rate 4 per time. Den virker ved tid 0. Finn sannsynligheten for at den er nede ved tid $t$, og forventet nedetid i løpet av den første timen.
--
**Overgangssannsynligheten.** Med to tilstander er
$$p_{\text{nede}}(t)=\frac1{1+4}\left(1-e^{-(1+4)t}\right)=0{,}2\left(1-e^{-5t}\right).$$

**Nedetiden som et integral.** Nedetiden er $\int_0^1\mathbf 1\{\text{nede ved }t\}\,dt$. Forventningen kan flyttes inn i integralet:
$$\mathbb E[\text{nedetid}]=\int_0^10{,}2\left(1-e^{-5t}\right)dt=0{,}2\left(1-\frac{1-e^{-5}}5\right).$$

**Tall.** $0{,}2\,(1-0{,}1987)=0{,}160$ time, altså 9,6 minutter.

**Sammenlign med likevekt.** I det lange løp er den nede 20 % av tiden, 12 minutter per time. Den første timen er bedre fordi maskinen starter hel.
@11.4 Likevekt og returtid
Finn den stasjonære fordelingen til $Q=\begin{pmatrix}-3&2&1\\0&-4&4\\5&0&-5\end{pmatrix}$ og forventet returtid til 1.
--
**Kolonnene i $\pi Q=0$.** Rate inn er lik rate ut for hver tilstand.

Tilstand 1: $3\pi_1=5\pi_3$, så $\pi_3=0{,}6\pi_1$.

Tilstand 2: $4\pi_2=2\pi_1$, så $\pi_2=0{,}5\pi_1$.

**Normer.** $\pi_1(1+0{,}5+0{,}6)=1$ gir $\pi_1=\frac1{2{,}1}=\frac{10}{21}$ og
$$\pi=\frac1{21}(10,5,6)=(0{,}476;0{,}238;0{,}286).$$

**Kontroll.** Tilstand 3: $1\cdot10+4\cdot5=30=5\cdot6$ ✓.

**Returtid.** $m_1=\dfrac1{q_1\pi_1}=\dfrac1{3\cdot10/21}=0{,}7$.

**Hvorfor deles det på $q_1$ også?** $\pi_1$ er andelen *tid*. Forventet opphold per besøk er $\frac1{q_1}$, og andelen tid er opphold delt på returtid.
@11.4 En taxiholdeplass
Taxier kommer med rate 2 og passasjerer med rate 3 per time. Det er plass til 3 taxier, og fulle holdeplasser kjøres forbi. En passasjer som ikke finner en ledig taxi, går igjen. Hvor stor andel av passasjerene går forgjeves?
--
**Tilstand.** Antall ledige taxier, 0 til 3. Opp med rate 2 (når det er plass) og ned med rate 3.

**Snittbalanse.** $2\pi_n=3\pi_{n+1}$, så $\pi_{n+1}=\frac23\pi_n$. Vektene er $1,\frac23,\frac49,\frac8{27}$.

**Summer.** $\frac{27+18+12+8}{27}=\frac{65}{27}$, så $\pi_0=\frac{27}{65}=0{,}415$.

**Andel passasjerer.** Passasjerene er en Poissonprosess, og de ser systemet slik det er i likevekt (PASTA). Andelen som går forgjeves, er derfor $\pi_0=0{,}415$.

**Kontroll av strømmen.** Passasjerer som får taxi: $3\,(1-0{,}4154)=1{,}754$ per time. Taxier som stopper: $2\,(1-\pi_3)=2\left(1-\frac8{65}\right)=1{,}754$ ✓.
@11.5 Fram og tilbake før målet
Fra 1 går kjeden til 2 med rate 2. Fra 2 går den til 1 med rate 3 og til 3 med rate 1. Hva er forventet tid fra 1 til 3?
--
**Ett opphold om gangen.** I tilstand $i$ går det i snitt $\frac1{q_i}$ før noe skjer. Så velger hoppkjeden neste tilstand.
$$k_1=\frac12+k_2,\qquad k_2=\frac14+\frac34k_1+\frac14\cdot0.$$

**Sett inn.** $k_1=\frac12+\frac14+\frac34k_1$, så $\frac14k_1=\frac34$ og $k_1=3$. Da er $k_2=2{,}5$.

**Uten brøker.** Gang ligning $i$ med $q_i$, og du får $-\sum_jq_{ij}k_j=1$: $2k_1-2k_2=1$ og $4k_2-3k_1=1$. Med tallene: $6-5=1$ ✓ og $10-9=1$ ✓.

**Kontroll med telling.** Kjeden når 3 i $\frac14$ av besøkene i 2, altså etter 4 runder i snitt. Hver runde tar $\frac12+\frac14=\frac34$, og $4\cdot\frac34=3$ ✓.
@11.5 Hvilket mål nås først?
Fra 1 går kjeden til 2 med rate 1 og til 4 med rate 0,5. Fra 2 går den til 1 med rate 2 og til 3 med rate 1. Hva er sannsynligheten for å nå 3 før 4 fra tilstand 1?
--
**Tiden spiller ingen rolle.** Vi spør bare om *hvor* kjeden ender, så hoppkjeden er nok.

**Hoppsannsynligheter.** Fra 1: til 2 med $\frac1{1{,}5}=\frac23$ og til 4 med $\frac13$. Fra 2: til 1 med $\frac23$ og til 3 med $\frac13$.

**Ligninger.** Med $h_3=1$ og $h_4=0$:
$$h_1=\frac23h_2,\qquad h_2=\frac23h_1+\frac13.$$

**Løs.** $h_1=\frac49h_1+\frac29$ gir $\frac59h_1=\frac29$, så $h_1=0{,}4$ og $h_2=0{,}6$.

**Hva hvis alle ratene dobles?** Ingenting. Hoppkjeden er den samme, og kjeden når bare målet dobbelt så fort.
@11.6 Uniformisering som gir hele svaret
$Q=\begin{pmatrix}-2&2\\3&-3\end{pmatrix}$. Bruk uniformisering med $\Lambda=5$ til å finne $p_{11}(t)$.
--
**Kjeden ved ringene.**
$$\hat P=I+\frac Q5=\begin{pmatrix}0{,}6&0{,}4\\0{,}6&0{,}4\end{pmatrix}.$$

**Se på radene.** De er like. Etter bare én ring er kjeden i 1 med sannsynlighet 0,6, uansett hvor den var. Derfor er $\hat P^n=\hat P$ for alle $n\ge1$.

**Betinge på antall ringer.** Ringene er en Poissonprosess med rate 5. Ingen ringer innen $t$ har sannsynlighet $e^{-5t}$, og da står kjeden fortsatt i 1:
$$p_{11}(t)=e^{-5t}\cdot1+\left(1-e^{-5t}\right)\cdot0{,}6=0{,}6+0{,}4e^{-5t}.$$

**Kontroll.** Den vanlige formelen gir $\frac3{2+3}+\frac2{2+3}e^{-(2+3)t}$ ✓.

**Lærdom.** Velger du $\Lambda$ klokt, kan nesten alt arbeidet forsvinne. $\Lambda$ må være minst like stor som den største raten ut.
@11.6 Eksploderer prosessen?
En ren fødselsprosess går fra $n$ til $n+1$ med rate $q_n$, for $n=0,1,2,\dots$. Avgjør om den eksploderer når a) $q_n=n+1$, b) $q_n=(n+1)^2$, c) $q_n=2^n$. Finn forventet tid til eksplosjon der den eksploderer.
--
**Kriteriet.** Prosessen eksploderer når summen av forventede opphold, $\sum_n\frac1{q_n}$, er endelig. Da rekker den uendelig mange hopp på endelig tid.

**a)** $\sum\frac1{n+1}=1+\frac12+\frac13+\dots=\infty$. Ingen eksplosjon. Dette er Yule-prosessen startet med ett individ.

**b)** $\sum\frac1{(n+1)^2}=\frac{\pi^2}6=1{,}645$. Den eksploderer, og summen er forventet tid.

**c)** $\sum\frac1{2^n}=2$. Den eksploderer, med forventet tid 2.

**Intuisjon.** I b) vokser hvert individs rate med størrelsen på bestanden. Da blir det for raskt. Lineær vekst, som i a), er akkurat langsom nok.

**Endelig mange tilstander eller begrensede rater** gir aldri eksplosjon.
@12.1 Avskrekkende kø
Kunder kommer med rate $\frac3{n+1}$ når det er $n$ i systemet, og én betjent jobber med rate 2. Finn likevekten, forventet antall og andelen tid det er tomt.
--
**Balanse.** $\pi_n\,\frac3{n+1}=2\,\pi_{n+1}$, så $\pi_{n+1}=\frac{1{,}5}{n+1}\pi_n$.

**Gang opp fra 0.**
$$\pi_n=\frac{1{,}5}1\cdot\frac{1{,}5}2\cdots\frac{1{,}5}n\,\pi_0=\frac{1{,}5^n}{n!}\,\pi_0.$$

**Kjenn igjen.** Dette er Poissonfordelingen. $\sum\frac{1{,}5^n}{n!}=e^{1{,}5}$, så $\pi_0=e^{-1{,}5}=0{,}223$ og $\pi=\text{Poisson}(1{,}5)$.

**Forventet antall** er 1,5.

**Alltid stabil.** Selv om $3>2$, blir ankomstraten lavere enn betjeningsraten når køen er lang nok. Med konstant rate 3 ville køen vokst uten grense.
@12.1 Tre maskiner og én reparatør
Tre maskiner svikter hver med rate 1. Én reparatør reparerer én om gangen med rate 3. Hvor stor andel av tiden virker alle, og hvor mange er nede i snitt?
--
**Tilstand.** Antall nede. Opp: Når $n$ er nede, virker $3-n$, så $\lambda_n=3-n$. Ned: $\mu_n=3$.

**Vekter.** $1,\quad\frac33=1,\quad1\cdot\frac23=\frac23,\quad\frac23\cdot\frac13=\frac29$.

**Summen** er $\frac{9+9+6+2}9=\frac{26}9$. Da er
$$\pi=\frac1{26}(9,9,6,2).$$

**Alle virker:** $\frac9{26}=0{,}346$. Reparatøren er altså opptatt 65 % av tiden.

**Snitt nede:** $\frac{0\cdot9+1\cdot9+2\cdot6+3\cdot2}{26}=\frac{27}{26}=1{,}04$.

**Kontroll.** Sviktene per tid er $3-1{,}038=1{,}962$ (én per maskin som virker). Reparasjonene per tid er $3\cdot\frac{17}{26}=1{,}962$ ✓.
@12.2 Full gjennomgang av en M/M/1-kø
Kunder kommer med rate 10 per time, og betjeningen har rate 12. Finn $L$, $W$, $W_q$ og sannsynligheten for å være der i mer enn en time. Hvor stor ankomstrate tåler systemet hvis snittiden skal være høyst 15 minutter?
--
**Belastningen.** $\rho=\frac{10}{12}=\frac56<1$, så køen er stabil.

**Antall i systemet.** $L=\frac\rho{1-\rho}=\frac{5/6}{1/6}=5$.

**Tid i systemet.** Littles lov: $W=\frac L\lambda=\frac5{10}=0{,}5$ time. Kontroll: $\frac1{\mu-\lambda}=\frac12$ ✓.

**Tid i kø.** Trekk fra betjeningen: $W_q=\frac12-\frac1{12}=\frac5{12}$ time $=25$ minutter.

**Mer enn en time.** Tiden i systemet er $\text{Exp}(\mu-\lambda)=\text{Exp}(2)$, så sannsynligheten er $e^{-2}=0{,}135$.

**Kravet om 15 minutter.** $\frac1{12-\lambda}\le\frac14$ gir $\lambda\le8$ per time.

**Merk.** To færre kunder i timen halverer tiden. Nær full belastning er køer svært følsomme.
@12.2 Frisørsalong med to stoler
To frisører jobber med rate 3 kunder per time hver. Kunder kommer med rate 4 per time, og det er bare én venteplass. Er det fullt, går kunden. Finn andelen som går, og snittiden for dem som slipper inn.
--
**Tilstand.** Antall kunder, 0 til 3. Opp med rate 4. Ned med rate 3, 6 og 6, siden høyst to jobber.

**Vekter.** $1,\quad\frac43,\quad\frac43\cdot\frac46=\frac89,\quad\frac89\cdot\frac46=\frac{16}{27}$.

**Fellesnevner 27:** $27,36,24,16$ med sum 103.

**Andel som går.** En ny kunde ser likevekten: $\pi_3=\frac{16}{103}=0{,}155$.

**Snitt antall.** $L=\frac{36+2\cdot24+3\cdot16}{103}=\frac{132}{103}=1{,}28$.

**Raten inn.** Bare de som slipper inn, teller i Littles lov: $4\cdot\frac{87}{103}=3{,}38$ per time.

**Snittid.** $W=\frac{132/103}{4\cdot87/103}=\frac{132}{348}=0{,}379$ time $=22{,}8$ minutter.

**Rimelig?** Klippingen tar 20 minutter, så ventingen er bare 2,8 minutter i snitt.
@12.3 To køer etter hverandre
Kunder kommer med rate 3 per time til en skranke med rate 5 og går så videre til en kasse med rate 4. Finn sannsynligheten for at begge er tomme, forventet antall i alt og forventet tid i alt.
--
**Hvorfor kan vi behandle dem hver for seg?** Burkes teorem: I likevekt er avgangene fra den første køen en Poissonprosess med rate 3. Den andre er derfor også en M/M/1-kø. I tillegg er antallene i de to køene ved samme tidspunkt uavhengige.

**Belastninger.** $\rho_1=\frac35$ og $\rho_2=\frac34$. Begge er under 1.

**Begge tomme.** $(1-0{,}6)(1-0{,}75)=0{,}4\cdot0{,}25=0{,}1$.

**Antall.** $L=\frac{0{,}6}{0{,}4}+\frac{0{,}75}{0{,}25}=1{,}5+3=4{,}5$.

**Tid.** Littles lov på hele systemet: $\frac{4{,}5}3=1{,}5$ time. Kontroll: $\frac1{5-3}+\frac1{4-3}=0{,}5+1$ ✓.

**Flaskehalsen** er kassen, selv om ratene 4 og 5 er nesten like.
@12.3 Noen må gå tilbake
Kunder kommer utenfra med rate 2 per time til en skranke med rate 4. Etter betjeningen må 25 % stille seg i køen på nytt. Finn forventet antall ved skranken og forventet samlet tid for en kunde.
--
**Samlet rate inn.** La $\gamma$ være raten inn til skranken, både nye og de som kommer tilbake. I likevekt er raten ut også $\gamma$:
$$\gamma=2+0{,}25\gamma\quad\Rightarrow\quad\gamma=\frac2{0{,}75}=\frac83.$$

**Belastning.** $\rho=\frac{8/3}4=\frac23<1$.

**Antall.** Antallet er en fødsels- og dødsprosess. Opp skjer med rate 2, og ned med rate $4\cdot0{,}75=3$, for bare 75 % går ut. Det er som en M/M/1-kø med $\rho=\frac23$, så
$$L=\frac{2/3}{1/3}=2.$$

**Samlet tid.** Littles lov med raten av *nye* kunder: $\frac22=1$ time.

**Hvorfor 2 og ikke $\frac83$?** Vi spør om tiden fra kunden kommer til hun går for godt. Da teller hver kunde én gang. Per besøk er tiden $\frac2{8/3}=0{,}75$ time, og hver har $\frac43$ besøk i snitt ✓.
@12.4 Bakterier som deler seg
Hver bakterie deler seg med rate 0,2 per time. Det er 10 ved start. Finn forventet antall og standardavvik etter 5 timer, og forventet tid til det er 20.
--
**Forventning.** $\lambda t=1$, så $10e^{1}=27{,}2$.

**Varians.** En slekt fra én bakterie er geometrisk fordelt med $p=e^{-\lambda t}$, og variansen er
$$\frac{1-p}{p^2}=e^{\lambda t}\left(e^{\lambda t}-1\right)=2{,}718\cdot1{,}718=4{,}67.$$
Ti uavhengige slekter gir 46,7, og standardavviket er 6,8.

**Tid fra 10 til 20.** Med $n$ bakterier er raten $0{,}2n$, så oppholdet er $\frac1{0{,}2n}$ i snitt:
$$\sum_{n=10}^{19}\frac1{0{,}2n}=5\left(\frac1{10}+\frac1{11}+\dots+\frac1{19}\right)=5\cdot0{,}7188=3{,}59\text{ timer}.$$

**Sammenlign.** Forventningen dobles på $\frac{\ln2}{0{,}2}=3{,}47$ timer. Forventet tid til 20 og tiden til forventningen er 20, er altså ikke det samme.
@12.4 Fordelingen etter en gitt tid
En Yule-prosess med rate 1 starter med ett individ. Finn $\mathbb P(X_t=3)$ for $t=0{,}5$, og forklar hvorfor fordelingen er geometrisk for 1, 2 og 3 individer.
--
**Resultatet.** $\mathbb P(X_t=n)=p\,(1-p)^{n-1}$ med $p=e^{-\lambda t}$. Her er $p=e^{-0{,}5}=0{,}6065$:
$$\mathbb P(X_{0{,}5}=3)=0{,}6065\cdot0{,}3935^2=0{,}0939.$$

**Utled $n=1$.** Ingen deling innen $t$: $p_1(t)=e^{-\lambda t}$.

**Utled $n=2$.** Foroverligningen er $p_2'=\lambda p_1-2\lambda p_2$. Gang med $e^{2\lambda t}$:
$$\left(e^{2\lambda t}p_2\right)'=\lambda e^{\lambda t}\quad\Rightarrow\quad p_2=e^{-\lambda t}-e^{-2\lambda t}=p(1-p).$$

**$n=3$ på samme måte.** $\left(e^{3\lambda t}p_3\right)'=2\lambda e^{3\lambda t}p_2=2\lambda\left(e^{2\lambda t}-e^{\lambda t}\right)$, så $e^{3\lambda t}p_3=e^{2\lambda t}-2e^{\lambda t}+1=(e^{\lambda t}-1)^2$. Altså er $p_3=e^{-\lambda t}(1-e^{-\lambda t})^2=p(1-p)^2$ ✓.

**Mønsteret** fortsetter, og vises generelt ved induksjon.
@13.1 Fornyelser i hele tidsenheter
Mellomtidene er 1 eller 2 med $\frac12$ hver. Finn $\mathbb P(N(3)\ge2)$ og $m(3)=\mathbb E[N(3)]$.
--
**Oversett.** $N(3)\ge2$ betyr $S_2\le3$. Summen av to mellomtider er 2, 3 eller 4 med sannsynlighet $\frac14$, $\frac12$ og $\frac14$:
$$\mathbb P(N(3)\ge2)=\frac14+\frac12=\frac34.$$

**La $u_n$ være sannsynligheten for en fornyelse ved tid $n$.** Betinge på siste mellomtid: $u_n=\frac12u_{n-1}+\frac12u_{n-2}$, med $u_0=1$ og $u_{-1}=0$.

$u_1=\frac12$

$u_2=\frac12\cdot\frac12+\frac12\cdot1=\frac34$

$u_3=\frac12\cdot\frac34+\frac12\cdot\frac12=\frac58$

**Forventet antall.** $m(3)=u_1+u_2+u_3=\frac12+\frac34+\frac58=1{,}875$.

**Kontroll.** $\mathbb P(N(3)\ge1)+\mathbb P(N(3)\ge2)+\mathbb P(N(3)\ge3)=1+\frac34+\frac18=1{,}875$ ✓.

**I det lange løp** går $u_n\to\frac1{\mathbb E[\tau]}=\frac23$.
@13.1 Normaltilnærming for antallet
Mellomtidene har forventning 2 og standardavvik 1. Omtrent hvor sannsynlig er det at det har vært minst 55 fornyelser ved tid 100?
--
**Oversett til en sum.** $N(100)\ge55$ er det samme som $S_{55}\le100$. En sum av mange uavhengige ledd er omtrent normalfordelt.

**Momentene.** $\mathbb E[S_{55}]=55\cdot2=110$. $\operatorname{Var}(S_{55})=55\cdot1=55$, så standardavviket er 7,42.

**Standardiser.**
$$\mathbb P(S_{55}\le100)\approx\Phi\left(\frac{100-110}{7{,}42}\right)=\Phi(-1{,}35)=0{,}089.$$

**Rimelig?** Forventet antall er omtrent $\frac{100}2=50$, så 55 er i overkant.

**Vane.** Du kjenner fordelingen til summen, ikke til antallet. Oversett derfor alltid fra $N$ til $S$.
@13.2 Når skal minibussen kjøre?
Passasjerer kommer med rate 6 per time. Bussen kjører når det har kommet 4. En tur koster 200 kr, og hver time en passasjer venter, regnes som 30 kr. Hva er kostnaden per time i det lange løp?
--
**Syklusen** går fra én avgang til den neste. Den består av 4 mellomtider på $\frac16$ time i snitt, altså $\frac46=\frac23$ time.

**Ventetid i en syklus.** Den første venter på tre til, den andre på to, den tredje på én og den fjerde ikke:
$$(3+2+1+0)\cdot\frac16=1\text{ time i alt}.$$

**Kostnad per syklus.** $200+30\cdot1=230$ kr.

**Fornyelse med belønning.**
$$\frac{\mathbb E[\text{kostnad}]}{\mathbb E[\text{lengde}]}=\frac{230}{2/3}=345\text{ kr per time}.$$

**Hva med større eller mindre busser?** Med $k$ passasjerer er kostnaden $\frac{200\cdot6}k+15(k-1)$. Den er minst nær $k=\sqrt{80}\approx9$: $133{,}3+120=253$ kr per time.
@13.2 To typer reparasjoner
En maskin går i snitt 100 timer før den stopper. 80 % av stoppene tar 2 timer og koster 500 kr. Resten tar 20 timer og koster 5000 kr. Finn andelen tid den går, og reparasjonskostnaden per time.
--
**Syklus.** Oppe og deretter nede.

**Forventet nedetid.** $0{,}8\cdot2+0{,}2\cdot20=1{,}6+4=5{,}6$ timer.

**Forventet lengde.** $100+5{,}6=105{,}6$ timer.

**Andel oppe.** $\frac{100}{105{,}6}=0{,}947$.

**Kostnad per syklus.** $0{,}8\cdot500+0{,}2\cdot5000=400+1000=1400$ kr. Per time: $\frac{1400}{105{,}6}=13{,}3$ kr.

**Trenger tid og kostnad å være uavhengige?** Nei. De lange stoppene er også de dyre, men bare forventningene inngår. Det som må være uavhengig, er de ulike *syklusene*.
@13.3 Tre typer opphold mellom bussene
Tiden mellom bussene er 5, 10 eller 30 minutter med sannsynlighet 0,5, 0,3 og 0,2. Du kommer på et tilfeldig tidspunkt. Hva er forventet ventetid, og hvor sannsynlig er det at du kom i et 30-minutters opphold?
--
**Momentene.**
$$\mathbb E[\tau]=2{,}5+3+6=11{,}5,\qquad\mathbb E[\tau^2]=0{,}5\cdot25+0{,}3\cdot100+0{,}2\cdot900=222{,}5.$$

**Forventet ventetid.**
$$\frac{\mathbb E[\tau^2]}{2\,\mathbb E[\tau]}=\frac{222{,}5}{23}=9{,}67\text{ minutter}.$$

**Hvilket opphold traff du?** Et langt opphold dekker mer av tidslinjen. Vei med lengden:
$$\frac{0{,}2\cdot30}{11{,}5}=\frac6{11{,}5}=0{,}522.$$

**Sammenlign.** Bare 20 % av oppholdene er på 30 minutter, men du havner i et slikt over halvparten av gangene. Hadde bussene gått jevnt hvert 11,5. minutt, ville ventetiden vært 5,75.
@13.3 Samme paradoks uten tid
I en by har 30 % av barnefamiliene ett barn, 50 % har to og 20 % har tre. Du velger et tilfeldig *barn*. Hvor sannsynlig er det at det kommer fra en familie med tre, og hvor mange søsken har det i snitt?
--
**Hvorfor er dette inspeksjonsparadokset?** Store familier har flere barn og blir derfor valgt oftere, akkurat som lange intervaller treffes oftere.

**Snitt barn per familie.** $0{,}3\cdot1+0{,}5\cdot2+0{,}2\cdot3=1{,}9$.

**Barn fra trebarnsfamilier.** Tenk på 10 familier: 3 barn alene, 10 barn i tobarnsfamilier og 6 i trebarnsfamilier, til sammen 19:
$$\frac6{19}=0{,}316.$$

**Forventet familiestørrelse for barnet.** $\dfrac{\mathbb E[N^2]}{\mathbb E[N]}=\dfrac{0{,}3+2{,}0+1{,}8}{1{,}9}=\dfrac{4{,}1}{1{,}9}=2{,}158$.

**Søsken.** Trekk fra barnet selv: 1,16.

**Merk.** 2,158 er større enn 1,9. Å spørre barn om familiestørrelse gir for høyt snitt.
@14.1 Fra små skritt til en normalfordeling
En partikkel flytter seg 0,1 til høyre eller venstre med $\frac12$ hver, 100 ganger per sekund. Den starter i 0. Omtrent hvor sannsynlig er det at den er til høyre for 1 etter 4 sekunder?
--
**Antall skritt.** $4\cdot100=400$.

**Momentene.** Hvert skritt har forventning 0 og varians $0{,}1^2=0{,}01$. Summen har varians $400\cdot0{,}01=4$ og standardavvik 2.

**Sammenheng med Brownsk bevegelse.** $\Delta x=0{,}1$ og $\Delta t=0{,}01$ gir $\frac{(\Delta x)^2}{\Delta t}=1$. Posisjonen er derfor omtrent $B_4\sim N(0,4)$.

**Sannsynligheten.**
$$\mathbb P(B_4>1)=1-\Phi\left(\frac{1-0}2\right)=1-\Phi(0{,}5)=0{,}309.$$

**Hva hvis skrittene halveres og antallet dobles?** Variansen blir $800\cdot0{,}0025=2$, altså en annen prosess. Halverer du skrittet, må du ta *fire* ganger så mange for å beholde grensen.
@14.1 Er dette en Brownsk bevegelse?
Avgjør om disse er standard Brownske bevegelser: a) $X_t=3B_{t/9}$, b) $Y_t=B_t+t$, c) $Z_t=B_{t+2}-B_2$.
--
**Hva må sjekkes?** Start i 0, kontinuerlige baner, og uavhengige tilvekster der $X_t-X_s\sim N(0,t-s)$. For en gaussisk prosess holder det med forventning 0 og kovarians $\min(s,t)$.

**a) Ja.** $\mathbb E[X_t]=0$. For $s\le t$ er
$$\operatorname{Cov}(X_s,X_t)=9\operatorname{Cov}(B_{s/9},B_{t/9})=9\cdot\frac s9=s.$$
Banene er kontinuerlige, og prosessen er gaussisk.

**b) Nei.** $\mathbb E[Y_t]=t\neq0$. Det er en Brownsk bevegelse med drift.

**c) Ja.** $Z_0=0$. Tilvekstene er $Z_t-Z_s=B_{t+2}-B_{s+2}\sim N(0,t-s)$, og de er uavhengige siden tilvekstene til $B$ er det. Dette er Markovegenskapen: Prosessen starter på nytt ved tid 2.

**Moteksempel å huske.** $\sqrt t\,B_1$ er $N(0,t)$ for hver $t$, men tilvekstene er ikke uavhengige. Fordelingen ved hvert tidspunkt er ikke nok.
@14.2 To krav samtidig
Finn $\mathbb P(B_2>1,\ B_5>B_2)$.
--
**Skriv om til tilvekster.** Det andre kravet er $B_5-B_2>0$. Intervallene $[0,2]$ og $[2,5]$ overlapper ikke, så $B_2$ og $B_5-B_2$ er uavhengige.

**Første krav.** $B_2\sim N(0,2)$, og standardavviket er $\sqrt2$, ikke 2:
$$\mathbb P(B_2>1)=1-\Phi\left(\frac1{\sqrt2}\right)=1-\Phi(0{,}707)=0{,}240.$$

**Andre krav.** Tilveksten er symmetrisk om 0, så sannsynligheten er $\frac12$.

**Gang sammen.** $0{,}240\cdot0{,}5=0{,}120$.

**Hva om kravet var $B_5>1$?** Da kan du ikke gange, for $B_2$ og $B_5$ er avhengige.
@14.2 En lineær kombinasjon
Finn fordelingen til $X=3B_2-2B_5$ og $\mathbb P(X>5)$.
--
**Del opp i uavhengige biter.** $B_5=B_2+(B_5-B_2)$, så
$$X=3B_2-2B_2-2(B_5-B_2)=B_2-2(B_5-B_2).$$

**Variansen.** Leddene er uavhengige:
$$\operatorname{Var}(X)=2+4\cdot3=14.$$

**Fordelingen.** $X\sim N(0,14)$.

**Sannsynligheten.** $\mathbb P(X>5)=1-\Phi\left(\frac5{\sqrt{14}}\right)=1-\Phi(1{,}34)=0{,}091$.

**Kontroll med kovarians.** $9\cdot2+4\cdot5-2\cdot3\cdot2\cdot\operatorname{Cov}(B_2,B_5)=18+20-12\cdot2=14$ ✓.

**Vanlig feil.** Å legge sammen $9\cdot2+4\cdot5=38$ og glemme kovariansen.
@14.3 Hvor var den underveis?
Du vet at $B_9=3$. Finn $\mathbb P(B_4>2\mid B_9=3)$.
--
**Fordelingen gitt endepunktet.** For $s<t$ er $B_s$ gitt $B_t=x$ normalfordelt med
$$\text{forventning }\frac stx,\qquad\text{varians }\frac{s(t-s)}t.$$

**Tall.** Forventningen er $\frac49\cdot3=\frac43$. Variansen er $\frac{4\cdot5}9=\frac{20}9$, og standardavviket er 1,491.

**Standardiser.**
$$\mathbb P(B_4>2\mid B_9=3)=1-\Phi\left(\frac{2-1{,}333}{1{,}491}\right)=1-\Phi(0{,}447)=0{,}327.$$

**Uten opplysningen.** $\mathbb P(B_4>2)=1-\Phi(1)=0{,}159$. Et høyt endepunkt gjør det mer sannsynlig at prosessen var høyt underveis.

**Hvor kommer formelen fra?** Trekk fra det som kan forklares av $B_t$: $B_s-\frac stB_t$ er ukorrelert med $B_t$, og derfor uavhengig, siden alt er gaussisk.
@14.3 Kjent på begge sider
$B_3=1$ og $B_7=5$. Finn fordelingen til $B_5$ og $\mathbb P(B_5>4)$.
--
**Flytt starten.** Ved tid 3 begynner prosessen på nytt. La $W_u=B_{3+u}-B_3$, en ny Brownsk bevegelse. Vi vet at $W_4=5-1=4$ og vil finne $W_2$.

**Bruk formelen.** Gitt $W_4=4$ er $W_2$ normalfordelt med forventning $\frac24\cdot4=2$ og varians $\frac{2\cdot2}4=1$.

**Flytt tilbake.** $B_5=1+W_2\sim N(3,1)$.

**Sannsynligheten.** $\mathbb P(B_5>4)=1-\Phi(1)=0{,}159$.

**Tolkning.** Forventningen ligger på den rette linjen mellom de to kjente punktene. Variansen er størst midt mellom dem, og 0 i endene.

**Trenger vi å vite noe om tiden før 3?** Nei. Gitt $B_3$ er fortiden uten betydning.
@14.4 Nådd, men falt tilbake
Finn $\mathbb P(\max_{s\le9}B_s\ge3)$ og sannsynligheten for at prosessen har nådd 3, men er under 1 ved tid 9.
--
**Maksimum.** Refleksjonsprinsippet gir
$$\mathbb P\left(\max_{s\le9}B_s\ge3\right)=2\,\mathbb P(B_9\ge3)=2\,(1-\Phi(1))=0{,}317.$$

**Nådd 3 og endte under 1.** Speil banen om nivå 3 fra det øyeblikket nivået ble nådd. En bane som ender under $1=3-2$, blir til en som ender over $3+2=5$. Speilingen er like sannsynlig.

**Alle baner som ender over 5,** har nødvendigvis passert 3. Derfor er
$$\mathbb P(\max\ge3,\,B_9<1)=\mathbb P(B_9>5)=1-\Phi\left(\frac53\right)=0{,}048.$$

**Kontroll.** Del opp dem som nådde 3 etter hvor de endte: over 3 har sannsynlighet 0,159 og under 3 også 0,159. Det siste tallet må være større enn 0,048 ✓.
@14.4 To nivåer etter hverandre
Finn sannsynligheten for at Brownsk bevegelse fra 0 når 2 før $-1$, forventet tid til ett av dem nås, og sannsynligheten for at den først når 2 (før $-1$) og så $-1$ før 5.
--
**Første etappe.** Sannsynligheten for å nå $b$ før $-a$ er $\frac a{a+b}$:
$$\mathbb P(2\text{ før }-1)=\frac1{1+2}=\frac13.$$

**Forventet tid.** $ab=1\cdot2=2$.

**Andre etappe.** Når den er i 2, starter den på nytt der (sterk Markovegenskap). Ned til $-1$ er det 3, og opp til 5 er det 3. Ved symmetri er sannsynligheten $\frac12$.

**Samlet.** $\frac13\cdot\frac12=\frac16=0{,}167$.

**Hvorfor er første svar riktig?** Forventet verdi når den stopper, må være 0, som i et rettferdig spill: $2\cdot\frac13+(-1)\cdot\frac23=0$ ✓.
@14.5 En aksjekurs om fire år
$S_t=100\,e^{0{,}05t+0{,}2B_t}$. Finn forventning og median for $S_4$, og $\mathbb P(S_4>150)$.
--
**Ta logaritmen.** $\ln\frac{S_4}{100}=0{,}2+0{,}2B_4$. Det er normalfordelt med forventning 0,2 og standardavvik $0{,}2\cdot\sqrt4=0{,}4$.

**Medianen.** Eksponentialfunksjonen er voksende, så medianen følger med: $100e^{0{,}2}=122{,}1$.

**Forventningen.** $\mathbb E[e^{0{,}2B_4}]=e^{0{,}2^2\cdot4/2}=e^{0{,}08}$, så
$$\mathbb E[S_4]=100\,e^{0{,}2+0{,}08}=132{,}3.$$

**Sannsynligheten.** $S_4>150$ betyr at logaritmen er over $\ln1{,}5=0{,}405$:
$$1-\Phi\left(\frac{0{,}405-0{,}2}{0{,}4}\right)=1-\Phi(0{,}514)=0{,}304.$$

**Merk.** Forventningen er høyere enn medianen. Noen få svært gode utfall trekker snittet opp.
@14.5 Når dobles kursen?
$S_t=e^{0{,}25B_t}$. Hva er sannsynligheten for at kursen har vært minst dobbelt så høy som ved start en gang i løpet av de 9 første årene?
--
**Oversett til et nivå for $B$.** $S_t\ge2$ betyr $0{,}25B_t\ge\ln2$, altså
$$B_t\ge a=\frac{\ln2}{0{,}25}=2{,}773.$$

**En gang i løpet av tiden** handler om maksimum, ikke om verdien ved tid 9. Bruk refleksjonsprinsippet:
$$\mathbb P\left(\max_{t\le9}B_t\ge a\right)=2\left(1-\Phi\left(\frac a{\sqrt9}\right)\right)=2\,(1-\Phi(0{,}924))=0{,}355.$$

**Sammenlign.** Sannsynligheten for at kursen er doblet *ved* tid 9, er halvparten: 0,178.

**Når gjelder dette?** Bare når eksponenten ikke har drift. Med et ledd $\mu t$ i eksponenten er nivået for $B_t$ skrått, og refleksjonsprinsippet kan ikke brukes direkte.
`.split(/^@/m).slice(1).forEach(x => {
  const i = x.indexOf('\n'), [, nr, tittel] = x.slice(0, i).match(/^(\S+) (.+)$/), [t, los] = x.slice(i + 1).split(/^--$/m), a = EKSEMPLER[nr] = EKSEMPLER[nr] || [];
  a.push({ id: `ex:${nr}:${a.length}`, nr: `${nr}.${a.length + 1}`, tittel, t: t.trim(), los: los.trim() });
});
