MIKRO.ext2('m06',{
d:{
'1.':String.raw`<p><b>Produktfunksjonen</b> \(y=f(x_1,x_2)\) gir den største produksjonen som er mulig med innsats \(x_1\) og \(x_2\). Den er teknologiens «grense».</p>
<ul><li><b>Grenseproduktet</b> \(MP_i=\partial f/\partial x_i\): ekstra produksjon av én enhet til av faktor \(i\), mens den andre holdes fast.</li>
<li><b>Isokvanten</b> er alle kombinasjoner som gir samme \(y\). Den er bedriftens motstykke til indifferenskurven, men her har tallet mening: 100 enheter er dobbelt så mye som 50.</li>
<li><b>MTSB</b> (marginal teknisk substitusjonsbrøk) \(=MP_1/MP_2\): hvor mye av faktor 2 som kan erstattes av én enhet faktor 1 med samme produksjon.</li></ul>
<p><b>Avtagende grenseprodukt</b> (fast \(x_2\)) og <b>avtagende MTSB</b> (langs isokvanten) er to forskjellige ting. Det første handler om å øke én faktor alene, det andre om å bytte mellom faktorer.</p>`,
'2.':String.raw`<p><b>Skalautbytte</b> sier hva som skjer når <i>alle</i> faktorer skaleres med \(t\gt1\):</p>
<ul><li>Konstant: \(f(tx_1,tx_2)=tf(x_1,x_2)\). Doble alt gir dobbelt så mye.</li>
<li>Økende: \(f(tx)\gt tf(x)\).</li>
<li>Avtagende: \(f(tx)\lt tf(x)\).</li></ul>
<p>For Cobb–Douglas \(x_1^ax_2^b\) er skalautbyttet bestemt av \(a+b\): lik 1 konstant, over 1 økende, under 1 avtagende.</p>
<p><b>Viktig skille:</b> Avtagende grenseprodukt for hver faktor er forenlig med konstant skalautbytte. \(\sqrt{x_1x_2}\) har begge.</p>`,
'3.':String.raw`<p><b>Problemet:</b> \(\max\ pf(x_1,x_2)-w_1x_1-w_2x_2\). Førsteordensbetingelsene: \(p\,MP_i=w_i\). Verdien av grenseproduktet er lik faktorprisen.</p>
<p><b>Tolkning:</b> Ansetter du én time til, får du \(MP_1\) enheter mer, som selges for \(p\). Det koster \(w_1\). Så lenge \(pMP_1\gt w_1\), lønner det seg å ansette mer. Med avtagende grenseprodukt faller \(pMP_1\) til den treffer \(w_1\).</p>
<p><b>Faktoretterspørselen</b> er løsningen \(x_i(p,w_1,w_2)\). Tilbudet er \(y=f(x_1^*,x_2^*)\).</p>`,
'4.':String.raw`<p><b>Andreordensbetingelser:</b> Profittfunksjonen må være konkav i optimum. Med én faktor: \(f''\lt0\). Med to faktorer må i tillegg \(f_{11}f_{22}-f_{12}^2\gt0\).</p>
<p><b>Hvorfor feiler profittmaksimering med konstant skalautbytte?</b> Hvis profitten er positiv i et punkt, gir dobbelt så mye av alt dobbel profitt. Da finnes det ikke noe maksimum. Med konstant skalautbytte og fullkommen konkurranse må profitten derfor være null i likevekt, og produksjonsnivået er ubestemt for den enkelte bedrift. Med økende skalautbytte finnes heller ikke noe maksimum ved prisfast kvantum.</p>`,
'5.':String.raw`<p><b>Kort sikt:</b> Minst én faktor er fast, typisk kapital \(\bar x_2\). Bedriften velger bare \(x_1\): \(pMP_1(x_1,\bar x_2)=w_1\). Faste kostnader påvirker ikke valget, men påvirker profitten.</p>
<p><b>Lang sikt:</b> Alle faktorer kan tilpasses. Profitten på lang sikt er alltid minst like høy som på kort sikt, fordi den korte løsningen er mulig også på lang sikt (Le Chateliers prinsipp). Derfor reagerer bedriften mer på prisendringer på lang sikt.</p>`,
'6.':String.raw`<p><b>Profittfunksjonen</b> \(\pi(p,w)\) er maksimal profitt som funksjon av prisene. Hotellings lemma sier:</p>
<ul><li>\(\partial\pi/\partial p=y^*\): tilbudet.</li>
<li>\(\partial\pi/\partial w_i=-x_i^*\): minus faktoretterspørselen.</li></ul>
<p><b>Hvorfor?</b> Envelope-teoremet: Når prisen endres litt, er den direkte effekten på profitten \(y\,dp\). Den indirekte effekten via omtilpasning er null, fordi bedriften allerede var i optimum (førsteordensbetingelsene er null).</p>`,
'7.':String.raw`<p><b>Grunnrente er avkastning på en knapp naturressurs.</b> Vannfall, fiskebestander og olje gir inntekter langt over vanlig avkastning på kapital og arbeid, fordi tilgangen er begrenset av naturen. Overskuddet kan beskattes uten å endre produksjonsbeslutningene, så lenge skatten bare treffer overskuddet (nøytral skatt).</p>
<p><b>Sammenheng med profittmaksimering:</b> Med en fast ressurs og avtagende skalautbytte i de variable faktorene blir profitten positiv. Den positive profitten er «leie» til den faste faktoren.</p>`
},
c:{
'1.':[
[String.raw`\(f=x_1^{0.5}x_2^{0.5}\). Hva er \(MP_1\) i (4, 9)?`,String.raw`\(MP_1=0{,}5\sqrt{x_2/x_1}=0{,}5\cdot3/2=0{,}75\).`],
[String.raw`Finn MTSB for \(f=x_1^{0.3}x_2^{0.6}\).`,String.raw`\(MP_1/MP_2=\frac{0.3x_2}{0.6x_1}=\frac{x_2}{2x_1}\).`],
[String.raw`Hvorfor har tallet på isokvanten mening, men ikke tallet på indifferenskurven?`,String.raw`Produksjon måles i fysiske enheter, så 100 er dobbelt så mye som 50. Nytte er ordinal: bare rekkefølgen betyr noe.`]
],
'2.':[
[String.raw`Hvilket skalautbytte har \(f=x_1^{0.4}x_2^{0.4}\)?`,String.raw`Avtagende: \(0{,}4+0{,}4=0{,}8\lt1\).`],
[String.raw`\(f=x_1+2x_2\). Hvilket skalautbytte?`,String.raw`Konstant: \(f(tx_1,tx_2)=t(x_1+2x_2)\).`],
[String.raw`Kan en funksjon ha avtagende grenseprodukter og økende skalautbytte?`,String.raw`Ja. \(x_1^{0.6}x_2^{0.6}\): hver eksponent under 1 gir avtagende grenseprodukt, men summen 1,2 gir økende skalautbytte.`]
],
'3.':[
[String.raw`\(f=4\sqrt{x}\), \(p=10\), \(w=5\). Finn optimal \(x\).`,String.raw`\(10\cdot2/\sqrt x=5\Rightarrow\sqrt x=4\Rightarrow x=16\). \(y=16\), profitt \(160-80=80\).`],
[String.raw`Tolk \(pMP_1\gt w_1\).`,String.raw`Én enhet til av faktor 1 gir mer inntekt enn den koster. Bedriften bør bruke mer.`]
],
'4.':[
[String.raw`Hvorfor finnes det ingen profittmaksimerende produksjon med konstant skalautbytte og positiv profitt?`,String.raw`Fordi dobling av alt dobler profitten. Da kan profitten alltid økes ved å bli større.`]
],
'5.':[
[String.raw`Påvirker en fast kostnad valget av \(x_1\) på kort sikt?`,String.raw`Nei. Den faller bort når du deriverer. Den påvirker bare om bedriften vil være i markedet på lang sikt.`],
[String.raw`Hvorfor er lang-sikt-profitten minst like høy som kort-sikt-profitten?`,String.raw`Den kortsiktige løsningen er et av alternativene på lang sikt. Med flere valgmuligheter kan bedriften aldri gjøre det verre.`]
],
'6.':[
[String.raw`\(\pi(p,w)=p^2/(4w)\). Finn tilbud og faktoretterspørsel.`,String.raw`\(y=\partial\pi/\partial p=p/(2w)\). \(x=-\partial\pi/\partial w=p^2/(4w^2)\).`]
],
'7.':[
[String.raw`Hvorfor endrer ikke en ren grunnrenteskatt produksjonen?`,String.raw`Den tar en fast andel av overskuddet. Det som maksimerer overskuddet før skatt, maksimerer det også etter skatt.`]
]
},
quiz:[
{q:String.raw`\(f=x_1^{0.5}x_2^{0.5}\). Skalautbyttet er …`,opts:['konstant','økende','avtagende','uviss'],a:0,expl:'Eksponentene summerer til 1.'},
{q:String.raw`\(f=10x^{0.5}\), \(p=2\), \(w=1\). Optimal \(x\)?`,opts:['100','10','25','50'],a:0,expl:String.raw`\(2\cdot5/\sqrt x=1\Rightarrow\sqrt x=10\Rightarrow x=100\).`},
{q:'Hva sier Hotellings lemma?',opts:['Den deriverte av profittfunksjonen mht. produktprisen er tilbudet','Profitten er null i likevekt','Kostnaden er minimert når MTSB = prisforholdet','Faktorprisene er lik grenseproduktet'],a:0,expl:String.raw`\(\partial\pi/\partial p=y^*\) (envelope-teoremet).`},
{q:'Hva er forskjellen på MTSB og MSB?',opts:['MTSB gjelder innsatsfaktorer i produksjon, MSB goder i konsum','De er det samme','MTSB er alltid konstant','MSB har kardinal tolkning'],a:0,expl:'Begge er forholdet mellom marginale bidrag, men i ulike problemer.'},
{q:'Lønnen øker. Hva skjer med arbeidsetterspørselen til en profittmaksimerende bedrift (én faktor, avtagende MP)?',opts:['Den faller','Den øker','Den er uendret','Uviss'],a:0,expl:String.raw`\(pMP(x)=w\). Høyere \(w\) krever høyere MP, som betyr lavere \(x\).`},
{q:String.raw`Hvilken \(f\) har økende skalautbytte?`,opts:[String.raw`\(x_1^{0.7}x_2^{0.5}\)`,String.raw`\(x_1^{0.3}x_2^{0.3}\)`,String.raw`\(\sqrt{x_1x_2}\)`,String.raw`\(\min\{x_1,x_2\}\)`],a:0,expl:'0,7 + 0,5 = 1,2 > 1.'},
{q:'På kort sikt er kapitalen fast. Produktprisen stiger. Sammenlignet med lang sikt øker produksjonen …',opts:['mindre','mer','like mye','ikke i det hele tatt'],a:0,expl:'Le Chatelier: med flere faktorer å tilpasse blir reaksjonen størst på lang sikt.'},
{q:'Hva er grunnrente?',opts:['Ekstraavkastning på en knapp naturressurs','Renten på statsobligasjoner','Lønnen til grunneiere','Avkastningen på all kapital'],a:0,expl:'Grunnrente oppstår fordi tilgangen på ressursen er begrenset av naturen.'}
],
ex:[
{id:'m06y1',level:2,title:'Profittmaksimering med to faktorer',src:'Ekstra trening',q:String.raw`<p>\(f=x_1^{0.25}x_2^{0.25}\), \(p=8\), \(w_1=w_2=1\).</p><p>a) Finn optimale \(x_1\), \(x_2\), \(y\) og profitt.</p><p>b) Kontroller andreordensbetingelsen.</p>`,sol:String.raw`<p><b>a)</b> FOB: \(8\cdot0{,}25x_1^{-0.75}x_2^{0.25}=1\) og symmetrisk. Symmetri gir \(x_1=x_2=x\): \(2x^{-0.5}=1\Rightarrow x=4\). \(y=4^{0.5}=2\). Profitt \(16-8=8\).</p><p><b>b)</b> Skalautbyttet er avtagende (0,5), så profittfunksjonen er strengt konkav, og løsningen er et maksimum.</p>`},
{id:'m06y2',level:3,title:'Profittfunksjon og Hotelling',src:'Ekstra trening',q:String.raw`<p>\(f=\sqrt{x}\).</p><p>a) Finn \(x^*(p,w)\), \(y^*(p,w)\) og \(\pi(p,w)\).</p><p>b) Bekreft Hotellings lemma.</p>`,sol:String.raw`<p><b>a)</b> \(\frac{p}{2\sqrt x}=w\Rightarrow x^*=\frac{p^2}{4w^2}\). \(y^*=\frac{p}{2w}\). \(\pi=\frac{p^2}{2w}-\frac{p^2}{4w}=\frac{p^2}{4w}\).</p><p><b>b)</b> \(\partial\pi/\partial p=p/(2w)=y^*\). \(\partial\pi/\partial w=-p^2/(4w^2)=-x^*\). ✓</p>`},
{id:'m06y3',level:2,title:'Kort og lang sikt',src:'Ekstra trening',q:String.raw`<p>\(f=x_1^{1/3}x_2^{1/3}\), \(w_1=w_2=1\). På kort sikt er \(x_2=8\).</p><p>a) Finn kortsiktig tilbud \(y(p)\).</p><p>b) Finn langsiktig tilbud \(y(p)\).</p><p>c) Sammenlign ved \(p=6\) og \(p=12\).</p>`,sol:String.raw`<p><b>a)</b> \(f=2x_1^{1/3}\). FOB: \(p\cdot\frac23x_1^{-2/3}=1\Rightarrow x_1=(2p/3)^{3/2}\). \(y=2(2p/3)^{1/2}\).</p><p><b>b)</b> Symmetri: \(p\frac13x^{-1/3}=1\Rightarrow x=(p/3)^3\). \(y=x^{2/3}=(p/3)^2\).</p><p><b>c)</b> \(p=6\): kort \(2\sqrt4=4\), lang \(4\). Like (\(x_2=8\) er optimalt her). \(p=12\): kort \(2\sqrt8\approx5{,}66\), lang 16. På lang sikt reagerer tilbudet mye mer.</p>`},
{id:'m06y4',level:3,title:'Grunnrenteskatt',src:'Ekstra trening',q:String.raw`<p>Et kraftverk har \(y=10\sqrt{x}\), der \(x\) er arbeid med lønn 5, og \(p=1\).</p><p>a) Finn optimal \(x\) og profitt.</p><p>b) Staten innfører 40 % skatt på profitt. Hva skjer med \(x\)?</p><p>c) Staten innfører i stedet en skatt på 0,2 per kWh. Hva skjer?</p>`,sol:String.raw`<p><b>a)</b> \(5/\sqrt x=5\Rightarrow x=1\). \(y=10\), profitt \(10-5=5\).</p><p><b>b)</b> Profitt etter skatt \(0{,}6(10\sqrt x-5x)\). Maksimeres i samme \(x=1\). Produksjonen er uendret, staten får 2.</p><p><b>c)</b> Effektiv pris 0,8: \(0{,}8\cdot5/\sqrt x=5\Rightarrow x=0{,}64\), \(y=8\). Produksjonen faller. Stykkskatten vrir beslutningen, profittskatten gjør det ikke.</p>`},
{id:'m06y5',level:2,title:'Les isokvanter',src:'Ekstra trening',q:String.raw`<p>\(f=\min\{x_1,2x_2\}\).</p><p>a) Tegn isokvantene for \(y=10\) og \(y=20\).</p><p>b) Hva er skalautbyttet?</p><p>c) Hva er den billigste måten å lage \(y=10\) med \(w_1=w_2=1\)?</p>`,sol:String.raw`<p><b>a)</b> L-former med hjørner i (10, 5) og (20, 10).</p><p><b>b)</b> Konstant: \(\min\{tx_1,2tx_2\}=t\min\{x_1,2x_2\}\).</p><p><b>c)</b> I hjørnet: \(x_1=10\), \(x_2=5\). Kostnad 15. Faktorene brukes alltid i fast forhold.</p>`}
]
});
