/* Utvidelse modul 4: Beholdning og arbeidstilbud */
{const SR=String.raw,M=MIKRO.modules.find(m=>m.id==='m04');
M.theory+=SR`
<h2>Fordypning A: Når inntekten er verdien av det du eier</h2>
<p>Så langt har inntekten \(m\) vært gitt. I virkeligheten eier folk ting (tid, en bolig, en avling, kraft i et magasin) og får inntekt ved å selge det. Konsumenten har en <b>beholdning</b> \(\omega=(\omega_1,\omega_2)\). Budsjettet blir</p>
\[p_1x_1+p_2x_2=p_1\omega_1+p_2\omega_2 .\]
<p>Budsjettlinjen går alltid gjennom beholdningspunktet \(\omega\): konsumenten kan alltid velge å beholde det hun har. Linjens helning er fortsatt \(-p_1/p_2\).</p>
<h3>Brutto og netto etterspørsel</h3>
<ul><li><b>Bruttoetterspørsel</b> \(x_i\): hvor mye hun ender opp med å konsumere.</li><li><b>Nettoetterspørsel</b> \(x_i-\omega_i\): hvor mye hun kjøper (positiv) eller selger (negativ).</li></ul>
<p>Budsjettet kan skrives \(p_1(x_1-\omega_1)+p_2(x_2-\omega_2)=0\): verdien av det du kjøper, er lik verdien av det du selger.</p>
<h3>Hva skjer når prisen endres</h3>
<p>En økning i \(p_1\) vrir budsjettlinjen rundt <b>beholdningspunktet</b>, ikke rundt en akse. Hvis konsumenten er <b>nettoselger</b> av gode 1 (\(x_1\lt\omega_1\)), ligger hennes optimum til venstre for \(\omega\), der den nye linjen ligger <i>over</i> den gamle: hun blir rikere. En nettokjøper blir fattigere.</p>
<p><b>En nettoselger som fortsetter å være nettoselger, blir bedre stilt av at prisen på det hun selger, øker.</b> Det følger direkte av at den gamle kurven fortsatt er tilgjengelig og nye kurver har kommet til.</p>

<h2>Fordypning B: Slutsky med beholdning</h2>
<p>Nå er \(m=p_1\omega_1+p_2\omega_2\), så \(dm/dp_1=\omega_1\). Kjerneregelen på \(x_1(p_1,m(p_1))\):</p>
\[\frac{dx_1}{dp_1}=\frac{\partial x_1}{\partial p_1}\Big|_{m}+\frac{\partial x_1}{\partial m}\omega_1 .\]
<p>Sett inn den vanlige Slutsky-likningen for leddet med fast \(m\):</p>
\[\boxed{\frac{dx_1}{dp_1}=\underbrace{\frac{\partial x_1^s}{\partial p_1}}_{\text{SE}}+\underbrace{(\omega_1-x_1)\frac{\partial x_1}{\partial m}}_{\text{samlet inntektseffekt}}}\]
<p>Inntektseffekten har nå to deler:</p>
<ul><li><b>Ordinær inntektseffekt</b> \(-x_1\,\partial x_1/\partial m\): godet er dyrere å kjøpe.</li><li><b>Beholdningsinntektseffekt</b> \(+\omega_1\,\partial x_1/\partial m\): det du eier, er verdt mer.</li></ul>
<p>For en nettoselger av et normalt gode (\(\omega_1>x_1\)) er den samlede inntektseffekten <i>positiv</i>. Den trekker mot substitusjonseffekten, og totaleffekten er tvetydig. Kurset tok dette opp i forelesning 9 sammen med nåverdier.</p>

<h2>Fordypning C: Arbeidstilbud som et beholdningsproblem</h2>
<p>Tid er den viktigste beholdningen de fleste har. La \(T\) være tilgjengelig tid, \(R\) fritid og \(L=T-R\) arbeid. Konsum \(c\) har pris \(p\), lønna er \(w\), og \(M\) er arbeidsfri inntekt (formue, stønader). Budsjett:</p>
\[pc=w(T-R)+M\quad\Longleftrightarrow\quad pc+wR=wT+M .\]
<p>Høyresiden \(wT+M\) er <b>full inntekt</b>: verdien av all tid pluss den arbeidsfrie inntekten. Fritid er et gode med pris \(w\): å ta en time fri koster en times lønn. Dette er det sentrale poenget.</p>
<h3>Tilpasning</h3>
<p>\(\max u(c,R)\) gitt budsjettet gir</p>
\[MSB_{R,c}=\frac{u_R'}{u_c'}=\frac wp .\]
<p>Hvor mye konsum personen krever for å gi opp én time fritid, skal være lik reallønna.</p>
<h3>Hvordan arbeidstilbudet reagerer på lønna</h3>
<p>Bruk Slutsky med beholdning på fritid (\(\omega_R=T\)):</p>
\[\frac{dR}{dw}=\underbrace{\frac{\partial R^s}{\partial w}}_{\lt 0}+\underbrace{(T-R)\frac{\partial R}{\partial m}}_{>0\text{ hvis fritid er normalt}} .\]
<p>Fordi \(T-R=L>0\) (personen selger tid), trekker inntektseffekten mot mer fritid. Høyere lønn har to virkninger:</p>
<ul><li><b>Substitusjon:</b> fritid blir dyrere, så personen jobber mer.</li><li><b>Inntekt:</b> personen blir rikere og vil ha mer fritid, så jobber mindre.</li></ul>
<p>Ved høy lønn kan inntektseffekten dominere: den <b>bakoverbøyde arbeidstilbudskurven</b>.</p>
<h3>Spesialtilfeller som går igjen</h3>
<table class="t"><tr><th>Nytte</th><th>Arbeidstilbud</th><th>Hvorfor</th></tr>
<tr><td>\(c^aR^{1-a}\), \(M=0\)</td><td>\(L=aT\), uavhengig av \(w\)</td><td>SE og IE utligner hverandre nøyaktig</td></tr>
<tr><td>\(c^aR^{1-a}\), \(M>0\)</td><td>\(L=aT-(1-a)M/w\), stigende i \(w\)</td><td>Arbeidsfri inntekt gjør at IE er svakere</td></tr>
<tr><td>\(c+v(R)\)</td><td>\(v'(R)=w/p\), stigende i \(w\)</td><td>Ingen inntektseffekt på fritid</td></tr>
<tr><td>\(\min\{c,R\}\)</td><td>\(R=\frac{wT+M}{w+p}\), \(L\) stigende i \(w\) hvis \(M>0\)</td><td>Bare inntektseffekt</td></tr></table>
<p>Utsatt eksamen V26 oppgave 3 (KI og produktivitet) bruker første linje: med \(U=R^\alpha y^{1-\alpha}\) og \(y=AL\) er \(L^*=(1-\alpha)T\) uavhengig av produktiviteten \(A\). Nytten øker likevel med \(A\).</p>

<h2>Fordypning D: Skatter, stønader og to marginer</h2>
<p>Arbeidstilbud har to marginer:</p>
<ul><li><b>Intensiv margin:</b> hvor mange timer en som jobber, velger. Styres av marginale skattesatser.</li><li><b>Ekstensiv margin:</b> om man jobber i det hele tatt. Styres av hvor mye man tjener på å jobbe sammenlignet med å motta stønad: gjennomsnittlig skatt, fradrag og avkorting av stønader.</li></ul>
<h3>Arbeidsfradrag for unge (seminar 3)</h3>
<p>Med \(U=c+\ln(T-n)\), skatt \(t\), fradrag \(A\) hvis \(n>0\) og stønad \(S\) hvis \(n=0\):</p>
<ul><li>Den som jobber, har \(c=(1-t)wn+A\). FOB: \(\frac1{T-n}=(1-t)w\Rightarrow n^*=T-\frac1{(1-t)w}\). Uavhengig av \(A\): fradraget påvirker ikke timene (kvasilineær nytte, ingen inntektseffekt).</li>
<li>Personen jobber hvis \((1-t)wn^*+A+\ln(T-n^*)>S+\ln T\). Fradraget gjør det mer attraktivt å jobbe: virker på den ekstensive marginen.</li>
<li>Med normal fritid (ikke kvasilineær) ville fradraget gjort folk rikere og kunne redusert timene til dem som allerede jobber.</li></ul>
<h3>Avkorting av stønad</h3>
<p>Hvis en stønad reduseres med 60 øre for hver krone man tjener, er den effektive marginalskatten minst 60 %. Budsjettlinjen blir flatere i området der avkortingen virker. Slike «fattigdomsfeller» kan gjøre det lite lønnsomt å jobbe litt.</p>
<h3>Overtidstillegg</h3>
<p>Høyere lønn bare for timer over et visst antall gir en knekk i budsjettlinjen. Det gir sterkere substitusjonseffekt enn en generell lønnsøkning, men svakere inntektseffekt, og øker derfor arbeidstilbudet mer.</p>

<h2>Vanlige feil i modul 4</h2>
<ul>
<li>Å vri budsjettlinjen rundt aksen i stedet for rundt beholdningspunktet.</li>
<li>Å glemme beholdningsinntektseffekten i Slutsky.</li>
<li>Å tro at høyere lønn alltid gir mer arbeid.</li>
<li>Å glemme at fritidens pris er lønna, ikke null.</li>
<li>Å glemme hjørneløsningen \(L=0\) når arbeidsfri inntekt er høy.</li>
<li>Å blande intensiv og ekstensiv margin i politikkdiskusjoner.</li>
</ul>`;

M.examples+=SR`
<h2>Eksempel 4: Bonde med avling</h2>
<p>En bonde har \(\omega=(100,20)\): 100 kg korn og 20 enheter annet. \(u=x_1^{0.5}x_2^{0.5}\), \(p_2=1\).</p>
<p>Med \(p_1=1\): \(m=120\), \(x_1=60\). Hun selger 40 kg korn.<br>Med \(p_1=2\): \(m=220\), \(x_1=55\). Hun selger 45 kg.<br>Konsumet av korn falt bare fra 60 til 55 selv om prisen ble doblet. Uten beholdning ville det halvert seg. Beholdningsinntektseffekten (+50 kg × 1 kr verdiøkning gir mer inntekt) demper fallet.</p>
<p>Nytte: \(\sqrt{60\cdot60}=60\) mot \(\sqrt{55\cdot110}=77.8\). Nettoselgeren er bedre stilt.</p>

<h2>Eksempel 5: Arbeidstilbud med Cobb–Douglas og arbeidsfri inntekt</h2>
<p>\(u=c^{0.5}R^{0.5}\), \(T=16\), \(p=1\), \(M=400\).</p>
<p>Full inntekt \(16w+400\). \(R=0.5(16w+400)/w=8+200/w\). \(L=8-200/w\).</p>
<ul><li>\(w=50\): \(L=4\).</li><li>\(w=100\): \(L=6\).</li><li>\(w=200\): \(L=7\).</li><li>\(w\le25\): \(L=0\) (hjørne).</li></ul>
<p>Arbeidstilbudet stiger mot 8 timer. Reservasjonslønna er 25: under den jobber personen ikke.</p>

<h2>Eksempel 6: Kvasilineært arbeidstilbud (seminar 3)</h2>
<p>\(U=c+\ln(T-n)\), \(pc=wn\). FOB: \(\frac1{T-n}=\frac wp\Rightarrow n=T-\frac pw\), \(c=\frac wpT-1\). Høyere reallønn gir mer arbeid, fordi det ikke er noen inntektseffekt på fritid.</p>`;

M.quiz.push(
{q:'Når prisen på et gode konsumenten eier, øker, vrir budsjettlinjen seg rundt …',opts:['beholdningspunktet','skjæringen med x₂-aksen','origo','det gamle optimum'],a:0,expl:'Konsumenten kan alltid beholde beholdningen, uansett priser, så linjen går alltid gjennom ω.'},
{q:'En nettoselger av gode 1 fortsetter å være nettoselger etter at p₁ økte. Hva vet vi?',opts:['Hun er bedre stilt','Hun er verre stilt','Hun er like godt stilt','Det kan ikke avgjøres'],a:0,expl:'Det gamle optimum er fortsatt tilgjengelig (linjen vrir rundt ω, og den gamle kurven ligger til venstre for ω der den nye linjen ligger over).'},
{q:'Hva er prisen på fritid?',opts:['Lønna','Null','Prisen på konsum','Skatten'],a:0,expl:'Én time fritid betyr én time mindre arbeid, og man gir opp lønna for den timen.'},
{q:SR`\(u=c^{0.6}R^{0.4}\), \(T=24\), \(M=0\). Hvor mye jobber personen når lønna dobles?`,opts:['14,4 timer, som før','Dobbelt så mye','Halvparten','0'],a:0,expl:SR`\(L=aT=0.6\cdot24=14.4\) uansett lønn. SE og IE utligner hverandre.`},
{q:'I Slutsky-likningen med beholdning er den samlede inntektseffekten (ω₁ − x₁)·∂x₁/∂m. For en nettokjøper av et normalt gode er den …',opts:['negativ','positiv','null','tvetydig'],a:0,expl:'ω₁ − x₁ < 0 og ∂x₁/∂m > 0.'},
{q:'Et arbeidsfradrag som bare gis til dem som jobber, påvirker særlig …',opts:['den ekstensive marginen','den intensive marginen','reservasjonslønna til dem som allerede jobber mye','ingenting'],a:0,expl:'Fradraget gjør det mer lønnsomt å jobbe i stedet for å motta stønad, men endrer ikke marginallønna for en ekstra time.'},
{q:'Hvorfor kan arbeidstilbudskurven bøye bakover?',opts:['Fordi inntektseffekten på fritid kan dominere substitusjonseffekten ved høy lønn','Fordi substitusjonseffekten er positiv','Fordi fritid er inferiørt','Fordi lønna er en skatt'],a:0,expl:'Med høy lønn og mye arbeid er (T−R) stor, og den positive inntektseffekten på fritid kan bli større enn substitusjonseffekten.'},
{q:'En stønad avkortes med 50 øre per krone tjent. Hva er effekten på budsjettlinjen?',opts:['Den blir flatere i avkortingsområdet','Den blir brattere','Den parallellforskyves','Ingen effekt'],a:0,expl:'Netto timelønn halveres i området der stønaden avkortes. Det er en implisitt marginalskatt på 50 %.'}
);

M.exercises.push(
{id:'m04x1',level:2,title:'Nettoselger og nettokjøper',src:'Ny oppgave i eksamensstil',
q:SR`<p>To fiskere har \(u=x_1^{0.5}x_2^{0.5}\), der \(x_1\) er fisk og \(x_2\) annet (pris 1). Anna har \(\omega^A=(40,10)\), Bjørn har \(\omega^B=(5,100)\). Fiskeprisen stiger fra 1 til 2.</p><ol type="a"><li>Finn brutto- og nettoetterspørselen etter fisk for begge før og etter.</li><li>Hvem blir bedre stilt?</li><li>Forklar resultatet med Slutsky-likningen med beholdning.</li></ol>`,
sol:SR`<p><b>a)</b> Anna før: \(m=50\), \(x_1=25\), netto \(-15\) (selger). Etter: \(m=90\), \(x_1=22.5\), netto \(-17.5\). Bjørn før: \(m=105\), \(x_1=52.5\), netto \(+47.5\). Etter: \(m=110\), \(x_1=27.5\), netto \(+22.5\).</p><p><b>b)</b> Anna: \(u\) fra \(\sqrt{25\cdot25}=25\) til \(\sqrt{22.5\cdot45}=31.8\). Bedre. Bjørn: \(\sqrt{52.5\cdot52.5}=52.5\) til \(\sqrt{27.5\cdot55}=38.9\). Verre.</p><p><b>c)</b> For Anna er \(\omega_1-x_1=15>0\), så den samlede inntektseffekten er positiv: verdien av fisken hun eier, øker mer enn kostnaden ved fisken hun spiser. Hennes konsum av fisk faller lite. For Bjørn er \(\omega_1-x_1\lt 0\): både SE og IE trekker ned, og han halverer fiskekonsumet.</p>`},
{id:'m04x2',level:2,title:'Arbeidstilbud med arbeidsfri inntekt',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(u=c^{0.5}R^{0.5}\), \(T=16\), \(p=1\), arbeidsfri inntekt \(M\).</p><ol type="a"><li>Sett opp budsjettet og vis at \(MSB_{R,c}=w\) i optimum.</li><li>Finn arbeidstilbudet \(L(w,M)\).</li><li>Finn reservasjonslønna.</li><li>Hva skjer med arbeidstilbudet når \(M\) øker? Forklar.</li></ol>`,
sol:SR`<p><b>a)</b> \(c=w(16-R)+M\iff c+wR=16w+M\). \(\max c^{0.5}R^{0.5}\): FOB gir \(\frac{0.5c^{0.5}R^{-0.5}}{0.5c^{-0.5}R^{0.5}}=\frac cR=w\).</p><p><b>b)</b> Halvparten av full inntekt brukes på fritid: \(wR=0.5(16w+M)\Rightarrow R=8+\frac M{2w}\), \(L=8-\frac M{2w}\).</p><p><b>c)</b> \(L=0\) når \(w=M/16\). Under reservasjonslønna \(M/16\) jobber personen ikke.</p><p><b>d)</b> \(\partial L/\partial M=-\frac1{2w}\lt 0\). Høyere arbeidsfri inntekt gir mer fritid fordi fritid er et normalt gode. Det er en ren inntektseffekt.</p>`},
{id:'m04x3',level:3,title:'Skatt på arbeid: SE og IE',src:'Ny oppgave i eksamensstil',
q:SR`<p>Fortsett med \(u=c^{0.5}R^{0.5}\), \(T=16\), \(M=200\), \(w=100\). Staten innfører en skatt på 50 % på lønnsinntekt.</p><ol type="a"><li>Finn arbeidstilbudet før og etter.</li><li>Dekomponer endringen i fritid i substitusjons- og inntektseffekt (bruk Slutsky-kompensasjon på full inntekt).</li><li>Diskuter hvorfor svaret ville vært annerledes med \(M=0\).</li></ol>`,
sol:SR`<p><b>a)</b> Før: \(L=8-200/200=7\), \(R=9\). Etter (\(w_n=50\)): \(L=8-200/100=6\), \(R=10\).</p><p><b>b)</b> Fritid er et gode med pris \(w\). Prisen faller fra 100 til 50. Full inntekt før: \(1800\). Slutsky-kompensasjon: hold kjøpekraften til den gamle kurven \((c,R)=(900,9)\) ved ny pris: \(m'=900+50\cdot9=1350\). B: \(R=0.5\cdot1350/50=13.5\). SE \(=13.5-9=+4.5\). Ny full inntekt: \(16\cdot50+200=1000\). C: \(R=10\). IE \(=10-13.5=-3.5\). Total \(+1\).</p><p><b>c)</b> Med \(M=0\) er \(L=8\) uansett lønn: SE og IE utligner. Her gjør den arbeidsfrie inntekten at skatten rammer en mindre del av full inntekt, så inntektseffekten blir svakere enn substitusjonseffekten.</p>`},
{id:'m04x4',level:3,title:'Arbeidsfradrag for unge (seminar 3)',src:'Basert på seminar 3 (V26)',
q:SR`<p>\(U=c+\ln(T-n)\), \(T=16\), \(w=1\), skatt \(t=0.5\). Den som ikke jobber, får stønad \(S=4\). Den som jobber, får et fast fradrag \(A\) (utbetalt som et beløp).</p><ol type="a"><li>Finn optimale timer \(n^*\) for en som jobber. Avhenger de av \(A\)?</li><li>Hvor stor må \(A\) være for at personen skal velge å jobbe?</li><li>Hvordan ville svaret i a) endret seg med Cobb–Douglas-nytte?</li></ol>`,
sol:SR`<p><b>a)</b> \(c=0.5n+A\). Maks \(0.5n+A+\ln(16-n)\): \(0.5=\frac1{16-n}\Rightarrow n^*=14\). Uavhengig av \(A\).</p><p><b>b)</b> Jobb: \(U=0.5\cdot14+A+\ln2=7.693+A\). Ikke jobb: \(U=4+\ln16=6.773\). Jobber hvis \(A>-0.92\), altså alltid når \(A\ge0\). Med lavere lønn, f.eks. \(w=0.4\) (\(n^*=11\), \(U_j=2.2+A+\ln5=3.81+A\)), må \(A>2.96\).</p><p><b>c)</b> Med Cobb–Douglas er fritid et normalt gode. Fradraget gjør personen rikere, og hun vil ta noe av gevinsten ut som fritid: \(n\) faller. Fradraget øker sysselsettingen (ekstensiv margin), men kan redusere timene for dem som jobber (intensiv margin).</p>`},
{id:'m04x5',level:2,title:'KI og arbeidstid (utsatt V26)',src:'Basert på utsatt eksamen V26, oppgave 3',
q:SR`<p>En person har \(T\) timer, produserer \(y=AL\) og har nytte \(U=R^\alpha y^{1-\alpha}\), der \(R=T-L\). KI øker produktiviteten \(A\).</p><ol type="a"><li>Finn optimal \(L\).</li><li>Hvordan påvirker \(A\) arbeidstiden og nytten?</li><li>Forklar med substitusjons- og inntektseffekt.</li></ol>`,
sol:SR`<p><b>a)</b> \(\max (T-L)^\alpha(AL)^{1-\alpha}\). Log: \(\alpha\ln(T-L)+(1-\alpha)\ln L+\text{konst}\). FOB: \(\frac{\alpha}{T-L}=\frac{1-\alpha}L\Rightarrow L^*=(1-\alpha)T\).</p><p><b>b)</b> \(L^*\) er uavhengig av \(A\). Nytten \(U=(\alpha T)^\alpha(A(1-\alpha)T)^{1-\alpha}\) øker med \(A\).</p><p><b>c)</b> Høyere \(A\) gjør fritid dyrere (hver time fri koster mer produksjon): SE trekker mot mer arbeid. Samtidig blir personen rikere og vil ha mer fritid: IE trekker mot mindre arbeid. Med Cobb–Douglas utligner de seg nøyaktig. Gevinsten tas ut som mer konsum.</p>`},
{id:'m04x6',level:4,title:'Bakoverbøyd arbeidstilbud',src:'Ekstra fordypning',
q:SR`<p>\(u=\ln c+\ln R\), \(T=1\), \(p=1\), arbeidsfri inntekt \(M=0\), men personen har faste utgifter \(F=0.2\) som må dekkes (\(c\) er konsum utover \(F\)). Altså \(c+F=w(1-R)\).</p><ol type="a"><li>Finn arbeidstilbudet.</li><li>Vis at arbeidstilbudet faller i lønna.</li><li>Forklar med Slutsky.</li></ol>`,
sol:SR`<p><b>a)</b> \(c+wR=w-F\). Cobb–Douglas med like vekter: \(wR=0.5(w-F)\Rightarrow R=0.5-\frac F{2w}\), \(L=0.5+\frac{F}{2w}=0.5+\frac{0.1}w\).</p><p><b>b)</b> \(\partial L/\partial w=-0.1/w^2\lt 0\).</p><p><b>c)</b> De faste utgiftene virker som negativ arbeidsfri inntekt. Ved lav lønn må personen jobbe mye for å dekke dem. Når lønna øker, kan behovet dekkes med færre timer: inntektseffekten dominerer. Dette er en enkel modell for den bakoverbøyde arbeidstilbudskurven.</p>`},
{id:'m04x7',level:2,title:'Kraftprodusent som eier vann',src:'Ny oppgave i eksamensstil',
q:SR`<p>En husholdning eier en liten kraftstasjon som produserer \(\omega_e=5000\) kWh i året. Den bruker selv \(e\) kWh og kjøper annet \(x\) (pris 1). \(u=0.2\ln e+0.8\ln x\). Strømprisen stiger fra 1 til 3 kr/kWh.</p><ol type="a"><li>Finn strømforbruket før og etter.</li><li>Blir husholdningen bedre eller verre stilt?</li><li>Sammenlign med en husholdning som har 10 000 kr i lønn og ingen kraftstasjon.</li></ol>`,
sol:SR`<p><b>a)</b> Før: \(m=5000\), \(e=0.2\cdot5000/1=1000\). Etter: \(m=15000\), \(e=0.2\cdot15000/3=1000\). Uendret.</p><p><b>b)</b> \(x\) går fra 4000 til 12000. Mye bedre stilt.</p><p><b>c)</b> Uten kraftstasjon: \(e\) faller fra 2000 til 667, \(x=8000\) begge ganger. Verre stilt. Prisøkningen fordeler velferd fra strømkjøpere til strømeiere. Det er bakgrunnen for debatten om strømstøtte og grunnrenteskatt.</p>`},
{id:'m04x8',level:3,title:'Overtid og arbeidstilbud',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(u=c^{0.5}R^{0.5}\), \(T=24\), \(M=480\), \(w=40\).</p><ol type="a"><li>Hvor mye jobber personen?</li><li>Arbeidsgiver tilbyr enten (i) lønn 50 for alle timer, eller (ii) lønn 40 for de første 8 timene og 80 for timer utover. Hva velger personen i hvert tilfelle?</li><li>Hvilket tilbud gir mest arbeid, og hvorfor?</li></ol>`,
sol:SR`<p><b>a)</b> \(L=12-\frac{480}{80}=6\).</p><p><b>b)</b> (i) \(L=12-\frac{480}{100}=7.2\). (ii) For \(L>8\) er budsjettet \(c=320+80(L-8)+480=160+80L\), som tilsvarer lønn 80 og virtuell inntekt \(M_v=160\). \(L=12-\frac{160}{160}=11\). Sjekk at det er bedre enn å jobbe \(\le8\) timer: med 40 i lønn ønsker hun bare 6, som gir \(u=\sqrt{720\cdot18}=113.8\). Med 11 timer: \(c=1040\), \(R=13\), \(u=\sqrt{13520}=116.3\). Hun velger 11 timer.</p><p><b>c)</b> Overtid gir mest arbeid. Marginallønna er 80, men inntektseffekten er svak fordi de første timene fortsatt betales lavt. En generell lønnsøkning gir mer inntektseffekt per krone ekstra marginallønn.</p>`}
);}
