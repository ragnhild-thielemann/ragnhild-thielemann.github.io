MIKRO.ext2('m08',{
d:{
'1.':String.raw`<p><b>Prisfast bedrift:</b> Bedriften tar prisen som gitt og velger \(y\) for å maksimere \(py-c(y)\). Førsteordensbetingelse: \(p=MC(y)\). Andreordensbetingelse: MC må være stigende.</p>
<p><b>Tilbudskurven er den stigende delen av MC</b> over et visst nivå:</p>
<ul><li><b>Kort sikt:</b> Produser hvis \(p\ge\min AVC\). Faste kostnader må betales uansett, så det lønner seg å produsere så lenge inntektene dekker de variable kostnadene.</li>
<li><b>Lang sikt:</b> Produser hvis \(p\ge\min AC\). Ellers går man ut av markedet.</li></ul>
<p><b>Produsentoverskudd</b> er arealet mellom prisen og tilbudskurven: inntekt minus variable kostnader.</p>`,
'2.':String.raw`<p><b>Bransjetilbudet er den horisontale summen</b> av bedriftenes tilbudskurver: ved hver pris, legg sammen hvor mye hver bedrift vil produsere. Med \(n\) like bedrifter er \(Y(p)=n\,y(p)\).</p>
<p><b>Knekk i bransjetilbudet</b> oppstår når bedrifter med ulike kostnader starter produksjonen ved ulike priser. Det er nøyaktig det som skjer i merit order-kurven i strømmarkedet.</p>`,
'3.':String.raw`<p><b>Fri inngang driver profitten mot null.</b> Er prisen over \(\min AC\), gir det positiv profitt, og nye bedrifter kommer inn. Bransjetilbudet øker, og prisen faller. Det stopper når \(p=\min AC\).</p>
<p><b>Langsiktig bransjetilbud</b> er derfor horisontalt ved \(p=\min AC\) (når alle bedrifter er like og faktorprisene er konstante). Hver bedrift produserer i bunnen av AC-kurven, og antall bedrifter bestemmes av etterspørselen.</p>
<p><b>Når er det positiv profitt på lang sikt?</b> Når noe er knapt: en lisens, en god beliggenhet, et fossefall. Da tilfaller overskuddet eieren av den knappe faktoren som grunnrente.</p>`,
'4.':String.raw`<p><b>Merit order:</b> Kraftverk sorteres etter grensekostnad: fornybar (nær null) først, så kjernekraft, kull og gass. Bransjetilbudet er trappetrinn. Prisen settes der etterspørselen krysser tilbudet, og det dyreste kraftverket som trengs bestemmer prisen.</p>
<p><b>Inframarginal rente:</b> Alle kraftverk får markedsprisen. De billige får stort overskudd. Når gassprisen steg i 2022, steg strømprisen for alle, også for vannkraft, som ikke hadde høyere kostnader.</p>
<p><b>Hvorfor ikke betale hver sin kostnad?</b> Da ville alle by inn til forventet pris i stedet. Enhetsprisen gir riktige signaler om hva den siste kilowattimen koster.</p>`,
'5.':String.raw`<p><b>Strømstøtte som andel over et terskelnivå.</b> Når staten dekker en andel av prisen over en terskel, betaler husholdningen mindre per kWh <i>på marginen</i> når prisen er høy. Det svekker insentivet til å spare strøm akkurat når det trengs mest.</p>
<p><b>Alternativ:</b> En fast støtte (sumoverføring) basert på historisk forbruk gir samme inntektshjelp uten å endre marginalprisen. Det er det samme poenget som sumskatt mot stykkskatt i modul 1.</p>`
},
c:{
'1.':[
[String.raw`\(c(y)=y^2+16\). Hva er tilbudskurven på kort sikt?`,String.raw`\(MC=2y\), \(AVC=y\) med minimum 0. Så \(y=p/2\) for alle \(p\gt0\).`],
[String.raw`Og på lang sikt?`,String.raw`\(\min AC\): \(AC=y+16/y\), minimum ved \(y=4\), \(AC=8\). Tilbud \(y=p/2\) for \(p\ge8\), ellers 0.`],
[String.raw`Hvorfor produserer bedriften med tap på kort sikt?`,String.raw`Den faste kostnaden må betales uansett. Så lenge inntekten dekker variable kostnader, reduserer produksjon tapet.`]
],
'2.':[
[String.raw`Bedrift A har \(y=p\), bedrift B har \(y=p-2\) for \(p\ge2\). Finn bransjetilbudet.`,String.raw`\(Y=p\) for \(p\lt2\), \(Y=2p-2\) for \(p\ge2\). Knekk i \(p=2\).`]
],
'3.':[
[String.raw`\(\min AC=10\) for alle bedrifter, etterspørsel \(D=1000-20p\), hver bedrift produserer 20 i bunnen av AC. Hvor mange bedrifter?`,String.raw`Pris 10, etterspørsel 800. \(800/20=40\) bedrifter.`],
[String.raw`Hvorfor er profitten null på lang sikt med fri inngang?`,String.raw`Positiv profitt trekker inn nye bedrifter, som presser prisen ned til \(\min AC\).`]
],
'4.':[
[String.raw`Hva bestemmer strømprisen i merit order-modellen?`,String.raw`Grensekostnaden til det dyreste kraftverket som trengs for å dekke etterspørselen.`],
[String.raw`Hvorfor tjente vannkraftprodusenter mye i 2022?`,String.raw`Markedsprisen ble satt av gasskraft. Vannkraft har lav grensekostnad, men får samme pris, så den inframarginale renten økte.`]
],
'5.':[
[String.raw`Støtten dekker 90 % av prisen over 70 øre. Prisen er 300 øre. Hva betaler husholdningen for én kWh ekstra?`,String.raw`\(70+0{,}1\cdot230=93\) øre. Mye lavere enn den reelle kostnaden på 300 øre.`]
]
},
quiz:[
{q:String.raw`En prisfast bedrift har \(MC=4+2y\). Ved \(p=20\) produserer den …`,opts:['8','10','16','4'],a:0,expl:String.raw`\(20=4+2y\Rightarrow y=8\).`},
{q:'På kort sikt stenger bedriften når prisen er under …',opts:['minimum AVC','minimum AC','MC','den faste kostnaden'],a:0,expl:'Da dekker ikke inntekten engang de variable kostnadene.'},
{q:'Med fri inngang og like bedrifter er det langsiktige bransjetilbudet …',opts:['horisontalt ved min AC','vertikalt','lik MC for én bedrift','fallende'],a:0,expl:'Prisen kan ikke ligge over min AC, for da kommer nye bedrifter inn.'},
{q:'I merit order-modellen bestemmes prisen av …',opts:['det dyreste kraftverket som trengs','gjennomsnittskostnaden','det billigste kraftverket','staten'],a:0,expl:'Det marginale kraftverket setter prisen.'},
{q:String.raw`10 like bedrifter har hver \(y=p/4\). Bransjetilbudet er …`,opts:[String.raw`\(Y=2{,}5p\)`,String.raw`\(Y=p/40\)`,String.raw`\(Y=p/4\)`,String.raw`\(Y=10+p/4\)`],a:0,expl:'Horisontal summering: 10 · p/4.'},
{q:'Produsentoverskudd er …',opts:['arealet mellom prisen og tilbudskurven','profitt etter faste kostnader','total inntekt','arealet under etterspørselskurven'],a:0,expl:'Inntekt minus variable kostnader for alle enheter.'},
{q:'Hvorfor gir prosentvis strømstøtte over en terskel svakere insentiv til å spare?',opts:['Marginalprisen husholdningen betaler blir lavere','Inntekten faller','Strømmen blir dyrere','Støtten er en sumoverføring'],a:0,expl:'Staten betaler mesteparten av den ekstra kostnaden ved å bruke mer.'},
{q:'Når kan det være positiv profitt på lang sikt?',opts:['Når en innsatsfaktor er knapp, f.eks. lisenser eller naturressurser','Aldri','Når MC er stigende','Når prisen er lik MC'],a:0,expl:'Overskuddet er da en rente til den knappe faktoren.'}
],
ex:[
{id:'m08y1',level:2,title:'Kort- og langsiktig tilbud',src:'Ekstra trening',q:String.raw`<p>\(c(y)=2y^2+50\).</p><p>a) Finn tilbudskurven på kort sikt.</p><p>b) Finn tilbudskurven på lang sikt.</p><p>c) Ved \(p=16\): hva produseres, og hva er profitten?</p>`,sol:String.raw`<p><b>a)</b> \(MC=4y\), \(AVC=2y\) med minimum 0. \(y=p/4\).</p><p><b>b)</b> \(AC=2y+50/y\), minimum ved \(y=5\), \(AC=20\). \(y=p/4\) for \(p\ge20\), ellers 0.</p><p><b>c)</b> \(y=4\). Inntekt 64, kostnad 82, profitt \(-18\). På kort sikt produserer den (tapet uten produksjon ville vært 50). På lang sikt går den ut.</p>`},
{id:'m08y2',level:3,title:'Langsiktig likevekt',src:'Ekstra trening',q:String.raw`<p>Hver bedrift har \(c(y)=y^2+100\). Etterspørselen er \(D(p)=2000-50p\). Fri inngang.</p><p>a) Finn langsiktig pris og produksjon per bedrift.</p><p>b) Hvor mange bedrifter?</p><p>c) Etterspørselen øker til \(2500-50p\). Hva skjer på kort og lang sikt?</p>`,sol:String.raw`<p><b>a)</b> \(\min AC\): \(y=10\), \(AC=20\). \(p=20\).</p><p><b>b)</b> \(D=1000\), \(n=100\).</p><p><b>c)</b> Kort sikt med 100 bedrifter: tilbud \(100\cdot p/2=50p\). \(50p=2500-50p\Rightarrow p=25\). Hver produserer 12,5 med profitt \(25\cdot12{,}5-256{,}25=56{,}25\). Lang sikt: nye bedrifter, \(p=20\), \(D=1500\), \(n=150\).</p>`},
{id:'m08y3',level:2,title:'Merit order',src:'Ekstra trening',q:String.raw`<p>Tre kraftverk: vann (kapasitet 50, MC 5), kull (kapasitet 30, MC 40), gass (kapasitet 40, MC 80). Etterspørselen er uelastisk.</p><p>a) Tegn tilbudskurven.</p><p>b) Finn prisen ved etterspørsel 60 og 100.</p><p>c) Hva er overskuddet til vannkraft i hvert tilfelle?</p>`,sol:String.raw`<p><b>a)</b> Trappetrinn: 5 opp til 50, 40 fra 50 til 80, 80 fra 80 til 120.</p><p><b>b)</b> 60: kull er marginal, \(p=40\). 100: gass er marginal, \(p=80\).</p><p><b>c)</b> \(50(40-5)=1750\) og \(50(80-5)=3750\).</p><p><b>Tolkning:</b> Vannkraftens kostnader er de samme, men overskuddet mer enn dobles når gass setter prisen.</p>`},
{id:'m08y4',level:3,title:'Velferd av en stykkskatt',src:'Ekstra trening',q:String.raw`<p>Etterspørsel \(D=100-p\), tilbud \(S=p\). Staten legger en skatt \(t=20\) per enhet.</p><p>a) Finn likevekt før og etter.</p><p>b) Hvem bærer skatten?</p><p>c) Finn dødvektstapet.</p>`,sol:String.raw`<p><b>a)</b> Før: \(p=50\), \(q=50\). Etter: \(100-p_k=p_k-20\Rightarrow p_k=60\), \(p_p=40\), \(q=40\).</p><p><b>b)</b> Konsumentene betaler 10 mer, produsentene får 10 mindre. Like bratte kurver gir lik fordeling.</p><p><b>c)</b> \(\frac12\cdot20\cdot10=100\). Skatteinntekten er 800.</p>`},
{id:'m08y5',level:3,title:'Strømstøtte',src:'Ekstra trening',q:String.raw`<p>En husholdning har \(u=20\ln q+x\), der \(q\) er strøm. Strømprisen er 2 kr/kWh. Staten dekker 90 % av prisen over 0,7 kr.</p><p>a) Finn forbruket med og uten støtte.</p><p>b) Hva koster støtten staten, og hva er dødvektstapet?</p>`,sol:String.raw`<p><b>a)</b> Uten: \(20/q=2\Rightarrow q=10\). Med støtte betaler hun \(0{,}7+0{,}1\cdot1{,}3=0{,}83\): \(q=20/0{,}83\approx24{,}1\).</p><p><b>b)</b> Støtte \(1{,}17\cdot24{,}1\approx28{,}2\). Dødvektstap: arealet mellom kostnaden 2 og betalingsviljen \(20/q\) fra 10 til 24,1: \(\int_{10}^{24.1}(2-20/q)dq=2\cdot14{,}1-20\ln2{,}41\approx28{,}2-17{,}6=10{,}6\).</p><p><b>Tolkning:</b> Ekstra forbruk koster samfunnet 2 kr/kWh, men husholdningen verdsetter det lavere. En sumoverføring på 28,2 kr ville gitt samme hjelp uten tapet.</p>`}
]
});
