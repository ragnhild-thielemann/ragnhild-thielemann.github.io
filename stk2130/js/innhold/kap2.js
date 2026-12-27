/* Teorikapitler 5-9. */
KAP.push({ id: 'stasjonaer', tittel: 'Invariante fordelinger', kort: 'πP = π, eksistens, entydighet og returtid', spor: ['ross', 'durrett', 'norris'], ref: 'Ross 4.4 · Durrett 1.4, 1.7 · Norris 1.7',
tekst: String.raw`
::: intu
Slipp tusen maur ned på tuene og la alle hoppe samtidig. Hver maur flytter seg hele tiden, men *antallet* på hver tue kan være stabilt: like mange kommer inn som går ut. En slik fordeling av maur er invariant. Den svarer på «hvor stor del av tiden er kjeden i $i$?»
:::

## Definisjon og regneoppskrift

::: def | Invariant (stasjonær) fordeling
En fordeling $\pi$ på $I$ er **invariant** (stasjonær, likevektsfordeling) for $P$ hvis $\pi P=\pi$, altså
$$\pi_j=\sum_{i}\pi_ip_{ij}\quad\text{for alle }j,\qquad \sum_j\pi_j=1,\ \pi_j\ge0.$$
Mer generelt er et **invariant mål** en vektor $\nu\ge0$ med $\nu P=\nu$, uten krav om sum 1.
:::

Hvis $X_0\sim\pi$, er $X_1\sim\pi P=\pi$, og ved induksjon $X_n\sim\pi$ for alle $n$.

::: merk | Slik regner du
1. Skriv én ligning per **kolonne** i $P$.
2. Stryk én av dem (den er alltid overflødig).
3. Uttrykk alt ved én komponent.
4. Normer til sum 1.
5. Sett inn i ligningen du strøk som kontroll.
:::

::: eks | Fullt regnestykke
$$P=\begin{pmatrix}0&\frac12&\frac12\\[1mm]\frac14&\frac12&\frac14\\[1mm]1&0&0\end{pmatrix}$$
**Kolonne 2:** $\pi_2=\tfrac12\pi_1+\tfrac12\pi_2\Rightarrow\pi_2=\pi_1$.

**Kolonne 3:** $\pi_3=\tfrac12\pi_1+\tfrac14\pi_2=\tfrac34\pi_1$.

**Normering:** $\pi_1(1+1+\tfrac34)=1\Rightarrow\pi_1=\tfrac4{11}$. Altså $\pi=\left(\tfrac4{11},\tfrac4{11},\tfrac3{11}\right)$.

**Kontroll i kolonne 1:** $\tfrac14\pi_2+\pi_3=\tfrac1{11}+\tfrac3{11}=\tfrac4{11}=\pi_1$ ✓
:::

## Hvorfor finnes den, og når?

::: teo | Eksistens, entydighet og returtid
For en irredusibel kjede er følgende ekvivalent:

1. Alle tilstander er positivt rekurrente.
2. Én tilstand er positivt rekurrent.
3. Kjeden har en invariant fordeling $\pi$.

Når de gjelder, er $\pi$ entydig, og $\pi_i=\dfrac1{m_i}$ der $m_i=\mathbb E_i[T_i]$ er forventet returtid.
:::

Særlig har **enhver irredusibel kjede på et endelig tilstandsrom nøyaktig én invariant fordeling**.

::: bev | Idéen: tell besøk i en ekskursjon
Fest en rekurrent tilstand $k$ og se på én runde fra $k$ tilbake til $k$. La
$$\gamma_i^k=\mathbb E_k\left[\sum_{n=0}^{T_k-1}\mathbf 1_{\{X_n=i\}}\right]$$
være forventet antall besøk i $i$ under runden. Da er $\gamma^k_k=1$ og $\sum_i\gamma_i^k=\mathbb E_k[T_k]=m_k$.

**Påstand:** $\gamma^kP=\gamma^k$. Siden $X_0=X_{T_k}=k$, kan vi like gjerne telle over $n=1,\dots,T_k$:
$$\gamma_j^k=\mathbb E_k\sum_{n=1}^{T_k}\mathbf 1_{\{X_n=j\}}=\sum_{n\ge1}\mathbb P_k(X_n=j,\,T_k\ge n)=\sum_i\sum_{n\ge1}\mathbb P_k(X_{n-1}=i,\,X_n=j,\,T_k\ge n).$$
Hendelsen $\{T_k\ge n\}$ er bestemt av $X_0,\dots,X_{n-1}$, så Markovegenskapen gir
$$=\sum_ip_{ij}\sum_{n\ge1}\mathbb P_k(X_{n-1}=i,\,T_k\ge n)=\sum_ip_{ij}\,\mathbb E_k\sum_{m=0}^{T_k-1}\mathbf 1_{\{X_m=i\}}=\sum_i\gamma_i^kp_{ij}.$$

**Normering:** Hvis $m_k<\infty$, er $\pi_i=\gamma_i^k/m_k$ en invariant fordeling med $\pi_k=1/m_k$. For irredusible rekurrente kjeder er invariante mål entydige opp til en konstant, så samme $\pi$ kommer ut uansett hvilken $k$ vi valgte.
:::

::: eks | Returtid uten førstestegsanalyse
I eksempelet over er forventet returtid til tilstand 3 lik $m_3=1/\pi_3=\tfrac{11}3$. Kontroll med første steg: fra 3 går vi alltid til 1. Med $k_1=1+\tfrac12k_2$ og $k_2=1+\tfrac14k_1+\tfrac12k_2$ får vi $k_1=\tfrac83$, så $m_3=1+\tfrac83=\tfrac{11}3$ ✓
:::

## Når kjeden ikke er irredusibel

Hver lukket positivt rekurrent klasse $C$ har sin egen invariante fordeling $\pi^C$. Transiente tilstander får alltid $\pi_i=0$. Med flere lukkede klasser er alle blandinger $\sum_Cw_C\pi^C$ invariante, og $\pi$ er ikke entydig.

::: teo | Dobbeltstokastiske matriser
Hvis også *kolonnene* i $P$ summerer til 1 og $|I|=N$, er $\pi=(1/N,\dots,1/N)$ invariant.
:::

::: bev | Utledning
$\sum_i\frac1Np_{ij}=\frac1N\sum_ip_{ij}=\frac1N$.
:::

::: feil
**$P\pi=\pi$ i stedet for $\pi P=\pi$.** $P\mathbf 1=\mathbf 1$ gjelder for *alle* stokastiske matriser og sier ingenting. Bruk kolonnene.

**Glemt normering.** Ligningssystemet $\pi P=\pi$ har uendelig mange løsninger til du krever sum 1.

**«Invariant fordeling finnes, altså konvergerer kjeden dit.»** Feil: se perioden i [neste kapittel](#konvergens).
:::

::: eksamen
Å regne ut stasjonær fordeling er blant de sikreste poengene: 2013 (1b–c), 2015 (1e), konte 2023 (1c), 2024 (1c). På prøveeksamen 2026 (oppgave 4) var den mellomregningen i et optimeringsproblem.
:::

::: sum
- $\pi P=\pi$, $\sum\pi_i=1$: én ligning per kolonne
- Irredusibel: $\pi$ finnes ⇔ positivt rekurrent, og $\pi_i=1/m_i$
- Forventet antall besøk i $i$ mellom to besøk i $k$: $\gamma_i^k=\pi_i/\pi_k$
- Transiente tilstander har $\pi_i=0$
:::
` });

KAP.push({ id: 'konvergens', tittel: 'Konvergens og ergodeteoremet', kort: 'Kobling, periodisitet og tidsgjennomsnitt', spor: ['ross', 'durrett', 'norris'], ref: 'Ross 4.4 · Durrett 1.6–1.8 · Norris 1.8, 1.10',
tekst: String.raw`
::: intu
Rører du lenge nok i kaffen, spiller det ingen rolle hvor du helte melken. På samme måte glemmer en Markovkjede starten sin. Men det er *to* forskjellige utsagn her: at **sannsynligheten** for å være i $j$ akkurat nå stabiliserer seg, og at **andelen av tiden** i $j$ stabiliserer seg. Det første kan svikte selv om det andre holder.
:::

## Konvergens mot likevekt

::: teo | Konvergensteoremet
La $P$ være **irredusibel** og **aperiodisk** med invariant fordeling $\pi$. Da gjelder for enhver startfordeling $\lambda$:
$$\mathbb P(X_n=j)\to\pi_j\quad\text{når }n\to\infty,\text{ for alle }j.$$
Særlig er $p^{(n)}_{ij}\to\pi_j$ for alle $i,j$: alle radene i $P^n$ blir like $\pi$.
:::

::: bev | Bevis ved kobling
Kjør to uavhengige kjeder: $X$ fra $\lambda$ og $Y$ fra $\pi$. La $T=\inf\{n\ge1:X_n=Y_n=b\}$ for en fast tilstand $b$.

**Steg 1: De møtes.** Paret $W_n=(X_n,Y_n)$ er en Markovkjede på $I\times I$ med overganger $p_{ij}p_{kl}$. Aperiodisitet gir $p^{(n)}_{ij}>0$ for alle store $n$, så $W$ er irredusibel. Den har invariant fordeling $\pi_i\pi_k$ og er derfor positivt rekurrent. Altså er $\mathbb P(T<\infty)=1$.

**Steg 2: Bytt spor.** La $Z_n=X_n$ for $n<T$ og $Z_n=Y_n$ for $n\ge T$. Etter sterk Markov har $Z$ samme fordeling som $X$.

**Steg 3: Sammenlign.**
$$|\mathbb P(X_n=j)-\pi_j|=|\mathbb P(Z_n=j)-\mathbb P(Y_n=j)|\le\mathbb P(n<T)\to0.$$
Aperiodisitet ble brukt bare i steg 1. Uten den kan kjedene for alltid gå i utakt og aldri møtes.
:::

[[lab:konvergens]]

::: eks | Når perioden ødelegger
$P=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ har $\pi=(\frac12,\frac12)$, men $p^{(n)}_{11}$ er $1,0,1,0,\dots$ og konvergerer ikke. Likevel er andelen tid i tilstand 1 nøyaktig en halv i det lange løp.
:::

::: merk | «Lat» versjon
Bytt ut $P$ med $\frac12(I+P)$: kast mynt om du skal flytte deg. Da er kjeden aperiodisk og har samme $\pi$. Trikset brukes ofte i MCMC.
:::

## Hva skjer når kjeden har transiente tilstander?

Hvis $C$ er en lukket, aperiodisk og positivt rekurrent klasse, er $\lim_np^{(n)}_{ij}=h_i^C\,\pi^C_j$ for $j\in C$: sannsynligheten for å havne i $C$ ganger likevekten der. For transiente $j$ er grensen 0.

## Ergodeteoremet

::: teo | Ergodeteoremet
La $P$ være irredusibel og $V_i(n)=\sum_{k=0}^{n-1}\mathbf 1_{\{X_k=i\}}$. Da er
$$\mathbb P\left(\frac{V_i(n)}n\to\frac1{m_i}\right)=1.$$
Hvis kjeden er positivt rekurrent med invariant fordeling $\pi$ og $f:I\to\mathbb R$ er begrenset, er
$$\mathbb P\left(\frac1n\sum_{k=0}^{n-1}f(X_k)\to\sum_i\pi_if(i)\right)=1.$$
**Aperiodisitet kreves ikke.**
:::

::: bev | Utledning av første del
Er kjeden transient, er $V_i(n)$ begrenset og $1/m_i=0$. Anta rekurrens. Etter første besøk i $i$ er lengdene $S_1,S_2,\dots$ mellom besøkene uavhengige og likt fordelte med forventning $m_i$ (sterk Markov). Store talls lov gir $\frac{S_1+\dots+S_r}r\to m_i$. Ved tid $n$ har vi hatt $V_i(n)$ besøk, og
$$\frac{S_1+\dots+S_{V_i(n)-1}}{V_i(n)}\le\frac n{V_i(n)}\le\frac{S_1+\dots+S_{V_i(n)}}{V_i(n)}$$
(når kjeden starter i $i$). Begge sider går mot $m_i$, så $V_i(n)/n\to1/m_i$.
:::

::: eks | Langtidskostnad
En maskin har tilstandene 1 (bra), 2 (slitt), 3 (reparasjon), med $P$ fra [forrige kapittel](#stasjonaer) og $\pi=(\tfrac4{11},\tfrac4{11},\tfrac3{11})$. Dagsgevinsten er $f=(100,\,60,\,-80)$. Gjennomsnittlig gevinst per dag blir med sannsynlighet 1
$$\tfrac4{11}\cdot100+\tfrac4{11}\cdot60-\tfrac3{11}\cdot80=\tfrac{400}{11}\approx36{,}4.$$
:::

::: feil
**«Kjeden konvergerer.»** Det er *fordelingen* til $X_n$ som konvergerer. Selve kjeden hopper videre for alltid.

**Aperiodisitet brukt feil sted.** Den trengs for $\mathbb P(X_n=j)\to\pi_j$, ikke for tidsgjennomsnitt, og ikke for at $\pi$ skal finnes.

**Sirkelslutning.** Å finne $\pi$ er ikke nok til å vise konvergens. Nevn irredusibel **og** aperiodisk.
:::

::: eksamen
Typisk formulering: «Vil kjeden alltid konvergere mot den stasjonære fordelingen?» (2024, 1d) eller «Vis at langtidssannsynlighetene finnes uansett startfordeling» (konte 2023, 1c). Grensen for et tidsgjennomsnitt ble spurt om i 2013 (1c).
:::

::: sum
- Irredusibel + aperiodisk + $\pi$ finnes ⇒ $p^{(n)}_{ij}\to\pi_j$
- Irredusibel + positivt rekurrent ⇒ $\frac1n\sum f(X_k)\to\sum\pi_if(i)$
- Med absorpsjon: $p^{(n)}_{ij}\to h_i^C\pi_j^C$
:::
` });

KAP.push({ id: 'reversibilitet', tittel: 'Reversibilitet og MCMC', kort: 'Detaljert balanse og Metropolis–Hastings', spor: ['ross', 'durrett', 'norris'], ref: 'Ross 4.8–4.9 · Durrett 1.5 (MH unntatt i 2024) · Norris 1.9, 5.5',
tekst: String.raw`
::: intu
Film kjeden i likevekt og spill filmen baklengs. Kan du se forskjell? Hvis ikke, er kjeden reversibel. Da flyter det like mye trafikk fra $i$ til $j$ som fra $j$ til $i$, for *hvert par*. Det er et mye sterkere krav enn at totaltrafikken går opp, og derfor mye lettere å regne med.
:::

## Tidsreversering

::: teo | Den reverserte kjeden
La $P$ være irredusibel med invariant fordeling $\pi$, og la $(X_n)_{0\le n\le N}$ være Markov$(\pi,P)$. Da er $Y_n=X_{N-n}$ Markov$(\pi,\hat P)$ der $\hat p_{ji}=\dfrac{\pi_ip_{ij}}{\pi_j}$.
:::

::: bev | Utledning
$\hat P$ er stokastisk fordi $\sum_i\hat p_{ji}=\frac1{\pi_j}\sum_i\pi_ip_{ij}=1$. Baneformelen gir
$$\mathbb P(Y_0=i_0,\dots,Y_N=i_N)=\pi_{i_N}p_{i_Ni_{N-1}}\cdots p_{i_1i_0}.$$
Bruk $\pi_{i_N}p_{i_Ni_{N-1}}=\pi_{i_{N-1}}\hat p_{i_{N-1}i_N}$ og flytt $\pi$ ett hakk om gangen. Resultatet er $\pi_{i_0}\hat p_{i_0i_1}\cdots\hat p_{i_{N-1}i_N}$.
:::

::: def | Detaljert balanse
$\pi$ og $P$ er i **detaljert balanse** hvis $\pi_ip_{ij}=\pi_jp_{ji}$ for alle $i,j$. En kjede startet i en slik $\pi$ er **reversibel**: $\hat P=P$.
:::

::: teo | Detaljert balanse ⇒ invariant
Hvis en fordeling $\pi$ og $P$ er i detaljert balanse, er $\pi$ invariant for $P$.
:::

::: bev | Utledning
$(\pi P)_j=\sum_i\pi_ip_{ij}=\sum_i\pi_jp_{ji}=\pi_j\sum_ip_{ji}=\pi_j$.
:::

::: merk | Metode
Prøv alltid detaljert balanse *først* når kjeden bare går mellom naboer (fødsels-/dødstype) eller grafen er et tre. Du får én enkel ligning per kant. Finner du en løsning som kan normeres, er du ferdig. Finner du ingen, må du løse $\pi P=\pi$.
:::

::: eks | Tilfeldig gange på en graf
Fra node $i$ velges en av de $d_i$ kantene med lik sannsynlighet: $p_{ij}=1/d_i$ når $i\sim j$. Prøv $\pi_i=c\,d_i$. Da er $\pi_ip_{ij}=c=\pi_jp_{ji}$ ✓. Med $m$ kanter er $\sum d_i=2m$, så $\pi_i=\dfrac{d_i}{2m}$.

**Springer på sjakkbrett:** Springergrafen har $\sum d_i=336$, og et hjørne har $d=2$. Forventet antall trekk før springeren er tilbake i hjørnet er $1/\pi_i=336/2=168$.
:::

::: teo | Kolmogorovs sykluskriterium
En irredusibel positivt rekurrent kjede er reversibel hvis og bare hvis produktet av overgangssannsynligheter rundt enhver sykel er det samme i begge retninger: $p_{i_1i_2}p_{i_2i_3}\cdots p_{i_ni_1}=p_{i_1i_n}p_{i_ni_{n-1}}\cdots p_{i_2i_1}$.
:::

## Markov chain Monte Carlo

Vi snur problemet. Tidligere: gitt $P$, finn $\pi$. Nå: gitt $\pi$, **konstruer** en $P$ som har $\pi$ som likevekt. Da kan vi trekke fra kompliserte fordelinger ved å simulere en kjede, og bare *forhold* $\pi_j/\pi_i$ trengs. Normeringskonstanten slipper vi å kjenne.

::: def | Metropolis–Hastings
La $Q=(q_{ij})$ være en irredusibel forslagsmatrise på $I$ og $\pi_i>0$ for alle $i$. Fra $X_n=i$:

1. Trekk et forslag $j$ med sannsynlighet $q_{ij}$.
2. Aksepter ($X_{n+1}=j$) med sannsynlighet $\alpha_{ij}=\min\left(1,\dfrac{\pi_jq_{ji}}{\pi_iq_{ij}}\right)$.
3. Ellers bli stående: $X_{n+1}=i$.
:::

::: teo | MH treffer riktig fordeling
Kjeden er i detaljert balanse med $\pi$.
:::

::: bev | Utledning
For $i\neq j$ med $q_{ij}>0$ er $p_{ij}=q_{ij}\alpha_{ij}$, og
$$\pi_ip_{ij}=\pi_iq_{ij}\min\left(1,\frac{\pi_jq_{ji}}{\pi_iq_{ij}}\right)=\min(\pi_iq_{ij},\,\pi_jq_{ji}).$$
Uttrykket er symmetrisk i $i$ og $j$, altså lik $\pi_jp_{ji}$. For $i=j$ er det ingenting å vise.
:::

::: eks | Lite MH-regnestykke
Mål: $\pi\propto(1,2,3)$ på $\{1,2,3\}$, med forslag uniformt blant de to andre ($q_{ij}=\tfrac12$). Aksept er $\min(1,\pi_j/\pi_i)$, så
$$P=\begin{pmatrix}0&\frac12&\frac12\\[1mm]\frac14&\frac14&\frac12\\[1mm]\frac16&\frac13&\frac12\end{pmatrix}.$$
Kontroll: $\pi_1p_{12}=\frac16\cdot\frac12=\frac1{12}$ og $\pi_2p_{21}=\frac13\cdot\frac14=\frac1{12}$ ✓
:::

[[lab:mcmc]]

::: feil
**«Ikke detaljert balanse ⇒ ingen invariant fordeling.»** Feil retning. En kjede som går i ring har invariant fordeling, men er ikke reversibel.

**Avviste forslag kastes.** I MH *telles* det gamle punktet på nytt når forslaget avvises. Lar du være, blir fordelingen feil.
:::

::: eksamen
MCMC var med i forelesningsplanen i 2026 (Norris 5.5), men Metropolis–Hastings var eksplisitt unntatt i 2024. Sjekk årets pensum. Detaljert balanse for fødsels- og dødsprosesser ble bevist på eksamen 2015 (2c).
:::

::: sum
- Detaljert balanse $\pi_ip_{ij}=\pi_jp_{ji}$ ⇒ $\pi P=\pi$
- Graf: $\pi_i=d_i/(2m)$
- MH: $\alpha_{ij}=\min\left(1,\frac{\pi_jq_{ji}}{\pi_iq_{ij}}\right)$
- Reversert kjede: $\hat p_{ji}=\pi_ip_{ij}/\pi_j$
:::
` });

KAP.push({ id: 'forgrening', tittel: 'Forgreningsprosesser', kort: 'Genererende funksjoner og utdøing', spor: ['ross', 'durrett', 'norris'], ref: 'Ross 4.7 · Durrett 1.11 · Norris 5.1',
tekst: String.raw`
::: intu
Overlever etternavnet? Hver person får et tilfeldig antall barn, uavhengig av alle andre. Dør slekten ut? Svaret er nesten aldri opplagt: selv når hver person i snitt får *mer* enn ett barn, kan slekten dø ut tidlig ved uflaks.
:::

## Modellen

::: def | Galton–Watson-prosess
La $N$ ha fordeling $p_k=\mathbb P(N=k)$, $k=0,1,\dots$, med forventning $\mu$ og genererende funksjon $G(s)=\mathbb E[s^N]$. Sett $X_0=1$ og
$$X_{n+1}=\sum_{k=1}^{X_n}N^{(n)}_k,$$
der alle $N^{(n)}_k$ er uavhengige kopier av $N$. Da er $(X_n)$ en Markovkjede på $\{0,1,2,\dots\}$ med 0 som absorberende tilstand.
:::

::: teo | Forventning og varians
$\mathbb E[X_n]=\mu^n$. Med $\sigma^2=\operatorname{Var}(N)<\infty$ er
$$\operatorname{Var}(X_n)=\begin{cases}\sigma^2\mu^{n-1}\dfrac{\mu^n-1}{\mu-1},&\mu\ne1\\n\sigma^2,&\mu=1.\end{cases}$$
:::

::: bev | Utledning
$X_{n+1}$ er en tilfeldig sum med $X_n$ ledd. Total forventning gir $\mathbb E[X_{n+1}]=\mu\mathbb E[X_n]$, og induksjon gir $\mu^n$.

Total varians gir rekursjonen $v_{n+1}=\sigma^2\mu^n+\mu^2v_n$ med $v_0=0$. Rulles den ut, får vi $v_n=\sigma^2\mu^{n-1}(1+\mu+\dots+\mu^{n-1})$, som er den geometriske summen i teoremet.
:::

## Utdøingssannsynligheten

::: teo | Utdøing
La $q_n=\mathbb P(X_n=0)$ og $q=\lim_nq_n=\mathbb P(\text{utdøing})$. Da er $q_{n+1}=G(q_n)$ med $q_0=0$, og $q$ er den **minste ikke-negative løsningen** av $s=G(s)$. Hvis $\mathbb P(N=1)<1$, gjelder
$$q=1\iff\mu\le1.$$
:::

::: bev | Utledning
**Ligningen.** Hvis stamfaren har $k$ barn, dør prosessen ut innen tid $n+1$ hvis og bare hvis alle $k$ uavhengige grener er døde innen $n$ generasjoner: $q_{n+1}=\sum_kp_kq_n^k=G(q_n)$. $q_n$ er voksende og begrenset, og $G$ er kontinuerlig, så $q=G(q)$.

**Minste.** La $s\ge0$ være en løsning. $q_0=0\le s$. Hvis $q_n\le s$, er $q_{n+1}=G(q_n)\le G(s)=s$, siden $G$ er voksende. Altså er $q\le s$.

**Terskelen.** $G$ er konveks på $[0,1]$ med $G(1)=1$ og $G'(1)=\mu$. Hvis $\mu\le1$ (og $N$ ikke er konstant lik 1), ligger grafen over diagonalen for $s<1$, så eneste løsning er 1. Hvis $\mu>1$, krysser grafen diagonalen én gang til venstre for 1.
:::

[[lab:forgrening]]

::: eks | Fullt regnestykke
Hver celle gir 0, 1 eller 2 nye celler med sannsynlighet $\tfrac14,\tfrac14,\tfrac12$. Da er $\mu=\tfrac14+1=\tfrac54>1$.

Løs $s=\tfrac14+\tfrac14s+\tfrac12s^2$, altså $2s^2-3s+1=0$, som er $(2s-1)(s-1)=0$. Minste rot: $q=\tfrac12$.

**Med tre celler i starten** må alle tre grenene dø ut, så sannsynligheten blir $q^3=\tfrac18$.

**Utdødd innen to generasjoner:** $q_1=G(0)=\tfrac14$ og $q_2=G(\tfrac14)=\tfrac14+\tfrac1{16}+\tfrac1{32}=\tfrac{11}{32}$.
:::

::: merk | Regnetriks
$s=1$ er *alltid* en rot av $G(s)=s$. For tredjegradsligninger deler du bort faktoren $(s-1)$ og løser resten.
:::

::: feil
**Største rot i stedet for minste.** $s=1$ løser alltid ligningen, men er bare svaret når $\mu\le1$.

**$\mu=1$.** Forventet størrelse er konstant lik 1, og likevel dør prosessen ut med sannsynlighet 1. Forventningen holdes oppe av svært få, svært store populasjoner.
:::

::: sum
- $\mathbb E[X_n]=\mu^n$
- $q_{n+1}=G(q_n)$, $q$ = minste løsning av $s=G(s)$
- $\mu\le1\Rightarrow q=1$, $\mu>1\Rightarrow q<1$
- Start med $k$ individer: $q^k$
:::
` });

KAP.push({ id: 'lagerstyring', tittel: 'Lagerstyring og styrte kjeder', kort: 'Optimering med ergodeteoremet', spor: ['norris'], ref: 'Norris 5.3 (forelest i 2026)',
tekst: String.raw`
::: intu
Butikken din selger ut lageret tilfeldig fra dag til dag. Fyller du opp for ofte, betaler du mye i frakt. Venter du for lenge, taper du salg. Hver *regel* for påfyll gir sin egen Markovkjede. Ergodeteoremet gir langtidskostnaden for hver regel, og så velger du den billigste.
:::

## Modellen

::: def | Lagerkjeden med terskel $m$
Lageret har kapasitet $c$. La $X_n$ være beholdningen ved slutten av periode $n$, og $D_1,D_2,\dots$ uavhengig, likt fordelt etterspørsel. Regel: er $X_n\le m$, fylles lageret opp til $c$ før neste periode. Da er
$$X_{n+1}=\begin{cases}(c-D_{n+1})^+,&X_n\le m\\(X_n-D_{n+1})^+,&m\lt X_n\le c.\end{cases}$$
:::

Med $x^+=\max(x,0)$ er **udekket etterspørsel** i neste periode $(D-c)^+$ etter påfyll, og $(D-i)^+$ fra beholdning $i>m$ uten påfyll.

::: teo | Langtidskostnad
La $\pi^{(m)}$ være den invariante fordelingen under terskel $m$. Med sannsynlighet 1 er
- andel perioder med påfyll: $g(m)=\sum_{i\le m}\pi^{(m)}_i$,
- gjennomsnittlig udekket etterspørsel: $f(m)=g(m)\,\mathbb E[(D-c)^+]+\sum_{i>m}\pi_i^{(m)}\,\mathbb E[(D-i)^+]$.

Koster hvert påfyll $a$ og hver tapte enhet $b$, minimeres $a\,g(m)+b\,f(m)$ over $m\in\{0,\dots,c-1\}$.
:::

::: bev | Hvorfor det holder
Påfyll i periode $n+1$ skjer nøyaktig når $X_n\le m$, så andelen er et tidsgjennomsnitt av $\mathbf 1_{\{X_n\le m\}}$. For udekket etterspørsel bruker vi ergodeteoremet på paret $(X_n,D_{n+1})$, der $D_{n+1}$ er uavhengig av $X_n$, og tar forventningen over $D$.
:::

::: eks | Fullt regnestykke
La $c=2$ og $\mathbb P(D=0)=\tfrac14$, $\mathbb P(D=1)=\tfrac14$, $\mathbb P(D=2)=\tfrac14$, $\mathbb P(D=3)=\tfrac14$. Tilstandene er 0, 1, 2.

**Etter påfyll (fra 2):** $X=2$ hvis $D=0$, 1 hvis $D=1$, 0 hvis $D\ge2$. Raden er $(\tfrac12,\tfrac14,\tfrac14)$.

**Terskel $m=0$** (fyll bare når tomt). Fra 1: til 1 hvis $D=0$, ellers 0. Så
$$P=\begin{pmatrix}\frac12&\frac14&\frac14\\[1mm]\frac34&\frac14&0\\[1mm]\frac12&\frac14&\frac14\end{pmatrix},\qquad\pi=\left(\tfrac9{16},\tfrac4{16},\tfrac3{16}\right).$$
$\mathbb E[(D-2)^+]=\tfrac14$ og $\mathbb E[(D-1)^+]=\tfrac14\cdot1+\tfrac14\cdot2=\tfrac34$. Altså $g(0)=\tfrac9{16}$ og $f(0)=\tfrac{9+3}{16}\cdot\tfrac14+\tfrac4{16}\cdot\tfrac34=\tfrac38$.

**Terskel $m=1$** (fyll når 0 eller 1). Alle rader er $(\tfrac12,\tfrac14,\tfrac14)$, så $\pi=(\tfrac12,\tfrac14,\tfrac14)$, $g(1)=\tfrac34$ og $f(1)=\tfrac14$.

**Sammenligning:** $m=1$ er bedre når $\tfrac34a+\tfrac14b\lt\tfrac9{16}a+\tfrac38b$, det vil si når $\tfrac3{16}a\lt\tfrac18b$, altså $b>\tfrac32a$. Er tapt salg dyrt nok, lønner det seg å fylle på tidlig.
:::

[[lab:lager]]

::: merk | Metode i fire trinn
1. Sett opp $P$ for *hver* terskel $m$.
2. Finn $\pi^{(m)}$.
3. Regn ut $g(m)$ og $f(m)$.
4. Sammenlign kostnadene som funksjon av $a$ og $b$.
:::

::: feil
**Rekkefølgen misforstås.** Påfyll skjer *før* neste etterspørsel. Fra en tilstand $i\le m$ bruker du raden for $c$.

**Udekket etterspørsel ≠ andel perioder med tomt lager.** Du kan være tom uten å ha tapt noe salg ($D$ nøyaktig lik beholdningen).
:::

::: eksamen
Oppgave 4 på prøveeksamen 2026 er av denne typen, med $c=2$ og terskel $m\in\{0,1\}$. Temaet er ikke nevnt i pensumlistene fra 2018–2019 eller 2024.
:::

::: sum
- $X_{n+1}=(c-D)^+$ etter påfyll, ellers $(X_n-D)^+$
- $g(m)=\sum_{i\le m}\pi_i$
- $f(m)=\sum_i\pi_i\,\mathbb E[(D-\text{beholdning etter påfyll})^+]$
- Minimer $a\,g(m)+b\,f(m)$
:::
` });
