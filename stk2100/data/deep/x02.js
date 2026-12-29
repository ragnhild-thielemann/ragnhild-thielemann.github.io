/* Utvidede forklaringer, modul 2 (id m02): lineær regresjon. Talleksemplene er kontrollert i Python. */
(function () {
const R = String.raw; const X = window.STK.ext;

X('m02', '0', {
  notes: [
    [R`Matrise og vektor`, R`En matrise er en tabell av tall med rader og kolonner; en $N\times p$-matrise har $N$ rader og $p$ kolonner. En vektor er en matrise med én kolonne. Fete bokstaver ($\bX$, $\by$) brukes for matriser og vektorer.`],
    [R`$\bX$ (designmatrisen)`, R`Én rad per observasjon, én kolonne per kovariat. Første kolonne er 1-ere, for skjæringsleddet.`],
    [R`Matriseprodukt $AB$`, R`Element $(i,j)$ er «rad $i$ i $A$ ganger kolonne $j$ i $B$», ledd for ledd og summert. Krever at $A$ har like mange kolonner som $B$ har rader.`],
    [R`Transponert $A^T$`, R`Rader blir kolonner. En kolonnevektor $\mathbf v$ blir en radvektor $\mathbf v^T$, og $\mathbf v^T\mathbf v=\sum v_i^2$.`],
    [R`Identitetsmatrisen $\bI$`, R`1 på diagonalen og 0 ellers. $\bI A=A$, som å gange med 1.`],
    [R`Invers $A^{-1}$`, R`Matrisen som «nuller ut» $A$: $A^{-1}A=\bI$. Matrisenes versjon av å dele.`]],
  pre: R`Matriser er bare en kompakt måte å skrive mange likninger på én gang. I stedet for å skrive $y_i=\beta_0+\beta_1x_{i1}+\dots$ for hver av de $N$ observasjonene, skriver vi $\by=\bX\beta+\varepsilon$. Alle reglene du trenger er de samme som for vanlige tall – bortsett fra at rekkefølgen i produkter betyr noe, og at «å dele» blir å gange med en invers.`,
  ex: [
    { lvl: 1, t: 'Invers av en $2\times2$-matrise', q: R`<p>Finn $A^{-1}$ for $A=\begin{pmatrix}4&2\\2&3\end{pmatrix}$, og kontroller.</p>`,
      sol: R`<p><b>Determinant:</b> $4\cdot3-2\cdot2=8$.</p><p><b>Bytt diagonalen, skift fortegn utenfor, del på determinanten:</b> $A^{-1}=\frac18\begin{pmatrix}3&-2\\-2&4\end{pmatrix}$.</p>
<p><b>Kontroll:</b> $AA^{-1}=\frac18\begin{pmatrix}4\cdot3+2\cdot(-2)&4\cdot(-2)+2\cdot4\\2\cdot3+3\cdot(-2)&2\cdot(-2)+3\cdot4\end{pmatrix}=\frac18\begin{pmatrix}8&0\\0&8\end{pmatrix}=\bI$. ✓</p>` },
    { lvl: 1, t: 'Sjekk dimensjoner', q: R`<p>$\bX$ er $50\times4$ og $\by$ er $50\times1$. Hvilke dimensjoner har $\bX^T\bX$, $\bX^T\by$ og $\hat\beta=(\bX^T\bX)^{-1}\bX^T\by$?</p>`,
      sol: R`<p>$\bX^T$ er $4\times50$. $\bX^T\bX$: $(4\times50)(50\times4)=4\times4$. $\bX^T\by$: $(4\times50)(50\times1)=4\times1$. $\hat\beta$: $(4\times4)(4\times1)=4\times1$ – én koeffisient per kolonne i $\bX$. «Indre» dimensjoner må være like og forsvinner; «ytre» blir igjen.</p>` }]
});

X('m02', '1', {
  pre: R`Matriseformelen $\hat\beta=(\bX^T\bX)^{-1}\bX^T\by$ er ikke noe nytt – med én kovariat gir den akkurat de kjente formlene fra STK1110. Det nye er at den virker like godt med 2, 10 eller 100 kovariater, der formler for hånd blir uhåndterlige.`,
  ex: [
    { lvl: 2, t: 'Regresjon med matriser fra start til slutt', q: R`<p>Data $x=(0,1,2,3)$ og $y=(1,3,4,6)$. Finn $\hat\beta$ med matriseformelen og sammenlign med $S_{xy}/S_{xx}$.</p>`,
      sol: R`<p><b>Byggesteiner:</b> $N=4$, $\sum x=6$, $\sum x^2=14$, $\sum y=14$, $\sum xy=0+3+8+18=29$.</p>
<p>$\bX^T\bX=\begin{pmatrix}4&6\\6&14\end{pmatrix}$, $\det=56-36=20$, $(\bX^T\bX)^{-1}=\frac1{20}\begin{pmatrix}14&-6\\-6&4\end{pmatrix}$, $\bX^T\by=\begin{pmatrix}14\\29\end{pmatrix}$.</p>
<p>$\hat\beta_0=\frac{14\cdot14-6\cdot29}{20}=\frac{22}{20}=1{,}1$ og $\hat\beta_1=\frac{-6\cdot14+4\cdot29}{20}=\frac{32}{20}=1{,}6$.</p>
<p><b>Sammenligning:</b> $S_{xx}=14-4\cdot1{,}5^2=5$, $S_{xy}=29-4\cdot1{,}5\cdot3{,}5=8$, $\hat\beta_1=8/5=1{,}6$. ✓ Og determinanten 20 er nettopp $N\cdot S_{xx}=4\cdot5$.</p>` }]
});

X('m02', '2', {
  notes: [
    [R`RSS`, R`Residual sum of squares: $\sum_i(y_i-\hat y_i)^2$ – summen av kvadrerte avvik mellom data og modell.`],
    [R`Gradient $\partial/\partial\beta$`, R`Vektoren av partielle deriverte, én for hver koeffisient. I et minimum er alle lik null – flervariabel-versjonen av «$f'(x)=0$».`],
    [R`Normallikningene`, R`$\bX^T\bX\beta=\bX^T\by$: likningene vi får når gradienten settes lik null.`]],
  pre: R`Vi vil finne linjen (eller planet) som gjør summen av kvadrerte avvik så liten som mulig. Det er et vanlig minimeringsproblem: deriver og sett lik null. Det eneste som er nytt, er at vi deriverer med hensyn på en hel vektor $\beta$ samtidig. Reglene for matrisederivasjon er laget nettopp for at det skal se ut som derivasjon av vanlige tall.`,
  ex: [
    { lvl: 1, t: 'Samme utledning med én koeffisient', q: R`<p>Modell uten skjæringsledd: $y_i=bx_i+\varepsilon_i$. Finn $\hat b$ som minimerer $\sum(y_i-bx_i)^2$, og regn ut for $x=(1,2,3)$, $y=(2,3,7)$.</p>`,
      sol: R`<p><b>Deriver:</b> $\frac{d}{db}\sum(y_i-bx_i)^2=\sum2(y_i-bx_i)(-x_i)=-2\sum x_i(y_i-bx_i)$.</p><p><b>Sett lik null:</b> $\sum x_iy_i=b\sum x_i^2$, altså $\hat b=\frac{\sum x_iy_i}{\sum x_i^2}$. Dette er normallikningen med én kolonne: $\mathbf x^T\mathbf x\,b=\mathbf x^T\by$.</p>
<p><b>Tall:</b> $\sum xy=2+6+21=29$, $\sum x^2=14$, $\hat b=2{,}071$.</p><p>Andrederivert $2\sum x_i^2\gt0$, så det er et minimum. I matriseversjonen er det tilsvarende kravet at $\bX^T\bX$ er positivt definitt.</p>` }]
});

X('m02', '3', {
  notes: [
    [R`Projeksjon`, R`Å «kaste skygge» av en vektor ned på et plan, rett ovenfra. Skyggen er det punktet i planet som er nærmest.`],
    [R`Hattmatrisen $\bH$`, R`$\bH=\bX(\bX^T\bX)^{-1}\bX^T$. Den «setter hatt på» $\by$: $\hat\by=\bH\by$.`],
    [R`Ortogonal`, R`Vinkelrett. To vektorer er ortogonale når $\mathbf u^T\mathbf v=0$.`],
    [R`TSS, ESS, RSS`, R`Total, forklart og residual kvadratsum: $\sum(y_i-\bar y)^2$, $\sum(\hat y_i-\bar y)^2$ og $\sum(y_i-\hat y_i)^2$.`]],
  pre: R`Tenk deg at $\by$ er et punkt i rommet, og at alle mulige prediksjoner $\bX\beta$ ligger i et flatt plan. Minste kvadrater finner punktet i planet som ligger nærmest $\by$ – rett «under» $\by$. Residualene står da vinkelrett på planet. Pytagoras gir så at total variasjon = forklart + uforklart, og $R^2$ er andelen som er forklart.`,
  ex: [
    { lvl: 1, t: 'Projeksjon på bare konstantleddet', q: R`<p>Med bare skjæringsledd er $\bX=\mathbf1$ (en kolonne med 1-ere). Vis at $\hat\by=\bar y\mathbf1$ og regn ut residualene for $y=(2,4,9)$.</p>`,
      sol: R`<p>$\bX^T\bX=\mathbf1^T\mathbf1=N$ og $\bX^T\by=\sum y_i$, så $\hat\beta_0=\bar y$ og $\hat\by=\bar y\mathbf1$. Her er $\bar y=5$: $\hat\by=(5,5,5)$.</p><p>Residualer $(-3,-1,4)$. Summen er 0, som betyr at residualene er ortogonale på $\mathbf1$ – kolonnen vi projiserte på.</p>` },
    { lvl: 2, t: '$R^2$ fra dekomponeringen', q: R`<p>Fra eksemplet i forrige avsnitt ($x=(0,1,2,3)$, $y=(1,3,4,6)$, $\hat y=(1{,}1;\ 2{,}7;\ 4{,}3;\ 5{,}9)$): regn ut TSS, RSS, ESS og $R^2$.</p>`,
      sol: R`<p>$\bar y=3{,}5$, TSS $=6{,}25+0{,}25+0{,}25+6{,}25=13$.</p><p>Residualer $(-0{,}1;\ 0{,}3;\ -0{,}3;\ 0{,}1)$, RSS $=0{,}2$.</p><p>ESS $=13-0{,}2=12{,}8$, og $R^2=12{,}8/13=0{,}985$: modellen forklarer 98,5 % av variasjonen i $y$.</p>` }]
});

X('m02', '4', {
  notes: [
    [R`Forventningsrett`, R`$\E\hat\beta=\beta$: i snitt over mange tenkte datasett treffer estimatoren riktig.`],
    [R`$\Var\hat\beta$ (kovariansmatrisen)`, R`En matrise med variansene til hver $\hat\beta_j$ på diagonalen og kovariansene mellom dem utenfor. Standardfeilen til $\hat\beta_j$ er roten av diagonalelement $j$.`],
    [R`$\Var(A\mathbf z)=A\Var(\mathbf z)A^T$`, R`Regelen for varians av en lineær transformasjon av en vektor – matriseversjonen av $\Var(aZ)=a^2\Var Z$.`]],
  pre: R`$\hat\beta$ er en tilfeldig størrelse fordi den regnes ut fra støyete data. Formlene sier hvor den havner i snitt (riktig, hvis modellen stemmer) og hvor mye den spriker. Sprikingen er liten når vi har mye data og når $x$-verdiene er spredt ut – akkurat som det er lettere å bestemme helningen til en linje når punktene ligger langt fra hverandre.`,
  ex: [
    { lvl: 2, t: 'Hva bestemmer usikkerheten i stigningstallet?', q: R`<p>Med én kovariat er $\Var\hat\beta_1=\sigma^2/S_{xx}$. La $\sigma^2=4$. Sammenlign $x=(1,2,3,4,5)$ med $x=(-4,-2,0,2,4)$.</p>`,
      sol: R`<p><b>Første design:</b> $\bar x=3$, $S_{xx}=4+1+0+1+4=10$, $\Var\hat\beta_1=0{,}4$, SE $=0{,}63$.</p><p><b>Andre design:</b> $\bar x=0$, $S_{xx}=16+4+0+4+16=40$, $\Var\hat\beta_1=0{,}1$, SE $=0{,}32$.</p><p>Samme antall observasjoner, men dobbelt så presist stigningstall fordi $x$ er mer spredt. Det er grunnen til at forsøksdesign handler om å spre $x$-verdiene.</p>` }]
});

X('m02', '5', {
  notes: [
    [R`Standardfeil (SE)`, R`Estimert standardavvik til en estimator. Den sier hvor mye estimatet typisk ville variert fra datasett til datasett.`],
    [R`$t$-verdi og $p$-verdi`, R`$t=\hat\beta_j/\mathrm{SE}$ måler hvor mange standardfeil estimatet ligger fra null. $p$-verdien er sannsynligheten for å se en så ekstrem $t$ hvis den sanne $\beta_j$ var null.`],
    [R`Konfidensintervall`, R`$\hat\beta_j\pm t_{0{,}975}\,\mathrm{SE}$: intervaller laget slik dekker den sanne verdien i 95 % av datasettene.`]],
  pre: R`En R-utskrift er bare formlene fra forrige avsnitt satt inn i tall. Hver linje sier: her er estimatet, her er usikkerheten, og her er hvor mange usikkerheter estimatet er fra null. Lær å lese den baklengs også – eksamen gir ofte deler av utskriften og ber deg fylle inn resten.`,
  ex: [
    { lvl: 2, t: 'Konfidens- og prediksjonsintervall', q: R`<p>Med $x=(0,1,2,3)$, $y=(1,3,4,6)$ er RSS $=0{,}2$ og $\hat\sigma^2=0{,}2/2=0{,}1$. Finn standardfeilen til den estimerte <i>forventningen</i> i $x_0=4$, og standardfeilen for å <i>predikere en ny observasjon</i> der.</p>`,
      sol: R`<p><b>Forventning:</b> $\Var\hat y_0=\sigma^2\big(\frac1N+\frac{(x_0-\bar x)^2}{S_{xx}}\big)=0{,}1\big(\frac14+\frac{2{,}5^2}5\big)=0{,}1\cdot1{,}5=0{,}15$, SE $=0{,}387$.</p>
<p><b>Ny observasjon:</b> legg til støyen i den nye $y$: $\sigma^2(1+1{,}5)=0{,}25$, SE $=0{,}5$.</p><p>Prediksjonsintervallet er alltid bredere: selv om linjen var kjent, har en ny $y$ sin egen støy. Begge blir bredere jo lenger $x_0$ er fra $\bar x$.</p>` },
    { lvl: 3, t: 'Eksamensstil: fyll inn en R-utskrift', q: R`<p>En utskrift viser <code>Estimate 0.84, Std. Error ?, t value 2.80</code>, og <code>Residual standard error: 1.2 on 40 degrees of freedom</code>. Finn standardfeilen, antall observasjoner hvis modellen har 3 kovariater, og et 95 % konfidensintervall ($t_{0{,}975;40}=2{,}021$).</p>`,
      sol: R`<p><b>SE:</b> $t=\hat\beta/\mathrm{SE}$, så $\mathrm{SE}=0{,}84/2{,}80=0{,}30$.</p><p><b>$N$:</b> frihetsgrader $N-p-1=40$ med $p=3$, så $N=44$.</p><p><b>Intervall:</b> $0{,}84\pm2{,}021\cdot0{,}30=[0{,}234;\ 1{,}446]$. Det inneholder ikke 0, i tråd med at $|t|\gt2$.</p>` }]
});

X('m02', '6', {
  notes: [
    [R`Dummyvariabel (indikator)`, R`En kolonne som er 1 for observasjoner i en bestemt gruppe og 0 ellers.`],
    [R`Referansegruppe`, R`Gruppen uten egen dummy. Skjæringsleddet blir gjennomsnittet der, og de andre koeffisientene blir forskjeller fra den.`]],
  pre: R`En kategorisk variabel (for eksempel bosted) kan ikke settes inn som tall. I stedet får hver gruppe utenom én sin egen 0/1-kolonne. Koeffisienten svarer på «hvor mye høyere ligger denne gruppen enn referansegruppen?». Tar du med en dummy for alle gruppene <i>og</i> skjæringsledd, er kolonnene lineært avhengige (de summerer til 1-kolonnen), og $\bX^T\bX$ kan ikke inverteres.`,
  ex: [
    { lvl: 2, t: 'Prediksjoner fra en modell med dummyer', q: R`<p>Modellen $\hat y=12+0{,}5x+3d_B-2d_C$ har grupper A (referanse), B og C. Hva er prediksjonen for $x=4$ i hver gruppe, og hva betyr $-2$?</p>`,
      sol: R`<p>A: $12+2=14$. B: $14+3=17$. C: $14-2=12$.</p><p>$-2$ betyr at gruppe C ligger 2 enheter lavere enn A <i>for samme $x$</i>. Linjene for gruppene er parallelle (samme stigningstall 0,5); bare nivået er forskjellig. Med et samspill $x\cdot d_B$ kunne også stigningstallet variert.</p>` }]
});

X('m02', '7', {
  pre: R`Med mange kovariater vil vi ofte bare ta med de viktigste. Beste delmengde prøver alle kombinasjoner, som blir umulig når $p$ er stor. Forlengs og baklengs seleksjon er grådige snarveier: de tar det beste neste steget og ser ikke tilbake. Modellen med lavest RSS er alltid den største, så vi trenger et kriterium som straffer størrelse ($C_p$, AIC, BIC, kryssvalidering – modul 3).`,
  ex: [
    { lvl: 3, t: 'Velg modell med $C_p$', q: R`<p>Bruk RSS-tabellen over ($N=50$). Estimer $\sigma^2$ fra den fulle modellen, $\hat\sigma^2=\mathrm{RSS}_{123}/(N-4)$, og regn ut $C_p=\frac1N(\mathrm{RSS}+2d\hat\sigma^2)$ for {1}, {1,3}, {2,3} og {1,2,3}, der $d$ er antall parametre inkludert skjæringsledd.</p>`,
      sol: R`<p>$\hat\sigma^2=39/46=0{,}848$.</p><p>{1}: $d=2$: $(60+3{,}39)/50=1{,}268$. {1,3}: $d=3$: $(50+5{,}09)/50=1{,}102$. {2,3}: $(40+5{,}09)/50=0{,}902$. {1,2,3}: $d=4$: $(39+6{,}78)/50=0{,}916$.</p><p><b>Valg:</b> {2,3} har lavest $C_p$. Den fulle modellen har lavere RSS, men gevinsten (1) er mindre enn straffen for en parameter til ($2\hat\sigma^2=1{,}7$). Forlengs seleksjon ville aldri funnet {2,3}.</p>` }]
});
})();
