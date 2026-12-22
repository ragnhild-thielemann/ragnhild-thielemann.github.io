MIKRO.ext2('m11',{
d:{
'1.':String.raw`<p><b>Konsumenten med kvasilineær nytte</b> \(u=v(x)+y\), der \(y\) er «alt annet» med pris 1. Tilpasning: \(v'(x)=p\). Etterspørselen er den inverse av \(v'\), og den avhenger ikke av inntekt.</p>
<p><b>Hvorfor er dette så nyttig?</b> Den inverse etterspørselskurven \(p=v'(x)\) er nøyaktig betalingsviljen for den siste enheten. Arealet under kurven fra 0 til \(x\) er \(v(x)-v(0)\): total betalingsvilje. Konsumentoverskuddet \(v(x)-px\) er et <i>eksakt</i> mål på nyttegevinsten målt i kroner.</p>
<p><b>Uten kvasilineær nytte</b> er konsumentoverskudd bare en tilnærming, fordi inntektseffekter gjør at betalingsviljen avhenger av hva du allerede har betalt.</p>`,
'2.':String.raw`<p><b>I boksen</b> gir kvasilineær nytte en kontraktskurve som er en rett linje: \(v_A'(x_A)=v_B'(x_B)\) bestemmer fordelingen av \(x\) uavhengig av \(y\). Likevektsprisen er felles MSB i det punktet.</p>
<p><b>Overføringer av \(y\)</b> flytter oss langs kontraktskurven uten å endre \(x\). Effektivitet (hvem får hvor mye \(x\)) og fordeling (hvem får hvor mye \(y\)) skilles helt.</p>`,
'3.':String.raw`<p><b>Med produksjon:</b> En bedrift lager \(x\) med kostnad \(c(x)\) målt i \(y\). Den tilbyr der \(p=c'(x)\). Konsumenten kjøper der \(v'(x)=p\). Likevekten er der \(v'(x)=c'(x)\).</p>
<p><b>Dette er nøyaktig partiell likevekt</b>: etterspørselskurven \(v'\) krysser tilbudskurven \(c'\). Generell likevekt med kvasilineær nytte gir altså samme svar som tilbud og etterspørsel i ett marked.</p>`,
'4.':String.raw`<p><b>Samlet overskudd</b> \(W=v(x)-c(x)\) (pluss start-\(y\), som er en konstant). Det maksimeres der \(v'(x)=c'(x)\), som er likevekten. Konsumentoverskudd + produsentoverskudd = total velferd.</p>
<p><b>Dødvektstap</b> er hvor mye \(W\) faller når \(x\) avviker fra likevekt, for eksempel på grunn av en skatt. Det er trekanten mellom kurvene.</p>
<p><b>Hvorfor kan vi legge sammen kroner fra ulike personer?</b> Med kvasilineær nytte er marginalnytten av \(y\) lik 1 for alle, så én krone er like mye nytte for alle. Pareto-effektivitet er da det samme som å maksimere summen.</p>`,
'5.':String.raw`<p><b>Strategi for eksamensoppgaver av denne typen:</b></p>
<ol><li>Skriv konsumentens FOB: \(v'(x)=p\).</li>
<li>Skriv bedriftens FOB: \(p=c'(x)\).</li>
<li>Likevekt: \(v'(x)=c'(x)\). Finn \(x\) og \(p\).</li>
<li>Profitt \(\pi=px-c(x)\) går til eierne, og inngår i deres inntekt.</li>
<li>Sjekk at \(y\ge0\) for alle (indre løsning).</li>
<li>Tolk: \(MSB=MTB\), effektivt.</li></ol>`
},
c:{
'1.':[
[String.raw`\(u=10\sqrt x+y\), \(p=1\). Finn \(x\) og konsumentoverskuddet.`,String.raw`\(5/\sqrt x=1\Rightarrow x=25\). KO \(=10\cdot5-25=25\).`],
[String.raw`Hvorfor er konsumentoverskuddet eksakt her?`,String.raw`Ingen inntektseffekt på \(x\), så betalingsviljen for hver enhet avhenger ikke av hvor mye penger som er brukt.`]
],
'2.':[
[String.raw`\(u^A=4\ln x_A+y_A\), \(u^B=2\ln x_B+y_B\), totalt 12 enheter \(x\). Finn effektiv fordeling og prisen.`,String.raw`\(4/x_A=2/x_B\Rightarrow x_A=2x_B\). \(x_B=4\), \(x_A=8\). \(p=4/8=0{,}5\).`]
],
'3.':[
[String.raw`\(u=20\ln x+y\), \(c(x)=x^2\). Finn likevekt.`,String.raw`\(20/x=2x\Rightarrow x=\sqrt{10}\approx3{,}16\). \(p=2x\approx6{,}32\).`]
],
'4.':[
[String.raw`\(v(x)=12x-x^2/2\), \(c(x)=x^2\). Finn effektivt \(x\) og \(W\).`,String.raw`\(12-x=2x\Rightarrow x=4\). \(W=48-8-16=24\).`],
[String.raw`Hvorfor kan kroner legges sammen på tvers av personer med kvasilineær nytte?`,String.raw`Marginalnytten av \(y\) er 1 for alle, så en krone flyttet fra én til en annen endrer summen av nytte med null.`]
],
'5.':[
[String.raw`Hva må du sjekke til slutt i en GL-oppgave med kvasilineær nytte?`,String.raw`At alle har nok \(y\) til å betale for \(x\) (indre løsning). Ellers gjelder ikke \(v'(x)=p\).`]
]
},
quiz:[
{q:String.raw`Med \(u=v(x)+y\) er etterspørselen etter \(x\) …`,opts:['uavhengig av inntekt (indre løsning)','proporsjonal med inntekt','uavhengig av pris','avtagende i inntekt'],a:0,expl:String.raw`Den bestemmes av \(v'(x)=p\).`},
{q:'Hva er arealet under den inverse etterspørselskurven fra 0 til x?',opts:['Total betalingsvilje','Konsumentoverskuddet','Utgiften','Profitten'],a:0,expl:String.raw`\(\int_0^x v'(s)ds=v(x)-v(0)\).`},
{q:String.raw`\(v(x)=8\sqrt x\), \(c(x)=x\). Effektiv \(x\)?`,opts:['16','4','8','64'],a:0,expl:String.raw`\(4/\sqrt x=1\Rightarrow x=16\).`},
{q:'Kontraktskurven med kvasilineær nytte er …',opts:['en rett linje','diagonalen','konveks','udefinert'],a:0,expl:'Fordelingen av x er bestemt uavhengig av y.'},
{q:'Samlet overskudd maksimeres der …',opts:['betalingsvilje for siste enhet = grensekostnad','pris = gjennomsnittskostnad','konsumentoverskudd = produsentoverskudd','x = 0'],a:0,expl:String.raw`\(v'(x)=c'(x)\).`},
{q:'Hva tilsvarer dødvektstapet av en skatt i denne modellen?',opts:['Tapt samlet overskudd som ingen får','Skatteinntekten','Tapt konsumentoverskudd','Tapt profitt'],a:0,expl:'Det er trekanten mellom etterspørsel og tilbud mellom gammelt og nytt kvantum.'},
{q:'Hvorfor er partiell likevekt «riktig» med kvasilineær nytte?',opts:['Det er ingen inntektseffekter som sprer seg til andre markeder','Fordi prisen er 1','Fordi profitten er null','Fordi det bare er én konsument'],a:0,expl:'Etterspørselen avhenger ikke av inntekt, så endringer i inntekt fra profitt påvirker ikke markedet for x.'},
{q:String.raw`\(v'(x)=10-x\), \(c'(x)=2\). Hva er KO i likevekt?`,opts:['32','16','64','8'],a:0,expl:String.raw`\(x=8\), \(p=2\). KO \(=\frac12\cdot8\cdot8=32\).`}
],
ex:[
{id:'m11y1',level:2,title:'Partiell likevekt fra GL',src:'Ekstra trening',q:String.raw`<p>Konsument: \(u=30\ln x+y\), \(\omega_y=100\). Bedrift: \(c(x)=x^2/2\), eid av konsumenten.</p><p>a) Finn likevekt.</p><p>b) Finn produsentoverskuddet, konsumentens y og samlet nytte. Kan konsumentoverskuddet måles fra 0?</p>`,sol:String.raw`<p><b>a)</b> \(30/x=x\Rightarrow x=\sqrt{30}\approx5{,}48\), \(p\approx5{,}48\).</p><p><b>b)</b> Produsentoverskudd = profitt: \(px-x^2/2=30-15=15\). Konsumenten betaler \(px=30\) og får profitten 15 tilbake, så \(y=100-30+15=85\). Ressurssjekk: \(100-c(x)=85\). ✓ Konsumentoverskuddet målt fra \(x=0\) er ikke definert, fordi betalingsviljen \(30/x\) for de første enhetene er ubegrenset. Samlet nytte er \(30\ln5{,}48+85\approx136\).</p><p><b>Tolkning:</b> Med \(\ln x\) er betalingsviljen for de første enhetene ubegrenset, så KO målt fra 0 er ikke definert. Sammenlign heller endringer i overskudd.</p>`},
{id:'m11y2',level:2,title:'Skatt og dødvektstap',src:'Ekstra trening',q:String.raw`<p>\(v'(x)=20-x\), \(c'(x)=x\). Staten legger en skatt \(t=4\).</p><p>a) Finn likevekt før og etter.</p><p>b) Finn dødvektstapet.</p>`,sol:String.raw`<p><b>a)</b> Før: \(20-x=x\Rightarrow x=10\), \(p=10\). Etter: \(20-x=x+4\Rightarrow x=8\), \(p_k=12\), \(p_p=8\).</p><p><b>b)</b> \(\frac12\cdot4\cdot2=4\). Skatteinntekt 32.</p>`},
{id:'m11y3',level:3,title:'To konsumenter, én bedrift',src:'Ekstra trening',q:String.raw`<p>\(u^A=12\sqrt{x_A}+y_A\), \(u^B=6\sqrt{x_B}+y_B\). Bedrift \(c(x)=x\) (konstant grensekostnad 1).</p><p>a) Finn likevekt.</p><p>b) Er den effektiv? Begrunn.</p>`,sol:String.raw`<p><b>a)</b> \(p=1\). A: \(6/\sqrt{x_A}=1\Rightarrow x_A=36\). B: \(3/\sqrt{x_B}=1\Rightarrow x_B=9\). Totalt 45.</p><p><b>b)</b> Ja: \(MSB^A=MSB^B=1=MC\). Ingen kan få mer uten at noen andre får mindre eller at ressurser brukes ineffektivt.</p>`},
{id:'m11y4',level:3,title:'Fordeling og effektivitet',src:'Ekstra trening',q:String.raw`<p>Samme økonomi som forrige oppgave. Staten tar 50 enheter \(y\) fra A og gir dem til B.</p><p>a) Hva skjer med \(x_A\) og \(x_B\)?</p><p>b) Hva sier dette om andre velferdsteorem?</p>`,sol:String.raw`<p><b>a)</b> Ingenting, så lenge begge har nok \(y\) til indre løsning. Etterspørselen avhenger ikke av inntekt.</p><p><b>b)</b> Med kvasilineær nytte kan staten omfordele uten å endre det effektive kvantumet. Det er en ekstra tydelig versjon av andre velferdsteorem.</p>`},
{id:'m11y5',level:4,title:'Profitt i GL',src:'Ekstra trening',q:String.raw`<p>\(u=v(x)+y\), \(v(x)=10x-x^2/2\). Bedrift \(c(x)=2x+x^2/2\). Konsumenten eier bedriften og har \(\omega_y=50\).</p><p>a) Finn \(x\), \(p\) og profitt.</p><p>b) Vis at konsumentens budsjett går opp.</p>`,sol:String.raw`<p><b>a)</b> \(10-x=2+x\Rightarrow x=4\), \(p=6\). \(\pi=24-8-8=8\).</p><p><b>b)</b> Utgift \(px=24\). Inntekt \(50+8=58\). \(y=58-24=34\). Ressurssjekk: \(y\) totalt \(=50-c(x)=50-16=34\). ✓</p>`}
]
});
