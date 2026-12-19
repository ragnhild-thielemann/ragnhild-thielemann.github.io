/* Utvidelse modul 7: Kostnadsminimering og kostnadskurver */
{const SR=String.raw,M=MIKRO.modules.find(m=>m.id==='m07');
M.theory+=SR`
<h2>Fordypning A: Kostnadsminimering som et eget problem</h2>
<p>Profittmaksimering kan deles i to steg: (1) for hvert \(y\), finn den billigste måten å produsere \(y\) på; (2) velg \(y\). Steg 1 er</p>
\[\min_{x_1,x_2}\;w_1x_1+w_2x_2\quad\text{gitt}\quad f(x_1,x_2)=y .\]
<p>Lagrange: \(\mathcal L=w_1x_1+w_2x_2-\lambda(f(x_1,x_2)-y)\). FOB:</p>
\[w_1=\lambda f_1',\qquad w_2=\lambda f_2'\quad\Longrightarrow\quad MTSB=\frac{f_1'}{f_2'}=\frac{w_1}{w_2}.\]
<p><b>Grafisk:</b> <b>isokostlinjer</b> \(w_1x_1+w_2x_2=C\) har helning \(-w_1/w_2\). Bedriften finner den laveste isokostlinjen som berører isokvanten for \(y\). Det er speilbildet av konsumentens problem: der holdt vi budsjettlinjen fast og søkte høyeste kurve, her holder vi kurven fast og søker laveste linje.</p>
<p><b>Økonomisk forklaring:</b> MTSB er hvor mye faktor 2 man kan spare ved å bruke én enhet mer av faktor 1. \(w_1/w_2\) er hvor mye faktor 2 som koster det samme som én enhet av faktor 1. Hvis \(MTSB>w_1/w_2\), sparer bedriften penger ved å bytte mot mer faktor 1. Seminar 5 skriver det slik: «frigjort mengde av vare 2 skal være lik det markedet krever».</p>
<p><b>Tolkning av \(\lambda\):</b> \(\lambda=w_1/f_1'=w_2/f_2'\) er kostnaden ved å produsere én enhet til: <b>marginalkostnaden</b>.</p>
<h3>Betingede faktoretterspørsler og kostnadsfunksjonen</h3>
<p>Løsningen \(x_1(w_1,w_2,y)\), \(x_2(w_1,w_2,y)\) kalles <b>betingede</b> faktoretterspørsler (betinget på \(y\)). Kostnadsfunksjonen er</p>
\[c(w_1,w_2,y)=w_1x_1(w_1,w_2,y)+w_2x_2(w_1,w_2,y).\]
<p>Egenskaper: øker i \(w_i\) og \(y\), homogen av grad 1 i faktorprisene, og <b>Shephards lemma</b>: \(\partial c/\partial w_i=x_i\).</p>
<h3>Kostnadsfunksjoner for kjente teknologier</h3>
<table class="t"><tr><th>Teknologi</th><th>\(c(w_1,w_2,y)\)</th></tr>
<tr><td>\(\min\{x_1/a,x_2/b\}\)</td><td>\((aw_1+bw_2)\,y\)</td></tr>
<tr><td>\(ax_1+bx_2\)</td><td>\(\min\{w_1/a,\,w_2/b\}\,y\)</td></tr>
<tr><td>\(\sqrt{x_1x_2}\) (seminar 6, V23u)</td><td>\(2y\sqrt{w_1w_2}\)</td></tr>
<tr><td>\(x_1^ax_2^{1-a}\)</td><td>\(y\left(\frac{w_1}a\right)^a\left(\frac{w_2}{1-a}\right)^{1-a}\)</td></tr>
<tr><td>\(x_1^ax_2^b\), \(a+b\ne1\)</td><td>\(K(w_1,w_2)\,y^{1/(a+b)}\)</td></tr></table>

<h2>Fordypning B: Skalaavkastning og kostnader</h2>
<p>Gjennomsnittskostnaden \(AC=c(y)/y\) speiler skalaavkastningen:</p>
<ul><li><b>Konstant</b> skalaavkastning: \(c(y)=c(1)\,y\), altså \(AC=MC\) konstant.</li>
<li><b>Tiltakende</b>: \(AC\) faller i \(y\) (stordriftsfordeler).</li>
<li><b>Avtakende</b>: \(AC\) stiger.</li></ul>
<p>For Cobb–Douglas med \(a+b\) er \(c\propto y^{1/(a+b)}\). Med \(a+b=1/2\) blir kostnaden kvadratisk i \(y\).</p>

<h2>Fordypning C: Kostnadskurvene</h2>
<p>På kort sikt er noen faktorer faste. Skriv</p>
\[c(y)=c_v(y)+F,\]
<p>der \(c_v\) er variable kostnader og \(F\) faste kostnader. Da defineres</p>
<table class="t"><tr><th>Kurve</th><th>Formel</th><th>Form</th></tr>
<tr><td>Gjennomsnittlig fast kostnad</td><td>\(AFC=F/y\)</td><td>Faller mot null</td></tr>
<tr><td>Gjennomsnittlig variabel kostnad</td><td>\(AVC=c_v(y)/y\)</td><td>Ofte U-formet</td></tr>
<tr><td>Gjennomsnittskostnad</td><td>\(AC=AVC+AFC\)</td><td>U-formet</td></tr>
<tr><td>Marginalkostnad</td><td>\(MC=c'(y)=c_v'(y)\)</td><td>Stiger etter hvert</td></tr></table>
<h3>MC skjærer AC og AVC i bunnpunktet</h3>
<p>Deriver \(AC=c(y)/y\):</p>
\[\frac{dAC}{dy}=\frac{c'(y)y-c(y)}{y^2}=\frac1y\big(MC-AC\big).\]
<p>Når \(MC\lt AC\), faller \(AC\); når \(MC>AC\), stiger den. I bunnpunktet er \(MC=AC\). Samme argument gjelder \(AVC\). Intuisjon: et karaktersnitt stiger hvis neste karakter er høyere enn snittet.</p>
<h3>MC og grenseproduktet</h3>
<p>Med én variabel faktor og \(y=f(L)\): \(c_v(y)=wf^{-1}(y)\), så</p>
\[MC=\frac{w}{f'(L)}=\frac{w}{MP_L}.\]
<p>Avtakende grenseprodukt gir stigende marginalkostnad. Seminar 4 utleder dette for \(x=N^\alpha\): \(C=wx^{1/\alpha}\), \(MC=\frac1\alpha wx^{1/\alpha-1}\), og \(AC=wx^{1/\alpha-1}\lt MC\).</p>
<h3>Faste, ugjenkallelige og kvasifaste kostnader</h3>
<ul><li><b>Faste kostnader</b> avhenger ikke av \(y\) (husleie). De kan være uunngåelige på kort sikt eller unngåelige ved å legge ned.</li>
<li><b>Ugjenkallelige (sunk)</b>: kan ikke hentes tilbake uansett hva bedriften gjør. Skal ikke påvirke beslutninger.</li>
<li><b>Kvasifaste</b>: påløper bare hvis \(y>0\), men er uavhengige av hvor mye (oppstartskostnad).</li></ul>
<p>Skillet avgjør tilbudskurven (modul 8): uunngåelige faste kostnader påvirker ikke om bedriften produserer på kort sikt, men unngåelige gjør det.</p>
<h3>Kort og lang sikt</h3>
<p>På lang sikt kan alle faktorer tilpasses. For hvert nivå av den faste faktoren finnes en kortsiktig AC-kurve. Den langsiktige AC-kurven er den nedre <b>omhyllingskurven</b>: for hvert \(y\) velges den beste fabrikkstørrelsen. Kortsiktig kostnad er alltid minst like høy som langsiktig, og de er like ved den \(y\) den faste faktoren er optimal for.</p>

<h2>Vanlige feil i modul 7</h2>
<ul>
<li>Å bytte om \(w_1/w_2\) og \(w_2/w_1\) i tangeringsbetingelsen.</li>
<li>Å blande betingede faktoretterspørsler (gitt \(y\)) og profittmaksimerende (gitt \(p\)).</li>
<li>Å tegne MC som skjærer AC utenfor bunnpunktet.</li>
<li>Å la ugjenkallelige kostnader påvirke beslutningen.</li>
<li>Å glemme at med konstant skalaavkastning er \(MC=AC\) konstant.</li>
</ul>`;

M.examples+=SR`
<h2>Eksempel 3: Full kostnadsminimering (utsatt V23, seminar 6)</h2>
<p>\(f=\sqrt{x_1x_2}\), faktorpriser \(\omega_1,\omega_2\).</p>
<ol><li>\(MTSB=x_2/x_1=\omega_1/\omega_2\Rightarrow x_2=\frac{\omega_1}{\omega_2}x_1\).</li>
<li>Inn i \(\sqrt{x_1x_2}=y\): \(x_1\sqrt{\omega_1/\omega_2}=y\Rightarrow x_1=y\sqrt{\omega_2/\omega_1}\), \(x_2=y\sqrt{\omega_1/\omega_2}\).</li>
<li>\(c=\omega_1x_1+\omega_2x_2=2y\sqrt{\omega_1\omega_2}\).</li>
<li>\(AC=MC=2\sqrt{\omega_1\omega_2}\): konstant. Tilbudskurven er horisontal ved \(p=2\sqrt{\omega_1\omega_2}\).</li>
<li>Konstant skalaavkastning: \(f(tx_1,tx_2)=\sqrt{t^2x_1x_2}=tf\).</li></ol>

<h2>Eksempel 4: Kostnadskurver med tall</h2>
<p>\(c(y)=y^2+4y+16\). \(MC=2y+4\), \(AVC=y+4\), \(AFC=16/y\), \(AC=y+4+16/y\). Min AC: \(MC=AC\Rightarrow2y+4=y+4+16/y\Rightarrow y^2=16\Rightarrow y=4\), \(AC=12\). Min AVC: \(y=0\), \(AVC=4\).</p>`;

M.quiz.push(
{q:'Hva er betingelsen for kostnadsminimum?',opts:['MTSB = w₁/w₂','MTSB = w₂/w₁','MP₁ = MP₂','w₁ = w₂'],a:0,expl:'Isokvanten skal tangere den laveste isokostlinjen.'},
{q:'Hva er Lagrange-multiplikatoren i kostnadsminimeringsproblemet?',opts:['Marginalkostnaden','Gjennomsnittskostnaden','Prisen','Grenseproduktet'],a:0,expl:'λ = ∂c/∂y: hvor mye minimumskostnaden øker når y øker med én.'},
{q:SR`\(c(y)=2y^2+50\). Hvor er AC minimal?`,opts:['y = 5','y = 25','y = 10','y = 2,5'],a:0,expl:SR`\(MC=4y=AC=2y+50/y\Rightarrow 2y^2=50\Rightarrow y=5\).`},
{q:'MC ligger under AC. Hva gjør AC når y øker?',opts:['Faller','Stiger','Uendret','Kan ikke avgjøres'],a:0,expl:'dAC/dy = (MC − AC)/y < 0.'},
{q:'Med konstant skalaavkastning er …',opts:['MC = AC, konstant','MC stigende','AC fallende','MC = 0'],a:0,expl:'c(y) = c(1)·y.'},
{q:SR`Én variabel faktor, \(MP_L=5\), \(w=100\). Hva er MC?`,opts:['20','500','5','100'],a:0,expl:'MC = w/MP_L = 100/5 = 20.'},
{q:'Hvilken kostnad skal IKKE påvirke beslutningen om å produsere?',opts:['Ugjenkallelige kostnader','Variable kostnader','Unngåelige faste kostnader','Marginalkostnaden'],a:0,expl:'De påløper uansett.'},
{q:'Den langsiktige AC-kurven er …',opts:['omhyllingskurven under de kortsiktige AC-kurvene','summen av de kortsiktige','alltid horisontal','alltid over de kortsiktige'],a:0,expl:'På lang sikt velges optimal størrelse på den faste faktoren for hver y.'}
);

M.exercises.push(
{id:'m07x1',level:2,title:'Kostnadsfunksjon for Cobb–Douglas',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(y=L^{0.5}K^{0.5}\), \(w=4\), \(r=1\).</p><ol type="a"><li>Sett opp kostnadsminimeringsproblemet og vis betingelsen.</li><li>Finn betingede faktoretterspørsler og kostnadsfunksjonen.</li><li>Tegn isokvant og isokost for \(y=10\).</li><li>Lønna dobles. Hvordan endres faktorbruken og kostnaden?</li></ol>`,
sol:SR`<p><b>a)</b> \(\min 4L+K\) gitt \(\sqrt{LK}=y\). \(MTSB=K/L=w/r=4\).</p><p><b>b)</b> \(K=4L\), \(\sqrt{4L^2}=2L=y\Rightarrow L=y/2\), \(K=2y\). \(c=4\cdot\frac y2+2y=4y\).</p><p><b>c)</b> For \(y=10\): \(L=5\), \(K=20\), \(c=40\). Isokost \(4L+K=40\) fra \((10,0)\) til \((0,40)\), tangerer isokvanten \(LK=100\) i \((5,20)\).</p><p><b>d)</b> \(w=8\): \(K=8L\), \(L=y/\sqrt8=0.354y\), \(K=2.83y\). \(c=2y\sqrt8=5.66y\). Bedriften bytter mot kapital; kostnaden øker med 41 %, ikke 100 %, fordi den substituerer.</p>`},
{id:'m07x2',level:2,title:'Faste proporsjoner og substitutter',src:'Ny oppgave i eksamensstil',
q:SR`<p>En bakeri trenger 2 timer arbeid og 1 time ovn per brett: \(y=\min\{L/2,K\}\). Et annet bakeri kan bruke enten maskinelt eller manuelt arbeid: \(y=L+2K\). Priser \(w=150\), \(r=400\).</p><ol type="a"><li>Finn kostnadsfunksjonen for begge.</li><li>Hva skjer med faktorbruken hvis \(r\) faller til 200?</li></ol>`,
sol:SR`<p><b>a)</b> Bakeri 1: \(L=2y\), \(K=y\), \(c=(300+400)y=700y\). Bakeri 2: per enhet koster arbeid 150 og kapital \(400/2=200\). Bruker bare arbeid: \(c=150y\).</p><p><b>b)</b> Bakeri 1: samme \(L\) og \(K\), \(c=500y\). Bakeri 2: kapital koster nå \(100\) per enhet output, billigere enn arbeid. Bytter helt til kapital: \(K=y/2\), \(c=100y\).</p>`},
{id:'m07x3',level:2,title:'Kostnadskurver',src:'Basert på seminar 5 (V26)',
q:SR`<p>\(c(y)=\frac13y^3-4y^2+20y+50\).</p><ol type="a"><li>Finn MC, AVC, AFC og AC.</li><li>Finn bunnpunktet for AVC og vis at MC skjærer der.</li><li>Skisser kurvene.</li></ol>`,
sol:SR`<p><b>a)</b> \(MC=y^2-8y+20\), \(AVC=\frac13y^2-4y+20\), \(AFC=50/y\), \(AC=AVC+AFC\).</p><p><b>b)</b> \(AVC'=\frac23y-4=0\Rightarrow y=6\), \(AVC=12-24+20=8\). \(MC(6)=36-48+20=8\). ✓</p><p><b>c)</b> MC er en parabel med bunn i \(y=4\) (\(MC=4\)). AVC har bunn i \(y=6\) (8). AC ligger over AVC med avstand \(50/y\), og har bunn til høyre for 6 der MC skjærer den. AFC faller mot null.</p>`},
{id:'m07x4',level:3,title:'Kort og lang sikt',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(y=\sqrt{LK}\), \(w=r=1\).</p><ol type="a"><li>Finn den langsiktige kostnadsfunksjonen.</li><li>På kort sikt er \(K=\bar K\). Finn den kortsiktige kostnadsfunksjonen.</li><li>Vis at kortsiktig kostnad er minst like stor som langsiktig, med likhet ved \(y=\bar K\).</li></ol>`,
sol:SR`<p><b>a)</b> \(c_L=2y\).</p><p><b>b)</b> \(L=y^2/\bar K\). \(c_S=\frac{y^2}{\bar K}+\bar K\).</p><p><b>c)</b> \(c_S-c_L=\frac{y^2}{\bar K}+\bar K-2y=\frac{(y-\bar K)^2}{\bar K}\ge0\). Likhet når \(y=\bar K\). Den kortsiktige kurven tangerer den langsiktige der den faste kapitalmengden er optimal.</p>`},
{id:'m07x5',level:1,title:'MC fra grenseproduktet',src:'Basert på seminar 4 (V26)',
q:SR`<p>\(x=N^{0.5}\), lønn \(w=200\).</p><ol type="a"><li>Finn kostnadsfunksjonen \(C(x)\).</li><li>Finn MC og AC. Hvilken er størst?</li><li>Forklar sammenhengen med avtakende grenseprodukt.</li></ol>`,
sol:SR`<p><b>a)</b> \(N=x^2\), \(C=200x^2\).</p><p><b>b)</b> \(MC=400x\), \(AC=200x\). MC er størst.</p><p><b>c)</b> \(MC=w/MP_N\), og \(MP_N=\frac1{2\sqrt N}\) faller når \(N\) øker. Hver ekstra enhet krever mer arbeid enn den forrige, så MC stiger. Når MC stiger, ligger den over gjennomsnittet.</p>`},
{id:'m07x6',level:3,title:'Shephards lemma',src:'Ekstra fordypning',
q:SR`<p>\(c(w_1,w_2,y)=2y\sqrt{w_1w_2}\).</p><ol type="a"><li>Bruk Shephards lemma til å finne de betingede faktoretterspørslene.</li><li>Sjekk at de faller i egen pris.</li><li>Forklar intuisjonen bak lemmaet.</li></ol>`,
sol:SR`<p><b>a)</b> \(x_1=\partial c/\partial w_1=y\sqrt{w_2/w_1}\), \(x_2=y\sqrt{w_1/w_2}\).</p><p><b>b)</b> \(x_1\propto w_1^{-1/2}\): fallende.</p><p><b>c)</b> Øker \(w_1\) med en krone, øker kostnaden med \(x_1\) kroner hvis bedriften ikke endrer noe. Tilpasningen gir bare en andreordenseffekt fordi bedriften allerede var i kostnadsminimum.</p>`},
{id:'m07x7',level:2,title:'Faste og variable kostnader i strøm',src:'Basert på seminar 6 (V26)',
q:SR`<p>Et gasskraftverk har kapasitet 100 MWh, marginalkostnad 80 kr/MWh og faste kostnader på 2000 kr per periode.</p><ol type="a"><li>Tegn MC, AVC og AC opp til kapasitetsgrensen.</li><li>Hva er minste pris som gir produksjon på kort sikt hvis de faste kostnadene er uunngåelige? Unngåelige?</li></ol>`,
sol:SR`<p><b>a)</b> \(MC=AVC=80\) (horisontal) opp til 100. \(AC=80+2000/y\), fallende mot \(100\) ved full kapasitet. Ved \(y=100\) blir MC vertikal (kapasitetsgrense).</p><p><b>b)</b> Uunngåelige: produserer hvis \(p\ge AVC=80\). Unngåelige: produserer hvis \(p\ge\min AC=100\) (ved full kapasitet).</p>`},
{id:'m07x8',level:3,title:'Skalaavkastning og kostnad',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(y=L^{1/3}K^{1/3}\), \(w=r=1\).</p><ol type="a"><li>Finn kostnadsfunksjonen.</li><li>Finn MC og AC. Hvorfor er AC stigende?</li><li>Hva blir tilbudet ved pris \(p\)?</li></ol>`,
sol:SR`<p><b>a)</b> \(L=K\), \(y=L^{2/3}\Rightarrow L=y^{3/2}\). \(c=2y^{3/2}\).</p><p><b>b)</b> \(MC=3y^{1/2}\), \(AC=2y^{1/2}\). Avtakende skalaavkastning (\(1/3+1/3\lt 1\)): doblet produksjon krever mer enn dobbelt så mye av faktorene.</p><p><b>c)</b> \(p=3\sqrt y\Rightarrow y=p^2/9\). Ingen faste kostnader og AVC under MC, så hele MC-kurven er tilbudskurven.</p>`}
);}
