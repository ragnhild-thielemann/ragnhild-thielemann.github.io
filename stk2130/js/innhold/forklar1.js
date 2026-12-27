/* Grundige forklaringer til modul 1–7. FORKLAR['nr'] = [før teorien, etter teorien]. */
(function () { const r = String.raw, F = window.FORKLAR = window.FORKLAR || {};
F['1.1'] = [r`Før du kan studere noe tilfeldig som utvikler seg over tid, må du kjenne byggeklossene. Hver fordeling i tabellen svarer på sitt eget spørsmål, og det er spørsmålet du skal kjenne igjen i en oppgavetekst:

- **Bernoulli:** Skjedde det, ja eller nei?
- **Binomisk:** Hvor mange ganger skjedde det på $n$ uavhengige forsøk?
- **Geometrisk:** Hvor mange forsøk måtte til før det skjedde første gang?
- **Poisson:** Hvor mange ganger skjedde det i et tidsrom, når hendelsene er sjeldne og uavhengige?
- **Eksponentiell:** Hvor lang tid gikk det til det skjedde?
- **Normal:** Hva blir summen av svært mange små, uavhengige bidrag?

De henger sammen parvis. Geometrisk og eksponentiell er samme idé, *vente på noe*, i diskret og kontinuerlig tid. Binomisk og Poisson er også samme idé, *telle noe*: deler du en time i $n$ små biter der hver har sannsynlighet $m/n$ for en hendelse, går den binomiske fordelingen mot Poisson$(m)$ når $n$ vokser.`,
r`**Hvorfor regel 1 og regel 3 er så sterke sammen.** Linearitet gjelder uten noe krav om uavhengighet. Derfor kan du dele et vanskelig antall opp i enkle ja/nei-spørsmål, ta forventningen av hvert og legge sammen, selv om svarene påvirker hverandre.

Et eksempel: 30 studenter legger jakken sin i en haug, og alle tar en tilfeldig jakke hjem. Hvor mange får sin egen? La $\mathbf 1_i$ være 1 når student $i$ får sin egen jakke. Da er $\mathbb E[\mathbf 1_i]=\tfrac1{30}$. Antallet er $\sum_i\mathbf 1_i$, så forventningen er $30\cdot\tfrac1{30}=1$. Indikatorene er avhengige (får 29 sin egen, får den siste det også), men det spiller ingen rolle for forventningen. For *variansen* ville det gjort det, og det er nettopp derfor kovariansleddet står i regel 2.

**Halesummen i ord.** $\mathbb E[N]=\sum_n\mathbb P(N>n)$ sier: tell ett poeng for hvert steg du fortsatt ikke er ferdig. Summen av poengene er tiden det tok. Tenk på den slik hver gang du skal finne en forventet ventetid.`];
F['1.2'] = [r`En vanlig stokastisk variabel er ett tilfeldig tall. En stokastisk **prosess** er en hel film av tilfeldige tall, ett for hvert tidspunkt. Du kan se på den på to måter, og du bytter mellom dem hele tiden.

**Frys tiden.** Velg et tidspunkt, for eksempel $t=5$. Da er $X_5$ en helt vanlig stokastisk variabel med en fordeling, en forventning og en varians. Spørsmål som «hva er sannsynligheten for minst tre kunder klokka fem?» er av denne typen.

**Frys tilfeldigheten.** Tenk at naturen har trukket alle utfallene på forhånd, og kall denne trekningen $\omega$. Da er $t\mapsto X_t(\omega)$ en vanlig funksjon av tiden, én bestemt kurve. Det er den du ser når du kjører en simulering én gang. Spørsmål som «når når kurven 10 for første gang?» er av denne typen.`,
r`**Hvorfor holder det ikke å kjenne fordelingen ved hvert tidspunkt?** Fordi den ikke sier noe om hvordan tidspunktene henger sammen. Ta to prosesser der $X_n$ alltid er 0 eller 1 med sannsynlighet $\tfrac12$. I den første kaster du en ny mynt hver gang. I den andre kaster du én mynt ved start og beholder resultatet for alltid. Ved hvert enkelt tidspunkt er de umulige å skille. Men i den første skifter verdien i annethvert steg i snitt, og i den andre aldri.

Det som skiller prosesser, er altså **avhengigheten over tid**. Hele faget handler om prosesser der denne avhengigheten er enkel nok til å regne på. Markovegenskapen i neste modul er den viktigste måten å gjøre den enkel på.

**Et ord om $(\Omega,\mathcal F,\mathbb P)$.** At alle $X_t$ ligger på *samme* sannsynlighetsrom, betyr bare at de er deler av samme eksperiment, slik at det gir mening å spørre om $\mathbb P(X_1=2,\,X_5=3)$.`];
F['1.3'] = [r`Et problem er ofte vanskelig fordi noe er ukjent. Hadde du bare visst hvilken dør rotten valgte, hvor mange krav som kom inn eller hvilken maskin du fikk, ville resten vært enkelt. Betinging er å *late som du vet det*, regne ut svaret i hvert tilfelle, og så ta et veid gjennomsnitt over tilfellene.

**Et eksempel uten symboler.** En butikk får 30 % av varene fra leverandør A og 70 % fra B. A har 10 % feil og B har 2 % feil. Andelen feil totalt er $0{,}3\cdot0{,}1+0{,}7\cdot0{,}02=0{,}044$. Du har nettopp brukt total sannsynlighet: feilandelen i hver gruppe, veid med gruppens størrelse.

**Hva er $\mathbb E[X\mid Y]$?** Når $Y$ får verdien $y$, er $\mathbb E[X\mid Y=y]$ et tall: snittet av $X$ i den gruppen. Før du vet hva $Y$ blir, er også gruppesnittet tilfeldig. Derfor er $\mathbb E[X\mid Y]$ en stokastisk variabel. Tar du snittet av gruppesnittene, veid med gruppestørrelsen, får du totalsnittet. Det er alt $\mathbb E[X]=\mathbb E[\mathbb E[X\mid Y]]$ sier.`,
r`**Total varians i ord.** Tenk på høyden til alle elever på en skole, gruppert etter klassetrinn. Høyden varierer av to grunner:

1. Elever på *samme* trinn er ulike. Det er $\mathbb E[\operatorname{Var}(X\mid Y)]$, snittvariasjonen *innad* i gruppene.
2. *Snitthøyden* er ulik fra trinn til trinn. Det er $\operatorname{Var}(\mathbb E[X\mid Y])$, variasjonen *mellom* gruppene.

Totalvariansen er summen. Glemmer du det andre leddet, later du som om alle trinn er like høye.

**Samme tanke i den tilfeldige summen.** $\sigma^2\,\mathbb E[N]$ er usikkerheten fordi hvert krav varierer. $\mu^2\operatorname{Var}(N)$ er usikkerheten fordi *antallet* krav varierer. Hvorfor $\mu^2$? Fordi ett ekstra krav flytter summen med omtrent $\mu$, og varians måles i kvadrat. Sett $\sigma=0$ som en kontroll: da koster hvert krav nøyaktig $\mu$, $S=\mu N$, og $\operatorname{Var}(S)=\mu^2\operatorname{Var}(N)$. Akkurat det formelen gir.`];
F['1.4'] = [r`Du vil vite hvor lang tid noe tar i snitt. Den direkte måten er å liste opp alle mulige forløp, finne sannsynligheten for hvert og summere. Ofte er det uendelig mange forløp. Førstestegsmetoden slipper unna med et triks: **etter ett steg står du overfor et problem du allerede har gitt et navn.**

Se på kast til første kron. Kall forventet antall kast $x$. Du kaster én gang, og det koster 1 uansett. Blir det kron, er du ferdig. Blir det mynt, har du kastet bort ett kast og står nøyaktig der du startet, med $x$ forventede kast igjen. Så $x$ er 1 pluss $(1-p)$ ganger $x$. Det ukjente står på begge sider, men det er en vanlig ligning med én ukjent.

Metoden virker fordi prosessen ikke husker. Hadde rotten i labyrinten lært av feilene sine, ville situasjonen etter dør 2 vært en *annen* enn ved start, og da måtte den hatt sitt eget navn.`,
r`**Les rottens ligning ledd for ledd.** I $x=\tfrac13\cdot2+\tfrac13(3+x)+\tfrac13(5+x)$ er hver parentes *total tid hvis denne døren ble valgt*. Dør 1 koster 2 minutter, og så er du ute, derfor bare 2. Dør 2 koster 3 minutter, og så begynner alt på nytt, derfor $3+x$.

**Kontroll med en helt annen metode.** Antall dørvalg er geometrisk med $p=\tfrac13$, altså 3 i snitt. Ett dørvalg tar i snitt $\tfrac{2+3+5}3=\tfrac{10}3$ minutter. Produktet er 10 minutter ✓. Å finne svaret på to måter er den beste feilsjekken du har på eksamen.

**Når én ukjent ikke er nok.** Venter du på to kron *på rad*, er situasjonen etter ett kron bedre enn ved start. Da trenger du to navn: $a$ fra start og $b$ når siste kast var kron. Du får to ligninger: $a=1+pb+(1-p)a$ og $b=1+(1-p)a$. Tommelfingerregel: ett navn for hver situasjon som er *vesentlig forskjellig* for det som skal skje videre. Disse situasjonene er tilstandene i en Markovkjede.`];
F['1.5'] = [r`Hukommelsesløshet betyr at **ventetiden du har bak deg, ikke hjelper deg.** Du kaster terning og venter på en sekser. Etter ti bomkast er sjansen på neste kast fortsatt $\tfrac16$, og forventet gjenværende ventetid er fortsatt 6 kast. Terningen vet ikke at du har ventet.

Mange ting er *ikke* slik. En bilmotor som har gått 300 000 km, er nærmere havari enn en ny. En buss som går hvert tiende minutt og ikke er kommet på ni, kommer snart. Slike ventetider husker.

Teoremet under sier noe overraskende sterkt: i kontinuerlig tid er det **bare én** familie av fordelinger uten hukommelse, den eksponentielle. Du velger den altså ikke fordi den er praktisk. Har du først antatt at fortiden ikke teller, er det den eneste som er igjen.`,
r`**Regnestykket i hukommelsesløsheten.** $\mathbb P(T>s+t\mid T>s)$ er per definisjon $\frac{\mathbb P(T>s+t)}{\mathbb P(T>s)}$, fordi $T>s+t$ automatisk betyr $T>s$. Med $\mathbb P(T>t)=e^{-\lambda t}$ blir brøken $e^{-\lambda(s+t)}/e^{-\lambda s}=e^{-\lambda t}$. Potensreglene gjør jobben: å gange sannsynligheter er å legge sammen tider.

**Hva betyr raten $\lambda$?** Den er antall hendelser per tidsenhet. Er $\lambda=3$ per time, venter du i snitt $\tfrac13$ time. Raten kan godt være større enn 1, for den er ingen sannsynlighet. Den blir til en sannsynlighet først når du ganger med et lite tidsrom: sjansen for at det skjer i løpet av de neste $h$ timene er omtrent $\lambda h$ når $h$ er liten. Regn etter med $\lambda=3$ og $h=0{,}01$: $1-e^{-0{,}03}=0{,}02955$ mot $\lambda h=0{,}03$.

**En felle.** «Forventet 10 minutter» betyr *ikke* at halvparten venter mer enn 10 minutter. $\mathbb P(T>10)=e^{-1}\approx0{,}37$. Medianen er $\ln2\cdot10\approx6{,}9$ minutter. Noen få svært lange ventetider trekker snittet opp.`];
F['1.6'] = [r`En genererende funksjon er en måte å pakke en hel fordeling inn i én funksjon. Sannsynlighetene legges som koeffisienter foran $s,s^2,s^3,\dots$. Selve $s$ har ingen tolkning i seg selv. Den er en klesknagg: koeffisienten foran $s^3$ *er* $\mathbb P(X=3)$.

Hvorfor gjøre dette? Fordi det gjør en tung operasjon lett. Å finne fordelingen til en sum $X+Y$ krever normalt at du går gjennom alle måter å dele opp totalen på. Men når du ganger to polynomer, gjør algebraen nettopp dette for deg: $s^2\cdot s^3=s^5$, eksponentene legges sammen.

**Prøv med to mynter.** For én mynt er $G(s)=\tfrac12+\tfrac12s$ (0 eller 1 kron). For to: $G(s)^2=\tfrac14+\tfrac12s+\tfrac14s^2$. Les av: ingen kron $\tfrac14$, ett kron $\tfrac12$, to kron $\tfrac14$ ✓.`,
r`**Hvorfor de tre egenskapene stemmer.**

*$G(0)=\mathbb P(X=0)$:* setter du $s=0$, forsvinner alle ledd unntatt konstantleddet.

*$G'(1)=\mathbb E[X]$:* deriver $\sum p_ks^k$ til $\sum kp_ks^{k-1}$ og sett $s=1$. Da står det $\sum kp_k$, som er definisjonen av forventning.

*$G_{X+Y}=G_XG_Y$:* $\mathbb E[s^{X+Y}]=\mathbb E[s^Xs^Y]=\mathbb E[s^X]\,\mathbb E[s^Y]$. Siste likhet krever uavhengighet.

**Den tilfeldige summen, $G_S(s)=G_N(G_X(s))$.** Gitt $N=n$ er summen av $n$ uavhengige ledd, så den genererende funksjonen er $G_X(s)^n$. Snittet over $n$ er $\sum_n\mathbb P(N=n)\,G_X(s)^n$. Det er $G_N$ med $G_X(s)$ satt inn der det før sto $s$. Du setter altså en funksjon inn i en annen, og i modul 8 gjør du det om og om igjen, én gang per generasjon.

**Kontroll du alltid kan gjøre:** $G(1)=1$, for sannsynlighetene summerer til 1. Får du noe annet, er det en regnefeil.`];
F['2.1'] = [r`Tenk på et brettspill der du flytter etter terningkast. For å vite hva som kan skje i neste trekk, trenger du bare å vite *hvilken rute du står på*. Hvordan du kom dit, er likegyldig. Det er Markovegenskapen: **nåtiden inneholder alt fremtiden trenger å vite om fortiden.**

En Markovkjede er helt bestemt av to ting:

- **Startfordelingen $\lambda$:** hvor begynner vi? Ofte bare «i tilstand 3», og da er $\lambda_3=1$.
- **Overgangsmatrisen $P$:** hva er sjansene for hver mulig forflytning? Rad $i$ er en liten fordeling for seg: «gitt at jeg er i $i$ nå, hvor er jeg i neste steg?» Derfor summerer hver rad til 1.

At kjeden er **tidshomogen**, betyr at reglene er de samme hele tiden. Sjansen for å gå fra 1 til 2 er den samme i steg 5 som i steg 500.`,
r`**Les definisjonen med ord.** Punkt 2 har hele historien $X_0=i_0,\dots,X_n=i_n$ til høyre for betingingsstreken, men høyresiden $p_{i_ni_{n+1}}$ avhenger bare av den *siste* verdien $i_n$. Resten av historien er med i spørsmålet og borte i svaret.

**Hvorfor kan vi gange sannsynligheter langs en bane?** Normalt må du for hvert steg bruke sannsynligheten *gitt alt som har skjedd før*. Markovegenskapen sier at denne er lik sannsynligheten gitt bare forrige tilstand, altså et tall du leser rett ut av $P$.

**Et talleksempel.** Start i sol. Kjeden har $p_{\text{sol,sol}}=0{,}8$, $p_{\text{sol,regn}}=0{,}2$ og $p_{\text{regn,regn}}=0{,}6$. Banen sol, sol, regn, regn har sannsynlighet $0{,}8\cdot0{,}2\cdot0{,}6=0{,}096$.

**Hvorfor er $X_{n+1}$ og $X_{n-1}$ likevel avhengige?** Regnet det i går, regner det trolig i dag, og da regner det trolig i morgen. Gårsdagen påvirker morgendagen, men *bare gjennom* i dag. Vet du allerede været i dag, har gårsdagen ikke mer å fortelle.`];
F['2.2'] = [r`Å oversette en tekst til en matrise er en ferdighet du må øve opp, for resten av oppgaven bygger på den. Fremgangsmåten er alltid den samme.

**1. Bestem hva tilstanden er.** Still spørsmålet: «Hva er det minste jeg må vite nå for å kunne beskrive neste steg?» I urneeksempelet holder det med antall røde i urne A. Da vet du også antall blå i A og alt om B, siden totalen er fast.

**2. List alle verdiene.** Ta med ytterpunktene. Det er 0 og det største tallet folk glemmer.

**3. Gå inn i én tilstand om gangen.** Lat som du *står der*. Tegn situasjonen med konkrete tall. Hva kan skje? Hva fører hvert utfall til?

**4. Slå sammen utfall som gir samme nye tilstand.** Det er her det oftest går galt. I urne-eksempelet fører både «rød mot rød» og «blå mot blå» tilbake til 1, og begge må telles.`,
r`**Rad 1, langsommere.** Du står med én rød og én blå i hver urne. Du trekker én kule fra A og én fra B. Det er fire like sannsynlige kombinasjoner:

| Fra A | Fra B | Røde i A etterpå |
| rød | rød | 1 |
| rød | blå | 0 |
| blå | rød | 2 |
| blå | blå | 1 |

To av fire gir 1, én gir 0 og én gir 2. Raden blir $(\tfrac14,\tfrac12,\tfrac14)$. Lag en slik tabell når du er usikker. Den tar et halvt minutt og fjerner nesten alle feil.

**Hvorfor ganges $\tfrac12\cdot\tfrac12$?** Fordi trekningene fra A og B er uavhengige. Hadde begge kulene blitt trukket fra *samme* urne uten tilbakelegging, ville andre trekning avhengt av den første, og du måtte brukt betingede sannsynligheter.

**Radsummen er en sikring, ikke et bevis.** Får du ikke 1, er det garantert feil. Får du 1, kan to feil ha opphevet hverandre. Gjør derfor også en rimelighetskontroll: er de mest sannsynlige overgangene de du ville gjettet?`];
F['2.3'] = [r`$P$ forteller hva som skjer på *ett* steg. Hva med to? For å komme fra $i$ til $j$ på to steg må du innom *en eller annen* tilstand $k$ på veien. Du vet ikke hvilken, så du går gjennom alle: sannsynligheten for $i\to k\to j$ er $p_{ik}p_{kj}$, og så summerer du over $k$.

Skriv det ut for sol–regn: fra sol til sol på to dager går enten via sol ($0{,}8\cdot0{,}8$) eller via regn ($0{,}2\cdot0{,}4$). Summen er 0,72.

Se nå på hvordan du ganger to matriser: element $(i,j)$ i $P\cdot P$ er rad $i$ ganger kolonne $j$, altså $\sum_kp_{ik}p_{kj}$. **Det er nøyaktig samme sum.** Matrisemultiplikasjon er ikke bare et praktisk triks her. Den *er* «summer over alle mellomstasjoner».`,
r`**Hvorfor er $\lambda P$ en rad ganger en matrise, og ikke omvendt?** Komponent $j$ av $\lambda P$ er $\sum_i\lambda_ip_{ij}$: sannsynligheten for å starte i $i$, ganger sannsynligheten for å gå derfra til $j$, summert over alle startsteder. Det er total sannsynlighet. Radvektoren $\lambda$ er altså en *fordeling som flyttes ett steg frem*.

Setter du matrisen til venstre, $Pv$, får du noe annet: $\sum_jp_{ij}v_j$ er *forventet verdi av $v$ etter ett steg fra $i$*. Begge deler brukes i faget. **Fordelinger er rader og ganges fra venstre. Verdier er kolonner og ganges fra høyre.**

**Totilstandsformelen, hva skjer egentlig?** I steg 3 har vi $x_{n+1}=cx_n+\beta$ med $c=1-\alpha-\beta$. Finn først verdien som ikke endrer seg: $x^*=cx^*+\beta$, altså $x^*=\beta/(1-c)=\beta/(\alpha+\beta)$. Trekk ligningene fra hverandre: $x_{n+1}-x^*=c(x_n-x^*)$. Avviket ganges med $c$ i hvert steg, så etter $n$ steg er det $c^n$ ganger startavviket $1-x^*=\alpha/(\alpha+\beta)$.

Er $c$ nær 1, glemmer kjeden sakte. Er $c=0$, er alt glemt etter ett steg. Er $c$ negativ, hopper kjeden fram og tilbake rundt likevekten.`];
F['2.4'] = [r`Å regne ut $P^{100}$ ved å gange hundre ganger er håpløst for hånd. Men én type matrise er lett å opphøye: en diagonalmatrise. Der opphøyer du bare hvert tall på diagonalen.

Ideen er derfor å *bytte koordinater* slik at $P$ blir diagonal, opphøye der, og bytte tilbake: $P^n=UD^nU^{-1}$. Alt i midten forsvinner fordi $U^{-1}U=I$: $P^2=UDU^{-1}\,UDU^{-1}=UD^2U^{-1}$.

Det fine er at du **slipper å regne ut $U$**. Du trenger bare å vite *formen* på svaret, en sum av egenverdier opphøyd i $n$ med ukjente tall foran. Tallene finner du ved å sette inn verdier av $n$ der du kjenner svaret fra før: $n=0$ (du er der du startet) og $n=1$ (les av $P$).`,
r`**Urnekjeden steg for steg, med begrunnelser.**

*Hvorfor er 1 alltid egenverdi?* Fordi radene summerer til 1: ganger du $P$ med en kolonne av enere, får du enere tilbake.

*Hvorfor «for $n\ge1$»?* En av egenverdiene er 0. $0^n$ er 0 for alle $n\ge1$, men $0^0=1$. For $n=0$ må du altså ha med det tredje leddet, og $p^{(0)}_{00}=1$ passer ikke i den korte formelen. Derfor brukte vi $n=1$ og $n=2$ til å finne konstantene.

*Hvor kommer $p^{(2)}_{00}=\tfrac14$ fra?* Fra 0 går du sikkert til 1, og derfra tilbake til 0 med sannsynlighet $\tfrac14$.

**Lære noe av svaret uten å regne.** Når $n$ vokser, dør alle ledd med $|\lambda|<1$, og bare konstanten $a$ blir igjen. Den er langtidssannsynligheten. Den største av de andre egenverdiene i absoluttverdi bestemmer *farten*: er den $0{,}5$, halveres avviket i hvert steg, er den $0{,}99$, tar det rundt 70 steg.

**Ved en dobbel egenverdi** virker ikke formen over. Da må du også ha med et ledd $n\lambda^n$. På eksamen er egenverdiene som regel forskjellige.`];
F['2.5'] = [r`Når noen spør «er dette en Markovkjede?», spør de egentlig: **kan fortiden fortelle meg noe om neste steg som jeg ikke allerede ser av nåtiden?** Er svaret ja, er den ikke Markov.

**For å vise at noe *er* en Markovkjede:** Skriv $X_{n+1}$ som en funksjon av $X_n$ og noe helt nytt og uavhengig, $X_{n+1}=f(X_n,Y_{n+1})$. Klarer du det, er du ferdig. Største kast så langt er $\max(X_n,Y_{n+1})$, altså Markov.

**For å vise at noe *ikke* er det:** Finn ett konkret moteksempel. To historier som ender i samme $X_n$, men som gir ulik sannsynlighet for neste verdi. Ett eksempel er nok.`,
r`**Et moteksempel gjennomført.** La $Y_1,Y_2,\dots$ være uavhengige myntkast med verdi 0 eller 1, og $X_n=Y_n+Y_{n-1}$. Anta at $X_n=1$. Da var ett av de to siste kastene 1, men du vet ikke hvilket.

- Er forrige verdi $X_{n-1}=2$, må $Y_{n-1}=1$, og da er $Y_n=0$. Neste verdi er $0+Y_{n+1}$, og den kan *ikke* bli 2.
- Er forrige verdi $X_{n-1}=0$, må $Y_{n-1}=0$, og da er $Y_n=1$. Neste verdi er $1+Y_{n+1}$, og den blir 2 med sannsynlighet $\tfrac12$.

Samme nåtid, ulik fortid, ulik fremtid. Altså ikke Markov.

**Hvorfor hjelper det å utvide tilstanden?** Problemet var at $X_n$ ikke avslørte $Y_n$. Tar du $Y_n$ med i tilstanden, forsvinner problemet. Generelt: finn ut *hvilken opplysning fra fortiden som mangler*, og legg den til. Tilstanden skal være som et lagret spill. Laster du det, skal du kunne spille videre uten å vite noe annet.`];
F['3.1'] = [r`Før du regner på en kjede, bør du se på *kartet*: hvilke tilstander kan nå hverandre? Tallene i $P$ er uviktige her. Det eneste som teller, er om en sannsynlighet er null eller positiv.

Tenk på tilstandene som byer og pilene som enveiskjørte veier. En **kommuniserende klasse** er en region der du kan reise fra enhver by til enhver annen *og tilbake*. En klasse er **lukket** hvis ingen vei fører ut av regionen. Kommer du inn, blir du der for alltid.

Dette avgjør kjedens skjebne. En endelig kjede vandrer en stund mellom regioner som ikke er lukket, havner før eller siden i en lukket region og blir der. Når du vet hvilke regioner som finnes, kan du dele problemet i to spørsmål: *Hvilken region havner vi i?* (denne modulen) og *Hvordan oppfører kjeden seg der?* (modul 5 og 6).`,
r`**Perioden, forklart fra bunnen.** Skriv ned alle mulige antall steg for en rundtur fra $i$ til $i$. I en ring med fire tilstander der du alltid går medurs, er de 4, 8, 12, … Største felles faktor er 4, så perioden er 4. Kjeden har en *klokke* innebygd: vet du hvor den startet, vet du hvor den kan være ved hvert tidspunkt.

Legger du til én sløyfe et sted, kan du bruke ett ekstra steg når du vil. Da blir rundturer på både 4 og 5 mulige, og største felles faktor blir 1. Klokken er ødelagt og kjeden er **aperiodisk**.

**Vanlig feil:** Å tro at periode 2 krever at du *kan* komme tilbake på to steg. Er rundturene 4 og 6 steg lange, er perioden 2, selv om retur på to steg er umulig. Etter mange runder er alle store partall mulige: $4+4=8$, $4+6=10$, $6+6=12$.

**Hvorfor deler hele klassen periode?** Fra $i$ kan du ta turen til $j$, gå en runde der og reise hjem. Reisen fram og tilbake er en rundtur for $i$ i seg selv. Siden begge totalene er delelige med $d(i)$, må også runden ved $j$ være det.`];
F['3.2'] = [r`Spørsmålet er: *Hva er sannsynligheten for å noen gang nå $A$?* og *Hvor lang tid tar det?* Vi bruker førstestegsmetoden fra modul 1, nå med ett navn for hver tilstand.

Tenk på $h_i$ som et tall skrevet på hver tilstand: sjansen for suksess herfra. På målet står det 1. På en felle du ikke kommer ut av, står det 0. Overalt ellers gjelder en enkel regel: **tallet er gjennomsnittet av nabotallene**, veid med overgangssannsynlighetene. Det må være slik, for ett steg senere står du på en av naboene og har den sjansen som er skrevet der.

For forventet tid er tankegangen den samme, med én forskjell: hvert steg koster 1. Derfor er $k_i$ lik 1 *pluss* gjennomsnittet av nabotallene, og på målet står det 0.`,
r`**Eksempelet på nytt, med tankene bak.** Tilstandene ligger på rad: 1 (felle), 2, 3, 4 (mål). Fra 2 og 3 går du til hver side med sannsynlighet $\tfrac12$. Tallet på 2 er snittet av naboene, og det samme er tallet på 3. Tall der hvert ligger midt mellom naboene, må ligge på en rett linje. Med 0 i den ene enden og 1 i den andre får vi $0,\tfrac13,\tfrac23,1$. Du kunne altså lest av svaret.

**Hvorfor «minste løsning»?** Ligningene sier hvordan tallene henger sammen, men i en felle gir de bare $h_1=h_1$. Det er oppfylt av alle tall. Matematikken vet ikke at du sitter fast. Kravet om minste løsning sier: *gi ikke bort sannsynlighet du ikke kan gjøre rede for.* Kan du ikke nå målet, er sjansen 0. I praksis setter du $h=0$ på lukkede klasser uten mål, og bruker minimaliteten bare når tilstandsrommet er uendelig.

**Beviset for «minst», i ett bilde.** Bytt ut $x_j$ med sin egen ligning, om og om igjen. For hver gang får du et ledd til av typen «treffer $A$ på nøyaktig $n$ steg», pluss en rest som aldri er negativ. Enhver løsning er altså minst like stor som summen av de ekte treffsannsynlighetene.

**Arbeidsrekkefølge på eksamen:** 1) Tegn. 2) Skriv ned det du vet uten å regne (mål og feller). 3) Én ligning per gjenværende tilstand. 4) Løs. 5) Sjekk at sannsynlighetene ligger mellom 0 og 1, og at de øker når du kommer nærmere målet.`];
F['3.3'] = [r`Et terninghjørne gir åtte tilstander og åtte ligninger. Men mauren ser ikke forskjell på hjørner som ligger *like langt* fra målet. Å snu terningen gir akkurat samme situasjon. Da må svarene også være like, og vi kan nøye oss med ett navn per avstand.

Slik finner du symmetri: Se etter måter å bytte om på tilstandene uten at tegningen med tall på pilene endrer seg, og uten at målet flytter seg. Tilstander som bytter plass, har samme svar.`,
r`**Hvor kommer sannsynlighetene fra?** Gi hjørnene koordinater, tre tall som er 0 eller 1. Et steg langs en kant endrer ett av tallene. La målet være $(1,1,1)$. Avstanden er antall nuller. Fra $(0,0,1)$, avstand 2, kan du endre én av tre koordinater: to av dem gjør en null til en ener (avstand 1), den siste gjør eneren til null (avstand 3). Derfor $\tfrac23$ og $\tfrac13$.

**Innsettingen, ett steg om gangen.** Vi har $k_3=1+k_2$ og $k_1=1+\tfrac23k_2$. Sett begge inn i $k_2=1+\tfrac13k_3+\tfrac23k_1$:

$$k_2=1+\tfrac13+\tfrac13k_2+\tfrac23+\tfrac49k_2=2+\left(\tfrac39+\tfrac49\right)k_2.$$

Altså $\left(1-\tfrac79\right)k_2=2$, som gir $k_2=2\cdot\tfrac92=9$.

**Er svaret rimelig?** Korteste vei er 3 steg, men mauren går like gjerne feil vei. Legg merke til at $k_1=7$: selv når målet er *nabohjørnet*, tar det sju steg i snitt. To av tre ganger går mauren feil, og da er avstanden 2 med ni steg igjen: $1+\tfrac23\cdot9=7$ ✓.`];
F['3.4'] = [r`Du har $i$ kroner, motstanderen har resten opp til $N$. Hver runde flytter én krone. Hvem går tom først?

**Rettferdig spill.** Da er $u_i$ snittet av naboene, $u_i=\tfrac12u_{i+1}+\tfrac12u_{i-1}$. Tallene ligger på en rett linje fra 0 til 1, så $u_i=i/N$. Med 3 av 10 kroner vinner du alt med sannsynlighet 0,3.

**Urettferdig spill.** Nå trekker spillet i én retning, og linjen blir en eksponentiell kurve. Overraskelsen er hvor mye en liten skjevhet betyr. Med $p=0{,}48$, 50 kroner og mål 100 kroner er sjansen bare rundt 2 %, mot 50 % i et rettferdig spill. Mange små runder gir en liten ulempe tid til å virke. Skal du spille et spill som er mot deg, er det best å satse alt på én gang.`,
r`**Trikset i utledningen, forklart.** Ligningen $u_i=pu_{i+1}+qu_{i-1}$ binder sammen tre ukjente. Det er vanskelig å løse. Men siden $p+q=1$, kan venstresiden skrives $pu_i+qu_i$, og da kan alt samles til *forskjeller* mellom naboer: $p(u_{i+1}-u_i)=q(u_i-u_{i-1})$. Hver forskjell er $r=q/p$ ganger den forrige. En vanskelig ligning om verdier er blitt en lett ligning om stigninger.

Summer stigningene fra 0 og opp: $u_i=d_0(1+r+\dots+r^{i-1})$. Det er en geometrisk rekke. Den ukjente $d_0$ bestemmes av at $u_N=1$, og den kanselleres i brøken.

**Kontroller formelen i ytterpunktene.** $i=0$ gir $\frac{1-1}{1-r^N}=0$ ✓. $i=N$ gir 1 ✓. Når $r\to1$, går $\frac{1-r^i}{1-r^N}\to\frac iN$ (L'Hôpital) ✓.

**Varigheten med et renere argument.** Er $p\ne q$, endres formuen i snitt med $p-q$ per runde. Etter $T$ runder er forventet endring $(p-q)\,\mathbb E[T]$. Men sluttformuen er enten $N$ eller 0, med snitt $N\cdot u_i$. Altså $i+(p-q)\mathbb E[T]=N u_i$. Løs for $\mathbb E[T]$, og du har formelen. For $p=q$ gir dette bare $0=0$, og da må du bruke $i(N-i)$.`];
F['3.5'] = [r`Til nå har vi spurt *om* og *når* kjeden kommer fram. Nå spør vi *hvor den har vært* på veien: hvor mange ganger besøker den hver tilstand før den fanges?

Tenk på $P_T$ som den delen av kartet der du fortsatt er i spill. Radene summerer til *mindre* enn 1, for litt sannsynlighet lekker ut til fellene i hvert steg. $(P_T)^n$ gir sannsynligheten for å være i spill og på et bestemt sted etter $n$ steg. Summer over alle tider, og du får forventet antall besøk:

$$S=I+P_T+P_T^2+P_T^3+\dots$$

Det er en geometrisk rekke, bare med matriser. Og som for tall, der $1+x+x^2+\dots=\frac1{1-x}$, er summen $(I-P_T)^{-1}$.`,
r`**Et lite talleksempel.** La $P_T=\begin{pmatrix}0&\frac12\\\frac12&0\end{pmatrix}$, altså fra hver av to tilstander går du til den andre med sannsynlighet $\tfrac12$ og ut av spillet ellers. Da er $\det(I-P_T)=1-\tfrac14=\tfrac34$ og

$$S=\tfrac43\begin{pmatrix}1&\frac12\\\frac12&1\end{pmatrix}=\begin{pmatrix}\frac43&\frac23\\\frac23&\frac43\end{pmatrix}.$$

Starter du i 1, er du der i snitt $\tfrac43$ ganger (medregnet start) og i 2 $\tfrac23$ ganger. Radsummen er 2, så spillet varer i snitt 2 steg. Det stemmer: hvert steg avslutter med sannsynlighet $\tfrac12$.

**Returnsannsynligheten.** Hvert besøk i 1 følges av et nytt med sannsynlighet $f$, så antall besøk er geometrisk med snitt $\frac1{1-f}$. Fra $\tfrac43=\frac1{1-f}$ får vi $f=\tfrac14$. Direkte: du må gå til 2 og rett tilbake, $\tfrac12\cdot\tfrac12=\tfrac14$ ✓.

**Hvorfor gir $SR$ absorpsjonssannsynlighetene?** Du går ut nøyaktig én gang. Forventet antall ganger du går ut *fra $j$ til fellen $a$* er antall besøk i $j$ ganger sannsynligheten for å gå til $a$ derfra: $s_{ij}r_{ja}$. Summer over $j$. Siden det skjer høyst én gang, er forventet antall det samme som sannsynligheten.`];
F['4.1'] = [r`Den vanlige Markovegenskapen sier: stopp klokken ved et *fast* tidspunkt, for eksempel $n=10$, og kjeden starter på nytt derfra. Men ofte vil vi stoppe ved et *tilfeldig* tidspunkt: første gang kjeden er i 0, eller tredje besøk i $i$. Starter kjeden på nytt også da?

Ja, så lenge tidspunktet er valgt **uten å kikke inn i fremtiden**. Det er alt en stoppetid er: en regel for å stoppe som du kan følge mens du ser på, i sanntid. «Selg aksjen første gang den når 100» kan du gjøre. «Selg aksjen når den er på sitt høyeste» kan du ikke, for du vet først etterpå når det var.

**Testen:** Tenk deg at du sitter med fingeren på stoppknappen og ser kjeden gå. Vet du *i øyeblikket* om du skal trykke? Da er det en stoppetid.`,
r`**Hvorfor beviset virker.** En tilfeldig tid er vanskelig, men en fast tid er lett. Så del opp: enten er $T=0$, eller $T=1$, eller $T=2$, … I hvert tilfelle er tiden fast, og den vanlige Markovegenskapen gjelder. Etterpå legger du tilfellene sammen.

Hvor brukes det at $T$ er en stoppetid? I det øyeblikket du sier «hendelsen $\{T=m\}$ er bestemt av $X_0,\dots,X_m$». Var den også avhengig av $X_{m+1}$, ville det å vite $T=m$ røpe noe om neste steg, og da starter kjeden ikke på nytt.

**Hva du skal bruke teoremet til.** Nesten alltid dette: *hver gang kjeden er tilbake i $i$, begynner en ny, uavhengig runde med samme fordeling.* Kjedens liv deles i like og uavhengige bolker. Dermed kan du bruke geometrisk fordeling på antall runder (neste avsnitt) og store talls lov på rundelengdene (modul 6). Fornyelsesprosessene i modul 13 er denne tanken gjort til et eget emne.`];
F['4.2'] = [r`Spørsmålet i hele modulen er: **Kommer kjeden alltid tilbake?**

Se på en tilstand $i$ og kall returnsannsynligheten $f$. Hver gang kjeden er i $i$, kastes i praksis en mynt: med sannsynlighet $f$ kommer den tilbake, ellers er den borte for alltid. Myntkastene er uavhengige, siden kjeden starter på nytt ved hvert besøk. To muligheter:

- $f=1$: Mynten slår aldri feil. Kjeden kommer tilbake, og tilbake igjen, uendelig mange ganger.
- $f<1$: Før eller siden slår mynten feil. Antall besøk er endelig, i snitt $\frac1{1-f}$.

Det finnes ingen mellomting. Det er derfor det heter en **dikotomi**. Selv med $f=0{,}999$ slutter besøkene med sannsynlighet 1. Du får rundt 1000 av dem, og så er det over.`,
r`**Hvorfor dukker summen $\sum_np^{(n)}_{ii}$ opp?** Den er forventet antall besøk i $i$. Tell med indikatorer: ett poeng for hvert tidspunkt $n$ der kjeden er i $i$. Forventningen av hvert poeng er $p^{(n)}_{ii}$. Summen er endelig nøyaktig når forventet antall besøk er endelig, altså når $f<1$. Dette er nyttig fordi $p^{(n)}_{ii}$ ofte kan regnes ut selv når $f$ er vanskelig.

**Positiv og nullrekurrent.** Er retur *sikker*, kan du spørre hvor *lenge* du venter. Det finnes ventetider som er endelige hver gang, men har uendelig snitt. Et eksempel: ventetid $2^k$ med sannsynlighet $2^{-k}$ for $k=1,2,\dots$ Sannsynlighetene summerer til 1, så ventetiden er alltid endelig. Snittet er $\sum2^k2^{-k}=1+1+1+\dots=\infty$. En nullrekurrent tilstand er slik: du kommer alltid hjem, men noen turer er så lange at gjennomsnittet sprenges.

**Hvorfor kan ikke en endelig lukket klasse være transient?** Hver transient tilstand besøkes bare endelig mange ganger. Med endelig mange tilstander ville kjeden brukt opp alle besøkene sine etter endelig tid og ikke hatt noe sted å være. Med *uendelig* mange tilstander kan den hele tiden flykte til nye, og da holder ikke argumentet.`];
F['4.3'] = [r`På eksamen er dette ofte raske poeng, hvis du går fram i riktig rekkefølge. Start med de spørsmålene som avgjør saken uten regning.

**Endelig tilstandsrom?** Da er alt bestemt av tegningen. Lukket betyr positivt rekurrent, ikke lukket betyr transient. Nullrekurrens finnes ikke i endelige kjeder, for med endelig mange steder å være er forventet hjemreise alltid endelig.

**Uendelig?** Da må du regne, og kunsten er å velge riktig verktøy. Let først etter en invariant *fordeling* (modul 5). Finner du en, er kjeden positivt rekurrent, og du er ferdig uten å ha funnet en eneste returtid. Finnes den ikke, står du igjen mellom nullrekurrent og transient, og da må du se på returnsannsynligheten.`,
r`**Maskineksempelet, sakte.** Fra alder 0 er det bare én måte å være borte fra 0 lenge på: overleve hver eneste periode. Derfor er $\mathbb P_0(T_0>n)$ et produkt av overlevelsessannsynligheter. Alt annet følger av dette ene tallet.

*Kommer den alltid tilbake?* Bare hvis sannsynligheten for å overleve for alltid er 0, altså hvis produktet går mot 0.

*Hvor lenge i snitt?* Halesummen fra modul 1: $\mathbb E[T_0]=\sum_{n\ge0}\mathbb P_0(T_0>n)$.

**De tre tilfellene tolket.**

- $a_k=\tfrac12$: Maskinen eldes ikke. Den svikter like gjerne som ny. Kort levetid.
- $a_k=\frac{k+1}{k+2}$: Den blir *bedre* med alderen, men aldri perfekt. Produktet teleskoperer: $\tfrac12\cdot\tfrac23\cdot\tfrac34\cdots\tfrac{n}{n+1}=\tfrac1{n+1}$. Det går mot 0, men så sakte at summen (den harmoniske rekken) er uendelig.
- $a_k=1-\frac1{(k+2)^2}$: Den blir så pålitelig så fort at den med sannsynlighet $\tfrac12$ aldri svikter.

Grensen mellom de tre går altså på *hvor fort* overlevelsessannsynligheten nærmer seg 1.`];
F['4.4'] = [r`En full mann står ved en lyktestolpe og tar skritt til høyre eller venstre. Kommer han hjem?

**Med drift** ($p\ne\tfrac12$): Etter $n$ skritt er han i snitt $n(p-q)$ unna. Tilfeldige svingninger er bare av størrelse $\sqrt n$. Siden $n$ vokser mye fortere enn $\sqrt n$, vinner driften, og han blir borte. Transient.

**Uten drift:** Snittposisjonen er 0 hele tiden, og svingningene er av størrelse $\sqrt n$. Sannsynligheten for å være *nøyaktig* i 0 er da omtrent én del på $\sqrt n$, for den fordeles på rundt $\sqrt n$ mulige steder. Forventet antall besøk er $\sum\frac1{\sqrt n}$, og den summen er uendelig. Han kommer alltid hjem.

Det samme overslaget forklarer Pólyas teorem. I $d$ dimensjoner er det rundt $n^{d/2}$ steder å være, så summen er $\sum n^{-d/2}$. Den divergerer for $d=1$ og $d=2$ og konvergerer for $d=3$. En full mann finner hjem. En full fugl gjør det kanskje ikke.`,
r`**Leddene i $\binom{2n}np^nq^n$.** Du er tilbake i 0 etter $2n$ steg hvis du har tatt nøyaktig $n$ opp og $n$ ned. Hver slik bane har sannsynlighet $p^nq^n$, og det er $\binom{2n}n$ måter å velge *hvilke* av stegene som er opp.

**Stirling, uten mystikk.** Sett $n!\approx\sqrt{2\pi n}(n/e)^n$ inn i $\binom{2n}n=\frac{(2n)!}{(n!)^2}$:

$$\frac{\sqrt{4\pi n}\,(2n/e)^{2n}}{2\pi n\,(n/e)^{2n}}=\frac{2^{2n}}{\sqrt{\pi n}}=\frac{4^n}{\sqrt{\pi n}}.$$

Potensene av $e$ og $n$ strykes. Ganger du med $(pq)^n$, får du $(4pq)^n/\sqrt{\pi n}$.

**Hvorfor er $4pq\le1$?** Produktet $p(1-p)$ er størst når $p=\tfrac12$, og da er det $\tfrac14$. Avviker $p$ det minste fra $\tfrac12$, er $4pq<1$, og en geometrisk faktor slår alltid roten.

**Konkret sammenligning.** Etter 100 steg er $\mathbb P(\text{hjemme})$ omtrent $0{,}080$ for $p=\tfrac12$. For $p=0{,}6$ er $4pq=0{,}96$, og $0{,}96^{50}\approx0{,}13$, så sannsynligheten er rundt $0{,}010$. Etter 1000 steg er tallene $0{,}025$ og under $10^{-10}$.`];
F['5.1'] = [r`Tenk deg 1000 personer som alle flytter rundt etter samme regler $P$, uavhengig av hverandre. Etter hvert steg har noen forlatt tilstand 1 og andre kommet til. En **stasjonær fordeling** er en fordeling av folkemengden der *like mange kommer som går*, i hver tilstand. Enkeltpersonene flytter seg hele tiden, men antallet i hver tilstand er det samme.

Skriv det som regnskap for tilstand $j$. Etter ett steg består gruppen i $j$ av alle som kom dit, fra alle tilstander $i$: $\sum_i\pi_ip_{ij}$. Skal tallet være uendret, må det være lik $\pi_j$. Det er ligningen $\pi P=\pi$, og den har én linje per tilstand.

Legg merke til at summen går over $i$, altså *nedover en kolonne* i $P$. Kolonne $j$ inneholder alle veiene *inn* til $j$.`,
r`**Hvorfor er én ligning overflødig?** Stemmer regnskapet i alle tilstander unntatt én, må det stemme i den siste også, for ingen forsvinner fra systemet. Ligningene er derfor avhengige. Det er også grunnen til at $\pi P=\pi$ alene har uendelig mange løsninger: dobler du alle tallene, stemmer regnskapet fortsatt. Kravet om sum 1 plukker ut den ene som er en fordeling.

**Slik velger du ligninger.** I eksempelet begynte vi med kolonne 2. Den inneholder bare $\pi_1$ og $\pi_2$, fordi ingen pil går fra 3 til 2. Kolonnen med færrest tall gir den enkleste ligningen. Så tok vi neste kolonne og uttrykte alt ved $\pi_1$.

**Kontrollen er gratis poeng.** Sett svaret inn i den ligningen du strøk. Stemmer den, er svaret nesten helt sikkert riktig, for en regnefeil et annet sted ville ødelagt den.

**Tre ting $\pi_i$ betyr**, som alle vises i denne og neste modul:

1. Starter du med fordeling $\pi$, har du den for alltid (invarians).
2. $\pi_i$ er andelen av tiden kjeden er i $i$ i det lange løp.
3. $1/\pi_i$ er forventet tid mellom besøk i $i$.

Punkt 2 og 3 er samme sak: er du i $i$ hver femte gang, er andelen $\tfrac15$.`];
F['5.2'] = [r`Et system med fem tilstander gir fem ligninger med fem ukjente. Det kan ta et kvarter. Med litt omtanke tar det ofte to minutter. Alle snarveiene bygger på samme tanke: **se på strømmen av sannsynlighet, ikke på matrisen.**

Tenk igjen på folkemengden. Trekk en grense gjennom kartet, hvor du vil. Over tid må like mange krysse den ene veien som den andre, ellers ville den ene siden tømmes. Det er snittbalanse. Å skrive $\pi P=\pi$ for tilstand $j$ er å trekke grensen rundt bare $j$. Men du har lov til å trekke den hvor som helst, og et lurt valg gir en ligning med bare ett ledd på hver side.`,
r`**Når virker et snitt best?** Når tilstandene ligger på rad og kjeden bare går til nærmeste nabo. Da krysser bare to piler grensen mellom $n$ og $n+1$, og du får $\pi_np_{n,n+1}=\pi_{n+1}p_{n+1,n}$. Forholdet mellom to naboer leses av direkte. Dette er hele grunnen til at fødsels- og dødsprosessene i modul 12 er så enkle.

**Eksempelet med «opp ett hakk eller tilbake til 0».** Her er snittet dårlig, fordi mange piler går ned til 0. Men se på *innpilene* til tilstand 2: det er bare én, fra 1. Derfor $\pi_2=\tfrac13\pi_1$. Samme for 3. Du velger altså snitt eller kolonne etter hva som gir færrest piler.

**Symmetri, et varsel.** At to tilstander «ser like ut» er ikke nok. Bytt navnene på dem i *hele* matrisen og se om du får samme matrise tilbake. I ringen $1\to2\to3\to1$ kan du bytte $1\to2$, $2\to3$, $3\to1$ samtidig, og alle tre får $\pi=\tfrac13$.

**Rask rimelighetskontroll.** En tilstand med stor sløyfe eller mange piler inn bør ha stor $\pi_i$. Er resultatet omvendt, har du trolig brukt rader i stedet for kolonner.`];
F['5.3'] = [r`Hvorfor skulle det i det hele tatt finnes en fordeling som er i likevekt? Beviset gir ikke bare et «ja», men en *oppskrift* på den: **Følg kjeden én runde hjemmefra og hjem igjen, og tell hvor mye tid den brukte på hvert sted.**

Tenk på en budbil som starter i garasjen, kjører rundt og kommer tilbake. En typisk runde har 1 stopp i garasjen, i snitt 2 hos kunde A og 1 hos kunde B. Runden har altså 4 stopp i snitt, og andelene er $\tfrac14,\tfrac24,\tfrac14$. Siden kjedens liv er en lang rekke slike uavhengige runder, er dette også andelene i det lange løp. Og de er $\pi$.

Her ser du også hvorfor $\pi_i=1/m_i$. I én runde er kjeden hjemme nøyaktig én gang, og runden varer i snitt $m_i$ steg. Andelen tid hjemme er derfor $1/m_i$.`,
r`**Beviset i fire setninger.**

1. $\gamma_j^k$ er forventet antall besøk i $j$ i løpet av én runde fra $k$.
2. Runden starter og slutter i $k$, så det spiller ingen rolle om vi teller startpunktet eller sluttpunktet.
3. Hvert besøk i $j$ kom fra et sted. Tell besøkene etter hvor de kom fra: $\gamma_j^k=\sum_i\gamma_i^kp_{ij}$.
4. Det er nøyaktig $\gamma P=\gamma$. Del på rundelengden for å få sum 1.

Alt annet i utledningen er nøyaktig bokføring av disse fire. Kan du setningene, kan du rekonstruere resten.

**Hvor brukes positiv rekurrens?** I siste steg. Vi deler på $m_k$, og det går bare når $m_k<\infty$. For en nullrekurrent kjede finnes et invariant *mål* $\gamma$, men summen er uendelig, og det kan ikke gjøres om til en fordeling.

**Å bruke $m_i=1/\pi_i$ begge veier.** Skal du finne en returtid, kan det være lettere å finne $\pi$. Skal du finne $\pi_i$, kan det være lettere å tenke på returtiden. I sjakkeksempelet i modul 7 finner du returtiden til en springer på 64 ruter uten å skrive en eneste ligning.

**Ikke bland returtid og treffetid.** $m_i$ er tiden fra $i$ *tilbake til* $i$, minst ett steg. Forventet tid fra $i$ til en *annen* tilstand $j$ er ikke $1/\pi_j$. Den må du finne med ligningene fra modul 3.`];
F['5.4'] = [r`Har kjeden flere lukkede klasser, er den i praksis flere kjeder som later som de er én. Hver klasse har sin egen likevekt. Folk i klasse $C_1$ kommer aldri til $C_2$, så regnskapet stemmer uansett hvordan du fordeler folkemengden *mellom* klassene. Derfor er det uendelig mange invariante fordelinger.

**Hvorfor får transiente tilstander null?** De lekker. I hvert steg forsvinner noen til en lukket klasse, og ingen kommer tilbake. En gruppe som bare mister medlemmer, kan bare ha konstant størrelse hvis den er tom.`,
r`**To ulike spørsmål som ofte blandes.**

*«Finn alle invariante fordelinger.»* Svaret er en familie med en fri parameter $w$, som i eksempelet.

*«Hva er langtidsfordelingen når vi starter i 3?»* Svaret er *én* bestemt fordeling. Starten avgjør vekten: $w$ er sannsynligheten for å havne i den klassen.

**Oppskriften samlet:**

1. Finn klassene.
2. Finn $\pi^C$ i hver lukkede klasse, som om resten ikke fantes.
3. Finn absorpsjonssannsynlighetene $h^C$ fra starten (modul 3).
4. Gang: $\mathbb P(\text{langt fram i }j)=h^C\pi^C_j$ for $j\in C$.

**Dobbeltstokastisk, i ord.** At kolonnen summerer til 1, betyr at innstrømmen til hver tilstand er like stor som utstrømmen når alle tilstander har like mange folk. Da er jevn fordeling i likevekt. Eksempler er ringer, kortstokking og tilfeldig gange modulo $N$.`];
F['6.1'] = [r`Modul 5 sa: *starter* du i likevekt, blir du der. Nå er spørsmålet: **trekkes du mot likevekten uansett hvor du starter?**

Ja, hvis to ting er på plass. *Irredusibel*, for ellers kan starten avgjøre hvilken region du sitter fast i. *Aperiodisk*, for ellers har kjeden en innebygd klokke som aldri glemmer starten.

Tenk på en dråpe blekk i et glass vann. Vannet er i likevekt når blekket er jevnt fordelt. Slipper du dråpen i et hjørne, sprer den seg, og etter en stund kan du ikke se hvor den ble sluppet. Hvert molekyl beveger seg fortsatt. Det er *fordelingen* som har falt til ro. Slik er det med $\mathbb P(X_n=j)$ også.`,
r`**Koblingsbeviset som en historie.** Anne og Bo går i samme by etter samme regler. Anne starter et bestemt sted. Bo starter tilfeldig etter $\pi$, så han er alltid $\pi$-fordelt. En dag møtes de. Fra da av følger Anne etter Bo. Ingen som bare ser Anne, kan merke det, for hun går fortsatt etter de samme reglene. Men nå er hun på samme sted som Bo, og han er i likevekt. Så etter at de har møttes, er Anne også i likevekt. Den eneste forskjellen mellom fordelingene kommer fra tilfellene der de *ikke har møttes ennå*, og sannsynligheten for det går mot 0.

**Hva kan gå galt uten aperiodisitet?** Gjør byen til et sjakkbrett der alle går til en naborute i hvert steg. Står Anne på hvitt når Bo står på svart, bytter begge farge samtidig hver gang. De møtes aldri.

**Hvor fort går det?** Teoremet sier ingenting om fart. For to tilstander vet vi svaret: avstanden er proporsjonal med $|1-\alpha-\beta|^n$. Generelt styres farten av den nest største egenverdien, som i modul 2.

**Alle radene i $P^n$ blir like.** Rad $i$ er fordelingen etter $n$ steg når du starter i $i$. At alle radene er like, betyr at starten er glemt. Regner du ut $P^{20}$ på maskin, kan du lese av $\pi$ i en vilkårlig rad.`];
F['6.2'] = [r`Dette avsnittet handler om å *skrive*, ikke om å regne. Sensor ser etter at du vet hvilke betingelser teoremet krever, og at du har sjekket dem for akkurat denne kjeden. «Kjeden konvergerer etter konvergensteoremet» alene gir lite uttelling, selv om det er sant.

Tenk på teoremet som en kontrakt: du leverer irredusibel, aperiodisk og positivt rekurrent, og får konvergens tilbake. Vis at du har levert.`,
r`**Slik begrunner du hvert punkt kort og godt.**

*Irredusibel:* Finn en rundtur som er innom alle tilstander, og skriv den ned med piler. Er alle pilene positive, kommuniserer alle. Du trenger ikke sjekke alle par.

*Aperiodisk:* Letteste vei er en sløyfe, $p_{ii}>0$. Finnes den ikke, vis to rundturer fra samme tilstand med lengder uten felles faktor, for eksempel «$1\to2\to1$ har lengde 2 og $1\to2\to3\to1$ har lengde 3».

*Positivt rekurrent:* For endelige kjeder følger det av irredusibilitet. For uendelige kjeder må du peke på en invariant fordeling.

**Eksempel på fullgod besvarelse.** *«Vi har $1\to2\to3\to1$ med positive sannsynligheter, så kjeden er irredusibel. Siden $p_{11}=\tfrac12>0$, er tilstand 1 aperiodisk, og dermed hele kjeden, fordi periode er en klasseegenskap. Tilstandsrommet er endelig, så det finnes en entydig invariant fordeling $\pi$, som vi fant i b). Etter konvergensteoremet går $\mathbb P(X_n=j)\to\pi_j$ for alle $j$ og alle startfordelinger.»*

**Hvis svaret er nei,** skal du si *hvorfor* og hva som likevel er sant. En periodisk irredusibel kjede har fortsatt en entydig $\pi$, og andelen tid i $j$ går fortsatt mot $\pi_j$.`];
F['6.3'] = [r`Mange eksamenskjeder har noen transiente tilstander og én eller flere lukkede klasser. Da gjelder ikke konvergensteoremet direkte, men du kan sette sammen svaret av to deler du allerede kan.

Tenk på kjeden som en reise i to etapper. **Etappe 1:** vandre blant de transiente til du faller ned i en lukket klasse. Hvilken klasse avgjøres av absorpsjonssannsynlighetene. **Etappe 2:** inne i klassen glemmer kjeden hvor den kom inn, og går mot klassens egen likevekt.

Den første etappen tar en endelig, tilfeldig tid. I det lange løp er den en forsvinnende liten del, så bare *utfallet* av den betyr noe.`,
r`**Et fullstendig eksempel.** Fra 1 går kjeden til 2 med sannsynlighet $\tfrac12$, til 3 med $\tfrac14$ og blir med $\tfrac14$. Tilstand 2 er absorberende. I klassen $\{3,4\}$ er $p_{34}=\tfrac12$ og $p_{43}=\tfrac14$, ellers blir kjeden stående. Finn $\lim_np^{(n)}_{14}$.

*Etappe 1.* Kjeden forlater 1 før eller siden. Når den gjør det, går den til 3 med sannsynlighet $\frac{1/4}{1/4+1/2}=\tfrac13$. Altså $h=\tfrac13$. Du får det samme av $h=\tfrac14+\tfrac14h$.

*Etappe 2.* I $\{3,4\}$ gir balansen $\tfrac12\pi_3=\tfrac14\pi_4$, så $\pi_4=2\pi_3$ og $\pi^C=(\tfrac13,\tfrac23)$. Klassen har sløyfer og er aperiodisk.

*Sammen:* $\tfrac13\cdot\tfrac23=\tfrac29$.

**Kontroll.** Langtidssannsynlighetene fra 1 er $0$ for 1, $\tfrac23$ for 2, $\tfrac13\cdot\tfrac13=\tfrac19$ for 3 og $\tfrac29$ for 4. Summen er 1 ✓.

**Er klassen periodisk,** finnes ikke grensen. Andelen tid i $j$ går likevel mot $\pi^C_j$ *hvis* kjeden havner i $C$, og mot 0 ellers. Tidsgjennomsnittet er da selv tilfeldig: det avhenger av hvor du havnet.`];
F['6.4'] = [r`Konvergensteoremet handler om *mange kjeder ved ett tidspunkt*: av tusen kopier er omtrent en andel $\pi_j$ i $j$ akkurat nå. Ergodeteoremet handler om *én kjede over lang tid*: den tilbringer en andel $\pi_j$ av tiden i $j$. At disse to gjennomsnittene er like, er det som gjør teorien nyttig. Du observerer nesten alltid bare én bane: én maskin, ett lager, én kø.

Er $f(i)$ inntekten en dag i tilstand $i$, er $\sum_i\pi_if(i)$ gjennomsnittlig inntekt per dag i det lange løp. Alle optimaliseringsoppgaver i modul 9 bruker denne ene setningen.`,
r`**Hvorfor trengs ikke aperiodisitet?** Ta kjeden som alltid bytter mellom 1 og 2. $\mathbb P(X_n=1)$ er vekselvis 1 og 0 og går ikke mot noe. Men andelen tid i 1 er $\tfrac12$ etter to steg, $\tfrac12$ etter fire, og så videre. Å ta snitt over tid visker ut klokken.

**Beviset i ord.** Kjedens liv deles i runder fra $i$ til $i$. Rundene er uavhengige og like lange i snitt, $m_i$. Etter mange runder har det gått omtrent (antall runder) $\cdot\,m_i$ steg, etter store talls lov. Antall besøk i $i$ er antall runder. Andelen er derfor $1/m_i$. Ulikhetene i utledningen er bare for å ta hånd om at vi som regel stopper midt i en runde.

**Belønning som avhenger av overgangen.** Noen kostnader påløper når noe *skjer*, ikke mens du *er* et sted: et bytte, en reparasjon, en reise. Da ganger du med andelen overganger, $\pi_ip_{ij}$. Eksempel: koster hvert skifte fra sol til regn 30 kroner, og skjer det i $\tfrac2{15}$ av dagene, er kostnaden $30\cdot\tfrac2{15}=4$ kroner per dag.

**«Med sannsynlighet 1»** betyr at det gjelder for banen *du* ser, ikke bare i snitt over alle tenkelige baner.`];
F['7.1'] = [r`Film en kjede i likevekt og spill filmen baklengs. Kan noen se forskjell?

For noen kjeder er det lett. I en ring der du nesten alltid går medurs, avslører baklengsfilmen seg med en gang. For andre er det umulig, og de kalles **reversible**.

Hva kreves? I filmen forover ser du overgangen $i\to j$ i en andel $\pi_ip_{ij}$ av stegene (modul 6). Baklengs ser den ut som $j\to i$, som i forovervideoen har andelen $\pi_jp_{ji}$. Filmene er umulige å skille nøyaktig når disse er like for hvert par: $\pi_ip_{ij}=\pi_jp_{ji}$. Det er **detaljert balanse**: like mye trafikk i begge retninger på *hver enkelt vei*.

Sammenlign med vanlig balanse, $\pi P=\pi$. Den krever bare at *samlet* trafikk inn i hver by er lik samlet trafikk ut. I en ring med enveiskjøring er den oppfylt, men ikke detaljert balanse.`,
r`**Hvorfor er detaljert balanse så nyttig?** Fordi ligningene er så små. $\pi P=\pi$ har én ligning med mange ledd per tilstand. Detaljert balanse har én ligning med *to* ledd per vei. Får du dem til å gå opp, har du funnet $\pi$, for er trafikken lik på hver vei, er den også lik i sum.

**Slik prøver du det i praksis.** Sett $\pi_1=1$ foreløpig. Følg en vei fra 1 til 2 og regn ut $\pi_2=\pi_1\frac{p_{12}}{p_{21}}$. Fortsett til alle har en verdi. Er det veier du ikke har brukt, sjekk at de stemmer. Gjør de det, normer. Gjør de ikke det, er kjeden ikke reversibel, og du må løse $\pi P=\pi$ på vanlig måte.

**Derfor er trær alltid reversible.** Uten sykler er det ingen ubrukte veier å sjekke. Det samme gjelder tilstander på rad. Kolmogorovs kriterium sier det samme for generelle kjeder: det eneste som kan gå galt, er at du går rundt en sykel og kommer tilbake med et annet tall enn du startet med.

**Formelen for $\hat p_{ji}$ er Bayes.** $\mathbb P(X_n=i\mid X_{n+1}=j)=\frac{\mathbb P(X_n=i)\mathbb P(X_{n+1}=j\mid X_n=i)}{\mathbb P(X_{n+1}=j)}=\frac{\pi_ip_{ij}}{\pi_j}$. Kravet om at kjeden er i likevekt, er nødvendig. Uten det ville sannsynlighetene avhengt av $n$.`];
F['7.2'] = [r`Se for deg et veinett der hver vei har en *bredde* $w_{ij}$. Bilistene i hvert kryss velger vei med sannsynlighet proporsjonal med bredden. Da er det naturlig at et kryss med mange brede veier har mye trafikk, og teoremet sier at det er helt nøyaktig slik: andelen tid i krysset er summen av veibreddene der, delt på totalen.

Du trenger altså ingen ligninger. Du legger sammen tall på en tegning.`,
r`**Hvorfor er trafikken lik begge veier?** Trafikken $i\to j$ er (andel biler i $i$) ganger (andel som velger veien), $\frac{w_i}W\cdot\frac{w_{ij}}{w_i}=\frac{w_{ij}}W$. $w_i$ strykes, og igjen står bare veiens egen bredde. Den er den samme fra begge sider.

**Hvorfor $W=\sum_iw_i$ teller hver vei to ganger.** Veien mellom A og B er med i både $w_A$ og $w_B$. Er alle vektene 1, er $w_i$ antall veier fra $i$, og $W=2m$ der $m$ er antall veier. Det er derfor formelen for vanlige grafer er $\pi_i=\frac{d_i}{2m}$.

**Sløyfer.** Har en node en sløyfe med vekt $w_{ii}$, teller den *én* gang i $w_i$ og én gang i $W$. Det svarer til at kjeden kan bli stående.

**Kjenn igjen situasjonen.** «Velger tilfeldig blant nabofeltene», «følger en tilfeldig lenke begge veier», «en maur på kantene av en figur». Kan alle veier gås begge veier, og er valget uniformt, er svaret $d_i/2m$. For enveiskjørte grafer gjelder det *ikke*.`];
F['7.3'] = [r`Problemet MCMC løser: Du vil trekke fra en fordeling $\pi$ på et enormt rom, for eksempel alle mulige kortstokkinger eller alle innstillinger av en statistisk modell. Du vet at tilstand $j$ skal være tre ganger så sannsynlig som $i$, men ikke hva sannsynlighetene *er*, fordi summen du måtte dele på, er umulig å regne ut.

Metropolis-ideen er å gå en tur i rommet med en regel som er lett å følge: **Foreslå et tilfeldig skritt. Går det oppover (til noe mer sannsynlig), ta det alltid. Går det nedover, ta det bare noen ganger.** Hvor ofte? Akkurat så ofte at andelen tid på hvert sted blir riktig. Er det nye stedet en tredel så sannsynlig, tar du skrittet hver tredje gang.

Du bruker bare *forholdet* mellom to sannsynligheter, så den umulige summen strykes.`,
r`**Hvorfor akkurat $\min(1,\cdot)$?** Vi vil ha like mye trafikk begge veier mellom $i$ og $j$. Uten bremser er trafikken $\pi_iq_{ij}$ den ene veien og $\pi_jq_{ji}$ den andre. Den ene er størst. Vi kan ikke øke den minste, så vi *bremser den største ned til den minste*. Aksepten på den største veien er forholdet mellom dem, og på den minste er den 1. Da er trafikken begge veier $\min(\pi_iq_{ij},\pi_jq_{ji})$. Det er detaljert balanse, og da er $\pi$ likevekten.

**Hva gjør $q_{ji}/q_{ij}$?** Den retter opp for at noen steder blir *foreslått* oftere enn andre. Foreslås $j$ svært ofte, må forslagene aksepteres sjeldnere, ellers blir $j$ overrepresentert. Er forslagene symmetriske, er brøken 1 og forsvinner.

**Hvorfor telle et avvist forslag?** Avvisning betyr at kjeden er på et sted som er mer sannsynlig enn naboen, og at den *skal* bli der lenger. Tiden den står stille, er nettopp det som gir stedet stor vekt. Kaster du disse stegene, fjerner du informasjonen.

**Rekkefølge når du setter opp $P$ på eksamen:** 1) Alle tall utenfor diagonalen: forslag ganger aksept. 2) Diagonalen til slutt: 1 minus resten av raden. 3) Kontroller detaljert balanse for ett par.`];
})();
