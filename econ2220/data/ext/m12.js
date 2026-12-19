/* Utvidelse modul 12: Markedssvikt */
{const SR=String.raw,M=MIKRO.modules.find(m=>m.id==='m12');
M.theory+=SR`
<h2>Fordypning A: Eksternaliteter i GL-modellen</h2>
<p>En <b>eksternalitet</b> er en virkning av én aktørs valg på andres nytte eller produksjon som ikke går gjennom prisene. GL-notatet gir dagligdagse eksempler: en venn som inviterer deg til lunsj, nettverkseffekter mellom Android og iPhone, naboens hage eller fest.</p>
<h3>Modellen</h3>
<p>To konsumenter har</p>
\[U_i=u_i(x_i)+c_i-\mu X,\qquad X=x_A+x_B .\]
<p>Hver enhet \(x\) som noen konsumerer, reduserer <i>alles</i> nytte med \(\mu\) (kullrøyk som skitner til rent tøy). Konsument \(i\) maksimerer \(u_i(x_i)+c_i-\mu(x_i+x_j)\) gitt budsjettet. Hun tar hensyn til sin egen del av skaden (\(\mu\)), men ikke til skaden på den andre:</p>
\[u_i'(x_i)=p+\mu .\]
<p>(Hvis vi tolker \(\mu\) som en ren ekstern skade som bare rammer andre, blir FOB \(u_i'=p\). Hovedpoenget er det samme: den private beslutningen ignorerer skaden på andre.)</p>
<h3>Pareto-forbedring</h3>
<p>Reduser \(x_i\) litt fra likevekten. For \(i\) er tapet tilnærmet null (hun er i optimum: førsteordenseffekt null). For \(j\) er gevinsten \(\mu\Delta x\). Altså en Pareto-forbedring. Likevekten er <b>ikke</b> effektiv: det konsumeres for mye.</p>
<h3>Samfunnets kostnad og Pigou-skatt</h3>
<p>Hver enhet produsert koster \(c'(X)\) i ressurser og påfører i alt \(n\mu\) i skade (med \(n\) konsumenter). Samfunnets marginalkostnad er \(c'(X)+n\mu\). Effektivitet krever \(u_i'(x_i)=c'(X)+n\mu\) for alle \(i\).</p>
<p>En <b>Pigou-skatt</b> lik den eksterne marginalkostnaden ved optimum gjør at private aktører står overfor den samfunnsøkonomiske prisen. Skatteinntektene deles ut som engangsbeløp. <b>Teorem 5.1</b>: likevekten med Pigou-skatter er Pareto-effektiv. (Kvasilineær nytte sikrer at tilbakebetalingen ikke påvirker etterspørselen.)</p>
<h3>Andre løsninger</h3>
<ul><li><b>Kvoter</b> (omsettelige): staten bestemmer mengden, markedet bestemmer prisen. Kostnadseffektivt fordi alle renser til der marginal rensekostnad er lik kvoteprisen.</li>
<li><b>Coase-forhandlinger</b>: med klare eiendomsretter og lave transaksjonskostnader kan partene forhandle seg til effektiv løsning. Hvem som får rettighetene, påvirker fordelingen, men (med kvasilineær nytte) ikke effektiviteten. Fungerer dårlig med mange parter.</li>
<li><b>Direkte regulering</b>: krav om lik rensing for alle er sjelden kostnadseffektivt.</li>
<li><b>Sammenslåing</b>: hvis eksternaliteten er mellom to bedrifter, kan en sammenslåing internalisere den.</li></ul>
<h3>Positive eksternaliteter</h3>
<p>Når aktiviteten gir gevinster til andre (vaksiner, forskning, vedlikehold av hus i et nabolag), blir det for lite. Løsningen er en subsidie lik den eksterne marginalgevinsten.</p>

<h2>Fordypning B: Skatt eller subsidie? (GL-notatet, avsnitt 7)</h2>
<p>Bensinbiler har eksternaliteter. Skal vi skattlegge bensinbiler eller subsidiere elbiler? Med tre goder (bensinbil \(x\), elbil \(y\) og annet \(c\)) og \(U=u(x,y)+c\):</p>
<p><b>(I) Uavhengige behov</b> \(u=\ln x+\ln y\) (hytte med bensin, jobb med elbil):</p>
<ul><li>Skatt \(t\) på \(x\): \(x=1/(P+t)\), \(y=1/P\). Bensinkjøring faller, elbil uendret.</li><li>Subsidie \(s\) på \(y\): \(x=1/P\), \(y=1/(P-s)\). Bensin uendret, mer elbilkjøring.</li></ul>
<p><b>(II) Perfekte substitutter</b> \(u=\ln(x+y)\): konsumenten bruker det billigste. Med skatt på bensin: \(y=1/P\). Med subsidie på elbil: \(y=1/(P-s)\), mer total kjøring.</p>
<p><b>Poenget:</b> selv om den relative prisen mellom el og bensin er lik i de to tilfellene, er prisen på bilkjøring <i>relativt til alt annet</i> forskjellig. En subsidie gjør bilkjøring billigere og øker trafikken. Elbiler har også eksternaliteter: kø, veislitasje, svevestøv og ulykker, og de er tyngre. En subsidie som øker trafikken, kan derfor gjøre vondt verre. Dette ble testet på eksamen V26.</p>

<h2>Fordypning C: Kollektive goder</h2>
<h3>Klassifisering</h3>
<table class="t"><tr><th></th><th>Ekskluderbart</th><th>Ikke-ekskluderbart</th></tr>
<tr><td><b>Rivaliserende</b></td><td>Private goder (brød)</td><td>Fellesressurser (fiskebestand, beite)</td></tr>
<tr><td><b>Ikke-rivaliserende</b></td><td>Klubbgoder (Viaplay, Premier League)</td><td>Rene kollektive goder (gatelys, forsvar)</td></tr></table>
<h3>Samuelson-betingelsen</h3>
<p>Alle konsumerer den samme mengden \(x\) av et kollektivt gode. Effektivitet: produser til summen av marginal betalingsvilje er lik marginalkostnaden:</p>
\[\sum_iMSB_i=\sum_iu_i'(x)=c'(x) .\]
<p><b>Hvorfor summen:</b> én enhet til kommer alle til gode samtidig. For et privat gode går den ekstra enheten til én person, så hennes betalingsvilje skal være lik kostnaden. For et kollektivt gode er verdien summen av alles betalingsvilje.</p>
<h3>Lindahl-priser</h3>
<p>Hvis hver konsument betalte en <b>personlig pris</b> \(p_i=u_i'(x)\) og bedriften fikk \(\sum p_i=c'(x)\), ville markedet gitt den effektive mengden (Teorem 6.1). Problemet: hver har insentiv til å underrapportere betalingsviljen.</p>
<h3>Gratispassasjerproblemet</h3>
<p>Med frivillige bidrag bidrar hver til egen \(MSB_i=c'\), og ignorerer gevinsten for andre. Med kvasilineær nytte og like personer bidrar typisk bare den som verdsetter godet høyest, og mengden blir langt under optimum. Gapet øker med antallet personer. Derfor finansieres kollektive goder vanligvis over skatt, og mengden er en politisk beslutning (Varian 36.8).</p>
<h3>Allmenningens tragedie</h3>
<p>En fellesressurs (rivaliserende, men ikke ekskluderbar) blir overutnyttet. Hver fisker sammenligner egen fangst med egen kostnad og ignorerer at bestanden og andres fangst reduseres. Løsninger: kvoter, eiendomsrett, avgifter.</p>

<h2>Fordypning D: Markedsmakt i GL (GL-notatet, avsnitt 8)</h2>
<p>En monopolist maksimerer \(p(\hat x)\hat x-c(\hat x)\). FOB:</p>
\[MR=p+p'(\hat x)\hat x=c'(\hat x)\quad\Longrightarrow\quad p>c'(\hat x).\]
<p>Konsumentenes marginale betalingsvilje (\(p=u_i'\)) er høyere enn marginalkostnaden. Steg 1 i beviset for første velferdsteorem svikter: bedriften maksimerer ikke verdien av tilgjengelige varer ved gitte priser.</p>
<h3>Pareto-forbedringen</h3>
<p>Produser én enhet til og gi den til Robinson. Ta \(c'(\hat x)\) enheter \(c\) fra ham og gi dem til bedriftseieren Fredag som kompensasjon for kostnaden. Robinson verdsetter enheten til \(p>c'\), så han er bedre stilt; Fredag er like godt stilt. Monopol-likevekten er ikke effektiv.</p>
<h3>Lerner-indeksen</h3>
<p>Skriv MR med elastisiteten: \(MR=p\left(1-\frac1{|\varepsilon|}\right)\). Monopolbetingelsen gir</p>
\[\frac{p-MC}{p}=\frac1{|\varepsilon|} .\]
<p>Jo mindre elastisk etterspørselen er, desto høyere påslag. En monopolist produserer aldri der \(|\varepsilon|\lt 1\) (da ville MR være negativ). Seminar 11: med \(D(p)=p^{-a}\) og \(a\lt 1\) finnes ingen indre løsning.</p>
<h3>Empiri (seminar 7)</h3>
<p>Hall (1988) fant at pris er over marginalkostnad i de fleste amerikanske bransjer. Fullkommen konkurranse er et referansepunkt, ikke en beskrivelse. I Norge er dagligvaremarkedet et typisk oligopol.</p>

<h2>Vanlige feil i modul 12</h2>
<ul>
<li>Å sette Pigou-skatten lik den eksterne kostnaden i markedslikevekten i stedet for ved optimum (de er like bare når MEC er konstant).</li>
<li>Å bruke \(MSB=MC\) for kollektive goder: det er <i>summen</i> av MSB.</li>
<li>Å tro at subsidie og skatt alltid er likeverdige.</li>
<li>Å påstå at Coase-teoremet gjør at staten aldri trenger å gripe inn.</li>
<li>Å sette \(p=MC\) for en monopolist.</li>
<li>Å glemme at en monopolist aldri er på den uelastiske delen av etterspørselskurven.</li>
</ul>`;

M.examples+=SR`
<h2>Eksempel 3: Monopol i GL (seminar 11)</h2>
<p>\(c(X)=X^2/32\), \(D(p)=p^{-2}\), altså \(p=X^{-1/2}\). Inntekt \(R=X^{1/2}\).</p>
<p>Monopol: \(\max X^{1/2}-X^2/32\). FOB: \(\frac12X^{-1/2}=X/16\Rightarrow X^{3/2}=8\Rightarrow X=4\), \(p=1/2\).</p>
<p>Effektivt: \(p=MC\): \(X^{-1/2}=X/16\Rightarrow X^{3/2}=16\Rightarrow X=6.35\).</p>
<p>Ved \(X=4\) er betalingsviljen \(1/2\) mens \(MC=4/16=1/4\). Én enhet til er verdt dobbelt så mye som den koster: rom for en Pareto-forbedring.</p>

<h2>Eksempel 4: Skatt mot subsidie med tall</h2>
<p>Pris på bilkjøring \(P=2\), \(t=s=1\).</p>
<ul><li>(I) Uavhengige behov: skatt gir \(x=1/3\), \(y=1/2\), total kjøring 0,83. Subsidie gir \(x=1/2\), \(y=1\), total 1,5. Uten tiltak: total 1.</li>
<li>(II) Substitutter: skatt gir \(y=1/2\) (fra elbil, som er uendret i pris), total 0,5. Subsidie gir \(y=1\), total 1.</li></ul>
<p>Subsidien øker total kjøring i begge tilfeller.</p>`;

M.quiz.push(
{q:'Hvorfor er markedslikevekten ineffektiv med en negativ eksternalitet?',opts:['Aktørene ignorerer skaden de påfører andre, så det produseres for mye','Det produseres for lite','Prisene er for høye','Konsumentene er irrasjonelle'],a:0,expl:'Et lite kutt koster aktøren nesten ingenting, men gir andre en gevinst.'},
{q:'Hva er Samuelson-betingelsen?',opts:['Summen av MSB = MC','MSB = MC for hver person','MSB = 0','Summen av MC = MSB'],a:0,expl:'En enhet av det kollektive godet kommer alle til gode samtidig.'},
{q:'Hvilken type gode er en fiskebestand i åpent hav?',opts:['Fellesressurs: rivaliserende, ikke ekskluderbar','Rent kollektivt gode','Klubbgode','Privat gode'],a:0,expl:'Fisk som én tar, kan ikke en annen ta, men det er vanskelig å stenge noen ute.'},
{q:'Hvorfor kan en subsidie til elbiler øke samlet trafikk?',opts:['Den gjør bilkjøring billigere i forhold til alt annet','Den gjør bensin dyrere','Den reduserer elbilkjøringen','Den har ingen effekt'],a:0,expl:'Den relative prisen el/bensin endres som ved en skatt, men prisen på kjøring relativt til c faller.'},
{q:'Etterspørselselastisiteten er −4 og MC = 30. Hva er monopolprisen?',opts:['40','30','120','34'],a:0,expl:'p = MC/(1 − 1/4) = 30/0,75 = 40.'},
{q:'Hva sier Coase-teoremet?',opts:['Med klare eiendomsretter og lave transaksjonskostnader gir forhandlinger effektivt utfall uansett hvem som har rettighetene','Staten må alltid regulere','Eksternaliteter forsvinner av seg selv','Den som forurenser, skal alltid betale'],a:0,expl:'Fordelingen avhenger av rettighetene, effektiviteten (med kvasilineær nytte) gjør det ikke.'},
{q:'Hvorfor gir frivillig finansiering for lite av et kollektivt gode?',opts:['Hver bidrar til egen MSB = MC og ignorerer gevinsten for andre','Fordi godet er rivaliserende','Fordi prisen er for lav','Fordi MC er null'],a:0,expl:'Gratispassasjerproblemet.'},
{q:'Hvilken Pareto-forbedring finnes i en monopol-likevekt?',opts:['Produser én enhet til, gi den til en konsument mot betaling lik MC','Reduser produksjonen','Øk prisen','Ingen'],a:0,expl:'Konsumenten verdsetter enheten til p > MC.'}
);

M.exercises.push(
{id:'m12x1',level:2,title:'Pigou-skatt med økende skade',src:'Ny oppgave i eksamensstil',
q:SR`<p>Invers etterspørsel \(P=100-q\), privat MC \(=20+q\), marginal ekstern kostnad \(MEC=q\).</p><ol type="a"><li>Finn markedslikevekten.</li><li>Finn optimalt kvantum.</li><li>Hvor stor må Pigou-skatten være? Hvorfor er den ikke lik MEC i markedslikevekten?</li><li>Finn dødvektstapet uten skatt.</li></ol>`,
sol:SR`<p><b>a)</b> \(100-q=20+q\Rightarrow q=40\), \(p=60\).</p><p><b>b)</b> \(100-q=20+2q\Rightarrow q^*=26.67\).</p><p><b>c)</b> \(t=MEC(q^*)=26.67\). Sjekk: \(100-q=20+q+26.67\Rightarrow q=26.67\). ✓ I markedslikevekten er \(MEC=40\), men en skatt på 40 ville kuttet for mye. Skatten skal være lik skaden ved optimum.</p><p><b>d)</b> Mellom \(q=26.67\) og \(40\) er samfunnets MC \(20+2q\) og betalingsvilje \(100-q\). DWL \(=\int_{26.67}^{40}(3q-80)dq=[1.5q^2-80q]=(2400-3200)-(1066.7-2133.3)=-800+1066.7=266.7\).</p>`},
{id:'m12x2',level:2,title:'Samuelson med ulike betalingsviljer',src:'Ny oppgave i eksamensstil',
q:SR`<p>Tre naboer vurderer gatelys. Marginal betalingsvilje: A: \(50-G\), B: \(30-G\), C: \(20-G\) (null når negativ). MC = 40.</p><ol type="a"><li>Finn optimal \(G\).</li><li>Hvor mye blir det om bare den som verdsetter mest, betaler?</li><li>Hvilke Lindahl-priser ville gitt optimum?</li></ol>`,
sol:SR`<p><b>a)</b> Prøv alle positive: \(100-3G=40\Rightarrow G=20\). Men da er C sin betalingsvilje \(0\) (\(20-20\)), ok. \(G^*=20\).</p><p><b>b)</b> A: \(50-G=40\Rightarrow G=10\).</p><p><b>c)</b> \(p_A=30\), \(p_B=10\), \(p_C=0\). Summen er 40.</p>`},
{id:'m12x3',level:3,title:'Skatt eller subsidie (eksamen V26-stil)',src:'GL-notatet, avsnitt 7',
q:SR`<p>\(U=\ln x+\ln y+c\), der \(x\) er bensinbilkjøring og \(y\) elbilkjøring, begge med pris \(P=4\). Bensinbilkjøring har ekstern kostnad 2 per enhet; elbilkjøring har ekstern kostnad 0,5.</p><ol type="a"><li>Finn kjøringen uten tiltak.</li><li>Finn kjøringen med Pigou-skatt på begge.</li><li>Finn kjøringen hvis myndighetene i stedet subsidierer elbil med 1,5 (samme relative pris som skatt på bensin med 1,5).</li><li>Hvilket tiltak gir høyest samlet velferd? Forklar.</li></ol>`,
sol:SR`<p><b>a)</b> \(x=y=1/4\).</p><p><b>b)</b> \(x=1/6\), \(y=1/4.5=0.222\).</p><p><b>c)</b> \(x=1/4\), \(y=1/2.5=0.4\). Bensin uendret, elbil øker.</p><p><b>d)</b> Pigou-skatt på begge gir effektivitet (Teorem 5.1). Subsidien reduserer ikke bensinkjøringen (uavhengige behov), og den øker elbilkjøringen langt over det som er effektivt, fordi elbiler også har eksterne kostnader og fordi privat betalingsvilje for den ekstra kjøringen er under samfunnets kostnad.</p>`},
{id:'m12x4',level:3,title:'Monopol i GL (seminar 11)',src:'Basert på seminar 11 (V26)',
q:SR`<p>\(c(X)=X^2/32\). Ni konsumenter har \(u=\frac23\sqrt x+c\).</p><ol type="a"><li>Utled samlet etterspørsel.</li><li>Finn monopoltilpasningen.</li><li>Finn effektivt kvantum.</li><li>Beskriv en Pareto-forbedring fra monopol-likevekten.</li></ol>`,
sol:SR`<p><b>a)</b> \(\frac13x^{-1/2}=p\Rightarrow x=\frac1{9p^2}\). Samlet \(D=\frac1{p^2}\), \(p=X^{-1/2}\).</p><p><b>b)</b> \(X=4\), \(p=1/2\) (se eksempel 3).</p><p><b>c)</b> \(p=MC\): \(X^{-1/2}=X/16\Rightarrow X=16^{2/3}=6.35\).</p><p><b>d)</b> Produser én enhet til (kostnad \(\approx1/4\) enhet \(c\)). Gi den til en konsument som betaler \(1/4\) enhet \(c\) til bedriftseieren. Konsumenten verdsetter den til \(1/2\): bedre stilt. Eieren dekker kostnaden: like godt stilt.</p>`},
{id:'m12x5',level:2,title:'Gratispassasjerer',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(n\) like personer har \(u_i=c_i+10\ln G\), \(G=\sum g_i\), og én krone gir én enhet \(G\).</p><ol type="a"><li>Finn Nash-likevekten med frivillige bidrag.</li><li>Finn optimum.</li><li>Hvor stor andel av optimum leveres frivillig når \(n=2\), \(10\), \(100\)?</li></ol>`,
sol:SR`<p><b>a)</b> Hver bidrar til \(10/G=1\). \(G=10\), uansett \(n\).</p><p><b>b)</b> \(10n/G=1\Rightarrow G=10n\).</p><p><b>c)</b> \(1/n\): 50 %, 10 %, 1 %.</p>`},
{id:'m12x6',level:2,title:'Coase',src:'Ny oppgave i eksamensstil',
q:SR`<p>En fabrikk tjener 100 per dag på å produsere. Røyken påfører et vaskeri et tap på 60 per dag. Et filter koster 40 per dag og fjerner all røyk.</p><ol type="a"><li>Hva er effektivt?</li><li>Hva skjer hvis fabrikken har rett til å forurense? Hvis vaskeriet har rett til ren luft?</li><li>Hvorfor kan løsningen bryte sammen med 1000 vaskerier?</li></ol>`,
sol:SR`<p><b>a)</b> Filter (koster 40) er billigere enn skaden (60). Effektivt: installer filter.</p><p><b>b)</b> Rett til å forurense: vaskeriet betaler fabrikken mellom 40 og 60 for å installere filter. Rett til ren luft: fabrikken installerer filter selv (40 \(\lt\) 60 i erstatning). Begge gir filter; fordelingen er ulik.</p><p><b>c)</b> Høye transaksjonskostnader og gratispassasjerer: hvert vaskeri håper de andre betaler.</p>`},
{id:'m12x7',level:3,title:'Lerner og elastisitet',src:'Ny oppgave i eksamensstil',
q:SR`<p>Etterspørselen er \(q=1000p^{-3}\), \(MC=10\).</p><ol type="a"><li>Finn monopolprisen og kvantumet.</li><li>Finn påslaget.</li><li>Hva skjer med etterspørsel \(q=1000p^{-0.5}\)?</li></ol>`,
sol:SR`<p><b>a)</b> \(|\varepsilon|=3\). \(p=10/(1-1/3)=15\), \(q=1000/3375=0.296\).</p><p><b>b)</b> \((15-10)/15=1/3\).</p><p><b>c)</b> \(|\varepsilon|=0.5\lt 1\): MR er negativ overalt. Monopolisten vil sette uendelig høy pris og selge nesten ingenting. Ingen indre løsning.</p>`},
{id:'m12x8',level:4,title:'Allmenningens tragedie',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(n\) båter fisker i en fjord. Samlet fangst er \(F=E(100-E)\), der \(E\) er samlet innsats. Hver båt får fangst proporsjonal med egen innsats. Fisken selges for 1, innsats koster 20 per enhet.</p><ol type="a"><li>Finn innsatsen som maksimerer samlet profitt.</li><li>Med fri adgang: hvilken innsats gir null profitt?</li><li>Hvilken avgift per innsatsenhet gir optimum?</li></ol>`,
sol:SR`<p><b>a)</b> \(\max E(100-E)-20E\): \(100-2E=20\Rightarrow E=40\).</p><p><b>b)</b> Gjennomsnittsfangst \(100-E=20\Rightarrow E=80\). Ressursrenten er spist opp.</p><p><b>c)</b> Med fri adgang går folk inn til gjennomsnittsfangst = kostnad. Avgift \(\tau\): \(100-E=20+\tau\). For \(E=40\): \(\tau=40\). Avgiften fanger ressursrenten.</p>`}
);}
