/* Utvidelse modul 1: Budsjett og preferanser */
{const SR=String.raw,M=MIKRO.modules.find(m=>m.id==='m01');
M.theory+=SR`
<h2>Fordypning A: Budsjettmengden i detalj</h2>
<p>Konsumenten velger en <b>varekurv</b> \((x_1,x_2)\). Med priser \(p_1,p_2\) og inntekt \(m\) er <b>budsjettmengden</b></p>
\[B(p_1,p_2,m)=\{(x_1,x_2)\;:\;p_1x_1+p_2x_2\le m,\;x_1\ge0,\;x_2\ge0\}.\]
<p>Randen \(p_1x_1+p_2x_2=m\) er <b>budsjettlinjen</b>. Løst for \(x_2\):</p>
\[x_2=\frac{m}{p_2}-\frac{p_1}{p_2}x_1 .\]
<p>Tre tall beskriver linjen fullt ut:</p>
<ul><li><b>Skjæring med \(x_2\)-aksen</b>: \(m/p_2\) (alt brukes på gode 2).</li><li><b>Skjæring med \(x_1\)-aksen</b>: \(m/p_1\).</li><li><b>Helning</b>: \(-p_1/p_2\). Dette er <i>alternativkostnaden</i> av gode 1 målt i gode 2: for å få én enhet mer av gode 1 må du gi opp \(p_1/p_2\) enheter av gode 2. Kurset kaller \(p_1/p_2\) <b>realprisen</b> på gode 1 målt i enheter av gode 2.</li></ul>
<h3>Hvorfor to goder er nok</h3>
<p>Gode 2 kan tolkes som «alle andre goder», målt i kroner. Da er \(p_2=1\), og \(x_2\) er pengene som er igjen etter kjøpet av gode 1. Et slikt gode kalles <b>numeraire</b> («tellegode»). Det er akkurat dette GL-notatet gjør med godet \(c\) senere i kurset.</p>
<h3>Hvordan budsjettlinjen flytter seg</h3>
<table class="t"><tr><th>Endring</th><th>Hva skjer med linjen</th><th>Hvorfor</th></tr>
<tr><td>\(m\) øker</td><td>Parallellforskyvning utover</td><td>Begge skjæringspunktene øker, helningen \(-p_1/p_2\) er uendret</td></tr>
<tr><td>\(p_1\) øker</td><td>Vrir innover rundt \(m/p_2\)</td><td>\(m/p_1\) faller, \(m/p_2\) uendret, linjen blir brattere</td></tr>
<tr><td>\(p_2\) øker</td><td>Vrir innover rundt \(m/p_1\)</td><td>Linjen blir flatere</td></tr>
<tr><td>Alle priser og \(m\) ganges med \(t\)</td><td>Ingen endring</td><td>\(tp_1x_1+tp_2x_2=tm\) er samme likning: bare <i>relative</i> priser og realinntekt betyr noe</td></tr>
<tr><td>Alle priser ganges med \(t\), \(m\) uendret</td><td>Som at \(m\) deles på \(t\)</td><td>Inflasjon uten lønnsvekst er et inntektsfall</td></tr></table>
<p>Den fjerde linjen er grunnen til at etterspørselsfunksjoner er <b>homogene av grad 0</b> i \((p_1,p_2,m)\): \(x_i(tp_1,tp_2,tm)=x_i(p_1,p_2,m)\). Dette er en vanlig «vis at»-oppgave.</p>
<h3>Skatter, subsidier og rasjonering</h3>
<ul>
<li><b>Stykkskatt</b> \(t\) på gode 1: prisen blir \(p_1+t\). Linjen vrir som ved en prisøkning.</li>
<li><b>Verdiskatt</b> (prosentvis, som mva) \(\tau\): prisen blir \((1+\tau)p_1\).</li>
<li><b>Engangsskatt</b> (lumpsum) \(T\): \(m\to m-T\). Parallellforskyvning innover. Relative priser endres ikke.</li>
<li><b>Subsidie</b> \(s\) per enhet: \(p_1\to p_1-s\). Linjen vrir utover.</li>
<li><b>Rasjonering</b>: \(x_1\le\bar x\). Budsjettmengden kuttes vertikalt i \(\bar x\).</li>
<li><b>Skatt bare på forbruk over \(\bar x\)</b>: linjen har helning \(-p_1/p_2\) opp til \(\bar x\), og deretter \(-(p_1+t)/p_2\). Det gir en knekk.</li>
<li><b>Kvantumsrabatt</b> (lavere pris over \(\bar x\)): knekk den andre veien. Budsjettmengden blir ikke-konveks.</li>
</ul>
<p>Kontantstøtte og prisstøtte med samme kostnad for staten gir forskjellige budsjettlinjer. Kontantstøtten gir en linje som går gjennom punktet konsumenten velger med prisstøtten, men med de gamle relative prisene. Derfor kan konsumenten alltid kjøpe det samme som med prisstøtten, og hun kan som regel gjøre det bedre. Dette er kjernen i obligen i V26 (strømstøtte) og i seminar 2 (subsidie mot inntektsoverføring).</p>

<h2>Fordypning B: Preferanser</h2>
<p>Preferanser er en rangering av varekurver. Vi skriver \(X\succeq Y\) for «\(X\) er minst like god som \(Y\)», \(X\succ Y\) for strengt bedre og \(X\sim Y\) for indifferens.</p>
<h3>Aksiomene</h3>
<ol><li><b>Fullstendighet</b>: for alle \(X,Y\) gjelder \(X\succeq Y\) eller \(Y\succeq X\) (eller begge). Konsumenten kan alltid sammenligne.</li>
<li><b>Refleksivitet</b>: \(X\succeq X\).</li>
<li><b>Transitivitet</b>: \(X\succeq Y\) og \(Y\succeq Z\) gir \(X\succeq Z\). Uten transitivitet finnes det kanskje ikke noe «beste» valg. Seminar 1 har et eksempel med is, toppris og kakao over ulike årstider. Bruddet kan forklares med at varene egentlig er ulike (is om sommeren er ikke samme gode som is om vinteren).</li></ol>
<h3>«Veloppdragne» preferanser</h3>
<p>I tillegg antar vi vanligvis:</p>
<ul><li><b>Monotonisitet</b> («mer er bedre»): hvis \(X\) har minst like mye av alt og mer av noe, er \(X\succ Y\). Konsekvens: indifferenskurvene heller nedover, og konsumenten bruker hele inntekten.</li>
<li><b>Konveksitet</b>: gjennomsnitt er minst like gode som ytterpunkter. Hvis \(X\sim Y\), er \(tX+(1-t)Y\succeq X\) for \(t\in[0,1]\). Grafisk: indifferenskurvene bøyer innover mot origo. Konsekvens: MSB er avtakende langs kurven.</li></ul>
<h3>Indifferenskurver kan ikke krysse hverandre</h3>
<p>Anta at to ulike indifferenskurver krysser i \(Z\), og la \(X\) ligge på den ene og \(Y\) på den andre, med \(X\) strengt over \(Y\) (mer av begge goder). Da er \(X\sim Z\) og \(Z\sim Y\), og transitivitet gir \(X\sim Y\). Men monotonisitet sier \(X\succ Y\). Motsigelse. Dette er et standard «vis at».</p>
<h3>Katalog over preferanser</h3>
<table class="t"><tr><th>Type</th><th>Nyttefunksjon</th><th>Indifferenskurver</th><th>MSB</th></tr>
<tr><td>Perfekte substitutter</td><td>\(ax_1+bx_2\)</td><td>Rette linjer</td><td>\(a/b\), konstant</td></tr>
<tr><td>Perfekte komplementer</td><td>\(\min\{ax_1,bx_2\}\)</td><td>L-formede, hjørner der \(ax_1=bx_2\)</td><td>Ikke definert i hjørnet</td></tr>
<tr><td>Cobb–Douglas</td><td>\(x_1^ax_2^b\)</td><td>Glatte, konvekse</td><td>\(\frac{a}{b}\frac{x_2}{x_1}\)</td></tr>
<tr><td>Kvasilineær</td><td>\(v(x_1)+x_2\)</td><td>Vertikale parallellforskyvninger</td><td>\(v'(x_1)\), uavhengig av \(x_2\)</td></tr>
<tr><td>Onde (gode 2 er et onde)</td><td>\(x_1-x_2\)</td><td>Stigende</td><td>Negativ</td></tr>
<tr><td>Nøytralt gode 2</td><td>\(x_1\)</td><td>Vertikale linjer</td><td>Uendelig</td></tr>
<tr><td>Metning</td><td>\(-(x_1-\bar x_1)^2-(x_2-\bar x_2)^2\)</td><td>Sirkler rundt metningspunktet</td><td>Skifter fortegn</td></tr>
<tr><td>Konkave («enten–eller»)</td><td>\(x_1^2+x_2^2\)</td><td>Bøyer utover</td><td>Økende</td></tr></table>
<p>Seminar 1 V26, oppgave 2 bruker denne katalogen på dagligvarer: sukker og søtningstabletter (substitutter), pølser og ketchup (komplementer), te for en som ikke drikker te (nøytralt gode), og fiskekaker <i>eller</i> tomatsuppe (konkave preferanser: du vil ha det ene eller det andre, ikke en blanding).</p>

<h2>Fordypning C: Nyttefunksjoner og marginal substitusjonsbrøk</h2>
<p>En <b>nyttefunksjon</b> \(u(x_1,x_2)\) representerer preferansene hvis \(u(X)\ge u(Y)\iff X\succeq Y\). Nytten er <b>ordinal</b>: bare rangeringen betyr noe, ikke tallene. Derfor representerer enhver strengt økende transformasjon \(f(u)\) de samme preferansene: \(\ln u\), \(u^2\) (for \(u>0\)), \(3u+7\).</p>
<h3>MSB utledet</h3>
<p>Langs en indifferenskurve er \(u(x_1,x_2)=k\). Totaldifferensier:</p>
\[u_1'\,dx_1+u_2'\,dx_2=0\quad\Longrightarrow\quad \left.\frac{dx_2}{dx_1}\right|_{u=k}=-\frac{u_1'}{u_2'} .\]
<p>Kurset definerer den <b>marginale substitusjonsbrøken</b> som tallverdien:</p>
\[MSB=\frac{u_1'}{u_2'} .\]
<p>Tolkning: hvor mange enheter av gode 2 konsumenten er <i>villig</i> til å gi opp for én enhet til av gode 1. Det er en subjektiv betalingsvilje, målt i gode 2.</p>
<h3>MSB er uavhengig av hvilken nyttefunksjon vi bruker</h3>
<p>La \(w=f(u)\) med \(f'>0\). Da er \(w_1'=f'(u)u_1'\) og \(w_2'=f'(u)u_2'\), så</p>
\[\frac{w_1'}{w_2'}=\frac{f'(u)u_1'}{f'(u)u_2'}=\frac{u_1'}{u_2'} .\]
<p>Grensenytten alene har ingen økonomisk betydning, men forholdet mellom grensenyttene har det. Dette er grunnen til at \(x_1^{0.4}x_2^{0.6}\) og \(0.4\ln x_1+0.6\ln x_2\) gir samme etterspørsel (seminar 1 og eksamen V24).</p>
<h3>Avtakende MSB og konveksitet</h3>
<p>For Cobb–Douglas \(u=x_1^ax_2^{1-a}\): \(MSB=\frac{a}{1-a}\frac{x_2}{x_1}\). Når vi beveger oss nedover langs kurven, øker \(x_1\) og faller \(x_2\), så MSB faller. Jo mer du har av gode 1, desto mindre er du villig til å betale for enda en enhet. Det er det konveksitet betyr.</p>
<p><b>Viktig skille:</b> avtakende <i>grensenytte</i> (\(u_{11}''\lt 0\)) er verken nødvendig eller tilstrekkelig for avtakende MSB, fordi grensenytte avhenger av hvilken nyttefunksjon vi velger. \(u=x_1x_2\) har konstant grensenytte i hvert gode for seg (\(u_{11}''=0\)), men avtakende MSB. Seminar 1 bruker likevel «positiv og avtakende grensenytte» som en praktisk antakelse.</p>
<h3>Homotetiske preferanser</h3>
<p>Preferansene er <b>homotetiske</b> hvis MSB bare avhenger av forholdet \(x_2/x_1\). Da har alle indifferenskurver samme form langs en stråle fra origo, og etterspørselen er proporsjonal med inntekten (inntektselastisitet 1). Cobb–Douglas, perfekte substitutter og perfekte komplementer er homotetiske. Kvasilineære preferanser er ikke det. Engels lov (matandelen faller når inntekten øker) viser at virkelige preferanser ikke er homotetiske (seminar 7).</p>

<h2>Vanlige feil i modul 1</h2>
<ul>
<li>Å skrive helningen som \(-p_2/p_1\). Prisen på godet på den <i>horisontale</i> aksen står i telleren.</li>
<li>Å tro at høyere grensenytte betyr at konsumenten «liker godet mer». Bare MSB har mening.</li>
<li>Å glemme at MSB er definert som tallverdi i kurset, mens helningen på indifferenskurven er negativ.</li>
<li>Å tegne indifferenskurver som krysser hverandre.</li>
<li>Å bruke tangeringsbetingelsen \(MSB=p_1/p_2\) for perfekte substitutter eller komplementer. Der er løsningen hjørne eller knekk.</li>
<li>Å påstå at alle goder er normale. Seminar 1 gir eksempler på inferiøre goder: kneippbrød, nudler, kollektivtransport, bruktbil.</li>
</ul>`;

M.examples+=SR`
<h2>Eksempel 4: Matkuponger (Varian kap. 2)</h2>
<p>En husholdning har \(m=1000\), pris på mat \(p_1=10\), annet \(p_2=1\). Staten gir 200 kr i matkuponger som bare kan brukes på mat.</p>
<ol><li>Uten kuponger: linjen går fra \((0,1000)\) til \((100,0)\).</li>
<li>Med kuponger: husholdningen kan kjøpe 20 enheter mat «gratis». Hvis den bruker mindre enn 20 på mat, kastes resten av kupongene. Budsjettmengden: \(x_2\le1000\) for \(x_1\le20\), deretter \(10x_1+x_2\le1200\).</li>
<li>Linjen er altså horisontal i \(x_2=1000\) fra \(x_1=0\) til \(20\), og deretter parallell med den gamle linjen opp til \((120,0)\).</li>
<li>Med 200 kr i kontanter i stedet: linjen \(10x_1+x_2=1200\) hele veien. Den eneste forskjellen er trekanten øverst til venstre, der \(x_1\lt 20\) og \(x_2>1000\).</li></ol>
<p><b>Konklusjon:</b> en husholdning som uansett ville kjøpt mer enn 20 enheter mat, er like godt stilt med kuponger som med kontanter. Bare husholdninger som ønsker lite mat, taper på at støtten er bundet.</p>

<h2>Eksempel 5: Monoton transformasjon</h2>
<p>Vis at \(u=x_1^2x_2^3\) og \(v=\frac25\ln x_1+\frac35\ln x_2\) representerer samme preferanser.</p>
<p>\(\ln u=2\ln x_1+3\ln x_2=5v\). Altså \(v=\frac15\ln u\), som er en strengt økende funksjon av \(u\). Kontroll med MSB: \(MSB_u=\frac{2x_1x_2^3}{3x_1^2x_2^2}=\frac{2x_2}{3x_1}\) og \(MSB_v=\frac{0.4/x_1}{0.6/x_2}=\frac{2x_2}{3x_1}\). Like.</p>

<h2>Eksempel 6: Avstand som et onde (seminar 1)</h2>
<p>La \(x_1\) være pris betalt for en vare og \(d\) avstanden til butikken. Konsumenten liker ikke avstand. Med \(u=-p-\kappa d\) er indifferenskurvene i \((d,p)\)-diagrammet linjer med helning \(-\kappa\): hun er villig til å betale \(\kappa\) kr mer per km kortere vei. Jo brattere kurvene (stor \(\kappa\)), desto mer kan nærbutikken ta i pris.</p>`;

M.quiz.push(
{q:SR`Budsjettlinjen er \(4x_1+2x_2=40\). Hva er alternativkostnaden av én enhet gode 1?`,opts:['2 enheter gode 2','0,5 enheter gode 2','4 kroner','10 enheter gode 2'],a:0,expl:SR`Helningen er \(-p_1/p_2=-4/2=-2\). Én enhet til av gode 1 koster 4 kr, og det er det samme som 2 enheter gode 2 à 2 kr.`},
{q:'Alle priser og inntekten dobles. Hva skjer med budsjettmengden?',opts:['Ingenting','Den dobles','Den halveres','Den vrir seg'],a:0,expl:SR`\(2p_1x_1+2p_2x_2=2m\) er samme likning som før. Bare relative priser og realinntekt betyr noe, og derfor er etterspørselen homogen av grad 0.`},
{q:'Hvilken forutsetning brukes for å vise at indifferenskurver ikke kan krysse?',opts:['Transitivitet og monotonisitet','Konveksitet','Kvasilinearitet','Avtakende grensenytte'],a:0,expl:'Hvis kurvene krysser, gir transitivitet at et punkt med mer av begge goder er like godt som et med mindre. Det strider mot monotonisitet.'},
{q:SR`Hva er MSB for \(u=\ln x_1+2\ln x_2\) i punktet \((4,2)\)?`,opts:['0,25','4','0,5','2'],a:0,expl:SR`\(u_1'=1/x_1=0.25\), \(u_2'=2/x_2=1\). \(MSB=0.25/1=0.25\).`},
{q:SR`\(u=x_1x_2\) har konstant grensenytte i hvert gode. Har den avtakende MSB?`,opts:['Ja','Nei','Bare hvis x₁ = x₂','Det kan ikke avgjøres'],a:0,expl:SR`\(MSB=x_2/x_1\), som faller når vi går nedover langs kurven. Avtakende MSB handler om forholdet mellom grensenyttene, ikke om hver grensenytte for seg.`},
{q:'Hva kjennetegner homotetiske preferanser?',opts:['MSB avhenger bare av forholdet x₂/x₁','MSB er konstant','MSB avhenger bare av x₁','Indifferenskurvene er rette linjer'],a:0,expl:'Da er alle kurver «oppskalerte kopier» av hverandre langs stråler fra origo, og etterspørselen er proporsjonal med inntekten.'},
{q:'Staten innfører en skatt bare på forbruk av gode 1 over 10 enheter. Hvordan ser budsjettlinjen ut?',opts:['Den knekker og blir brattere etter 10 enheter','Den knekker og blir flatere etter 10 enheter','Den parallellforskyves','Den vrir rundt skjæringen med x₂-aksen'],a:0,expl:SR`Opp til 10 enheter er helningen \(-p_1/p_2\). Etter det koster hver enhet \(p_1+t\), så helningen blir \(-(p_1+t)/p_2\): brattere.`},
{q:'Hvilken nyttefunksjon representerer IKKE de samme preferansene som u = x₁x₂?',opts:['x₁ + x₂','ln x₁ + ln x₂','(x₁x₂)²','5x₁x₂ + 3'],a:0,expl:SR`\(x_1+x_2\) gir perfekte substitutter med MSB = 1. De andre er strengt økende transformasjoner av \(x_1x_2\) og har MSB \(=x_2/x_1\).`}
);

M.exercises.push(
{id:'m01x1',level:1,title:'Budsjettlinje med skatt og overføring',src:'Ny oppgave i eksamensstil',
q:SR`<p>En student har 6000 kr i måneden. Mat koster \(p_1=50\) per måltid, annet forbruk \(p_2=1\).</p><ol type="a"><li>Skriv opp budsjettlinjen og finn skjæringspunktene.</li><li>Staten innfører 25 % moms på mat. Hva blir den nye budsjettlinjen?</li><li>Samtidig får studenten 500 kr i engangsstøtte. Tegn de tre linjene i samme figur og forklar.</li></ol>`,
sol:SR`<p><b>a)</b> \(50x_1+x_2=6000\). Skjæringer: \(x_1=120\) måltider, \(x_2=6000\) kr. Helning \(-50\): ett måltid koster 50 kr annet forbruk.</p><p><b>b)</b> Matprisen blir \(1.25\cdot50=62.5\). Linjen: \(62.5x_1+x_2=6000\). Den vrir innover rundt \((0,6000)\), og \(x_1\)-skjæringen faller til 96.</p><p><b>c)</b> \(62.5x_1+x_2=6500\). Linjen er parallell med linjen i b), men forskjøvet utover: skjæringer \((104,0)\) og \((0,6500)\).</p><p><b>Figur:</b> \(x_1\) (måltider) på horisontal akse, \(x_2\) (kr) på vertikal. Opprinnelig linje fra 120 til 6000. Linje b) brattere fra 96 til 6000. Linje c) parallell med b), fra 104 til 6500. Linje c) krysser den opprinnelige: studenter som spiser lite mat, får det bedre (de får mer enn de betaler i moms), mens studenter som spiser mye, får det verre.</p><p>Krysningspunktet: \(50x_1+x_2=6000\) og \(62.5x_1+x_2=6500\) gir \(12.5x_1=500\Rightarrow x_1=40\). En student som spiser 40 måltider i måneden, betaler akkurat 500 kr i moms.</p>`},
{id:'m01x2',level:2,title:'MSB for ulike nyttefunksjoner',src:'Basert på seminar 1 (V26)',
q:SR`<p>Finn MSB, avgjør om MSB er avtakende langs indifferenskurven, og beskriv formen på indifferenskurvene for</p><ol type="a"><li>\(u=x_1^{1/3}x_2^{2/3}\)</li><li>\(u=2x_1+3x_2\)</li><li>\(u=\ln x_1+x_2\)</li><li>\(u=\sqrt{x_1}+\sqrt{x_2}\)</li></ol>`,
sol:SR`<p><b>a)</b> \(MSB=\frac{(1/3)x_1^{-2/3}x_2^{2/3}}{(2/3)x_1^{1/3}x_2^{-1/3}}=\frac{x_2}{2x_1}\). Faller når \(x_1\) øker og \(x_2\) faller: avtakende. Glatte konvekse kurver, asymptotiske mot aksene.</p><p><b>b)</b> \(MSB=2/3\), konstant. Rette linjer med helning \(-2/3\). Perfekte substitutter: én enhet av gode 1 er verdt 2/3 enhet av gode 2.</p><p><b>c)</b> \(MSB=1/x_1\). Avtakende i \(x_1\), uavhengig av \(x_2\). Kurvene er vertikale parallellforskyvninger av hverandre: i en gitt \(x_1\) har alle kurvene samme helning. Kvasilineært.</p><p><b>d)</b> \(MSB=\frac{1/(2\sqrt{x_1})}{1/(2\sqrt{x_2})}=\sqrt{x_2/x_1}\). Avtakende. Kurvene treffer aksene (i motsetning til Cobb–Douglas): \(u=k\) gir \(x_2=k^2\) når \(x_1=0\). Derfor kan løsningen bli et hjørne.</p><p><b>Tolkning:</b> MSB er konsumentens subjektive bytteforhold. Når den avhenger av \(x_2/x_1\) (a, d), er preferansene homotetiske. I c) avhenger betalingsviljen for gode 1 ikke av hvor mye «penger» (gode 2) hun har, og det er det som gjør kvasilineær nytte nyttig i partiell analyse.</p>`},
{id:'m01x3',level:2,title:'Matkuponger og kontantstøtte',src:'Ny oppgave i eksamensstil (Varian kap. 2)',
q:SR`<p>En husholdning har \(m=900\). Mat koster \(p_1=3\), annet \(p_2=1\). Staten gir enten (i) 150 kr i matkuponger, eller (ii) 150 kr i kontanter.</p><ol type="a"><li>Tegn budsjettmengden i begge tilfeller.</li><li>For hvilke husholdninger spiller valget av ordning ingen rolle?</li><li>Hvilken ordning foretrekker en husholdning som ville kjøpt 20 enheter mat med kontantstøtten?</li></ol>`,
sol:SR`<p><b>a)</b> (ii) Kontanter: \(3x_1+x_2=1050\), fra \((0,1050)\) til \((350,0)\). (i) Kuponger: kupongene kjøper 50 enheter mat. Budsjettmengden er \(x_2\le900\) for \(0\le x_1\le50\), og \(3x_1+x_2\le1050\) for \(x_1\ge50\). Linjen er horisontal ved \(x_2=900\) ut til \(x_1=50\), og følger deretter kontantlinjen ned til \((350,0)\).</p><p><b>b)</b> De to mengdene er like for \(x_1\ge50\). En husholdning som uansett vil ha minst 50 enheter mat, er like godt stilt med begge ordningene.</p><p><b>c)</b> Med kontanter ville den valgt \(x_1=20\lt 50\), som ikke er mulig med kuponger når den samtidig vil ha \(x_2=1050-60=990>900\). Med kuponger er det beste den kan gjøre (med konvekse preferanser) hjørnet \((50,900)\). Kontantstøtten gir en kurv den foretrekker, så den foretrekker kontanter.</p><p><b>Tolkning:</b> bundne overføringer begrenser bare dem som ønsker lite av det bundne godet. Det er samme logikk som strømstøtten i obligen.</p>`},
{id:'m01x4',level:2,title:'Vis at etterspørsel er homogen av grad 0',src:'Ny oppgave i eksamensstil',
q:SR`<p>a) Forklar hvorfor etterspørselsfunksjonen \(x_1(p_1,p_2,m)\) må tilfredsstille \(x_1(tp_1,tp_2,tm)=x_1(p_1,p_2,m)\) for alle \(t>0\).</p><p>b) Kontroller for \(x_1=\frac{am}{p_1}\) og for \(x_1=\frac{m\,p_2}{p_1(p_1+p_2)}\).</p><p>c) Hva betyr dette for hvordan konsumenten reagerer på generell inflasjon der lønningene stiger like mye som prisene?</p>`,
sol:SR`<p><b>a)</b> Budsjettmengden \(\{tp_1x_1+tp_2x_2\le tm\}\) er identisk med \(\{p_1x_1+p_2x_2\le m\}\) (del på \(t\)). Preferansene er de samme. Samme valgmuligheter og samme preferanser gir samme valg.</p><p><b>b)</b> \(\frac{a\,tm}{tp_1}=\frac{am}{p_1}\). \(\frac{tm\,tp_2}{tp_1(tp_1+tp_2)}=\frac{t^2mp_2}{t^2p_1(p_1+p_2)}=\frac{mp_2}{p_1(p_1+p_2)}\). Begge stemmer.</p><p><b>c)</b> Ingen endring i forbruket. Konsumenten bryr seg om realinntekt og relative priser, ikke om nominelle tall. Dette kalles fravær av «pengeillusjon».</p>`},
{id:'m01x5',level:3,title:'Konkave preferanser',src:'Basert på seminar 1 (V26)',
q:SR`<p>Ola spiser til middag enten fiskekaker \(x_1\) eller tomatsuppe \(x_2\), og liker ikke å blande. Anta \(u=x_1^2+x_2^2\), \(p_1=2\), \(p_2=3\), \(m=60\).</p><ol type="a"><li>Vis at preferansene ikke er konvekse.</li><li>Hva skjer hvis du bruker tangeringsbetingelsen?</li><li>Finn det optimale valget.</li></ol>`,
sol:SR`<p><b>a)</b> \((10,0)\) og \((0,10)\) gir begge \(u=100\). Gjennomsnittet \((5,5)\) gir \(u=50\lt 100\). Gjennomsnittet er dårligere enn ytterpunktene, så preferansene er ikke konvekse. Kurvene bøyer utover fra origo (sirkelbuer).</p><p><b>b)</b> \(MSB=x_1/x_2=2/3\) gir \(x_1=\frac23x_2\). Med budsjettet: \(\frac43x_2+3x_2=60\Rightarrow x_2=13.85\), \(x_1=9.23\), \(u=277\). Men dette er et <i>minimum</i> langs budsjettlinjen, ikke et maksimum: andreordensbetingelsen er ikke oppfylt.</p><p><b>c)</b> Sammenlign hjørnene: bare fiskekaker \(x_1=30\Rightarrow u=900\). Bare suppe \(x_2=20\Rightarrow u=400\). Optimum: \(x_1^*=30\), \(x_2^*=0\).</p><p><b>Lærdom:</b> tangering er bare tilstrekkelig når preferansene er konvekse. Sjekk alltid hjørner når nyttefunksjonen ikke er Cobb–Douglas.</p>`},
{id:'m01x6',level:1,title:'Rasjonering',src:'Ny oppgave i eksamensstil',
q:SR`<p>Under en energikrise rasjoneres strøm: hver husholdning kan bruke høyst 400 kWh i måneden. Strøm koster 2 kr/kWh, og husholdningen har 3000 kr til strøm og annet forbruk (pris 1).</p><ol type="a"><li>Tegn budsjettmengden.</li><li>En husholdning med Cobb–Douglas-nytte \(u=e^{0.3}x^{0.7}\) — påvirkes den av rasjoneringen?</li><li>Hva om \(u=e^{0.5}x^{0.5}\)?</li></ol>`,
sol:SR`<p><b>a)</b> Linjen \(2e+x=3000\) fra \((0,3000)\) til \((1500,0)\), kuttet vertikalt ved \(e=400\). Budsjettmengden er trapeset under linjen til venstre for \(e=400\).</p><p><b>b)</b> Uten rasjonering: \(e=0.3\cdot3000/2=450>400\). Rasjoneringen binder. Med konvekse preferanser velger husholdningen hjørnet \(e=400\), \(x=3000-800=2200\).</p><p><b>c)</b> \(e=0.5\cdot3000/2=750\). Binder også: \(e=400\), \(x=2200\).</p><p><b>Tolkning:</b> i hjørnet er \(MSB>p_e/p_x\): husholdningen ville betalt mer enn markedsprisen for en kWh til. Det skaper grunnlag for et svartemarked i kvoter. Hvis kvotene kunne omsettes, ville de som verdsetter strøm høyest kjøpe dem.</p>`},
{id:'m01x7',level:3,title:'Monotonisitet og budsjett',src:'Ny oppgave i eksamensstil',
q:SR`<p>a) Vis at hvis preferansene er monotone, vil konsumenten alltid bruke hele inntekten.</p><p>b) Gi et eksempel på preferanser der konsumenten ikke bruker hele inntekten.</p><p>c) Forklar hvorfor ikke-konvekse preferanser kan føre til at små prisendringer gir store hopp i etterspørselen.</p>`,
sol:SR`<p><b>a)</b> Anta at optimum \(X\) har \(p_1x_1+p_2x_2\lt m\). Da finnes en kurv \(X'\) med litt mer av begge goder som fortsatt er innenfor budsjettet. Monotonisitet gir \(X'\succ X\), så \(X\) var ikke optimal. Motsigelse.</p><p><b>b)</b> Metning: \(u=-(x_1-5)^2-(x_2-5)^2\) med \(m=100\), \(p_1=p_2=1\). Metningspunktet \((5,5)\) koster 10, så konsumenten bruker bare 10 kr.</p><p><b>c)</b> Med konkave indifferenskurver er optimum alltid et hjørne. Når prisforholdet passerer en kritisk verdi (der begge hjørnene gir samme nytte), hopper konsumenten fra det ene hjørnet til det andre. Etterspørselen er da ikke kontinuerlig i prisene. Det samme gjelder perfekte substitutter når \(a/p_1=b/p_2\).</p>`},
{id:'m01x8',level:2,title:'Kontantstøtte mot prisstøtte (oblig-stil)',src:'Basert på obligen (V26)',
q:SR`<p>En husholdning bruker strøm \(e\) (pris \(p=2\)) og annet \(x\) (pris 1), og har \(m=10000\). Staten gir enten (i) en prisstøtte på 0,8 kr per kWh, eller (ii) en kontantstøtte lik det prisstøtten ville kostet, gitt forbruket under prisstøtten.</p><p>Anta \(u=0.2\ln e+0.8\ln x\).</p><ol type="a"><li>Finn forbruket med prisstøtte og statens kostnad.</li><li>Finn forbruket med kontantstøtte.</li><li>Vis at kontantstøtten gir høyere nytte.</li></ol>`,
sol:SR`<p><b>a)</b> Pris 1,2: \(e=0.2\cdot10000/1.2=1666.7\), \(x=8000\). Kostnad: \(0.8\cdot1666.7=1333.3\).</p><p><b>b)</b> Inntekt \(11333.3\), pris 2: \(e=0.2\cdot11333.3/2=1133.3\), \(x=0.8\cdot11333.3=9066.7\).</p><p><b>c)</b> Prisstøtte: \(u=0.2\ln1666.7+0.8\ln8000=0.2(7.419)+0.8(8.987)=8.673\). Kontant: \(0.2\ln1133.3+0.8\ln9066.7=0.2(7.033)+0.8(9.112)=8.696\). Kontantstøtten gir høyere nytte.</p><p><b>Forklaring:</b> med kontantstøtten går budsjettlinjen gjennom kurven \((1666.7,\,8000)\) (sjekk: \(2\cdot1666.7+8000=11333.3\)), så husholdningen kan kjøpe nøyaktig det samme. Men den har de riktige relative prisene og velger heller mindre strøm og mer annet. Prisstøtten vrir valget mot strøm. Med perfekte komplementer ville de to vært like gode (ingen substitusjon).</p>`}
);}
