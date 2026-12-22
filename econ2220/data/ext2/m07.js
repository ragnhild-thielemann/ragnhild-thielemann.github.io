MIKRO.ext2('m07',{
d:{
'1.':String.raw`<p><b>Hvorfor skille ut kostnadsminimering?</b> Uansett hvor mye bedriften vil produsere, bør den gjøre det billigst mulig. Det gjelder også monopoler og bedrifter med konstant skalautbytte, der profittmaksimering er vanskelig. Problemet er \(\min w_1x_1+w_2x_2\) gitt \(f(x_1,x_2)=y\).</p>
<p><b>Grafisk:</b> Isokostlinjer \(w_1x_1+w_2x_2=C\) har helning \(-w_1/w_2\). Finn den laveste isokostlinjen som berører isokvanten for \(y\). Tangering: \(MTSB=w_1/w_2\).</p>
<p><b>Tolkning:</b> \(MP_1/w_1=MP_2/w_2\): den siste kronen gir like mye produksjon i begge faktorer. Hvis ikke, kunne man flyttet en krone og produsert det samme billigere.</p>
<p><b>Betingede faktoretterspørsler</b> \(x_i(w_1,w_2,y)\) er løsningen. Kostnadsfunksjonen er \(c(w,y)=w_1x_1+w_2x_2\) i optimum.</p>`,
'2.':String.raw`<p><b>Mønster for alle Cobb–Douglas-oppgaver:</b> (1) Tangering gir et forhold mellom faktorene. (2) Sett inn i \(f=y\) og løs for den ene. (3) Finn den andre. (4) Regn ut kostnaden.</p>
<p>Med \(f=\sqrt{x_1x_2}\): \(x_2/x_1=w_1/w_2\Rightarrow x_2=x_1w_1/w_2\). Inn: \(x_1\sqrt{w_1/w_2}=y\Rightarrow x_1=y\sqrt{w_2/w_1}\). Tilsvarende \(x_2=y\sqrt{w_1/w_2}\). Kostnad: \(c=2y\sqrt{w_1w_2}\). Konstant skalautbytte gir kostnad proporsjonal med \(y\).</p>`,
'3.':String.raw`<p><b>Generelt</b> for \(f=x_1^ax_2^b\): \(c(w,y)=K\,w_1^{a/(a+b)}w_2^{b/(a+b)}\,y^{1/(a+b)}\), der \(K\) er en konstant.</p>
<p><b>Hva du kan lese av eksponenten på \(y\):</b> \(1/(a+b)\gt1\) (avtagende skalautbytte) gir stigende gjennomsnittskostnad. \(1/(a+b)=1\) gir konstant. \(1/(a+b)\lt1\) gir fallende: stordriftsfordeler.</p>
<p><b>Kostnadsandeler:</b> Andelen av kostnaden som går til faktor 1 er \(a/(a+b)\), på samme måte som budsjettandelene i konsumentteorien.</p>`,
'4.':String.raw`<p><b>Kostnadsbegrepene:</b></p>
<ul><li>\(c(y)=F+c_v(y)\): fast pluss variabel kostnad.</li>
<li>Gjennomsnittskostnad \(AC=c(y)/y\), gjennomsnittlig variabel kostnad \(AVC=c_v(y)/y\).</li>
<li>Grensekostnad \(MC=c'(y)\).</li></ul>
<p><b>Viktige sammenhenger:</b> MC krysser AC og AVC i deres bunnpunkter. Grunnen: hvis den neste enheten koster mindre enn snittet, trekker den snittet ned; koster den mer, trekker den snittet opp. AC er U-formet når faste kostnader dominerer ved lav produksjon og stigende MC dominerer ved høy.</p>
<p><b>Huskeregel:</b> \(AC=AVC+F/y\). Avstanden mellom dem krymper når \(y\) øker.</p>`,
'5.':String.raw`<p><b>Kort sikt:</b> Noen faktorer er faste, så kostnaden er minst like høy som på lang sikt. Lang-sikt-AC er den nedre omhyllingskurven til alle kort-sikt-AC: for hvert \(y\) velges den beste mengden kapital.</p>
<p><b>Tangering, ikke bunnpunkt:</b> Lang-sikt-AC berører hver kort-sikt-AC i ett punkt, men ikke nødvendigvis i kort-sikt-kurvens bunnpunkt (bare når lang-sikt-AC er flat).</p>`,
'6.':String.raw`<p><b>Shephards lemma:</b> \(\partial c/\partial w_i=x_i(w,y)\). Kostnaden stiger med faktorprisen ganger mengden du bruker. Omtilpasningen har ingen førsteordenseffekt, fordi kombinasjonen allerede var kostnadsminimerende (envelope-teoremet).</p>
<p><b>Bruk på eksamen:</b> Har du kostnadsfunksjonen, kan du finne faktoretterspørselen ved derivasjon. Eksempel: \(c=2y\sqrt{w_1w_2}\) gir \(x_1=y\sqrt{w_2/w_1}\).</p>`
},
c:{
'1.':[
[String.raw`Hva er helningen på en isokostlinje?`,String.raw`\(-w_1/w_2\).`],
[String.raw`I et punkt er \(MP_1/w_1=2\) og \(MP_2/w_2=1\). Hva bør bedriften gjøre?`,String.raw`Bruke mer av faktor 1 og mindre av faktor 2. Én krone flyttet gir 2 enheter mer og 1 mindre.`],
[String.raw`Hvorfor er kostnadsminimering relevant også for et monopol?`,String.raw`Alle som vil maksimere profitt, må produsere sitt valgte kvantum billigst mulig. Kostnadsminimering forutsetter ikke prisfast tilpasning.`]
],
'2.':[
[String.raw`\(f=\sqrt{x_1x_2}\), \(w_1=4\), \(w_2=1\), \(y=10\). Finn \(x_1\), \(x_2\) og \(c\).`,String.raw`\(x_1=10\sqrt{1/4}=5\), \(x_2=10\sqrt4=20\). \(c=20+20=40\). Sjekk: \(2\cdot10\cdot\sqrt4=40\).`],
[String.raw`Hva skjer med \(x_1\) når \(w_1\) stiger?`,String.raw`Den faller, og \(x_2\) øker. Bedriften bytter bort fra faktoren som ble dyrere, og holder \(y\) fast.`]
],
'3.':[
[String.raw`\(f=x_1^{0.25}x_2^{0.25}\). Hvordan avhenger \(c\) av \(y\)?`,String.raw`\(c\propto y^{1/0{,}5}=y^2\). Avtagende skalautbytte gir kvadratisk kostnad.`],
[String.raw`\(f=x_1^{0.3}x_2^{0.7}\). Hvilken andel av kostnaden går til faktor 1?`,String.raw`30 %.`]
],
'4.':[
[String.raw`\(c(y)=100+y^2\). Finn MC, AC, og hvor AC er minst.`,String.raw`\(MC=2y\), \(AC=100/y+y\). Min der \(MC=AC\): \(2y=100/y+y\Rightarrow y=10\). \(AC=20\).`],
[String.raw`Hvorfor krysser MC AC i bunnpunktet?`,String.raw`Når MC er under AC, trekker hver ny enhet snittet ned. Når MC er over, trekker den det opp. Snittet er derfor lavest der de er like.`],
[String.raw`Hva skjer med AVC hvis den faste kostnaden dobles?`,String.raw`Ingenting. AVC avhenger bare av variable kostnader. AC flyttes opp.`]
],
'5.':[
[String.raw`Hvorfor kan kort-sikt-kostnaden aldri være lavere enn lang-sikt-kostnaden?`,String.raw`På lang sikt kan bedriften velge den faste faktoren fritt, inkludert verdien den har på kort sikt. Flere valg gir aldri høyere minimumskostnad.`]
],
'6.':[
[String.raw`\(c=3y\,w_1^{1/3}w_2^{2/3}\). Finn \(x_2\).`,String.raw`\(x_2=\partial c/\partial w_2=2y\,w_1^{1/3}w_2^{-1/3}=2y(w_1/w_2)^{1/3}\).`]
]
},
quiz:[
{q:String.raw`Ved kostnadsminimering gjelder …`,opts:[String.raw`\(MTSB=w_1/w_2\)`,String.raw`\(MTSB=p\)`,String.raw`\(MP_1=MP_2\)`,String.raw`\(w_1=w_2\)`],a:0,expl:'Isokvanten tangerer den laveste isokostlinjen.'},
{q:String.raw`\(c(y)=50+5y+y^2\). Hva er MC ved \(y=10\)?`,opts:['25','15','20','100'],a:0,expl:String.raw`\(MC=5+2y=25\).`},
{q:String.raw`Samme \(c(y)\). Hvor er AC minst?`,opts:[String.raw`\(y=\sqrt{50}\approx7{,}1\)`,String.raw`\(y=5\)`,String.raw`\(y=10\)`,String.raw`\(y=25\)`],a:0,expl:String.raw`\(AC=50/y+5+y\). \(AC'=-50/y^2+1=0\Rightarrow y=\sqrt{50}\).`},
{q:'Konstant skalautbytte gir …',opts:['konstant gjennomsnittskostnad','fallende gjennomsnittskostnad','stigende grensekostnad','null kostnad'],a:0,expl:String.raw`\(c(w,y)=y\,c(w,1)\), så AC = MC = konstant.`},
{q:'Hva sier Shephards lemma?',opts:['Den deriverte av kostnadsfunksjonen mht. en faktorpris er den betingede faktoretterspørselen','MC = AC i bunnpunktet','Kostnaden er lineær i y','Profitten er null'],a:0,expl:String.raw`\(\partial c/\partial w_i=x_i(w,y)\).`},
{q:String.raw`\(f=x_1^{0.5}x_2^{0.5}\), \(w_1=w_2=4\). Kostnaden per enhet er …`,opts:['8','4','16','2'],a:0,expl:String.raw`\(c=2y\sqrt{16}=8y\).`},
{q:'Lang-sikt-AC er …',opts:['den nedre omhyllingskurven til kort-sikt-AC-ene','summen av kort-sikt-AC-ene','alltid over kort-sikt-AC','lik kort-sikt-MC'],a:0,expl:'For hvert y velges den kapitalmengden som gir lavest kostnad.'},
{q:'Når w₁ stiger og y holdes fast, vil x₁ …',opts:['falle eller være uendret','øke','øke hvis faktor 1 er mindreverdig','alltid være uendret'],a:0,expl:'Betinget faktoretterspørsel faller alltid (svakt) i egen pris. Uendret for perfekte komplementer.'}
],
ex:[
{id:'m07y1',level:2,title:'Kostnadsfunksjon fra produktfunksjon',src:'Ekstra trening',q:String.raw`<p>\(f=x_1^{0.5}x_2^{0.25}\).</p><p>a) Finn betingede faktoretterspørsler.</p><p>b) Finn \(c(w_1,w_2,y)\).</p><p>c) Hva slags skalautbytte, og hva betyr det for AC?</p>`,sol:String.raw`<p><b>a)</b> Tangering: \(\frac{0.5x_2}{0.25x_1}=\frac{w_1}{w_2}\Rightarrow x_2=\frac{w_1x_1}{2w_2}\). Inn: \(x_1^{0.5}\left(\frac{w_1x_1}{2w_2}\right)^{0.25}=y\Rightarrow x_1^{0.75}=y\left(\frac{2w_2}{w_1}\right)^{0.25}\Rightarrow x_1=y^{4/3}\left(\frac{2w_2}{w_1}\right)^{1/3}\). \(x_2=\frac{w_1}{2w_2}x_1\).</p><p><b>b)</b> \(c=w_1x_1+w_2x_2=\frac32w_1x_1=\frac32 y^{4/3}w_1^{2/3}(2w_2)^{1/3}\).</p><p><b>c)</b> \(0{,}5+0{,}25=0{,}75\lt1\): avtagende. \(AC\propto y^{1/3}\), stigende.</p>`},
{id:'m07y2',level:2,title:'Kostnadskurvene',src:'Ekstra trening',q:String.raw`<p>\(c(y)=y^3-6y^2+15y+20\).</p><p>a) Finn MC, AVC og AC.</p><p>b) Finn minimum for AVC.</p><p>c) Vis at MC = AVC i det punktet.</p>`,sol:String.raw`<p><b>a)</b> \(MC=3y^2-12y+15\), \(AVC=y^2-6y+15\), \(AC=AVC+20/y\).</p><p><b>b)</b> \(AVC'=2y-6=0\Rightarrow y=3\). \(AVC=6\).</p><p><b>c)</b> \(MC(3)=27-36+15=6\). ✓</p><p><b>Tolkning:</b> Under \(p=6\) vil bedriften stenge på kort sikt, fordi den ikke dekker variable kostnader.</p>`},
{id:'m07y3',level:3,title:'Kort og lang sikt',src:'Ekstra trening',q:String.raw`<p>\(f=\sqrt{x_1x_2}\), \(w_1=w_2=1\). På kort sikt er \(x_2=\bar x\).</p><p>a) Finn kort-sikt-kostnaden \(c_s(y,\bar x)\).</p><p>b) Vis at \(c_s\ge c_l=2y\), med likhet når \(\bar x=y\).</p>`,sol:String.raw`<p><b>a)</b> \(x_1=y^2/\bar x\). \(c_s=y^2/\bar x+\bar x\).</p><p><b>b)</b> \(c_s-2y=\frac{y^2-2y\bar x+\bar x^2}{\bar x}=\frac{(y-\bar x)^2}{\bar x}\ge0\). Null bare når \(\bar x=y\), som er den optimale kapitalmengden på lang sikt.</p>`},
{id:'m07y4',level:2,title:'Perfekte substitutter i produksjon',src:'Ekstra trening',q:String.raw`<p>\(f=2x_1+x_2\), \(w_1=3\), \(w_2=1\).</p><p>a) Hva er billigst å bruke?</p><p>b) Finn \(c(y)\).</p><p>c) Ved hvilken \(w_1\) skifter bedriften faktor?</p>`,sol:String.raw`<p><b>a)</b> Produksjon per krone: faktor 1 gir \(2/3\), faktor 2 gir 1. Bruk bare faktor 2.</p><p><b>b)</b> \(x_2=y\), \(c=y\).</p><p><b>c)</b> Når \(2/w_1\gt1\), dvs. \(w_1\lt2\). Da er \(c=w_1y/2\).</p>`},
{id:'m07y5',level:3,title:'Shephard baklengs',src:'Ekstra trening',q:String.raw`<p>En bedrift har \(c(w_1,w_2,y)=y(w_1+w_2+2\sqrt{w_1w_2})\).</p><p>a) Finn betingede faktoretterspørsler.</p><p>b) Hvilket skalautbytte har teknologien?</p>`,sol:String.raw`<p><b>a)</b> \(x_1=y(1+\sqrt{w_2/w_1})\), \(x_2=y(1+\sqrt{w_1/w_2})\).</p><p><b>b)</b> Kostnaden er proporsjonal med \(y\), så skalautbyttet er konstant.</p>`}
]
});
