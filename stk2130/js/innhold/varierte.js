/* Varierte oppgaver, to per fagavsnitt. Samme format som i vanskelige.js, men med avsnittsnummer i stedet for modul.
   Typer i tillegg til dem der: T tolk og vurder, S sammenlign, U sant eller usant med begrunnelse. Nye legges sist i avsnittet. */
LESOPPG(String.raw`
@1.1 S 2 Tre fordelinger med samme forventning
Binomisk(10; 0,2), Poisson(2) og den geometriske med $p=\frac12$ har alle forventning 2. Finn variansene, og ranger dem. Hvilken passer best for antall feil på 10 uavhengige kontroller?
? Var, binomisk = 1.6
? Var, Poisson = 2
? Var, geometrisk = 2
! $np(1-p)$, $\lambda$ og $\frac{1-p}{p^2}$.
--
**Variansene.** $10\cdot0{,}2\cdot0{,}8=1{,}6$, $\ 2$ og $\frac{0{,}5}{0{,}25}=2$.

**Rangering.** Binomisk er minst. Poisson og geometrisk er like her, men har ulik form: Den geometriske kan ikke være 0 og har tyngre hale.

**Feil på 10 kontroller.** Binomisk. Antall forsøk er fast, og antallet kan aldri bli over 10.
@1.1 M 2 Hvilken fordeling?
Velg fordeling med parametere, og regn ut: a) sannsynligheten for minst én defekt blant 5 deler når hver er defekt med 0,1, b) sannsynligheten for ingen kunder på 20 minutter når det kommer 6 i timen, c) forventet antall terningkast til første femmer.
? a = 0.40951
? b = 0.135335
? c = 6
! Fast antall forsøk, hendelser i tid, eller forsøk til suksess?
--
**a) Binomisk(5; 0,1).** $1-0{,}9^5=0{,}410$.

**b) Poisson(2).** 20 minutter er $\frac13$ time: $6\cdot\frac13=2$, og $e^{-2}=0{,}135$.

**c) Geometrisk med $p=\frac16$.** Forventningen er 6.
@1.2 E 1 Beskriv prosessen
For hver prosess, angi tidsmengde og tilstandsrom: a) saldoen på en konto ved slutten av hver måned, b) antall passasjerer på en buss til enhver tid, c) temperaturen ute til enhver tid, d) utfallet av gjentatte myntkast.
! Er tiden en tellbar mengde eller et intervall? Og verdiene?
--
**a)** Diskret tid (måneder). Tilstandsrommet er beløp, oftest modellert som $\mathbb R$.

**b)** Kontinuerlig tid, diskret tilstandsrom $\{0,1,2,\dots\}$.

**c)** Kontinuerlig tid, kontinuerlig tilstandsrom.

**d)** Diskret tid, tilstandsrom $\{K,M\}$.

**I dette faget** ser vi mest på diskret tilstandsrom. Brownsk bevegelse er unntaket.
@1.2 T 2 Les av en bane
En simulert bane av $S_n$ (skritt $\pm1$, start 0) er $0,1,2,1,2,3,2,1,0,-1,0$. Finn første tid i 3, antall besøk i 0 (medregnet starten) og maksimum. Hva kan du *ikke* slutte om $p$ av én slik bane?
? Første tid i 3 = 5
? Besøk i 0 = 3
? Maksimum = 3
! Tell fra tid 0.
--
**Avlesning.** Tid 5 er første gang i 3. Besøk i 0 er ved tid 0, 8 og 10. Maksimum er 3.

**Om $p$.** 5 skritt opp av 10 gir anslaget $\hat p=0{,}5$, men usikkerheten er stor: Standardavviket er $\sqrt{\frac{0{,}25}{10}}\approx0{,}16$.

**Poenget.** Én bane er ett utfall. Fordelinger kan du bare anslå fra mange baner, eller fra en lang bane når teorien tillater det.
@1.3 U 2 Betinget forventning: sant eller usant?
Avgjør, med bevis eller moteksempel: a) $\mathbb E[X+Z\mid Y]=\mathbb E[X\mid Y]+\mathbb E[Z\mid Y]$. b) $\mathbb E[XZ\mid Y]=\mathbb E[X\mid Y]\,\mathbb E[Z\mid Y]$. c) $\operatorname{Var}(X)\ge\mathbb E[\operatorname{Var}(X\mid Y)]$.
! b) Prøv $X=Z$.
--
**a) Sant.** Betinget forventning er en vanlig forventning under en betinget fordeling, og den er lineær.

**b) Usant.** Med $X=Z$ uavhengig av $Y$ er venstresiden $\mathbb E[X^2]$ og høyresiden $\mathbb E[X]^2$. Det gjelder bare når $X$ og $Z$ er uavhengige gitt $Y$.

**c) Sant.** Total varians: $\operatorname{Var}(X)=\mathbb E[\operatorname{Var}(X\mid Y)]+\operatorname{Var}(\mathbb E[X\mid Y])$, og det siste leddet er ikke negativt.
@1.3 R 3 To kilder til usikkerhet
En bonde får i et tørt år (sannsynlighet 0,25) en avling med forventning 40 og standardavvik 10, ellers forventning 80 og standardavvik 20. Finn forventning og standardavvik, og andelen av variansen som skyldes været.
? Forventning = 70
? Standardavvik = 25
? Andel = 0.48
! Total varians.
--
**Forventning.** $0{,}25\cdot40+0{,}75\cdot80=70$.

**Innenfor.** $0{,}25\cdot100+0{,}75\cdot400=325$.

**Mellom.** $0{,}25\cdot0{,}75\cdot40^2=300$.

**Samlet.** $625$, altså standardavvik 25.

**Andelen.** $\frac{300}{625}=0{,}48$. Perfekt værvarsling ville altså fjernet omtrent halve variansen.
@1.4 F 2 Et steg som ble borte
Forventet antall kast til første kron settes opp som $x=\frac12\cdot1+\frac12x$, og gir $x=1$. Hva er galt? Skriv riktig ligning og løs den.
? x = 2
! Hva har du brukt når første kast ble mynt?
--
**Feilen.** Ble første kast mynt, er *ett kast brukt* før du starter på nytt. Det skal stå $1+x$.

**Riktig.** $x=\frac12\cdot1+\frac12(1+x)$, som er det samme som $x=1+\frac12x$.

**Løsning.** $x=2$.

**Rask sjekk.** Svaret 1 ville betydd at første kast alltid gir kron.
@1.4 R 3 Strategi på et terningspill
Du kaster en terning og får utbetalt øynene i kroner, eller du kan kaste på nytt én gang og få det andre kastet i stedet. Når bør du kaste på nytt, og hva er spillet verdt? Hva hvis du kan kaste på nytt inntil to ganger?
? Verdi med ett omkast = 4.25
? Verdi med to omkast = 4.666667
! Et nytt kast er verdt 3,5 i snitt. Når er det bedre enn det du har?
! Med to omkast: Sammenlign første kast med 4,25.
--
**Ett omkast.** Behold 4, 5 og 6, og kast på nytt ved 1, 2 og 3: $\frac12\cdot5+\frac12\cdot3{,}5=4{,}25$.

**To omkast.** Et omkast er nå verdt 4,25, så behold bare 5 og 6: $\frac13\cdot5{,}5+\frac23\cdot4{,}25=4{,}67$.

**Metoden** er å regne bakfra: Finn først verdien av det som gjenstår, og sammenlign.
@1.5 T 2 Er modellen rimelig?
En ventetid modelleres som eksponentialfordelt med snitt 10. I data er 40 % av tidene under 3, og ingen er over 25 blant 200 observasjoner. Regn ut hva modellen sier, og vurder den.
? P(T < 3) = 0.259182
? Forventet antall over 25 = 16.417
! $1-e^{-3/10}$ og $200\,e^{-25/10}$.
--
**Under 3.** Modellen gir $1-e^{-0{,}3}=0{,}259$, mot 0,40 i data.

**Over 25.** Modellen gir $e^{-2{,}5}=0{,}082$, altså omtrent 16 av 200. Dataene har ingen.

**Vurdering.** Begge avvikene er store. Modellen passer dårlig: Det er for mange korte tider og for få lange.

**Følge.** Siden ventetiden ikke er eksponentialfordelt, kan du heller ikke bruke hukommelsesløsheten eller en Markovkjede i kontinuerlig tid uten videre.
@1.5 S 2 Ny mot brukt
Sammenlign forventet gjenværende levetid etter 2 år for a) eksponentialfordelt med snitt 4, b) uniform på $[0,8]$, c) levetid 1 eller 7 år med $\frac12$ hver. Hvilken er «bedre» brukt enn ny?
? a = 4
? b = 3
? c = 5
! c) Har den overlevd 2 år, hva vet du da?
--
**a)** Hukommelsesløs: 4 år, som ny.

**b)** Uniform på $[2,8]$ med snitt 5: 3 år igjen, mot 4 for en ny.

**c)** Den er sikkert av typen som varer i 7 år: 5 år igjen, mot 4 for en ny.

**Konklusjon.** I c) er en brukt bedre enn en ny. Det skjer når noen er dårlige fra starten av og svikter tidlig.
@1.6 K 2 Kan dette være en genererende funksjon?
Avgjør om funksjonen er genererende funksjon for en variabel på $\{0,1,2,\dots\}$: a) $0{,}2+0{,}5s+0{,}3s^3$, b) $\frac12+s-\frac12s^2$, c) $\frac{1+s}3$. Lag så selv en med $\mathbb E[X]=2$ og $\mathbb P(X=0)=\frac12$.
! Hva må gjelde for koeffisientene, og hva er $G(1)$?
--
**Krav.** Alle koeffisientene er ikke-negative, og $G(1)=1$.

**a) Ja.** Summen er 1.

**b) Nei.** $G(1)=1$, men koeffisienten foran $s^2$ er negativ.

**c) Nei.** $G(1)=\frac23$.

**Egen.** $G(s)=\frac12+\frac12s^4$: $\mathbb P(X=0)=\frac12$ og $\mathbb E[X]=\frac12\cdot4=2$.
@1.6 R 3 Partall eller oddetall
$N\sim\text{Poisson}(2)$. Finn sannsynligheten for at $N$ er et partall, uten å summere en rekke ledd for ledd. Hva skjer når $\lambda\to\infty$?
? P(partall) = 0.509158
! Se på $G(-1)$.
--
**Ideen.** $G(-1)=\mathbb E[(-1)^N]=\mathbb P(\text{partall})-\mathbb P(\text{oddetall})$.

**Regn ut.** $G(-1)=e^{2(-1-1)}=e^{-4}$.

**Løs.** Summen av de to er 1, så $\mathbb P(\text{partall})=\frac{1+e^{-4}}2=0{,}509$.

**Grensen.** $\frac{1+e^{-2\lambda}}2\to\frac12$. Med stor spredning er partall og oddetall like vanlige.
@2.1 U 2 Markovkjede eller ikke?
Kast en terning om og om igjen. Avgjør om prosessen er en Markovkjede: a) antall seksere så langt, b) antall kast siden siste sekser, c) om de to siste kastene var like, d) summen modulo 4.
! Kan neste verdi skrives med nåværende verdi og et nytt kast?
--
**a) Ja.** $X_{n+1}=X_n+\mathbf 1\{\text{sekser}\}$.

**b) Ja.** Fra $k$ går den til 0 med $\frac16$ og ellers til $k+1$.

**c) Ja, litt overraskende.** Uansett hva siste kast var, er sjansen for at neste er likt $\frac16$. Verdiene er uavhengige, og da er det en Markovkjede.

**d) Ja.** Neste rest avhenger bare av nåværende rest og det nye kastet.

**Lærdom av c).** Det at regelen bruker to kast, er ikke nok til å si nei. Du må sjekke om historien faktisk hjelper.
@2.1 R 2 Fordeling, bane og betinging
$p_{12}=0{,}3$, $p_{21}=0{,}5$ og $\mathbb P(X_0=1)=0{,}4$. Finn $\mathbb P(X_1=1)$, $\mathbb P(X_0=1,X_2=1)$ og $\mathbb P(X_0=1\mid X_1=1)$.
? P(X₁=1) = 0.58
? P(X₀=1, X₂=1) = 0.256
? P(X₀=1 | X₁=1) = 0.482759
! $p_{11}^{(2)}=p_{11}^2+p_{12}p_{21}$.
--
**Første.** $0{,}4\cdot0{,}7+0{,}6\cdot0{,}5=0{,}58$.

**Andre.** $p_{11}^{(2)}=0{,}49+0{,}15=0{,}64$, og $0{,}4\cdot0{,}64=0{,}256$.

**Tredje.** $\frac{0{,}28}{0{,}58}=0{,}483$.
@2.2 M 3 Heisen
En heis går mellom etasje 0, 1 og 2. Fra 0 skal halvparten til 1 og halvparten til 2. Fra 1 skal 80 % ned og resten opp. Fra 2 skal 90 % til 0 og resten til 1. Sett opp $P$ for etasjen etter hver tur. Hva mangler hvis du vil modellere hvor heisen er når neste person trykker?
? p₁₂ (fra etasje 1 til 2) = 0.2
? Sannsynlighet for 0 etter to turer fra 0 = 0.85
! Hvor står heisen mellom turene, og hvor trykker neste person?
--
**Matrisen** (rekkefølge 0, 1, 2): $\begin{pmatrix}0&0{,}5&0{,}5\\0{,}8&0&0{,}2\\0{,}9&0{,}1&0\end{pmatrix}$.

**To turer fra 0.** $0{,}5\cdot0{,}8+0{,}5\cdot0{,}9=0{,}85$.

**Antakelsen.** Matrisen forutsetter at neste person trykker i etasjen der heisen står. Ellers går heisen først tomt til en annen etasje.

**Utvidelse.** Da trenger du også fordelingen av hvor neste person er, og to delturer per steg.
@2.2 F 2 Finn feilene i matrisen
En student modellerer en maskin (virker, sakte, stopp). «Fra virker: 90 % virker, 10 % sakte. Fra sakte: 20 % stopper, ellers blir den sakte. Fra stopp: repareres alltid til virker.» Hun skriver $P=\begin{pmatrix}0{,}9&0{,}1&0\\0&0{,}2&0{,}8\\0&0&1\end{pmatrix}$. Finn de to feilene.
! Les én rad om gangen: Hva står i kolonnene for «sakte» og «stopp»?
--
**Rad 2.** Tallene er byttet. Den blir sakte med 0,8 og stopper med 0,2: $(0;0{,}8;0{,}2)$.

**Rad 3.** «Repareres alltid» betyr at den går til *virker*: $(1;0;0)$. Studentens rad gjør stopp absorberende.

**Merk.** Radsummene var 1 hele tiden. Den kontrollen finner ikke alle feil, så les også radene opp som setninger.
@2.3 R 2 Hopp over mellomstegene
$P^2=\begin{pmatrix}0{,}5&0{,}5\\0{,}25&0{,}75\end{pmatrix}$. Finn $\mathbb P(X_4=1\mid X_0=1)$ og $\mathbb P(X_2=1,X_6=2\mid X_0=1)$.
? Første = 0.375
? Andre = 0.3125
! $P^4=(P^2)^2$.
--
**Første.** $0{,}5\cdot0{,}5+0{,}5\cdot0{,}25=0{,}375$.

**Andre.** $p_{11}^{(2)}\cdot p_{12}^{(4)}$ med $p_{12}^{(4)}=1-0{,}375=0{,}625$: $0{,}5\cdot0{,}625=0{,}3125$.

**Merk.** Du trengte aldri $P$ selv.
@2.3 E 2 Hva teller produktet?
Forklar med ord hva hvert ledd i $\sum_kp_{ik}^{(2)}p_{kj}^{(3)}$ er. Hvorfor legger vi sammen over $k$, men ganger inne i hvert ledd? Hvorfor er $\big(p_{ij}\big)^5$ noe helt annet?
! Hvilke begivenheter utelukker hverandre, og hvilke skjer etter hverandre?
--
**Hvert ledd** er sannsynligheten for å være i $k$ etter to steg *og så* i $j$ tre steg senere.

**Ganger,** fordi det er to etapper etter hverandre, og Markovegenskapen gjør etappe to uavhengig av etappe én når $k$ er kjent.

**Legger sammen,** fordi kjeden er i nøyaktig én tilstand etter to steg. Mulighetene utelukker hverandre.

**$(p_{ij})^5$** ville krevd fem direkte hopp fra $i$ til $j$. Det gir ikke mening, for etter første hopp er kjeden i $j$.
@2.4 R 3 Finn formelen og tolk den
$P=\begin{pmatrix}0{,}1&0{,}9\\0{,}6&0{,}4\end{pmatrix}$. Finn $p_{11}^{(n)}$, regn ut $p_{11}^{(3)}$, og beskriv hvordan følgen nærmer seg grensen.
? p₁₁⁽³⁾ = 0.325
? Grense = 0.4
! $\lambda=1-0{,}9-0{,}6$.
--
**Egenverdien.** $\lambda=-0{,}5$. **Likevekt.** $\pi_1=\frac{0{,}6}{1{,}5}=0{,}4$.

**Formelen.** $p_{11}^{(n)}=0{,}4+0{,}6\cdot(-0{,}5)^n$. Kontroll: $n=1$ gir $0{,}1$ ✓.

**$n=3$.** $0{,}4-0{,}075=0{,}325$.

**Oppførsel.** Verdiene er $1;\ 0{,}1;\ 0{,}55;\ 0{,}325;\dots$. De hopper over og under 0,4 med halvert utslag. Kjeden bytter oftere enn den blir, derfor svinger det.
@2.4 K 3 Bestill en egenverdi
Finn en overgangsmatrise med to tilstander der den andre egenverdien er $-0{,}4$ og likevekten er $\left(\frac47,\frac37\right)$. Finnes det en med egenverdi $-1$ og samme likevekt?
? p₁₂ = 0.6
? p₂₁ = 0.8
! $p_{12}+p_{21}=1-\lambda$, og $\frac{p_{21}}{p_{12}+p_{21}}=\pi_1$.
--
**Ligningene.** $p_{12}+p_{21}=1{,}4$ og $p_{21}=\frac47\cdot1{,}4=0{,}8$.

**Svar.** $p_{12}=0{,}6$ og $p_{21}=0{,}8$: $\begin{pmatrix}0{,}4&0{,}6\\0{,}8&0{,}2\end{pmatrix}$.

**Egenverdi $-1$** krever $p_{12}+p_{21}=2$, altså begge lik 1. Da er likevekten $\left(\frac12,\frac12\right)$. Nei, det finnes ikke.
@2.5 E 2 Hva mangler i tilstanden?
Gjør prosessen til en Markovkjede ved å utvide tilstanden: a) Du bytter dekk etter 3 måneder, og et dekk punkterer med 5 % sjanse per måned. Bare «hel» eller «punktert» er notert. b) En student består eller stryker, og kan ta eksamen høyst tre ganger. c) En kø der kunder går etter å ha ventet i 2 runder.
! Hva må du vite i tillegg for å finne neste steg?
--
**a)** Alderen på dekket: (hel, 0–2 måneder). Uten den vet du ikke når byttet kommer.

**b)** Antall forsøk som er brukt: 0, 1, 2, og «bestått» og «ute».

**c)** Hvor lenge hver ventende kunde har ventet, altså antall som har ventet 0 og 1 runder.

**Felles.** Alle mangler en *klokke eller teller*. Faste tidsgrenser krever alltid at tiden er med i tilstanden.
@2.5 T 3 Test egenskapen med tall
I en lang bane av en prosess med to tilstander er andelen som går fra 1 til 2, lik 0,30 når forrige verdi var 1, og 0,31 når den var 2. I en annen prosess er tallene 0,20 og 0,45. Hva tyder det på? Hva ville du gjort med den andre?
! Hva skulle tallene vært for en Markovkjede?
--
**Hva testen måler.** Gitt at kjeden er i 1, skal sjansen for å gå til 2 ikke avhenge av hvor den var *før*.

**Første prosess.** 0,30 mot 0,31 er omtrent likt. Dataene er forenlige med en Markovkjede.

**Andre prosess.** 0,20 mot 0,45 er svært ulikt. Forrige verdi hjelper, så dette er ikke en Markovkjede med to tilstander.

**Tiltak.** Bruk parene $(X_{n-1},X_n)$ som tilstander. Det gir fire.

**Forbehold.** Med en kort bane kan også store forskjeller skyldes tilfeldigheter.
@3.1 T 2 Les strukturen
En kjede har pilene $1\to1$, $1\to2$, $2\to3$, $3\to2$, $3\to4$, $4\to2$, $5\to1$, $5\to6$ og $6\to6$. Finn klassene, de lukkede klassene og perioden til 2.
? Antall klasser = 4
? Antall lukkede = 2
? Periode til 2 = 1
! Hvilke returer har tilstand 2?
--
**Klassene.** $\{1\}$, $\{2,3,4\}$, $\{5\}$ og $\{6\}$.

**Lukkede.** $\{2,3,4\}$ og $\{6\}$.

**Perioden til 2.** $2\to3\to2$ tar 2 steg, og $2\to3\to4\to2$ tar 3. Største felles divisor er 1.

**Transiente.** 1 og 5. Tilstand 1 har en sløyfe, men kan forlates for godt.
@3.1 K 2 Tegn kjeder etter bestilling
Lag en kjede (bare piler) med a) tre klasser der nøyaktig én er lukket, b) én klasse med periode 3 og fire tilstander, c) en tilstand med periode 1, men uten noen sløyfe i hele kjeden.
! b) Del tilstandene i tre grupper som besøkes etter tur.
--
**a)** $1\to2\to3$ og $3\to3$. Klassene er $\{1\},\{2\},\{3\}$, og bare $\{3\}$ er lukket.

**b)** $1\to2$, $2\to3$, $2\to4$, $3\to1$, $4\to1$. Gruppene er $\{1\},\{2\},\{3,4\}$, og alle returer tar $3,6,\dots$ steg.

**c)** $1\to2$, $2\to1$, $2\to3$, $3\to1$. Returer til 1 på 2 og 3 steg gir periode 1.
@3.2 F 2 Glemte randverdiene
Fra 1 går kjeden til mål med 0,3, til felle med 0,2 og til 2 med 0,5. Fra 2 går den til 1 med 0,6 og til mål med 0,4. En student skriver $h_1=0{,}5h_2$ og $h_2=0{,}6h_1$ og får $h_1=h_2=0$. Hva mangler? Finn $h_1$.
? h₁ = 0.714286
! Hva er $h$ i mål?
--
**Feilen.** Leddene for å gå rett i mål er glemt. $h_{\text{mål}}=1$ og $h_{\text{felle}}=0$ skal settes inn.

**Riktig.** $h_1=0{,}3+0{,}5h_2$ og $h_2=0{,}4+0{,}6h_1$.

**Løs.** $h_1=0{,}3+0{,}2+0{,}3h_1$, så $h_1=\frac{0{,}5}{0{,}7}=0{,}714$.

**Varsel.** Når alle svarene blir 0, mangler ligningene et konstantledd.
@3.2 M 3 Redningsaksjonen
En turgåer er på en av tre hytter A, B, C. Fra A går hun til B. Fra B går hun til A eller C med $\frac12$. Fra C når hun bilen med 0,5 og går ellers tilbake til B. Hver etappe tar 2 timer. Hun er i A. Hvor lang tid tar det i snitt å nå bilen?
? Timer = 18
! Regn antall etapper først.
--
**Ligninger i etapper.** $a=1+b$, $\ b=1+\frac12a+\frac12c$, $\ c=1+\frac12b$.

**Sett inn.** $b=1+\frac12+\frac12b+\frac12+\frac14b=2+\frac34b$, så $b=8$ og $a=9$.

**Tid.** $9\cdot2=18$ timer.

**Kontroll.** $c=5$, og $b=1+4{,}5+2{,}5=8$ ✓.
@3.3 R 3 Gange på et rutenett
En maur går på et $3\times3$-rutenett av punkter til en tilfeldig nabo (opp, ned, sideveis). Bruk symmetri til å finne forventet tid fra et hjørne til midtpunktet.
? Steg = 6
! Hjørnene har to naboer, kantpunktene tre.
--
**Grupper.** Hjørner ($h$), kantpunkter ($k$) og midten.

**Ligninger.** Fra et hjørne går mauren alltid til et kantpunkt: $h=1+k$. Et kantpunkt har to hjørner og midten som naboer: $k=1+\frac23h$.

**Løs.** $h=2+\frac23h$, så $h=6$ og $k=5$.

**Uten symmetri** hadde du hatt åtte ukjente.
@3.3 E 2 Når er det lov å slå sammen?
Forklar hva du må sjekke før du slår sammen tilstander ved symmetri i en treffetidsoppgave. Gi et eksempel der to noder ser like ut, men ikke kan slås sammen.
! Naboene *og* avstanden til målet må passe.
--
**Kravet.** Hver tilstand i en gruppe må ha samme sannsynlighet for å gå til hver av de andre gruppene, og målet må være en egen gruppe.

**I praksis.** Det holder at det finnes en speiling eller rotasjon av figuren som bytter de to nodene og lar målet stå fast.

**Moteksempel.** På en vei $1-2-3-4$ med mål i 4 har node 2 og 3 begge to naboer. Men 3 er nabo til målet, og det er ikke 2. De kan ikke slås sammen.
@3.4 T 2 Rettferdig, men farlig
To spillere har 10 og 90 kr og spiller rettferdig om 1 kr til en er blakk. Finn sannsynligheten for at den med 10 kr vinner, forventet gevinst for henne og forventet antall runder. Er spillet «urettferdig» mot henne?
? P(vinner) = 0.1
? Forventet gevinst = 0
? Runder = 900
! $\frac iN$ og $i(N-i)$.
--
**Sannsynlighet.** $\frac{10}{100}=0{,}1$.

**Forventet gevinst.** $0{,}1\cdot90-0{,}9\cdot10=0$.

**Runder.** $10\cdot90=900$.

**Vurdering.** Rettferdig i snitt, men hun blir blakk 9 av 10 ganger. Til gjengjeld vinner hun mye når det først går bra. Forventning alene beskriver ikke risikoen.
@3.4 S 3 Små eller store innsatser?
Du har 2 kr og vil ha 4 kr. $p=0{,}4$. Sammenlign å satse 1 kr om gangen med å satse 2 kr. Gjør det samme for $p=0{,}6$. Hva er regelen?
? 1 kr, p = 0,4 = 0.307692
? 2 kr, p = 0,4 = 0.4
? 1 kr, p = 0,6 = 0.692308
! $\frac1{1+r^2}$ med $r=\frac qp$.
--
**$p=0{,}4$, 1 kr.** $r=1{,}5$: $\frac1{1+2{,}25}=0{,}308$. **2 kr.** 0,4.

**$p=0{,}6$, 1 kr.** $r=\frac23$: $\frac1{1+4/9}=0{,}692$. **2 kr.** 0,6.

**Regelen.** I et ugunstig spill er det best å satse stort og bli fort ferdig. I et gunstig spill er det best å satse lite, slik at fordelen rekker å virke.
@3.5 R 3 Hvor går pengene?
En sak ligger hos A, B eller er ferdig. Fra A går den til B med 0,7 og er ferdig med 0,3. Fra B går den tilbake til A med 0,4 og er ferdig med 0,6. En dag hos A koster 100 kr, og hos B 300 kr. Finn forventet kostnad for en sak som starter hos A.
? Kostnad = 430.555556
! Forventet antall besøk: $(I-P_T)^{-1}$.
--
**Determinanten.** $1-0{,}7\cdot0{,}4=0{,}72$.

**Rad A.** Besøk i A: $\frac1{0{,}72}=1{,}389$. Besøk i B: $\frac{0{,}7}{0{,}72}=0{,}972$.

**Kostnad.** $1{,}389\cdot100+0{,}972\cdot300=430{,}6$ kr.

**Kontroll med ligninger.** $k_A=100+0{,}7k_B$ og $k_B=300+0{,}4k_A$ gir $k_A=\frac{310}{0{,}72}=430{,}6$ ✓.
@3.5 U 2 Om antall besøk
Sant eller usant, med begrunnelse: a) Radsummen i $(I-P_T)^{-1}$ er minst 1. b) Diagonalelementet er minst 1. c) Et element utenfor diagonalen er alltid mindre enn 1. d) Forventet antall besøk i en rekurrent tilstand fra seg selv er uendelig.
! Starten teller som et besøk.
--
**a) Sant.** Kjeden er i alle fall i starttilstanden én gang.

**b) Sant.** Starten teller med.

**c) Usant.** Blir kjeden lenge i $j$, kan tallet være stort: $p_{12}=1$, $p_{22}=0{,}9$ gir 10 besøk i 2 fra 1.

**d) Sant.** Retur er sikker hver gang, så antallet er uendelig.
@4.1 F 3 Starter kjeden virkelig på nytt?
En kjede på $\{1,2\}$ har $p_{12}=p_{21}=\frac12$. En student lar $T$ være *siste* besøk i 1 før tid 10 og sier: «Ved den sterke Markovegenskapen er $\mathbb P(X_{T+1}=1)=\frac12$.» Hva er sannsynligheten egentlig når $T<9$?
? P(X_T+1 = 1) = 0
! Hva vet du om steget etter et *siste* besøk?
--
**Hva vi vet.** $T<9$ er siste besøk i 1 før tid 10, så $X_{T+1}$ kan ikke være 1. Sannsynligheten er 0.

**Feilen.** $T$ er ikke en stoppetid. For å vite at besøket er det siste, må du se hele veien til tid 9.

**Med første besøk** i 1 ville $\frac12$ vært riktig.
@4.1 R 2 Del opp ved en stoppetid
Fra 1 går kjeden til 2 med 0,2 og blir ellers. Fra 2 går den til 3 med 0,5 og til 1 med 0,5. Finn forventet tid fra 1 til første besøk i 2, og derfra til 3. Hva er samlet forventet tid til 3?
? Til 2 = 5
? Fra 2 til 3 = 7
? Samlet = 12
! Fra 2: $k=1+\frac12(5+k)$.
--
**Til 2.** $\frac1{0{,}2}=5$.

**Fra 2.** Ett steg. Med $\frac12$ er du i 1 og trenger 5 til for å komme tilbake til 2: $k=1+\frac12(5+k)$, så $k=7$.

**Samlet.** Første besøk i 2 er en stoppetid, så kjeden starter på nytt der: $5+7=12$.
@4.2 T 2 Hva sier tallene om tilstanden?
For tre tilstander er a) $\sum_np_{ii}^{(n)}=2{,}5$, b) $f_i=1$ og $m_i=12$, c) $p_{ii}^{(n)}\to0$ og $f_i=1$. Klassifiser dem, og finn $f_i$ i a).
? fᵢ i a) = 0.6
! Summen er $\frac1{1-f_i}$.
--
**a)** Endelig sum, altså transient. $1-f=\frac1{2{,}5}=0{,}4$, så $f=0{,}6$.

**b)** Retur er sikker og forventet returtid er endelig: positivt rekurrent, med $\pi_i=\frac1{12}$ i en irredusibel kjede.

**c)** Retur er sikker, så rekurrent. At $p_{ii}^{(n)}\to0$ betyr da nullrekurrent.
@4.2 R 3 Samme kjede, to starter
Fra 1 går kjeden til 1, 2 og 3 med 0,2, 0,5 og 0,3. Fra 2 går den til 1 med 0,6 og til 3 med 0,4. 3 er absorberende. Finn $f_1$, $f_2$ og forventet antall besøk i 1 når kjeden starter i 2.
? f₁ = 0.5
? f₂ = 0.375
? Besøk i 1 fra 2 = 1.2
! $f_2$: Gå til 1, og kom så fra 1 til 2.
--
**$f_1$.** $0{,}2+0{,}5\cdot0{,}6=0{,}5$.

**Fra 1 til 2.** $h=0{,}2h+0{,}5$, så $h=0{,}625$.

**$f_2$.** $0{,}6\cdot0{,}625=0{,}375$.

**Besøk i 1 fra 2.** Nå 1 med 0,6, og deretter $\frac1{1-0{,}5}=2$ besøk i snitt: $1{,}2$.
@4.3 R 3 En kjede med to regimer
Fra $k=0,1,2,\dots$ går kjeden til $k+1$ med sannsynlighet $a_k$ og ellers til 0. Klassifiser den når a) $a_k=0{,}99$, b) $a_k=1-\frac1{k+2}$, c) $a_k=1-\frac1{2^{k+1}}$. Oppgi forventet returtid til 0 i a).
? Returtid i a) = 100
! $\mathbb P(T>n)=a_0a_1\cdots a_{n-1}$.
! c) Konvergerer $\sum\frac1{2^{k+1}}$?
--
**a)** $\mathbb P(T>n)=0{,}99^n$. Summen er 100: positivt rekurrent.

**b)** $\prod\frac{k+1}{k+2}=\frac1{n+1}\to0$, men summen er uendelig: nullrekurrent.

**c)** $\sum\frac1{2^{k+1}}$ er endelig, så produktet går mot et positivt tall: transient.

**Mønsteret.** Det er hvor fort sjansen for å falle tilbake avtar, som avgjør.
@4.3 E 2 Skriv klassifiseringen på to linjer
Kjeden på $\{1,2,3,4\}$ har pilene $1\to2$, $2\to1$, $2\to3$, $3\to4$, $4\to3$. En student skriver en halv side med utregninger. Skriv en fullgod begrunnelse på høyst tre setninger, og forklar hvorfor den holder.
! Bruk ordene *endelig*, *lukket* og *kommuniserer*.
--
**Svar.** «$\{3,4\}$ er en lukket kommuniserende klasse med endelig mange tilstander, altså er 3 og 4 positivt rekurrente. $\{1,2\}$ er en kommuniserende klasse som ikke er lukket, siden $2\to3$. Derfor er 1 og 2 transiente.»

**Hvorfor holder det?** I en endelig kjede avgjør klassestrukturen alt. Ingen tall trengs.

**Tillegg om du blir spurt:** $\{3,4\}$ har periode 2.
@4.4 T 2 Simulering av en gange
Du simulerer 1000 ganger på 10 000 skritt med $p=0{,}5$. I 992 av dem er gangen tilbake i 0 minst én gang. En medstudent sier: «De siste 8 viser at den er transient.» Svar henne. Omtrent hvor mange skulle du vente?
? Forventet antall uten retur = 7.98
! $\mathbb P(\text{ikke tilbake på }2n\text{ skritt})\approx\frac1{\sqrt{\pi n}}$.
--
**Svar.** Rekurrent betyr at den kommer tilbake *før eller siden*, ikke innen 10 000 skritt.

**Forventet antall.** $n=5000$: $\frac1{\sqrt{\pi\cdot5000}}=0{,}00798$. Av 1000 er det omtrent 8. Simuleringen stemmer altså svært godt.

**Poenget.** Forventet returtid er uendelig. Derfor tar noen baner ekstremt lang tid.
@4.4 R 2 Drift og nivåer
En gange går opp med 0,55 og ned med 0,45. Finn sannsynligheten for noen gang å nå $-1$ og $-5$, og forventet antall skritt til den første gang når $+10$.
? P(når −1) = 0.818182
? P(når −5) = 0.366648
? Skritt til +10 = 100
! Forventet framgang per skritt er 0,1.
--
**Ett ned.** $\frac{0{,}45}{0{,}55}=\frac9{11}=0{,}818$. **Fem ned.** $\left(\frac9{11}\right)^5=0{,}367$.

**Til $+10$.** Hvert nivå tar $\frac1{p-q}=10$ skritt i snitt. Ti nivåer: 100.

**Tolkning.** Selv med drift oppover er det 37 % sjanse for å havne minst fem under starten underveis.
@5.1 R 2 Likevekt med en ukjent
$P=\begin{pmatrix}0{,}5&0{,}5&0\\x&0&1-x\\0&1&0\end{pmatrix}$. Finn $x$ slik at $\pi_1=\pi_2$, og finn $\pi$.
? x = 0.5
? π₃ = 0.2
! Balanse for tilstand 1: $0{,}5\pi_1=x\pi_2$.
--
**Tilstand 1.** $0{,}5\pi_1=x\pi_2$. Med $\pi_1=\pi_2$ er $x=0{,}5$.

**Tilstand 3.** $\pi_3=(1-x)\pi_2=0{,}5\pi_2$.

**Normer.** $\pi_1(1+1+0{,}5)=1$, så $\pi=(0{,}4;0{,}4;0{,}2)$.
@5.1 F 2 Glemte å normere
En student finner $\pi_2=2\pi_1$ og $\pi_3=3\pi_1$ og svarer $\pi=(1,2,3)$. Videre skriver hun at returtiden til 3 er $\frac13$. Hva er galt med begge svarene? Rett dem.
? π₃ = 0.5
? Returtid til 3 = 2
! Kan en returtid være mindre enn 1?
--
**Første feil.** $(1,2,3)$ er et invariant *mål*. Summen er 6, og en fordeling må summere til 1: $\pi=\left(\frac16,\frac13,\frac12\right)$.

**Andre feil** følger av den første. $\frac1{\pi_3}=2$.

**Varsel.** En returtid er alltid minst 1, for det tar minst ett steg å komme tilbake. $\frac13$ er umulig.
@5.2 S 3 Tre veier til samme svar
Finn $\pi$ for kjeden på $\{0,1,2\}$ med $p_{01}=0{,}4$, $p_{10}=0{,}2$, $p_{12}=0{,}2$ og $p_{21}=0{,}1$ (ellers stillstand) med a) balanseligningene, b) snittbalanse. Hvilken er raskest, og når kan den ikke brukes?
? π₀ = 0.142857
? π₂ = 0.571429
! Snitt: $0{,}4\pi_0=0{,}2\pi_1$.
--
**a)** Tilstand 0: $0{,}4\pi_0=0{,}2\pi_1$. Tilstand 2: $0{,}1\pi_2=0{,}2\pi_1$. Normering gir svaret.

**b)** Snittene gir de samme to ligningene med en gang: $\pi_1=2\pi_0$ og $\pi_2=2\pi_1=4\pi_0$.

**Svar.** $\pi=\frac17(1,2,4)$.

**Når svikter b)?** Når kjeden kan hoppe over en nabo eller gå i ring. Da får snittet flere ledd, men det gjelder fortsatt.
@5.2 M 3 Vaktordningen
Fire vakter sitter i ring. Den som har vakt, gir den videre til naboen til høyre med 0,6 og til venstre med 0,2, og beholder den ellers. Hvor stor andel av vaktene får hver? Endres svaret hvis den ene alltid gir vakten videre?
? Andel i den vanlige ordningen = 0.25
! Hva er kolonnesummene?
--
**Dobbeltstokastisk.** Til hver kommer 0,6 fra den ene siden, 0,2 fra den andre og 0,2 fra seg selv. Kolonnesummen er 1, så alle får $\frac14$.

**Endringen.** Gir vakt A alltid videre (0,75 til høyre og 0,25 til venstre), er kolonnesummene ikke lenger 1.

**Skalering.** A forlater nå vakten med 1 i stedet for 0,8, og i samme forhold. Da er $\pi_A$ proporsjonal med $0{,}8$ og de andre med 1: $\pi_A=\frac{0{,}8}{3{,}8}=0{,}21$.
@5.3 U 2 Om returtider
Sant eller usant, med begrunnelse, for en irredusibel, endelig kjede: a) $\sum_i\frac1{m_i}=1$. b) Er $m_i=m_j$ for alle par, er $\pi$ uniform. c) Forventet tid fra $i$ til $j$ er minst $\frac12m_j$. d) Dobler du alle $p_{ij}$ utenfor diagonalen (når det er mulig), halveres alle returtidene.
! $m_i=\frac1{\pi_i}$. Endrer d) likevekten?
--
**a) Sant.** Det er normeringen $\sum\pi_i=1$.

**b) Sant.** Da er alle $\pi_i$ like.

**c) Usant.** På ringen $1\to2\to\dots\to n\to1$ er tiden fra $n$ til 1 lik 1, mens $m_1=n$.

**d) Usant.** Balanseligningene ganges med 2, så $\pi$ og dermed returtidene i antall steg er uendret. Kjeden beveger seg oftere, men blir også sjeldnere stående.
@5.3 R 3 Hvor lenge er den borte?
En kjede har $\pi_A=0{,}2$ for en bestemt tilstand, og den blir i $A$ i neste steg med sannsynlighet 0,6. Finn returtiden, snittlengden på et opphold i $A$, og snittlengden på et fravær.
? Returtid = 5
? Opphold = 2.5
? Fravær = 10
! Andelen tid er opphold delt på opphold pluss fravær.
--
**Returtid.** $\frac1{0{,}2}=5$ steg.

**Opphold.** Geometrisk med sluttsannsynlighet 0,4: 2,5 steg.

**Fravær.** $\frac{2{,}5}{2{,}5+f}=0{,}2$ gir $f=10$.

**Hvorfor er ikke fraværet 5?** Mange returer skjer på ett steg (kjeden blir stående). De trekker snittet ned: $0{,}6\cdot1+0{,}4\cdot(1+10)=5$ ✓.
@5.4 R 3 Følg grensen fra hver start
Klassene $\{1,2\}$ og $\{3,4\}$ er lukkede med $p_{12}=0{,}5$, $p_{21}=0{,}5$, $p_{34}=0{,}2$ og $p_{43}=0{,}6$. Fra 5 går kjeden til 1 med 0,2, til 3 med 0,3 og blir ellers. Finn $\lim p_{51}^{(n)}$ og $\lim p_{53}^{(n)}$. Hvilken start gir grensen 0 i tilstand 3?
? Grense i 1 = 0.2
? Grense i 3 = 0.45
! Havner i $\{1,2\}$ med $\frac{0{,}2}{0{,}5}$.
--
**Klassene.** $\{1,2\}$ med $0{,}4$ og $\{3,4\}$ med $0{,}6$.

**Likevektene.** $\left(\frac12,\frac12\right)$ og $\left(\frac{0{,}6}{0{,}8},\frac{0{,}2}{0{,}8}\right)=\left(\frac34,\frac14\right)$.

**Grensene.** $0{,}4\cdot\frac12=0{,}2$ og $0{,}6\cdot\frac34=0{,}45$.

**Start i 1 eller 2** gir 0 i tilstand 3, for klassen er lukket.
@5.4 E 2 Hvorfor blir det uendelig mange?
Forklar hvorfor en endelig kjede med to lukkede klasser har uendelig mange invariante fordelinger, men likevel bare *én* langtidsfordeling fra en gitt start. Hva betyr blandingsvekten i praksis?
! Hvem bestemmer vekten?
--
**Uendelig mange.** Hver klasse har sin egen $\pi$. Enhver blanding $w\pi^A+(1-w)\pi^B$ er også uendret etter ett steg, for ingen sannsynlighet flytter seg mellom klassene.

**Én per start.** Starten bestemmer sannsynligheten $w$ for å havne i $A$. Da er langtidsfordelingen gitt.

**I praksis** er $w$ andelen av mange uavhengige kjeder som ender i $A$. Én enkelt kjede ser aldri blandingen, bare én av klassene.
@6.1 T 2 Les av en tabell
For en kjede er $p_{11}^{(n)}$ for $n=0,1,2,3,4$ lik 1; 0,7; 0,58; 0,532; 0,5128. Anslå den andre egenverdien og grensen. Hva blir $p_{11}^{(5)}$?
? λ = 0.4
? Grense = 0.5
? p₁₁⁽⁵⁾ = 0.50512
! Se på differansene mellom verdiene.
--
**Differansene.** $-0{,}3;\ -0{,}12;\ -0{,}048;\ -0{,}0192$. Hver er 0,4 ganger den forrige, så $\lambda=0{,}4$.

**Grensen.** $1-0{,}3\,(1+0{,}4+0{,}16+\dots)=1-\frac{0{,}3}{0{,}6}=0{,}5$.

**Neste.** $0{,}5+0{,}5\cdot0{,}4^5=0{,}50512$.

**Nytte.** Slik kan du finne egenverdien uten å kjenne $P$.
@6.1 S 2 Raskest i mål
Kjede A har $p_{12}=p_{21}=0{,}05$. Kjede B har $p_{12}=p_{21}=0{,}45$. Kjede C har $p_{12}=p_{21}=0{,}95$. Alle har likevekt $\left(\frac12,\frac12\right)$. Ranger dem etter hvor raskt de nærmer seg likevekten.
? |λ| for A = 0.9
? |λ| for B = 0.1
? |λ| for C = 0.9
! $\lambda=1-p_{12}-p_{21}$.
--
**Egenverdiene.** A: $0{,}9$. B: $0{,}1$. C: $-0{,}9$.

**Rangering.** B er raskest. A og C er like trege.

**Ulike grunner.** A bytter nesten aldri, så den henger igjen. C bytter nesten alltid, så den veksler. Begge deler gjør at du lenge kan gjette starten.
@6.2 F 3 Rett en eksamensbesvarelse
Oppgave: Vis at kjeden med $1\to2$, $2\to1$ ($\frac12$), $2\to3$ ($\frac12$), $3\to1$ konvergerer. Besvarelse: «Kjeden er irredusibel fordi den er endelig. Den er aperiodisk fordi $p_{11}=0$. Altså går $p_{ij}^{(n)}\to\pi_j$.» Finn feilene, og skriv den riktig.
! Hva er riktig grunn til hver påstand?
--
**Feil 1.** Endelig gir ikke irredusibel. Riktig: $1\to2\to3\to1$ går innom alle med positive sannsynligheter.

**Feil 2.** $p_{11}=0$ sier ingenting om aperiodisitet. Riktig: Retur til 1 er mulig på 2 steg ($1\to2\to1$) og 3 steg ($1\to2\to3\to1$), og største felles divisor er 1.

**Mangler.** At en invariant fordeling finnes. Riktig: Kjeden er endelig og irredusibel, så $\pi$ finnes og er entydig.

**Konklusjonen** er da riktig, med $\pi=\left(\frac25,\frac25,\frac15\right)$.

**Lærdom.** Riktig konklusjon med gale grunner gir få poeng.
@6.2 E 2 Lag din egen sjekkliste
Skriv en sjekkliste på fire punkter for oppgaver av typen «finn $\lim\mathbb P(X_n=j)$». Bruk den på en kjede der $\{1,2\}$ er lukket med $p_{12}=p_{21}=1$, og 3 går til 1.
! Hva skjer i siste punkt her?
--
**Sjekklisten.** 1) Finn klassene. 2) Hvilke er lukkede, og hvor havner kjeden? 3) Er de lukkede klassene aperiodiske? 4) Finn $\pi$ i klassen, og gang sammen.

**Eksempelet.** 1–2) $\{1,2\}$ er lukket, og 3 er transient. 3) $\{1,2\}$ har periode 2. Stopp.

**Svar.** Fra 3 er kjeden i 1 ved $n=1,3,5,\dots$ og i 2 ved $n=2,4,\dots$. Grensen finnes ikke. Andelen tid i hver er $\frac12$.
@6.3 R 3 Hvor ender eksamensstudentene?
En student i «usikker» går hver uke til «på vei» med 0,3, til «gitt opp» (absorberende) med 0,1 og blir ellers. Fra «på vei» går hun til «mestrer» med 0,5 og tilbake til «usikker» med 0,2, ellers blir hun. «Mestrer» er også absorberende. Finn sannsynligheten for å ende i «mestrer» fra «usikker».
? Sannsynlighet = 0.681818
! Se bort fra at hun blir stående.
--
**Uten stillstand.** Fra usikker: på vei med $\frac{0{,}3}{0{,}4}=0{,}75$, gitt opp med $0{,}25$. Fra på vei: mestrer med $\frac57$, usikker med $\frac27$.

**Ligninger.** $u=0{,}75v$ og $v=\frac57+\frac27u$.

**Løs.** $u=\frac{0{,}75\cdot5/7}{1-0{,}75\cdot2/7}=\frac{15/28}{22/28}=\frac{15}{22}=0{,}682$.

**Grensen** til $\mathbb P(X_n=\text{mestrer})$ er den samme, siden tilstanden er absorberende.
@6.3 U 2 Grenser i reduserbare kjeder
Sant eller usant for en endelig kjede: a) $p_{ij}^{(n)}\to0$ når $j$ er transient. b) Finnes grensen til $p_{ij}^{(n)}$ for alle $i,j$, er kjeden irredusibel. c) Radene i grensematrisen er like når det bare er én lukket klasse og den er aperiodisk.
! b) Tenk på to absorberende tilstander.
--
**a) Sant.** $j$ besøkes bare endelig mange ganger.

**b) Usant.** Med to absorberende tilstander er $P^n=I$ for alle $n$, og grensen finnes.

**c) Sant.** Kjeden ender i den lukkede klassen uansett start, så alle radene blir $\pi$ (med 0 i de transiente).
@6.4 M 3 Strømpris og oppvarming
Timene er billige eller dyre. Etter en billig time kommer en dyr med 0,1, og etter en dyr kommer en billig med 0,3. En billig time koster 1 kr per kWh og en dyr 3 kr. Du bruker 2 kWh i billige og 1 kWh i dyre timer. Finn snittkostnaden per time og snittprisen per kWh.
? Kostnad per time = 2.25
? Pris per kWh = 1.285714
! Snittprisen er samlet kostnad delt på samlet forbruk.
--
**Likevekt.** $0{,}1\pi_b=0{,}3\pi_d$ gir $\pi=(0{,}75;0{,}25)$.

**Kostnad.** $0{,}75\cdot2\cdot1+0{,}25\cdot1\cdot3=2{,}25$ kr per time.

**Forbruk.** $0{,}75\cdot2+0{,}25\cdot1=1{,}75$ kWh per time.

**Pris.** $\frac{2{,}25}{1{,}75}=1{,}29$ kr per kWh. Tidssnittet av prisen er 1,50. Du sparer fordi forbruket er flyttet til billige timer.
@6.4 T 2 To anslag som ikke stemmer
Du kjører en kjede med $\pi_1=0{,}5$ i 100 steg og får andelen 0,38. En venn trekker 100 uavhengige verdier fra $\pi$ og får 0,48. Er noe galt med simuleringen din? Kjeden har $p_{12}=p_{21}=0{,}05$.
! Hvor mange ganger bytter kjeden i snitt på 100 steg?
--
**Antall bytter.** Omtrent $100\cdot0{,}05=5$. Banen består altså av noen få lange opphold.

**Spredningen er stor.** For uavhengige trekk er standardavviket $\sqrt{\frac{0{,}25}{100}}=0{,}05$. For kjeden er variansen omtrent $\frac{1+\lambda}{1-\lambda}=\frac{1{,}9}{0{,}1}=19$ ganger så stor, altså standardavvik omtrent 0,2.

**Konklusjon.** 0,38 er helt normalt. Ergodeteoremet lover riktig svar i *grensen*, ikke etter 100 steg. Kjør lenger.
@7.1 R 2 Sjekk reversibilitet på to måter
$P=\begin{pmatrix}0{,}5&0{,}3&0{,}2\\0{,}2&0{,}5&0{,}3\\0{,}3&0{,}2&0{,}5\end{pmatrix}$. Bruk Kolmogorovs kriterium. Finn så $\pi$, og regn ut strømmen hver vei mellom 1 og 2.
? Produkt én vei = 0.027
? Produkt andre vei = 0.008
? Strøm 1→2 = 0.1
! Kolonnesummene er 1.
--
**Kolmogorov.** $0{,}3\cdot0{,}3\cdot0{,}3=0{,}027$ mot $0{,}2\cdot0{,}2\cdot0{,}2=0{,}008$. Ikke reversibel.

**Likevekt.** Dobbeltstokastisk, så uniform.

**Strømmer.** $1\to2$: $\frac13\cdot0{,}3=0{,}1$. $2\to1$: $\frac13\cdot0{,}2=0{,}067$.

**Nettostrømmen** rundt ringen er $0{,}033$ per steg. Det er den en film ville avslørt.
@7.1 E 2 Filmen baklengs
Hvilke av disse kan du avsløre som baklengs når systemet er i likevekt? a) Antall kunder i en M/M/1-kø, b) en kjede som går $1\to2\to3\to1$, c) alderen på en del som byttes når den svikter, d) været (sol/regn) som totilstandskjede.
! Finnes det hopp som bare går den ene veien?
--
**a) Nei.** Fødsels- og dødsprosesser er reversible.

**b) Ja.** Retningen snus.

**c) Ja.** Alderen vokser jevnt og faller brått til 0. Baklengs vokser den brått og synker jevnt.

**d) Nei.** Med to tilstander er antall bytter hver vei likt, og kjeden er alltid reversibel.
@7.2 R 2 T-banekartet
Stasjonene A, B, C, D, E har linjene A–B, B–C, C–D, B–D og D–E. En turist velger en tilfeldig linje på hver stasjon. Finn andelen tid på B og forventet returtid til A.
? Andel på B = 0.3
? Returtid til A = 10
! Tell linjer per stasjon.
--
**Gradene.** A: 1, B: 3, C: 2, D: 3, E: 1. Summen er 10.

**B.** $\frac3{10}$. **A.** $\pi_A=\frac1{10}$, så returtiden er 10.

**Merk.** Returtiden til A avhenger bare av antall linjer i alt, ikke av hvordan resten av kartet er koblet.
@7.2 K 3 Bygg en graf med gitt likevekt
Finn en vektet graf på nodene 1, 2, 3 der $\pi=\left(\frac12,\frac13,\frac16\right)$, og der alle tre par har en kant med positiv vekt eller du bruker sløyfer. Er løsningen entydig?
! Summen av vektene i node $i$ skal være proporsjonal med $\pi_i$.
--
**Nodesummer** 3, 2 og 1 (i forhold). La $w_{12}=a$, $w_{13}=b$, $w_{23}=c$.

**Uten sløyfer.** $a+b=3$, $a+c=2$, $b+c=1$. Løsningen er $a=2$, $b=1$, $c=0$. Da mangler kanten 2–3.

**Med sløyfer** kan du velge fritt: $a=1$, $b=\frac12$, $c=\frac12$ og sløyfer $\frac32$ i 1 og $\frac12$ i 2 (talt én gang). Nodesummene er 3, 2 og 1 ✓.

**Entydig?** Nei. Mange kjeder har samme likevekt.
@7.3 R 2 Hvor ofte avvises det?
Målet er $\pi=(0{,}6;0{,}3;0{,}1)$, og forslaget er en av de to andre med $\frac12$ hver. Finn $p_{12}$, $p_{13}$, $p_{11}$ og andelen forslag som avvises i likevekt.
? p₁₂ = 0.25
? p₁₃ = 0.083333
? p₁₁ = 0.666667
? Andel avvist = 0.5
! Fra 2 til 3 godtas forslaget med $\frac13$.
--
**Fra 1.** $p_{12}=\frac12\cdot\frac{0{,}3}{0{,}6}=0{,}25$ og $p_{13}=\frac12\cdot\frac{0{,}1}{0{,}6}=0{,}083$. Da er $p_{11}=0{,}667$.

**Fra 2.** Forslaget 1 godtas alltid. 3 godtas med $\frac13$: $p_{22}=\frac12\cdot\frac23=\frac13$.

**Fra 3.** Alt godtas: $p_{33}=0$.

**Andel avvist.** $0{,}6\cdot\frac23+0{,}3\cdot\frac13+0=0{,}5$.
@7.3 T 2 Vurder en MCMC-kjøring
En kjede med 5000 verdier har akseptrate 97 %. De 500 første verdiene stiger jevnt fra 0 til 50, og resten ligger mellom 45 og 55. Snittet av alle er 47,5. Hva ville du gjort, og hva er et bedre anslag?
! Hva er spesielt med de første verdiene?
--
**Innkjøringen.** De 500 første er kjeden på vei fra et dårlig startpunkt. De hører ikke til likevekten og trekker snittet ned. Kast dem.

**Bedre anslag.** De første har snitt omtrent 25: $\frac{5000\cdot47{,}5-500\cdot25}{4500}=50$.

**Akseptraten.** 97 % tyder på for små skritt, og da er verdiene sterkt avhengige. Prøv større skritt.

**Kontroll.** Start også fra et helt annet sted, for eksempel 100, og se om kjeden kommer til samme område.
@8.1 S 2 Samme vekst, ulik risiko
Art A får alltid ett barn. Art B får 0 eller 2 med $\frac12$ hver. Art C får 0 eller 10 med 0,9 og 0,1. Finn forventning og varians for antall barn og for $X_4$ fra ett individ.
? Var(X₄), A = 0
? Var(X₄), B = 4
? Var(X₄), C = 36
! $\mu=1$ for alle, så $\operatorname{Var}(X_n)=n\sigma^2$.
--
**Forventning.** $\mu=1$ i alle tre, og $\mathbb E[X_4]=1$.

**Varians per individ.** A: 0. B: $2-1=1$. C: $10-1=9$.

**Etter 4 generasjoner.** 0, 4 og 36.

**Tolkning.** A består for alltid. B og C dør ut med sikkerhet, og C raskest: 90 % av slektene er borte etter én generasjon.
@8.1 T 2 Hva forteller snittet?
Et virus har $\mu=1{,}5$. En avis skriver: «Etter 10 smittegenerasjoner er 58 personer smittet.» Hva betyr tallet 58, og hva er misvisende? Utdøingssannsynligheten er 0,4. Finn snittet blant utbrudd som ikke dør ut (omtrent).
? μ¹⁰ = 57.665
? Snitt blant overlevende = 96.11
! $\mathbb E[X_n]\approx\mathbb E[X_n\mid\text{overlever}]\cdot0{,}6$.
--
**Hva 58 er.** Forventet antall *i generasjon 10* fra én smittet: $1{,}5^{10}=57{,}7$. Ikke totalt antall smittede.

**Misvisende.** 40 % av utbruddene dør ut og gir 0. Resten blir mye større.

**Blant overlevende.** Nesten alle utdødde er 0 i generasjon 10, så snittet er omtrent $\frac{57{,}7}{0{,}6}=96$.

**Bedre overskrift.** «Enten ingenting, eller rundt hundre.»
@8.2 R 3 Fordelingen i andre generasjon
Hvert individ får 0, 1 eller 2 barn med $\frac14,\frac12,\frac14$. Finn $\mathbb P(X_2=0)$ og $\mathbb P(X_2=1)$.
? P(X₂=0) = 0.390625
? P(X₂=1) = 0.3125
! $G(s)=\left(\frac{1+s}2\right)^2$. Deriver $G(G(s))$ i $s=0$.
--
**Genererende funksjon.** $G(s)=\frac14(1+s)^2$.

**Utdødd.** $G(0)=\frac14$, og $G\left(\frac14\right)=\frac14\cdot\frac{25}{16}=\frac{25}{64}=0{,}391$.

**Nøyaktig én.** $G_2'(0)=G'(G(0))\,G'(0)$ med $G'(s)=\frac12(1+s)$: $\frac12\cdot\frac54\cdot\frac12=\frac5{16}=0{,}3125$.

**Direkte kontroll av én.** $p_1\cdot p_1+p_2\cdot2p_0p_1=\frac14+\frac14\cdot\frac14=\frac5{16}$ ✓.
@8.2 E 2 Hvorfor settes de inn i hverandre?
Forklar, uten formler først, hvorfor den genererende funksjonen for barnebarn er $G(G(s))$. Hva ville $G(s)\cdot G(s)$ betydd? Hvorfor er det $G_n(0)$, og ikke $G_n(1)$, som gir utdøing?
! Erstatt hvert barn med antall barn det selv får.
--
**Ideen.** $G(s)$ «merker» hvert barn med en faktor $s$. Skal vi telle barnebarn, byttes hver $s$ med merkelappen for barnets egne barn, $G(s)$.

**$G(s)\cdot G(s)$** teller barna til *to* bestemte personer, ikke barnebarna til én.

**$s=0$** fjerner alle utfall med minst ett individ, og bare $\mathbb P(X_n=0)$ er igjen. $G_n(1)=1$ summerer alt og sier ingenting.
@8.3 R 2 Hvor mange må du starte med?
$p_0=0{,}3$, $p_1=0{,}2$ og $p_2=0{,}5$. Finn $q$, og det minste antallet individer ved start som gir minst 99 % sjanse for at arten overlever.
? q = 0.6
? Antall = 10
! $0{,}5s^2-0{,}8s+0{,}3=0$.
--
**Ligningen.** $s=0{,}3+0{,}2s+0{,}5s^2$ gir $5s^2-8s+3=(s-1)(5s-3)=0$, så $q=0{,}6$.

**Kravet.** $0{,}6^k\le0{,}01$: $k\ge\frac{\ln0{,}01}{\ln0{,}6}=9{,}02$.

**Svar.** 10. Med 9 er sjansen for utdøing 0,01008, så vidt for mye.
@8.3 U 2 Om utdøing
Sant eller usant, med begrunnelse: a) $q\ge p_0$. b) Er $p_0=0$, er $q=0$. c) Øker $\mu$, synker $q$ alltid. d) Er $q<1$, er $\mathbb P(X_n\to\infty)=1-q$.
! c) Sammenlign to fordelinger der den med høyest $\mu$ har flest uten barn.
--
**a) Sant.** Slekten kan dø ut med en gang.

**b) Sant.** Alle får minst ett barn, og antallet kan aldri synke.

**c) Usant.** $p_0=0{,}25,p_2=0{,}75$ har $\mu=1{,}5$ og $q=\frac13$. $p_0=0{,}9,p_{100}=0{,}1$ har $\mu=10$ og $q\ge0{,}9$.

**d) Sant** (når ikke alle får nøyaktig ett barn). Slekten dør enten ut eller vokser over alle grenser.
@9.1 R 2 Sett opp og kontroller
Et lager har plass til 2 og fylles når det er høyst 1 igjen ved periodeslutt. Etterspørselen er 0, 1, 2 med 0,2, 0,5 og 0,3. Finn $P$ og likevekten. Hvorfor er $(X_n)$ uavhengige her?
? π₀ = 0.3
? π₁ = 0.5
? π₂ = 0.2
! Med hvor mye starter hver periode?
--
**Alle perioder starter med 2:** Etter 0 og 1 fylles det, og etter 2 er det fullt.

**Radene.** Alle er $(0{,}3;0{,}5;0{,}2)$.

**Likevekt** nås etter ett steg, og $\pi$ er lik raden.

**Uavhengige.** $X_{n+1}=2-D_{n+1}$ avhenger ikke av $X_n$. Det skjer alltid når terskelen er $c-1$.
@9.1 F 2 Et negativt lager
Plass 3, påfyll når det er tomt, $D\in\{0,1,2,3\}$ med $\frac14$ hver. En student skriver raden for 2 som «til 2, 1, 0 og $-1$ med $\frac14$ hver», og raden for 0 som «0 med sannsynlighet 1». Rett begge.
? p₂₀ = 0.5
? p₀₃ = 0.25
! Hva skjer med kunder som ikke får varen? Og hva skjer når det er tomt?
--
**Rad 2.** Beholdningen kan ikke bli negativ: $D=2$ og $D=3$ gir begge 0. Raden er $\left(\frac12,\frac14,\frac14,0\right)$ for $0,1,2,3$.

**Rad 0.** Lageret fylles til 3 før neste periode. Da er raden den samme som for 3: $\left(\frac14,\frac14,\frac14,\frac14\right)$.

**Vane.** Skriv «start med ___» ved siden av hver tilstand før du fyller inn tallene.
@9.2 R 3 Fra likevekt til beslutning
Med terskel 0 er $\pi=(0{,}4;0{,}35;0{,}25)$ og udekket etterspørsel per periode 0,08. Med terskel 1 er andelen påfyll 0,7 og udekket 0,01. Hver solgte vare gir 30 kr, og forventet etterspørsel er 1,2. Et påfyll koster 20 kr. Finn overskuddet per periode for hver.
? Terskel 0 = 25.6
? Terskel 1 = 21.7
! Solgt = etterspørsel minus udekket.
--
**Terskel 0.** Solgt: $1{,}12$. Inntekt: $33{,}6$. Påfyll: $0{,}4\cdot20=8$. Overskudd: $25{,}6$.

**Terskel 1.** Solgt: $1{,}19$. Inntekt: $35{,}7$. Påfyll: $14$. Overskudd: $21{,}7$.

**Svar.** Terskel 0. De 0,07 ekstra salgene gir 2,10 kr, men koster 6 kr i flere påfyll.

**Når snur det?** Når et påfyll koster mindre enn $\frac{2{,}1}{0{,}3}=7$ kr.
@9.2 T 2 Stemmer regnskapet?
En student har funnet for et lager med påfyll til 5 når det er tomt: andel påfyll 0,25, forventet etterspørsel 1,5 og udekket 0,1. Vis uten å regne på nytt at noe er galt.
? Fylt på per periode = 1.25
? Solgt per periode = 1.4
! I likevekt er det som fylles på, lik det som selges.
--
**Inn.** Hvert påfyll er 5 enheter: $0{,}25\cdot5=1{,}25$ per periode.

**Ut.** $1{,}5-0{,}1=1{,}4$ per periode.

**Konklusjon.** De skal være like. Minst ett av tallene er feil.

**Bruk dette på eksamen.** Kontrollen tar ett minutt og finner de fleste regnefeil i lageroppgaver.
@9.3 M 3 Kaffemaskinen
En kaffemaskin er ren, skitten eller tett. Hver dag blir en ren maskin skitten med 0,5, og en skitten blir tett med 0,25. En tett maskin er ute av drift én dag og er ren neste dag. Finn andelen dager den er tett. Hvor mye reduseres den hvis maskinen også rengjøres når den er skitten, slik at den er ren neste dag med sannsynlighet 0,5, tett med 0,25 og fortsatt skitten med 0,25?
? Andel tett = 0.142857
? Andel tett med rengjøring = 0.090909
! Strømmen rundt ringen er lik. Med rengjøring går det også en pil fra skitten til ren.
--
**Uten rengjøring.** Opphold: ren 2 dager, skitten 4 dager, tett 1 dag. Andel tett: $\frac17=0{,}143$.

**Med rengjøring.** Fra skitten: tett med 0,25, ren med 0,5, blir med 0,25. Balanse: $\pi_t=0{,}25\pi_s$ og $0{,}5\pi_r=0{,}75\pi_s$, så $\pi_r=1{,}5\pi_s$.

**Normer.** $\pi_s(1{,}5+1+0{,}25)=1$, så $\pi_t=\frac{0{,}25}{2{,}75}=0{,}091$.

**Reduksjonen** er litt over en tredel.
@9.3 E 2 Samme modell, ny historie
Lagermodellen kan brukes om annet enn varer. Beskriv tilstand, «etterspørsel», «påfyll» og kostnader for a) et batteri som lades, b) en blodbank, c) søvn. Hvor passer modellen dårligst?
! Hva tømmes, og når fylles det opp?
--
**a) Batteri.** Tilstand: ladenivå. Etterspørsel: bruk per dag. Påfyll: lading når nivået er under terskelen. Kostnad: slitasje per lading og ulempe ved tomt batteri.

**b) Blodbank.** Tilstand: antall poser. Etterspørsel: operasjoner. Kostnad: innkjøring av ekstra blod og avlyste operasjoner.

**c) Søvn.** Tilstand: hvor uthvilt du er. Påfyll: en lang natt.

**Dårligst** passer c), og delvis b): Blod går ut på dato, så alderen må være med i tilstanden. Søvn kan heller ikke fylles helt opp uansett utgangspunkt.
@10.1 R 3 Hvem er siste i butikken?
Tre kunder er i butikken. Oppholdene er uavhengige og eksponentialfordelte med rate 1, 1 og 2 per kvarter. Finn sannsynligheten for at den raskeste (rate 2) går sist, og forventet tid til butikken er tom.
? P(rate 2 sist) = 0.166667
? Forventet tid = 1.583333
! Den med rate 2 må tape to kappløp på rad.
--
**Sist.** Første kappløp: En av de med rate 1 vinner med $\frac24$. Andre: Den siste med rate 1 vinner over rate 2 med $\frac13$. Til sammen $\frac12\cdot\frac13=\frac16$.

**Forventet maksimum.** $\left(1+1+\frac12\right)-\left(\frac12+\frac13+\frac13\right)+\frac14=2{,}5-1{,}1667+0{,}25=1{,}583$.

**Enhet.** Kvarter, altså omtrent 24 minutter.
@10.1 U 2 Minimum og maksimum
$X\sim\text{Exp}(\lambda)$ og $Y\sim\text{Exp}(\mu)$ er uavhengige. Sant eller usant, med begrunnelse: a) $\min(X,Y)$ er eksponentialfordelt. b) $\max(X,Y)$ er eksponentialfordelt. c) $\min(X,Y)$ og hvem som er minst, er uavhengige. d) $\max-\min$ er uavhengig av $\min$.
! Hukommelsesløsheten ved tidspunktet $\min$.
--
**a) Sant.** $\mathbb P(\min>t)=e^{-(\lambda+\mu)t}$.

**b) Usant.** Tettheten er 0 i $t=0$: Begge må være små.

**c) Sant.** $\mathbb P(X<Y,\min>t)=\frac\lambda{\lambda+\mu}e^{-(\lambda+\mu)t}$, et produkt.

**d) Sant.** Ved $\min$ starter den gjenværende klokka på nytt, uansett når det skjer. Hvem som gjenstår, er også uavhengig av $\min$.
@10.2 S 2 Velg riktig definisjon
Hvilken av de tre beskrivelsene (mellomtider, tilvekster, små tidsrom) er lettest for å a) simulere prosessen, b) finne $\mathbb P(N_3=4,N_5=6)$, c) vise at uttynning gir en ny Poissonprosess, d) finne fordelingen til tidspunktet for første hendelse? Begrunn.
! Hva er gitt, og hva spørres det om?
--
**a) Mellomtider.** Trekk $\text{Exp}(\lambda)$ etter hverandre, og legg sammen.

**b) Tilvekster.** $N_3$ og $N_5-N_3$ er uavhengige og Poissonfordelte.

**c) Små tidsrom.** En hendelse i $[t,t+h]$ som beholdes, har sannsynlighet $\lambda p\,h+o(h)$. Resten følger.

**d) Mellomtider,** der det er definisjonen. Eller tilvekster: $\mathbb P(T_1>t)=\mathbb P(N_t=0)$.
@10.2 T 2 Er dette en Poissonprosess?
Du har telt kunder i 200 femminutters intervaller. Snittet er 3,1 og variansen er 7,8. Hva tyder det på? Nevn to mulige forklaringer og hvordan du ville undersøkt dem.
! Hva er variansen i Poissonfordelingen?
--
**Hva vi venter.** For en Poissonprosess er varians og forventning like. 7,8 mot 3,1 er langt unna.

**Forklaring 1: Raten varierer.** Rushtid og stille perioder gir ekstra varians. Sjekk snittet time for time.

**Forklaring 2: Kunder kommer i grupper.** Da er det en sammensatt prosess. Sjekk om mange ankomster har nesten samme tidspunkt.

**Ikke en forklaring:** tilfeldighet. Med 200 intervaller er usikkerheten i et slikt forhold omtrent 0,1, ikke 1,5.
@10.3 R 2 Tre intervaller
Raten er 1 per time. Finn sannsynligheten for minst én hendelse i hver av de tre første timene, og sannsynligheten for nøyaktig 3 hendelser på de tre timene. Hvilken er størst, og hva krever hver av dem?
? Minst én i hver = 0.252580
? Nøyaktig 3 = 0.224042
! $(1-e^{-1})^3$ og $e^{-3}\frac{27}6$.
--
**Minst én i hver.** $(1-e^{-1})^3=0{,}632^3=0{,}253$.

**Nøyaktig tre.** $e^{-3}\frac{3^3}{3!}=0{,}224$.

**Sammenligning.** Den første er størst, men bare så vidt. Den krever spredning, men tillater mange hendelser. Den andre krever et bestemt antall, men alle kan komme i samme time. Magefølelsen hjelper lite her, så regn først.
@10.3 F 3 Kovariansen som forsvant
En student sier: «$N_2$ og $N_5$ har uavhengige tilvekster, altså er $\operatorname{Cov}(N_2,N_5)=0$.» Raten er 3. Finn feilen, riktig kovarians og $\operatorname{Var}(N_5-2N_2)$.
? Cov = 6
? Var = 15
! $N_5-2N_2=(N_5-N_2)-N_2$.
--
**Feilen.** *Tilvekstene* $N_2$ og $N_5-N_2$ er uavhengige, ikke $N_2$ og $N_5$. Hendelsene i $[0,2]$ teller med i begge.

**Kovariansen.** $\operatorname{Var}(N_2)=6$.

**Variansen.** $\operatorname{Var}(N_5-N_2)+\operatorname{Var}(N_2)=9+6=15$.

**Kontroll.** $15+4\cdot6-4\cdot6=15$ ✓.
@10.4 M 3 Feil i en fabrikk
Varer produseres som en Poissonprosess med rate 120 per time. Hver har feil med 5 %. En kontroll oppdager en feil med 80 %. Finn sannsynligheten for at ingen feilvare slipper gjennom på en time, og forventet antall feilvarer som er oppdaget, når du vet at 2 slapp gjennom.
? P(ingen slipper gjennom) = 0.301194
? Forventet oppdaget = 4.8
! Del i tre typer: uten feil, oppdaget, og sluppet gjennom.
--
**Tre uavhengige strømmer.** Oppdaget: $120\cdot0{,}05\cdot0{,}8=4{,}8$. Sluppet gjennom: $120\cdot0{,}05\cdot0{,}2=1{,}2$ per time.

**Ingen slipper gjennom.** $e^{-1{,}2}=0{,}301$.

**Gitt 2 som slapp gjennom.** Strømmene er uavhengige, så forventet antall oppdagede er fortsatt 4,8.

**Overraskende?** Det er derfor antall oppdagede feil ikke kan brukes til å lese av akkurat hvor mange som slapp gjennom i den samme timen.
@10.4 K 2 Når svikter uttynning?
Lag et eksempel der du beholder halvparten av hendelsene i en Poissonprosess, men det du sitter igjen med, *ikke* er en Poissonprosess. Forklar hvilket krav som er brutt, og gjør om regelen så det blir riktig.
! Valget må ikke avhenge av andre hendelser eller tider.
--
**Eksempel.** Behold en hendelse bare hvis det er mindre enn $m$ siden forrige, der $m$ er medianen til mellomtiden. Da beholdes halvparten.

**Hva som er brutt.** Valget avhenger av mellomtidene, ikke av et uavhengig myntkast. De beholdte kommer i klynger.

**Riktig regel.** Kast en mynt for hver hendelse. Da er resultatet en Poissonprosess med rate $\frac\lambda2$.

**Annet eksempel.** Å beholde annenhver hendelse gir for *jevne* mellomtider.
@10.5 R 3 Ventetid samlet over alle
Passasjerer kommer til en buss med rate 2 per minutt, og bussen går etter 10 minutter. Finn forventet samlet ventetid for alle, og forventet samlet ventetid gitt at det kom nøyaktig 15.
? Samlet = 100
? Gitt 15 = 75
! Gitt antallet er hver ankomst uniform på $[0,10]$.
--
**Én passasjer.** Ankomsten er uniform, så hun venter 5 minutter i snitt.

**Gitt 15.** $15\cdot5=75$ minutter.

**Uten betinging.** $\mathbb E[N]\cdot5=20\cdot5=100$ minutter.

**Generelt.** $\frac{\lambda t^2}2$. Dobbelt så lang tid mellom bussene gir fire ganger så mye samlet ventetid.
@10.5 U 2 Når antallet er kjent
En Poissonprosess har hatt nøyaktig 5 hendelser på $[0,1]$. Sant eller usant: a) Første hendelse er eksponentialfordelt. b) Antall i $[0,\frac12]$ og $(\frac12,1]$ er uavhengige. c) Mellomtidene har samme fordeling. d) Sannsynligheten for at første hendelse er før $\frac12$, er $\frac{31}{32}$.
! Fem uavhengige, uniforme punkter.
--
**a) Usant.** Den er minimum av 5 uniforme: $\mathbb P(J_1>t)=(1-t)^5$.

**b) Usant.** Summen er alltid 5, så de er fullt avhengige.

**c) Sant.** Fem uniforme punkter deler $[0,1]$ i seks biter som alle er fordelt likt (men ikke uavhengig).

**d) Sant.** $1-\left(\frac12\right)^5=\frac{31}{32}$.
@10.6 M 3 Nattbussen
Passasjerer kommer med rate $\lambda(t)=6e^{-t}$ per time, der $t$ er timer etter midnatt. Finn forventet antall i løpet av hele natten ($t$ til uendelig), sannsynligheten for ingen etter kl. 02, og tidspunktet der halvparten i snitt har kommet.
? Forventet antall = 6
? P(ingen etter kl. 02) = 0.443978
? Halvparten etter (timer) = 0.693147
! $\int_t^\infty6e^{-s}ds=6e^{-t}$.
--
**I alt.** $\int_0^\infty6e^{-s}ds=6$.

**Etter kl. 02.** Forventet antall er $6e^{-2}=0{,}812$, så $\mathbb P(\text{ingen})=e^{-0{,}812}=0{,}444$.

**Halvparten.** $1-e^{-t}=\frac12$ gir $t=\ln2=0{,}69$ timer, omtrent kl. 00.42.
@10.6 S 2 To forsikringer med samme forventning
Portefølje A har 100 skader per år i snitt på nøyaktig 10 hver. B har 10 skader på nøyaktig 100 hver. C har 10 skader som er eksponentialfordelte med snitt 100. Sammenlign forventning og standardavvik for årssummen.
? Sd A = 100
? Sd B = 316.227766
? Sd C = 447.213595
! $\operatorname{Var}=\lambda\,\mathbb E[Y^2]$.
--
**Forventning.** 1000 i alle.

**A.** $100\cdot100=10^4$, standardavvik 100.

**B.** $10\cdot10^4=10^5$, standardavvik 316.

**C.** $\mathbb E[Y^2]=2\cdot100^2$: $10\cdot2\cdot10^4=2\cdot10^5$, standardavvik 447.

**Lærdom.** Få og store skader er mer risikable enn mange små. Variasjon i beløpet gjør det enda verre.
@11.1 F 2 Finn feilene i Q
«En celle hviler i snitt 2 timer og deler seg så. Delingen tar i snitt en halv time.» En student skriver $Q=\begin{pmatrix}-2&2\\0{,}5&-0{,}5\end{pmatrix}$ (hvile, deling). Rett matrisen, og finn andelen tid i deling.
? Andel i deling = 0.2
! Raten er den inverse av snittiden.
--
**Feilen.** Studenten har satt inn *tidene* som rater. Snitt 2 timer gir rate $\frac12$, og en halv time gir rate 2.

**Riktig.** $Q=\begin{pmatrix}-0{,}5&0{,}5\\2&-2\end{pmatrix}$.

**Andel.** $\frac{0{,}5}{2+0{,}5}=0{,}2$.

**Studentens matrise** ville gitt 0,8. Radsummene var riktige, så du må også tenke på enhetene.
@11.1 R 2 Fra rater til spørsmål
Fra 1 er ratene 2 til tilstand 2 og 3 til tilstand 3. Finn sannsynligheten for at kjeden fortsatt er i 1 etter 0,2 (uten å ha forlatt den), for at første hopp går til 3, og for at første hopp skjer innen 0,2 *og* går til 3.
? Fortsatt i 1 = 0.367879
? Til 3 = 0.6
? Begge = 0.379272
! Tidspunktet for hoppet og hvor det går, er uavhengige.
--
**Fortsatt i 1.** Samlet rate 5: $e^{-5\cdot0{,}2}=e^{-1}=0{,}368$.

**Til 3.** $\frac35$.

**Begge.** Uavhengige: $(1-e^{-1})\cdot0{,}6=0{,}379$.
@11.2 M 3 Ladestasjonen
En ladestasjon har to plasser. Biler kommer med rate 3 per time og kjører videre hvis begge er opptatt. En lading tar i snitt en halv time. Sett opp ratene med konkurrerende klokker, og finn andelen biler som må kjøre videre.
? Andel = 0.310345
! Rate ned fra 2 er $2\cdot2$.
--
**Klokker.** Ankomst: 3. Hver bil som lader: 2.

**Rater.** $0\to1$: 3. $1\to2$: 3. $1\to0$: 2. $2\to1$: 4.

**Vekter.** $1,\ \frac32,\ \frac32\cdot\frac34=\frac98$. Summen er $\frac{29}8$.

**Andel.** $\frac{9/8}{29/8}=\frac9{29}=0{,}310$, siden bilene ser likevekten (PASTA).
@11.2 E 2 Hvorfor eksponentialfordelte opphold?
Forklar for en medstudent hvorfor oppholdstidene i en Markovkjede i kontinuerlig tid *må* være eksponentialfordelte. Hva kan du gjøre når en virkelig tid, for eksempel en operasjon, tydelig ikke er det?
! Hva skulle kjeden ellers ha husket?
--
**Argumentet.** Markovegenskapen sier at framtiden bare avhenger av nåværende tilstand. Hvor lenge kjeden har vært der, kan ikke bety noe. Da er gjenværende tid fordelt som ved ankomst, og bare eksponentialfordelingen har den egenskapen.

**Når det ikke passer.** Del operasjonen i faser. Tre faser etter hverandre, hver $\text{Exp}$, gir en mer regelmessig tid (Gamma).

**Prisen** er flere tilstander. Alternativt: Bruk fornyelsesteori, som tillater alle fordelinger, men gir færre svar.
@11.3 R 3 Hvor er den etter en stund?
En telefon er ledig eller opptatt. Den blir opptatt med rate 2 og ledig med rate 6 per time. Den er ledig nå. Finn sannsynligheten for at den er opptatt om 10 minutter, og for at den har vært ledig *hele* tiden.
? Opptatt om 10 min = 0.184101
? Ledig hele tiden = 0.716531
! $t=\frac16$.
--
**Opptatt.** $\pi_o=\frac28=0{,}25$: $0{,}25\left(1-e^{-8/6}\right)=0{,}25\cdot0{,}7364=0{,}184$.

**Ledig hele tiden.** $e^{-2/6}=0{,}717$.

**Forskjellen.** Den er ledig om 10 minutter med $0{,}816$. Differansen $0{,}099$ er sannsynligheten for at den har vært opptatt og blitt ledig igjen.
@11.3 S 2 Forover eller bakover?
For kjeden $0\to1\to2\to\dots$ med rate $\lambda$ i hvert steg, skriv foroverligningen for $p_{0n}(t)$ og bakoverligningen. Hvilken er lettest å løse, og hva er svaret?
! Forover: Hvordan kom kjeden til $n$ i det siste øyeblikket?
--
**Forover.** $p_{0n}'=\lambda p_{0,n-1}-\lambda p_{0n}$. Bare $n$ varierer, og vi kan løse for $n=0,1,2,\dots$ etter tur.

**Bakover.** $p_{0n}'=\lambda p_{1n}-\lambda p_{0n}$. Her dukker $p_{1n}$ opp, altså en annen start.

**Lettest.** Forover, siden starten er fast. (Her kunne vi også brukt at $p_{1n}=p_{0,n-1}$.)

**Svaret.** $p_{0n}(t)=e^{-\lambda t}\frac{(\lambda t)^n}{n!}$. Kjeden er en Poissonprosess.
@11.4 R 2 Trafikklyset
Et lys er grønt i snitt 40 sekunder, gult i 5 og rødt i 35, med eksponentialfordelte tider. Finn andelen tid i hver farge, og hvor ofte det blir grønt per time. Trenger svaret at tidene er eksponentialfordelte?
? Andel grønt = 0.5
? Ganger per time = 45
! Hele runden tar 80 sekunder i snitt.
--
**Andeler.** $\frac{40}{80}=0{,}5$, $\frac5{80}=0{,}0625$ og $\frac{35}{80}=0{,}4375$.

**Per time.** $\frac{3600}{80}=45$ ganger.

**Eksponentialfordelt?** Nei. Fornyelsesteoremet gir samme andeler for alle fordelinger med disse snittene. Eksponentialfordelingen trengs bare hvis du vil bruke $Q$ eller finne $P(t)$.
@11.4 U 2 Likevekt i kontinuerlig tid
Sant eller usant, med begrunnelse, for en irredusibel, endelig kjede: a) Kjeden kan ha periode 2. b) Den stasjonære fordelingen er den samme som for hoppkjeden. c) $P(t)\to\pi$ i alle rader. d) Ganger du rad 1 i $Q$ med 2, synker $\pi_1$.
! b) Når er oppholdene like lange?
--
**a) Usant.** $p_{ii}(t)\ge e^{-q_it}>0$ for alle $t$.

**b) Usant.** Bare når alle $q_i$ er like. Ellers må du vekte med oppholdene.

**c) Sant.** Konvergens gjelder alltid her, siden periodisitet ikke finnes.

**d) Sant.** Oppholdene i 1 halveres, mens besøkene er like hyppige.
@11.5 R 3 Kostnad fram til svikt
En maskin er god (rate 0,5 til slitt), slitt (rate 1 til god ved service, rate 0,25 til havari). Drift koster 10 per time i god og 30 i slitt. Finn forventet tid og kostnad fram til havari fra god.
? Tid = 14
? Kostnad = 220
! Bytt ut 1 med kostnaden per time i ligningene.
--
**Tid.** $k_g=2+k_s$ og $k_s=\frac1{1{,}25}+\frac1{1{,}25}k_g=0{,}8+0{,}8k_g$.

**Løs.** $k_g=2{,}8+0{,}8k_g$, så $k_g=14$.

**Kostnad.** $c_g=20+c_s$ og $c_s=0{,}8\cdot30+0{,}8c_g=24+0{,}8c_g$, så $c_g=\frac{44}{0{,}2}=220$.

**Kontroll.** Kjeden er innom slitt $\frac1{0{,}2}=5$ ganger: $5\,(2\cdot10+0{,}8\cdot30)=220$ ✓.
@11.5 F 2 Glemte oppholdstidene
Fra 1 er ratene 4 til 2 og 1 til mål. Fra 2 er raten 5 til 1. En student bruker hoppkjeden og svarer at forventet tid til mål er 9. Hva har hun regnet ut? Finn riktig tid.
? Forventet tid = 1.8
! Hun har regnet antall hopp.
--
**Hva 9 er.** $k_1=1+0{,}8k_2$ og $k_2=1+k_1$ gir $k_1=9$. Det er forventet antall *hopp*.

**Riktig.** Opphold i 1: $\frac15$. Opphold i 2: $\frac15$. $k_1=0{,}2+0{,}8k_2$ og $k_2=0{,}2+k_1$ gir $k_1=1{,}8$.

**Rask vei her.** Alle opphold er 0,2, så svaret er $9\cdot0{,}2=1{,}8$. Det går bare når alle $q_i$ er like.
@11.6 R 3 Uniformisering i tall
$Q=\begin{pmatrix}-1&1\\3&-3\end{pmatrix}$. Velg $\Lambda=4$, finn $\hat P$, og bruk den til å finne $p_{12}(0{,}5)$.
? p̂₁₂ = 0.25
? p₁₂(0,5) = 0.216166
! Hva er spesielt med radene i $\hat P$?
--
**$\hat P$.** $I+\frac Q4=\begin{pmatrix}0{,}75&0{,}25\\0{,}75&0{,}25\end{pmatrix}$.

**Like rader** betyr at kjeden er i likevekt etter første ring.

**Betinge på ringene.** Minst én ring innen 0,5 har sannsynlighet $1-e^{-2}$: $p_{12}=0{,}25(1-e^{-2})=0{,}216$.

**Generelt.** For to tilstander gir $\Lambda=$ summen av ratene alltid like rader.
@11.6 E 3 Eksplosjon for en skeptiker
En medstudent sier: «Hvert opphold er positivt, så det må ta uendelig lang tid å gjøre uendelig mange hopp.» Forklar hvorfor det er galt, med et eksempel med tall. Hvorfor er det umulig i en endelig kjede?
! Zenons paradoks: $\frac12+\frac14+\frac18+\dots$
--
**Feilen.** Uendelig mange positive tall kan ha endelig sum: $\frac12+\frac14+\frac18+\dots=1$.

**Eksempel.** Rate $2^n$ i tilstand $n$. Forventede opphold er $1,\frac12,\frac14,\dots$ med sum 2. Etter omtrent 2 tidsenheter har kjeden gjort uendelig mange hopp.

**Endelig kjede.** Det finnes en største rate $\Lambda$. Hvert opphold er minst $\frac1\Lambda$ i snitt, og summen av uendelig mange slike er uendelig.

**Virkeligheten.** Eksplosjon er et tegn på at modellen har brutt sammen, for eksempel vekst uten ressursgrenser.
@12.1 R 2 Ett rom, mange gjester
Gjester kommer til et selskap med rate 10 per time, og hver går etter en $\text{Exp}$-fordelt tid med snitt 2 timer. Finn fordelingen av antall gjester i likevekt, forventet antall og sannsynligheten for minst 15 (normaltilnærming uten korreksjon).
? Forventet antall = 20
? P(minst 15) = 0.868
! Rate ned fra $n$ er $\frac n2$.
--
**Balanse.** $10\pi_n=\frac{n+1}2\pi_{n+1}$, så $\pi_{n+1}=\frac{20}{n+1}\pi_n$. Det er Poisson(20).

**Forventet antall.** 20, det samme som Littles lov: $10\cdot2$.

**Minst 15.** $\Phi\left(\frac{20-15}{\sqrt{20}}\right)=\Phi(1{,}118)=0{,}868$.
@12.1 K 3 Lag en prosess med to topper
Konstruer en fødsels- og dødsprosess på $\{0,1,2,3,4\}$ der likevekten er størst i 0 og 4 og minst i 2, for eksempel $\pi\propto(4,2,1,2,4)$. Hva kunne den modellere?
! Velg $\mu_n=1$ og løs for $\lambda_{n-1}$.
--
**Forholdene.** $\lambda_n=\mu_{n+1}\frac{\pi_{n+1}}{\pi_n}$. Med alle $\mu_n=1$: $\lambda_0=\frac12$, $\lambda_1=\frac12$, $\lambda_2=2$, $\lambda_3=2$.

**Tolkning.** Under 2 trekkes prosessen ned, og over 2 trekkes den opp. Midten er ustabil.

**Modeller.** Meninger i en gruppe (folk følger flertallet), eller en teknologi der nytten øker med antall brukere.
@12.2 S 3 Én rask eller to trege
Sammenlign M/M/1 med rate 6 og M/M/2 med rate 3 per betjent når $\lambda=3$. Finn $L$ for begge og forventet antall *i kø* (ikke i betjening). Hvem er best for kunden, og hvem gir kortest kø?
? L, én rask = 1
? L, to trege = 1.333333
? Kø, én rask = 0.5
? Kø, to trege = 0.333333
! M/M/2 med $r=\frac12$: $L=\frac{2r}{1-r^2}$.
--
**Én rask.** $\rho=\frac12$: $L=1$, og i kø $L-\rho=0{,}5$.

**To trege.** $L=\frac1{1-0{,}25}=\frac43$. I betjening er det $\frac33=1$ i snitt, så i kø $\frac13$.

**Kunden** er raskest ute med én rask ($W=\frac13$ mot $\frac49$ time).

**Køen** er kortest med to trege: Betjeningen begynner oftere med en gang.

**Lærdom.** «Kortest kø» og «kortest tid» er ikke samme mål.
@12.2 T 2 Tall fra en kafé
En kafé har i snitt 12 gjester inne og 30 nye i timen. Snittbesøket oppgis til 40 minutter. Passer tallene sammen? Hva kan forklare avviket?
? W etter Littles lov (minutter) = 24
! $L=\lambda W$.
--
**Littles lov.** $W=\frac{12}{30}=0{,}4$ time $=24$ minutter. Det er langt fra 40.

**Mulige forklaringer.** Noen av de 30 henter bare kaffe og er ute igjen med en gang. Eller tallet 12 er talt på et stille tidspunkt. Eller 40 minutter gjelder bare dem som sitter.

**Styrken.** Littles lov gjelder uten antakelser om fordelinger. Et avvik betyr at *tallene* ikke måler det samme.
@12.3 R 2 Kantinen
Studenter kommer med rate 50 per time. Alle går gjennom maten ($\mu=60$), og 80 % går så til kassen ($\mu=50$), mens resten har kort og går rett ut. Finn forventet tid i hver kø og samlet snittid for en tilfeldig student.
? Tid mat (min) = 6
? Tid kasse (min) = 6
? Samlet (min) = 10.8
! Raten inn til kassen er $0{,}8\cdot50$.
--
**Mat.** $\frac1{60-50}=0{,}1$ time $=6$ minutter.

**Kasse.** $\lambda=40$: $\frac1{50-40}=6$ minutter.

**Samlet.** $6+0{,}8\cdot6=10{,}8$ minutter.

**Hvorfor er kassekøen M/M/1?** Avgangene fra maten er en Poissonprosess (Burke), og uttynning bevarer det.
@12.3 E 3 Det rare ved Burkes teorem
Burkes teorem sier at avgangene fra en M/M/1-kø er en Poissonprosess med rate $\lambda$, ikke $\mu$. Forklar hvorfor $\mu$ ikke dukker opp, og skisser beviset med en film som spilles baklengs.
! Hva er avgangene når filmen går baklengs?
--
**Hvorfor ikke $\mu$.** Betjenten er ledig en del av tiden. I likevekt må like mange gå ut som inn, og det er $\lambda$.

**Beviset.** Antallet i køen er en fødsels- og dødsprosess i likevekt, altså reversibel. Filmen baklengs er statistisk lik filmen forlengs.

**Koblingen.** Baklengs er en avgang en *ankomst*. Ankomstene er en Poissonprosess med rate $\lambda$. Altså er avgangene det også.

**Følge.** Avgangene før tid $t$ er uavhengige av antallet ved $t$, like overraskende som nyttig for køer i serie.
@12.4 R 2 Ryktet
Et rykte sprer seg: Hver som kjenner det, forteller det til en ny med rate 0,5 per time. Én person vet det nå. Finn forventet antall etter 6 timer, sannsynligheten for at ingen andre vet det etter 2 timer, og forventet tid til 4 vet det.
? Forventet antall = 20.085537
? P(ingen andre) = 0.367879
? Tid til 4 (timer) = 3.666667
! $\frac1{0{,}5}\left(1+\frac12+\frac13\right)$.
--
**Forventning.** $e^{0{,}5\cdot6}=e^3=20{,}1$.

**Ingen andre.** $e^{-0{,}5\cdot2}=e^{-1}=0{,}368$.

**Tid til 4.** Opphold i 1, 2 og 3: $2+1+\frac23=3{,}67$ timer.

**Svakhet.** Modellen antar at alle som får høre det, er nye. I en liten gruppe går spredningen saktere etter hvert.
@12.4 F 3 Snitt av tid eller tid for snittet
«En Yule-prosess med rate 1 har $\mathbb E[X_t]=e^t$. Altså tar det i snitt $\ln10=2{,}30$ å komme fra 1 til 10.» Finn riktig forventet tid, og forklar forskjellen.
? Forventet tid = 2.828968
! Summer oppholdene i tilstand 1 til 9.
--
**Riktig.** $1+\frac12+\dots+\frac19=2{,}829$.

**Feilen.** 2,30 er tiden der *forventningen* er 10. Det er ikke det samme som forventet tid til antallet er 10.

**Hvorfor lengre?** Noen prosesser får en treg start. De trekker opp forventet tid, mens noen få svært raske trekker opp forventet antall.

**For store $n$** er forskjellen omtrent 0,577 (Eulers konstant).
@13.1 R 2 Lyspærene
Pærer har levetid med snitt 1000 timer og standardavvik 200, og byttes når de ryker. Du har 10 pærer. Omtrent hvor sannsynlig er det at de varer i 9000 timer? Hvor mange trenger du for 95 % sikkerhet?
? P(10 pærer holder) = 0.943
? Antall = 11
! $S_{10}$ er omtrent normalfordelt.
--
**Summen.** Forventning 10 000, standardavvik $200\sqrt{10}=632$.

**Sannsynlighet.** $\Phi\left(\frac{1000}{632}\right)=\Phi(1{,}58)=0{,}943$.

**Antall.** 10 gir så vidt under 95 %. Med 11: $\Phi\left(\frac{2000}{663}\right)=\Phi(3{,}02)=0{,}999$. Svar: 11.

**I antall fornyelser.** $\mathbb P(S_{10}\ge9000)$ er det samme som $\mathbb P(N(9000)<10)$, når vi ser bort fra likhet.
@13.1 U 2 Fornyelser
Sant eller usant, med begrunnelse: a) $N(t)\ge n\iff S_n\le t$. b) $N(t)>n\iff S_n<t$. c) $S_{N(t)}\le t$. d) $\mathbb E[N(t)]=\frac t{\mathbb E[\tau]}$ for alle $t$.
! b) Hva må ha skjedd for at det er *mer enn* $n$?
--
**a) Sant.** Minst $n$ har kommet når nummer $n$ har kommet.

**b) Usant.** $N(t)>n$ betyr at nummer $n+1$ er kommet: $S_{n+1}\le t$.

**c) Sant.** Det er tidspunktet for siste fornyelse før eller ved $t$.

**d) Usant.** Det gjelder bare i grensen. Unntaket er Poissonprosessen, der det er nøyaktig.
@13.2 M 3 Forskeren og søknadene
En forsker skriver en søknad i snitt på 2 måneder. Så venter hun i 4 måneder på svar. 30 % innvilges og gir 600 000 kr, og da jobber hun 12 måneder på prosjektet før neste søknad. Finn andelen tid hun bruker på å skrive, og inntekten per måned.
? Andel skriving = 0.208333
? Inntekt per måned = 18750
! Snittlengden på en syklus er $2+4+0{,}3\cdot12$.
--
**Syklus.** $2+4+3{,}6=9{,}6$ måneder.

**Skriving.** $\frac2{9{,}6}=0{,}208$.

**Inntekt.** $\frac{0{,}3\cdot600\,000}{9{,}6}=18\,750$ kr per måned.

**Avhengighet.** Syklusen er lengst når hun får penger. Det er lov: Bare ulike sykluser må være uavhengige.
@13.2 S 2 To reparatører
Reparatør A bruker alltid 5 timer. B bruker 1 time i 90 % av tilfellene og 41 timer ellers. Maskinen går 45 timer i snitt mellom stopp. Sammenlign andelen tid den går. Hvem ville du valgt?
? Andel med A = 0.9
? Andel med B = 0.9
! Hva er snittiden til B?
--
**B i snitt.** $0{,}9\cdot1+0{,}1\cdot41=5$ timer.

**Andelen.** $\frac{45}{50}=0{,}9$ for begge.

**Valget** avhenger av hva et langt stopp koster. Er det dyrt å stå i 41 timer (varer som går ut på dato, kunder som forsvinner), er A best. Teller bare samlet tid, er de like.

**Lærdom.** Langtidsandelen bruker bare forventninger og skjuler risikoen.
@13.3 T 2 Tilfredse passasjerer
Et busselskap melder: «Snittiden mellom bussene er 10 minutter.» En undersøkelse blant ventende passasjerer gir snitt ventetid 9 minutter. Selskapet mener passasjerene overdriver, siden det burde være 5. Hva sier teorien? Finn standardavviket til mellomtiden.
? Standardavvik = 8.944272
! $9=\frac{\mathbb E[\tau^2]}{20}$.
--
**Teorien.** Ventetiden er $\frac{\mathbb E[\tau^2]}{2\mathbb E[\tau]}$, og den er 5 bare når bussene går helt jevnt.

**Andremomentet.** $\mathbb E[\tau^2]=180$, så variansen er $180-100=80$ og standardavviket 8,9.

**Konklusjon.** Begge tallene kan stemme. Bussene kommer svært ujevnt, og passasjerene opplever de lange oppholdene oftest.

**Tiltak.** Jevnere avganger halverer nesten ventetiden uten flere busser.
@13.3 R 3 Hvor lenge har det vart?
Mellomtidene er 2 eller 6 med $\frac12$ hver. Du kommer langt ute i tid på et tilfeldig tidspunkt. Finn sannsynligheten for at intervallet er av den lange typen, forventet tid til neste fornyelse, og sannsynligheten for at du må vente i mer enn 2.
? P(langt) = 0.75
? Forventet ventetid = 2.5
? P(mer enn 2) = 0.5
! Ventetiden har tetthet $\frac{\mathbb P(\tau>x)}{\mathbb E[\tau]}$.
--
**Langt intervall.** $\frac6{2+6}=0{,}75$.

**Forventet ventetid.** $\mathbb E[\tau^2]=\frac{4+36}2=20$, og $\frac{20}{8}=2{,}5$.

**Mer enn 2.** $\frac14\int_2^6\mathbb P(\tau>x)\,dx=\frac14\cdot4\cdot\frac12=0{,}5$.

**Kontroll.** Du må være i et langt intervall (0,75) og i de 4 første av de 6 (⅔): $0{,}5$ ✓.
@14.1 R 2 Skaler riktig
En partikkel har standardavvik 3 mm etter 1 sekund og følger en skalert Brownsk bevegelse $X_t=\sigma B_t$. Finn standardavviket etter 4 og 100 sekunder, og hvor lenge det går før standardavviket er 1 cm.
? Etter 4 s (mm) = 6
? Etter 100 s (mm) = 30
? Tid til 1 cm (s) = 11.111111
! Standardavviket er $3\sqrt t$.
--
**4 s.** $3\cdot2=6$ mm. **100 s.** $3\cdot10=30$ mm.

**1 cm.** $3\sqrt t=10$ gir $t=\frac{100}9=11{,}1$ s.

**Kvadratrotloven.** Dobbelt så langt tar fire ganger så lang tid. Derfor virker diffusjon raskt over små avstander og svært sakte over store.
@14.1 E 2 Fra myntkast til kontinuerlig bane
Forklar hvorfor grensen av stadig raskere myntkast gir normalfordelte verdier, og hvorfor skrittene må krympe som *kvadratroten* av tidssteget. Hva skjer hvis de krymper raskere eller saktere?
! Regn ut variansen ved tid 1.
--
**Normalfordelt.** Posisjonen er en sum av mange uavhengige, små skritt. Sentralgrenseteoremet gir normalfordelingen.

**Variansen ved tid 1.** $\frac1{\Delta t}$ skritt med varians $(\Delta x)^2$ gir $\frac{(\Delta x)^2}{\Delta t}$.

**Kvadratroten** $\Delta x=\sqrt{\Delta t}$ holder den på 1.

**Raskere,** som $\Delta x=\Delta t$: Variansen går mot 0, og partikkelen står stille. **Saktere:** Variansen går mot uendelig, og det finnes ingen grense.
@14.2 R 2 Standardiser tre ganger
Finn $\mathbb P(B_9<-3)$, $\mathbb P(|B_4|<2)$ og $\mathbb P(B_{10}-B_6>1)$ uttrykt ved $\Phi$ og som tall.
? Første = 0.158655
? Andre = 0.682689
? Tredje = 0.308538
! Standardavvikene er 3, 2 og 2.
--
**Første.** $\Phi(-1)=0{,}159$.

**Andre.** $\Phi(1)-\Phi(-1)=0{,}683$.

**Tredje.** Tilveksten er $N(0,4)$: $1-\Phi(0{,}5)=0{,}309$.
@14.2 F 2 Legger sammen standardavvik
En student skriver: «$B_1$ har standardavvik 1 og $B_4$ har 2, så $B_4-B_1$ har standardavvik $2-1=1$, og $B_1+B_4$ har 3.» Finn feilene og de riktige standardavvikene.
? Sd(B₄−B₁) = 1.732051
? Sd(B₁+B₄) = 2.645751
! Regn med varianser og kovarians.
--
**Differansen.** $B_4-B_1$ er en tilvekst på 3 tidsenheter: varians 3, standardavvik $\sqrt3$.

**Summen.** $1+4+2\operatorname{Cov}(B_1,B_4)=5+2=7$, standardavvik $\sqrt7$.

**Feilen.** Standardavvik kan ikke legges sammen eller trekkes fra. For varianser må kovariansen med, eller du kan dele opp i uavhengige tilvekster.
@14.3 R 3 Fyll inn et hull i dataene
En måling følger en Brownsk bevegelse. Ved $t=10$ var den 4, og ved $t=14$ var den 10. Målingen ved $t=11$ mangler. Finn forventning og standardavvik for den, og et intervall som inneholder den med 95 % sannsynlighet.
? Forventning = 5.5
? Standardavvik = 0.866025
! Flytt starten til $t=10$.
--
**Flytt.** $s=1$ og $t=4$ med endring 6: Forventningen er $4+\frac14\cdot6=5{,}5$.

**Varians.** $\frac{1\cdot3}4=0{,}75$, standardavvik 0,866.

**Intervall.** $5{,}5\pm1{,}96\cdot0{,}866$, altså $(3{,}8;\ 7{,}2)$.

**Sammenlign.** Hadde vi bare kjent $t=10$, ville anslaget vært $4\pm1{,}96$.
@14.3 U 2 Kovarians og uavhengighet
Sant eller usant, med begrunnelse: a) $B_s$ og $B_t-B_s$ er uavhengige for $s<t$. b) $B_t$ og $B_s-\frac stB_t$ er uavhengige for $s<t$. c) $B_1$ og $B_2$ er uavhengige gitt $B_{1{,}5}$. d) $\operatorname{Cov}(B_s,B_t)$ kan være negativ.
! For gaussiske variabler er ukorrelert det samme som uavhengig.
--
**a) Sant.** Uavhengige tilvekster.

**b) Sant.** $\operatorname{Cov}\left(B_t,B_s-\frac stB_t\right)=s-\frac st\cdot t=0$, og alt er gaussisk.

**c) Sant.** Markovegenskapen: Gitt nåtiden er fortid og framtid uavhengige.

**d) Usant.** Den er $\min(s,t)\ge0$.
@14.4 M 3 Alarmgrensen
Et signal er støy $B_t$ (t i timer) og utløser alarm ved 3. Finn sannsynligheten for falsk alarm i løpet av 4 timer. Hvor høyt må grensen settes for at den skal være høyst 1 %? Bruk $\Phi(2{,}576)=0{,}995$.
? P(falsk alarm) = 0.133614
? Grense = 5.152
! $2\left(1-\Phi\left(\frac a2\right)\right)$.
--
**Falsk alarm.** $2(1-\Phi(1{,}5))=0{,}134$.

**Grensen.** $2\left(1-\Phi\left(\frac a2\right)\right)=0{,}01$ gir $\frac a2=2{,}576$ og $a=5{,}15$.

**Vanlig feil.** Å bruke $\mathbb P(B_4>a)=0{,}01$ gir $a=4{,}65$. Da er sjansen for alarm *underveis* 2 %.

**Over lengre tid** når støyen alle nivåer. Et system som går døgnet rundt, må nullstille målingen.
@14.4 S 2 Opp eller ut?
Sammenlign for Brownsk bevegelse fra 0: a) forventet tid til 1 når det *ikke* er noen nedre grense, b) forventet tid ut av $(-9,1)$, c) sannsynligheten for å nå 1 før $-9$. Hvordan henger a) og b) sammen?
? b = 9
? c = 0.9
! b) er produktet av avstandene.
--
**b)** $9\cdot1=9$. **c)** $\frac9{10}=0{,}9$.

**a)** Uendelig.

**Sammenhengen.** Med nedre grense $-n$ er tiden $n$. Når $n\to\infty$, blir den uendelig, selv om sannsynligheten $\frac n{n+1}$ for å nå 1 først går mot 1.

**Bildet.** Nesten alltid går det fort. Men de sjeldne banene som går langt ned først, bruker så lang tid at snittet blir uendelig.
@14.5 R 3 Lån eller aksje?
En aksje følger $S_t=100e^{0{,}04t+0{,}2B_t}$. Banken gir 6 % kontinuerlig rente, altså $100e^{0{,}06t}$. Finn forventet verdi av aksjen etter 4 år, og sannsynligheten for at den slår banken.
? Forventet aksje = 127.124915
? P(aksjen best) = 0.420740
! Aksjen er best når $0{,}2B_4>0{,}08$.
--
**Forventet aksje.** $100e^{0{,}16+0{,}08}=127{,}1$. Banken gir $100e^{0{,}24}=127{,}1$. De er like.

**Sannsynlighet.** $0{,}2B_4>0{,}08$ betyr $B_4>0{,}4$: $1-\Phi(0{,}2)=0{,}421$.

**Tolkning.** Samme forventning, men aksjen taper oftere enn den vinner. Gevinstene er til gjengjeld større enn tapene. Dette er en regneoppgave, ikke et råd.
@14.5 T 2 Tolk parameterne
For $S_t=S_0e^{\mu t+\sigma B_t}$ er $\mu=0$ og $\sigma=0{,}3$. En venn sier «uten drift er aksjen like mye verdt i snitt om ti år». Hva er rett om median og forventning? Finn begge etter 10 år når $S_0=100$.
? Median = 100
? Forventning = 156.831219
! $\mathbb E[S_t]=S_0e^{\mu t+\sigma^2t/2}$.
--
**Median.** $100$. Halvparten av banene ender over og halvparten under.

**Forventning.** $100e^{0{,}045\cdot10}=156{,}8$.

**Hva vennen blander.** «Uten drift» gjelder *logaritmen*. En økning med faktor 2 og en reduksjon med faktor 2 er like sannsynlige, men snittet av 200 og 50 er 125, ikke 100.

**For konstant forventning** må $\mu=-\frac{\sigma^2}2=-0{,}045$.
`, 'w');
