/* Plasserer figurer i modulteksten. Finnes ikke ankeret, legges figuren til slutt i teksten. */
{const S=(f,c)=>`<div class="figslot" data-fig="${f}" data-cap="${c.replace(/"/g,'&quot;')}"></div>`;
const P=[
['m01','theory','<h2>2. Preferanser','budsjett',String.raw`Budsjettlinjen \(p_1x_1+p_2x_2=m\) og hvordan den flytter seg. En prisøkning vrir linjen, en inntektsøkning parallellforskyver den.`],
['m01','theory','<h3>MSB og ordinal nytte','indiffkart',String.raw`Indifferenskart for \(u=x_1x_2\). MSB er tallverdien av tangentens helning og faller langs kurven.`],
['m01','theory','<h3>4.3 Nøytralt gode','pref-sub',String.raw`Perfekte substitutter (\(u=2x_1+3x_2\)) har rette kurver. Perfekte komplementer (\(\min\{x_1,x_2\}\)) har L-formede kurver med hjørner på diagonalen.`],
['m01','theory','<h3>4.5 Konkave','pref-noyt','Nøytralt gode: kurvene er vertikale. Onde: kurvene stiger, og «bedre» er nedover og til høyre.'],
['m01','theory','<h3>4.7 Kvasilineære','pref-konk','Konkave preferanser bøyer utover, så hjørner er best. Cobb–Douglas bøyer innover, så blandinger er best.'],
['m01','theory','<h3>Slik løser du','pref-ql',String.raw`Kvasilineære kurver er vertikale kopier av hverandre: ved samme \(x_1\) har alle samme helning.`],
['m01','examples','<h2>Eksempel 5: Monoton','matkupong','Eksempel 4: matkuponger mot kontantstøtte. Bare husholdninger som vil ha mindre enn 20 enheter mat, merker forskjellen.'],
['m02','theory','<h3>Metode 2: Innsetting','optimum',String.raw`Optimum der den høyeste nåbare indifferenskurven tangerer budsjettlinjen. I punkt A er kurven brattere enn linjen, så konsumenten bør kjøpe mer av gode 1.`],
['m02','theory','<h2>Fordypning C: Fra optimum','hjorne',String.raw`Hjørneløsning med \(u=20\ln x_1+x_2\), \(p_1=4\), \(p_2=1\), \(m=12\). I hjørnet er kurven brattere enn budsjettlinjen, men konsumenten har ikke mer av gode 2 å gi.`],
['m03','theory','<h3>Hvorfor ligger B til venstre for A?','slutsky',String.raw`Eksempel 4: \(u=x_1^{0.4}x_2^{0.6}\), \(m=200\), \(p_1\) fra 2 til 4. A→B er substitusjonseffekten (−12), B→C inntektseffekten (−8).`],
['m04','theory','<h2>Fordypning B: Slutsky med beholdning','beholdning',String.raw`Budsjettlinjen vrir rundt beholdningen \(\omega\). Til venstre for \(\omega\) (der konsumenten selger gode 1) ligger den nye linjen over den gamle.`],
['m04','theory','<h3>Hvordan arbeidstilbudet reagerer på lønna','arbeid',String.raw`Arbeidstilbud med \(u=c^{0.5}R^{0.5}\), \(T=16\), \(w=10\), \(M=40\). Budsjettet har en knekk i \((T,M)\); helningen er lønna.`],
['m05','theory','<h3>Prisen på framtidig konsum','intertemp',String.raw`Oppgave 1 i modulen: \(m_1=100\), \(m_2=220\). Når renten stiger fra 10 til 20 %, vrir linjen rundt beholdningen, og låntakeren havner på en lavere kurve.`],
['m06','theory','<h3>Faktoretterspørsel og tilbud','isoprofitt',String.raw`Kaffebaren i oppgave 1: \(y=10\sqrt L\), \(w/p=5\). Optimum der en isoprofittlinje tangerer produktfunksjonen.`],
['m07','theory','<h3>Betingede faktoretterspørsler og kostnadsfunksjonen','isokost',String.raw`Kostnadsminimering for \(y=\sqrt{LK}=10\) med \(w=4\), \(r=1\): laveste isokostlinje som berører isokvanten.`],
['m07','theory','<h3>MC skjærer AC og AVC i bunnpunktet','kostkurver',String.raw`Eksempel 4: \(c(y)=y^2+4y+16\). MC skjærer AC i bunnpunktet \(y=4\).`],
['m08','theory','<h3>Produsentoverskudd','tilbud',String.raw`Oppgave 1: \(c(y)=\tfrac12y^2+2y+32\). Med unngåelige faste kostnader starter tilbudet ved \(p=10\) (min AC).`],
['m08','theory','<h3>Inframarginal rente','meritorder','Oppgave 2: vann, kjernekraft og gass. Gass setter prisen (90), og billigere kraftverk tjener en rente.'],
['m08','theory','<h3>Makspris','skattekile',String.raw`Oppgave 4: \(D=120-2p\), \(S=4p\), skatt 9. Konsumentprisen blir 26, produsentprisen 17.`],
['m09','theory','<h3>Kontraktkurver for kjente preferanser','edgeworth',String.raw`Oppgave 1: begge har \(u=x_1x_2\), \(\omega^A=(8,2)\). Kontraktkurven er diagonalen, og likevekten (5, 5) ligger i linsen av Pareto-forbedringer.`],
['m10','theory','<h3>Pareto-effektivitet med produksjon','pmk',String.raw`Seminar 9: PMK \(F=100-K^2\) med pris på kokos lik 10. Produksjonen tangerer isoverdilinjen, og konsumenten tangerer samme linje: \(MSB=MTB\).`],
['m11','theory','<h3>Når er det en rimelig forutsetning?','ks',String.raw`Oppgave 1: \(U=8\sqrt x+c\) gir \(x=16/p^2\). Konsumentoverskuddet ved \(p=2\) er arealet mellom kurven og prisen.`],
['m12','theory','<h3>Andre løsninger','pigou',String.raw`Oppgave 1: markedet produserer 40, optimum er 26,7. Dødvektstapet er trekanten mellom samfunnets MC og etterspørselen.`],
['m12','theory','<h3>Pareto-forbedringen','monopol',String.raw`\(P=100-q\), \(MC=20\): monopolisten velger \(MR=MC\), \(q=40\), \(p=60\). Konkurranse ville gitt \(q=80\).`],
['m12','theory','<h3>Lindahl-priser','fellesgode',String.raw`Oppgave 2: tre naboer. Betalingsviljene summeres vertikalt; optimum er der summen er lik MC = 40.`]
];
P.forEach(([id,fld,anc,fig,cap])=>{const M=MIKRO.modules.find(m=>m.id===id);if(!M)return;const s=S(fig,cap);const i=M[fld].indexOf(anc);M[fld]=i>=0?M[fld].slice(0,i)+s+M[fld].slice(i):M[fld]+s});}
