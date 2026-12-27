/* Utregning steg for steg til øvingene i teksten. #modul.avsnitt.øving, så ett steg per linje. */
(function () { const T = String.raw`
#1.1.1
**Kjenn igjen fordelingen.** Du gjentar uavhengige forsøk til noe skjer første gang. Da er antall forsøk geometrisk fordelt.
**Finn $p$.** To terninger gir $6\cdot6=36$ like sannsynlige utfall. Sum 7 får du på 6 måter: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). Altså $p=\tfrac6{36}=\tfrac16$.
**Forventning.** $\mathbb E[N]=\frac1p=6$. Det er rimelig: lykkes hvert sjette forsøk i snitt, venter du seks forsøk i snitt.
**Varians.** $\operatorname{Var}(N)=\frac{1-p}{p^2}=\frac{5/6}{1/36}=\tfrac56\cdot36=30$.
**Tolk svaret.** Standardavviket er $\sqrt{30}\approx5{,}5$, nesten like stort som forventningen. Ventetiden varierer altså svært mye.
#1.1.2
**Slå sammen spørsmålene.** $X+Y$ er antall kast som ga *enten* sekser *eller* ener. Hvert kast gjør det med sannsynlighet $\tfrac26=\tfrac13$, uavhengig av de andre.
**Fordeling.** Da er $X+Y\sim\text{Bin}(12,\tfrac13)$.
**Forventning.** $12\cdot\tfrac13=4$. Linearitet gir det samme: $2+2$.
**Varians.** $np(1-p)=12\cdot\tfrac13\cdot\tfrac23=\tfrac{24}9=\tfrac83\approx2{,}67$.
**Hvorfor ikke bare legge sammen variansene?** Hver for seg er de $12\cdot\tfrac16\cdot\tfrac56=\tfrac53$, og summen er $\tfrac{10}3$. Det er for mye, fordi $X$ og $Y$ er avhengige: et kast som ble en sekser, kan ikke også være en ener. Kovariansen er $-12\cdot\tfrac16\cdot\tfrac16=-\tfrac13$, og $\tfrac{10}3+2\cdot(-\tfrac13)=\tfrac83$ ✓
#1.2.1
**Spør om tiden.** Du ser bare på stativet hvert hele klokkeslett. Tidspunktene kan nummereres $n=0,1,2,\dots$, så tiden er diskret. At klokken i seg selv går kontinuerlig, spiller ingen rolle.
**Spør om verdien.** Antall sykler er $0,1,2,\dots$, altså et tellbart tilstandsrom.
**Hva hvis du fulgte med hele tiden?** Da ville du hatt $X_t$ for alle $t\ge0$: kontinuerlig tid, men fortsatt tellbart tilstandsrom.
#1.3.1
**Betinge på hva?** Vet du om kunden er medlem, er alt kjent. La $Y$ være medlemskapet.
**Forventning.** Snittet av gruppesnittene: $\tfrac12\cdot300+\tfrac12\cdot100=200$.
**Variasjon innad i gruppene.** Variansene er $40^2=1600$ og $30^2=900$. Snittet er $\tfrac12(1600+900)=1250$.
**Variasjon mellom gruppene.** Gruppesnittene 300 og 100 ligger begge 100 fra totalsnittet 200. Variansen er $\tfrac12\cdot100^2+\tfrac12\cdot100^2=10\,000$.
**Legg sammen.** $1250+10\,000=11\,250$, altså et standardavvik på rundt 106 kr. Nesten hele variasjonen skyldes *hvilken type* kunde det er.
#1.3.2
**Momentene til $N$.** Geometrisk med $p=\tfrac14$: $\mathbb E[N]=4$ og $\operatorname{Var}(N)=\frac{3/4}{1/16}=12$.
**Forventning.** Gitt $N$ er $\mathbb E[S\mid N]=2N$. Snittet er $2\cdot4=8$.
**Varians fra leddene.** Gitt $N$ er variansen $3N$, i snitt $3\cdot4=12$.
**Varians fra antallet.** $\operatorname{Var}(2N)=4\operatorname{Var}(N)=4\cdot12=48$.
**Legg sammen.** $12+48=60$. Legg merke til at antallet bidrar fire ganger så mye som leddene.
#1.4.1
**Gi det ukjente et navn.** $x$ er forventet tid fra start.
**Del opp etter første valg.** Dør 1: du bruker 4 minutter og er ute. Dør 2: du bruker 6 minutter og står ved start igjen, med $x$ minutter igjen i snitt.
**Sett opp.** $x=\tfrac12\cdot4+\tfrac12(6+x)=2+3+\tfrac12x=5+\tfrac12x$.
**Løs.** Flytt over: $\tfrac12x=5$, så $x=10$ minutter.
**Kontroll.** Antall dørvalg er geometrisk med snitt 2, og ett valg tar i snitt $\tfrac{4+6}2=5$ minutter. $2\cdot5=10$ ✓
#1.4.2
**Hvorfor to navn?** Etter ett kron er du bedre stilt enn ved start. Det er to ulike situasjoner: $a$ fra start (eller etter mynt), $b$ når siste kast var kron.
**Ligning for $a$.** Ett kast koster 1. Kron fører til $b$, mynt tilbake til $a$: $a=1+\tfrac12b+\tfrac12a$. Flytt over og gang med 2: $a=2+b$.
**Ligning for $b$.** Kron nå, og du er ferdig. Mynt sender deg tilbake til start: $b=1+\tfrac12\cdot0+\tfrac12a$.
**Sett inn.** $a=2+1+\tfrac12a=3+\tfrac12a$, så $\tfrac12a=3$ og $a=6$.
**Rimelighet.** Sannsynligheten for to kron på to kast er $\tfrac14$. Kastet du i adskilte par, ville du trengt 4 par, altså 8 kast. Par som overlapper, gjør det litt raskere: 6.
#1.5.1
**Hva er gitt?** Batteriet har overlevd 800 timer. Vi vil ha $\mathbb P(T>800+250\mid T>800)$.
**Bruk hukommelsesløsheten.** De 800 timene teller ikke. Sannsynligheten er $\mathbb P(T>250)$.
**Rate.** Forventning 500 gir $\lambda=\tfrac1{500}$ per time.
**Regn ut.** $e^{-250/500}=e^{-0{,}5}\approx0{,}607$.
**Kontroll fra definisjonen.** $\frac{\mathbb P(T>1050)}{\mathbb P(T>800)}=\frac{e^{-2{,}1}}{e^{-1{,}6}}=e^{-0{,}5}$ ✓
#1.5.2
**Betinget sannsynlighet.** $\mathbb P(U>8\mid U>5)=\frac{\mathbb P(U>8)}{\mathbb P(U>5)}$, fordi $U>8$ medfører $U>5$.
**Tall.** $\mathbb P(U>8)=\tfrac2{10}$ og $\mathbb P(U>5)=\tfrac5{10}$. Forholdet er $0{,}4$.
**Hva hukommelsesløshet ville krevd.** Fra 5 til 8 er det 3 enheter til. En hukommelsesløs variabel måtte hatt $\mathbb P(U>3)=0{,}4$, men her er den $\tfrac7{10}=0{,}7$.
**Konklusjon.** $U$ husker. Den kan aldri bli mer enn 10, så jo lenger du har ventet, jo nærmere er slutten.
#1.6.1
**$\mathbb P(X=0)$.** Les av konstantleddet, $G(0)=0{,}2$.
**Forventning.** $G'(s)=0{,}5+0{,}6s$, så $G'(1)=1{,}1$. Direkte: $1\cdot0{,}5+2\cdot0{,}3=1{,}1$ ✓
**Andrederivert.** $G''(s)=0{,}6$. Dette er $\mathbb E[X(X-1)]$.
**Varians.** $G''(1)+G'(1)-G'(1)^2=0{,}6+1{,}1-1{,}21=0{,}49$.
**Kontroll.** $\mathbb E[X^2]=0{,}5+4\cdot0{,}3=1{,}7$, og $1{,}7-1{,}21=0{,}49$ ✓
#1.7.1
**Skriv opp totalvariansen.** $\operatorname{Var}(S)=\mathbb E[N]\operatorname{Var}(X)+(\mathbb E[X])^2\operatorname{Var}(N)$.
**Se på siste ledd.** Det er et kvadrat ganger en varians, og begge er minst 0. Det kan altså bare *øke* variansen.
**Når er det likhet?** Når $N$ er konstant eller $\mathbb E[X]=0$.
**Derfor er ulikheten alltid riktig.** De andre alternativene krever tilleggsantakelser eller glemmer et ledd.
#2.1.1
**Banen.** Den starter i 2, blir i 2 og går så til 1. Gang startsannsynligheten med én overgang per steg: $\lambda_2\,p_{22}\,p_{21}$.
**Tall.** $0{,}4\cdot0{,}8\cdot0{,}2=0{,}064$.
**$\mathbb P(X_1=1)$.** Du kan komme til 1 fra begge starter. Fra 1: $0{,}6\cdot0{,}5=0{,}3$. Fra 2: $0{,}4\cdot0{,}2=0{,}08$.
**Legg sammen.** $0{,}38$. Det er første komponent av $\lambda P$.
#2.1.2
**To krav.** Alle elementer må være minst 0, og hver *rad* må summere til 1.
**Sjekk den riktige.** Rad 1: $0+1=1$. Rad 2: $0{,}3+0{,}7=1$. Ingen negative tall. At det står en nuller, er helt i orden.
**Fellen.** En matrise der *kolonnene* summerer til 1, ser riktig ut ved et raskt blikk. Rad $i$ er fordelingen ut fra $i$, så det er radene som teller.
#2.2.1
**Stå i tilstand 1 (i form).** For å bli sliten må to ting skje: hun trener ($\tfrac23$), *og* hun blir sliten av det ($\tfrac12$).
**Gang.** $p_{12}=\tfrac23\cdot\tfrac12=\tfrac13$. Trener hun ikke, er hun sikkert i form, så det gir ikke noe bidrag.
**Stå i tilstand 2 (sliten).** Hun blir i form med $\tfrac34$, så hun er fortsatt sliten med $p_{22}=1-\tfrac34=\tfrac14$.
**Hele matrisen.** $P=\begin{pmatrix}\tfrac23&\tfrac13\\[1mm]\tfrac34&\tfrac14\end{pmatrix}$. Radsummene er 1 ✓
#2.2.2
**Oppdateringsregel.** Neste maksimum er det største av det du har og det nye kastet, $\max(X_n,K)$.
**Bli i 4.** Krever at kastet er 1, 2, 3 eller 4: $\tfrac46=\tfrac23$.
**Fra 4 til 6.** Krever akkurat en sekser: $\tfrac16$. Kastet 5 fører til 5, ikke 6.
**Kontroll.** Rad 4 er $\tfrac46+\tfrac16+\tfrac16=1$ ✓ og ingen overganger nedover, for et maksimum kan ikke synke.
#2.3.1
**Følg radvektoren.** Start i 0 betyr $(1,0,0)$.
**Etter ett steg.** Fra 0 går kjeden sikkert til 1: $(0,1,0)$.
**Etter to steg.** Rad 1 i matrisen: $(\tfrac14,\tfrac12,\tfrac14)$. Altså $p^{(2)}_{00}=\tfrac14$.
**Etter tre steg.** Til 2 kommer du bare fra 1, med sannsynlighet $\tfrac14$. Kjeden er i 1 med sannsynlighet $\tfrac12$: $p^{(3)}_{02}=\tfrac12\cdot\tfrac14=\tfrac18$.
#2.3.2
**Skriv det som en betinget sannsynlighet.** $\mathbb P(X_1=\text{sol}\mid X_0=\text{sol},X_2=\text{sol})$ er (banen sol, sol, sol) delt på (alle baner fra sol til sol).
**Teller.** $0{,}8\cdot0{,}8=0{,}64$.
**Nevner.** Via sol: $0{,}64$. Via regn: $0{,}2\cdot0{,}4=0{,}08$. Sum $0{,}72$.
**Del.** $\frac{0{,}64}{0{,}72}=\tfrac89\approx0{,}889$.
**Tolk.** Uten å vite om dag 2 var sjansen 0,8. At det var sol etterpå, gjør sol i mellom enda mer sannsynlig.
#2.4.1
**Den andre egenverdien.** Summen av egenverdiene er sporet, $0{,}7+0{,}9=1{,}6$. Den ene er 1, så $\lambda_2=0{,}6$.
**Betingelse fra $n=0$.** $p_{11}^{(0)}=1$ gir $a+b=1$.
**Betingelse fra $n=1$.** $p_{11}^{(1)}=0{,}7$ gir $a+0{,}6b=0{,}7$.
**Trekk fra.** $0{,}4b=0{,}3$, så $b=0{,}75$ og $a=0{,}25$.
**Kontroll og tolkning.** $n=2$: formelen gir $0{,}25+0{,}75\cdot0{,}36=0{,}52$, og direkte er $0{,}49+0{,}3\cdot0{,}1=0{,}52$ ✓. Grensen $0{,}25$ er langtidsandelen i tilstand 1.
#2.5.1
**Starttilstand.** Regn mandag og tirsdag betyr tilstand RR på tirsdag.
**Onsdag.** Fra RR: regn (tilstand RR) med 0,7, sol (tilstand RS) med 0,3.
**Torsdag fra RR.** Regn med 0,7. Bidrag: $0{,}7\cdot0{,}7=0{,}49$.
**Torsdag fra RS.** «Bare i går regnet det», så regn med 0,4. Bidrag: $0{,}3\cdot0{,}4=0{,}12$.
**Legg sammen.** $0{,}61$.
#2.5.2
**Testen.** Kan du skrive $X_{n+1}$ som en funksjon av $X_n$ og et helt nytt kast? For maksimum, sum og antall går det. For $Y_n+Y_{n-1}$ går det ikke, for du trenger $Y_n$ alene.
**Moteksempel.** Anta $X_n=7$ og $X_{n-1}=12$. Da var begge kastene i $X_{n-1}$ seksere, så $Y_{n-1}=6$ og $Y_n=1$. Neste verdi er $1+Y_{n+1}$, høyst 7.
**En annen fortid, samme nåtid.** Anta $X_n=7$ og $X_{n-1}=2$. Da er $Y_{n-1}=1$ og $Y_n=6$. Neste verdi er $6+Y_{n+1}$, minst 7.
**Konklusjon.** Samme nåtid gir helt ulik fremtid. Prosessen er ikke Markov.
#2.6.1
**Element $(2,1)$ i $P^2$** er rad 2 ganger kolonne 1.
**Via 1.** $p_{21}p_{11}=0{,}2\cdot0{,}5=0{,}10$.
**Via 2.** $p_{22}p_{21}=0{,}8\cdot0{,}2=0{,}16$.
**Legg sammen.** $0{,}26$. Den vanlige feilen er $0{,}2^2=0{,}04$, som er sannsynligheten for noe som ikke gir mening: å gå fra 2 til 1 to ganger uten å gå tilbake imellom.
#3.1.1
**Klasser.** Rundturen $1\to2\to3\to4\to1$ er innom alle. Da kan alle nå alle, og det er én klasse.
**Rundturer fra 1.** Den korteste er 4 steg. Pilen $3\to2$ lager en liten ring $2\to3\to2$ med 2 steg, som du kan legge til så mange ganger du vil.
**Mulige lengder.** $4,6,8,10,\dots$
**Periode.** Største felles faktor er 2. Kjeden er på $\{1,3\}$ og $\{2,4\}$ annenhver gang.
#3.1.2
**Hva endrer seg?** Den nye rundturen $1\to3\to4\to1$ har 3 steg.
**Kombiner.** Nå finnes rundturer på 3 og 4 steg. $\gcd(3,4)=1$.
**Konklusjon.** Perioden er 1. Kjeden er aperiodisk selv om ingen tilstand har sløyfe. Alle store nok lengder er mulige: $6=3+3$, $7=3+4$, $8=4+4$, og så videre.
#3.2.1
**Skriv ned det du vet.** $h_0=0$ (felle) og $h_3=1$ (mål).
**Ligning for 1.** $h_1=\tfrac14\cdot0+\tfrac34h_2=\tfrac34h_2$.
**Ligning for 2.** $h_2=\tfrac12h_1+\tfrac12\cdot1$.
**Sett inn.** $h_2=\tfrac12\cdot\tfrac34h_2+\tfrac12=\tfrac38h_2+\tfrac12$. Altså $\tfrac58h_2=\tfrac12$, og $h_2=\tfrac12\cdot\tfrac85=\tfrac45$.
**Finn $h_1$.** $\tfrac34\cdot\tfrac45=\tfrac35$.
**Rimelig?** Tallene stiger mot målet: $0,\ 0{,}6,\ 0{,}8,\ 1$ ✓
#3.2.2
**Randverdier.** $k_0=k_3=0$, for der er vi framme.
**Ligninger.** $k_1=1+\tfrac34k_2$ og $k_2=1+\tfrac12k_1$. Leddene mot 0 og 3 faller bort, men ettallet må være med.
**Sett inn.** $k_1=1+\tfrac34\left(1+\tfrac12k_1\right)=\tfrac74+\tfrac38k_1$.
**Løs.** $\tfrac58k_1=\tfrac74$, så $k_1=\tfrac74\cdot\tfrac85=\tfrac{14}5=2{,}8$ steg.
#3.3.1
**Bruk symmetri.** Bare avstanden til målet teller. Start har avstand 2, begge nabohjørnene har avstand 1.
**Fra avstand 2.** Begge veier fører til avstand 1: $k_2=1+k_1$.
**Fra avstand 1.** Halvparten av gangene når du målet, ellers er du tilbake i start: $k_1=1+\tfrac12\cdot0+\tfrac12k_2$.
**Løs.** $k_2=1+1+\tfrac12k_2=2+\tfrac12k_2$, så $k_2=4$.
**Kontroll.** Mauren gjør runder på to steg, og hver runde lykkes med sannsynlighet $\tfrac12$. I snitt 2 runder, altså 4 steg ✓
#3.3.2
**Omformuler.** La målet ha avstand 0 og starten avstand 3. La $h_d$ være sannsynligheten for å nå avstand 0 *før* avstand 3. Da er $h_0=1$ og $h_3=0$.
**Første steg** fra start fører alltid til avstand 2. Svaret er derfor $h_2$.
**Ligning for avstand 2.** En kant tilbake til start, to videre: $h_2=\tfrac13\cdot0+\tfrac23h_1$.
**Ligning for avstand 1.** En kant til målet, to bakover: $h_1=\tfrac13\cdot1+\tfrac23h_2$.
**Løs.** $h_1=\tfrac13+\tfrac49h_1$, så $\tfrac59h_1=\tfrac13$ og $h_1=\tfrac35$. Da er $h_2=\tfrac23\cdot\tfrac35=\tfrac25$.
#3.4.1
**Regn i spilleenheter.** Innsatsen er 10 kr, så 20 kr er $i=2$ og 50 kr er $N=5$.
**Kvotient.** $r=\frac qp=\frac{0{,}6}{0{,}4}=1{,}5$.
**Sett inn.** $\frac{1-r^2}{1-r^5}=\frac{1-2{,}25}{1-7{,}59375}=\frac{-1{,}25}{-6{,}59375}\approx0{,}190$.
**Sammenlign.** Et rettferdig spill ville gitt $\tfrac25=0{,}4$. Ulempen på ti prosentpoeng per runde halverer altså sjansen.
**Vanlig feil.** Å bruke $i=20$ og $N=50$. Det gjelder bare hvis innsatsen er 1 kr.
#3.4.2
**La taket forsvinne.** Med $N\to\infty$ og $p>q$ er $r=\frac{0{,}4}{0{,}6}=\tfrac23<1$, så $r^N\to0$.
**Sannsynligheten for å klare seg.** $\frac{1-r^i}{1-r^N}\to1-r^i$.
**Ruin er resten.** $r^i=\left(\tfrac23\right)^3=\tfrac8{27}\approx0{,}296$.
**Tolk.** For å gå tom fra 3 kr må du tape én krone netto tre ganger. Hver gang skjer det med sannsynlighet $\tfrac23$, uavhengig.
#3.5.1
**Sett opp.** $I-P_T=\begin{pmatrix}0{,}5&-0{,}25\\0&0{,}5\end{pmatrix}$.
**Determinant.** $0{,}5\cdot0{,}5-0=0{,}25$.
**Inverter.** $S=\frac1{0{,}25}\begin{pmatrix}0{,}5&0{,}25\\0&0{,}5\end{pmatrix}=\begin{pmatrix}2&1\\0&2\end{pmatrix}$.
**Les av rad 1.** 2 besøk i tilstand 1 (medregnet start) og 1 besøk i tilstand 2.
**Tid.** Radsummen, $2+1=3$ steg.
**Kontroll.** Fra 1 blir du med 0,5, så antall besøk der er geometrisk med snitt 2 ✓. Når du forlater 1, går du til 2 med sannsynlighet $\frac{0{,}25}{0{,}5}=\tfrac12$ og er der i snitt 2 ganger: $\tfrac12\cdot2=1$ ✓
#3.6.1
**Hva er $H^A$ når kjeden aldri når $A$?** Per definisjon $\infty$.
**Hvor ofte skjer det?** I 10 % av tilfellene.
**Ta forventningen.** $\mathbb E[H^A]\ge0{,}1\cdot\infty=\infty$. Hvor raskt $A$ nås i de andre 90 %, spiller ingen rolle.
**Huskeregel.** Sjekk $h=1$ før du setter opp ligningene for $k$. Er $h<1$, er svaret uendelig.
#4.1.1
**Testen.** Vet du *idet det skjer* at det er tidspunktet?
**Første besøk:** ja, du ser det. **En fast tid:** ja, du ser på klokken. **Tredje besøk:** ja, du har telt.
**Siste besøk:** nei. Når kjeden er i 5, vet du ikke om den kommer tilbake. Det avhenger av fremtiden.
#4.2.1
**Antall besøk er geometrisk.** Etter hvert besøk kommer kjeden tilbake med sannsynlighet 0,8, uavhengig av fortiden.
**Forventning.** $\frac1{1-0{,}8}=5$ besøk, medregnet starten.
**Nøyaktig ett besøk** betyr at kjeden aldri kommer tilbake: $1-0{,}8=0{,}2$.
#4.2.2
**Summer returnsannsynlighetene.** $\sum_{n\ge0}\left(\tfrac13\right)^n=\frac1{1-1/3}=\tfrac32$. Leddet $n=0$ skal være med og er 1.
**Rekurrent eller transient?** Summen er endelig, så tilstanden er transient.
**Finn $f_i$.** Summen er forventet antall besøk, $\frac1{1-f_i}=\tfrac32$. Altså $1-f_i=\tfrac23$ og $f_i=\tfrac13$.
#4.3.1
**Hale.** Fra alder 0 er du fortsatt borte fra 0 etter $n$ steg bare hvis maskinen har overlevd alle: $\mathbb P_0(T_0>n)=\left(\tfrac34\right)^n$.
**Halesum.** $m_0=\sum_{n\ge0}\left(\tfrac34\right)^n=\frac1{1-3/4}=4$.
**Konklusjon.** Endelig forventning gir positivt rekurrent.
**Kontroll.** Tiden til bytte er geometrisk med $p=\tfrac14$, og snittet er 4 ✓
#4.3.2
**Utelukk positivt rekurrent.** Da ville andelen tid i $i$ vært $\frac1{m_i}>0$. Går $p_{ii}^{(n)}$ mot 0, går også tidsgjennomsnittet mot 0. Det er en motsigelse.
**Er nullrekurrent mulig?** Ja. Den symmetriske gangen på $\mathbb Z$ har $p_{00}^{(n)}\to0$ og er rekurrent.
**Er transient mulig?** Ja. Gangen med drift er et eksempel.
**Hva avgjør?** Hvor *fort* $p_{ii}^{(n)}$ går mot 0, altså om summen er endelig.
#4.4.1
**Første steg.** Med 0,7 går du til 1, med 0,3 til $-1$.
**Fra 1** må du nå 0 mot driften: sannsynlighet $\frac qp=\frac{0{,}3}{0{,}7}$.
**Fra $-1$** hjelper driften deg, og du når 0 med sikkerhet.
**Legg sammen.** $f=0{,}7\cdot\frac{0{,}3}{0{,}7}+0{,}3\cdot1=0{,}6$. Det er $2\min(p,q)$.
**Besøk.** $\frac1{1-0{,}6}=2{,}5$. Endelig, så gangen er transient.
#4.4.2
**Krav.** Tilbake i 0 etter 4 steg betyr 2 opp og 2 ned.
**Antall baner.** Velg hvilke 2 av 4 steg som går opp: $\binom42=6$.
**Sannsynlighet per bane.** $\left(\tfrac12\right)^4=\tfrac1{16}$.
**Gang.** $\tfrac6{16}=\tfrac38=0{,}375$.
#4.5.1
**Rekurrent** betyr at retur er sikker. Det gjelder når $p=\tfrac12$.
**Null** betyr at forventet returtid er uendelig. Det finnes ingen invariant fordeling, for den måtte vært lik på alle heltall og kan ikke summere til 1.
**Begge deler er sanne samtidig.** Du kommer alltid hjem, men enkelte turer er så lange at snittet blir uendelig.
#5.1.1
**Kolonne 1.** $\pi_1=0{,}6\pi_1+0{,}2\pi_2$. Flytt over: $0{,}4\pi_1=0{,}2\pi_2$, så $\pi_2=2\pi_1$.
**Kolonne 3.** $\pi_3=0{,}3\pi_2+0{,}4\pi_3$. Flytt over: $0{,}6\pi_3=0{,}3\pi_2$, så $\pi_3=\tfrac12\pi_2=\pi_1$.
**Normer.** $\pi_1+2\pi_1+\pi_1=4\pi_1=1$. Altså $\pi=(\tfrac14,\tfrac12,\tfrac14)$.
**Kontroll i kolonne 2.** $0{,}4\cdot\tfrac14+0{,}5\cdot\tfrac12+0{,}6\cdot\tfrac14=0{,}1+0{,}25+0{,}15=0{,}5$ ✓
**Hvorfor hoppet vi over kolonne 2?** Den har tre ledd. De to andre har bare to.
#5.1.2
**Kolonne 2.** Bare 1 fører til 2: $\pi_2=\tfrac13\pi_1$.
**Kolonne 3.** Bare 1 fører til 3: $\pi_3=\tfrac23\pi_1$.
**Normer.** $\pi_1\left(1+\tfrac13+\tfrac23\right)=2\pi_1=1$, så $\pi_1=\tfrac12$ og $\pi_3=\tfrac13$.
**Rimelig?** Kjeden er i 1 annethvert steg, så andelen må være en halv ✓. Perioden er 2, men det hindrer ikke at $\pi$ finnes.
#5.2.1
**Se på kolonnene.** Til hver tilstand kommer det én pil med 0,7 og én med 0,3. Kolonnesummen er 1.
**Dobbeltstokastisk** på 4 tilstander gir uniform fordeling: $\pi_1=\tfrac14$.
**Returtid.** $m_1=\frac1{\pi_1}=4$.
**Merk.** Svaret avhenger ikke av 0,7. Uansett hvor skjev gangen er, brukes like mye tid i hver tilstand.
#5.2.2
**Finn kolonnene med få piler inn.** Til 1 kommer du bare fra 0: $\pi_1=\tfrac12\pi_0$. Til 2 bare fra 1: $\pi_2=\tfrac12\pi_1=\tfrac14\pi_0$.
**Normer.** $\pi_0\left(1+\tfrac12+\tfrac14\right)=\tfrac74\pi_0=1$.
**Svar.** $\pi_0=\tfrac47\approx0{,}571$.
**Kontroll i kolonne 0.** $\tfrac12\pi_0+\tfrac12\pi_1+\pi_2=\left(\tfrac12+\tfrac14+\tfrac14\right)\pi_0=\pi_0$ ✓
#5.3.1
**Besøk per runde.** Mellom to besøk i 1 er forventet antall besøk i 2 lik $\gamma_2^1=\frac{\pi_2}{\pi_1}=\frac{0{,}6}{0{,}1}=6$.
**Rundens lengde.** $m_1=\frac1{\pi_1}=10$ steg.
**Kontroll.** Runden består av 1 besøk i 1, 6 i 2 og $\frac{0{,}3}{0{,}1}=3$ i 3. Summen er 10 ✓
#5.4.1
**Start i 4 (halvparten).** Tilstanden er absorberende, så kjeden er der for alltid. Bidrag til 4: $\tfrac12$.
**Start i 3 (halvparten).** Den havner i $\{1,2\}$ med $\tfrac23$ og i 4 med $\tfrac13$. Bidrag til 4: $\tfrac12\cdot\tfrac13=\tfrac16$.
**Samlet i 4.** $\tfrac12+\tfrac16=\tfrac23$.
**Samlet i $\{1,2\}$.** $\tfrac12\cdot\tfrac23=\tfrac13$. Der er andelen i 1 lik $\tfrac25$, så $\tfrac13\cdot\tfrac25=\tfrac2{15}\approx0{,}133$.
#5.5.1
**Hva betyr $P\mathbf 1=\mathbf 1$?** Linje $i$ sier $\sum_jp_{ij}\cdot1=1$. Det er bare at radene summerer til 1.
**Det gjelder for alle stokastiske matriser** og sier ingenting om akkurat din kjede.
**Riktig ligning.** $\pi P=\pi$: gang radvektoren fra venstre, altså bruk *kolonnene* i $P$.
**Varselsignal.** Får du $(1,1,1)$ eller $(\tfrac13,\tfrac13,\tfrac13)$ uten at kolonnene summerer til 1, har du ganget på feil side.
#6.1.1
**Ta bort irredusibel.** Med to absorberende tilstander avhenger grensen av hvor du starter.
**Ta bort aperiodisk.** $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ gir $1,0,1,0,\dots$ og ingen grense.
**Ta bort positiv rekurrens.** Den symmetriske gangen (gjort aperiodisk med sløyfer) har $p_{ij}^{(n)}\to0$ overalt, og det er ingen fordeling.
**Konklusjon.** Hver av de tre er nødvendig.
#6.1.2
**Likevekt.** Balanse mellom tilstandene: $0{,}1\pi_1=0{,}4\pi_2$, så $\pi_2=\frac{0{,}1}{0{,}1+0{,}4}=0{,}2$.
**Er konvergensen sikret?** Begge har sløyfe og de kommuniserer. Grensen er 0,2.
**Fart.** Den andre egenverdien er $0{,}9+0{,}6-1=0{,}5$, så avviket halveres i hvert steg.
**Startavvik.** Ved $n=0$ er $p_{12}^{(0)}=0$, og avstanden er 0,2.
**Etter tre steg.** $0{,}2\cdot0{,}5^3=0{,}025$.
#6.2.1
**Hvor kan kjeden være?** Med periode 2 er den i 1 bare i partallssteg når den startet der.
**Snittet over tid** er $\pi_1=0{,}3$. I oddetallssteg er sannsynligheten 0.
**Finn grensen $x$ i partallssteg.** $\frac{x+0}2=0{,}3$, så $x=0{,}6$. Generelt er den $d\,\pi_1$.
#6.2.2
**Irredusibel.** Alle når alle direkte.
**Aperiodisk uten sløyfer.** $1\to2\to1$ har 2 steg og $1\to2\to3\to1$ har 3. $\gcd(2,3)=1$.
**Endelig,** altså positivt rekurrent.
**Konklusjon.** Kjeden konvergerer, og kolonnesummene er 1, så grensen er $\tfrac13$ overalt.
**Merk.** Sløyfer er *tilstrekkelig* for aperiodisitet, ikke nødvendig.
#6.3.1
**Etappe 1.** Sannsynligheten for å havne i $C$ er 0,3.
**Etappe 2.** Inne i $C$ går fordelingen mot $\pi^C$, og andelen i 5 er 0,4.
**Gang.** $0{,}3\cdot0{,}4=0{,}12$.
#6.4.1
**Likevekt.** $0{,}1\pi_1=0{,}5\pi_2$, så $\pi_1=\frac{0{,}5}{0{,}6}=\tfrac56$ og $\pi_2=\tfrac16$.
**Drift og stans.** $\tfrac56\cdot1000-\tfrac16\cdot400\approx833{,}3-66{,}7=766{,}7$ kr per dag.
**Hvor ofte skjer overgangen?** I andelen $\pi_1p_{12}=\tfrac56\cdot0{,}1=\tfrac1{12}$ av dagene, altså hver tolvte dag.
**Overgangskostnad.** $\tfrac1{12}\cdot600=50$ kr per dag.
**Samlet.** $766{,}7-50=716{,}7$ kr per dag i det lange løp.
#6.5.1
**$\pi$ finnes.** Kjeden er endelig og irredusibel, og symmetri gir $(\tfrac13,\tfrac13,\tfrac13)$.
**Tidsgjennomsnitt.** Ergodeteoremet krever ikke aperiodisitet. Kjeden er i 1 hvert tredje steg.
**Punktsannsynlighet.** $p_{11}^{(n)}$ er $1,0,0,1,0,0,\dots$ og har ingen grense, fordi perioden er 3.
#7.1.1
**Kanten 1–2.** $\pi_1\cdot0{,}5=\pi_2\cdot0{,}25$, så $\pi_2=2\pi_1$.
**Kanten 2–3.** $\pi_2\cdot0{,}25=\pi_3\cdot0{,}5$, så $\pi_3=\tfrac12\pi_2=\pi_1$.
**Normer.** $4\pi_1=1$, så $\pi_2=\tfrac12$.
**Ubrukte veier?** Mellom 1 og 3 er det ingen pil, så $0=0$ ✓. Detaljert balanse holder.
**Reversert kjede.** Da er $\hat P=P$, og $\hat p_{21}=p_{21}=0{,}25$. Med formelen: $\frac{\pi_1p_{12}}{\pi_2}=\frac{0{,}25\cdot0{,}5}{0{,}5}=0{,}25$ ✓
#7.1.2
**Medurs.** $p_{12}p_{23}p_{31}=\tfrac12\cdot\tfrac34\cdot\tfrac13=\tfrac3{24}=\tfrac18$.
**Moturs.** $p_{13}p_{32}p_{21}=\tfrac12\cdot\tfrac23\cdot\tfrac14=\tfrac2{24}=\tfrac1{12}$.
**Sammenlign.** De er ulike, så kjeden er ikke reversibel etter Kolmogorovs kriterium. Den går oftere medurs enn moturs.
**Finnes $\pi$ likevel?** Ja. Kjeden er endelig og irredusibel, men du må løse $\pi P=\pi$.
#7.2.1
**Nodevekter.** $w_1=4$, $w_2=4+1=5$, $w_3=1+5=6$, $w_4=5$.
**Total.** $W=4+5+6+5=20$. Kontroll: to ganger summen av kantvektene, $2\cdot10$ ✓
**Likevekt.** $\pi_2=\tfrac5{20}=\tfrac14$ og $\pi_1=\tfrac4{20}=\tfrac15$.
**Returtid.** $m_1=\frac1{\pi_1}=5$.
#7.2.2
**Tell nabofelt.** Et hjørne har 3, en kant har 5 og midten har 8.
**Gradsum.** $4\cdot3+4\cdot5+1\cdot8=40$.
**Likevekt.** Trekkene kan gås begge veier og velges uniformt, så $\pi_{\text{midt}}=\tfrac8{40}=\tfrac15$.
**Returtid.** 5 trekk.
#7.3.1
**Naboene til 3** er 2 og 4, begge med vekt 2. Tilstand 3 har vekt 4.
**Aksept.** $\min\left(1,\tfrac24\right)=\tfrac12$ for begge.
**Gang med forslaget.** $p_{32}=\tfrac12\cdot\tfrac12=\tfrac14$ og $p_{34}=\tfrac14$.
**Bli stående.** Alt som avvises: $p_{33}=1-\tfrac14-\tfrac14=\tfrac12$.
**Kontroll.** Fra 2 til 3 er aksepten 1, så $p_{23}=\tfrac12$. $\pi_3p_{32}\propto4\cdot\tfrac14=1$ og $\pi_2p_{23}\propto2\cdot\tfrac12=1$ ✓
#7.3.2
**Strøm uten brems.** Fra 1 til 2: $\pi_1q_{12}=\tfrac13$. Fra 2 til 1: $\pi_2q_{21}=\tfrac23\cdot\tfrac14=\tfrac16$.
**Den største bremses.** $\alpha_{12}=\frac{1/6}{1/3}=\tfrac12$.
**Den minste slipper fram.** $\alpha_{21}=\min(1,2)=1$.
**Kontroll.** $\tfrac13\cdot\tfrac12=\tfrac16$ og $\tfrac23\cdot\tfrac14\cdot1=\tfrac16$ ✓
#7.4.1
**Hva detaljert balanse gir.** Finnes en løsning, er den invariant. Teoremet sier ikke noe om det motsatte.
**Endelig og irredusibel** betyr at $\pi$ alltid finnes, og den er entydig.
**Altså:** kjeden er ikke reversibel, og du må løse $\pi P=\pi$.
#8.1.1
**Forventning.** $\mu=0\cdot0{,}2+1\cdot0{,}3+2\cdot0{,}3+3\cdot0{,}2=0{,}3+0{,}6+0{,}6=1{,}5$.
**Andremoment.** $1\cdot0{,}3+4\cdot0{,}3+9\cdot0{,}2=0{,}3+1{,}2+1{,}8=3{,}3$.
**Varians.** $\sigma^2=3{,}3-1{,}5^2=3{,}3-2{,}25=1{,}05$.
**Tredje generasjon.** Hver generasjon ganger med 1,5: $1{,}5^3=3{,}375$.
#8.1.2
**Bruk total varians.** $X_2$ er en sum med $X_1$ ledd.
**Fra leddene.** $\sigma^2\,\mathbb E[X_1]=1{,}05\cdot1{,}5=1{,}575$.
**Fra antallet.** $\mu^2\operatorname{Var}(X_1)=2{,}25\cdot1{,}05=2{,}3625$.
**Legg sammen.** $3{,}9375$. Formelen $\sigma^2\mu(1+\mu)=1{,}05\cdot1{,}5\cdot2{,}5$ gir det samme ✓
#8.2.1
**Sett $G$ inn i seg selv.** $G_2(s)=\tfrac13+\tfrac23\left(\tfrac13+\tfrac23s^2\right)^2$.
**Utvid kvadratet.** $\tfrac19+\tfrac49s^2+\tfrac49s^4$.
**Konstantledd.** $\tfrac13+\tfrac23\cdot\tfrac19=\tfrac9{27}+\tfrac2{27}=\tfrac{11}{27}\approx0{,}407$.
**Foran $s^4$.** $\tfrac23\cdot\tfrac49=\tfrac8{27}\approx0{,}296$. Direkte: stamfaren får to ($\tfrac23$), og begge får to ($\tfrac49$) ✓
**Kontroll.** Leddet foran $s^2$ er $\tfrac23\cdot\tfrac49=\tfrac8{27}$, og $11+8+8=27$ ✓
#8.3.1
**Terskel først.** $\mu=0{,}2+2\cdot0{,}5=1{,}2>1$. Slekten kan overleve.
**Ligningen $G(s)=s$.** $0{,}3+0{,}2s+0{,}5s^2=s$, altså $0{,}5s^2-0{,}8s+0{,}3=0$.
**Faktoriser.** $s=1$ er en rot. Produktet av røttene er $\frac{0{,}3}{0{,}5}=0{,}6$, så den andre er 0,6.
**Velg den minste.** $q=0{,}6$.
**To stamfedre.** Begge slektene må dø ut, uavhengig: $0{,}6^2=0{,}36$.
#8.3.2
**Omformuler.** «Dør ut nøyaktig i generasjon 2» er «utdødd ved generasjon 2, men ikke ved generasjon 1»: $q_2-q_1$.
**$q_1$.** $G(0)=0{,}3$.
**$q_2$.** $G(0{,}3)=0{,}3+0{,}2\cdot0{,}3+0{,}5\cdot0{,}09=0{,}3+0{,}06+0{,}045=0{,}405$.
**Trekk fra.** $0{,}405-0{,}3=0{,}105$.
#8.4.1
**Terskelen.** $q=1$ når $\mu\le1$ og $p_1<1$. Grensen er medregnet.
**Forventningen er likevel 1** i alle generasjoner. Det er ingen motsigelse: nesten alle slekter er borte, og de få som er igjen, er store.
**Hvorfor kravet $p_1<1$?** Får alle nøyaktig ett barn, er $\mu=1$ og slekten lever for alltid.
#9.1.1
**Fra 0: fyll opp først.** Beholdningen er 2 når etterspørselen kommer.
**$p_{00}$.** Tomt etterpå krever $D\ge2$: $\tfrac14$.
**$p_{02}$.** Fullt etterpå krever $D=0$: $\tfrac14$.
**Fra 1: ikke påfyll,** siden $1>m=0$. Beholdningen er 1.
**$p_{10}$.** Tomt krever $D\ge1$: $\tfrac12+\tfrac14=\tfrac34$. Her må begge utfallene $D=1$ og $D=2$ telles.
#9.1.2
**Matrisen.** Rad 0 og rad 2 er like, $(\tfrac14,\tfrac12,\tfrac14)$. Rad 1 er $(\tfrac34,\tfrac14,0)$.
**Kolonne 2.** $\pi_2=\tfrac14(\pi_0+\pi_2)$ gir $\tfrac34\pi_2=\tfrac14\pi_0$, så $\pi_0=3\pi_2$.
**Kolonne 1.** $\pi_1=\tfrac12(\pi_0+\pi_2)+\tfrac14\pi_1$. Med $\pi_0+\pi_2=4\pi_2$: $\tfrac34\pi_1=2\pi_2$, så $\pi_1=\tfrac83\pi_2$.
**Normer.** $\left(3+\tfrac83+1\right)\pi_2=\tfrac{20}3\pi_2=1$, så $\pi_2=\tfrac3{20}$.
**Svar.** $\pi_0=\tfrac9{20}=0{,}45$ og $\pi_1=\tfrac8{20}=0{,}4$.
**Kontroll i kolonne 0.** $\tfrac14\cdot\tfrac{12}{20}+\tfrac34\cdot\tfrac8{20}=\tfrac3{20}+\tfrac6{20}=\tfrac9{20}$ ✓
#9.2.1
**Hent tallene.** For $m=2$ er $g(2)=\tfrac45$ og $f(2)=\tfrac15$.
**Påfyll.** $a\,g=2\cdot\tfrac45=1{,}6$ per periode.
**Tapt salg.** $b\,f=5\cdot\tfrac15=1$ per periode.
**Sum.** $2{,}6$ per periode.
#9.2.2
**Kostnad for $m=0$.** $3\cdot0{,}4+0{,}5b=1{,}2+0{,}5b$.
**Kostnad for $m=1$.** $3\cdot0{,}6+0{,}2b=1{,}8+0{,}2b$.
**Krev at $m=1$ er billigst.** $1{,}8+0{,}2b<1{,}2+0{,}5b$.
**Løs.** $0{,}6<0{,}3b$, altså $b>2$.
**Tolk.** Høyere terskel koster 0,6 mer i påfyll og sparer 0,3 enheter tapt salg. Hver enhet må være verdt mer enn 2.
#9.3.1
**Regel A.** En runde er 2 perioder god, 2 slitt og 1 ødelagt. Andelen slitt er $\tfrac25$.
**Tillegg for A.** $1\cdot\tfrac25=0{,}4$. Ny kostnad: $2+0{,}4=2{,}4$.
**Regel B.** En runde er 2 perioder god og 1 slitt (under reparasjon). Andelen slitt er $\tfrac13$.
**Tillegg for B.** $\tfrac13$. Ny kostnad: $\tfrac43+\tfrac13=\tfrac53\approx1{,}67$.
**Merk.** Regelen endrer selve andelen slitt, så tillegget blir ulikt.
#9.4.1
**Tapt salg krever tomt lager.** Taper du salg, har du solgt alt. Altså er perioder med tap en *delmengde* av periodene som ender tomme.
**Er de like?** Ikke nødvendigvis. Er etterspørselen nøyaktig lik beholdningen, ender du tom uten å tape noe.
**Konklusjon.** Andelen er høyst 30 %.
#10.1.1
**Du kommer til når den *første* blir ferdig.** Minimum av Exp(3) og Exp(5) er Exp(8).
**Forventet tid.** $\tfrac18$ time $=7{,}5$ minutter.
**Hvem blir først ferdig?** Nummer 2 har 5 av de 8 i samlet rate: $\tfrac58=0{,}625$.
**Hvorfor teller det ikke hvor lenge de har holdt på?** Hukommelsesløsheten. Begge kan behandles som nystartede.
#10.1.2
**Bruk $\max=T_1+T_2-\min$.**
**Forventninger.** $\tfrac13+\tfrac15-\tfrac18$.
**Fellesnevner 120.** $\tfrac{40+24-15}{120}=\tfrac{49}{120}\approx0{,}408$ time, altså rundt 24,5 minutter.
**Kontroll etappevis.** Først $\tfrac18$. Så er nummer 1 igjen med sannsynlighet $\tfrac58$ (snitt $\tfrac13$) eller nummer 2 med $\tfrac38$ (snitt $\tfrac15$): $\tfrac18+\tfrac5{24}+\tfrac3{40}=\tfrac{15+25+9}{120}=\tfrac{49}{120}$ ✓
#10.2.1
**Oversett fra tid til antall.** Tredje ankomst etter mer enn én time betyr høyst 2 ankomster den første timen.
**Fordeling.** $N_1\sim\text{Poisson}(4)$.
**Summer.** $e^{-4}\left(1+4+\tfrac{16}2\right)=13e^{-4}$.
**Regn ut.** $13\cdot0{,}0183\approx0{,}238$.
#10.2.2
**Overlapp.** $N_3$ teller hendelser i $(0,3]$ og $N_5$ i $(0,5]$. De tre første timene er med i begge.
**Regn ut kovariansen.** $\operatorname{Cov}(N_3,N_5)=\operatorname{Var}(N_3)+\operatorname{Cov}(N_3,N_5-N_3)=3\lambda+0$.
**Konklusjon.** Ikke null, altså avhengige. Det som *er* uavhengig, er $N_3$ og $N_5-N_3$.
#10.3.1
**Bruk inkrementet.** Var det 2 etter én time og 5 etter to, kom det 3 i den andre timen.
**Uavhengig av fortiden.** $N_2-N_1\sim\text{Poisson}(3)$ uansett hva $N_1$ er.
**Regn ut.** $e^{-3}\frac{3^3}{3!}=4{,}5e^{-3}\approx0{,}224$.
**Kovarians.** $\operatorname{Cov}(N_1,N_2)=\operatorname{Var}(N_1)=3$, for bare den første timen er felles.
#10.3.2
**Klipp tidslinjen** ved 1 og 2. La $A,B,C$ være antallet i hver av de tre timene, uavhengige Poisson(1).
**Oversett kravene.** $A+B=2$, $B+C=2$ og $B=0$. Altså $A=2$, $B=0$, $C=2$.
**Gang.** $\frac{e^{-1}}2\cdot e^{-1}\cdot\frac{e^{-1}}2=\tfrac14e^{-3}$.
**Regn ut.** $\approx0{,}0124$.
#10.4.1
**Uttynning.** Viktige kommer med rate $0{,}25\cdot12=3$ per time.
**Samme tidsenhet.** 40 minutter er $\tfrac23$ time, så forventet antall er $3\cdot\tfrac23=2$.
**Bruk komplementet.** Minst to er alt unntatt 0 og 1: $1-e^{-2}(1+2)$.
**Regn ut.** $1-3e^{-2}\approx0{,}594$.
#10.4.2
**Glem tiden.** Bare rekkefølgen av farger teller.
**Slå sammen.** Samlet rate er 5, og hver bil er rød med sannsynlighet $\tfrac25$, uavhengig.
**Hva kreves?** At de to første bilene begge er røde.
**Gang.** $\left(\tfrac25\right)^2=\tfrac4{25}=0{,}16$.
#10.5.1
**Gitt antallet** er de 6 tidspunktene uavhengige og uniforme på $[0,12]$.
**Ingen i $[0,2]$.** Hver er utenfor med sannsynlighet $\tfrac{10}{12}$: $\left(\tfrac56\right)^6\approx0{,}335$.
**Den siste.** Seks punkter deler intervallet i 7 biter som i snitt er like lange, $\tfrac{12}7$ hver.
**Tell biter.** Den siste er etter 6 biter: $6\cdot\tfrac{12}7=\tfrac{72}7\approx10{,}3$.
#10.6.1
**Middelverdifunksjon.** $m(t)=\int_0^t2u\,du=t^2$.
**Ingen før tid 1.** Antallet er Poisson$(m(1))=$ Poisson(1), så sannsynligheten er $e^{-1}\approx0{,}368$.
**Antall i $(1,2]$.** $m(2)-m(1)=4-1=3$.
**Rimelig?** Raten øker, så den andre timen har tre ganger så mange som den første ✓
#10.6.2
**Forventet gruppestørrelse.** $1\cdot0{,}2+2\cdot0{,}5+4\cdot0{,}3=2{,}4$.
**Andremoment.** $1\cdot0{,}2+4\cdot0{,}5+16\cdot0{,}3=0{,}2+2+4{,}8=7$.
**Forventet antall grupper.** $5\cdot2=10$.
**Forventning.** $10\cdot2{,}4=24$ gjester.
**Varians.** $10\cdot7=70$. Bruk andremomentet, ikke $\operatorname{Var}(Y)=1{,}24$, for antall grupper varierer også.
#10.7.1
**Skill snitt og rate.** Snitt 5 minutter mellom kundene betyr rate $\tfrac15$ kunde per minutt.
**Gang med tiden.** $\tfrac15\cdot30=6$ kunder.
**Rimelighet.** Én kunde hvert femte minutt i en halvtime er seks. Svaret 150 bruker snittiden som om den var en rate.
#11.1.1
**Gjør om til rater per time.** Snitt 10 min er $\tfrac{60}{10}=6$, 5 min er 12, 20 min er 3 og 15 min er 4.
**$q_{01}=6$.**
**Rate ut av 1.** To klokker går: videre til tur (12) og avbestilling (3). $q_1=15$.
**Avbestilling.** Klokken med rate 3 må ringe først: $\tfrac3{15}=0{,}2$.
#11.1.2
**Tre krav.** Tallene utenfor diagonalen er minst 0, diagonalen er høyst 0, og hver rad summerer til 0.
**Sjekk.** Rad 1: $-7+7=0$ ✓. Rad 2: $0+0=0$ ✓.
**En rad med bare nuller er lov.** Den betyr rate 0 ut, altså en absorberende tilstand.
**At raten er 7** er heller ikke noe problem. Rater er ikke sannsynligheter.
#11.2.1
**Tilstand 1.** Én maskin er i stykker, to er i drift. Feilratene legges sammen: $q_{12}=2\cdot0{,}5=1$.
**Tilstand 3.** Alle er i stykker, men det er bare to reparatører: $q_{32}=2\cdot2=4$, ikke 6.
**Ut av tilstand 1.** Opp med 1, ned med 2 (bare én maskin å reparere): $q_1=3$.
**Opphold.** $\frac1{q_1}=\tfrac13$.
#11.3.1
**Foroverligning.** $p_{00}'=-1\cdot p_{00}+3p_{01}$. Bruk $p_{01}=1-p_{00}$: $p_{00}'=3-4p_{00}$.
**Likevekt.** $3-4p=0$ gir $p=\tfrac34$. Det er grensen.
**Løsning.** Avviket starter på $1-\tfrac34=\tfrac14$ og avtar med rate 4: $p_{00}(t)=\tfrac34+\tfrac14e^{-4t}$.
**Sett inn $t=0{,}5$.** $0{,}75+0{,}25e^{-2}\approx0{,}75+0{,}034=0{,}784$.
#11.3.2
**Bruk formelen.** $p_{11}(t)=\tfrac38+\tfrac14e^{-2t}+\tfrac38e^{-4t}$.
**Sett inn $t=1$.** $e^{-2}\approx0{,}1353$ og $e^{-4}\approx0{,}0183$.
**Regn ut.** $0{,}375+0{,}0338+0{,}0069\approx0{,}416$.
**Tolk.** Grensen er 0,375, så kjeden er allerede nær likevekt etter én tidsenhet.
#11.4.1
**Snitt mellom 0 og 1.** $2\pi_0=1\cdot\pi_1$, så $\pi_0=\tfrac12\pi_1$.
**Snitt mellom 1 og 2.** $3\pi_1=6\pi_2$, så $\pi_2=\tfrac12\pi_1$.
**Normer.** $\left(\tfrac12+1+\tfrac12\right)\pi_1=1$, så $\pi_1=\tfrac12$ og $\pi_0=\tfrac14$.
**Returtid til 0.** $m_0=\frac1{q_0\pi_0}=\frac1{2\cdot1/4}=2$.
**Vanlig feil.** $\frac1{\pi_0}=4$ er formelen for diskret tid. Her må du ta med $q_0$.
#11.4.2
**Hoppkjeden teller besøk.** Like mange besøk i hver tilstand.
**Lengden på et besøk.** I 0 er den $\tfrac12$, i 1 er den $\tfrac16$.
**Tid = besøk ganger lengde.** Forholdet er $\tfrac12:\tfrac16=3:1$.
**Andel.** $\frac3{3+1}=\tfrac34$.
#11.5.1
**Navn.** $k_0$ er forventet tid med begge i drift, $k_1$ med én nede. Mål: begge nede, $k_2=0$.
**Fra 0.** To klokker à 1, altså rate 2. Neste er alltid tilstand 1: $k_0=\tfrac12+k_1$.
**Fra 1.** Feil (rate 1) eller reparasjon (rate 8), samlet 9: $k_1=\tfrac19+\tfrac89k_0$.
**Sett inn.** $k_0=\tfrac12+\tfrac19+\tfrac89k_0$, så $\tfrac19k_0=\tfrac{11}{18}$.
**Løs.** $k_0=\tfrac{11}2=5{,}5$ år. Uten reparasjon ville det vært $\tfrac12+1=1{,}5$ år.
#11.6.1
**Opphold i tilstand $n$.** Forventet $\frac1{q_n}=\frac1{n^2}$.
**Total tid.** Legg sammen alle: $1+\tfrac14+\tfrac19+\dots=\frac{\pi^2}6\approx1{,}645$.
**Tolk.** Prosessen gjør uendelig mange hopp på en tid med endelig forventning. Tiden er da endelig med sannsynlighet 1, altså eksplosjon.
#11.7.1
**Hva periode krever.** At hoppene skjer i takt, slik at kjeden er i 0 bare på bestemte tidspunkter.
**Her er ventetidene tilfeldige.** Sannsynligheten for ikke å ha hoppet ennå er $e^{-q_0t}>0$ for alle $t$, så $p_{00}(t)>0$ alltid.
**Konklusjon.** Kjeden konvergerer mot $\pi$. Periode finnes bare i hoppkjeden.
#12.1.1
**Snitt mellom 0 og 1.** $4\pi_0=2\pi_1$, så $\pi_1=2\pi_0$.
**Snitt mellom 1 og 2.** $2\pi_1=4\pi_2$, så $\pi_2=\tfrac12\pi_1=\pi_0$.
**Normer.** $\pi_0(1+2+1)=1$, så $\pi_0=\tfrac14$ og $\pi_2=\tfrac14$.
**Hva gjør $\lambda_2=0$?** Den gir et tak: kjeden kan ikke gå over 2.
#12.1.2
**Forhold mellom naboer.** $\frac{\pi_{n+1}}{\pi_n}=\frac{\lambda}{(n+1)\mu}$.
**Klatre.** $\pi_n=\frac{(\lambda/\mu)^n}{n!}\,\pi_0$.
**Kjenn igjen rekken.** $\sum_n\frac{x^n}{n!}=e^x$, så $\pi_0=e^{-\lambda/\mu}$.
**Svar.** Det er punktsannsynlighetene til Poisson$(\lambda/\mu)$. Rekken konvergerer alltid, så ingen stabilitetskrav.
#12.2.1
**Belastning.** $\rho=\tfrac56<1$. Køen er stabil.
**Antall.** $L=\frac{\lambda}{\mu-\lambda}=\tfrac51=5$.
**Tid.** $W=\frac L\lambda=\tfrac55=1$ time $=60$ minutter. Det er seks ganger betjeningstiden på 10 minutter.
**Minst 3.** $\sum_{n\ge3}(1-\rho)\rho^n=\rho^3=\tfrac{125}{216}\approx0{,}579$.
#12.2.2
**Fordelingen til tiden i systemet.** I likevekt, med først inn, først ut, er den Exp$(\mu-\lambda)=$ Exp(1) per time.
**Hale.** $\mathbb P(T>2)=e^{-1\cdot2}\approx0{,}135$.
**Merk.** Dette er tid i *systemet*, altså kø pluss betjening.
#12.2.3
**Bruk Littles lov.** Den krever ingen kunnskap om fordelingene.
**Løs for tiden.** $W=\frac L\lambda=\frac{8}{12}$ time.
**Gjør om.** $\tfrac23\cdot60=40$ minutter.
#12.3.1
**Avgangene fra kø 1.** Etter Burke er de Poisson med rate $\lambda=4$, ikke 5.
**Uttynning.** 30 % går videre: $0{,}3\cdot4=1{,}2$ per time.
**Kø 2 er en vanlig M/M/1.** $\rho_2=\frac{1{,}2}2=0{,}6$.
**Antall.** $L_2=\frac{0{,}6}{1-0{,}6}=1{,}5$.
#12.4.1
**Forventning.** $e^{\lambda t}=e^{0{,}5\cdot4}=e^2\approx7{,}39$.
**Fortsatt bare én** betyr at stamfaren ikke har delt seg på 4 timer.
**Regn ut.** Ventetiden er Exp(0,5), så $e^{-2}\approx0{,}135$.
#12.5.1
**Hvem slipper inn?** En kunde avvises når systemet er fullt. Poissonankomster ser likevekten, så andelen avviste er $\pi_K$.
**Effektiv rate.** $10(1-\pi_K)$.
**Hvorfor ikke 10?** De avviste bruker ingen tid i systemet. Tar du dem med, blir $W$ for liten.
#13.1.1
**Første fornyelse** skjer etter 2 eller 5, altså alltid innen 6. $N(6)\ge1$ med sannsynlighet 1.
**Minst to.** Summen av to er 4, 7 eller 10. Bare $2+2=4$ er innen 6: $\tfrac14$.
**Nøyaktig én.** $1-\tfrac14=\tfrac34$.
**Minst tre.** $2+2+2=6\le6$, altså $\tfrac18$.
**Nøyaktig to.** $\tfrac14-\tfrac18=\tfrac18$. Merk at summen 6 regnes med, siden $S_n\le t$.
#13.1.2
**Fra eksempelet.** $m(t)=e^t-1$ for $t\le1$, så $m(0{,}5)=e^{0{,}5}-1\approx0{,}649$.
**Ingen fornyelse** betyr $\tau_1>0{,}5$. For en uniform variabel er det 0,5.
**Rimelig?** Forventningen er større enn $\mathbb P(N\ge1)=0{,}5$, fordi det av og til kommer mer enn én ✓
#13.2.1
**Syklus.** Fra ny pære til neste nye pære.
**Kostnad.** Den svikter før 100 dager med sannsynlighet $\tfrac12$. $\tfrac12\cdot60+\tfrac12\cdot20=40$ kr.
**Lengde.** $\int_0^{100}\left(1-\frac x{200}\right)dx=100-\frac{100^2}{400}=75$ dager.
**Per dag.** $\frac{40}{75}\approx0{,}533$ kr.
**Sammenlign.** Uten planlagt bytte: $\frac{60}{100}=0{,}6$ kr per dag. Planen lønner seg.
#13.2.2
**Syklus.** Fra én avgang til neste.
**Lengde.** 10 ankomster med rate 2 per minutt tar i snitt $\tfrac{10}2=5$ minutter.
**Rate.** $\frac{60}5=12$ avganger per time.
**Merk.** Fordelingen til sykluslengden trengs ikke, bare forventningen.
#13.3.1
**Momenter.** For U(0, 6) er $\mathbb E[\tau]=3$ og $\mathbb E[\tau^2]=\frac{36}3=12$.
**Ventetid.** $\frac{\mathbb E[\tau^2]}{2\mathbb E[\tau]}=\frac{12}6=2$ minutter.
**Intervallet du lander i.** $\frac{12}3=4$ minutter, lengre enn snittet på 3.
**Hvorfor ikke 1,5?** Lange intervaller tar større plass på tidslinjen, så du treffer dem oftere.
#13.4.1
**Les med ord.** «Færre enn $n$ fornyelser innen $t$.»
**Snu det.** Da har fornyelse nummer $n$ ikke skjedd ennå ved $t$, altså $S_n>t$.
**Pass på grensen.** Skjer den nøyaktig ved $t$, er $N(t)\ge n$. Derfor streng ulikhet.
#14.1.1
**Antall skritt.** $\frac4{0{,}01}=400$.
**Varians per skritt.** $0{,}1^2=0{,}01$.
**Total varians.** $400\cdot0{,}01=4$.
**Standardavvik.** $\sqrt4=2$. Her er $\Delta x=\sqrt{\Delta t}$, og variansen er lik tiden, som for standard Brownsk bevegelse.
#14.1.2
**Sett inn i formelen.** $\frac t{\Delta t}(\Delta x)^2=\frac t{\Delta t}(\Delta t)^2=t\,\Delta t$.
**La $\Delta t\to0$.** Variansen går mot 0.
**Tolk.** Du tar flere skritt, men de krymper så fort at de tilfeldige bidragene opphever hverandre. Igjen står en prosess som ikke beveger seg.
#14.2.1
**Skriv om til inkrementer.** La $I_1=B_1$, $I_2=B_2-B_1$, $I_3=B_3-B_2$, uavhengige med varians 1.
**Tell hvor ofte hver er med.** $B_1=I_1$, $B_2=I_1+I_2$, $B_3=I_1+I_2+I_3$. Summen er $3I_1+2I_2+I_3$.
**Varians.** $9+4+1=14$.
**Vanlig feil.** $1+2+3=6$ glemmer kovariansene, som bidrar med $2(1+1+2)=8$.
#14.2.2
**Fordeling.** $B_5-B_1\sim N(0,4)$, for intervallet har lengde 4.
**Standardiser.** Del på *standardavviket* 2: $\tfrac32$.
**Slå opp.** $1-\Phi(1{,}5)=1-0{,}9332\approx0{,}0668$.
#14.2.3
**Fordeling.** $X_9=9+3B_9$. Forventning 9, varians $9\cdot9=81$, standardavvik 9.
**Standardiser.** $X_9>0$ er $Z>\frac{0-9}9=-1$.
**Slå opp.** $\mathbb P(Z>-1)=\Phi(1)\approx0{,}841$.
#14.3.1
**Brownsk bro.** Vi kjenner endepunktene $B_0=0$ og $B_4=2$.
**Forventning** ligger på den rette linjen: $\tfrac14\cdot2=0{,}5$.
**Varians.** $s\left(1-\tfrac st\right)=1\cdot\tfrac34=0{,}75$.
**Merk.** Variansen avhenger ikke av at $B_4$ var akkurat 2.
#14.3.2
**Skriv om til inkrementer.** $B_2>B_1$ betyr $B_2-B_1>0$.
**Uavhengige.** $B_1$ og $B_2-B_1$ gjelder adskilte intervaller.
**Symmetri.** Hver er positiv med sannsynlighet $\tfrac12$.
**Gang.** $\tfrac14$.
#14.4.1
**Refleksjonsprinsippet.** $\mathbb P(\max\ge3)=2\,\mathbb P(B_9\ge3)$.
**Standardiser.** $B_9$ har standardavvik 3, så grensen er $\tfrac33=1$.
**Slå opp.** $2(1-0{,}8413)\approx0{,}317$.
**Hvorfor 2?** Halvparten av banene som når 3, er under 3 igjen ved tid 9.
#14.4.2
**Hvilken side er nærmest?** $-2$ er nærmere enn $+6$, så svaret må være over en halv.
**Formelen.** Avstanden til den *andre* siden delt på hele bredden: $\frac6{2+6}=\tfrac34$.
**Tid.** Produktet av avstandene: $2\cdot6=12$.
**Kontroll.** Forventet sluttposisjon er $\tfrac34\cdot(-2)+\tfrac14\cdot6=0$, lik startpunktet ✓
#14.5.1
**Forventning.** $100e^{\alpha t}=100e^{0{,}05\cdot2}=100e^{0{,}1}\approx110{,}5$.
**Justert drift.** $\alpha-\frac{\sigma^2}2=0{,}05-0{,}02=0{,}03$.
**Median.** $100e^{0{,}03\cdot2}=100e^{0{,}06}\approx106{,}2$.
**Hvorfor er medianen lavest?** Fordelingen har lang hale oppover, og den trekker forventningen opp.
#14.5.2
**Ta logaritmen.** $Y_2<100$ er det samme som $\ln\frac{Y_2}{100}<0$.
**Fordeling.** Forventning $0{,}03\cdot2=0{,}06$, varians $0{,}2^2\cdot2=0{,}08$.
**Standardiser.** $\frac{0-0{,}06}{\sqrt{0{,}08}}=\frac{-0{,}06}{0{,}2828}\approx-0{,}212$.
**Slå opp.** $\Phi(-0{,}212)\approx0{,}416$.
#14.6.1
**Tegn intervallene.** $B_2$ avhenger av $(0,2]$ og $B_5-B_2$ av $(2,5]$.
**De overlapper ikke,** så de er uavhengige.
**Sammenlign med $B_2$ og $B_5$.** De deler $(0,2]$ og har kovarians 2. De er avhengige.
`;
const nr = {}; T.trim().split(/^#/m).filter(Boolean).forEach(b => { const [k, ...l] = b.trim().split('\n'); nr[k.trim()] = l.filter(Boolean); });
window.UTREGNING = nr;
ALLEOV.forEach(o => { const [, s, j] = o.id.split('.'), m = MOD.findIndex(x => x.id === o.mod) + 1, x = nr[m + '.' + s + '.' + j]; if (x) o.steg = x; });
})();
