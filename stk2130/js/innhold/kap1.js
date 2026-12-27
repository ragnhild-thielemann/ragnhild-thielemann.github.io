/* Teorikapitler 1-4. Enkel markup, se js/markup.js. Bruk aldri dollartegn rett foran krøllparentes. */
window.KAP = window.KAP || [];
KAP.push({ id: 'grunnlag', tittel: 'Grunnlaget: sannsynlighet og stokastiske prosesser', kort: 'Betinging, ventetider og hva en prosess er', spor: ['ross', 'durrett', 'norris'], ref: 'Ross kap. 1–3 og 2.9 · Durrett app. A · Norris 6.1–6.4',
tekst: String.raw`
::: intu
En stokastisk variabel er *ett* tilfeldig tall. En stokastisk prosess er en hel *historie* av tilfeldige tall: kassekøen gjennom dagen, en aksjekurs, antall bakterier i en kultur. Det nye i faget er ikke tilfeldigheten, men **avhengigheten over tid**: Hva forteller nåtiden om fremtiden?
:::

## Hva er en stokastisk prosess?

::: def | Stokastisk prosess
En **stokastisk prosess** er en familie av stokastiske variabler $(X_t)_{t\in T}$ definert på samme sannsynlighetsrom $(\Omega,\mathcal F,\mathbb P)$, med verdier i et **tilstandsrom** $I$. Indeksmengden $T$ tolkes som tid. For hver fast $\omega\in\Omega$ kalles funksjonen $t\mapsto X_t(\omega)$ en **bane** (realisasjon).
:::

Faget kan leses som en tur gjennom denne tabellen:

| Tid | Tilstandsrom | Hovedeksempel |
| diskret $n=0,1,2,\dots$ | tellbart | Markovkjede |
| kontinuerlig $t\ge0$ | tellbart | Poissonprosess, fødsels- og dødsprosess |
| kontinuerlig $t\ge0$ | hele $\mathbb R$ | Brownsk bevegelse |

## Betinging: fagets viktigste verktøy

Nesten alle utledninger i STK2130 bruker samme trekk: **del opp etter hva som skjer først**, og bruk at resten av prosessen starter på nytt.

::: teo | Total sannsynlighet og total forventning
La $B_1,B_2,\dots$ være disjunkte hendelser med $\bigcup_k B_k=\Omega$ og $\mathbb P(B_k)>0$. Da er
$$\mathbb P(A)=\sum_k \mathbb P(A\mid B_k)\,\mathbb P(B_k),\qquad \mathbb E[X]=\sum_k\mathbb E[X\mid B_k]\,\mathbb P(B_k),$$
der den siste krever at $X\ge0$ eller $\mathbb E|X|<\infty$. For stokastiske variabler skrives dette $\mathbb E[X]=\mathbb E\big[\mathbb E[X\mid Y]\big]$.
:::

::: teo | Total varians
Hvis $\mathbb E[X^2]<\infty$, er $\operatorname{Var}(X)=\mathbb E[\operatorname{Var}(X\mid Y)]+\operatorname{Var}(\mathbb E[X\mid Y])$.
:::

::: bev | Utledning
Skriv $m(Y)=\mathbb E[X\mid Y]$. Da er $\mathbb E[\operatorname{Var}(X\mid Y)]=\mathbb E\big[\mathbb E[X^2\mid Y]-m(Y)^2\big]=\mathbb E[X^2]-\mathbb E[m(Y)^2]$.

Videre er $\operatorname{Var}(m(Y))=\mathbb E[m(Y)^2]-(\mathbb E[m(Y)])^2=\mathbb E[m(Y)^2]-(\mathbb E[X])^2$.

Legg sammen. Leddet $\mathbb E[m(Y)^2]$ faller bort, og igjen står $\mathbb E[X^2]-(\mathbb E X)^2$.
:::

::: eks | Tilfeldig sum
Et forsikringsselskap får $N$ krav, der kravene $X_1,X_2,\dots$ er uavhengige med forventning $\mu$ og varians $\sigma^2$, og uavhengige av $N$. La $S=\sum_{i=1}^N X_i$.

**Steg 1.** Betinget på $N=n$ er $S$ en vanlig sum: $\mathbb E[S\mid N]=N\mu$ og $\operatorname{Var}(S\mid N)=N\sigma^2$.

**Steg 2.** Total forventning gir $\mathbb E[S]=\mu\,\mathbb E[N]$.

**Steg 3.** Total varians gir $\operatorname{Var}(S)=\sigma^2\mathbb E[N]+\mu^2\operatorname{Var}(N)$.

**Tall:** $N\sim\text{Poisson}(10)$, $\mu=2$, $\sigma^2=1$ gir $\mathbb E[S]=20$ og $\operatorname{Var}(S)=10+4\cdot10=50$. Når $N$ er Poisson, forenkles variansen alltid til $\mathbb E[N]\,\mathbb E[X^2]=10\cdot5=50$.
:::

## Ventetider og hukommelse

::: def | Geometrisk og eksponentiell fordeling
$N$ er **geometrisk** med parameter $p\in(0,1]$ hvis $\mathbb P(N=n)=(1-p)^{n-1}p$ for $n=1,2,\dots$ Da er $\mathbb P(N>n)=(1-p)^n$ og $\mathbb E[N]=1/p$.

$T$ er **eksponentialfordelt** med rate $\lambda>0$ hvis $\mathbb P(T>t)=e^{-\lambda t}$ for $t\ge0$. Da er $\mathbb E[T]=1/\lambda$ og $\operatorname{Var}(T)=1/\lambda^2$.
:::

::: teo | Hukommelsesløshet
En stokastisk variabel $T>0$ med $\mathbb P(T>t)>0$ for alle $t\ge 0$ oppfyller
$$\mathbb P(T>s+t\mid T>s)=\mathbb P(T>t)\quad\text{for alle }s,t\ge0$$
hvis og bare hvis $T$ er eksponentialfordelt. Blant heltallsvariabler på $\{1,2,\dots\}$ har bare den geometriske fordelingen den tilsvarende egenskapen.
:::

::: bev | Utledning, diskret tilfelle
**Geometrisk ⇒ hukommelsesløs.** $\mathbb P(N>m+n\mid N>m)=\dfrac{(1-p)^{m+n}}{(1-p)^m}=(1-p)^n=\mathbb P(N>n)$.

**Hukommelsesløs ⇒ geometrisk.** Sett $q=\mathbb P(N=1)$, så $\mathbb P(N>1)=1-q$. Egenskapen med $m=1$ gir
$$\mathbb P(N>n+1)=\mathbb P(N>1)\,\mathbb P(N>n)=(1-q)\,\mathbb P(N>n).$$
Induksjon gir $\mathbb P(N>n)=(1-q)^n$, og dermed $\mathbb P(N=n)=(1-q)^{n-1}-(1-q)^n=q(1-q)^{n-1}$.
:::

::: bev | Utledning, kontinuerlig tilfelle
La $g(t)=\mathbb P(T>t)$. Egenskapen sier $g(s+t)=g(s)g(t)$. Da er $g(m/n)=g(1/n)^m$ og $g(1)=g(1/n)^n$, så $g(m/n)=g(1)^{m/n}$ for alle rasjonale tall. Siden $g$ er avtagende, må det samme gjelde alle reelle $t$: $g(t)=g(1)^t=e^{-\lambda t}$ med $\lambda=-\ln g(1)$. At $T$ er endelig og positiv, gir $0<\lambda<\infty$.
:::

::: merk | Hvorfor dette styrer hele faget
En Markovprosess skal ikke huske fortiden. Derfor kan den heller ikke huske *hvor lenge* den har vært i en tilstand. Oppholdstiden må være hukommelsesløs: geometrisk i diskret tid og eksponentiell i kontinuerlig tid.
:::

[[sjekk: Bussen kommer med eksponentialfordelt ventetid og snitt 10 minutter. Du har alt ventet i 10 minutter. Hva er forventet gjenværende ventetid? | Fortsatt 10 minutter. Betinget på $T>10$ er $T-10$ eksponentialfordelt med samme rate.]]

## Genererende funksjoner

::: def | Sannsynlighetsgenererende funksjon
For en variabel $X$ med verdier i $\{0,1,2,\dots\}$ er $G(s)=\mathbb E[s^X]=\sum_k \mathbb P(X=k)s^k$, $0\le s\le1$.
:::

Tre egenskaper gjør den nyttig: $G(0)=\mathbb P(X=0)$, $G'(1)=\mathbb E[X]$, og $G_{X+Y}=G_XG_Y$ når $X$ og $Y$ er uavhengige. For en tilfeldig sum $S=\sum_{i=1}^N X_i$ er $G_S(s)=G_N(G_X(s))$. Vi bruker den i kapittelet om [forgreningsprosesser](#forgrening).

::: feil
**«Betinget forventning er et tall.»** $\mathbb E[X\mid Y=y]$ er et tall, men $\mathbb E[X\mid Y]$ er en stokastisk variabel, en funksjon av $Y$.

**Glemt varians fra $N$.** $\operatorname{Var}(S)\ne\sigma^2\,\mathbb E[N]$. Antall ledd er også tilfeldig og bidrar med $\mu^2\operatorname{Var}(N)$.

**To geometriske konvensjoner.** Noen bøker lar $N$ telle antall feil (start i 0). Sjekk alltid startverdien før du bruker $\mathbb E[N]=1/p$.
:::

::: eksamen
Hukommelsesløshet for diskrete variabler var egen oppgave på konteeksamen 2023. Blandingsmomenter ($\mathbb E[Z]$ og $\mathbb E[Z^2]$ for en tilfeldig valgt type) og tilfeldige summer ble brukt i oppgave 3 på eksamen 2024.
:::

::: sum
- $\mathbb E[X]=\mathbb E[\mathbb E[X\mid Y]]$ og $\operatorname{Var}(X)=\mathbb E[\operatorname{Var}(X\mid Y)]+\operatorname{Var}(\mathbb E[X\mid Y])$
- Tilfeldig sum: $\mathbb E[S]=\mu\mathbb E[N]$, $\operatorname{Var}(S)=\sigma^2\mathbb E[N]+\mu^2\operatorname{Var}(N)$
- Hukommelsesløs ⇔ geometrisk (diskret) eller eksponentiell (kontinuerlig)
- $G(s)=\mathbb E[s^X]$, $G_S=G_N\circ G_X$
:::
` });

KAP.push({ id: 'markovkjeder', tittel: 'Markovkjeder og overgangsmatriser', kort: 'Markovegenskapen, P og Chapman–Kolmogorov', spor: ['ross', 'durrett', 'norris'], ref: 'Ross 4.1–4.2 · Durrett 1.1–1.2 · Norris 1.1',
tekst: String.raw`
::: intu
Tenk deg en maur som hopper mellom tuer. Hvor den hopper neste gang avhenger bare av hvilken tue den står på *nå*, ikke av hvordan den kom dit. All kunnskap om dynamikken får da plass i én tabell: fra tue $i$, med hvilken sannsynlighet til tue $j$?
:::

## Definisjonen

::: def | Markovkjede
La $I$ være en tellbar mengde, $\lambda=(\lambda_i)$ en fordeling på $I$, og $P=(p_{ij})_{i,j\in I}$ en **stokastisk matrise**: $p_{ij}\ge0$ og $\sum_j p_{ij}=1$ for hver $i$. Prosessen $(X_n)_{n\ge0}$ er en (tidshomogen) **Markovkjede** med startfordeling $\lambda$ og overgangsmatrise $P$, skrevet Markov$(\lambda,P)$, hvis

1. $\mathbb P(X_0=i_0)=\lambda_{i_0}$,
2. $\mathbb P(X_{n+1}=i_{n+1}\mid X_0=i_0,\dots,X_n=i_n)=p_{i_ni_{n+1}}$

for alle $n$ og alle tilstander der betingingen har positiv sannsynlighet.
:::

::: teo | Sannsynligheten for en bane
$(X_n)$ er Markov$(\lambda,P)$ hvis og bare hvis $\mathbb P(X_0=i_0,X_1=i_1,\dots,X_n=i_n)=\lambda_{i_0}p_{i_0i_1}p_{i_1i_2}\cdots p_{i_{n-1}i_n}$ for alle $n$ og alle $i_0,\dots,i_n$.
:::

::: bev | Utledning
Multiplikasjonsregelen gir $\mathbb P(X_0=i_0,\dots,X_n=i_n)=\mathbb P(X_0=i_0)\prod_{k=0}^{n-1}\mathbb P(X_{k+1}=i_{k+1}\mid X_0=i_0,\dots,X_k=i_k)$. Punkt 2 i definisjonen sier at hver faktor er $p_{i_ki_{k+1}}$. Omvendt får vi punkt 1 ved å sette $n=0$, og punkt 2 ved å dele formelen for $n+1$ på formelen for $n$.
:::

## Flere steg: Chapman–Kolmogorov

Vi skriver $p^{(n)}_{ij}=\mathbb P(X_n=j\mid X_0=i)$ for $n$-stegs-sannsynligheten, og $\mathbb P_i(\cdot)=\mathbb P(\cdot\mid X_0=i)$.

::: teo | Chapman–Kolmogorov
$p^{(n+m)}_{ij}=\sum_{k\in I}p^{(n)}_{ik}p^{(m)}_{kj}$. Derfor er matrisen av $n$-stegs-sannsynligheter lik matrisepotensen $P^n$, og fordelingen til $X_n$ er radvektoren $\lambda P^n$.
:::

::: bev | Utledning
Del opp etter hvor kjeden er ved tid $n$:
$$p^{(n+m)}_{ij}=\sum_k\mathbb P_i(X_n=k,X_{n+m}=j)=\sum_k\mathbb P_i(X_n=k)\,\mathbb P_i(X_{n+m}=j\mid X_n=k).$$
Markovegenskapen lar oss glemme $X_0=i$ i siste faktor, og tidshomogenitet gjør den lik $p^{(m)}_{kj}$. Høyresiden er da element $(i,j)$ i et matriseprodukt. Induksjon fra $P^{(1)}=P$ gir $P^{(n)}=P^n$. Til slutt er $\mathbb P(X_n=j)=\sum_i\lambda_ip^{(n)}_{ij}=(\lambda P^n)_j$.
:::

::: eks | Værmodellen
La tilstand 1 være sol og tilstand 2 regn, med $P=\begin{pmatrix}0{,}8&0{,}2\\0{,}4&0{,}6\end{pmatrix}$. Det er sol i dag. Hva er sannsynligheten for sol i overmorgen?

**Direkte:** $p^{(2)}_{11}=p_{11}p_{11}+p_{12}p_{21}=0{,}8\cdot0{,}8+0{,}2\cdot0{,}4=0{,}72$.

**Matrise:** $P^2=\begin{pmatrix}0{,}72&0{,}28\\0{,}56&0{,}44\end{pmatrix}$. Kontroller alltid at radene summerer til 1.
:::

::: eks | Den generelle totilstandskjeden
La $P=\begin{pmatrix}1-\alpha&\alpha\\\beta&1-\beta\end{pmatrix}$ med $0<\alpha+\beta<2$. Finn $p^{(n)}_{11}$.

**Steg 1.** Betinging på tilstanden ved tid $n$: $p^{(n+1)}_{11}=p^{(n)}_{11}(1-\alpha)+p^{(n)}_{12}\beta$.

**Steg 2.** Siden $p^{(n)}_{12}=1-p^{(n)}_{11}$, får vi differensligningen $p^{(n+1)}_{11}=(1-\alpha-\beta)p^{(n)}_{11}+\beta$.

**Steg 3.** Fikspunktet er $\beta/(\alpha+\beta)$. Avviket fra fikspunktet ganges med $1-\alpha-\beta$ i hvert steg, og $p^{(0)}_{11}=1$. Altså
$$p^{(n)}_{11}=\frac{\beta}{\alpha+\beta}+\frac{\alpha}{\alpha+\beta}(1-\alpha-\beta)^n.$$

**Tolkning:** Tallet $1-\alpha-\beta$ er den nest største egenverdien til $P$. Den styrer hvor fort kjeden glemmer starten.
:::

[[lab:markov]]

## Er dette egentlig en Markovkjede?

Av og til er prosessen ikke Markov, men blir det når du **utvider tilstanden**. Hvis været i morgen avhenger av både i dag og i går, er $(X_n)$ ikke Markov, men paret $Y_n=(X_{n-1},X_n)$ er det. Prisen er flere tilstander.

::: merk | Metode: slik modellerer du
1. Hva må jeg vite *nå* for å kunne regne ut sannsynlighetene for neste steg? Det er tilstanden.
2. List alle mulige verdier.
3. Fyll ut én rad om gangen: «Gitt at jeg står i $i$, hva kan skje?»
4. Kontroller at hver rad summerer til 1.
:::

::: feil
**Rad og kolonne byttes.** $p_{ij}$ betyr *fra* $i$ (rad) *til* $j$ (kolonne). Rader summerer til 1. Kolonner gjør det vanligvis ikke.

**$P^n$ elementvis.** $(P^2)_{ij}\neq(p_{ij})^2$. Du må summere over alle mellomstasjoner.

**Betinging på en mengde.** $\mathbb P(X_2=j\mid X_1\in\{1,2\},X_0=i)$ kan avhenge av $i$. Markovegenskapen gjelder når nåværende *tilstand* er kjent nøyaktig.
:::

::: eksamen
Å tegne tilstandsdiagrammet og regne ut to- eller trestegssannsynligheter er fast åpning: eksamen 2015 (1a, 1d), 2024 (1a), prøveeksamen 2026 (oppgave 1) og obligen 2026 (oppgave 1 og 3).
:::

::: sum
- Bane: $\lambda_{i_0}p_{i_0i_1}\cdots p_{i_{n-1}i_n}$
- $P^{(n)}=P^n$, og $X_n\sim\lambda P^n$ (radvektor fra venstre)
- To tilstander: $p^{(n)}_{11}=\frac{\beta}{\alpha+\beta}+\frac{\alpha}{\alpha+\beta}(1-\alpha-\beta)^n$
:::
` });

KAP.push({ id: 'treffetider', tittel: 'Klasser, treffetider og absorpsjon', kort: 'Førstestegsanalyse og spillerens ruin', spor: ['ross', 'durrett', 'norris'], ref: 'Ross 4.3, 4.5.1, 4.6 · Durrett 1.3, 1.9–1.10 · Norris 1.2–1.3',
tekst: String.raw`
::: intu
Før du regner, bør du se på kartet: Hvilke tilstander kan nå hverandre? Finnes det feller du aldri kommer ut av? Når kartet er klart, blir spørsmål som «når du målet før du går konkurs?» og «hvor lang tid tar det?» til små ligningssystemer.
:::

## Kommuniserende klasser

::: def | Klasser og lukkethet
$i$ **leder til** $j$ ($i\to j$) hvis $p^{(n)}_{ij}>0$ for en $n\ge0$. $i$ og $j$ **kommuniserer** ($i\leftrightarrow j$) hvis $i\to j$ og $j\to i$. Dette er en ekvivalensrelasjon og deler $I$ i **kommuniserende klasser**.

En klasse $C$ er **lukket** hvis $i\in C$ og $i\to j$ medfører $j\in C$. En tilstand $i$ er **absorberende** hvis $\{i\}$ er lukket, altså $p_{ii}=1$. Kjeden er **irredusibel** hvis hele $I$ er én klasse.
:::

::: def | Periode
**Perioden** til $i$ er $d(i)=\gcd\{n\ge1:p^{(n)}_{ii}>0\}$. Tilstanden er **aperiodisk** hvis $d(i)=1$.
:::

::: teo | Periode er en klasseegenskap
Hvis $i\leftrightarrow j$, er $d(i)=d(j)$.
:::

::: bev | Utledning
Velg $r,s$ med $p^{(r)}_{ij}>0$ og $p^{(s)}_{ji}>0$. Da er $p^{(r+s)}_{ii}>0$, så $d(i)$ deler $r+s$. Hvis $p^{(n)}_{jj}>0$, er $p^{(r+n+s)}_{ii}\ge p^{(r)}_{ij}p^{(n)}_{jj}p^{(s)}_{ji}>0$, så $d(i)$ deler $r+n+s$ og dermed også $n$. Altså deler $d(i)$ alle returtider for $j$, så $d(i)\le d(j)$. Bytt roller.
:::

::: merk | Rask kontroll
Har en irredusibel kjede minst én sløyfe ($p_{ii}>0$), er den aperiodisk. Finnes det ingen sløyfe, let etter to returveier med lengder uten felles faktor, for eksempel 2 og 3.
:::

## Treffsannsynligheter

::: def | Treffetid
For $A\subseteq I$ er **treffetiden** $H^A=\inf\{n\ge0:X_n\in A\}$, med $\inf\emptyset=\infty$. Sett
$$h^A_i=\mathbb P_i(H^A<\infty),\qquad k^A_i=\mathbb E_i[H^A].$$
Når $A$ er en lukket klasse, kalles $h_i^A$ **absorpsjonssannsynligheten**.
:::

::: teo | Ligninger for treffsannsynligheter
Vektoren $(h_i^A)$ er den **minste ikke-negative løsningen** av
$$h_i=1\ \ (i\in A),\qquad h_i=\sum_{j}p_{ij}h_j\ \ (i\notin A).$$
:::

::: bev | Utledning
**Løsning (førstestegsanalyse).** For $i\in A$ er $H^A=0$, så $h_i=1$. For $i\notin A$ er $H^A\ge1$. Betinget på $X_1=j$ starter kjeden på nytt fra $j$, så
$$h_i^A=\sum_j\mathbb P_i(X_1=j)\,\mathbb P_i(H^A<\infty\mid X_1=j)=\sum_jp_{ij}h_j^A.$$

**Minst.** La $x\ge0$ være en annen løsning. For $i\notin A$ er
$$x_i=\sum_{j\in A}p_{ij}+\sum_{j\notin A}p_{ij}x_j.$$
Sett inn ligningen for $x_j$ om igjen, $n$ ganger. Da får vi
$$x_i=\mathbb P_i(X_1\in A)+\mathbb P_i(X_1\notin A,X_2\in A)+\dots+\mathbb P_i(X_1,\dots,X_{n-1}\notin A,X_n\in A)+(\text{restledd}\ge0).$$
Summen er $\mathbb P_i(H^A\le n)$. Altså er $x_i\ge\mathbb P_i(H^A\le n)$ for alle $n$, og grensen $n\to\infty$ gir $x_i\ge h_i^A$.
:::

::: teo | Ligninger for forventet treffetid
Vektoren $(k_i^A)$ er den minste ikke-negative løsningen av
$$k_i=0\ \ (i\in A),\qquad k_i=1+\sum_{j\notin A}p_{ij}k_j\ \ (i\notin A).$$
:::

Ettallet er steget du nettopp brukte. Resten er forventet gjenværende tid. For endelige kjeder der $A$ nås med sikkerhet, er løsningen entydig, og du kan regne uten å tenke på minimalitet.

::: eks | Fullt regnestykke
Kjeden på $\{1,2,3,4\}$ har absorberende tilstander 1 og 4. Fra 2 går den til 1 eller 3 med sannsynlighet $\tfrac12$ hver, og fra 3 til 2 eller 4 med sannsynlighet $\tfrac12$ hver.

**Treffer den 4?** $h_1=0$, $h_4=1$, $h_2=\tfrac12h_1+\tfrac12h_3$ og $h_3=\tfrac12h_2+\tfrac12h_4$. Setter vi inn $h_3=\tfrac12h_2+\tfrac12$, blir $h_2=\tfrac14h_2+\tfrac14$, så $h_2=\tfrac13$ og $h_3=\tfrac23$.

Merk: $h_1=0$ er *ikke* gitt av ligningen $h_1=h_1$. Den kommer av at vi velger den minste løsningen.

**Hvor lenge til absorpsjon?** $k_1=k_4=0$, $k_2=1+\tfrac12k_3$ og $k_3=1+\tfrac12k_2$. Symmetri gir $k_2=k_3=2$.
:::

## Spillerens ruin

::: teo | Spillerens ruin
Du starter med $i$ kroner og vinner eller taper én krone per runde med sannsynlighet $p$ og $q=1-p$. Spillet stopper i 0 eller $N$. Med $r=q/p$ er
$$\mathbb P_i(\text{nå }N\text{ før }0)=\begin{cases}\dfrac{1-r^i}{1-r^N},&p\ne\frac12\\[2mm]\dfrac iN,&p=\frac12\end{cases}\qquad
\mathbb E_i[\text{varighet}]=\begin{cases}\dfrac{i}{q-p}-\dfrac{N}{q-p}\cdot\dfrac{1-r^i}{1-r^N},&p\neq\frac12\\[2mm]i(N-i),&p=\frac12\end{cases}$$
:::

::: bev | Utledning
La $u_i$ være sannsynligheten for å nå $N$ først. Førstestegsanalyse gir $u_i=pu_{i+1}+qu_{i-1}$ med $u_0=0$, $u_N=1$.

**Trikset:** skriv venstresiden som $(p+q)u_i$ og flytt om: $p(u_{i+1}-u_i)=q(u_i-u_{i-1})$. Differansene $d_i=u_{i+1}-u_i$ oppfyller altså $d_i=r\,d_{i-1}$, så $d_i=r^id_0$.

Summer: $u_i=\sum_{k=0}^{i-1}d_k=d_0\frac{1-r^i}{1-r}$ når $r\ne1$, og $u_i=id_0$ når $r=1$. Kravet $u_N=1$ bestemmer $d_0$.

**Varigheten** oppfyller $k_i=1+pk_{i+1}+qk_{i-1}$. For $p=\tfrac12$ gir innsetting av $k_i=i(N-i)$: $\tfrac12[(i+1)(N-i-1)+(i-1)(N-i+1)]=i(N-i)-1$. ✓ For $p\neq\frac12$ er $i/(q-p)$ en partikulærløsning, og $a+br^i$ løser den homogene ligningen. Randkravene gir formelen.
:::

[[lab:ruin]]

::: merk | Mot et uendelig rikt kasino
La $N\to\infty$. Når $p\le\tfrac12$, går sannsynligheten for å unngå ruin mot 0. Et *rettferdig* spill ruinerer deg altså også før eller siden. Når $p>\tfrac12$, er ruinsannsynligheten $(q/p)^i$.
:::

## Forventet antall besøk i transiente tilstander

::: teo | Fundamentalmatrisen
La $T$ være de transiente tilstandene i en endelig kjede og $P_T$ delmatrisen av $P$ på $T$. Med $s_{ij}=\mathbb E_i[\text{antall besøk i }j\text{, medregnet start}]$ er $S=(s_{ij})=(I-P_T)^{-1}$. Sannsynligheten for noen gang å besøke $j$ fra $i\ne j$ er $f_{ij}=s_{ij}/s_{jj}$.
:::

::: bev | Utledning
Første steg gir $s_{ij}=\delta_{ij}+\sum_{k\in T}p_{ik}s_{kj}$, altså $S=I+P_TS$ og $(I-P_T)S=I$. For den siste: fra $i\ne j$ må kjeden først *nå* $j$ (sannsynlighet $f_{ij}$) og har deretter $s_{jj}$ forventede besøk, så $s_{ij}=f_{ij}s_{jj}$.
:::

Forventet tid til absorpsjon fra $i$ er radsummen $\sum_js_{ij}$: hvert tidssteg før absorpsjon tilbringes i en eller annen transient tilstand.

::: feil
**Glemt ettall.** I $k_i=1+\sum p_{ij}k_j$ må ettallet være med, for steget koster tid. I ligningen for $h_i$ skal det *ikke* være noe ettall.

**Klasse ≠ lukket.** Tilstander kan kommunisere uten at klassen er lukket. Sjekk om noen pil går ut.

**Uendelig forventning overses.** Hvis $\mathbb P_i(H^A=\infty)>0$, er $k_i^A=\infty$. Løs $h$ først om du er i tvil.

**Bare ettstegsveier i perioden.** Perioden er sfd av *alle* mulige returlengder, ikke den korteste.
:::

::: eksamen
Førstestegsanalyse er den hyppigste enkeltmetoden i settene denne siden bygger på: 2013 (1d–e), 2015 (1f–g), konte 2023 (1d), 2024 (1e–f), prøveeksamen 2026 (oppgave 2 og 3) og obligen 2026 (oppgave 2, 4 og 5).
:::

::: sum
- $h_i=\sum_jp_{ij}h_j$ utenfor $A$, $h_i=1$ i $A$, minste løsning
- $k_i=1+\sum_{j\notin A}p_{ij}k_j$ utenfor $A$, $k_i=0$ i $A$
- Ruin: $\frac{1-(q/p)^i}{1-(q/p)^N}$, rettferdig $\frac iN$ og varighet $i(N-i)$
- Besøk: $S=(I-P_T)^{-1}$, $f_{ij}=s_{ij}/s_{jj}$
:::
` });

KAP.push({ id: 'rekurrens', tittel: 'Rekurrens og transiens', kort: 'Sterk Markovegenskap, dikotomi og tilfeldig gange', spor: ['ross', 'durrett', 'norris'], ref: 'Ross 4.3 · Durrett 1.3, 1.11 · Norris 1.4–1.6',
tekst: String.raw`
::: intu
Kommer du tilbake? Går kjeden ut fra $i$, er det to muligheter: enten er retur sikker, og da kommer den tilbake igjen og igjen for alltid. Eller så er det en liten sjanse for aldri å komme tilbake, og før eller siden slår den sjansen til. Det finnes ingen mellomting.
:::

## Sterk Markovegenskap

::: def | Stoppetid
En stokastisk variabel $T\in\{0,1,2,\dots\}\cup\{\infty\}$ er en **stoppetid** hvis hendelsen $\{T=n\}$ avgjøres av $X_0,\dots,X_n$ alene, for hver $n$.
:::

Treffetiden $H^A$ er en stoppetid: Du merker at du er fremme. «Siste besøk i $A$» er *ikke* en stoppetid, for da må du kjenne fremtiden.

::: teo | Sterk Markovegenskap
La $(X_n)$ være Markov$(\lambda,P)$ og $T$ en stoppetid. Betinget på $T<\infty$ og $X_T=i$ er $(X_{T+n})_{n\ge0}$ Markov$(\delta_i,P)$ og uavhengig av $X_0,\dots,X_T$.
:::

::: bev | Utledning
La $B$ være en hendelse bestemt av $X_0,\dots,X_T$. Da er $B\cap\{T=m\}$ bestemt av $X_0,\dots,X_m$. Den vanlige Markovegenskapen ved den *faste* tiden $m$ gir
$$\mathbb P(\{X_T=j_0,\dots,X_{T+n}=j_n\}\cap B\cap\{T=m\}\cap\{X_T=i\})=\mathbb P_i(X_0=j_0,\dots,X_n=j_n)\,\mathbb P(B\cap\{T=m\}\cap\{X_T=i\}).$$
Summer over $m=0,1,2,\dots$ og del på $\mathbb P(T<\infty,X_T=i)$.
:::

## Dikotomien

::: def | Rekurrent og transient
$i$ er **rekurrent** hvis $\mathbb P_i(X_n=i\text{ for uendelig mange }n)=1$ og **transient** hvis denne sannsynligheten er 0. La $T_i=\inf\{n\ge1:X_n=i\}$ være **returtiden**, $f_i=\mathbb P_i(T_i<\infty)$ og $m_i=\mathbb E_i[T_i]$. En rekurrent tilstand er **positivt rekurrent** hvis $m_i<\infty$ og **nullrekurrent** hvis $m_i=\infty$.
:::

::: teo | Dikotomiteoremet
1. Hvis $f_i=1$, er $i$ rekurrent og $\sum_{n\ge0} p^{(n)}_{ii}=\infty$.
2. Hvis $f_i<1$, er $i$ transient og $\sum_{n\ge0} p^{(n)}_{ii}=\dfrac1{1-f_i}<\infty$.
:::

::: bev | Utledning
La $V_i=\sum_{n\ge0}\mathbf 1_{\{X_n=i\}}$ være antall besøk, medregnet starten. Etter hvert besøk starter kjeden på nytt (sterk Markov), og kommer tilbake med sannsynlighet $f_i$, uavhengig av fortiden. Derfor er $\mathbb P_i(V_i>r)=f_i^{\,r}$.

Hvis $f_i=1$, er $\mathbb P_i(V_i>r)=1$ for alle $r$, så $V_i=\infty$ med sannsynlighet 1. Hvis $f_i<1$, er $V_i$ geometrisk og endelig, med $\mathbb E_i[V_i]=\sum_{r\ge0}f_i^{\,r}=\frac1{1-f_i}$.

Samtidig er $\mathbb E_i[V_i]=\sum_n\mathbb E_i[\mathbf 1_{\{X_n=i\}}]=\sum_np^{(n)}_{ii}$. Det knytter summen til $f_i$.
:::

::: teo | Klasseregler
1. Rekurrens og transiens er klasseegenskaper.
2. Enhver rekurrent klasse er lukket.
3. Enhver **endelig** lukket klasse er rekurrent, og da positivt rekurrent.
4. I en irredusibel rekurrent kjede er $\mathbb P(T_j<\infty)=1$ for alle $j$ og alle startfordelinger.
:::

::: bev | Utledning av 1–3
**1.** La $i\leftrightarrow j$ med $p^{(r)}_{ij},p^{(s)}_{ji}>0$. Da er $p^{(r+n+s)}_{ii}\ge p^{(r)}_{ij}p^{(n)}_{jj}p^{(s)}_{ji}$. Summerer vi over $n$, ser vi at $\sum_n p_{ii}^{(n)}<\infty$ medfører $\sum_np^{(n)}_{jj}<\infty$.

**2.** Hvis $C$ ikke er lukket, finnes $i\in C$, $j\notin C$ og $m$ med $p^{(m)}_{ij}>0$, og fra $j$ er det umulig å komme tilbake til $i$. Da er $\mathbb P_i(\text{uendelig mange besøk i }i)<1$, så $i$ er ikke rekurrent.

**3.** Start i en endelig lukket $C$. Kjeden gjør uendelig mange steg på endelig mange tilstander, så minst én tilstand besøkes uendelig ofte med positiv sannsynlighet. Etter dikotomien er den rekurrent, og 1 gir resten.
:::

::: merk | Oppskrift for endelige kjeder
Tegn diagrammet. Finn klassene. **Lukket = rekurrent, ikke lukket = transient.** Ferdig. For uendelige tilstandsrom må du regne.
:::

## Tilfeldig gange på heltallene

::: teo | Enkel tilfeldig gange på $\mathbb Z$
Kjeden går opp med sannsynlighet $p$ og ned med $q=1-p$. Den er rekurrent hvis og bare hvis $p=\tfrac12$. Da er den nullrekurrent.
:::

::: bev | Utledning
Retur krever et partall steg med like mange opp og ned: $p^{(2n)}_{00}=\binom{2n}np^nq^n$. **Stirlings formel** $n!\sim\sqrt{2\pi n}\,(n/e)^n$ gir
$$\binom{2n}n\sim\frac{4^n}{\sqrt{\pi n}},\qquad\text{så}\qquad p^{(2n)}_{00}\sim\frac{(4pq)^n}{\sqrt{\pi n}}.$$
**$p=\frac12$:** $4pq=1$ og $\sum\frac1{\sqrt{\pi n}}=\infty$. Rekurrent.

**$p\ne\frac12$:** $4pq<1$ og rekken konvergerer som en geometrisk rekke. Transient.

**Nullrekurrent for $p=\tfrac12$:** Hvis $m_0<\infty$, ville det finnes en invariant fordeling (neste kapittel). Men et konstant mål er invariant for gangen, og for en irredusibel rekurrent kjede er invariante mål entydige opp til en konstant faktor. En konstant på $\mathbb Z$ kan ikke summere til 1. Altså er $m_0=\infty$.
:::

I $\mathbb Z^2$ er den symmetriske gangen også rekurrent ($p^{(2n)}_{00}\sim\frac1{\pi n}$), mens den i $\mathbb Z^3$ er transient ($p^{(2n)}_{00}\sim c\,n^{-3/2}$). Dette er **Pólyas teorem**.

[[lab:pip]]

[[sjekk: En kjede på $\{0,1,2,\dots\}$ er irredusibel. Kan vi si at den er rekurrent? | Nei. Regelen «lukket ⇒ rekurrent» krever endelig klasse. En tilfeldig gange med drift mot høyre er irredusibel og transient.]]

::: feil
**Lukket ⇒ rekurrent uten endelighet.** Gangen på $\mathbb Z$ med $p\neq\frac12$ er irredusibel, dermed lukket, men transient.

**$p_{ii}^{(n)}\to0$ betyr ikke transient.** For $p=\tfrac12$ går $p^{(2n)}_{00}\to0$, men så langsomt at summen divergerer.

**Sikker retur ≠ rask retur.** Nullrekurrens: retur er sikker, men forventet ventetid er uendelig.
:::

::: eksamen
Klassifisering med begrunnelse kommer nesten hvert år: 2013 (1a), 2015 (1b–c), konte 2023 (1b), 2024 (1b), prøveeksamen 2026 (oppgave 1). Skriv *hvorfor*: «klassen er endelig og lukket, derfor rekurrent».
:::

::: sum
- Rekurrent ⇔ $f_i=1$ ⇔ $\sum_np^{(n)}_{ii}=\infty$
- Transient: $\mathbb E_i[V_i]=1/(1-f_i)$
- Endelig klasse: rekurrent ⇔ lukket
- $\mathbb Z$: rekurrent ⇔ $p=\frac12$ (og da nullrekurrent)
:::
` });
