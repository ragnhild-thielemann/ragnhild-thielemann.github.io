/* Utvidelse modul 11: Partiell og generell likevekt */
{const SR=String.raw,M=MIKRO.modules.find(m=>m.id==='m11');
M.theory+=SR`
<h2>Fordypning A: Hvorfor knytte partiell og generell likevekt sammen?</h2>
<p>I Mikro 1 analyserte du ett marked om gangen med tilbud, etterspørsel, konsumentoverskudd og produsentoverskudd. Det er <b>partiell likevekt</b>. Men konsumentene har et budsjett, og bruker de mer på ett gode, bruker de mindre på andre. Bedriftene bruker innsatsfaktorer som kunne vært brukt andre steder. Generell likevekt (GL) tar med alle disse sammenhengene.</p>
<p>GL-notatet (Brekke og Hammersmark) viser at med <b>kvasilineære preferanser</b> gir den partielle analysen nøyaktig de samme svarene som den generelle. Da er konsumentoverskudd et gyldig velferdsmål, og alt fra Mikro 1 står seg.</p>

<h2>Fordypning B: Kvasilineære preferanser i detalj</h2>
<p>\(U(x,c)=u(x)+c\), der \(u\) er strengt konkav og \(c\) er «alt annet», målt i kroner (numeraire, pris 1). Budsjett: \(px+c=m\).</p>
<p>Sett inn \(c=m-px\):</p>
\[U=u(x)-px+m .\]
<p>FOB: \(u'(x)=p\). Etterspørselen \(x(p)\) er gitt av \(u'(x)=p\) og avhenger <b>ikke av \(m\)</b> (så lenge \(c\ge0\)). Deriverer vi: \(u''(x)\frac{dx}{dp}=1\Rightarrow\frac{dx}{dp}=\frac1{u''}\lt 0\). Etterspørselen faller alltid i prisen.</p>
<h3>Hvorfor er dette så nyttig?</h3>
<ul><li><b>Ingen inntektseffekt:</b> Slutsky-dekomponeringen har bare substitusjonseffekt. Ordinær og kompensert etterspørsel er like.</li>
<li><b>Konsumentoverskudd er eksakt:</b> \(u(x)-px\) er nytten fra \(x\)-markedet målt i kroner, og \(u(x)-u(0)=\int_0^xu'(s)ds\) er arealet under den inverse etterspørselskurven.</li>
<li><b>Velferd kan summeres:</b> fordi alle måler nytte i samme enhet (kroner), gir summen av overskudd et meningsfullt velferdsmål. En krone til A er like mye verdt som en krone til B på marginen.</li>
<li><b>Fordeling og effektivitet skilles:</b> hvordan \(c\) fordeles, påvirker ikke hvor mye av \(x\) noen etterspør.</li></ul>
<h3>Når er det en rimelig forutsetning?</h3>
<p>Når godet utgjør en liten del av budsjettet (inntektseffektene er små) og vi ser på moderate endringer. Den passer dårligere for bolig, mat for fattige husholdninger, eller strøm under en krise.</p>
<h3>Sammenlign med andre preferanser (GL-notatet, avsnitt 2)</h3>
<table class="t"><tr><th>Preferanser</th><th>Etterspørsel etter \(x\)</th><th>Avhenger av \(m\)?</th></tr>
<tr><td>\(u(x)+c\)</td><td>\(u'(x)=p\)</td><td>Nei</td></tr>
<tr><td>\(x^ac^{1-a}\)</td><td>\(am/p\)</td><td>Ja, proporsjonalt</td></tr>
<tr><td>\(\min\{x,c\}\)</td><td>\(m/(p+q)\)</td><td>Ja</td></tr>
<tr><td>\(\sqrt x+\sqrt c\)</td><td>\(\frac{mq}{p(p+q)}\)</td><td>Ja</td></tr></table>

<h2>Fordypning C: Bytteøkonomi med kvasilineær nytte</h2>
<p>To konsumenter med \(U_i=u_i(x_i)+c_i\) og beholdninger \((\omega_{xi},\omega_{ci})\). Partiell likevekt i \(x\)-markedet:</p>
\[x_A(p^*)+x_B(p^*)=\omega_{xA}+\omega_{xB} .\]
<p>Ved Walras' lov klarerer da også \(c\)-markedet. Generell likevekt følger av partiell.</p>
<p><b>Kontraktkurven er vertikal:</b> effektivitet krever \(u_A'(x_A)=u_B'(x_B)\) og \(x_A+x_B=W_x\). Det gir én bestemt \(x_A\). Alle effektive allokeringer har samme \(x\)-fordeling og ulik \(c\)-fordeling.</p>
<p><b>Teorem 3.1:</b> med kvasilineære preferanser gir partiell likevekt en Pareto-effektiv løsning.</p>

<h2>Fordypning D: Likevekt med produksjon (GL-notatet, avsnitt 4)</h2>
<p>Nå produseres \(x\) med \(c\) som innsatsfaktor. Kostnaden er \(c(\hat x)\) enheter av \(c\). Bedriften: \(\max p\hat x-c(\hat x)\Rightarrow p=c'(\hat x)\), og \(\frac{d\hat x}{dp}=\frac1{c''}>0\).</p>
<p>Konsumentene eier bedriften: \(m_A=\omega_{cA}+(1-\theta)\pi\), \(m_B=\omega_{cB}+\theta\pi\).</p>
<p>Partiell likevekt \(x_A+x_B=\hat x\) gir</p>
\[c_A+c_B+c(\hat x)=\omega_{cA}+\omega_{cB},\]
<p>som er ressursbetingelsen for \(c\). Den gjelder generelt, ikke bare med kvasilineær nytte.</p>
<h3>Velferd i partiell likevekt er velferd i GL</h3>
<p>Summen av nytte er \(u_A(x_A)+u_B(x_B)+c_A+c_B=u_A(x_A)+u_B(x_B)-c(\hat x)+\text{konstant}\). Å maksimere dette gir \(u_A'=u_B'=c'\): det samme som markedet gir. Samfunnsøkonomisk overskudd (KO + PO) er nøyaktig dette uttrykket.</p>

<h2>Fordypning E: Andre velferdsteorem og fordeling (GL-notatet, avsnitt 9)</h2>
<p>Enhver Pareto-effektiv allokering kan realiseres som generell likevekt etter passende omfordeling av beholdninger. Med kvasilineære preferanser er det spesielt enkelt: omfordeling påvirker bare \(c\), likevektsprisen \(p\) er den samme i alle effektive fordelinger. Politisk betyr det: hvis vi er misfornøyde med fordelingen, bør vi omfordele inntekt, ikke regulere prisen på \(x\). En makspris eller en subsidie på \(x\) ville gitt dødvektstap uten å gi en bedre fordeling enn en ren overføring kan gi.</p>
<p><b>Forbehold:</b> engangsoverføringer som ikke avhenger av atferd, er vanskelige i praksis. Skatter på inntekt vrir arbeidstilbudet (modul 4). Derfor er det i virkeligheten ofte en avveining mellom effektivitet og fordeling.</p>

<h2>Fordypning F: Skatt i GL</h2>
<p>En skatt på \(x\) med tilbakebetaling som engangsbeløp: konsumentprisen blir \(p+t\), produsentprisen \(p\). Konsumentene tilpasser seg \(u'(x)=p+t\), bedriftene \(c'(\hat x)=p\). Da er \(u'\ne c'\): marginal betalingsvilje er større enn marginalkostnaden. Det produseres for lite av \(x\). Dødvektstapet er arealet mellom \(u'\) og \(c'\) fra det nye til det effektive kvantumet, akkurat som i partiell analyse.</p>

<h2>Vanlige feil i modul 11</h2>
<ul>
<li>Å glemme å sjekke at \(c\ge0\) i den kvasilineære løsningen.</li>
<li>Å tro at partiell analyse alltid er gyldig: den krever små inntektseffekter.</li>
<li>Å glemme at profitten er en del av konsumentenes inntekt.</li>
<li>Å tro at omfordeling endrer likevektsprisen med kvasilineær nytte.</li>
<li>Å si at Walras' lov bare gjelder i likevekt.</li>
</ul>`;

M.examples+=SR`
<h2>Eksempel 3: Partiell = generell med tall</h2>
<p>To konsumenter med \(u_A=10\ln x_A+c_A\) og \(u_B=20\ln x_B+c_B\). Bedrift med \(c(\hat x)=\frac12\hat x^2\). Hver konsument har \(\omega_c=100\) og eier halvparten av bedriften.</p>
<ul><li>Etterspørsel: \(x_A=10/p\), \(x_B=20/p\). Samlet \(30/p\).</li>
<li>Tilbud: \(p=\hat x\).</li>
<li>Likevekt: \(30/p=p\Rightarrow p=\sqrt{30}=5.48\), \(\hat x=5.48\), \(x_A=1.83\), \(x_B=3.65\).</li>
<li>Profitt: \(p\hat x-\frac12\hat x^2=15\). Inntekter: \(m_A=m_B=107.5\).</li>
<li>\(c_A=107.5-10=97.5\), \(c_B=107.5-20=87.5\). Sum \(c=185\). Kontroll: \(200-c(\hat x)=200-15=185\). ✓</li></ul>

<h2>Eksempel 4: Omfordeling endrer ikke prisen</h2>
<p>Gi A 50 av B sin \(c\). Etterspørselen etter \(x\) er uendret (\(10/p\) og \(20/p\)), så \(p=\sqrt{30}\) og hele \(x\)-fordelingen er uendret. Bare \(c_A\) øker med 50 og \(c_B\) faller med 50.</p>`;

M.quiz.push(
{q:'Hvorfor avhenger etterspørselen etter x ikke av inntekten med U = u(x) + c?',opts:['Grensenytten av c er konstant, så ekstra inntekt går til c','Fordi x er inferiørt','Fordi prisen er fast','Fordi u er lineær'],a:0,expl:'FOB u\'(x) = p avhenger ikke av m.'},
{q:'Hva betyr det at kontraktkurven er vertikal med kvasilineær nytte?',opts:['Alle effektive allokeringer har samme fordeling av x','Det finnes bare én effektiv allokering','c fordeles likt','Det er ingen handel'],a:0,expl:'Effektivitet bestemmer x-fordelingen. c kan fordeles fritt.'},
{q:'Hvilken betingelse sikrer at partiell analyse gir riktig velferdssvar?',opts:['Ingen inntektseffekter (kvasilineær nytte)','Konstant skalaavkastning','Fullkommen konkurranse','Like preferanser'],a:0,expl:'Da er konsumentoverskudd et eksakt mål.'},
{q:'Hva gir ressursbetingelsen for c i GL med produksjon?',opts:['c_A + c_B + c(x̂) = ω_cA + ω_cB','c_A + c_B = ω_cA + ω_cB','c_A = c_B','c(x̂) = 0'],a:0,expl:'Det som brukes som innsats i produksjonen av x, er ikke tilgjengelig for konsum.'},
{q:'Med kvasilineær nytte omfordeles c fra B til A. Hva skjer med p?',opts:['Uendret','Øker','Faller','Avhenger av hvem som eier bedriften'],a:0,expl:'Etterspørselen etter x avhenger ikke av inntekt.'},
{q:'En skatt t på x med tilbakebetaling. Hva er problemet?',opts:['u\'(x) > c\'(x): det produseres for lite','u\'(x) < c\'(x)','Prisen faller','Det er ingen problemer'],a:0,expl:'Konsumentene ser p + t, bedriftene p. Kilen gir dødvektstap.'},
{q:'Hva sier andre velferdsteorem politisk?',opts:['Fordeling kan i prinsippet håndteres med overføringer uten å ofre effektivitet','Markedet gir rettferdig fordeling','Priser bør reguleres','Skatter er alltid ineffektive'],a:0,expl:'Med engangsoverføringer kan enhver effektiv allokering nås.'},
{q:SR`\(u(x)=4\sqrt x\). Hva er etterspørselen?`,opts:['x = 4/p²','x = 2/p','x = 4/p','x = 16/p²'],a:0,expl:SR`\(u'=2/\sqrt x=p\Rightarrow x=4/p^2\).`}
);

M.exercises.push(
{id:'m11x1',level:2,title:'Kvasilineær etterspørsel og overskudd',src:'GL-notatet, avsnitt 2',
q:SR`<p>\(U=8\sqrt x+c\), \(m=100\).</p><ol type="a"><li>Finn etterspørselen etter \(x\) og vis at den ikke avhenger av \(m\).</li><li>Finn konsumentoverskuddet når \(p=2\).</li><li>Prisen øker til 4. Hvor mye faller konsumentoverskuddet? Vis at dette er nøyaktig nyttetapet målt i \(c\).</li></ol>`,
sol:SR`<p><b>a)</b> \(4/\sqrt x=p\Rightarrow x=16/p^2\). Ingen \(m\).</p><p><b>b)</b> \(x=4\). \(KO=u(x)-px=8\cdot2-8=8\).</p><p><b>c)</b> \(p=4\): \(x=1\), \(KO=8-4=4\). Fall: 4. Nytte: \(U=8\sqrt x-px+m\): \(108\to104\). Samme tall, fordi nytten er målt i kroner.</p>`},
{id:'m11x2',level:3,title:'GL med produksjon og eierandeler',src:'GL-notatet, avsnitt 4',
q:SR`<p>A: \(u=12\ln x_A+c_A\), B: \(u=24\ln x_B+c_B\). Bedrift: \(c(\hat x)=\hat x^2\). \(\omega_{cA}=\omega_{cB}=200\). A eier hele bedriften.</p><ol type="a"><li>Finn likevektsprisen og kvantumene.</li><li>Finn profitten og hvor mye \(c\) hver konsumerer.</li><li>Vis at ressursbetingelsen for \(c\) holder.</li><li>B overtar bedriften. Hva endres?</li></ol>`,
sol:SR`<p><b>a)</b> \(x_A=12/p\), \(x_B=24/p\). Tilbud: \(p=2\hat x\Rightarrow\hat x=p/2\). \(36/p=p/2\Rightarrow p^2=72\), \(p=8.49\), \(\hat x=4.24\), \(x_A=1.41\), \(x_B=2.83\).</p><p><b>b)</b> \(\pi=p\hat x-\hat x^2=36-18=18\). \(c_A=200+18-12=206\). \(c_B=200-24=176\).</p><p><b>c)</b> \(206+176+18=400\). ✓</p><p><b>d)</b> Bare fordelingen av \(c\): \(c_A=188\), \(c_B=194\). Pris og kvantum er uendret.</p>`},
{id:'m11x3',level:2,title:'Når partiell analyse svikter',src:'Ny oppgave i eksamensstil',
q:SR`<p>Diskuter om partiell analyse med konsumentoverskudd er en god tilnærming for å vurdere</p><ol type="a"><li>en avgift på sukkerholdig brus,</li><li>en kraftig økning i boligprisene,</li><li>en strømpris som tidobles i en vinter.</li></ol>`,
sol:SR`<p><b>a)</b> God. Brus er en liten del av budsjettet, inntektseffektene er små, og andre markeder påvirkes lite.</p><p><b>b)</b> Dårlig. Bolig er en stor del av budsjettet; inntektseffektene er store og påvirker etterspørselen etter alt annet. Boligeiere får formuesgevinster (beholdningseffekt, modul 4).</p><p><b>c)</b> Dårlig. Strøm blir plutselig en stor del av budsjettet for mange. Inntektseffektene er store og skjevt fordelt. Strømprisen påvirker også bedriftenes kostnader og dermed andre priser.</p>`},
{id:'m11x4',level:3,title:'Skatt og dødvektstap i GL',src:'Ny oppgave i eksamensstil',
q:SR`<p>Konsumentene har samlet \(U=20\ln x+c\). Bedriften har \(c(\hat x)=\frac12\hat x^2\). Staten legger en skatt \(t=2\) per enhet \(x\) og deler ut provenyet som engangsbeløp.</p><ol type="a"><li>Finn likevekten uten skatt.</li><li>Finn likevekten med skatt.</li><li>Beregn dødvektstapet og vis at det er tapet i samlet nytte.</li></ol>`,
sol:SR`<p><b>a)</b> \(20/x=p=\hat x\Rightarrow x=\sqrt{20}=4.47\).</p><p><b>b)</b> \(20/x=p+2\), \(p=x\): \(x^2+2x-20=0\Rightarrow x=-1+\sqrt{21}=3.58\). \(p=3.58\), konsumentpris 5.58.</p><p><b>c)</b> Samlet nytte (minus konstant): \(W(x)=20\ln x-\frac12x^2\). \(W(4.47)=29.96-10=19.96\). \(W(3.58)=25.53-6.42=19.11\). Tap \(\approx0.85\). Det tilsvarer trekanten \(\frac12\cdot t\cdot\Delta x\approx\frac12\cdot2\cdot0.89=0.89\). Overføringen av provenyet endrer ikke tapet: penger flyttes bare rundt.</p>`},
{id:'m11x5',level:1,title:"Walras' lov og numeraire",src:'Ny oppgave i eksamensstil',
q:SR`<p>a) Forklar hvorfor vi i en økonomi med to goder bare kan bestemme én relativ pris.</p><p>b) Hva betyr det å velge et gode som numeraire?</p>`,
sol:SR`<p><b>a)</b> Budsjettene er homogene av grad 0 i prisene: ganger vi alle priser med \(t\), endres ingenting. Walras' lov gjør dessuten at det ene markedet klarerer når det andre gjør det, så det er bare én uavhengig likning.</p><p><b>b)</b> Å sette prisen på ett gode lik 1 og måle alle andre priser i enheter av det. I GL-notatet er \(c\) («alt annet», kroner) numeraire.</p>`},
{id:'m11x6',level:3,title:'Andre velferdsteorem med kvasilineær nytte',src:'GL-notatet, avsnitt 9',
q:SR`<p>To konsumenter har \(u_i=v_i(x_i)+c_i\). Det finnes \(W_x\) og \(W_c\).</p><ol type="a"><li>Vis at alle Pareto-effektive allokeringer (med \(c_i>0\)) har samme \(x_A\).</li><li>Hvordan kan en planlegger nå en ønsket fordeling ved hjelp av markedet?</li><li>Hvorfor er en makspris på \(x\) et dårlig fordelingsverktøy?</li></ol>`,
sol:SR`<p><b>a)</b> Effektivitet: \(MSB_A=v_A'(x_A)=v_B'(W_x-x_A)=MSB_B\). Én likning i \(x_A\), uavhengig av \(c\).</p><p><b>b)</b> Omfordel \(c\) (eller beholdninger) som engangsoverføringer, og la markedet bestemme \(x\). Likevektsprisen er den samme uansett omfordeling.</p><p><b>c)</b> Makspris reduserer tilbudet av \(x\) og gir et dødvektstap. Den som får kjøpt, tjener; den som ikke får, taper. Samme fordeling kunne vært nådd med en overføring av \(c\) uten tap.</p>`},
{id:'m11x7',level:2,title:'Etterspørsel med ulike preferanser (GL-notatet)',src:'GL-notatet, avsnitt 2',
q:SR`<p>Utled etterspørselen etter \(x\) for \(U=\min\{x,c\}\) med priser \(p\) og \(q\), og avgjør om den avhenger av inntekten. Sammenlign med kvasilineær.</p>`,
sol:SR`<p>\(x=c\), budsjett \(px+qc=m\Rightarrow x=\frac{m}{p+q}\). Avhenger av \(m\): en inntektsøkning gir mer av begge. Med kvasilineær nytte går all ekstra inntekt til \(c\).</p>`},
{id:'m11x8',level:4,title:'Partiell likevekt gir generell likevekt: bevis',src:'GL-notatet, avsnitt 3–4',
q:SR`<p>Vis i en bytteøkonomi med to konsumenter og kvasilineær nytte at hvis \(x\)-markedet klarerer, klarerer også \(c\)-markedet. Hvilken forutsetning brukes, og gjelder resultatet også uten kvasilineær nytte?</p>`,
sol:SR`<p>Budsjettene: \(px_i+c_i=p\omega_{xi}+\omega_{ci}\). Summer: \(p(x_A+x_B-W_x)+(c_A+c_B-W_c)=0\). Hvis \(x_A+x_B=W_x\), følger \(c_A+c_B=W_c\). Det er Walras' lov, og den bruker bare at budsjettene holder med likhet. Den gjelder også uten kvasilineær nytte. Det som er spesielt med kvasilineær nytte, er at \(x\)-markedet kan analyseres uten å vite inntektsfordelingen.</p>`}
);}
