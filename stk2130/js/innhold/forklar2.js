/* Grundige forklaringer til modul 8–14. */
(function () { const r = String.raw, F = window.FORKLAR = window.FORKLAR || {};
F['8.1'] = [r`Ett individ får et tilfeldig antall barn. Hvert barn får på samme måte et tilfeldig antall barn, uavhengig av alle andre. Hvor mange er det i generasjon $n$? Modellen ble laget for å studere hvorfor adelige slektsnavn døde ut, men passer like godt på celledeling, smitte og kjedereaksjoner. «Barn» er bare det hvert individ gir opphav til i neste runde.

Tallet $\mu$, snittet av antall barn, styrer alt. I snitt ganges befolkningen med $\mu$ per generasjon, så $\mathbb E[X_n]=\mu^n$. Er $\mu=2$, ventes 1024 etter ti generasjoner. Er $\mu=0{,}5$, ventes 0,001.

Men snittet forteller ikke hele historien. Selv med $\mu=2$ kan stamfaren få null barn, og da er alt over med en gang. Variansen og utdøingssannsynligheten er der for å fange opp dette.`,
r`**Hvorfor er $X_{n+1}$ en tilfeldig sum?** Du legger sammen barnetallet til alle i generasjon $n$, men *hvor mange ledd* det er, $X_n$, er selv tilfeldig. Dette er nøyaktig forsikringseksempelet i modul 1, med individer i stedet for krav.

**Varians-rekursjonen, ledd for ledd.** $v_{n+1}=\sigma^2\mu^n+\mu^2v_n$.

- $\sigma^2\mu^n$: *ny* usikkerhet. Det er $\mu^n$ individer i snitt, og hvert bidrar med varians $\sigma^2$ i sitt barnetall.
- $\mu^2v_n$: *gammel* usikkerhet, forstørret. Var det ti for mange i forrige generasjon, blir det omtrent $10\mu$ for mange i neste.

**De tre regimene.**

- $\mu<1$ (subkritisk): både forventning og varians går mot 0.
- $\mu=1$ (kritisk): forventningen er 1 hele tiden, men variansen vokser som $n\sigma^2$. De fleste familier er utdødd, og noen få er blitt store.
- $\mu>1$ (superkritisk): eksponentiell vekst, *hvis* familien overlever starten.

**Starter du med $k$ individer,** er det $k$ uavhengige familier. Forventning og varians ganges begge med $k$, og sannsynligheten for at alle er borte opphøyes i $k$.`];
F['8.2'] = [r`Vi vil vite hele fordelingen til antall barnebarn, ikke bare snittet. Direkte telling blir fort uoversiktlig: to barn der det ene får ett og det andre får to, tre barn som … Genererende funksjoner gjør all tellingen for oss.

Husk regelen fra modul 1: for en tilfeldig sum er den genererende funksjonen «den ytre med den indre satt inn». Antall barnebarn er en sum over barna. Den ytre er $G$ (hvor mange barn) og den indre er også $G$ (hvor mange hver av dem får). Altså $G_2(s)=G(G(s))$. For oldebarn setter du inn én gang til.`,
r`**Utregningen i eksempelet, uten hopp.** $G(s)=\tfrac12+\tfrac12s^2$. Sett $G(s)$ inn der det står $s$:

$$G_2(s)=\tfrac12+\tfrac12\left(\tfrac12+\tfrac12s^2\right)^2.$$

Kvadratet er $\tfrac14+2\cdot\tfrac12\cdot\tfrac12s^2+\tfrac14s^4=\tfrac14+\tfrac12s^2+\tfrac14s^4$. Halvparten av det er $\tfrac18+\tfrac14s^2+\tfrac18s^4$. Legg til $\tfrac12$: konstantleddet blir $\tfrac58$.

**Kontroller ett av tallene med direkte telling.** $\mathbb P(X_2=4)$ krever at stamfaren får to barn ($\tfrac12$) og at *begge* får to ($\tfrac12\cdot\tfrac12$). Produktet er $\tfrac18$ ✓. For $\mathbb P(X_2=0)$: enten ingen barn ($\tfrac12$), eller to barnløse barn ($\tfrac12\cdot\tfrac14=\tfrac18$). Sum $\tfrac58$ ✓.

**Bare utdøing?** Da trenger du ikke hele funksjonen. Sett $s=0$ *før* du regner: $q_1=G(0)$, $q_2=G(q_1)$, $q_3=G(q_2)$. Hvert steg er ett tall inn i $G$. Det er mye raskere enn å utvide polynomet.`];
F['8.3'] = [r`Hva er sannsynligheten for at slekten før eller siden dør ut? Vi bruker førstestegstanken, men nå er første steg *stamfarens barn*.

Kall svaret $q$. Får stamfaren $k$ barn, starter hvert barn sin egen slekt, som er en tro kopi av den opprinnelige. Slekten dør ut nøyaktig når *alle* $k$ grenene gjør det, og siden de er uavhengige, er sannsynligheten $q^k$. Ta snittet over $k$: $q=\sum_kp_kq^k=G(q)$.

Dermed er $q$ et sted der grafen til $G$ krysser linjen $y=s$. Det er alltid et kryss i $s=1$. Spørsmålet er om det finnes ett til, lenger til venstre.`,
r`**Hvorfor den minste roten?** Regn ut sannsynligheten for å være utdødd etter $n$ generasjoner: $q_0=0$, $q_1=G(0)$, $q_2=G(q_1)$, … Tallene vokser, for er slekten død etter $n$ generasjoner, er den det også etter $n+1$. Du starter i 0 og klatrer oppover. Det første krysset du møter, stopper deg. Du kan ikke hoppe over det, siden $G$ er voksende. Derfor havner du i det *minste* krysset.

**Hvorfor er $\mu=1$ grensen?** $\mu=G'(1)$ er stigningen til grafen i punktet $(1,1)$. Linjen $y=s$ har stigning 1.

- Er stigningen til $G$ *større* enn 1, ligger grafen *under* linjen like til venstre for 1. Men i $s=0$ ligger den over (eller på), siden $G(0)=p_0\ge0$. Den må altså krysse et sted imellom, og $q<1$.
- Er stigningen *høyst* 1, ligger grafen over linjen hele veien, fordi den er krummet oppover. Eneste kryss er 1, og $q=1$.

**Faktorisering i praksis.** For $\tfrac14+\tfrac14s+\tfrac12s^2=s$: gang med 4 og samle, $2s^2-3s+1=0$. Du *vet* at $s=1$ er en rot, så $(s-1)$ er en faktor. Produktet av røttene er konstantleddet delt på det første tallet, $\tfrac12$, og siden den ene er 1, er den andre $\tfrac12$. For andregradstilfellet er den andre roten alltid $p_0/p_2$.

**Hvorfor dør slekten når $\mu=1$?** Forventningen står stille på 1, men tilfeldighetene fortsetter i all evighet, og 0 er en felle. Før eller siden treffer svingningene 0. Det er samme fenomen som at en rettferdig spiller ruineres mot et uendelig rikt kasino.`];
F['9.1'] = [r`Du driver en butikk med plass til $c$ varer. For lite på lager betyr tapt salg. For hyppige bestillinger betyr høye fraktkostnader. Regelen «bestill når beholdningen er $m$ eller lavere» har ett tall å skru på. Hva er best?

Hver verdi av $m$ gir sin egen Markovkjede. Når kjeden er i likevekt, kan du regne ut hvor ofte du bestiller og hvor mye du taper i snitt. Så sammenligner du.

Oppgaven er altså **ikke ny teori**. Den setter sammen tre ting du kan: sette opp en matrise (modul 2), finne $\pi$ (modul 5) og bruke ergodeteoremet (modul 6). Derfor er den også en typisk eksamensoppgave.`,
r`**Bygg en rad i matrisen uten å gå i surr.** Still tre spørsmål, i denne rekkefølgen:

1. *Hvor mye har jeg nå?* $i$.
2. *Hvor mye har jeg når etterspørselen kommer?* $c$ hvis $i\le m$, ellers $i$. Kall det $b$.
3. *Hvor mye er igjen?* $b-D$, men aldri under 0.

Sannsynligheten for å ende på $j>0$ er $\mathbb P(D=b-j)$. Sannsynligheten for å ende på 0 er $\mathbb P(D\ge b)$, der *alle* store etterspørsler samles. Å glemme noen av dem er den vanligste feilen, og radsummen avslører den.

**Tapet, $\mathbb E[(D-b)^+]$.** Er $D$ større enn det du har, taper du forskjellen. Ellers taper du ingenting. Med $b=1$ og $D\in\{0,1,2,3\}$ like sannsynlig: tapene er $0,0,1,2$, snittet er $\tfrac34$.

**Hvorfor kan vi bare gange $\pi_i$ med forventet tap?** Fordi neste periodes etterspørsel er uavhengig av beholdningen nå. I en andel $\pi_i$ av periodene er beholdningen $i$, og i disse periodene er snittapet $\mathbb E[(D-b(i))^+]$.

**Tolk svaret $b>\tfrac32a$.** Høyere terskel betyr flere påfyll, $\tfrac3{16}$ flere per periode, og mindre tap, $\tfrac18$ færre enheter. Bytteforholdet er $\tfrac{3/16}{1/8}=\tfrac32$: du betaler for halvannet påfyll per reddet enhet. Er enheten verdt mer enn det, gjør du det.`];
F['9.2'] = [r`Når $\pi$ er funnet, er resten bokføring. Likevel går det mange poeng tapt her, fordi folk prøver å gjøre alt i hodet. Lag en tabell med én rad per tilstand:

| Tilstand $i$ | Andel $\pi_i$ | Påfyll? | Beholdning $b(i)$ | Forventet tap |

Fyll ut kolonne for kolonne. $g(m)$ er summen av andelene der det står «ja». $f(m)$ er summen av andel ganger tap.`,
r`**Hvorfor er alle radene like når $m=c-1$?** Da fylles lageret helt opp *uansett* beholdning (med mindre det alt er fullt). Hver periode starter med $c$ varer, og fortiden spiller ingen rolle. Alle rader er fordelingen til $(c-D)^+$, og da er også $\pi$ lik denne raden. Ingen ligninger. Regn ut dette tilfellet først, det er gratis.

**Tabellen i eksempelet, én rute forklart.** Beholdning 2 og $D=4$: du selger 2 og mangler 2. Tapet er 2. Etterspørselen 4 har sannsynlighet $\tfrac15$, så ruten bidrar med $\tfrac25$. Sammen med $D=3$ (tap 1, bidrag $\tfrac15$) blir det $\tfrac35$.

**Slik sammenligner du flere terskler.** Total kostnad $a\,g(m)+b\,f(m)$ er en rett linje i $b$ for hver $m$. Lav $m$ gir lav start (få påfyll), men bratt stigning (mye tap). Høy $m$ gir høy start og slak stigning. Den nederste linjen er best, og byttepunktene er der linjene krysser hverandre. Finn dem ved å sette to kostnader lik hverandre.

**Rimelighet.** Forventet *salg* per periode er $\mathbb E[D]-f(m)$. Det kan aldri bli negativt eller større enn $\mathbb E[D]$. Bruk det som kontroll.`];
F['9.3'] = [r`Lageret var bare et eksempel. Tanken er generell: Du har et system som varierer tilfeldig, og en *regel* for hva du gjør i hver tilstand. Regelen endrer overgangssannsynlighetene, og dermed likevekten, og dermed kostnaden. Regn ut kostnaden for hver regel og velg den laveste.

Det vanskeligste er ofte å se at **regelen endrer matrisen**. Du kan ikke finne $\pi$ én gang og så legge på ulike kostnader. En maskin som repareres tidlig, tilbringer mindre tid i ødelagt tilstand, og det er hele poenget.`,
r`**Eksempelet sett som runder.** Ofte er det raskere å tenke i runder enn å løse $\pi P=\pi$.

*Regel A:* Maskinen er god i snitt 2 perioder (geometrisk med $p=\tfrac12$), slitt i 2 og ødelagt i 1. En runde varer 5 perioder og koster 10. Per periode: 2.

*Regel B:* God i 2 perioder, så repareres den i 1. Runden varer 3 og koster 4. Per periode: $\tfrac43$.

Dette er *kostnad per runde delt på tid per runde*. Modul 13 viser at regnemåten alltid er lovlig, også når tidene ikke er geometriske.

**Når lønner tidlig reparasjon seg?** Med reparasjonspris $R$ koster B $\tfrac R3$ per periode. Det er mindre enn 2 når $R<6$. Legg merke til at 6 er mindre enn 10: tidlig reparasjon må være *vesentlig* billigere, fordi du gjør den oftere.

**Flere tilstander, flere regler.** Med $n$ tilstander og to valg i hver finnes det $2^n$ regler. Mange kan utelukkes uten regning. Er det lurt å reparere en slitt maskin, er det nesten alltid også lurt å reparere en enda mer slitt. Beste regel er derfor ofte en *terskel*, akkurat som i lagermodellen.`];
F['10.1'] = [r`Se for deg en rekke vekkerklokker som er satt til tilfeldige tidspunkter, hver med sin egen rate. Hvilken ringer først, og når?

**Når:** Klokker som ringer 2 og 3 ganger i timen, gir til sammen 5 ringinger i timen. Rater legges sammen. Forventet ventetid til den *første* er derfor $\tfrac15$ time.

**Hvem:** Av de 5 ringingene kommer 2 fra klokke 1. Sannsynligheten for at den første er fra klokke 1 er $\tfrac25$.

Det overraskende er at de to svarene er *uavhengige*. Du kunne tro at en tidlig ringing tyder på den raskeste klokken. Det gjør den ikke. Får du vite at noe skjedde etter 3 sekunder, vet du ikke mer om hvem det var.`,
r`**Integralet lest høyt.** $\lambda_je^{-\lambda_js}ds$ er sannsynligheten for at klokke $j$ ringer akkurat rundt tid $s$. $\prod_{k\ne j}e^{-\lambda_ks}$ er sannsynligheten for at ingen av de andre har ringt innen da. Gang dem og summer over alle $s$ etter $t$. Eksponentene legges sammen til $\lambda$, og det er derfor det blir så pent.

**Hvorfor kan vi nullstille klokkene?** Når den første har ringt, har de andre stått og tikket en stund. Hukommelsesløsheten sier at de er som nye. Derfor kan du behandle hver etappe for seg med nye, friske klokker. Uten eksponentialfordelingen måtte du husket hvor lenge hver hadde gått, og hele teorien i modul 11 og 12 ville falt sammen.

**Maksimum er vanskeligere enn minimum.** Tiden til *alle* er ferdige er ikke eksponentialfordelt. For to klokker bruker du at $\max+\min=T_1+T_2$, så $\mathbb E[\max]=\frac1{\lambda_1}+\frac1{\lambda_2}-\frac1{\lambda_1+\lambda_2}$. For $n$ *like* klokker kan du gå etappevis: først er det $n$ igjen (snitt $\frac1{n\lambda}$), så $n-1$, og så videre. Summen er $\frac1\lambda\left(1+\tfrac12+\dots+\tfrac1n\right)$.

**Et raskt overslag.** To like betjenter med snitt 6 minutter: den første blir ferdig etter 3 minutter i snitt, og deretter bruker den andre fortsatt 6 minutter i snitt. Begge er ferdige etter 9, ikke 6 og ikke 12.`];
F['10.2'] = [r`Poissonprosessen beskriver hendelser som skjer *helt tilfeldig i tid*: telefoner til en sentral, kunder i en kiosk, radioaktive henfall. «Helt tilfeldig» betyr to ting. Det er like sannsynlig med en hendelse når som helst, og det som har skjedd før, påvirker ikke det som skjer senere.

De tre definisjonene er tre kameravinkler på samme prosess:

1. **Stå og vent.** Mål tiden mellom hendelsene. Den er eksponentialfordelt.
2. **Se på ett lite øyeblikk.** På en kort tid $h$ skjer det én hendelse med sannsynlighet omtrent $\lambda h$, og nesten aldri to.
3. **Tell over et tidsrom.** Antallet er Poissonfordelt med forventning $\lambda$ ganger lengden.

Vet du at én av dem gjelder, kan du fritt bruke de to andre.`,
r`**Hva betyr $o(h)$?** «Noe som er så lite at det er forsvinnende sammenlignet med $h$.» $h^2$ er et eksempel: for $h=0{,}01$ er $h^2=0{,}0001$, bare 1 % av $h$. Sannsynligheten for *to* hendelser på kort tid er omtrent $(\lambda h)^2/2$, altså $o(h)$. Når vi deler på $h$ og lar $h\to0$, forsvinner alle slike ledd.

**Fra småtid til Poisson, uten differensialligninger.** Del $[0,t]$ i $n$ små biter. I hver bit skjer det noe med sannsynlighet $\lambda t/n$, uavhengig. Antallet er Bin$(n,\lambda t/n)$, og når $n\to\infty$ går det mot Poisson$(\lambda t)$. Differensialligningen i utledningen sier det samme mer presist.

**Differensialligningen i ord.** $P_n'=-\lambda P_n+\lambda P_{n-1}$: Sannsynligheten for å ha nøyaktig $n$ hendelser *synker* fordi noen går fra $n$ til $n+1$, og *øker* fordi noen kommer opp fra $n-1$. Begge skjer med rate $\lambda$. Dette er det samme strømregnskapet som i modul 5, bare i kontinuerlig tid.

**Broen mellom tid og antall.** «Hendelse nummer 5 kom før klokka tre» er det samme som «det var minst 5 hendelser før klokka tre». Dermed kan et vanskelig spørsmål om en gammafordeling bli et lett spørsmål om en Poissonsum: $\mathbb P(J_5>t)=\mathbb P(N_t\le4)=\sum_{k=0}^4e^{-\lambda t}\frac{(\lambda t)^k}{k!}$.`];
F['10.3'] = [r`Alle disse oppgavene har samme felle: tidsintervaller som overlapper. $N_1$ og $N_3$ teller begge hendelsene i den første timen, så de er avhengige. Du kan ikke gange sannsynlighetene deres.

Løsningen er å **tegne en tidslinje og klippe den opp** der noe er nevnt i oppgaven. Skriv antallet i hver bit. Bitene er uavhengige, og hver er Poisson med sin egen forventning. Oversett så spørsmålet til bitene.`,
r`**Eksempelet med tidslinje.** Klipp ved 1 og 3. Første bit, $(0,1]$, har lengde 1 og forventning $2\cdot1=2$. Andre bit, $(1,3]$, har lengde 2 og forventning $2\cdot2=4$. «$N_1=1$ og $N_3=4$» betyr 1 i den første og $4-1=3$ i den andre. Gang.

**Betinging begge veier.**

*Fremover i tid:* $\mathbb P(N_3=4\mid N_1=1)$ er bare sannsynligheten for 3 i den andre biten. Poisson.

*Bakover i tid:* $\mathbb P(N_1=1\mid N_3=4)$ er noe annet. Du vet at det var 4 i alt, og spør hvor mange som falt i den første tredelen. Hver falt der med sannsynlighet $\tfrac13$, så svaret er binomisk: $4\cdot\tfrac13\cdot(\tfrac23)^3=\tfrac{32}{81}$. Raten $\lambda$ er borte.

**Trikset i $\mathbb E[N_1N_3]$.** Erstatt den seneste variabelen med «den tidlige pluss resten», $N_3=N_1+(N_3-N_1)$. Da får du $N_1^2$ og et produkt av uavhengige. Husk at $\mathbb E[N_1^2]=\operatorname{Var}(N_1)+(\mathbb E N_1)^2=2+4$, ikke bare 4. Samme triks brukes igjen for Brownsk bevegelse i modul 14.`];
F['10.4'] = [r`**Uttynning.** Kunder kommer til en butikk som en Poissonprosess. Hver kunde kjøper noe med sannsynlighet 0,3. Hvordan ser strømmen av *kjøpende* kunder ut? Den er også en Poissonprosess, med rate $0{,}3\lambda$. Så langt er det rimelig.

Det overraskende er at de kjøpende og de ikke-kjøpende er **uavhengige**. Får du vite at det kom uvanlig mange kjøpende i dag, skulle du tro at det var mye folk generelt, og dermed også mange ikke-kjøpende. Men slik er det ikke. Dette er spesielt for Poisson. Med et *fast* antall kunder ville flere kjøpende betydd færre andre.

**Superposisjon** er det motsatte: slå to uavhengige strømmer sammen til én. Ratene legges sammen, og hver hendelse trekker sin type med sannsynlighet proporsjonal med raten.`,
r`**Hvor kommer uavhengigheten fra i formelen?** Begynn med sannsynligheten for $j+k$ hendelser i alt, og gang med den binomiske sannsynligheten for at $j$ av dem er type 1. Fakultetet $(j+k)!$ i nevneren til Poisson strykes mot $(j+k)!$ i binomialkoeffisienten. Igjen står $\frac1{j!k!}$. Alt deler seg i en faktor med bare $j$ og en med bare $k$, og da er variablene uavhengige.

**Tre spørsmålstyper, tre metoder.**

*«Hvilken type kommer først?»* Glem tiden. Hver hendelse er et kast med en skjev mynt, med sannsynlighet $\frac{\lambda}{\lambda+\mu}$.

*«Hvor mange av type A på en time?»* Se på type A alene, som sin egen prosess.

*«Tre av type A før to av type B?»* Glem tiden, og tell. Av de $3+2-1=4$ første hendelsene må minst 3 være A. Binomisk.

**Hva hvis sannsynligheten avhenger av når hendelsen skjer?** Uttynning virker fortsatt, så lenge merkingene er uavhengige. Da blir forventningen et integral: $\lambda\int_0^tp(u)\,du$ i stedet for $\lambda tp$. Det er det som brukes i eksempelet over om kunder som blir en stund: $p(u)$ er sannsynligheten for at en kunde som kom ved tid $u$, fortsatt er der.`];
F['10.5'] = [r`Du får vite at det kom nøyaktig 5 telefoner mellom klokka 12 og 13. *Når* kom de? Siden ingen tidspunkter er spesielle i en Poissonprosess, må svaret være: hvor som helst, like sannsynlig overalt, uavhengig av hverandre. Kast fem piler tilfeldig på tidslinjen, og du har fordelingen.

Dette er ekstremt nyttig, for det gjør et problem om en prosess til et problem om $n$ enkle, uavhengige, uniforme tall. Og raten $\lambda$ forsvinner helt: vet du antallet, har raten ikke mer å fortelle.`,
r`**Hvorfor «sortert»?** Pilene er kastet i tilfeldig rekkefølge. Ankomsttidene $J_1<J_2<\dots$ er per definisjon i stigende rekkefølge. Mengden av tidspunkter er den samme.

Skillet betyr noe. Forventet tidspunkt for *en tilfeldig valgt* hendelse er $t/2$. Forventet tidspunkt for *den første* er $\frac t{n+1}$, fordi $n$ piler deler linjen i $n+1$ biter som i snitt er like lange. Den siste er i snitt ved $\frac{nt}{n+1}$.

**Slik bruker du det til forventninger.** Skal du finne forventningen av en sum over alle hendelser, for eksempel samlet ventetid, gå i to trinn:

1. Gitt $N_t=n$: hvert ledd er en funksjon av ett uniformt tall $U$. Rekkefølgen er likegyldig for en sum. Snittet er $n\,\mathbb E[g(U)]$.
2. Ta snitt over $n$: $\lambda t\,\mathbb E[g(U)]=\lambda\int_0^tg(u)\,du$.

For ventetiden er $g(u)=t-u$, og integralet er $\lambda t^2/2$ ✓.

**Variansen med samme metode.** Summen er en sammensatt Poissonsum (neste avsnitt), så $\operatorname{Var}=\lambda\int_0^tg(u)^2du$. For ventetiden blir det $\lambda t^3/3$.`];
F['10.6'] = [r`To utvidelser gjør modellen mer realistisk.

**Inhomogen:** Raten varierer med tiden. Det kommer flere kunder i lunsjen enn klokka ni. Antallet i et tidsrom er fortsatt Poisson, men forventningen er *arealet under ratekurven* i stedet for rate ganger tid. Konstant rate er spesialtilfellet der arealet er et rektangel.

**Sammensatt:** Hver hendelse har en størrelse. Det kommer skader med rate $\lambda$, og hver skade koster et tilfeldig beløp. Vi er interessert i summen av beløpene.`,
r`**Et inhomogent eksempel.** Raten er $\lambda(t)=4t$ per time de to første timene. Forventet antall er $\int_0^24t\,dt=8$. I den andre timen alene ventes $\int_1^24t\,dt=6$, så tre av fire kommer da. Sannsynligheten for ingen den første halvtimen er $e^{-\int_0^{0{,}5}4t\,dt}=e^{-0{,}5}\approx0{,}61$.

*Gitt antallet* er tidspunktene fortsatt uavhengige, men ikke lenger uniforme: tettheten er $\lambda(u)/m(t)$, altså høyest der raten er høyest.

**Hvorfor $\mathbb E[Y^2]$ og ikke $\operatorname{Var}(Y)$?** Usikkerheten i totalbeløpet har to kilder (modul 1): beløpene varierer, og *antallet* varierer. Summen av bidragene er $\lambda t\operatorname{Var}(Y)+\lambda t(\mathbb EY)^2$. Men $\operatorname{Var}(Y)+(\mathbb EY)^2=\mathbb E[Y^2]$, så de to slås sammen til ett. Test med et fast beløp, $Y=100$: da er $\operatorname{Var}(Y)=0$, men totalen varierer jo likevel, fordi antallet gjør det. $\lambda t\cdot100^2$ er riktig.

**Overslag med normaltilnærming.** Er $\lambda t$ stor, er $S_t$ omtrent normalfordelt med denne forventningen og variansen. Da kan du svare på spørsmål som «hva må vi ha i reserve for å dekke 95 % av tilfellene?»: forventning pluss 1,645 standardavvik.`];
F['11.1'] = [r`I diskret tid hopper kjeden på hvert tikk av en klokke. I kontinuerlig tid finnes ingen klokke. Kjeden står i en tilstand en tilfeldig tid, og så hopper den.

Vi må derfor beskrive to ting: *hvor lenge* den blir og *hvor* den går. Begge deler ligger i **ratene** $q_{ij}$. Raten fra $i$ til $j$ er hvor mange ganger per tidsenhet hoppet ville skjedd, hvis kjeden hele tiden var i $i$. En maskin som feiler «én gang i uken i snitt når den er i drift», har feilrate 1 per uke.

**Hvorfor eksponentialfordelt oppholdstid?** Fordi kjeden ikke skal huske noe, heller ikke hvor lenge den har vært der. Fra modul 1 vet du at det bare finnes én slik fordeling.

**Hvorfor negativ diagonal?** Diagonalen er bokføring: $q_{ii}=-(\text{alt som går ut})$. Den gjør at radene summerer til 0, og at ligningene blir pene matriseligninger.`,
r`**Fra $Q$ til hopp og ventetid.** Se på raden $(2,-7,5)$ for tilstand 2. Les den slik: total rate ut er 7, så forventet opphold er $\tfrac17$. Neste stopp er 1 med sannsynlighet $\tfrac27$ og 3 med sannsynlighet $\tfrac57$. Klarer du å lese en rad slik, kan du simulere hele kjeden.

**Slik setter du opp $Q$ fra en tekst:**

1. Velg tilstander, som i modul 2.
2. For hver tilstand: hvilke klokker går *akkurat nå*? Skriv ratene. Går det to like klokker som fører til samme sted, legg dem sammen.
3. Fyll inn diagonalen til slutt, slik at raden blir 0.

**Pass på ordlyden.** «Reparasjon tar i snitt 15 minutter» betyr rate 4 per time. «Snitt» er tid, «rate» er antall per tid, og de er hverandres inverse. Velg én tidsenhet og hold deg til den.

**Hvorfor finnes det ingen sløyfer?** Et «hopp» fra $i$ til $i$ ville ikke vært synlig. Derfor er $\pi_{ii}=0$ i hoppkjeden (når $q_i>0$). I uniformisering, som kommer senere, innfører vi slike usynlige hopp med vilje, fordi de gjør regningen lettere.`];
F['11.2'] = [r`Du har én prosess, men tre måter å fortelle om den på. Det er ikke pedagogisk pynt. Hver beskrivelse gjør én type oppgave lett og de andre vanskelige.

Skal du **lese en tekst og lage en modell**, tenk på klokker: alt som kan skje, har sin egen klokke. Skal du **finne hvor lang tid noe tar**, tenk vent-så-hopp: først en ventetid, så et valg. Skal du **bevise noe eller finne en ligning over tid**, se på et bitte lite tidsrom.`,
r`**Samme rad, tre fortellinger.** Fra tilstand 1 er ratene 2 til tilstand A og 3 til tilstand B.

*Klokker:* Én klokke med snitt $\tfrac12$ time og én med snitt $\tfrac13$ time starter samtidig. Den første som ringer, bestemmer.

*Vent, så hopp:* Vent i snitt $\tfrac15$ time. Kast så en skjev mynt: A med $\tfrac25$, B med $\tfrac35$.

*Småtid:* I løpet av de neste $h=0{,}001$ timene (3,6 sekunder) går kjeden til A med sannsynlighet omtrent 0,002, til B med 0,003, og blir ellers med 0,995.

**Hvorfor kan vi kaste de tapende klokkene?** Anta at A-klokken ringte. B-klokken hadde gått en stund uten å ringe. Den gjenværende tiden er fortsatt eksponentialfordelt med rate 3. Lar du den gå videre eller starter en ny, er resultatet likt. Du velger det som er enklest, og det er å starte alt på nytt.

**To reparatører eller én?** Teksten avgjør hvor mange klokker som går. Med én reparatør går bare *én* reparasjonsklokke, selv om tre maskiner er ødelagt. Med to går to. Med «hver maskin repareres uavhengig» går det én per ødelagt maskin. Les dette ordet for ordet i oppgaven.`];
F['11.3'] = [r`Vi vil vite $p_{ij}(t)$: sannsynligheten for å være i $j$ etter tid $t$. I diskret tid var svaret $P^n$. Her er det ingen steg å telle, men vi vet hvordan sannsynlighetene *endrer seg* i hvert øyeblikk. Det gir en differensialligning.

Tenk på to tanker med vann, forbundet med rør. Ratene er hvor stor andel av vannet som renner over per tidsenhet. Endringen i en tank er det som renner inn minus det som renner ut. Det er **foroverligningen**, og den er strømregnskapet fra modul 5 før systemet har falt til ro.`,
r`**Forover eller bakover?**

*Forover, $P'=PQ$:* Hold starten fast og spør hva som skjer i det *siste* lille øyeblikket. $p_{ij}'(t)=\sum_kp_{ik}(t)q_{kj}$: du var i $k$ og hoppet til $j$ nå nettopp. Best når du starter i én bestemt tilstand og vil følge fordelingen.

*Bakover, $P'=QP$:* Hold målet fast og spør hva som skjer i det *første* lille øyeblikket. $p_{ij}'(t)=\sum_kq_{ik}p_{kj}(t)$. Dette er førstestegsanalyse i kontinuerlig tid. Best når målet er fast og du vil sammenligne ulike starter.

**Totilstandsligningen, løst med omtanke.** $p'=\mu-(\lambda+\mu)p$. Finn først punktet der endringen er 0: $p^*=\frac\mu{\lambda+\mu}$. Sett $u=p-p^*$. Da blir ligningen $u'=-(\lambda+\mu)u$, og løsningen er $u(t)=u(0)e^{-(\lambda+\mu)t}$. Avstanden til likevekt halveres i faste tidsrom, som radioaktivt henfall. Halveringstiden er $\frac{\ln2}{\lambda+\mu}$. Sammenlign med modul 2, der avviket ble ganget med $1-\alpha-\beta$ i hvert steg.

**Hva betyr $e^{tQ}$?** Del $t$ i $n$ små biter. Over hver er matrisen omtrent $I+\frac tnQ$, så $P(t)\approx\left(I+\frac tnQ\right)^n$. For vanlige tall går $\left(1+\frac{a}n\right)^n$ mot $e^a$, og det gjør det for matriser også.`];
F['11.4'] = [r`Stasjonær fordeling betyr det samme som i modul 5: fordelingen endrer seg ikke. Men nå er strømmen ut av en tilstand **andel ganger rate**. Er 40 % av tiden i tilstand 1, og går kjeden derfra til 2 med rate 3 per time, skjer det $0{,}4\cdot3=1{,}2$ slike hopp per time.

Likevekt: for hver tilstand er antall hopp inn per time lik antall hopp ut per time. $\pi Q=0$ sier nøyaktig det, og det negative diagonaltallet er strømmen ut.

Alle snarveiene fra modul 5 virker også her. Snittbalanse er like nyttig, og tilstander på rad gir ett ledd på hver side.`,
r`**Slik regner du.** Skriv strøm ut = strøm inn for hver tilstand. For kjeden med to maskiner, $Q=\begin{pmatrix}-2&2&0\\4&-5&1\\0&4&-4\end{pmatrix}$, ligger tilstandene på rad. Snittet mellom 0 og 1: $2\pi_0=4\pi_1$. Snittet mellom 1 og 2: $1\pi_1=4\pi_2$. Altså $\pi_1=\tfrac12\pi_0$ og $\pi_2=\tfrac18\pi_0$. Summen er $\tfrac{13}8\pi_0=1$, så $\pi=(\tfrac8{13},\tfrac4{13},\tfrac1{13})$. Kontroll i midten: ut $5\cdot\tfrac4{13}=\tfrac{20}{13}$, inn $2\cdot\tfrac8{13}+4\cdot\tfrac1{13}=\tfrac{20}{13}$ ✓.

**Returtid, forklart.** Runden fra $i$ til $i$ består av ett opphold i $i$, i snitt $\frac1{q_i}$, og en tur ute. Andelen tid i $i$ er $\pi_i=\frac{1/q_i}{m_i}$. Snu på den: $m_i=\frac1{q_i\pi_i}$. I diskret tid var hvert opphold 1, og derfor sto det bare $\frac1{\pi_i}$.

**Tid mot besøk.** Hoppkjeden teller hvert besøk som 1, uansett hvor lenge det varte. En tilstand der kjeden er innom ofte, men kort, har stor andel av besøkene og liten andel av tiden. Spør oppgaven «hvor stor del av tiden», bruker du $\pi$. Spør den «hvor stor andel av hoppene», bruker du $\pi_iq_i$, normert.

**Hvorfor ikke bry seg om periode?** En klokke krever at hoppene skjer i takt. Med tilfeldige ventetider kommer alt i utakt av seg selv.`];
F['11.5'] = [r`Metoden er den samme som i modul 3, med én forskjell. I diskret tid kostet hvert steg 1. Her koster et opphold i $i$ i snitt $\frac1{q_i}$. Bytt ut ettallet med det, og bruk hoppsannsynlighetene $\frac{q_{ij}}{q_i}$ i stedet for $p_{ij}$.

For *sannsynligheten* for å treffe spiller tiden ingen rolle. Da kan du glemme ventetidene og regne på hoppkjeden, akkurat som før.`,
r`**De to formene er samme ligning.** Start med $k_i=\frac1{q_i}+\sum_{j\ne i}\frac{q_{ij}}{q_i}k_j$. Gang med $q_i$: $q_ik_i=1+\sum_{j\ne i}q_{ij}k_j$. Flytt over og husk at $q_i=-q_{ii}$: $-\sum_jq_{ij}k_j=1$. Den første er lettest å forstå, den andre er lettest å skrive ned rett fra $Q$.

**Eksempelet sakte.** Frisk: ratene ut er 1 (syk) og $\tfrac12$ (død), sammen $\tfrac32$. Forventet tid til noe skjer er $\tfrac23$ år. Det som skjer, er sykdom med sannsynlighet $\frac{1}{3/2}=\tfrac23$ og død med $\tfrac13$. Derfor $k_0=\tfrac23+\tfrac23k_1+\tfrac13\cdot0$. Syk: ratene ut er 2 og 1, sammen 3. Vent $\tfrac13$, bli frisk med $\tfrac23$: $k_1=\tfrac13+\tfrac23k_0$.

**Kontroll med samme metode som en revisor.** Forventet antall opphold som frisk: hver runde frisk → syk → frisk skjer med sannsynlighet $\tfrac23\cdot\tfrac23=\tfrac49$, så antallet er $\frac1{1-4/9}=\tfrac95$. Hvert varer $\tfrac23$ år, til sammen $\tfrac65$ år. Antall sykeopphold er $\tfrac95\cdot\tfrac23=\tfrac65$, à $\tfrac13$ år, til sammen $\tfrac25$ år. Totalt $\tfrac65+\tfrac25=\tfrac85$ ✓. Som bonus vet du nå hvor mye av livet som tilbringes frisk.`];
F['11.6'] = [r`**Uniformisering** gjør en kjede i kontinuerlig tid om til en i diskret tid. Problemet er at tilstandene har ulik rate ut: noen ventetider er korte, andre lange. Løsningen er å la *samme* klokke tikke for alle, med rate $\Lambda$ minst like stor som den største. Hver gang den tikker, *kan* kjeden hoppe. I trege tilstander blir den ofte stående i stedet, og de usynlige hoppene gjør opp for at klokken går for fort.

**Eksplosjon** er en advarsel. Er hoppene stadig raskere, kan kjeden gjøre uendelig mange hopp på endelig tid. Vent $\tfrac12$, så $\tfrac14$, så $\tfrac18$ …: etter én tidsenhet har den hoppet uendelig mange ganger. For endelige tilstandsrom kan det aldri skje.`,
r`**Uniformisering med tall.** $Q=\begin{pmatrix}-1&1\\4&-4\end{pmatrix}$ og $\Lambda=4$. Da er $\hat P=I+\tfrac14Q=\begin{pmatrix}\frac34&\frac14\\1&0\end{pmatrix}$.

Sjekk tilstand 0: klokken tikker 4 ganger per tidsenhet, og hvert tikk gir ekte hopp med sannsynlighet $\tfrac14$. Uttynning (modul 10) gir ekte hopp med rate $4\cdot\tfrac14=1$ ✓. Sjekk tilstand 1: hvert tikk er et ekte hopp, rate 4 ✓.

**Formelen i ord.** $P(t)=\sum_n\mathbb P(n\text{ tikk før }t)\cdot\hat P^n$. Betinget på antall tikk er det en vanlig diskret kjede.

**Likevekten er uendret.** $\pi\hat P=\pi+\frac1\Lambda\pi Q$, så $\pi\hat P=\pi$ er det samme som $\pi Q=0$. Du kan altså finne $\pi$ i den versjonen du liker best.

**Hvorfor kravet $\Lambda\ge\max q_i$?** Diagonalen i $\hat P$ er $1-q_i/\Lambda$. Er $\Lambda$ for liten, blir den negativ, og det er ingen sannsynlighet.

**Eksplosjon eller ikke, to eksempler.** Rate $q_n=n\lambda$ (hvert individ deler seg): $\sum\frac1{n\lambda}=\infty$, ingen eksplosjon. Rate $q_n=n^2$ (hvert *par* gir opphav til nye): $\sum\frac1{n^2}=\frac{\pi^2}6$, eksplosjon etter omtrent 1,64 tidsenheter i snitt.`];
F['12.1'] = [r`Mange systemer endrer seg med én om gangen: en kunde kommer eller går, et individ fødes eller dør, en maskin feiler eller repareres. Da ligger tilstandene på rad, og kjeden går bare til nærmeste nabo. Det gjør alt enklere.

Trekk en strek mellom $n$ og $n+1$. Kjeden kan ikke krysse oppover to ganger på rad uten å ha krysset nedover imellom. Over lang tid må antall kryssinger være like mange begge veier: $\pi_n\lambda_n=\pi_{n+1}\mu_{n+1}$.

Med den ene ligningen kan du klatre: fra $\pi_0$ til $\pi_1$, videre til $\pi_2$, og så oppover. Til slutt velger du $\pi_0$ slik at summen blir 1.`,
r`**Formelen er bare gjentatt klatring.** $\pi_1=\frac{\lambda_0}{\mu_1}\pi_0$. $\pi_2=\frac{\lambda_1}{\mu_2}\pi_1=\frac{\lambda_1\lambda_0}{\mu_2\mu_1}\pi_0$. Mønsteret: *fødselsratene på veien opp over dødsratene på veien ned*. Legg merke til indeksene. For å komme til $n$ trenger du $\lambda_0,\dots,\lambda_{n-1}$, men $\mu_1,\dots,\mu_n$. Å bruke $\lambda_n$ er en klassisk feil.

**Regn alltid med forhold.** I stedet for å huske den store formelen: skriv $\frac{\pi_{n+1}}{\pi_n}=\frac{\lambda_n}{\mu_{n+1}}$ og gå ett steg om gangen. Det er raskere og tryggere.

**Når finnes likevekten?** Når summen konvergerer. Se på forholdet for store $n$: går det mot noe mindre enn 1, er du trygg. Er det større enn 1, dras systemet oppover for alltid.

**Snittet uten $\pi$.** I likevekt er forventet endring 0, så forventet rate opp er lik forventet rate ned: $\sum\pi_n\lambda_n=\sum\pi_n\mu_n$. Er ratene lineære i $n$, blir dette en ligning for $\mathbb E[X]$ alene. I eksempelet: $\mathbb E[X]+3=2\,\mathbb E[X]$. Dette sparer ofte en hel side med regning.`];
F['12.2'] = [r`Hvorfor blir det kø når betjeningen i snitt er raskere enn ankomstene? Fordi begge deler varierer. Noen ganger kommer tre kunder på en gang, og noen ganger tar én kunde lang tid. Når kassen er ledig, kan den ikke spare opp kapasitet til senere. Tapt tid er tapt.

Belastningen $\rho=\lambda/\mu$ er andelen av tiden kassen er opptatt. Køens lengde er $\frac\rho{1-\rho}$, og den vokser dramatisk når $\rho$ nærmer seg 1:

| $\rho$ | 0,5 | 0,8 | 0,9 | 0,95 | 0,99 |
| Snitt i systemet | 1 | 4 | 9 | 19 | 99 |

Å gå fra 80 % til 90 % belastning mer enn dobler køen. Det er kanskje den viktigste praktiske innsikten i hele modulen.`,
r`**Littles lov, hvorfor den er opplagt.** Tenk at hver kunde betaler én krone per time i systemet. Kassen får inn $L$ kroner per time, for det er i snitt $L$ kunder der. Men den får også inn (kunder per time) ganger (kroner per kunde) $=\lambda W$. Samme beløp, så $L=\lambda W$. Argumentet bruker ingen fordelinger, og derfor gjelder loven nesten alltid.

**Fire størrelser, én vei gjennom dem.** Finn $L$ fra $\pi$. Finn $W=L/\lambda$. Trekk fra betjeningstiden: $W_q=W-\frac1\mu$. Bruk Little igjen: $L_q=\lambda W_q$. Da slipper du å huske fire formler.

**Hvorfor er $L_q\ne L-1$?** Fordi systemet av og til er tomt, og da er det ingen under betjening. I snitt er det $\rho$ kunder i kassen, ikke 1. Altså $L_q=L-\rho$.

**Avvising.** Med begrenset plass er det bare de som slipper inn, som bidrar til Little. Bruk den *effektive* ankomstraten $\lambda(1-\pi_K)$ i $L=\lambda W$.

**PASTA.** Hva ser en kunde som ankommer? Med Poissonankomster ser hun systemet slik det er i snitt over tid. Det er ikke selvsagt. Kom kundene med *nøyaktig* 10 minutters mellomrom, og betjeningen tok *nøyaktig* 9, ville kassen vært opptatt 90 % av tiden, men ingen kunde ville noensinne måtte vente.`];
F['12.3'] = [r`Kunder står først i kø i én kasse og så i en annen. Kan vi regne på køene hver for seg? Det ser umulig ut, for den andre køen får kunder i den takten den første leverer dem, og den takten avhenger av hvor lang den første køen er.

Burkes teorem sier at det likevel går. I likevekt er strømmen *ut* av en M/M/1-kø en Poissonprosess med samme rate som strømmen *inn*. Den andre køen ser altså helt vanlige Poissonankomster.

Raten ut er $\lambda$, **ikke** $\mu$. Kassen kan ikke levere flere kunder enn det kommer inn. Den er rask når den jobber, men står stille i andelen $1-\rho$ av tiden, og $\rho\mu=\lambda$.`,
r`**Hvorfor baklengsfilmen gir svaret.** Kjeden er reversibel, så filmen baklengs er en like gyldig M/M/1-kø. I baklengsfilmen *kommer* kundene på de tidspunktene de egentlig *går*. Ankomster i en M/M/1-kø er Poisson med rate $\lambda$. Altså er avgangene det også.

Uavhengigheten følger på samme måte. I en vanlig kø er fremtidige ankomster uavhengige av hvor mange som er der nå. Baklengs: *tidligere avganger* er uavhengige av hvor mange som er der nå.

**Et regnestykke.** $\lambda=2$, $\mu_1=3$, $\mu_2=4$ per time, og alle går videre til kø 2. Da er $\rho_1=\tfrac23$ og $\rho_2=\tfrac12$. Begge tomme: $\tfrac13\cdot\tfrac12=\tfrac16$. Forventet antall: $\frac{2/3}{1/3}+\frac{1/2}{1/2}=2+1=3$. Total tid: Little på hele systemet, $\tfrac32$ time. Kontroll: $\frac1{3-2}+\frac1{4-2}=1{,}5$ ✓.

**Når virker det ikke?** Hvis kø 1 avviser kunder, hvis noen kunder går *tilbake* til kø 1, eller hvis systemet ikke er i likevekt, gjelder ikke Burke uten videre. Med tilbakekobling kan produktformen likevel holde (Jacksons teorem), men strømmene er da ikke lenger Poisson.`];
F['12.4'] = [r`I en ren fødselsprosess går det bare oppover. Yule-prosessen er det enkleste interessante tilfellet: hvert individ deler seg med rate $\lambda$, uavhengig av de andre. Er det $n$ individer, går det $n$ klokker, og total rate er $n\lambda$. Jo flere, jo raskere vekst.

Med *deterministisk* vekst ville det blitt $e^{\lambda t}$. Snittet i den tilfeldige modellen er det samme, men enkeltforløpene spriker mye. Hvor stor bestanden blir, avgjøres nesten helt av de første delingene. Tar den første lang tid, henger alle etterkommerne etter for alltid.`,
r`**Tolk den geometriske fordelingen.** $p=e^{-\lambda t}$ er sannsynligheten for at stamfaren ikke har delt seg ennå, altså $\mathbb P(X_t=1)$. Etter hvert blir $p$ liten, og fordelingen blir bred og flat. Standardavviket er $\frac{\sqrt{1-p}}p\approx e^{\lambda t}$, like stort som forventningen. Du kan altså lett være på halvparten eller det dobbelte av snittet.

**Kontroll av fordelingen i foroverligningen for $n=1$.** $p_1'=-\lambda p_1$ med $p_1(0)=1$ gir $p_1=e^{-\lambda t}$ ✓. For $n=2$: $p_2'=\lambda p_1-2\lambda p_2$. Sett inn $p_2=e^{-\lambda t}-e^{-2\lambda t}$. Venstre side er $-\lambda e^{-\lambda t}+2\lambda e^{-2\lambda t}$. Høyre side er $\lambda e^{-\lambda t}-2\lambda e^{-\lambda t}+2\lambda e^{-2\lambda t}$. Like ✓.

**Start med $k$ individer:** $k$ uavhengige familier. Forventningen er $ke^{\lambda t}$, og variansen er $k$ ganger så stor. *Relativt* svinger bestanden mindre jo flere den starter med.

**Legg til død.** Med dødsrate $\mu$ per individ er forventningen $e^{(\lambda-\mu)t}$. Nå kan bestanden dø ut, og sannsynligheten er $\min(1,\mu/\lambda)$. Det er spillerens ruin igjen: neste hendelse er en fødsel med sannsynlighet $\frac\lambda{\lambda+\mu}$, uansett bestandens størrelse.`];
F['13.1'] = [r`En lyspære brenner ut og byttes med en ny. Den nye brenner også ut, og byttes. Levetidene er uavhengige og fra samme fordeling, men fordelingen kan være *hva som helst*. Det er en fornyelsesprosess. Poissonprosessen er spesialtilfellet der levetidene er eksponentialfordelte.

Hva mister vi når vi slipper eksponentialfordelingen? Hukommelsesløsheten. Nå betyr det noe hvor lenge pæren har vart. Prosessen starter på nytt *bare ved fornyelsene*, ikke ved et vilkårlig tidspunkt. Hele kunsten i denne modulen er å bruke disse øyeblikkene.`,
r`**Broen mellom tid og antall, en gang til.** $N(t)\ge n$ betyr «minst $n$ fornyelser innen $t$». $S_n\le t$ betyr «fornyelse nummer $n$ skjedde innen $t$». Samme utsagn. Så $\mathbb P(N(t)=n)=\mathbb P(N(t)\ge n)-\mathbb P(N(t)\ge n+1)=F_n(t)-F_{n+1}(t)$.

**Fornyelsesligningen er førstestegsanalyse.** Hva skjer først? Den første pæren ryker ved tid $x$. Er $x>t$, er antallet 0. Er $x\le t$, har du talt én, og prosessen starter på nytt med tid $t-x$ igjen. Derfor $1+m(t-x)$. Ta snitt over $x$:

$$m(t)=\int_0^t\big(1+m(t-x)\big)f(x)\,dx=F(t)+\int_0^tm(t-x)f(x)\,dx.$$

**Eksempelet med uniforme tider, sakte.** Med $f(x)=1$ på $[0,1]$ og $t\le1$ er $F(t)=t$. Bytt variabel $u=t-x$ i integralet, og det blir $\int_0^tm(u)du$. Deriver begge sider for å bli kvitt integralet: $m'=1+m$. Prøv $m=e^t-1$: $m'=e^t=1+m$ ✓ og $m(0)=0$ ✓.

**Når kan du regne ut $F_n$?** Lett for eksponentialer (gamma), normalfordelinger og geometriske tider. For mye annet bruker du heller langtidsresultatene i neste avsnitt.`];
F['13.2'] = [r`Dette er et av de mest nyttige resultatene i faget, og det er nesten opplagt: **snitt per tid = snitt per runde ÷ snittlengde på runden.**

En drosjesjåfør tjener i snitt 300 kroner per tur, og en tur tar i snitt 20 minutter medregnet ventetid. Da tjener hun 900 kroner i timen. Hun trenger ikke vite noe om fordelingene, bare de to snittene. Teoremet sier at dette er riktig med sannsynlighet 1 i det lange løp, også når inntekt og lengde på turen henger sammen.

Hele oppgaven består i å finne en god **syklus**: et øyeblikk der alt starter på nytt.`,
r`**Forebyggende utskifting, ledd for ledd.** Komponenten byttes ved $\min(\tau,T)$: når den ryker, eller når den når alder $T$.

*Kostnad per syklus.* Rekker den å ryke, koster det 5, ellers 1. Sannsynligheten for å ryke før $T$ er $T/10$. Snittet er $5\cdot\frac T{10}+1\cdot\left(1-\frac T{10}\right)=1+0{,}4T$.

*Lengden.* Bruk halesummen i kontinuerlig form: $\mathbb E[\min(\tau,T)]=\int_0^T\mathbb P(\tau>x)\,dx=\int_0^T\left(1-\frac x{10}\right)dx$. Den integrerer sannsynligheten for å fortsatt være i live.

*Avveiningen.* Bytter du svært tidlig, betaler du 1 krone hele tiden. Bytter du for sent, betaler du ofte 5. Et sted imellom er best.

**Når lønner planlagt utskifting seg aldri?** Når levetiden er eksponentialfordelt. En brukt komponent er da like god som en ny, og å bytte den er bortkastet. Planlagt utskifting forutsetter at ting *eldes*.

**Vanlig feil.** Forventet kostnad per tid er *ikke* snittet av kostnad/lengde for hver runde. Ta to runder: 10 kroner på 1 time og 10 kroner på 9 timer. Riktig er $20/10=2$ kroner per time. Snittet av brøkene er $\frac{10+1{,}11}2=5{,}6$. Den korte runden får altfor stor vekt.

**Koblingen til Markovkjeder.** Velg rundene fra $i$ til $i$ og belønning lik tiden i $i$. Da får du $\pi_i=1/m_i$. Ergodeteoremet er altså fornyelsesbelønning i forkledning.`];
F['13.3'] = [r`Bussen går i snitt hvert tiende minutt. Du kommer til holdeplassen på et tilfeldig tidspunkt. Hvor lenge må du vente? «Fem minutter» er bare riktig når bussene går *nøyaktig* hvert tiende minutt.

Anta i stedet at intervallene er vekselvis 1 og 19 minutter. Snittet er fortsatt 10. Men 19 av hvert 20. minutt ligger i et langt intervall, så du treffer nesten alltid et langt. Snittventetiden er $\tfrac{19}{20}\cdot9{,}5+\tfrac1{20}\cdot0{,}5=9{,}05$ minutter.

Det er altså ikke uflaks at du alltid venter lenge. Lange intervaller tar mer plass på tidslinjen, og derfor lander du oftere i dem.`,
r`**Hvor kommer $\frac{\mathbb E[\tau^2]}{\mathbb E[\tau]}$ fra?** Bruk fornyelsesbelønning. La belønningen i en runde av lengde $\tau$ være «lengden på intervallet, målt av alle som kommer i løpet av det», altså $\tau\cdot\tau=\tau^2$. Snitt per tid er $\frac{\mathbb E[\tau^2]}{\mathbb E[\tau]}$.

For ventetiden: kommer du i et intervall av lengde $\tau$, er gjenværende tid $\tau$ i starten og synker jevnt til 0. Arealet under den linjen er $\frac{\tau^2}2$. Derfor $\frac{\mathbb E[\tau^2]}{2\,\mathbb E[\tau]}$.

**Skriv det om, og se hva som styrer.** Siden $\mathbb E[\tau^2]=\operatorname{Var}(\tau)+(\mathbb E\tau)^2$, er forventet ventetid
$$\frac{\mathbb E[\tau]}2+\frac{\operatorname{Var}(\tau)}{2\,\mathbb E[\tau]}.$$
Første ledd er det du naivt ville gjettet. Andre ledd er *straffen for uregelmessighet*. Uten varians er straffen 0.

**Kontroll mot eksempelet.** $\mathbb E[\tau^2]=\frac{1+361}2=181$ og $\frac{181}{20}=9{,}05$ ✓.

**Samme fenomen andre steder.** Spør studenter hvor stor klassen deres er, og snittet blir større enn snittet av klassestørrelsene, for store klasser har flere studenter som svarer.`];
F['14.1'] = [r`Se på en tilfeldig gange på lang avstand. Gjør skrittene mindre og mindre, og ta dem oftere og oftere. I grensen får du en kontinuerlig, dirrende kurve. Det er Brownsk bevegelse. Den brukes for aksjekurser, partikler i væske og støy i målinger.

Men du må krympe skrittene i riktig forhold. Hvert skritt har varians $(\Delta x)^2$, og du tar $\frac t{\Delta t}$ av dem. For at den samlede variansen skal bli $t$, må $(\Delta x)^2=\Delta t$. **Avstand skalerer som roten av tid.** På fire ganger så lang tid kommer du typisk bare dobbelt så langt.

Dette ene forholdet forklarer nesten alt som er uvanlig med Brownsk bevegelse.`,
r`**De fire kravene, og hvorfor de er der.**

1. *$B_0=0$:* bare et valg av startpunkt.
2. *Uavhengige inkrementer:* skrittene i den tilfeldige gangen var uavhengige, og det arves.
3. *Normalfordelt med varians $t-s$:* summen av svært mange små uavhengige skritt er normalfordelt, etter sentralgrenseteoremet. Variansen er antall skritt ganger varians per skritt.
4. *Kontinuerlige baner:* skrittene er forsvinnende små, så det er ingen hopp. Dette skiller prosessen fra Poissonprosessen, som bare beveger seg i hopp.

**Hvorfor er kurven så hakkete?** På en kort tid $h$ flytter $B$ seg typisk $\sqrt h$. Stigningen er da $\frac{\sqrt h}h=\frac1{\sqrt h}$, som går mot uendelig når $h\to0$. Kurven er kontinuerlig overalt, men har ingen derivert noe sted. Zoomer du inn, blir den ikke glattere, for på hver skala ser den like urolig ut.

**Drift mot støy.** I $X_t=\mu t+\sigma B_t$ vokser driften som $t$ og støyen som $\sqrt t$. På kort sikt ser du bare støy. På lang sikt vinner driften. De er like store når $\mu t=\sigma\sqrt t$, altså ved $t=(\sigma/\mu)^2$. Med $\mu=0{,}1$ og $\sigma=1$ er det 100 tidsenheter før du tydelig ser hvilken vei det går.`];
F['14.2'] = [r`Nesten alle regneoppgaver om Brownsk bevegelse er egentlig oppgaver om normalfordelingen. Det eneste nye er å få riktig varians, og den eneste måten å gjøre feil på er å glemme at $B_s$ og $B_t$ er avhengige.

Grunntrikset kjenner du fra Poissonprosessen: **skriv den seneste som den tidligste pluss det som skjedde imellom**, $B_t=B_s+(B_t-B_s)$. De to delene er uavhengige, og variansene kan legges sammen.`,
r`**Eksempelet $2B_1+B_3$, sakte.** Klipp tidslinjen ved 1. Skriv $B_3=B_1+(B_3-B_1)$. Da er $2B_1+B_3=3B_1+(B_3-B_1)$. Variansen til første ledd er $3^2\cdot1=9$, og til andre $1^2\cdot2=2$. Summen er 11.

Feil måte: $\operatorname{Var}(2B_1)+\operatorname{Var}(B_3)=4+3=7$. Den mangler $2\operatorname{Cov}(2B_1,B_3)=4\cdot1=4$, og $7+4=11$ ✓.

**Tre ledetråder i oppgaveteksten.**

*«Gitt at $B_2=1$»:* Start på nytt fra tid 2 og nivå 1. Bare inkrementet *etter* 2 er tilfeldig.

*«Gitt at $B_5=1$», og spørsmålet er om et tidligere tidspunkt:* Brownsk bro, neste avsnitt.

*«Både $B_1>0$ og $B_2>B_1$»:* To uavhengige inkrementer. $\tfrac12\cdot\tfrac12$.

**Standardisering, trinnvis.** For $\mathbb P(X>c)$ med $X\sim N(m,v)$: trekk fra $m$, del på $\sqrt v$ (ikke $v$), og få $1-\Phi\left(\frac{c-m}{\sqrt v}\right)$. Tegn en klokkekurve og skraver området. Er $c$ over forventningen, må svaret være under en halv. Den kontrollen tar to sekunder.`];
F['14.3'] = [r`**Kovariansen** $\min(s,t)$ måler hvor mye historie de to tidspunktene deler. $B_3$ og $B_{10}$ har de tre første tidsenhetene felles. Alt som skjedde da, ligger i begge. Det som skjedde fra 3 til 10, ligger bare i den ene. Felles varians er 3.

**Brownsk bro:** Du vet hvor kurven var ved start (0) og ved slutt ($a$). Hvor var den underveis? Beste gjett er på den rette linjen mellom dem. Usikkerheten er 0 i begge ender, der du vet svaret, og størst på midten. $s\left(1-\frac st\right)$ er en parabel med nettopp de egenskapene.`,
r`**Beviset for broen, forklart.** Vi vil dele $B_s$ i en del som er bestemt av $B_t$, og en del som er helt uavhengig av den. Prøv $B_s=cB_t+Z$ og velg $c$ slik at $\operatorname{Cov}(Z,B_t)=0$. Det gir $s-ct=0$, altså $c=\frac st$. For normalfordelte variabler betyr ukorrelert det samme som uavhengig. Når du får vite $B_t=a$, blir første del tallet $\frac sta$, og andre del er upåvirket.

**Et talleksempel.** $B_4=2$. Hvor var den ved $s=1$? Forventning $\tfrac14\cdot2=0{,}5$, varians $1\cdot(1-\tfrac14)=0{,}75$. Uten opplysningen var variansen 1. Å vite sluttpunktet har altså fjernet en fjerdedel av usikkerheten. Ved $s=3$ er forventningen 1,5 og variansen også 0,75. Broen er symmetrisk.

**Skalering i praksis.** Spørsmålet «når $B$ nivå 10 før tid 100?» har samme svar som «når $B$ nivå 1 før tid 1?», for $10=\sqrt{100}\cdot1$. Del avstander på $\sqrt c$ når du deler tid på $c$. Slik kan mange oppgaver flyttes til pene tall.

**Sammenlign med Poisson.** Der er $\operatorname{Cov}(N_s,N_t)=\lambda\min(s,t)$. Samme struktur, samme bevis, fordi begge har uavhengige inkrementer.`];
F['14.4'] = [r`Hva er sannsynligheten for at kurven *noen gang* når nivå $a$ før tid $t$? Å vite $\mathbb P(B_t\ge a)$ er ikke nok, for den kan ha vært der oppe og kommet ned igjen.

**Speilet.** I det øyeblikket kurven treffer $a$, starter den på nytt og er like gjerne på vei opp som ned. For hver bane som ender *over* $a$, finnes en speilvendt bane som ender like langt *under*, og de er like sannsynlige. Begge har truffet $a$. Derfor er det dobbelt så mange som har *truffet* som det er som *ender over*. Der kommer totallet fra.

**Utgang fra et intervall** er spillerens ruin i grensen. Svaret $\frac b{a+b}$ er «avstanden til *den andre* siden, delt på hele bredden». Er det langt ned og kort opp, er det mest sannsynlig at du går ut øverst.`,
r`**Et talleksempel.** Når $B$ nivå 2 før tid 4? $\mathbb P(B_4\ge2)=1-\Phi\left(\tfrac22\right)=0{,}159$. Svaret er det dobbelte, $0{,}317$.

**Hvorfor uendelig forventet treffetid når treff er sikkert?** Halvparten av gangene går kurven feil vei først. Da er den typisk $\sqrt t$ på feil side etter tid $t$, og det tar enda lengre tid å komme tilbake. For store $t$ er $\mathbb P(T_a>t)\approx\frac{2a}{\sqrt{2\pi t}}$. Integralet av $\frac1{\sqrt t}$ divergerer, så snittet er uendelig. Dette er samme fenomen som nullrekurrens i modul 4.

**$\mathbb E[T]=ab$, en rimelighetskontroll.** Intervallet $(-1,1)$ gir 1. Doblet bredde, $(-2,2)$, gir 4: dobbel avstand, firedobbel tid ✓. Formelen er størst når du starter midt i, og går mot 0 når du starter ved kanten ✓.

**Formelen med drift, sjekk grensene.** La $\mu\to0$. Bruk $e^x\approx1+x$: telleren blir $-\frac{2\mu b}{\sigma^2}$ og nevneren $-\frac{2\mu(a+b)}{\sigma^2}$. Forholdet er $\frac b{a+b}$ ✓. La $b\to\infty$ med $\mu<0$: svaret går mot $e^{2\mu a/\sigma^2}$, altså et tall under 1. Med negativ drift er det en positiv sannsynlighet for *aldri* å nå $a$.`];
F['14.5'] = [r`En aksje kan ikke bli negativ, og en endring på 5 kroner betyr mer for en aksje til 50 enn for en til 500. Det er *prosentvise* endringer som er sammenlignbare. Derfor lar vi **logaritmen** av kursen være en Brownsk bevegelse med drift. Kursen selv blir da $e$ opphøyd i den.

Legge sammen i logaritmen er å gange i virkeligheten. Hvert øyeblikk ganges kursen med en tilfeldig faktor nær 1.`,
r`**Hvorfor $-\frac{\sigma^2}2$?** Svingninger opp og ned går ikke i null når du ganger. Opp 50 % og så ned 50 % gir $1{,}5\cdot0{,}5=0{,}75$. Du har tapt en fjerdedel, selv om snittendringen er 0. Jo større svingninger, jo større tap for den *typiske* banen. Korreksjonen $-\frac{\sigma^2}2$ i eksponenten er dette tapet.

**Forventning mot median.** Forventningen $y_0e^{\alpha t}$ holdes oppe av noen få enorme vinnere. Medianen $y_0e^{(\alpha-\sigma^2/2)t}$ er den typiske utviklingen. Med $\alpha=0{,}05$ og $\sigma=0{,}4$ er $\alpha-\frac{\sigma^2}2=-0{,}03$. Forventningen vokser 5 % i året, mens den typiske kursen synker 3 %.

**Fullfør kvadratet, vist.** $\mathbb E[e^{\sigma Z}]$ med $Z\sim N(0,t)$ er integralet av $e^{\sigma z-z^2/2t}$. Eksponenten er $-\frac{(z-\sigma t)^2}{2t}+\frac{\sigma^2t}2$. Første del er en normaltetthet med forventning $\sigma t$ og integrerer til 1. Igjen står $e^{\sigma^2t/2}$.

**Slik regner du sannsynligheter.** Ta logaritmen på begge sider: $Y_t>c$ er det samme som $\ln Y_t>\ln c$. Og $\ln Y_t$ er normalfordelt med forventning $\ln y_0+\left(\alpha-\frac{\sigma^2}2\right)t$ og varians $\sigma^2t$. Resten er standardisering.`];
})();
