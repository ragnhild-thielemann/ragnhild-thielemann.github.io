/* Ekstra quizspørsmål, modul 4–7. Laget for plattformen. */
(function () {
  const R = String.raw; const M = window.STK.quizMore = window.STK.quizMore || {};
  // Roterer svaralternativene med en fast, tekstavhengig forskyvning slik at riktig svar ikke alltid står samme sted.
  const Q = (q, opts, a, expl) => { let h = 7; for (const c of q) h = (h * 31 + c.charCodeAt(0)) % 1000003; const n = opts.length, r = h % n;
    return { q, opts: opts.slice(r).concat(opts.slice(0, r)), a: (a - r + n) % n, expl }; };

  M.m05 = [
    Q(R`Logistisk regresjon tilpasses vanligvis med`, [R`minste kvadrater på 0/1-responsen`, R`maksimum likelihood (Newton–Raphson/IRLS)`, R`momentmetoden`, R`kryssvalidering`], 1, R`Log-likelihooden er konkav og maksimeres iterativt.`),
    Q(R`En koeffisient $\hat\beta_j=-0{,}7$ i logistisk regresjon betyr at én enhets økning i $x_j$`, [R`senker sannsynligheten med 0,7`, R`ganger oddsen med $e^{-0{,}7}\approx0{,}50$`, R`ganger sannsynligheten med 0,5`, R`senker oddsen med 0,7`], 1, R`Log-oddsen endres additivt med $\beta_j$, oddsen multiplikativt med $e^{\beta_j}$.`),
    Q(R`LDA antar at`, [R`$X$ er normalfordelt i hver klasse med felles kovariansmatrise`, R`$X$ er normalfordelt med klassespesifikk kovarians`, R`kovariatene er uavhengige innen klassen`, R`$P(Y\mid X)$ er logistisk og ingenting om $X$`], 0, R`Felles kovarians gjør at kvadratleddene kansellerer og grensen blir lineær.`),
    Q(R`Naiv Bayes antar at`, [R`klassene har lik a priori-sannsynlighet`, R`kovariatene er betinget uavhengige gitt klassen`, R`kovariatene er normalfordelte`, R`grensen er lineær`], 1, R`Klassetettheten blir et produkt av marginale tettheter.`),
    Q(R`Hvor mange parametre estimeres i LDA med $K=3$ klasser og $p=2$?`, [R`8`, R`11`, R`15`, R`6`], 1, R`$K-1=2$ a priori-sannsynligheter, $Kp=6$ forventninger og $p(p+1)/2=3$ i felles kovarians.`),
    Q(R`Hva skjer med logistisk regresjon når klassene er perfekt separerbare?`, [R`Estimatene er eksakte`, R`SME eksisterer ikke; koeffisientene vokser mot uendelig`, R`Den blir identisk med LDA`, R`Den gir en kvadratisk grense`], 1, R`Likelihooden kan alltid økes ved å skalere opp $\beta$.`),
    Q(R`Sensitivitet er`, [R`TN/(TN+FP)`, R`TP/(TP+FN)`, R`TP/(TP+FP)`, R`(TP+TN)/N`], 1, R`Andelen faktiske positive som oppdages (sann positiv rate).`),
    Q(R`Du senker terskelen for å predikere «mislighold» fra 0,5 til 0,2. Hva skjer?`, [R`Sensitiviteten øker, spesifisiteten synker`, R`Begge øker`, R`Sensitiviteten synker, spesifisiteten øker`, R`Ingenting`], 0, R`Flere klassifiseres som positive: flere sanne positive, men også flere falske positive.`),
    Q(R`100 positive, 80 oppdaget; 900 negative, 45 falske positive. Falsk positiv-rate er`, [R`0,045`, R`0,05`, R`0,2`, R`0,36`], 1, R`$45/900=0{,}05$.`),
    Q(R`I samme eksempel er total feilrate`, [R`0,065`, R`0,045`, R`0,2`, R`0,25`], 0, R`$(20+45)/1000$.`),
    Q(R`Et problem med lineær regresjon på en 0/1-respons er at`, [R`den ikke kan estimeres`, R`prediksjonene kan havne utenfor $[0,1]$`, R`den alltid gir dårligere klassifisering enn LDA`, R`den krever normalitet`], 1, R`For to klasser gir den faktisk samme retning som LDA (ESL 4.2), men tolkningen som sannsynlighet bryter sammen.`),
    Q(R`Multinomisk logistisk regresjon med $K$ klasser har hvor mange sett med koeffisienter (med referanseklasse)?`, [R`$K$`, R`$K-1$`, R`1`, R`$K(K-1)/2$`], 1, R`Én klasse er referanse med koeffisienter satt til 0.`),
    Q(R`Hva er det største antallet diskriminantretninger i Fishers LDA med $K$ klasser og $p\ge K$?`, [R`$p$`, R`$K-1$`, R`$K$`, R`1`], 1, R`Klasseforventningene utspenner et rom av dimensjon høyst $K-1$.`),
    Q(R`I LDA øker du a priori-sannsynligheten $\pi_1$. Hva skjer med området der klasse 1 predikeres?`, [R`Det krymper`, R`Det vokser`, R`Det er uendret`, R`Grensen blir kvadratisk`], 1, R`$\log\pi_1$ inngår i $\delta_1(x)$, så klasse 1 vinner i flere punkter.`),
    Q(R`Når er logistisk regresjon å foretrekke fremfor LDA?`, [R`Når klassene er normalfordelte med lik kovarians`, R`Når normalitetsantakelsen er tvilsom`, R`Når $n$ er svært liten og klassene er godt separert`, R`Aldri`], 1, R`Logistisk regresjon modellerer bare $P(Y\mid X)$ og gjør ingen antakelse om fordelingen til $X$.`),
    Q(R`Devians i logistisk regresjon er`, [R`$\sum(y_i-\hat p_i)^2$`, R`$-2\log L$`, R`$\log L$`, R`antall feilklassifiseringer`], 1, R`Brukes til likelihood-ratio-tester mellom nøstede modeller.`),
    Q(R`I IRLS for logistisk regresjon er vektene`, [R`$\hat p_i$`, R`$\hat p_i(1-\hat p_i)$`, R`$1/\hat p_i$`, R`$y_i$`], 1, R`De er variansen til $Y_i$ og diagonalen i Hesse-matrisen.`),
    Q(R`QDA har kvadratisk beslutningsgrense fordi`, [R`klassene har ulike forventninger`, R`hver klasse har sin egen kovariansmatrise`, R`a priori-sannsynlighetene er ulike`, R`den bruker logit`], 1, R`Kvadratleddene $x^T\Sigma_k^{-1}x$ kansellerer ikke.`),
    Q(R`Hva måler AUC?`, [R`Treffsikkerhet ved terskel 0,5`, R`Sannsynligheten for at en tilfeldig positiv får høyere skår enn en tilfeldig negativ`, R`Arealet under precision–recall-kurven`, R`Antall riktige positive`], 1, R`AUC = 1 er perfekt rangering, 0,5 er tilfeldig.`),
    Q(R`Hva er log-oddsen i logistisk regresjon som funksjon av $x$?`, [R`Logistisk`, R`Lineær`, R`Kvadratisk`, R`Eksponentiell`], 1, R`$\log\frac{p}{1-p}=\beta_0+\beta^Tx$.`)
  ];

  M.m06 = [
    Q(R`Stykkevis konstant regresjon med $K$ kuttpunkter har hvor mange parametre?`, [R`$K$`, R`$K+1$`, R`$K+4$`, R`$2K$`], 1, R`Én konstant per intervall.`),
    Q(R`En kubisk regresjonsspline med $K$ indre knuter (inkludert skjæringsledd) har`, [R`$K$ frihetsgrader`, R`$K+4$ frihetsgrader`, R`$4K$ frihetsgrader`, R`$K+2$ frihetsgrader`], 1, R`$4(K+1)$ polynomparametre minus $3K$ kontinuitetsbetingelser.`),
    Q(R`En naturlig kubisk spline med $K$ knuter har`, [R`$K+4$ frihetsgrader`, R`$K$ frihetsgrader`, R`$K-2$ frihetsgrader`, R`$2K$ frihetsgrader`], 1, R`Linearitet utenfor randknutene fjerner 4 frihetsgrader.`),
    Q(R`Hvorfor bruker man naturlige splines?`, [R`De er mer fleksible i endene`, R`De reduserer variansen nær randen`, R`De krever ingen knuter`, R`De interpolerer dataene`], 1, R`Polynomer og vanlige splines har høy varians i endene; lineære haler demper det.`),
    Q(R`Den glattende spline-straffen er`, [R`$\lambda\sum\beta_j^2$`, R`$\lambda\int f''(t)^2dt$`, R`$\lambda\int|f'(t)|dt$`, R`$\lambda K$`], 1, R`Straffer krumning.`),
    Q(R`Effektive frihetsgrader for en glattende spline ligger mellom`, [R`0 og 1`, R`2 og $N$`, R`1 og $p$`, R`$N$ og $2N$`], 1, R`2 når $\lambda\to\infty$ (rett linje), $N$ når $\lambda=0$ (interpolasjon).`),
    Q(R`I den trunkerte potensbasisen $(x-\xi)_+^3$ er hvilken derivert diskontinuerlig i $\xi$?`, [R`Første`, R`Andre`, R`Tredje`, R`Ingen`], 2, R`$f,f',f''$ er kontinuerlige; $f'''$ hopper med $6\theta$.`),
    Q(R`Hva er en ulempe ved polynomregresjon av høy grad?`, [R`Den er ikke lineær i parametrene`, R`Den er global og blir urolig i endene`, R`Den har for få parametre`, R`Den kan ikke tilpasses med minste kvadrater`], 1, R`Én observasjon påvirker hele kurven, og variansen er stor nær randen.`),
    Q(R`Hvor plasserer man vanligvis knutene i en regresjonsspline?`, [R`Jevnt i verdiområdet uansett data`, R`På kvantiler av $x$`, R`I hvert datapunkt`, R`Der residualene er størst`], 1, R`Gir omtrent like mange observasjoner mellom knutene.`),
    Q(R`Egenverdiene til glattematrisen $\bS_\lambda$ for en glattende spline`, [R`er alle lik 1`, R`ligger i $[0,1]$, og de to første er 1`, R`kan være større enn 1`, R`er alle 0 eller 1`], 1, R`Konstante og lineære funksjoner straffes ikke og passerer uendret.`),
    Q(R`Hvilken glatter er en projeksjon ($\bS^2=\bS$)?`, [R`Glattende spline med $\lambda\gt0$`, R`Regresjonsspline med faste knuter`, R`Ridge`, R`Nadaraya–Watson`], 1, R`$\bS=\mathbf B(\mathbf B^T\mathbf B)^{-1}\mathbf B^T$ er en ortogonal projeksjon. De andre krymper.`),
    Q(R`Hvor mange basisfunksjoner har en kubisk spline med 3 indre knuter (inkludert konstanten)?`, [R`3`, R`6`, R`7`, R`12`], 2, R`$K+4=7$: $1,x,x^2,x^3$ og tre trunkerte ledd.`),
    Q(R`En glattende spline med $\lambda=0$ (og ulike $x_i$)`, [R`blir en rett linje`, R`interpolerer dataene`, R`blir et kubisk polynom`, R`er ikke definert`], 1, R`Ingen straff, så RSS kan gjøres 0.`),
    Q(R`LOOCV for en glattende spline kan regnes som`, [R`$\frac1N\sum\big(\frac{y_i-\hat f(x_i)}{1-S_{ii}}\big)^2$`, R`bare ved å tilpasse $N$ ganger`, R`$\frac1N\sum(y_i-\hat f(x_i))^2$`, R`$\tr(\bS)/N$`], 0, R`Lineær glatter, så snarveien gjelder.`),
    Q(R`Hva er en ulempe med trappefunksjoner (<code>cut()</code>)?`, [R`De er ikke lineære i parametrene`, R`De fanger ikke trender innenfor hvert intervall`, R`De kan ikke brukes i GAM`, R`De har for mange parametre`], 1, R`Funksjonen er flat i hvert intervall og hopper ved kuttene.`),
    Q(R`Hvorfor foretrekkes B-splines i praksis fremfor trunkert potensbasis?`, [R`De gir en annen funksjonsklasse`, R`De er numerisk stabile og har lokal støtte`, R`De trenger ingen knuter`, R`De er naturlige splines`], 1, R`Samme funksjonsrom, men designmatrisen er bedre kondisjonert.`),
    Q(R`Glattende spline-løsningen er`, [R`et vilkårlig polynom`, R`en naturlig kubisk spline med knuter i de unike $x_i$`, R`en stykkevis konstant funksjon`, R`en kubisk spline med knuter på kvartilene`], 1, R`Vist i ESL 5.7: blant alle interpolerende funksjoner har den naturlige splinen minst $\int f''^2$.`),
    Q(R`Øker vi $\lambda$ i en glattende spline, skjer det at`, [R`df øker`, R`df synker og kurven blir glattere`, R`kurven går gjennom flere punkter`, R`biasen synker`], 1, R`Mer straff, mindre fleksibilitet: lavere varians, høyere bias.`),
    Q(R`Hvor mange parametre har et kubisk polynom med skjæringsledd?`, [R`3`, R`4`, R`5`, R`6`], 1, R`$\beta_0,\dots,\beta_3$.`),
    Q(R`En kubisk spline er kontinuerlig i knutene, og i tillegg`, [R`bare $f'$`, R`$f'$ og $f''$`, R`$f'$, $f''$ og $f'''$`, R`ingen deriverte`], 1, R`Glatt nok til at knutene ikke er synlige for øyet.`)
  ];

  M.m07 = [
    Q(R`Nadaraya–Watson-estimatet er`, [R`$\sum_iK_\lambda(x_0,x_i)y_i\big/\sum_iK_\lambda(x_0,x_i)$`, R`$\frac1N\sum_iK_\lambda(x_0,x_i)y_i$`, R`$\max_iK_\lambda(x_0,x_i)y_i$`, R`$\sum_iy_i/N$`], 0, R`Et vektet gjennomsnitt med kjernevekter.`),
    Q(R`Epanechnikov-kjernen er $D(t)=$`, [R`$\frac34(1-t^2)$ for $|t|\le1$`, R`$e^{-t^2/2}$`, R`$(1-|t|^3)^3$ for $|t|\le1$`, R`$1$ for $|t|\le1$`], 0, R`Kompakt støtte og optimal i en viss MSE-forstand.`),
    Q(R`Liten båndbredde $\lambda$ gir`, [R`lav bias og høy varians`, R`høy bias og lav varians`, R`lav bias og lav varians`, R`høy bias og høy varians`], 0, R`Få observasjoner i vinduet: tilpasningen følger dataene tett.`),
    Q(R`Hvorfor har Nadaraya–Watson bias ved randen?`, [R`Kjernen er ikke symmetrisk`, R`Nabolaget blir skjevt: bare punkter på én side`, R`$\lambda$ er for stor`, R`Variansen er for høy`], 1, R`Er $f$ stigende ved randen, trekkes estimatet mot verdiene innenfor.`),
    Q(R`Lokal kvadratisk regresjon sammenlignet med lokal lineær`, [R`reduserer bias i områder med krumning, men øker variansen`, R`reduserer både bias og varians`, R`øker bias`, R`er identisk`], 0, R`Høyere grad gir mindre bias (ESL 6.2) og større $\|\ell\|$ (ESL 6.3).`),
    Q(R`Er en kjerneglatter en lineær glatter?`, [R`Ja: $\hat\by=\bS\by$ med vekter som bare avhenger av $x$`, R`Nei, vektene avhenger av $y$`, R`Bare for Gauss-kjernen`, R`Bare for $\lambda\to\infty$`], 0, R`Derfor kan df $=\tr\bS$ og LOOCV-snarveien brukes.`),
    Q(R`Effektive frihetsgrader for en kjerneglatter er`, [R`$\lambda$`, R`$\tr(\bS_\lambda)$`, R`$N\lambda$`, R`$1/\lambda$`], 1, R`Gjør det mulig å sammenligne med splines og polynomer.`),
    Q(R`$k$-NN-vindu med «adaptiv bredde» betyr at`, [R`vinduet er like bredt overalt`, R`vinduet er smalt der dataene er tette og bredt der de er spredte`, R`$k$ varierer`, R`kjernen endrer form`], 1, R`Bredden bestemmes av avstanden til den $k$-te naboen.`),
    Q(R`En fordel med tri-kube-kjernen fremfor Epanechnikov er`, [R`ikke-kompakt støtte`, R`glattere (deriverbar) ved kanten av støtten`, R`at den alltid gir lavere bias`, R`at den ikke trenger båndbredde`], 1, R`$(1-|t|^3)^3$ flater ut mot kanten.`),
    Q(R`Gauss-kjernen har`, [R`kompakt støtte`, R`ikke-kompakt støtte: alle punkter får positiv vekt`, R`vekt 0 for nærmeste nabo`, R`konstant vekt`], 1, R`Vektene blir små, men aldri null.`),
    Q(R`Hvorfor fungerer lokal regresjon dårlig når $p$ er stor?`, [R`Kjernen kan ikke defineres`, R`Forbannelsen ved høy dimensjon: få punkter nær $x_0$`, R`Matrisene blir singulære`, R`Den blir lineær`], 1, R`Vinduet må være stort for å få nok punkter, og da blir biasen stor.`),
    Q(R`I en strukturert kjerne $K_{\lambda,\mathbf A}$ kan matrisen $\mathbf A$ brukes til å`, [R`vekte eller fjerne koordinater`, R`velge $\lambda$`, R`gjøre modellen additiv`, R`fjerne skjæringsleddet`], 0, R`F.eks. gi mindre vekt til variabler som betyr lite.`),
    Q(R`I en modell med varierende koeffisienter (varying coefficient model)`, [R`er koeffisientene konstanter`, R`avhenger koeffisientene av en annen variabel`, R`er modellen ikke-parametrisk i alle variabler`, R`er det ingen skjæringsledd`], 1, R`F.eks. lineær i $X$ med koeffisienter som varierer glatt med tid.`),
    Q(R`En kjernetetthetsestimator er $\hat f(x)=$`, [R`$\frac1{N\lambda}\sum_iK\big(\frac{x-x_i}\lambda\big)$`, R`$\sum_iK(x-x_i)y_i$`, R`$\frac1N\sum_iI(x_i\le x)$`, R`$\max_iK(x-x_i)$`], 0, R`Integrerer til 1 når $K$ gjør det.`),
    Q(R`Kjernetetthetsestimater per klasse kombinert med Bayes' regel gir`, [R`LDA`, R`en ikke-parametrisk klassifikator`, R`logistisk regresjon`, R`$k$-means`], 1, R`$\hat P(G=k\mid x)\propto\hat\pi_k\hat f_k(x)$. Med produktkjerner per variabel blir det en form for naiv Bayes.`),
    Q(R`Lokal likelihood brukes for å`, [R`tilpasse f.eks. logistisk regresjon lokalt rundt $x_0$`, R`estimere $\lambda$`, R`finne kjernen`, R`regne ut df`], 0, R`Hver observasjon vektes med $K_\lambda(x_0,x_i)$ i log-likelihooden.`),
    Q(R`Nadaraya–Watson med $\lambda\to0$ i et datapunkt $x_i$ gir omtrent`, [R`$\bar y$`, R`$y_i$`, R`0`, R`en rett linje`], 1, R`Bare punktet selv får vekt: interpolasjon.`),
    Q(R`Hvordan velges båndbredden i praksis?`, [R`Så liten som mulig`, R`Med kryssvalidering eller GCV`, R`Alltid $\lambda=1$`, R`Slik at treningsfeilen minimeres`], 1, R`Treningsfeilen minimeres av $\lambda\to0$.`),
    Q(R`Hvor mange parametre tilpasses i hver lokal regresjon når den er lokal lineær i $\R^p$?`, [R`1`, R`$p$`, R`$p+1$`, R`$(p+1)(p+2)/2$`], 2, R`Skjæringsledd pluss én helning per koordinat.`),
    Q(R`Hva er hovedforskjellen mellom kjerneglatting og glattende splines?`, [R`Bare kjerneglatting er lineær`, R`Kjerneglatting tilpasser lokalt rundt hvert $x_0$; splines tilpasser én global funksjon med straff`, R`Splines kan ikke ha frihetsgrader`, R`Kjerneglatting krever knuter`], 1, R`Begge er lineære glattere og kan gi svært like kurver.`)
  ];

  M.m08 = [
    Q(R`En additiv modell har formen`, [R`$\alpha+\sum_jf_j(X_j)$`, R`$f(X_1,\dots,X_p)$ vilkårlig`, R`$\prod_jf_j(X_j)$`, R`$\alpha+\sum_{j,k}f_{jk}(X_j,X_k)$`], 0, R`Ingen interaksjoner med mindre de legges til eksplisitt.`),
    Q(R`Hvorfor krever man $\sum_if_j(x_{ij})=0$ i en GAM?`, [R`For identifiserbarhet: ellers kan konstanter flyttes mellom $\alpha$ og $f_j$`, R`For å redusere varians`, R`For at backfitting skal være raskere`, R`Det kreves ikke`], 0, R`Da blir $\hat\alpha=\bar y$.`),
    Q(R`I en logistisk GAM er linkfunksjonen`, [R`identitet`, R`logit`, R`log`, R`probit alltid`], 1, R`$\log\frac{p}{1-p}=\alpha+\sum f_j(X_j)$.`),
    Q(R`I et regresjonstre velges hver splitt slik at`, [R`antall blader minimeres`, R`summen av RSS i de to nye regionene minimeres`, R`Gini-indeksen maksimeres`, R`regionene blir like store`], 1, R`Grådig søk over alle variabler og splittpunkter.`),
    Q(R`Hvor mange mulige splittpunkter har en kontinuerlig variabel med $N$ ulike verdier?`, [R`$N$`, R`$N-1$`, R`$2^{N-1}-1$`, R`$\log_2N$`], 1, R`Ett mellom hvert par av sorterte naboverdier.`),
    Q(R`Hvor mange binære splitter finnes for en uordnet kategorisk variabel med $q$ nivåer?`, [R`$q-1$`, R`$2^{q-1}-1$`, R`$q^2$`, R`$q!$`], 1, R`Alle måter å dele nivåene i to ikke-tomme grupper.`),
    Q(R`Kostnadskompleksitetskriteriet er`, [R`$\sum_m\text{RSS}_m+\alpha|T|$`, R`$\sum_m\text{RSS}_m-\alpha|T|$`, R`$\alpha\sum_m\text{RSS}_m$`, R`$|T|/\alpha$`], 0, R`$|T|$ er antall blader.`),
    Q(R`Med $\alpha=0$ i kostnadskompleksitets-beskjæring får man`, [R`roten alene`, R`det fullt utvokste treet $T_0$`, R`et tre med to blader`, R`ingen løsning`], 1, R`Ingen straff for størrelse.`),
    Q(R`Hvorfor sies det at trær har høy varians?`, [R`De er lineære`, R`En liten endring i dataene kan gi et helt annet tre`, R`De har få parametre`, R`De bruker bootstrap`], 1, R`Den hierarkiske strukturen gjør at en endret toppsplitt forplanter seg nedover.`),
    Q(R`Entropien for en node med 50/50 fordeling på to klasser (naturlig log) er`, [R`0,5`, R`$\log2\approx0{,}693$`, R`1`, R`0`], 1, R`$-2\cdot\frac12\log\frac12=\log2$.`),
    Q(R`Gini-indeksen for en node med andelene (0,8; 0,2) er`, [R`0,2`, R`0,32`, R`0,16`, R`0,5`], 1, R`$\sum_kp_k(1-p_k)=2\cdot0{,}8\cdot0{,}2=0{,}32$.`),
    Q(R`Feilklassifikasjonsraten i samme node er`, [R`0,2`, R`0,32`, R`0,8`, R`0,5`], 0, R`$1-\max_kp_k$.`),
    Q(R`Hvordan håndterer CART manglende verdier?`, [R`Observasjonen fjernes alltid`, R`Med surrogatsplitter`, R`Med imputering av median`, R`Det går ikke`], 1, R`En surrogatsplitt på en annen variabel etterligner den primære splitten.`),
    Q(R`Hvilken sammenheng er vanskelig for et tre å representere effektivt?`, [R`$Y=\mathbb 1(X_1\gt0)$`, R`En additiv sammenheng som $Y=X_1+X_2$`, R`En interaksjon mellom to terskler`, R`En konstant`], 1, R`Hver glatt additiv komponent må tilnærmes med mange trappetrinn i begge variabler.`),
    Q(R`Et tre med dybde $d$ har høyst hvor mange blader?`, [R`$d$`, R`$2d$`, R`$2^d$`, R`$d^2$`], 2, R`Hvert nivå kan doble antall noder.`),
    Q(R`Treet splitter på $x\lt3$ (venstre blad: 2). Til høyre splitter det på $x\lt6$ (blader 5 og 9). Prediksjonen for $x=4{,}5$ er`, [R`2`, R`5`, R`9`, R`5,33`], 1, R`$x\ge3$ og $x\lt6$.`),
    Q(R`I et klassifikasjonstre er prediksjonen i et blad`, [R`gjennomsnittet av $x$`, R`flertallsklassen blant treningsobservasjonene i bladet`, R`klassen med flest observasjoner totalt`, R`tilfeldig`], 1, R`Andelene i bladet gir også sannsynlighetsestimater.`),
    Q(R`Hvordan velges $\alpha$ (treets størrelse) vanligvis?`, [R`Slik at treningsfeilen minimeres`, R`Med kryssvalidering`, R`$\alpha=1$`, R`Ved å vokse til hvert blad har én observasjon`], 1, R`Treningsfeilen minimeres alltid av det største treet.`),
    Q(R`Backfitting-algoritmen for GAM`, [R`tilpasser alle $f_j$ samtidig med én matriseinvers`, R`oppdaterer én $f_j$ om gangen ved å glatte partielle residualer`, R`bruker bootstrap`, R`krever trær`], 1, R`$f_j\leftarrow S_j\big[\{y_i-\hat\alpha-\sum_{k\ne j}\hat f_k(x_{ik})\}\big]$, gjentatt til konvergens.`),
    Q(R`Hvilket utsagn om trær er riktig?`, [R`Trær krever standardiserte kovariater`, R`Trær fanger interaksjoner automatisk`, R`Trær er lineære glattere`, R`Trær har lav varians`], 1, R`En splitt på $X_2$ under en splitt på $X_1$ er en interaksjon. Monotone transformasjoner av $X$ endrer ikke treet.`)
  ];
})();
