/* Grundig gjennomgang, modul 8-14. Se forklaringen øverst i dyp1.js. */
(function () {
const r = String.raw, DYP = window.DYP, { S, N, ø, valg } = window.DYPH;

DYP.forgrening = { mal: [r`Sette opp en forgreningsprosess og finne $\mathbb E[X_n]$ og $\operatorname{Var}(X_n)$.`, r`Vise at utdøingssannsynligheten er minste løsning av $s=G(s)$.`, r`Regne ut utdøing for ulike startstørrelser og tidspunkter.`], kan: ['Utdøingssannsynligheten som minste rot', 'E[Xₙ] = μⁿ'], sek: [
 S(0, r`
::: eks | Hvorfor er dette en Markovkjede?
Gitt $X_n=k$ er $X_{n+1}$ summen av $k$ nye, uavhengige avkomstall. Hvordan populasjonen kom til størrelsen $k$, spiller ingen rolle. Tilstand 0 er absorberende, og hvis $p_0>0$, er alle andre tilstander transiente: fra $k$ dør alle i ett steg med sannsynlighet $p_0^k>0$. Derfor er det bare to skjebner: **utdøing eller vekst mot uendelig**.
:::`, [
  ø(r`Avkom: 0, 1, 2, 3 med sannsynligheter $0{,}2,\ 0{,}3,\ 0{,}3,\ 0{,}2$. Finn $\mu$, $\sigma^2$ og $\mathbb E[X_3]$ ($X_0=1$).`, [['μ', 1.5], ['σ²', 1.05], ['E[X₃]', 3.375]], r`$\mathbb E[N^2]=0{,}3+1{,}2+1{,}8$.`, r`$\mu=0{,}3+0{,}6+0{,}6=1{,}5$. $\sigma^2=3{,}3-2{,}25=1{,}05$. $\mu^3=3{,}375$.`),
  ø(r`Samme fordeling. Finn $\operatorname{Var}(X_2)$.`, [['Var(X₂)', 3.9375]], r`$\sigma^2\mu(1+\mu)$.`, r`$1{,}05\cdot1{,}5\cdot2{,}5=3{,}9375$. Fra total varians: $\mathbb E[X_1]\sigma^2+\mu^2\operatorname{Var}(X_1)=1{,}575+2{,}3625$ ✓`)]),
 N('Genererende funksjon for generasjon n', r`Hele fordelingen til $X_n$ ligger i én funksjon.

::: teo | Iterasjon
La $G_n(s)=\mathbb E[s^{X_n}]$ med $X_0=1$. Da er $G_{n+1}(s)=G_n(G(s))=G(G_n(s))$. Altså er $G_n$ lik $G$ satt inn i seg selv $n$ ganger.
:::

::: bev | Utledning
Betinget på $X_n=k$ er $X_{n+1}$ en sum av $k$ uavhengige avkomstall, så $\mathbb E[s^{X_{n+1}}\mid X_n=k]=G(s)^k$. Ta forventning over $X_n$: $G_{n+1}(s)=\mathbb E[G(s)^{X_n}]=G_n(G(s))$.
:::

Sett $s=0$: $\mathbb P(X_n=0)=G_n(0)$, og $q_{n+1}=G(q_n)$ følger direkte.

::: eks | Fordelingen til andre generasjon
$G(s)=\tfrac12+\tfrac12s^2$ (to barn eller ingen). Da er
$$G_2(s)=\tfrac12+\tfrac12\left(\tfrac12+\tfrac12s^2\right)^2=\tfrac58+\tfrac14s^2+\tfrac18s^4.$$
Les av: $\mathbb P(X_2=0)=\tfrac58$, $\mathbb P(X_2=2)=\tfrac14$, $\mathbb P(X_2=4)=\tfrac18$. Kontroll: summen er 1 ✓
:::`, [
  ø(r`$G(s)=\tfrac13+\tfrac23s^2$. Finn $\mathbb P(X_2=0)$ og $\mathbb P(X_2=4)$.`, [['P(X₂=0)', 11 / 27], ['P(X₂=4)', 8 / 27]], r`$G(G(s))=\tfrac13+\tfrac23\left(\tfrac13+\tfrac23s^2\right)^2$.`, r`Konstantleddet er $\tfrac13+\tfrac23\cdot\tfrac19=\tfrac{11}{27}$. Leddet foran $s^4$ er $\tfrac23\cdot\tfrac49=\tfrac8{27}$. Kontroll: leddet foran $s^2$ er $\tfrac23\cdot2\cdot\tfrac13\cdot\tfrac23=\tfrac8{27}$, og summen er 1 ✓`)]),
 S(1, r`
::: merk | Oppskrift for q
1. Regn ut $\mu$. Er $\mu\le1$ (og $p_1<1$): svaret er 1. Ferdig.
2. Skriv $G(s)-s=0$.
3. Del på $(s-1)$.
4. Løs resten. Velg den *minste* roten i $[0,1)$.
5. Startet dere med $k$ individer: opphøy i $k$.
:::

::: eks | Betinget på overlevelse
Hva er sannsynligheten for at en slekt som fortsatt lever etter én generasjon, til slutt dør ut? Med $p_0=\tfrac14,p_1=\tfrac14,p_2=\tfrac12$ er $q=\tfrac12$ og $q_1=\tfrac14$:
$$\mathbb P(\text{dør ut}\mid X_1>0)=\frac{q-q_1}{1-q_1}=\frac{\frac14}{\frac34}=\tfrac13.$$
Å ha overlevd starten er godt nytt.
:::`, [
  ø(r`$p_0=0{,}3$, $p_1=0{,}2$, $p_2=0{,}5$. Finn $q$, og sannsynligheten for utdøing med to stamfedre.`, [['q', .6], ['To', .36]], r`For avkom i $\{0,1,2\}$ er den andre roten $p_0/p_2$.`, r`$\mu=1{,}2>1$. $0{,}5s^2-0{,}8s+0{,}3=0$ har røttene 1 og $0{,}3/0{,}5=0{,}6$. $q=0{,}6$ og $q^2=0{,}36$.`, M => { const q = M.utdoing([.3, .2, .5]); return [q, q * q]; }),
  ø(r`$p_0=0{,}3$, $p_1=0{,}2$, $p_2=0{,}5$. Hva er sannsynligheten for at slekten dør ut *nøyaktig* i generasjon 2?`, [['Sannsynlighet', .105]], r`$q_2-q_1$.`, r`$q_1=0{,}3$, $q_2=0{,}3+0{,}2\cdot0{,}3+0{,}5\cdot0{,}09=0{,}405$. Differansen er $0{,}105$.`)])],
 feil: [ø(r`$\mu=1$ og $p_1<1$. Hva er sant?`, valg(2, r`Slekten lever evig, for $\mathbb E[X_n]=1$ for alle $n$`, r`Utdøingssannsynligheten er $\tfrac12$`, r`Slekten dør ut med sannsynlighet 1`, r`Det avhenger av variansen`), r`Terskelteoremet.`, r`$q=1$ når $\mu\le1$. Forventningen holdes på 1 av noen få svært store populasjoner.`)] };

DYP.lagerstyring = { mal: [r`Sette opp lagerkjeden for en gitt terskel.`, r`Regne andel påfyll og udekket etterspørsel i det lange løp.`, r`Finne den beste terskelen som funksjon av kostnadene.`], kan: ['Hvorfor langtidskostnaden er en forventning under π'], sek: [
 S(0, r`
::: merk | Tidslinjen i én periode
Beholdning $X_n$ → påfyll til $c$ hvis $X_n\le m$ → etterspørsel $D_{n+1}$ → ny beholdning $X_{n+1}$. Tegn den før du setter opp $P$. Nesten alle feil kommer av at påfyllet legges på feil sted.
:::`, [
  ø(r`$c=2$, $m=0$, og $D\in\{0,1,2\}$ med sannsynligheter $\tfrac14,\tfrac12,\tfrac14$. Finn $p_{00}$, $p_{02}$ og $p_{10}$.`, [['p₀₀', .25], ['p₀₂', .25], ['p₁₀', .75]], r`Fra 0 fylles lageret til 2 først. Fra 1 fylles det ikke.`, r`Fra 0: beholdning 2, tom hvis $D=2$: $\tfrac14$. Full hvis $D=0$: $\tfrac14$. Fra 1: tom hvis $D\ge1$: $\tfrac34$.`),
  ø(r`Samme modell. Finn $\pi_0$ og $\pi_1$.`, [['π₀', .45], ['π₁', .4]], r`Fra 2 er raden $(\tfrac14,\tfrac12,\tfrac14)$, samme som fra 0. Fra 1: $(\tfrac34,\tfrac14,0)$.`, r`Kolonne 2: $\pi_2=\tfrac14(\pi_0+\pi_2)$, så $\pi_0=3\pi_2$. Kolonne 1: $\pi_1=\tfrac12(\pi_0+\pi_2)+\tfrac14\pi_1$, så $\tfrac34\pi_1=2\pi_2$ og $\pi_1=\tfrac83\pi_2$. Sum: $(3+\tfrac83+1)\pi_2=\tfrac{20}3\pi_2=1$. $\pi=(\tfrac9{20},\tfrac8{20},\tfrac3{20})$.`, M => M.stat([[.25, .5, .25], [.75, .25, 0], [.25, .5, .25]]).slice(0, 2))]),
 N('Fra π til kostnad', r`Når $\pi^{(m)}$ er funnet, gjenstår to forventninger. Skriv alltid opp **beholdningen etter påfyll** først:
$$b(i)=\begin{cases}c,&i\le m\\i,&i>m.\end{cases}$$
Da er
$$g(m)=\sum_{i\le m}\pi_i,\qquad f(m)=\sum_i\pi_i\,\mathbb E[(D-b(i))^+].$$

::: eks | Tabellen som gjør alt
$c=3$, $D$ er 0, 1, 2, 3 eller 4 med sannsynlighet $\tfrac15$ hver.

| Beholdning $b$ | Tap ved $D=2$ | $D=3$ | $D=4$ | $\mathbb E[(D-b)^+]$ |
| 3 | 0 | 0 | 1 | $\tfrac15$ |
| 2 | 0 | 1 | 2 | $\tfrac35$ |
| 1 | 1 | 2 | 3 | $\tfrac65$ |

Med $m=2$ er $b(i)=3$ alltid, så $f(2)=\tfrac15$. Raden for alle tilstander er fordelingen til $(3-D)^+$: $(\tfrac25,\tfrac15,\tfrac15,\tfrac15)$, og $g(2)=\pi_0+\pi_1+\pi_2=\tfrac45$.
:::

::: merk | Sunn fornuft
Høyere $m$ gir **flere påfyll** og **mindre tap**. Får du noe annet, er det en regnefeil. Den beste terskelen øker når tapskostnaden $b$ øker og påfyllskostnaden $a$ synker.
:::`, [
  ø(r`Bruk $c=3$-eksempelet med $a=2$ og $b=5$. Hva er langtidskostnaden per periode for $m=2$?`, [['Kostnad', 2.6]], r`$a\,g+b\,f$.`, r`$2\cdot\tfrac45+5\cdot\tfrac15=1{,}6+1=2{,}6$.`),
  ø(r`Terskel $m=0$ gir $g=0{,}4$, $f=0{,}5$. Terskel $m=1$ gir $g=0{,}6$, $f=0{,}2$. Påfyll koster 3. For hvilke $b$ er $m=1$ best?`, [['b større enn', 2]], r`$1{,}2+0{,}5b$ mot $1{,}8+0{,}2b$.`, r`$1{,}8+0{,}2b\lt1{,}2+0{,}5b\iff0{,}6\lt0{,}3b\iff b>2$.`)]),
 N('Samme idé, andre problemer', r`Lagerstyring er ett eksempel på **ergodisk kontroll**: velg regelen som gir lavest langtidssnitt. Metoden er alltid den samme.

1. Hver regel $u$ gir sin egen matrise $P^{(u)}$.
2. Er kjeden irredusibel og endelig, finnes $\pi^{(u)}$.
3. Langtidskostnaden er $\sum_i\pi_i^{(u)}c(i,u)$.
4. Velg den billigste.

::: eks | Når bør maskinen repareres?
En maskin er god (1), slitt (2) eller ødelagt (3). God → slitt med $\tfrac12$. Slitt → ødelagt med $\tfrac12$. Ødelagt byttes alltid (→ god) og koster 10.

**Regel A: vent.** $P=\begin{pmatrix}\frac12&\frac12&0\\0&\frac12&\frac12\\1&0&0\end{pmatrix}$, $\pi\propto(2,2,1)$. Kostnad per periode: $\tfrac15\cdot10=2$.

**Regel B: reparer når slitt**, koster 4, → god. $\pi\propto(2,1)$. Kostnad: $\tfrac13\cdot4=\tfrac43$.

Regel B vinner. Den ville tapt hvis reparasjonen kostet mer enn 6.
:::`, [
  ø(r`I eksempelet: en slitt maskin gir i tillegg et produksjonstap på 1 per periode, også i perioden den repareres. Hva blir kostnaden per periode under regel A og regel B?`, [['Regel A', 2.4], ['Regel B', 5 / 3]], r`Legg til $\pi_2\cdot1$.`, r`A: $2+\tfrac25=2{,}4$. B: $\tfrac43+\tfrac13=\tfrac53\approx1{,}67$.`)])],
 feil: [ø(r`Lageret var tomt ved slutten av 30 % av periodene. Hva vet du om andelen perioder med tapt salg?`, valg(1, r`Den er 30 %`, r`Den er høyst 30 %`, r`Den er minst 30 %`, r`Ingenting`), r`Kan lageret bli tomt uten at noen gikk forgjeves? Kan noen gå forgjeves uten at lageret er tomt?`, r`Tapt salg krever tomt lager ved periodeslutt, men lageret kan også bli tomt fordi $D$ er nøyaktig lik beholdningen.`)] };

DYP.poisson = { mal: [r`Utlede Poissonfordelingen fra småtidsantakelsene.`, r`Regne med konkurrerende eksponentialer, uttynning og superposisjon.`, r`Bruke at tidspunktene er uniforme når antallet er kjent.`, r`Regne på inhomogene og sammensatte prosesser.`], kan: ['Poissonfordelingen fra P(ett hopp) = λh + o(h)', 'Minimum av eksponentialer', 'Uttynning gir uavhengige prosesser', 'N(s) gitt N(t) er binomisk'], sek: [
 S(0, r`
::: eks | Tre maskiner, i rekkefølge
Tre komponenter har levetider Exp(1), Exp(2), Exp(3) (rate per år). Hvor lenge til *alle* har sviktet?

**Første svikt:** rate $1+2+3=6$, snitt $\tfrac16$. **Deretter** avhenger raten av hvem som sviktet. Første steg:
$$\mathbb E=\tfrac16+\tfrac16E_{23}+\tfrac26E_{13}+\tfrac36E_{12},$$
der $E_{ij}$ er snittiden til begge gjenværende har sviktet: $E_{ij}=\frac1i+\frac1j-\frac1{i+j}$ (siden $\max=\text{sum}-\min$).

$E_{23}=\tfrac12+\tfrac13-\tfrac15=\tfrac{19}{30}$, $E_{13}=1+\tfrac13-\tfrac14=\tfrac{13}{12}$, $E_{12}=1+\tfrac12-\tfrac13=\tfrac76$. Samlet: $\tfrac16+0{,}1056+0{,}3611+0{,}5833\approx1{,}217$ år.
:::`, [
  ø(r`To betjenter har uavhengige betjeningstider Exp(3) og Exp(5) per time. Begge er opptatt og du er først i køen. Forventet tid (timer) til du kommer til, og sannsynligheten for at du får betjent nummer 2?`, [['Timer', 1 / 8], ['P(nr. 2)', 5 / 8]], r`Du venter på minimum.`, r`Minimum er Exp(8). Nummer 2 er først ferdig med sannsynlighet $\tfrac58$.`),
  ø(r`Samme betjenter. Forventet tid til *begge* nåværende kunder er ferdige?`, [['Timer', 1 / 3 + 1 / 5 - 1 / 8]], r`$\max=T_1+T_2-\min$.`, r`$\tfrac13+\tfrac15-\tfrac18=\tfrac{49}{120}\approx0{,}408$.`)]),
 S(1, r`
::: merk | Hvilken definisjon bruker jeg når?
**Mellomtider** når spørsmålet handler om *tid til* noe. **Fordeling** når det handler om *antall* i et intervall. **Småtid** når du skal *bevise* noe eller sette opp en differensialligning.
:::`, [
  ø(r`Rate 4 per time. Hva er sannsynligheten for at tredje ankomst kommer etter mer enn én time?`, [['Sannsynlighet', 13 * Math.exp(-4)]], r`$\{J_3>1\}=\{N_1\le2\}$.`, r`$e^{-4}(1+4+8)=13e^{-4}\approx0{,}238$.`, M => [M.poisCdf(2, 4)]),
  ø(r`Hvilket utsagn om en Poissonprosess er **feil**?`, valg(3, r`$\mathbb P(N_h\ge2)=o(h)$`, r`$N_5-N_3$ og $N_3$ er uavhengige`, r`$\operatorname{Var}(N_t)=\lambda t$`, r`$N_5$ og $N_3$ er uavhengige`), r`Hvilke størrelser deler et tidsintervall?`, r`$N_5=N_3+(N_5-N_3)$, så $\operatorname{Cov}(N_3,N_5)=\operatorname{Var}(N_3)=3\lambda\ne0$.`)]),
 N('Regning med inkrementer', r`Regelen er alltid den samme: **skriv alt som summer av antall i disjunkte intervaller.** Da er leddene uavhengige.

::: eks | Overlappende intervaller
Rate $\lambda=2$. Finn $\mathbb P(N_1=1,\,N_3=4)$.

**Del opp:** $N_3=4$ og $N_1=1$ betyr 1 hendelse i $(0,1]$ og 3 i $(1,3]$.
$$\mathbb P=e^{-2}\frac{2^1}{1!}\cdot e^{-4}\frac{4^3}{3!}=e^{-6}\cdot2\cdot\tfrac{64}6=\tfrac{64}3e^{-6}\approx0{,}0529.$$
:::

::: eks | Betinget forventning og produkt
$\mathbb E[N_1N_3]=\mathbb E[N_1(N_1+(N_3-N_1))]=\mathbb E[N_1^2]+\mathbb E[N_1]\mathbb E[N_3-N_1]=(2+4)+2\cdot4=14$.

$\mathbb E[N_3\mid N_1]=N_1+4$. Dette er en stokastisk variabel.
:::`, [
  ø(r`Rate 3 per time. Finn $\mathbb P(N_2=5\mid N_1=2)$ og $\operatorname{Cov}(N_1,N_2)$.`, [['Sannsynlighet', 4.5 * Math.exp(-3)], ['Kovarians', 3]], r`Det må komme 3 hendelser i $(1,2]$.`, r`$e^{-3}\frac{3^3}{3!}=4{,}5e^{-3}\approx0{,}224$. Kovariansen er $\lambda\min(1,2)=3$.`),
  ø(r`Rate 1. Finn $\mathbb P(N_2-N_0=2,\ N_3-N_1=2,\ N_2-N_1=0)$.`, [['Sannsynlighet', Math.exp(-3) / 4]], r`Intervallene $(0,1],(1,2],(2,3]$ må ha 2, 0 og 2 hendelser.`, r`$\frac{e^{-1}}2\cdot e^{-1}\cdot\frac{e^{-1}}2=\tfrac14e^{-3}\approx0{,}0124$.`)]),
 S(2, r`
::: eks | Uttynning med tidsavhengig merking
Kunder kommer med rate $\lambda$ og blir en tilfeldig tid $T$ med $\mathbb P(T>s)=\bar F(s)$. En kunde som kom ved tid $u$, er fortsatt inne ved tid $t$ med sannsynlighet $\bar F(t-u)$. Uttynning gir at antall inne ved tid $t$ er Poisson med forventning $\lambda\int_0^t\bar F(t-u)du=\lambda\int_0^t\bar F(s)ds$, som går mot $\lambda\mathbb E[T]$. Dette er M/G/$\infty$, og svaret avhenger bare av *snittet* av oppholdstiden.
:::`, [
  ø(r`E-poster kommer med rate 12 per time. 25 % er viktige. Finn sannsynligheten for minst to viktige på 40 minutter.`, [['Sannsynlighet', 1 - 3 * Math.exp(-2)]], r`Viktige: rate 3 per time, forventet antall 2.`, r`$1-e^{-2}(1+2)=1-3e^{-2}\approx0{,}594$.`),
  ø(r`Røde biler: rate 2, blå: rate 3 (uavhengige). Hva er sannsynligheten for at det kommer to røde før første blå?`, [['Sannsynlighet', .16]], r`Hver bil er rød med sannsynlighet $\tfrac25$, uavhengig.`, r`$(\tfrac25)^2=0{,}16$.`)]),
 S(3, '', [
  ø(r`Gitt $N_{12}=6$. Hva er sannsynligheten for at ingen kom i $[0,2]$? Og hva er forventet tidspunkt for den siste?`, [['Sannsynlighet', (10 / 12) ** 6], ['E[J₆]', 72 / 7]], r`Maksimum av $n$ uniforme på $[0,t]$ har forventning $\frac{n}{n+1}t$.`, r`$(\tfrac{10}{12})^6\approx0{,}335$. $\tfrac67\cdot12=\tfrac{72}7\approx10{,}3$.`)]),
 S(4, '', [
  ø(r`Intensiteten er $\lambda(t)=2t$ for $t\ge0$. Finn $\mathbb P(N_1=0)$ og forventet antall i $(1,2]$.`, [['P(N₁=0)', Math.exp(-1)], ['E', 3]], r`$m(t)=t^2$.`, r`$e^{-1}\approx0{,}368$ og $m(2)-m(1)=4-1=3$.`),
  ø(r`Grupper kommer til en restaurant med rate 5 per time. Gruppestørrelsen er 1, 2 eller 4 med sannsynlighet $0{,}2,\ 0{,}5,\ 0{,}3$. Finn forventning og varians for antall gjester på 2 timer.`, [['E', 24], ['Var', 70]], r`$\mathbb E[Y^2]=0{,}2+2+4{,}8$.`, r`$\mathbb E[Y]=2{,}4$ og $\mathbb E[Y^2]=7$. $\lambda t=10$: forventning 24, varians 70.`)])],
 feil: [ø(r`Snitt 5 minutter mellom kundene. Hva er forventet antall kunder på en halvtime?`, valg(0, r`6`, r`150`, r`2,5`, r`0,17`), r`Rate er én delt på snittiden.`, r`$\lambda=\tfrac15$ per minutt, og $\tfrac15\cdot30=6$. Svaret 150 bruker snittiden som rate.`)] };

DYP.kontinuerlig = { mal: [r`Sette opp $Q$ fra en beskrivelse, og lese av opphold og hopp.`, r`Utlede Kolmogorovs ligninger.`, r`Løse for $P(t)$ i små kjeder.`, r`Finne stasjonær fordeling, returtid og forventet treffetid.`], kan: ['Kolmogorovs forover- og bakoverligning', 'p₀₀(t) for to tilstander', 'π Q = 0 ⇔ π P(t) = π'], sek: [
 S(0, '', [
  ø(r`En taxi er ledig (0), på vei til kunde (1) eller i tur (2). Fra 0 til 1 i snitt etter 10 min, fra 1 til 2 i snitt etter 5 min (eller kunden avbestiller, → 0, i snitt etter 20 min), fra 2 til 0 i snitt etter 15 min. Med rater per time: finn $q_{01}$, $q_1$ og sannsynligheten for avbestilling.`, [['q₀₁', 6], ['q₁', 15], ['P(avbestilling)', .2]], r`Rate per time er $60/\text{snitt}$.`, r`$q_{01}=6$. $q_{12}=12$, $q_{10}=3$, så $q_1=15$. $\mathbb P=\tfrac3{15}=0{,}2$.`),
  ø(r`Hvilken er en gyldig generator?`, valg(2, r`$\begin{pmatrix}0{,}5&0{,}5\\0{,}2&0{,}8\end{pmatrix}$`, r`$\begin{pmatrix}2&-2\\-1&1\end{pmatrix}$`, r`$\begin{pmatrix}-7&7\\0&0\end{pmatrix}$`, r`$\begin{pmatrix}-1&2\\3&-3\end{pmatrix}$`), r`Diagonal $\le0$, resten $\ge0$, radsum 0.`, r`Den tredje oppfyller alt. Tilstand 2 er absorberende.`)]),
 N('Tre måter å se samme prosess på', r`Alle tre beskriver nøyaktig samme kjede. Bytt til den som passer oppgaven.

**1. Vent, så hopp.** Bli i $i$ en Exp$(q_i)$-tid. Hopp så til $j$ med sannsynlighet $q_{ij}/q_i$. *Best for treffetider og simulering.*

**2. Konkurrerende klokker.** Én Exp$(q_{ij})$-klokke per mulig hopp. Den første vinner. *Best for å sette opp $Q$ fra en tekst.*

**3. Småtid.** $\mathbb P(X_{t+h}=j\mid X_t=i)=q_{ij}h+o(h)$. *Best for bevis og differensialligninger.*

::: bev | Hvorfor 1 og 2 er like
Minimum av uavhengige Exp$(q_{ij})$ er Exp$(\sum_jq_{ij})=\text{Exp}(q_i)$, klokke $j$ vinner med sannsynlighet $q_{ij}/q_i$, og vinneren er uavhengig av tidspunktet ([minimum av eksponentialer](#poisson)). Det er nøyaktig beskrivelse 1. At klokkene som tapte kan nullstilles, skyldes hukommelsesløsheten.
:::

::: eks | To maskiner, én reparatør
Hver maskin feiler med rate $\lambda$, reparasjon har rate $\mu$. $X_t$ = antall i stykker. Fra 0: to klokker à $\lambda$, altså rate $2\lambda$ til 1. Fra 1: én maskin kan feile ($\lambda$ til 2), én repareres ($\mu$ til 0). Fra 2: bare én repareres om gangen, $\mu$ til 1. Med **to** reparatører ville raten vært $2\mu$.
:::`, [
  ø(r`Tre like maskiner feiler med rate 0,5 hver, og to reparatører jobber med rate 2 hver. Med $X_t$ antall i stykker: finn $q_{12}$, $q_{32}$ og forventet opphold i tilstand 1.`, [['q₁₂', 1], ['q₃₂', 4], ['Opphold', 1 / 3]], r`I tilstand 1 er to maskiner i drift og én reparatør i arbeid.`, r`$q_{12}=2\cdot0{,}5=1$. $q_{32}=2\cdot2=4$ (begge jobber). $q_1=1+2=3$, så oppholdet er i snitt $\tfrac13$.`)]),
 S(1, r`
::: eks | Løs med egenverdier
Er $Q$ endelig med forskjellige egenverdier $0,\nu_2,\nu_3,\dots$, er $p_{ij}(t)=a+be^{\nu_2t}+ce^{\nu_3t}+\dots$ Konstantene finnes av $P(0)=I$, $P'(0)=Q$ og $P''(0)=Q^2$.

Ta $Q=\begin{pmatrix}-2&1&1\\1&-1&0\\2&1&-3\end{pmatrix}$. Den karakteristiske ligningen er $x(x+2)(x+4)=0$, så $p_{11}(t)=a+be^{-2t}+ce^{-4t}$.

Betingelser: $a+b+c=1$, $-2b-4c=q_{11}=-2$, $4b+16c=(Q^2)_{11}=4+1+2=7$. Løsning: $c=\tfrac38$, $b=\tfrac14$, $a=\tfrac38$.
$$p_{11}(t)=\tfrac38+\tfrac14e^{-2t}+\tfrac38e^{-4t}.$$
Grensen $\tfrac38$ er $\pi_1$.
:::`, [
  ø(r`$Q=\begin{pmatrix}-1&1\\3&-3\end{pmatrix}$. Finn $p_{00}(t)$ for $t=0{,}5$ og $\lim_{t\to\infty}p_{00}(t)$.`, [['p₀₀(0,5)', .75 + .25 * Math.exp(-2)], ['Grense', .75]], r`$p_{00}(t)=\frac\mu{\lambda+\mu}+\frac\lambda{\lambda+\mu}e^{-(\lambda+\mu)t}$ med $\lambda=1$, $\mu=3$.`, r`$\tfrac34+\tfrac14e^{-4t}$. For $t=0{,}5$: $0{,}75+0{,}25e^{-2}\approx0{,}784$.`, M => [M.expm([[-1, 1], [3, -3]], .5)[0][0], .75]),
  ø(r`Bruk eksempelet over. Hva er $p_{11}(1)$?`, [['p₁₁(1)', 3 / 8 + Math.exp(-2) / 4 + 3 / 8 * Math.exp(-4)]], r`Sett inn $t=1$.`, r`$0{,}375+0{,}25\cdot0{,}1353+0{,}375\cdot0{,}0183\approx0{,}416$.`, M => [M.expm([[-2, 1, 1], [1, -1, 0], [2, 1, -3]], 1)[0][0]])]),
 S(2, r`
::: eks | Tid og besøk er ikke det samme
Kjeden veksler mellom 0 (rate ut 1) og 1 (rate ut 100). Hoppkjeden er i hver tilstand halvparten av *stegene*. Men andelen *tid* i 0 er $\pi_0=\tfrac{100}{101}$. Omregning: $\pi_i\propto\hat\pi_i/q_i$, der $\hat\pi$ er hoppkjedens fordeling.
:::`, [
  ø(r`$Q=\begin{pmatrix}-2&2&0\\1&-4&3\\0&6&-6\end{pmatrix}$ på $\{0,1,2\}$. Finn $\pi_1$ og forventet returtid til 0.`, [['π₁', .5], ['m₀', 2]], r`Snittbalanse: $2\pi_0=\pi_1$, $3\pi_1=6\pi_2$.`, r`$\pi_0=\tfrac12\pi_1$, $\pi_2=\tfrac12\pi_1$. $\pi=(\tfrac14,\tfrac12,\tfrac14)$. $m_0=\frac1{q_0\pi_0}=\frac1{2\cdot\frac14}=2$.`, M => { const p = M.statQ([[-2, 2, 0], [1, -4, 3], [0, 6, -6]]); return [p[1], 1 / (2 * p[0])]; }),
  ø(r`Hoppkjeden bruker $\hat\pi=(\tfrac12,\tfrac12)$ på to tilstander med $q_0=2$ og $q_1=6$. Finn andelen tid i 0.`, [['π₀', .75]], r`Vekt med snittoppholdet $1/q_i$.`, r`$\frac{\frac12\cdot\frac12}{\frac12\cdot\frac12+\frac12\cdot\frac16}=\frac{\frac14}{\frac13}=\tfrac34$.`)]),
 S(3, '', [
  ø(r`To maskiner feiler med rate 1 hver (per år). Reparatøren har rate 8. Systemet svikter når begge er nede. Finn forventet tid til systemsvikt fra start med begge i drift.`, [['År', 5.5]], r`$k_0=\tfrac12+k_1$, $k_1=\tfrac19+\tfrac89k_0$.`, r`$k_0=\tfrac12+\tfrac19+\tfrac89k_0$, så $\tfrac19k_0=\tfrac{11}{18}$ og $k_0=5{,}5$ år. Uten reparasjon ville svaret vært $\tfrac12+1=1{,}5$ år.`, () => [(.5 + 1 / 9) / (1 / 9)])]),
 S(4, '', [
  ø(r`En ren fødselsprosess har $q_n=n^2$ for $n\ge1$, start i 1. Hva er forventet tid til eksplosjon? ($\sum1/n^2=\pi^2/6$)`, [['Tid', Math.PI ** 2 / 6]], r`Forventet opphold i $n$ er $1/q_n$.`, r`$\sum\frac1{n^2}=\frac{\pi^2}6\approx1{,}64$. Endelig sum betyr at prosessen eksploderer.`)])],
 feil: [ø(r`Hoppkjeden til en irredusibel kontinuerlig kjede på $\{0,1\}$ har periode 2. Konvergerer $p_{00}(t)$?`, valg(1, r`Nei, perioden overføres`, r`Ja, for tidspunktene for hoppene er tilfeldige`, r`Bare hvis $q_0=q_1$`, r`Bare fra start i likevekt`), r`Er $p_{00}(t)$ noen gang 0?`, r`$p_{00}(t)\ge e^{-q_0t}>0$ for alle $t$. Periodisitet finnes ikke i kontinuerlig tid.`)] };

DYP.fodselsdod = { mal: [r`Utlede og bruke $\pi_n\lambda_n=\pi_{n+1}\mu_{n+1}$.`, r`Regne $L$, $W$, $L_q$, $W_q$ for M/M/1 og varianter.`, r`Bruke Littles lov, også ved avvising.`, r`Analysere køer i serie med Burkes teorem.`], kan: ['πₙλₙ = πₙ₊₁μₙ₊₁ ved induksjon', 'M/M/1: π, L og W', 'Forventningen i Yule-prosessen'], sek: [
 S(0, r`
::: eks | Bestand med innvandring
Individer føder med rate 1 og dør med rate 2, og det innvandrer nye med rate 3. $\lambda_n=n+3$, $\mu_n=2n$.
$$\frac{\pi_{n+1}}{\pi_n}=\frac{n+3}{2(n+1)}.$$
Altså $\pi_1=\tfrac32\pi_0$, $\pi_2=\tfrac44\cdot\tfrac32\pi_0=\tfrac32\pi_0$, $\pi_3=\tfrac56\cdot\tfrac32\pi_0=\tfrac54\pi_0$. Forholdet går mot $\tfrac12\lt1$, så summen konvergerer og likevekt finnes.

**Snittet uten å finne $\pi$:** i likevekt er forventet vekst 0: $\mathbb E[X]+3=2\mathbb E[X]$, så $\mathbb E[X]=3$.
:::`, [
  ø(r`$\lambda_0=4$, $\lambda_1=2$, $\lambda_2=0$, $\mu_1=2$, $\mu_2=4$ på $\{0,1,2\}$. Finn $\pi_0$ og $\pi_2$.`, [['π₀', .25], ['π₂', .25]], r`$\pi_1=2\pi_0$, $\pi_2=\tfrac12\pi_1$.`, r`$\pi\propto(1,2,1)$, så $(\tfrac14,\tfrac12,\tfrac14)$.`, M => { const p = M.statQ([[-4, 4, 0], [2, -4, 2], [0, 4, -4]]); return [p[0], p[2]]; }),
  ø(r`$\lambda_n=\lambda$ og $\mu_n=n\mu$. Hvilken fordeling er $\pi$?`, valg(1, r`Geometrisk`, r`Poisson$(\lambda/\mu)$`, r`Uniform`, r`Finnes bare når $\lambda<\mu$`), r`$\pi_n=\pi_0\frac{(\lambda/\mu)^n}{n!}$.`, r`Rekken i $n!$ er eksponentialrekken, så $\pi_0=e^{-\lambda/\mu}$. Den konvergerer alltid.`)]),
 S(1, r`
::: eks | Én rask eller to langsomme?
$\lambda=3$ per time. **System A:** én betjent med $\mu=4$. **System B:** to betjenter med $\mu=2$ hver.

**A:** $W=\frac1{4-3}=1$ time. **B:** $\pi_n=\pi_0\cdot2\cdot(\tfrac34)^n$ for $n\ge1$, med $\pi_0^{-1}=1+2\cdot3=7$. $L=\tfrac27\sum n(\tfrac34)^n=\tfrac27\cdot12=\tfrac{24}7$, $W=\tfrac87\approx1{,}14$ time.

Én rask betjent gir kortere tid *i systemet*, fordi to langsomme ikke utnyttes fullt når det bare er én kunde. *Ventetiden i kø* er derimot kortest i B: $W_q=\tfrac87-\tfrac12\approx0{,}64$ mot $1-\tfrac14=0{,}75$.
:::`, [
  ø(r`M/M/1 med $\lambda=5$, $\mu=6$ per time. Finn $L$, $W$ (minutter) og $\mathbb P(\text{minst 3 i systemet})$.`, [['L', 5], ['W (min)', 60], ['P(≥3)', (5 / 6) ** 3]], r`$\mathbb P(X\ge n)=\rho^n$.`, r`$\rho=\tfrac56$, $L=\frac{\rho}{1-\rho}=5$, $W=\frac1{6-5}=1$ time. $\rho^3\approx0{,}579$.`, M => { const p = M.mms(5, 6, 1, 3000); return [p.reduce((s, x, i) => s + i * x, 0), 60, 1 - p[0] - p[1] - p[2]]; }),
  ø(r`Samme kø. Hva er sannsynligheten for at en kunde er i systemet mer enn 2 timer?`, [['Sannsynlighet', Math.exp(-2)]], r`Tiden er Exp$(\mu-\lambda)$.`, r`$e^{-(6-5)\cdot2}=e^{-2}\approx0{,}135$.`),
  ø(r`Et legekontor har i snitt 8 pasienter inne, og det kommer 12 per time. Hvor lenge er en pasient der i snitt (minutter)?`, [['Minutter', 40]], r`Littles lov. Ingen fordeling trengs.`, r`$W=L/\lambda=\tfrac8{12}$ time $=40$ min.`)]),
 S(2, '', [
  ø(r`Stasjonær M/M/1 med $\lambda=4$, $\mu_1=5$. 30 % av de ferdige går videre til kø 2 med $\mu_2=2$. Finn raten inn til kø 2 og forventet antall i kø 2 (hele stasjonen).`, [['Rate', 1.2], ['L₂', 1.5]], r`Burke, så uttynning.`, r`Rate $0{,}3\cdot4=1{,}2$. $\rho_2=0{,}6$ og $L_2=\frac{0{,}6}{0{,}4}=1{,}5$.`)]),
 S(3, r`
::: bev | Fordelingen med mellomtider
For å gå fra $n$ til $n+1$ trengs Exp$(n\lambda)$-tid. $\mathbb E[\text{tid til }N\text{ individer}]=\frac1\lambda\left(1+\tfrac12+\dots+\tfrac1{N-1}\right)\approx\frac{\ln N}\lambda$. Det stemmer med eksponentiell vekst $e^{\lambda t}=N$.
:::`, [
  ø(r`Yule med $\lambda=0{,}5$ per time og start med 1. Finn $\mathbb E[X_4]$ og $\mathbb P(X_4=1)$.`, [['E[X₄]', Math.exp(2)], ['P(X₄=1)', Math.exp(-2)]], r`$e^{\lambda t}$ og $e^{-\lambda t}$.`, r`$e^2\approx7{,}39$ og $e^{-2}\approx0{,}135$ (ingen fødsel på 4 timer).`)])],
 feil: [ø(r`M/M/1/$K$ (avviser ved $K$) med $\lambda=10$. Hvilken ankomstrate skal inn i Littles lov for tiden til en kunde som slipper inn?`, valg(2, r`$10$`, r`$10\,\pi_K$`, r`$10(1-\pi_K)$`, r`$\mu$`), r`Bare kunder som kommer inn, bruker tid i systemet.`, r`Andelen $\pi_K$ avvises (PASTA), så effektiv rate er $\lambda(1-\pi_K)$.`)] };

DYP.fornyelse = { mal: [r`Bruke $N(t)\ge n\iff S_n\le t$.`, r`Utlede formelen for $\mathbb P(N(t)=n)$ og fornyelsesligningen.`, r`Regne langtidskostnad med fornyelsesbelønning.`, r`Forklare inspeksjonsparadokset.`], kan: ['P(N(t)=n) som integral', 'N(t)/t → 1/μ', 'Fornyelsesligningen'], sek: [
 S(0, r`
::: eks | Fornyelsesfunksjonen for uniforme tider
$\tau\sim U(0,1)$ og $t\le1$. Fornyelsesligningen er $m(t)=t+\int_0^tm(t-x)dx=t+\int_0^tm(u)du$. Deriver: $m'(t)=1+m(t)$ med $m(0)=0$. Løsningen er $m(t)=e^t-1$.

**Morsom konsekvens:** $m(1)=e-1\approx1{,}718$, så forventet antall uniforme tall du må legge sammen for å passere 1 er $m(1)+1=e$.
:::`, [
  ø(r`Mellomtidene er alltid 2 eller 5, med sannsynlighet $\tfrac12$ hver. Finn $\mathbb P(N(6)=1)$ og $\mathbb P(N(6)=2)$.`, [['P(N=1)', .75], ['P(N=2)', .125]], r`$N(6)\ge2\iff\tau_1+\tau_2\le6$, og $N(6)\ge3\iff\tau_1+\tau_2+\tau_3\le6$.`, r`$\tau_1+\tau_2\le6$ bare når begge er 2: $\tfrac14$. $\tau_1\le6$ alltid, så $\mathbb P(N=1)=\tfrac34$. $N\ge3$ når alle tre er 2: $\tfrac18$. $\mathbb P(N=2)=\tfrac14-\tfrac18=\tfrac18$.`),
  ø(r`$\tau\sim U(0,1)$. Finn $m(0{,}5)$ og $\mathbb P(N(0{,}5)=0)$.`, [['m(0,5)', Math.exp(.5) - 1], ['P(N=0)', .5]], r`Eksempelet over.`, r`$e^{0{,}5}-1\approx0{,}649$ og $\mathbb P(\tau>0{,}5)=0{,}5$.`)]),
 S(1, r`
::: merk | Slik finner du syklusen
Spør: «Når starter alt på nytt?» Tiden mellom to slike øyeblikk er $\tau$. Alt som skjer i mellom, er belønningen $R$. Du trenger bare $\mathbb E[R]$ og $\mathbb E[\tau]$.
:::

::: eks | Vekslende prosess
En maskin er oppe i snitt $\mathbb E[U]$ og nede i snitt $\mathbb E[V]$. Med belønning = oppetid er andelen tid oppe $\frac{\mathbb E[U]}{\mathbb E[U]+\mathbb E[V]}$, for *alle* fordelinger.
:::`, [
  ø(r`En pære varer U(0, 200) dager. Den byttes ved svikt (kostnad 60) eller når den har vart i 100 dager (kostnad 20). Finn kostnad per dag i det lange løp.`, [['Kr per dag', 40 / 75]], r`$\mathbb P(\text{svikt før 100})=\tfrac12$. $\mathbb E[\min(\tau,100)]=\int_0^{100}(1-\tfrac x{200})dx$.`, r`$\mathbb E[R]=\tfrac12\cdot60+\tfrac12\cdot20=40$. $\mathbb E[\text{lengde}]=100-25=75$. $\tfrac{40}{75}\approx0{,}533$.`),
  ø(r`En buss venter til 10 passasjerer er kommet (rate 2 per minutt) og kjører så. Neste buss er klar med én gang. Hvor mange avganger per time?`, [['Avganger', 12]], r`Syklusen er summen av 10 mellomtider.`, r`$\mathbb E[\tau]=\tfrac{10}2=5$ min, altså 12 per time.`)]),
 S(2, '', [
  ø(r`Mellomtidene er U(0, 6) minutter. Du kommer på et tilfeldig tidspunkt. Finn forventet ventetid og forventet lengde på intervallet du lander i.`, [['Ventetid', 2], ['Lengde', 4]], r`$\mathbb E[\tau^2]=\tfrac{36}3=12$.`, r`$\frac{12}{2\cdot3}=2$ og $\frac{12}3=4$. Halve snittintervallet er bare 1,5.`)])],
 feil: [ø(r`Hva er $\{N(t)\lt n\}$ det samme som?`, valg(1, r`$\{S_n<t\}$`, r`$\{S_n>t\}$`, r`$\{S_n\geq t\}$`, r`$\{S_{n-1}\le t\}$`), r`Ta komplementet til $N(t)\ge n\iff S_n\le t$.`, r`Færre enn $n$ fornyelser innen $t$ betyr at den $n$-te kom *etter* $t$.`)] };

DYP.brownsk = { mal: [r`Forklare hvorfor skrittene må skaleres med $\sqrt{\Delta t}$.`, r`Regne sannsynligheter, kovarianser og betingede fordelinger.`, r`Utlede refleksjonsprinsippet.`, r`Regne utgangssannsynligheter og med geometrisk Brownsk bevegelse.`], kan: ['Cov(Bₛ, Bₜ) = min(s, t)', 'Refleksjonsprinsippet', 'E[Yₜ] for geometrisk Brownsk bevegelse', 'Utgang fra intervall via ruin'], sek: [
 S(0, '', [
  ø(r`En gange tar skritt $\pm0{,}1$ hvert 0,01 sekund. Finn standardavviket etter 4 sekunder.`, [['Standardavvik', 2]], r`$\frac t{\Delta t}(\Delta x)^2$.`, r`$400\cdot0{,}01=4$, standardavvik 2. Her er $\Delta x=\sqrt{\Delta t}$, så variansen er $t$.`),
  ø(r`Hvis $\Delta x=\Delta t$, hva skjer med $\operatorname{Var}(W(t))$ når $\Delta t\to0$?`, valg(0, r`Går mot 0`, r`Går mot $t$`, r`Går mot $\infty$`, r`Går mot $t^2$`), r`Sett inn i $\frac t{\Delta t}(\Delta x)^2$.`, r`$t\,\Delta t\to0$. Skrittene er for små til at tilfeldigheten overlever.`)]),
 N('Oppskrift: del opp og standardiser', r`Nesten alle regneoppgaver løses med tre trinn.

1. **Skriv om til inkrementer** over disjunkte intervaller.
2. **Finn forventning og varians.** Summen er normalfordelt.
3. **Standardiser** og slå opp i $\Phi$.

::: eks | Lineærkombinasjon
$\mathbb P(2B_1+B_3>4)$. Skriv $2B_1+B_3=3B_1+(B_3-B_1)$. Variansen er $9\cdot1+2=11$. Svaret er $1-\Phi(4/\sqrt{11})=1-\Phi(1{,}206)\approx0{,}114$.
:::

::: eks | Med drift
$X_t=0{,}5t+2B_t$. $\mathbb P(X_4\lt0)$: $X_4\sim N(2,16)$, så $\Phi(\tfrac{0-2}4)=\Phi(-0{,}5)\approx0{,}309$.
:::`, [
  ø(r`Finn $\operatorname{Var}(B_1+B_2+B_3)$.`, [['Varians', 14]], r`$=3B_1+2(B_2-B_1)+(B_3-B_2)$.`, r`$9+4+1=14$.`, () => { let s = 0; for (const a of [1, 2, 3]) for (const b of [1, 2, 3]) s += Math.min(a, b); return [s]; }),
  ø(r`Finn $\mathbb P(B_5-B_1>3)$.`, [['Sannsynlighet', 0.06680720126885807]], r`Varians 4.`, r`$1-\Phi(\tfrac32)\approx0{,}0668$.`, M => [1 - M.Phi(1.5)]),
  ø(r`$X_t=t+3B_t$. Finn $\mathbb P(X_9>0)$.`, [['Sannsynlighet', 0.8413447460685429]], r`$X_9\sim N(9,81)$.`, r`$\Phi(\tfrac99)=\Phi(1)\approx0{,}841$.`, M => [M.Phi(1)])]),
 S(1, r`
::: teo | Skalering, symmetri og nystart
Er $B$ en standard Brownsk bevegelse, er også disse det: $-B_t$, $B_{s+t}-B_s$ (for fast $s$) og $\frac1{\sqrt c}B_{ct}$ for $c>0$.
:::

::: bev | Skalering
Inkrementene $\frac1{\sqrt c}(B_{ct}-B_{cs})$ er uavhengige over disjunkte intervaller og normale med varians $\frac1c\cdot c(t-s)=t-s$. Kontinuitet og start i 0 arves.
:::`, [
  ø(r`Gitt $B_4=2$. Finn forventning og varians til $B_1$.`, [['Forventning', .5], ['Varians', .75]], r`Brownsk bro: $\frac sta$ og $s(1-\frac st)$.`, r`$\tfrac14\cdot2=0{,}5$ og $1\cdot(1-\tfrac14)=0{,}75$.`),
  ø(r`Finn $\mathbb P(B_1>0,\,B_2>B_1)$.`, [['Sannsynlighet', .25]], r`To uavhengige inkrementer.`, r`$\mathbb P(B_1>0)\,\mathbb P(B_2-B_1>0)=\tfrac14$.`)]),
 S(2, r`
::: eks | Median av treffetiden
$T_1$ har uendelig forventning, men hva er medianen? Løs $2(1-\Phi(1/\sqrt t))=\tfrac12$: $\Phi(1/\sqrt t)=0{,}75$, $1/\sqrt t=0{,}6745$, $t\approx2{,}20$. Halvparten av banene når 1 innen 2,2 tidsenheter. Resten trekker snittet til uendelig.
:::`, [
  ø(r`Finn $\mathbb P(\max_{s\le9}B_s\ge3)$.`, [['Sannsynlighet', 2 * (1 - 0.8413447460685429)]], r`$2\mathbb P(B_9\ge3)$.`, r`$2(1-\Phi(1))\approx0{,}317$.`),
  ø(r`$B$ starter i 0. Finn sannsynligheten for å nå $-2$ før $+6$, og forventet tid til en av dem.`, [['Sannsynlighet', .75], ['Tid', 12]], r`Sannsynligheten for å treffe den nærmeste er størst.`, r`$\mathbb P(-2\text{ først})=\frac6{2+6}=\tfrac34$. Tid $2\cdot6=12$.`)]),
 S(3, '', [
  ø(r`$Y_t$ er geometrisk Brownsk bevegelse med $y_0=100$, $\alpha=0{,}05$, $\sigma=0{,}2$. Finn $\mathbb E[Y_2]$ og medianen til $Y_2$.`, [['E[Y₂]', 100 * Math.exp(.1), .6], ['Median', 100 * Math.exp(.06), .6]], r`$y_0e^{\alpha t}$ og $y_0e^{(\alpha-\sigma^2/2)t}$.`, r`$100e^{0{,}1}\approx110{,}5$ og $100e^{0{,}06}\approx106{,}2$.`),
  ø(r`Samme prosess. Finn $\mathbb P(Y_2<100)$.`, [['Sannsynlighet', 0.41600201428631833]], r`$\ln(Y_2/100)\sim N(0{,}06,\ 0{,}08)$.`, r`$\Phi\left(\frac{-0{,}06}{\sqrt{0{,}08}}\right)=\Phi(-0{,}212)\approx0{,}416$.`, M => [M.Phi(-.06 / Math.sqrt(.08))])])],
 feil: [ø(r`Hvilket utsagn er riktig?`, valg(2, r`$B_2$ og $B_5$ er uavhengige`, r`$B_t$ har standardavvik $t$`, r`$B_5-B_2$ og $B_2$ er uavhengige`, r`$\mathbb P(\max_{s\le t}B_s\ge a)=\mathbb P(B_t\ge a)$`), r`Det er inkrementer som er uavhengige.`, r`$B_5-B_2$ gjelder $(2,5]$ og $B_2$ gjelder $(0,2]$. Disse er disjunkte.`)] };
})();
