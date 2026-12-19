/* Utvidelse modul 9: Bytteøkonomi */
{const SR=String.raw,M=MIKRO.modules.find(m=>m.id==='m09');
M.theory+=SR`
<h2>Fordypning A: Edgeworth-boksen bygget fra bunnen</h2>
<p>To konsumenter, A og B, og to goder. Totale ressurser: \(W_1=\omega_1^A+\omega_1^B\) og \(W_2=\omega_2^A+\omega_2^B\). En <b>allokering</b> er \((x^A,x^B)\). Den er <b>mulig</b> hvis \(x_i^A+x_i^B=W_i\) for begge goder.</p>
<p><b>Konstruksjon:</b> boksen har bredde \(W_1\) og høyde \(W_2\). A måles fra nedre venstre hjørne, B fra øvre høyre hjørne (B sitt koordinatsystem er rotert 180°). Hvert punkt i boksen er én mulig allokering. Beholdningspunktet \(\omega\) er ett av dem.</p>
<p>A sine indifferenskurver bøyer mot A sitt origo. B sine bøyer mot B sitt origo, altså mot øvre høyre hjørne. Mer nytte for A betyr punkter lenger opp og til høyre; mer nytte for B betyr punkter lenger ned og til venstre.</p>
<h3>Seminar 8: plasseringen av beholdningen</h3>
<ul><li>Begge eier noe av hvert gode: \(\omega\) er et indre punkt.</li><li>B eier alt: \(\omega\) er A sitt origo (nedre venstre hjørne).</li><li>A har bare gode 2, B bare gode 1: \(\omega\) ligger på venstre kant.</li><li>Mer av gode 1 totalt: boksen blir bredere.</li></ul>

<h2>Fordypning B: Pareto-effektivitet</h2>
<p>En allokering er <b>Pareto-effektiv</b> hvis det ikke finnes noen annen mulig allokering der minst én får det bedre og ingen får det verre. En <b>Pareto-forbedring</b> er en endring som gjør minst én bedre stilt uten å gjøre noen verre stilt.</p>
<h3>Betingelsen</h3>
<p>I et indre punkt er allokeringen Pareto-effektiv hvis og bare hvis indifferenskurvene tangerer hverandre:</p>
\[MSB^A=MSB^B .\]
<p><b>Hvorfor:</b> anta \(MSB^A=3>MSB^B=1\). A er villig til å gi 3 enheter gode 2 for én enhet gode 1. B krever bare 1. La B gi A én enhet gode 1 mot 2 enheter gode 2. A gir mindre enn hun var villig til, B får mer enn hun krevde. Begge blir bedre stilt (seminar 8). Så lenge MSB-ene er ulike, finnes det en slik handel.</p>
<h3>Planleggerens problem (seminar 10)</h3>
<p>En samfunnsplanlegger maksimerer A sin nytte gitt at B får minst \(\bar u^B\) og ressursbetingelsene holder:</p>
\[\max u^A(x_1^A,x_2^A)\quad\text{gitt}\quad u^B(W_1-x_1^A,W_2-x_2^A)=\bar u^B .\]
<p>FOB: \(u^A_1=\lambda u^B_1\) og \(u^A_2=\lambda u^B_2\). Del: \(MSB^A=MSB^B\). Ved å variere \(\bar u^B\) får vi alle Pareto-effektive allokeringer: <b>kontraktkurven</b>. Merk at betingelsen ikke avhenger av hvem som eier hva.</p>
<h3>Kontraktkurver for kjente preferanser</h3>
<ul><li>Like Cobb–Douglas (\(u=x_1^ax_2^{1-a}\) for begge): \(x_2^A/x_1^A=x_2^B/x_1^B\), altså <b>diagonalen</b> \(x_2^A=\frac{W_2}{W_1}x_1^A\).</li>
<li>Ulike Cobb–Douglas: en kurve fra hjørne til hjørne som buer over eller under diagonalen.</li>
<li>Kvasilineær \(u_i=v_i(x_i)+c_i\) (GL-notatet): \(v_A'(x_A)=v_B'(W_x-x_A)\) bestemmer \(x_A\) uavhengig av \(c\). Kontraktkurven er <b>vertikal</b>: omfordeling av \(c\) påvirker ikke hvor mye av \(x\) hver får.</li>
<li>Perfekte komplementer \(\min\{x_1,x_2\}\) for begge med \(W_1=W_2\): diagonalen, men også områder rundt den kan være effektive.</li></ul>

<h2>Fordypning C: Markedslikevekt</h2>
<p>Gitt relative priser \(p_1/p_2\) maksimerer hver konsument nytten med inntekt \(p_1\omega_1^i+p_2\omega_2^i\). Budsjettlinjen går gjennom \(\omega\) i boksen, og den er felles for A og B (samme linje, sett fra hver sin side).</p>
<h3>Overskuddsetterspørsel og likevekt</h3>
<p>Samlet overskuddsetterspørsel etter gode \(i\): \(z_i(p)=x_i^A(p)+x_i^B(p)-W_i\). Likevekt: \(z_1=z_2=0\). Grafisk: begge konsumentenes optimum er i samme punkt på budsjettlinjen.</p>
<h3>Walras' lov</h3>
<p>Summer budsjettene: \(p_1z_1(p)+p_2z_2(p)=0\) for <i>alle</i> priser, ikke bare i likevekt. Konsekvens: hvis det ene markedet klarerer, klarerer det andre. Vi kan bare bestemme relative priser, og vi setter ofte \(p_2=1\) (numeraire).</p>
<h3>Første velferdsteorem i boksen</h3>
<p>I likevekt er \(MSB^A=p_1/p_2=MSB^B\). Altså er likevekten Pareto-effektiv. Prisene fungerer som et felles signal: hver konsument veier sin egen verdi mot den andres verdi, uten å vite noe om den andre (seminar 10).</p>
<p><b>Men</b>: effektivitet sier ingenting om rettferdighet. Hvis B eier alt, er \(\omega\) selv Pareto-effektiv og likevekten er ingen handel. A får ingenting.</p>
<h3>Andre velferdsteorem</h3>
<p>Med konvekse preferanser kan enhver Pareto-effektiv allokering nås som markedslikevekt etter en passende omfordeling av beholdningene. Politisk betydning: fordeling og effektivitet kan i prinsippet skilles. Man kan omfordele med engangsoverføringer og la markedet sørge for effektivitet, i stedet for å regulere priser.</p>
<p>Konveksitet trengs fordi et effektivt punkt må kunne «støttes» av en prislinje som skiller de to bedre-mengdene. Med ikke-konvekse preferanser kan en konsument foretrekke et punkt lenger ut på linjen.</p>

<h2>Fordypning D: Klimakvoter i boksen (seminar 10)</h2>
<p>En rik (R) og en fattig (F) har \(u=\sqrt{xc}\), der \(x\) er utslippskvoter og \(c\) konsum. Med handel blir prisen på kvoter \(p=\sum\omega_c/\sum\omega_x\) (like Cobb–Douglas). Når kvotene kuttes, stiger prisen. Hvem som tar kuttene, avgjør fordelingen:</p>
<ul><li>Den rike tar alle kutt: den fattige blir <i>bedre</i> stilt fordi hun selger kvoter til en høyere pris.</li><li>Begge kutter like mye prosentvis: den fattige blir verre stilt.</li></ul>
<p>Uansett fordeling er markedsløsningen effektiv. Fordelingen av kvoter er et politisk valg.</p>

<h2>Vanlige feil i modul 9</h2>
<ul>
<li>Å tegne B sine indifferenskurver bøyd feil vei.</li>
<li>Å tro at Pareto-effektiv betyr rettferdig.</li>
<li>Å prøve å finne både \(p_1\) og \(p_2\): bare forholdet er bestemt.</li>
<li>Å glemme at budsjettlinjen går gjennom beholdningspunktet.</li>
<li>Å si at likevekten er der kontraktkurven krysser diagonalen: den er der budsjettlinjen gjennom \(\omega\) tangerer begge kurvene.</li>
</ul>`;

M.examples+=SR`
<h2>Eksempel 3: Likevekt med ulike preferanser</h2>
<p>A: \(u=x_1^{0.25}x_2^{0.75}\), \(\omega^A=(10,0)\). B: \(u=x_1^{0.75}x_2^{0.25}\), \(\omega^B=(0,10)\). \(p_2=1\).</p>
<p>A sin inntekt \(10p_1\): \(x_1^A=2.5\), \(x_2^A=7.5p_1\). B sin inntekt 10: \(x_1^B=7.5/p_1\), \(x_2^B=2.5\).</p>
<p>Gode 1 klarerer: \(2.5+7.5/p_1=10\Rightarrow p_1=1\). Allokering: A \((2.5,7.5)\), B \((7.5,2.5)\). Kontroll: \(MSB^A=\frac{0.25\cdot7.5}{0.75\cdot2.5}=1=MSB^B\). ✓</p>
<p>Begge bytter bort det meste av det de eier fordi de har sterke preferanser for det andre godet.</p>

<h2>Eksempel 4: Klimakvoter med tall (seminar 10)</h2>
<p>\(\omega_R=(450,490)\), \(\omega_F=(50,10)\) (\(x\), \(c\)). Uten handel: \(u_F=\sqrt{500}=22.4\). Med handel: \(p=500/500=1\), \(m_F=60\), F får \((30,30)\), \(u_F=30\). Kvotene kuttes til 100, R tar alle kutt: \(\omega_R=(50,490)\), \(p=5\), \(m_F=5\cdot50+10=260\), F får \((26,130)\), \(u_F=58.1\). Den fattige tjener på at kvoteprisen stiger.</p>`;

M.quiz.push(
{q:'Hva er betingelsen for et indre Pareto-effektivt punkt i bytteøkonomien?',opts:['MSB^A = MSB^B','MSB^A = p₁/p₂','x^A = x^B','u^A = u^B'],a:0,expl:'Hvis MSB-ene var ulike, kunne de byttet og begge blitt bedre stilt.'},
{q:SR`\(MSB^A=4\), \(MSB^B=1\). Hvilken handel gjør begge bedre stilt?`,opts:['B gir A én enhet gode 1 mot 2 enheter gode 2','A gir B én enhet gode 1 mot 2 enheter gode 2','B gir A én enhet gode 1 mot 5 enheter gode 2','Ingen'],a:0,expl:'A er villig til å gi opp til 4, B krever minst 1. Alt mellom 1 og 4 gir gevinst for begge.'},
{q:"Hva sier Walras' lov?",opts:['Verdien av samlet overskuddsetterspørsel er null for alle priser','Alle markeder er alltid i likevekt','Prisene er alltid like','Overskuddsetterspørselen er null i likevekt'],a:0,expl:'Det følger av at hver konsument holder budsjettet.'},
{q:'Begge har u = x₁^a x₂^(1−a) med samme a. Hvordan ser kontraktkurven ut?',opts:['Diagonalen','Vertikal','Horisontal','Langs kantene'],a:0,expl:'MSB = (a/(1−a))(x₂/x₁) er lik for begge bare når forholdene x₂/x₁ er like.'},
{q:'Med kvasilineære preferanser er kontraktkurven …',opts:['vertikal','diagonalen','horisontal','buet'],a:0,expl:'Hvor mye x hver får, bestemmes uavhengig av fordelingen av c.'},
{q:'Hvorfor trenger andre velferdsteorem konvekse preferanser?',opts:['For at et effektivt punkt skal kunne støttes av en prislinje','For at likevekt skal eksistere','For at Walras lov skal gjelde','For at nytten skal være kardinal'],a:0,expl:'Med ikke-konvekse kurver kan en konsument foretrekke et annet punkt på prislinjen.'},
{q:'B eier alt. Er beholdningspunktet Pareto-effektivt?',opts:['Ja','Nei','Bare hvis prisene er like','Bare med kvasilineær nytte'],a:0,expl:'A kan ikke få noe uten at B mister noe, og B har det best mulig. Effektivt, men ulikt.'},
{q:'Klimakvotene kuttes, og den rike tar alle kuttene. Hva skjer med den fattige?',opts:['Hun kan bli bedre stilt fordi kvoteprisen stiger','Hun blir alltid verre stilt','Ingenting','Hun må kutte like mye'],a:0,expl:'Den fattige er nettoselger av kvoter og tjener på høyere pris.'}
);

M.exercises.push(
{id:'m09x1',level:2,title:'Likevekt og effektivitet i boksen',src:'Ny oppgave i eksamensstil',
q:SR`<p>A: \(u=x_1x_2\), \(\omega^A=(8,2)\). B: \(u=x_1x_2\), \(\omega^B=(2,8)\).</p><ol type="a"><li>Tegn boksen og beholdningspunktet.</li><li>Er beholdningen Pareto-effektiv?</li><li>Finn likevektsprisen (\(p_2=1\)) og likevektsallokeringen.</li><li>Vis at likevekten er Pareto-effektiv.</li></ol>`,
sol:SR`<p><b>a)</b> Boksen er 10 × 10. \(\omega\) er \((8,2)\) fra A sitt hjørne.</p><p><b>b)</b> \(MSB^A=2/8=0.25\), \(MSB^B=8/2=4\). Ulike, så nei. A verdsetter gode 1 lavt, B høyt: A bør selge gode 1 til B.</p><p><b>c)</b> Like preferanser: \(p_1=\frac{a}{1-a}\frac{W_2}{W_1}=1\). A: \(m=10\), \((5,5)\). B: \(m=10\), \((5,5)\).</p><p><b>d)</b> \(MSB^A=MSB^B=1=p_1/p_2\). Allokeringen ligger på diagonalen, som er kontraktkurven.</p>`},
{id:'m09x2',level:3,title:'Kontraktkurve med ulike preferanser',src:'Ny oppgave i eksamensstil',
q:SR`<p>A: \(u=x_1^{0.5}x_2^{0.5}\). B: \(u=x_1^{0.2}x_2^{0.8}\). \(W_1=W_2=10\).</p><ol type="a"><li>Utled kontraktkurven \(x_2^A\) som funksjon av \(x_1^A\).</li><li>Ligger den over eller under diagonalen? Forklar.</li><li>Med \(\omega^A=(10,0)\), \(\omega^B=(0,10)\): finn likevekten.</li></ol>`,
sol:SR`<p><b>a)</b> \(\frac{x_2^A}{x_1^A}=\frac14\frac{10-x_2^A}{10-x_1^A}\). Løs: \(4x_2^A(10-x_1^A)=x_1^A(10-x_2^A)\Rightarrow x_2^A(40-4x_1^A+x_1^A)=10x_1^A\Rightarrow x_2^A=\frac{10x_1^A}{40-3x_1^A}\).</p><p><b>b)</b> For \(x_1^A=5\): \(x_2^A=50/25=2\lt 5\). Under diagonalen (sett fra A). B liker gode 2 mye, så effektive allokeringer gir B relativt mye gode 2.</p><p><b>c)</b> A: \(m=10p_1\), \(x_1^A=5\), \(x_2^A=5p_1\). B: \(m=10\), \(x_1^B=2/p_1\), \(x_2^B=8\). Gode 1: \(5+2/p_1=10\Rightarrow p_1=0.4\). A: \((5,2)\), B: \((5,8)\). Ligger på kontraktkurven: \(10\cdot5/(40-15)=2\). ✓</p>`},
{id:'m09x3',level:2,title:'Pareto-forbedring',src:'Basert på seminar 8 (V26)',
q:SR`<p>I en allokering er \(MSB^A=5\) og \(MSB^B=2\).</p><ol type="a"><li>Forklar hvorfor allokeringen ikke er Pareto-effektiv.</li><li>Foreslå en konkret bytte som gjør begge bedre stilt.</li><li>Hvilket bytteforhold ville et marked med pris \(p_1/p_2=3\) gitt?</li></ol>`,
sol:SR`<p><b>a)</b> A vil gi opptil 5 enheter gode 2 for én enhet gode 1. B vil ha minst 2. Det er et gap å fordele.</p><p><b>b)</b> B gir A en liten mengde \(\varepsilon\) gode 1 og får \(3\varepsilon\) gode 2. A gir mindre enn hun var villig til (5ε), B får mer enn hun krevde (2ε). Begge bedre stilt (for små ε).</p><p><b>c)</b> Akkurat dette. Prisen 3 ligger mellom MSB-ene, så begge vil handle i samme retning: A kjøper gode 1, B selger.</p>`},
{id:'m09x4',level:3,title:'Klimakvoter: fordeling av kutt (seminar 10)',src:'Basert på seminar 10 (V26)',
q:SR`<p>R og F har \(u=\sqrt{xc}\). \(\omega_R=(450,490)\), \(\omega_F=(50,10)\). Kvotene kuttes fra 500 til 100. Sammenlign to fordelinger: (i) R tar alle kutt; (ii) begge kutter 80 %.</p><ol type="a"><li>Finn kvoteprisen i begge tilfeller.</li><li>Finn F sin nytte i begge tilfeller.</li><li>Hva lærer vi om forholdet mellom effektivitet og fordeling?</li></ol>`,
sol:SR`<p><b>a)</b> \(p=\sum c/\sum x=500/100=5\) i begge.</p><p><b>b)</b> (i) \(\omega_F=(50,10)\), \(m_F=260\), \((26,130)\), \(u=\sqrt{3380}=58.1\). (ii) \(\omega_F=(10,10)\), \(m_F=60\), \((6,30)\), \(u=\sqrt{180}=13.4\).</p><p><b>c)</b> Begge løsningene er Pareto-effektive (markedslikevekt). Men F har mer enn fire ganger så høy nytte i (i). Fordelingen av kvoter er et fordelingsspørsmål, ikke et effektivitetsspørsmål. Det er andre velferdsteorem i praksis.</p>`},
{id:'m09x5',level:2,title:"Walras' lov i bruk",src:'Ny oppgave i eksamensstil',
q:SR`<p>I en bytteøkonomi med tre goder er \(p=(1,2,4)\). Overskuddsetterspørselen er \(z_1=6\) og \(z_2=-5\).</p><ol type="a"><li>Finn \(z_3\).</li><li>Er økonomien i likevekt? Hvilke priser bør justeres, og hvilken vei?</li></ol>`,
sol:SR`<p><b>a)</b> \(6-10+4z_3=0\Rightarrow z_3=1\).</p><p><b>b)</b> Nei. Gode 1 og 3 har overskuddsetterspørsel (prisen bør opp), gode 2 har overskuddstilbud (prisen bør ned).</p>`},
{id:'m09x6',level:3,title:'Kvasilineær bytteøkonomi (GL-notatet)',src:'GL-notatet, avsnitt 3',
q:SR`<p>A: \(u=4\ln x_A+c_A\). B: \(u=6\ln x_B+c_B\). Total \(x\): 10. Total \(c\): 100.</p><ol type="a"><li>Finn kontraktkurven.</li><li>Finn likevektsprisen på \(x\) (\(c\) er numeraire), uansett hvordan beholdningene er fordelt (så lenge begge har nok \(c\)).</li><li>Hvorfor avhenger ikke prisen av fordelingen?</li></ol>`,
sol:SR`<p><b>a)</b> \(\frac4{x_A}=\frac6{10-x_A}\Rightarrow x_A=4\). Kontraktkurven er den vertikale linjen \(x_A=4\).</p><p><b>b)</b> \(x_A=4/p\), \(x_B=6/p\). \(10/p=10\Rightarrow p=1\).</p><p><b>c)</b> Med kvasilineær nytte har \(x\)-etterspørselen ingen inntektseffekt. Omfordeling av beholdninger endrer bare hvor mye \(c\) hver får. Det er grunnen til at partiell analyse virker i GL-notatet.</p>`},
{id:'m09x7',level:1,title:'Tolk boksen',src:'Basert på seminar 8 (V26)',
q:SR`<p>Svar kort med en figur:</p><ol type="a"><li>Hvor ligger beholdningspunktet hvis B eier alt?</li><li>Hva skjer med boksen hvis det finnes mer av gode 1?</li><li>Er det alltid handel i likevekt?</li></ol>`,
sol:SR`<p><b>a)</b> I A sitt origo (nedre venstre hjørne).</p><p><b>b)</b> Den blir bredere.</p><p><b>c)</b> Nei. Hvis beholdningen allerede er Pareto-effektiv (MSB-ene er like, eller den ene eier alt), er det ingen handel.</p>`},
{id:'m09x8',level:4,title:'Kjernen',src:'Ekstra fordypning (Varian kap. 32)',
q:SR`<p>Kjernen er de Pareto-effektive allokeringene som gir begge minst like høy nytte som beholdningen.</p><ol type="a"><li>Vis i en figur hvor kjernen ligger.</li><li>Hvorfor er likevekten alltid i kjernen?</li><li>Hva skjer med kjernen når antallet konsumenter av hver type øker?</li></ol>`,
sol:SR`<p><b>a)</b> Den delen av kontraktkurven som ligger mellom de to indifferenskurvene gjennom \(\omega\) (den «linseformede» regionen).</p><p><b>b)</b> Hver konsument kan velge beholdningen, så hun får minst like høy nytte i likevekt. Likevekten er effektiv (første velferdsteorem).</p><p><b>c)</b> Kjernen krymper mot likevektsallokeringen (Edgeworths formodning). Med mange aktører kan ingen koalisjon gjøre det bedre enn markedet, så markedslikevekten blir det eneste stabile utfallet.</p>`}
);}
