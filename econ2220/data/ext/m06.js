/* Utvidelse modul 6: Teknologi og profitt */
{const SR=String.raw,M=MIKRO.modules.find(m=>m.id==='m06');
M.theory+=SR`
<h2>Fordypning A: Teknologi beskrevet med en produktfunksjon</h2>
<p>En bedrift bruker innsatsfaktorer \(x_1,x_2\) (for eksempel arbeid og kapital) til å produsere \(y\). <b>Produktfunksjonen</b> \(y=f(x_1,x_2)\) gir den største produksjonen som er teknisk mulig. Den spiller samme rolle for bedriften som nyttefunksjonen for konsumenten, men med én viktig forskjell: produksjon er <b>kardinal</b>. 10 enheter er dobbelt så mye som 5, så tallene har mening.</p>
<h3>Isokvanter og MTSB</h3>
<p>En <b>isokvant</b> er alle kombinasjoner av \((x_1,x_2)\) som gir samme \(y\). Helningen finner vi ved totaldifferensiering av \(f(x_1,x_2)=\bar y\):</p>
\[\frac{dx_2}{dx_1}=-\frac{f_1'}{f_2'},\qquad MTSB=\frac{f_1'}{f_2'}=\frac{MP_1}{MP_2}.\]
<p>MTSB er hvor mye av faktor 2 bedriften kan ta bort hvis den øker faktor 1 med én enhet og fortsatt produserer like mye.</p>
<h3>Grenseprodukt og skalaavkastning er forskjellige ting</h3>
<ul><li><b>Avtakende grenseprodukt</b>: \(\partial^2f/\partial x_1^2\lt 0\). Øker du bare én faktor, gir hver ekstra enhet mindre. Dette er et kortsiktig fenomen (de andre faktorene holdes fast).</li>
<li><b>Skalaavkastning</b>: hva skjer hvis <i>alle</i> faktorer ganges med \(t>1\)?<ul><li>Konstant: \(f(tx_1,tx_2)=tf(x_1,x_2)\)</li><li>Tiltakende: \(f(tx)>tf(x)\)</li><li>Avtakende: \(f(tx)\lt tf(x)\)</li></ul></li></ul>
<p>For Cobb–Douglas \(f=Ax_1^ax_2^b\): \(f(tx)=t^{a+b}f(x)\). Grenseproduktet av \(x_1\) er avtakende hvis \(a\lt 1\), mens skalaavkastningen er konstant hvis \(a+b=1\). \(x_1^{0.5}x_2^{0.5}\) har altså avtakende grenseprodukt i hver faktor og konstant skalaavkastning samtidig.</p>
<h3>Replikeringsargumentet</h3>
<p>Hvorfor konstant skalaavkastning er et naturlig utgangspunkt: hvis bedriften kan bygge en identisk fabrikk ved siden av den første, kan den doble produksjonen ved å doble alle innsatsfaktorene. Avtakende skalaavkastning skyldes da som regel en faktor som ikke kan dobles (ledelse, land, en naturressurs). Tiltakende skalaavkastning skyldes faste kostnader, nettverk eller spesialisering.</p>
<h3>Typiske teknologier</h3>
<table class="t"><tr><th>Teknologi</th><th>Produktfunksjon</th><th>Isokvanter</th><th>MTSB</th></tr>
<tr><td>Faste proporsjoner</td><td>\(\min\{x_1/a,x_2/b\}\)</td><td>L-formede</td><td>Ikke definert i hjørnet</td></tr>
<tr><td>Perfekte substitutter</td><td>\(ax_1+bx_2\)</td><td>Rette linjer</td><td>\(a/b\)</td></tr>
<tr><td>Cobb–Douglas</td><td>\(Ax_1^ax_2^b\)</td><td>Glatte, konvekse</td><td>\(\frac ab\frac{x_2}{x_1}\)</td></tr>
<tr><td>Seminar 4, oppg. 3</td><td>\((x_1+x_2)^\alpha\)</td><td>Rette linjer uansett \(\alpha\)</td><td>1</td></tr></table>

<h2>Fordypning B: Profittmaksimering</h2>
<p>Bedriften selger \(y\) til pris \(p\) og betaler \(w_1,w_2\) for faktorene. Den tar alle priser som gitte (fullkommen konkurranse).</p>
\[\pi=p\,f(x_1,x_2)-w_1x_1-w_2x_2 .\]
<h3>Kort sikt: én faktor fast</h3>
<p>Med \(x_2=\bar x_2\) fast:</p>
\[\frac{d\pi}{dx_1}=p\,f_1'(x_1,\bar x_2)-w_1=0\quad\Longrightarrow\quad p\cdot MP_1=w_1 .\]
<p><b>Verdien av grenseproduktet</b> skal være lik faktorprisen. Hvis en ekstra arbeidstime produserer varer verdt mer enn lønna, bør bedriften ansette mer. Avtakende \(MP_1\) sørger for at det finnes et optimum.</p>
<h3>Lang sikt: begge faktorer fri</h3>
\[p\,f_1'=w_1,\qquad p\,f_2'=w_2 .\]
<p>Del dem på hverandre: \(MTSB=w_1/w_2\). Profittmaksimering innebærer altså kostnadsminimering (seminar 5, oppg. 1): bedriften produserer \(y\) på den billigste måten.</p>
<h3>Isoprofittlinjer</h3>
<p>Med én faktor: \(\pi=py-w_1x_1\) gir \(y=\frac\pi p+\frac{w_1}px_1\). Linjer med helning \(w_1/p\). Bedriften velger punktet på produktfunksjonen som ligger på den høyeste isoprofittlinjen, der \(f'(x_1)=w_1/p\).</p>
<h3>Faktoretterspørsel og tilbud</h3>
<p>Løsningen \(x_1(p,w_1,w_2)\), \(x_2(p,w_1,w_2)\) er <b>faktoretterspørslene</b>, og \(y(p,w_1,w_2)=f(x_1,x_2)\) er <b>tilbudsfunksjonen</b>. Egenskaper som alltid holder:</p>
<ul><li>Homogene av grad 0 i \((p,w_1,w_2)\): dobles alle priser, endres ingenting.</li><li>Faktoretterspørselen faller i egen pris: \(\partial x_i/\partial w_i\le0\).</li><li>Tilbudet stiger i produktprisen: \(\partial y/\partial p\ge0\).</li></ul>
<p>De to siste følger av <b>WAPM</b> (svak aksiom om profittmaksimering): ved to ulike prissett \((p,w)\) og \((p',w')\) må bedriften ha valgt minst like lønnsomt som det andre valget ville gitt. Legg sammen ulikhetene og få \(\Delta p\Delta y-\Delta w\Delta x\ge0\). Endres bare \(p\), gir det \(\Delta p\Delta y\ge0\).</p>
<h3>Hva skjer med konstant skalaavkastning?</h3>
<p>Hvis \(f\) har konstant skalaavkastning og profitten er positiv ved noen \((x_1,x_2)\), kan bedriften doble alt og doble profitten. Da finnes det ikke noe maksimum. Hvis profitten er negativ, produserer den null. Den eneste mulige likevekten er <b>null profitt</b>, og da er størrelsen på bedriften ubestemt. Seminar 4 (oppg. 3) viser at med \(\alpha>1\) bryter hele rammeverket sammen: bedriften vil produsere uendelig mye. Konkurranse med konstant skalaavkastning drøftes derfor på markedsnivå (modul 8): prisen blir lik enhetskostnaden.</p>

<h2>Fordypning C: Hvorfor er profitten høy i noen norske bransjer? (seminar 5)</h2>
<p>I fullkommen konkurranse med fri etablering går profitten mot null på lang sikt (modul 8). Varig høy profitt krever at noe hindrer konkurranse:</p>
<ul><li><b>Grunnrente</b>: knappe naturressurser (petroleum, fossefall, oppdrettskonsesjoner). Avkastningen tilfaller den som har ressursen.</li>
<li><b>Naturlige monopoler</b>: strømnett, jernbane. Store faste kostnader gjør det billigst med én aktør.</li>
<li><b>Etableringshindringer</b>: konsesjoner, store investeringer, lojalitet til merkevarer.</li>
<li><b>Markedsmakt og oligopol</b>: dagligvarehandelen (Coop, Norgesgruppen, Rema).</li></ul>

<h2>Vanlige feil i modul 6</h2>
<ul>
<li>Å blande avtakende grenseprodukt og avtakende skalaavkastning.</li>
<li>Å glemme \(p\) i \(p\cdot MP=w\).</li>
<li>Å sette opp profittmaksimering med konstant skalaavkastning og tro at FOB gir et unikt svar.</li>
<li>Å glemme å kontrollere andreordensbetingelsen (avtakende \(MP\)).</li>
<li>Å tro at MTSB har noe med preferanser å gjøre: den er rent teknisk.</li>
</ul>`;

M.examples+=SR`
<h2>Eksempel 4: Én faktor (seminar 4, oppg. 1)</h2>
<p>\(x=N^\alpha\), \(0\lt\alpha\lt 1\). \(\pi=pN^\alpha-wN\). FOB: \(p\alpha N^{\alpha-1}=w\Rightarrow N=\left(\frac{p\alpha}w\right)^{\frac1{1-\alpha}}\). Tilbud: \(x=\left(\frac{p\alpha}w\right)^{\frac\alpha{1-\alpha}}\). Tilbudet stiger i \(p\) og faller i \(w\). Med \(\alpha=0.5\), \(p=10\), \(w=1\): \(N=25\), \(x=5\), \(\pi=50-25=25\).</p>

<h2>Eksempel 5: To faktorer (seminar 4, oppg. 2: Emma)</h2>
<p>\(f=(x_1x_2)^{1/3}\), priser \(p_y,p_1,p_2\). FOB: \(\frac{p_y}{3}x_1^{-2/3}x_2^{1/3}=p_1\) og \(\frac{p_y}{3}x_1^{1/3}x_2^{-2/3}=p_2\). Del: \(x_2/x_1=p_1/p_2\). Merk at \(p_1x_1=p_2x_2=\frac{p_y y}{3}\). Løsning: \(x_1=\frac{p_y^3}{27p_1^2p_2}\), \(x_2=\frac{p_y^3}{27p_1p_2^2}\), \(y=\frac{p_y^2}{9p_1p_2}\), \(\pi=\frac{p_y^3}{27p_1p_2}\).</p>
<p>Kontroll av \(\pi\): inntekt \(p_yy=\frac{p_y^3}{9p_1p_2}\), kostnad \(2\cdot\frac{p_y^3}{27p_1p_2}\), differanse \(\frac{p_y^3}{27p_1p_2}\). ✓</p>

<h2>Eksempel 6: Lineære isokvanter (seminar 4, oppg. 3)</h2>
<p>\(f=(x_1+x_2)^{2/3}\), \(w_1\lt w_2\). Faktorene er perfekte substitutter, så bedriften bruker bare den billigste. Med \(X=x_1\): \(\max p X^{2/3}-w_1X\) gir \(X=\left(\frac{2p}{3w_1}\right)^3\), \(y=\left(\frac{2p}{3w_1}\right)^2\).</p>`;

M.quiz.push(
{q:SR`\(f=L^{0.5}K^{0.5}\). Hva slags grenseprodukt og skalaavkastning?`,opts:['Avtakende grenseprodukt, konstant skalaavkastning','Konstant grenseprodukt, konstant skalaavkastning','Avtakende grenseprodukt, avtakende skalaavkastning','Tiltakende skalaavkastning'],a:0,expl:'Eksponentene er hver under 1 (avtakende MP), men summerer til 1 (CRS).'},
{q:'Hva sier betingelsen p·MP_L = w?',opts:['Verdien av det en ekstra arbeidstime produserer, skal være lik lønna','Grenseproduktet er lik lønna','Prisen er lik lønna','Profitten er null'],a:0,expl:'Hvis verdien av grenseproduktet var høyere enn lønna, ville det lønne seg å ansette mer.'},
{q:'Hvorfor finnes det ikke noe profittmaksimum med konstant skalaavkastning og positiv profitt?',opts:['Bedriften kan doble alt og doble profitten','Fordi grenseproduktet er konstant','Fordi prisen faller','Fordi kostnadene er null'],a:0,expl:'π(tx) = tπ(x). Hvis π > 0 vil bedriften vokse uendelig.'},
{q:'Hva sier WAPM om tilbudskurven?',opts:['Den kan ikke helle nedover','Den er alltid vertikal','Den er alltid horisontal','Den heller nedover'],a:0,expl:'Fra Δp·Δy ≥ 0 når faktorprisene er uendret.'},
{q:'Isokvantene er rette linjer. Hva betyr det?',opts:['Faktorene er perfekte substitutter i produksjonen','Faste proporsjoner','Konstant skalaavkastning','Avtakende grenseprodukt'],a:0,expl:'MTSB er konstant: én enhet av faktor 1 kan alltid erstatte samme mengde av faktor 2.'},
{q:'Hvilken av disse er IKKE en kilde til varig høy profitt?',opts:['Fri etablering','Grunnrente fra en naturressurs','Konsesjoner','Markedsmakt'],a:0,expl:'Fri etablering driver profitten mot null.'},
{q:SR`\(y=\sqrt N\), \(p=8\), \(w=2\). Hvor mye arbeid?`,opts:['4','16','2','8'],a:0,expl:SR`\(8\cdot\frac1{2\sqrt N}=2\Rightarrow\sqrt N=2\Rightarrow N=4\).`},
{q:'Alle priser (p, w₁, w₂) dobles. Hva skjer med faktoretterspørselen?',opts:['Ingenting','Den dobles','Den halveres','Den firedobles'],a:0,expl:'Profitten dobles, men det profittmaksimerende valget er det samme.'}
);

M.exercises.push(
{id:'m06x1',level:2,title:'Kortsiktig profittmaksimering med figur',src:'Ny oppgave i eksamensstil',
q:SR`<p>En kaffebar har \(y=10\sqrt L\) kopper per dag, der \(L\) er arbeidstimer. Kaffen selges for \(p=40\), og lønna er \(w=200\).</p><ol type="a"><li>Sett opp profittmaksimeringsproblemet og vis betingelsen for optimum.</li><li>Finn optimal \(L\), \(y\) og profitt (før faste kostnader).</li><li>Illustrer med isoprofittlinjer.</li><li>Lønna stiger til 250. Hva skjer?</li></ol>`,
sol:SR`<p><b>a)</b> \(\max_L 40\cdot10\sqrt L-200L\). FOB: \(400\cdot\frac1{2\sqrt L}=200\), dvs. \(p\cdot MP_L=w\).</p><p><b>b)</b> \(\frac{200}{\sqrt L}=200\Rightarrow L=1\), \(y=10\), \(\pi=400-200=200\).</p><p><b>c)</b> \(L\) horisontalt, \(y\) vertikalt. Produktfunksjonen er konkav. Isoprofittlinjer \(y=\frac{\pi}{40}+5L\) med helning \(w/p=5\). Optimum der linjen med høyest skjæring tangerer \(y=10\sqrt L\). Helningen til \(10\sqrt L\) i \(L=1\) er \(5\). ✓</p><p><b>d)</b> \(\frac{200}{\sqrt L}=250\Rightarrow L=0.64\), \(y=8\), \(\pi=320-160=160\). Isoprofittlinjene blir brattere, og tangeringspunktet flytter seg til venstre.</p>`},
{id:'m06x2',level:3,title:'Faktoretterspørsel og tilbud (Emma, seminar 4)',src:'Basert på seminar 4 (V26)',
q:SR`<p>\(f(x_1,x_2)=x_1^{1/4}x_2^{1/4}\), priser \(p\), \(w_1\), \(w_2\).</p><ol type="a"><li>Finn grenseproduktene og vis at de er avtakende.</li><li>Hva slags skalaavkastning har teknologien?</li><li>Finn faktoretterspørslene og tilbudsfunksjonen.</li><li>Vis at \(x_1\) faller i \(w_1\) og at \(y\) stiger i \(p\).</li></ol>`,
sol:SR`<p><b>a)</b> \(MP_1=\frac14x_1^{-3/4}x_2^{1/4}\), avtakende i \(x_1\) (eksponent \(-3/4\)).</p><p><b>b)</b> \(1/4+1/4=1/2\lt 1\): avtakende.</p><p><b>c)</b> FOB: \(\frac p4y=w_1x_1\), \(\frac p4y=w_2x_2\). Så \(x_2=\frac{w_1}{w_2}x_1\). \(y=x_1^{1/2}(w_1/w_2)^{1/4}\). Fra første FOB: \(\frac p4x_1^{1/2}(w_1/w_2)^{1/4}=w_1x_1\Rightarrow x_1^{1/2}=\frac{p}{4w_1}(w_1/w_2)^{1/4}=\frac{p}{4w_1^{3/4}w_2^{1/4}}\). \(x_1=\frac{p^2}{16w_1^{3/2}w_2^{1/2}}\), \(x_2=\frac{p^2}{16w_1^{1/2}w_2^{3/2}}\), \(y=\frac{p}{4\sqrt{w_1w_2}}\).</p><p><b>d)</b> \(x_1\propto w_1^{-3/2}\): fallende. \(y\propto p\): stigende. Begge homogene av grad 0: \(\frac{(tp)^2}{16(tw_1)^{3/2}(tw_2)^{1/2}}=x_1\). ✓</p>`},
{id:'m06x3',level:2,title:'Skalaavkastning',src:'Ny oppgave i eksamensstil',
q:SR`<p>Avgjør skalaavkastning og om grenseproduktet av \(x_1\) er avtakende for</p><ol type="a"><li>\(f=3x_1^{0.4}x_2^{0.8}\)</li><li>\(f=\min\{2x_1,x_2\}\)</li><li>\(f=x_1+\sqrt{x_2}\)</li><li>\(f=(x_1^{0.5}+x_2^{0.5})^2\)</li></ol>`,
sol:SR`<p><b>a)</b> \(0.4+0.8=1.2\): tiltakende. \(MP_1\propto x_1^{-0.6}\): avtakende. Viser at tiltakende skalaavkastning og avtakende grenseprodukt kan gå sammen.</p><p><b>b)</b> \(\min\{2tx_1,tx_2\}=t\min\{2x_1,x_2\}\): konstant. \(MP_1\) er 2 eller 0 (ikke glatt).</p><p><b>c)</b> \(tx_1+\sqrt{t}\sqrt{x_2}\lt t(x_1+\sqrt{x_2})\) for \(t>1\): avtakende. \(MP_1=1\): konstant.</p><p><b>d)</b> \((\sqrt t\sqrt{x_1}+\sqrt t\sqrt{x_2})^2=t(\ldots)^2\): konstant. \(MP_1=(\sqrt{x_1}+\sqrt{x_2})/\sqrt{x_1}=1+\sqrt{x_2/x_1}\): avtakende.</p>`},
{id:'m06x4',level:3,title:'Perfekte substitutter i produksjon (seminar 4, oppg. 3)',src:'Basert på seminar 4 (V26)',
q:SR`<p>\(f=(x_1+x_2)^{\alpha}\), \(w_1=2\), \(w_2=3\), \(p\).</p><ol type="a"><li>Vis at isokvantene er rette linjer for alle \(\alpha\).</li><li>Finn profittmaksimum for \(\alpha=2/3\).</li><li>Hva skjer for \(\alpha=1\) og \(\alpha>1\)?</li></ol>`,
sol:SR`<p><b>a)</b> \(f=\bar y\iff x_1+x_2=\bar y^{1/\alpha}\). Rette linjer med helning \(-1\).</p><p><b>b)</b> Bare faktor 1 brukes (billigst). \(\max p x_1^{2/3}-2x_1\): \(\frac23px_1^{-1/3}=2\Rightarrow x_1=\left(\frac p3\right)^3\). \(y=\left(\frac p3\right)^2\). \(\pi=p\frac{p^2}9-2\frac{p^3}{27}=\frac{p^3}{27}\).</p><p><b>c)</b> \(\alpha=1\): \(\pi=(p-2)x_1\). Hvis \(p>2\), uendelig produksjon; hvis \(p\lt 2\), null; hvis \(p=2\), ubestemt. \(\alpha>1\): \(\pi\) er konveks i \(x_1\), så FOB gir et minimum. Bedriften vil produsere uendelig mye. Rammeverket med prisfast bedrift bryter sammen.</p>`},
{id:'m06x5',level:1,title:'Isokvant og MTSB',src:'Ny oppgave i eksamensstil',
q:SR`<p>\(f=L^{0.25}K^{0.75}\).</p><ol type="a"><li>Finn MTSB.</li><li>Hvor mye kapital kan bedriften ta bort i punktet \((L,K)=(16,16)\) hvis den øker \(L\) med én enhet og holder \(y\) konstant?</li><li>Hvorfor faller MTSB langs isokvanten?</li></ol>`,
sol:SR`<p><b>a)</b> \(MTSB=\frac{0.25K}{0.75L}=\frac{K}{3L}\).</p><p><b>b)</b> I \((16,16)\): \(1/3\) enhet kapital.</p><p><b>c)</b> Når bedriften bruker mer arbeid og mindre kapital, blir arbeid relativt mindre produktivt og kapital relativt mer: hver ekstra arbeidstime erstatter mindre kapital.</p>`},
{id:'m06x6',level:3,title:'WAPM',src:'Varian kap. 20',
q:SR`<p>En bedrift observeres ved to prissett:</p><table class="t"><tr><th></th><th>p</th><th>w</th><th>y</th><th>L</th></tr><tr><td>År 1</td><td>10</td><td>5</td><td>100</td><td>80</td></tr><tr><td>År 2</td><td>10</td><td>6</td><td>90</td><td>85</td></tr></table><p>a) Er dataene forenlige med profittmaksimering?</p><p>b) Hva sier WAPM generelt om sammenhengen mellom \(w\) og \(L\)?</p>`,
sol:SR`<p><b>a)</b> År 1: valgt \(\pi=1000-400=600\). Alternativt valg (år 2) ved år 1-priser: \(900-425=475\). OK. År 2: valgt \(900-510=390\). Alternativt: \(1000-480=520>390\). Bedriften kunne fått høyere profitt i år 2 ved å velge år 1-planen. Ikke forenlig med profittmaksimering (gitt samme teknologi).</p><p><b>b)</b> Fra WAPM: \(\Delta p\Delta y-\Delta w\Delta L\ge0\). Med \(\Delta p=0\): \(\Delta w\Delta L\le0\). Høyere lønn kan ikke gi mer arbeid. I dataene øker både \(w\) og \(L\), som bryter med dette.</p>`},
{id:'m06x7',level:2,title:'Profitt og nedleggelse på kort sikt',src:'Basert på utsatt eksamen V26, oppgave 2',
q:SR`<p>På kort sikt er kapitalen fast, \(\bar x_1=4\), og \(y=\bar x_1^{0.5}x_2^{0.5}\). Kapitalen koster \(w_1=10\) per enhet uansett om bedriften produserer. Arbeid koster \(w_2=1\).</p><ol type="a"><li>Vis at \(p\,f_2'=w_2\) i optimum og finn \(x_2\) og \(y\) som funksjon av \(p\).</li><li>Finn profitten. Ved hvilken pris er den null?</li><li>Bør bedriften produsere når profitten er negativ?</li></ol>`,
sol:SR`<p><b>a)</b> \(y=2\sqrt{x_2}\). \(\pi=2p\sqrt{x_2}-x_2-40\). FOB: \(\frac p{\sqrt{x_2}}=1\Rightarrow x_2=p^2\), \(y=2p\).</p><p><b>b)</b> \(\pi=2p^2-p^2-40=p^2-40\). Null ved \(p=\sqrt{40}=6.32\).</p><p><b>c)</b> Ja. Kapitalkostnaden på 40 er uunngåelig på kort sikt. Driftsresultatet \(p^2\) er positivt for alle \(p>0\), så det lønner seg å produsere. På lang sikt, når kapitalen kan avvikles, vil bedriften legge ned hvis \(p\lt 6.32\).</p>`},
{id:'m06x8',level:4,title:'Profittfunksjonen og Hotellings lemma',src:'Ekstra fordypning',
q:SR`<p>Fra Eksempel 4: med \(x=N^{0.5}\) er \(\pi(p,w)=\frac{p^2}{4w}\).</p><ol type="a"><li>Vis at \(\partial\pi/\partial p\) er tilbudet og at \(-\partial\pi/\partial w\) er faktoretterspørselen.</li><li>Gi en intuitiv forklaring.</li></ol>`,
sol:SR`<p><b>a)</b> \(\partial\pi/\partial p=\frac p{2w}\). Tilbud: \(N=(p/2w)^2\), \(x=p/2w\). ✓ \(-\partial\pi/\partial w=\frac{p^2}{4w^2}=N\). ✓</p><p><b>b)</b> Når \(p\) øker med en krone, øker profitten først og fremst med det som allerede produseres (\(x\)). Tilpasningen av produksjonen har bare en andreordenseffekt fordi bedriften allerede var i optimum (enveloppteoremet). Tilsvarende for \(w\).</p>`}
);}
