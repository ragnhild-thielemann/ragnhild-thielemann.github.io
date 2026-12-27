/* Teorikapitler 10-14 og fordypning. */
KAP.push({ id: 'poisson', tittel: 'Poissonprosessen', kort: 'Ankomster, uttynning, superposisjon og sammensetning', spor: ['ross', 'durrett', 'norris'], ref: 'Ross 5.1–5.4 · Durrett kap. 2 · Norris 2.4',
tekst: String.raw`
::: intu
Del timen inn i svært korte øyeblikk. I hvert øyeblikk er det en ørliten, lik sjanse for at telefonen ringer, uavhengig av alt annet. Tell anropene. Det du får, er en Poissonprosess: den *eneste* måten hendelser kan komme «helt tilfeldig» i tid på, én om gangen og med jevn takt.
:::

## Eksponentialfordelingen: konkurrerende klokker

::: teo | Minimum av uavhengige eksponentialer
La $T_1,\dots,T_n$ være uavhengige med $T_k\sim\text{Exp}(\lambda_k)$ og $\lambda=\sum\lambda_k$. Da er
$$\min_kT_k\sim\text{Exp}(\lambda),\qquad\mathbb P(T_j\text{ er minst})=\frac{\lambda_j}{\lambda},$$
og hvem som er først er **uavhengig** av når det skjer.
:::

::: bev | Utledning
$$\mathbb P(T_j\text{ minst},\,\min>t)=\int_t^\infty\lambda_je^{-\lambda_js}\prod_{k\ne j}e^{-\lambda_ks}\,ds=\int_t^\infty\lambda_je^{-\lambda s}ds=\frac{\lambda_j}\lambda e^{-\lambda t}.$$
Uttrykket er et produkt av en funksjon av $j$ og en funksjon av $t$, som gir både fordelingene og uavhengigheten.
:::

## Tre ekvivalente definisjoner

::: def | Poissonprosess med rate $\lambda$
En tellende prosess $(N_t)_{t\ge0}$ med $N_0=0$ og hopp av størrelse 1 er en **Poissonprosess** med rate $\lambda$ hvis ett av disse (og dermed alle) gjelder:

1. **Mellomankomsttider:** Tidene $S_1,S_2,\dots$ mellom hoppene er uavhengige $\text{Exp}(\lambda)$.
2. **Infinitesimalt:** Uavhengige inkrementer, og uniformt i $t$ når $h\downarrow0$: $\mathbb P(N_{t+h}-N_t=1)=\lambda h+o(h)$ og $\mathbb P(N_{t+h}-N_t\ge2)=o(h)$.
3. **Fordeling:** Uavhengige og stasjonære inkrementer med $N_{s+t}-N_s\sim\text{Poisson}(\lambda t)$.
:::

::: bev | Fra 2 til 3: utledning av Poissonfordelingen
La $P_n(t)=\mathbb P(N_t=n)$. For å ha $n$ hendelser ved tid $t+h$ hadde vi enten $n$ og ingen ny, eller $n-1$ og én ny (ellers $o(h)$):
$$P_n(t+h)=P_n(t)(1-\lambda h)+P_{n-1}(t)\lambda h+o(h).$$
Trekk fra $P_n(t)$, del på $h$ og la $h\to0$:
$$P_0'(t)=-\lambda P_0(t),\qquad P_n'(t)=-\lambda P_n(t)+\lambda P_{n-1}(t).$$
Første ligning gir $P_0(t)=e^{-\lambda t}$. Multipliser den andre med $e^{\lambda t}$ og sett $u_n(t)=e^{\lambda t}P_n(t)$: $u_n'=\lambda u_{n-1}$, $u_0=1$, $u_n(0)=0$. Suksessiv integrasjon gir $u_n(t)=\frac{(\lambda t)^n}{n!}$, så
$$P_n(t)=e^{-\lambda t}\frac{(\lambda t)^n}{n!}.$$
:::

::: teo | Ankomsttider
Tidspunktet $J_n=S_1+\dots+S_n$ for hendelse nummer $n$ er $\text{Gamma}(n,\lambda)$ med tetthet $f(t)=\lambda e^{-\lambda t}\frac{(\lambda t)^{n-1}}{(n-1)!}$. Broen mellom telling og tid er
$$\{J_n\le t\}=\{N_t\ge n\}.$$
:::

[[lab:poisson]]

## Uttynning og superposisjon

::: teo | Uttynning (farging)
Merk hver hendelse i en Poisson($\lambda$)-prosess som type 1 med sannsynlighet $p$ og type 2 ellers, uavhengig. Da er typene **uavhengige** Poissonprosesser med rater $\lambda p$ og $\lambda(1-p)$.
:::

::: bev | Utledning for fast $t$
$$\mathbb P(N^1_t=j,N^2_t=k)=e^{-\lambda t}\frac{(\lambda t)^{j+k}}{(j+k)!}\binom{j+k}jp^j(1-p)^k=e^{-\lambda pt}\frac{(\lambda pt)^j}{j!}\cdot e^{-\lambda(1-p)t}\frac{(\lambda(1-p)t)^k}{k!}.$$
Uavhengige inkrementer arves fra $N$, og definisjon 3 gir resten.
:::

::: teo | Superposisjon
Summen av uavhengige Poissonprosesser med rater $\lambda$ og $\mu$ er en Poissonprosess med rate $\lambda+\mu$. Hver hendelse er fra den første med sannsynlighet $\frac\lambda{\lambda+\mu}$, uavhengig av tidspunktene.
:::

::: eks | To typer kunder
Kunder av type A kommer med rate 6 per time, type B med rate 2.

**Første kunde er A:** $\frac68=\frac34$. **De tre første er A, B, A:** $\frac34\cdot\frac14\cdot\frac34=\frac9{64}$, for typene er uavhengige.

**Forventet tid til første kunde:** $\frac18$ time $=7{,}5$ minutter.

**Ingen B på en time, gitt at det kom 10 kunder totalt:** $(\frac34)^{10}\approx0{,}056$. Betinget på totalen er antall B binomisk.
:::

## Betinget på antallet er tidspunktene uniforme

::: teo | Ordningsteoremet
Betinget på $N_t=n$ har ankomsttidene $(J_1,\dots,J_n)$ samme fordeling som $n$ uavhengige uniforme variabler på $[0,t]$, sortert i stigende rekkefølge. Særlig er $(N_s\mid N_t=n)\sim\text{Bin}(n,s/t)$ for $s\le t$.
:::

::: bev | Utledning av binomialen
$$\mathbb P(N_s=k\mid N_t=n)=\frac{\mathbb P(N_s=k)\mathbb P(N_t-N_s=n-k)}{\mathbb P(N_t=n)}=\binom nk\left(\frac st\right)^k\left(1-\frac st\right)^{n-k},$$
fordi alle eksponentialene og potensene av $\lambda$ kansellerer.
:::

::: eks | Samlet ventetid
Passasjerer kommer til en stasjon med rate $\lambda$, og toget går ved tid $t$. Forventet samlet ventetid: gitt $N_t=n$ venter hver i snitt $t/2$, så svaret er $\mathbb E[N_t]\cdot\frac t2=\frac{\lambda t^2}2$.
:::

## Inhomogen og sammensatt Poissonprosess

::: def | Inhomogen Poissonprosess
Med intensitet $\lambda(t)\geq 0$ har prosessen uavhengige inkrementer og $N_t-N_s\sim\text{Poisson}\left(\int_s^t\lambda(u)\,du\right)$. Funksjonen $m(t)=\int_0^t\lambda(u)du$ kalles middelverdifunksjonen.
:::

::: teo | Sammensatt Poissonprosess
La $Y_1,Y_2,\dots$ være uavhengige, likt fordelte og uavhengige av $N$. For $S_t=\sum_{i=1}^{N_t}Y_i$ er
$$\mathbb E[S_t]=\lambda t\,\mathbb E[Y],\qquad\operatorname{Var}(S_t)=\lambda t\,\mathbb E[Y^2].$$
:::

::: bev | Utledning
Tilfeldig sum fra [grunnlagskapittelet](#grunnlag): $\operatorname{Var}(S_t)=\lambda t\operatorname{Var}(Y)+(\mathbb E Y)^2\lambda t=\lambda t\,\mathbb E[Y^2]$.
:::

::: feil
**$\mathbb E[Y^2]$ byttes med $\operatorname{Var}(Y)$.** Variansen til en sammensatt Poissonprosess bruker *andremomentet*.

**Overlappende intervaller behandles som uavhengige.** $N_3-N_1$ og $N_4-N_2$ er avhengige. Del opp i disjunkte biter først: $\operatorname{Cov}(N_s,N_t)=\lambda\min(s,t)$.

**Enheter.** Rate per time og tid i minutter er den vanligste regnefeilen. Gjør om først.

**Rate og forventning forveksles.** «Snitt 3 minutter» betyr $\mu=\frac13$ per minutt.
:::

::: eksamen
Eksamen 2024 oppgave 3 handler om to uavhengige Poissonprosesser, hvem som kommer først, og en sammensatt prosess. Konte 2023 oppgave 2 er en inhomogen prosess med kvadratisk intensitet.
:::

::: sum
- $\mathbb P(N_t=n)=e^{-\lambda t}(\lambda t)^n/n!$, $\{J_n\le t\}=\{N_t\ge n\}$
- $\min T_k\sim\text{Exp}(\sum\lambda_k)$, vinner $j$ med sannsynlighet $\lambda_j/\sum\lambda_k$
- Uttynning: uavhengige, rater $\lambda p$ og $\lambda(1-p)$
- Gitt $N_t=n$: uniforme tidspunkter, $N_s\sim\text{Bin}(n,s/t)$
- Sammensatt: $\lambda t\mathbb E[Y]$ og $\lambda t\mathbb E[Y^2]$
:::
` });

KAP.push({ id: 'kontinuerlig', tittel: 'Markovkjeder i kontinuerlig tid', kort: 'Generator, hoppkjede og Kolmogorovs ligninger', spor: ['ross', 'durrett', 'norris'], ref: 'Ross 6.1–6.2, 6.4–6.5, 6.8–6.9 · Durrett 4.1–4.4 · Norris kap. 2–3',
tekst: String.raw`
::: intu
I hver tilstand står en vekkerklokke for hver mulig nabotilstand. Alle går samtidig, med eksponentialfordelte ventetider. Den første som ringer, bestemmer hvor du går. Så nullstilles alt. Du trenger bare **ratene** på klokkene: de samles i én matrise $Q$.
:::

## Generatormatrisen

::: def | $Q$-matrise
En **$Q$-matrise** (generator) på $I$ har $q_{ij}\ge0$ for $i\ne j$ og radsummer lik 0. Vi skriver $q_i=-q_{ii}=\sum_{j\ne i}q_{ij}$ for den **samlede raten ut av** $i$ (antatt endelig).

Prosessen $(X_t)_{t\ge0}$ er en **Markovkjede med generator $Q$** hvis den, når den er i $i$, blir der en $\text{Exp}(q_i)$-fordelt tid og deretter hopper til $j\neq i$ med sannsynlighet $\pi_{ij}=q_{ij}/q_i$, uavhengig av oppholdstiden og fortiden. Er $q_i=0$, er $i$ absorberende.
:::

Matrisen $\Pi=(\pi_{ij})$ er overgangsmatrisen til **hoppkjeden** (den innebygde kjeden) i diskret tid. Den forteller *hvor* kjeden går, mens $q_i$ forteller *når*. Klasser, rekurrens og transiens kan leses av hoppkjeden.

::: merk | Notasjon mellom bøkene
Norris skriver generatoren $Q$, Durrett skriver også $Q$ med diagonal $-\lambda_i$, og Ross bruker $v_i$ for raten ut og $R$ for generatoren i matriseform. Innholdet er det samme.
:::

::: eks | Fra tekst til $Q$
En maskin feiler med rate 1 per uke og repareres med rate 4 per uke. Med tilstandene 0 (virker) og 1 (i stykker) er $Q=\begin{pmatrix}-1&1\\4&-4\end{pmatrix}$.

**To slike maskiner og én reparatør**, med $X_t$ = antall i stykker: opp fra 0 med rate 2 og fra 1 med rate 1, ned med rate 4:
$$Q=\begin{pmatrix}-2&2&0\\4&-5&1\\0&4&-4\end{pmatrix}.$$
:::

## Overgangssannsynligheter og Kolmogorovs ligninger

La $p_{ij}(t)=\mathbb P(X_{s+t}=j\mid X_s=i)$ og $P(t)=(p_{ij}(t))$.

::: teo | Chapman–Kolmogorov og Kolmogorovs ligninger
$P(s+t)=P(s)P(t)$ med $P(0)=I$. For endelig $I$ er
$$P'(t)=QP(t)\ \text{(bakover)},\qquad P'(t)=P(t)Q\ \text{(forover)},\qquad P(t)=e^{tQ}=\sum_{n\ge0}\frac{(tQ)^n}{n!}.$$
:::

::: bev | Utledning
**Chapman–Kolmogorov:** betinging på $X_s=k$, nøyaktig som i diskret tid.

**Småtidsoppførsel:** $p_{ii}(h)=1-q_ih+o(h)$ (ingen hopp) og $p_{ij}(h)=q_{ij}h+o(h)$ (ett hopp, to eller flere er $o(h)$). Samlet: $P(h)=I+hQ+o(h)$.

**Bakover (del opp starten):** $\frac{P(t+h)-P(t)}h=\frac{P(h)-I}hP(t)\to QP(t)$.

**Forover (del opp slutten):** $\frac{P(t+h)-P(t)}h=P(t)\frac{P(h)-I}h\to P(t)Q$.
:::

::: eks | To tilstander, løst fullstendig
$Q=\begin{pmatrix}-\lambda&\lambda\\\mu&-\mu\end{pmatrix}$. Foroverligningen for $p_{00}$ er $p_{00}'=-\lambda p_{00}+\mu p_{01}$. Siden $p_{01}=1-p_{00}$, blir den
$$p_{00}'(t)=\mu-(\lambda+\mu)p_{00}(t),\quad p_{00}(0)=1.$$
Lineær førsteordens ligning med likevekt $\frac\mu{\lambda+\mu}$:
$$p_{00}(t)=\frac\mu{\lambda+\mu}+\frac\lambda{\lambda+\mu}e^{-(\lambda+\mu)t}.$$
**Kontroll:** $t=0$ gir 1. $t\to\infty$ gir andelen tid i 0. Derivert i $t=0$ er $-\lambda$, altså $q_{00}$ ✓
:::

## Stasjonær fordeling

::: teo | Invariant fordeling i kontinuerlig tid
$\pi$ er invariant ($\pi P(t)=\pi$ for alle $t$) hvis $\pi Q=0$, $\sum\pi_i=1$ (for irredusible kjeder uten eksplosjon er dette ekvivalent). Ligning $j$ sier **strøm ut = strøm inn**:
$$\pi_jq_j=\sum_{i\ne j}\pi_iq_{ij}.$$
For en irredusibel positivt rekurrent kjede gjelder $p_{ij}(t)\to\pi_j$. Forventet returtid til $i$ er $m_i=\dfrac1{q_i\pi_i}$.
:::

::: bev | Utledning (endelig $I$)
$\frac d{dt}\pi P(t)=\pi QP(t)$. Er $\pi Q=0$, er $\pi P(t)$ konstant lik $\pi P(0)=\pi$. Omvendt gir derivasjon av $\pi P(t)=\pi$ i $t=0$ at $\pi Q=0$.

**Returtid:** En runde fra $i$ tilbake til $i$ inneholder ett opphold i $i$ med snitt $1/q_i$. Andelen tid i $i$ er derfor $\pi_i=\frac{1/q_i}{m_i}$.
:::

::: merk | Periodisitet finnes ikke i kontinuerlig tid
Oppholdstiden er tilfeldig, så $p_{ii}(t)>0$ for *alle* $t\geq 0$. Du trenger ikke nevne aperiodisitet når du begrunner konvergens her.
:::

Obs: $\pi$ for $X_t$ er vanligvis *ikke* den samme som for hoppkjeden. Hoppkjedens fordeling er proporsjonal med $\pi_iq_i$: den teller besøk og ikke tid.

[[lab:ctmc]]

## Treffsannsynligheter og forventede treffetider

::: teo | Førstestegsanalyse i kontinuerlig tid
$h_i=\mathbb P_i(\text{treffe }A)$ løser $h_i=1$ på $A$ og $\sum_jq_{ij}h_j=0$ utenfor $A$. Forventet tid $k_i$ løser $k_i=0$ på $A$ og
$$k_i=\frac1{q_i}+\sum_{j\ne i}\frac{q_{ij}}{q_i}k_j\quad\Longleftrightarrow\quad-\sum_jq_{ij}k_j=1.$$
Begge er minste ikke-negative løsninger.
:::

::: eks | Frisk – syk – død
Frisk (0) blir syk med rate 1 per år og dør med rate $\tfrac12$. Syk (1) blir frisk med rate 2 og dør med rate 1. Forventet levetid:
$$k_0=\frac1{3/2}+\frac{1}{3/2}k_1=\tfrac23+\tfrac23k_1,\qquad k_1=\tfrac13+\tfrac23k_0.$$
Innsetting: $k_0=\tfrac23+\tfrac29+\tfrac49k_0\Rightarrow\tfrac59k_0=\tfrac89\Rightarrow k_0=\tfrac85$ år.
:::

## Uniformisering og eksplosjon

::: teo | Uniformisering
Hvis $q_i\le\Lambda$ for alle $i$, sett $\hat P=I+Q/\Lambda$. Da er $X_t=Y_{N_t}$ i fordeling, der $Y$ er en diskret kjede med matrise $\hat P$ og $N$ en uavhengig Poissonprosess med rate $\Lambda$. Følgelig er
$$P(t)=\sum_{n\ge0}e^{-\Lambda t}\frac{(\Lambda t)^n}{n!}\hat P^n.$$
:::

::: bev | Utledning
$Q=\Lambda(\hat P-I)$, og $I$ kommuterer med alt, så $e^{tQ}=e^{-\Lambda t}e^{\Lambda t\hat P}$. Skriv ut den siste eksponentialrekken. Laboratoriet her bruker nettopp denne formelen, fordi alle ledd er ikke-negative og den er numerisk stabil.
:::

**Eksplosjon** er at kjeden gjør uendelig mange hopp på endelig tid. For en ren fødselsprosess med rater $q_n$ skjer det med sannsynlighet 1 hvis $\sum\frac1{q_n}<\infty$, og med sannsynlighet 0 ellers. Er tilstandsrommet endelig eller $\sup_iq_i<\infty$, kan det ikke skje.

::: feil
**Radsum 1 i $Q$.** Radene i $Q$ summerer til **0**. Radene i $P(t)$ og $\Pi$ summerer til 1.

**Rater tolkes som sannsynligheter.** $q_{ij}$ kan godt være 17. Sannsynligheten for hopp til $j$ er $q_{ij}/q_i$.

**Glemt $1/q_i$ i treffetider.** I diskret tid koster et steg 1. Her koster det i snitt $1/q_i$.
:::

::: eksamen
Eksamen 2013 oppgave 2 går gjennom hele kapittelet: Chapman–Kolmogorov, utledning av foroverligningen, generator for en frisk–syk–død-modell og forventet levetid.
:::

::: sum
- $q_i=-q_{ii}$, opphold $\text{Exp}(q_i)$, hopp $q_{ij}/q_i$
- $P'=QP=PQ$, $P(t)=e^{tQ}$
- $\pi Q=0$; $m_i=1/(q_i\pi_i)$
- $k_i=\frac1{q_i}+\sum_{j\ne i}\frac{q_{ij}}{q_i}k_j$
- $\hat P=I+Q/\Lambda$
:::
` });

KAP.push({ id: 'fodselsdod', tittel: 'Fødsels- og dødsprosesser og køer', kort: 'M/M/1, M/M/s, Yule og Littles lov', spor: ['ross', 'durrett', 'norris'], ref: 'Ross 6.3, 6.5 · Durrett 4.3, 4.5–4.6 · Norris 2.5, 5.2',
tekst: String.raw`
::: intu
Noen størrelser endrer seg bare ett hakk om gangen: folk i en kø, dyr i en bestand, ledige senger på en avdeling. Da kan prosessen bare krysse grensen mellom $n$ og $n+1$ på én måte hver vei. Kryssinger opp og ned må gå opp i lengden, og det gir en ligning så enkel at alt kan regnes ut for hånd.
:::

## Prosessen og likevekten

::: def | Fødsels- og dødsprosess
En Markovkjede på $\{0,1,2,\dots\}$ med $q_{n,n+1}=\lambda_n$ (fødselsrate) og $q_{n,n-1}=\mu_n$ (dødsrate, $\mu_0=0$), og ingen andre overganger.
:::

::: teo | Stasjonær fordeling
Balansen over snittet mellom $n$ og $n+1$ er $\pi_n\lambda_n=\pi_{n+1}\mu_{n+1}$, så
$$\pi_n=\pi_0\,\frac{\lambda_0\lambda_1\cdots\lambda_{n-1}}{\mu_1\mu_2\cdots\mu_n},\qquad\pi_0=\left(1+\sum_{n\ge1}\frac{\lambda_0\cdots\lambda_{n-1}}{\mu_1\cdots\mu_n}\right)^{-1}.$$
Fordelingen finnes når summen konvergerer.
:::

::: bev | Utledning på to måter
**Fra $\pi Q=0$.** Tilstand 0 gir $\pi_0\lambda_0=\pi_1\mu_1$. For $n\ge1$: $\pi_n(\lambda_n+\mu_n)=\pi_{n-1}\lambda_{n-1}+\pi_{n+1}\mu_{n+1}$. Anta $\pi_{n-1}\lambda_{n-1}=\pi_n\mu_n$. Da stryker leddene, og $\pi_n\lambda_n=\pi_{n+1}\mu_{n+1}$. Induksjon gir påstanden for alle $n$.

**Snittargument.** Antall kryssinger opp og ned over snittet mellom $n$ og $n+1$ avviker aldri med mer enn 1. Langtidsfrekvensene $\pi_n\lambda_n$ og $\pi_{n+1}\mu_{n+1}$ må derfor være like.

Ligningen er detaljert balanse, så enhver stasjonær fødsels- og dødsprosess er **reversibel**.
:::

## Køer

Notasjonen M/M/$s$ betyr Poissonankomster (rate $\lambda$), eksponentialfordelt betjening (rate $\mu$ per betjent) og $s$ betjenter.

::: teo | M/M/1
Med $\rho=\lambda/\mu<1$ er $\pi_n=(1-\rho)\rho^n$. Videre er
- forventet antall i systemet $L=\dfrac\rho{1-\rho}=\dfrac{\lambda}{\mu-\lambda}$,
- forventet antall i selve køen $L_q=\dfrac{\rho^2}{1-\rho}$,
- forventet tid i systemet $W=\dfrac1{\mu-\lambda}$, og tiden er $\text{Exp}(\mu-\lambda)$ i likevekt med først inn, først ut.

For $\rho\ge1$ finnes ingen stasjonær fordeling.
:::

::: bev | Utledning
$\pi_n=\pi_0\rho^n$, og den geometriske rekken gir $\pi_0=1-\rho$. Videre er $L=(1-\rho)\rho\sum_nn\rho^{n-1}=(1-\rho)\rho\frac1{(1-\rho)^2}=\frac\rho{1-\rho}$.

**Køen uten den som betjenes:** $L_q=L-\mathbb P(\text{opptatt})=\frac\rho{1-\rho}-\rho=\frac{\rho^2}{1-\rho}$.

**Tid i systemet:** En ankommende kunde ser $n$ foran seg med sannsynlighet $\pi_n$ (Poissonankomster ser tidsgjennomsnittet, **PASTA**) og må vente på $n+1$ betjeninger. Et geometrisk antall uavhengige $\text{Exp}(\mu)$-tider er $\text{Exp}(\mu(1-\rho))=\text{Exp}(\mu-\lambda)$.
:::

::: teo | Littles lov
For et stabilt system i likevekt er $L=\lambda W$: gjennomsnittlig antall = ankomstrate × gjennomsnittlig oppholdstid. Loven gjelder også for delsystemer, for eksempel bare køen: $L_q=\lambda W_q$.
:::

::: teo | Flere varianter
**M/M/$s$:** $\lambda_n=\lambda$, $\mu_n=\min(n,s)\mu$. Stabil når $\lambda<s\mu$.

**M/M/$\infty$:** $\mu_n=n\mu$. Da er $\pi_n=e^{-\lambda/\mu}\frac{(\lambda/\mu)^n}{n!}$, altså Poisson$(\lambda/\mu)$, for alle $\lambda,\mu>0$.

**M/M/1/$K$** (avvising ved $K$): $\pi_n=\rho^n\dfrac{1-\rho}{1-\rho^{K+1}}$ for $n\le K$, $\rho\ne1$. Endelig rom, så ingen stabilitetskrav.
:::

::: eks | En liten kiosk
Kunder kommer med rate 0,4 per minutt, betjening tar i snitt 2 minutter. Her er $\mu=0{,}5$ og $\rho=0{,}8$.

**Ledig:** $\pi_0=0{,}2$. **Nøyaktig 2 i systemet:** $0{,}2\cdot0{,}8^2=0{,}128$. **Antall i systemet:** $L=0{,}8/0{,}2=4$. **Tid i systemet:** $W=1/(0{,}5-0{,}4)=10$ minutter. Littles lov: $0{,}4\cdot10=4$ ✓

**Neste ankomst før neste betjening er ferdig** (gitt opptatt): $\frac{0{,}4}{0{,}4+0{,}5}=\frac49$.
:::

[[lab:ko]]

## Køer i serie

::: teo | Burkes teorem
For en stasjonær M/M/$s$-kø er strømmen av ferdige kunder en Poissonprosess med rate $\lambda$, og $X_t$ er uavhengig av avgangene før $t$.
:::

::: bev | Idé
Kjeden er reversibel. Spilt baklengs er avgangene *ankomster*, og ankomstene er en Poissonprosess, uavhengig av tilstanden før de kommer.
:::

Derfor får to køer i serie, med betjeningsrater $\mu_1,\mu_2>\lambda$, **produktform**: $\pi(m,n)=(1-\rho_1)\rho_1^m(1-\rho_2)\rho_2^n$. Går bare en andel $p$ videre, er strømmen inn til kø 2 en uttynnet Poissonprosess med rate $\lambda p$, og eventuelle eksterne ankomster legges til med superposisjon.

## Rene fødselsprosesser: Yule

::: teo | Yule-prosessen
Med $\lambda_n=n\lambda$ og $X_0=1$ er $X_t$ geometrisk: $\mathbb P(X_t=n)=e^{-\lambda t}(1-e^{-\lambda t})^{n-1}$ for $n\geq 1$, og $\mathbb E[X_t]=e^{\lambda t}$.
:::

::: bev | Utledning av forventningen
Fra $n$ er forventet vekst per tid $n\lambda$. Altså er $\frac d{dt}\mathbb E[X_t]=\lambda\mathbb E[X_t]$, $\mathbb E[X_0]=1$, som gir $e^{\lambda t}$. Fordelingen følger ved å sette den inn i foroverligningen $p_n'=\lambda(n-1)p_{n-1}-\lambda np_n$.
:::

::: feil
**I kø eller i systemet?** Spør oppgaven om antall som *venter*, er det $\max(n-s,0)$ og ikke $n$. Les nøye.

**Betjeningstid brukt som rate.** Snitt 3 minutter gir $\mu=\frac13$ per minutt, ikke 3.

**Stabilitet overses.** Sjekk $\lambda<s\mu$ før du summerer en geometrisk rekke.
:::

::: eksamen
2015 oppgave 2 krever utledning av hele den generelle teorien. Konte 2023 oppgave 3 er en M/M/1-kø. 2024 oppgave 2 har to køer i serie med uttynning og ekstern tilstrømning.
:::

::: sum
- $\pi_n\lambda_n=\pi_{n+1}\mu_{n+1}$
- M/M/1: $\pi_n=(1-\rho)\rho^n$, $L=\frac\rho{1-\rho}$, $W=\frac1{\mu-\lambda}$
- Little: $L=\lambda W$
- M/M/$\infty$: Poisson$(\lambda/\mu)$
- Serie: produktform (Burke)
- Yule: $\mathbb E[X_t]=e^{\lambda t}$
:::
` });

KAP.push({ id: 'fornyelse', tittel: 'Fornyelsesprosesser', kort: 'Generelle ventetider, fornyelsesbelønning', spor: ['ross', 'durrett'], ref: 'Ross 7.1–7.2 · Durrett kap. 3 (3.2.2 og 3.3 unntatt i 2024)',
tekst: String.raw`
::: intu
Lyspæren ryker, du bytter, den nye ryker, du bytter igjen. I en Poissonprosess er levetidene eksponentialfordelte. Virkelige lyspærer *slites*, så vi må tillate andre fordelinger. Vi mister hukommelsesløsheten, men beholder én ting: prosessen starter på nytt ved hvert bytte.
:::

## Definisjon og telling

::: def | Fornyelsesprosess
La $\tau_1,\tau_2,\dots$ være uavhengige, likt fordelte og ikke-negative med fordelingsfunksjon $F$, $F(0)<1$ og $\mu=\mathbb E[\tau]$. Sett $S_n=\tau_1+\dots+\tau_n$, $S_0=0$. Da er $N(t)=\max\{n:S_n\le t\}$ en **fornyelsesprosess**, og $m(t)=\mathbb E[N(t)]$ er **fornyelsesfunksjonen**.
:::

::: teo | Fordelingen til $N(t)$
Fra $N(t)\ge n\iff S_n\le t$ følger
$$\mathbb P(N(t)=n)=F_n(t)-F_{n+1}(t),\qquad m(t)=\sum_{n\ge1}F_n(t),$$
der $F_n$ er fordelingsfunksjonen til $S_n$. Har $S_n$ tetthet $f_{S_n}$, er også
$$\mathbb P(N(t)=n)=\int_0^t\big(1-F(t-y)\big)f_{S_n}(y)\,dy.$$
:::

::: bev | Utledning av integralformelen
$N(t)=n$ betyr at fornyelse $n$ kom ved en tid $y\le t$, og at neste mellomtid er lengre enn $t-y$. Betinging på $S_n=y$, der $\tau_{n+1}$ er uavhengig av $S_n$, gir
$$\mathbb P(N(t)=n)=\int_0^t\mathbb P(\tau_{n+1}>t-y)f_{S_n}(y)dy.$$
**Kontroll med Exp($\lambda$):** $\int_0^te^{-\lambda(t-y)}\lambda e^{-\lambda y}\frac{(\lambda y)^{n-1}}{(n-1)!}dy=e^{-\lambda t}\frac{(\lambda t)^n}{n!}$ ✓
:::

::: teo | Fornyelsesligningen
Når $\tau$ har tetthet $f$, er $m(t)=F(t)+\int_0^tm(t-x)f(x)\,dx$.
:::

::: bev | Utledning
Betinging på første fornyelse: $\mathbb E[N(t)\mid\tau_1=x]=0$ hvis $x>t$, og $1+m(t-x)$ hvis $x\le t$. Integrer mot $f$.
:::

## Langtidsrate og fornyelsesbelønning

::: teo | Langtidsrate og fornyelsesbelønning
Med sannsynlighet 1 er $N(t)/t\to1/\mu$. Hvis runde $i$ gir belønning $R_i$ (parene $(\tau_i,R_i)$ uavhengige og likt fordelte, $\mathbb E|R|<\infty$, $0<\mu<\infty$), er
$$\frac{1}{t}\sum_{i=1}^{N(t)}R_i\to\frac{\mathbb E[R]}{\mathbb E[\tau]}.$$
:::

::: bev | Utledning
$S_{N(t)}\le t<S_{N(t)+1}$ gir $\frac{S_{N(t)}}{N(t)}\le\frac t{N(t)}<\frac{S_{N(t)+1}}{N(t)+1}\cdot\frac{N(t)+1}{N(t)}$. Siden $N(t)\to\infty$, går begge sider mot $\mu$ etter store talls lov. For belønningen: $\frac1t\sum R_i=\frac{\sum R_i}{N(t)}\cdot\frac{N(t)}t\to\mathbb E[R]\cdot\frac1\mu$.
:::

::: eks | Forebyggende utskifting
En komponent har levetid uniform på $[0,10]$ år. Den byttes ved feil (kostnad 5) eller planlagt ved alder $T$ (kostnad 1). Syklusen har $\mathbb E[\text{kostnad}]=1+4\cdot\frac T{10}$ og $\mathbb E[\text{lengde}]=\int_0^T(1-\frac x{10})dx=T-\frac{T^2}{20}$.

Kostnad per år er $\dfrac{1+0{,}4T}{T-0{,}05T^2}$. Derivert lik null: $0{,}4(T-0{,}05T^2)=(1+0{,}4T)(1-0{,}1T)$, som gir $0{,}02T^2+0{,}1T-1=0$ og $T=5$. Kostnaden blir $\frac{3}{3{,}75}=0{,}8$ per år, mot $\frac{5}{5}=1$ uten planlagt bytte.
:::

## Inspeksjonsparadokset

::: teo | Inspeksjonsparadokset
Ankommer du på et tilfeldig tidspunkt langt ute, er forventet lengde på intervallet du lander i $\dfrac{\mathbb E[\tau^2]}{\mathbb E[\tau]}\ge\mathbb E[\tau]$, og forventet gjenværende ventetid er $\dfrac{\mathbb E[\tau^2]}{2\mathbb E[\tau]}$.
:::

Lange intervaller dekker mer av tidslinjen, så du treffer dem oftere. For eksponentialfordelte tider er gjenværende ventetid $\frac{2/\lambda^2}{2/\lambda}=\frac1\lambda$, som hukommelsesløsheten krever.

[[lab:fornyelse]]

::: feil
**$N(t)\le n\iff S_n\ge t$.** Feil. Riktig er $N(t)\ge n\iff S_n\le t$, og $N(t)\lt n\iff S_n>t$.

**Gjennomsnitt av brøk.** Langtidskostnaden er $\mathbb E[R]/\mathbb E[\tau]$, ikke $\mathbb E[R/\tau]$.
:::

::: eksamen
Eksamen 2015 oppgave 3 ba om definisjon, eksempel og bevis for integralformelen over. Temaet står ikke i Norris-basert undervisningsplan for 2026.
:::

::: sum
- $N(t)\ge n\iff S_n\le t$
- $m(t)=\sum_nF_n(t)$
- $N(t)/t\to1/\mu$, belønning $\to\mathbb E[R]/\mathbb E[\tau]$
- Gjenværende ventetid: $\mathbb E[\tau^2]/(2\mathbb E[\tau])$
:::
` });

KAP.push({ id: 'brownsk', tittel: 'Brownsk bevegelse', kort: 'Fra tilfeldig gange til kontinuerlige baner', spor: ['ross', 'durrett'], ref: 'Ross 10.1–10.3 · Lindstrøms notat 2024 (Itôs formel unntatt)',
tekst: String.raw`
::: intu
Kast mynt og gå ett skritt opp eller ned. Kast så oftere, med mindre skritt. Gjør du skrittene mindre i *riktig* takt, blir grensen en kontinuerlig bane som aldri går glatt noe sted: Brownsk bevegelse. Riktig takt er hele hemmeligheten: avstanden vokser som *kvadratroten* av tiden.
:::

## Fra tilfeldig gange til Brownsk bevegelse

La $W$ gå $\pm\Delta x$ med sannsynlighet $\frac12$ hvert $\Delta t$. Etter tid $t$ er det tatt $t/\Delta t$ uavhengige steg, så
$$\mathbb E[W(t)]=0,\qquad\operatorname{Var}(W(t))=\frac t{\Delta t}(\Delta x)^2.$$
Med $\Delta x\sim\Delta t$ går variansen til 0 og alt blir borte. Med fast $\Delta x$ eksploderer den. Bare $\Delta x=\sqrt{\Delta t}$ gir $\operatorname{Var}(W(t))=t$, uansett hvor liten $\Delta t$ er. Sentralgrenseteoremet gir da at $W(t)$ blir normalfordelt $N(0,t)$ i grensen.

::: def | Standard Brownsk bevegelse (Wienerprosess)
$(B_t)_{t\ge0}$ er en standard **Brownsk bevegelse** hvis

1. $B_0=0$,
2. inkrementer over disjunkte tidsintervaller er uavhengige,
3. $B_t-B_s\sim N(0,t-s)$ for $s\lt t$,
4. banene $t\mapsto B_t$ er kontinuerlige (med sannsynlighet 1).

En Brownsk bevegelse med **drift** $\mu$ og **volatilitet** $\sigma$ er $X_t=\mu t+\sigma B_t\sim N(\mu t,\sigma^2t)$.
:::

[[lab:brownsk]]

## Kovarians og betingede fordelinger

::: teo | Kovarians
$\operatorname{Cov}(B_s,B_t)=\min(s,t)$. Prosessen er **gaussisk**: alle vektorer $(B_{t_1},\dots,B_{t_n})$ er multinormale.
:::

::: bev | Utledning
La $s\le t$ og skriv $B_t=B_s+(B_t-B_s)$. Da er $\operatorname{Cov}(B_s,B_t)=\operatorname{Var}(B_s)+\operatorname{Cov}(B_s,B_t-B_s)=s+0$.
:::

Oppdelingen «$B_t=B_s+$ uavhengig inkrement» løser de fleste oppgaver om Brownsk bevegelse.

::: teo | Brownsk bro
For $0\lt s\lt t$ er $(B_s\mid B_t=a)\sim N\left(\dfrac sta,\ s\Big(1-\dfrac st\Big)\right)$.
:::

::: bev | Utledning
Sett $Z=B_s-\frac stB_t$. Da er $\operatorname{Cov}(Z,B_t)=s-\frac st\cdot t=0$. Siden $(Z,B_t)$ er multinormal, er $Z$ uavhengig av $B_t$. Gitt $B_t=a$ er derfor $B_s=\frac sta+Z$ med $\operatorname{Var}(Z)=s-2\frac sts+\frac{s^2}{t^2}t=s-\frac{s^2}t$.
:::

::: eks | Typisk regning
**$\mathbb P(B_4>3)$:** $B_4\sim N(0,4)$, så sannsynligheten er $1-\Phi(\tfrac32)=0{,}0668$.

**$\mathbb P(B_4>3\mid B_1=1)$:** Inkrementet $B_4-B_1\sim N(0,3)$ må være større enn 2: $1-\Phi(2/\sqrt3)=1-\Phi(1{,}155)=0{,}124$.

**$\operatorname{Var}(B_1+B_4)$:** $1+4+2\cdot\min(1,4)=7$.
:::

## Treffetider og refleksjonsprinsippet

::: teo | Refleksjonsprinsippet
La $T_a=\inf\{t:B_t=a\}$ og $M_t=\max_{s\le t}B_s$. For $a>0$ er
$$\mathbb P(M_t\ge a)=\mathbb P(T_a\le t)=2\,\mathbb P(B_t\ge a)=2\left(1-\Phi\Big(\frac a{\sqrt t}\Big)\right).$$
:::

::: bev | Utledning
Har banen truffet $a$ før $t$, starter den på nytt der (sterk Markov), og er etter symmetri like sannsynlig over som under $a$ ved tid $t$: $\mathbb P(B_t\ge a\mid T_a\le t)=\tfrac12$. Kontinuitet gjør at $B_t\ge a$ medfører $T_a\le t$. Derfor er
$$\mathbb P(B_t\ge a)=\mathbb P(B_t\ge a\mid T_a\le t)\,\mathbb P(T_a\le t)=\tfrac12\mathbb P(T_a\le t).$$
:::

La $t\to\infty$: $\mathbb P(T_a<\infty)=2(1-\Phi(0))=1$. Alle nivåer nås før eller siden, men $\mathbb E[T_a]=\infty$, akkurat som for den nullrekurrente gangen på $\mathbb Z$.

::: teo | Utgang fra et intervall
For $a,b>0$ og $T=\min(T_a,T_{-b})$ er $\mathbb P(B_T=a)=\dfrac b{a+b}$ og $\mathbb E[T]=ab$. Med drift $\mu\ne0$ og volatilitet $\sigma$ er
$$\mathbb P(X\text{ når }a\text{ før }-b)=\frac{1-e^{2\mu b/\sigma^2}}{e^{-2\mu a/\sigma^2}-e^{2\mu b/\sigma^2}}.$$
:::

::: bev | Utledning fra spillerens ruin
Gangen med skritt $\Delta x=\sqrt{\Delta t}$ må gå $a/\Delta x$ skritt opp før $b/\Delta x$ ned. Med rettferdig spill er $i=b/\Delta x$ og $N=(a+b)/\Delta x$, så sannsynligheten er $\frac iN=\frac b{a+b}$. Forventet antall steg er $i(N-i)=\frac{ab}{(\Delta x)^2}$, og hvert steg tar $\Delta t=(\Delta x)^2$, altså $ab$ i tid. Med drift setter du $p=\frac12\left(1+\frac{\mu}{\sigma}\sqrt{\Delta t}\right)$ og lar $\Delta t\to0$ i ruinformelen.
:::

## Geometrisk Brownsk bevegelse

::: def | Geometrisk Brownsk bevegelse
$Y_t=y_0\exp\left(\big(\alpha-\tfrac{\sigma^2}2\big)t+\sigma B_t\right)$ med vekstrate $\alpha$ og volatilitet $\sigma$.
:::

::: teo | Forventet verdi
$\mathbb E[Y_t]=y_0e^{\alpha t}$ og $\operatorname{Var}(Y_t)=y_0^2e^{2\alpha t}(e^{\sigma^2t}-1)$. Medianen er $y_0e^{(\alpha-\sigma^2/2)t}$.
:::

::: bev | Utledning
For $Z\sim N(0,t)$ er $\mathbb E[e^{\sigma Z}]=e^{\sigma^2t/2}$ (fullfør kvadratet). Da er $\mathbb E[Y_t]=y_0e^{(\alpha-\sigma^2/2)t}e^{\sigma^2t/2}=y_0e^{\alpha t}$. Tilsvarende er $\mathbb E[Y_t^2]=y_0^2e^{(2\alpha-\sigma^2)t}e^{2\sigma^2t}=y_0^2e^{2\alpha t+\sigma^2t}$.
:::

Forventning over median: noen få baner vokser enormt og trekker snittet opp. Når $\alpha\lt\sigma^2/2$, går nesten hver bane mot 0 selv om forventningen vokser.

[[lab:gbm]]

::: feil
**Standardavvik $t$ i stedet for $\sqrt t$.** $B_4$ har standardavvik 2.

**$B_s$ og $B_t$ behandles som uavhengige.** Det er *inkrementene* som er uavhengige.

**$\mathbb P(M_t\ge a)=\mathbb P(B_t\ge a)$.** Mangler faktor 2: banen kan ha vært over $a$ og falt ned igjen.
:::

::: eksamen
Brownsk bevegelse står i læringsutbyttet på emnesiden og var pensum i 2024 (eget notat) og i Ross-årene. Den er ikke nevnt i forelesningsplanen for 2026. Ingen av eksamenssettene vi har gått gjennom, har en egen oppgave om temaet.
:::

::: sum
- $B_t-B_s\sim N(0,t-s)$, $\operatorname{Cov}(B_s,B_t)=\min(s,t)$
- Bro: $N\left(\frac sta,s(1-\frac st)\right)$
- $\mathbb P(M_t\ge a)=2(1-\Phi(a/\sqrt t))$
- Utgang: $\frac b{a+b}$ og $ab$
- $\mathbb E[Y_t]=y_0e^{\alpha t}$
:::
` });

window.FORDYPNING = { id: 'fordypning', tittel: 'Fordypning utenfor pensum', kort: 'PageRank, forsterkende læring, diffusjonsmodeller, opsjoner',
tekst: String.raw`
Ingenting på denne siden er pensum i STK2130. Den viser hvor de samme ideene dukker opp i maskinlæring og finans.

## PageRank: en stasjonær fordeling over nettet
En tilfeldig surfer følger en tilfeldig lenke med sannsynlighet $d$ (typisk 0,85) og hopper ellers til en helt tilfeldig side. Overgangsmatrisen er $G=dP+(1-d)\frac1N\mathbf 1\mathbf 1^T$. Hoppet gjør kjeden irredusibel og aperiodisk, så [konvergensteoremet](#konvergens) gir én rangering $\pi=\pi G$, uansett start. Potensmetoden $\lambda G^n$ er bokstavelig talt å kjøre kjeden. Feilen krymper minst like fort som $d^n$, av samme grunn som $(1-\alpha-\beta)^n$ i totilstandskjeden.

## Forsterkende læring: førstestegsanalyse med valg
Legg til handlinger i en Markovkjede, og du får en **Markov-beslutningsprosess**. Verdien av en tilstand oppfyller Bellman-ligningen
$$v(i)=\max_a\Big\{r(i,a)+\gamma\sum_jp_{ij}(a)\,v(j)\Big\}.$$
Uten maksimeringen og med $\gamma=1$, $r=1$ er dette ligningen for forventet treffetid. [Lagerstyring](#lagerstyring) er samme problem med langtidsgjennomsnitt i stedet for diskontering.

## Språkmodeller og Markovegenskapen
En $n$-gram-modell er en Markovkjede på de siste $n-1$ ordene, akkurat trikset med å utvide tilstanden. En språkmodell som genererer ett token av gangen fra et kontekstvindu med fast lengde, er formelt også en Markovkjede, der tilstanden er hele vinduet. Tilstandsrommet er bare så stort at matrisen aldri kan skrives ned.

## Diffusjonsmodeller for bilder
Start med et bilde $x_0$ og legg på støy steg for steg: $x_n=\sqrt{1-\beta_n}\,x_{n-1}+\sqrt{\beta_n}\,\varepsilon_n$ med $\varepsilon_n\sim N(0,I)$. Det er en Markovkjede med kontinuerlig tilstandsrom og $N(0,I)$ som likevekt. Genereringen kjører kjeden **baklengs**, som i [tidsreversering](#reversibilitet). Den reverserte overgangen avhenger av den ukjente fordelingen til dataene, og det er den nettverket lærer å tilnærme.

## Hamilton og Langevin: raskere MCMC
Metropolis–Hastings med små tilfeldige skritt utforsker rommet som en tilfeldig gange: avstand $\sqrt n$ på $n$ steg. Metoder som bruker gradienten til $\log\pi$, foreslår skritt i riktig retning og sprer seg raskere. Bayesiansk programvare som Stan bygger på dette.

## Opsjonsprising
I Black–Scholes-modellen er aksjekursen en [geometrisk Brownsk bevegelse](#brownsk). Prisen på en kjøpsopsjon med innløsningskurs $K$ og løpetid $T$ er en forventning der vekstraten $\alpha$ er byttet med risikofri rente $r$:
$$C=e^{-rT}\,\mathbb E\big[(Y_T-K)^+\big]=y_0\Phi(d_1)-Ke^{-rT}\Phi(d_2),\quad d_{1,2}=\frac{\ln(y_0/K)+(r\pm\frac{\sigma^2}2)T}{\sigma\sqrt T}.$$
At den faktiske vekstraten ikke inngår, var det overraskende funnet. Begrunnelsen hører hjemme i videregående kurs i finansmatematikk.
` };
