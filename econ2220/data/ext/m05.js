/* Utvidelse modul 5: Valg over tid og nåverdi */
{const SR=String.raw,M=MIKRO.modules.find(m=>m.id==='m05');
M.theory+=SR`
<h2>Fordypning A: Budsjettet over to perioder</h2>
<p>Konsumenten har inntekt \(m_1\) i dag og \(m_2\) neste periode, og kan spare eller låne til renten \(r\). La \(s=m_1-c_1\) være sparing (negativ \(s\) betyr lån). Periodebudsjettene er</p>
\[c_1=m_1-s,\qquad c_2=m_2+(1+r)s .\]
<p>Eliminer \(s\): fra den første er \(s=m_1-c_1\). Sett inn:</p>
\[c_2=m_2+(1+r)(m_1-c_1)\quad\Longleftrightarrow\quad (1+r)c_1+c_2=(1+r)m_1+m_2 .\]
<p>Del på \((1+r)\) for <b>nåverdiformen</b>, eller la stå for <b>sluttverdiformen</b>:</p>
\[c_1+\frac{c_2}{1+r}=m_1+\frac{m_2}{1+r}\equiv W .\]
<p>Nåverdien \(W\) er konsumentens formue: hvor mye hun kunne konsumert i dag hvis hun lånte alt mot framtidig inntekt. Linjen går gjennom beholdningspunktet \((m_1,m_2)\) og har helning \(-(1+r)\): én krone konsum i dag koster \(1+r\) kroner konsum i morgen.</p>
<h3>Prisen på framtidig konsum</h3>
<p>I nåverdiformen har \(c_1\) pris 1 og \(c_2\) pris \(\frac1{1+r}\). Når renten stiger, blir framtidig konsum billigere og dagens konsum relativt dyrere.</p>
<h3>Inflasjon og realrente</h3>
<p>Med prisstigning \(\pi\) og nominell rente \(r\) er det realrenten \(\rho\) som betyr noe for valget:</p>
\[1+\rho=\frac{1+r}{1+\pi},\qquad \rho\approx r-\pi .\]
<p>Seminar 7: \(r=6\%\), \(\pi=2\%\) gir \(\rho=3.92\%\). Med \(r=8\%\) og \(\pi=10\%\) blir realrenten negativ (\(-1.82\%\)): sparing taper kjøpekraft.</p>

<h2>Fordypning B: Tilpasningen og Euler-likningen</h2>
<p>\(\max u(c_1,c_2)\) gitt \(c_1+\frac{c_2}{1+r}=W\) gir</p>
\[MSB=\frac{u_1'}{u_2'}=1+r .\]
<p>MSB er hvor mange enheter framtidig konsum konsumenten krever for å gi opp én enhet i dag (tålmodighet). \(1+r\) er hvor mange markedet gir. Seminar 3 skriver dette som \(u_1'=(1+r)u_2'\): grensenytten av å konsumere en krone i dag skal være lik grensenytten av å spare den og konsumere \(1+r\) i morgen.</p>
<h3>Tidsseparabel nytte</h3>
<p>Et vanlig spesialtilfelle er \(u=v(c_1)+\beta v(c_2)\), der \(\beta\lt 1\) er diskonteringsfaktoren (utålmodighet). Da blir betingelsen</p>
\[\frac{v'(c_1)}{\beta v'(c_2)}=1+r .\]
<p>Med \(v=\ln\): \(\frac{c_2}{c_1}=\beta(1+r)\). Konsumet vokser over tid hvis og bare hvis \(\beta(1+r)>1\): renten er høy nok til å overvinne utålmodigheten. Dette er <b>Euler-likningen</b>, som er grunnlaget for moderne makroøkonomi.</p>
<h3>Konsumutjevning</h3>
<p>Med konkav \(v\) vil konsumenten jevne ut konsumet over tid. Hun sparer når inntekten er midlertidig høy og låner når den er midlertidig lav. Dette er grunnen til at et midlertidig inntektssjokk påvirker dagens konsum mye mindre enn et permanent (permanentinntektshypotesen).</p>

<h2>Fordypning C: Hva skjer når renten endres?</h2>
<p>Bruk Slutsky med beholdning. «Prisen» er \(1+r\) på dagens konsum målt i framtidig konsum. Beholdningen av \(c_1\) er \(m_1\). Seminar 3 skriver:</p>
\[\frac{\partial c_1}{\partial r}=\underbrace{\frac{\partial c_1^s}{\partial r}}_{\lt 0}+\underbrace{(m_1-c_1)\frac{\partial c_1}{\partial m}}_{\text{inntektseffekt}} .\]
<ul><li><b>Låntaker</b> (\(c_1>m_1\)): inntektsleddet er negativt (for normale goder). Begge effektene trekker \(c_1\) ned: en låntaker låner <i>entydig mindre</i> når renten stiger. Hun blir dessuten verre stilt.</li>
<li><b>Sparer</b> (\(c_1\lt m_1\)): inntektsleddet er positivt. SE trekker mot mer sparing, IE mot mindre (hun blir rikere og vil konsumere mer i dag). Effekten på sparingen er tvetydig. Sparer forblir sparer og blir bedre stilt.</li></ul>
<p>Sammenlign med figur: budsjettlinjen vrir rundt \((m_1,m_2)\). Til venstre for beholdningspunktet (sparere) ligger den nye linjen over den gamle.</p>
<h3>Ulik låne- og sparerente</h3>
<p>Banker låner ut til høyere rente enn de betaler på innskudd. Budsjettlinjen får en knekk i \((m_1,m_2)\): brattere til høyre (lån, helning \(-(1+r_l)\)), flatere til venstre (sparing, helning \(-(1+r_s)\)). Noen konsumenter vil verken låne eller spare: de ligger i knekken, der MSB er mellom \(1+r_s\) og \(1+r_l\).</p>

<h2>Fordypning D: Nåverdiregning</h2>
<p>En betaling \(X\) om \(t\) år har nåverdi \(X/(1+r)^t\). Nyttige formler:</p>
<table class="t"><tr><th>Strøm</th><th>Nåverdi</th></tr>
<tr><td>\(X\) om \(t\) år</td><td>\(\frac{X}{(1+r)^t}\)</td></tr>
<tr><td>\(X\) hvert år i \(T\) år (annuitet), første om ett år</td><td>\(\frac Xr\left(1-\frac1{(1+r)^T}\right)\)</td></tr>
<tr><td>\(X\) hvert år for alltid (evigvarende)</td><td>\(\frac Xr\)</td></tr>
<tr><td>Voksende evigvarende med vekst \(g\lt r\)</td><td>\(\frac X{r-g}\)</td></tr></table>
<p><b>Utledning av annuitetsformelen:</b> forskjellen mellom en evig strøm som starter om 1 år og en evig strøm som starter om \(T+1\) år, er nettopp de \(T\) første betalingene: \(\frac Xr-\frac1{(1+r)^T}\frac Xr\).</p>
<h3>Netto nåverdi og investeringsbeslutninger</h3>
<p>En investering er lønnsom hvis netto nåverdi (NNV) er positiv: nåverdien av inntektene minus investeringskostnaden. Kalkulasjonsrenten er alternativavkastningen: hva pengene kunne gitt i beste alternative anvendelse. <b>Internrenten</b> er renten som gir NNV = 0. Investeringen er lønnsom hvis internrenten er høyere enn kalkulasjonsrenten (for vanlige prosjekter med kostnad først og inntekter etterpå).</p>
<h3>Ugjenkallelige kostnader</h3>
<p>Kostnader som allerede er påløpt og ikke kan hentes tilbake (som en utredning som er betalt), skal ikke telle i beslutningen. Seminar 7 bruker en svømmehall: 5 mill. kr brukt på utredning er irrelevant for om hallen skal bygges.</p>
<h3>Obligasjoner og renter</h3>
<p>Prisen på en obligasjon er nåverdien av betalingene. Når renten stiger, faller prisen. En evigvarende obligasjon som betaler \(X\) per år koster \(X/r\): en økning i renten fra 4 til 5 % får prisen til å falle med 20 %.</p>

<h2>Vanlige feil i modul 5</h2>
<ul>
<li>Å skrive budsjettet som \(c_1+c_2=m_1+m_2\) (glemme renten).</li>
<li>Å bruke \((1+r)\) feil vei: framtidig betaling skal <i>deles</i> på \((1+r)^t\) for å få nåverdi.</li>
<li>Å påstå at høyere rente alltid øker sparingen.</li>
<li>Å glemme at budsjettlinjen vrir rundt beholdningspunktet.</li>
<li>Å telle med ugjenkallelige kostnader i investeringsanalyser.</li>
<li>Å bruke nominell rente når problemet er i reelle termer.</li>
</ul>`;

M.examples+=SR`
<h2>Eksempel 4: Låntaker og renteøkning (seminar 7)</h2>
<p>\(u=c_1c_2\), \(m_1=200\), \(m_2=330\), \(r=0.1\).</p>
<ul><li>\(W=200+330/1.1=500\). Maks \(c_1=500\), maks \(c_2=550\).</li>
<li>Cobb–Douglas med like vekter: \(c_1=W/2=250\), \(c_2=1.1\cdot250=275\). Hun låner 50 og betaler tilbake 55.</li>
<li>Renten stiger til 0,2: \(W=200+275=475\), \(c_1=237.5\), \(c_2=285\). Nytten faller fra 68 750 til 67 687,5. Låntakeren taper.</li></ul>

<h2>Eksempel 5: Investering (seminar 7)</h2>
<p>Investering 500 000 kr, gir 60 000 i året i 20 år, rente 5 %. Nåverdi av inntektene: \(\frac{60000}{0.05}(1-1.05^{-20})=747\,730\). NNV \(=247\,730>0\). Lønnsomt.</p>

<h2>Eksempel 6: Svømmehall (seminar 7)</h2>
<p>Kostnad 116 mill., nytte 7 mill. per år, drift 1 mill. per år i 40 år, rente 4 %. Netto årlig nytte 6 mill. Nåverdi: \(\frac{6}{0.04}(1-1.04^{-40})=118.75\). NNV \(=2.75\) mill. Lønnsomt, men knapt: med 4,2 % rente ville NNV vært negativ. Utredningen på 5 mill. er ugjenkallelig og skal ikke telle.</p>

<h2>Eksempel 7: Avkastning over to år</h2>
<p>10 000 kr i dag eller 11 200 om to år. Renten som gjør dem like: \((1+r)^2=1.12\Rightarrow r=5.83\%\). Er markedsrenten lavere, er 11 200 om to år mest verdt.</p>`;

M.quiz.push(
{q:'Hva er helningen på den intertemporale budsjettlinjen (c₁ horisontalt)?',opts:['−(1+r)','−1/(1+r)','−r','−1'],a:0,expl:'Én krone mindre konsum i dag gir 1+r kroner mer i morgen.'},
{q:'En låntaker opplever at renten stiger. Hva skjer med c₁ (normale goder)?',opts:['Faller entydig','Øker entydig','Tvetydig','Uendret'],a:0,expl:'SE: c₁ er dyrere. IE: (m₁−c₁)<0, så hun blir fattigere. Begge trekker ned.'},
{q:'En sparer opplever at renten stiger. Hva skjer med sparingen?',opts:['Tvetydig','Øker entydig','Faller entydig','Uendret'],a:0,expl:'SE trekker mot mer sparing, IE (sparer blir rikere) mot mer konsum i dag.'},
{q:SR`\(u=\ln c_1+0.9\ln c_2\), \(r=0.1\). Hva er \(c_2/c_1\)?`,opts:['0,99','1,1','0,9','1'],a:0,expl:SR`Euler: \(c_2/c_1=\beta(1+r)=0.9\cdot1.1=0.99\).`},
{q:'Hva er nåverdien av 100 kr per år for alltid med rente 4 %?',opts:['2500','400','104','2400'],a:0,expl:'X/r = 100/0,04 = 2500.'},
{q:'Nominell rente 5 %, inflasjon 3 %. Omtrent hva er realrenten?',opts:['2 %','8 %','1,67 %','5 %'],a:0,expl:'1+ρ = 1,05/1,03 ⇒ ρ ≈ 1,94 %.'},
{q:'Hvorfor skal ugjenkallelige kostnader ikke telle i investeringsbeslutninger?',opts:['Fordi de påløper uansett hva man bestemmer','Fordi de er små','Fordi de er skattefrie','Fordi de alltid er null'],a:0,expl:'Beslutningen skal sammenligne alternativene framover. Det som er betalt, påvirker ikke forskjellen mellom dem.'},
{q:'Låne- og sparerenten er ulike. Hvordan ser budsjettlinjen ut?',opts:['Den har en knekk i beholdningspunktet','Den er rett','Den har en knekk på aksen','Den er buet'],a:0,expl:'Brattere ved lån (høyere rente), flatere ved sparing.'}
);

M.exercises.push(
{id:'m05x1',level:2,title:'Fullstendig intertemporal analyse',src:'Basert på seminar 7 (V26)',
q:SR`<p>\(u=c_1^{0.5}c_2^{0.5}\), \(m_1=100\), \(m_2=220\), \(r=0.1\).</p><ol type="a"><li>Sett opp periodebudsjettene og utled nåverdibetingelsen.</li><li>Finn optimalt konsum og sparing.</li><li>Renten stiger til 20 %. Finn nytt optimum og forklar hvorfor konsumenten er verre stilt.</li><li>Tegn figuren.</li></ol>`,
sol:SR`<p><b>a)</b> \(c_1=100-s\), \(c_2=220+1.1s\). \(s=100-c_1\) gir \(c_2=220+110-1.1c_1\), altså \(c_1+\frac{c_2}{1.1}=300\).</p><p><b>b)</b> \(c_1=150\), \(c_2=1.1\cdot150=165\). \(s=-50\): hun låner 50.</p><p><b>c)</b> \(W=100+220/1.2=283.3\), \(c_1=141.7\), \(c_2=170\). Nytte: \(\sqrt{150\cdot165}=157.3\) mot \(\sqrt{141.7\cdot170}=155.2\). Hun er låntaker: lån er blitt dyrere, og budsjettlinjen har vridd seg rundt \((100,220)\) slik at den ligger under den gamle til høyre for beholdningspunktet.</p><p><b>d)</b> \(c_1\) horisontalt. Beholdningspunkt \((100,220)\). Gammel linje fra \((300,0)\) til \((0,330)\). Ny linje gjennom samme punkt, fra \((283.3,0)\) til \((0,340)\). Optimum flytter seg fra \((150,165)\) til \((141.7,170)\), på en lavere indifferenskurve.</p>`},
{id:'m05x2',level:3,title:'Renteøkning for en sparer: Slutsky',src:'Basert på utsatt eksamen V24, oppgave 1',
q:SR`<p>\(u=c_1^{0.5}c_2^{0.5}\), \(m_1=300\), \(m_2=0\), \(r=0.05\).</p><ol type="a"><li>Finn optimum og sparing.</li><li>Renten stiger til 0,25. Finn nytt optimum.</li><li>Dekomponer endringen i \(c_1\) i SE og samlet IE.</li></ol>`,
sol:SR`<p><b>a)</b> \(W=300\), \(c_1=150\), \(c_2=157.5\), \(s=150\).</p><p><b>b)</b> \(W=300\), \(c_1=150\), \(c_2=187.5\). \(c_1\) uendret.</p><p><b>c)</b> Prisen på \(c_1\) i sluttverdi er \(1+r\). Slutsky-kompensasjon: hold kjøpekraften til \((150,157.5)\) ved ny pris: sluttverdi \(1.25\cdot150+157.5=345\). Med Cobb–Douglas: \(c_1=0.5\cdot345/1.25=138\). SE \(=138-150=-12\). Ny sluttverdi uten kompensasjon: \(1.25\cdot300=375\), \(c_1=0.5\cdot375/1.25=150\). Samlet IE \(=150-138=+12\). Total 0. For en sparer er inntektseffekten positiv og her like stor som substitusjonseffekten.</p>`},
{id:'m05x3',level:2,title:'Annuitet og NNV',src:'Basert på seminar 7 (V26)',
q:SR`<p>En kommune vurderer en ny vei. Den koster 200 mill. kr i dag og gir tidsbesparelser verdt 12 mill. kr per år i 30 år, første gang om ett år. Kalkulasjonsrenten er 4 %.</p><ol type="a"><li>Finn nåverdien av gevinstene og NNV.</li><li>Hvor høy kan renten være før prosjektet blir ulønnsomt? (Omtrent.)</li><li>Det er allerede brukt 10 mill. på planlegging. Påvirker det svaret?</li></ol>`,
sol:SR`<p><b>a)</b> \(\frac{12}{0.04}(1-1.04^{-30})=300(1-0.3083)=207.5\). NNV \(=7.5\) mill.</p><p><b>b)</b> Prøv 4,5 %: \(\frac{12}{0.045}(1-1.045^{-30})=266.7(1-0.2670)=195.5\). Negativ. Internrenten ligger rundt 4,3 %.</p><p><b>c)</b> Nei. Planleggingskostnaden er ugjenkallelig.</p>`},
{id:'m05x4',level:3,title:'Ulik låne- og sparerente',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(u=\ln c_1+\ln c_2\), \(m_1=m_2=100\). Sparerenten er 0 %, lånerenten er 25 %.</p><ol type="a"><li>Tegn budsjettmengden.</li><li>Finn optimum.</li><li>Hvor høy må sparerenten være for at konsumenten skal spare? Hvor lav må lånerenten være for at hun skal låne?</li></ol>`,
sol:SR`<p><b>a)</b> Knekk i \((100,100)\). Til venstre (sparing): helning \(-1\), linjen går til \((0,200)\). Til høyre (lån): helning \(-1.25\), linjen går til \((180,0)\).</p><p><b>b)</b> I knekken er \(MSB=c_2/c_1=1\). For å spare trengs \(MSB\lt 1+r_s\), for å låne \(MSB>1+r_l\). Med \(MSB=1\): ikke spare (1 er ikke mindre enn 1) og ikke låne. Optimum: \((100,100)\).</p><p><b>c)</b> Hun sparer hvis \(1+r_s>1\), dvs. ved enhver positiv sparerente. Hun låner hvis \(1+r_l\lt 1\), dvs. bare ved negativ lånerente. Med like inntekter og ingen utålmodighet vil hun ha jevnt konsum.</p>`},
{id:'m05x5',level:2,title:'Utålmodighet og konsumutvikling',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(u=\ln c_1+\beta\ln c_2\), \(m_1=400\), \(m_2=440\), \(r=0.1\).</p><ol type="a"><li>Finn \(c_1\), \(c_2\) og sparing for \(\beta=1\) og for \(\beta=0.8\).</li><li>Forklar med Euler-likningen.</li></ol>`,
sol:SR`<p><b>a)</b> \(W=400+400=800\). \(c_1=\frac{W}{1+\beta}\). \(\beta=1\): \(c_1=400\), \(c_2=440\), \(s=0\). \(\beta=0.8\): \(c_1=444.4\), \(c_2=0.8\cdot1.1\cdot444.4=391.1\), \(s=-44.4\).</p><p><b>b)</b> \(c_2/c_1=\beta(1+r)\). Med \(\beta=1\) er \(c_2/c_1=1.1\), akkurat lik inntektsprofilen, så hun verken sparer eller låner. Med \(\beta=0.8\) er \(\beta(1+r)=0.88\lt 1\): hun vil ha fallende konsum og låner.</p>`},
{id:'m05x6',level:2,title:'Realrente',src:'Basert på seminar 7 (V26)',
q:SR`<p>a) Vis at med nominell rente \(r\) og inflasjon \(\pi\) blir budsjettet i reelle termer \(c_1+\frac{c_2}{1+\rho}=m_1+\frac{m_2}{1+\rho}\), der \(1+\rho=\frac{1+r}{1+\pi}\) (\(m_2\) og \(c_2\) i dagens kroneverdi).</p><p>b) Beregn \(\rho\) for (\(r,\pi\)) = (6 %, 2 %) og (8 %, 10 %).</p><p>c) Hva betyr negativ realrente for en sparer?</p>`,
sol:SR`<p><b>a)</b> Pris i periode 1 er 1, i periode 2 er \(1+\pi\). Nominelt budsjett: \(c_1+\frac{(1+\pi)c_2}{1+r}=m_1+\frac{(1+\pi)m_2}{1+r}\). Med \(\frac{1+r}{1+\pi}=1+\rho\) får vi uttrykket.</p><p><b>b)</b> \(1.06/1.02-1=3.92\%\). \(1.08/1.10-1=-1.82\%\).</p><p><b>c)</b> En krone spart i dag gir mindre kjøpekraft i morgen. Sparing taper realverdi, og konsumet i dag blir relativt billigere.</p>`},
{id:'m05x7',level:1,title:'Nåverdi av tre betalinger',src:'Ny oppgave i eksamensstil',
q:SR`<p>Du kan velge mellom (A) 1000 kr i dag, (B) 1100 kr om ett år, (C) 1210 kr om to år. Renten er \(r\).</p><ol type="a"><li>Hvilket valg er best når \(r=5\%\)? Når \(r=15\%\)?</li><li>For hvilken rente er du indifferent mellom A og C?</li></ol>`,
sol:SR`<p><b>a)</b> \(r=5\%\): A 1000, B \(1100/1.05=1047.6\), C \(1210/1.1025=1097.5\). C er best. \(r=15\%\): B \(956.5\), C \(1210/1.3225=914.9\). A er best.</p><p><b>b)</b> \((1+r)^2=1.21\Rightarrow r=10\%\). Ved 10 % er alle tre like.</p>`},
{id:'m05x8',level:4,title:'Permanent og midlertidig inntektsøkning',src:'Ekstra fordypning',
q:SR`<p>\(u=\ln c_1+\ln c_2\), \(r=0\), \(m_1=m_2=100\).</p><ol type="a"><li>Finn \(c_1\).</li><li>\(m_1\) øker midlertidig med 20. Hvor mye øker \(c_1\)?</li><li>Begge inntektene øker med 20 (permanent). Hvor mye øker \(c_1\)?</li><li>Hva sier dette om effekten av engangsutbetalinger på dagens konsum?</li></ol>`,
sol:SR`<p><b>a)</b> \(W=200\), \(c_1=100\).</p><p><b>b)</b> \(W=220\), \(c_1=110\). Økning 10: halvparten spares.</p><p><b>c)</b> \(W=240\), \(c_1=120\). Økning 20.</p><p><b>d)</b> En midlertidig økning fordeles over hele livet, så dagens konsum øker lite. En permanent økning gir like stor økning i konsumet i hver periode. Dette er kjernen i permanentinntektshypotesen, og det betyr at engangsutbetalinger har svakere effekt på etterspørselen enn varige endringer.</p>`}
);}
