MIKRO.ext2('m05',{
d:{
'1.':String.raw`<p><b>To perioder er to goder.</b> Konsum i dag \(c_1\) og konsum i morgen \(c_2\) behandles akkurat som to varer. Beholdningen er inntektene \((m_1,m_2)\). Sparer hun \(m_1-c_1\), får hun \((1+r)(m_1-c_1)\) tilbake i periode 2.</p>
<p><b>Budsjettet på to måter:</b></p>
<ul><li>I fremtidsverdi: \((1+r)c_1+c_2=(1+r)m_1+m_2\).</li>
<li>I nåverdi: \(c_1+\frac{c_2}{1+r}=m_1+\frac{m_2}{1+r}\).</li></ul>
<p>Helningen er \(-(1+r)\): én krone konsum i dag koster \(1+r\) kroner konsum i morgen. Prisen på dagens konsum er altså \(1+r\) målt i morgendagens konsum. Linjen går alltid gjennom \((m_1,m_2)\), fordi hun alltid kan la være å låne og spare.</p>`,
'2.':String.raw`<p><b>Tangering:</b> \(MSB=\frac{MU_1}{MU_2}=1+r\). Med \(u=v(c_1)+\beta v(c_2)\) blir det Euler-likningen \(v'(c_1)=\beta(1+r)v'(c_2)\).</p>
<p><b>Tolkning:</b> Venstre side er nytten av én krone brukt i dag. Høyre side er nytten av å spare den: den blir \(1+r\) kroner i morgen, verdt \(v'(c_2)\) hver, men neddiskontert med \(\beta\). I optimum er hun indifferent.</p>
<p><b>Når er konsumet jevnt?</b> Hvis \(\beta(1+r)=1\), er \(v'(c_1)=v'(c_2)\), så \(c_1=c_2\). Er hun mer utålmodig (\(\beta(1+r)\lt1\)), konsumerer hun mest i dag.</p>`,
'3.':String.raw`<p><b>Renten er en pris.</b> Når \(r\) stiger, dreier linjen rundt \((m_1,m_2)\) og blir brattere.</p>
<ul><li><b>Långiver (sparer):</b> SE gir mindre \(c_1\) (dagens konsum er blitt dyrere). Inntektseffekten er positiv: hun eier mer enn hun konsumerer i periode 1, så hun blir rikere. Effekten på \(c_1\) er uviss, men hun blir sikkert bedre stilt og forblir långiver.</li>
<li><b>Låntaker:</b> SE og IE gir begge mindre \(c_1\). Hun låner sikkert mindre. Hun kan bli långiver, men det er uvisst om hun blir bedre eller dårligere stilt.</li></ul>
<p>Dette er nøyaktig beholdningslogikken fra modul 4.</p>`,
'4.':String.raw`<p><b>Nåverdi gjør beløp på ulike tidspunkt sammenlignbare.</b> \(NV=\sum_t\frac{x_t}{(1+r)^t}\). En krone om ett år er verdt \(1/(1+r)\) i dag, fordi du kan sette \(1/(1+r)\) i banken nå og få én krone om ett år.</p>
<p><b>Investeringsregelen:</b> Gjennomfør prosjektet hvis \(NV\gt0\). Det utvider budsjettmengden uavhengig av når du vil konsumere, fordi du kan låne og spare i markedet. Derfor trenger investoren ikke å vite noe om preferansene til eierne (Fishers separasjonsteorem).</p>
<p><b>Nyttige formler:</b> Evig rente \(x/r\). Annuitet over \(T\) år: \(\frac{x}{r}\left(1-\frac{1}{(1+r)^T}\right)\).</p>`,
'5.':String.raw`<p><b>Nominell og reell rente.</b> Med inflasjon \(\pi\) kan én krone spart gi \(1+i\) kroner, men prisene har steget med \(1+\pi\). Kjøpekraften har økt med faktoren \(\frac{1+i}{1+\pi}=1+\rho\). Realrenten er \(\rho=\frac{i-\pi}{1+\pi}\approx i-\pi\).</p>
<p><b>Det er realrenten som styrer valget</b>, fordi konsumenten bryr seg om varer, ikke kroner. Er nominell rente 3 % og inflasjonen 4 %, er realrenten negativ: sparing gir mindre kjøpekraft i morgen.</p>`,
'6.':String.raw`<p><b>Vann i magasinet er en beholdning.</b> Kraftprodusenten kan produsere nå eller spare vannet til senere. Alternativkostnaden ved å bruke vann i dag er den neddiskonterte prisen man kunne fått i fremtiden. Vannverdien er denne alternativkostnaden.</p>
<p><b>Optimal fordeling:</b> Produser i dag til dagens pris er lik vannverdien. Er forventet fremtidig pris høy, sparer man vann, og dagens pris stiger. Dette er grunnen til at strømprisen i Norge påvirkes av forventede priser i Europa, selv når det er mye vann.</p>`
},
c:{
'1.':[
[String.raw`\(m_1=100\), \(m_2=110\), \(r=0{,}1\). Hva er maksimalt konsum i periode 1?`,String.raw`\(100+110/1{,}1=200\). Hun låner hele nåverdien av morgendagens inntekt.`],
[String.raw`Og maksimalt konsum i periode 2?`,String.raw`\(1{,}1\cdot100+110=220\).`],
[String.raw`Hva er prisen på \(c_1\) målt i \(c_2\)?`,String.raw`\(1+r\). Én enhet konsum i dag koster \(1+r\) enheter konsum i morgen.`]
],
'2.':[
[String.raw`\(u=\ln c_1+\ln c_2\), \(r=0\), \(m_1=50\), \(m_2=150\). Finn optimum.`,String.raw`Nåverdi 200. Like vekter og \(r=0\): \(c_1=c_2=100\). Hun låner 50 i periode 1.`],
[String.raw`Hva betyr \(\beta\lt1\)?`,String.raw`Hun er utålmodig: nytte i morgen teller mindre enn nytte i dag.`],
[String.raw`\(u=\ln c_1+0{,}9\ln c_2\), \(r=0\). Hvilken andel av nåverdien bruker hun i periode 1?`,String.raw`\(1/1{,}9\approx52{,}6\,\%\). Som Cobb–Douglas med eksponenter 1 og 0,9.`]
],
'3.':[
[String.raw`En långiver opplever at renten stiger. Hva er sikkert?`,String.raw`Hun blir bedre stilt og forblir långiver. Om hun sparer mer eller mindre er uvisst.`],
[String.raw`Hvorfor låner en låntaker sikkert mindre når renten stiger?`,String.raw`SE gjør dagens konsum dyrere, og IE gjør henne fattigere. Begge trekker mot lavere \(c_1\).`]
],
'4.':[
[String.raw`Hva er nåverdien av 1000 kr hvert år for alltid med \(r=5\,\%\)?`,String.raw`\(1000/0{,}05=20\,000\).`],
[String.raw`Et prosjekt koster 100 i dag og gir 60 om ett år og 60 om to år. \(r=10\,\%\). Lønner det seg?`,String.raw`\(NV=-100+60/1{,}1+60/1{,}21\approx-100+54{,}5+49{,}6=4{,}1\gt0\). Ja.`],
[String.raw`Hvorfor kan bedriften velge investering uten å kjenne eiernes tålmodighet?`,String.raw`Med lån og sparing til samme rente utvider et prosjekt med positiv nåverdi budsjettet for alle eiere. Hver eier kan så flytte konsum som hun vil.`]
],
'5.':[
[String.raw`\(i=6\,\%\), \(\pi=2\,\%\). Hva er realrenten (eksakt)?`,String.raw`\(\frac{1{,}06}{1{,}02}-1\approx3{,}92\,\%\).`],
[String.raw`Hvorfor er realrenten og ikke nominell rente relevant for konsumenten?`,String.raw`Hun bryr seg om hvor mye varer hun kan kjøpe. Nominelle kroner mister verdi med inflasjonen.`]
],
'6.':[
[String.raw`Forventet strømpris om et halvt år øker. Hva skjer med produksjonen og prisen i dag?`,String.raw`Vannverdien øker, så produsenten sparer mer vann. Produksjonen i dag faller og prisen i dag stiger.`]
]
},
quiz:[
{q:String.raw`\(m_1=0\), \(m_2=121\), \(r=10\,\%\). Hvor mye kan hun maksimalt konsumere i dag?`,opts:['110','121','100','133,1'],a:0,expl:String.raw`\(121/1{,}1=110\).`},
{q:String.raw`Hva er helningen på det intertemporale budsjettet i \((c_1,c_2)\)?`,opts:[String.raw`\(-(1+r)\)`,String.raw`\(-1/(1+r)\)`,String.raw`\(-r\)`,'−1'],a:0,expl:String.raw`Én krone mindre konsum i dag gir \(1+r\) kroner mer i morgen.`},
{q:'Renten stiger. Hvem er sikkert bedre stilt?',opts:['En som var långiver','En som var låntaker','Alle','Ingen'],a:0,expl:'Långiveren kan fortsatt velge sitt gamle punkt, som nå koster mindre enn budsjettet.'},
{q:String.raw`Euler-likningen med \(\beta(1+r)=1\) gir …`,opts:['jevnt konsum over tid','alt konsum i periode 1','alt konsum i periode 2','null sparing'],a:0,expl:String.raw`\(v'(c_1)=v'(c_2)\Rightarrow c_1=c_2\). Sparing kan likevel være positiv hvis inntekten er skjevt fordelt.`},
{q:String.raw`Nominell rente 2 %, inflasjon 3 %. Realrenten er omtrent …`,opts:['−1 %','5 %','1 %','−5 %'],a:0,expl:String.raw`\(\rho\approx i-\pi=-1\,\%\).`},
{q:String.raw`Nåverdien av 500 kr i år 2 med \(r=0{,}05\) er omtrent …`,opts:['453,5','476,2','500','525'],a:0,expl:String.raw`\(500/1{,}05^2=500/1{,}1025\approx453{,}5\).`},
{q:'Hva sier Fishers separasjonsteorem?',opts:['Investeringsvalget kan skilles fra konsumvalget når man kan låne og spare fritt','Nominell og reell rente kan skilles','Inntekt og formue er uavhengige','Sparing avhenger ikke av renten'],a:0,expl:'Maksimer nåverdi, og la så hver eier fordele konsumet over tid i kapitalmarkedet.'},
{q:'Hva er vannverdien i et vannkraftsystem?',opts:['Alternativkostnaden ved å bruke vann nå i stedet for senere','Kostnaden ved å bygge dammen','Prisen på drikkevann','Produksjonskostnaden per kWh'],a:0,expl:'Vann brukt i dag kan ikke brukes senere. Verdien av det som går tapt er den forventede neddiskonterte prisen.'}
],
ex:[
{id:'m05y1',level:2,title:'Optimal sparing',src:'Ekstra trening',q:String.raw`<p>\(u=\ln c_1+0{,}8\ln c_2\), \(m_1=180\), \(m_2=0\), \(r=25\,\%\).</p><p>a) Finn \(c_1\), \(c_2\) og sparingen.</p><p>b) Sjekk Euler-likningen.</p>`,sol:String.raw`<p><b>a)</b> Nåverdi 180. Andel i periode 1: \(1/1{,}8=5/9\). \(c_1=100\). Sparing 80. \(c_2=1{,}25\cdot80=100\).</p><p><b>b)</b> \(1/c_1=0{,}8\cdot1{,}25/c_2\Rightarrow 1/100=1/100\). ✓ Her er \(\beta(1+r)=1\), så konsumet er jevnt.</p>`},
{id:'m05y2',level:2,title:'Lån eller spar?',src:'Ekstra trening',q:String.raw`<p>\(u=c_1c_2\), \(m_1=100\), \(m_2=220\).</p><p>a) For hvilke renter låner hun?</p><p>b) Finn \(c_1\) når \(r=10\,\%\).</p>`,sol:String.raw`<p><b>a)</b> Andel 1/2 av nåverdien i periode 1: \(c_1=\frac12(100+220/(1+r))\). Hun låner når \(c_1\gt100\): \(220/(1+r)\gt100\Rightarrow r\lt1{,}2\). Altså for alle renter under 120 %.</p><p><b>b)</b> \(c_1=\frac12(100+200)=150\). Hun låner 50.</p>`},
{id:'m05y3',level:3,title:'Inflasjon og sparing',src:'Ekstra trening',q:String.raw`<p>\(u=\ln c_1+\ln c_2\), \(m_1=200\) (i kroner), \(m_2=0\). Prisen i periode 1 er 1. Nominell rente \(i=10\,\%\), og prisene stiger med \(\pi\) mellom periodene.</p><p>a) Skriv budsjettet i reelle størrelser.</p><p>b) Finn \(c_1\) og \(c_2\) når \(\pi=0\) og når \(\pi=10\,\%\).</p>`,sol:String.raw`<p><b>a)</b> \(c_1+\frac{c_2}{1+\rho}=200\), med \(1+\rho=\frac{1{,}1}{1+\pi}\).</p><p><b>b)</b> Logaritmisk nytte: \(c_1=100\) i begge tilfeller. \(\pi=0\): \(c_2=110\). \(\pi=10\,\%\): \(\rho=0\), \(c_2=100\).</p><p><b>Tolkning:</b> Med log-nytte er SE og IE like store for en sparer, så \(c_1\) påvirkes ikke av renten. Men realrenten bestemmer hvor mye hun får i periode 2.</p>`},
{id:'m05y4',level:3,title:'Studielån',src:'Ekstra trening',q:String.raw`<p>En student har \(m_1=50\) og forventer \(m_2=300\). Hun kan låne til 5 % og spare til 2 %.</p><p>a) Tegn budsjettmengden.</p><p>b) Hvorfor er den knekket, og hvor?</p>`,sol:String.raw`<p><b>a)</b> Fra \((50,300)\): mot høyre (lån) med helning \(-1{,}05\), til \(c_1=50+300/1{,}05\approx335{,}7\). Mot venstre (sparing) med helning \(-1{,}02\), til \(c_2=300+1{,}02\cdot50=351\).</p><p><b>b)</b> Knekken er i \((m_1,m_2)\). Lån er dyrere enn det sparing gir, så linjen er brattere til høyre for knekken. Mange vil ende akkurat i knekken: de verken låner eller sparer.</p>`},
{id:'m05y5',level:2,title:'Investering med nåverdi',src:'Ekstra trening',q:String.raw`<p>En vindpark koster 1000 i dag og gir 120 per år i 15 år. \(r=6\,\%\).</p><p>a) Regn nåverdien.</p><p>b) Hva er den høyeste renten som gjør prosjektet lønnsomt (omtrent)?</p>`,sol:String.raw`<p><b>a)</b> Annuitet: \(\frac{120}{0{,}06}(1-1{,}06^{-15})=2000\cdot(1-0{,}417)\approx1165\). \(NV\approx165\gt0\).</p><p><b>b)</b> Prøv 8 %: \(1500(1-1{,}08^{-15})=1500\cdot0{,}685\approx1027\). Prøv 9 %: \(1333(1-0{,}275)\approx967\). Internrenten er omtrent 8,4 %.</p>`}
]
});
