MIKRO.ext2('m09',{
d:{
'1.':String.raw`<p><b>Edgeworth-boksen</b> viser alle måter å fordele den totale mengden av to goder mellom to personer. Bredden er totalt gode 1 (\(\omega_1^A+\omega_1^B\)), høyden totalt gode 2. A måles fra nedre venstre hjørne, B fra øvre høyre. Hvert punkt i boksen er en <i>allokering</i>: det fastsetter hva begge får, og ingenting går til spille.</p>
<p><b>Indifferenskurvene:</b> A sine er vanlige. B sine er speilvendt (rotert 180°), så B blir bedre stilt mot nedre venstre hjørne.</p>
<p><b>Linsen:</b> Mellom de to kurvene gjennom beholdningspunktet ligger allokeringene som gjør begge bedre stilt. Den eksisterer når MSB-ene er ulike.</p>`,
'2.':String.raw`<p><b>Pareto-effektiv</b> betyr at det ikke går an å gjøre én bedre stilt uten å gjøre en annen dårligere stilt. I boksen: indifferenskurvene tangerer hverandre, \(MSB^A=MSB^B\). Ellers finnes det en linse med gevinster.</p>
<p><b>Kontraktskurven</b> er alle Pareto-effektive punkter. Den del av den som ligger i linsen, er kjernen: de effektive byttene begge frivillig vil godta.</p>
<p><b>Viktig:</b> Effektivitet sier ingenting om rettferdighet. Allokeringen der A får alt, er Pareto-effektiv.</p>`,
'3.':String.raw`<p><b>Walras-likevekt:</b> Priser slik at når hver person maksimerer nytte gitt sin beholdning, går markedene opp: summen av etterspørsel er lik summen av beholdning for hvert gode.</p>
<p><b>Grafisk:</b> Budsjettlinjen går gjennom \(\omega\) med helning \(-p_1/p_2\). Begge tangerer den i samme punkt.</p>
<p><b>Walras' lov:</b> Verdien av samlet overskuddsetterspørsel er null for alle priser. Med to goder betyr det at hvis ett marked går opp, går også det andre opp. Derfor trenger du bare løse ett marked, og du kan sette én pris lik 1.</p>`,
'4.':String.raw`<p><b>Oppskrift med Cobb–Douglas:</b></p>
<ol><li>Sett \(p_2=1\). Skriv inntektene \(m^A=p_1\omega_1^A+\omega_2^A\), \(m^B=p_1\omega_1^B+\omega_2^B\).</li>
<li>Etterspørselen etter gode 1: \(x_1^i=a_im^i/p_1\).</li>
<li>Sett \(x_1^A+x_1^B=\omega_1^A+\omega_1^B\) og løs for \(p_1\).</li>
<li>Sett inn for å finne allokeringen. Kontroller gode 2.</li></ol>
<p><b>Intuisjon for likevektsprisen:</b> Høyere \(p_1\) når gode 1 er knapt totalt, eller når folk som liker gode 1 eier mye av gode 2 (de har mye kjøpekraft til å by opp prisen).</p>`,
'5.':String.raw`<p><b>Første velferdsteorem:</b> Enhver Walras-likevekt er Pareto-effektiv. Grunnen: Begge tangerer samme budsjettlinje, så \(MSB^A=p_1/p_2=MSB^B\). Forutsetninger: fullkommen konkurranse, ingen eksternaliteter, monotone preferanser.</p>
<p><b>Andre velferdsteorem:</b> Ethvert Pareto-effektivt punkt kan oppnås som likevekt, dersom man fordeler beholdningene riktig først (krever konvekse preferanser). Poenget: effektivitet og fordeling kan i prinsippet skilles. Staten kan omfordele med sumoverføringer og la markedet gjøre resten.</p>
<p><b>Begrensning:</b> Sumoverføringer som ikke avhenger av adferd er vanskelige i praksis. Virkelige skatter vrir valgene.</p>`,
'6.':String.raw`<p><b>Med kvasilineær nytte</b> \(u^i=v_i(x_1)+x_2\) er kontraktskurven en <i>vertikal</i> linje (eller horisontal, avhengig av hvilket gode som er lineært): effektivitet bestemmer hvor mye av gode 1 hver får, uavhengig av fordelingen av gode 2. Fordelingen av gode 2 er bare overføringer.</p>
<p>Dette er grunnen til at vi i partiell likevekt kan snakke om «effektivt kvantum» uten å si noe om hvem som får overskuddet.</p>`
},
c:{
'1.':[
[String.raw`A har (3, 7), B har (7, 3). Hvor bred og høy er boksen?`,String.raw`Bredde \(3+7=10\), høyde \(7+3=10\).`],
[String.raw`Hvor i boksen er B best stilt?`,String.raw`Nær A sitt origo (nede til venstre), der A har lite og B har nesten alt.`],
[String.raw`Hva betyr det at det finnes en linse gjennom \(\omega\)?`,String.raw`At det finnes bytter som gjør begge bedre stilt. Det skjer når \(MSB^A\ne MSB^B\) i \(\omega\).`]
],
'2.':[
[String.raw`\(u^A=x_1x_2\), \(u^B=x_1x_2\), totalt (10, 10). Finn kontraktskurven.`,String.raw`\(x_2^A/x_1^A=(10-x_2^A)/(10-x_1^A)\Rightarrow x_2^A=x_1^A\). Diagonalen.`],
[String.raw`Er allokeringen der A får alt Pareto-effektiv?`,String.raw`Ja (med monotone preferanser). Du kan ikke gjøre B bedre stilt uten å ta noe fra A.`]
],
'3.':[
[String.raw`Hvorfor kan vi sette \(p_2=1\)?`,String.raw`Bare relative priser betyr noe for valgene. Ganger du alle priser med samme tall, endres ingenting.`],
[String.raw`Walras' lov: hvis markedet for gode 1 går opp, hva med gode 2?`,String.raw`Det går også opp. Verdien av overskuddsetterspørselen summerer seg til null.`]
],
'4.':[
[String.raw`\(u^A=x_1^{0.5}x_2^{0.5}\), \(u^B=x_1^{0.5}x_2^{0.5}\), \(\omega^A=(10,0)\), \(\omega^B=(0,10)\). Finn \(p_1/p_2\).`,String.raw`\(p_2=1\). \(m^A=10p_1\), \(m^B=10\). Gode 1: \(\frac{5p_1+5}{p_1}=10\Rightarrow p_1=1\). Allokering: begge får (5, 5).`],
[String.raw`Samme, men A har \(u^A=x_1^{0.8}x_2^{0.2}\). Blir \(p_1\) høyere eller lavere?`,String.raw`Høyere: A vil beholde mer gode 1. Gode 1: \(\frac{0.8\cdot10p_1+0.5\cdot10}{p_1}=10\Rightarrow8p_1+5=10p_1\Rightarrow p_1=2{,}5\).`]
],
'5.':[
[String.raw`Hvorfor er en Walras-likevekt Pareto-effektiv?`,String.raw`Begge setter MSB lik samme prisforhold, så MSB-ene er like, og det finnes ingen linse igjen.`],
[String.raw`Hva sier andre velferdsteorem om omfordeling?`,String.raw`Ønsker man en annen effektiv fordeling, kan man omfordele beholdningene med sumoverføringer og la markedet finne likevekten.`]
],
'6.':[
[String.raw`\(u^A=2\ln x_1+x_2\), \(u^B=\ln x_1+x_2\), totalt 9 enheter gode 1. Finn effektiv fordeling av gode 1.`,String.raw`\(MSB\) like: \(2/x_1^A=1/x_1^B\Rightarrow x_1^A=2x_1^B\). \(3x_1^B=9\Rightarrow x_1^B=3\), \(x_1^A=6\). Uansett gode 2.`]
]
},
quiz:[
{q:'Hva er et punkt i Edgeworth-boksen?',opts:['En allokering mellom to personer','En budsjettlinje','En indifferenskurve','Et prisforhold'],a:0,expl:'Det fastsetter hvor mye av hvert gode begge personene får.'},
{q:'Pareto-effektivitet i boksen krever …',opts:[String.raw`\(MSB^A=MSB^B\)`,String.raw`\(MSB^A=1\)`,'Lik fordeling','At prisene er like'],a:0,expl:'Kurvene må tangere hverandre (indre løsning).'},
{q:'Første velferdsteorem sier at …',opts:['enhver konkurranselikevekt er Pareto-effektiv','enhver effektiv allokering er rettferdig','alle får lik nytte','markedet gir lik fordeling'],a:0,expl:'Under forutsetningene (ingen eksternaliteter, fullkommen konkurranse).'},
{q:String.raw`Begge har \(u=x_1x_2\). \(\omega^A=(8,2)\), \(\omega^B=(2,8)\). Likevektsprisen \(p_1/p_2\) er …`,opts:['1','4','0,25','2'],a:0,expl:String.raw`Symmetri. Sjekk: \(m^A=8p_1+2\), \(m^B=2p_1+8\). Gode 1: \(\frac{10p_1+10}{2p_1}=10\Rightarrow p_1=1\).`},
{q:'Kontraktskurven er …',opts:['alle Pareto-effektive allokeringer','alle allokeringer i linsen','budsjettlinjen','alle punkter med lik fordeling'],a:0,expl:'Punktene der kurvene tangerer hverandre.'},
{q:'Hva krever andre velferdsteorem i tillegg til forutsetningene i det første?',opts:['Konvekse preferanser','Like preferanser','Kvasilineær nytte','Bare to personer'],a:0,expl:'Ellers finnes det kanskje ingen priser som støtter det effektive punktet.'},
{q:'Med kvasilineær nytte er kontraktskurven …',opts:['en rett linje parallell med en akse','diagonalen','en sirkel','tom'],a:0,expl:'Effektiv mengde av det ikke-lineære godet avhenger ikke av fordelingen av det lineære.'},
{q:'Walras\' lov sier at …',opts:['verdien av samlet overskuddsetterspørsel er null','alle markeder alltid går opp','prisene er like','etterspørsel er lik tilbud for ett gode'],a:0,expl:'Følger av at alle oppfyller budsjettet. Derfor holder det å løse ett marked.'}
],
ex:[
{id:'m09y1',level:2,title:'Walras-likevekt',src:'Ekstra trening',q:String.raw`<p>\(u^A=x_1^{1/3}x_2^{2/3}\), \(u^B=x_1^{2/3}x_2^{1/3}\). \(\omega^A=(9,0)\), \(\omega^B=(0,9)\).</p><p>a) Finn likevektsprisen (\(p_2=1\)).</p><p>b) Finn allokeringen.</p><p>c) Vis at MSB-ene er like.</p>`,sol:String.raw`<p><b>a)</b> \(m^A=9p_1\), \(m^B=9\). Gode 1: \(\frac{3p_1+6}{p_1}=9\Rightarrow p_1=1\).</p><p><b>b)</b> A: \(x_1=3\), \(x_2=6\). B: \(x_1=6\), \(x_2=3\).</p><p><b>c)</b> \(MSB^A=\frac{1}{2}\frac{x_2}{x_1}=1\). \(MSB^B=2\frac{x_2}{x_1}=1\). Like, og lik \(p_1/p_2\).</p>`},
{id:'m09y2',level:3,title:'Kontraktskurve med ulike preferanser',src:'Ekstra trening',q:String.raw`<p>\(u^A=x_1x_2^2\), \(u^B=x_1x_2\). Totalt (12, 12).</p><p>a) Finn kontraktskurven.</p><p>b) Tegn den. Hvorfor buer den?</p>`,sol:String.raw`<p><b>a)</b> \(MSB^A=\frac{x_2^A}{2x_1^A}\), \(MSB^B=\frac{12-x_2^A}{12-x_1^A}\). Likhet: \(x_2^A(12-x_1^A)=2x_1^A(12-x_2^A)\Rightarrow x_2^A=\frac{24x_1^A}{12+x_1^A}\).</p><p><b>b)</b> Går fra (0, 0) til (12, 12), men ligger over diagonalen: ved \(x_1^A=6\) er \(x_2^A=8\). A liker gode 2 relativt mer, så effektivitet gir A forholdsvis mer gode 2.</p>`},
{id:'m09y3',level:2,title:'Linsen og gevinster ved bytte',src:'Ekstra trening',q:String.raw`<p>\(u^A=u^B=x_1x_2\). \(\omega^A=(2,8)\), \(\omega^B=(8,2)\).</p><p>a) Finn MSB for begge i \(\omega\).</p><p>b) Hvilket bytte ønsker de?</p><p>c) Finn likevekten og nyttegevinsten.</p>`,sol:String.raw`<p><b>a)</b> \(MSB^A=8/2=4\), \(MSB^B=2/8=0{,}25\).</p><p><b>b)</b> A vil ha mer gode 1, B mer gode 2.</p><p><b>c)</b> Symmetri gir \(p_1=1\), begge får (5, 5). Nytte fra 16 til 25 for begge.</p>`},
{id:'m09y4',level:3,title:'Andre velferdsteorem i praksis',src:'Ekstra trening',q:String.raw`<p>\(u^A=u^B=x_1x_2\), totalt (10, 10). Staten ønsker allokeringen der A får (7, 7).</p><p>a) Er den effektiv?</p><p>b) Finn en omfordeling av beholdninger og priser som gjør den til likevekt.</p>`,sol:String.raw`<p><b>a)</b> Ja, den ligger på diagonalen, som er kontraktskurven.</p><p><b>b)</b> MSB = 1, så \(p_1=p_2=1\). A trenger inntekt 14, B inntekt 6. Enhver beholdning med verdi 14 for A virker, f.eks. \(\omega^A=(7,7)\) eller \(\omega^A=(10,4)\).</p>`},
{id:'m09y5',level:3,title:'Kvasilineær bytteøkonomi',src:'Ekstra trening',q:String.raw`<p>\(u^A=4\sqrt{x_1}+x_2\), \(u^B=2\sqrt{x_1}+x_2\). Totalt 10 enheter gode 1 og nok gode 2 til indre løsning. \(\omega^A=(5,\cdot)\), \(\omega^B=(5,\cdot)\).</p><p>a) Finn effektiv fordeling av gode 1.</p><p>b) Finn likevektsprisen \(p_1\) (\(p_2=1\)).</p>`,sol:String.raw`<p><b>a)</b> \(2/\sqrt{x_1^A}=1/\sqrt{x_1^B}\Rightarrow x_1^A=4x_1^B\). \(x_1^B=2\), \(x_1^A=8\).</p><p><b>b)</b> \(p_1=MSB^A=2/\sqrt8\approx0{,}71\). A kjøper 3 enheter fra B for \(3\cdot0{,}71\approx2{,}12\) enheter gode 2.</p>`}
]
});
