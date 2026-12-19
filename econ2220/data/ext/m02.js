/* Utvidelse modul 2: Tilpasning og etterspørsel */
{const SR=String.raw,M=MIKRO.modules.find(m=>m.id==='m02');
M.theory+=SR`
<h2>Fordypning A: Konsumentens problem, steg for steg</h2>
<p>Eksamen ber nesten alltid om å «sette opp konsumentens problem». Skriv det slik:</p>
\[\max_{x_1,x_2}\;u(x_1,x_2)\quad\text{gitt}\quad p_1x_1+p_2x_2=m .\]
<p>Bruk likhet i budsjettet når preferansene er monotone (da brukes hele inntekten, se modul 1).</p>
<h3>Metode 1: Lagrange</h3>
\[\mathcal L=u(x_1,x_2)-\lambda\,(p_1x_1+p_2x_2-m).\]
<p>Førsteordensbetingelser (FOB):</p>
\[\frac{\partial\mathcal L}{\partial x_1}=u_1'-\lambda p_1=0,\qquad \frac{\partial\mathcal L}{\partial x_2}=u_2'-\lambda p_2=0,\qquad p_1x_1+p_2x_2=m .\]
<p>Del de to første på hverandre: \(\dfrac{u_1'}{u_2'}=\dfrac{p_1}{p_2}\), altså</p>
\[\boxed{MSB=\frac{p_1}{p_2}}\]
<p>Skriv også om de to første til \(\dfrac{u_1'}{p_1}=\dfrac{u_2'}{p_2}=\lambda\): <b>grensenytte per krone</b> skal være lik for alle goder. Hvis den siste kronen ga mer nytte brukt på gode 1 enn på gode 2, ville det lønne seg å flytte en krone.</p>
<h3>Metode 2: Innsetting</h3>
<p>Løs budsjettet for \(x_2=(m-p_1x_1)/p_2\) og sett inn: \(\max_{x_1}u\big(x_1,(m-p_1x_1)/p_2\big)\). Kjerneregelen gir \(u_1'+u_2'\cdot(-p_1/p_2)=0\), altså samme betingelse. Innsetting er ofte raskest med kvasilineær nytte.</p>
<h3>Den økonomiske forklaringen sensor ser etter</h3>
<p>«MSB = prisforholdet» er ikke nok. Skriv: <i>MSB er hvor mye av gode 2 konsumenten er villig til å gi for én enhet til av gode 1. \(p_1/p_2\) er hvor mye av gode 2 hun må gi i markedet. Hvis MSB \(>p_1/p_2\), verdsetter hun gode 1 høyere enn det koster, og bør kjøpe mer av det. Da faller MSB (konvekse preferanser) til likheten holder.</i></p>
<h3>Tolkning av \(\lambda\)</h3>
<p>\(\lambda\) er <b>grensenytten av inntekt</b>: hvor mye maksimal nytte øker når \(m\) øker med én krone (\(\lambda=\partial V/\partial m\), etter enveloppteoremet). Fordi nytte er ordinal, har tallet \(\lambda\) ingen selvstendig mening, men fortegnet har det.</p>
<h3>Andreordensbetingelse</h3>
<p>FOB finner et stasjonært punkt langs budsjettlinjen. Det er et maksimum hvis indifferenskurven er konveks (strengt kvasikonkav nytte). For Cobb–Douglas, kvasilineær med \(v''\lt 0\) og \(\sqrt{x_1}+\sqrt{x_2}\) er dette oppfylt. For \(x_1^2+x_2^2\) er det ikke (se modul 1, oppgave om konkave preferanser).</p>

<h2>Fordypning B: Når tangering ikke gjelder</h2>
<h3>Hjørneløsninger</h3>
<p>Hvis optimum har \(x_2=0\), gjelder ikke likheten. I stedet gjelder</p>
\[MSB\ge\frac{p_1}{p_2}\quad\text{i hjørnet }(m/p_1,0).\]
<p>Tolkning: selv med null av gode 2 er konsumenten villig til å betale minst markedsprisen for gode 1 i form av gode 2, så hun vil ikke flytte noe over til gode 2. Kontroller hjørner når</p>
<ul><li>indifferenskurvene treffer aksene (kvasilineær, \(\sqrt{x_1}+\sqrt{x_2}\), perfekte substitutter);</li><li>FOB gir negativ mengde av et gode — da er det et hjørne.</li></ul>
<h3>Kvasilineær nytte og hjørnet</h3>
<p>\(u=\theta\ln x_1+x_2\). Indre løsning: \(\theta/x_1=p_1/p_2\Rightarrow x_1=\theta p_2/p_1\), og \(x_2=(m-\theta p_2)/p_2\). Det krever \(m\ge\theta p_2\). Er inntekten lavere, bruker konsumenten alt på gode 1: \(x_1=m/p_1\), \(x_2=0\). Inntektsekspansjonsbanen er altså horisontal fra origo (først bare gode 1) og deretter vertikal (all ekstra inntekt til gode 2).</p>
<h3>Perfekte komplementer</h3>
<p>\(u=\min\{ax_1,bx_2\}\). Konsumenten kaster ikke bort penger: \(ax_1=bx_2\). Med budsjettet:</p>
\[x_1=\frac{bm}{bp_1+ap_2},\qquad x_2=\frac{am}{bp_1+ap_2}.\]
<p>Seminar 3 bruker \(\min\{ax_1,(1-a)x_2\}\), som gir \(x_1=\frac{(1-a)m}{(1-a)p_1+ap_2}\).</p>
<h3>Perfekte substitutter</h3>
<p>\(u=ax_1+bx_2\). Sammenlign nytte per krone \(a/p_1\) og \(b/p_2\). Bruk alt på godet med høyest verdi. Ved likhet er alle punkter på budsjettlinjen optimale. Etterspørselen er ekstremt prisfølsom rundt \(p_1/p_2=a/b\): en liten prisendring flytter alt forbruk.</p>

<h2>Fordypning C: Fra optimum til etterspørselsfunksjon</h2>
<p>Løsningen \(x_1(p_1,p_2,m)\), \(x_2(p_1,p_2,m)\) for alle mulige priser og inntekter er <b>etterspørselsfunksjonene</b>. De oppsummerer alt konsumentteorien sier om atferd.</p>
<h3>Komparativ statikk i tre retninger</h3>
<table class="t"><tr><th>Endring</th><th>Kurve i \((x_1,x_2)\)-diagrammet</th><th>Avledet kurve</th><th>Begreper</th></tr>
<tr><td>\(m\)</td><td>Inntektsekspansjonsbane</td><td>Engelkurve \(x_1(m)\)</td><td>Normalt (\(\partial x_1/\partial m>0\)), inferiørt (\(\lt 0\))</td></tr>
<tr><td>\(p_1\)</td><td>Pris-konsum-kurve</td><td>Etterspørselskurve \(x_1(p_1)\)</td><td>Ordinært (\(\partial x_1/\partial p_1\lt 0\)), Giffen (\(>0\))</td></tr>
<tr><td>\(p_2\)</td><td>—</td><td>Krysspriseffekt</td><td>Substitutter (\(\partial x_1/\partial p_2>0\)), komplementer (\(\lt 0\))</td></tr></table>
<h3>Elastisiteter</h3>
\[\varepsilon_{11}=\frac{\partial x_1}{\partial p_1}\frac{p_1}{x_1},\qquad \eta_1=\frac{\partial x_1}{\partial m}\frac{m}{x_1},\qquad \varepsilon_{12}=\frac{\partial x_1}{\partial p_2}\frac{p_2}{x_1}.\]
<p>Inntektselastisiteten deler normale goder i <b>nødvendighetsgoder</b> (\(0\lt\eta\lt 1\): budsjettandelen faller når inntekten øker, som mat) og <b>luksusgoder</b> (\(\eta>1\)). Seminar 2 viser at med \(u=\theta\ln c_1+c_2\) er \(c_1\) inntektsuavhengig (\(\eta_1=0\)) og \(c_2\) et luksusgode med \(\eta_2=m/(m-\theta p_2)>1\).</p>
<h3>Engel-aggregering</h3>
<p>Deriver budsjettet \(p_1x_1+p_2x_2=m\) med hensyn på \(m\): \(p_1\frac{\partial x_1}{\partial m}+p_2\frac{\partial x_2}{\partial m}=1\). Gang med \(m\) og skriv om med budsjettandelene \(s_i=p_ix_i/m\):</p>
\[s_1\eta_1+s_2\eta_2=1 .\]
<p>Det veide gjennomsnittet av inntektselastisitetene er 1. Ikke alle goder kan være luksusgoder, og ikke alle kan være inferiøre.</p>
<h3>Priselastisitet og utgift</h3>
<p>Utgiften på gode 1 er \(p_1x_1\). Deriver: \(\frac{d(p_1x_1)}{dp_1}=x_1(1+\varepsilon_{11})\). Utgiften øker med prisen hvis etterspørselen er uelastisk (\(|\varepsilon|\lt 1\)) og faller hvis den er elastisk. Cobb–Douglas har \(\varepsilon=-1\), så utgiften \(am\) er konstant.</p>
<h3>Invers etterspørsel og betalingsvilje</h3>
<p>Med kvasilineær nytte \(v(x_1)+x_2\) og \(p_2=1\) gir FOB \(v'(x_1)=p_1\). Den inverse etterspørselskurven \(p_1(x_1)=v'(x_1)\) er altså <b>marginal betalingsvilje</b>. Arealet under den fra 0 til \(x_1\) er \(v(x_1)-v(0)\): total betalingsvilje. Det er grunnlaget for konsumentoverskudd (modul 8 og 11).</p>

<h2>Vanlige feil i modul 2</h2>
<ul>
<li>Å bruke Lagrange og ikke sjekke om løsningen har negative mengder.</li>
<li>Å skrive \(x_1=am/p_1\) for \(x_1^\alpha x_2^\beta\) uten å normalisere: andelen er \(\alpha/(\alpha+\beta)\).</li>
<li>Å bruke tangering for \(\min\)-preferanser.</li>
<li>Å glemme at «inferiørt» handler om inntekt og «Giffen» om egen pris.</li>
<li>Å forveksle krysspriseffekt med substitusjonseffekt (modul 3).</li>
<li>Å forklare med «fordi MSB = prisforholdet» uten å si hva det betyr økonomisk.</li>
</ul>`;

M.examples+=SR`
<h2>Eksempel 4: Full eksamensløsning med Cobb–Douglas</h2>
<p><i>«Konsumenten har \(u=x_1^{0.3}x_2^{0.7}\). Sett opp problemet, vis betingelsen for optimum og finn etterspørselsfunksjonene.»</i></p>
<p><b>Problem:</b> \(\max u\) gitt \(p_1x_1+p_2x_2=m\).</p>
<p><b>Lagrange:</b> \(\mathcal L=x_1^{0.3}x_2^{0.7}-\lambda(p_1x_1+p_2x_2-m)\).</p>
<p><b>FOB:</b> \(0.3x_1^{-0.7}x_2^{0.7}=\lambda p_1\), \(0.7x_1^{0.3}x_2^{-0.3}=\lambda p_2\).</p>
<p><b>Del:</b> \(\frac{0.3x_2}{0.7x_1}=\frac{p_1}{p_2}\Rightarrow p_2x_2=\frac73p_1x_1\).</p>
<p><b>Inn i budsjettet:</b> \(p_1x_1+\frac73p_1x_1=m\Rightarrow p_1x_1=0.3m\).</p>
<p><b>Svar:</b> \(x_1=\frac{0.3m}{p_1}\), \(x_2=\frac{0.7m}{p_2}\).</p>
<p><b>Tolkning:</b> konsumenten bruker alltid 30 % av inntekten på gode 1. Begge goder er normale (\(\eta=1\)), egenpriselastisiteten er \(-1\), og krysspriselastisiteten er 0.</p>

<h2>Eksempel 5: Komplementer (seminar 3)</h2>
<p>Sko: venstre sko \(x_1\) og høyre sko \(x_2\), \(u=\min\{x_1,x_2\}\). Med \(p_1=p_2=500\) og \(m=3000\) kjøper konsumenten 3 par. Øker prisen på venstresko til 700, kjøper hun \(3000/1200=2.5\) par. Etterspørselen etter <i>høyre</i> sko faller også: komplementer har negativ krysspriseffekt.</p>

<h2>Eksempel 6: Kvasilineær med hjørne</h2>
<p>\(u=20\ln x_1+x_2\), \(p_1=4\), \(p_2=1\). Indre løsning: \(x_1=20/4=5\), utgift 20. Med \(m=100\): \(x_2=80\). Med \(m=12\): \(x_2\) ville blitt \(-8\), så løsningen er hjørne \(x_1=3\), \(x_2=0\). Sjekk: i hjørnet er \(MSB=20/3=6.67>4=p_1/p_2\). Konsumenten skulle gjerne hatt mer av gode 1, men har ikke mer gode 2 å gi.</p>`;

M.quiz.push(
{q:SR`I optimum er \(u_1'/p_1=u_2'/p_2\). Hva betyr det?`,opts:['Den siste kronen gir like mye nytte uansett hvilket gode den brukes på','Konsumenten kjøper like mye av begge goder','Grensenytten er lik for begge goder','Prisene er like'],a:0,expl:'Hvis den siste kronen ga mer nytte på gode 1, ville det lønne seg å flytte penger fra gode 2 til gode 1.'},
{q:SR`\(u=\min\{x_1,2x_2\}\), \(p_1=1\), \(p_2=2\), \(m=40\). Hva er \(x_1\)?`,opts:['20','10','40','13,3'],a:0,expl:SR`\(x_1=2x_2\). Budsjett: \(2x_2+2x_2=40\Rightarrow x_2=10\), \(x_1=20\).`},
{q:'Budsjettandelen til mat faller når inntekten øker. Hva er inntektselastisiteten?',opts:['Mellom 0 og 1','Større enn 1','Negativ','Nøyaktig 1'],a:0,expl:'Budsjettandelen pₓx/m faller hvis x vokser saktere enn m, altså η < 1. Mat er et nødvendighetsgode (Engels lov).'},
{q:'Etterspørselen etter et gode er uelastisk. Prisen øker. Hva skjer med utgiften på godet?',opts:['Den øker','Den faller','Uendret','Avhenger av inntekten'],a:0,expl:'d(px)/dp = x(1+ε). Med −1 < ε < 0 er dette positivt.'},
{q:SR`\(u=10\ln x_1+x_2\), \(p_1=2\), \(p_2=1\), \(m=3\). Hva er optimum?`,opts:['x₁ = 1,5, x₂ = 0','x₁ = 5, x₂ = −7','x₁ = 5, x₂ = 0','x₁ = 0, x₂ = 3'],a:0,expl:SR`Indre løsning krever \(m\ge10p_2=10\). Med \(m=3\) er det hjørne: alt på gode 1, \(x_1=3/2\).`},
{q:'Hva sier Engel-aggregeringen?',opts:['Det budsjettandel-veide gjennomsnittet av inntektselastisitetene er 1','Summen av priselastisitetene er −1','Alle goder er normale','Summen av budsjettandelene er 1'],a:0,expl:SR`Fra budsjettet: \(s_1\eta_1+s_2\eta_2=1\). Det følger av at all ekstra inntekt brukes.`},
{q:'Hvorfor er Lagrange-multiplikatoren λ ikke et mål på velferd i kroner?',opts:['Fordi nytte er ordinal: en annen nyttefunksjon gir en annen λ','Fordi λ alltid er 1','Fordi λ er negativ','Fordi λ er en pris'],a:0,expl:'λ = ∂V/∂m avhenger av hvilken nyttefunksjon vi bruker. Med u og 2u blir λ doblet, selv om preferansene er de samme.'},
{q:SR`Gode 1 og 2 er perfekte substitutter med \(u=x_1+x_2\). \(p_1\) stiger fra 0,9 til 1,1 mens \(p_2=1\). Hva skjer?`,opts:['Konsumenten bytter fra bare gode 1 til bare gode 2','Konsumenten kjøper litt mindre av gode 1','Ingenting','Konsumenten kjøper like mye av begge'],a:0,expl:'Nytte per krone: før er gode 1 best (1/0,9 > 1), etter er gode 2 best. Hele etterspørselen flytter seg.'}
);

M.exercises.push(
{id:'m02x1',level:2,title:'Generell Cobb–Douglas med full utledning',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(u(x_1,x_2)=x_1^{\alpha}x_2^{\beta}\) med \(\alpha,\beta>0\).</p><ol type="a"><li>Sett opp konsumentens problem og vis at MSB \(=p_1/p_2\) i optimum.</li><li>Utled etterspørselsfunksjonene.</li><li>Finn egenpris-, inntekts- og krysspriselastisiteten for gode 1.</li><li>Gi en økonomisk forklaring på at krysspriselastisiteten er null.</li></ol>`,
sol:SR`<p><b>a)</b> \(\max x_1^\alpha x_2^\beta\) gitt \(p_1x_1+p_2x_2=m\). \(\mathcal L=x_1^\alpha x_2^\beta-\lambda(p_1x_1+p_2x_2-m)\). FOB: \(\alpha x_1^{\alpha-1}x_2^\beta=\lambda p_1\) og \(\beta x_1^\alpha x_2^{\beta-1}=\lambda p_2\). Del: \(\frac{\alpha x_2}{\beta x_1}=\frac{p_1}{p_2}\). Venstresiden er MSB.</p><p><b>b)</b> \(p_2x_2=\frac\beta\alpha p_1x_1\). Inn i budsjettet: \(p_1x_1(1+\beta/\alpha)=m\Rightarrow x_1=\frac{\alpha}{\alpha+\beta}\frac{m}{p_1}\), \(x_2=\frac{\beta}{\alpha+\beta}\frac{m}{p_2}\).</p><p><b>c)</b> \(\varepsilon_{11}=-1\), \(\eta_1=1\), \(\varepsilon_{12}=0\) (\(x_1\) avhenger ikke av \(p_2\)).</p><p><b>d)</b> Når \(p_2\) øker, blir gode 1 relativt billigere (substitusjonseffekt opp for \(x_1\)), men konsumenten blir fattigere (inntektseffekt ned for \(x_1\)). Med Cobb–Douglas er effektene nøyaktig like store. Mer intuitivt: utgiftsandelen til gode 2 er fast, så det som brukes på gode 1, er uansett \(\frac{\alpha}{\alpha+\beta}m\).</p>`},
{id:'m02x2',level:2,title:'Komplementer og substitutter (seminar 3)',src:'Basert på seminar 3 (V26)',
q:SR`<p>Sammenlign tre konsumenter med \(a=0.4\):</p><p>A: \(u=\min\{ax_1,(1-a)x_2\}\) &nbsp; B: \(u=ax_1+(1-a)x_2\) &nbsp; C: \(u=x_1^ax_2^{1-a}\)</p><ol type="a"><li>Finn etterspørselen etter gode 1 for hver når \(p_1=1\), \(p_2=1\), \(m=100\).</li><li>Gjenta med \(p_1=1.5\).</li><li>Rangér konsumentene etter hvor følsomme de er for prisen.</li></ol>`,
sol:SR`<p><b>a)</b> A: \(x_1=\frac{(1-a)m}{(1-a)p_1+ap_2}=\frac{60}{1}=60\), \(x_2=40\). B: nytte per krone \(0.4/1\) mot \(0.6/1\), så alt på gode 2: \(x_1=0\). C: \(x_1=0.4\cdot100/1=40\).</p><p><b>b)</b> A: \(x_1=\frac{60}{0.9+0.4}=46.2\). B: fortsatt 0. C: \(x_1=40/1.5=26.7\).</p><p><b>c)</b> Endring i \(x_1\) når \(p_1\) øker med 50 %: A faller 23 % (bare inntektseffekt), C faller 33 % (elastisitet \(-1\)), B er ekstrem: helt ufølsom her, men ville hoppet fra 0 til 100 hvis \(p_1\) falt under \(0.4/0.6\cdot p_2=0.67\). Med komplementer er det ingen substitusjon, med substitutter er substitusjonen total, og Cobb–Douglas ligger imellom.</p>`},
{id:'m02x3',level:3,title:'Kvasilineær nytte og luksusgode (seminar 2)',src:'Basert på seminar 2 (V26)',
q:SR`<p>\(u=\theta\ln c_1+c_2\), priser \(p_1,p_2\), inntekt \(m>\theta p_2\).</p><ol type="a"><li>Finn etterspørselen etter \(c_1\) og \(c_2\).</li><li>Finn inntektselastisiteten til begge goder.</li><li>Kontroller Engel-aggregeringen.</li><li>Hva skjer hvis \(m\lt\theta p_2\)?</li></ol>`,
sol:SR`<p><b>a)</b> \(MSB=\frac{\theta/c_1}{1}=\frac{p_1}{p_2}\Rightarrow c_1=\frac{\theta p_2}{p_1}\). Budsjett: \(c_2=\frac{m-\theta p_2}{p_2}\).</p><p><b>b)</b> \(\eta_1=0\) (\(c_1\) avhenger ikke av \(m\)). \(\eta_2=\frac{\partial c_2}{\partial m}\frac{m}{c_2}=\frac1{p_2}\cdot\frac{m p_2}{m-\theta p_2}=\frac{m}{m-\theta p_2}>1\). Gode 2 er et luksusgode.</p><p><b>c)</b> \(s_1=\frac{p_1c_1}{m}=\frac{\theta p_2}{m}\), \(s_2=\frac{m-\theta p_2}{m}\). \(s_1\eta_1+s_2\eta_2=0+\frac{m-\theta p_2}{m}\cdot\frac{m}{m-\theta p_2}=1\). ✓</p><p><b>d)</b> FOB ville gitt \(c_2\lt 0\). Hjørneløsning: \(c_1=m/p_1\), \(c_2=0\). Da er \(c_1\) et normalt gode med \(\eta_1=1\).</p><p><b>Tolkning:</b> når inntekten er høy nok, går all ekstra inntekt til gode 2. Det er derfor kvasilineær nytte passer for goder som utgjør en liten del av budsjettet.</p>`},
{id:'m02x4',level:2,title:'Etterspørsel med kvadratrotnytte',src:'GL-notatet, avsnitt 2',
q:SR`<p>\(u=\sqrt x+\sqrt c\), priser \(p\) og \(q\), inntekt \(m\).</p><ol type="a"><li>Utled etterspørselen etter \(x\).</li><li>Er \(x\) et normalt gode? Er \(x\) og \(c\) substitutter eller komplementer?</li><li>Finn priselastisiteten når \(p=q\).</li></ol>`,
sol:SR`<p><b>a)</b> \(MSB=\sqrt{c/x}=p/q\Rightarrow c=x\,p^2/q^2\). Budsjett: \(px+q\,x\frac{p^2}{q^2}=m\Rightarrow x\frac{p(q+p)}{q}=m\Rightarrow x=\frac{mq}{p(p+q)}\).</p><p><b>b)</b> \(\partial x/\partial m>0\): normalt. \(\partial x/\partial q=\frac{m\,p(p+q)-mq\,p}{[p(p+q)]^2}=\frac{mp^2}{[p(p+q)]^2}>0\): brutto substitutter.</p><p><b>c)</b> \(\ln x=\ln m+\ln q-\ln p-\ln(p+q)\). \(\varepsilon=\frac{d\ln x}{d\ln p}=-1-\frac{p}{p+q}\). Med \(p=q\): \(\varepsilon=-1.5\). Mer elastisk enn Cobb–Douglas fordi budsjettandelen til \(x\) faller når \(p\) stiger.</p>`},
{id:'m02x5',level:3,title:'Skatt på ett gode: hvem rammes mest?',src:'Ny oppgave i eksamensstil',
q:SR`<p>To konsumenter har inntekt \(m=600\) og pris \(p_2=1\). Den ene har \(u=x_1^{0.5}x_2^{0.5}\), den andre \(u=\min\{x_1,x_2\}\). Prisen på gode 1 er 1, og staten legger en stykkskatt på 1 per enhet.</p><ol type="a"><li>Finn forbruket før og etter for begge.</li><li>Hvor mye skatt betaler hver?</li><li>Hvem tilpasser seg mest, og hvorfor?</li></ol>`,
sol:SR`<p><b>a)</b> CD før: \(x_1=300\), \(x_2=300\). Etter (pris 2): \(x_1=150\), \(x_2=300\). Min før: \(x_1=x_2=300\). Etter: \(x_1=x_2=600/3=200\).</p><p><b>b)</b> CD: \(1\cdot150=150\). Min: \(1\cdot200=200\).</p><p><b>c)</b> CD-konsumenten halverer forbruket av gode 1, fordi hun substituerer mot gode 2. Min-konsumenten kan ikke substituere og kutter begge goder like mye. Hun betaler mer skatt fordi hun beholder mer av det skattlagte godet. Dødvektstapet (modul 8) er knyttet til substitusjonen: for min-konsumenten er det ikke noe dødvektstap, fordi skatten virker som en engangsskatt.</p>`},
{id:'m02x6',level:1,title:'Tolk et optimum grafisk',src:'Basert på seminar 1 (V26)',
q:SR`<p>I punkt A på budsjettlinjen er indifferenskurven brattere enn budsjettlinjen.</p><ol type="a"><li>Hva betyr det i ord?</li><li>Hvordan bør konsumenten endre forbruket?</li><li>Hvorfor stopper hun et sted?</li></ol>`,
sol:SR`<p><b>a)</b> Brattere indifferenskurve: \(MSB>p_1/p_2\). Konsumenten er villig til å gi mer av gode 2 for én enhet gode 1 enn det markedet krever.</p><p><b>b)</b> Kjøpe mer av gode 1 og mindre av gode 2: bevege seg nedover langs budsjettlinjen. Hver slik bytte gir henne en gevinst.</p><p><b>c)</b> Med konvekse preferanser faller MSB når hun får mer av gode 1 og mindre av gode 2. Hun stopper der MSB har falt til prisforholdet: tangeringspunktet. Hvis hun når \(x_2=0\) før det, stopper hun i hjørnet.</p>`},
{id:'m02x7',level:2,title:'Inntektsekspansjon og Engelkurve',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(u=4\sqrt{x_1}+x_2\), \(p_1=2\), \(p_2=1\).</p><ol type="a"><li>Finn etterspørselen etter begge goder som funksjon av \(m\) (husk hjørner).</li><li>Tegn inntektsekspansjonsbanen og Engelkurven for gode 1.</li></ol>`,
sol:SR`<p><b>a)</b> Indre løsning: \(\frac{2/\sqrt{x_1}}{1}=2\Rightarrow x_1=1\), utgift 2. For \(m\ge2\): \(x_1=1\), \(x_2=m-2\). For \(m\lt 2\): \(x_1=m/2\), \(x_2=0\).</p><p><b>b)</b> Ekspansjonsbanen går langs \(x_1\)-aksen fra origo til \((1,0)\), og så rett opp. Engelkurven for gode 1 (\(m\) mot \(x_1\)): stigende linje \(x_1=m/2\) opp til \(m=2\), deretter vertikal ved \(x_1=1\).</p>`},
{id:'m02x8',level:4,title:'Utgiftsminimering (dualitet)',src:'Ekstra fordypning',
q:SR`<p>a) Finn den minste utgiften som trengs for å oppnå nyttenivå \(\bar u\) med \(u=x_1^{0.5}x_2^{0.5}\) og priser \(p_1,p_2\).</p><p>b) Vis at hvis du setter inn \(\bar u=V(p_1,p_2,m)\) (indirekte nytte), får du \(e=m\).</p><p>c) Hva er sammenhengen mellom de kompenserte (Hicks) etterspørslene og utgiftsfunksjonen?</p>`,
sol:SR`<p><b>a)</b> \(\min p_1x_1+p_2x_2\) gitt \(\sqrt{x_1x_2}=\bar u\). Tangering: \(x_2/x_1=p_1/p_2\Rightarrow x_2=x_1p_1/p_2\). Inn: \(x_1\sqrt{p_1/p_2}=\bar u\Rightarrow h_1=\bar u\sqrt{p_2/p_1}\), \(h_2=\bar u\sqrt{p_1/p_2}\). Utgift: \(e=p_1h_1+p_2h_2=2\bar u\sqrt{p_1p_2}\).</p><p><b>b)</b> \(V=\sqrt{\frac{m}{2p_1}\frac{m}{2p_2}}=\frac{m}{2\sqrt{p_1p_2}}\). \(e=2\sqrt{p_1p_2}\cdot\frac{m}{2\sqrt{p_1p_2}}=m\). ✓</p><p><b>c)</b> \(\partial e/\partial p_1=\bar u\sqrt{p_2/p_1}=h_1\) (Shephards lemma). Den kompenserte etterspørselen faller alltid i egen pris: det er substitusjonseffekten i modul 3.</p>`}
);}
