/* Grundig gjennomgang, modul 1-7. Bygger modulene av avsnitt:
   S(i, tekst, øvinger)  = avsnitt i fra kapittelteksten + utdyping
   N(tittel, tekst, øvinger) = nytt avsnitt
   ø(tekst, svar, hint, løsning, kontroll?)  svar: [[ledetekst, verdi, toleranse?]] eller {valg, rett}. kontroll brukes bare av test/test.js. */
(function () {
const r = String.raw, DYP = window.DYP = window.DYP || {};
const S = (i, t = '', ov = [], gen) => ({ i, t, ov, gen }), N = (tittel, t, ov = [], gen) => ({ tittel, t, ov, gen }), ø = (t, svar, hint, los, k) => ({ t, svar: Array.isArray(svar) ? svar.map(s => ({ l: s[0], v: s[1], tol: s[2] })) : svar, hint, los, k });
const valg = (rett, ...v) => ({ valg: v, rett });
window.DYPH = { S, N, ø, valg };

DYP.grunnlag = { mal: [r`Bruke total forventning og total varians til å regne på tilfeldige summer.`, r`Bevise at geometrisk og eksponentiell fordeling er hukommelsesløse, og at ingen andre er det.`, r`Regne med genererende funksjoner.`, r`Sette opp en «hva skjer først»-ligning.`],
 kan: ['Hukommelsesløs ⇒ geometrisk (diskret)', 'Total varians', 'Varians til en tilfeldig sum'], sek: [
 N('Forkunnskaper: fordelingene du trenger', r`Disse fordelingene dukker opp i hver eneste modul. Du skal kunne forventning og varians uten å slå opp.

| Fordeling | Punktsannsynlighet / tetthet | Forventning | Varians |
| Bernoulli$(p)$ | $\mathbb P(X=1)=p$ | $p$ | $p(1-p)$ |
| Bin$(n,p)$ | $\binom nkp^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ |
| Geometrisk$(p)$ på $1,2,\dots$ | $(1-p)^{n-1}p$ | $1/p$ | $(1-p)/p^2$ |
| Poisson$(m)$ | $e^{-m}m^k/k!$ | $m$ | $m$ |
| Exp$(\lambda)$ | $\lambda e^{-\lambda t}$ | $1/\lambda$ | $1/\lambda^2$ |
| $N(\mu,\sigma^2)$ | $\frac1{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/2\sigma^2}$ | $\mu$ | $\sigma^2$ |

Fire regneregler brukes hele tiden:

1. **Linearitet:** $\mathbb E[aX+bY]=a\mathbb E[X]+b\mathbb E[Y]$, også når $X$ og $Y$ er avhengige.
2. **Varians av sum:** $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)+2\operatorname{Cov}(X,Y)$. Kovariansleddet forsvinner bare når variablene er ukorrelerte.
3. **Indikatorer:** For en hendelse $A$ er $\mathbb E[\mathbf 1_A]=\mathbb P(A)$. «Forventet antall» er nesten alltid en sum av indikatorer.
4. **Halesum:** For $N\in\{0,1,2,\dots\}$ er $\mathbb E[N]=\sum_{n\ge0}\mathbb P(N>n)$.

::: bev | Hvorfor halesummen stemmer
$N=\sum_{n\ge0}\mathbf 1_{\{N>n\}}$, for når $N=k$ er nøyaktig leddene $n=0,1,\dots,k-1$ lik 1. Ta forventning på begge sider og bruk regel 3.
:::

::: eks | Forventningen til den geometriske fordelingen på én linje
$\mathbb P(N>n)=(1-p)^n$, så $\mathbb E[N]=\sum_{n\ge0}(1-p)^n=\dfrac1{1-(1-p)}=\dfrac1p$.
:::`, [
  ø(r`Et kast med to terninger gjentas til summen blir 7. La $N$ være antall kast. Finn $\mathbb E[N]$ og $\operatorname{Var}(N)$.`, [['E[N]', 6], ['Var(N)', 30]], r`$\mathbb P(\text{sum }7)=6/36$. Hvilken fordeling har $N$?`, r`$N$ er geometrisk med $p=\tfrac16$. $\mathbb E[N]=6$ og $\operatorname{Var}(N)=\frac{5/6}{1/36}=30$.`),
  ø(r`$X$ og $Y$ er antall seksere og antall enere på 12 terningkast. Finn $\mathbb E[X+Y]$ og $\operatorname{Var}(X+Y)$.`, [['E', 4], ['Var', 8 / 3]], r`$X+Y$ er antall kast som gir 1 eller 6.`, r`$X+Y\sim\text{Bin}(12,\tfrac13)$, så forventningen er 4 og variansen $12\cdot\tfrac13\cdot\tfrac23=\tfrac83$. Legger du sammen variansene ($2\cdot12\cdot\frac5{36}=\frac{10}3$), blir svaret feil, for $X$ og $Y$ er negativt korrelerte.`)]),
 S(0, r`
::: eks | Samme historie, tre prosesser
Tenk på en butikk i løpet av en dag. **Antall kunder inne** ved slutten av hver time er en prosess i diskret tid med tellbart tilstandsrom. **Antall kunder inne til enhver tid** $t$ har kontinuerlig tid og tellbart tilstandsrom. **Temperaturen i lokalet** har kontinuerlig tid og kontinuerlig tilstandsrom. Valget avgjør hvilket verktøy du bruker, så start alltid en oppgave med å skrive ned $T$ og $I$.
:::`, [
  ø(r`Du registrerer antall sykler i et stativ hvert hele klokkeslett. Hva slags prosess er dette?`, valg(1, 'Kontinuerlig tid, tellbart tilstandsrom', 'Diskret tid, tellbart tilstandsrom', 'Diskret tid, kontinuerlig tilstandsrom', 'Kontinuerlig tid, kontinuerlig tilstandsrom'), r`Hva er indeksmengden, og hvilke verdier kan antallet ta?`, r`Tiden er $n=0,1,2,\dots$ (hele klokkeslett), og antall sykler er et heltall. Det er rammen for en Markovkjede i diskret tid.`)]),
 S(1, '', [
  ø(r`Halvparten av kundene er medlemmer. Et medlem handler i snitt for 300 kr med standardavvik 40, andre for 100 kr med standardavvik 30. Finn forventning og varians for beløpet til en tilfeldig kunde.`, [['Forventning', 200], ['Varians', 11250]], r`Total varians: snitt av variansene pluss varians av snittene.`, r`$\mathbb E=\tfrac12\cdot300+\tfrac12\cdot100=200$. Snittet av variansene er $\tfrac12(1600+900)=1250$. Variansen mellom gruppene er $\tfrac12\cdot100^2+\tfrac12\cdot100^2=10\,000$. Totalt $11\,250$.`, () => [200, (300 ** 2 + 1600 + 100 ** 2 + 900) / 2 - 200 ** 2]),
  ø(r`$N$ er geometrisk med $p=\tfrac14$, og $S=\sum_{i=1}^NX_i$ der $X_i$ er uavhengige med forventning 2 og varians 3. Finn $\mathbb E[S]$ og $\operatorname{Var}(S)$.`, [['E[S]', 8], ['Var(S)', 60]], r`$\mathbb E[N]=4$ og $\operatorname{Var}(N)=\frac{3/4}{1/16}=12$.`, r`$\mathbb E[S]=2\cdot4=8$. $\operatorname{Var}(S)=\sigma^2\mathbb E[N]+\mu^2\operatorname{Var}(N)=3\cdot4+4\cdot12=60$.`)]),
 N('Førstestegsmetoden i miniatyr', r`Dette er teknikken du bruker mest i hele faget. Den har alltid samme tre linjer: **gi det ukjente et navn, del opp etter første hendelse, løs ligningen.**

::: eks | Forventet antall kast til første kron
Kall svaret $x$. Etter ett kast er vi enten ferdige, eller tilbake der vi startet:
$$x=1+\underbrace{p\cdot0}_{\text{kron: ferdig}}+\underbrace{(1-p)\cdot x}_{\text{mynt: start på nytt}}.$$
Løs: $x-(1-p)x=1$, så $px=1$ og $x=1/p$. Ingen uendelige rekker.
:::

::: eks | Rotten i labyrinten
En rotte velger mellom tre dører med lik sannsynlighet. Dør 1 fører ut etter 2 minutter. Dør 2 fører tilbake etter 3 minutter, og dør 3 tilbake etter 5 minutter. Rotten husker ingenting. Hvor lang tid tar det i snitt å komme ut?

**Navn:** $x=$ forventet tid. **Første valg:** $x=\tfrac13\cdot2+\tfrac13(3+x)+\tfrac13(5+x)$.

**Løs:** $x=\tfrac{10}3+\tfrac23x$, så $\tfrac13x=\tfrac{10}3$ og $x=10$ minutter.
:::

::: merk | Når er metoden lovlig?
Du må vite at $x$ er endelig før du flytter $x$ over. Her er det trygt, for antall forsøk er geometrisk. Senere møter vi kjeder der den ærlige løsningen er $x=\infty$.
:::`, [
  ø(r`Som i labyrinten, men dør 1 (ut) tar 4 minutter og velges med sannsynlighet $\tfrac12$. Dør 2 tar 6 minutter tilbake og velges med sannsynlighet $\tfrac12$. Forventet tid ut?`, [['Minutter', 10]], r`$x=\tfrac12\cdot4+\tfrac12(6+x)$.`, r`$x=5+\tfrac12x$, så $x=10$.`),
  ø(r`Kast en mynt til du får to kron på rad. Sett opp ligninger for $a$ (forventet antall kast fra start) og $b$ (når siste kast var kron). Finn $a$.`, [['a', 6]], r`$a=1+\tfrac12b+\tfrac12a$ og $b=1+\tfrac12\cdot0+\tfrac12a$.`, r`Første ligning gir $a=2+b$. Andre gir $b=1+\tfrac12a$. Altså $a=3+\tfrac12a$, $a=6$.`, M => [M.hitTime([[.5, .5, 0], [.5, 0, .5], [0, 0, 1]], [2])[0]])]),
 S(2, '', [
  ø(r`Et batteri har eksponentialfordelt levetid med forventning 500 timer og har vart i 800 timer. Hva er sannsynligheten for at det varer minst 250 timer til?`, [['Sannsynlighet', Math.exp(-.5)]], r`Betinget på at det lever etter 800 timer, starter alt på nytt.`, r`$\mathbb P(T>1050\mid T>800)=\mathbb P(T>250)=e^{-250/500}=e^{-0{,}5}\approx0{,}607$.`),
  ø(r`$U$ er uniform på $[0,10]$. Finn $\mathbb P(U>8\mid U>5)$ og $\mathbb P(U>3)$. Er $U$ hukommelsesløs?`, [['P(U>8 | U>5)', .4], ['P(U>3)', .7]], r`$\mathbb P(U>8\mid U>5)=\frac{\mathbb P(U>8)}{\mathbb P(U>5)}$.`, r`$\frac{0{,}2}{0{,}5}=0{,}4$, mens $\mathbb P(U>3)=0{,}7$. De er ulike, så $U$ er **ikke** hukommelsesløs: den «slites».`)]),
 S(3, r`
::: eks | Poisson med genererende funksjon
For $X\sim\text{Poisson}(m)$ er
$$G(s)=\sum_{k\ge0}e^{-m}\frac{m^k}{k!}s^k=e^{-m}\sum_{k\ge0}\frac{(ms)^k}{k!}=e^{m(s-1)}.$$
Derivert: $G'(1)=m$ ✓. For uavhengige $X\sim\text{Poisson}(m)$, $Y\sim\text{Poisson}(n)$ er $G_XG_Y=e^{(m+n)(s-1)}$, som er den genererende funksjonen til Poisson$(m+n)$. Summen er altså Poisson, uten en eneste binomialkoeffisient.
:::

**Varians fra $G$:** $G''(1)=\mathbb E[X(X-1)]$, så $\operatorname{Var}(X)=G''(1)+G'(1)-G'(1)^2$.`, [
  ø(r`$G(s)=0{,}2+0{,}5s+0{,}3s^2$. Finn $\mathbb P(X=0)$, $\mathbb E[X]$ og $\operatorname{Var}(X)$.`, [['P(X=0)', .2], ['E[X]', 1.1], ['Var(X)', .49]], r`$G''(1)=0{,}6$.`, r`$G(0)=0{,}2$. $G'(1)=0{,}5+0{,}6=1{,}1$. $\operatorname{Var}=0{,}6+1{,}1-1{,}21=0{,}49$.`, () => [.2, 1.1, .5 + 4 * .3 - 1.21])])],
 feil: [ø(r`$S=\sum_{i=1}^NX_i$ med $N$ tilfeldig og uavhengig av $X_i$. Hvilket utsagn er alltid riktig?`, valg(2, r`$\operatorname{Var}(S)=\mathbb E[N]\operatorname{Var}(X)$`, r`$\operatorname{Var}(S)=\mathbb E[N]^2\operatorname{Var}(X)$`, r`$\operatorname{Var}(S)\ge\mathbb E[N]\operatorname{Var}(X)$`, r`$S$ er uavhengig av $N$`), r`Skriv opp formelen for variansen. Hvilket ledd er aldri negativt?`, r`$\operatorname{Var}(S)=\mathbb E[N]\operatorname{Var}(X)+\mathbb E[X]^2\operatorname{Var}(N)$, og siste ledd er $\ge0$.`)] };

DYP.markovkjeder = { mal: [r`Avgjøre om en prosess er en Markovkjede, og eventuelt utvide tilstanden.`, r`Sette opp $P$ og tilstandsdiagram fra en tekst.`, r`Regne $n$-stegs-sannsynligheter med Chapman–Kolmogorov.`, r`Finne $P^n$ eksakt for små kjeder.`], kan: ['Chapman–Kolmogorov', 'Eksakt løsning for totilstandskjeden'], sek: [
 S(0, r`
::: merk | Hva Markovegenskapen ikke sier
Den sier **ikke** at $X_{n+1}$ er uavhengig av $X_{n-1}$. Den sier at de er uavhengige *når $X_n$ er kjent*. Vet du ikke hvor kjeden er nå, forteller fortiden deg mye om fremtiden.
:::`, [
  ø(r`$P=\begin{pmatrix}0{,}5&0{,}5\\0{,}2&0{,}8\end{pmatrix}$ og startfordelingen er $\lambda=(0{,}6,\,0{,}4)$. Finn $\mathbb P(X_0=2,X_1=2,X_2=1)$ og $\mathbb P(X_1=1)$.`, [['Banen', .064], ['P(X₁=1)', .38]], r`Banen: start ganger én overgang per steg. Den andre: $(\lambda P)_1$.`, r`$0{,}4\cdot0{,}8\cdot0{,}2=0{,}064$. $(\lambda P)_1=0{,}6\cdot0{,}5+0{,}4\cdot0{,}2=0{,}38$.`),
  ø(r`Hvilken matrise er en overgangsmatrise?`, valg(0, r`$\begin{pmatrix}0&1\\0{,}3&0{,}7\end{pmatrix}$`, r`$\begin{pmatrix}0{,}5&0{,}6\\0{,}5&0{,}4\end{pmatrix}$`, r`$\begin{pmatrix}1{,}2&-0{,}2\\0{,}5&0{,}5\end{pmatrix}$`, r`$\begin{pmatrix}0{,}5&0{,}4\\0{,}5&0{,}5\end{pmatrix}$`), r`Radene skal summere til 1, og alle elementer må ligge mellom 0 og 1.`, r`Den første: radsummene er 1 og alle elementer er i $[0,1]$. I den andre er det kolonnene som summerer til 1.`)]),
 N('Fra tekst til overgangsmatrise', r`Å sette opp $P$ riktig er første deloppgave på nesten alle eksamener. Arbeid én rad om gangen.

::: eks | To urner
Det er to røde og to blå kuler, fordelt med to i hver urne. I hvert steg trekkes én kule tilfeldig fra hver urne, og de bytter plass. $X_n$ = antall røde i urne A.

**Tilstander:** 0, 1, 2.

**Rad 0.** A har to blå, B to røde. Byttet gir alltid én rød til A: $p_{01}=1$.

**Rad 1.** Begge har én rød og én blå. A mister en rød med sannsynlighet $\tfrac12$ og får en rød med sannsynlighet $\tfrac12$, uavhengig:
- Til 2: A gir blå, får rød: $\tfrac12\cdot\tfrac12=\tfrac14$.
- Til 0: A gir rød, får blå: $\tfrac14$.
- Blir i 1: samme farge byttes: $\tfrac12$.

**Rad 2.** Symmetrisk med rad 0: $p_{21}=1$.
$$P=\begin{pmatrix}0&1&0\\[1mm]\frac14&\frac12&\frac14\\[1mm]0&1&0\end{pmatrix}$$
:::

::: merk | Kontroll før du går videre
Summer hver rad. Spør så: «Finnes det en tilstand jeg har glemt?» Følg pilene fra hver tilstand og se at du aldri havner utenfor listen.
:::`, [
  ø(r`En student er enten i form (1) eller sliten (2). Er hun i form, trener hun med sannsynlighet $\tfrac23$ og er da sliten neste dag med sannsynlighet $\tfrac12$. Trener hun ikke, er hun i form neste dag. Er hun sliten, hviler hun, og er i form neste dag med sannsynlighet $\tfrac34$. Finn $p_{12}$ og $p_{22}$.`, [['p₁₂', 1 / 3], ['p₂₂', .25]], r`Fra 1 må to ting skje: hun trener *og* blir sliten.`, r`$p_{12}=\tfrac23\cdot\tfrac12=\tfrac13$, så $p_{11}=\tfrac23$. $p_{22}=1-\tfrac34=\tfrac14$.`),
  ø(r`Kast en terning gjentatte ganger. $X_n$ er det høyeste tallet så langt. Finn $p_{44}$ og $p_{46}$.`, [['p₄₄', 2 / 3], ['p₄₆', 1 / 6]], r`Maksimum er fortsatt 4 hvis neste kast er høyst 4.`, r`$p_{44}=\tfrac46=\tfrac23$ (kast 1–4). $p_{46}=\tfrac16$ (akkurat en sekser).`)]),
 S(1, r`
::: merk | To måter å regne $\lambda P^n$ på
For hånd er det nesten alltid raskest å gange **radvektoren** gjennom ett steg om gangen: $\lambda\to\lambda P\to(\lambda P)P$. Det er $n$ vektorprodukter. Å regne ut hele $P^n$ først er mye mer arbeid, og trengs bare når oppgaven ber om alle starttilstander.
:::`, [
  ø(r`For urnekjeden over ($P$ med rader $(0,1,0)$, $(\tfrac14,\tfrac12,\tfrac14)$, $(0,1,0)$): Start i 0. Finn $p^{(2)}_{00}$ og $p^{(3)}_{02}$.`, [['p₀₀⁽²⁾', .25], ['p₀₂⁽³⁾', 1 / 8]], r`Gang radvektoren $(1,0,0)$ gjennom $P$ tre ganger.`, r`$(1,0,0)\to(0,1,0)\to(\tfrac14,\tfrac12,\tfrac14)\to(\tfrac18,\tfrac34,\tfrac18)$. Altså $\tfrac14$ og $\tfrac18$.`, M => { const P = [[0, 1, 0], [.25, .5, .25], [0, 1, 0]]; return [M.pow(P, 2)[0][0], M.pow(P, 3)[0][2]]; }),
  ø(r`Værmodellen: $p_{11}=0{,}8$, $p_{12}=0{,}2$, $p_{21}=0{,}4$, $p_{22}=0{,}6$. Det er sol i dag og sol om to dager. Hva er sannsynligheten for at det var sol dagen imellom?`, [['Sannsynlighet', .64 / .72]], r`Bayes: $\mathbb P(X_1=1\mid X_0=1,X_2=1)=\frac{p_{11}p_{11}}{p^{(2)}_{11}}$.`, r`$\frac{0{,}64}{0{,}72}=\tfrac89\approx0{,}889$.`)]),
 N('Pⁿ eksakt med egenverdier', r`Når oppgaven ber om en formel for $p^{(n)}_{ij}$ for *alle* $n$, er egenverdier veien å gå.

::: teo | Formen på svaret
Har $P$ (av størrelse $N$) $N$ forskjellige egenverdier $1,\lambda_2,\dots,\lambda_N$, finnes konstanter slik at
$$p^{(n)}_{ij}=a+b\lambda_2^n+\dots+c\lambda_N^n.$$
Konstantene finnes ved å sette inn $n=0,1,\dots,N-1$.
:::

::: bev | Hvorfor
$P=UDU^{-1}$ med $D$ diagonal, så $P^n=UD^nU^{-1}$. Hvert element i $P^n$ er en lineærkombinasjon av diagonalelementene $1,\lambda_2^n,\dots,\lambda_N^n$.
:::

::: eks | Urnekjeden
$P$ har rader $(0,1,0)$, $(\tfrac14,\tfrac12,\tfrac14)$, $(0,1,0)$.

**Karakteristisk ligning.** $\det(xI-P)=x\left(x(x-\tfrac12)-\tfrac14\right)-\tfrac14x=x\left(x^2-\tfrac12x-\tfrac12\right)=x(x-1)(x+\tfrac12)$. Egenverdiene er $1,\ 0,\ -\tfrac12$.

**Form.** For $n\ge1$ er $0^n=0$, så $p_{00}^{(n)}=a+b(-\tfrac12)^n$.

**Konstanter.** $p^{(1)}_{00}=0$ gir $a-\tfrac12b=0$. $p_{00}^{(2)}=\tfrac14$ gir $a+\tfrac14b=\tfrac14$. Trekk fra: $\tfrac34b=\tfrac14$, så $b=\tfrac13$ og $a=\tfrac16$.
$$p^{(n)}_{00}=\tfrac16+\tfrac13\left(-\tfrac12\right)^n,\quad n\ge1.$$
**Tolkning:** Grensen $\tfrac16$ er andelen tid i 0, og $-\tfrac12$ viser at avviket halveres i hvert steg og bytter fortegn.
:::

::: merk | Snarvei
1 er alltid en egenverdi, og summen av egenverdiene er summen av diagonalelementene (sporet). For en $2\times2$-matrise er den andre derfor $p_{11}+p_{22}-1$.
:::`, [
  ø(r`$P=\begin{pmatrix}0{,}7&0{,}3\\0{,}1&0{,}9\end{pmatrix}$. Finn den andre egenverdien, og skriv $p_{11}^{(n)}=a+b\lambda_2^n$. Oppgi $a$ og $b$.`, [['λ₂', .6], ['a', .25], ['b', .75]], r`$\lambda_2=p_{11}+p_{22}-1$. Bruk $n=0$ og $n=1$.`, r`$\lambda_2=0{,}6$. $a+b=1$ og $a+0{,}6b=0{,}7$ gir $0{,}4b=0{,}3$, $b=0{,}75$ og $a=0{,}25$.`, M => [.6, M.pow([[.7, .3], [.1, .9]], 300)[0][0], 1 - M.pow([[.7, .3], [.1, .9]], 300)[0][0]])]),
 S(2, r`
::: eks | Været avhenger av to dager
Sjansen for regn i morgen er 0,7 hvis det regnet både i dag og i går, 0,5 hvis bare i dag, 0,4 hvis bare i går, og 0,2 ellers. La tilstanden være (i går, i dag): RR, SR, RS, SS.

Fra RR («i går R, i dag R») blir morgendagens tilstand «i dag R, i morgen ?», altså RR eller RS:
$$P=\begin{array}{c|cccc}&RR&SR&RS&SS\\\hline RR&0{,}7&0&0{,}3&0\\SR&0{,}5&0&0{,}5&0\\RS&0&0{,}4&0&0{,}6\\SS&0&0{,}2&0&0{,}8\end{array}$$
Nullene er ikke tilfeldige: andre bokstav nå må være første bokstav neste gang.
:::`, [
  ø(r`Bruk matrisen over. Det regnet mandag og tirsdag. Hva er sannsynligheten for regn torsdag?`, [['Sannsynlighet', .61]], r`Start i RR (tirsdag). Etter to steg er vi på torsdag. Regn betyr tilstand RR eller SR.`, r`Onsdag: RR med 0,7, RS med 0,3. Torsdag regn: $0{,}7\cdot0{,}7+0{,}3\cdot0{,}4=0{,}49+0{,}12=0{,}61$.`, M => { const x = M.pow([[.7, 0, .3, 0], [.5, 0, .5, 0], [0, .4, 0, .6], [0, .2, 0, .8]], 2)[0]; return [x[0] + x[1]]; }),
  ø(r`$Y_1,Y_2,\dots$ er uavhengige terningkast. Hvilken prosess er **ikke** en Markovkjede?`, valg(3, r`$X_n=Y_n$`, r`$X_n=Y_1+\dots+Y_n$`, r`$X_n=\max(Y_1,\dots,Y_n)$`, r`$X_n=Y_n+Y_{n-1}$`), r`I hvilken av dem kan forrige verdi fortelle deg noe ekstra om $Y_n$?`, r`$X_{n+1}=Y_{n+1}+Y_n$. Fortiden $X_{n-1},X_{n-2},\dots$ gir informasjon om $Y_n$ utover det $X_n$ gir. Er for eksempel $X_n=7$ og $X_{n-1}=12$, må $Y_{n-1}=6$ og dermed $Y_n=1$. De tre andre har formen $X_{n+1}=f(X_n,Y_{n+1})$.`)])],
 feil: [ø(r`$P=\begin{pmatrix}0{,}5&0{,}5\\0{,}2&0{,}8\end{pmatrix}$. Hva er $p_{21}^{(2)}$?`, valg(1, r`$0{,}04$`, r`$0{,}26$`, r`$0{,}4$`, r`$0{,}1$`), r`Summer over mellomstasjonene, ikke kvadrer elementet.`, r`$0{,}2\cdot0{,}5+0{,}8\cdot0{,}2=0{,}26$. Svaret $0{,}04=0{,}2^2$ er den klassiske feilen med å opphøye elementvis.`)] };

DYP.treffetider = { mal: [r`Finne kommuniserende klasser, lukkede klasser og perioder.`, r`Sette opp og løse ligninger for treffsannsynlighet og forventet treffetid.`, r`Utlede formelen for spillerens ruin.`, r`Bruke $(I-P_T)^{-1}$ til å regne antall besøk.`], kan: ['Ligningene for h og k (førstestegsanalyse)', 'At h er den minste ikke-negative løsningen', 'Spillerens ruin'], sek: [
 S(0, r`
::: eks | Full klassifisering, steg for steg
Kjeden på $\{1,\dots,6\}$ har pilene $1\to1$, $1\to3$, $2\to2$, $2\to5$, $3\to1$, $3\to4$, $4\to3$, $4\to6$, $5\to2$, $6\to4$.

**Steg 1: Finn ringer.** $1\to3\to1$, så $1\leftrightarrow3$. $3\to4\to3$, så $4$ er med. $4\to6\to4$, så $6$ er med. Klasse $\{1,3,4,6\}$. Videre $2\to5\to2$: klasse $\{2,5\}$.

**Steg 2: Går noen pil ut?** Fra $\{1,3,4,6\}$: nei. Fra $\{2,5\}$: nei. Begge er lukkede.

**Steg 3: Perioder.** $1\to1$ er en sløyfe, så hele $\{1,3,4,6\}$ er aperiodisk. $2\to2$ gjør $\{2,5\}$ aperiodisk.
:::`, [
  ø(r`Kjeden på $\{1,2,3,4\}$ har pilene $1\to2$, $2\to3$, $3\to4$, $4\to1$ og $3\to2$. Hvor mange klasser er det, og hva er perioden til tilstand 1?`, [['Antall klasser', 1], ['Periode', 2]], r`Hvilke lengder har sykler? $1\to2\to3\to4\to1$ og $2\to3\to2$.`, r`Alle når alle, så det er én klasse. Syklene har lengde 4 og 2, så alle returlengder til 1 er partall (4, 6, 8, …). $\gcd(4,6)=2$.`, M => { const P = [[0, 1, 0, 0], [0, 0, 1, 0], [0, .5, 0, .5], [1, 0, 0, 0]]; return [M.classes(P).length, M.period(P, 0)]; }),
  ø(r`Samme kjede, men legg til pilen $1\to3$. Hva blir perioden?`, [['Periode', 1]], r`Ny sykel: $1\to3\to4\to1$.`, r`Den nye sykelen har lengde 3. $\gcd(4,3)=1$, så kjeden er aperiodisk, selv uten sløyfer.`)]),
 S(1, r`
::: eks | Når minimaliteten betyr noe
Kjeden på $\{0,1,2,\dots\}$ går fra $i\ge1$ til $i+1$ med sannsynlighet $p$ og til $i-1$ med $q=1-p$, og 0 er absorberende. Finn $h_i=\mathbb P_i(\text{treffe }0)$ når $p>q$.

**Generell løsning** av $h_i=ph_{i+1}+qh_{i-1}$ er $h_i=A+B(q/p)^i$.

**Randkravet** $h_0=1$ gir $A+B=1$. Det er bare *én* betingelse for *to* ukjente. Alle $A\in[0,1]$ gir en ikke-negativ løsning.

**Minimalitet** avgjør: $h_i=A+(1-A)(q/p)^i$ er minst når $A=0$. Altså $h_i=(q/p)^i$.

Uten kravet om minste løsning ville du ikke kommet videre.
:::`, [
  ø(r`Tilstander 0, 1, 2, 3. 0 og 3 er absorberende. $p_{10}=\tfrac14$, $p_{12}=\tfrac34$, $p_{21}=\tfrac12$, $p_{23}=\tfrac12$. Finn $h_1$ og $h_2$, sannsynligheten for å ende i 3.`, [['h₁', .6], ['h₂', .8]], r`$h_1=\tfrac34h_2$ og $h_2=\tfrac12h_1+\tfrac12$.`, r`$h_2=\tfrac38h_2+\tfrac12$, så $h_2=\tfrac45$ og $h_1=\tfrac35$.`, M => M.hit([[1, 0, 0, 0], [.25, 0, .75, 0], [0, .5, 0, .5], [0, 0, 0, 1]], [3]).slice(1, 3)),
  ø(r`Samme kjede. Finn forventet tid til absorpsjon fra 1.`, [['k₁', 2.8]], r`$k_1=1+\tfrac34k_2$, $k_2=1+\tfrac12k_1$.`, r`$k_1=1+\tfrac34+\tfrac38k_1$, så $\tfrac58k_1=\tfrac74$ og $k_1=\tfrac{14}5=2{,}8$.`, M => [M.hitTime([[1, 0, 0, 0], [.25, 0, .75, 0], [0, .5, 0, .5], [0, 0, 0, 1]], [0, 3])[1]])]),
 N('Et større eksempel: symmetri sparer arbeid', r`Ligningssystemene vokser fort. Før du regner, se etter tilstander som må ha samme verdi.

::: eks | Maur på en terning
En maur går langs kantene på en terning og velger én av tre kanter tilfeldig i hvert hjørne. Hvor mange steg tar det i snitt å nå hjørnet diagonalt motsatt av starten?

**Åtte tilstander, men bare fire avstander.** Slå sammen hjørnene etter avstand $d$ til målet: $d=3,2,1,0$. Fra avstand 3 går alle kanter til 2. Fra 2 går én kant til 3 og to til 1. Fra 1 går to til 2 og én til 0.

**Ligninger** ($k_0=0$):
$$k_3=1+k_2,\qquad k_2=1+\tfrac13k_3+\tfrac23k_1,\qquad k_1=1+\tfrac23k_2.$$
**Løs:** sett inn i den midterste: $k_2=1+\tfrac13(1+k_2)+\tfrac23(1+\tfrac23k_2)=2+\tfrac79k_2$. Altså $\tfrac29k_2=2$ og $k_2=9$.

Da er $k_3=10$ og $k_1=7$. **Svar: 10 steg.**
:::

::: merk | Når er sammenslåing lov?
Når alle tilstander i en gruppe har *samme* sannsynlighet for å gå til hver av de andre gruppene. Da er gruppeprosessen selv en Markovkjede.
:::`, [
  ø(r`En maur går på hjørnene i et kvadrat og velger nabohjørne med lik sannsynlighet. Forventet antall steg til motsatt hjørne?`, [['Steg', 4]], r`Avstander 2, 1, 0. $k_2=1+k_1$, $k_1=1+\tfrac12k_2$.`, r`$k_2=2+\tfrac12k_2$, så $k_2=4$.`),
  ø(r`Mauren på terningen starter i et hjørne. Hva er sannsynligheten for at den når det motsatte hjørnet før den er tilbake i starthjørnet?`, [['Sannsynlighet', .4]], r`La $h_d$ være sannsynligheten for å nå målet ($d=0$) før start ($d=3$). $h_2=\tfrac13\cdot0+\tfrac23h_1$.`, r`$h_1=\tfrac13+\tfrac23h_2$ og $h_2=\tfrac23h_1$. $h_1=\tfrac13+\tfrac49h_1$, $h_1=\tfrac35$, $h_2=\tfrac25$. Første steg fører alltid til avstand 2, så svaret er $0{,}4$.`, M => [M.hit([[1, 0, 0, 0], [1 / 3, 0, 2 / 3, 0], [0, 2 / 3, 0, 1 / 3], [0, 0, 0, 1]], [0])[2]])]),
 S(2, '', [
  ø(r`Du har 20 kr og satser 10 kr per runde med vinnsannsynlighet $p=0{,}4$. Du stopper ved 50 kr eller 0. Hva er sannsynligheten for å nå 50 kr?`, [['Sannsynlighet', (1 - 1.5 ** 2) / (1 - 1.5 ** 5)]], r`I enheter à 10 kr: $i=2$, $N=5$, $r=q/p=1{,}5$.`, r`$\frac{1-1{,}5^2}{1-1{,}5^5}=\frac{-1{,}25}{-6{,}594}\approx0{,}190$. Et rettferdig spill ville gitt $0{,}4$.`, M => [1 - M.ruin(2, 5, .4)]),
  ø(r`$p=0{,}6$ og ingen øvre grense. Du starter med 3 kr. Hva er sannsynligheten for at du noen gang går tom?`, [['Sannsynlighet', 8 / 27]], r`$(q/p)^i$.`, r`$(0{,}4/0{,}6)^3=(2/3)^3=\tfrac8{27}\approx0{,}296$.`)]),
 S(3, r`
::: eks | Hele matrisen for en $2\times2$-blokk
For $P_T=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ er
$$(I-P_T)^{-1}=\frac1{(1-a)(1-d)-bc}\begin{pmatrix}1-d&b\\c&1-a\end{pmatrix}.$$
Husk den. Den gir på én gang forventet antall besøk, forventet absorpsjonstid (radsummene) og returannsynlighetene ($f_{ii}=1-1/s_{ii}$).
:::

**Absorpsjonssannsynligheter fra $S$:** Er $R$ matrisen av overganger fra transiente til absorberende tilstander, er sannsynligheten for å ende i $a$ fra $i$ lik $(SR)_{ia}$: summer over hvilken tilstand du går *ut* fra.`, [
  ø(r`$P_T=\begin{pmatrix}0{,}5&0{,}25\\0&0{,}5\end{pmatrix}$. Finn forventet antall besøk i tilstand 1 og 2 når du starter i 1, og forventet tid til absorpsjon.`, [['s₁₁', 2], ['s₁₂', 1], ['Tid', 3]], r`Determinanten er $0{,}5\cdot0{,}5-0{,}25\cdot0=0{,}25$.`, r`$S=4\begin{pmatrix}0{,}5&0{,}25\\0&0{,}5\end{pmatrix}=\begin{pmatrix}2&1\\0&2\end{pmatrix}$. Radsummen er 3.`)])],
 feil: [ø(r`Fra tilstand 1 er det 90 % sjanse for å nå $A$ og 10 % for å havne i en annen absorberende tilstand. Hva er $k_1^A=\mathbb E_1[H^A]$?`, valg(3, r`Endelig, omtrent 1`, r`$1/0{,}9$`, r`Kan ikke avgjøres uten $P$`, r`$\infty$`), r`Hva er $H^A$ når kjeden havner i den andre fellen?`, r`Da er $H^A=\infty$, og det skjer med positiv sannsynlighet. Forventningen er uendelig uansett hvor raskt $A$ ellers nås.`)] };

DYP.rekurrens = { mal: [r`Bruke den sterke Markovegenskapen og vite hva en stoppetid er.`, r`Bevise dikotomiteoremet.`, r`Klassifisere tilstander i endelige og uendelige kjeder.`, r`Vise at enkel gange på $\mathbb Z$ er rekurrent bare for $p=\frac12$.`], kan: ['Dikotomiteoremet', 'Rekurrens er en klasseegenskap', 'Gangen på ℤ med Stirling'], sek: [
 S(0, r`
::: eks | Hvorfor stoppetid er nødvendig
La $T$ være tiden *rett før* kjeden første gang treffer 0. Ser du på kjeden fra $T$, vet du nøyaktig hva neste steg er: til 0. Den oppfører seg altså ikke som en ny kjede fra $X_T$. Feilen er at $\{T=n\}$ avhenger av $X_{n+1}$, altså av fremtiden.
:::`, [
  ø(r`Hvilken av disse er **ikke** en stoppetid?`, valg(2, r`Tidspunktet for tredje besøk i tilstand 5`, r`$T=10$`, r`Det siste besøket i tilstand 5`, r`Første tidspunkt kjeden har besøkt alle tilstander`), r`Kan du avgjøre $\{T=n\}$ ved bare å se på $X_0,\dots,X_n$?`, r`«Siste besøk» krever at du vet at kjeden aldri kommer tilbake. En konstant er alltid en stoppetid.`)]),
 S(1, r`
::: merk | Slik husker du beviset
Tre setninger er nok: (1) Hvert besøk er en ny start, så antall besøk er geometrisk: $\mathbb P_i(V_i>r)=f_i^r$. (2) Er $f_i=1$, er antallet uendelig. (3) Forventet antall besøk er både $\frac1{1-f_i}$ og $\sum_np_{ii}^{(n)}$.
:::`, [
  ø(r`En tilstand har $f_i=0{,}8$. Hvor mange ganger besøkes den i snitt når kjeden starter der (medregnet start), og hva er sannsynligheten for nøyaktig ett besøk?`, [['E[V]', 5], ['P(V=1)', .2]], r`$\mathbb P(V>r)=f^r$.`, r`$\frac1{1-0{,}8}=5$ og $\mathbb P(V=1)=1-f_i=0{,}2$.`),
  ø(r`For en tilstand er $p^{(n)}_{ii}=\left(\tfrac13\right)^n$. Er den rekurrent, og hva er $f_i$?`, [['f', 1 / 3]], r`Summer rekken fra $n=0$ og bruk $\sum p_{ii}^{(n)}=\frac1{1-f_i}$.`, r`$\sum_{n\ge0}3^{-n}=\tfrac32<\infty$: transient. $\frac1{1-f_i}=\tfrac32$ gir $f_i=\tfrac13$.`)]),
 N('Klassifisering: en fast oppskrift', r`::: merk | Oppskriften
1. Tegn diagrammet og finn klassene.
2. Er tilstandsrommet endelig? Lukkede klasser er positivt rekurrente, resten er transiente. **Ferdig.**
3. Er klassen uendelig og *ikke* lukket? Transient. **Ferdig.**
4. Er den uendelig og lukket? Velg én enkel tilstand $i$ og prøv ett av disse:
- Regn ut $f_i$ direkte (som i oppgaven under).
- Vis at $\sum_np^{(n)}_{ii}$ konvergerer eller divergerer.
- Finn en invariant *fordeling*: da er kjeden positivt rekurrent.
:::

::: eks | Alder på en maskin
En maskin av alder $i$ overlever neste periode med sannsynlighet $a_i$ (alder $i+1$) og byttes ellers (alder 0). Kjeden er irredusibel når $0<a_i<1$. Fra 0 er
$$\mathbb P_0(T_0>n)=a_0a_1\cdots a_{n-1}.$$
**Rekurrens:** $f_0=1-\lim_n\prod_{k<n}a_k$. Kjeden er rekurrent nøyaktig når produktet går mot 0.

**Positiv rekurrens:** $m_0=\sum_{n\ge0}\mathbb P_0(T_0>n)=\sum_{n\geq 0}\prod_{k<n}a_k$ må være endelig.

**Tre tilfeller:** $a_k=\tfrac12$: produktet er $2^{-n}$, $m_0=2$, positivt rekurrent. $a_k=\frac{k+1}{k+2}$: produktet er $\frac1{n+1}\to0$, men $\sum\frac1{n+1}=\infty$, altså nullrekurrent. $a_k=1-\frac1{(k+2)^2}$: produktet går mot $\tfrac12$, altså transient.
:::`, [
  ø(r`Maskinen over har $a_k=\tfrac34$ for alle $k$. Finn forventet returtid til alder 0.`, [['m₀', 4]], r`Geometrisk rekke $\sum(\tfrac34)^n$.`, r`$m_0=\sum_{n\ge0}(\tfrac34)^n=4$. Positivt rekurrent. (Tiden til bytte er geometrisk med $p=\tfrac14$.)`),
  ø(r`En irredusibel kjede har uendelig mange tilstander, og hver $p_{ii}^{(n)}\to0$. Hva kan du konkludere?`, valg(2, r`Kjeden er transient`, r`Kjeden er nullrekurrent`, r`Kjeden er transient eller nullrekurrent`, r`Kjeden er positivt rekurrent`), r`Den symmetriske gangen på $\mathbb Z$ har også $p_{ii}^{(n)}\to0$.`, r`En positivt rekurrent kjede har langtidsandel $1/m_i>0$ i $i$, så $p_{ii}^{(n)}$ kan ikke gå mot 0. Begge de andre mulighetene finnes.`)]),
 S(2, r`
::: bev | Alternativ utledning med førstestegsanalyse
La $f$ være sannsynligheten for å komme tilbake til 0. Fra 1 er sannsynligheten for å nå 0 lik $\min(1,q/p)$ (ruin mot et uendelig rikt kasino), og fra $-1$ er den $\min(1,p/q)$. Første steg gir
$$f=p\min(1,\tfrac qp)+q\min(1,\tfrac pq)=\min(p,q)+\min(q,p)=2\min(p,q).$$
Altså $f=1$ bare når $p=\tfrac12$. Ellers er $f=1-|p-q|$.
:::`, [
  ø(r`En gange på $\mathbb Z$ har $p=0{,}7$. Finn returnsannsynligheten $f$ og forventet antall besøk i 0 (medregnet start).`, [['f', .6], ['E[V]', 2.5]], r`$f=2\min(p,q)$.`, r`$f=0{,}6$ og $\frac1{1-0{,}6}=2{,}5$.`, () => { let s = 0, c = 1; for (let n = 0; n < 2000; n++) { s += c; c *= (2 * n + 1) * (2 * n + 2) / ((n + 1) * (n + 1)) * .21; } return [1 - 1 / s, s]; }),
  ø(r`Finn $p^{(4)}_{00}$ for den symmetriske gangen på $\mathbb Z$.`, [['Sannsynlighet', 6 / 16]], r`Velg hvilke 2 av 4 steg som går opp.`, r`$\binom42\left(\tfrac12\right)^4=\tfrac6{16}=\tfrac38$.`)])],
 feil: [ø(r`Hvilket utsagn er riktig for den symmetriske gangen på $\mathbb Z$?`, valg(1, r`Den kommer tilbake til 0 med sannsynlighet mindre enn 1`, r`Den kommer tilbake til 0 med sikkerhet, men forventet ventetid er uendelig`, r`Den har stasjonær fordeling $\pi_i=0$`, r`Den er positivt rekurrent fordi alle tilstander kommuniserer`), r`Hva betyr nullrekurrent?`, r`Rekurrent betyr sikker retur, null betyr $m_0=\infty$. $\pi_i=0$ summerer ikke til 1, og irredusibilitet alene sier ingenting om rekurrens.`)] };

DYP.stasjonaer = { mal: [r`Regne ut invariante fordelinger raskt og kontrollere dem.`, r`Forklare hvorfor $\pi_i=1/m_i$.`, r`Vise at $\gamma^k$ er et invariant mål.`, r`Finne alle invariante fordelinger når kjeden har flere klasser.`], kan: ['At γᵏ er invariant', 'π er invariant for dobbeltstokastisk P'], sek: [
 S(0, '', [
  ø(r`$P=\begin{pmatrix}0{,}6&0{,}4&0\\0{,}2&0{,}5&0{,}3\\0&0{,}6&0{,}4\end{pmatrix}$. Finn $\pi$.`, [['π₁', .25], ['π₂', .5], ['π₃', .25]], r`Kolonne 1: $0{,}4\pi_1=0{,}2\pi_2$.`, r`$\pi_2=2\pi_1$. Kolonne 3: $0{,}6\pi_3=0{,}3\pi_2$, så $\pi_3=\tfrac12\pi_2=\pi_1$. Normering: $4\pi_1=1$. $\pi=(\tfrac14,\tfrac12,\tfrac14)$.`, M => M.stat([[.6, .4, 0], [.2, .5, .3], [0, .6, .4]])),
  ø(r`$P=\begin{pmatrix}0&\frac13&\frac23\\1&0&0\\1&0&0\end{pmatrix}$. Finn $\pi_1$ og $\pi_3$.`, [['π₁', .5], ['π₃', 1 / 3]], r`Kjeden er i tilstand 1 annethvert steg.`, r`$\pi_2=\tfrac13\pi_1$, $\pi_3=\tfrac23\pi_1$. Normering: $2\pi_1=1$. $\pi=(\tfrac12,\tfrac16,\tfrac13)$. (Perioden er 2, men $\pi$ finnes likevel.)`, M => { const p = M.stat([[0, 1 / 3, 2 / 3], [1, 0, 0], [1, 0, 0]]); return [p[0], p[2]]; })]),
 N('Raskere veier til π', r`Å løse hele systemet er sjelden nødvendig. Prøv disse i rekkefølge.

**1. Symmetri.** Hvis to tilstander kan bytte navn uten at $P$ endres, har de samme $\pi$.

**2. Dobbeltstokastisk?** Summerer kolonnene til 1, er $\pi$ uniform.

**3. Snittbalanse.** Del tilstandene i to grupper $A$ og $A^c$. I likevekt er strømmen fra $A$ til $A^c$ lik strømmen tilbake:
$$\sum_{i\in A}\sum_{j\notin A}\pi_ip_{ij}=\sum_{j\notin A}\sum_{i\in A}\pi_jp_{ji}.$$
Velg gruppen slik at få piler krysser grensen.

::: bev | Hvorfor snittbalansen gjelder
Summer $\pi_j=\sum_i\pi_ip_{ij}$ over $j\in A$: $\sum_{j\in A}\pi_j=\sum_{i\in A}\pi_i\sum_{j\in A}p_{ij}+\sum_{i\notin A}\pi_i\sum_{j\in A}p_{ij}$. Skriv venstresiden som $\sum_{i\in A}\pi_i\left(\sum_{j\in A}p_{ij}+\sum_{j\notin A}p_{ij}\right)$ og stryk det felles leddet.
:::

::: eks | Snitt i praksis
En kjede på $\{0,1,2,3\}$ går opp ett hakk med sannsynlighet $\tfrac13$ (fra 0, 1, 2) og faller rett til 0 med sannsynlighet $\tfrac23$. Fra 3 går den alltid til 0.

Snitt mellom $\{0,\dots,k-1\}$ og $\{k,\dots,3\}$ krever strøm ned fra flere tilstander, men kolonne $k\ge1$ har bare én pil inn: $\pi_k=\tfrac13\pi_{k-1}$. Altså $\pi=\pi_0(1,\tfrac13,\tfrac19,\tfrac1{27})$. Summen er $\tfrac{40}{27}\pi_0=1$, så $\pi_0=\tfrac{27}{40}$.
:::

::: merk | Velg kolonnen med færrest piler inn
Ligning $j$ inneholder like mange ledd som det går piler *inn* til $j$. Begynn der det er færrest.
:::`, [
  ø(r`På $\{1,2,3,4\}$ i ring går kjeden med klokken med sannsynlighet 0,7 og mot med 0,3. Finn $\pi_1$ og forventet returtid til 1.`, [['π₁', .25], ['m₁', 4]], r`Sjekk kolonnesummene.`, r`Hver kolonne har $0{,}7+0{,}3=1$, så $P$ er dobbeltstokastisk og $\pi_i=\tfrac14$. $m_1=4$.`),
  ø(r`En kjede på $\{0,1,2\}$ går opp ett hakk med $\tfrac12$ og ellers til 0 (fra 0 og 1). Fra 2 går den til 0. Finn $\pi_0$.`, [['π₀', 4 / 7]], r`$\pi_1=\tfrac12\pi_0$, $\pi_2=\tfrac12\pi_1$.`, r`$\pi_0(1+\tfrac12+\tfrac14)=1$, så $\pi_0=\tfrac47$.`, M => [M.stat([[.5, .5, 0], [.5, 0, .5], [1, 0, 0]])[0]])]),
 S(1, r`
::: eks | $\gamma^k$ regnet ut for hånd
Ta kjeden i ring $1\to2\to3\to1$, men med en sløyfe: $p_{22}=\tfrac12$, $p_{23}=\tfrac12$. Med $k=1$ er runden: ett besøk i 1, et geometrisk antall i 2 (snitt 2) og ett i 3. Altså $\gamma^1=(1,2,1)$, $m_1=4$ og $\pi=(\tfrac14,\tfrac12,\tfrac14)$.

Kontroller $\gamma P=\gamma$ i kolonne 2: $1\cdot1+2\cdot\tfrac12=2$ ✓
:::`, [
  ø(r`En kjede har $\pi=(0{,}1,\ 0{,}6,\ 0{,}3)$. Hvor mange besøk i tilstand 2 er det i snitt mellom to besøk i tilstand 1? Og hvor langt er det i snitt mellom besøkene i 1?`, [['γ₂¹', 6], ['m₁', 10]], r`$\gamma_i^k=\pi_i/\pi_k$.`, r`$0{,}6/0{,}1=6$ og $1/0{,}1=10$. Kontroll: $1+6+3=10$ ✓`)]),
 S(2, r`
::: eks | Alle invariante fordelinger
$P=\begin{pmatrix}\frac12&\frac12&0&0\\[1mm]\frac13&\frac23&0&0\\[1mm]\frac14&\frac14&\frac14&\frac14\\[1mm]0&0&0&1\end{pmatrix}$ på $\{1,2,3,4\}$.

**Klasser:** $\{1,2\}$ lukket, $\{3\}$ transient, $\{4\}$ absorberende.

**På $\{1,2\}$:** $\tfrac12\pi_1=\tfrac13\pi_2$ gir $(\tfrac25,\tfrac35)$. **På $\{4\}$:** $(1)$.

**Alle invariante fordelinger:** $\pi=w\left(\tfrac25,\tfrac35,0,0\right)+(1-w)(0,0,0,1)$ for $w\in[0,1]$.

**Langtidsfordelingen fra 3** er den med $w=$ sannsynligheten for å havne i $\{1,2\}$: $h=\tfrac12+\tfrac14h$, $h=\tfrac23$. Altså $(\tfrac4{15},\tfrac6{15},0,\tfrac13)$.
:::`, [
  ø(r`Bruk kjeden over, men start i 3 med sannsynlighet $\tfrac12$ og i 4 med sannsynlighet $\tfrac12$. Finn $\lim_n\mathbb P(X_n=4)$ og $\lim_n\mathbb P(X_n=1)$.`, [['lim P(Xₙ=4)', 2 / 3], ['lim P(Xₙ=1)', 2 / 15]], r`Fra 3 ender $\tfrac13$ i 4 og $\tfrac23$ i $\{1,2\}$.`, r`$\tfrac12+\tfrac12\cdot\tfrac13=\tfrac23$. Resten $\tfrac13$ havner i $\{1,2\}$, og andelen i 1 er $\tfrac25$: $\tfrac2{15}$.`, M => { const L = M.pow([[.5, .5, 0, 0], [1 / 3, 2 / 3, 0, 0], [.25, .25, .25, .25], [0, 0, 0, 1]], 400), x = M.vm([0, 0, .5, .5], L); return [x[3], x[0]]; })])],
 feil: [ø(r`Du har løst $P\pi=\pi$ (kolonnevektor) og fikk $\pi=(1,1,1)$. Hva har skjedd?`, valg(0, r`Du ganget på feil side: $P\mathbf 1=\mathbf 1$ gjelder for alle stokastiske matriser`, r`Kjeden er dobbeltstokastisk`, r`Kjeden har ingen stasjonær fordeling`, r`Du glemte bare å normere`), r`Hva sier radsummene om $P\mathbf 1$?`, r`Radsum 1 betyr nøyaktig $P\mathbf 1=\mathbf 1$. Den invariante fordelingen er en *venstre* egenvektor: $\pi P=\pi$.`)] };

DYP.konvergens = { mal: [r`Formulere konvergensteoremet med alle betingelser.`, r`Gjennomføre koblingsbeviset.`, r`Skille konvergens av fordeling fra konvergens av tidsgjennomsnitt.`, r`Regne langtidskostnader med ergodeteoremet.`], kan: ['Koblingsbeviset for konvergens', 'Ergodeteoremet fra store talls lov'], sek: [
 S(0, r`
::: eks | Koblingen i et regneeksempel
To uavhengige kopier av $P=\begin{pmatrix}\frac12&\frac12\\\frac12&\frac12\end{pmatrix}$, én fra 1 og én fra 2. I hvert steg er sannsynligheten for å møtes $\tfrac12$, uansett hvor de er. Altså $\mathbb P(T>n)=2^{-n}$, og beviset gir $|\mathbb P(X_n=j)-\pi_j|\le2^{-n}$. (Her er avstanden egentlig 0 etter ett steg. Koblingen gir en *øvre grense*, ikke den eksakte farten.)
:::`, [
  ø(r`Hvilken betingelse kan **ikke** fjernes uten at $p_{ij}^{(n)}\to\pi_j$ kan svikte?`, valg(3, r`Bare irredusibilitet`, r`Bare aperiodisitet`, r`Bare at $\pi$ finnes`, r`Alle tre trengs`), r`Finn et moteksempel for hver: to absorberende tilstander, ringen, den symmetriske gangen.`, r`Uten irredusibilitet avhenger grensen av starten. Uten aperiodisitet svinger den. Uten $\pi$ går sannsynlighetene mot 0.`),
  ø(r`$P=\begin{pmatrix}0{,}9&0{,}1\\0{,}4&0{,}6\end{pmatrix}$. Finn $\lim_np_{12}^{(n)}$ og avstanden $|p_{12}^{(3)}-\pi_2|$.`, [['Grense', .2], ['Avstand', .025]], r`$\lambda_2=0{,}5$ og $p^{(n)}_{12}=\pi_2(1-\lambda_2^n)$.`, r`$\pi_2=\frac{0{,}1}{0{,}5}=0{,}2$. Avstanden er $\pi_2\cdot0{,}5^3=0{,}025$.`, M => { const P = [[.9, .1], [.4, .6]]; return [M.pow(P, 200)[0][1], Math.abs(M.pow(P, 3)[0][1] - .2)]; })]),
 N('Slik skriver du begrunnelsen på eksamen', r`«Vil kjeden konvergere?» gir poeng for *betingelsene*, ikke for svaret ja eller nei. En fullgod besvarelse har fire setninger:

1. **Irredusibel:** «$1\to2\to3\to1$ har positiv sannsynlighet, så alle tilstander kommuniserer.» Vis veien.
2. **Aperiodisk:** «$p_{22}>0$, og periode er en klasseegenskap.»
3. **$\pi$ finnes:** «Tilstandsrommet er endelig, så kjeden er positivt rekurrent og har en entydig invariant fordeling.»
4. **Konklusjon:** «Etter konvergensteoremet går $\mathbb P(X_n=j)\to\pi_j$ for enhver startfordeling.»

::: merk | Hvis svaret er nei
Er kjeden periodisk: vis at $p^{(n)}_{ii}=0$ for uendelig mange $n$ og nevn at tidsgjennomsnittet likevel konvergerer. Har kjeden flere lukkede klasser: vis at grensen avhenger av starten.
:::

::: eks | Periodisk, men ikke håpløs
For en kjede med periode $d$ konvergerer $p_{jj}^{(nd)}\to d\,\pi_j$: kjeden er i $j$ bare hvert $d$-te steg, og da med $d$ ganger så høy sannsynlighet.
:::`, [
  ø(r`En kjede med periode 2 har $\pi_1=0{,}3$. Hva er $\lim_np_{11}^{(2n)}$?`, [['Grense', .6]], r`$d\pi_j$.`, r`$2\cdot0{,}3=0{,}6$. I oddetallssteg er sannsynligheten 0, og snittet av 0,6 og 0 er 0,3 ✓`),
  ø(r`$P=\begin{pmatrix}0&\frac12&\frac12\\\frac12&0&\frac12\\\frac12&\frac12&0\end{pmatrix}$ har ingen sløyfer. Konvergerer $p_{ij}^{(n)}$?`, valg(1, r`Nei, uten sløyfer er kjeden alltid periodisk`, r`Ja, returlengdene 2 og 3 har sfd 1`, r`Nei, perioden er 2`, r`Ja, fordi $P$ er symmetrisk`), r`Finn en returvei av lengde 2 og en av lengde 3.`, r`$1\to2\to1$ og $1\to2\to3\to1$ gir $\gcd(2,3)=1$. Symmetri gir uniform $\pi$, men er ikke nok alene for konvergens.`)]),
 S(1, '', [
  ø(r`Fra tilstand 1 havner kjeden i den lukkede, aperiodiske klassen $C$ med sannsynlighet 0,3. I $C$ er $\pi^C_5=0{,}4$. Hva er $\lim_np_{15}^{(n)}$?`, [['Grense', .12]], r`Sannsynlighet for å havne i klassen ganger likevekten der.`, r`$0{,}3\cdot0{,}4=0{,}12$.`)]),
 S(2, r`
::: eks | Hvor ofte skjer en bestemt overgang?
Andelen steg som er et hopp $i\to j$ går mot $\pi_ip_{ij}$. **Begrunnelse:** Paret $(X_n,X_{n+1})$ er selv en Markovkjede med invariant fordeling $\pi_ip_{ij}$, og ergodeteoremet brukes på den.

**Bruk:** I værmodellen er $\pi=(\tfrac23,\tfrac13)$. Skifte fra sol til regn skjer i andelen $\tfrac23\cdot0{,}2=\tfrac2{15}$ av dagene, altså hver 7,5. dag i snitt. Skifte fra regn til sol skjer like ofte ($\tfrac13\cdot0{,}4$), som det må.
:::`, [
  ø(r`En maskin er i drift (1) eller stans (2): $p_{12}=0{,}1$, $p_{21}=0{,}5$. En dag i drift gir 1000 kr, en dag i stans koster 400 kr, og hver *overgang* fra drift til stans koster i tillegg 600 kr. Finn gjennomsnittlig resultat per dag.`, [['Kr per dag', 5 / 6 * 1000 - 400 / 6 - 50]], r`$\pi=(\tfrac56,\tfrac16)$. Andelen dager med overgang $1\to2$ er $\pi_1p_{12}$.`, r`$\tfrac56\cdot1000-\tfrac16\cdot400-\tfrac56\cdot0{,}1\cdot600=833{,}3-66{,}7-50=716{,}7$ kr.`)])],
 feil: [ø(r`Kjeden i ring $1\to2\to3\to1$: hvilket utsagn er riktig?`, valg(2, r`$\pi$ finnes ikke, fordi kjeden er periodisk`, r`$p_{11}^{(n)}\to\tfrac13$`, r`Andelen tid i 1 går mot $\tfrac13$, men $p_{11}^{(n)}$ konvergerer ikke`, r`Verken $\pi$ eller tidsgjennomsnittet finnes`), r`Hvilke teoremer krever aperiodisitet?`, r`Bare konvergensteoremet krever aperiodisitet. $\pi=(\tfrac13,\tfrac13,\tfrac13)$ finnes, og ergodeteoremet gjelder.`)] };

DYP.reversibilitet = { mal: [r`Finne den reverserte kjeden.`, r`Bruke detaljert balanse til å finne $\pi$ raskt.`, r`Avgjøre om en kjede er reversibel.`, r`Konstruere en Metropolis–Hastings-kjede og bevise at den virker.`], kan: ['Detaljert balanse ⇒ invariant', 'Metropolis–Hastings har riktig π'], sek: [
 S(0, r`
::: eks | En kjede som ikke er reversibel
I ringen $1\to2\to3\to1$ med $p$ medurs og $1-p$ moturs er $\pi$ uniform. Da er $\hat p_{ji}=\frac{\pi_ip_{ij}}{\pi_j}=p_{ij}$, altså $\hat P=P^T$. Baklengs går kjeden moturs med sannsynlighet $p$. Bare $p=\tfrac12$ gir reversibilitet.

**Med sykluskriteriet:** medurs $p^3$, moturs $(1-p)^3$. Like bare når $p=\tfrac12$ ✓
:::`, [
  ø(r`$P=\begin{pmatrix}0{,}5&0{,}5&0\\0{,}25&0{,}5&0{,}25\\0&0{,}5&0{,}5\end{pmatrix}$. Finn $\pi$ med detaljert balanse. Oppgi $\pi_2$, og $\hat p_{21}$ i den reverserte kjeden.`, [['π₂', .5], ['p̂₂₁', .25]], r`$0{,}5\pi_1=0{,}25\pi_2$. En reversibel kjede har $\hat P=P$.`, r`$\pi_2=2\pi_1=2\pi_3$, så $\pi=(\tfrac14,\tfrac12,\tfrac14)$. Kjeden er reversibel, så $\hat p_{21}=p_{21}=0{,}25$.`),
  ø(r`$p_{12}=\tfrac12,p_{13}=\tfrac12,p_{21}=\tfrac14,p_{23}=\tfrac34,p_{31}=\tfrac13,p_{32}=\tfrac23$. Finn produktet rundt sykelen $1\to2\to3\to1$ og motsatt vei. Er kjeden reversibel?`, [['1→2→3→1', 1 / 8], ['1→3→2→1', 1 / 12]], r`Kolmogorovs sykluskriterium.`, r`$\tfrac12\cdot\tfrac34\cdot\tfrac13=\tfrac18$ og $\tfrac12\cdot\tfrac23\cdot\tfrac14=\tfrac1{12}$. Ulike, altså **ikke** reversibel.`)]),
 N('Detaljert balanse på vektede grafer', r`Enhver reversibel kjede kan leses som en tilfeldig gange på en graf med vekter, og omvendt.

::: teo | Vektet graf
La hver kant $\{i,j\}$ ha vekt $w_{ij}=w_{ji}\ge0$, og sett $w_i=\sum_jw_{ij}$. Gangen med $p_{ij}=w_{ij}/w_i$ er reversibel med $\pi_i=w_i/W$, der $W=\sum_iw_i<\infty$.
:::

::: bev | Utledning
$\pi_ip_{ij}=\frac{w_i}W\cdot\frac{w_{ij}}{w_i}=\frac{w_{ij}}W$, som er symmetrisk i $i$ og $j$.
:::

::: eks | Veinett
Tre byer: vekt 3 på A–B, 1 på B–C, 2 på A–C. $w_A=5$, $w_B=4$, $w_C=3$, $W=12$. Altså $\pi=(\tfrac5{12},\tfrac4{12},\tfrac3{12})$, og $p_{AB}=\tfrac35$. Ingen ligninger er løst.
:::`, [
  ø(r`Kanter: 1–2 med vekt 4, 2–3 med vekt 1, 3–4 med vekt 5. Finn $\pi_2$ og forventet returtid til 1.`, [['π₂', .25], ['m₁', 5]], r`$w=(4,5,6,5)$.`, r`$W=20$. $\pi_2=\tfrac5{20}=\tfrac14$, $\pi_1=\tfrac4{20}$, $m_1=5$.`, M => { const p = M.stat([[0, 1, 0, 0], [.8, 0, .2, 0], [0, 1 / 6, 0, 5 / 6], [0, 0, 1, 0]]); return [p[1], 1 / p[0]]; }),
  ø(r`En konge går tilfeldig på et $3\times3$-brett (alle naboruter, også skrått, like sannsynlige). Hvor lenge er det i snitt mellom besøk i midten?`, [['Steg', 5]], r`Hjørner har grad 3, kantruter grad 5, midten grad 8.`, r`Gradsum: $4\cdot3+4\cdot5+8=40$. $\pi_{\text{midt}}=\tfrac8{40}$, returtid 5.`)]),
 S(1, r`
::: eks | Usymmetrisk forslag: hvorfor $q_{ji}/q_{ij}$ må være med
Mål: $\pi=(\tfrac14,\tfrac34)$. Forslag: fra 1 alltid til 2 ($q_{12}=1$), fra 2 til 1 med sannsynlighet $\tfrac12$ (ellers foreslås 2).
$$\alpha_{12}=\min\left(1,\frac{\frac34\cdot\frac12}{\frac14\cdot1}\right)=1,\qquad\alpha_{21}=\min\left(1,\frac{\frac14\cdot1}{\frac34\cdot\frac12}\right)=\frac23.$$
Altså $p_{12}=1$, $p_{21}=\tfrac12\cdot\tfrac23=\tfrac13$. Kontroll: $\tfrac14\cdot1=\tfrac34\cdot\tfrac13$ ✓

Hadde du brukt $\min(1,\pi_j/\pi_i)$, ville $p_{21}=\tfrac12\cdot\tfrac13=\tfrac16$ og likevekten blitt $(\tfrac17,\tfrac67)$. Feil fordeling.
:::

::: merk | Praktiske råd
Kast de første stegene (innkjøring) mens kjeden finner frem. Etterfølgende trekk er avhengige, så $n$ steg gir mindre informasjon enn $n$ uavhengige trekk. For høy *eller* for lav akseptrate er et dårlig tegn.
:::`, [
  ø(r`Metropolis på $\{1,2,3,4\}$ i ring med $\pi\propto(1,2,4,2)$. Forslag: nabo med $\tfrac12$ hver. Finn $p_{32}$ og $p_{33}$.`, [['p₃₂', .25], ['p₃₃', .5]], r`Aksept fra 3 til 2 er $\tfrac24$.`, r`$p_{32}=\tfrac12\cdot\tfrac12=\tfrac14$, det samme for $p_{34}$. $p_{33}=1-\tfrac14-\tfrac14=\tfrac12$.`),
  ø(r`Mål $\pi=(\tfrac13,\tfrac23)$. Forslag: $q_{12}=1$, $q_{21}=\tfrac14$. Finn akseptsannsynlighetene $\alpha_{12}$ og $\alpha_{21}$.`, [['α₁₂', .5], ['α₂₁', 1]], r`$\alpha_{12}=\min\left(1,\frac{\pi_2q_{21}}{\pi_1q_{12}}\right)$.`, r`$\frac{\frac23\cdot\frac14}{\frac13}=\tfrac12$. Motsatt vei er forholdet 2, så $\alpha_{21}=1$. Kontroll: $\tfrac13\cdot\tfrac12=\tfrac23\cdot\tfrac14$ ✓`, M => { const p = M.stat([[.5, .5], [.25, .75]]); return [p[0] * 1.5, 1]; })])],
 feil: [ø(r`Detaljert balanse har ingen løsning for en irredusibel kjede på $\{1,2,3\}$. Hva betyr det?`, valg(1, r`Kjeden har ingen stasjonær fordeling`, r`Kjeden er ikke reversibel, men $\pi$ finnes og må regnes ut fra $\pi P=\pi$`, r`Kjeden er periodisk`, r`Kjeden er transient`), r`Endelig og irredusibel: hva vet du da om $\pi$?`, r`Detaljert balanse er tilstrekkelig, ikke nødvendig. En endelig irredusibel kjede har alltid en $\pi$.`)] };
})();
