MIKRO.ext2('m04',{
d:{
'1.':String.raw`<p><b>Inntekten er verdien av det du eier.</b> Har du en beholdning \((\omega_1,\omega_2)\), kan du selge den og kjøpe en annen kombinasjon. Budsjettet er \(p_1x_1+p_2x_2=p_1\omega_1+p_2\omega_2\). Budsjettlinjen går alltid gjennom beholdningspunktet, fordi du alltid har råd til å beholde det du har.</p>
<p><b>Netto etterspørsel:</b> \(x_i-\omega_i\). Positiv betyr at du kjøper, negativ at du selger. Budsjettet kan skrives \(p_1(x_1-\omega_1)+p_2(x_2-\omega_2)=0\): verdien av det du kjøper er lik verdien av det du selger.</p>
<p><b>Prisendring = dreiing rundt beholdningen.</b> Endres \(p_1\), dreier linjen rundt \(\omega\), ikke rundt en akse-skjæring. Det er hovedforskjellen fra modul 1, der inntekten var fast i kroner.</p>`,
'2.':String.raw`<p><b>Hvem tjener på en prisøkning?</b> Selgere av godet: linjen dreier rundt \(\omega\), og den delen der hun selger gode 1 (til venstre for \(\omega\)) flyttes utover. Er hun nettoselger før prisøkningen, kan hun fortsatt velge sitt gamle punkt, som nå ligger innenfor budsjettet. Hun blir minst like godt stilt.</p>
<p><b>Kjøpere taper på en prisøkning</b> hvis de fortsetter å være kjøpere. Men en kjøper kan bli selger etter prisøkningen, og da er utfallet uklart.</p>
<p><b>Avslørt preferanse gir de sikre svarene:</b> En nettoselger som opplever prisøkning blir bedre stilt og forblir selger. En nettokjøper som opplever prisfall blir bedre stilt og forblir kjøper.</p>`,
'3.':String.raw`<p><b>Tre effekter.</b> Med beholdning er \(m=p_1\omega_1+p_2\omega_2\), så \(dm/dp_1=\omega_1\). Totaleffekten blir \(\frac{dx_1}{dp_1}=\frac{\partial x_1^s}{\partial p_1}+(\omega_1-x_1)\frac{\partial x_1}{\partial m}\).</p>
<ul><li><b>Substitusjonseffekt</b> som før: negativ.</li>
<li><b>Vanlig inntektseffekt</b> \(-x_1\partial x_1/\partial m\): prisøkningen gjør det du kjøper dyrere.</li>
<li><b>Beholdningseffekt</b> \(+\omega_1\partial x_1/\partial m\): beholdningen din blir mer verdt.</li></ul>
<p>De to siste slås sammen til \((\omega_1-x_1)\partial x_1/\partial m\). For en nettoselger (\(\omega_1\gt x_1\)) og et normalt gode er den positiv. Da kan etterspørselen stige med prisen uten at godet er Giffen.</p>`,
'4.':String.raw`<p><b>Arbeid som beholdningsproblem.</b> Du eier \(\bar L\) timer. Fritid \(R\) er et gode, konsum \(C\) er et gode. Arbeid er \(L=\bar L-R\). Budsjett: \(pC=w(\bar L-R)+M\), eller \(pC+wR=w\bar L+M\). Venstre side: «kjøp» av konsum og fritid. Høyre side: full inntekt, verdien av all tid pluss annen inntekt.</p>
<p><b>Lønnen er prisen på fritid.</b> En time fritid koster \(w\) i tapt lønn. Tangering: \(MSB_{R,C}=w/p\), reallønnen.</p>
<p><b>Hvorfor er dette nyttig?</b> Alle verktøy fra konsumentteorien kan brukes. Arbeidstilbudet er bare \(\bar L\) minus etterspørselen etter fritid.</p>`,
'5.':String.raw`<p><b>Slutsky for lønn:</b> \(\frac{dR}{dw}=\frac{\partial R^s}{\partial w}+(\bar L-R)\frac{\partial R}{\partial m}\).</p>
<ul><li>SE er negativ: høyere lønn gjør fritid dyrere, så hun tar mindre fritid og jobber mer.</li>
<li>Den samlede inntektseffekten er positiv hvis fritid er normalt, fordi hun selger tid (\(\bar L-R\gt0\)). Høyere lønn gjør henne rikere, og hun vil ha mer fritid.</li></ul>
<p><b>Bakoverbøyd arbeidstilbud:</b> Ved høy lønn og mange arbeidstimer blir inntektseffekten stor, og kan dominere. Da faller arbeidstilbudet når lønnen øker.</p>`,
'6.':String.raw`<p><b>To beslutninger.</b> Den <i>ekstensive</i> marginen er om man jobber i det hele tatt. Den <i>intensive</i> er hvor mange timer man jobber, gitt at man jobber.</p>
<p><b>Reservasjonslønnen</b> er den lønnen som gjør henne akkurat indifferent mellom å jobbe og ikke. Den er lik MSB i hjørnet med null arbeid: \(MSB_{R,C}\) ved \(R=\bar L\). Er markedslønnen lavere, jobber hun ikke.</p>
<p><b>Politikk:</b> Stønader som faller bort når man begynner å jobbe, virker på den ekstensive marginen. Marginalskatt på inntekt virker på den intensive.</p>`,
'7.':String.raw`<p><b>Produktivitet som en lønnsøkning.</b> Når én time gir mer konsum, er det det samme som høyere reallønn. Analysen er derfor den samme som for lønnsøkning: SE gir mer arbeid, IE gir mer fritid. Hvis preferansene er Cobb–Douglas og all inntekt er arbeidsinntekt, utligner de hverandre og arbeidstimene er uendret.</p>`
},
c:{
'1.':[
[String.raw`\(\omega=(10,20)\), \(p_1=3\), \(p_2=1\). Hva er inntekten?`,String.raw`\(m=3\cdot10+1\cdot20=50\).`],
[String.raw`Hun velger \(x=(5,35)\). Er hun nettokjøper eller nettoselger av gode 1?`,String.raw`Nettoselger: \(x_1-\omega_1=-5\). Hun selger 5 enheter gode 1 for 15 kr og kjøper 15 enheter gode 2.`],
[String.raw`Hvilket punkt dreier budsjettlinjen rundt når \(p_1\) endres?`,String.raw`Beholdningspunktet \(\omega\), fordi du alltid har råd til det du allerede eier.`]
],
'2.':[
[String.raw`En nettoselger av gode 1 opplever at \(p_1\) stiger. Blir hun bedre eller dårligere stilt?`,String.raw`Bedre. Det gamle valget ligger nå innenfor budsjettet, så hun kan minst gjøre like godt.`],
[String.raw`En nettokjøper opplever at \(p_1\) stiger. Hva vet vi?`,String.raw`Ingenting sikkert. Hvis hun fortsetter å kjøpe, taper hun. Hun kan bytte til å bli selger, og da kan hun i prinsippet tjene.`]
],
'3.':[
[String.raw`Skriv opp beholdningsleddet i Slutsky.`,String.raw`\(\omega_1\,\partial x_1/\partial m\). Prisøkningen øker verdien av beholdningen med \(\omega_1\,dp_1\).`],
[String.raw`Hvorfor kan etterspørselen etter et normalt gode stige med prisen når man har beholdning?`,String.raw`For en nettoselger er \((\omega_1-x_1)\partial x_1/\partial m\gt0\). Den kan være større enn den negative SE. Hun blir rikere av prisøkningen og bruker noe av det på å beholde mer av godet selv.`]
],
'4.':[
[String.raw`\(\bar L=16\), \(w=200\), \(M=400\), \(p=1\). Skriv budsjettet.`,String.raw`\(C+200R=200\cdot16+400=3600\). Med \(R=16\) (ingen arbeid) er \(C=400\).`],
[String.raw`Hva er prisen på én time fritid?`,String.raw`Lønnen \(w\): det du gir opp i lønn ved å ta fri en time.`],
[String.raw`\(u=C^{0.5}R^{0.5}\), \(w=100\), \(\bar L=16\), \(M=0\), \(p=1\). Hvor mye jobber hun?`,String.raw`Full inntekt 1600. Halvparten på fritid: \(100R=800\Rightarrow R=8\). Arbeid \(L=8\).`]
],
'5.':[
[String.raw`Hvorfor er inntektseffekten av en lønnsøkning positiv på fritid?`,String.raw`Hun selger tid. Høyere lønn øker verdien av tiden hun eier, så hun blir rikere og kjøper mer av normale goder, også fritid.`],
[String.raw`Når får vi et bakoverbøyd arbeidstilbud?`,String.raw`Når inntektseffekten (som øker med antall timer man jobber) er større enn substitusjonseffekten. Typisk ved høy lønn.`]
],
'6.':[
[String.raw`\(u=C+10\ln R\), \(\bar L=16\), \(M=100\), \(p=1\). Hva er reservasjonslønnen?`,String.raw`\(MSB_{R,C}=10/R\). Ved \(R=16\): \(10/16=0{,}625\). For \(w\lt0{,}625\) jobber hun ikke.`]
],
'7.':[
[String.raw`Cobb–Douglas, \(M=0\). Lønnen dobles. Hva skjer med arbeidstimene?`,String.raw`Ingenting. Fritidsandelen av full inntekt \(w\bar L\) er fast, så \(R=a\bar L\) uansett lønn. SE og IE utligner hverandre.`]
]
},
quiz:[
{q:String.raw`\(\omega=(20,0)\), \(p_1=2\), \(p_2=4\). Hvor mye gode 2 kan hun maksimalt kjøpe?`,opts:['10','20','5','40'],a:0,expl:String.raw`\(m=40\). Alt på gode 2: \(40/4=10\).`},
{q:'En bonde produserer og spiser poteter, og selger resten. Potetprisen stiger. Hvilken effekt er ny sammenlignet med vanlig Slutsky?',opts:['Beholdningseffekten','Substitusjonseffekten','Den vanlige inntektseffekten','Krysspriseffekten'],a:0,expl:'Bonden eier poteter, så prisøkningen gjør henne rikere. Det er beholdningseffekten.'},
{q:String.raw`Lønnen stiger. Substitusjonseffekten på arbeid er …`,opts:['positiv','negativ','null','uviss'],a:0,expl:'Fritid blir dyrere, så hun tar mindre fritid og jobber mer.'},
{q:'Hvorfor kan arbeidstilbudet bøye bakover?',opts:['Inntektseffekten av høyere lønn gir mer fritid','Substitusjonseffekten blir positiv','Fritid er mindreverdig','Lønnen blir negativ'],a:0,expl:'Med fritid som normalt gode gjør høyere lønn at hun vil «kjøpe» mer fritid. Ved høy inntekt kan dette dominere.'},
{q:String.raw`Full inntekt er …`,opts:[String.raw`\(w\bar L+M\)`,String.raw`\(wL\)`,String.raw`\(M\)`,String.raw`\(w(\bar L-R)\)`],a:0,expl:'Verdien av all tid hun eier, pluss inntekt som ikke kommer fra arbeid.'},
{q:'En nettoselger av gode 1 opplever prisøkning på gode 1. Hva er sikkert?',opts:['Hun blir minst like godt stilt','Hun selger mer','Hun kjøper mer gode 2','Hun blir nettokjøper'],a:0,expl:'Det gamle valget er fortsatt mulig (og koster nå mindre enn inntekten), så nytten kan ikke falle.'},
{q:'Reservasjonslønnen er …',opts:['lønnen som gjør henne indifferent mellom å jobbe og ikke jobbe','minstelønnen','lønnen der arbeidstilbudet er størst','lønnen der SE = IE'],a:0,expl:String.raw`Den er lik \(MSB_{R,C}\) i punktet med null arbeid.`},
{q:String.raw`\(u=C^{0.6}R^{0.4}\), \(\bar L=24\), \(M=0\). Hvor mange timer arbeider hun?`,opts:['14,4','9,6','12','24'],a:0,expl:String.raw`Fritid får 40 % av full inntekt: \(R=0{,}4\cdot24=9{,}6\). Arbeid \(=24-9{,}6=14{,}4\).`}
],
ex:[
{id:'m04y1',level:2,title:'Bytteøkonomi for én person',src:'Ekstra trening',q:String.raw`<p>\(u=x_1x_2\), \(\omega=(10,40)\), \(p_2=1\).</p><p>a) Finn brutto og netto etterspørsel som funksjon av \(p_1\).</p><p>b) For hvilke priser er hun nettoselger av gode 1?</p><p>c) Hva er nytten når \(p_1=1\) og \(p_1=9\)? Kommenter.</p>`,sol:String.raw`<p><b>a)</b> \(m=10p_1+40\). \(x_1=\frac{10p_1+40}{2p_1}=5+20/p_1\). Netto: \(x_1-10=20/p_1-5\).</p><p><b>b)</b> Nettoselger når \(20/p_1\lt5\), dvs. \(p_1\gt4\).</p><p><b>c)</b> \(p_1=1\): \(m=50\), \(x=(25,25)\), \(u=625\). \(p_1=9\): \(m=130\), \(x=(65/9,65)\), \(u\approx469\). Ved \(p_1=4\) er \(m=80\), \(x=(10,40)\) og \(u=400\): hun handler ikke. Nytten er lavest der hun ikke handler, og øker jo lenger prisen er fra 4, uansett retning.</p>`},
{id:'m04y2',level:2,title:'Arbeidstilbud med Cobb–Douglas',src:'Ekstra trening',q:String.raw`<p>\(u=C^{2/3}R^{1/3}\), \(\bar L=24\), \(p=1\), \(M=120\).</p><p>a) Finn arbeidstilbudet \(L(w)\).</p><p>b) Hva skjer med \(L\) når \(w\) øker? Hvorfor?</p><p>c) Hva skjer hvis \(M=0\)?</p>`,sol:String.raw`<p><b>a)</b> Full inntekt \(24w+120\). \(wR=\frac13(24w+120)\Rightarrow R=8+40/w\). \(L=16-40/w\) (for \(w\ge2{,}5\)).</p><p><b>b)</b> \(L\) øker med \(w\). Med \(M\gt0\) er den positive inntektseffekten fra tid mindre enn SE, fordi en del av inntekten ikke vokser med lønnen.</p><p><b>c)</b> \(R=8\), \(L=16\) uansett lønn. SE og IE utligner hverandre.</p>`},
{id:'m04y3',level:3,title:'Overtidsbetaling',src:'Ekstra trening',q:String.raw`<p>Kari tjener \(w=200\) for de første 8 timene og \(w'=300\) per time utover 8. \(\bar L=16\), \(M=0\).</p><p>a) Tegn budsjettlinjen i \((R,C)\).</p><p>b) Hvorfor kan en arbeidsgiver få flere timer med overtidsbetaling enn med en lønnsøkning til 300 for alle timer?</p>`,sol:String.raw`<p><b>a)</b> Fra \(R=16\) til \(R=8\): \(C=200(16-R)\), helning \(-200\). Fra \(R=8\) til \(R=0\): \(C=1600+300(8-R)\), helning \(-300\). Knekk i (8, 1600). Linjen er brattere til venstre: budsjettmengden er ikke konveks.</p><p><b>b)</b> Overtidsbetaling gir høy marginal lønn (sterk SE), men liten økning i inntekten for de som jobber rundt 8 timer (svak IE). En generell lønnsøkning gir samme SE, men mye større IE, som trekker mot mer fritid.</p>`},
{id:'m04y4',level:3,title:'Skatt og stønad',src:'Ekstra trening',q:String.raw`<p>\(u=C^{0.5}R^{0.5}\), \(\bar L=16\), \(w=100\). Staten vurderer to ordninger: (i) en stønad på 400 til alle, (ii) en stønad på 400 som bare gis til de som ikke jobber.</p><p>a) Finn \(L\) under (i).</p><p>b) Under (ii): jobber hun? Sammenlign nytten.</p>`,sol:String.raw`<p><b>a)</b> Full inntekt \(1600+400=2000\). \(100R=1000\Rightarrow R=10\), \(L=6\), \(C=1000\). Nytte \(\sqrt{1000\cdot10}=100\).</p><p><b>b)</b> Uten stønad og med jobb: \(R=8\), \(C=800\), nytte \(\sqrt{6400}=80\). Uten jobb med stønad: \(C=400\), \(R=16\), nytte \(\sqrt{6400}=80\). Hun er akkurat indifferent. Stønaden som faller bort, virker på den ekstensive marginen: litt høyere stønad, og hun slutter å jobbe.</p>`},
{id:'m04y5',level:4,title:'Slutsky med beholdning, tallregning',src:'Ekstra trening',q:String.raw`<p>\(u=x_1x_2\), \(\omega=(20,0)\), \(p_2=1\), \(p_1\) fra 1 til 2.</p><p>a) Finn \(x_1\) før og etter.</p><p>b) Dekomponer i SE, vanlig IE og beholdningseffekt.</p>`,sol:String.raw`<p><b>a)</b> \(m=20p_1\). \(x_1=m/(2p_1)=10\) både før og etter.</p><p><b>b)</b> A: \(x_1=10\). Kompensert inntekt med fast nominell inntekt 20: \(m'=20+10\cdot1=30\). B: \(30/4=7{,}5\). SE \(=-2{,}5\). Vanlig IE (fra \(m'=30\) til \(m=20\) ved \(p_1=2\)): \(20/4-7{,}5=-2{,}5\). Beholdningseffekt: inntekten øker fra 20 til 40, \(x_1\) fra 5 til 10: \(+5\). Sum \(-2{,}5-2{,}5+5=0\).</p><p><b>Tolkning:</b> Hun eier alt gode 1. Prisøkningen gjør henne like mye rikere som den gjør gode 1 dyrere, så etterspørselen er uendret.</p>`}
]
});
