/* Ekstra quizspørsmål, modul 8–11. Laget for plattformen. */
(function () {
  const R = String.raw; const M = window.STK.quizMore = window.STK.quizMore || {};
  // Roterer svaralternativene med en fast, tekstavhengig forskyvning slik at riktig svar ikke alltid står samme sted.
  const Q = (q, opts, a, expl) => { let h = 7; for (const c of q) h = (h * 31 + c.charCodeAt(0)) % 1000003; const n = opts.length, r = h % n;
    return { q, opts: opts.slice(r).concat(opts.slice(0, r)), a: (a - r + n) % n, expl }; };

  M.m09 = [
    Q(R`Bagging står for`, [R`backward aggregation`, R`bootstrap aggregation`, R`bagged gradient`, R`balanced grouping`], 1, R`Tilpass modellen på $B$ bootstrap-utvalg og ta gjennomsnittet (eller flertallsstemme).`),
    Q(R`Bagging hjelper mest for metoder som`, [R`har lav varians og høy bias`, R`har høy varians og lav bias, som dype trær`, R`er lineære`, R`er forventningsrette`], 1, R`Gjennomsnitt reduserer varians, men ikke bias.`),
    Q(R`Hva skjer om man bagger lineær regresjon (minste kvadrater)?`, [R`Stor forbedring`, R`Lite eller ingenting endres`, R`Modellen blir ikke-lineær`, R`Variansen øker`], 1, R`Minste kvadrater er stabil og lineær i dataene, så bootstrap-gjennomsnittet ligger nær originalen.`),
    Q(R`En gitt observasjon er out-of-bag for omtrent hvilken andel av trærne?`, [R`0,632`, R`0,368`, R`0,5`, R`0,1`], 1, R`$(1-1/N)^N\to e^{-1}\approx0{,}368$.`),
    Q(R`Standardvalget for $m$ i random forests for regresjon er`, [R`$\sqrt p$`, R`$p/3$`, R`$p$`, R`1`], 1, R`For klassifikasjon er standarden $\sqrt p$.`),
    Q(R`Random forest med $m=p$ er`, [R`boosting`, R`bagging av trær`, R`et enkelt tre`, R`$k$-NN`], 1, R`Alle variablene vurderes i hver splitt.`),
    Q(R`Permutasjonsviktighet for en variabel måles som`, [R`antall ganger variabelen brukes`, R`økningen i OOB-feil når variabelens verdier permuteres`, R`koeffisienten i en lineær modell`, R`korrelasjonen med $y$`], 1, R`Bryter sammenhengen mellom variabelen og responsen og ser hvor mye det koster.`),
    Q(R`Trærne i en random forest er vanligvis`, [R`stubber`, R`grodd dype og ikke beskåret`, R`beskåret med CV`, R`lineære`], 1, R`Lav bias per tre; variansen tas av gjennomsnittet.`),
    Q(R`Med $\rho=0{,}5$, $\sigma^2=1$ og $B=100$ trær er variansen til gjennomsnittet`, [R`0,01`, R`0,505`, R`0,5`, R`1`], 1, R`$\rho\sigma^2+\frac{1-\rho}B\sigma^2=0{,}5+0{,}005$.`),
    Q(R`Hvordan kombinerer bagging klassifikasjonstrær?`, [R`Bare det beste treet brukes`, R`Flertallsstemme eller gjennomsnitt av sannsynligheter`, R`Median av klassene`, R`Det siste treet brukes`], 1, R`Gjennomsnitt av sannsynligheter gir ofte litt lavere varians.`),
    Q(R`Når kan random forest med liten $m$ gjøre det dårlig?`, [R`Når alle variablene er relevante`, R`Når det er mange støyvariabler og få relevante`, R`Når $N$ er stor`, R`Aldri`], 1, R`Sjansen for at en relevant variabel er blant de $m$ kandidatene i en splitt blir liten.`),
    Q(R`Hvor mange ulike observasjoner inneholder et bootstrap-utvalg i forventning?`, [R`$N$`, R`ca. $0{,}632N$`, R`ca. $0{,}368N$`, R`$N/2$`], 1, R`Resten er duplikater.`),
    Q(R`Hva skjer med biasen når man bagger trær?`, [R`Den reduseres kraftig`, R`Den er omtrent den samme som for ett tre`, R`Den øker kraftig`, R`Den blir null`], 1, R`Gevinsten kommer fra redusert varians.`),
    Q(R`Hva tapes ved bagging sammenlignet med ett tre?`, [R`Prediksjonsevne`, R`Tolkbarhet`, R`Evnen til å fange interaksjoner`, R`Evnen til å håndtere kategoriske variabler`], 1, R`Gjennomsnittet av hundrevis av trær kan ikke tegnes som ett tre. Variabelviktighet erstatter delvis tolkningen.`),
    Q(R`Hvilken metode kan enkelt kjøres parallelt?`, [R`Boosting`, R`Bagging og random forests`, R`Backfitting`, R`Forlengs seleksjon`], 1, R`Trærne er uavhengige av hverandre; boosting er sekvensiell.`),
    Q(R`Hvorfor reduserer et lite $m$ korrelasjonen mellom trærne?`, [R`Trærne får færre observasjoner`, R`En sterk variabel kan ikke dominere toppsplitten i alle trær`, R`Trærne blir grunnere`, R`Bootstrap fjernes`], 1, R`I bagging ville alle trær ofte startet med samme sterke variabel og blitt like.`),
    Q(R`Hva er OOB-feilen et estimat av?`, [R`Treningsfeilen`, R`Testfeilen (omtrent som kryssvalidering)`, R`Bayes-feilen`, R`Biasen`], 1, R`Hver observasjon predikeres bare av trær som ikke så den.`),
    Q(R`Hvordan beregnes RSS/Gini-basert variabelviktighet i random forests?`, [R`Total reduksjon i RSS (eller Gini) fra splitter på variabelen, summert over trærne`, R`Koeffisientens størrelse`, R`Antall blader`, R`Korrelasjonen med andre variabler`], 0, R`Kan være skjev mot variabler med mange mulige splittpunkter.`),
    Q(R`Hva skjer om du øker $B$ fra 500 til 5000 i en random forest?`, [R`Overtilpasning`, R`Omtrent samme feil, litt mindre Monte Carlo-støy`, R`Biasen øker`, R`Variansen øker`], 1, R`Feilen stabiliserer seg; flere trær koster bare regnetid.`),
    Q(R`Random forest med $m=1$ betyr at`, [R`bare én observasjon brukes per tre`, R`splittvariabelen velges helt tilfeldig i hver node`, R`hvert tre har ett blad`, R`det er bagging`], 1, R`Bare splittpunktet optimeres; trærne blir svært ulike.`)
  ];

  M.m10 = [
    Q(R`Boosting bygger modellen`, [R`parallelt av uavhengige trær`, R`sekvensielt, der hvert nytt tre retter opp det de forrige bommet på`, R`ved å velge ett beste tre`, R`ved bootstrap`], 1, R`Hvert steg tilpasses residualer eller omvektede data.`),
    Q(R`Mindre læringsrate $\nu$ i boosting betyr at`, [R`færre trær trengs`, R`flere trær trengs, men ofte bedre generalisering`, R`modellen blir lineær`, R`trærne blir dypere`], 1, R`Langsom læring krymper hvert bidrag.`),
    Q(R`Gradient boosting tilpasser hvert tre til`, [R`$y_i$`, R`de negative gradientene (pseudo-residualene) av tapet`, R`tilfeldige vekter`, R`bootstrap-utvalg`], 1, R`For kvadratisk tap er de vanlige residualer $y_i-f(x_i)$.`),
    Q(R`For absolutt tap $|y-f|$ er den negative gradienten`, [R`$y-f$`, R`$\text{sign}(y-f)$`, R`$(y-f)^2$`, R`0`], 1, R`Derfor er absolutt tap mer robust mot uteliggere.`),
    Q(R`I AdaBoost, hvordan oppdateres vektene til feilklassifiserte observasjoner?`, [R`De ganges med $e^{\alpha_m}$`, R`De settes til 0`, R`De halveres`, R`De endres ikke`], 0, R`$w_i\leftarrow w_i\exp(\alpha_mI(y_i\ne G_m(x_i)))$.`),
    Q(R`Hvis $\text{err}_m=0{,}5$ i AdaBoost, er $\alpha_m=$`, [R`0`, R`1`, R`$\log2$`, R`$\infty$`], 0, R`$\alpha_m=\log\frac{1-0{,}5}{0{,}5}=0$: klassifikatoren er ikke bedre enn tilfeldig.`),
    Q(R`Hvis $\text{err}_m=0{,}25$, er $\alpha_m=\log\frac{1-\text{err}_m}{\text{err}_m}$ lik`, [R`$\log3\approx1{,}10$`, R`$\log4$`, R`0,75`, R`$\log\frac13$`], 0, R`$0{,}75/0{,}25=3$.`),
    Q(R`Trær med dybde (interaction depth) $d=2$ i boosting tillater`, [R`bare additive effekter`, R`opptil toveis interaksjoner`, R`vilkårlige interaksjoner`, R`bare lineære effekter`], 1, R`Hvert tre bruker høyst to variabler langs en sti.`),
    Q(R`Stokastisk gradient boosting betyr at`, [R`hvert tre tilpasses på et tilfeldig delutvalg av dataene`, R`læringsraten er tilfeldig`, R`responsen permuteres`, R`trærne velges tilfeldig`], 0, R`Typisk halvparten av dataene per iterasjon; reduserer varians og regnetid.`),
    Q(R`Hvordan velges antall trær $M$ i boosting?`, [R`Så mange som mulig`, R`Med kryssvalidering eller tidlig stopp`, R`$M=\sqrt p$`, R`$M=N$`], 1, R`For mange trær gir overtilpasning.`),
    Q(R`Hvorfor er eksponentielt tap sårbart for feilmerkede data?`, [R`Det er ikke deriverbart`, R`Tapet vokser eksponentielt med negativ margin, så feilmerkede punkter får enorm vekt`, R`Det ignorerer feilklassifiserte punkter`, R`Det er begrenset`], 1, R`Binomial devians vokser bare lineært for store negative marginer.`),
    Q(R`Populasjonsminimum for eksponentielt tap $\E e^{-Yf(x)}$ er`, [R`$\Pr(Y=1\mid x)$`, R`$\frac12\log\frac{\Pr(Y=1\mid x)}{\Pr(Y=-1\mid x)}$`, R`$\log\frac{\Pr(Y=1\mid x)}{\Pr(Y=-1\mid x)}$`, R`$\text{sign}(\Pr(Y=1\mid x)-0{,}5)$`], 1, R`Halve log-oddsen (ESL 10.2).`),
    Q(R`Startverdien $f_0$ i gradient boosting med kvadratisk tap er`, [R`0`, R`$\bar y$`, R`medianen av $y$`, R`$\max y$`], 1, R`Konstanten som minimerer $\sum(y_i-c)^2$.`),
    Q(R`Startverdien $f_0$ med absolutt tap er`, [R`$\bar y$`, R`medianen av $y$`, R`0`, R`modusen`], 1, R`Konstanten som minimerer $\sum|y_i-c|$.`),
    Q(R`I xgboost er parameteren <code>eta</code>`, [R`antall trær`, R`læringsraten (krympingen)`, R`maks dybde`, R`andel variabler per tre`], 1, R`Tilsvarer $\nu$ i ESL og <code>shrinkage</code> i <code>gbm</code>.`),
    Q(R`Hva viser et partielt avhengighetsplott?`, [R`Residualene`, R`Den marginale effekten av én variabel, midlet over de andre`, R`Treets struktur`, R`OOB-feilen`], 1, R`$\bar f_S(x_S)=\frac1N\sum_if(x_S,x_{iC})$.`),
    Q(R`Marginen $yf(x)$ (med $y\in\{-1,1\}$) er positiv når`, [R`observasjonen er feilklassifisert`, R`observasjonen er riktig klassifisert`, R`$f(x)=0$`, R`$y=1$`], 1, R`Fortegnet til $f$ samsvarer med $y$.`),
    Q(R`Kan boosting overtilpasse når $M$ øker?`, [R`Nei, aldri`, R`Ja, i motsetning til random forests`, R`Bare med stubber`, R`Bare med $\nu=1$`], 1, R`Derfor må $M$ velges med CV.`),
    Q(R`Relativ viktighet av en variabel i boostede trær er`, [R`antall trær`, R`summen av kvadrerte forbedringer fra splitter på variabelen, midlet over trærne`, R`koeffisienten i $f_0$`, R`korrelasjonen med $y$`], 1, R`Skaleres ofte så den største er 100.`),
    Q(R`Boosting med kvadratisk tap og små steg ligner mest på`, [R`random forests`, R`forlengs trinnvis regresjon på residualer (jf. lasso-stien)`, R`$k$-NN`, R`PCA`], 1, R`Små skritt langs residualene gir en sti som minner om lasso-stien.`)
  ];

  M.m11 = [
    Q(R`Sigmoid-funksjonen er $\sigma(v)=$`, [R`$\max(0,v)$`, R`$1/(1+e^{-v})$`, R`$\tanh v$`, R`$e^v$`], 1, R`Går fra 0 til 1, med $\sigma(0)=\frac12$.`),
    Q(R`ReLU er`, [R`$1/(1+e^{-z})$`, R`$\max(0,z)$`, R`$|z|$`, R`$z^2$`], 1, R`Enkel og gir ikke-mettede gradienter for positive $z$.`),
    Q(R`Hvor mange vekter har et nett med $p=10$ inndata, ett skjult lag med $M=5$ enheter og én utgang (med konstantledd)?`, [R`55`, R`61`, R`56`, R`50`], 1, R`$M(p+1)+(M+1)=55+6$.`),
    Q(R`Utgangsaktivering for klassifikasjon med $K$ klasser er typisk`, [R`identitet`, R`softmax`, R`ReLU`, R`trappefunksjon`], 1, R`Gir positive sannsynligheter som summerer til 1.`),
    Q(R`Typisk tapsfunksjon for klassifikasjon med nevrale nett er`, [R`kvadratisk tap`, R`kryssentropi`, R`absolutt tap`, R`hinge-tap`], 1, R`Negativ multinomisk log-likelihood.`),
    Q(R`Tilbakepropagering er en effektiv anvendelse av`, [R`kjerneregelen for derivasjon`, R`Bayes' regel`, R`sentralgrenseteoremet`, R`Newtons metode`], 0, R`Feilene forplantes bakover lag for lag.`),
    Q(R`Gradientnedstigning oppdaterer vektene som`, [R`$\beta\leftarrow\beta+\gamma\nabla R$`, R`$\beta\leftarrow\beta-\gamma\nabla R$`, R`$\beta\leftarrow\nabla R$`, R`$\beta\leftarrow\beta/\gamma$`], 1, R`Steg i retning av bratteste nedgang; $\gamma$ er læringsraten.`),
    Q(R`Stokastisk gradientnedstigning bruker`, [R`hele datasettet i hvert steg`, R`et tilfeldig minibatch i hvert steg`, R`ingen gradienter`, R`Hesse-matrisen`], 1, R`Billigere steg og støy som kan hjelpe ut av dårlige områder.`),
    Q(R`En epoke er`, [R`ett gradientsteg`, R`én gjennomgang av alle treningsdataene`, R`ett skjult lag`, R`én kryssvalideringsfold`], 1, R`Med minibatcher av størrelse $b$ er det $N/b$ steg per epoke.`),
    Q(R`Dropout betyr at`, [R`observasjoner fjernes permanent`, R`tilfeldige enheter settes til null under trening`, R`lag fjernes`, R`læringsraten settes til null`], 1, R`En form for regularisering som hindrer samtilpasning av enheter.`),
    Q(R`Tidlig stopp (early stopping) regulariserer fordi`, [R`vektene ikke rekker å vokse seg store`, R`nettet får færre lag`, R`dataene blir færre`, R`tapet blir konveks`], 0, R`Med små startvekter tilsvarer det omtrent krymping mot en lineær modell.`),
    Q(R`Hvorfor bør inndata standardiseres før trening?`, [R`Det kreves av softmax`, R`Det gir sammenlignbar skala for vektene og bedre optimering`, R`Det fjerner behovet for regularisering`, R`Det gjør tapet konvekst`], 1, R`Ellers fungerer felles startvekter og straff dårlig.`),
    Q(R`Hva sier ESL om antall skjulte enheter?`, [R`Bruk så få som mulig`, R`Det er bedre med for mange enheter og regularisering enn for få`, R`Antallet må være lik $p$`, R`Én enhet er nok`], 1, R`For få enheter gir for lite fleksibilitet; for mange kan styres med weight decay.`),
    Q(R`Hvorfor kjører man ofte trening fra flere startverdier?`, [R`Tapet er ikke-konvekst med mange lokale minima`, R`For å få flere parametre`, R`Fordi gradienten ikke finnes`, R`For å regne ut df`], 0, R`Velg beste løsning, eller ta gjennomsnittet av prediksjonene.`),
    Q(R`I et konvolusjonslag gir delte vekter`, [R`flere parametre`, R`langt færre parametre og translasjonsinvarians`, R`et lineært nett`, R`ingen ikke-linearitet`], 1, R`Samme filter brukes over hele bildet.`),
    Q(R`Pooling-lag i et CNN`, [R`øker antall parametre`, R`reduserer den romlige dimensjonen`, R`er alltid lineære`, R`legger til kanaler`], 1, R`F.eks. maks over $2\times2$-blokker.`),
    Q(R`Den universelle approksimasjonsegenskapen sier at`, [R`et nett alltid finner globalt minimum`, R`ett skjult lag med nok enheter kan tilnærme enhver kontinuerlig funksjon på et kompakt område`, R`dype nett alltid er bedre`, R`nett ikke kan overtilpasse`], 1, R`Sier ingenting om hvor mange enheter eller data som trengs.`),
    Q(R`Den deriverte av sigmoid er`, [R`$\sigma(v)$`, R`$\sigma(v)(1-\sigma(v))$`, R`$1-\sigma(v)$`, R`$e^{-v}$`], 1, R`Maksimum $\frac14$ i $v=0$.`),
    Q(R`«Forsvinnende gradienter» med sigmoid skyldes at`, [R`sigmoid er lineær`, R`den deriverte er nær 0 når enheten er mettet`, R`læringsraten er for stor`, R`det er for få data`], 1, R`Produkter av små deriverte gjennom mange lag blir svært små.`),
    Q(R`Hvor mange parametre har et nett med 4 inndata, to skjulte lag med 2 og 3 enheter og én utgang?`, [R`20`, R`23`, R`24`, R`17`], 1, R`$(4+1)2+(2+1)3+(3+1)1=10+9+4$.`)
  ];

  M.m12 = [
    Q(R`K-means minimerer`, [R`mellomklynge-variasjonen`, R`summen av kvadrerte avstander til klyngesentroidene`, R`antall klynger`, R`maksimal avstand i hver klynge`], 1, R`$\sum_k\sum_{i\in C_k}\|x_i-\bar x_k\|^2$.`),
    Q(R`Hvorfor kjører man K-means fra flere tilfeldige starter?`, [R`For å finne riktig $K$`, R`Algoritmen finner bare lokale minima`, R`For å standardisere`, R`Det trengs ikke`], 1, R`Velg løsningen med lavest målfunksjon.`),
    Q(R`En fordel med hierarkisk klustring er at`, [R`man ikke må velge $K$ på forhånd`, R`den alltid gir sfæriske klynger`, R`den er raskere enn K-means for store $N$`, R`den ikke trenger et avstandsmål`], 0, R`Dendrogrammet kan kuttes i ønsket høyde.`),
    Q(R`Fullstendig kobling (complete linkage) bruker`, [R`minste parvise avstand`, R`største parvise avstand`, R`avstand mellom sentroider`, R`gjennomsnittlig avstand`], 1, R`Gir kompakte klynger.`),
    Q(R`Gjennomsnittlig kobling (average linkage) bruker`, [R`største avstand`, R`gjennomsnittet av alle parvise avstander mellom klyngene`, R`avstanden mellom medianer`, R`minste avstand`], 1, R`Et kompromiss mellom enkel og fullstendig.`),
    Q(R`Hvilken kobling kan gi inversjoner i dendrogrammet?`, [R`Enkel`, R`Fullstendig`, R`Sentroide`, R`Gjennomsnittlig`], 2, R`To klynger kan slås sammen i lavere høyde enn en tidligere sammenslåing.`),
    Q(R`Hva betyr høyden der to grener smelter sammen i et dendrogram?`, [R`Antall observasjoner`, R`Ulikheten mellom de to klyngene som slås sammen`, R`Rekkefølgen på dataene`, R`Ingenting`], 1, R`Lav høyde betyr like klynger.`),
    Q(R`Kan man konkludere med at to blader som står ved siden av hverandre i dendrogrammet er like?`, [R`Ja, alltid`, R`Nei, bare høyden der de smelter sammen sier noe`, R`Ja, hvis de har samme farge`, R`Bare med enkel kobling`], 1, R`Grenene kan roteres fritt.`),
    Q(R`Hvorfor er skalering av variablene viktig før klustring?`, [R`Avstandene domineres ellers av variabler med stor skala`, R`K-means krever normalitet`, R`For å få ortogonale klynger`, R`Det er ikke viktig`], 0, R`Avhenger av problemet: noen ganger er den opprinnelige skalaen meningsfull.`),
    Q(R`Korrelasjonsbasert avstand grupperer observasjoner som`, [R`har like nivåer`, R`har lik form på profilen, uavhengig av nivå`, R`ligger nær hverandre i euklidsk avstand`, R`har like mange nuller`], 1, R`Nyttig f.eks. for kunder med likt handlemønster men ulikt volum.`),
    Q(R`Hvilken metode brukes til å velge $K$?`, [R`Minimere $W_K$`, R`Gap-statistikk eller «albuen» i $W_K$`, R`Maksimere $K$`, R`$K=\sqrt N$ alltid`], 1, R`$W_K$ avtar alltid med $K$, så rent minimum gir $K=N$.`),
    Q(R`Grensene mellom K-means-klyngene er`, [R`lineære (Voronoi-celler)`, R`kvadratiske`, R`sirkler`, R`vilkårlige`], 0, R`Hver observasjon går til nærmeste sentroide.`),
    Q(R`Hvorfor er K-medoids mer robust enn K-means?`, [R`Den bruker flere klynger`, R`Senteret er en faktisk observasjon og kan bruke andre avstandsmål enn kvadratisk`, R`Den er raskere`, R`Den trenger ikke $K$`], 1, R`Uteliggere trekker ikke medoiden like mye som et gjennomsnitt.`),
    Q(R`Agglomerativ klustring med $N$ observasjoner gjør hvor mange sammenslåinger?`, [R`$N$`, R`$N-1$`, R`$N/2$`, R`$\log N$`], 1, R`Fra $N$ enkeltklynger til én.`),
    Q(R`Første prinsipalkomponent er retningen som`, [R`minimerer variansen`, R`maksimerer variansen til de projiserte dataene`, R`er mest korrelert med $y$`, R`er parallell med første kovariat`], 1, R`Under betingelsen at retningen har lengde 1.`),
    Q(R`I en Gaussisk blandingsmodell tilpasset med EM får observasjonene`, [R`harde klyngetilordninger`, R`myke tilordninger (sannsynligheter for hver klynge)`, R`ingen tilordning`, R`tilordning etter rekkefølge`], 1, R`E-steget beregner ansvarsandeler $\hat\gamma_{ik}$.`),
    Q(R`K-means kan sees som et grensetilfelle av EM for en Gaussisk blanding når`, [R`kovariansene er like og sfæriske, og variansen går mot 0`, R`kovariansene er ulike`, R`$K=1$`, R`dataene er diskrete`], 0, R`Da blir de myke tilordningene harde.`),
    Q(R`Enkel kobling er nært knyttet til`, [R`minste utspennende tre`, R`PCA`, R`lineær regresjon`, R`bootstrap`], 0, R`Å kutte de lengste kantene i et minimalt utspennende tre gir klyngene.`),
    Q(R`Kvadrert euklidsk avstand mellom $(1,2)$ og $(4,6)$ er`, [R`5`, R`25`, R`7`, R`49`], 1, R`$3^2+4^2=25$ (avstanden er 5).`),
    Q(R`Hvilken kobling tenderer mot kompakte klynger med omtrent lik diameter?`, [R`Enkel`, R`Fullstendig`, R`Sentroide`, R`Ingen`], 1, R`Største avstand begrenser klyngediameteren; enkel kobling gir lange kjeder.`)
  ];
})();
