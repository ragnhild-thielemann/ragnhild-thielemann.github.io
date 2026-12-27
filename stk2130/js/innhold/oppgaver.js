/* Oppgavebank. Alle oppgaver er egenproduserte.
   svar: [{l: ledetekst, v: verdi, tol?}] rettes automatisk. Uten svar: selvvurdering mot løsning. */
window.OPPG = [];
(function () {
const r = String.raw;
const o = (id, niva, kap, tittel, tekst, svar, hint, los, hvorfor) => OPPG.push({ id, niva, kap, tittel, tekst, svar, hint, los, hvorfor });

/* ===== Nivå 1: grunnleggende forståelse ===== */
o('n1-tosteg', 1, ['markovkjeder'], 'To steg i en totilstandskjede',
r`En kjede har $P=\begin{pmatrix}0{,}7&0{,}3\\0{,}4&0{,}6\end{pmatrix}$ og starter i 1. Finn $p^{(2)}_{12}$.`,
[{ l: 'p₁₂⁽²⁾', v: .39 }],
[r`Hvilke mellomstasjoner er mulige ved tid 1?`, r`Summer over $k=1,2$: $p_{1k}p_{k2}$.`],
r`$p^{(2)}_{12}=p_{11}p_{12}+p_{12}p_{22}=0{,}7\cdot0{,}3+0{,}3\cdot0{,}6=0{,}21+0{,}18=0{,}39$.`,
r`Chapman–Kolmogorov er total sannsynlighet: vi deler opp etter hvor kjeden er halvveis.`);

o('n1-bane', 1, ['markovkjeder'], 'Sannsynligheten for en bestemt bane',
r`Med $P$ fra værmodellen, $p_{11}=0{,}8$, $p_{12}=0{,}2$, $p_{21}=0{,}4$, $p_{22}=0{,}6$, og $\mathbb P(X_0=1)=0{,}5$: Finn $\mathbb P(X_0=1,X_1=1,X_2=2,X_3=1)$.`,
[{ l: 'Sannsynlighet', v: .032 }],
[r`Gang startsannsynligheten med én overgang per steg.`],
r`$0{,}5\cdot p_{11}p_{12}p_{21}=0{,}5\cdot0{,}8\cdot0{,}2\cdot0{,}4=0{,}032$.`,
r`Markovegenskapen gjør multiplikasjonsregelen enkel: hver faktor avhenger bare av forrige tilstand.`);

o('n1-klasser', 1, ['treffetider', 'rekurrens'], 'Klasser og klassifisering',
r`Kjeden på $\{1,2,3,4,5\}$ har (kun) disse overgangene: $1\to2$, $1\to3$, $2\to1$, $3\to4$, $4\to3$, $4\to5$, $5\to4$. Finn de kommuniserende klassene, si hvilke som er lukkede, og klassifiser tilstandene. Hva er perioden til tilstand 3?`,
[{ l: 'Antall klasser', v: 2 }, { l: 'Periode til 3', v: 2 }],
[r`Tegn pilene. Hvem kan komme tilbake til 1?`, r`Fra $\{3,4,5\}$ går det ingen piler ut. Hva sier det?`, r`Hver retur til 3 går via 4. Er returlengdene partall?`],
r`$1\leftrightarrow2$ og $3\leftrightarrow4\leftrightarrow5$, men $3$ leder ikke til 1. Klassene er $\{1,2\}$ og $\{3,4,5\}$.

$\{1,2\}$ er ikke lukket ($1\to3$), så den er **transient**. $\{3,4,5\}$ er endelig og lukket, så den er **rekurrent** (positivt).

I $\{3,4,5\}$ veksler kjeden mellom $\{4\}$ og $\{3,5\}$ i hvert steg. Alle returlengder er partall, og 2 er mulig. Perioden er 2.`,
r`For endelige kjeder er «lukket» det samme som «rekurrent». Du trenger bare piler, ikke tall.`);

o('n1-stat2', 1, ['stasjonaer'], 'Stasjonær fordeling med to tilstander',
r`Finn den stasjonære fordelingen til $P=\begin{pmatrix}0{,}9&0{,}1\\0{,}3&0{,}7\end{pmatrix}$.`,
[{ l: 'π₁', v: .75 }, { l: 'π₂', v: .25 }],
[r`Sett strømmen fra 1 til 2 lik strømmen fra 2 til 1.`],
r`Balanse: $0{,}1\pi_1=0{,}3\pi_2$, så $\pi_1=3\pi_2$. Normering: $4\pi_2=1$. Altså $\pi=(\tfrac34,\tfrac14)$.`,
r`Med to tilstander er detaljert balanse og $\pi P=\pi$ samme ligning: det finnes bare én kant.`);

o('n1-returtid', 1, ['stasjonaer'], 'Fra stasjonær fordeling til returtid',
r`En irredusibel kjede har $\pi=(0{,}5,\ 0{,}3,\ 0{,}2)$. Hvor mange steg går det i snitt mellom to besøk i tilstand 3? Hvor mange besøk i tilstand 1 er det i snitt mellom to besøk i tilstand 3?`,
[{ l: 'm₃', v: 5 }, { l: 'Besøk i 1', v: 2.5 }],
[r`$\pi_i=1/m_i$.`, r`Mellom to besøk i $k$ er det i snitt $\pi_i/\pi_k$ besøk i $i$.`],
r`$m_3=1/0{,}2=5$. $\gamma^3_1=\pi_1/\pi_3=0{,}5/0{,}2=2{,}5$. Kontroll: $2{,}5+1{,}5+1=5$ ✓`,
r`$\pi$ er en andel av tid. Én gang per fem steg er det samme som en femdel av tiden.`);

o('n1-konv', 1, ['konvergens'], 'Konvergerer den?',
r`Kjeden på $\{1,2,3\}$ går alltid $1\to2\to3\to1$. Finnes en stasjonær fordeling? Konvergerer $p^{(n)}_{11}$? Hva skjer med andelen tid i tilstand 1?`,
[{ l: 'π₁', v: 1 / 3 }, { l: 'Periode', v: 3 }],
[r`Regn ut $p_{11}^{(n)}$ for $n=0,1,2,3,4$.`],
r`Irredusibel og endelig, så $\pi$ finnes og er entydig: $\pi=(\frac13,\frac13,\frac13)$ (dobbeltstokastisk).

$p^{(n)}_{11}=1$ når 3 deler $n$, ellers 0. Følgen konvergerer **ikke**, fordi perioden er 3.

Ergodeteoremet krever ikke aperiodisitet, så andelen tid i 1 går mot $\frac13$.`,
r`Konvergens av *fordelingen* og av *tidsgjennomsnittet* er to ulike utsagn.`);

o('n1-ruin', 1, ['treffetider'], 'Rettferdig spill',
r`Du har 30 kr og spiller om 10 kr per runde i et rettferdig spill til du har 100 kr eller 0 kr. Hva er sannsynligheten for å nå 100? Hvor mange runder varer spillet i snitt?`,
[{ l: 'P(når 100)', v: .3 }, { l: 'Forventet antall runder', v: 21 }],
[r`Regn i enheter på 10 kr: $i=3$, $N=10$.`],
r`$i/N=3/10$. Forventet varighet er $i(N-i)=3\cdot7=21$ runder.`,
r`I et rettferdig spill er forventet formue konstant: $30=100\cdot\mathbb P(\text{når }100)$.`);

o('n1-exp', 1, ['grunnlag', 'poisson'], 'Hukommelsesløs ventetid',
r`Tiden til neste jordskjelv er eksponentialfordelt med forventning 4 år. Det har ikke vært noe skjelv på 6 år. Hva er sannsynligheten for minst ett skjelv de neste 2 årene?`,
[{ l: 'Sannsynlighet', v: 1 - Math.exp(-.5) }],
[r`Spiller de 6 årene noen rolle?`, r`Raten er $\lambda=\tfrac14$ per år.`],
r`Hukommelsesløshet gir $\mathbb P(T\le8\mid T>6)=\mathbb P(T\le2)=1-e^{-2/4}=1-e^{-1/2}\approx0{,}393$.`,
r`For eksponentialfordelingen er gjenværende ventetid alltid fordelt som en helt ny ventetid.`);

o('n1-pois', 1, ['poisson'], 'Antall anrop',
r`Anrop kommer som en Poissonprosess med 3 per time. Finn sannsynligheten for (a) nøyaktig 2 anrop på en halvtime, (b) ingen anrop de neste 20 minuttene.`,
[{ l: '(a)', v: Math.exp(-1.5) * 1.5 ** 2 / 2 }, { l: '(b)', v: Math.exp(-1) }],
[r`Regn om intervallet til timer. Forventet antall er $\lambda t$.`],
r`(a) $\lambda t=1{,}5$, så $e^{-1{,}5}\frac{1{,}5^2}{2}\approx0{,}251$.

(b) $\lambda t=1$, så $e^{-1}\approx0{,}368$.`,
r`Inkrementet over et intervall av lengde $t$ er Poisson$(\lambda t)$, uansett hvor intervallet ligger.`);

o('n1-min', 1, ['poisson', 'grunnlag'], 'Hvem blir først ferdig?',
r`Anna løser en oppgave på en eksponentialfordelt tid med snitt 10 minutter, Bo med snitt 15 minutter, uavhengig. Hva er sannsynligheten for at Anna er først? Hva er forventet tid til den første er ferdig?`,
[{ l: 'P(Anna først)', v: .6 }, { l: 'Forventet tid (min)', v: 6 }],
[r`Ratene er $\tfrac1{10}$ og $\tfrac1{15}$.`],
r`Samlet rate: $\tfrac1{10}+\tfrac1{15}=\tfrac16$. $\mathbb P(\text{Anna})=\frac{1/10}{1/6}=0{,}6$. Forventet tid er 6 minutter.`,
r`Rater kan legges sammen for uavhengige eksponentialer. Forventninger kan ikke.`);

o('n1-q', 1, ['kontinuerlig'], 'Les av en generator',
r`$Q=\begin{pmatrix}-3&1&2\\2&-4&2\\0&5&-5\end{pmatrix}$. Prosessen er i tilstand 1. Hvor lenge blir den der i snitt? Hva er sannsynligheten for at neste tilstand er 3?`,
[{ l: 'Forventet opphold', v: 1 / 3 }, { l: 'P(neste er 3)', v: 2 / 3 }],
[r`Raten ut er $q_1=-q_{11}$.`],
r`$q_1=3$, så oppholdet er $\text{Exp}(3)$ med forventning $\frac13$. Neste tilstand er 3 med sannsynlighet $q_{13}/q_1=\frac23$.`,
r`Klokkene mot 2 og 3 konkurrerer. Minimum har summen av ratene, og vinneren trekkes proporsjonalt med rate.`);

o('n1-bm', 1, ['brownsk'], 'Normalfordelte inkrementer',
r`La $B$ være standard Brownsk bevegelse. Finn $\mathbb P(B_9>3)$ og $\operatorname{Cov}(B_2,B_5)$.`,
[{ l: 'P(B₉>3)', v: 1 - 0.8413447460685429 }, { l: 'Cov(B₂,B₅)', v: 2 }],
[r`Hva er standardavviket til $B_9$?`],
r`$B_9\sim N(0,9)$ har standardavvik 3, så $\mathbb P(B_9>3)=1-\Phi(1)\approx0{,}159$. $\operatorname{Cov}(B_2,B_5)=\min(2,5)=2$.`,
r`Variansen vokser lineært i tid, så standardavviket vokser som $\sqrt t$.`);

o('n1-forg', 1, ['forgrening'], 'Dør slekten ut?',
r`Antall avkom har $p_0=\tfrac12$, $p_1=\tfrac14$, $p_2=\tfrac14$. Finn forventet størrelse på generasjon 3 (start med ett individ) og utdøingssannsynligheten.`,
[{ l: 'E[X₃]', v: .75 ** 3 }, { l: 'Utdøingssannsynlighet', v: 1 }],
[r`Regn ut $\mu$ først.`],
r`$\mu=\tfrac14+\tfrac24=\tfrac34$. $\mathbb E[X_3]=\mu^3=\tfrac{27}{64}\approx0{,}422$. Siden $\mu\le1$, er utdøing sikker: $q=1$.`,
r`Når $\mu\le1$, trenger du ikke løse $G(s)=s$. Terskelteoremet gir svaret.`);

o('n1-forny', 1, ['fornyelse'], 'Langtidsrate',
r`En sensor byttes hver gang den svikter. Levetiden er uniform på $[2,6]$ måneder. Hvor mange bytter blir det i snitt per år i det lange løp?`,
[{ l: 'Bytter per år', v: 3 }],
[r`$N(t)/t\to1/\mu$.`],
r`$\mu=4$ måneder. Raten er $\tfrac14$ per måned, altså $12/4=3$ per år.`,
r`Store talls lov på mellomtidene. Bare forventningen betyr noe, ikke formen på fordelingen.`);

/* ===== Nivå 2: standardoppgaver ===== */
o('n2-stat3', 2, ['stasjonaer', 'konvergens'], 'Stasjonær fordeling og grenseverdi',
r`$$P=\begin{pmatrix}\frac12&\frac12&0\\[1mm]\frac14&\frac12&\frac14\\[1mm]0&\frac12&\frac12\end{pmatrix}$$ Finn den stasjonære fordelingen og begrunn at $\lim_np^{(n)}_{13}$ finnes. Hva er grensen?`,
[{ l: 'π₁', v: .25 }, { l: 'π₂', v: .5 }, { l: 'lim p₁₃⁽ⁿ⁾', v: .25 }],
[r`Kjeden går bare mellom naboer. Prøv detaljert balanse.`, r`For grensen trengs to egenskaper i tillegg til at $\pi$ finnes.`],
r`**Detaljert balanse:** $\tfrac12\pi_1=\tfrac14\pi_2$ og $\tfrac14\pi_2=\tfrac12\pi_3$, så $\pi_2=2\pi_1$ og $\pi_3=\pi_1$. Normering gir $\pi=(\tfrac14,\tfrac12,\tfrac14)$.

**Grensen:** Alle tilstander kommuniserer (irredusibel) og $p_{11}>0$ (aperiodisk). Konvergensteoremet gir $p^{(n)}_{13}\to\pi_3=\tfrac14$.`,
r`Nabokjeder er alltid reversible, så $\pi$ finnes med én ligning per kant.`);

o('n2-absorb', 2, ['treffetider'], 'Absorpsjon i to feller',
r`På $\{0,1,2,3\}$ er 0 og 3 absorberende, $p_{10}=0{,}3$, $p_{12}=0{,}7$, $p_{21}=0{,}4$, $p_{23}=0{,}6$. Start i 1. Finn sannsynligheten for å ende i 3 og forventet antall steg til absorpsjon.`,
[{ l: 'P(ender i 3)', v: .42 / .72 }, { l: 'Forventet antall steg', v: 1.7 / .72 }],
[r`Sett opp $h_1$ og $h_2$ med førstestegsanalyse.`, r`For tiden: $k_1=1+0{,}7k_2$, $k_2=1+0{,}4k_1$.`],
r`**Sannsynlighet:** $h_1=0{,}7h_2$ og $h_2=0{,}4h_1+0{,}6$. Altså $h_1=0{,}28h_1+0{,}42$, så $h_1=\frac{0{,}42}{0{,}72}=\frac7{12}\approx0{,}583$.

**Tid:** $k_1=1+0{,}7(1+0{,}4k_1)=1{,}7+0{,}28k_1$, så $k_1=\frac{1{,}7}{0{,}72}\approx2{,}36$.`,
r`Etter første steg starter kjeden på nytt. Det gir én ligning per transient tilstand.`);

o('n2-besok', 2, ['treffetider', 'rekurrens'], 'Antall besøk før absorpsjon',
r`Samme kjede som over: 0 og 3 absorberende, $p_{10}=0{,}3$, $p_{12}=0{,}7$, $p_{21}=0{,}4$, $p_{23}=0{,}6$. Start i 1. Finn forventet antall besøk i 1 (medregnet start) og i 2, og sannsynligheten for noen gang å komme *tilbake* til 1.`,
[{ l: 'E[besøk i 1]', v: 1 / .72 }, { l: 'E[besøk i 2]', v: .7 / .72 }, { l: 'f₁₁', v: .28 }],
[r`Regn ut $S=(I-P_T)^{-1}$ for en $2\times2$-matrise.`, r`$s_{11}=1/(1-f_{11})$.`],
r`$I-P_T=\begin{pmatrix}1&-0{,}7\\-0{,}4&1\end{pmatrix}$ med determinant $0{,}72$. Inversen er $\frac1{0{,}72}\begin{pmatrix}1&0{,}7\\0{,}4&1\end{pmatrix}$.

Altså $s_{11}=1{,}389$ og $s_{12}=0{,}972$. Summen $2{,}36$ er forventet tid til absorpsjon ✓

$f_{11}=1-1/s_{11}=0{,}28$, som også er $0{,}7\cdot0{,}4$.`,
r`Antall besøk er geometrisk fordelt fordi hvert besøk er en ny start (sterk Markov).`);

o('n2-graf', 2, ['reversibilitet', 'stasjonaer'], 'Tilfeldig gange på en graf',
r`En turist går tilfeldig langs kantene i grafen med noder A, B, C, D og kanter AB, AC, BC, CD (alle kanter fra en node like sannsynlige). Finn stasjonær fordeling i C og forventet antall steg for å komme tilbake til D.`,
[{ l: 'π(C)', v: 3 / 8 }, { l: 'Returtid til D', v: 8 }],
[r`Finn graden til hver node.`, r`$\pi_i=d_i/(2m)$.`],
r`Gradene er $d_A=2,d_B=2,d_C=3,d_D=1$, sum $8=2\cdot4$. $\pi_C=\tfrac38$, $\pi_D=\tfrac18$, så $m_D=8$.`,
r`$\pi_ip_{ij}=\frac{d_i}{2m}\cdot\frac1{d_i}=\frac1{2m}$ er likt i begge retninger på hver kant.`);

o('n2-mh', 2, ['reversibilitet'], 'Bygg en Metropolis-kjede',
r`Målfordelingen er $\pi=(0{,}1,\,0{,}3,\,0{,}6)$ på $\{1,2,3\}$. Forslag: fra 1 til 2 eller 3 med sannsynlighet $\tfrac12$ hver, og tilsvarende fra 2 og 3 til de to andre. Finn $p_{12}$, $p_{31}$ og $p_{33}$ i Metropolis-kjeden.`,
[{ l: 'p₁₂', v: .5 }, { l: 'p₃₁', v: 1 / 12 }, { l: 'p₃₃', v: 1 - 1 / 12 - .25 }],
[r`Symmetrisk forslag: aksept er $\min(1,\pi_j/\pi_i)$.`, r`$p_{33}$ samler all avvist sannsynlighet.`],
r`$p_{12}=\tfrac12\min(1,3)=\tfrac12$. $p_{31}=\tfrac12\cdot\tfrac{0{,}1}{0{,}6}=\tfrac1{12}$. $p_{32}=\tfrac12\cdot\tfrac{0{,}3}{0{,}6}=\tfrac14$. $p_{33}=1-\tfrac1{12}-\tfrac14=\tfrac23$.

Kontroll: $\pi_1p_{13}=0{,}1\cdot\tfrac12=0{,}05=0{,}6\cdot\tfrac1{12}=\pi_3p_{31}$ ✓`,
r`Aksepten justerer strømmen på hver kant så den blir $\min(\pi_iq_{ij},\pi_jq_{ji})$ i begge retninger.`);

o('n2-forg', 2, ['forgrening'], 'Utdøing med tre avkom',
r`Avkomsfordeling: $p_0=\tfrac14$, $p_3=\tfrac34$. Finn utdøingssannsynligheten når populasjonen starter med ett individ, og når den starter med to.`,
[{ l: 'Ett individ', v: (-1 + Math.sqrt(7 / 3)) / 2 }, { l: 'To individer', v: ((-1 + Math.sqrt(7 / 3)) / 2) ** 2 }],
[r`Løs $s=\tfrac14+\tfrac34s^3$. Én rot er kjent.`, r`Del $3s^3-4s+1$ på $(s-1)$.`],
r`$\mu=\tfrac94>1$. Ligningen blir $3s^3-4s+1=0$, og $(s-1)(3s^2+3s-1)=0$. Positiv rot: $s=\frac{-3+\sqrt{9+12}}6=\frac{-3+\sqrt{21}}6\approx0{,}264$.

Det er minst av røttene i $[0,1]$, så $q\approx0{,}264$. Med to individer: $q^2\approx0{,}0696$.`,
r`$s=1$ er alltid en rot. Derfor kan du alltid faktorisere og slipper å løse tredjegradsligningen.`);

o('n2-tynn', 2, ['poisson'], 'Uttynning av nettbutikk-kunder',
r`Besøkende kommer til en nettbutikk som en Poissonprosess med 20 per time. Hver kjøper med sannsynlighet 0,15, uavhengig. (a) Finn sannsynligheten for minst ett kjøp på 30 minutter. (b) Det var 10 kjøp en time. Hva er forventet antall besøkende den timen?`,
[{ l: '(a)', v: 1 - Math.exp(-1.5) }, { l: '(b)', v: 27 }],
[r`Kjøp er en Poissonprosess med rate $20\cdot0{,}15$.`, r`Er antall som *ikke* kjøpte avhengig av antall kjøp?`],
r`(a) Kjøp har rate 3 per time. $1-e^{-1{,}5}\approx0{,}777$.

(b) Ikke-kjøpere er en *uavhengig* Poissonprosess med rate 17. Forventet total er $10+17=27$.`,
r`Uavhengigheten mellom typene er det overraskende: mange kjøp sier ingenting om antall ikke-kjøp.`);

o('n2-unif', 2, ['poisson'], 'Betinget på antallet',
r`En Poissonprosess hadde 5 hendelser i $[0,10]$. Hva er sannsynligheten for at nøyaktig 2 av dem kom i $[0,4]$? Hva er forventet tidspunkt for den første?`,
[{ l: 'P(2 i [0,4])', v: 10 * .16 * .216 }, { l: 'E[J₁]', v: 10 / 6 }],
[r`Gitt $N_{10}=5$ er tidspunktene uniforme.`, r`Minimum av $n$ uniforme på $[0,t]$ har forventning $t/(n+1)$.`],
r`$N_4\mid N_{10}=5\sim\text{Bin}(5,0{,}4)$: $\binom52 0{,}4^2\,0{,}6^3=0{,}3456$.

$\mathbb E[J_1]=\int_0^{10}(1-\tfrac x{10})^5dx=\tfrac{10}6\approx1{,}67$.`,
r`Raten $\lambda$ kansellerer når vi betinger på antallet. Tidspunktene bærer ingen informasjon om $\lambda$.`);

o('n2-inhom', 2, ['poisson'], 'Varierende intensitet',
r`Kunder kommer til en kafé i åpningstiden $[0,8]$ timer med intensitet $\lambda(t)=t(8-t)$ per time. Finn forventet antall kunder på en dag, standardavviket, og sannsynligheten for ingen kunder den første timen.`,
[{ l: 'Forventet antall', v: 256 / 3 }, { l: 'Standardavvik', v: Math.sqrt(256 / 3) }, { l: 'P(ingen første time)', v: Math.exp(-11 / 3) }],
[r`$m(t)=\int_0^t\lambda(u)du$.`, r`For Poisson er varians lik forventning.`],
r`$m(t)=4t^2-\tfrac{t^3}3$. $m(8)=256-\tfrac{512}3=\tfrac{256}3\approx85{,}3$. Standardavvik $\sqrt{85{,}3}\approx9{,}24$.

$m(1)=4-\tfrac13=\tfrac{11}3$, så $\mathbb P(N_1=0)=e^{-11/3}\approx0{,}0256$.`,
r`En inhomogen Poissonprosess er en vanlig Poissonprosess på en strukket tidsakse: antallet avhenger bare av arealet under $\lambda(t)$.`);

o('n2-comp', 2, ['poisson', 'grunnlag'], 'Sammensatt skadebeløp',
r`Skader kommer med rate 4 per måned. Beløpet per skade er eksponentialfordelt med forventning 5 (tusen kr). Finn forventning og standardavvik til samlet beløp på et år.`,
[{ l: 'Forventning', v: 240 }, { l: 'Standardavvik', v: Math.sqrt(2400) }],
[r`$\mathbb E[Y^2]=\operatorname{Var}(Y)+(\mathbb EY)^2$.`],
r`$\lambda t=48$. $\mathbb E[S]=48\cdot5=240$. For eksponential med snitt 5 er $\mathbb E[Y^2]=2\cdot25=50$. $\operatorname{Var}(S)=48\cdot50=2400$ og standardavviket er $\approx49{,}0$.`,
r`Både antallet og beløpene er tilfeldige. Andremomentet fanger begge kildene til variasjon.`);

o('n2-ctstat', 2, ['kontinuerlig'], 'Stasjonær fordeling fra Q',
r`$Q=\begin{pmatrix}-2&1&1\\2&-3&1\\1&2&-3\end{pmatrix}$. Finn stasjonær fordeling og forventet returtid til tilstand 1.`,
[{ l: 'π₁', v: 7 / 16 }, { l: 'π₂', v: 5 / 16 }, { l: 'm₁', v: 8 / 7 }],
[r`Én ligning per kolonne: $\pi Q=0$.`, r`$m_i=1/(q_i\pi_i)$.`],
r`Kolonne 2: $\pi_1-3\pi_2+2\pi_3=0$. Kolonne 3: $\pi_1+\pi_2-3\pi_3=0$.

Trekk fra: $-4\pi_2+5\pi_3=0$, så $\pi_2=\tfrac54\pi_3$ og $\pi_1=3\pi_3-\tfrac54\pi_3=\tfrac74\pi_3$. Normering: $\pi_3(\tfrac74+\tfrac54+1)=4\pi_3=1$.

$\pi=(\tfrac7{16},\tfrac5{16},\tfrac4{16})$. Kontroll i kolonne 1: $-14+10+4=0$ ✓

$m_1=\frac1{2\cdot7/16}=\frac87$.`,
r`$\pi Q=0$ sier at strømmen inn til hver tilstand er lik strømmen ut.`);

o('n2-mm1', 2, ['fodselsdod'], 'En M/M/1-kø',
r`Kunder kommer med rate 6 per time, og betjening tar i snitt 8 minutter (eksponentialfordelt), én betjent. Finn andel ledig tid, forventet antall i systemet, og forventet tid en kunde *venter i kø* før betjening (minutter).`,
[{ l: 'Andel ledig', v: .2 }, { l: 'L', v: 4 }, { l: 'Wq (min)', v: 32 }],
[r`$\mu=60/8=7{,}5$ per time.`, r`$W=\frac1{\mu-\lambda}$, og $W_q=W-\frac1\mu$.`],
r`$\rho=6/7{,}5=0{,}8$. $\pi_0=0{,}2$. $L=0{,}8/0{,}2=4$. $W=\frac1{1{,}5}$ time $=40$ min. $W_q=40-8=32$ min.

Kontroll med Little: $L_q=\rho^2/(1-\rho)=3{,}2=6\cdot\frac{32}{60}$ ✓`,
r`$L=\rho/(1-\rho)$ eksploderer når $\rho\to1$. En kø med 80 % belastning har allerede i snitt fire i systemet.`);

o('n2-mminf', 2, ['fodselsdod'], 'Selvbetjent parkering',
r`Biler kommer til en stor parkeringsplass (alltid ledig plass) med 12 per time og står i snitt 1,5 timer, eksponentialfordelt. Hvilken stasjonær fordeling har antall biler? Finn forventningen og sannsynligheten for at plassen er helt tom.`,
[{ l: 'Forventet antall', v: 18 }, { l: 'P(tom)', v: Math.exp(-18), tol: 1e-9 }],
[r`Hver bil forlater plassen uavhengig: $\mu_n=n\mu$.`],
r`Dette er M/M/$\infty$ med $\lambda=12$, $\mu=\tfrac23$. Rekursjonen $\pi_{n+1}=\frac{\lambda}{(n+1)\mu}\pi_n$ gir $\pi_n=\pi_0\frac{18^n}{n!}$, altså Poisson(18). $\pi_0=e^{-18}\approx1{,}5\cdot10^{-8}$.`,
r`Rekken $\sum\frac{(\lambda/\mu)^n}{n!}$ konvergerer alltid. Derfor finnes likevekten uten noe krav på $\lambda$ og $\mu$.`);

o('n2-lager', 2, ['lagerstyring'], 'Lager med kapasitet 1',
r`Et lager har kapasitet $c=1$. Etterspørselen per dag er $D\in\{0,1,2\}$ med sannsynlighet $\tfrac12,\tfrac14,\tfrac14$. Lageret fylles når det er tomt. Finn $g(0)$ (andel dager med påfyll) og $f(0)$ (snitt udekket etterspørsel per dag).`,
[{ l: 'g(0)', v: .5 }, { l: 'f(0)', v: .25 }],
[r`Fra begge tilstander starter dagen med 1 enhet.`],
r`Uansett om vi er i 0 (fylles til 1) eller i 1, starter dagen med 1 vare. $X_{n+1}=(1-D)^+$ er 1 med sannsynlighet $\tfrac12$ og 0 med $\tfrac12$. Altså $\pi=(\tfrac12,\tfrac12)$ og $g(0)=\tfrac12$.

$\mathbb E[(D-1)^+]=\tfrac14$, så $f(0)=\tfrac14$.`,
r`Når alle radene i $P$ er like, er $X_n$ uavhengige og $\pi$ er lik raden.`);

o('n2-bm', 2, ['brownsk'], 'Betinging og maksimum',
r`La $B$ være standard Brownsk bevegelse. Finn (a) $\mathbb P(B_3\lt0\mid B_1=1)$, (b) $\mathbb P(\max_{s\le4}B_s\ge2)$, (c) $\operatorname{Var}(B_1\mid B_4=2)$.`,
[{ l: '(a)', v: 0.23975006109347669 }, { l: '(b)', v: 2 * (1 - 0.8413447460685429) }, { l: '(c)', v: .75 }],
[r`(a) Skriv $B_3=B_1+(B_3-B_1)$.`, r`(b) Refleksjonsprinsippet.`, r`(c) Brownsk bro: $s(1-s/t)$.`],
r`(a) Inkrementet er $N(0,2)$ og må være under $-1$: $\Phi(-1/\sqrt2)=\Phi(-0{,}707)\approx0{,}240$.

(b) $2(1-\Phi(2/2))=2\cdot0{,}1587\approx0{,}317$.

(c) $1\cdot(1-\tfrac14)=\tfrac34$. (Verdien $B_4=2$ påvirker bare forventningen, som er $\tfrac12$.)`,
r`Alle tre bruker samme grep: del banen i uavhengige biter.`);

o('n2-forny', 2, ['fornyelse'], 'Taxiens døgn',
r`En taxisjåfør venter på en kunde i snitt 12 minutter og kjører så en tur på i snitt 18 minutter, uavhengig fra runde til runde. En tur gir i snitt 240 kr. Hva tjener sjåføren per time i det lange løp, og hvor stor andel av tiden er bilen opptatt?`,
[{ l: 'Kr per time', v: 480 }, { l: 'Andel opptatt', v: .6 }],
[r`Én syklus er venting + tur.`, r`Fornyelsesbelønning: $\mathbb E[R]/\mathbb E[\tau]$.`],
r`Syklusen er i snitt 30 minutter $=0{,}5$ time. Inntekt: $240/0{,}5=480$ kr per time. Med «belønning = kjøretid» får vi andelen $18/30=0{,}6$.`,
r`Fornyelsesbelønning krever ingen fordelingsantakelser, bare forventninger.`);

/* ===== Nivå 3: krevende ===== */
o('n3-monster', 3, ['treffetider', 'grunnlag'], 'Vent på mønsteret',
r`En rettferdig mynt kastes til mønsteret **KKK** (tre kron på rad) dukker opp. Finn forventet antall kast. Finn også forventet antall kast til **KMK**.`,
[{ l: 'KKK', v: 14 }, { l: 'KMK', v: 10 }],
[r`Tilstanden er hvor mye av mønsteret du har fått til nå.`, r`For KMK: hvis du står på «K» og får K, står du fortsatt på «K», ikke på null.`],
r`**KKK.** Tilstand = antall K på rad. $k_0=1+\tfrac12k_1+\tfrac12k_0$, $k_1=1+\tfrac12k_2+\tfrac12k_0$, $k_2=1+\tfrac12k_0$. Innsetting: $k_1=\tfrac32+\tfrac34k_0$ og $k_0=2+k_1=\tfrac72+\tfrac34k_0$, så $k_0=14$.

**KMK.** Tilstander $\emptyset$, K, KM. $k_\emptyset=1+\tfrac12k_K+\tfrac12k_\emptyset$, $k_K=1+\tfrac12k_K+\tfrac12k_{KM}$ (K igjen: fortsatt K), $k_{KM}=1+\tfrac12\cdot0+\tfrac12k_\emptyset$ (M: tilbake til start).

$k_\emptyset=2+k_K$, $k_K=2+k_{KM}=3+\tfrac12k_\emptyset$. Altså $k_\emptyset=5+\tfrac12k_\emptyset=10$.`,
r`Begge mønstrene har sannsynlighet $\tfrac18$ i et gitt vindu, men KKK overlapper mer med seg selv. Treffene kommer da i klynger, og ventetiden til det første blir lengre.`);

o('n3-lukket', 3, ['rekurrens', 'stasjonaer'], 'En uendelig kjede med tilbakefall',
r`På $\{0,1,2,\dots\}$ er $p_{i,i+1}=\tfrac{1}{2}$ og $p_{i,0}=\tfrac12$ for alle $i\ge0$. Vis at kjeden er positivt rekurrent, og finn $\pi_2$ og forventet returtid til 2.`,
[{ l: 'π₂', v: 1 / 8 }, { l: 'm₂', v: 8 }],
[r`Hva er fordelingen til $T_0$ fra 0?`, r`$\pi_{i}=\tfrac12\pi_{i-1}$ for $i\ge1$.`],
r`Fra 0 er hvert steg en retur til 0 med sannsynlighet $\tfrac12$, uansett posisjon. $T_0$ er geometrisk med $p=\tfrac12$, så $\mathbb P_0(T_0<\infty)=1$ og $m_0=2<\infty$. Kjeden er irredusibel, så alle tilstander er positivt rekurrente.

Kolonne $i\ge1$: $\pi_i=\tfrac12\pi_{i-1}$. Kolonne 0: $\pi_0=\tfrac12\sum\pi_i=\tfrac12$. Altså $\pi_i=2^{-(i+1)}$, $\pi_2=\tfrac18$ og $m_2=8$.`,
r`Positiv rekurrens må bare vises for *én* tilstand. Velg den enkleste.`);

o('n3-ehrenfest', 3, ['reversibilitet', 'stasjonaer', 'konvergens'], 'Ehrenfests urnemodell',
r`$N$ partikler er fordelt på to beholdere. I hvert steg velges én partikkel tilfeldig og flyttes til den andre beholderen. $X_n$ er antall i den første. Finn den stasjonære fordelingen for generell $N$. For $N=6$: hva er forventet returtid til tilstand 0? Konvergerer $p^{(n)}_{ij}$?`,
[{ l: 'Returtid til 0 (N=6)', v: 64 }, { l: 'Periode', v: 2 }],
[r`$p_{i,i+1}=\frac{N-i}N$, $p_{i,i-1}=\frac iN$. Prøv detaljert balanse.`, r`$\pi_{i+1}/\pi_i=\frac{N-i}{i+1}$. Kjenner du igjen forholdet?`],
r`Detaljert balanse: $\pi_i\frac{N-i}N=\pi_{i+1}\frac{i+1}N$, så $\frac{\pi_{i+1}}{\pi_i}=\frac{N-i}{i+1}=\binom N{i+1}/\binom Ni$. Derfor er $\pi_i=\binom Ni2^{-N}$, altså Bin$(N,\frac12)$.

$m_0=1/\pi_0=2^6=64$.

Hvert steg endrer pariteten til $X_n$, så perioden er 2 og $p^{(n)}_{ij}$ konvergerer **ikke**. Tidsgjennomsnittene gjør det.`,
r`Hver partikkel er for seg en symmetrisk totilstandskjede, og likevekten er $N$ uavhengige myntkast.`);

o('n3-trace', 3, ['rekurrens', 'markovkjeder'], 'Kjeden sett gjennom et vindu',
r`La $(X_n)$ være irredusibel og rekurrent på $I$, og $J\subset I$ ikke-tom. La $Y_m$ være verdien ved det $m$-te besøket i $J$. Vis at $(Y_m)$ er en Markovkjede på $J$, og uttrykk overgangsmatrisen ved $P$. Bruk den på $P=\begin{pmatrix}0&\frac12&\frac12\\\frac14&\frac12&\frac14\\1&0&0\end{pmatrix}$ med $J=\{1,2\}$ og oppgi $\tilde p_{11}$ og $\tilde p_{21}$.`,
[{ l: 'p̃₁₁', v: .5 }, { l: 'p̃₂₁', v: .5 }],
[r`Besøkstidene i $J$ er stoppetider.`, r`$\tilde p_{ij}=p_{ij}+\sum_{k\notin J}p_{ik}\,\mathbb P_k(\text{går inn i }J\text{ i }j)$.`],
r`Sett $T_0=\inf\{n\ge0:X_n\in J\}$ og $T_{m+1}=\inf\{n>T_m:X_n\in J\}$. Dette er endelige stoppetider (rekurrens), og $Y_m=X_{T_m}$. Sterk Markov ved $T_m$: gitt $Y_m=i$ er $(X_{T_m+n})_n$ Markov$(\delta_i,P)$ og uavhengig av $X_0,\dots,X_{T_m}$, som bestemmer $Y_0,\dots,Y_m$. Derfor er
$$\mathbb P(Y_{m+1}=j\mid Y_0,\dots,Y_m=i)=\mathbb P_i(X_{T}=j)=:\tilde p_{ij},\quad T=\inf\{n\ge1:X_n\in J\}.$$
Betinging på første steg gir $\tilde p_{ij}=p_{ij}+\sum_{k\notin J}p_{ik}h_k^j$, der $h_k^j=\mathbb P_k(\text{første treff i }J\text{ er }j)$ er minste ikke-negative løsning av $h_k^j=p_{kj}+\sum_{l\notin J}p_{kl}h^j_l$.

**Eksempel:** fra 3 går kjeden rett til 1, så $h_3^1=1$. $\tilde p_{11}=0+\tfrac12=\tfrac12$ og $\tilde p_{21}=\tfrac14+\tfrac14=\tfrac12$.`,
r`Den sterke Markovegenskapen lar oss starte på nytt ved tilfeldige tidspunkter, så lenge de er stoppetider.`);

o('n3-coupon', 3, ['treffetider', 'grunnlag'], 'Samlebilder',
r`Det finnes $N=5$ ulike samlebilder. Hver pakke gir ett tilfeldig. Modeller som en Markovkjede og finn forventet antall pakker for å få alle. Hva er variansen?`,
[{ l: 'Forventning', v: 5 * (1 + 1 / 2 + 1 / 3 + 1 / 4 + 1 / 5) }, { l: 'Varians', v: 25 * (1 + 1 / 4 + 1 / 9 + 1 / 16 + 1 / 25) - 5 * (1 + 1 / 2 + 1 / 3 + 1 / 4 + 1 / 5) }],
[r`$X_n$ = antall ulike så langt. Hva er sannsynligheten for å gå fra $i$ til $i+1$?`, r`Oppholdstiden i $i$ er geometrisk med $p=\frac{5-i}5$.`],
r`$p_{i,i+1}=\frac{5-i}5$, $p_{ii}=\frac i5$. Tiden i $i$ er geometrisk med forventning $\frac5{5-i}$, og tidene er uavhengige.

$\mathbb E=5(\tfrac15+\tfrac14+\tfrac13+\tfrac12+1)=\tfrac{137}{12}\approx11{,}42$.

Varians for geometrisk er $\frac{1-p}{p^2}=\frac1{p^2}-\frac1p$. Summen er $25(1+\tfrac14+\tfrac19+\tfrac1{16}+\tfrac1{25})-\tfrac{137}{12}\approx36{,}59-11{,}42=25{,}17$.`,
r`Kjeden går bare oppover, så treffetiden er en sum av uavhengige oppholdstider. Da kan både forventning og varians legges sammen.`);

o('n3-tandem', 3, ['fodselsdod', 'poisson'], 'Sikkerhetskontroll i to trinn',
r`Passasjerer kommer til skranke 1 med rate 2 per minutt (M/M/1, $\mu_1=3$). En fjerdedel sendes videre til skranke 2, der det også kommer andre passasjerer direkte med rate 0,5 per minutt ($\mu_2=1{,}5$). Alt er i likevekt og uavhengig. (a) Hvilken prosess er tilstrømningen til skranke 2? Oppgi raten. (b) Andel tid begge er ledige samtidig. (c) Forventet antall personer i hele systemet.`,
[{ l: '(a) rate', v: 1 }, { l: '(b)', v: 1 / 9 }, { l: '(c)', v: 4 }],
[r`Burke: hva slags prosess er avgangene fra skranke 1?`, r`Uttynning, så superposisjon.`, r`Produktform.`],
r`(a) Etter Burke er avgangene fra skranke 1 en Poissonprosess med rate 2. Uttynning gir Poisson med rate $2\cdot\tfrac14=0{,}5$. Superposisjon med den uavhengige direkte strømmen gir en **Poissonprosess med rate 1**.

(b) $\rho_1=\tfrac23$, $\rho_2=\frac1{1{,}5}=\tfrac23$. Produktform: $\pi(0,0)=(1-\rho_1)(1-\rho_2)=\tfrac13\cdot\tfrac13=\tfrac19$.

(c) $\frac{\rho_1}{1-\rho_1}+\frac{\rho_2}{1-\rho_2}=2+2=4$.`,
r`Reversibilitet gjør at utstrømningen fra en M/M/1-kø er like «ren» som innstrømningen. Derfor kan køene analyseres hver for seg.`);

o('n3-kolm', 3, ['kontinuerlig'], 'Løs foroverligningen',
r`En lysdiode går fra PÅ (0) til AV (1) med rate 2 og tilbake med rate 3. Sett opp foroverligningen for $p_{01}(t)$, løs den, og finn forventet total tid i AV i løpet av $[0,1]$ når dioden starter PÅ.`,
[{ l: 'p₀₁(0,2)', v: .4 * (1 - Math.exp(-1)) }, { l: 'E[tid AV i [0,1]]', v: .4 - .08 * (1 - Math.exp(-5)) }],
[r`$p_{01}'=2p_{00}-3p_{01}$ og $p_{00}=1-p_{01}$.`, r`Forventet tid i 1 er $\int_0^1p_{01}(t)dt$.`],
r`$p_{01}'=2(1-p_{01})-3p_{01}=2-5p_{01}$, $p_{01}(0)=0$. Løsning: $p_{01}(t)=\tfrac25(1-e^{-5t})$. $p_{01}(0{,}2)=0{,}4(1-e^{-1})\approx0{,}253$.

$\mathbb E\int_0^1\mathbf 1_{\{X_t=1\}}dt=\int_0^1p_{01}(t)dt=\tfrac25\left(1-\tfrac{1-e^{-5}}5\right)=0{,}4-0{,}08(1-e^{-5})\approx0{,}321$.`,
r`Forventet tid i en tilstand er integralet av sannsynligheten for å være der. Forventning og integral kan bytte plass fordi integranden er ikke-negativ.`);

o('n3-bdruin', 3, ['fodselsdod', 'treffetider'], 'Busy period',
r`I en M/M/1-kø med $\lambda=2$, $\mu=5$ kommer det en kunde til et tomt system. Finn forventet tid til systemet er tomt igjen, og forventet antall kunder som betjenes i perioden.`,
[{ l: 'Forventet tid', v: 1 / 3 }, { l: 'Antall kunder', v: 5 / 3 }],
[r`La $k$ være forventet tid for å gå ett nivå ned. Den er lik fra alle nivåer.`, r`$k=\frac1{\lambda+\mu}+\frac\lambda{\lambda+\mu}\cdot2k$.`],
r`Fra 1: etter snitt $\frac1{\lambda+\mu}$ skjer noe. Med sannsynlighet $\frac\mu{\lambda+\mu}$ er vi i 0, ellers i 2, og må ned to nivåer ($2k$). Da er $k(\lambda+\mu)=1+2\lambda k$, så $k=\frac1{\mu-\lambda}=\tfrac13$.

**Antall betjente** $n$: tenk på hver kunde som en forelder, og de som kommer i dennes betjeningstid som barn (forgrening med $\mu_{\text{barn}}=\lambda/\mu$). Totalt antall er $\sum_k(\lambda/\mu)^k=\frac1{1-\rho}=\tfrac53$. Kontroll: $\tfrac53\cdot\tfrac15=\tfrac13$ ✓`,
r`En køs travle periode er en forgreningsprosess. $\rho\lt1$ er nøyaktig betingelsen $\mu_{\text{barn}}<1$.`);

o('n3-forgtot', 3, ['forgrening', 'grunnlag'], 'Geometrisk avkom',
r`Avkomsfordelingen er $p_k=\tfrac13\left(\tfrac23\right)^k$, $k=0,1,\dots$ Finn $G(s)$, utdøingssannsynligheten, og sannsynligheten for at populasjonen er utdødd innen generasjon 2.`,
[{ l: 'q', v: .5 }, { l: 'P(X₂=0)', v: 3 / 7 }],
[r`$G(s)$ er en geometrisk rekke.`, r`$q_2=G(G(0))$.`],
r`$G(s)=\tfrac13\sum(\tfrac23s)^k=\frac{1}{3-2s}$. $\mu=G'(1)=\frac{2}{(3-2)^2}=2>1$.

$s=\frac1{3-2s}\iff2s^2-3s+1=0\iff(2s-1)(s-1)=0$. Altså $q=\tfrac12$.

$q_1=G(0)=\tfrac13$, $q_2=\frac1{3-2/3}=\tfrac37\approx0{,}429$.`,
r`Iterasjonen $q_{n+1}=G(q_n)$ kryper oppover mot den minste roten: $0,\ \tfrac13,\ \tfrac37,\ \tfrac7{15},\dots\to\tfrac12$.`);

o('n3-bmdrift', 3, ['brownsk', 'treffetider'], 'Stopp-tap og gevinst',
r`En posisjon utvikler seg som standard Brownsk bevegelse uten drift. Du selger når den når $+3$ eller $-1$. Finn sannsynligheten for gevinst og forventet tid til salg. Anta så drift $\mu=0{,}5$ og $\sigma=1$. Hva blir gevinstsannsynligheten?`,
[{ l: 'P(gevinst), uten drift', v: .25 }, { l: 'Forventet tid', v: 3 }, { l: 'P(gevinst), med drift', v: (1 - Math.E) / (Math.exp(-3) - Math.E) }],
[r`$a=3$, $b=1$.`, r`Med drift: $2\mu/\sigma^2=1$.`],
r`Uten drift: $\frac b{a+b}=\tfrac14$ og $\mathbb E[T]=ab=3$.

Med drift: $\frac{1-e^{1}}{e^{-3}-e^{1}}=\frac{-1{,}718}{-2{,}668}\approx0{,}644$.`,
r`Dette er spillerens ruin i grensen med svært små skritt.`);

o('n3-insp', 3, ['fornyelse', 'poisson'], 'Bussparadokset',
r`Halvparten av bussene kommer 5 minutter etter forrige, den andre halvparten 15 minutter etter, uavhengig. Du kommer på et tilfeldig tidspunkt. Finn forventet ventetid og sannsynligheten for at du lander i et 15-minuttersintervall.`,
[{ l: 'Forventet ventetid', v: 6.25 }, { l: 'P(langt intervall)', v: .75 }],
[r`Hvor stor andel av *tidslinjen* dekkes av lange intervaller?`, r`$\mathbb E[\tau^2]/(2\mathbb E[\tau])$.`],
r`Lange intervaller dekker $\frac{15}{5+15}=\tfrac34$ av tiden. Ventetiden er da uniform på $[0,15]$ (snitt 7,5), ellers uniform på $[0,5]$ (snitt 2,5). Totalt $\tfrac34\cdot7{,}5+\tfrac14\cdot2{,}5=6{,}25$.

Formel: $\mathbb E[\tau^2]=\frac{25+225}2=125$ og $\frac{125}{2\cdot10}=6{,}25$ ✓`,
r`Du er mer sannsynlig til å treffe et langt intervall. Derfor er ventetiden mer enn halve snittet på 10 minutter.`);

o('n3-ruinbold', 3, ['treffetider'], 'Alt på rødt',
r`Du har 2 kr og vil ha 10 kr. I hver runde satser du alt du har, eller akkurat det som mangler hvis det er mindre. Du vinner hver runde med sannsynlighet $p=0{,}4$. Finn sannsynligheten for å nå 10 kr, og sammenlign med å satse 1 kr hver gang.`,
[{ l: 'P(dristig)', v: (.4 ** 3 + .4 ** 3 * .6) / (1 - .4 ** 2 * .6 ** 2) }, { l: 'P(forsiktig)', v: (1 - 1.5 ** 2) / (1 - 1.5 ** 10) }],
[r`Mulige formuer: 0, 2, 4, 8, 6, 10. Fra 8 satser du 2, fra 6 satser du 4.`, r`$h_2=ph_4$, $h_4=ph_8$, $h_8=p+qh_6$, $h_6=p+qh_2$.`],
r`Overganger: $2\to4$ eller $0$. $4\to8$ eller $0$. $8\to10$ eller $6$. $6\to10$ eller $2$.

$h_2=p\cdot h_4=p^2h_8=p^2(p+q(p+qh_2))=p^3+p^3q+p^2q^2h_2$.

$h_2=\frac{p^3(1+q)}{1-p^2q^2}=\frac{0{,}064\cdot1{,}6}{1-0{,}0576}=\frac{0{,}1024}{0{,}9424}\approx0{,}1087$.

Forsiktig: $r=q/p=1{,}5$, $\frac{1-1{,}5^2}{1-1{,}5^{10}}\approx0{,}0221$.`,
r`Når spillet er ufordelaktig, gir mange små runder store talls lov tid til å virke mot deg. Få, store innsatser er best.`);

o('n3-genetikk', 3, ['treffetider', 'konvergens', 'markovkjeder'], 'Arv i en liten populasjon',
r`En populasjon har $m=4$ gener, hvert av type A eller B. I neste generasjon trekkes hvert av de 4 genene uavhengig med tilbakelegging fra forrige. $X_n$ = antall A-gener, $X_0=1$. Finn $\mathbb E[X_{10}]$, sannsynligheten for at A til slutt tar over, og $\operatorname{Var}(X_1)$.`,
[{ l: 'E[X₁₀]', v: 1 }, { l: 'P(A tar over)', v: .25 }, { l: 'Var(X₁)', v: .75 }],
[r`$X_{n+1}\mid X_n=i\sim\text{Bin}(m,i/m)$.`, r`Forventningen er konstant. Hva må den være i grensen?`],
r`$\mathbb E[X_{n+1}\mid X_n]=m\cdot\frac{X_n}m=X_n$, så $\mathbb E[X_n]=1$ for alle $n$.

0 og 4 er absorberende, 1, 2, 3 er transiente. Altså $X_n\to X_\infty\in\{0,4\}$ med sannsynlighet 1. $X_n$ er begrenset av 4, så forventningene konvergerer også: $1=\mathbb E[X_\infty]=4\,\mathbb P(X_\infty=4)$. Sannsynligheten er $\tfrac14$.

$X_1\sim\text{Bin}(4,\tfrac14)$ har varians $4\cdot\tfrac14\cdot\tfrac34=\tfrac34$.`,
r`Bevart forventning (martingalegenskap) erstatter et ligningssystem. Samme argument gir $i/N$ i rettferdig ruin.`);

/* ===== Nivå 4: eksamenstrening ===== */
o('n4-diskret', 4, ['treffetider', 'rekurrens', 'stasjonaer', 'konvergens'], 'Fullstendig analyse av en kjede',
r`En Markovkjede på $\{1,2,3,4\}$ har
$$P=\begin{pmatrix}\frac14&\frac14&\frac12&0\\[1mm]\frac12&0&0&\frac12\\[1mm]0&0&\frac13&\frac23\\[1mm]0&0&\frac12&\frac12\end{pmatrix}.$$
**a)** Finn klassene og klassifiser tilstandene. **b)** Finn alle stasjonære fordelinger. **c)** Finn $\lim_np^{(n)}_{13}$ og begrunn. **d)** Finn forventet tid fra 1 til kjeden når $\{3,4\}$. **e)** Finn sannsynligheten for at kjeden fra 1 går inn i $\{3,4\}$ via tilstand 3.`,
[{ l: 'b) π₃', v: 3 / 7 }, { l: 'c)', v: 3 / 7 }, { l: 'd)', v: 2 }, { l: 'e)', v: .8 }],
[r`a) Lukket og endelig = rekurrent.`, r`b) Transiente tilstander får vekt 0.`, r`d) $k_1=1+\tfrac14k_1+\tfrac14k_2$, $k_2=1+\tfrac12k_1$.`, r`e) Førstestegsanalyse der inngang i 4 gir verdi 0.`],
r`**a)** $1\leftrightarrow2$, $3\leftrightarrow4$. $\{1,2\}$ er ikke lukket ⇒ transient. $\{3,4\}$ er endelig og lukket ⇒ positivt rekurrent.

**b)** $\pi_1=\pi_2=0$ og $\tfrac23\pi_3=\tfrac12\pi_4$, så $\pi_4=\tfrac43\pi_3$. Normering: $\pi=(0,0,\tfrac37,\tfrac47)$. Entydig fordi det bare er én lukket klasse.

**c)** Kjeden når $\{3,4\}$ med sannsynlighet 1 (endelig, transiente tilstander forlates). I klassen er den irredusibel og aperiodisk ($p_{33}>0$). Altså $p^{(n)}_{13}\to1\cdot\pi_3=\tfrac37$.

**d)** $k_1=1+\tfrac14k_1+\tfrac14(1+\tfrac12k_1)=\tfrac54+\tfrac38k_1$, så $\tfrac58k_1=\tfrac54$ og $k_1=2$.

**e)** $h_1=\tfrac14h_1+\tfrac14h_2+\tfrac12$ og $h_2=\tfrac12h_1$. Da er $\tfrac58h_1=\tfrac12$, $h_1=\tfrac45$.`,
r`Eksamensoppgaver av denne typen går alltid i samme rekkefølge: struktur, likevekt, konvergens, treffetider. Hvert svar bygger på det forrige.`);

o('n4-aksje', 4, ['treffetider', 'markovkjeder'], 'Kurs med konkurs',
r`En aksjekurs tar verdier i $\{0,1,2,3\}$ og endres ukentlig. 0 er absorberende (konkurs). Fra 1: til 0 med $\tfrac14$, til 2 med $\tfrac34$. Fra 2: til 1 med $\tfrac12$, til 3 med $\tfrac12$. Fra 3: til 2 med sannsynlighet 1. **a)** Vis at konkurs er sikker. **b)** Finn forventet antall uker til konkurs fra 2. **c)** Du kjøper ved kurs 2 og selger første gang kursen er 3, hvis det skjer. Hva er sannsynligheten for at du får solgt? **d)** Finn forventet kurs to uker etter at den er 1.`,
[{ l: 'b)', v: 16 }, { l: 'c)', v: .8 }, { l: 'd)', v: 1.5 }],
[r`a) Endelig kjede, én lukket klasse.`, r`b) $k_3=1+k_2$ og $k_1=1+\tfrac34k_2$.`, r`c) $h_3=1$, $h_0=0$.`],
r`**a)** $\{1,2,3\}$ kommuniserer, men er ikke lukket ($1\to0$), så de er transiente. En endelig kjede forlater de transiente tilstandene med sannsynlighet 1, og eneste lukkede klasse er $\{0\}$.

**b)** $k_2=1+\tfrac12k_1+\tfrac12k_3=1+\tfrac12(1+\tfrac34k_2)+\tfrac12(1+k_2)=2+\tfrac78k_2$. Altså $k_2=16$ uker.

**c)** $h_1=\tfrac34h_2$ og $h_2=\tfrac12h_1+\tfrac12=\tfrac38h_2+\tfrac12$. Altså $h_2=\tfrac45$.

**d)** Fra 1 etter to uker: 0 med $\tfrac14$ (går dit og blir), 1 med $\tfrac34\cdot\tfrac12=\tfrac38$, 3 med $\tfrac38$. Forventning: $\tfrac38+\tfrac98=\tfrac32$.`,
r`Del c er en treffsannsynlighet der «målet» og «fella» velges etter spørsmålet: du kan gjøre 3 absorberende uten å endre svaret.`);

o('n4-lager', 4, ['lagerstyring', 'stasjonaer', 'konvergens'], 'Velg beste lagerregel',
r`Et verksted har plass til $c=2$ motorer. Ukentlig etterspørsel er $D\in\{0,1,2\}$ med sannsynligheter $\tfrac12,\tfrac14,\tfrac14$. Når beholdningen ved ukeslutt er $\le m$, fylles lageret til 2. **a)** Sett opp $P$ for $m=0$ og $m=1$. **b)** Finn de stasjonære fordelingene. **c)** Finn $g(m)$ og $f(m)$. **d)** Et påfyll koster 2. For hvilke tapskostnader $b$ per enhet er $m=1$ best?`,
[{ l: 'c) g(0)', v: 1 / 3 }, { l: 'c) f(0)', v: 1 / 12 }, { l: 'c) g(1)', v: .5 }, { l: 'd) b større enn', v: 4 }],
[r`Etter påfyll er raden $(\tfrac14,\tfrac14,\tfrac12)$ for tilstandene 0, 1, 2.`, r`For $m=0$: fra 1 er $X=(1-D)^+$.`, r`Fra full beholdning tapes ingenting, siden $D\le2$.`],
r`**a)** Fra full beholdning: 0 med $\tfrac14$, 1 med $\tfrac14$, 2 med $\tfrac12$. Fra 1 uten påfyll: 1 med $\tfrac12$, 0 med $\tfrac12$.
$$P^{(0)}=\begin{pmatrix}\frac14&\frac14&\frac12\\[1mm]\frac12&\frac12&0\\[1mm]\frac14&\frac14&\frac12\end{pmatrix},\qquad P^{(1)}=\begin{pmatrix}\frac14&\frac14&\frac12\\[1mm]\frac14&\frac14&\frac12\\[1mm]\frac14&\frac14&\frac12\end{pmatrix}.$$
**b)** For $m=0$: siste kolonne gir $\pi_2=\tfrac12\pi_0+\tfrac12\pi_2$, så $\pi_2=\pi_0$. Midterste gir $\tfrac12\pi_1=\tfrac14(\pi_0+\pi_2)$, så $\pi_1=\pi_0$. Altså $\pi^{(0)}=(\tfrac13,\tfrac13,\tfrac13)$. For $m=1$: $\pi^{(1)}=(\tfrac14,\tfrac14,\tfrac12)$.

**c)** $g(0)=\pi_0=\tfrac13$. Tap skjer bare fra beholdning 1 med $D=2$: $f(0)=\tfrac13\cdot\tfrac14=\tfrac1{12}$. $g(1)=\tfrac14+\tfrac14=\tfrac12$ og $f(1)=0$.

**d)** Kostnad: $m=0$ gir $\tfrac23+\tfrac b{12}$, $m=1$ gir $1$. $m=1$ er best når $\tfrac b{12}>\tfrac13$, altså $b>4$.`,
r`Ergodeteoremet gjør om langtidskostnaden til en forventning under $\pi$. Resten er sammenligning av to tall.`);

o('n4-fiske', 4, ['poisson', 'grunnlag'], 'To strømmer og en sum',
r`Et varslingssystem mottar alvorlige alarmer med rate 1 per time og falske med rate 5 per time, som uavhengige Poissonprosesser. **a)** Forventet ventetid (minutter) på første alarm, og sannsynligheten for at den er falsk. **b)** Sannsynligheten for at de tre første alle er falske. **c)** Håndteringstiden for en alvorlig alarm har forventning 30 min og standardavvik 10, for en falsk forventning 4 og standardavvik 3. Finn forventning og standardavvik for håndteringstiden til en tilfeldig alarm. **d)** Finn forventning og standardavvik til samlet håndteringstid for alarmer mottatt i løpet av 8 timer.`,
[{ l: 'a) minutter', v: 10 }, { l: 'b)', v: 125 / 216 }, { l: 'c) forventning', v: 50 / 6 }, { l: 'c) st.avvik', v: Math.sqrt(1125 / 6 - (50 / 6) ** 2) }, { l: 'd) forventning', v: 400 }, { l: 'd) st.avvik', v: Math.sqrt(48 * 1125 / 6) }],
[r`a) Superposisjon med rate 6 per time.`, r`c) Regn ut $\mathbb E[Z^2]$ som en blanding av andremomentene.`, r`d) Sammensatt Poisson: varians $\lambda t\,\mathbb E[Z^2]$.`],
r`**a)** Samlet rate 6 per time gir snitt 10 minutter. $\mathbb P(\text{falsk})=\tfrac56$.

**b)** Typene er uavhengige: $(\tfrac56)^3=\tfrac{125}{216}\approx0{,}579$.

**c)** $\mathbb E[Z]=\tfrac16\cdot30+\tfrac56\cdot4=\tfrac{50}6\approx8{,}33$. Andremomenter: $30^2+10^2=1000$ og $4^2+3^2=25$. $\mathbb E[Z^2]=\tfrac{1000+125}6=187{,}5$. $\operatorname{Var}(Z)=187{,}5-69{,}44=118{,}06$, standardavvik $10{,}87$.

**d)** Merket Poissonprosess med uavhengige merker er sammensatt Poisson med $\lambda t=48$: $\mathbb E=48\cdot\tfrac{50}6=400$ min, $\operatorname{Var}=48\cdot187{,}5=9000$, standardavvik $\approx94{,}9$ min.`,
r`Blandinger regnes alltid med momenter, ikke med varianser: $\mathbb E[Z^2]$ er en vektet sum, men $\operatorname{Var}(Z)$ er det ikke.`);

o('n4-sykdom', 4, ['kontinuerlig', 'treffetider'], 'Sykehusmodell i kontinuerlig tid',
r`En pasient er på sengepost (1), intensiv (2) eller utskrevet (3, absorberende). Rater per dag: $1\to2$: 0,1; $1\to3$: 0,4; $2\to1$: 0,5. **a)** Skriv opp $Q$. **b)** Utled foroverligningen $P'(t)=P(t)Q$ fra Chapman–Kolmogorov. **c)** Forventet tid til utskrivning fra 1 og fra 2. **d)** Forventet samlet tid på intensiv for en som starter på sengepost.`,
[{ l: 'c) fra 1', v: 3 }, { l: 'c) fra 2', v: 5 }, { l: 'd)', v: .5 }],
[r`c) $k_1=\frac1{0{,}5}+\frac{0{,}1}{0{,}5}k_2$, $k_2=\frac1{0{,}5}+k_1$.`, r`d) Forventet antall opphold på 2 ganger forventet lengde.`],
r`**a)** $Q=\begin{pmatrix}-0{,}5&0{,}1&0{,}4\\0{,}5&-0{,}5&0\\0&0&0\end{pmatrix}$.

**b)** $P(t+h)=P(t)P(h)$, så $\frac{P(t+h)-P(t)}h=P(t)\frac{P(h)-I}h$. Siden $P(h)=I+hQ+o(h)$, går høyresiden mot $P(t)Q$ når $h\downarrow0$.

**c)** $k_1=2+0{,}2k_2$ og $k_2=2+k_1$. Altså $k_1=2{,}4+0{,}2k_1$, $k_1=3$ og $k_2=5$ dager.

**d)** Fra 1 går pasienten til 2 med sannsynlighet 0,2 og kommer alltid tilbake til 1. Antall intensivopphold $M$ oppfyller $\mathbb E[M]=0{,}2(1+\mathbb E[M])$, så $\mathbb E[M]=0{,}25$. Hvert varer i snitt 2 dager: $0{,}5$ dager. Kontroll: tid i 1 er $1{,}25\cdot2=2{,}5$, og $2{,}5+0{,}5=3$ ✓`,
r`Tid i en tilstand = antall besøk (fra hoppkjeden) × snittopphold ($1/q_i$).`);

o('n4-bd', 4, ['fodselsdod', 'kontinuerlig'], 'Helpdesk med begrenset plass',
r`En helpdesk har to medarbeidere og plass til i alt 3 kunder (2 betjenes, 1 venter). Kunder kommer med rate 4 per time og avvises når det er fullt. Betjeningstiden er eksponentialfordelt med snitt 30 minutter. **a)** Begrunn at antall kunder er en fødsels- og dødsprosess og gi ratene. **b)** Vis at $\pi_n\lambda_n=\pi_{n+1}\mu_{n+1}$, og finn $\pi$. **c)** Andel kunder som avvises. **d)** Forventet antall kunder i systemet og forventet tid i systemet (minutter) for en kunde som slipper inn.`,
[{ l: 'b) π₀', v: 1 / 7 }, { l: 'c)', v: 2 / 7 }, { l: 'd) L', v: 12 / 7 }, { l: 'd) minutter', v: 36 }],
[r`$\mu=2$ per time per medarbeider. $\mu_1=2$, $\mu_2=\mu_3=4$.`, r`c) PASTA: ankommende kunder ser $\pi$.`, r`d) Littles lov med den *effektive* ankomstraten.`],
r`**a)** Ankomster er Poisson, og ved $n$ kunder er tiden til neste avgang minimum av $\min(n,2)$ eksponentialer. Alt er hukommelsesløst og endrer $n$ med 1. $\lambda_0=\lambda_1=\lambda_2=4$, $\lambda_3=0$, $\mu_1=2$, $\mu_2=\mu_3=4$.

**b)** Balansen i 0: $\pi_0\lambda_0=\pi_1\mu_1$. For $n\ge1$: $\pi_n(\lambda_n+\mu_n)=\pi_{n-1}\lambda_{n-1}+\pi_{n+1}\mu_{n+1}$, og induksjonshypotesen stryker to ledd.

$\pi_1=2\pi_0$, $\pi_2=2\pi_0$, $\pi_3=2\pi_0$. Normering: $\pi=(\tfrac17,\tfrac27,\tfrac27,\tfrac27)$.

**c)** $\pi_3=\tfrac27\approx0{,}286$.

**d)** $L=\tfrac{2+4+6}7=\tfrac{12}7$. Effektiv rate: $4\cdot\tfrac57=\tfrac{20}7$. $W=L/\lambda_{\text{eff}}=\tfrac{12}{20}$ time $=36$ min.`,
r`Littles lov gjelder dem som faktisk kommer inn. Med $\lambda=4$ ville du regnet med kunder som aldri var i systemet.`);

o('n4-brown', 4, ['brownsk'], 'Brownsk bevegelse fra grunnen',
r`**a)** Definer standard Brownsk bevegelse og vis at $\operatorname{Cov}(B_s,B_t)=\min(s,t)$. **b)** Vis at $W_t=\tfrac12B_{4t}$ også er en standard Brownsk bevegelse. **c)** Finn $\mathbb P(B_1+B_2>2)$. **d)** Utled refleksjonsprinsippet og finn $\mathbb P(T_1\le4)$, der $T_1$ er første gang $B$ når 1.`,
[{ l: 'c)', v: 1 - 0.8144533152386513 }, { l: 'd)', v: 2 * (1 - 0.6914624612740131) }],
[r`b) Kontroller de fire egenskapene.`, r`c) Finn variansen til $B_1+B_2$.`, r`d) $\mathbb P(B_t\ge a\mid T_a\le t)=\tfrac12$.`],
r`**a)** For $s\le t$: $\operatorname{Cov}(B_s,B_s+(B_t-B_s))=s+0=s$.

**b)** $W_0=0$. Inkrementene $W_t-W_s=\tfrac12(B_{4t}-B_{4s})$ er uavhengige over disjunkte intervaller, normale med varians $\tfrac14\cdot4(t-s)=t-s$. Banene er kontinuerlige.

**c)** $\operatorname{Var}(B_1+B_2)=1+2+2\cdot1=5$. $\mathbb P=1-\Phi(2/\sqrt5)=1-\Phi(0{,}894)\approx0{,}186$.

**d)** $B_t\ge a$ medfører $T_a\le t$ (kontinuitet), og ved symmetri etter $T_a$ er $\mathbb P(B_t\ge a)=\tfrac12\mathbb P(T_a\le t)$. $\mathbb P(T_1\le4)=2(1-\Phi(\tfrac12))\approx0{,}617$.`,
r`Skaleringsegenskapen i b) sier at Brownsk bevegelse ser lik ut når du zoomer: tid ganger 4 tilsvarer rom ganger 2.`);

o('n4-gren', 4, ['forgrening', 'treffetider'], 'Virusspredning',
r`Hver smittet smitter 0, 1, 2 eller 3 nye med sannsynligheter $\tfrac14,\tfrac14,\tfrac14,\tfrac14$, uavhengig. $X_0=1$. **a)** Finn $\mathbb E[X_n]$ og $\operatorname{Var}(X_2)$. **b)** Vis at utdøingssannsynligheten er minste ikke-negative løsning av $s=G(s)$. **c)** Finn den. **d)** Et tiltak gjør at hver smitteoverføring forhindres med sannsynlighet $\theta$, uavhengig. Hvor stor må $\theta$ være for at utdøing skal bli sikker?`,
[{ l: 'a) Var(X₂)', v: 1.25 * 1.5 + 2.25 * 1.25 }, { l: 'c)', v: Math.SQRT2 - 1 }, { l: 'd) θ minst', v: 1 / 3 }],
[r`a) $\mu=\tfrac32$, $\sigma^2=\tfrac54$.`, r`c) $s^3+s^2-3s+1=0$ har rot 1.`, r`d) Ny forventning er $\mu(1-\theta)$.`],
r`**a)** $\mu=\tfrac{0+1+2+3}4=\tfrac32$, $\mathbb E[X_n]=(\tfrac32)^n$. $\sigma^2=\tfrac{14}4-\tfrac94=\tfrac54$. $\operatorname{Var}(X_2)=\sigma^2\mu+\mu^2\sigma^2=\tfrac{15}8+\tfrac{45}{16}=\tfrac{75}{16}\approx4{,}69$.

**b)** $q_{n+1}=G(q_n)$ med $q_0=0$ ved betinging på første generasjon. $q_n\uparrow q$ og $G$ kontinuerlig gir $q=G(q)$. Er $s\ge0$ en løsning, er $q_0\le s$, og $q_n\le s\Rightarrow q_{n+1}=G(q_n)\le G(s)=s$. Altså $q\le s$.

**c)** $4s=1+s+s^2+s^3$, altså $s^3+s^2-3s+1=(s-1)(s^2+2s-1)=0$. Minste rot i $[0,1]$: $q=\sqrt2-1\approx0{,}414$.

**d)** Uttynning gir forventning $\tfrac32(1-\theta)$. Utdøing er sikker når den er $\le1$, altså $\theta\ge\tfrac13$.`,
r`Terskelen $\mu=1$ er det epidemiologer kaller $R=1$.`);

o('n4-forny', 4, ['fornyelse', 'poisson'], 'Fornyelsesteori med bevis',
r`**a)** Definer en fornyelsesprosess $N(t)$ og begrunn at $N(t)\ge n\iff S_n\le t$. **b)** Mellomtidene er Gamma$(2,\lambda)$, altså summen av to uavhengige Exp$(\lambda)$. Finn $\mathbb P(N(t)=0)$ og $\mathbb P(N(t)=1)$ ved å se på annenhver hendelse i en Poissonprosess. **c)** Regn ut for $\lambda=1$, $t=2$. **d)** Hva er langtidsraten, og forventet gjenværende tid til neste fornyelse sett fra et tilfeldig tidspunkt langt ute, når $\lambda=1$?`,
[{ l: 'c) P(N=0)', v: 3 * Math.exp(-2) }, { l: 'c) P(N=1)', v: (2 + 8 / 6) * Math.exp(-2) }, { l: 'd) rate', v: .5 }, { l: 'd) gjenværende tid', v: 1.5 }],
[r`b) $N(t)=n$ når Poissonprosessen har $2n$ eller $2n+1$ hendelser.`, r`d) $\mathbb E[\tau^2]/(2\mathbb E[\tau])$.`],
r`**a)** $N(t)$ er antall $n$ med $S_n\le t$. $S_n$ er ikke-avtagende, så minst $n$ fornyelser har skjedd innen $t$ nøyaktig når den $n$-te har det.

**b)** Med $M$ Poisson($\lambda$): $\mathbb P(N(t)=0)=\mathbb P(M_t\le1)=e^{-\lambda t}(1+\lambda t)$. $\mathbb P(N(t)=1)=\mathbb P(M_t\in\{2,3\})=e^{-\lambda t}\left(\frac{(\lambda t)^2}2+\frac{(\lambda t)^3}6\right)$.

**c)** $3e^{-2}\approx0{,}406$ og $\tfrac{10}3e^{-2}\approx0{,}451$.

**d)** $\mathbb E[\tau]=2$, rate $\tfrac12$. $\operatorname{Var}(\tau)=2$, så $\mathbb E[\tau^2]=6$ og gjenværende tid er $\frac6{4}=1{,}5$. (Kontroll: like sannsynlig å ha én eller to Exp(1)-faser igjen.)`,
r`Gamma-fordelte ventetider med heltallig formparameter kan alltid leses som «hver $k$-te Poissonhendelse».`);

o('n4-kombi', 4, ['poisson', 'markovkjeder', 'stasjonaer', 'kontinuerlig'], 'Kombinert: maskin under slitasje',
r`En maskin utsettes for støt som en Poissonprosess med rate 2 per uke. Hvert støt øker slitasjenivået fra 0 til 1 eller fra 1 til 2. På nivå 2 stanser maskinen, støt har ingen virkning, og reparasjon tar en eksponentialfordelt tid med snitt $\tfrac12$ uke. Etter reparasjon er nivået 0. **a)** Sett opp $Q$ og hoppkjeden. **b)** Er hoppkjeden aperiodisk? Konvergerer $p_{ij}(t)$ likevel? **c)** Finn den stasjonære fordelingen for prosessen. **d)** Hvor mange reparasjoner per år (52 uker) blir det i det lange løp? **e)** Er kjeden reversibel?`,
[{ l: 'c) π₂', v: 1 / 3 }, { l: 'd)', v: 52 * 2 / 3, tol: .05 }, { l: 'b) periode til hoppkjeden', v: 3 }],
[r`Prosessen går alltid $0\to1\to2\to0$.`, r`d) Reparasjonsraten er $\pi_2\cdot\mu$.`, r`e) Prøv detaljert balanse på kanten $0$–$1$.`],
r`**a)** $Q=\begin{pmatrix}-2&2&0\\0&-2&2\\2&0&-2\end{pmatrix}$. Hoppkjeden er syklisk $0\to1\to2\to0$ med sannsynlighet 1.

**b)** Hoppkjeden har periode 3. Den kontinuerlige kjeden har likevel $p_{ij}(t)\to\pi_j$, for i kontinuerlig tid finnes ikke periodisitet.

**c)** Alle radsummer og kolonnesummer i $Q$ er 0, så $\pi=(\tfrac13,\tfrac13,\tfrac13)$.

**d)** $\pi_2\cdot2=\tfrac23$ per uke, altså $\approx34{,}7$ per år. Kontroll med fornyelse: syklusen varer i snitt $\tfrac32$ uke.

**e)** $\pi_0q_{01}=\tfrac23\ne0=\pi_1q_{10}$. Ikke reversibel. Spilt baklengs ser du sykelen gå feil vei.`,
r`Oppgaven viser hvor kontinuerlig tid skiller seg fra diskret: tilfeldige oppholdstider visker ut periodisiteten.`);
})();
