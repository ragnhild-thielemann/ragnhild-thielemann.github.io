/* Vanskelige oppgaver, ti per modul: B bevis (2), F finn feilen (2), K konstruer (1), M modellering (1), R sammensatt regning (3), E forklar (1).
   Format: @modul type nivå tittel, oppgavetekst, «? ledetekst = tall» for hvert svar, «! hint», linjen --, så løsningen med ett steg per avsnitt.
   Nye oppgaver legges sist i modulen, siden plassen er id-en. */
/* Leser oppgaver i formatet over. Nøkkelen etter @ er en modul eller et avsnitt (3.2). pre: første del av id-en. */
window.LESOPPG = (tekst, pre) => { const NAVN = { B: 'bevis', F: 'feil', K: 'konstruer', M: 'modell', R: 'sammensatt', E: 'forklar', T: 'tolk', S: 'sammenlign', U: 'usant' }, nr = {}, tall = s => { const [a, b] = s.split('/').map(Number); return b ? a / b : a; };
tekst.split(/^@/m).slice(1).forEach(x => {
  const i = x.indexOf('\n'), [, k, t, niva, tittel] = x.slice(0, i).match(/^(\S+) (\S) (\d) (.+)$/), [hode, los] = x.slice(i + 1).split(/^--$/m), l = hode.trim().split('\n'), steg = los.trim().split(/\n\n+/), sek = /\d/.test(k) ? k : undefined;
  const svar = l.filter(y => y.startsWith('? ')).map(y => { const k = y.lastIndexOf(' = '); return { l: y.slice(2, k), v: tall(y.slice(k + 3)) }; });
  nr[k] = (nr[k] || 0) + 1;
  OPPG.push({ id: `${pre}:${k}:${nr[k]}`, type: NAVN[t], niva: +niva, sek, kap: [sek ? Object.keys(QTEMA)[k.split('.')[0] - 1] : k], tittel, tekst: l.filter(y => !/^[?!] /.test(y)).join('\n'), svar: svar.length ? svar : undefined, hint: l.filter(y => y.startsWith('! ')).map(y => y.slice(2)), los: los.trim(), steg, hvorfor: '' });
}); };
LESOPPG(String.raw`
@grunnlag B 3 Bevis formelen for total varians
Vis at $\operatorname{Var}(X)=\mathbb E[\operatorname{Var}(X\mid Y)]+\operatorname{Var}(\mathbb E[X\mid Y])$ når $\mathbb E[X^2]<\infty$. Bruk bare total forventning og definisjonen av varians.
! Skriv $\operatorname{Var}(X\mid Y)=\mathbb E[X^2\mid Y]-(\mathbb E[X\mid Y])^2$.
! Regn ut de to leddene hver for seg, og se hva som forkortes når du legger dem sammen.
--
**Første ledd.** Ta forventning av $\operatorname{Var}(X\mid Y)=\mathbb E[X^2\mid Y]-(\mathbb E[X\mid Y])^2$. Total forventning gir $\mathbb E[\operatorname{Var}(X\mid Y)]=\mathbb E[X^2]-\mathbb E\big[(\mathbb E[X\mid Y])^2\big]$.

**Andre ledd.** La $Z=\mathbb E[X\mid Y]$. Da er $\operatorname{Var}(Z)=\mathbb E[Z^2]-(\mathbb E[Z])^2$.

**Bruk total forventning igjen.** $\mathbb E[Z]=\mathbb E[X]$, så $\operatorname{Var}(Z)=\mathbb E\big[(\mathbb E[X\mid Y])^2\big]-(\mathbb E[X])^2$.

**Legg sammen.** Leddet $\mathbb E\big[(\mathbb E[X\mid Y])^2\big]$ forsvinner, og $\mathbb E[X^2]-(\mathbb E[X])^2=\operatorname{Var}(X)$ står igjen. ∎
@grunnlag B 3 Bare eksponentialfordelingen er hukommelsesløs
La $T>0$ ha $\mathbb P(T>s+t\mid T>s)=\mathbb P(T>t)$ for alle $s,t\ge0$. Vis at $T$ er eksponentialfordelt.
! Sett $g(t)=\mathbb P(T>t)$. Hvilken ligning oppfyller $g$?
! Finn $g$ i brøker først, og bruk så at $g$ er avtagende.
--
**Funksjonalligning.** Med $g(t)=\mathbb P(T>t)$ sier antakelsen at $g(s+t)=g(s)g(t)$.

**Heltall og brøker.** $g(1)=g(\frac1n)^n$, så $g(\frac1n)=g(1)^{1/n}$. Da er $g(\frac mn)=g(1)^{m/n}$ for alle positive brøker.

**Mulige verdier av $g(1)$.** Er $g(1)=0$, er $g(\frac1n)=0$ for alle $n$, og da er $T=0$. Er $g(1)=1$, er $g(n)=1$ for alle $n$, og da er $T=\infty$. Begge deler er utelukket, så $0<g(1)<1$. Skriv $g(1)=e^{-\lambda}$ med $\lambda>0$.

**Alle reelle $t$.** Klem $t$ mellom brøker $r\le t\le r'$. Siden $g$ er avtagende, er $e^{-\lambda r'}\le g(t)\le e^{-\lambda r}$. La $r,r'\to t$, og få $g(t)=e^{-\lambda t}$. ∎
@grunnlag F 3 Snittfart og kjøretid
En bil kjører 60 km. Farten er 30 eller 90 km/t, like sannsynlig. En student skriver: «Forventet fart er 60 km/t, så forventet kjøretid er 1 time.» Finn feilen og den riktige forventningen.
? Timer = 4/3
! Kjøretiden er $60/V$. Er $\mathbb E[60/V]$ det samme som $60/\mathbb E[V]$?
--
**Feilen.** Studenten bruker $\mathbb E[g(V)]=g(\mathbb E[V])$. Det gjelder bare når $g$ er lineær, og $g(v)=60/v$ er ikke det.

**Riktig.** Kjøretiden er $\frac{60}{30}=2$ eller $\frac{60}{90}=\frac23$ time: $\mathbb E[T]=\frac12\cdot2+\frac12\cdot\frac23=\frac43$ time.

**Hvilken vei går feilen?** $60/v$ er konveks, og da er $\mathbb E[g(V)]\ge g(\mathbb E[V])$ (Jensens ulikhet). Studenten vil alltid få for kort tid.
@grunnlag F 3 En sum er ikke et produkt
$N\sim\text{Poisson}(4)$, og $X_i$ har forventning 10 og standardavvik 3, alt uavhengig. En student skriver $S=\sum_{i=1}^NX_i=N\cdot X$ og får $\operatorname{Var}(S)=\mathbb E[N^2]\,\mathbb E[X^2]-40^2=20\cdot109-1600=580$. Hva er galt, og hva er riktig varians?
? Var(S) = 436
! Er alle leddene i summen det samme tallet?
--
**Feilen.** $N\cdot X$ betyr at *samme* $X$ legges sammen $N$ ganger. I summen er det $N$ *ulike*, uavhengige trekninger. Forventningen blir den samme, men ikke variansen.

**Riktig, ved total varians.** Gitt $N$ er variansen $9N$ og forventningen $10N$. Da er $\operatorname{Var}(S)=\mathbb E[9N]+\operatorname{Var}(10N)=36+400=436$.

**Kontroll.** For Poisson er svaret $\lambda\,\mathbb E[X^2]=4\cdot109=436$ ✓.

**Hvorfor blir studentens svar større?** Når alle leddene er like, slår avvikene aldri hverandre ut.
@grunnlag K 3 Lik betinget forventning, men avhengige
Konstruer $X$ og $Y$ slik at $\mathbb E[X\mid Y]=\mathbb E[X]$, men $X$ og $Y$ er avhengige. Vis begge deler. Hva sier eksempelet om kovariansen?
! La $Y$ styre spredningen til $X$, ikke snittet.
--
**Et eksempel.** La $Y$ være 1 eller 2 med $\frac12$ hver. Kast en rettferdig mynt, og la $X=Y$ ved kron og $X=-Y$ ved mynt.

**Betinget forventning.** $\mathbb E[X\mid Y=y]=\frac12y-\frac12y=0$ for begge verdiene. Altså er $\mathbb E[X\mid Y]=0=\mathbb E[X]$.

**Avhengige.** $\mathbb P(X=2\mid Y=1)=0$, men $\mathbb P(X=2)=\frac14$.

**Kovariansen.** $\mathbb E[XY]=\mathbb E[Y\,\mathbb E[X\mid Y]]=0$, så $\operatorname{Cov}(X,Y)=0$. Vi har rekkefølgen: uavhengig ⇒ $\mathbb E[X\mid Y]$ konstant ⇒ ukorrelert, og ingen av pilene kan snus.
@grunnlag M 4 Forsikring med egenandel
Antall skader i et år er Poisson(5). Hver skade er eksponentialfordelt med forventning 40 (tusen kr). Egenandelen er 10, så selskapet betaler $(X-10)^+$. Finn forventning og standardavvik for årlig utbetaling.
? Forventning = 155.7602
? Standardavvik = 111.627
! Hvor sannsynlig er det at en skade overstiger egenandelen, og hvordan er det overskytende fordelt da?
! For en Poissonsum er variansen $\lambda\,\mathbb E[U^2]$.
--
**Én utbetaling.** $U=(X-10)^+$. Skaden er over 10 med sannsynlighet $e^{-10/40}=e^{-0{,}25}=0{,}7788$. Etter hukommelsesløsheten er det overskytende da $\text{Exp}$ med forventning 40.

**Momenter.** $\mathbb E[U]=0{,}7788\cdot40=31{,}15$ og $\mathbb E[U^2]=0{,}7788\cdot2\cdot40^2=2492{,}2$.

**Årssummen.** $\mathbb E[S]=5\cdot31{,}15=155{,}8$.

**Spredning.** $\operatorname{Var}(S)=5\cdot2492{,}2=12\,461$, og standardavviket er $111{,}6$.

**En annen vei.** Utbetalingene over 0 er en uttynnet Poisson med forventning $5\cdot0{,}7788$, og hver er $\text{Exp}$ med forventning 40. Det gir de samme tallene.
@grunnlag R 3 Største av et tilfeldig antall
$U_1,U_2,\dots$ er uavhengige og uniforme på $[0,1]$. $N$ er antall myntkast til og med første kron. La $M=\max(U_1,\dots,U_N)$. Finn $\mathbb P(M\le\frac12)$ og $\mathbb E[M]$.
? P(M ≤ 1/2) = 1/3
? E[M] = 0.613706
! Gitt $N=n$ er $\mathbb P(M\le x)=x^n$. Hvilken kjent funksjon er $\mathbb E[x^N]$?
! $\mathbb E[M]=\int_0^1\mathbb P(M>x)\,dx$.
--
**Betinge på $N$.** $\mathbb P(M\le x\mid N=n)=x^n$, så $\mathbb P(M\le x)=\mathbb E[x^N]=G_N(x)$.

**Genererende funksjon.** $G_N(x)=\sum_{n\ge1}\frac{x^n}{2^n}=\frac{x/2}{1-x/2}=\frac x{2-x}$.

**Første svar.** $x=\frac12$: $\frac{1/2}{3/2}=\frac13$.

**Forventningen.** $\mathbb P(M>x)=1-\frac x{2-x}=\frac{2-2x}{2-x}=2-\frac2{2-x}$.

**Integrer.** $\mathbb E[M]=\int_0^1\left(2-\frac2{2-x}\right)dx=2-2\ln2=0{,}614$.
@grunnlag R 3 En mynt med ukjent sannsynlighet
Sannsynligheten $p$ for kron er trukket uniformt på $[0,1]$. Mynten kastes til første kron, i kast nummer $X$. Finn $\mathbb P(X>3)$, sannsynligheten for at $p>\frac12$ gitt at første kast ble mynt, og $\mathbb E[X]$.
? P(X > 3) = 1/4
? P(p > 1/2 | mynt) = 1/4
! Betinge på $p$: $\mathbb P(X>n\mid p)=(1-p)^n$.
! For $\mathbb E[X]$: Bruk $\sum_{n\ge0}\mathbb P(X>n)$.
--
**Halen.** $\mathbb P(X>n)=\int_0^1(1-p)^n\,dp=\frac1{n+1}$. For $n=3$ er det $\frac14$.

**Etter én mynt.** Tettheten til $p$ er proporsjonal med $1-p$, altså $2(1-p)$. Da er $\mathbb P(p>\frac12\mid\text{mynt})=\int_{1/2}^12(1-p)\,dp=\frac14$.

**Forventningen.** $\mathbb E[X]=\sum_{n\ge0}\frac1{n+1}=\infty$.

**Hvordan kan det skje?** For hver $p>0$ er forventningen $\frac1p$, altså endelig. Men $\int_0^1\frac1p\,dp$ divergerer. Mynter med svært liten $p$ er sjeldne, men gir enormt lange ventetider.

**Merk.** Kastene er uavhengige gitt $p$, men ikke uten den: Etter én mynt er neste kast oftere mynt.
@grunnlag R 3 Når summen er kjent
$X\sim\text{Poisson}(2)$ og $Y\sim\text{Poisson}(3)$ er uavhengige. Finn fordelingen til $X$ gitt $X+Y=n$. Regn ut $\mathbb E[X\mid X+Y=10]$, og kontroller formelen for total varians.
? E[X | X+Y=10] = 4
? Var(E[X | X+Y]) = 0.8
! Sett opp $\mathbb P(X=k,Y=n-k)/\mathbb P(X+Y=n)$.
--
**Brøken.** $\dfrac{e^{-2}\frac{2^k}{k!}\,e^{-3}\frac{3^{n-k}}{(n-k)!}}{e^{-5}\frac{5^n}{n!}}=\binom nk\left(\frac25\right)^k\left(\frac35\right)^{n-k}$.

**Fordelingen.** $X$ gitt $X+Y=n$ er binomisk$(n;0{,}4)$. For $n=10$ er forventningen 4.

**Variansen mellom gruppene.** $\mathbb E[X\mid S]=0{,}4S$ med $S\sim\text{Poisson}(5)$, så $\operatorname{Var}(0{,}4S)=0{,}16\cdot5=0{,}8$.

**Variansen innenfor.** $\mathbb E[0{,}24S]=1{,}2$.

**Kontroll.** $0{,}8+1{,}2=2=\operatorname{Var}(X)$ ✓.
@grunnlag E 3 Hvorfor er betinget forventning den beste gjetningen?
Du skal gjette $X$ etter å ha sett $Y$, og straffen er kvadratet av feilen. Forklar hvorfor ingen funksjon $g(Y)$ slår $\mathbb E[X\mid Y]$. Hva er den minste forventede straffen?
! Skriv $X-g(Y)=(X-\mathbb E[X\mid Y])+(\mathbb E[X\mid Y]-g(Y))$ og kvadrer.
--
**Del feilen i to.** La $Z=\mathbb E[X\mid Y]$. Da er $X-g(Y)=(X-Z)+(Z-g(Y))$.

**Kryssleddet er null.** $Z-g(Y)$ er en funksjon av $Y$. Betinge på $Y$: $\mathbb E[(X-Z)(Z-g(Y))\mid Y]=(Z-g(Y))\,\mathbb E[X-Z\mid Y]=0$.

**Da er** $\mathbb E[(X-g(Y))^2]=\mathbb E[(X-Z)^2]+\mathbb E[(Z-g(Y))^2]$. Det andre leddet er aldri negativt og er 0 når $g(Y)=Z$.

**Minste straff** er $\mathbb E[(X-Z)^2]=\mathbb E[\operatorname{Var}(X\mid Y)]$. Det er den usikkerheten $Y$ ikke kan fjerne.
@markovkjeder B 3 Bevis Chapman–Kolmogorov
Vis at $p_{ij}^{(m+n)}=\sum_kp_{ik}^{(m)}p_{kj}^{(n)}$. Marker nøyaktig hvor du bruker Markovegenskapen og hvor du bruker tidshomogenitet.
! Del opp etter hvor kjeden er ved tid $m$.
--
**Total sannsynlighet.** $\mathbb P(X_{m+n}=j\mid X_0=i)=\sum_k\mathbb P(X_{m+n}=j,X_m=k\mid X_0=i)$.

**Multiplikasjonsregelen.** Hvert ledd er $\mathbb P(X_m=k\mid X_0=i)\,\mathbb P(X_{m+n}=j\mid X_m=k,X_0=i)$. Ledd der den første faktoren er 0, faller bort.

**Markovegenskapen.** Her kan $X_0=i$ strykes: $\mathbb P(X_{m+n}=j\mid X_m=k,X_0=i)=\mathbb P(X_{m+n}=j\mid X_m=k)$.

**Tidshomogenitet.** $\mathbb P(X_{m+n}=j\mid X_m=k)=\mathbb P(X_n=j\mid X_0=k)=p_{kj}^{(n)}$.

**Sett sammen.** Summen blir $\sum_kp_{ik}^{(m)}p_{kj}^{(n)}$. Det er element $(i,j)$ i $P^mP^n$. ∎
@markovkjeder B 3 Egenverdiene til en overgangsmatrise
La $P$ være en endelig overgangsmatrise. Vis at 1 er en egenverdi, og at alle egenverdier har $|\lambda|\le1$. Vis også at er $p_{ii}>\frac12$ for alle $i$, kan ingen egenverdi være 0.
! Se på komponenten i egenvektoren med størst absoluttverdi.
! Til siste del: Anta $Pv=0$, og se på den samme komponenten.
--
**Egenverdi 1.** Radene summerer til 1, så $P\mathbf 1=\mathbf 1$ der $\mathbf 1$ er kolonnen av enere.

**Øvre grense.** La $Pv=\lambda v$, og velg $i$ slik at $|v_i|$ er størst. Da er $|\lambda||v_i|=\left|\sum_jp_{ij}v_j\right|\le\sum_jp_{ij}|v_j|\le|v_i|$.

**Del på $|v_i|>0$.** Det gir $|\lambda|\le1$.

**Siste del.** Anta $Pv=0$ med $v\ne0$ og samme valg av $i$. Da er $p_{ii}|v_i|=\left|\sum_{j\ne i}p_{ij}v_j\right|\le(1-p_{ii})|v_i|$.

**Motsigelse.** Det gir $p_{ii}\le1-p_{ii}$, altså $p_{ii}\le\frac12$. Derfor kan ikke 0 være en egenverdi. ∎
@markovkjeder F 3 Hva Markovegenskapen ikke sier
En student skriver: «Gitt at $X_1\in A$, er $X_2$ uavhengig av $X_0$.» Vis med kjeden på $\{1,2,3\}$ der $1\to2$, $2\to1$ og $3\to3$ (alle med sannsynlighet 1) at det er feil. Bruk $A=\{2,3\}$.
? P(X₂=1 | X₁∈A, X₀=1) = 1
? P(X₂=1 | X₁∈A, X₀=3) = 0
! Hva vet du om $X_1$ når du i tillegg får vite $X_0$?
--
**Start i 1.** Da er $X_1=2$, som ligger i $A$, og $X_2=1$. Sannsynligheten er 1.

**Start i 3.** Da er $X_1=3$, som også ligger i $A$, og $X_2=3$. Sannsynligheten er 0.

**Feilen.** Markovegenskapen krever at du kjenner *nøyaktig* hvor kjeden er: $X_1=i$. Vet du bare at $X_1\in A$, forteller $X_0$ noe om hvor i $A$ kjeden er, og det påvirker $X_2$.

**Når holder påstanden?** Når alle tilstandene i $A$ har samme rad i $P$. Da spiller det ingen rolle hvor i $A$ kjeden er.
@markovkjeder F 3 Feil likevekt i formelen
$p_{12}=0{,}3$ og $p_{21}=0{,}2$. En student skriver $p_{11}^{(n)}=0{,}6+0{,}4\cdot0{,}5^n$. Vis med $n=1$ at det er galt, finn feilen og regn ut $p_{11}^{(4)}$.
? p₁₁⁽⁴⁾ = 0.4375
! Hva skal $p_{11}^{(1)}$ være?
--
**Test med $n=1$.** Formelen gir $0{,}6+0{,}2=0{,}8$, men $p_{11}=1-0{,}3=0{,}7$. Altså galt. Testen med $n=0$ avslører ikke feilen, for der gir formelen 1.

**Feilen.** Studenten har brukt $\frac{p_{12}}{p_{12}+p_{21}}=0{,}6$ som likevekt i 1. Det er andelen tid i **2**. Kjeden er mest der den sjelden går *fra*.

**Riktig.** $\pi_1=\frac{0{,}2}{0{,}5}=0{,}4$, så $p_{11}^{(n)}=0{,}4+0{,}6\cdot0{,}5^n$. Kontroll: $n=1$ gir $0{,}7$ ✓.

**Svar.** $0{,}4+0{,}6\cdot0{,}0625=0{,}4375$.
@markovkjeder K 3 Bygg matriser med bestemte egenskaper
Finn overgangsmatriser der a) $P^2=P$, men radene ikke er like og $P\ne I$, b) $P^2=I$, men $P\ne I$, c) $P^3=I$, men $P\neq I$. Beskriv hva kjedene gjør.
! a) La kjeden glemme alt på ett steg, men bare innenfor sin egen gruppe.
--
**a)** $\begin{pmatrix}\frac12&\frac12&0\\\frac12&\frac12&0\\0&0&1\end{pmatrix}$. Innenfor $\{1,2\}$ er kjeden i likevekt etter ett steg, og 3 er absorberende. Flere steg endrer ingenting.

**Hvorfor er radene ulike?** Det er to lukkede klasser. Hadde kjeden vært irredusibel med $P^2=P$, ville $P^n=P$ og alle radene vært $\pi$.

**b)** $\begin{pmatrix}0&1\\1&0\end{pmatrix}$. Kjeden bytter i hvert steg og er tilbake etter to.

**c)** Ringen $1\to2\to3\to1$ med sannsynlighet 1. Den er tilbake etter tre steg.

**Felles for b) og c).** En overgangsmatrise med $P^n=I$ må være en permutasjon. All tilfeldighet ville ellers gjort det umulig å komme sikkert tilbake.
@markovkjeder M 3 Tennis fra 40–40
Ved 40–40 vinner den som først leder med to poeng. Serveren vinner hvert poeng med sannsynlighet 0,6. Sett opp en Markovkjede, og finn sannsynligheten for at serveren vinner gamet og forventet antall poeng som gjenstår.
? P(server vinner) = 0.692308
? Poeng = 3.846154
! Tilstandene er stillingen: likt, fordel server, fordel mottaker, og to sluttilstander.
! Etter to poeng er enten gamet slutt, eller stillingen er lik igjen.
--
**Tilstander.** $L$ (likt), $S$ (fordel server), $M$ (fordel mottaker), og de absorberende «server vant» og «mottaker vant». $L\to S$ med 0,6 og $L\to M$ med 0,4. Fra $S$: seier med 0,6, ellers $L$. Fra $M$: $L$ med 0,6, ellers tap.

**To poeng om gangen.** Server vinner begge med $0{,}36$, mottaker med $0{,}16$, og stillingen er lik igjen med $0{,}48$.

**Sannsynligheten.** $h=0{,}36+0{,}48h$ gir $h=\frac{0{,}36}{0{,}52}=0{,}692$.

**Forventet antall poeng.** $k=2+0{,}48k$ gir $k=\frac2{0{,}52}=3{,}85$.

**Tolkning.** 60 % per poeng blir til 69 % per game. Regelen om to poengs ledelse forsterker forskjellen.
@markovkjeder R 3 Hvor startet kjeden?
$p_{12}=0{,}2$ og $p_{21}=0{,}4$. Startpunktet er like sannsynlig 1 som 2. Du observerer $X_5=1$. Hva er sannsynligheten for at $X_0=1$?
? P(X₀=1 | X₅=1) = 0.50385
! Finn $p_{11}^{(5)}$ og $p_{21}^{(5)}$ med egenverdien $1-0{,}2-0{,}4$.
--
**Formelen.** $\pi_1=\frac{0{,}4}{0{,}6}=\frac23$ og $\lambda=0{,}4$. Da er $\lambda^5=0{,}01024$.

**Fremover fra hver start.** $p_{11}^{(5)}=\frac23+\frac13\cdot0{,}01024=0{,}67008$ og $p_{21}^{(5)}=\frac23(1-0{,}01024)=0{,}65984$.

**Bayes.** Startsannsynlighetene er like og forkortes: $\dfrac{0{,}67008}{0{,}67008+0{,}65984}=0{,}504$.

**Tolkning.** Etter bare fem steg er nesten all informasjon om starten borte. Det er konvergens mot likevekt sett bakfra.
@markovkjeder R 3 Fem kuler i fire bokser
Fem kuler kastes én om gangen i fire bokser, uavhengig og uniformt. La $X_n$ være antall bokser som har minst én kule. Sett opp kjeden, og finn sannsynligheten for at ingen boks er tom til slutt.
? P(X₅=4) = 0.234375
! Fra $k$ fylte bokser er sjansen for å treffe en ny $\frac{4-k}4$.
! Kjeden starter i 1 etter første kule. Én av de fire neste kulene må treffe en fylt boks.
--
**Overganger.** $p_{k,k}=\frac k4$ og $p_{k,k+1}=\frac{4-k}4$. Etter første kule er $X_1=1$.

**Hva må skje?** Fra 1 til 4 på fire steg: tre steg opp og ett steg der kjeden står stille.

**Stegene opp** gir uansett faktoren $\frac34\cdot\frac24\cdot\frac14=\frac6{64}$.

**Stå stille** kan skje i 1, 2, 3 eller 4: $\frac14+\frac24+\frac34+\frac44$. Står den stille i 4, er alt allerede fylt. Summen er $\frac{10}4$.

**Svar.** $\frac6{64}\cdot\frac{10}4=\frac{60}{256}=0{,}234$. Kontroll med telling: $\frac{240}{4^5}=0{,}234$ ✓.
@markovkjeder R 4 Ukedager og helg
På hverdager følger en kjede matrisen $A=\begin{pmatrix}0{,}9&0{,}1\\0{,}5&0{,}5\end{pmatrix}$, og i helgen $B=\begin{pmatrix}0{,}4&0{,}6\\0{,}2&0{,}8\end{pmatrix}$. Den er i 1 mandag morgen. Finn sannsynligheten for at den er i 1 mandagen etter (fem steg med $A$, så to med $B$).
? Sannsynlighet = 0.273402
! Kjeden er ikke tidshomogen, men Chapman–Kolmogorov gjelder fortsatt: Matrisen for uken er $A^5B^2$. Rekkefølgen betyr noe.
! Bruk $\pi_1+(1-\pi_1)\lambda^n$ for hver av matrisene.
--
**Hverdagene.** For $A$ er $\pi_1=\frac{0{,}5}{0{,}6}=\frac56$ og $\lambda=0{,}4$: $(A^5)_{11}=\frac56+\frac16\cdot0{,}01024=0{,}83504$.

**Helgen.** For $B$ er $\pi_1=\frac{0{,}2}{0{,}8}=0{,}25$ og $\lambda=0{,}2$: $(B^2)_{11}=0{,}25+0{,}75\cdot0{,}04=0{,}28$ og $(B^2)_{21}=0{,}25\cdot0{,}96=0{,}24$.

**Sett sammen.** $0{,}83504\cdot0{,}28+0{,}16496\cdot0{,}24=0{,}23381+0{,}03959=0{,}2734$.

**I det lange løp** er kjeden sett hver mandag en vanlig, homogen Markovkjede med matrisen $A^5B^2$. Fordelingen på mandager konvergerer, men den er ulik fordelingen på lørdager.
@markovkjeder E 3 Par av naboverdier
$(X_n)$ er en Markovkjede med matrise $P$ og invariant fordeling $\pi$. Forklar hvorfor $Z_n=(X_n,X_{n+1})$ også er en Markovkjede. Finn overgangene og den invariante fordelingen. Hvorfor er dette nyttig?
! Hvilken del av $Z_n$ trenger du for å finne $Z_{n+1}$?
--
**Markov.** $Z_{n+1}=(X_{n+1},X_{n+2})$. Første koordinat kjenner vi fra $Z_n$. Den andre avhenger bare av $X_{n+1}$. Altså er $Z_n$ nok.

**Overganger.** Fra $(i,j)$ går kjeden til $(j,k)$ med sannsynlighet $p_{jk}$, og til ingen andre par.

**Invariant fordeling.** I likevekt er $\mathbb P(X_n=i,X_{n+1}=j)=\pi_ip_{ij}$. Kontroll: $\sum_i\pi_ip_{ij}\cdot p_{jk}=\pi_jp_{jk}$ ✓.

**Nytte.** Ergodeteoremet brukt på $Z_n$ gir andelen *overganger* fra $i$ til $j$, nemlig $\pi_ip_{ij}$. Dermed kan vi regne på kostnader som påløper når kjeden hopper, ikke bare når den er et sted.
@treffetider B 4 Hvorfor den minste løsningen?
La $h_i=\mathbb P_i(H^A<\infty)$. La $x\ge0$ oppfylle $x_i=1$ for $i\in A$ og $x_i=\sum_jp_{ij}x_j$ for $i\notin A$. Vis ved induksjon at $x_i\ge\mathbb P_i(H^A\le n)$ for alle $n$, og konkluder.
! Hva er $\mathbb P_i(H^A\le0)$?
! For $i\notin A$ er $\mathbb P_i(H^A\le n+1)=\sum_jp_{ij}\mathbb P_j(H^A\le n)$.
--
**Start, $n=0$.** $\mathbb P_i(H^A\le0)$ er 1 for $i\in A$ og 0 ellers. Siden $x_i=1$ på $A$ og $x\ge0$, stemmer det.

**Induksjonssteget.** Anta $x_j\ge\mathbb P_j(H^A\le n)$ for alle $j$. For $i\in A$ er begge sider 1.

**For $i\notin A$** må kjeden ta minst ett steg: $\mathbb P_i(H^A\le n+1)=\sum_jp_{ij}\,\mathbb P_j(H^A\le n)\le\sum_jp_{ij}x_j=x_i$.

**La $n\to\infty$.** Hendelsene $\{H^A\le n\}$ vokser mot $\{H^A<\infty\}$, så $x_i\ge h_i$.

**Konklusjon.** $h$ er selv en løsning (førstestegsanalyse) og ligger under alle andre ikke-negative løsninger. Altså er den den minste. ∎
@treffetider B 4 Endelig kjede gir endelig forventning
En endelig kjede kan nå $A$ fra alle tilstander. Vis at $\mathbb E_i[H^A]<\infty$ for alle $i$.
! Finn $N$ og $\varepsilon>0$ slik at sannsynligheten for å nå $A$ innen $N$ steg er minst $\varepsilon$ fra enhver start.
! Bruk $\mathbb E[H]=\sum_{n\ge0}\mathbb P(H>n)$, og del summen i blokker på $N$.
--
**En felles sjanse.** Fra hver $i$ finnes $n_i$ med $\mathbb P_i(H^A\le n_i)>0$. Det er endelig mange tilstander. La $N$ være den største $n_i$ og $\varepsilon$ den minste av $\mathbb P_i(H^A\le N)$. Da er $\varepsilon>0$.

**Blokker.** Uansett hvor kjeden er etter $N$ steg, er sjansen for å unngå $A$ i de $N$ neste høyst $1-\varepsilon$. Markovegenskapen gir $\mathbb P_i(H^A>kN)\le(1-\varepsilon)^k$.

**Summer.** $\mathbb E_i[H^A]=\sum_{n\ge0}\mathbb P_i(H^A>n)\le\sum_{k\ge0}N\,\mathbb P_i(H^A>kN)\le N\sum_{k\ge0}(1-\varepsilon)^k=\frac N\varepsilon<\infty$. ∎

**Hvor brukes endelighet?** I at $\varepsilon$ er et minimum av endelig mange positive tall. På $\mathbb Z$ kan sjansene gå mot 0, og da kan påstanden svikte.
@treffetider F 3 Feil valg av løsning
En gange på $\{0,1,2,\dots\}$ går opp med 0,6 og ned med 0,4, og 0 er absorberende. En student finner den generelle løsningen $h_i=A+B\left(\frac23\right)^i$, setter $h_0=1$ og velger $B=0$, «siden $h_i=1$ oppfyller ligningene». Finn feilen og $h_3$.
? h₃ = 8/27
! Hvilken av løsningene med $h_0=1$ og $h\ge0$ er minst?
--
**Alle løsninger.** $h_0=1$ gir $A=1-B$, så $h_i=1-B+B\left(\frac23\right)^i$.

**Kravet $h\ge0$.** Når $i\to\infty$, går $h_i\to1-B$. Derfor må $B\le1$.

**Minst mulig.** $h_i=1-B\left(1-\left(\frac23\right)^i\right)$ er minst når $B$ er størst, altså $B=1$.

**Svar.** $h_i=\left(\frac23\right)^i$ og $h_3=\frac8{27}=0{,}296$.

**Feilen.** Studenten sjekket at $h=1$ er *en* løsning, men ikke at den er den *minste*. På et endelig tilstandsrom der alle når randen, er løsningen entydig, og da oppstår ikke problemet.
@treffetider F 4 Tid gitt at du vinner
Symmetrisk gange på $\{0,1,2,3\}$ fra 1, med stopp i 0 og 3. En student sier: «Forventet varighet er $1\cdot2=2$, så de gangene jeg når 3, tar det i snitt 2 steg.» Finn riktig forventet varighet gitt at 3 nås.
? E[T | når 3] = 8/3
! Gitt at 3 nås, er overgangene annerledes: $\hat p_{ij}=p_{ij}\frac{h_j}{h_i}$ med $h_i=\mathbb P_i(\text{når }3)$.
--
**Feilen.** 2 er snittet over *alle* spill, også de raske tapene. Vinnerbanene må lenger og tar mer tid.

**Finn $h$.** $h_1=\frac13$, $h_2=\frac23$ og $h_3=1$.

**Betingede overganger.** $\hat p_{12}=\frac12\cdot\frac{2/3}{1/3}=1$. $\hat p_{21}=\frac12\cdot\frac{1/3}{2/3}=\frac14$ og $\hat p_{23}=\frac12\cdot\frac1{2/3}=\frac34$.

**Forventet tid.** $k_1=1+k_2$ og $k_2=1+\frac14k_1$ gir $k_1=2+\frac14k_1$, så $k_1=\frac83$.

**Kontroll.** Gitt tap: Fra 1 er tilsvarende tid $\frac53$. Snittet er $\frac13\cdot\frac83+\frac23\cdot\frac53=\frac{18}9=2$ ✓.
@treffetider K 3 Sikker, men uendelig lang ventetid
Konstruer en Markovkjede og en tilstand som nås med sannsynlighet 1, men der forventet treffetid er uendelig. Ikke bruk den symmetriske gangen på $\mathbb Z$.
! La kjeden først hoppe til et tilfeldig sted, og så gå ett steg ned om gangen.
! Velg en fordeling på heltallene med uendelig forventning.
--
**Kjeden.** Tilstandene er «start» og $0,1,2,\dots$. Fra start hopper den til $n\ge1$ med sannsynlighet $\frac1{n(n+1)}$. Fra $n\ge1$ går den alltid til $n-1$. 0 er absorberende.

**Er det en fordeling?** $\sum_{n\ge1}\frac1{n(n+1)}=\sum\left(\frac1n-\frac1{n+1}\right)=1$ ✓.

**Når 0 sikkert.** Etter hoppet til $n$ bruker kjeden nøyaktig $n$ steg.

**Forventet tid.** $1+\sum_{n\ge1}n\cdot\frac1{n(n+1)}=1+\sum_{n\ge1}\frac1{n+1}=\infty$.

**Kan dette skje i en endelig kjede?** Nei. Der er forventet tid alltid endelig når målet kan nås fra alle tilstander.
@treffetider M 3 Slanger og stiger
Du starter på felt 0 og flytter 1 eller 2 felt etter et myntkast. Lander du på felt 1, går en stige rett til 4. Lander du på 3, går en slange rett til 0. Du er i mål på felt 5 eller lenger. Hva er forventet antall kast?
? Kast = 3
! Du kan bare stå på 0, 2 og 4 når du skal kaste.
--
**Tilstander.** Felt 1 og 3 forlates med en gang, så du kaster bare fra 0, 2 og 4.

**Fra 4.** Både 1 og 2 gir mål: $k_4=1$.

**Fra 2.** 1 gir felt 3 og slangen til 0. 2 gir felt 4: $k_2=1+\frac12k_0+\frac12\cdot1=1{,}5+\frac12k_0$.

**Fra 0.** 1 gir stigen til 4. 2 gir felt 2: $k_0=1+\frac12\cdot1+\frac12k_2=1{,}5+0{,}75+\frac14k_0$.

**Løs.** $\frac34k_0=2{,}25$, så $k_0=3$ (og $k_2=3$).
@treffetider R 3 Kappløp mellom to mønstre
En mynt kastes til enten KKM eller MKK dukker opp (K er kron). Finn sannsynligheten for at MKK kommer først. Begge mønstrene har samme forventede ventetid når de er alene, 8 kast. Hvordan kan det da være så skjevt?
? P(MKK først) = 3/4
! Hva må skje i de to første kastene for at KKM skal ha en sjanse?
--
**Starter det med KK,** kan MKK ikke komme før den første mynten. Men idet den kommer, er KKM fullført. KKM vinner da sikkert.

**Ellers** er minst ett av de to første kastene mynt. For at KKM skal dukke opp, må det komme to kron på rad, og rett før de to står det en mynt. Da er MKK allerede fullført.

**Svar.** $\mathbb P(\text{MKK først})=1-\frac14=\frac34$.

**Lik ventetid, ulik sjanse.** Ventetiden sier noe om hvert mønster *alene*. I et kappløp betyr det noe hvordan de overlapper: Slutten på MKK er begynnelsen på KKM, så KKM får nesten alltid MKK foran seg.
@treffetider R 4 Besøke alle på en ring
En symmetrisk gange går på en ring med 5 noder. Hva er forventet antall steg til alle nodene er besøkt?
? Steg = 10
! De besøkte nodene er alltid et sammenhengende intervall. Hvor i intervallet står kjeden når det nettopp er blitt utvidet?
! Bruk varigheten i spillerens ruin.
--
**Tilstanden.** De besøkte nodene danner en sammenhengende bue. Når buen nettopp har fått $k$ noder, står gangen i den ene enden.

**Neste nye node.** Den må ut av buen. Avstanden er 1 til den ene siden og $k$ til den andre. Forventet tid er $1\cdot k=k$ steg (rettferdig spill).

**Summer.** Fra 1 til 5 besøkte noder: $1+2+3+4=10$.

**Generelt.** For $n$ noder er svaret $\frac{n(n-1)}2$.
@treffetider R 4 Varians til en ventetid
$T$ er antall myntkast til to kron på rad. Du vet kanskje at $\mathbb E[T]=6$. Finn $\operatorname{Var}(T)$.
? Var(T) = 22
! La $s_i=\mathbb E_i[T^2]$. Ett steg gir $T=1+T'$, så $\mathbb E[T^2]=1+2\,\mathbb E[T']+\mathbb E[T'^2]$.
--
**Tilstander.** $a$: siste kast ga ingen hjelp. $b$: siste kast var kron. Forventningene er $k_a=6$ og $k_b=4$, siden $k_b=1+\frac12k_a$.

**Andremomentet fra $a$.** $s_a=1+2\left(\frac12\cdot6+\frac12\cdot4\right)+\frac12s_a+\frac12s_b=11+\frac12s_a+\frac12s_b$.

**Fra $b$.** Kron avslutter: $s_b=1+2\cdot\frac12\cdot6+\frac12s_a=7+\frac12s_a$.

**Løs.** $s_a=11+3{,}5+\frac34s_a$ gir $s_a=58$.

**Variansen.** $58-36=22$. Standardavviket er 4,7, så ventetiden varierer nesten like mye som snittet.
@treffetider E 3 Doble til du vinner
En spiller satser 1 kr på mynt og kron, dobler innsatsen etter hvert tap og stopper ved første gevinst. «Jeg vinner alltid 1 kr til slutt», sier hun. Forklar hva som er riktig, og hva som går galt når hun bare har 127 kr.
? P(taper alt) = 1/128
! Hvor mange tap på rad tåler hun?
--
**Det riktige.** Med uendelig mye penger vinner hun før eller siden med sannsynlighet 1. Tapene $1+2+\dots+2^{n-1}=2^n-1$ dekkes av gevinsten $2^n$, og hun sitter igjen med 1 kr.

**Med 127 kr** kan hun tape $1+2+4+\dots+64=127$, altså 7 ganger på rad. Det skjer med sannsynlighet $\left(\frac12\right)^7=\frac1{128}$.

**Forventet gevinst.** $\frac{127}{128}\cdot1-\frac1{128}\cdot127=0$. Spillet er fortsatt rettferdig.

**Forklaringen.** Strategien bytter mange små gevinster mot et sjeldent, stort tap. Argumentet for «alltid» krever ubegrenset kapital, for forventet innsats i den siste runden er uendelig.
@rekurrens B 4 Rekurrens er en klasseegenskap
Vis at når $i\leftrightarrow j$ og $i$ er rekurrent, er $j$ også rekurrent. Bruk kriteriet $\sum_np_{ii}^{(n)}=\infty$.
! Velg $r$ og $s$ med $p_{ji}^{(r)}>0$ og $p_{ij}^{(s)}>0$.
--
**Veier begge veier.** Siden $i\leftrightarrow j$, finnes $r,s$ med $p_{ji}^{(r)}>0$ og $p_{ij}^{(s)}>0$.

**En nedre grense.** En måte å gå fra $j$ til $j$ på $r+n+s$ steg er å gå via $i$ to ganger. Chapman–Kolmogorov gir $p_{jj}^{(r+n+s)}\ge p_{ji}^{(r)}\,p_{ii}^{(n)}\,p_{ij}^{(s)}$.

**Summer over $n$.** $\sum_np_{jj}^{(r+n+s)}\ge p_{ji}^{(r)}p_{ij}^{(s)}\sum_np_{ii}^{(n)}=\infty$.

**Konklusjon.** $\sum_mp_{jj}^{(m)}=\infty$, så $j$ er rekurrent. ∎

**Følge.** Transiens er også en klasseegenskap: Var $j$ rekurrent og $i$ transient, ville samme argument med byttede roller gitt en motsigelse.
@rekurrens B 4 Endelig og lukket gir rekurrent
Vis at alle tilstandene i en endelig, lukket kommuniserende klasse $C$ er rekurrente.
! Kjeden er i $C$ for alltid, og $C$ har endelig mange tilstander. Hva må gjelde for minst én av dem?
--
**Kjeden forlater aldri $C$.** Start i $C$. Det totale antallet besøk i $C$ er uendelig, siden kjeden er der ved hvert tidspunkt.

**Minst én besøkes uendelig ofte.** Uendelig mange besøk fordelt på endelig mange tilstander gjør at minst én av dem besøkes uendelig mange ganger. Derfor finnes $i\in C$ som besøkes uendelig ofte med positiv sannsynlighet.

**Den er rekurrent.** En transient tilstand besøkes bare endelig mange ganger med sannsynlighet 1. Altså er $i$ rekurrent.

**Resten av klassen.** Rekurrens er en klasseegenskap, så alle i $C$ er rekurrente. ∎

**Hvor svikter beviset for en uendelig klasse?** Kjeden kan være i $C$ for alltid og likevel besøke hver enkelt tilstand bare endelig mange ganger, som gangen på $\mathbb Z$ med drift.
@rekurrens F 4 «Det er alltid en sjanse for å komme tilbake»
Fra $k=0,1,2,\dots$ går kjeden til 0 med sannsynlighet $\frac1{(k+2)^2}$ og ellers til $k+1$. En student sier: «I hvert steg er det en positiv sjanse for å gå til 0, så retur er sikker.» Finn retursannsynligheten.
? f₀ = 1/2
! Regn ut sannsynligheten for aldri å gå til 0. $1-\frac1{m^2}=\frac{(m-1)(m+1)}{m^2}$.
--
**Feilen.** Positive sjanser som blir raskt mindre, er ikke nok. Det avgjørende er om produktet av sjansene for *ikke* å gå tilbake går mot 0.

**Aldri tilbake på $n$ steg.** $\prod_{m=2}^{n+1}\left(1-\frac1{m^2}\right)=\prod_{m=2}^{n+1}\frac{(m-1)(m+1)}{m\cdot m}$.

**Forkort.** $\prod\frac{m-1}m=\frac1{n+1}$ og $\prod\frac{m+1}m=\frac{n+2}2$. Produktet er $\frac{n+2}{2(n+1)}\to\frac12$.

**Svar.** Kjeden kommer aldri tilbake med sannsynlighet $\frac12$, så $f_0=\frac12$. Den er transient.

**Når er argumentet riktig?** Når sjansene har en felles nedre grense $\varepsilon>0$. Da er sannsynligheten for å unngå 0 høyst $(1-\varepsilon)^n\to0$.
@rekurrens F 3 Et invariant mål beviser ikke rekurrens
For gangen på $\mathbb Z$ med $p=0{,}6$ opp og $0{,}4$ ned oppfyller $\mu_i=1$ ligningen $\mu P=\mu$. En student konkluderer med at kjeden er positivt rekurrent. Finn feilen. Finn også et annet invariant mål for samme kjede.
! Hva må summen av $\mu$ være for å kunne normeres?
! Prøv $\mu_i=r^i$.
--
**Målet er invariant.** $\mu_{i-1}\cdot0{,}6+\mu_{i+1}\cdot0{,}4=1=\mu_i$ ✓.

**Feilen.** $\sum_i\mu_i=\infty$, så det kan ikke normeres til en *fordeling*. Teoremet sier at irredusibel med invariant *fordeling* gir positivt rekurrent.

**Kjeden er transient.** Den har drift oppover, og store talls lov gir $X_n\to\infty$.

**Et annet mål.** $r^i=0{,}6r^{i-1}+0{,}4r^{i+1}$ gir $0{,}4r^2-r+0{,}6=0$, altså $r=1$ eller $r=1{,}5$. Også $\mu_i=1{,}5^i$ er invariant.

**Lærdom.** For en rekurrent, irredusibel kjede er det invariante målet entydig opp til en konstant. At det her finnes to vesentlig ulike, viser i seg selv at kjeden ikke er rekurrent.
@rekurrens K 4 Lag en nullrekurrent kjede
Konstruer en irredusibel, nullrekurrent kjede på $\{0,1,2,\dots\}$ der $\mathbb P_0(T_0>n)=\frac1{n+1}$. Oppgi overgangene, og bevis at den er nullrekurrent.
! La kjeden gå fra $k$ til $k+1$ eller til 0. Da er $\mathbb P_0(T_0>n)$ et produkt.
--
**Overgangene.** Fra $k$ til $k+1$ med $a_k$, ellers til 0. Da er $\mathbb P_0(T_0>n)=a_0a_1\cdots a_{n-1}$.

**Velg $a_k$.** Produktet skal være $\frac1{n+1}$, så $a_k=\frac{1/(k+2)}{1/(k+1)}=\frac{k+1}{k+2}$.

**Irredusibel.** Alle når 0 med positiv sannsynlighet $\frac1{k+2}$, og fra 0 kan kjeden klatre til hver $k$.

**Rekurrent.** $\mathbb P_0(T_0>n)=\frac1{n+1}\to0$, så $T_0<\infty$ med sannsynlighet 1.

**Ikke positivt.** $m_0=\sum_{n\ge0}\mathbb P_0(T_0>n)=\sum\frac1{n+1}=\infty$. Kjeden er nullrekurrent. ∎
@rekurrens M 4 Bøker på nattbordet
Hver kveld legger du to nye bøker i bunken med sannsynlighet $p$, ellers leser du ferdig én. a) For hvilke $p$ vokser bunken over alle grenser? b) For $p=\frac12$ har du 3 bøker. Hva er sannsynligheten for at bunken noen gang blir tom?
? P(én bok færre noen gang) = 0.618034
? P(tom fra 3) = 0.236068
! Forventet endring per kveld er $2p-(1-p)$.
! La $a$ være sannsynligheten for noen gang å komme ett nivå ned. Etter to nye bøker må du tre nivåer ned.
--
**a) Driften** er $3p-1$. For $p>\frac13$ vokser bunken i snitt, og store talls lov gir at den går mot uendelig. For $p<\frac13$ er den positivt rekurrent, og for $p=\frac13$ nullrekurrent.

**b) Ligningen.** Betinge på første kveld. Leser du, er du ett nivå ned. Får du to nye, må du tre nivåer ned: $a=\frac12+\frac12a^3$.

**Løs.** $a^3-2a+1=(a-1)(a^2+a-1)=0$. Den minste positive løsningen er $a=\frac{\sqrt5-1}2=0{,}618$, det gylne snitt.

**Tre nivåer.** Hvert nivå er en ny start (sterk Markovegenskap): $a^3=0{,}236$.
@rekurrens R 3 Hvor langt når gangen før den er hjemme?
Symmetrisk gange på $\mathbb Z$ fra 0. Finn sannsynligheten for å nå 5 før den er tilbake i 0, og forventet antall besøk i 5 mellom to besøk i 0.
? P(når 5 før retur) = 1/10
? Besøk i 5 = 1
! Første steg må gå opp. Så er det spillerens ruin.
! Når gangen er i 5: Hva er sjansen for å komme tilbake til 5 før den når 0?
--
**Nå 5.** Første steg opp har sannsynlighet $\frac12$. Fra 1 når den 5 før 0 med $\frac15$. Til sammen $\frac1{10}$.

**Tilbake til 5 før 0.** Fra 5 mislykkes det bare hvis gangen går ned ($\frac12$) og så når 0 før 5 fra 4 ($\frac15$): $\frac1{10}$.

**Antall besøk gitt at 5 nås** er geometrisk med «sluttsannsynlighet» $\frac1{10}$, altså 10 i snitt.

**Samlet.** $\frac1{10}\cdot10=1$.

**Slik må det være.** Det konstante målet er invariant for gangen, så forventet antall besøk er det samme, 1, i alle tilstander. Fjerne tilstander nås sjelden, men besøkes mange ganger når de først nås.
@rekurrens R 4 Det dypeste punktet
En gange på $\mathbb Z$ går opp med 0,7 og ned med 0,3 fra 0. La $D$ være hvor langt under 0 den kommer på det meste. Finn $\mathbb E[D]$ og forventet antall besøk i $-2$.
? E[D] = 3/4
? Besøk i −2 = 0.459184
! $\mathbb P(D\ge k)$ er sannsynligheten for noen gang å nå $-k$.
! Antall besøk: Først må $-2$ nås. Deretter er antallet geometrisk med retursannsynlighet $1-|p-q|$.
--
**Ett nivå ned** nås med $\frac{0{,}3}{0{,}7}=\frac37$. Da er $\mathbb P(D\ge k)=\left(\frac37\right)^k$.

**Forventet dybde.** $\mathbb E[D]=\sum_{k\ge1}\left(\frac37\right)^k=\frac{3/7}{4/7}=\frac34$.

**Nå $-2$.** $\left(\frac37\right)^2=\frac9{49}$.

**Besøk når den først er der.** $f=1-0{,}4=0{,}6$, så antallet er $\frac1{1-0{,}6}=2{,}5$ i snitt.

**Samlet.** $\frac9{49}\cdot2{,}5=0{,}459$.
@rekurrens R 4 Svak drift oppover
En gange på $\{0,1,2,\dots\}$ går alltid fra 0 til 1. Fra $k\ge1$ går den opp med $\frac{k+2}{2(k+1)}$ og ned med $\frac k{2(k+1)}$. Er den rekurrent? Finn retursannsynligheten til 0.
? f₀ = 1/2
! Finn $\gamma_k=\prod_{j=1}^k\frac{q_j}{p_j}$. Sannsynligheten for å nå 0 fra 1 er $\frac{\sum_{k\ge1}\gamma_k}{\sum_{k\ge0}\gamma_k}$.
--
**Brøkene.** $\frac{q_j}{p_j}=\frac j{j+2}$.

**Produktet forkortes.** $\gamma_k=\frac13\cdot\frac24\cdots\frac k{k+2}=\frac2{(k+1)(k+2)}$, med $\gamma_0=1$.

**Summen.** $\sum_{k\ge0}\frac2{(k+1)(k+2)}=2\sum\left(\frac1{k+1}-\frac1{k+2}\right)=2$.

**Endelig sum betyr transient.** $\mathbb P_1(\text{når }0)=\frac{2-1}2=\frac12$, og kjeden går alltid fra 0 til 1, så $f_0=\frac12$.

**Overraskelsen.** Driften $\frac1{k+1}$ går mot 0, så langt ute ser gangen symmetrisk ut. Likevel er den transient. Nærheten til den symmetriske gangen er altså ikke nok til å slutte noe.
@rekurrens E 3 Uendelig mange besøk, men andel null
Den symmetriske gangen på $\mathbb Z$ besøker 0 uendelig mange ganger, men andelen tid i 0 går mot 0. Forklar hvorfor dette ikke er en motsigelse. Omtrent hvor mange besøk er det på $2n$ steg?
! Forventet antall besøk er $\sum p_{00}^{(2k)}$ med $p_{00}^{(2k)}\approx\frac1{\sqrt{\pi k}}$.
--
**To ulike spørsmål.** «Uendelig mange» handler om totalen. «Andel» sammenligner antallet med hvor lang tid som har gått.

**Forventet antall besøk** på $2n$ steg er omtrent $\sum_{k=1}^n\frac1{\sqrt{\pi k}}\approx\frac2{\sqrt\pi}\sqrt n$. Det vokser uten grense, men saktere enn $n$.

**Andelen** er av størrelse $\frac{\sqrt n}n=\frac1{\sqrt n}\to0$.

**Ergodeteoremet sier det samme.** Andelen går mot $\frac1{m_0}$, og $m_0=\infty$ for en nullrekurrent tilstand.

**Bildet.** Returene kommer alltid, men pausene mellom dem blir typisk lengre og lengre jo lenger du ser på gangen.
@stasjonaer B 3 Alle tilstander er med
La $\pi$ være en invariant fordeling for en irredusibel kjede. Vis at $\pi_j>0$ for alle $j$.
! Minst én $\pi_i$ er positiv. Hvordan kommer kjeden fra $i$ til $j$?
--
**Minst én er positiv.** $\sum_i\pi_i=1$, så det finnes $i$ med $\pi_i>0$.

**Gå fra $i$ til $j$.** Kjeden er irredusibel, så $p_{ij}^{(n)}>0$ for en $n$.

**Bruk invariansen $n$ ganger.** $\pi=\pi P^n$, og alle leddene er ikke-negative: $\pi_j=\sum_k\pi_kp_{kj}^{(n)}\ge\pi_ip_{ij}^{(n)}>0$. ∎

**Følge.** $m_j=\frac1{\pi_j}<\infty$ for alle $j$. Finnes en invariant fordeling, er altså *alle* tilstandene positivt rekurrente.
@stasjonaer B 3 Bevis snittbalansen
La $\pi$ være invariant og $A$ en mengde tilstander. Vis at $\sum_{i\in A,\,j\notin A}\pi_ip_{ij}=\sum_{i\notin A,\,j\in A}\pi_ip_{ij}$. Forklar hvorfor det gir enkle ligninger når kjeden bare går mellom naboer.
! Summer $\pi_j=\sum_i\pi_ip_{ij}$ over $j\in A$. Skriv også $\pi_j=\sum_i\pi_jp_{ji}$.
--
**Summer invariansen over $A$.** $\sum_{j\in A}\pi_j=\sum_{j\in A}\sum_{i\in A}\pi_ip_{ij}+\sum_{j\in A}\sum_{i\notin A}\pi_ip_{ij}$.

**Skriv venstresiden på en annen måte.** Radsummene er 1: $\sum_{i\in A}\pi_i=\sum_{i\in A}\sum_{j\in A}\pi_ip_{ij}+\sum_{i\in A}\sum_{j\notin A}\pi_ip_{ij}$.

**Sammenlign.** Venstresidene er like, og det dobbelte leddet over $A\times A$ er likt. Resten må være likt. ∎

**Naboer.** Med $A=\{0,\dots,k\}$ krysses grensen bare mellom $k$ og $k+1$. Ligningen blir $\pi_kp_{k,k+1}=\pi_{k+1}p_{k+1,k}$, altså én ukjent om gangen.
@stasjonaer F 3 Feil side av matrisen
$P=\begin{pmatrix}0{,}5&0{,}5\\0{,}2&0{,}8\end{pmatrix}$. En student løser $P\pi=\pi$, får $\pi_1=\pi_2$ og svarer $\left(\frac12,\frac12\right)$. Finn feilen og den riktige fordelingen.
? π₁ = 2/7
! $\pi$ er en radvektor. Hva er alltid en løsning av $Pv=v$?
--
**Feilen.** $Pv=v$ har alltid løsningen $v=(1,1)^T$, siden radene summerer til 1. Den sier ingenting om kjeden.

**Riktig ligning** er $\pi P=\pi$: Du summerer over hvor kjeden *kom fra*, altså nedover kolonnene.

**Løs.** Balanse: $0{,}5\pi_1=0{,}2\pi_2$, så $\pi_2=2{,}5\pi_1$ og $\pi=\left(\frac27,\frac57\right)$.

**Rask kontroll.** Kjeden forlater 1 ofte (0,5) og 2 sjelden (0,2). Den må være mest i 2. Svaret $\left(\frac12,\frac12\right)$ kan ikke stemme.
@stasjonaer F 3 Returtid er ikke treffetid
På ringen $1\to2\to3\to1$ går kjeden videre med $\frac12$ og står stille med $\frac12$. En student sier at forventet tid fra 1 til 2 er $\frac1{\pi_2}=3$. Finn riktig forventet tid fra 1 til 2, og forventet returtid til 2.
? Fra 1 til 2 = 2
? Returtid til 2 = 3
! Hvor starter kjeden når vi snakker om $\frac1{\pi_2}$?
--
**Feilen.** $\frac1{\pi_2}$ er forventet tid fra 2 **tilbake til 2**, ikke fra en annen tilstand.

**Fra 1 til 2.** Hvert steg lykkes med $\frac12$, så forventet tid er 2.

**Returtiden.** Uniform likevekt gir $m_2=3$.

**Kontroll med førstesteg.** Fra 2: Med $\frac12$ står den stille og er «tilbake» etter 1 steg. Ellers er den i 3, og må videre til 1 og 2, som tar 4 steg i snitt: $1+\frac12\cdot0+\frac12\cdot4=3$ ✓.
@stasjonaer K 3 Bestill en likevekt
Lag en irredusibel, aperiodisk kjede på $\{1,2,3\}$ med $\pi=\left(\frac12,\frac13,\frac16\right)$, der radene ikke er like. Finn en løsning der kjeden bare går $1\to2\to3\to1$ eller står stille.
! På en enveiskjørt ring er strømmen $\pi_ip_{i,\text{neste}}$ den samme overalt.
--
**Lik strøm.** La strømmen være $c$: $\frac12p_{12}=\frac13p_{23}=\frac16p_{31}=c$.

**Velg $c$.** $p_{31}=6c\le1$, så $c\le\frac16$. Med $c=\frac16$ er $p_{12}=\frac13$, $p_{23}=\frac12$ og $p_{31}=1$.

**Matrisen.** $\begin{pmatrix}\frac23&\frac13&0\\0&\frac12&\frac12\\1&0&0\end{pmatrix}$.

**Kontroll.** Kolonne 1: $\frac12\cdot\frac23+\frac16=\frac12$ ✓. Kolonne 2: $\frac12\cdot\frac13+\frac13\cdot\frac12=\frac13$ ✓.

**Egenskaper.** Ringen gjør den irredusibel og sløyfen i 1 aperiodisk. Den er ikke reversibel, så én likevekt kan ha mange ulike kjeder.
@stasjonaer M 3 Bysykler mellom tre stasjoner
En sykkel på A står der neste dag med 0,2, er på B med 0,5 og på C med 0,3. Fra B: A 0,4, B 0,2, C 0,4. Fra C: A 0,6, B 0,2, C 0,2. Byen har 60 sykler. Hvor mange er det i snitt på hver stasjon etter lang tid?
? A = 23.0137
? B = 18.9041
? C = 18.0822
! Hver sykkel er en Markovkjede. Forventet antall er 60 ganger likevekten.
--
**Balanse for A og B.** $0{,}8a=0{,}4b+0{,}6c$ og $0{,}8b=0{,}5a+0{,}2c$.

**Sett $c=1$.** $0{,}8a-0{,}4b=0{,}6$ og $-0{,}5a+0{,}8b=0{,}2$. Determinanten er $0{,}64-0{,}20=0{,}44$.

**Løs.** $a=\frac{0{,}6\cdot0{,}8+0{,}4\cdot0{,}2}{0{,}44}=\frac{0{,}56}{0{,}44}$ og $b=\frac{0{,}8\cdot0{,}2+0{,}5\cdot0{,}6}{0{,}44}=\frac{0{,}46}{0{,}44}$.

**Normer.** $\pi=\frac1{146}(56,46,44)$. Ganget med 60 gir det 23,0, 18,9 og 18,1.

**Må syklene være uavhengige?** Ikke for forventningen, den er lineær. Er de uavhengige, er antallet på A i tillegg binomisk$\left(60,\frac{56}{146}\right)$.
@stasjonaer R 4 Bokhylla som ordner seg selv
Tre bøker brukes med sannsynlighet 0,5, 0,3 og 0,2 hver gang, uavhengig. Den du bruker, settes tilbake lengst til venstre. Finn sannsynligheten i likevekt for rekkefølgen 1, 2, 3, og forventet plass til boka du skal ha neste gang.
? P(1,2,3) = 0.3
? Forventet plass = 1.900714
! Boka lengst til venstre er den som sist ble brukt. Hva bestemmer hvem som er nummer to?
! Bok $j$ står foran bok $i$ når $j$ ble brukt sist av de to. Sannsynligheten er $\frac{p_j}{p_i+p_j}$.
--
**Rekkefølgen bakover i tid.** Lengst til venstre står den sist brukte: bok 1 med 0,5. Nummer to er den sist brukte av de andre: bok 2 med $\frac{0{,}3}{0{,}3+0{,}2}=0{,}6$. Da er sannsynligheten $0{,}5\cdot0{,}6=0{,}3$.

**Plassen til bok $i$** er 1 pluss antall bøker foran: $1+\sum_{j\ne i}\frac{p_j}{p_i+p_j}$.

**Vei med $p_i$.** Neste bruk er uavhengig av rekkefølgen. Hvert par telles to ganger: $1+2\sum_{i<j}\frac{p_ip_j}{p_i+p_j}$.

**Tall.** $1+2\left(\frac{0{,}15}{0{,}8}+\frac{0{,}10}{0{,}7}+\frac{0{,}06}{0{,}5}\right)=1+2\cdot0{,}4504=1{,}90$.

**Sammenlign.** Best mulig faste rekkefølge gir $0{,}5+0{,}6+0{,}6=1{,}7$. Regelen kjenner ikke sannsynlighetene, men taper bare 0,2 plasser.
@stasjonaer R 4 Uniformt hopp
Fra $k=0,1,2,\dots$ hopper kjeden til en uniformt valgt tilstand blant $0,1,\dots,k+1$. Vis at den invariante fordelingen er Poisson(1), og finn forventet returtid til 0.
? Returtid til 0 = 2.718282
! Fra hvilke $k$ kan kjeden nå $j$?
! $\frac1{k!\,(k+2)}=\frac1{(k+1)!}-\frac1{(k+2)!}$.
--
**Ligningen.** Kjeden når $j$ fra alle $k\ge j-1$ (og $k\ge0$), med sannsynlighet $\frac1{k+2}$: $\pi_j=\sum_{k\ge\max(j-1,0)}\frac{\pi_k}{k+2}$.

**Sett inn $\pi_k=\frac{e^{-1}}{k!}$.** Leddet er $\frac{e^{-1}}{k!(k+2)}=e^{-1}\frac{k+1}{(k+2)!}=e^{-1}\left(\frac1{(k+1)!}-\frac1{(k+2)!}\right)$.

**Teleskopsum for $j\ge1$.** Fra $k=j-1$ står bare det første leddet igjen: $\frac{e^{-1}}{j!}=\pi_j$ ✓.

**For $j=0$.** Summen fra $k=0$ er $\frac{e^{-1}}{1!}=e^{-1}=\pi_0$ ✓.

**Returtid.** Kjeden er irredusibel, så $\pi$ er entydig, og $m_0=\frac1{\pi_0}=e=2{,}72$.
@stasjonaer R 3 To løkker fra samme sted
Fra 0 går kjeden med 0,4 inn i en løkke som er tilbake i 0 etter 3 steg, og med 0,6 inn i en som er tilbake etter 5. Finn $\lim\mathbb P(X_n=0)$, og andelen tid i den lange løkka når 0 ikke regnes med.
? lim P(Xₙ=0) = 0.238095
? Andel i lang løkke = 0.571429
! Returtiden til 0 er 3 eller 5.
! I hver runde med lang løkke er kjeden i 4 tilstander utenom 0.
--
**Returtiden.** $m_0=0{,}4\cdot3+0{,}6\cdot5=4{,}2$, så $\pi_0=\frac1{4{,}2}=0{,}238$.

**Finnes grensen?** Returtidene 3 og 5 har største felles divisor 1, så kjeden er aperiodisk. Den er også irredusibel og endelig. Ja.

**Den lange løkka.** Mellom to besøk i 0 er forventet tid der $0{,}6\cdot4=2{,}4$ steg.

**Andelen.** $\frac{2{,}4}{4{,}2}=0{,}571$. Kontroll: Kort løkke $\frac{0{,}4\cdot2}{4{,}2}=0{,}190$, og $0{,}238+0{,}571+0{,}190=1$ ✓ (avrundet).
@stasjonaer E 3 Hva likevekt betyr, og ikke betyr
Kjeden veksler mellom 1 og 2 med sannsynlighet 1. Forklar for denne kjeden hva $\pi=\left(\frac12,\frac12\right)$ betyr, på tre måter. Hvilken vanlig tolkning er gal her?
! Prøv: fordeling som ikke endres, andel tid, grense for $\mathbb P(X_n=1)$, inverse av returtid.
--
**1. Uendret fordeling.** Trekkes $X_0$ med $\frac12$ på hver, er $X_n$ fordelt likt for alle $n$. Det stemmer, siden de to bytter plass.

**2. Andel tid.** Kjeden er i 1 i annethvert steg, uansett start. Andelen går mot $\frac12$.

**3. Returtid.** Den er alltid 2, og $\frac1{\pi_1}=2$.

**Den gale tolkningen.** $\mathbb P(X_n=1)$ går *ikke* mot $\frac12$ når starten er kjent. Den veksler mellom 0 og 1. Den tolkningen krever at kjeden er aperiodisk.

**Heller ikke «ro».** Likevekt betyr at *fordelingen* ligger fast. Kjeden selv flytter seg i hvert eneste steg.
@konvergens B 4 Koblingsulikheten
$(X_n)$ og $(Y_n)$ følger samme $P$, og $(Y_n)$ starter i $\pi$. La $T$ være første gang de møtes, og la dem følges at etterpå. Vis at $|\mathbb P(X_n=j)-\pi_j|\le\mathbb P(T>n)$. Hvor kommer aperiodisitet inn?
! Del opp $\mathbb P(X_n=j)$ og $\mathbb P(Y_n=j)$ etter om $T\le n$.
--
**Del opp.** $\mathbb P(X_n=j)=\mathbb P(X_n=j,T\le n)+\mathbb P(X_n=j,T>n)$, og likt for $Y$.

**Etter møtet er de like.** Når $T\le n$, er $X_n=Y_n$, så de første leddene er like.

**Differansen.** $\mathbb P(X_n=j)-\mathbb P(Y_n=j)=\mathbb P(X_n=j,T>n)-\mathbb P(Y_n=j,T>n)$. Begge ledd ligger mellom 0 og $\mathbb P(T>n)$, så absoluttverdien av differansen er høyst $\mathbb P(T>n)$.

**Bruk $\mathbb P(Y_n=j)=\pi_j$.** Det gjelder for alle $n$, siden $Y$ starter i likevekt. ∎

**Aperiodisitet.** Den trengs for å vise at $T<\infty$, slik at $\mathbb P(T>n)\to0$. To uavhengige kjeder som veksler mellom 1 og 2, møtes aldri hvis de starter ulikt.
@konvergens B 3 Grensen må være invariant
Tilstandsrommet er endelig, og for en bestemt $i$ går $p_{ij}^{(n)}\to\pi_j$ for alle $j$. Vis at $\pi$ er en invariant fordeling. Hvor svikter beviset når tilstandsrommet er uendelig?
! Bruk $p_{ij}^{(n+1)}=\sum_kp_{ik}^{(n)}p_{kj}$, og la $n\to\infty$.
--
**En fordeling.** $\sum_j\pi_j=\sum_j\lim_np_{ij}^{(n)}=\lim_n\sum_jp_{ij}^{(n)}=1$. Vi kan bytte sum og grense fordi summen er endelig.

**Invariant.** $\pi_j=\lim_np_{ij}^{(n+1)}=\lim_n\sum_kp_{ik}^{(n)}p_{kj}=\sum_k\pi_kp_{kj}$. ∎

**Uendelig mange tilstander.** Da kan ikke sum og grense alltid byttes. For gangen på $\mathbb Z$ går $p_{0j}^{(n)}\to0$ for alle $j$, og $\pi=0$ er ikke en fordeling. Sannsynligheten har «rømt til uendelig».
@konvergens F 3 Glemte å sjekke perioden
En symmetrisk gange går på en ring med fire noder. En student skriver: «Kjeden er endelig og irredusibel, og $\pi$ er uniform. Altså er $\mathbb P(X_{100}=0)\approx\frac14$ når $X_0=0$.» Finn feilen og de riktige verdiene for $n=100$ og $n=101$.
? P(X₁₀₀=0) = 1/2
? P(X₁₀₁=0) = 0
! Hvilke noder kan kjeden være i etter et partall antall steg?
--
**Feilen.** Konvergensteoremet krever også aperiodisitet. Med fire noder veksler gangen mellom $\{0,2\}$ og $\{1,3\}$, så perioden er 2.

**Partall.** Etter 2 steg er den i 0 eller 2 med $\frac12$ hver. Det er allerede likevekten for kjeden sett ved partallstider. Altså $\mathbb P(X_{100}=0)=\frac12$.

**Oddetall.** Den kan ikke være i 0: sannsynligheten er 0.

**Hva var riktig?** Snittet av to påfølgende er $\frac14$, og andelen tid i 0 går mot $\frac14$. Med fem noder i ringen ville studentens svar vært riktig.
@konvergens F 4 Ergodeteoremet på en reduserbar kjede
Fra 0 går kjeden til klasse $A$ med $\frac13$ og til klasse $B$ med $\frac23$. I $A$ er andelen tid i tilstand $a$ lik $\frac12$. En student skriver: «Andelen tid i $a$ går mot $\frac13\cdot\frac12=\frac16$ med sannsynlighet 1.» Hva er riktig?
? P(andelen går mot 1/2) = 1/3
? Forventet grense = 1/6
! Hva observerer du i én enkelt bane?
--
**Én bane** havner i $A$ *eller* i $B$ og blir der. Havner den i $A$, går andelen mot $\frac12$. Havner den i $B$, går den mot 0.

**Grensen er tilfeldig.** Den er $\frac12$ med sannsynlighet $\frac13$ og 0 med $\frac23$. Den er aldri $\frac16$.

**Hva studenten har regnet ut.** $\frac16$ er *forventningen* til grensen, altså snittet over mange kjeder. (Det er også grensen til $\mathbb P(X_n=a)$ hvis $A$ er aperiodisk.)

**Lærdom.** Ergodeteoremet krever at kjeden er irredusibel. Ellers bestemmer starten av banen hvilken klasse snittet gjelder for.
@konvergens K 4 Likevekt etter nøyaktig to steg
Konstruer en kjede der alle radene i $P^2$ er like, men radene i $P$ ikke er det. Forklar hvorfor den når likevekt etter to steg, og hva egenverdiene må være.
! La kjeden huske de to siste resultatene i en følge av uavhengige kast.
--
**Kjeden.** Kast en mynt om og om igjen, og la $X_n$ være de to siste resultatene: KK, KM, MK, MM. Fra $(a,b)$ går den til $(b,\text{nytt kast})$.

**Radene i $P$ er ulike.** Fra KK kan den gå til KK og KM, fra KM til MK og MM.

**To steg.** Da er begge kastene i tilstanden nye. $X_{n+2}$ er uavhengig av $X_n$, og alle radene i $P^2$ er $\left(\frac14,\frac14,\frac14,\frac14\right)$.

**Egenverdiene.** $P^2$ har rang 1 og egenverdiene 1, 0, 0, 0. Egenverdiene til $P$ må da være 1 og 0, 0, 0.

**Merk.** Alle egenverdier unntatt 1 er 0, men likevekten nås ikke på ett steg. Da er $P$ ikke diagonaliserbar.
@konvergens M 4 Rangering av tre nettsider
Side A lenker til B og C, B lenker til C, og C lenker til A. En surfer følger en tilfeldig lenke med 0,85 og hopper ellers til en tilfeldig av de tre sidene. Finn andelen tid på hver side, og begrunn at rangeringen ikke avhenger av hvor surferen starter.
? A = 0.387790
? B = 0.214811
? C = 0.397400
! Hvert steg gir $0{,}15\cdot\frac13=0{,}05$ til hver side, pluss 0,85 ganger det som kommer via lenker.
--
**Balanse.** $a=0{,}05+0{,}85c$, $\ b=0{,}05+0{,}425a$, $\ c=0{,}05+0{,}425a+0{,}85b$.

**Uttrykk ved $a$.** $c=0{,}05+0{,}425a+0{,}0425+0{,}36125a=0{,}0925+0{,}78625a$.

**Løs.** $a=0{,}05+0{,}078625+0{,}66831a$, så $a=\frac{0{,}128625}{0{,}33169}=0{,}388$. Da er $b=0{,}215$ og $c=0{,}397$. Summen er 1 ✓.

**Hvorfor uavhengig av starten?** Hoppet gir alle $p_{ij}\ge0{,}05>0$. Kjeden er da irredusibel og aperiodisk, og den er endelig.

**Uten hoppet** er lenkekjeden $A\to\{B,C\}$, $B\to C$, $C\to A$. Den har returtidene 2 og 3 og er også aperiodisk. På et stort nett er det derimot vanlig med blindgater og lukkede grupper, og da er hoppet nødvendig.
@konvergens R 3 En treg kjede
$p_{12}=0{,}01$ og $p_{21}=0{,}02$. Kjeden starter i 1. Hva er minste $n$ slik at $|p_{11}^{(n)}-\pi_1|<10^{-6}$?
? n = 418
! Avstanden er $(1-\pi_1)\lambda^n$.
--
**Likevekt og egenverdi.** $\pi_1=\frac{0{,}02}{0{,}03}=\frac23$ og $\lambda=1-0{,}03=0{,}97$.

**Avstanden.** $p_{11}^{(n)}-\pi_1=\frac13\cdot0{,}97^n$.

**Ulikheten.** $0{,}97^n<3\cdot10^{-6}$, så $n>\frac{\ln(3\cdot10^{-6})}{\ln0{,}97}=\frac{-12{,}717}{-0{,}030459}=417{,}5$.

**Svar.** $n=418$.

**Tommelfingerregel.** Tiden det tar å glemme starten, er av størrelse $\frac1{1-\lambda}=\frac1{0{,}03}\approx33$ steg. For $10^{-6}$ trengs omtrent $\ln(10^6)\approx14$ slike enheter.
@konvergens R 4 Hvor mye betyr starten for antall besøk?
$p_{12}=0{,}2$ og $p_{21}=0{,}3$. Finn forventet antall ganger kjeden er i 1 blant $X_0,\dots,X_{99}$ når den starter i 1, og når den starter i 2.
? Start i 1 = 60.8
? Start i 2 = 58.8
! Summer $p_{11}^{(n)}=0{,}6+0{,}4\cdot0{,}5^n$ for $n=0,\dots,99$.
--
**Forventet antall er en sum av sannsynligheter.** $\sum_{n=0}^{99}p_{11}^{(n)}=60+0{,}4\sum_{n=0}^{99}0{,}5^n$.

**Geometrisk rekke.** Summen er $2$ med svært god nøyaktighet. Start i 1 gir $60+0{,}8=60{,}8$.

**Start i 2.** $p_{21}^{(n)}=0{,}6-0{,}6\cdot0{,}5^n$ gir $60-1{,}2=58{,}8$.

**Tolkning.** Starten gir et fast tillegg, uansett hvor lenge kjeden går. Derfor forsvinner virkningen i snittet: $\frac{60{,}8}{100}$ og $\frac{58{,}8}{100}$ går begge mot 0,6.
@konvergens R 4 Treffer summen akkurat n?
Du kaster en terning om og om igjen og summerer. La $u_n$ være sannsynligheten for at summen en eller annen gang er nøyaktig $n$. Finn $u_3$ og $\lim u_n$.
? u₃ = 0.226852
? lim uₙ = 0.285714
! $u_n=\frac16(u_{n-1}+\dots+u_{n-6})$ med $u_0=1$.
! La $Y_n$ være avstanden fra $n$ til neste verdi av summen. Det er en Markovkjede på $\{0,\dots,5\}$.
--
**Rekursjon.** $u_1=\frac16$, $u_2=\frac16\left(1+\frac16\right)=\frac7{36}$ og $u_3=\frac16\left(1+\frac16+\frac7{36}\right)=\frac{49}{216}=0{,}227$.

**Markovkjeden.** $Y_n$ er hvor mye som gjenstår til neste sum som er minst $n$. $Y_n=0$ betyr at $n$ treffes. Fra $k\ge1$ går den til $k-1$, og fra 0 til $0,\dots,5$ med $\frac16$ hver.

**Grensen.** Kjeden er endelig og irredusibel, og $p_{00}=\frac16$ gjør den aperiodisk. Da går $u_n=\mathbb P(Y_n=0)\to\pi_0=\frac1{m_0}$.

**Returtiden til 0** er ett terningkast, altså 3,5 i snitt. $\lim u_n=\frac1{3{,}5}=\frac27=0{,}286$.
@konvergens E 3 Hvilket teorem trenger du?
Velg mellom konvergensteoremet og ergodeteoremet, og oppgi betingelsene: a) andelen dager med regn i løpet av mange år, b) sannsynligheten for regn om 60 dager, c) snittkostnad per periode, d) om radene i $P^n$ blir like.
! Handler spørsmålet om én lang bane eller om ett bestemt tidspunkt langt ute?
--
**a) Ergodeteoremet.** En andel tid langs én bane. Krever irredusibel, og positivt rekurrent for at grensen skal være $\pi_i>0$. Ikke aperiodisk.

**b) Konvergensteoremet.** Ett bestemt tidspunkt. Krever irredusibel, aperiodisk og en invariant fordeling.

**c) Ergodeteoremet.** Snittkostnaden er $\frac1n\sum f(X_k)$, igjen et tidsgjennomsnitt.

**d) Konvergensteoremet.** $P^n$ inneholder sannsynligheter ved tid $n$. Med periode 2 veksler radene.

**Huskeregel.** «I snitt over tid» gir ergodeteoremet. «Ved tid $n$» gir konvergensteoremet. For en endelig, irredusibel kjede er aperiodisitet den eneste forskjellen i betingelser.
@reversibilitet B 4 Kjeden baklengs er en Markovkjede
$(X_n)$ er irredusibel med invariant fordeling $\pi$ og $X_0\sim\pi$. La $Y_n=X_{N-n}$ for $0\le n\le N$. Vis at $(Y_n)$ er en Markovkjede, finn matrisen, og vis at den også har $\pi$ som invariant fordeling.
! Skriv ut $\mathbb P(Y_0=i_0,\dots,Y_N=i_N)$, og flytt $\pi$ gjennom produktet.
--
**Banesannsynligheten.** $\mathbb P(Y_0=i_0,\dots,Y_N=i_N)=\mathbb P(X_0=i_N,\dots,X_N=i_0)=\pi_{i_N}p_{i_Ni_{N-1}}\cdots p_{i_1i_0}$.

**Definer $\hat p_{ij}=\frac{\pi_jp_{ji}}{\pi_i}$.** Da er $\pi_jp_{ji}=\pi_i\hat p_{ij}$. ($\pi_i>0$ siden kjeden er irredusibel.)

**Flytt $\pi$ ett ledd om gangen.** $\pi_{i_N}p_{i_Ni_{N-1}}=\pi_{i_{N-1}}\hat p_{i_{N-1}i_N}$, og så videre. Til slutt står det $\pi_{i_0}\hat p_{i_0i_1}\cdots\hat p_{i_{N-1}i_N}$. Det er banesannsynligheten til en Markovkjede med start $\pi$ og matrise $\hat P$.

**$\hat P$ er en overgangsmatrise.** $\sum_j\hat p_{ij}=\frac1{\pi_i}\sum_j\pi_jp_{ji}=\frac{\pi_i}{\pi_i}=1$.

**$\pi$ er invariant.** $\sum_i\pi_i\hat p_{ij}=\sum_i\pi_jp_{ji}=\pi_j$. ∎
@reversibilitet B 3 Trær gir alltid reversible kjeder
En irredusibel, positivt rekurrent kjede kan bare flytte seg langs kantene i et tre (eller stå stille). Vis at den er reversibel i likevekt.
! Fjern én kant. Treet deles i to. Bruk snittbalanse.
--
**Velg en kant** mellom $i$ og $j$, og fjern den. Et tre har ingen løkker, så nodene deles i to deler, $A$ med $i$ og $B$ med $j$.

**Snittbalanse.** I likevekt er strømmen fra $A$ til $B$ lik strømmen fra $B$ til $A$.

**Bare én kant krysser.** Eneste vei mellom delene er kanten $i$–$j$. Snittbalansen sier derfor at $\pi_ip_{ij}=\pi_jp_{ji}$.

**Alle par.** For par uten kant er begge sider 0. Detaljert balanse holder for alle par. ∎

**Spesialtilfelle.** Heltallslinjen er et tre. Derfor er alle fødsels- og dødskjeder i likevekt reversible.
@reversibilitet F 4 Glemte å korrigere for forslaget
Målet har $\pi_1=0{,}5$ og $\pi_2=0{,}25$. Fra 1 foreslås 2 med $q_{12}=0{,}9$, og fra 2 foreslås 1 med $q_{21}=0{,}3$. En student godtar $1\to2$ med $\min\left(1,\frac{\pi_2}{\pi_1}\right)=\frac12$ og $2\to1$ alltid. Vis at detaljert balanse svikter, og finn riktig akseptsannsynlighet for $1\to2$.
? α₁₂ = 1/6
! Regn ut $\pi_1q_{12}\alpha_{12}$ og $\pi_2q_{21}\alpha_{21}$.
--
**Studentens strømmer.** $0{,}5\cdot0{,}9\cdot0{,}5=0{,}225$ mot $0{,}25\cdot0{,}3\cdot1=0{,}075$. Ikke like, så $\pi$ er ikke likevekten.

**Feilen.** $\min\left(1,\frac{\pi_j}{\pi_i}\right)$ gjelder bare når forslaget er symmetrisk. Her foreslås 2 tre ganger så ofte som 1.

**Riktig.** $\alpha_{12}=\min\left(1,\frac{\pi_2q_{21}}{\pi_1q_{12}}\right)=\frac{0{,}075}{0{,}45}=\frac16$, og $\alpha_{21}=1$.

**Kontroll.** $0{,}5\cdot0{,}9\cdot\frac16=0{,}075$ ✓.

**Konsekvens.** Studentens kjede ville vært for mye i tilstand 2, og feilen synes ikke i kjøringen. Derfor bør detaljert balanse alltid sjekkes på papir.
@reversibilitet F 3 Feil kandidat, feil konklusjon
En gange på veien $1-2-3$ går til en tilfeldig nabo. En student setter inn $\pi=\left(\frac13,\frac13,\frac13\right)$, ser at $\pi_1p_{12}\ne\pi_2p_{21}$ og konkluderer med at kjeden ikke er reversibel. Hva er galt? Finn $\pi_2$.
? π₂ = 1/2
! Hvilken $\pi$ skal brukes i detaljert balanse?
--
**Feilen.** Studenten testet en $\pi$ som ikke er invariant. At detaljert balanse svikter for *én* fordeling, sier ingenting. Det holder at den gjelder for *én*.

**Løs i stedet for å gjette.** $\pi_1\cdot1=\pi_2\cdot\frac12$ og $\pi_2\cdot\frac12=\pi_3\cdot1$ gir $\pi=\left(\frac14,\frac12,\frac14\right)$.

**Konklusjon.** Ligningene har en løsning som er en fordeling. Kjeden er reversibel.

**Regel.** For å *motbevise* reversibilitet må du bruke den riktige $\pi$, eller Kolmogorovs kriterium, som ikke trenger $\pi$ i det hele tatt.
@reversibilitet K 3 Uniform, men ikke reversibel
Konstruer en irredusibel, aperiodisk kjede på fire tilstander som har uniform likevekt, men ikke er reversibel. Hvordan kunne du sett det på en film av kjeden?
! Dobbeltstokastisk gir uniform likevekt. Lag en foretrukket retning på en ring.
--
**Kjeden.** På ringen $1\to2\to3\to4\to1$: videre med 0,5, tilbake med 0,2, stå stille med 0,3.

**Uniform.** Hver kolonne summerer til $0{,}5+0{,}2+0{,}3=1$. Matrisen er dobbeltstokastisk, så $\pi_i=\frac14$.

**Irredusibel og aperiodisk.** Alle nås langs ringen, og sløyfene gir periode 1.

**Ikke reversibel.** $\pi_1p_{12}=0{,}125$, men $\pi_2p_{21}=0{,}05$. Kolmogorov gir det samme: $0{,}5^4\ne0{,}2^4$.

**Filmen.** Fremover går kjeden oftest $1\to2\to3$. Baklengs går den oftest motsatt vei. Etter noen minutter kan du si hvilken vei filmen spilles.
@reversibilitet M 4 Tilfeldige plasseringer uten naboer
Tre seter står på rad. Ingen får sitte ved siden av hverandre. Vi vil trekke en tilfeldig lovlig plassering, der alle er like sannsynlige. Kjeden velger et tilfeldig sete og snur det (tomt↔opptatt) hvis resultatet er lovlig, ellers skjer ingenting. Finn antall lovlige plasseringer, sannsynligheten i likevekt for at sete 1 er opptatt, og forventet returtid til den tomme raden.
? Antall = 5
? P(sete 1 opptatt) = 2/5
? Returtid = 5
! List opp plasseringene. Er overgangene symmetriske?
--
**Lovlige plasseringer.** $\emptyset$, $\{1\}$, $\{2\}$, $\{3\}$ og $\{1,3\}$, altså 5.

**Symmetri.** Mellom to lovlige plasseringer som skiller seg i ett sete, er sannsynligheten $\frac13$ begge veier. $P$ er symmetrisk, så uniform fordeling oppfyller detaljert balanse.

**Irredusibel og aperiodisk.** Alle kan tømmes til $\emptyset$. Fra $\{2\}$ er det ikke lov å fylle 1 eller 3, så kjeden står stille der med $\frac23$, og det gir en sløyfe.

**Sete 1** er opptatt i $\{1\}$ og $\{1,3\}$: $\frac25$.

**Returtid til $\emptyset$.** $\frac1{1/5}=5$.

**Hvorfor bruke en kjede?** Med tre seter kan vi telle. Med et rutenett på $50\times50$ kan vi ikke liste opp plasseringene, men kjeden er like enkel å kjøre.
@reversibilitet R 3 En konge på et lite brett
En konge går på et $3\times3$-brett og velger uniformt blant de lovlige trekkene (alle åtte retninger). Finn forventet returtid til et hjørne og andelen tid i midtruten.
? Returtid hjørne = 40/3
? Andel midten = 1/5
! Dette er en gange på en graf. Hvor mange trekk har kongen fra hver type rute?
--
**Gradene.** Hjørne: 3. Kantrute: 5. Midten: 8.

**Summen.** $4\cdot3+4\cdot5+8=40$.

**Hjørnet.** $\pi=\frac3{40}$, så returtiden er $\frac{40}3=13{,}3$ trekk.

**Midten.** $\frac8{40}=\frac15$, nesten dobbelt så mye som $\frac19$.

**Kontroll.** $4\cdot\frac3{40}+4\cdot\frac5{40}+\frac8{40}=1$ ✓.
@reversibilitet R 4 Vekter som halveres
På $\{0,1,2,\dots\}$ har kanten mellom $k$ og $k+1$ vekten $2^{-k}$. Gangen velger kant proporsjonalt med vekten. Finn sannsynligheten for å gå opp fra $k\ge1$, og forventet returtid til 0.
? P(opp) = 1/3
? Returtid til 0 = 4
! Summen av vektene i node $k$ er $2^{-(k-1)}+2^{-k}$.
--
**Opp fra $k$.** $\frac{2^{-k}}{2^{-(k-1)}+2^{-k}}=\frac1{2+1}=\frac13$. Gangen drar altså nedover.

**Totalvekt.** Hver kant teller i to noder: $2\sum_{k\ge0}2^{-k}=4$. Den er endelig, så $\pi$ kan normeres.

**Node 0** har bare én kant med vekt 1: $\pi_0=\frac14$, og returtiden er 4.

**Resten.** $\pi_k=\frac{3\cdot2^{-k}}4$ for $k\ge1$. Summen er $\frac14+\frac34=1$ ✓.

**Generelt.** En gange på en vektet, sammenhengende graf er positivt rekurrent når totalvekten er endelig. Med like vekter på en uendelig graf er den aldri det.
@reversibilitet R 4 Metropolis mot en Poissonfordeling
Lag en Metropolis-kjede på $\{0,1,2,\dots\}$ med $\pi=\text{Poisson}(3)$. Forslaget er $\pm1$ med $\frac12$ hver, og $-1$ avvises. Finn $p_{23}$, $p_{45}$ og $p_{44}$.
? p₂₃ = 0.5
? p₄₅ = 0.3
? p₄₄ = 0.2
! $\frac{\pi_{k+1}}{\pi_k}=\frac3{k+1}$.
--
**Forholdet.** $\frac{\pi_{k+1}}{\pi_k}=\frac{3^{k+1}/(k+1)!}{3^k/k!}=\frac3{k+1}$. Verken $e^{-3}$ eller fakultetene må regnes ut.

**Opp.** $p_{k,k+1}=\frac12\min\left(1,\frac3{k+1}\right)$. Det gir $p_{23}=\frac12$ og $p_{45}=\frac12\cdot\frac35=0{,}3$.

**Ned.** $p_{k,k-1}=\frac12\min\left(1,\frac k3\right)$. For $k=4$ er det $\frac12$.

**Stå stille.** $p_{44}=1-0{,}3-0{,}5=0{,}2$.

**Kontroll.** $\pi_4p_{45}=\pi_5p_{54}$: Med $\pi_5=\frac35\pi_4$ og $p_{54}=\frac12$ blir begge sider $0{,}3\pi_4$ ✓.
@reversibilitet E 3 Tre valg når du kjører MCMC
Du bruker Metropolis med skrittlengde $s$ til å anslå en forventning. Forklar a) hva som går galt når $s$ er svært liten eller svært stor, b) hvorfor du kaster de første verdiene, c) hvorfor 10 000 verdier fra kjeden er mindre verdt enn 10 000 uavhengige.
! Tenk på akseptrate, start og kovarians mellom naboverdier.
--
**a) Skrittlengden.** Liten $s$: Nesten alt godtas, men kjeden kryper og bruker lang tid på å komme rundt. Stor $s$: Forslagene havner oftest der $\pi$ er liten og avvises, så kjeden står stille. En middels akseptrate er best.

**b) Innkjøring.** Starten er valgt av deg, ikke trukket fra $\pi$. De første verdiene er preget av den. Når kjeden er nær likevekt, er hver verdi omtrent fordelt som $\pi$.

**c) Avhengighet.** Naboverdier ligner hverandre, og de positive kovariansene øker variansen til snittet. Effektivt antall uavhengige trekninger kan være bare noen få hundre.

**Riktig i grensen uansett.** Ergodeteoremet gir riktig svar for alle $s$ og alle starter når kjeden er irredusibel. Valgene avgjør hvor lang tid det tar.
@forgrening B 4 Utdøing er den minste løsningen
La $G$ være den genererende funksjonen til antall barn og $q$ utdøingssannsynligheten fra ett individ. Vis at $q$ er den minste ikke-negative løsningen av $s=G(s)$.
! La $q_n=\mathbb P(X_n=0)$. Vis at $q_{n+1}=G(q_n)$ og $q_n\uparrow q$.
! Sammenlign med en vilkårlig løsning $r\ge0$ ved induksjon.
--
**Rekursjon.** Betinge på stamfarens barn. Med $k$ barn må alle $k$ slektene være utdødd etter $n$ generasjoner til: $q_{n+1}=\sum_kp_kq_n^k=G(q_n)$, med $q_0=0$.

**Grensen.** Hendelsene $\{X_n=0\}$ vokser med $n$, og foreningen er utdøing. Altså $q_n\uparrow q$.

**$q$ er en løsning.** $G$ er kontinuerlig på $[0,1]$, så $q=\lim q_{n+1}=\lim G(q_n)=G(q)$.

**Den er minst.** La $r\ge0$ med $r=G(r)$. $q_0=0\le r$. Er $q_n\le r$, gir voksende $G$ at $q_{n+1}=G(q_n)\le G(r)=r$. Derfor er $q=\lim q_n\le r$. ∎
@forgrening B 3 Rask utdøing når μ er under 1
Vis at $\mathbb P(X_n\ge1)\le\mu^n$ når $X_0=1$. Bruk det til å vise at utdøing er sikker når $\mu<1$, og at forventet antall generasjoner før utdøing er høyst $\frac1{1-\mu}$.
! For heltallige $X\ge0$ er $\mathbb P(X\ge1)\le\mathbb E[X]$.
--
**Forventningen.** Gitt $X_n$ er $X_{n+1}$ en sum av $X_n$ barnetall, så $\mathbb E[X_{n+1}]=\mu\,\mathbb E[X_n]$ og $\mathbb E[X_n]=\mu^n$.

**Ulikheten.** $\mathbb E[X_n]=\sum_{k\ge1}k\,\mathbb P(X_n=k)\ge\sum_{k\ge1}\mathbb P(X_n=k)=\mathbb P(X_n\ge1)$.

**Sikker utdøing.** $\mathbb P(\text{overlever})\le\mathbb P(X_n\ge1)\le\mu^n\to0$.

**Tiden.** La $T$ være første generasjon uten individer. $\mathbb P(T>n)=\mathbb P(X_n\ge1)\le\mu^n$, så $\mathbb E[T]=\sum_{n\ge0}\mathbb P(T>n)\le\frac1{1-\mu}$. ∎
@forgrening F 3 q er ikke p₀
$p_0=0{,}25$ og $p_2=0{,}75$. En student skriver: «Slekten dør ut hvis stamfaren ikke får barn, altså er $q=0{,}25$.» Hva mangler? Finn $q$.
? q = 1/3
! Kan slekten dø ut selv om stamfaren får to barn?
--
**Hva som mangler.** 0,25 er sannsynligheten for å dø ut *i første generasjon*. Slekten kan også dø ut senere.

**Ligningen.** $q=0{,}25+0{,}75q^2$: Får stamfaren to barn, må begge slektene dø ut.

**Løs.** $3q^2-4q+1=0=(3q-1)(q-1)$, så $q=\frac13$.

**Hvor kommer resten fra?** $\frac13-\frac14=\frac1{12}$ er sannsynligheten for å dø ut i generasjon 2 eller senere. Allerede i generasjon 2 er det $0{,}75\cdot0{,}25^2=0{,}047$.
@forgrening F 3 Sammensetning, ikke potens
$p_0=p_2=\frac12$. En student sier: «$X_2$ har genererende funksjon $G(s)^2$, så $\mathbb P(X_2=0)=G(0)^2=\frac14$.» Finn feilen og riktig svar.
? P(X₂=0) = 0.625
! Hva teller $G(s)^2$? Hvor mange individer er det i generasjon 1?
--
**Hva $G(s)^2$ er.** Den genererende funksjonen til summen av barna til *to* bestemte individer.

**Riktig.** Antallet i generasjon 1 er tilfeldig. Da settes funksjonene inn i hverandre: $G_2(s)=G(G(s))$.

**Regn ut.** $G(s)=\frac12+\frac12s^2$. $G(0)=\frac12$, og $G\left(\frac12\right)=\frac12+\frac18=\frac58$.

**Rimelighetssjekk.** $\mathbb P(X_2=0)$ må være minst $\mathbb P(X_1=0)=\frac12$, for er slekten først utdødd, forblir den det. Studentens $\frac14$ er derfor umulig.
@forgrening K 3 Samme snitt, ulik skjebne
Konstruer to barnefordelinger med $\mu=1{,}5$, én der slekten aldri dør ut og én der $q>0$. Kan du få $q$ så nær 1 du vil med samme $\mu$?
! $q=0$ når $p_0=0$.
! La nesten alle få null barn og noen få svært mange.
--
**Aldri utdødd.** $p_1=p_2=\frac12$. $\mu=1{,}5$ og $p_0=0$, så $q=0$.

**Kan dø ut.** $p_0=0{,}25$ og $p_2=0{,}75$. $\mu=1{,}5$ og $q=\frac13$.

**Så nær 1 du vil.** La $p_K=\frac{1{,}5}K$ og $p_0=1-\frac{1{,}5}K$. Snittet er 1,5. Men $q\ge p_0=1-\frac{1{,}5}K$, som går mot 1 når $K\to\infty$.

**Lærdom.** $\mu$ avgjør *om* slekten kan overleve, men ikke hvor sannsynlig det er. Til det trengs hele fordelingen.
@forgrening M 4 Smittesporing
Uten tiltak smitter hver person Poisson(3) andre. Med smittesporing blir hver smittet isolert før hun rekker å smitte noen, med sannsynlighet $v$. a) Hvor stor må $v$ minst være for at utbruddet sikkert skal dø ut? b) Finn utdøingssannsynligheten fra én smittet når $v=0{,}5$.
? v = 2/3
? q = 0.708595
! Den genererende funksjonen er $G(s)=v+(1-v)e^{3(s-1)}$.
! Løs $q=G(q)$ med iterasjon: Sett inn, regn ut, sett inn igjen.
--
**Fordelingen.** Med $v$ smitter personen ingen, ellers Poisson(3): $G(s)=v+(1-v)e^{3(s-1)}$ og $\mu=3(1-v)$.

**a)** $\mu\le1$ gir $v\ge\frac23$.

**b) Ligningen.** $q=0{,}5+0{,}5e^{3(q-1)}$ kan ikke løses eksakt med vanlige funksjoner.

**Iterer fra 0.** $0{,}5249$, $0{,}6202$, $0{,}6600$, … Følgen vokser mot $q$, fordi den er $\mathbb P(X_n=0)$ (første verdi er generasjon 1).

**Grensen** er $q=0{,}709$. Kontroll: $0{,}5+0{,}5e^{-0{,}8742}=0{,}7086$ ✓.

**Tolkning.** Selv med $\mu=1{,}5$ dør 7 av 10 utbrudd ut av seg selv. Med 10 smittede ved start er sannsynligheten bare $0{,}709^{10}=0{,}03$.
@forgrening R 4 Hvor stort blir utbruddet?
$p_0=0{,}6$ og $p_2=0{,}4$. La $N$ være antall individer i alle generasjoner til sammen, medregnet stamfaren. Finn $\mathbb P(N=3)$, $\mathbb P(N=5)$ og $\mathbb E[N]$.
? P(N=3) = 0.144
? P(N=5) = 0.06912
? E[N] = 5
! Med $n$ individer som får barn (to hver) er $N=2n+1$.
! Tell formene: Hvor mange måter kan familietreet se ut på?
--
**Struktur.** Hvis $n$ individer får to barn hver, er $N=1+2n$. Da får $n+1$ ingen barn.

**Hvert tre** med $n$ forgreninger har sannsynlighet $0{,}4^n\cdot0{,}6^{n+1}$.

**$N=3$.** $n=1$ gir ett tre: $0{,}4\cdot0{,}6^2=0{,}144$.

**$N=5$.** $n=2$: Stamfaren får to barn, og ett av dem får to. Det er 2 trær: $2\cdot0{,}16\cdot0{,}216=0{,}0691$.

**Forventningen.** $\mu=0{,}8$, så $\mathbb E[N]=\frac1{1-0{,}8}=5$.

**Alternativt** gir $H(s)=s\,G(H(s))$ hele fordelingen. Her: $H=s(0{,}6+0{,}4H^2)$.
@forgrening R 4 Slekter som dør ut, er annerledes
Antall barn er Poisson(2). Finn $q$, og forventet antall individer i alt *gitt* at slekten dør ut.
? q = 0.203188
? E[N | utdøing] = 1.684567
! Gitt utdøing er barnefordelingen $\hat p_k=p_kq^{k-1}$. Hvilken fordeling er det?
--
**Finn $q$.** $q=e^{2(q-1)}$. Iterasjon fra 0 gir $0{,}135$, $0{,}177$, $0{,}193$, … mot $0{,}203$.

**Betinget barnetall.** $\hat p_k=\frac{p_kq^k}q=\frac1qe^{-2}\frac{(2q)^k}{k!}$.

**Kjenn igjen.** Siden $q=e^{2q-2}$, er $\frac{e^{-2}}q=e^{-2q}$. Altså er $\hat p_k=e^{-2q}\frac{(2q)^k}{k!}$, som er Poisson$(2q)$.

**Nytt snitt.** $\hat\mu=2q=0{,}406<1$.

**Forventet totalt.** $\frac1{1-0{,}406}=1{,}68$.

**Tolkning.** En voksende slekt som likevel dør ut, ser ut som en *krympende* slekt. Utdøing skjer nesten alltid tidlig.
@forgrening R 4 Med innvandring
Hver generasjon får individene Poisson(0,8) barn hver, og i tillegg kommer Poisson(2) innvandrere. Finn forventning og varians for antallet i likevekt.
? Forventning = 10
? Varians = 27.777778
! $X_{n+1}$ er en tilfeldig sum pluss et uavhengig ledd. I likevekt er momentene like før og etter.
--
**Forventning.** $m=0{,}8m+2$, så $m=10$.

**Varians, total varians.** Gitt $X_n$ er variansen til barna $0{,}8X_n$ og forventningen $0{,}8X_n$: $v=0{,}8m+0{,}64v+2$.

**Løs.** $0{,}36v=8+2=10$, så $v=27{,}8$.

**Er likevekten Poisson?** Nei, for da ville variansen vært 10. Slektene gjør at individene kommer i klynger.

**Hvorfor finnes likevekten?** Hver slekt dør ut fordi $0{,}8<1$, mens innvandringen stadig fyller på. Uten innvandring er 0 absorberende.
@forgrening E 4 Paradokset når μ = 1
Med $\mu=1$ og positiv varians er $\mathbb E[X_n]=1$ for alle $n$, men slekten dør ut med sannsynlighet 1. Forklar hvordan begge deler kan stemme. Hva må skje med $\mathbb E[X_n\mid X_n>0]$?
! $\mathbb E[X_n]=\mathbb E[X_n\mid X_n>0]\,\mathbb P(X_n>0)$.
--
**Del opp forventningen.** $1=\mathbb E[X_n\mid X_n>0]\cdot\mathbb P(X_n>0)$.

**Den andre faktoren går mot 0,** siden slekten dør ut med sannsynlighet 1. Da må $\mathbb E[X_n\mid X_n>0]\to\infty$.

**Tolkning.** Snittet på 1 holdes oppe av stadig færre, men stadig større slekter. Variansen $n\sigma^2$ vokser tilsvarende.

**Hvor store?** Sannsynligheten for å leve i generasjon $n$ er omtrent $\frac2{n\sigma^2}$, så overlevende slekter har omtrent $\frac{n\sigma^2}2$ individer.

**Generell lærdom.** $X_n\to0$ med sannsynlighet 1 betyr ikke at $\mathbb E[X_n]\to0$. Grense og forventning kan ikke alltid byttes.
@lagerstyring B 3 Når er beholdningen en Markovkjede?
Beholdningen ved periodeslutt er $X_{n+1}=\max(b(X_n)-D_{n+1},0)$, der $b(i)=c$ for $i\le m$ og ellers $b(i)=i$. Vis at $(X_n)$ er en Markovkjede når $D_1,D_2,\dots$ er uavhengige, likt fordelte og uavhengige av $X_0$. Gi et eksempel der egenskapen svikter.
! Skriv ut $\mathbb P(X_{n+1}=j\mid X_n=i,\dots,X_0=i_0)$, og bruk at $D_{n+1}$ er uavhengig av fortiden.
--
**Fortiden** $X_0,\dots,X_n$ er en funksjon av $X_0,D_1,\dots,D_n$.

**Neste verdi.** $\mathbb P(X_{n+1}=j\mid X_n=i,\dots,X_0=i_0)=\mathbb P(\max(b(i)-D_{n+1},0)=j\mid X_n=i,\dots)$.

**Uavhengighet.** $D_{n+1}$ er uavhengig av $X_0,D_1,\dots,D_n$, så betingelsen kan strykes: $=\mathbb P(\max(b(i)-D_{n+1},0)=j)=p_{ij}$. Uttrykket avhenger bare av $i$ og $j$, ikke av $n$. ∎

**Når det svikter.** Er etterspørselen høy flere dager på rad (høysesong), forteller gamle $X$-verdier noe om $D_{n+1}$.

**Reparasjon.** Ta sesongen med i tilstanden: $(X_n,S_n)$.
@lagerstyring B 4 Mer på lager gir aldri mer tap
La $u(b)=\mathbb E[(D-b)^+]$ være forventet tapt salg når perioden starter med $b$ på lager. Vis at $u(b)-u(b+1)=\mathbb P(D>b)$. Bruk det til å vise at regelen $m=c-1$ gir minst mulig tap per periode, og at gevinsten ved én ekstra vare på lager stadig blir mindre.
! Hva er $(D-b)^+-(D-b-1)^+$ når $D\le b$, og når $D\ge b+1$?
--
**Én vare til.** Er $D\le b$, er begge ledd 0. Er $D\ge b+1$, er differansen 1. Ta forventning: $u(b)-u(b+1)=\mathbb P(D\ge b+1)=\mathbb P(D>b)\ge0$.

**$u$ er avtagende.** Uansett regel starter en periode med høyst $c$. Derfor er tapet i hver periode minst $u(c)$ i forventning.

**Regelen $m=c-1$** gir $b=c$ i hver periode, og tapet er nøyaktig $u(c)$. Ingen regel gjør det bedre. ∎

**Avtagende nytte.** $\mathbb P(D>b)$ synker når $b$ øker. Vare nummer to er mer verdt enn vare nummer ti.

**Men** tap er bare én del av kostnaden. Er påfyll dyrt, kan en lavere terskel være billigere totalt.
@lagerstyring F 4 Tap regnet fra feil beholdning
Lageret har plass til 2 og fylles når det er tomt ved periodeslutt. $D=0,1,2$ med sannsynlighet $\frac14,\frac12,\frac14$, og $\pi=(0{,}45;0{,}40;0{,}15)$ på $\{0,1,2\}$. En student regner tapt salg som $0{,}45\cdot\mathbb E[D]+0{,}40\cdot\frac14=0{,}55$. Finn feilen og riktig tap per periode.
? Tap = 0.1
! Med hvor mye starter perioden når forrige sluttet på 0?
--
**Feilen.** Studenten lar perioden starte med 0 når forrige sluttet på 0. Men da fylles lageret først, og perioden starter med 2.

**Riktig tap for hver tilstand.** Slutt på 0 gir start 2: Ingen etterspørsel er over 2, så tapet er 0. Slutt på 2 gir også 0.

**Slutt på 1** gir start 1. Tapet er 1 når $D=2$: $\frac14$ i forventning.

**Svar.** $0{,}40\cdot\frac14=0{,}10$.

**Kontroll.** Solgt per periode er $1-0{,}1=0{,}9$. Fylt på per periode er $0{,}45\cdot2=0{,}9$ ✓. Inn må være lik ut i likevekt.
@lagerstyring F 3 To slags servicegrad
Lageret fylles alltid til 1. Etterspørselen er 0 eller 3 med $\frac12$ hver. En leder sier: «Vi går tomme i halvparten av periodene, så vi dekker halvparten av etterspørselen.» Hvor stor andel av etterspørselen dekkes?
? Andel = 1/3
! Sammenlign forventet salg med forventet etterspørsel.
--
**Hva 50 % måler.** Andelen *perioder* uten mangel.

**Andel etterspørsel.** Forventet salg per periode er $\frac12\cdot1=0{,}5$. Forventet etterspørsel er $1{,}5$. Andelen er $\frac{0{,}5}{1{,}5}=\frac13$.

**Hvorfor er de ulike?** Når det først er mangel, mangler det mye: 2 av 3.

**Feilen** er å bruke andelen perioder som om alle periodene var like store. Det er samme tankefeil som i inspeksjonsparadokset: Vei med størrelsen.
@lagerstyring K 3 Priser som gjør hver regel best
Med terskel 0 er det 0,45 påfyll og 0,10 tapte salg per periode. Med terskel 1 er det 0,75 påfyll og ingen tap. Et påfyll koster $a$ og et tapt salg $b$. Finn et par $(a,b)$ der hver av reglene er best, og et par der de er like gode.
! Sett opp de to kostnadene og sammenlign.
--
**Kostnadene.** $K_0=0{,}45a+0{,}10b$ og $K_1=0{,}75a$.

**Sammenlign.** $K_0<K_1$ når $0{,}10b<0{,}30a$, altså $b<3a$.

**Terskel 0 best.** $(a,b)=(2,1)$: $1{,}0$ mot $1{,}5$.

**Terskel 1 best.** $(a,b)=(1,10)$: $1{,}45$ mot $0{,}75$.

**Like gode.** $(a,b)=(1,3)$: Begge gir $0{,}75$.

**Innsikt.** Bare *forholdet* $\frac ba$ betyr noe. Dobler du begge prisene, endres kostnaden, men ikke valget.
@lagerstyring M 4 En vare som blir dårlig
Hver morgen lages én enhet, som må selges samme dag eller neste dag. Eldste selges først. Etterspørselen er 0, 1 eller 2 med 0,3, 0,4 og 0,3. Finn andelen dager der noe kastes, og forventet tapt salg per dag.
? Andel kastet = 0.15
? Tapt salg = 0.15
! La $X$ være antall dagsgamle enheter om morgenen, 0 eller 1. Hva skjer for hver etterspørsel?
--
**Fra $X=0$** (bare den nye). $D=0$: Den nye blir dagsgammel, $X=1$. $D=1$: $X=0$. $D=2$: $X=0$ og 1 tapt salg.

**Fra $X=1$** (én gammel og én ny). $D=0$: Den gamle kastes, den nye spares, $X=1$. $D=1$: Den gamle selges, $X=1$. $D=2$: Begge selges, $X=0$.

**Likevekt.** $p_{01}=0{,}3$ og $p_{10}=0{,}3$ gir $\pi=\left(\frac12,\frac12\right)$.

**Kastet.** $\frac12\cdot0{,}3=0{,}15$ per dag. **Tapt salg.** $\frac12\cdot0{,}3=0{,}15$ per dag.

**Kontroll.** Laget: 1 per dag. Solgt: $1-0{,}15=0{,}85$. Etterspørsel: $1=0{,}85+0{,}15$ ✓.
@lagerstyring R 4 Hvor stort bør lageret være?
Lageret fylles til $c$ før hver periode. $\mathbb P(D=k)=\left(\frac12\right)^{k+1}$ for $k=0,1,2,\dots$. Hver enhet som er igjen, koster 1, og hvert tapte salg koster 8. Finn den beste $c$ og kostnaden per periode.
? c = 3
? Kostnad = 3.125
! Vis at $\mathbb E[(D-c)^+]=2^{-c}$.
! Igjen på lager: $c-\mathbb E[\min(D,c)]$.
--
**Tapt salg.** $\mathbb P(D>k)=2^{-(k+1)}$. $\mathbb E[(D-c)^+]=\sum_{k\ge c}\mathbb P(D>k)=\sum_{k\ge c}2^{-(k+1)}=2^{-c}$.

**Solgt.** $\mathbb E[D]=1$ (sett $c=0$), så $\mathbb E[\min(D,c)]=1-2^{-c}$.

**Igjen.** $c-1+2^{-c}$.

**Kostnaden.** $K(c)=c-1+2^{-c}+8\cdot2^{-c}=c-1+9\cdot2^{-c}$.

**Prøv.** $K(2)=3{,}25$, $K(3)=3{,}125$, $K(4)=3{,}5625$. Best er $c=3$.

**Marginalt.** Én til lønner seg så lenge $9\cdot2^{-(c+1)}>1$. Det gjelder for $c=2$, men ikke for $c=3$ ✓.
@lagerstyring R 4 Regn med sykluser
Lageret har plass til 3 og fylles når det er tomt. Etterspørselen er 1 eller 2 med $\frac12$ hver. Finn andelen perioder med påfyll og forventet tapt salg per periode.
? Andel påfyll = 0.444444
? Tapt per periode = 0.166667
! En syklus går fra fullt lager til tomt. La $k_i$ være forventet antall perioder til lageret er tomt fra $i$.
--
**Lengden.** $k_1=1$. $k_2=1+\frac12k_1=1{,}5$. $k_3=1+\frac12k_2+\frac12k_1=2{,}25$.

**Andel påfyll.** Ett påfyll per syklus: $\frac1{2{,}25}=0{,}444$.

**Tapt salg.** Det tapes 1 når perioden starter med 1 og etterspørselen er 2. Lageret er innom 1 med sannsynlighet $\frac12$ (rett fra 3) pluss $\frac12\cdot\frac12$ (via 2) $=\frac34$.

**Per syklus.** $\frac34\cdot\frac12=\frac38$. Per periode: $\frac{0{,}375}{2{,}25}=\frac16$.

**Kontroll.** Etterspørsel per syklus: $1{,}5\cdot2{,}25=3{,}375$. Solgt: 3. Tapt: 0,375 ✓.
@lagerstyring R 4 Bytt slitt del, eller vent?
En del er ny, slitt eller ødelagt. Hver periode blir en ny del slitt med 0,2, og en slitt blir ødelagt med 0,5. A: Bytt så snart den er slitt, til 4. B: Vent til den er ødelagt, og bytt til 10. Byttet er gjort før neste periode. Finn kostnad per periode for hver regel, og hvor dyr en ødelagt del må være før A er best.
? A = 0.8
? B = 1.428571
? Grense = 5.6
! En syklus er tiden fra ny del til neste nye del.
--
**A.** Delen er ny i $\frac1{0{,}2}=5$ perioder i snitt. Kostnad per periode: $\frac45=0{,}8$.

**B.** Den er slitt i $\frac1{0{,}5}=2$ til: 7 perioder i alt. $\frac{10}7=1{,}43$.

**Grensen.** Med pris $C$ for en ødelagt del er B like god når $\frac C7=0{,}8$, altså $C=5{,}6$.

**Svar.** A er best når $C>5{,}6$, altså når en ødelagt del koster mer enn 1,4 ganger et planlagt bytte.

**Uten sykluser** ville du løst $\pi P=\pi$ for hver regel. Det gir det samme, men tar lengre tid.
@lagerstyring E 3 Oppskriften, og hvor den kan svikte
Forklar i fire trinn hvordan du finner den beste terskelen for en lagermodell. Pek for hvert trinn på en antakelse som må holde.
! Tilstand, matrise, likevekt, kostnad.
--
**1. Velg tilstand og regel.** Beholdning ved periodeslutt og terskel $m$. *Antakelse:* Beholdningen er alt som trengs for å beskrive fremtiden (ingen leveringstid, ingen sesong).

**2. Sett opp $P$ for hver $m$.** *Antakelse:* Etterspørselen er uavhengig fra periode til periode, med samme fordeling.

**3. Finn $\pi$ for hver $m$.** *Antakelse:* Det er én lukket klasse, så $\pi$ er entydig. Aperiodisitet trengs ikke.

**4. Regn ut $\sum_i\pi_if(i)$, og velg den minste.** Ergodeteoremet sier at det er langtidssnittet. *Antakelse:* Du vurderer det lange løp. For få perioder betyr startbeholdningen noe.

**Vanlig feil.** Å gjenbruke $\pi$ fra én terskel når du regner på en annen. Regelen er en del av kjeden.
@poisson B 3 Summen av to uavhengige prosesser
$(N_t)$ og $(M_t)$ er uavhengige Poissonprosesser med ratene $\lambda$ og $\mu$. Vis at $S_t=N_t+M_t$ er en Poissonprosess med rate $\lambda+\mu$. Hvor brukes uavhengigheten?
! Sjekk start i 0, uavhengige tilvekster og Poissonfordelte tilvekster.
--
**Start.** $S_0=0$.

**Uavhengige tilvekster.** For disjunkte intervaller er tilvekstene til $N$ uavhengige av hverandre, det samme gjelder $M$, og $N$ og $M$ er uavhengige. Da er alle tilvekstene uavhengige, og det er summene også.

**Fordelingen.** $S_t-S_s$ er en sum av uavhengige Poisson$(\lambda(t-s))$ og Poisson$(\mu(t-s))$. De genererende funksjonene ganges: $e^{\lambda(t-s)(z-1)}e^{\mu(t-s)(z-1)}=e^{(\lambda+\mu)(t-s)(z-1)}$. Det er Poisson$((\lambda+\mu)(t-s))$. ∎

**Uavhengigheten er nødvendig.** Med $M=N$ er $S_t=2N_t$, som hopper med 2 om gangen og ikke er en Poissonprosess.
@poisson B 4 Gitt antallet er tidspunktene uniforme
La $(N_t)$ ha rate $\lambda$ og $0<s<t$. Vis at $N_s$ gitt $N_t=n$ er binomisk$\left(n,\frac st\right)$. Vis også at tidspunktet for den ene hendelsen, gitt $N_t=1$, er uniformt på $[0,t]$.
! $\{N_s=k,N_t=n\}=\{N_s=k\}\cap\{N_t-N_s=n-k\}$.
--
**Uavhengige tilvekster.** $\mathbb P(N_s=k,N_t=n)=e^{-\lambda s}\frac{(\lambda s)^k}{k!}\cdot e^{-\lambda(t-s)}\frac{(\lambda(t-s))^{n-k}}{(n-k)!}$.

**Del på $\mathbb P(N_t=n)=e^{-\lambda t}\frac{(\lambda t)^n}{n!}$.** Eksponentialene og $\lambda^n$ forkortes.

**Resultat.** $\binom nk\left(\frac st\right)^k\left(1-\frac st\right)^{n-k}$.

**Én hendelse.** Med $n=1$ er $\mathbb P(J_1\le s\mid N_t=1)=\mathbb P(N_s=1\mid N_t=1)=\frac st$. Det er den uniforme fordelingsfunksjonen på $[0,t]$. ∎

**Raten er borte.** Når antallet er kjent, forteller tidspunktene ingenting om $\lambda$.
@poisson F 3 Glemte hva som var gitt
Kunder kommer med rate 4 per time. Du vet at det kom nøyaktig 2 i løpet av en time. En student regner sannsynligheten for at begge kom i første halvtime som $e^{-2}\frac{2^2}{2!}=0{,}271$. Finn feilen og riktig svar.
? Sannsynlighet = 1/4
! Er $N_{1/2}$ uavhengig av $N_1$?
--
**Feilen.** $0{,}271$ er $\mathbb P(N_{1/2}=2)$ *uten* opplysningen. Opplysningen $N_1=2$ endrer fordelingen.

**Riktig.** Gitt 2 hendelser er hver av dem i første halvtime med $\frac12$, uavhengig: $\left(\frac12\right)^2=\frac14$.

**Kontroll.** $\frac{\mathbb P(N_{1/2}=2)\,\mathbb P(\text{ingen i siste halvdel})}{\mathbb P(N_1=2)}=\frac{0{,}2707\cdot0{,}1353}{0{,}1465}=0{,}25$ ✓.

**Uavhengighet** gjelder tilvekster over *disjunkte* intervaller. $[0,\frac12]$ er en del av $[0,1]$.
@poisson F 4 Annenhver er ikke halvparten
Hendelser kommer med rate 2. Du beholder hendelse nummer 2, 4, 6, … En student sier: «Det er uttynning med $p=\frac12$, så sannsynligheten for ingen beholdte på en tidsenhet er $e^{-1}=0{,}368$.» Finn riktig sannsynlighet.
? Sannsynlighet = 0.406006
! Når kommer den første du beholder?
--
**Feilen.** Uttynning krever at hver hendelse beholdes *uavhengig* av de andre. Her er valget fullt bestemt av nummeret.

**Riktig.** Ingen beholdte betyr høyst 1 hendelse i alt: $\mathbb P(N_1\le1)=e^{-2}(1+2)=3e^{-2}=0{,}406$.

**Mellomtidene** mellom de beholdte er summer av to eksponentialvariabler, altså Gamma(2, 2). De er ikke hukommelsesløse.

**Sammenlign.** Raten er den samme, 1 per tidsenhet, men annenhver-prosessen er jevnere. Mellomtiden har varians $\frac12$ mot 1 for en Poissonprosess med rate 1.
@poisson K 4 Riktig fordeling, men ikke en Poissonprosess
Konstruer en voksende telleprosess $(N_t)$ der $N_t\sim\text{Poisson}(t)$ for hver $t$, men som ikke er en Poissonprosess. Begrunn begge deler.
! Bruk ett eneste uniformt tall $U$ til å lage hele prosessen.
! La $N_t$ være den minste $k$ med $\mathbb P(\text{Poisson}(t)\le k)\ge U$.
--
**Konstruksjonen.** Trekk $U$ uniformt på $(0,1)$ én gang. La $F_t$ være fordelingsfunksjonen til Poisson$(t)$, og $N_t=\min\{k:F_t(k)\ge U\}$.

**Riktig fordeling.** $\mathbb P(N_t\le k)=\mathbb P(U\le F_t(k))=F_t(k)$.

**Voksende.** $F_t(k)$ avtar når $t$ øker, så $N_t$ kan bare vokse.

**Ikke uavhengige tilvekster.** Hele banen er bestemt av $U$. Kjenner du første hopptid $J_1$, er $U=e^{-J_1}$ kjent, og resten av banen kan regnes ut.

**Poenget.** Definisjonen av Poissonprosessen krever uavhengige tilvekster. Fordelingen ved hvert enkelt tidspunkt er ikke nok, akkurat som for Brownsk bevegelse.
@poisson M 4 Krysse en vei
Biler passerer som en Poissonprosess med rate 6 per minutt. Du trenger 10 sekunder uten biler for å gå over. Hvor sannsynlig er det at du kan gå med en gang, og hvor lenge må du i snitt vente før du kan begynne?
? Gå med en gang = 0.367879
? Ventetid i sekunder = 7.182818
! La $w$ være forventet ventetid. Kommer første bil etter $s<\frac16$ minutt, har du ventet $s$ og starter på nytt.
! $w=\int_0^T(s+w)\lambda e^{-\lambda s}\,ds$ med $T=\frac16$.
--
**Med en gang.** Ingen bil på $T=\frac16$ minutt: $e^{-6/6}=e^{-1}=0{,}368$.

**Ligningen.** $w=\int_0^Ts\lambda e^{-\lambda s}ds+w(1-e^{-\lambda T})$.

**Integralet.** $\int_0^Ts\lambda e^{-\lambda s}ds=\frac{1-e^{-\lambda T}}\lambda-Te^{-\lambda T}$.

**Løs.** $w\,e^{-\lambda T}=\frac{1-e^{-\lambda T}}\lambda-Te^{-\lambda T}$, så $w=\frac{e^{\lambda T}-1}\lambda-T=\frac{e-1}6-\frac16=\frac{e-2}6$ minutt.

**Tall.** $\frac{0{,}71828}6=0{,}1197$ minutt $=7{,}18$ sekunder.

**Med dobbelt så mye trafikk** er $\lambda T=2$ og ventetiden $\frac{e^2-3}{12}$ minutt $=21{,}9$ sekunder. Den vokser eksponentielt.
@poisson R 4 Hvor mange er her nå?
Kunder kommer til en tom butikk fra kl. 0 med rate 10 per time. Hver blir en tid som er uniform på $[0,1]$ time. Finn forventet antall inne etter en halv time og etter lang tid, og sannsynligheten for at butikken er tom etter en halv time.
? Etter ½ time = 3.75
? Lang tid = 5
? P(tom) = 0.0235177
! En kunde som kom for $u$ timer siden, er her fortsatt med sannsynlighet $1-u$. Merk kundene med det.
--
**Tidsavhengig uttynning.** Behold kunder som fortsatt er inne ved tid $t$. Antallet er Poissonfordelt med forventning $\int_0^t10\,\mathbb P(\text{opphold}>u)\,du$.

**Halv time.** $10\int_0^{0{,}5}(1-u)\,du=10(0{,}5-0{,}125)=3{,}75$.

**Lang tid ($t\ge1$).** $10\int_0^1(1-u)\,du=5$. Det er rate ganger snittopphold, som i Littles lov.

**Tom.** $e^{-3{,}75}=0{,}0235$.

**Fordelingen til oppholdet** påvirker bare grensen gjennom snittet. Etter en halv time betyr derimot hele fordelingen noe.
@poisson R 4 Samle alle når noen er sjeldne
Hver pakke har kort av type 1, 2 eller 3 med sannsynlighet 0,5, 0,3 og 0,2. Finn forventet antall pakker til du har alle tre typene.
? Pakker = 6.654762
! La pakkene komme som en Poissonprosess med rate 1. Da er de tre typene uavhengige prosesser.
! $\mathbb E[\max]$ med inklusjon og eksklusjon.
--
**Lag kontinuerlig tid.** Med rate 1 er forventet tid lik forventet antall pakker (hver mellomtid er 1 i snitt og uavhengig av typene).

**Uavhengige klokker.** Første kort av type $i$ kommer etter $T_i\sim\text{Exp}(p_i)$, og de tre er uavhengige.

**Vi vil ha $\mathbb E[\max(T_1,T_2,T_3)]$.** Minimum av $T_i$ og $T_j$ har rate $p_i+p_j$.

**Regn ut.** $\left(2+\frac{10}3+5\right)-\left(\frac1{0{,}8}+\frac1{0{,}7}+\frac1{0{,}5}\right)+1=10{,}333-4{,}679+1=6{,}655$.

**Sammenlign.** Med like sannsynlige kort er svaret 5,5. Sjeldne typer gjør det dyrere.
@poisson R 3 Mål i en fotballkamp
Hjemmelaget scorer med rate 1,5 og bortelaget med rate 1 per kamp, som uavhengige Poissonprosesser. Finn sannsynligheten for at hjemmelaget scorer først (gitt at det blir mål), for 0–0, og for at det ender 2–1.
? Hjemme først = 0.6
? P(0–0) = 0.082085
? P(2–1) = 0.0923456
! For 2–1: Bruk uavhengigheten direkte, eller 3 mål i alt og fordelingen av dem.
--
**Først.** Målene er en Poissonprosess med rate 2,5. Hvert er hjemmemål med $\frac{1{,}5}{2{,}5}=0{,}6$, uavhengig av tidspunktet.

**0–0.** $e^{-2{,}5}=0{,}082$.

**2–1 direkte.** $e^{-1{,}5}\frac{1{,}5^2}2\cdot e^{-1}\cdot1=0{,}2510\cdot0{,}3679=0{,}0923$.

**2–1 via totalen.** Tre mål: $e^{-2{,}5}\frac{2{,}5^3}6=0{,}2138$. To av tre er hjemmemål: $3\cdot0{,}6^2\cdot0{,}4=0{,}432$. Produktet er $0{,}0923$ ✓.

**Svakhet i modellen.** Ratene endrer seg i virkeligheten med stillingen. Da er ikke prosessene uavhengige.
@poisson E 3 Uavhengige, men ikke gitt totalen
Kunder er menn eller kvinner, uavhengig av hverandre, og kommer som en Poissonprosess. Forklar hvorfor antall menn og antall kvinner på en dag er uavhengige, selv om de er fullt avhengige når totalen er kjent. Hva skjer hvis totalen i stedet er nøyaktig 100 hver dag?
! Hva forteller mange menn om totalen? Og hva forteller det om kvinnene, gitt totalen?
--
**To virkninger.** Mange menn tyder på at det kom mange kunder i alt, og det taler for flere kvinner. Gitt en bestemt total betyr mange menn derimot færre kvinner.

**For Poisson utligner de hverandre nøyaktig.** $\mathbb P(m,k)=e^{-\lambda}\frac{\lambda^{m+k}}{(m+k)!}\binom{m+k}mp^m(1-p)^k=e^{-\lambda p}\frac{(\lambda p)^m}{m!}\cdot e^{-\lambda(1-p)}\frac{(\lambda(1-p))^k}{k!}$. Den simultane sannsynligheten er et produkt.

**Total på nøyaktig 100.** Bare den andre virkningen er igjen: $K=100-M$, med korrelasjon $-1$.

**Generelt.** Kovariansen er $p(1-p)(\operatorname{Var}(N)-\mathbb E[N])$. Den er 0 nettopp når varians og forventning er like, som for Poisson.
@kontinuerlig B 4 Utled bakoverligningen
En endelig kjede har $p_{ij}(h)=\delta_{ij}+q_{ij}h+o(h)$. Vis at $P'(t)=QP(t)$ og $P'(t)=P(t)Q$. Hva er forskjellen på de to i ord?
! $P(t+h)=P(h)P(t)=P(t)P(h)$.
--
**Chapman–Kolmogorov.** $P(t+h)=P(h)P(t)$, der den lille biten er først.

**Sett inn.** $P(h)=I+hQ+o(h)$, så $\frac{P(t+h)-P(t)}h=QP(t)+\frac{o(h)}hP(t)$.

**La $h\to0$.** $P'(t)=QP(t)$. Siden kjeden er endelig, er det trygt å ta grensen ledd for ledd. ∎

**Den andre rekkefølgen.** $P(t+h)=P(t)P(h)$ gir på samme måte $P'(t)=P(t)Q$.

**I ord.** Bakover: Hva skjer i det første lille øyeblikket, fra *starten* $i$? Hold sluttstedet fast. Fremover: Hva skjer i det siste lille øyeblikket, inn til *sluttstedet* $j$? Hold starten fast.
@kontinuerlig B 3 Likevekt for kjeden og hoppkjeden
La $Q$ ha rater $q_i>0$ og hoppkjede $\Pi$ med $\pi_{ij}=\frac{q_{ij}}{q_i}$ for $i\ne j$. Vis at $\lambda Q=0$ hvis og bare hvis $\mu_i=\lambda_iq_i$ oppfyller $\mu\Pi=\mu$.
! Skriv ut element $j$ i $\lambda Q$, og skill ut diagonalen.
--
**Element $j$.** $(\lambda Q)_j=\sum_{i\ne j}\lambda_iq_{ij}-\lambda_jq_j$.

**Sett inn $q_{ij}=q_i\pi_{ij}$.** $(\lambda Q)_j=\sum_{i\ne j}\lambda_iq_i\pi_{ij}-\lambda_jq_j=\sum_i\mu_i\pi_{ij}-\mu_j=(\mu\Pi)_j-\mu_j$, siden $\pi_{jj}=0$.

**Konklusjon.** Venstresiden er 0 for alle $j$ nøyaktig når $\mu\Pi=\mu$. ∎

**Tolkning.** $\mu_i$ teller *besøk*, $\lambda_i=\frac{\mu_i}{q_i}$ teller *tid*: antall besøk ganger snittopphold.

**Advarsel.** Selv om $\mu$ kan normeres, trenger ikke $\lambda$ å kunne det, eller omvendt. I uendelige tilstandsrom må begge sjekkes.
@kontinuerlig F 3 Andel besøk eller andel tid
En maskin går fra virker til defekt med rate 1 og tilbake med rate 10. En student ser på hoppkjeden, som veksler, og sier: «Maskinen virker halvparten av tiden.» Finn riktig andel.
? Andel = 10/11
! Hvor lenge er den i hver tilstand per besøk?
--
**Hva som er riktig.** Halvparten av *besøkene* er i «virker».

**Feilen.** Oppholdene er ulike: 1 i snitt når den virker, og $\frac1{10}$ når den er defekt.

**Riktig andel.** $\frac1{1+0{,}1}=\frac{10}{11}=0{,}909$. Balanse gir det samme: $1\cdot\pi_v=10\cdot\pi_d$.

**Når er svarene like?** Når alle $q_i$ er like. Da er oppholdene like lange, og besøk og tid gir samme fordeling.
@kontinuerlig F 3 En tilnærming brukt for langt
$Q=\begin{pmatrix}-3&3\\1&-1\end{pmatrix}$. En student bruker $P(t)\approx I+tQ$ med $t=1$ og får $p_{11}(1)=-2$. Forklar feilen, og finn $p_{11}(1)$.
? p₁₁(1) = 0.263737
! For to tilstander er $p_{11}(t)=\pi_1+(1-\pi_1)e^{-(\text{sum av ratene})t}$.
--
**Feilen.** $P(t)=I+tQ+o(t)$ gjelder bare når $t$ er *liten*. Leddene $\frac{t^2}2Q^2$ og videre er store når $t=1$.

**Riktig.** $\pi_1=\frac1{3+1}=0{,}25$, så $p_{11}(1)=0{,}25+0{,}75e^{-4}=0{,}264$.

**Når er tilnærmingen brukbar?** Når $t\cdot\max q_i$ er mye mindre enn 1. For $t=0{,}01$ gir den 0,970, og eksakt er 0,9706.

**Vil du bruke små steg?** $\left(I+\frac tnQ\right)^n\to e^{tQ}$. Med $\frac tn\le\frac1{\max q_i}$ er hver faktor en ekte overgangsmatrise.
@kontinuerlig K 3 Samme hopp eller samme likevekt
Finn a) to generatorer på $\{1,2\}$ med samme hoppkjede og ulik likevekt, b) to generatorer på $\{1,2,3\}$ med samme likevekt og ulik hoppkjede. Hva viser det om hva $Q$ inneholder?
! b) Uniform likevekt får du når kolonnene i $Q$ også summerer til 0.
--
**a)** $\begin{pmatrix}-1&1\\1&-1\end{pmatrix}$ og $\begin{pmatrix}-1&1\\5&-5\end{pmatrix}$. Begge veksler alltid, men likevektene er $\left(\frac12,\frac12\right)$ og $\left(\frac56,\frac16\right)$.

**b)** Ringen: $\begin{pmatrix}-1&1&0\\0&-1&1\\1&0&-1\end{pmatrix}$. Alle til alle: $\begin{pmatrix}-2&1&1\\1&-2&1\\1&1&-2\end{pmatrix}$. Radene og kolonnene summerer til 0 i begge, så likevekten er uniform.

**Hoppkjedene er ulike.** I ringen er neste tilstand bestemt. I den andre er det $\frac12$ på hver.

**Hva $Q$ inneholder.** To ting: *hvor* kjeden går (hoppkjeden) og *hvor lenge* den venter ($q_i$). Likevekten avhenger av begge, men bestemmer ingen av dem.
@kontinuerlig M 4 Når begge svikter samtidig
Et system har to komponenter. Hver svikter med rate 0,1. I tillegg slår en felles hendelse ut alle som virker, med rate 0,02. En reparatør reparerer én om gangen med rate 1. Systemet virker når minst én virker. Finn andelen tid systemet er nede, og forventet tid fra begge virker til første gang begge er nede.
? Andel nede = 0.0366393
? Forventet tid = 28.448276
! Tilstand: antall som virker. Ratene er $2\to1$: 0,2, $2\to0$: 0,02, $1\to0$: 0,12.
! Bruk snitt for likevekten, og førstestegsligninger for tiden.
--
**Rater.** $2\to1$: $0{,}2$. $2\to0$: $0{,}02$. $1\to0$: $0{,}1+0{,}02=0{,}12$. $1\to2$: 1. $0\to1$: 1.

**Snitt rundt 2.** $0{,}22\pi_2=\pi_1$. **Snitt rundt 0.** $\pi_0=0{,}02\pi_2+0{,}12\pi_1=0{,}0464\pi_2$.

**Normer.** $\pi_2=\frac1{1{,}2664}$, så $\pi_0=\frac{0{,}0464}{1{,}2664}=0{,}0366$.

**Tid til nede.** $k_2=\frac1{0{,}22}+\frac{0{,}2}{0{,}22}k_1$ og $k_1=\frac1{1{,}12}+\frac1{1{,}12}k_2$. Sett inn: $k_2=5{,}3571+0{,}81169k_2$, så $k_2=28{,}4$.

**Uten fellesfeilen** er $\pi_0=\frac{0{,}02}{1{,}22}=0{,}0164$ og $k_2=65$. En liten felles årsak mer enn halverer tiden til systemet er nede. Det er den typiske svakheten ved «dobbel sikkerhet».
@kontinuerlig R 4 Rundt en ring
Kjeden går $1\to2\to3\to1$ med rate 1 i hvert steg. Finn $p_{11}(t)$, og regn ut $p_{11}(1)$.
? p₁₁(1) = 0.429705
! Egenverdiene til $Q$ er $\omega-1$ der $\omega^3=1$.
! Skriv $p_{11}(t)=\frac13+e^{-3t/2}(b\cos ct+d\sin ct)$, og bruk $p_{11}(0)=1$ og $p_{11}'(0)=-1$.
--
**Egenverdier.** $Q=S-I$ der $S$ er forskyvningen med $S^3=I$. Egenverdiene er $0$ og $e^{\pm2\pi i/3}-1=-\frac32\pm\frac{\sqrt3}2i$.

**Form.** $p_{11}(t)=\frac13+e^{-3t/2}\left(b\cos\frac{\sqrt3t}2+d\sin\frac{\sqrt3t}2\right)$, siden likevekten er uniform.

**Startkrav.** $p_{11}(0)=1$ gir $b=\frac23$. $p_{11}'(0)=q_{11}=-1$ gir $-\frac32\cdot\frac23+\frac{\sqrt3}2d=-1$, så $d=0$.

**Svar.** $p_{11}(t)=\frac13+\frac23e^{-3t/2}\cos\frac{\sqrt3t}2$.

**Ved $t=1$.** $\frac13+\frac23\cdot0{,}2231\cdot0{,}6480=0{,}430$.

**Alternativ kontroll.** Antall hopp er Poisson(1). Kjeden er i 1 når det er delelig med 3: $e^{-1}\left(1+\frac1{3!}+\frac1{6!}+\dots\right)=0{,}430$ ✓.
@kontinuerlig R 4 Før klokka ringer
Kjeden går $1\to2$ med rate 2 og $2\to3$ med rate 3. Finn sannsynligheten for å ha nådd 3 innen tid 1. Finn også sannsynligheten for å nå 3 før en uavhengig klokke med $\text{Exp}(1)$ ringer.
? P(T ≤ 1) = 0.693568
? P(før klokka) = 1/2
! $T$ er summen av to uavhengige eksponentialvariabler med ulike rater.
! For klokka: Bruk konkurrerende klokker i hver tilstand.
--
**Halen til summen.** $\mathbb P(T>t)=\frac{3}{3-2}e^{-2t}-\frac2{3-2}e^{-3t}=3e^{-2t}-2e^{-3t}$.

**Hvor kommer den fra?** $p_{11}(t)=e^{-2t}$ og $p_{12}(t)=2(e^{-2t}-e^{-3t})$. Summen er halen.

**Ved $t=1$.** $1-3e^{-2}+2e^{-3}=1-0{,}4060+0{,}0996=0{,}694$.

**Mot klokka.** I 1 vinner hoppet med $\frac2{2+1}=\frac23$. Klokka er hukommelsesløs, så i 2 starter kappløpet på nytt: $\frac3{3+1}=\frac34$. Til sammen $\frac12$.

**Samme tall som en Laplacetransform.** $\mathbb P(T<\text{Exp}(\theta))=\mathbb E[e^{-\theta T}]=\frac2{2+\theta}\cdot\frac3{3+\theta}$.
@kontinuerlig R 4 Når alt slettes innimellom
Meldinger kommer med rate 2 til en innboks. Med rate 1 blir hele innboksen tømt. Finn likevekten, forventet antall meldinger og sannsynligheten for minst 3.
? P(tom) = 1/3
? Forventet antall = 2
? P(minst 3) = 0.296296
! For $n\ge1$: Rate ut av $n$ er $2+1$. Rate inn kommer bare fra $n-1$.
--
**Balanse for $n\ge1$.** $(2+1)\pi_n=2\pi_{n-1}$, så $\pi_n=\frac23\pi_{n-1}$.

**Normer.** $\pi_n=\frac13\left(\frac23\right)^n$, en geometrisk fordeling fra 0.

**Forventning.** $\frac{2/3}{1/3}=2$. **Minst 3.** $\left(\frac23\right)^3=\frac8{27}=0{,}296$.

**Kontroll uten balanse.** Tiden siden siste tømming er $\text{Exp}(1)$, også bakover i tid. Antallet siden da er Poisson$(2S)$ med $S\sim\text{Exp}(1)$. Forventningen er $2\cdot1=2$ ✓.

**Alltid stabil.** Uansett hvor stor ankomstraten er, finnes likevekten, siden tømmingen har rate 1 i alle tilstander.
@kontinuerlig E 3 Hvorfor er kontinuerlig tid enklere, og farligere?
Forklar a) hvorfor vi aldri trenger å sjekke periode i kontinuerlig tid, b) hva eksplosjon er, og hvorfor begrensede rater utelukker det, c) hvorfor $\pi Q=0$ med en fordeling $\pi$ ikke alltid er nok i et uendelig tilstandsrom.
! a) Kan kjeden bli stående i $i$ i et vilkårlig langt tidsrom?
--
**a) Ingen periode.** $p_{ii}(t)\ge\mathbb P_i(\text{ingen hopp innen }t)=e^{-q_it}>0$ for alle $t$. Kjeden kan alltid være der den startet, så returene er ikke låst til bestemte tider.

**b) Eksplosjon** er uendelig mange hopp på endelig tid. Det skjer når oppholdene blir korte så raskt at summen av dem er endelig. Er $q_i\le\Lambda$ for alle $i$, er antall hopp innen $t$ dominert av en Poissonprosess med rate $\Lambda$, og den er endelig.

**c)** Kjeden kan eksplodere, og da beskriver ikke $Q$ hva som skjer etterpå. Teoremene sier derfor: irredusibel, *ikke-eksplosiv* og $\pi Q=0$ gir positivt rekurrent og $P(t)\to\pi$.

**I praksis.** Endelig tilstandsrom eller begrensede rater, og du kan se bort fra b) og c). Skriv likevel én setning om det på eksamen.
@fodselsdod B 3 Utled likevekten for M/M/1
Kunder kommer med rate $\lambda$ og betjenes med rate $\mu$. Finn når likevekten eksisterer, utled $\pi_n$ og vis at $L=\frac\rho{1-\rho}$ med $\rho=\frac\lambda\mu$.
! Snittbalanse mellom $n$ og $n+1$.
! $\sum n\rho^n=\frac\rho{(1-\rho)^2}$.
--
**Balanse.** $\lambda\pi_n=\mu\pi_{n+1}$, så $\pi_n=\rho^n\pi_0$.

**Normering.** $\sum_n\rho^n<\infty$ bare når $\rho<1$. Da er $\pi_0=1-\rho$ og $\pi_n=(1-\rho)\rho^n$. For $\rho\ge1$ finnes ingen likevekt.

**Forventet antall.** $L=(1-\rho)\sum_nn\rho^n$.

**Summen.** Deriver $\sum\rho^n=\frac1{1-\rho}$ og gang med $\rho$: $\sum n\rho^n=\frac\rho{(1-\rho)^2}$. Da er $L=\frac\rho{1-\rho}$. ∎

**Alternativt med haler.** $L=\sum_{n\ge1}\mathbb P(\text{minst }n)=\sum_{n\ge1}\rho^n$.
@fodselsdod B 4 Tiden i systemet er eksponentialfordelt
Vis at en kunde i en M/M/1-kø i likevekt er i systemet i en tid som er $\text{Exp}(\mu-\lambda)$. (Første inn, første ut.)
! PASTA: Kunden finner $n$ foran seg med sannsynlighet $(1-\rho)\rho^n$. Hvor mange betjeninger må hun gjennom?
! Bruk den momentgenererende funksjonen, eller tenk på en uttynnet Poissonprosess.
--
**Antall betjeninger.** Finner kunden $n$ foran seg, må hun vente på $n+1$ betjeninger, medregnet sin egen. Den som allerede er i gang, er hukommelsesløs. $K=n+1$ er geometrisk med $\mathbb P(K=k)=(1-\rho)\rho^{k-1}$.

**Tiden.** $W=S_1+\dots+S_K$ med uavhengige $S_i\sim\text{Exp}(\mu)$.

**Tenk på en Poissonprosess med rate $\mu$.** Betjeningene er hendelsene. Ved hver hendelse er kunden ferdig med sannsynlighet $1-\rho$, uavhengig.

**Uttynning.** Første «ferdig»-hendelse i en uttynnet prosess kommer etter $\text{Exp}(\mu(1-\rho))$, og $\mu(1-\rho)=\mu-\lambda$. ∎

**Kontroll.** $\mathbb E[W]=\frac1{\mu-\lambda}=\frac L\lambda$ ✓.
@fodselsdod F 3 M/M/1-formelen brukt på to betjenter
En M/M/2-kø har $\lambda=3$ og $\mu=2$ per betjent. En student setter $\rho=\frac34$ og svarer $\pi_0=1-\rho=\frac14$. Finn feilen og riktig $\pi_0$.
? π₀ = 1/7
! Hva er raten nedover når det bare er én kunde?
--
**Feilen.** $\pi_0=1-\rho$ kommer av at $\pi_n=\rho^n\pi_0$ for *alle* $n$. Her er første forhold $\frac\lambda\mu=\frac32$, og først fra $n=1$ er det $\frac34$.

**Vekter.** $1,\ \frac32,\ \frac32\cdot\frac34,\ \frac32\cdot\left(\frac34\right)^2,\dots$

**Summen.** $1+\frac32\cdot\frac1{1-3/4}=1+6=7$, så $\pi_0=\frac17$.

**Hva betyr $1-\rho$ her?** Det er andelen tid *en bestemt* betjent er ledig, i snitt. At begge er ledige samtidig, er sjeldnere.
@fodselsdod F 4 Littles lov med feil rate
Et verksted har plass til én bil. Biler kommer med rate 4 per dag, og en reparasjon tar $\text{Exp}(2)$. Biler som ikke får plass, drar. En student finner $L=\frac23$ og regner $W=\frac L\lambda=\frac16$ dag. Hva er galt, og hva er riktig?
? W = 1/2
! Hvor mange biler slipper inn per dag?
--
**Rimelighetssjekk.** En reparasjon tar $\frac12$ dag i snitt, og det er ingen kø. $W=\frac16$ er umulig.

**Feilen.** Littles lov bruker raten av biler som *kommer inn* i systemet. Mange avvises.

**Raten inn.** $\pi_1=\frac{4/2}{1+4/2}=\frac23$. Bare når det er ledig ($\frac13$ av tiden), slipper en bil inn: $4\cdot\frac13=\frac43$ per dag.

**Riktig.** $W=\frac{2/3}{4/3}=\frac12$ ✓.

**Hva er $\frac16$?** Snittiden når avviste biler regnes med tid 0.
@fodselsdod K 3 Bestill en likevekt
Finn fødsels- og dødsprosesser der a) likevekten er uniform på $\{0,1,2,3,4\}$, b) $\pi_n=\left(\frac12\right)^{n+1}$ på $\{0,1,2,\dots\}$ og ratene ned er $\mu_n=n$. Er prosessen i b) ikke-eksplosiv?
! $\lambda_n\pi_n=\mu_{n+1}\pi_{n+1}$. Velg den ene raten og løs for den andre.
--
**a)** $\pi_n=\pi_{n+1}$ krever $\lambda_n=\mu_{n+1}$. Velg alle lik 1, med $\lambda_4=0$ og $\mu_0=0$.

**b)** $\frac{\pi_{n+1}}{\pi_n}=\frac12=\frac{\lambda_n}{\mu_{n+1}}$, så $\lambda_n=\frac{n+1}2$.

**Kontroll.** $\lambda_0=\frac12$, $\mu_1=1$: $\frac12\cdot\frac12=1\cdot\frac14$ ✓.

**Tolkning av b).** $\lambda_n=\frac12n+\frac12$ er formering med rate $\frac12$ per individ og innvandring med rate $\frac12$. Hvert individ dør med rate 1.

**Eksplosjon?** Ratene er ubegrenset, men $\sum\frac1{\lambda_n}=\sum\frac2{n+1}=\infty$, så selv uten dødsfall ville den ikke eksplodert.
@fodselsdod M 4 Utålmodige kunder
Kunder ringer med rate 6 per time til én betjent med rate 4. Hver som *venter*, legger på med rate 2. Finn andelen tid betjenten er ledig, og andelen kunder som får svar.
? Ledig = 0.157187
? Andel betjent = 0.561875
! Rate ned fra $n$: $4+2(n-1)=2(n+1)$.
! $\sum_{n\ge0}\frac{3^n}{(n+1)!}=\frac{e^3-1}3$.
--
**Ratene.** Opp: 6. Ned fra $n$: én betjenes (4) og $n-1$ venter (2 hver): $2n+2=2(n+1)$.

**Vekter.** $\frac{\pi_n}{\pi_0}=\prod_{k=1}^n\frac6{2(k+1)}=\frac{3^n}{(n+1)!}$.

**Summen.** $\sum_n\frac{3^n}{(n+1)!}=\frac13\sum_n\frac{3^{n+1}}{(n+1)!}=\frac{e^3-1}3=6{,}362$. Da er $\pi_0=0{,}157$.

**Andel betjent.** Betjente per time: $4(1-\pi_0)=3{,}371$. Av 6 som ringer: $0{,}562$.

**Stabil selv om $6>4$.** Når køen er lang nok, legger flere på enn det kommer til. Uten utålmodighet ville køen vokst uten grense.
@fodselsdod R 4 Hvor rask bør kassen være?
En M/M/1-kø har $\lambda=4$ per time. Kapasitet $\mu$ koster 10 kr per time per enhet, og hver time en kunde er i systemet, regnes som 90 kr. Hvilken $\mu$ gir lavest samlet kostnad, og hva er den?
? μ = 10
? Kostnad = 160
! Kostnad per time: $10\mu+90L$ med $L=\frac\lambda{\mu-\lambda}$.
--
**Kostnaden.** $K(\mu)=10\mu+\frac{90\cdot4}{\mu-4}$ for $\mu>4$.

**Deriver.** $K'(\mu)=10-\frac{360}{(\mu-4)^2}=0$ gir $(\mu-4)^2=36$ og $\mu=10$.

**Minimum.** $K''>0$, så dette er et minimum. $K(10)=100+\frac{360}6=160$ kr per time.

**Belastningen** er $\rho=0{,}4$. Det lønner seg å ha betjenten ledig 60 % av tiden, fordi kundenes tid er dyr.

**Generelt.** $\mu=\lambda+\sqrt{\frac{c_L\lambda}{c_\mu}}$: ankomstraten pluss en sikkerhetsmargin som vokser som kvadratroten av $\lambda$.
@fodselsdod R 4 Betjenten som venter på to
Kunder kommer med rate 1 og betjenes med rate 2. Når køen er tom, tar betjenten pause til det er **to** kunder, og jobber så til det er tomt. Finn andelen tid betjenten jobber, og forventet antall i systemet.
? Andel jobb = 1/2
? L = 3/2
! Skill mellom pause med 0 eller 1 kunde og jobb med $n\ge1$. Antallet alene er ikke en Markovkjede.
! $\pi(\text{pause }0)=\pi(\text{pause }1)$.
--
**Tilstander.** $p_0,p_1$ (pause med 0 og 1) og $j_1,j_2,\dots$ (jobb).

**Pausen.** Ut av $p_1$ går rate 1, inn går rate 1 fra $p_0$: $p_1=p_0=a$. Inn til $p_0$ kommer rate 2 fra $j_1$: $2j_1=a$, så $j_1=\frac a2$.

**Resten.** Snitt mellom høyst 1 og minst 2 kunder: $1\cdot(p_1+j_1)=2j_2$, så $j_2=\frac34a$. For $n\ge2$: $j_{n+1}=\frac12j_n$.

**Normer.** $2a+\frac a2+\frac34a\cdot2=4a=1$, så $a=\frac14$. Jobb: $1-2a=\frac12$, altså $\rho$ som i en vanlig kø.

**Forventet antall.** $p_1+j_1+\sum_{n\ge2}nj_n=\frac14+\frac18+\frac3{16}(4+2)=\frac32$.

**Sammenlign.** Den vanlige køen har $L=1$. Pausen koster $\frac12$ kunde i snitt, men gir halvparten så mange oppstarter.
@fodselsdod R 3 Dør bestanden ut?
Hvert individ formerer seg med rate $\beta$ og dør med rate $\delta$. Det er 4 individer ved start. Finn utdøingssannsynligheten når $(\beta,\delta)=(0{,}5;0{,}3)$, og forventet antall ved $t=2$ når $(\beta,\delta)=(0{,}3;0{,}5)$.
? Utdøing = 0.1296
? Forventet antall = 2.681280
! Se på hoppkjeden: Opp med $\frac\beta{\beta+\delta}$ uansett antall. Det er spillerens ruin.
--
**Hoppkjeden.** Fra $n$ er ratene $n\beta$ og $n\delta$. $n$ forkortes, så kjeden går opp med $\frac{0{,}5}{0{,}8}$ og ned med $\frac{0{,}3}{0{,}8}$.

**Utdøing.** Fra 4 mot uendelig: $\left(\frac\delta\beta\right)^4=0{,}6^4=0{,}130$.

**Forventningen.** $m'(t)=(\beta-\delta)m(t)$, så $m(t)=4e^{(\beta-\delta)t}$.

**Tall.** $4e^{-0{,}2\cdot2}=4e^{-0{,}4}=2{,}68$.

**Med $\beta\le\delta$** er utdøing sikker. Med $\beta=\delta$ er forventningen konstant lik 4, og likevel dør bestanden ut, som i den kritiske forgreningsprosessen.
@fodselsdod E 3 Hvorfor én felles kø er bedre
To kasser har hver sin kø med $\lambda=4$ og $\mu=5$. Forklar, med tall, hva som skjer med $W$ når a) køene slås sammen foran to kasser, b) de erstattes av én kasse med rate 10. Hvorfor blir det så stor forskjell?
? W i dag = 1
? W med felles kø = 0.555556
? W med én rask = 0.5
! M/M/2 med $r=\frac\lambda{2\mu}=0{,}8$: $L=\frac{2r}{1-r^2}$.
--
**I dag.** To M/M/1: $W=\frac1{5-4}=1$ time.

**a) Felles kø.** $\lambda=8$ og $r=0{,}8$: $L=\frac{1{,}6}{1-0{,}64}=4{,}44$ og $W=\frac{4{,}44}8=0{,}556$.

**b) Én rask.** $W=\frac1{10-8}=0{,}5$.

**Hvorfor hjelper felles kø?** Med to køer hender det at den ene kassen er ledig mens noen venter på den andre. Den kapasiteten går tapt.

**Hvorfor er én rask enda bedre?** Med bare én kunde inne jobber én av to kasser med rate 5, mens den raske jobber med 10. Med mange inne er de like.

**Belastningen er 0,8 i alle tilfellene.** Forskjellen handler om å utnytte kapasiteten når det svinger.
@fornyelse B 3 Langtidsraten er 1 over snittet
Mellomtidene er uavhengige og likt fordelte med $0<\mathbb E[\tau]<\infty$. Bevis at $\frac{N(t)}t\to\frac1{\mathbb E[\tau]}$ med sannsynlighet 1.
! $S_{N(t)}\le t<S_{N(t)+1}$. Del på $N(t)$.
--
**$N(t)\to\infty$.** Hver mellomtid er endelig, så $S_n<\infty$ for alle $n$. Før eller siden er $t\ge S_n$.

**Klem $t$ inne.** $S_{N(t)}\le t<S_{N(t)+1}$. Del på $N(t)$: $\frac{S_{N(t)}}{N(t)}\le\frac t{N(t)}<\frac{S_{N(t)+1}}{N(t)+1}\cdot\frac{N(t)+1}{N(t)}$.

**Store talls lov.** $\frac{S_n}n\to\mathbb E[\tau]$ med sannsynlighet 1. Siden $N(t)\to\infty$, gjelder det også når $n$ byttes med $N(t)$.

**Skviseteoremet.** Begge sider går mot $\mathbb E[\tau]$, så $\frac t{N(t)}\to\mathbb E[\tau]$. Snu brøken. ∎
@fornyelse B 4 Fornyelsesligningen
$\tau$ har tetthet $f$ og fordelingsfunksjon $F$. Utled $m(t)=F(t)+\int_0^tm(t-x)f(x)\,dx$. Vis så at $m(t)=\lambda t$ løser den når $\tau\sim\text{Exp}(\lambda)$.
! Betinge på første fornyelse $\tau_1=x$.
--
**Betinge på $\tau_1=x$.** Er $x>t$, er $N(t)=0$. Er $x\le t$, har det vært én fornyelse, og prosessen starter på nytt med $t-x$ igjen: $\mathbb E[N(t)\mid\tau_1=x]=1+m(t-x)$.

**Integrer.** $m(t)=\int_0^t(1+m(t-x))f(x)\,dx=F(t)+\int_0^tm(t-x)f(x)\,dx$. ∎

**Sjekk for $\text{Exp}(\lambda)$.** Høyresiden er $1-e^{-\lambda t}+\int_0^t\lambda(t-x)\lambda e^{-\lambda x}\,dx$.

**Integralet.** Delvis integrasjon gir $\lambda t-(1-e^{-\lambda t})$.

**Summen** er $\lambda t$ ✓. For Poissonprosessen er altså $m(t)=\lambda t$ nøyaktig, ikke bare i grensen.
@fornyelse F 3 Snitt av brøker er ikke brøk av snitt
En syklus varer 1 time og gir 10 kr, eller varer 4 timer og gir 4 kr, like sannsynlig. En student regner $\frac12\cdot\frac{10}1+\frac12\cdot\frac44=5{,}5$ kr per time. Finn feilen og riktig langtidsinntekt per time.
? Kr per time = 2.8
! Hvor stor del av tiden er du i de lange syklusene?
--
**Feilen.** Studenten regner $\mathbb E\left[\frac R\tau\right]$. Det gir de korte og de lange syklusene like stor vekt *per syklus*, men de lange opptar fire ganger så mye *tid*.

**Riktig.** $\frac{\mathbb E[R]}{\mathbb E[\tau]}=\frac{7}{2{,}5}=2{,}8$.

**Kontroll med tid.** Av tiden er $\frac1{1+4}=0{,}2$ i korte sykluser (10 kr/t) og $0{,}8$ i lange (1 kr/t): $0{,}2\cdot10+0{,}8\cdot1=2{,}8$ ✓.

**Tenk på 100 sykluser.** 50 korte og 50 lange: 250 timer og 700 kr.
@fornyelse F 4 Walds ligning med feil stopptid
For en Poissonprosess med rate 1 skriver en student: «$\mathbb E[S_{N(1)}]=\mathbb E[N(1)]\,\mathbb E[\tau]=1\cdot1=1$.» Forklar hvorfor det må være galt, og finn $\mathbb E[S_{N(1)}]$, forventet tidspunkt for siste hendelse før $t=1$ (0 hvis ingen).
? E[S_N(1)] = 0.367879
! $S_{N(1)}\le1$ alltid. Når er den lik 1?
! $\mathbb E[1-S_{N(1)}]=\int_0^1\mathbb P(\text{ingen hendelse i }(1-x,1])\,dx$.
--
**Må være galt.** $S_{N(1)}\le1$, og det er positiv sannsynlighet for at den er mindre. Forventningen må være under 1.

**Feilen.** Walds ligning krever en stoppetid. $N(1)$ er ikke det: For å vite at hendelse $n$ er den *siste* før 1, må du vite når den neste kommer. $N(1)+1$ er derimot en stoppetid, og $\mathbb E[S_{N(1)+1}]=2$.

**Alderen.** $A=1-S_{N(1)}$ er større enn $x$ når det ikke er noen hendelse i $(1-x,1]$: $\mathbb P(A>x)=e^{-x}$ for $x<1$.

**Regn ut.** $\mathbb E[A]=\int_0^1e^{-x}\,dx=1-e^{-1}$, så $\mathbb E[S_{N(1)}]=e^{-1}=0{,}368$.
@fornyelse K 3 Snitt 10, men ventetid over 100
Finn en fordeling for tiden mellom bussene med snitt 10 minutter, men der forventet ventetid for en som kommer tilfeldig, er over 100 minutter. Hvor stor kan ventetiden bli?
! Forventet ventetid er $\frac{\mathbb E[\tau^2]}{2\,\mathbb E[\tau]}$. Du trenger $\mathbb E[\tau^2]>2000$.
--
**Eksempel.** $\tau=1$ med sannsynlighet $1-p$ og $\tau=1000$ med $p$. Snittet er $1+999p=10$, så $p=\frac9{999}=0{,}00901$.

**Andremomentet.** $\mathbb E[\tau^2]=0{,}991\cdot1+0{,}00901\cdot10^6=9010$.

**Ventetiden.** $\frac{9010}{20}=450$ minutter.

**Tolkning.** Nesten alle opphold er på 1 minutt, men $\frac{0{,}00901\cdot1000}{10}=90\,\%$ av *tiden* ligger i de lange.

**Ingen øvre grense.** Med 1000 byttet ut med $K$ vokser ventetiden som omtrent $\frac{0{,}9K}2$. Er $\mathbb E[\tau^2]=\infty$, er den uendelig, selv om snittet er 10. Den minste mulige er 5, når alle opphold er like.
@fornyelse M 4 Hvor ofte bør du kalibrere?
Et instrument driver. $s$ timer etter kalibrering koster feilen $2s$ kr per time. En kalibrering koster 36 kr. a) Finn beste faste intervall $T$ og kostnaden per time. b) Teknikeren er bare innom på tilfeldige tidspunkter med rate 1 per time. Regelen er: Kalibrer ved første besøk etter at det har gått $a$ timer. Finn beste $a$ og kostnaden.
? T = 6
? Kostnad a) = 12
? a = 5.082763
? Kostnad b) = 12.165525
! En syklus på lengde $\ell$ koster $36+\ell^2$.
! b) Lengden er $a+X$ med $X\sim\text{Exp}(1)$.
--
**a) Kostnad per syklus.** $36+\int_0^T2s\,ds=36+T^2$. Per time: $\frac{36}T+T$.

**Minimer.** $-\frac{36}{T^2}+1=0$ gir $T=6$ og kostnaden 12.

**b) Forventet lengde** er $a+1$. $\mathbb E[(a+X)^2]=a^2+2a+2=(a+1)^2+1$.

**Per time.** Med $u=a+1$: $\frac{37+u^2}u=\frac{37}u+u$. Minimum ved $u=\sqrt{37}$, altså $a=5{,}08$ og kostnaden $2\sqrt{37}=12{,}17$.

**Prisen for tilfeldigheten** er bare 0,17 kr per time. Regelen kompenserer ved å begynne å vente litt før 6 timer.
@fornyelse R 4 Fornyelsesfunksjon uten å løse en ligning
Mellomtidene er Gamma(2, 2), altså summen av to uavhengige $\text{Exp}(2)$. Finn $m(1)=\mathbb E[N(1)]$, og sammenlign med $\frac t{\mathbb E[\tau]}$.
? m(1) = 0.754579
! Fornyelsene er annenhver hendelse i en Poissonprosess med rate 2.
! $\lfloor K/2\rfloor=\frac{K-\mathbf 1\{K\text{ odde}\}}2$, og $\mathbb P(K\text{ odde})=\frac{1-e^{-2\lambda t}}2$ for $K\sim\text{Poisson}(\lambda t)$.
--
**Oversett.** Med $K\sim\text{Poisson}(2)$ hendelser på $[0,1]$ er $N(1)=\left\lfloor\frac K2\right\rfloor$.

**Odde antall.** $\mathbb E[(-1)^K]=e^{-2\cdot2}=e^{-4}$. Det er $\mathbb P(\text{like})-\mathbb P(\text{odde})$, så $\mathbb P(\text{odde})=\frac{1-e^{-4}}2$.

**Forventningen.** $m(1)=\frac{2-\frac{1-e^{-4}}2}2=1-\frac{1-e^{-4}}4=0{,}755$.

**Sammenlign.** $\frac t{\mathbb E[\tau]}=1$. Fornyelsesfunksjonen ligger omtrent $\frac14$ under, og det gapet varer for alltid.

**Generell formel.** $m(t)-\frac t{\mathbb E[\tau]}\to\frac{\mathbb E[\tau^2]}{2\mathbb E[\tau]^2}-1$. Her: $\frac{1{,}5}2-1=-\frac14$ ✓.
@fornyelse R 4 Hvor gammel er den, og hvor gammel blir den?
Levetidene er uniforme på $[0,2]$ år, og delen byttes straks. Du ser på den langt ute i tid. Finn sannsynligheten for at den er over 1 år gammel, og for at den vil ha vart i mer enn 1,5 år når den byttes.
? P(alder > 1) = 1/4
? P(levetid > 1,5) = 0.4375
! Alderen har tetthet $\frac{\mathbb P(\tau>x)}{\mathbb E[\tau]}$. Levetiden til delen du ser, har tetthet $\frac{xf(x)}{\mathbb E[\tau]}$.
--
**Alderen.** $\mathbb E[\tau]=1$ og $\mathbb P(\tau>x)=1-\frac x2$: $\int_1^2\left(1-\frac x2\right)dx=1-\frac34=\frac14$.

**Levetiden til den du ser.** Lange levetider dekker mer tid. Tettheten er $\frac{x\cdot\frac12}1=\frac x2$ på $[0,2]$: $\int_{1{,}5}^2\frac x2\,dx=\frac{4-2{,}25}4=0{,}4375$.

**Sammenlign.** For en *ny* del er sannsynligheten for over 1,5 år bare $0{,}25$.

**Forventningene.** Alder: $\frac{\mathbb E[\tau^2]}{2\mathbb E[\tau]}=\frac23$. Gjenværende tid er like lang. Levetid: $\frac43$ ✓ (alder pluss gjenværende).
@fornyelse R 4 Mønstre som fornyelser
En mynt kastes om og om igjen. Finn forventet antall kast mellom to påfølgende forekomster av KMK (overlapp er lov), og forventet antall kast til første KMK. Hvorfor er de ulike?
? Mellom = 8
? Til første = 10
! I det lange løp forekommer KMK i en andel $\frac18$ av posisjonene.
! Etter en forekomst har du allerede den første K-en i neste.
--
**Mellom to.** Sannsynligheten for at KMK slutter i et bestemt kast er $\frac18$. Langtidsraten er $\frac1{\mathbb E[\tau]}$, så $\mathbb E[\tau]=8$.

**Etter en forekomst** står du med K som mulig begynnelse på den neste. Tiden fra «én K» til KMK er derfor 8.

**Til første.** Du må først få en K: 2 kast i snitt. $2+8=10$.

**Kontroll med ligninger.** Fra start $a$, etter K $b$, etter KM $c$: $a=1+\frac12a+\frac12b$, $b=1+\frac12b+\frac12c$, $c=1+\frac12a$. Løsningen er $a=10$, $b=8$, $c=6$ ✓.

**For KKM** er det ingen overlapp, og begge svarene er 8.
@fornyelse E 3 Når er en brukt like god som en ny?
Forklar hvorfor forventet ventetid fra et tilfeldig tidspunkt er lik *hele* $\mathbb E[\tau]$ for Poissonprosessen, bare $\frac{\mathbb E[\tau]}2$ når mellomtidene er konstante, og kan være større enn $\mathbb E[\tau]$. Hvilken størrelse avgjør?
! Skriv $\frac{\mathbb E[\tau^2]}{2\,\mathbb E[\tau]}$ med variasjonskoeffisienten $c^2=\frac{\operatorname{Var}(\tau)}{\mathbb E[\tau]^2}$.
--
**Skriv om.** $\mathbb E[\tau^2]=\mathbb E[\tau]^2(1+c^2)$, så ventetiden er $\frac{\mathbb E[\tau]}2(1+c^2)$.

**Konstant.** $c=0$ gir $\frac{\mathbb E[\tau]}2$. Du havner i snitt midt i et intervall.

**Eksponentialfordelt.** $c=1$ gir $\mathbb E[\tau]$. Det stemmer med hukommelsesløsheten: Tiden til neste er alltid som ny.

**Større.** $c>1$ gir mer enn $\mathbb E[\tau]$. Da er noen intervaller svært lange, og de fanger de fleste tilfeldige tidspunkter.

**Avgjørende** er altså variasjonen i forhold til snittet. For en busspassasjer er regelmessighet like viktig som hyppighet.
@brownsk B 4 Skalering og kovarians
La $(B_t)$ være en standard Brownsk bevegelse og $c>0$. Vis at $W_t=\frac1cB_{c^2t}$ også er en. Vis også at $\operatorname{Cov}(B_s,B_t)=\min(s,t)$.
! Sjekk alle kravene: start, tilvekster, uavhengighet og kontinuitet.
--
**Start og kontinuitet.** $W_0=0$, og $t\mapsto\frac1cB_{c^2t}$ er kontinuerlig.

**Fordelingen til tilvekstene.** $W_t-W_s=\frac1c(B_{c^2t}-B_{c^2s})\sim N\left(0,\frac{c^2(t-s)}{c^2}\right)=N(0,t-s)$.

**Uavhengighet.** Disjunkte tidsintervaller for $W$ svarer til disjunkte intervaller for $B$, så tilvekstene er uavhengige. ∎

**Kovarians.** For $s\le t$: $\operatorname{Cov}(B_s,B_t)=\operatorname{Cov}(B_s,B_s+(B_t-B_s))=\operatorname{Var}(B_s)+0=s$. ∎

**Tolkning.** Zoom inn 100 ganger i tid og 10 ganger i høyde, og banen ser statistisk lik ut.
@brownsk B 4 En martingal og en treffetid
Vis at $\mathbb E[B_t^2-t\mid B_u,u\le s]=B_s^2-s$ for $s\le t$. Bruk det til å begrunne at forventet tid til $B$ forlater $(-a,b)$, er $ab$.
! Skriv $B_t=B_s+(B_t-B_s)$ og kvadrer.
! Forventningen av $B_T^2-T$ i stoppetiden $T$ er 0 (begrenset nivå gjør at det er lov).
--
**Kvadrer.** $B_t^2=B_s^2+2B_s(B_t-B_s)+(B_t-B_s)^2$.

**Betinget forventning.** Tilveksten er uavhengig av fortiden, med forventning 0 og varians $t-s$: $\mathbb E[B_t^2\mid B_u,u\le s]=B_s^2+0+(t-s)$. Trekk fra $t$. ∎

**Stopp.** La $T$ være første gang i $-a$ eller $b$. For $T\wedge n$ gir martingalen $\mathbb E[B_{T\wedge n}^2]=\mathbb E[T\wedge n]$. Venstresiden er begrenset av $\max(a,b)^2$, så vi kan la $n\to\infty$: $\mathbb E[T]=\mathbb E[B_T^2]$.

**Fordelingen av $B_T$.** Fra $\mathbb E[B_T]=0$ er $\mathbb P(B_T=b)=\frac a{a+b}$.

**Regn ut.** $\mathbb E[T]=b^2\frac a{a+b}+a^2\frac b{a+b}=\frac{ab(a+b)}{a+b}=ab$. ∎
@brownsk F 3 To like tegn
En student sier: «$B_1$ og $B_2$ er hver positive med sannsynlighet $\frac12$, så begge er positive med $\frac14$.» Finn feilen og riktig sannsynlighet.
? P(begge > 0) = 3/8
! Skriv $B_1=X$ og $B_2=X+Y$ med $X,Y$ uavhengige $N(0,1)$. Se på vinkelen i $(X,Y)$-planet.
--
**Feilen.** $B_1$ og $B_2$ er ikke uavhengige: $\operatorname{Cov}(B_1,B_2)=1$.

**Omskriving.** Med $Y=B_2-B_1$ er kravet $X>0$ og $X+Y>0$.

**Bruk rotasjonssymmetrien.** $(X,Y)$ har samme fordeling i alle retninger. Området $X>0,\ Y>-X$ er vinklene fra $-45°$ til $90°$, altså $135°$.

**Svar.** $\frac{135}{360}=\frac38$.

**Rimelig.** Uavhengighet ville gitt $\frac14$, og full avhengighet $\frac12$. Svaret ligger mellom.
@brownsk F 3 Forventningen til en eksponentialfunksjon
$S_t=100\,e^{0{,}1t+0{,}4B_t}$. En student skriver: «$\mathbb E[B_2]=0$, så $\mathbb E[S_2]=100e^{0{,}2}=122$.» Finn feilen og riktig verdi. Hva er 122?
? E[S₂] = 143.332941
! $\mathbb E[e^{\sigma B_t}]=e^{\sigma^2t/2}$.
--
**Feilen.** $\mathbb E[e^X]\ne e^{\mathbb E[X]}$. Eksponentialfunksjonen er konveks, så venstresiden er størst (Jensen).

**Riktig.** $\mathbb E[e^{0{,}4B_2}]=e^{0{,}16\cdot2/2}=e^{0{,}16}$. Da er $\mathbb E[S_2]=100e^{0{,}36}=143{,}3$.

**Hva er 122?** Medianen: Halvparten av banene ender over, halvparten under.

**Følge.** Forventet kurs vokser med rate $0{,}1+\frac{0{,}4^2}2=0{,}18$, mens den typiske banen vokser med rate 0,1.
@brownsk K 4 Nesten Brownsk, og helt Brownsk
La $B$ og $W$ være uavhengige standard Brownske bevegelser. a) Finn $\alpha,\beta\neq0$ slik at $\alpha B_t+\beta W_t$ er en standard Brownsk bevegelse. b) Finn en prosess med kontinuerlige baner og $X_t\sim N(0,t)$ for alle $t$ som ikke er Brownsk bevegelse.
! a) Regn ut kovariansen.
! b) Bruk én eneste normalfordelt variabel.
--
**a) Kovariansen** er $(\alpha^2+\beta^2)\min(s,t)$, siden $B$ og $W$ er uavhengige. Krav: $\alpha^2+\beta^2=1$, for eksempel $\alpha=0{,}6$ og $\beta=0{,}8$.

**Resten.** Prosessen er gaussisk med forventning 0, starter i 0 og har kontinuerlige baner. Da er den standard Brownsk.

**b)** $X_t=\sqrt t\,Z$ med $Z\sim N(0,1)$. Fordelingen er $N(0,t)$, og banene er kontinuerlige.

**Hvorfor ikke Brownsk?** $\operatorname{Cov}(X_s,X_t)=\sqrt{st}\ne\min(s,t)$. Kjenner du $X_1$, kjenner du hele banen.

**Lærdom.** Det er kovariansen mellom ulike tidspunkter som avgjør, ikke fordelingen ved hvert.
@brownsk M 4 Hvor stor buffer trenger du?
Et selskap har kapital $x+t+3B_t$ (mill. kr, $t$ i år). Finn sannsynligheten for at kapitalen noen gang når 0 når $x=10$, og hvor stor $x$ må være for at den skal være høyst 1 %.
? P(ruin) = 0.108368
? x = 20.723266
! For $\mu t+\sigma B_t$ med $\mu>0$ er sannsynligheten for noen gang å nå $-x$ lik $e^{-2\mu x/\sigma^2}$.
! Utledning: Finn $\theta\neq0$ slik at $e^{\theta(\mu t+\sigma B_t)}$ har konstant forventning.
--
**Finn $\theta$.** $\mathbb E[e^{\theta(\mu t+\sigma B_t)}]=e^{(\theta\mu+\theta^2\sigma^2/2)t}$ er konstant når $\theta=-\frac{2\mu}{\sigma^2}$.

**Stopp ved $-x$ eller $M$.** Forventningen er fortsatt 1: $p\,e^{2\mu x/\sigma^2}+(1-p)e^{-2\mu M/\sigma^2}=1$. La $M\to\infty$: $p=e^{-2\mu x/\sigma^2}$.

**Tall.** $\mu=1$ og $\sigma^2=9$: $e^{-20/9}=0{,}108$.

**Krav på 1 %.** $x=\frac92\ln100=20{,}7$ mill. kr.

**Uten drift** er ruin sikker, uansett buffer. Med dobbelt så stor $\sigma$ må bufferen være fire ganger så stor.
@brownsk R 4 Er den innom null?
Finn sannsynligheten for at Brownsk bevegelse har minst ett nullpunkt mellom $t=1$ og $t=4$.
? Sannsynlighet = 2/3
! Gitt $B_1=x$ er sannsynligheten for å nå 0 i løpet av de tre neste tidsenhetene $2\left(1-\Phi\left(\frac{|x|}{\sqrt3}\right)\right)=\mathbb P(|Y|>|x|)$ med $Y\sim N(0,3)$.
! $\mathbb P(|Y|>|X|)$ med uavhengige normalfordelte: Bruk vinkelen.
--
**Betinge på $B_1$.** Etter tid 1 starter prosessen på nytt fra $B_1$. Refleksjonsprinsippet gir sjansen for å nå 0 innen 3 tidsenheter: $\mathbb P(|Y|>|B_1|)$ med $Y\sim N(0,3)$ uavhengig av $B_1$.

**Standardiser.** $Y=\sqrt3Z$ og $B_1=X$ med $X,Z$ uavhengige $N(0,1)$: $\mathbb P\left(\left|\frac ZX\right|>\frac1{\sqrt3}\right)$.

**Vinkelen** $\theta=\arctan\left|\frac ZX\right|$ er uniform på $[0°,90°]$. Kravet er $\theta>30°$.

**Svar.** $\frac{60}{90}=\frac23$.

**Generelt.** Sannsynligheten for nullpunkt i $[s,t]$ er $\frac2\pi\arccos\sqrt{\frac st}$. Den avhenger bare av forholdet $\frac st$, som skaleringen tilsier.
@brownsk R 4 Høyeste punkt på en bro
Finn $\mathbb P(\max_{s\le1}B_s\ge1\mid B_1=0)$ og $\mathbb P(\max_{s\le1}B_s\ge1\mid B_1=0{,}5)$.
? Gitt 0 = 0.135335
? Gitt 0,5 = 0.367879
! Speil banen etter at den når 1. En bane som ender i $x<1$, ender da i $2-x$.
! Forholdet mellom to normaltettheter: $\frac{\varphi(2a-x)}{\varphi(x)}$.
--
**Refleksjon med endepunkt.** «Når 1 og ender nær $x$» er like sannsynlig som «ender nær $2-x$»: tettheten er $\varphi(2-x)$.

**Del på tettheten i $x$.** $\frac{\varphi(2-x)}{\varphi(x)}=\exp\left(-\frac{(2-x)^2-x^2}2\right)=e^{-2(1-x)}$.

**$x=0$.** $e^{-2}=0{,}135$. **$x=0{,}5$.** $e^{-1}=0{,}368$.

**Generelt.** $\mathbb P(\max\ge a\mid B_t=x)=e^{-2a(a-x)/t}$ for $x\le a$.

**Sammenlign.** Uten opplysning er sannsynligheten $2(1-\Phi(1))=0{,}317$. Vet vi at banen endte i 0, er et høyt maksimum mindre sannsynlig.
@brownsk R 4 Arealet under banen
La $A=\int_0^1B_s\,ds$. Finn $\operatorname{Var}(A)$, $\operatorname{Cov}(A,B_1)$, og forventning og varians for $A$ gitt $B_1=2$.
? Var(A) = 1/3
? Cov(A, B₁) = 1/2
? E[A | B₁=2] = 1
? Var(A | B₁) = 1/12
! $\operatorname{Var}(A)=\int_0^1\int_0^1\min(s,t)\,ds\,dt$.
! $(A,B_1)$ er simultant normalfordelt.
--
**Variansen.** $\int_0^1\int_0^1\min(s,t)\,ds\,dt=2\int_0^1\int_0^ts\,ds\,dt=2\int_0^1\frac{t^2}2\,dt=\frac13$.

**Kovariansen.** $\int_0^1\operatorname{Cov}(B_s,B_1)\,ds=\int_0^1s\,ds=\frac12$.

**Betinget forventning.** For normalfordelte: $\frac{\operatorname{Cov}(A,B_1)}{\operatorname{Var}(B_1)}\cdot2=\frac12\cdot2=1$. Det er arealet under den rette linjen fra 0 til 2.

**Betinget varians.** $\frac13-\frac{(1/2)^2}1=\frac1{12}$. Den avhenger ikke av verdien av $B_1$.

**Hvorfor er $A$ normalfordelt?** Integralet er en grense av summer $\frac1n\sum B_{k/n}$, som alle er normalfordelte.
@brownsk E 4 Kontinuerlig, men uten stigning
Forklar hvorfor banene til Brownsk bevegelse er kontinuerlige, men ikke har noen derivert. Forklar også hvorfor $\sum(B_{t_{k+1}}-B_{t_k})^2\to t$ når inndelingen av $[0,t]$ blir finere, mens den tilsvarende summen for en deriverbar funksjon går mot 0.
! Hvor stor er $B_{t+h}-B_t$ typisk? Del på $h$.
--
**Størrelsen på små endringer.** $B_{t+h}-B_t\sim N(0,h)$ er typisk av størrelse $\sqrt h$. Den går mot 0 når $h\to0$, i tråd med at banen er kontinuerlig.

**Stigningen.** $\frac{B_{t+h}-B_t}h\sim N\left(0,\frac1h\right)$ har størrelse $\frac1{\sqrt h}\to\infty$. Den nærmer seg ikke noe tall.

**Kvadratsummen.** Med $n$ like biter har hvert ledd forventning $\frac tn$, så summen har forventning $t$. Variansen er $n\cdot2\left(\frac tn\right)^2=\frac{2t^2}n\to0$. Altså går summen mot $t$.

**En glatt funksjon** har endringer av størrelse $h$. Kvadratsummen er da omtrent $n\cdot\left(\frac Cn\right)^2\to0$.

**Følge.** Vanlige regneregler for derivasjon svikter. Det er derfor leddet $\frac{\sigma^2}2$ dukker opp i forventningen til $e^{\sigma B_t}$.
`, 'v');
