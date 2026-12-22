MIKRO.ext2('m10',{
d:{
'1.':String.raw`<p><b>Produksjonsmulighetskurven (PMK)</b> viser de kombinasjonene av goder økonomien kan lage når ressursene brukes fullt og effektivt. Punkter innenfor er mulige men sløsende. Punkter utenfor er umulige.</p>
<p><b>Med ett gode (Robinson):</b> Han har \(\bar L\) timer. Fritid \(R\) og kokosnøtter \(C=f(\bar L-R)\). PMK er \(C=f(\bar L-R)\) tegnet i \((R,C)\). Med avtagende grenseprodukt er den konkav: de første timene i arbeid gir mest.</p>`,
'2.':String.raw`<p><b>MTB (marginal transformasjonsbrøk)</b> er helningen på PMK i absoluttverdi: hvor mye av det ene godet økonomien må gi opp for å lage én enhet mer av det andre. Med Robinson: én time mindre fritid gir \(f'(L)\) kokosnøtter, så \(MTB=f'(L)\).</p>
<p><b>Med to goder og én ressurs</b> \(x_1=f_1(L_1)\), \(x_2=f_2(L_2)\), \(L_1+L_2=\bar L\): \(MTB=\frac{f_2'(L_2)}{f_1'(L_1)}\). Å flytte en time fra gode 2 til gode 1 gir \(f_1'\) mer av gode 1 og koster \(f_2'\) av gode 2.</p>
<p><b>Konkav PMK</b> betyr økende MTB: jo mer du lager av gode 1, desto dyrere blir den neste enheten.</p>`,
'3.':String.raw`<p><b>Bedriften</b> ansetter arbeid til lønn \(w\) og selger til pris \(p\): \(\max pf(L)-wL\). FOB: \(pf'(L)=w\), altså \(f'(L)=w/p\). Profitten \(\pi=pf(L)-wL\) eies av Robinson.</p>
<p><b>Isoprofittlinjer</b> i \((R,C)\): \(C=\pi/p+\frac{w}{p}L\). Bedriften velger punktet på PMK som ligger på den høyeste isoprofittlinjen: der PMK har helning \(w/p\).</p>`,
'4.':String.raw`<p><b>Robinson som konsument</b> har budsjett \(pC=w(\bar L-R)+\pi\). Han velger der \(MSB_{R,C}=w/p\).</p>
<p><b>Likevekt</b>: Bedriftens tilbud av kokos er lik konsumentens etterspørsel, og arbeidstilbudet er lik arbeidsetterspørselen. Da er \(MSB=w/p=MTB\): indifferenskurven tangerer PMK. Det er nøyaktig det samme punktet Robinson ville valgt alene. Markedet løser problemet like godt som planleggeren.</p>`,
'5.':String.raw`<p><b>Planleggerproblemet:</b> \(\max u(R,C)\) gitt \(C=f(\bar L-R)\). FOB: \(MSB_{R,C}=f'(\bar L-R)=MTB\). Robinson velger det punktet på PMK som gir høyest nytte.</p>
<p><b>Sammenlign med modul 2:</b> Konsumenten møtte en rett budsjettlinje. Her er «budsjettet» PMK, som er krum. Betingelsen er den samme: helningen på indifferenskurven er lik helningen på mulighetsmengden.</p>`,
'6.':String.raw`<p><b>Robinson eier bedriften.</b> Inntekten hans er lønn pluss profitt. I likevekt er \(\pi=pC-wL\), så budsjettet \(pC=wL+\pi\) holder automatisk. Budsjettlinjen er lik bedriftens isoprofittlinje gjennom optimum, og den tangerer PMK.</p>
<p><b>Konstant skalautbytte</b> gir \(\pi=0\). Da er all inntekt lønn.</p>`,
'7.':String.raw`<p><b>Teoremet med produksjon:</b> En konkurranselikevekt er Pareto-effektiv også med produksjon. Tre betingelser holder samtidig:</p>
<ul><li>Konsumenter: \(MSB=p_1/p_2\) (effektivt konsum).</li>
<li>Bedrifter: \(MTB=p_1/p_2\) (effektiv produksjon).</li>
<li>Derfor \(MSB=MTB\) (effektiv sammensetning: riktig mengde av hvert gode).</li></ul>
<p><b>Når feiler det?</b> Når prisene ikke reflekterer de sanne kostnadene eller verdiene: eksternaliteter, skatter som skiller forbruker- og produsentpris, markedsmakt. Modul 12 handler om dette.</p>`
},
c:{
'1.':[
[String.raw`\(\bar L=16\), \(C=4\sqrt{L}\). Hvor mye kokos får han med 9 timer arbeid?`,String.raw`\(4\cdot3=12\). Fritid \(R=7\).`],
[String.raw`Hvorfor er PMK konkav med avtagende grenseprodukt?`,String.raw`Hver ekstra time arbeid gir mindre ekstra kokos, så det koster stadig mer fritid å få én kokos til.`]
],
'2.':[
[String.raw`\(C=4\sqrt L\). Hva er MTB ved \(L=4\)?`,String.raw`\(f'(L)=2/\sqrt L=1\). Én time fritid kan byttes mot én kokos.`],
[String.raw`\(x_1=2L_1\), \(x_2=L_2\), \(\bar L=10\). Hva er MTB?`,String.raw`\(f_2'/f_1'=1/2\). Konstant: PMK er en rett linje fra (20, 0) til (0, 10).`]
],
'3.':[
[String.raw`\(f=4\sqrt L\), \(p=1\), \(w=1\). Hvor mye arbeid etterspør bedriften?`,String.raw`\(2/\sqrt L=1\Rightarrow L=4\). \(C=8\), profitt \(8-4=4\).`]
],
'4.':[
[String.raw`Hvorfor er likevekten identisk med Robinsons eget valg?`,String.raw`Både bedrift og konsument tilpasser seg samme prisforhold \(w/p\), så \(MSB=w/p=MTB\), som er planleggerens betingelse.`]
],
'5.':[
[String.raw`\(u=\ln R+\ln C\), \(C=\bar L-R\) (lineær PMK, \(\bar L=24\)). Finn optimum.`,String.raw`\(MSB=C/R=1\Rightarrow C=R=12\).`]
],
'6.':[
[String.raw`Med \(f=4\sqrt L\), \(w=p=1\): Hva er Robinsons inntekt?`,String.raw`Lønn \(wL\) pluss profitt 4. Budsjett: \(C=L+4\). Ved \(L=4\) er \(C=8\). ✓`]
],
'7.':[
[String.raw`En skatt gjør at konsumentprisen er høyere enn produsentprisen. Hva skjer med MSB og MTB?`,String.raw`\(MSB\) blir lik konsumentprisforholdet, \(MTB\) lik produsentprisforholdet. De er ikke lenger like, så likevekten er ikke effektiv.`]
]
},
quiz:[
{q:'MTB er …',opts:['helningen på produksjonsmulighetskurven','helningen på indifferenskurven','prisforholdet alltid','grenseproduktet av kapital'],a:0,expl:'Den viser hvor mye av ett gode som må ofres for mer av det andre.'},
{q:'Effektiv produksjon og konsum med én konsument krever …',opts:['MSB = MTB','MSB = 1','MTB = 0','w = p'],a:0,expl:'Indifferenskurven må tangere PMK.'},
{q:String.raw`\(f=6\sqrt L\), \(p=1\), \(w=3\). Arbeidsetterspørselen er …`,opts:['1','2','4','9'],a:0,expl:String.raw`\(3/\sqrt L=3\Rightarrow L=1\).`},
{q:'Med konstant skalautbytte er profitten i likevekt …',opts:['null','positiv','negativ','uendelig'],a:0,expl:'Inntektene går fullt ut til faktorene.'},
{q:'Hvorfor er PMK typisk konkav?',opts:['Avtagende grenseprodukt','Konvekse preferanser','Fallende priser','Konstant skalautbytte'],a:0,expl:'Det blir stadig dyrere å produsere mer av ett gode.'},
{q:'Første velferdsteorem med produksjon krever blant annet …',opts:['at bedrifter og konsumenter møter samme priser','at alle har like preferanser','at staten planlegger','at profitten er null'],a:0,expl:'Da blir MSB og MTB satt lik det samme prisforholdet.'},
{q:String.raw`Robinson har \(u=R\,C\) og \(C=24-R\). Optimal fritid er …`,opts:['12','8','16','24'],a:0,expl:String.raw`\(MSB=C/R=1\Rightarrow C=R\), \(R=12\).`},
{q:'Hvem eier bedriften i Robinson-modellen?',opts:['Robinson selv','Staten','Fredag','Ingen'],a:0,expl:'Profitten er en del av inntekten hans.'}
],
ex:[
{id:'m10y1',level:2,title:'Robinson alene',src:'Ekstra trening',q:String.raw`<p>\(u=\ln R+\ln C\), \(C=2\sqrt L\), \(\bar L=12\).</p><p>a) Skriv planleggerproblemet.</p><p>b) Finn optimal \(L\), \(R\) og \(C\).</p>`,sol:String.raw`<p><b>a)</b> \(\max \ln R+\ln(2\sqrt{12-R})\).</p><p><b>b)</b> \(\ln C=\ln2+\frac12\ln L\). FOB i \(L\): \(-\frac{1}{12-L}+\frac{1}{2L}=0\Rightarrow 2L=12-L\Rightarrow L=4\). \(R=8\), \(C=4\). Sjekk: \(MSB=C/R=0{,}5\), \(MTB=1/\sqrt4=0{,}5\). ✓</p>`},
{id:'m10y2',level:3,title:'Desentralisering',src:'Ekstra trening',q:String.raw`<p>Samme økonomi som forrige oppgave. Sett \(p=1\).</p><p>a) Finn \(w\) som gir samme løsning i markedet.</p><p>b) Finn profitten og vis at Robinsons budsjett holder.</p>`,sol:String.raw`<p><b>a)</b> Bedriften: \(1/\sqrt L=w\). Med \(L=4\): \(w=0{,}5\).</p><p><b>b)</b> \(\pi=4-0{,}5\cdot4=2\). Budsjett: \(C=wL+\pi=2+2=4\). ✓ Konsumentens valg med full inntekt \(0{,}5\cdot12+2=8\): halvparten på fritid gir \(0{,}5R=4\Rightarrow R=8\). ✓</p>`},
{id:'m10y3',level:2,title:'PMK med to goder',src:'Ekstra trening',q:String.raw`<p>\(x_1=\sqrt{L_1}\), \(x_2=\sqrt{L_2}\), \(L_1+L_2=100\).</p><p>a) Finn PMK.</p><p>b) Finn MTB ved \(x_1=x_2\).</p>`,sol:String.raw`<p><b>a)</b> \(x_1^2+x_2^2=100\): en kvartsirkel med radius 10.</p><p><b>b)</b> \(MTB=x_1/x_2=1\) når de er like.</p>`},
{id:'m10y4',level:3,title:'Robinson og Fredag (spesialisering)',src:'Ekstra trening',q:String.raw`<p>Robinson kan lage 4 fisk eller 2 kokos per time. Fredag kan lage 1 fisk eller 1 kokos per time. Begge har 10 timer.</p><p>a) Hvem har komparativt fortrinn i hva?</p><p>b) Tegn den felles PMK.</p>`,sol:String.raw`<p><b>a)</b> Alternativkostnad for én kokos: Robinson 2 fisk, Fredag 1 fisk. Fredag har komparativt fortrinn i kokos, Robinson i fisk.</p><p><b>b)</b> Fra (40 fisk + 10 fisk = 50, 0) til (0, 20 + 10 = 30). Knekk i (40, 10): Robinson lager bare fisk, Fredag bare kokos. Helning \(-1\) mellom (50, 0) og (40, 10), deretter \(-2\) til (0, 30). PMK er konkav.</p>`},
{id:'m10y5',level:3,title:'Skatt i Robinson-økonomien',src:'Ekstra trening',q:String.raw`<p>\(u=\ln R+\ln C\), \(C=L\) (konstant skalautbytte), \(\bar L=24\). Staten tar 25 % skatt på lønn og gir provenyet tilbake som sumoverføring.</p><p>a) Finn optimum uten skatt.</p><p>b) Finn likevekten med skatt.</p><p>c) Hvorfor er nytten lavere?</p>`,sol:String.raw`<p><b>a)</b> \(R=C=12\), \(u=2\ln12\).</p><p><b>b)</b> \(w=p=1\). Nettolønn 0,75. Budsjett \(C=0{,}75L+T\), \(T=0{,}25L\). Konsumenten tar \(T\) som gitt: \(C=0{,}75R\) fra \(MSB=C/R=0{,}75\). Med \(C=L=24-R\): \(24-R=0{,}75R\Rightarrow R\approx13{,}7\), \(C\approx10{,}3\).</p><p><b>c)</b> \(MSB=0{,}75\ne MTB=1\). Skatten gjør at fritid ser billigere ut for Robinson enn den er for samfunnet.</p>`}
]
});
