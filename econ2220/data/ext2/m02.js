MIKRO.ext2('m02',{
d:{
'1.':String.raw`<p><b>Problemet i én setning:</b> Velg den varekurven du liker best blant dem du har råd til: \(\max u(x_1,x_2)\) gitt \(p_1x_1+p_2x_2\le m\). Med monotone preferanser bruker hun hele inntekten, så ulikheten blir en likhet.</p>
<p><b>To betingelser i et indre optimum.</b> (1) <i>Tangering</i>: \(MSB=p_1/p_2\). Det hun er villig til å bytte, er lik det markedet krever. (2) <i>Budsjettet holder</i>: \(p_1x_1+p_2x_2=m\). To likninger, to ukjente.</p>
<p><b>Hvorfor tangering?</b> Hvis kurven krysser budsjettlinjen, finnes det punkter på linjen som ligger på en bedre kurve: du kan gå langs linjen i den retningen der nytten øker. Bare når kurven akkurat berører linjen, finnes det ingen slik retning. En annen måte å si det på: \(MU_1/p_1=MU_2/p_2\). Den siste kronen gir like mye nytte uansett hvilket gode den brukes på.</p>`,
'2.':String.raw`<p><b>Oppskriften:</b></p>
<ol><li>Skriv \(\mathcal L=u(x_1,x_2)+\lambda(m-p_1x_1-p_2x_2)\).</li>
<li>Deriver: \(\partial\mathcal L/\partial x_1=MU_1-\lambda p_1=0\), \(\partial\mathcal L/\partial x_2=MU_2-\lambda p_2=0\), og \(\partial\mathcal L/\partial\lambda=0\) gir budsjettet.</li>
<li>Del de to første: \(MU_1/MU_2=p_1/p_2\). Det er tangeringsbetingelsen.</li>
<li>Løs for den ene varen uttrykt ved den andre, og sett inn i budsjettet.</li></ol>
<p><b>Hva er \(\lambda\)?</b> \(\lambda=MU_1/p_1=MU_2/p_2\) er nytten av én krone ekstra inntekt: marginalnytten av inntekt. Den har bare mening for en gitt nyttefunksjon, fordi nytten er ordinal.</p>
<p><b>Tips for eksamen:</b> Ta logaritmen av Cobb–Douglas først. Derivasjonene blir lineære, og algebraen blir kort.</p>`,
'3.':String.raw`<p><b>Hvorfor faste budsjettandeler?</b> Med \(u=x_1^a x_2^{1-a}\) er \(MSB=\frac{a}{1-a}\frac{x_2}{x_1}\). Tangering gir \(\frac{a}{1-a}\frac{x_2}{x_1}=\frac{p_1}{p_2}\), altså \(\frac{p_1x_1}{p_2x_2}=\frac{a}{1-a}\). Forholdet mellom utgiftene er konstant. Siden utgiftene summerer seg til \(m\), blir \(p_1x_1=am\) og \(p_2x_2=(1-a)m\).</p>
<p><b>Konsekvenser du bør kunne:</b> \(x_1=am/p_1\). Egenpriselastisiteten er \(-1\), inntektselastisiteten er 1, og krysspriselastisiteten er 0: prisen på gode 2 påvirker ikke etterspørselen etter gode 1. Begge goder er normale, og ingen er Giffen-goder.</p>
<p><b>Når eksponentene ikke summerer til 1:</b> For \(u=x_1^ax_2^b\) er andelen på gode 1 lik \(a/(a+b)\). Skaler eksponentene først.</p>`,
'4.':String.raw`<p><b>Ingen derivasjon.</b> Med \(u=\min\{ax_1,bx_2\}\) er kurvene ikke deriverbare i knekkpunktet, så Lagrange virker ikke. Men logikken er enkel: hun vil aldri kjøpe noe som ikke øker nytten. Derfor ligger optimum i knekken, \(ax_1=bx_2\).</p>
<p><b>Løsning:</b> \(x_2=\frac{a}{b}x_1\). Inn i budsjettet: \(p_1x_1+p_2\frac{a}{b}x_1=m\Rightarrow x_1=\frac{m}{p_1+p_2a/b}=\frac{bm}{bp_1+ap_2}\).</p>
<p><b>Tolkning:</b> Hun kjøper «pakker». En pakke med én enhet gode 1 og \(a/b\) enheter gode 2 koster \(p_1+p_2a/b\). Antall pakker er inntekten delt på pakkeprisen. Prisendringer gir bare inntektseffekt, ingen substitusjonseffekt.</p>`,
'5.':String.raw`<p><b>Sammenlign nytte per krone.</b> Med \(u=ax_1+bx_2\) gir én krone på gode 1 nytte \(a/p_1\) og én krone på gode 2 nytte \(b/p_2\). Bruk alt på det som gir mest. Er \(a/p_1=b/p_2\), er alle punkter på budsjettlinjen like gode.</p>
<p><b>Etterspørselen er derfor en trappefunksjon:</b> \(x_1=m/p_1\) hvis \(p_1\lt ap_2/b\), \(x_1=0\) hvis \(p_1\gt ap_2/b\), og hva som helst mellom 0 og \(m/p_1\) ved likhet. En liten prisendring rundt grensen gir et stort hopp.</p>`,
'6.':String.raw`<p><b>Strukturen:</b> \(u=v(x_1)+x_2\), der \(x_2\) er «penger brukt på alt annet» (pris 1). MSB er \(v'(x_1)\). Tangering: \(v'(x_1)=p_1\). Denne likningen inneholder ikke \(m\). Da avhenger \(x_1\) ikke av inntekten, og all ekstra inntekt går til \(x_2\).</p>
<p><b>Viktige forbehold:</b> Dette gjelder bare når løsningen er indre, altså når \(m\ge p_1x_1^*\). Er inntekten for lav, bruker hun alt på gode 1 og \(x_2=0\).</p>
<p><b>Hvorfor vi bruker den:</b> Uten inntektseffekt kan arealet under etterspørselskurven tolkes som betalingsvilje, og konsumentoverskudd blir et presist velferdsmål. Derfor knytter modul 11 partiell og generell likevekt sammen med kvasilineær nytte.</p>`,
'7.':String.raw`<p><b>Når tangering feiler.</b> Hvis \(MSB\gt p_1/p_2\) også når hun bruker alt på gode 1 (\(x_2=0\)), vil hun ha enda mer gode 1, men kan ikke. Optimum er hjørnet \(x_1=m/p_1\). Tilsvarende i det andre hjørnet.</p>
<p><b>Kuhn–Tucker i praksis:</b> (1) Løs som vanlig. (2) Hvis en vare blir negativ, sett den til 0 og sjekk at MSB i hjørnet peker i riktig retning. I hjørnet med \(x_2=0\) må \(MSB\ge p_1/p_2\). Med \(x_1=0\) må \(MSB\le p_1/p_2\).</p>
<p><b>Typisk eksamenstilfelle:</b> Kvasilineær nytte med lav inntekt, eller \(u=\ln x_1+x_2\), der \(x_1=1/p_1\) krever \(m\ge 1\).</p>`,
'8.':String.raw`<p><b>Definisjoner:</b> Et gode er <i>normalt</i> hvis \(\partial x_1/\partial m\gt 0\) og <i>mindreverdig</i> hvis \(\partial x_1/\partial m\lt 0\). Inntekt-konsum-kurven viser optimum for ulike inntekter. Engel-kurven viser \(x_1\) som funksjon av \(m\).</p>
<p><b>Mindreverdig betyr ikke dårlig kvalitet i seg selv.</b> Det betyr bare at hun kjøper mindre når hun blir rikere, typisk fordi hun bytter til noe hun liker bedre: buss i stedet for bil, billig pasta i stedet for restaurant. Et gode kan være normalt ved lav inntekt og mindreverdig ved høy inntekt.</p>
<p><b>Ikke alle goder kan være mindreverdige.</b> Budsjettet må holde, så økt inntekt må brukes på noe. Minst ett gode må være normalt.</p>`,
'9.':String.raw`<p><b>Hvorfor sjekke andreordensbetingelsen?</b> Tangering finner både toppunkter og bunnpunkter langs budsjettlinjen. Med konvekse preferanser er tangeringspunktet garantert et maksimum. Med konkave preferanser er det et minimum, og optimum er et hjørne.</p>
<p><b>Praktisk sjekk:</b> Gå litt langs budsjettlinjen fra tangeringspunktet i begge retninger og regn ut nytten. Faller den begge veier, har du maksimum. På eksamen holder det som regel å vise at MSB er avtagende langs indifferenskurven.</p>`
},
c:{
'1.':[
[String.raw`Hvorfor er budsjettbetingelsen bindende når preferansene er monotone?`,String.raw`Hvis hun hadde penger igjen, kunne hun kjøpe litt mer av et gode og få høyere nytte. Da var ikke punktet optimalt.`],
[String.raw`Tolk \(MU_1/p_1=MU_2/p_2\) i ord.`,String.raw`Den siste kronen gir like mye ekstra nytte uansett hvilket gode den brukes på. Hvis ikke, kunne hun flytte en krone fra det ene til det andre og få høyere nytte.`],
[String.raw`I et punkt på budsjettlinjen er \(MU_1/p_1=3\) og \(MU_2/p_2=1\). Hvilken vei bør hun bevege seg?`,String.raw`Mot mer gode 1. Én krone flyttet fra gode 2 til gode 1 gir \(+3-1=+2\) i nytte.`]
],
'2.':[
[String.raw`Hva er tolkningen av \(\lambda\) i optimum?`,String.raw`Marginalnytten av inntekt: hvor mye nytten øker om \(m\) øker med én krone. Den er lik \(MU_i/p_i\) for begge goder.`],
[String.raw`Hvorfor kan du dele de to førsteordensbetingelsene på hverandre?`,String.raw`Begge inneholder \(\lambda\). Ved å dele forsvinner \(\lambda\), og du får en likning med bare \(x_1\) og \(x_2\): tangeringsbetingelsen.`],
[String.raw`Bruk Lagrange på \(u=\ln x_1+2\ln x_2\), \(p_1=1\), \(p_2=2\), \(m=30\).`,String.raw`\(1/x_1=\lambda\), \(2/x_2=2\lambda\Rightarrow x_2=1/\lambda=x_1\). Budsjett: \(x_1+2x_1=30\Rightarrow x_1=x_2=10\). Sjekk med andeler: gode 1 får \(1/3\) av 30, altså 10.`]
],
'3.':[
[String.raw`\(u=x_1^{0.25}x_2^{0.75}\), \(m=400\), \(p_1=5\). Hvor mye kjøper hun av gode 1?`,String.raw`Andelen er 0,25: \(p_1x_1=100\), så \(x_1=20\). Prisen på gode 2 er irrelevant.`],
[String.raw`\(u=x_1^2x_2^3\). Hvilken andel av inntekten går til gode 1?`,String.raw`\(2/(2+3)=40\,\%\).`],
[String.raw`Hva er priselastisiteten til gode 1 med Cobb–Douglas, og hva betyr det for utgiften?`,String.raw`\(-1\). Når prisen stiger 1 %, faller kvantumet 1 %, så utgiften \(p_1x_1=am\) er uendret.`]
],
'4.':[
[String.raw`\(u=\min\{2x_1,x_2\}\), \(p_1=3\), \(p_2=1\), \(m=50\). Finn optimum.`,String.raw`Knekk: \(x_2=2x_1\). Budsjett: \(3x_1+2x_1=50\Rightarrow x_1=10\), \(x_2=20\).`],
[String.raw`Hvorfor er substitusjonseffekten null for perfekte komplementer?`,String.raw`Hun vil alltid ha godene i fast forhold. En endring i relative priser gjør ikke det ene godet mer attraktivt å bytte inn, fordi ekstra av ett gode alene ikke gir nytte.`]
],
'5.':[
[String.raw`\(u=x_1+3x_2\), \(p_1=2\), \(p_2=5\), \(m=60\). Hva kjøper hun?`,String.raw`Nytte per krone: \(1/2=0{,}5\) mot \(3/5=0{,}6\). Gode 2 er best: \(x_2=12\), \(x_1=0\).`],
[String.raw`Ved hvilken \(p_2\) er hun indifferent i forrige spørsmål?`,String.raw`Når \(3/p_2=1/2\), dvs. \(p_2=6\).`]
],
'6.':[
[String.raw`\(u=10\ln x_1+x_2\), \(p_1=2\), \(m=100\). Finn optimum.`,String.raw`\(10/x_1=2\Rightarrow x_1=5\). Utgift på gode 1: 10. Resten: \(x_2=90\).`],
[String.raw`Samme nytte, men \(m=6\). Hva skjer?`,String.raw`Hun ønsker \(x_1=5\) til 10 kr, men har bare 6. Hjørneløsning: \(x_1=6/2=3\), \(x_2=0\). Her er \(MSB=10/3\gt 2\), så hun vil ha mer gode 1 men kan ikke.`],
[String.raw`Hvorfor kalles inntektseffekten null for gode 1 med kvasilineær nytte?`,String.raw`Fordi \(x_1\) bestemmes av \(v'(x_1)=p_1\), som ikke inneholder \(m\). Mer inntekt endrer bare \(x_2\).`]
],
'7.':[
[String.raw`\(u=x_1+\ln x_2\), \(p_1=p_2=1\), \(m=0{,}5\). Finn optimum.`,String.raw`Indre løsning: \(MSB=x_2=1\Rightarrow x_2=1\), men da trengs \(m\ge1\). Inntekten er 0,5, så hun bruker alt på \(x_2=0{,}5\), \(x_1=0\). Sjekk: \(MSB=x_2=0{,}5\lt 1\), så hun ønsker ikke gode 1.`],
[String.raw`Hvilken ulikhet må holde i hjørnet der \(x_2=0\)?`,String.raw`\(MSB\ge p_1/p_2\): hun verdsetter gode 1 minst like høyt som markedsprisen, og vil derfor ikke bytte til gode 2.`]
],
'8.':[
[String.raw`Kan begge goder være mindreverdige?`,String.raw`Nei. Ved høyere inntekt må hun bruke mer penger totalt, så minst ett gode må øke.`],
[String.raw`Hvordan ser Engel-kurven ut for Cobb–Douglas?`,String.raw`En rett linje gjennom origo: \(x_1=am/p_1\). Inntektselastisiteten er 1.`]
],
'9.':[
[String.raw`Med \(u=x_1^2+x_2^2\) gir tangering et punkt. Hva slags punkt er det?`,String.raw`Et minimum langs budsjettlinjen, fordi preferansene er konkave. Optimum er det hjørnet som gir høyest nytte.`]
]
},
quiz:[
{q:String.raw`\(u=x_1^{0.6}x_2^{0.4}\), \(m=200\), \(p_1=4\), \(p_2=2\). Hva er \(x_2\)?`,opts:['40','30','60','80'],a:0,expl:String.raw`Andelen på gode 2 er 0,4: \(p_2x_2=80\Rightarrow x_2=40\).`},
{q:String.raw`Hva er \(\lambda\) i Lagrange-problemet til konsumenten?`,opts:['Marginalnytten av inntekt','Prisforholdet','Marginal substitusjonsbrøk','Budsjettandelen'],a:0,expl:String.raw`\(\lambda=\partial u^*/\partial m\): hvor mye maksimal nytte øker når inntekten øker med én krone.`},
{q:String.raw`\(u=\min\{x_1,3x_2\}\), \(p_1=1\), \(p_2=3\), \(m=40\). Hva er \(x_1\)?`,opts:['20','10','40','30'],a:0,expl:String.raw`Knekk: \(x_1=3x_2\). Budsjett: \(3x_2+3x_2=40\Rightarrow x_2=20/3\), \(x_1=20\).`},
{q:String.raw`\(u=\sqrt{x_1}+x_2\), \(p_1=0{,}25\), \(p_2=1\), stor inntekt. Hva er \(x_1\)?`,opts:['4','2','16','1'],a:0,expl:String.raw`\(v'(x_1)=\frac{1}{2\sqrt{x_1}}=0{,}25\Rightarrow\sqrt{x_1}=2\Rightarrow x_1=4\).`},
{q:'Inntekten øker og konsumet av gode 1 faller. Gode 1 er …',opts:['mindreverdig','et Giffen-gode','et luksusgode','et nøytralt gode'],a:0,expl:'Det er definisjonen av et mindreverdig gode. Giffen handler om pris, ikke inntekt.'},
{q:String.raw`Perfekte substitutter \(u=2x_1+x_2\), \(p_1=3\), \(p_2=1\). Hva kjøper hun?`,opts:['Bare gode 2','Bare gode 1','Like mye av begge','Hva som helst på linjen'],a:0,expl:String.raw`Nytte per krone: \(2/3\) for gode 1 og \(1\) for gode 2. Gode 2 vinner.`},
{q:String.raw`Hvilket utsagn om Cobb–Douglas-etterspørsel er riktig?`,opts:['Krysspriselastisiteten er null','Godene er komplementer','Inntektselastisiteten er større enn 1','Gode 1 kan være Giffen'],a:0,expl:String.raw`\(x_1=am/p_1\) avhenger ikke av \(p_2\).`},
{q:'Når må du sjekke for hjørneløsning?',opts:['Når indre løsning gir negative mengder eller bruker mer enn inntekten','Aldri med konvekse preferanser','Bare med perfekte komplementer','Bare når prisene er like'],a:0,expl:'Selv med konvekse preferanser kan optimum ligge på en akse, for eksempel med kvasilineær nytte og lav inntekt.'}
],
ex:[
{id:'m02y1',level:2,title:'Cobb–Douglas med tre goder',src:'Ekstra trening',q:String.raw`<p>\(u=x_1^{0.2}x_2^{0.3}x_3^{0.5}\), \(m=1000\), \(p_1=10\), \(p_2=15\), \(p_3=25\).</p><p>a) Finn etterspørselen etter alle tre goder.</p><p>b) Hva skjer med \(x_2\) hvis \(p_3\) dobles?</p>`,sol:String.raw`<p><b>a)</b> Andelene er 0,2, 0,3 og 0,5. \(x_1=200/10=20\), \(x_2=300/15=20\), \(x_3=500/25=20\).</p><p><b>b)</b> Ingenting. Med Cobb–Douglas avhenger etterspørselen etter et gode bare av egen pris og inntekt. Bare \(x_3\) halveres.</p><p><b>Tolkning:</b> Fast budsjettandel betyr at hver vare har sin egen «konto» som ikke påvirkes av de andre prisene.</p>`},
{id:'m02y2',level:2,title:'Etterspørsel og Engel-kurve for komplementer',src:'Ekstra trening',q:String.raw`<p>Kaffe (\(x_1\)) og melk (\(x_2\)) brukes alltid i forholdet 4:1, \(u=\min\{x_1,4x_2\}\).</p><p>a) Finn etterspørselsfunksjonene.</p><p>b) Tegn Engel-kurven for kaffe.</p><p>c) Hva skjer med melkekjøpet når kaffeprisen stiger?</p>`,sol:String.raw`<p><b>a)</b> Knekk: \(x_1=4x_2\). Budsjett: \(p_1\cdot4x_2+p_2x_2=m\Rightarrow x_2=\frac{m}{4p_1+p_2}\), \(x_1=\frac{4m}{4p_1+p_2}\).</p><p><b>b)</b> \(x_1\) er lineær i \(m\) gjennom origo, med helning \(4/(4p_1+p_2)\).</p><p><b>c)</b> \(x_2\) faller. Godene er komplementer: dyrere kaffe gjør hele «kaffekoppen» dyrere, så hun kjøper færre kopper og mindre melk.</p>`},
{id:'m02y3',level:3,title:'Hjørneløsning med kvasilineær nytte',src:'Ekstra trening',q:String.raw`<p>\(u=4\sqrt{x_1}+x_2\), \(p_2=1\).</p><p>a) Finn \(x_1\) i et indre optimum som funksjon av \(p_1\).</p><p>b) For hvilke inntekter er løsningen indre?</p><p>c) Finn optimum når \(p_1=1\) og \(m=2\).</p>`,sol:String.raw`<p><b>a)</b> \(MSB=\frac{2}{\sqrt{x_1}}=p_1\Rightarrow x_1=4/p_1^2\).</p><p><b>b)</b> Utgiften på gode 1 er \(p_1\cdot4/p_1^2=4/p_1\). Indre løsning krever \(m\ge4/p_1\).</p><p><b>c)</b> \(4/p_1=4\gt 2\), så hun får ikke råd. Hjørne: \(x_1=2\), \(x_2=0\). Sjekk: \(MSB=2/\sqrt2\approx1{,}41\gt 1\), så hun vil ha mer gode 1, i tråd med hjørnet.</p><p><b>Tolkning:</b> Ved lav inntekt oppfører kvasilineær nytte seg ikke kvasilineært: da påvirker inntekten etterspørselen etter gode 1.</p>`},
{id:'m02y4',level:3,title:'Indirekte nytte og Roys identitet',src:'Ekstra trening',q:String.raw`<p>\(u=\ln x_1+\ln x_2\).</p><p>a) Finn etterspørselen og den indirekte nyttefunksjonen \(V(p_1,p_2,m)\).</p><p>b) Vis at \(\partial V/\partial m=\lambda\).</p><p>c) Vis Roys identitet: \(x_1=-\frac{\partial V/\partial p_1}{\partial V/\partial m}\).</p>`,sol:String.raw`<p><b>a)</b> Andeler 1/2: \(x_1=m/(2p_1)\), \(x_2=m/(2p_2)\). \(V=\ln\frac{m}{2p_1}+\ln\frac{m}{2p_2}=2\ln m-\ln p_1-\ln p_2-2\ln2\).</p><p><b>b)</b> \(\partial V/\partial m=2/m\). Fra FOB: \(\lambda=MU_1/p_1=\frac{1}{x_1p_1}=\frac{2p_1}{mp_1}=2/m\). Like.</p><p><b>c)</b> \(\partial V/\partial p_1=-1/p_1\). \(-\frac{-1/p_1}{2/m}=\frac{m}{2p_1}=x_1\). Stemmer.</p><p><b>Tolkning:</b> Roys identitet sier at nyttetapet av en prisøkning er kvantumet du kjøper ganger marginalnytten av inntekt: å betale \(dp_1\) mer for \(x_1\) enheter er som å miste \(x_1dp_1\) kroner.</p>`},
{id:'m02y5',level:2,title:'Mindreverdig gode',src:'Ekstra trening',q:String.raw`<p>Engel-kurven for nudler er \(x_1=20+0{,}02m-0{,}00001m^2\).</p><p>a) Ved hvilken inntekt slutter nudler å være normale?</p><p>b) Forklar hvorfor et gode kan bytte type.</p>`,sol:String.raw`<p><b>a)</b> \(\partial x_1/\partial m=0{,}02-0{,}00002m=0\Rightarrow m=1000\). Over 1000 er nudler mindreverdige.</p><p><b>b)</b> Ved lav inntekt er nudler et billig måltid som erstatter å gå sulten, og mer inntekt gir flere nudler. Ved høyere inntekt har hun råd til bedre mat og bytter bort nudlene. Mindreverdig er en egenskap ved preferansene på et gitt inntektsnivå, ikke ved varen i seg selv.</p>`}
]
});
