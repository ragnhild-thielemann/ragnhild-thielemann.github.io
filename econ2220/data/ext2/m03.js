MIKRO.ext2('m03',{
d:{
'1.':String.raw`<p><b>Tre punkter, to effekter.</b> A er det opprinnelige optimum. C er det nye optimum etter prisendringen. B er et tenkt mellomsteg: hva hun ville valgt med de <i>nye</i> relative prisene, men med nok inntekt til å ha råd til A akkurat (Slutsky-kompensasjon).</p>
<ul><li><b>A → B</b> er substitusjonseffekten: bare de relative prisene endres, kjøpekraften holdes fast.</li>
<li><b>B → C</b> er inntektseffekten: kjøpekraften fjernes (eller gis), mens relative priser holdes fast.</li></ul>
<p><b>Slik finner du B i en figur:</b> Tegn en linje med den <i>nye</i> helningen gjennom A. Finn hvor en indifferenskurve tangerer denne linjen. Fordi A fortsatt er mulig, men ikke lenger optimalt (prisforholdet har endret seg), vil B ligge på en <i>høyere</i> kurve enn A.</p>
<p><b>Kompensert inntekt:</b> \(m'=m+x_1^A\Delta p_1\). Det er akkurat det som trengs for å kjøpe A til nye priser.</p>`,
'2.':String.raw`<p><b>Likningen:</b> \(\Delta x_1=\Delta x_1^s+\Delta x_1^n\). I deriverte: \(\frac{\partial x_1}{\partial p_1}=\frac{\partial x_1^s}{\partial p_1}-x_1\frac{\partial x_1}{\partial m}\).</p>
<p><b>Hvor kommer \(-x_1\) fra?</b> En prisøkning \(\Delta p_1\) gjør at det du kjøpte, koster \(x_1\Delta p_1\) mer. Det virker som en inntektsreduksjon på \(x_1\Delta p_1\). Effekten på \(x_1\) av den inntektsreduksjonen er \(-x_1\Delta p_1\cdot\partial x_1/\partial m\). Jo mer du kjøper av godet, desto større blir inntektseffekten.</p>
<p><b>Regnemetoden på eksamen:</b> (1) Finn A med gamle priser. (2) Regn ut \(m'\). (3) Finn B med nye priser og \(m'\). (4) Finn C med nye priser og \(m\). (5) SE = B − A, IE = C − B. Kontroller at SE + IE = C − A.</p>
<p><b>Utledning steg for steg</b></p>
<p><b>Steg 1: Del totaleffekten i to.</b> Prisen går fra \(p_1\) til \(p_1'=p_1+\Delta p_1\), og inntekten er fast lik \(m\). Totaleffekten er \(\Delta x_1=x_1(p_1',m)-x_1(p_1,m)\). Legg til og trekk fra det kompenserte valget \(x_1(p_1',m')\), altså punkt B:</p>
\[\Delta x_1=\underbrace{\big[x_1(p_1',m')-x_1(p_1,m)\big]}_{\Delta x_1^s\ (\text{A}\to\text{B})}+\underbrace{\big[x_1(p_1',m)-x_1(p_1',m')\big]}_{\Delta x_1^n\ (\text{B}\to\text{C})}.\]
<p>Dette er bare å legge til null, så det gjelder alltid, også for store prisendringer.</p>
<p><b>Steg 2: Finn kompensasjonen.</b> Den gamle kurven A koster \(p_1x_1^A+p_2x_2^A=m\) før og \(p_1'x_1^A+p_2x_2^A\) etter. Differansen er \(\Delta m=m'-m=x_1^A\Delta p_1\).</p>
<p><b>Steg 3: Skriv inntektseffekten med den deriverte.</b> I B→C endres bare inntekten, fra \(m'\) til \(m\), altså med \(-\Delta m\). For små endringer er</p>
\[\Delta x_1^n\approx\frac{\partial x_1}{\partial m}\cdot(-\Delta m)=-x_1^A\,\frac{\partial x_1}{\partial m}\,\Delta p_1.\]
<p><b>Steg 4: Del på \(\Delta p_1\) og la \(\Delta p_1\to0\).</b></p>
\[\frac{\Delta x_1}{\Delta p_1}=\frac{\Delta x_1^s}{\Delta p_1}-x_1\frac{\partial x_1}{\partial m}\quad\Longrightarrow\quad\frac{\partial x_1}{\partial p_1}=\frac{\partial x_1^s}{\partial p_1}-x_1\frac{\partial x_1}{\partial m}.\]
<p><b>Samme resultat med kjerneregelen.</b> Den kompenserte etterspørselen er \(x_1^s(p_1)=x_1\big(p_1,m(p_1)\big)\) med \(m(p_1)=p_1x_1^A+p_2x_2^A\). Inntekten følger altså prisen, og \(dm/dp_1=x_1^A\). Deriver:</p>
\[\frac{\partial x_1^s}{\partial p_1}=\frac{\partial x_1}{\partial p_1}+\frac{\partial x_1}{\partial m}\cdot\frac{dm}{dp_1}=\frac{\partial x_1}{\partial p_1}+x_1\frac{\partial x_1}{\partial m}.\]
<p>Flytt det siste leddet over, så får du Slutsky-likningen. I startpunktet er \(x_1^A=x_1\).</p>
<p><b>Steg 5: Kontroller med Cobb–Douglas</b> \(x_1=am/p_1\):</p>
<ul><li>Totaleffekt: \(\frac{\partial x_1}{\partial p_1}=-\frac{am}{p_1^2}\).</li>
<li>Inntektseffekt: \(-x_1\frac{\partial x_1}{\partial m}=-\frac{am}{p_1}\cdot\frac{a}{p_1}=-\frac{a^2m}{p_1^2}\).</li>
<li>Substitusjonseffekt: \(-\frac{am}{p_1^2}+\frac{a^2m}{p_1^2}=-\frac{a(1-a)m}{p_1^2}\le0\). ✓</li></ul>
<p>Direkte: \(x_1^s=\frac{a(p_1x_1^A+p_2x_2^A)}{p_1}\), så \(\frac{\partial x_1^s}{\partial p_1}=\frac{ax_1^A}{p_1}-\frac{am}{p_1^2}=\frac{a^2m}{p_1^2}-\frac{am}{p_1^2}\). Samme svar.</p>
<p><b>Tall:</b> \(a=0{,}5\), \(m=120\), \(p_1=2\) gir total \(-15\), SE \(-7{,}5\) og IE \(-7{,}5\) per krone prisøkning. Eksempel 1 (fra 2 til 3) gir \(-5\) og \(-5\): de deriverte gjelder i ett punkt, mens tallene i eksempelet er hele endringen over et stort prissprang.</p>
<p><b>Steg 6: Les fortegnene.</b> SE er alltid \(\le0\) (del 3). IE har motsatt fortegn av \(\partial x_1/\partial m\): negativ for normale goder, positiv for mindreverdige.</p>`,
'3.':String.raw`<p><b>Hvorfor er substitusjonseffekten aldri positiv?</b> Anta at \(p_1\) stiger, og at B hadde <i>mer</i> gode 1 enn A. Både A og B ligger på den kompenserte linjen, så de koster det samme til nye priser. Til gamle priser var gode 1 billigere, så B (med mest gode 1) kostet da <i>mindre</i> enn A. Altså hadde hun råd til B da hun valgte A: hun foretrakk A. Men til nye priser hadde hun råd til A og valgte B: hun foretrakk B. Det er en motsigelse (svak avslørt preferanse). Derfor kan B ikke ha mer gode 1 enn A.</p>
<p><b>Intuisjonen:</b> Når gode 1 blir relativt dyrere og hun får akkurat nok til å holde fast ved det gamle, vil hun aldri ønske <i>mer</i> av det dyrere godet.</p>
<p><b>Grafisk:</b> Den kompenserte linjen er brattere og går gjennom A. Med konvekse kurver ligger tangeringspunktet til venstre for A (mindre \(x_1\)) eller i A (perfekte komplementer).</p>`,
'4.':String.raw`<p><b>Fire tilfeller ved en prisøkning på gode 1:</b></p>
<ul><li><b>Normalt gode:</b> SE og IE peker begge mot mindre \(x_1\). Etterspørselen faller sikkert.</li>
<li><b>Mindreverdig, men ikke Giffen:</b> IE peker mot mer \(x_1\), men er mindre enn SE. Etterspørselen faller likevel.</li>
<li><b>Giffen:</b> IE peker mot mer \(x_1\) og er større enn SE. Etterspørselen stiger. Krever et sterkt mindreverdig gode som utgjør en stor del av budsjettet.</li>
<li><b>Nøytralt mht. inntekt (kvasilineært):</b> IE = 0, så totaleffekten er lik SE.</li></ul>
<p><b>Huskeregel:</b> Alle Giffen-goder er mindreverdige, men nesten ingen mindreverdige goder er Giffen.</p>`,
'5.':String.raw`<p><b>Krysspriseffekten:</b> \(\frac{\partial x_2}{\partial p_1}=\frac{\partial x_2^s}{\partial p_1}-x_1\frac{\partial x_2}{\partial m}\). Merk at det er \(x_1\) (kvantum av godet som ble dyrere) som ganger inntektseffekten på gode 2.</p>
<p><b>Med to goder</b> er substitusjonseffekten på gode 2 positiv når \(p_1\) stiger: hun bytter fra gode 1 til gode 2. Inntektseffekten er negativ hvis gode 2 er normalt. Totaleffekten avhenger av hvilken som er størst. Med Cobb–Douglas er de nøyaktig like store, så totaleffekten er null.</p>`,
'6.':String.raw`<p><b>To måter å kompensere på.</b> Slutsky gir nok inntekt til å kjøpe den <i>gamle kurven</i>. Hicks gir nok til å nå den <i>gamle nytten</i>. Slutsky-kompensasjon gir litt mer, fordi hun kan gjøre det bedre enn A med nye priser. For små prisendringer er forskjellen ubetydelig, og de deriverte er like.</p>
<p><b>I en figur:</b> Hicks-linjen tangerer den opprinnelige indifferenskurven. Slutsky-linjen går gjennom A og ligger litt lenger ut.</p>`,
'7.':String.raw`<p><b>Hvorfor er IE = 0?</b> Med \(u=v(x_1)+x_2\) bestemmes \(x_1\) av \(v'(x_1)=p_1\), som ikke avhenger av inntekt (indre løsning). Da er \(\partial x_1/\partial m=0\), og hele prisendringen er substitusjonseffekt. B og C er samme punkt for gode 1. Dette er grunnen til at konsumentoverskudd blir et eksakt velferdsmål.</p>`
},
c:{
'1.':[
[String.raw`\(x_1=20\), og \(p_1\) stiger fra 5 til 7. Hva er Slutsky-kompensert inntekt hvis \(m=200\)?`,String.raw`\(m'=200+20\cdot2=240\).`],
[String.raw`Hvorfor ligger B på en høyere indifferenskurve enn A (Slutsky)?`,String.raw`A er fortsatt mulig med den kompenserte inntekten, men prisforholdet er endret, så A er ikke lenger et tangeringspunkt. Hun kan derfor finne et punkt på linjen som er bedre enn A.`],
[String.raw`I hvilken rekkefølge finner du punktene?`,String.raw`A med gamle priser og \(m\). B med nye priser og \(m'\). C med nye priser og \(m\).`]
],
'2.':[
[String.raw`\(u=x_1x_2\), \(m=100\), \(p_2=1\), \(p_1\) fra 1 til 2. Finn SE og IE for gode 1.`,String.raw`A: \(x_1=50\). \(m'=100+50=150\). B: \(x_1=150/4=37{,}5\). C: \(x_1=25\). SE \(=-12{,}5\), IE \(=-12{,}5\). Sum \(-25\). ✓`],
[String.raw`Hvorfor står \(x_1\) foran inntektsleddet i Slutsky-likningen?`,String.raw`Fordi prisøkningen tar fra henne \(x_1\Delta p_1\) i kjøpekraft. Jo mer hun kjøper, desto større er inntektstapet.`],
[String.raw`\(x_1=0{,}4m/p_1\), \(m=100\), \(p_1=2\). Finn totaleffekten, IE og SE som deriverte.`,String.raw`\(x_1=20\). Total: \(-0{,}4\cdot100/4=-10\). IE: \(-20\cdot0{,}4/2=-4\). SE: \(-10-(-4)=-6\). Sjekk: \(-a(1-a)m/p_1^2=-0{,}24\cdot100/4=-6\). ✓`],
[String.raw`Hva er fortegnet på IE for et normalt gode når prisen stiger?`,String.raw`Negativt. Hun blir fattigere, og kjøper mindre av normale goder.`]
],
'3.':[
[String.raw`Kan SE være null? Gi et eksempel.`,String.raw`Ja, med perfekte komplementer. Hun bytter ikke mellom godene, så B = A.`],
[String.raw`Hvorfor er det nok med konvekse indifferenskurver for at SE ≤ 0?`,String.raw`Den kompenserte linjen er brattere og går gjennom A. Med konvekse kurver må tangeringen ligge der linjen er brattere enn kurven gjennom A, altså til venstre for A.`]
],
'4.':[
[String.raw`Prisen på poteter stiger, og fattige familier kjøper mer poteter. Hva må gjelde for IE og SE?`,String.raw`Poteter må være mindreverdige (IE positiv ved prisøkning), og IE må være større i absoluttverdi enn SE. Det er Giffen-tilfellet.`],
[String.raw`Hvorfor må et Giffen-gode typisk utgjøre en stor budsjettandel?`,String.raw`IE er \(-x_1\,\partial x_1/\partial m\). Den er stor bare når \(x_1\) er stort, altså når prisendringen gir et betydelig inntektstap.`]
],
'5.':[
[String.raw`\(u=x_1x_2\): hva er totaleffekten på \(x_2\) når \(p_1\) stiger?`,String.raw`Null. \(x_2=m/(2p_2)\) avhenger ikke av \(p_1\). SE (+) og IE (−) utligner hverandre.`],
[String.raw`Hvilket kvantum ganges med inntektseffekten i krysspriseffekten \(\partial x_2/\partial p_1\)?`,String.raw`\(x_1\), kvantumet av godet som ble dyrere, fordi det er det som bestemmer hvor mye kjøpekraft hun mister.`]
],
'6.':[
[String.raw`Hvilken kompensasjon er størst: Slutsky eller Hicks?`,String.raw`Slutsky (ved prisøkning). Hun får nok til å kjøpe A, og A ligger over den gamle kurvens laveste kostnad ved nye priser.`]
],
'7.':[
[String.raw`\(u=2\sqrt{x_1}+x_2\), \(p_1\) fra 1 til 2. Hva er IE for gode 1?`,String.raw`Null. \(x_1=1/p_1^2\) avhenger ikke av inntekt (indre løsning). Hele endringen fra 1 til 0,25 er SE.`]
]
},
quiz:[
{q:String.raw`\(u=x_1x_2\), \(m=120\), \(p_2=1\), \(p_1\) fra 2 til 3. Hva er substitusjonseffekten på \(x_1\)?`,opts:['−5','−10','−15','0'],a:0,expl:String.raw`A: \(x_1=30\). \(m'=120+30=150\). B: \(150/6=25\). SE \(=25-30=-5\). C: \(120/6=20\), så IE \(=-5\).`},
{q:'Hva holdes fast i Slutsky-substitusjonseffekten?',opts:['Kjøpekraften til den gamle varekurven','Nyttenivået','Nominell inntekt','Prisen på gode 2 og inntekten'],a:0,expl:'Slutsky gir nok inntekt til å kjøpe den opprinnelige kurven til nye priser. Hicks holder nytten fast.'},
{q:'Et gode er mindreverdig. Prisen faller. Hva vet vi sikkert?',opts:['SE gir mer av godet','Totalt kjøpes mer','Totalt kjøpes mindre','IE gir mer av godet'],a:0,expl:'SE er alltid mot mer av det som ble billigere. IE går motsatt vei for mindreverdige goder, så totaleffekten er uviss.'},
{q:'Hvilket utsagn er riktig?',opts:['Alle Giffen-goder er mindreverdige','Alle mindreverdige goder er Giffen-goder','Giffen-goder har positiv SE','Normale goder kan være Giffen-goder'],a:0,expl:'Etterspørselen kan bare stige med prisen når IE går mot SE, og det skjer bare for mindreverdige goder.'},
{q:String.raw`Med kvasilineær nytte \(v(x_1)+x_2\) og indre løsning er totaleffekten av en prisendring på \(x_1\) …`,opts:['lik substitusjonseffekten','lik inntektseffekten','null','positiv'],a:0,expl:String.raw`\(\partial x_1/\partial m=0\), så IE = 0.`},
{q:'Perfekte komplementer: prisen på gode 1 stiger. Hvordan fordeles effekten?',opts:['Bare inntektseffekt','Bare substitusjonseffekt','Halvt om halvt','Ingen effekt'],a:0,expl:'Hun vil alltid ha godene i fast forhold, så SE = 0. Hele effekten er at pakken blir dyrere.'},
{q:String.raw`I Slutsky-likningen \(\frac{\partial x_1}{\partial p_1}=\frac{\partial x_1^s}{\partial p_1}-x_1\frac{\partial x_1}{\partial m}\): hvorfor minus?`,opts:['En prisøkning er som et inntektstap','Fordi SE er negativ','Fordi godet er mindreverdig','Det er en konvensjon uten betydning'],a:0,expl:String.raw`Prisøkningen reduserer kjøpekraften med \(x_1\,dp_1\), altså en negativ inntektsendring.`},
{q:'Hvor ligger B i forhold til A ved en prisøkning på gode 1 (konvekse preferanser)?',opts:['Til venstre for A på den kompenserte linjen','Til høyre for A','I A','På den opprinnelige budsjettlinjen'],a:0,expl:'Den kompenserte linjen er brattere og går gjennom A. Tangeringen må ha mindre gode 1.'}
],
ex:[
{id:'m03y1',level:2,title:'Full Slutsky-dekomponering',src:'Ekstra trening',q:String.raw`<p>\(u=x_1^{1/3}x_2^{2/3}\), \(m=300\), \(p_2=2\). \(p_1\) faller fra 4 til 2.</p><p>a) Finn A, B og C for gode 1.</p><p>b) Finn SE og IE og tolk fortegnene.</p><p>c) Tegn figuren.</p>`,sol:String.raw`<p><b>a)</b> A: \(x_1=100/4=25\), \(x_2=200/2=100\). Kompensert inntekt: \(m'=300+25\cdot(2-4)=250\). B: \(x_1=\frac{250/3}{2}\approx41{,}7\). C: \(x_1=100/2=50\).</p><p><b>b)</b> SE \(\approx+16{,}7\): billigere gode 1 gjør at hun bytter mot det. IE \(\approx+8{,}3\): hun blir rikere og kjøper mer av et normalt gode. Totalt \(+25\).</p><p><b>c)</b> Opprinnelig linje fra (75, 0) til (0, 150). Ny linje fra (150, 0) til (0, 150). Kompensert linje gjennom A med ny helning \(-1\): fra (125, 0) til (0, 125). B er tangeringen på den, C på den nye.</p>`},
{id:'m03y2',level:3,title:'Krysspriseffekt med Slutsky',src:'Ekstra trening',q:String.raw`<p>\(u=\ln x_1+x_2\), \(m=10\), \(p_2=1\). \(p_1\) stiger fra 1 til 2.</p><p>a) Finn etterspørselen for begge goder før og etter.</p><p>b) Dekomponer endringen i \(x_2\) i SE og IE.</p>`,sol:String.raw`<p><b>a)</b> \(1/x_1=p_1\Rightarrow x_1=1/p_1\). Før: \(x_1=1\), \(x_2=10-1=9\). Etter: \(x_1=0{,}5\), \(x_2=10-1=9\).</p><p><b>b)</b> \(m'=10+1\cdot1=11\). B: \(x_1=0{,}5\), \(x_2=11-1=10\). SE på \(x_2\): \(+1\). C: \(x_2=9\), så IE \(=-1\). Totalt 0.</p><p><b>Tolkning:</b> Hele inntektseffekten havner på gode 2 med kvasilineær nytte. Utgiften på gode 1 er konstant (\(p_1x_1=1\)), så hun har like mye igjen til gode 2.</p>`},
{id:'m03y3',level:3,title:'Hicks mot Slutsky',src:'Ekstra trening',q:String.raw`<p>\(u=x_1x_2\), \(m=100\), \(p_2=1\), \(p_1\) fra 1 til 4.</p><p>a) Finn Slutsky-kompensasjonen og B.</p><p>b) Finn Hicks-kompensasjonen (nok til å holde nytten fast) og B'.</p><p>c) Sammenlign og forklar forskjellen.</p>`,sol:String.raw`<p><b>a)</b> A: (50, 50), \(u=2500\). \(m'=100+50\cdot3=250\). B: \(x_1=250/8=31{,}25\).</p><p><b>b)</b> Med \(p_1=4\) er \(V=\frac{m^2}{4\cdot4\cdot1}=m^2/16\). Sett \(=2500\): \(m^H=200\). B': \(x_1=200/8=25\).</p><p><b>c)</b> Slutsky gir 50 kr mer enn Hicks. Med Slutsky kan hun kjøpe A, men gjør det bedre ved å flytte seg, så hun havner over den gamle kurven. Hicks holder henne på kurven. Ved store prisendringer blir forskjellen merkbar. Ved små er den neglisjerbar.</p>`},
{id:'m03y4',level:2,title:'Les av en figur',src:'Ekstra trening',q:String.raw`<p>I en figur er A = (10, 20), B = (6, 24) og C = (8, 16) etter at prisen på gode 1 stiger.</p><p>a) Finn SE og IE for begge goder.</p><p>b) Er gode 1 normalt eller mindreverdig? Gode 2?</p>`,sol:String.raw`<p><b>a)</b> Gode 1: SE \(=6-10=-4\), IE \(=8-6=+2\). Gode 2: SE \(=+4\), IE \(=16-24=-8\).</p><p><b>b)</b> Fra B til C blir hun fattigere. Gode 1 øker (\(+2\)), så det er mindreverdig. Gode 2 faller, så det er normalt. Totaleffekten på gode 1 er \(-2\), så det er ikke et Giffen-gode.</p>`},
{id:'m03y5',level:4,title:'Elastisitetsformen av Slutsky',src:'Ekstra trening',q:String.raw`<p>Vis at Slutsky-likningen kan skrives \(\varepsilon_{11}=\varepsilon^s_{11}-s_1\eta_1\), der \(\varepsilon\) er priselastisiteter, \(s_1=p_1x_1/m\) er budsjettandelen og \(\eta_1\) er inntektselastisiteten. Tolk.</p>`,sol:String.raw`<p>Gang Slutsky-likningen med \(p_1/x_1\): \(\frac{p_1}{x_1}\frac{\partial x_1}{\partial p_1}=\frac{p_1}{x_1}\frac{\partial x_1^s}{\partial p_1}-p_1\frac{\partial x_1}{\partial m}\). Det siste leddet: \(p_1\frac{\partial x_1}{\partial m}=\frac{p_1x_1}{m}\cdot\frac{m}{x_1}\frac{\partial x_1}{\partial m}=s_1\eta_1\).</p><p><b>Tolkning:</b> Inntektseffekten er viktig bare når godet tar en stor del av budsjettet (\(s_1\) stort) <i>og</i> etterspørselen reagerer mye på inntekt. For små budsjettposter som salt er totaleffekten nesten bare substitusjonseffekt.</p>`}
]
});
