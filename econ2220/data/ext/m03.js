/* Utvidelse modul 3: Slutsky */
{const SR=String.raw,M=MIKRO.modules.find(m=>m.id==='m03');
M.theory+=SR`
<h2>Fordypning A: Grafisk dekomponering, steg for steg</h2>
<p>Eksamensoppgaver ber ofte om å «illustrere substitusjons- og inntektseffekten i en figur». Slik gjør du det for en økning i \(p_1\):</p>
<ol>
<li>Tegn den opprinnelige budsjettlinjen og indifferenskurven som tangerer i <b>A</b>.</li>
<li>Tegn den nye budsjettlinjen: den vrir innover rundt skjæringen med \(x_2\)-aksen (\(m/p_2\)) og blir brattere.</li>
<li>Tegn den <b>kompenserte</b> budsjettlinjen: parallell med den nye (samme helning \(-p_1'/p_2\)), men gjennom A. Konsumenten har akkurat råd til den gamle kurven.</li>
<li>Finn tangeringspunktet <b>B</b> på den kompenserte linjen. Fordi linjen er brattere og går gjennom A, ligger B til venstre for A (mindre \(x_1\)).</li>
<li>Finn tangeringspunktet <b>C</b> på den nye budsjettlinjen.</li>
<li>Merk på \(x_1\)-aksen: <b>A→B</b> = substitusjonseffekten, <b>B→C</b> = inntektseffekten, <b>A→C</b> = totaleffekten.</li>
</ol>
<p>Husk å markere aksene, linjene og punktene. Umarkerte figurer gir lite uttelling (eksamenstips F16).</p>
<h3>Hvorfor ligger B til venstre for A?</h3>
<p>Den kompenserte linjen går gjennom A og er brattere enn den opprinnelige. Til høyre for A ligger den kompenserte linjen <i>under</i> den opprinnelige. Alle de punktene var altså tilgjengelige før, og konsumenten valgte A framfor dem. Med konsistente valg velger hun dem ikke nå heller. Derfor er substitusjonseffekten aldri positiv. Dette argumentet bygger på <b>avslørte preferanser</b> og krever ingen nyttefunksjon.</p>

<h2>Fordypning B: Slutsky-likningen utledet med derivasjon</h2>
<p>La \(x_1(p_1,m)\) være ordinær etterspørsel. Definer den Slutsky-kompenserte etterspørselen ved at inntekten justeres slik at den gamle kurven \(\bar x=(\bar x_1,\bar x_2)\) akkurat har råd:</p>
\[x_1^s(p_1)=x_1\big(p_1,\;m(p_1)\big),\qquad m(p_1)=p_1\bar x_1+p_2\bar x_2 .\]
<p>Deriver med hensyn på \(p_1\) med kjerneregelen. Fordi \(dm/dp_1=\bar x_1\):</p>
\[\frac{\partial x_1^s}{\partial p_1}=\frac{\partial x_1}{\partial p_1}+\frac{\partial x_1}{\partial m}\bar x_1 .\]
<p>Ordne om, og evaluer i det opprinnelige punktet der \(\bar x_1=x_1\):</p>
\[\boxed{\frac{\partial x_1}{\partial p_1}=\underbrace{\frac{\partial x_1^s}{\partial p_1}}_{\text{SE}\le0}\;\underbrace{-\,x_1\frac{\partial x_1}{\partial m}}_{\text{IE}}}\]
<p>Inntektsleddet har to deler: \(x_1\) (hvor mye kjøpekraften faller, som er større jo mer du kjøper av godet) og \(\partial x_1/\partial m\) (hvordan du reagerer på inntektsfallet).</p>
<h3>Diskrete endringer (tallversjonen)</h3>
<p>Med \(\Delta p_1\) og kompensasjon \(\Delta m=x_1\Delta p_1\):</p>
<ul><li>SE: \(x_1(p_1',m+\Delta m)-x_1(p_1,m)\)</li><li>IE: \(x_1(p_1',m)-x_1(p_1',m+\Delta m)\)</li><li>Totalt: \(x_1(p_1',m)-x_1(p_1,m)\)</li></ul>

<h2>Fordypning C: Krysspriseffekter og alle fire tilfeller</h2>
<p>Kursets notat <i>Slutsky-dekomponering i figurer</i> går gjennom alle fire tilfellene. Med normale goder:</p>
<table class="t"><tr><th>Endring</th><th>Linjen vrir rundt</th><th>Effekt på \(x_1\)</th><th>Effekt på \(x_2\)</th></tr>
<tr><td>\(p_1\uparrow\)</td><td>\(m/p_2\)</td><td>SE −, IE −: <b>entydig ned</b></td><td>SE +, IE −: tvetydig</td></tr>
<tr><td>\(p_1\downarrow\)</td><td>\(m/p_2\)</td><td>SE +, IE +: <b>entydig opp</b></td><td>SE −, IE +: tvetydig</td></tr>
<tr><td>\(p_2\uparrow\)</td><td>\(m/p_1\)</td><td>SE +, IE −: tvetydig</td><td>SE −, IE −: <b>entydig ned</b></td></tr>
<tr><td>\(p_2\downarrow\)</td><td>\(m/p_1\)</td><td>SE −, IE +: tvetydig</td><td>SE +, IE +: <b>entydig opp</b></td></tr></table>
<p>Med Cobb–Douglas er de tvetydige effektene nøyaktig null: \(x_1=am/p_1\) avhenger ikke av \(p_2\). Det betyr at SE og IE på det andre godet er like store med motsatt fortegn. Eksamen V24 og seminar 2 spør om akkurat dette.</p>
<h3>Netto og brutto substitutter</h3>
<p>To goder er <b>brutto substitutter</b> hvis \(\partial x_1/\partial p_2>0\) (totaleffekt). De er <b>netto substitutter</b> hvis den kompenserte krysspriseffekten \(\partial x_1^s/\partial p_2>0\). Med to goder er de alltid netto substitutter (eller uavhengige), fordi det bare finnes ett annet gode å bytte til. Cobb–Douglas-goder er netto substitutter, men brutto uavhengige.</p>

<h2>Fordypning D: Spesialtilfeller som går igjen på eksamen</h2>
<ul>
<li><b>Perfekte komplementer:</b> SE = 0. Den kompenserte linjen går gjennom hjørnet, og hjørnet er fortsatt optimalt. Hele endringen er inntektseffekt.</li>
<li><b>Perfekte substitutter:</b> IE = 0 hvis konsumenten bytter godet helt; da er hele endringen substitusjonseffekt (fra alt på gode 1 til alt på gode 2).</li>
<li><b>Kvasilineær nytte:</b> \(\partial x_1/\partial m=0\), så IE = 0 og totaleffekt = substitusjonseffekt. Ordinær og kompensert etterspørsel er like.</li>
<li><b>Giffen:</b> krever inferiørt gode og stor budsjettandel. Jensen og Miller (2008) fant at svært fattige husholdninger i Hunan kjøpte <i>mer</i> ris når risen ble dyrere.</li>
</ul>

<h2>Fordypning E: Slutsky og politikk</h2>
<h3>Skatt med tilbakebetaling (Varian 8.6)</h3>
<p>Staten legger en stykkskatt \(t\) på bensin og betaler hele provenyet tilbake som engangsbeløp. Konsumenten ender med samme budsjettlinje som den kompenserte linjen gjennom det nye optimum. Netto effekt: hun kjøper mindre bensin (substitusjonseffekten) og er verre stilt, selv om hun får pengene tilbake. Det er ren substitusjonseffekt, og det er derfor en skatt med tilbakebetaling likevel endrer atferden.</p>
<h3>Prisstøtte mot inntektsstøtte (seminar 2, eksamen V24)</h3>
<p>Prisen på gode 2 stiger fra 2 til 3. Staten kan (i) subsidiere gode 2 med 1 kr per enhet, eller (ii) gi en inntektsoverføring som akkurat gjør at konsumenten har råd til den gamle kurven. Overføringen gir den kompenserte budsjettlinjen. Den går gjennom den gamle kurven, men konsumenten kan bytte mot det relativt billigere godet. Derfor gir inntektsoverføringen minst like høy nytte, og strengt høyere hvis det er noen substitusjonsmulighet.</p>
<h3>Hicks mot Slutsky</h3>
<p>Hicks-kompensasjon holder <i>nytten</i> fast: den kompenserte linjen tangerer den gamle indifferenskurven. Slutsky-kompensasjon holder <i>kjøpekraften</i> fast: linjen går gjennom den gamle kurven. Slutsky-kompensasjonen er litt større (konsumenten blir litt bedre stilt enn før). For små prisendringer er forskjellen ubetydelig og gir samme Slutsky-likning.</p>

<h2>Vanlige feil i modul 3</h2>
<ul>
<li>Å vri den kompenserte linjen rundt feil punkt. Den skal gå gjennom det <i>gamle optimum</i>, med <i>ny</i> helning.</li>
<li>Å bruke opprinnelig inntekt når du regner ut B. B bruker kompensert inntekt.</li>
<li>Å bytte fortegn på inntektsleddet: det er <i>minus</i> \(x_1\,\partial x_1/\partial m\).</li>
<li>Å påstå at SE kan være positiv for et Giffen-gode. SE er alltid negativ; det er IE som er positiv og stor.</li>
<li>Å glemme at krysseffekten på det andre godet er tvetydig.</li>
</ul>`;

M.examples+=SR`
<h2>Eksempel 4: Fullstendig dekomponering med tall og figur</h2>
<p>\(u=x_1^{0.4}x_2^{0.6}\), \(m=200\), \(p_2=1\), \(p_1\) fra 2 til 4.</p>
<ol><li><b>A</b> (gamle priser): \(x_1=0.4\cdot200/2=40\), \(x_2=120\).</li>
<li>Kompensasjon: \(\Delta m=x_1\Delta p_1=40\cdot2=80\), \(m'=280\).</li>
<li><b>B</b>: \(x_1=0.4\cdot280/4=28\), \(x_2=0.6\cdot280=168\).</li>
<li><b>C</b>: \(x_1=0.4\cdot200/4=20\), \(x_2=120\).</li></ol>
<p>Gode 1: SE \(=28-40=-12\), IE \(=20-28=-8\), total \(-20\).<br>Gode 2: SE \(=168-120=+48\), IE \(=120-168=-48\), total 0.</p>
<p>Kontroll: A ligger på den kompenserte linjen: \(4\cdot40+120=280\). ✓</p>

<h2>Eksempel 5: Komplementer</h2>
<p>\(u=\min\{x_1,x_2\}\), \(m=120\), \(p_2=1\), \(p_1\) fra 1 til 2. A: \(x_1=x_2=60\). Kompensert inntekt: \(120+60=180\). B: \(180/3=60\). Altså SE = 0. C: \(120/3=40\). IE \(=-20\).</p>

<h2>Eksempel 6: Inferiørt gode (Varian-stil)</h2>
<p>Anta at etterspørselen etter poteter er \(x=10+\frac{100}{p}-\frac{m}{100}\) i et område rundt \(m=500\), \(p=5\). Da er \(x=10+20-5=25\). Inntektseffekten av \(p\uparrow\) er \(-x\cdot\partial x/\partial m=-25\cdot(-0.01)=+0.25\) per krone prisøkning. Totaleffekten \(\partial x/\partial p=-100/p^2=-4\). Substitusjonseffekten er da \(-4-0.25=-4.25\). Godet er inferiørt, men ikke Giffen.</p>`;

M.quiz.push(
{q:'Den Slutsky-kompenserte budsjettlinjen ved en prisøkning på gode 1 …',opts:['går gjennom det gamle optimum og har den nye helningen','tangerer den gamle indifferenskurven','er parallell med den gamle linjen','går gjennom det nye optimum'],a:0,expl:'Slutsky-kompensasjon gir akkurat nok inntekt til å kjøpe den gamle kurven ved nye priser. Linjen som tangerer den gamle indifferenskurven er Hicks-kompensasjon.'},
{q:SR`\(x_1=0.5m/p_1\), \(m=100\), \(p_1\) fra 1 til 2. Hva er substitusjonseffekten?`,opts:['−12,5','−25','−50','0'],a:0,expl:SR`A: 50. Kompensasjon \(50\cdot1=50\), \(m'=150\). B: \(0.5\cdot150/2=37.5\). SE \(=-12.5\). C: 25, så IE \(=-12.5\).`},
{q:'Hvorfor er substitusjonseffekten aldri positiv?',opts:['De nye kurvene med mer av gode 1 var tilgjengelige før, og ble valgt bort','Fordi grensenytten er avtakende','Fordi godet er normalt','Fordi inntekten faller'],a:0,expl:'Argumentet bruker bare avslørte preferanser: den kompenserte linjen ligger under den gamle til høyre for A.'},
{q:'Et gode har stor budsjettandel og er sterkt inferiørt. Hva kan skje når prisen øker?',opts:['Etterspørselen kan øke (Giffen)','Substitusjonseffekten blir positiv','Inntektseffekten blir null','Etterspørselen faller alltid'],a:0,expl:SR`Inntektsleddet \(-x_1\partial x_1/\partial m\) er positivt og stort når \(x_1\) er stor og \(\partial x_1/\partial m\lt 0\).`},
{q:'Med kvasilineær nytte v(x₁) + x₂ (indre løsning) er …',opts:['inntektseffekten null','substitusjonseffekten null','totaleffekten null','godet Giffen'],a:0,expl:SR`\(x_1=(v')^{-1}(p_1/p_2)\) avhenger ikke av \(m\).`},
{q:SR`Prisen på gode 2 øker. Med normale goder, hva vet vi sikkert?`,opts:['x₂ faller','x₁ faller','x₁ øker','Begge faller'],a:0,expl:'For godet med prisøkningen trekker begge effektene ned. For det andre godet er effekten tvetydig.'},
{q:'Staten legger skatt på bensin og betaler hele provenyet tilbake som engangsbeløp. Hva skjer?',opts:['Bensinforbruket faller, og konsumenten er verre stilt','Ingenting, fordi pengene kommer tilbake','Bensinforbruket øker','Konsumenten er bedre stilt'],a:0,expl:'Tilbakebetalingen fjerner (omtrent) inntektseffekten, men substitusjonseffekten består. Hun kan kjøpe den gamle kurven bare hvis hun ikke endrer seg, men vil ikke.'},
{q:'Hva er forskjellen på Hicks- og Slutsky-kompensasjon?',opts:['Hicks holder nytten fast, Slutsky holder kjøpekraften til den gamle kurven fast','Hicks brukes for inferiøre goder','Slutsky holder nytten fast','Det er ingen forskjell'],a:0,expl:'For små endringer gir de samme svar. For store endringer er Slutsky-kompensasjonen litt større.'}
);

M.exercises.push(
{id:'m03x1',level:2,title:'Dekomponering for begge goder',src:'Ny oppgave i eksamensstil (som V26 1d)',
q:SR`<p>\(u=x_1^{0.5}x_2^{0.5}\), \(m=240\), \(p_1=4\), \(p_2=2\). Prisen på gode 2 øker til 3.</p><ol type="a"><li>Finn optimum før og etter.</li><li>Dekomponer endringen i \(x_2\) i SE og IE.</li><li>Dekomponer endringen i \(x_1\). Forklar resultatet.</li><li>Illustrer i en figur.</li></ol>`,
sol:SR`<p><b>a)</b> Før: \(x_1=30\), \(x_2=60\). Etter: \(x_1=30\), \(x_2=40\).</p><p><b>b)</b> Kompensasjon: \(\Delta m=x_2\Delta p_2=60\). \(m'=300\). B: \(x_1=0.5\cdot300/4=37.5\), \(x_2=0.5\cdot300/3=50\). SE på \(x_2\): \(50-60=-10\). IE: \(40-50=-10\). Totalt \(-20\).</p><p><b>c)</b> SE på \(x_1\): \(37.5-30=+7.5\) (gode 1 er relativt billigere). IE: \(30-37.5=-7.5\) (fattigere). Totalt 0. Med Cobb–Douglas bruker konsumenten alltid halvparten av inntekten på gode 1, uavhengig av \(p_2\).</p><p><b>d)</b> \(x_1\) horisontalt, \(x_2\) vertikalt. Opprinnelig linje fra \((60,0)\) til \((0,120)\), A = (30,60). Ny linje vrir rundt \((60,0)\) og går til \((0,80)\), C = (30,40). Kompensert linje parallell med den nye gjennom A, fra \((75,0)\) til \((0,100)\), B = (37,5, 50). Merk A→B og B→C på begge aksene.</p>`},
{id:'m03x2',level:3,title:'Slutsky-likningen med derivasjon',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(x_1(p_1,m)=\frac{m}{p_1+p_2}\) (perfekte komplementer \(\min\{x_1,x_2\}\)).</p><ol type="a"><li>Regn ut \(\partial x_1/\partial p_1\) og \(\partial x_1/\partial m\).</li><li>Bruk Slutsky-likningen til å finne substitusjonseffekten.</li><li>Forklar resultatet.</li></ol>`,
sol:SR`<p><b>a)</b> \(\frac{\partial x_1}{\partial p_1}=-\frac{m}{(p_1+p_2)^2}\). \(\frac{\partial x_1}{\partial m}=\frac1{p_1+p_2}\).</p><p><b>b)</b> \(\frac{\partial x_1^s}{\partial p_1}=\frac{\partial x_1}{\partial p_1}+x_1\frac{\partial x_1}{\partial m}=-\frac{m}{(p_1+p_2)^2}+\frac{m}{p_1+p_2}\cdot\frac1{p_1+p_2}=0\).</p><p><b>c)</b> Med L-formede indifferenskurver er det ingen substitusjonsmulighet: hjørnet er optimalt uansett helning på budsjettlinjen. Hele prisvirkningen er inntektseffekt.</p>`},
{id:'m03x3',level:2,title:'Subsidie eller inntektsoverføring (seminar 2 / V24)',src:'Basert på seminar 2 (V26) og eksamen V24',
q:SR`<p>\(u=0.4\ln x_1+0.6\ln x_2\), \(m=10\), \(p_1=1\). Prisen på gode 2 stiger fra 2 til 3.</p><ol type="a"><li>Hvor mye av gode 2 kjøpte konsumenten før prisøkningen?</li><li>Staten vurderer (i) subsidie på 1 kr per enhet av gode 2, eller (ii) en inntektsoverføring som akkurat lar henne kjøpe den gamle kurven. Hvilken ordning gir høyest nytte?</li><li>Hva koster de to ordningene?</li></ol>`,
sol:SR`<p><b>a)</b> \(x_2=0.6\cdot10/2=3\), \(x_1=4\).</p><p><b>b)</b> (i) Subsidie: prisen tilbake til 2, så hun velger \((4,3)\) igjen, \(u=0.4\ln4+0.6\ln3=1.214\). (ii) Overføring \(3\cdot1=3\), \(m=13\), \(p_2=3\): \(x_1=5.2\), \(x_2=2.6\), \(u=0.4\ln5.2+0.6\ln2.6=0.660+0.573=1.233\). Inntektsoverføringen gir høyere nytte.</p><p><b>c)</b> (i) \(1\cdot3=3\). (ii) 3. Like dyre. Med overføringen kan hun kjøpe \((4,3)\), men velger heller å bytte mot gode 1 som er relativt billigere. Det er substitusjonseffekten som gjør henne bedre stilt.</p>`},
{id:'m03x4',level:3,title:'Hicks-dekomponering',src:'Ekstra fordypning',
q:SR`<p>\(u=x_1x_2\), \(m=100\), \(p_2=1\), \(p_1\) fra 1 til 4.</p><ol type="a"><li>Finn A og C.</li><li>Finn Hicks-punktet (samme nytte som A ved nye priser) og dekomponer.</li><li>Sammenlign med Slutsky-dekomponeringen.</li></ol>`,
sol:SR`<p><b>a)</b> A: \(x_1=50\), \(x_2=50\), \(u=2500\). C: \(x_1=12.5\), \(x_2=50\).</p><p><b>b)</b> Hicks: minimer utgift gitt \(x_1x_2=2500\) med priser (4,1): \(x_2=4x_1\), \(4x_1^2=2500\Rightarrow x_1=25\), \(x_2=100\). Utgift 200. SE \(=25-50=-25\), IE \(=12.5-25=-12.5\).</p><p><b>c)</b> Slutsky: kompensasjon \(50\cdot3=150\), \(m'=250\). B: \(x_1=250/8=31.25\). SE \(=-18.75\), IE \(=-18.75\). Store prisendringer gir merkbar forskjell. Slutsky gir 250 i inntekt mot Hicks' 200: Slutsky overkompenserer, så B ligger på en høyere indifferenskurve enn A.</p>`},
{id:'m03x5',level:2,title:'Kvasilineær nytte og Slutsky',src:'Basert på seminar 2 (V26)',
q:SR`<p>\(u=20\ln x_1+x_2\), \(p_2=1\), \(m=200\). \(p_1\) stiger fra 2 til 5.</p><ol type="a"><li>Finn \(x_1\) før og etter.</li><li>Dekomponer med Slutsky-kompensasjon.</li><li>Hva skjer med \(x_2\)?</li></ol>`,
sol:SR`<p><b>a)</b> \(x_1=20/p_1\): fra 10 til 4.</p><p><b>b)</b> Kompensert inntekt \(200+10\cdot3=230\). B: \(x_1=20/5=4\). SE \(=-6\), IE \(=0\). Hele endringen er substitusjonseffekt.</p><p><b>c)</b> Før: \(x_2=200-20=180\). Etter: \(200-20=180\). Utgiften på gode 1 er \(p_1x_1=20\) uansett pris, så \(x_2\) endres ikke. Det er et særtrekk ved \(\ln\): etterspørselen har elastisitet \(-1\).</p>`},
{id:'m03x6',level:3,title:'Giffen-gode i praksis',src:'Basert på seminar 7 (V26): «Hva sier dataene om teorien»',
q:SR`<p>Jensen og Miller (2008) fant at svært fattige husholdninger i Kina kjøpte mer ris da risprisen økte.</p><ol type="a"><li>Bruk Slutsky-likningen til å forklare hvilke betingelser som må være oppfylt.</li><li>Tegn en figur med en Giffen-effekt.</li><li>Hvorfor fant de ikke Giffen-atferd blant de aller fattigste eller blant middelklassen?</li></ol>`,
sol:SR`<p><b>a)</b> \(\partial x/\partial p=SE-x\,\partial x/\partial m\). For \(\partial x/\partial p>0\) må \(\partial x/\partial m\lt 0\) (ris er inferiørt) og \(x\) må være stor (ris er en stor del av budsjettet), slik at inntektsleddet overstiger den negative substitusjonseffekten.</p><p><b>b)</b> Ris \(x_1\), kjøtt \(x_2\). Prisøkning vrir linjen innover. B ligger til venstre for A (SE). C ligger til <i>høyre</i> for A: inntektsfallet gjør at husholdningen kutter kjøtt og erstatter kalorier med billig ris.</p><p><b>c)</b> De aller fattigste spiste nesten bare ris og hadde ingen dyrere mat å kutte, så de kunne ikke substituere bort fra kjøtt. Middelklassen hadde råd til nok kalorier uansett, og for dem var ris ikke inferiørt. Giffen-atferd krever akkurat den kombinasjonen der kaloribehovet binder og det finnes et dyrere alternativ å kutte.</p>`},
{id:'m03x7',level:1,title:'Fortegn i en tabell',src:'Basert på notatet om Slutsky i figurer',
q:SR`<p>Fyll inn fortegnet (+, − eller ?) for SE, IE og total effekt på \(x_1\) og \(x_2\) når \(p_1\) <b>faller</b>. Anta at begge goder er normale. Forklar hvert fortegn med én setning.</p>`,
sol:SR`<p><b>\(x_1\):</b> SE + (gode 1 er relativt billigere). IE + (realinntekten øker, normalt gode). Total +.</p><p><b>\(x_2\):</b> SE − (gode 2 er relativt dyrere). IE + (rikere). Total ?.</p><p>Budsjettlinjen vrir utover rundt \(m/p_2\). Den kompenserte linjen er flatere og går gjennom A, så B ligger til høyre for A.</p>`},
{id:'m03x8',level:4,title:'Kompenserende variasjon som mål på velferdstap',src:'Ekstra fordypning',
q:SR`<p>\(u=x_1^{0.25}x_2^{0.75}\), \(m=1000\), \(p_2=1\). Prisen på gode 1 dobles fra 2 til 4.</p><ol type="a"><li>Finn kompenserende variasjon (KV): hvor mye ekstra inntekt trengs for å nå gammel nytte.</li><li>Sammenlign med Slutsky-kompensasjonen og med endringen i konsumentoverskudd under etterspørselskurven.</li><li>Rangér de tre målene og forklar.</li></ol>`,
sol:SR`<p><b>a)</b> \(V=K\,m\,p_1^{-0.25}\). Samme nytte: \(m'\cdot4^{-0.25}=1000\cdot2^{-0.25}\Rightarrow m'=1000\cdot2^{0.25}=1189.2\). KV \(=189.2\).</p><p><b>b)</b> Slutsky: \(x_1\Delta p_1=125\cdot2=250\). Konsumentoverskudd: \(\int_2^4\frac{250}{p}dp=250\ln2=173.3\).</p><p><b>c)</b> \(173.3\lt 189.2\lt 250\). Slutsky overkompenserer fordi den ignorerer substitusjon. KV er det eksakte målet. Konsumentoverskudd under den ordinære etterspørselskurven ligger mellom KV og ekvivalent variasjon. Med kvasilineær nytte ville alle tre vært nær hverandre (ingen inntektseffekt).</p>`}
);}
