/* Flere gjennomregnede eksempler for modul 5–11 (id m06–m12), i avsnitt som ikke hadde eksempler. Kontrollert i Python. */
(function () {
const R = String.raw; const X = window.STK.ext;

X('m06', 'naturlig', { ex: [{ lvl: 2, t: 'Frihetsgrader i R', q: R`<p>Du vil ha 8 frihetsgrader til en kurve (uten skjæringsleddet). Hvor mange indre knuter trenger en kubisk spline, og hvor mange knuter en naturlig kubisk spline? Hvor mange parametre estimerer <code>lm(y ~ ns(x, df = 4))</code>?</p>`,
  sol: R`<p><b>Kubisk:</b> $K+4$ med konstantledd, altså $K+3$ uten. $K+3=8$ gir $K=5$ indre knuter.</p><p><b>Naturlig:</b> $K$ med konstantledd, $K-1$ uten (regnet med randknutene). $K-1=8$ gir $K=9$ knuter.</p><p><b>R:</b> <code>ns(x, df = 4)</code> lager 4 kolonner, og <code>lm</code> legger til skjæringsleddet: 5 parametre. Les alltid nøye om frihetsgradene teller skjæringsleddet eller ikke.</p>` }] });
X('m06', 'glattende', { ex: [{ lvl: 2, t: 'Når vinner den glatte kurven?', q: R`<p>Kurve A har RSS 10 og krumningsstraff $\int f''^2=2$. Kurve B har RSS 6 og straff 8. Hvilken har lavest kriterium for $\lambda=0{,}5$ og $\lambda=1$, og hvor bytter de plass?</p>`,
  sol: R`<p>Kriteriet er RSS $+\lambda\cdot$straff.</p><p>$\lambda=0{,}5$: A $10+1=11$, B $6+4=10$ → B (den som følger dataene) vinner.</p><p>$\lambda=1$: A $12$, B $14$ → A (den glatte) vinner.</p><p>Like når $10+2\lambda=6+8\lambda$, altså $\lambda=\frac23$. Over dette er krumning for dyrt til at B lønner seg.</p>` }] });

X('m07', 'knn-til-kjerne', { ex: [{ lvl: 1, t: 'Epanechnikov-vekter', q: R`<p>Punktene $x=1,2,3,4$ og $x_0=2{,}5$, $\lambda=1$. Hvilke vekter får punktene med Epanechnikov-kjernen $D(t)=\frac34(1-t^2)$ for $|t|\le1$?</p>`,
  sol: R`<p>$t=|x-2{,}5|/1$: $(1{,}5;\ 0{,}5;\ 0{,}5;\ 1{,}5)$.</p><p>$D$: 0 for $t=1{,}5$ (utenfor vinduet) og $\frac34(1-0{,}25)=0{,}5625$ for $t=0{,}5$. Bare $x=2$ og $x=3$ teller, med lik vekt, så $\hat f(2{,}5)$ blir gjennomsnittet av $y_2$ og $y_3$.</p>` }] });
X('m07', 'flere-dim', { ex: [{ lvl: 2, t: 'Skala ødelegger avstanden', q: R`<p>To punkter skiller seg med 3 km i avstand fra sentrum og 2 rom i boligstørrelse. Avstand er målt i meter. Hva blir euklidsk avstand, og hva skjer hvis begge variablene standardiseres (standardavvik 2000 m og 1 rom)?</p>`,
  sol: R`<p><b>Rå:</b> $\sqrt{3000^2+2^2}\approx3000$. Antall rom betyr ingenting.</p><p><b>Standardisert:</b> $\sqrt{(3000/2000)^2+(2/1)^2}=\sqrt{2{,}25+4}=2{,}5$. Nå teller begge.</p><p>Lokale metoder i flere dimensjoner må nesten alltid standardisere først.</p>` }] });

X('m08', 'beskjaering', { ex: [{ lvl: 3, t: 'Hvilken node beskjæres først?', q: R`<p>Node A: feil som blad $R(t)=20$, feil i undertreet $R(T_t)=12$ med 3 blader. Node B: $R(t)=15$, $R(T_t)=13$ med 2 blader. Hvilken beskjæres først med svakeste ledd, og ved hvilken $\alpha$?</p>`,
  sol: R`<p>$g(t)=\frac{R(t)-R(T_t)}{|T_t|-1}$.</p><p>A: $\frac{20-12}{3-1}=4$. B: $\frac{15-13}{2-1}=2$.</p><p>B har minst $g$ og beskjæres først, når $\alpha$ passerer 2. Den gir minst forbedring per blad den bruker – det «svakeste leddet».</p>` }] });
X('m08', 'tre-vs', { ex: [{ lvl: 2, t: 'Velg metode', q: R`<p>Hvilken metode passer best: a) sann sammenheng $y=2x_1+3x_2$; b) $y$ høy bare når både $x_1\gt5$ og $x_2\gt5$; c) glatte, men ikke-lineære effekter av hver variabel?</p>`,
  sol: R`<p>a) Lineær regresjon – et tre må bruke mange trapper for å tilnærme et skrått plan.</p><p>b) Et tre – to splitter fanger samspillet direkte.</p><p>c) En additiv modell (GAM) – glatte kurver for hver variabel, uten samspill.</p>` }] });

X('m09', 'korrelasjon', { ex: [{ lvl: 2, t: 'Bagging mot random forest', q: R`<p>Baggede trær har $\sigma^2=1$ og $\rho=0{,}6$. Med tilfeldig variabelutvalg blir hvert tre litt verre, $\sigma^2=1{,}2$, men $\rho=0{,}3$. Hva er variansen til gjennomsnittet når $B$ er stor?</p>`,
  sol: R`<p>Grensen er $\rho\sigma^2$. Bagging: $0{,}6$. Random forest: $0{,}3\cdot1{,}2=0{,}36$.</p><p>Selv om hvert tre er dårligere, er skogen mer stabil fordi trærne gjør ulike feil.</p>` }] });
X('m09', 'flertall', { ex: [{ lvl: 2, t: 'Flere velgere', q: R`<p>11 uavhengige klassifikatorer har hver 60 % treffsikkerhet. Hva er sannsynligheten for at flertallet har rett?</p>`,
  sol: R`<p>Flertall betyr minst 6 riktige: $\sum_{k=6}^{11}\binom{11}k0{,}6^k0{,}4^{11-k}=0{,}753$.</p><p>Fra 0,6 for én klassifikator til 0,75 med 11. I praksis er trærne korrelerte, og gevinsten blir mindre.</p>` }] });

X('m10', 'stagewise', { ex: [{ lvl: 2, t: 'Residualer gjennom to runder', q: R`<p>$y=(3,5,8)$. Start med $f_0=0$. Runde 1 legger til konstanten $\bar y$. Runde 2 legger til en stump som predikerer $-1$ for de to første og $+2$ for den tredje. Hva er residualene etter hver runde?</p>`,
  sol: R`<p><b>Etter runde 1:</b> $f_1=\bar y=5{,}33$; residualer $(-2{,}33;\ -0{,}33;\ 2{,}67)$.</p><p><b>Etter runde 2:</b> $f_2=(4{,}33;\ 4{,}33;\ 7{,}33)$; residualer $(-1{,}33;\ 0{,}67;\ 0{,}67)$.</p><p>Hver runde tilpasser det som er igjen. RSS faller fra $12{,}67$ til $2{,}67$.</p>` }] });
X('m10', 'boosting-traer', { ex: [{ lvl: 2, t: 'Hva betyr $J=2$?', q: R`<p>Forklar hvorfor boosting med stumper ($J=2$) gir en modell uten samspill, mens $J=3$ kan gi samspill mellom to variabler.</p>`,
  sol: R`<p>En stump splitter på én variabel, så hvert tre er en funksjon av én variabel. Summen blir $\sum_jf_j(x_j)$ – en additiv modell.</p><p>Et tre med 3 blader har to splitter. Hvis den andre splitten er på en annen variabel enn den første, avhenger treets bidrag av begge samtidig: et samspill av orden 2.</p>` }] });

X('m11', 'parametre', { ex: [{ lvl: 2, t: 'To skjulte lag', q: R`<p>$p=10$ innputt, to skjulte lag med 5 og 3 enheter, og én utgang. Hvor mange parametre?</p>`,
  sol: R`<p>Lag 1: $5\cdot(10+1)=55$. Lag 2: $3\cdot(5+1)=18$. Utgang: $1\cdot(3+1)=4$. Totalt $77$.</p><p>Regel: (antall enheter i laget) × (antall innputt til laget + 1).</p>` }] });
X('m11', 'trening', { ex: [{ lvl: 2, t: 'Læringsraten betyr mye', q: R`<p>Minimer $L(w)=(w-3)^2$ med gradientnedstigning fra $w=0$. Gjør fire steg med $\gamma=0{,}25$ og med $\gamma=1{,}1$.</p>`,
  sol: R`<p>Gradient $2(w-3)$, så $w\leftarrow w-2\gamma(w-3)$.</p><p>$\gamma=0{,}25$: $1{,}5;\ 2{,}25;\ 2{,}625;\ 2{,}813$ – nærmer seg 3.</p><p>$\gamma=1{,}1$: $6{,}6;\ -1{,}32;\ 8{,}18;\ -3{,}22$ – svinger og divergerer.</p><p>For stor læringsrate overskyter minimum; for liten gir treg konvergens.</p>` }] });

X('m12', 'blanding', { ex: [{ lvl: 2, t: 'Ett M-steg', q: R`<p>Punktene $0,1,3,4$ har ansvarlighet for klynge 1 lik $(1;\ 0{,}8;\ 0{,}2;\ 0)$. Hva blir nytt $\mu_1$?</p>`,
  sol: R`<p>Vektet gjennomsnitt: $\mu_1=\frac{1\cdot0+0{,}8\cdot1+0{,}2\cdot3+0\cdot4}{1+0{,}8+0{,}2+0}=\frac{1{,}4}2=0{,}7$.</p><p>Hvert punkt teller med sin andel – i $K$-means ville punktene i 0 og 1 talt fullt og de andre ikke i det hele tatt.</p>` }] });
X('m12', 'medoider-k', { ex: [{ lvl: 1, t: 'Medoide mot gjennomsnitt', q: R`<p>Klyngen $\{1,2,10\}$. Finn gjennomsnittet og medoiden (punktet med minst sum av avstander til de andre).</p>`,
  sol: R`<p>Gjennomsnitt: $13/3=4{,}33$ – trukket mot uteliggeren 10.</p><p>Summer av avstander: punkt 1: $1+9=10$; punkt 2: $1+8=9$; punkt 10: $9+8=17$. Medoiden er 2.</p><p>Medoiden er et faktisk datapunkt og påvirkes lite av uteliggere.</p>` }] });
})();
