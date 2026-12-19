/* Utvidelse modul 10: Produksjon i likevekt */
{const SR=String.raw,M=MIKRO.modules.find(m=>m.id==='m10');
M.theory+=SR`
<h2>Fordypning A: Robinson alene</h2>
<p>Robinson har \(T\) timer. Han kan sanke kokosnøtter \(c=f(L)\) og nyte fritid \(R=T-L\). Problemet hans:</p>
\[\max_L\;u\big(f(L),\,T-L\big).\]
<p>FOB: \(u_c'f'(L)-u_R'=0\Rightarrow\dfrac{u_R'}{u_c'}=f'(L)\).</p>
<p>Venstresiden er MSB mellom fritid og kokosnøtter: hvor mange nøtter han krever for å gi opp én times fritid. Høyresiden er grenseproduktet: hvor mange nøtter én time til gir. I optimum tangerer indifferenskurven produktfunksjonen.</p>

<h2>Fordypning B: Desentralisering med en bedrift</h2>
<p>Nå lar vi Robinson spille to roller: som <b>bedriftseier</b> som ansetter arbeid til lønn \(w\) og selger nøtter til pris \(p\) (sett \(p=1\)), og som <b>konsument</b> som selger arbeid og kjøper nøtter.</p>
<h3>Bedriften</h3>
\[\max_L\;f(L)-wL\quad\Longrightarrow\quad f'(L)=w .\]
<p>Profitten \(\pi^*=f(L^*)-wL^*\). Grafisk: isoprofittlinjene \(c=\pi+wL\) har helning \(w\). Bedriften velger punktet på produktfunksjonen som ligger på den høyeste isoprofittlinjen.</p>
<h3>Konsumenten</h3>
<p>Konsumenten eier bedriften og får profitten. Budsjett: \(c=\pi^*+wL\). Det er nøyaktig den samme linjen som bedriftens høyeste isoprofittlinje.</p>
\[\max u(c,T-L)\ \text{gitt}\ c=\pi^*+wL\quad\Longrightarrow\quad MSB=\frac{u_R'}{u_c'}=w .\]
<h3>Likevekt</h3>
<p>Lønna justeres slik at arbeidstilbudet er lik arbeidsetterspørselen. Da er \(MSB=w=f'(L)\). Det er samme betingelse som i a): markedet gir den samme løsningen som Robinson ville valgt alene. Dette er første velferdsteorem med produksjon i den enkleste versjonen.</p>

<h2>Fordypning C: To goder og transformasjonskurven</h2>
<p>Robinson kan produsere fisk \(F\) og kokos \(K\) med samme arbeid. Mengden av mulige kombinasjoner er avgrenset av <b>produksjonsmulighetskurven</b> (PMK) eller <b>transformasjonskurven</b>.</p>
<h3>Marginal transformasjonsbrøk</h3>
<p>Skriv PMK som \(T(F,K)=0\). Helningen er</p>
\[\frac{dK}{dF}=-\frac{\partial T/\partial F}{\partial T/\partial K},\qquad MTB=\frac{\partial T/\partial F}{\partial T/\partial K} .\]
<p>MTB er hvor mye kokos man må gi opp for én fisk til: alternativkostnaden av fisk. Med arbeid som eneste faktor og \(F=f(L_F)\), \(K=g(L_K)\): \(MTB=\frac{g'(L_K)}{f'(L_F)}\) (én time flyttet fra kokos til fisk gir \(f'\) fisk og koster \(g'\) kokos).</p>
<p>Konkav PMK (avtakende grenseprodukt i begge sektorer) gir stigende MTB: jo mer fisk, desto dyrere er neste fisk.</p>
<h3>Bedriften maksimerer verdien av produksjonen</h3>
<p>Med priser \(p_F,p_K\) og lik lønn i begge sektorer velger bedriftene samlet det punktet på PMK som maksimerer \(p_FF+p_KK\). Isoverdilinjer har helning \(-p_F/p_K\). Tangering:</p>
\[MTB=\frac{p_F}{p_K} .\]
<p><b>Bevis (utsatt V24, oppg. 3):</b> \(\max p_FF+p_KK\) gitt \(T(F,K)=0\). Lagrange: \(p_F=\mu T_F\), \(p_K=\mu T_K\). Del: \(T_F/T_K=p_F/p_K\).</p>
<h3>Pareto-effektivitet med produksjon</h3>
<p>En allokering er effektiv hvis</p>
\[MSB=MTB .\]
<p><b>Hvorfor:</b> anta \(MTB=10\) og \(MSB=1\) (seminar 9). Ved å produsere én fisk mindre kan man produsere 10 kokos mer. Konsumentene krever bare 1 kokos for å gi opp én fisk. Gevinsten er 9 kokos som kan fordeles slik at alle blir bedre stilt. I markedslikevekt er \(MSB=p_F/p_K=MTB\), så likevekten er effektiv.</p>

<h2>Fordypning D: Robinson og Fredag (seminar 9)</h2>
<p>To personer med hver sin teknologi og hver sine preferanser. Samlet produksjonsmulighet: hver spesialiserer seg etter <b>komparative fortrinn</b> (lavest alternativkostnad). Samlet PMK blir knekket ved full spesialisering. Med handel og felles priser:</p>
<ul><li>Hver produserer der egen \(MTB_i=p_F/p_K\) (eller spesialiserer seg helt).</li><li>Hver konsumerer der egen \(MSB_i=p_F/p_K\).</li><li>Altså \(MSB_R=MSB_F=MTB_R=MTB_F\). Alle effektivitetsbetingelsene holder samtidig.</li></ul>
<p>Seminar 9 bruker \(F=L_f\), \(K=\sqrt{L_k}\) og PMK \(F+K^2=L\). Med \(p_F=1\), \(p_K=p\): bedriften maksimerer \(F+pK\) gitt \(F=L-K^2\), så \(K=p/2\), \(F=L-p^2/4\).</p>

<h2>Fordypning E: Hvorfor markedet virker (GL-notatet, Teorem 4.1)</h2>
<p>Notatet beviser første velferdsteorem med produksjon i tre steg:</p>
<ol><li><b>Profittmaksimering gir høyest mulig verdi av varene</b> ved likevektsprisene. Verdien av det som er tilgjengelig for konsum, er profitt pluss beholdninger.</li>
<li><b>For å få høyere nytte må en konsument få varer av høyere verdi</b> enn inntekten sin, fordi hun allerede valgte det beste hun hadde råd til.</li>
<li><b>Hvis noen får varer av høyere verdi, må noen andre få varer av lavere verdi</b>, fordi den samlede verdien ikke kan øke (steg 1). Da blir den andre verre stilt.</li></ol>
<p>Altså finnes ingen Pareto-forbedring. Argumentet gjelder for vilkårlig mange konsumenter og varer og trenger ikke kvasilineær nytte. Det svikter hvis bedriften ikke maksimerer verdien (markedsmakt, modul 12) eller hvis noen effekter ikke har pris (eksternaliteter).</p>

<h2>Vanlige feil i modul 10</h2>
<ul>
<li>Å glemme at profitten går til konsumentene som inntekt.</li>
<li>Å bruke MTB med feil vei (fisk i telleren eller nevneren?). Definer alltid hva du deler på.</li>
<li>Å si at likevekt er der MSB = MTB uten å nevne prisene: begge er lik prisforholdet i markedet.</li>
<li>Å forveksle absolutt og komparativt fortrinn.</li>
</ul>`;

M.examples+=SR`
<h2>Eksempel 3: Desentralisering med tall</h2>
<p>\(c=4\sqrt L\), \(T=12\), \(u=c^{0.5}R^{0.5}\).</p>
<p><b>Robinson alene:</b> \(\max0.5\ln(4\sqrt L)+0.5\ln(12-L)\). FOB: \(\frac{0.25}{L}=\frac{0.5}{12-L}\Rightarrow L=4\), \(c=8\).</p>
<p><b>Desentralisert:</b> bedriften: \(\frac2{\sqrt L}=w\Rightarrow L^d=4/w^2\), \(\pi=4/w\). Konsument: full inntekt \(12w+4/w\), fritid \(R=0.5(12w+4/w)/w=6+2/w^2\), arbeid \(L^s=6-2/w^2\). Likevekt: \(4/w^2=6-2/w^2\Rightarrow w^2=1\), \(w=1\). \(L=4\), \(c=8\), \(\pi=4\). Samme løsning.</p>

<h2>Eksempel 4: Ikke effektivt (seminar 9)</h2>
<p>Robinson og Fredag har \(MSB=1\) (de er indifferente mellom én fisk og én kokos), men produserer der én kokos mindre gir 10 fisk mer. Hvis begge gir opp ½ kokos, kan økonomien produsere 10 fisk mer: 5 fisk til hver. Begge blir bedre stilt. Allokeringen kan ikke være en konkurranselikevekt, fordi da ville \(MSB=MTB\).</p>`;

M.quiz.push(
{q:'Hva er betingelsen for Pareto-effektivitet i en økonomi med produksjon?',opts:['MSB = MTB','MSB = 1','MTB = 0','p = MC'],a:0,expl:'Hvis konsumentenes bytteforhold avviker fra produksjonens, kan man endre produksjonen og gjøre alle bedre stilt.'},
{q:'Hva er MTB?',opts:['Hvor mye av det ene godet man må gi opp for én enhet til av det andre i produksjonen','Hvor mye konsumenten vil betale','Grenseproduktet av arbeid','Prisforholdet'],a:0,expl:'Det er alternativkostnaden langs produksjonsmulighetskurven.'},
{q:'Hvorfor er PMK vanligvis konkav?',opts:['Avtakende grenseprodukt gjør det stadig dyrere å produsere mer av ett gode','Fordi preferansene er konvekse','Fordi prisene er faste','Fordi arbeid er gratis'],a:0,expl:'Når mer arbeid flyttes til fisk, gir hver time mindre fisk og koster mer kokos.'},
{q:'I Robinson-økonomien med desentralisering, hva skjer med profitten?',opts:['Den går til Robinson som eier og inngår i budsjettet','Den forsvinner','Den betales til staten','Den er alltid null'],a:0,expl:'Konsumentens budsjett er c = π + wL.'},
{q:'Bedriftene maksimerer p_F·F + p_K·K. Hva er betingelsen?',opts:['MTB = p_F/p_K','MSB = p_F/p_K','F = K','p_F = p_K'],a:0,expl:'Isoverdilinjen tangerer PMK.'},
{q:'Hva er komparativt fortrinn?',opts:['Lavere alternativkostnad i å produsere et gode','Høyere produktivitet i alle goder','Lavere lønn','Mer kapital'],a:0,expl:'Man kan ha komparativt fortrinn selv om man er dårligere på alt.'},
{q:'Én kokos mindre gir 10 fisk mer i produksjonen, mens konsumentene bare krever 1 fisk for å gi opp én kokos. Er allokeringen effektiv?',opts:['Nei, produser mindre kokos og mer fisk','Ja','Nei, produser mer kokos og mindre fisk','Det kan ikke avgjøres'],a:0,expl:'Å gi opp én kokos gir 10 fisk, mens konsumentene bare trenger 1 fisk som kompensasjon. De 9 fiskene til overs kan fordeles slik at alle blir bedre stilt (seminar 9).'},
{q:'Hvilket steg i beviset for første velferdsteorem svikter ved monopol?',opts:['At bedriften maksimerer verdien av tilgjengelige varer ved likevektsprisene','At konsumenten maksimerer nytten','At samlet verdi ikke kan øke','At budsjettene holder'],a:0,expl:'Monopolisten tar hensyn til at prisen faller når den produserer mer, og maksimerer derfor ikke verdien ved gitte priser.'}
);

M.exercises.push(
{id:'m10x1',level:2,title:'Robinson: plan og marked',src:'Ny oppgave i eksamensstil',
q:SR`<p>Robinson har \(T=16\) timer, \(c=6\sqrt L\) og \(u=\ln c+\ln R\).</p><ol type="a"><li>Finn optimal \(L\) og \(c\) når Robinson bestemmer alene.</li><li>Desentraliser: finn bedriftens arbeidsetterspørsel og profitt som funksjon av \(w\) (pris på \(c\) er 1).</li><li>Finn konsumentens arbeidstilbud når han får profitten.</li><li>Finn likevektslønna og vis at løsningen er den samme som i a).</li></ol>`,
sol:SR`<p><b>a)</b> \(\max\ln6+0.5\ln L+\ln(16-L)\). FOB: \(\frac{0.5}L=\frac1{16-L}\Rightarrow L=16/3=5.33\), \(c=6\sqrt{5.33}=13.86\).</p><p><b>b)</b> \(\frac3{\sqrt L}=w\Rightarrow L^d=9/w^2\). \(\pi=6\cdot\frac3w-w\cdot\frac9{w^2}=\frac9w\).</p><p><b>c)</b> Full inntekt \(16w+9/w\). Like vekter: \(wR=0.5(16w+9/w)\Rightarrow R=8+\frac{4.5}{w^2}\), \(L^s=8-\frac{4.5}{w^2}\).</p><p><b>d)</b> \(9/w^2=8-4.5/w^2\Rightarrow 13.5/w^2=8\Rightarrow w=1.299\). \(L=9/1.6875=5.33\). ✓ Samme.</p>`},
{id:'m10x2',level:3,title:'MTB = prisforhold (utsatt V24)',src:'Basert på utsatt eksamen V24, oppgave 3',
q:SR`<p>Økonomien kan produsere fisk \(f\) og kokos \(c\) langs \(T(c,f)=0\).</p><ol type="a"><li>Definer MTB og vis at den er helningen på transformasjonskurven.</li><li>Vis at verdimaksimering ved priser \(p_f,p_c\) gir \(MTB=p_f/p_c\).</li><li>I en allokering er begge konsumentenes MSB like, men større enn MTB. Er den Pareto-effektiv? Hva bør endres?</li><li>Kan dette være en konkurranselikevekt?</li></ol>`,
sol:SR`<p><b>a)</b> Totaldifferensier: \(T_c\,dc+T_f\,df=0\Rightarrow\frac{dc}{df}=-\frac{T_f}{T_c}\). \(MTB=\frac{T_f}{T_c}\): hvor mye kokos som må gis opp for én fisk til.</p><p><b>b)</b> \(\max p_ff+p_cc\) gitt \(T=0\). FOB: \(p_f=\mu T_f\), \(p_c=\mu T_c\). Del: \(MTB=p_f/p_c\).</p><p><b>c)</b> Nei. MSB > MTB betyr at konsumentene verdsetter fisk høyere (i kokos) enn det koster å produsere. Produser mer fisk og mindre kokos.</p><p><b>d)</b> Nei. I en konkurranselikevekt er \(MSB=p_f/p_c=MTB\). Første velferdsteorem sier at likevekten er effektiv.</p>`},
{id:'m10x3',level:2,title:'Robinson og Fredag (seminar 9)',src:'Basert på seminar 9 (V26)',
q:SR`<p>PMK: \(F+K^2=L\) med \(L=100\). \(p_F=1\), \(p_K=p\).</p><ol type="a"><li>Finn verdimaksimerende \(K\) og \(F\) som funksjon av \(p\).</li><li>Finn MTB og vis at den er lik \(p\).</li><li>Med \(p=10\): hva produseres?</li></ol>`,
sol:SR`<p><b>a)</b> \(\max F+pK=100-K^2+pK\). FOB: \(p=2K\Rightarrow K=p/2\), \(F=100-p^2/4\).</p><p><b>b)</b> Fra \(F=100-K^2\): \(dF/dK=-2K\). Alternativkostnaden av én kokos er \(2K\) fisk. Med \(K=p/2\): \(2K=p\). ✓</p><p><b>c)</b> \(K=5\), \(F=75\).</p>`},
{id:'m10x4',level:2,title:'Komparative fortrinn og samlet PMK',src:'Ny oppgave i eksamensstil',
q:SR`<p>Per dag kan Robinson fange 10 fisk eller sanke 20 kokos (lineært). Fredag kan fange 6 fisk eller sanke 6 kokos.</p><ol type="a"><li>Hvem har absolutt og komparativt fortrinn i fisk?</li><li>Tegn den samlede PMK.</li><li>Hvis de vil ha 10 fisk totalt, hvordan bør produksjonen fordeles?</li></ol>`,
sol:SR`<p><b>a)</b> Robinson har absolutt fortrinn i begge. Alternativkostnad av fisk: Robinson 2 kokos, Fredag 1 kokos. Fredag har komparativt fortrinn i fisk.</p><p><b>b)</b> Fra \((0,26)\) (begge kokos): de første 6 fisk lages av Fredag (koster 1 kokos hver) til \((6,20)\). Deretter Robinson (koster 2 hver) til \((16,0)\). Konkav knekk i \((6,20)\).</p><p><b>c)</b> Fredag fanger 6, Robinson 4 og sanker 12 kokos. Totalt \((10,12)\). Alle andre fordelinger gir færre kokos.</p>`},
{id:'m10x5',level:3,title:'Første velferdsteorem i ord',src:'GL-notatet, Teorem 4.1',
q:SR`<p>Forklar med egne ord de tre stegene i beviset for første velferdsteorem i en økonomi med produksjon. Gi et eksempel på hva som går galt i hvert steg hvis forutsetningene ikke holder.</p>`,
sol:SR`<p><b>1. Bedriftene maksimerer verdien av det som produseres</b> ved likevektsprisene (profittmaksimering). Svikter ved markedsmakt: en monopolist holder igjen produksjonen.</p><p><b>2. Hver konsument har valgt det beste hun har råd til.</b> En bedre kurv må derfor koste mer enn inntekten hennes. Svikter hvis konsumentene har feil informasjon eller ikke maksimerer.</p><p><b>3. Den samlede verdien kan ikke øke</b> (fra 1). Får én mer verdi, må en annen få mindre, og blir verre stilt. Svikter ved eksternaliteter: noen kostnader eller gevinster har ingen pris og er ikke med i verdiregnskapet.</p>`},
{id:'m10x6',level:3,title:'Robinson med Cobb–Douglas-teknologi',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(c=L^{a}\) med \(0\lt a\lt 1\), \(T\) timer, \(u=c^{0.5}R^{0.5}\).</p><ol type="a"><li>Finn optimal \(L\).</li><li>Hvordan avhenger \(L\) av \(a\)? Forklar.</li></ol>`,
sol:SR`<p><b>a)</b> \(\max0.5a\ln L+0.5\ln(T-L)\). FOB: \(\frac aL=\frac1{T-L}\Rightarrow L=\frac{aT}{1+a}\).</p><p><b>b)</b> Stigende i \(a\). Høyere \(a\) betyr at grenseproduktet faller saktere, så det lønner seg å jobbe mer. Med \(a\to1\) går \(L\to T/2\).</p>`},
{id:'m10x7',level:1,title:'MSB og MTB grafisk',src:'Ny oppgave i eksamensstil',
q:SR`<p>Tegn en konkav PMK og en indifferenskurve som skjærer den. Forklar hvorfor skjæringspunktet ikke er optimalt, og vis hvor optimum ligger.</p>`,
sol:SR`<p>Der indifferenskurven skjærer PMK, er helningene ulike: MSB ≠ MTB. Ved å flytte produksjonen langs PMK mot det godet konsumenten verdsetter høyere enn det koster, kommer man til en høyere indifferenskurve. Optimum er der en indifferenskurve tangerer PMK: \(MSB=MTB\).</p>`},
{id:'m10x8',level:4,title:'GL med eierandeler (GL-notatet, avsnitt 4)',src:'GL-notatet, avsnitt 4',
q:SR`<p>To konsumenter A og B, kvasilineær nytte \(u_i(x_i)+c_i\). En bedrift produserer \(\hat x\) med kostnad \(c(\hat x)\) i enheter av \(c\). B eier andelen \(\theta\), A eier \(1-\theta\).</p><ol type="a"><li>Skriv opp konsumentenes inntekter.</li><li>Vis at partiell likevekt i \(x\)-markedet gir generell likevekt.</li><li>Påvirker \(\theta\) prisen \(p\)?</li></ol>`,
sol:SR`<p><b>a)</b> \(m_A=\omega_{cA}+(1-\theta)\pi\), \(m_B=\omega_{cB}+\theta\pi\), med \(\pi=p\hat x-c(\hat x)\).</p><p><b>b)</b> Bedriften: \(p=c'(\hat x)\). Konsumentene: \(u_i'(x_i)=p\). Partiell likevekt: \(x_A+x_B=\hat x\). Summer budsjettene: \(c_A+c_B=m_A+m_B-p(x_A+x_B)=\omega_{cA}+\omega_{cB}+\pi-p\hat x=\omega_{cA}+\omega_{cB}-c(\hat x)\). Det er ressursbetingelsen for \(c\): markedet for \(c\) klarerer også.</p><p><b>c)</b> Nei. Med kvasilineær nytte avhenger etterspørselen etter \(x\) ikke av inntekt, så \(p\) og \(x\)-fordelingen er uavhengige av \(\theta\). \(\theta\) påvirker bare hvor mye \(c\) hver får.</p>`}
);}
