MIKRO.ext2('m12',{
d:{
'1.':String.raw`<p><b>En eksternalitet</b> er en virkning på andre som ikke går gjennom prisene. Fabrikken som slipper ut, tar ikke hensyn til skaden på fiskerne nedstrøms, fordi ingen betaler eller får betalt for det.</p>
<p><b>Privat og samfunnsøkonomisk kostnad:</b> Bedriften produserer der \(p=MC_{privat}\). Samfunnet ønsker \(p=MC_{privat}+MD\), der \(MD\) er marginal skade. Med negativ eksternalitet blir det produsert for mye. I GL-språk: \(MSB\ne MTB_{sosial}\), selv om \(MSB=MTB_{privat}\).</p>
<p><b>Positiv eksternalitet</b> (f.eks. vaksiner, forskning): for lite produseres, fordi produsenten ikke får betalt for nytten andre får.</p>`,
'2.':String.raw`<p><b>Løsninger:</b></p>
<ul><li><b>Pigou-skatt</b> \(t=MD\) i optimum: bedriften må ta hensyn til skaden.</li>
<li><b>Omsettelige kvoter:</b> staten setter mengden, markedet setter prisen. I teorien gir det samme utfall som Pigou-skatt.</li>
<li><b>Coase:</b> Med klare eiendomsrettigheter og lave transaksjonskostnader kan partene forhandle seg frem til effektivt nivå, uansett hvem som får rettigheten. Fordelingen avhenger av hvem som har rettigheten, men effektiviteten gjør det ikke (med kvasilineær nytte).</li>
<li><b>Direkte regulering:</b> enkelt, men gir ikke kostnadseffektiv fordeling av rensing mellom bedrifter.</li>
<li><b>Sammenslåing:</b> internaliserer eksternaliteten i én beslutningstaker.</li></ul>`,
'3.':String.raw`<p><b>Kollektive goder</b> er ikke-rivaliserende (din bruk reduserer ikke min) og ofte ikke-ekskluderbare (kan ikke stenge noen ute). Eksempler: forsvar, fyrtårn, klimatiltak.</p>
<p><b>Samuelson-betingelsen:</b> Effektivt nivå er der <i>summen</i> av MSB for alle er lik MTB: \(\sum_iMSB_i=MTB\). Alle får nytte av den samme enheten, så betalingsviljen legges sammen vertikalt.</p>
<p><b>Gratispassasjerproblemet:</b> Hver person tar bare hensyn til egen MSB. Frivillige bidrag gir derfor for lite av godet.</p>`,
'4.':String.raw`<p><b>Skatt eller subsidie for å rette opp en eksternalitet?</b> På kort sikt kan en skatt på utslipp og en subsidie for å redusere utslipp gi samme tilpasning for den enkelte bedrift: begge gjør at hver enhet utslipp koster \(t\) (enten i skatt eller i tapt subsidie).</p>
<p><b>Forskjellen på lang sikt:</b> Subsidien øker profitten i den forurensende bransjen. Det trekker inn flere bedrifter, eller holder bedrifter inne som burde gått ut. Samlet utslipp kan bli høyere. Skatten reduserer profitten, og bransjen krymper til riktig størrelse. Subsidien må også finansieres med skatter andre steder.</p>`,
'5.':String.raw`<p><b>Markedsmakt bryter første velferdsteorem.</b> En monopolist setter \(MR=MC\), der \(MR=p+p'(x)x\lt p\). Da er \(p\gt MC\): prisen forbrukeren betaler (og MSB) er større enn kostnaden ved å lage én enhet til (MTB). Det produseres for lite, og det oppstår et dødvektstap.</p>
<p><b>Påslagsregelen:</b> \(\frac{p-MC}{p}=\frac{1}{|\varepsilon|}\). Jo mindre elastisk etterspørselen er, desto høyere påslag.</p>
<p><b>Hvorfor ikke bare prisregulere?</b> En makspris lik MC gir effektivt kvantum, men kan gi tap for bedriften hvis den har store faste kostnader (naturlig monopol).</p>`,
'6.':String.raw`<p><b>Fordeling og effektivitet.</b> Første velferdsteorem sier at markedet gir effektivitet, men ikke rettferdighet. Andre velferdsteorem sier at enhver effektiv allokering kan oppnås med sumoverføringer.</p>
<p><b>I praksis</b> finnes knapt rene sumoverføringer: inntektsskatt påvirker arbeid, formueskatt påvirker sparing. Derfor er det ofte en avveining mellom effektivitet og fordeling (store-kake-mot-lik-deling).</p>`
},
c:{
'1.':[
[String.raw`Privat \(MC=x\), marginal skade \(MD=2\), etterspørsel \(p=20-x\). Finn markedsutfall og effektivt kvantum.`,String.raw`Marked: \(20-x=x\Rightarrow x=10\). Effektivt: \(20-x=x+2\Rightarrow x=9\). Det produseres én enhet for mye.`],
[String.raw`Hvorfor er markedet ineffektivt med en eksternalitet, når første velferdsteorem sier det motsatte?`,String.raw`Teoremet forutsetter at alle virkninger går gjennom prisene. Med eksternaliteter er det ett «gode» (skaden) som ikke har noen pris.`]
],
'2.':[
[String.raw`Hva er riktig Pigou-skatt i forrige eksempel?`,String.raw`\(t=MD=2\). Da er \(20-x=x+2\), som gir \(x=9\).`],
[String.raw`Coase: fabrikken har rett til å forurense. Hvordan når man effektivt nivå?`,String.raw`Fiskerne betaler fabrikken for å redusere utslipp så lenge skaden de unngår er større enn fabrikkens tapte profitt.`],
[String.raw`Når virker ikke Coase-forhandling?`,String.raw`Når det er mange parter, høye transaksjonskostnader, uklare rettigheter eller asymmetrisk informasjon.`]
],
'3.':[
[String.raw`To personer har \(MSB_1=10-G\) og \(MSB_2=6-G\). \(MTB=4\). Finn effektivt \(G\).`,String.raw`\(16-2G=4\Rightarrow G=6\). (Begge MSB er positive ved \(G=6\).)`],
[String.raw`Hvorfor legges betalingsviljen sammen vertikalt for kollektive goder?`,String.raw`Alle får nytte av den samme enheten. Den samlede verdien av én enhet er summen av hva hver person er villig til å betale.`]
],
'4.':[
[String.raw`Hvorfor kan en subsidie for utslippsreduksjon gi høyere samlet utslipp enn en skatt?`,String.raw`Subsidien øker profitten, så flere bedrifter går inn i bransjen eller blir værende. Hver bedrift slipper ut mindre, men summen kan bli høyere.`]
],
'5.':[
[String.raw`\(p=20-x\), \(MC=4\). Finn monopolkvantum og dødvektstap.`,String.raw`\(MR=20-2x=4\Rightarrow x=8\), \(p=12\). Effektivt: \(x=16\). Dødvektstap \(\frac12\cdot8\cdot8=32\).`],
[String.raw`Elastisiteten er \(-2\). Hva er påslaget?`,String.raw`\(\frac{p-MC}{p}=\frac12\): prisen er dobbelt så høy som MC.`]
],
'6.':[
[String.raw`Hvorfor er inntektsskatt ikke en sumoverføring?`,String.raw`Den avhenger av hvor mye man jobber, så den endrer marginale beslutninger.`]
]
},
quiz:[
{q:'En negativ eksternalitet i produksjon gir …',opts:['for høy produksjon','for lav produksjon','effektiv produksjon','ingen produksjon'],a:0,expl:'Bedriften ser bare privat kostnad, som er lavere enn den samfunnsøkonomiske.'},
{q:'Pigou-skatten skal settes lik …',opts:['marginal skade i optimum','gjennomsnittlig skade','profitten','prisen'],a:0,expl:'Da internaliseres eksternaliteten på marginen.'},
{q:'Samuelson-betingelsen er …',opts:[String.raw`\(\sum MSB_i=MTB\)`,String.raw`\(MSB_i=MTB\) for alle`,String.raw`\(MSB=p\)`,String.raw`\(\sum MTB=MSB\)`],a:0,expl:'Betalingsviljen for et kollektivt gode summeres over alle som får nytte.'},
{q:'Coase-teoremet sier at …',opts:['med lave transaksjonskostnader gir forhandling effektivt utfall uansett hvem som har rettighetene','staten må alltid skattlegge','eksternaliteter kan ikke løses','kvoter er bedre enn skatt'],a:0,expl:'Fordelingen avhenger av rettighetene, effektiviteten gjør det ikke.'},
{q:String.raw`Monopol: \(p=30-x\), \(MC=6\). Kvantum?`,opts:['12','24','18','6'],a:0,expl:String.raw`\(MR=30-2x=6\Rightarrow x=12\).`},
{q:'Hvorfor gir monopol ineffektivitet i GL?',opts:['p > MC, så MSB > MTB','p < MC','Profitten er positiv','Kvantumet er for høyt'],a:0,expl:'Konsumentene verdsetter en ekstra enhet høyere enn kostnaden ved å lage den.'},
{q:'Gratispassasjerproblemet betyr at …',opts:['frivillige bidrag gir for lite av kollektive goder','alle bruker for mye av kollektive goder','private goder blir for dyre','staten produserer for mye'],a:0,expl:'Hver person ignorerer nytten bidraget gir andre.'},
{q:'Hva skiller en skatt og en subsidie på lang sikt?',opts:['Subsidien kan trekke flere bedrifter inn i bransjen','Ingenting','Skatten gir høyere utslipp','Subsidien reduserer profitten'],a:0,expl:'Inngang og utgang påvirkes av profitt, og subsidien øker den.'}
],
ex:[
{id:'m12y1',level:2,title:'Pigou-skatt',src:'Ekstra trening',q:String.raw`<p>Etterspørsel \(p=100-2x\). Privat \(MC=10+x\). Marginal skade \(MD=0{,}5x\).</p><p>a) Finn markedsutfallet.</p><p>b) Finn effektivt kvantum.</p><p>c) Finn Pigou-skatten og dødvektstapet uten regulering.</p>`,sol:String.raw`<p><b>a)</b> \(100-2x=10+x\Rightarrow x=30\), \(p=40\).</p><p><b>b)</b> \(100-2x=10+1{,}5x\Rightarrow x\approx25{,}7\).</p><p><b>c)</b> \(t=MD(25{,}7)\approx12{,}9\). Dødvektstapet er trekanten mellom sosial grensekostnad \(10+1{,}5x\) og etterspørselen fra 25,7 til 30. Ved \(x=30\) er sosial MC 55 og prisen 40, et gap på 15. Arealet er \(\frac12\cdot15\cdot4{,}3\approx32\).</p>`},
{id:'m12y2',level:2,title:'Kollektivt gode',src:'Ekstra trening',q:String.raw`<p>Tre naboer vurderer gatelys. MSB: \(10-G\), \(8-G\), \(6-G\). Kostnad per lys: 6.</p><p>a) Finn effektivt antall.</p><p>b) Hva skjer med frivillige bidrag?</p>`,sol:String.raw`<p><b>a)</b> \(24-3G=6\Rightarrow G=6\). Ved \(G=6\) er MSB for nabo 3 lik 0, så summen gjelder fortsatt for alle tre.</p><p><b>b)</b> Hver nabo kjøper til egen MSB = 6. Nabo 1 vil ha 4, de andre vil ha 2 og 0. Når nabo 1 har kjøpt 4, ønsker ingen andre mer. \(G=4\lt6\): gratispassasjer.</p>`},
{id:'m12y3',level:3,title:'Monopol og regulering',src:'Ekstra trening',q:String.raw`<p>\(p=60-x\), \(c(x)=200+10x\).</p><p>a) Finn monopolutfallet og profitten.</p><p>b) Staten setter makspris lik MC. Hva skjer?</p><p>c) Hva med makspris lik AC?</p>`,sol:String.raw`<p><b>a)</b> \(MR=60-2x=10\Rightarrow x=25\), \(p=35\). \(\pi=875-450=425\).</p><p><b>b)</b> \(p=10\), \(x=50\). Profitt \(500-700=-200\). Bedriften går ut på lang sikt.</p><p><b>c)</b> \(60-x=200/x+10\Rightarrow x^2-50x+200=0\Rightarrow x\approx45{,}6\). \(p\approx14{,}4\). Null profitt, lite dødvektstap.</p>`},
{id:'m12y4',level:3,title:'Coase',src:'Ekstra trening',q:String.raw`<p>En fabrikk tjener \(\pi(e)=20e-e^2\) på utslipp \(e\). En fisker taper \(D(e)=e^2\).</p><p>a) Finn effektivt \(e\).</p><p>b) Fabrikken har rett til å forurense. Beskriv forhandlingen.</p><p>c) Fiskeren har rett til rent vann. Beskriv forhandlingen.</p>`,sol:String.raw`<p><b>a)</b> \(\max 20e-e^2-e^2\): \(20-4e=0\Rightarrow e=5\).</p><p><b>b)</b> Uten avtale velger fabrikken \(e=10\). Fiskeren betaler for å få ned til 5: fabrikken taper \(100-75=25\), fiskeren sparer \(100-25=75\). Enhver betaling mellom 25 og 75 virker.</p><p><b>c)</b> Uten avtale \(e=0\). Fabrikken betaler for å få slippe ut 5: tjener 75, fiskeren taper 25. Betaling mellom 25 og 75.</p><p><b>Tolkning:</b> \(e=5\) i begge tilfeller. Bare hvem som betaler hvem endres.</p>`},
{id:'m12y5',level:3,title:'Kvoter mot skatt',src:'Ekstra trening',q:String.raw`<p>To bedrifter har rensekostnad \(c_1(a)=a^2\) og \(c_2(a)=2a^2\), der \(a\) er rensing. Staten vil ha 30 enheter samlet rensing.</p><p>a) Finn kostnadseffektiv fordeling.</p><p>b) Hvilken skatt per utslippsenhet gir dette?</p><p>c) Hvorfor er krav om 15 hver dyrere?</p>`,sol:String.raw`<p><b>a)</b> Like marginale rensekostnader: \(2a_1=4a_2\Rightarrow a_1=2a_2\). \(3a_2=30\Rightarrow a_2=10\), \(a_1=20\). Kostnad \(400+200=600\).</p><p><b>b)</b> \(t=2a_1=40\). Hver renser til marginal kostnad er 40.</p><p><b>c)</b> 15 hver: \(225+450=675\gt600\). Den billige renseren burde gjort mer.</p>`}
]
});
