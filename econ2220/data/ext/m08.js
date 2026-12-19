/* Utvidelse modul 8: Tilbud og strømmarkedet */
{const SR=String.raw,M=MIKRO.modules.find(m=>m.id==='m08');
M.theory+=SR`
<h2>Fordypning A: Bedriftens tilbudskurve</h2>
<p>En prisfast bedrift maksimerer \(\pi=py-c_v(y)-F\). FOB: \(p=c_v'(y)=MC(y)\). Andreordensbetingelse: \(MC'(y)\ge0\), altså på den <i>stigende</i> delen av MC.</p>
<h3>Nedleggelsesbetingelsen</h3>
<p>Bedriften sammenligner å produsere med å produsere null:</p>
<ul><li><b>Uunngåelige faste kostnader</b> (kort sikt): \(\pi(y)=py-c_v(y)-F\) mot \(\pi(0)=-F\). Produser hvis \(py-c_v(y)\ge0\iff p\ge AVC(y)\).</li>
<li><b>Unngåelige faste kostnader</b> (lang sikt, eller kvasifaste): \(\pi(0)=0\). Produser hvis \(p\ge AC(y)\).</li></ul>
<p>Tilbudskurven er derfor MC-kurven over minimum av AVC (kort sikt) eller over minimum av AC (lang sikt). Under nedleggelsesprisen er tilbudet null. Utsatt eksamen V26 oppgave 2 ber om nettopp denne figuren for begge typer faste kostnader.</p>
<h3>Produsentoverskudd</h3>
<p>\(PO=py-c_v(y)\): inntekt minus variable kostnader. Grafisk er det arealet mellom prislinjen og MC-kurven (fra 0 til \(y\)), fordi \(c_v(y)=\int_0^yMC(s)\,ds\). Profitten er \(PO-F\).</p>
<h3>Inverse tilbudskurver og tolkning</h3>
<p>Den inverse tilbudskurven \(p(y)=MC(y)\) sier hvilken pris som trengs for å få bedriften til å produsere enhet nummer \(y\). Det er den samme logikken som invers etterspørsel = marginal betalingsvilje.</p>

<h2>Fordypning B: Fra bedrift til bransje</h2>
<h3>Kort sikt</h3>
<p>Bransjetilbudet er den <b>horisontale summen</b> av bedriftenes tilbudskurver: ved hver pris, legg sammen kvantumene. Med \(n\) like bedrifter er \(S(p)=n\,y(p)\). Bedrifter med ulike kostnader starter å produsere ved ulike priser, så bransjetilbudet kan ha knekker og hopp.</p>
<h3>Lang sikt med fri etablering</h3>
<p>Hvis \(p>\min AC\), tjener bedriftene positiv profitt, og nye bedrifter kommer inn. Tilbudet øker og prisen faller. Hvis \(p\lt\min AC\), går bedrifter ut. Langsiktig likevekt:</p>
\[p^*=\min AC,\qquad \pi=0 .\]
<p>Langsiktig bransjetilbud er horisontalt ved \(\min AC\) (hvis alle har samme teknologi og faktorprisene ikke endres). Etterspørselen bestemmer bare antall bedrifter: \(n=D(p^*)/y^*\).</p>
<p>«Null profitt» betyr null <i>økonomisk</i> profitt: alle innsatsfaktorer, inkludert eierens tid og kapital, får sin alternativavkastning.</p>
<h3>Rente og faste faktorer</h3>
<p>Hvis en faktor er knapp (en god tomt, et fossefall, en konsesjon), kan bedrifter tjene mer enn null selv med fri etablering. Denne meravkastningen er <b>økonomisk rente</b>. Den tilfaller eieren av den knappe faktoren. Hvis faktoren kan selges, vil prisen på den stige til renten er kapitalisert, og den som kjøper faktoren, tjener null.</p>

<h2>Fordypning C: Velferd, skatt og inngrep</h2>
<p>Samfunnsøkonomisk overskudd \(=KO+PO\) er størst i konkurranselikevekten (med kvasilineær nytte og uten eksternaliteter). Inngrep som flytter kvantumet bort fra likevekten, gir et <b>dødvektstap</b>.</p>
<h3>Skattefordeling</h3>
<p>En stykkskatt \(t\) skaper en kile mellom konsumentprisen \(p_d\) og produsentprisen \(p_s=p_d-t\). Det spiller ingen rolle hvem som formelt betaler. Den siden som er <b>minst elastisk</b>, bærer mest. Med lineære kurver og helninger \(b\) (etterspørsel) og \(d\) (tilbud) er konsumentenes andel \(\frac{d}{b+d}\).</p>
<p>Dødvektstapet er omtrent \(\frac12t\Delta q\). Det vokser med kvadratet av skatten: dobbel skatt gir omtrent fire ganger så stort tap.</p>
<h3>Makspris</h3>
<p>En makspris under likevektsprisen gir overskuddsetterspørsel. Kvantumet bestemmes av tilbudet. Dødvektstapet er trekanten mellom kurvene fra makspriskvantumet til likevektskvantumet. I tillegg kan varene havne hos feil konsumenter (rasjonering etter kø eller tilfeldighet).</p>

<h2>Fordypning D: Strømmarkedet</h2>
<h3>Merit order</h3>
<p>Kraftverk har svært ulike marginalkostnader: vann og vind nesten null, kjernekraft lav, kull og gass høy (brensel og CO₂-kvoter). Ranger dem etter MC og legg kapasitetene etter hverandre: den samlede tilbudskurven blir en trapp. Etterspørselen er svært uelastisk på kort sikt. Prisen settes av det dyreste verket som trengs: det <b>marginale</b> verket.</p>
<h3>Inframarginal rente</h3>
<p>Alle verk får samme pris. Et vannkraftverk med MC nær null tjener \(p\) per MWh når gass setter prisen. Det er grunnrente. Seminar 6: tre gassverk med MC 50, 80 og 120 øre og kapasitet 100 kWh, etterspørsel 180: prisen blir 80 øre. Verk 1 får produsentoverskudd \((0.80-0.50)\cdot100=30\) kr, verk 2 null, verk 3 produserer ikke.</p>
<h3>Hvorfor ikke «gjennomsnittspris»?</h3>
<p>Det er fristende å si at prisen burde vært gjennomsnittskostnaden. Men med én pris er det bare marginalprisen som gir riktig signal: forbrukere bør bruke strøm så lenge de verdsetter den minst like høyt som kostnaden ved å produsere én MWh til (gass), ikke kostnaden for vann som uansett produseres.</p>
<h3>Vannverdien</h3>
<p>Vann i et magasin kan brukes i dag eller spares. Bruker man det i dag, kan det ikke brukes senere. Alternativkostnaden er den forventede prisen man kunne fått senere, diskontert: <b>vannverdien</b>. En vannkraftprodusent produserer i dag hvis \(p_0(1+r)>p_1^e\) (seminar 6, oppg. 3). Derfor følger norske strømpriser europeiske gasspriser selv om nesten all norsk kraft er vann: vannverdien bestemmes av hva vannet kan erstatte senere.</p>
<h3>Norgespris og strømstøtte</h3>
<p>Med Norgespris betaler husholdningen 50 øre/kWh uansett markedspris (seminar 6, oppg. 4). Husholdningen tilpasser seg slik at \(MSB=50\) øre, også når det koster 200 øre å produsere den siste kWh. Resultatet er høyere forbruk i dyre perioder, et dødvektstap og høyere press på prisene for andre. Obligen i V26 sammenligner prisstøtte med kontantstøtte (se modul 1 og 3): kontantstøtte med samme kostnad gir minst like høy nytte.</p>

<h2>Vanlige feil i modul 8</h2>
<ul>
<li>Å la tilbudskurven gå ned til \(y=0\) langs MC: under min AVC er tilbudet null.</li>
<li>Å blande AVC og AC i nedleggelsesbetingelsen.</li>
<li>Å summere tilbudskurver vertikalt i stedet for horisontalt.</li>
<li>Å tro at den som formelt betaler skatten, bærer den.</li>
<li>Å si at strømprisen settes av gjennomsnittskostnaden.</li>
<li>Å glemme vannverdien: vannkraft har lav driftskostnad, men høy alternativkostnad.</li>
</ul>`;

M.examples+=SR`
<h2>Eksempel 3: Tilbudskurve med nedleggelse</h2>
<p>\(c(y)=y^2+10y+100\) (de 100 er uunngåelige). \(MC=2y+10\), \(AVC=y+10\), min AVC \(=10\) ved \(y=0\). Tilbud: \(y=(p-10)/2\) for \(p\ge10\). Lang sikt (100 unngåelige): min AC ved \(MC=AC\): \(2y+10=y+10+100/y\Rightarrow y=10\), \(AC=30\). Tilbud: \(y=(p-10)/2\) for \(p\ge30\), ellers 0. Ved \(p=30\) hopper tilbudet fra 0 til 10.</p>

<h2>Eksempel 4: Strømmarked med tall (seminar 6)</h2>
<p>Tre gassverk à 100 kWh med MC 50, 80 og 120 øre. Faste kostnader 20 kr hver. Etterspørsel 180 kWh.</p>
<ul><li>Pris: 80 øre (verk 2 er marginalt).</li><li>PO: verk 1: 30 kr, verk 2: 0, verk 3: 0.</li><li>Profitt: 10, −20, −20.</li><li>Kort sikt: verk 2 er indifferent (\(p=AVC\)). Lang sikt: verk 2 og 3 vil gå ut med mindre prisen av og til er høyere (for eksempel i perioder med høy etterspørsel).</li></ul>
<p>Lærdom: verk som bare produserer i toppbelastning, må få priser over MC i noen timer for å dekke faste kostnader. Prisspisser er en del av hvordan et strømmarked finansierer kapasitet.</p>

<h2>Eksempel 5: Langsiktig likevekt</h2>
<p>\(c(y)=y^2+64\) for alle bedrifter, etterspørsel \(D(p)=400-10p\). Min AC: \(y=8\), \(p=16\). \(D(16)=240\), \(n=30\) bedrifter. Hvis etterspørselen øker til \(D=500-10p\): på kort sikt (30 bedrifter med \(y=p/2\)) gir \(15p=500-10p\Rightarrow p=20\), positiv profitt. På lang sikt kommer nye bedrifter inn til \(p=16\) igjen, \(n=340/8=42.5\).</p>`;

M.quiz.push(
{q:'Når produserer en bedrift med uunngåelige faste kostnader på kort sikt?',opts:['Når p ≥ min AVC','Når p ≥ min AC','Når p ≥ MC','Alltid'],a:0,expl:'De faste kostnadene påløper uansett, så det holder at inntektene dekker de variable kostnadene.'},
{q:'Hva er produsentoverskudd grafisk?',opts:['Arealet mellom prislinjen og MC-kurven','Arealet under etterspørselskurven','Profitten pluss variable kostnader','Arealet under MC'],a:0,expl:'PO = py − c_v(y), og c_v(y) er arealet under MC.'},
{q:'Langsiktig likevekt med fri etablering og like bedrifter gir …',opts:['p = min AC og null profitt','p = MC og positiv profitt','p = min AVC','et fast antall bedrifter uavhengig av etterspørselen'],a:0,expl:'Inngang og utgang presser prisen til bunnen av AC.'},
{q:'Hvem bærer mest av en stykkskatt?',opts:['Den minst elastiske siden','Den som formelt betaler','Alltid konsumentene','Alltid produsentene'],a:0,expl:'Den som har færrest alternativer, kan minst unngå skatten.'},
{q:'I et strømmarked med merit order settes prisen av …',opts:['MC til det dyreste verket som trengs','gjennomsnittlig MC','MC til det billigste verket','staten'],a:0,expl:'Det marginale verket må få dekket sin MC for å produsere.'},
{q:'Hvorfor følger norske strømpriser europeiske gasspriser?',opts:['Vannverdien bestemmes av hva vannet kan erstatte senere og i andre land','Fordi Norge bruker mye gass','Fordi staten bestemmer det','Fordi vannkraft har høy MC'],a:0,expl:'Alternativkostnaden for vann er den prisen vannet kan selges for senere, og den påvirkes av gasskraft.'},
{q:'Hva skjer når skatten dobles i et lineært marked?',opts:['Dødvektstapet blir omtrent firedoblet','Dødvektstapet dobles','Dødvektstapet halveres','Uendret'],a:0,expl:'DWL ≈ ½·t·Δq, og Δq er proporsjonal med t.'},
{q:'Norgespris gir husholdningen fast pris 50 øre når markedsprisen er 2 kr. Hva skjer?',opts:['Forbruket blir høyere enn samfunnsøkonomisk optimalt','Forbruket blir optimalt','Forbruket faller','Ingen endring'],a:0,expl:'Husholdningen bruker strøm så lenge verdien er minst 50 øre, selv om kostnaden er 2 kr.'}
);

M.exercises.push(
{id:'m08x1',level:2,title:'Tilbudskurve med to typer faste kostnader (utsatt V26)',src:'Basert på utsatt eksamen V26, oppgave 2',
q:SR`<p>\(c(y)=\frac12y^2+2y+F\), \(F=32\).</p><ol type="a"><li>Finn MC, AVC og AC, og tegn dem.</li><li>Finn tilbudskurven når \(F\) er uunngåelig.</li><li>Finn tilbudskurven når \(F\) er unngåelig.</li><li>Forklar hvorfor profitten går mot null på lang sikt hvis det er fri etablering.</li></ol>`,
sol:SR`<p><b>a)</b> \(MC=y+2\), \(AVC=\frac12y+2\), \(AC=\frac12y+2+32/y\). Min AC: \(y+2=\frac12y+2+32/y\Rightarrow y^2=64\Rightarrow y=8\), \(AC=10\).</p><p><b>b)</b> Min AVC \(=2\) ved \(y=0\). Tilbud: \(y=p-2\) for \(p\ge2\).</p><p><b>c)</b> \(y=p-2\) for \(p\ge10\), ellers 0. Hopp fra 0 til 8 ved \(p=10\).</p><p><b>d)</b> Hvis \(p>10\), tjener bedriftene positiv profitt. Nye bedrifter etablerer seg, bransjetilbudet øker og prisen faller. Det fortsetter til \(p=10=\min AC\). Mekanismen krever fri etablering, at nye bedrifter har tilgang til samme teknologi, og at ingen knappe faktorer gir rente.</p>`},
{id:'m08x2',level:2,title:'Merit order med etterspørselskurve',src:'Basert på seminar 6 (V26)',
q:SR`<p>Et kraftmarked har: vann 300 MWh (MC 5), kjernekraft 200 MWh (MC 30), gass 400 MWh (MC 90). Etterspørselen er \(D(p)=700-2p\).</p><ol type="a"><li>Tegn tilbudstrappen og finn likevekten.</li><li>Finn produsentoverskuddet for hver teknologi.</li><li>En CO₂-avgift øker gassens MC til 120. Hva skjer?</li></ol>`,
sol:SR`<p><b>a)</b> Trapp: 5 opp til 300, 30 fra 300 til 500, 90 fra 500 til 900. Ved \(p=30\): \(D=640>500\). Ved \(p=90\): \(D=520\). Prisen må være 90, med gass som marginalt verk: \(q=520\), gass produserer 20.</p><p><b>b)</b> Vann: \((90-5)\cdot300=25500\). Kjernekraft: \((90-30)\cdot200=12000\). Gass: 0.</p><p><b>c)</b> \(D(120)=460\lt 500\). Gass er ikke lenger nødvendig. Prisen settes der etterspørselen treffer kjernekrafttrinnet: \(q=500\) krever \(p=100\), men da er \(D=500\). Prisen blir 100, kvantum 500. Kjernekraft er på kapasitetsgrensen og tjener knapphetsrente. Gass produserer ikke. Avgiften fjernet gassen fra markedet.</p>`},
{id:'m08x3',level:3,title:'Vannverdi',src:'Basert på seminar 6 (V26)',
q:SR`<p>En vannkraftprodusent har 100 MWh i magasinet og kan produsere dem i dag eller neste periode. Prisen i dag er \(p_0=60\), forventet pris neste periode er \(p_1^e=70\). Renten er 10 %. MC er null.</p><ol type="a"><li>Når bør hun produsere?</li><li>Hvilken pris i dag gjør henne indifferent?</li><li>Diskuter hvorfor usikkerhet og begrenset magasinkapasitet påvirker valget.</li></ol>`,
sol:SR`<p><b>a)</b> Nåverdi av å vente: \(70/1.1=63.6>60\). Hun venter.</p><p><b>b)</b> \(p_0=63.6\).</p><p><b>c)</b> Hvis prisen neste periode kan bli svært høy (tørrår, kald vinter), har vann en opsjonsverdi: man beholder muligheten til å selge når det er mest verdt. Begrenset magasin trekker motsatt vei: fylles magasinet, må vannet slippes uansett, og da er vannverdien lav. Derfor er vannverdien lav om høsten i våte år og høy på senvinteren i tørre år.</p>`},
{id:'m08x4',level:2,title:'Skattefordeling og dødvektstap',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(D(p)=120-2p\), \(S(p)=4p\).</p><ol type="a"><li>Finn likevekten.</li><li>En skatt \(t=9\) legges på produsentene. Finn konsumentprisen, produsentprisen og kvantumet.</li><li>Hvor mye av skatten bærer konsumentene?</li><li>Finn skatteproveny og dødvektstap.</li><li>Hva hadde skjedd om skatten ble lagt på konsumentene?</li></ol>`,
sol:SR`<p><b>a)</b> \(120-2p=4p\Rightarrow p=20\), \(q=80\).</p><p><b>b)</b> \(120-2p_d=4(p_d-9)\Rightarrow 6p_d=156\Rightarrow p_d=26\), \(p_s=17\), \(q=68\).</p><p><b>c)</b> Konsumentene: \(26-20=6\) av 9 (2/3). Produsentene: 3 (1/3). Etterspørselen er minst prisfølsom (\(dD/dp=-2\) mot \(dS/dp=4\)), så konsumentene bærer mest.</p><p><b>d)</b> Proveny \(9\cdot68=612\). DWL \(=\frac12\cdot9\cdot12=54\).</p><p><b>e)</b> Akkurat det samme. Konsumentene ville betalt 26 inkludert skatt, produsentene fått 17.</p>`},
{id:'m08x5',level:3,title:'Norgespris og dødvektstap',src:'Basert på seminar 6 (V26)',
q:SR`<p>En husholdning har \(u=4\sqrt e+x\), der \(e\) er strøm (kWh/100) og \(x\) annet. Markedsprisen er \(p=2\), og samfunnets kostnad er lik markedsprisen.</p><ol type="a"><li>Finn forbruket uten støtte.</li><li>Med Norgespris betaler husholdningen 0,5. Finn forbruket.</li><li>Hva koster støtten staten? Hva er dødvektstapet?</li><li>Hvilken engangsoverføring gir husholdningen samme nytte som Norgespris? Er den billigere for staten?</li></ol>`,
sol:SR`<p><b>a)</b> \(\frac2{\sqrt e}=2\Rightarrow e=1\).</p><p><b>b)</b> \(\frac2{\sqrt e}=0.5\Rightarrow e=16\).</p><p><b>c)</b> Kostnad: \((2-0.5)\cdot16=24\). Nytte av ekstra strøm: \(4\sqrt{16}-4\sqrt1=12\). Kostnad av ekstra strøm: \(2\cdot15=30\). DWL \(=30-12=18\).</p><p><b>d)</b> Nyttegevinsten for husholdningen: med Norgespris \(4\cdot4-0.5\cdot16=8\) (pluss inntekt), uten støtte \(4-2=2\). Forskjell 6. En overføring på 6 gir samme nytte (kvasilineær). Den koster 6 mot 24: billigere med 18, som er nøyaktig dødvektstapet.</p>`},
{id:'m08x6',level:2,title:'Langsiktig likevekt og antall bedrifter',src:'Ny oppgave i eksamensstil',
q:SR`<p>Alle bedrifter har \(c(y)=2y^2+50\). Etterspørselen er \(D(p)=1000-20p\).</p><ol type="a"><li>Finn langsiktig pris, produksjon per bedrift og antall bedrifter.</li><li>Etterspørselen øker til \(D=1400-20p\). Hva skjer på kort sikt (fast antall bedrifter) og på lang sikt?</li></ol>`,
sol:SR`<p><b>a)</b> Min AC: \(4y=2y+50/y\Rightarrow y=5\), \(p=20\). \(D=600\), \(n=120\).</p><p><b>b)</b> Kort sikt: hver bedrift \(y=p/4\), \(S=30p\). \(30p=1400-20p\Rightarrow p=28\), \(y=7\), profitt \(28\cdot7-98-50=48\). Lang sikt: nye bedrifter etablerer seg til \(p=20\), \(D=1000\), \(n=200\).</p>`},
{id:'m08x7',level:3,title:'Makspris',src:'Ny oppgave i eksamensstil',
q:SR`<p>Leiemarkedet: \(D(p)=200-p\), \(S(p)=p-40\) (\(p\) i hundre kroner, \(q\) i leiligheter).</p><ol type="a"><li>Finn likevekten.</li><li>Kommunen innfører makspris 100. Hva skjer med kvantum og velferd?</li><li>Hvorfor kan tapet bli større enn trekanten?</li></ol>`,
sol:SR`<p><b>a)</b> \(200-p=p-40\Rightarrow p=120\), \(q=80\).</p><p><b>b)</b> Tilbud ved 100: 60. Etterspørsel: 100. Overskuddsetterspørsel 40. Omsatt kvantum 60. Betalingsvilje for leilighet nr. 60: \(200-60=140\). DWL \(=\frac12(140-100)\cdot20=400\).</p><p><b>c)</b> Leilighetene fordeles ikke nødvendigvis til dem med høyest betalingsvilje (kø, bekjentskaper). Da blir velferdstapet større. I tillegg kommer kostnader ved søking og ventetid.</p>`},
{id:'m08x8',level:4,title:'Grunnrenteskatt',src:'Ny oppgave i eksamensstil',
q:SR`<p>Et vannkraftverk produserer 1000 MWh, har MC 10 kr/MWh og faste kostnader 20 000 kr. Strømprisen er 80 kr/MWh.</p><ol type="a"><li>Finn profitten.</li><li>Staten innfører en skatt på 50 % av profitten. Endres produksjonen?</li><li>Sammenlign med en skatt på 30 kr/MWh.</li></ol>`,
sol:SR`<p><b>a)</b> \(80\,000-10\,000-20\,000=50\,000\).</p><p><b>b)</b> Nei. Profittskatt endrer ikke hvilket valg som gir høyest profitt: \(0.5\pi\) maksimeres av samme \(y\). Grunnrenten kan skattlegges uten effektivitetstap.</p><p><b>c)</b> En stykkskatt øker MC til 40. Fortsatt under 80, så produksjonen endres ikke her. Men for et verk med MC 60 ville skatten fått det til å stoppe produksjonen: en stykkskatt vrir valget, en ren profittskatt gjør det ikke.</p>`}
);}
