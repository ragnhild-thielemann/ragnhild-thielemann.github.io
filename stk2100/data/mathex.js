/* Øvingsoppgaver i matematisk fundament. Laget for plattformen (ikke UiO-oppgaver). */
(function () {
const R = String.raw;
const X = (topic, id, level, title, q, sol, hint) => window.STK.mathEx.push({ topic, id, level, title, q, sol, hint });
const LA = 'Lineær algebra', MD = 'Matrisederivasjon og optimering', SF = 'Sannsynlighet og forventning', SI = 'Statistisk inferens';

/* ===================== Lineær algebra ===================== */
X(LA, 'mx-la-1', 1, 'Produkter, transponering og spor', R`<p>La $A=\begin{pmatrix}1&2\\0&1\\1&0\end{pmatrix}$ ($3\times2$). (a) Regn ut $A^TA$ og $AA^T$. (b) Vis at begge er symmetriske. (c) Sammenlign $\tr(A^TA)$ og $\tr(AA^T)$, og forklar hvorfor de må være like.</p>`,
R`<p>(a) $A^TA$ har element $(j,k)$ lik indreproduktet av kolonne $j$ og $k$ i $A$. Kolonnene er $\mathbf a_1=(1,0,1)^T$ og $\mathbf a_2=(2,1,0)^T$:</p>
$$A^TA=\begin{pmatrix}\mathbf a_1^T\mathbf a_1&\mathbf a_1^T\mathbf a_2\\\mathbf a_2^T\mathbf a_1&\mathbf a_2^T\mathbf a_2\end{pmatrix}=\begin{pmatrix}1+0+1&2+0+0\\2+0+0&4+1+0\end{pmatrix}=\begin{pmatrix}2&2\\2&5\end{pmatrix}.$$
<p>$AA^T$ har element $(i,j)$ lik indreproduktet av rad $i$ og $j$. Radene er $(1,2)$, $(0,1)$, $(1,0)$:</p>
$$AA^T=\begin{pmatrix}5&2&1\\2&1&0\\1&0&1\end{pmatrix}.$$
<p>(b) $(A^TA)^T=A^T(A^T)^T=A^TA$ og tilsvarende for $AA^T$ – regelen $(BC)^T=C^TB^T$.</p>
<p>(c) $\tr(A^TA)=2+5=7$ og $\tr(AA^T)=5+1+1=7$. Generelt er $\tr(BC)=\tr(CB)$, og begge er lik summen av alle kvadrerte elementer i $A$: $1+4+0+1+1+0=7$. Dette er trikset som gir $\tr\bH=\tr\big((\bX^T\bX)^{-1}\bX^T\bX\big)=p+1$.</p>`);

X(LA, 'mx-la-2', 1, 'Invers og normallikninger', R`<p>(a) Finn inversen til $M=\begin{pmatrix}4&2\\2&3\end{pmatrix}$ og kontroller ved å multiplisere. (b) Løs $M\beta=(10,8)^T$. (c) Hvis $M=\bX^T\bX$ og $(10,8)^T=\bX^T\by$ i en regresjon med to kovariater uten skjæringsledd, hva er $\hat\beta$?</p>`,
R`<p>(a) For $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ er inversen $\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$. Her er $ad-bc=12-4=8$, så $M^{-1}=\frac18\begin{pmatrix}3&-2\\-2&4\end{pmatrix}$. Kontroll: $\frac18\begin{pmatrix}4\cdot3+2\cdot(-2)&4\cdot(-2)+2\cdot4\\2\cdot3+3\cdot(-2)&2\cdot(-2)+3\cdot4\end{pmatrix}=\frac18\begin{pmatrix}8&0\\0&8\end{pmatrix}=\bI$.</p>
<p>(b) $\beta=M^{-1}(10,8)^T=\frac18(30-16,\;-20+32)^T=(1{,}75;\;1{,}5)^T$. Kontroll: $4\cdot1{,}75+2\cdot1{,}5=10$ og $2\cdot1{,}75+3\cdot1{,}5=8$.</p>
<p>(c) Normallikningene er $\bX^T\bX\beta=\bX^T\by$, så $\hat\beta=(1{,}75;\;1{,}5)^T$. I praksis løser man likningssystemet i stedet for å regne ut inversen eksplisitt (numerisk mer stabilt).</p>`);

X(LA, 'mx-la-3', 2, 'Hattmatrisen for hånd', R`<p>Enkel lineær regresjon med $x=(0,1,2)$, så $\bX=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}$. (a) Regn ut $\bX^T\bX$, dens invers og $\bH=\bX(\bX^T\bX)^{-1}\bX^T$. (b) Kontroller at $\tr\bH=2$, at hver rad summerer til 1, og at $\bH^2=\bH$ for første rad. (c) Med $\by=(1,2,6)^T$: finn $\hat\by=\bH\by$ og residualene, og vis at residualene står vinkelrett på begge kolonnene i $\bX$.</p>`,
R`<p>(a) $\bX^T\bX=\begin{pmatrix}3&3\\3&5\end{pmatrix}$ (antall, $\sum x$, $\sum x^2$). Determinant $15-9=6$, så $(\bX^T\bX)^{-1}=\frac16\begin{pmatrix}5&-3\\-3&3\end{pmatrix}$. Med rader $x_i^T=(1,x_i)$ er $h_{ij}=x_i^T(\bX^T\bX)^{-1}x_j=\frac16\big(5-3(x_i+x_j)+3x_ix_j\big)$:</p>
$$\bH=\frac16\begin{pmatrix}5&2&-1\\2&2&2\\-1&2&5\end{pmatrix}.$$
<p>(b) $\tr\bH=(5+2+5)/6=2=p+1$. Radsummer: $(5+2-1)/6=1$, $6/6=1$, $(-1+2+5)/6=1$ – fordi $\bH\mathbf1=\mathbf1$ når $\mathbf1$ er en kolonne i $\bX$. Første rad i $\bH^2$: $\frac1{36}(25+4+1,\;10+4-2,\;-5+4-5)=\frac1{36}(30,12,-6)=\frac16(5,2,-1)$, som er første rad i $\bH$.</p>
<p>(c) $\hat\by=\frac16(5+4-6,\;2+4+12,\;-1+4+30)^T=(0{,}5;\;3;\;5{,}5)^T$. Residualer $\mathbf e=(0{,}5;\,-1;\,0{,}5)$. $\mathbf1^T\mathbf e=0$ og $\mathbf x^T\mathbf e=0\cdot0{,}5+1\cdot(-1)+2\cdot0{,}5=0$. Kontroll med vanlige formler: $\bar x=1$, $\bar y=3$, $S_{xy}=(-1)(-2)+0+1\cdot3=5$, $S_{xx}=2$, $\hat\beta_1=2{,}5$, $\hat\beta_0=0{,}5$ – samme tilpassede verdier.</p>`);

X(LA, 'mx-la-4', 2, 'Spektraldekomposisjon', R`<p>La $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. (a) Finn egenverdier og normerte egenvektorer. (b) Skriv $A=\mathbf V\Lambda\mathbf V^T$ og bruk den til å finne $A^{-1}$ og $(A+\lambda\bI)^{-1}$. (c) Er $A$ positivt definit? (d) Finn $A^{1/2}$, dvs. en symmetrisk matrise $B$ med $B^2=A$.</p>`,
R`<p>(a) $\det(A-\gamma\bI)=(2-\gamma)^2-1=0$ ⇒ $\gamma=3$ eller $1$. For $\gamma=3$: $(A-3\bI)\mathbf v=0$ ⇒ $-v_1+v_2=0$ ⇒ $\mathbf v_1=\frac1{\sqrt2}(1,1)^T$. For $\gamma=1$: $v_1+v_2=0$ ⇒ $\mathbf v_2=\frac1{\sqrt2}(1,-1)^T$.</p>
<p>(b) $A^{-1}=\mathbf V\,\mathrm{diag}(1/3,1)\,\mathbf V^T=\frac13\mathbf v_1\mathbf v_1^T+1\cdot\mathbf v_2\mathbf v_2^T=\frac16\begin{pmatrix}1&1\\1&1\end{pmatrix}+\frac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}=\begin{pmatrix}2/3&-1/3\\-1/3&2/3\end{pmatrix}$, som stemmer med $\frac13\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$. Tilsvarende er $(A+\lambda\bI)^{-1}=\frac1{3+\lambda}\mathbf v_1\mathbf v_1^T+\frac1{1+\lambda}\mathbf v_2\mathbf v_2^T$: å legge til $\lambda\bI$ flytter alle egenverdier med $\lambda$ og beholder egenvektorene – nøyaktig det som skjer i ridge.</p>
<p>(c) Ja, begge egenverdiene er positive.</p>
<p>(d) $B=\sqrt3\,\mathbf v_1\mathbf v_1^T+1\cdot\mathbf v_2\mathbf v_2^T=\frac12\begin{pmatrix}\sqrt3+1&\sqrt3-1\\\sqrt3-1&\sqrt3+1\end{pmatrix}\approx\begin{pmatrix}1{,}366&0{,}366\\0{,}366&1{,}366\end{pmatrix}$. Kontroll: $1{,}366^2+0{,}366^2=1{,}866+0{,}134=2$.</p>`);

X(LA, 'mx-la-5', 2, 'Singulærverdier og ridge-frihetsgrader', R`<p>En sentrert designmatrise $\bX$ ($N\times2$) har $\bX^T\bX=\begin{pmatrix}5&3\\3&5\end{pmatrix}$. (a) Finn singulærverdiene $d_1\ge d_2$ og høyresingulærvektorene. (b) Hvilken retning i kovariatrommet har mest variasjon? (c) Beregn ridge-frihetsgradene $\mathrm{df}(\lambda)=\sum_jd_j^2/(d_j^2+\lambda)$ for $\lambda=0,2,8$. (d) Hvilken retning krymper ridge mest, og hvorfor er det fornuftig?</p>`,
R`<p>(a) $\bX^T\bX=\mathbf V\mathbf D^2\mathbf V^T$, så $d_j^2$ er egenverdiene: $(5-\gamma)^2=9$ ⇒ $\gamma=8$ og $2$. Altså $d_1=\sqrt8\approx2{,}83$, $d_2=\sqrt2\approx1{,}41$, med $\mathbf v_1=\frac1{\sqrt2}(1,1)^T$ og $\mathbf v_2=\frac1{\sqrt2}(1,-1)^T$.</p>
<p>(b) Retningen $\mathbf v_1$ (summen av de to kovariatene) – de to kovariatene er positivt korrelerte.</p>
<p>(c) $\lambda=0$: $1+1=2$. $\lambda=2$: $\frac8{10}+\frac24=0{,}8+0{,}5=1{,}3$. $\lambda=8$: $\frac8{16}+\frac2{10}=0{,}5+0{,}2=0{,}7$.</p>
<p>(d) Krympefaktoren $d_j^2/(d_j^2+\lambda)$ er minst for $\mathbf v_2$ (differansen). Langs denne retningen varierer dataene lite, så koeffisienten er dårlig bestemt (stor varians i OLS). Å krympe den mest gir størst variansreduksjon for minst bias.</p>`);

X(LA, 'mx-la-6', 3, 'Positiv definitthet', R`<p>(a) Vis at $\bX^T\bX$ alltid er positivt semidefinit. (b) Vis at den er positivt definit hvis og bare hvis $\bX$ har full kolonnerang. (c) Vis at $\bX^T\bX+\lambda\bI$ er positivt definit for alle $\lambda>0$, uansett rang. (d) Hva betyr dette for OLS og ridge når $p>N$?</p>`,
R`<p>(a) For enhver $\mathbf v$: $\mathbf v^T\bX^T\bX\mathbf v=(\bX\mathbf v)^T(\bX\mathbf v)=\lVert\bX\mathbf v\rVert^2\ge0$.</p>
<p>(b) Likhet $\lVert\bX\mathbf v\rVert^2=0$ ⇔ $\bX\mathbf v=\mathbf0$. Full kolonnerang betyr at kolonnene er lineært uavhengige, dvs. $\bX\mathbf v=\mathbf0$ ⇒ $\mathbf v=\mathbf0$. Da er formen strengt positiv for alle $\mathbf v\ne\mathbf0$. Omvendt: hvis rangen ikke er full, finnes $\mathbf v\ne\mathbf0$ med $\bX\mathbf v=\mathbf0$, og formen er 0.</p>
<p>(c) $\mathbf v^T(\bX^T\bX+\lambda\bI)\mathbf v=\lVert\bX\mathbf v\rVert^2+\lambda\lVert\mathbf v\rVert^2\ge\lambda\lVert\mathbf v\rVert^2>0$ for $\mathbf v\ne\mathbf0$.</p>
<p>(d) Når $p>N$ er rangen til $\bX$ høyst $N\lt p$, så $\bX^T\bX$ er singulær og OLS har ingen entydig løsning. Ridge-matrisen er alltid inverterbar, så ridge-estimatet finnes og er entydig.</p>`);

X(LA, 'mx-la-7', 3, 'En nyttig matriseidentitet (ridge når $p>N$)', R`<p>Vis at $(\bX^T\bX+\lambda\bI_p)^{-1}\bX^T=\bX^T(\bX\bX^T+\lambda\bI_N)^{-1}$ for $\lambda>0$. Forklar hvorfor høyresiden er billigere å regne ut når $p\gg N$ (f.eks. gendata med $p=5000$, $N=60$).</p>`,
R`<p>Start med identiteten $\bX^T(\bX\bX^T+\lambda\bI_N)=\bX^T\bX\bX^T+\lambda\bX^T=(\bX^T\bX+\lambda\bI_p)\bX^T$. Gang med $(\bX^T\bX+\lambda\bI_p)^{-1}$ fra venstre og $(\bX\bX^T+\lambda\bI_N)^{-1}$ fra høyre (begge finnes, se forrige oppgave):</p>
$$(\bX^T\bX+\lambda\bI_p)^{-1}\bX^T=\bX^T(\bX\bX^T+\lambda\bI_N)^{-1}.$$
<p>Venstresiden krever å invertere en $p\times p$-matrise ($5000\times5000$), høyresiden en $N\times N$-matrise ($60\times60$). Ridge-estimatet kan derfor skrives $\hat\beta=\bX^T(\bX\bX^T+\lambda\bI)^{-1}\by$ – en lineærkombinasjon av observasjonene.</p>`);

/* ===================== Matrisederivasjon og optimering ===================== */
X(MD, 'mx-md-1', 1, 'Gradient og minimum av en kvadratisk funksjon', R`<p>La $f(\theta)=3\theta_1-2\theta_2+\theta_1^2+2\theta_1\theta_2+4\theta_2^2$. (a) Finn gradienten ved å derivere komponentvis. (b) Skriv $f$ som $\mathbf a^T\theta+\theta^TA\theta$ med symmetrisk $A$ og finn gradienten med matriseregelen. (c) Finn minimumspunktet og vis at det er et minimum.</p>`,
R`<p>(a) $\partial f/\partial\theta_1=3+2\theta_1+2\theta_2$ og $\partial f/\partial\theta_2=-2+2\theta_1+8\theta_2$.</p>
<p>(b) $\mathbf a=(3,-2)^T$, $A=\begin{pmatrix}1&1\\1&4\end{pmatrix}$ (kryssleddet $2\theta_1\theta_2$ fordeles likt på de to elementene utenfor diagonalen). $\nabla f=\mathbf a+2A\theta=(3+2\theta_1+2\theta_2,\;-2+2\theta_1+8\theta_2)^T$ – samme som (a).</p>
<p>(c) $\nabla f=\mathbf0$ ⇔ $A\theta=-\mathbf a/2=(-1{,}5;\;1)^T$. $\det A=3$, $A^{-1}=\frac13\begin{pmatrix}4&-1\\-1&1\end{pmatrix}$, så $\theta^*=\frac13(-6-1,\;1{,}5+1)^T=(-7/3,\;5/6)^T\approx(-2{,}333;\;0{,}833)$. Hessematrisen er $2A$, som har positiv determinant og positiv diagonal, altså positivt definit: $\theta^*$ er et globalt minimum.</p>`);

X(MD, 'mx-md-2', 1, 'Hvorfor $(A+A^T)\theta$?', R`<p>La $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$ (ikke symmetrisk). (a) Skriv ut $\theta^TA\theta$ og deriver komponentvis. (b) Sammenlign med $(A+A^T)\theta$ og med $2A\theta$. Hvilken formel er riktig?</p>`,
R`<p>(a) $\theta^TA\theta=\theta_1^2+2\theta_1\theta_2+3\theta_2^2$ (elementet $A_{21}=0$ bidrar ikke). Gradient: $(2\theta_1+2\theta_2,\;2\theta_1+6\theta_2)^T$.</p>
<p>(b) $A+A^T=\begin{pmatrix}2&2\\2&6\end{pmatrix}$ gir $(2\theta_1+2\theta_2,\;2\theta_1+6\theta_2)^T$ – riktig. $2A\theta=(2\theta_1+4\theta_2,\;6\theta_2)^T$ – feil. Regelen $2A\theta$ gjelder bare for symmetrisk $A$. I statistikk er matrisene nesten alltid symmetriske ($\bX^T\bX$, $\bX^T\bW\bX$, $\Sigma^{-1}$), men det er lurt å vite hvorfor.</p>`);

X(MD, 'mx-md-3', 2, 'Lagrange: maksimal varians', R`<p>La $\bS=\begin{pmatrix}3&1\\1&3\end{pmatrix}$. (a) Maksimer $\mathbf a^T\bS\mathbf a$ under $\mathbf a^T\mathbf a=1$ med Lagrange-multiplikator. (b) Kontroller ved å sette $\mathbf a=(\cos t,\sin t)^T$. (c) Hva er minimum, og hva betyr resultatet for PCA?</p>`,
R`<p>(a) $\mathcal L=\mathbf a^T\bS\mathbf a-\gamma(\mathbf a^T\mathbf a-1)$. $\nabla_{\mathbf a}\mathcal L=2\bS\mathbf a-2\gamma\mathbf a=\mathbf0$ ⇒ $\bS\mathbf a=\gamma\mathbf a$. Egenverdier: $(3-\gamma)^2=1$ ⇒ $\gamma=4,2$. Verdien av målfunksjonen er $\mathbf a^T\bS\mathbf a=\gamma$, så maksimum er 4 i $\mathbf a=\frac1{\sqrt2}(1,1)^T$.</p>
<p>(b) $\mathbf a^T\bS\mathbf a=3\cos^2t+2\sin t\cos t+3\sin^2t=3+\sin2t$, maksimal (=4) når $2t=\pi/2$, dvs. $t=\pi/4$ – samme retning.</p>
<p>(c) Minimum er 2 i $\frac1{\sqrt2}(1,-1)^T$. Første prinsipalkomponent forklarer $4/(4+2)=2/3$ av variansen.</p>`);

X(MD, 'mx-md-4', 2, 'Newton–Raphson for log-odds', R`<p>3 suksesser av 5 forsøk, modell $p=e^\beta/(1+e^\beta)$. Log-likelihood: $\ell(\beta)=3\beta-5\log(1+e^\beta)$. (a) Finn $\ell'(\beta)$ og $\ell''(\beta)$. (b) Gjør to Newton–Raphson-steg fra $\beta=0$. (c) Sammenlign med den eksakte løsningen.</p>`,
R`<p>(a) $\ell'(\beta)=3-5\frac{e^\beta}{1+e^\beta}=3-5p$ og $\ell''(\beta)=-5p(1-p)$ (bruk $dp/d\beta=p(1-p)$).</p>
<p>(b) Newton: $\beta^{\rm ny}=\beta-\ell'(\beta)/\ell''(\beta)$. Fra $\beta=0$: $p=0{,}5$, $\ell'=0{,}5$, $\ell''=-1{,}25$ ⇒ $\beta=0{,}4$. Ved $0{,}4$: $p=e^{0{,}4}/(1+e^{0{,}4})=1{,}4918/2{,}4918=0{,}5987$, $\ell'=3-2{,}9934=0{,}0066$, $\ell''=-5\cdot0{,}5987\cdot0{,}4013=-1{,}2013$ ⇒ $\beta=0{,}4+0{,}0066/1{,}2013=0{,}4055$.</p>
<p>(c) Score lik null gir $p=3/5$, $\beta=\log(3/2)=0{,}4055$. To steg gir fire riktige desimaler – kvadratisk konvergens.</p>`);

X(MD, 'mx-md-5', 2, 'Gradientnedstigning og skalering', R`<p>Minimer $f(\theta)=\tfrac12\theta^TA\theta-\mathbf b^T\theta$ med $A=\mathrm{diag}(1,10)$ og $\mathbf b=(1,10)^T$, ved $\theta\leftarrow\theta-\gamma\nabla f(\theta)$ fra $\theta=\mathbf0$. (a) Finn $\theta^*$. (b) Vis at feilen $e_j=\theta_j-\theta_j^*$ oppdateres som $e_j\leftarrow(1-\gamma a_j)e_j$. (c) For hvilke $\gamma$ konvergerer metoden? (d) Hva er $\theta$ etter 10 steg med $\gamma=0{,}1$? (e) Hva har dette med standardisering av kovariater å gjøre?</p>`,
R`<p>(a) $\nabla f=A\theta-\mathbf b=\mathbf0$ ⇒ $\theta^*=(1,1)^T$.</p>
<p>(b) $\theta_j-\gamma(a_j\theta_j-b_j)-\theta^*_j=(\theta_j-\theta_j^*)-\gamma a_j(\theta_j-\theta_j^*)$, siden $b_j=a_j\theta_j^*$.</p>
<p>(c) Krever $|1-\gamma a_j|\lt 1$ for alle $j$, dvs. $0\lt\gamma\lt2/\max a_j=0{,}2$.</p>
<p>(d) Koordinat 2: faktor $1-0{,}1\cdot10=0$, så $\theta_2=1$ etter ett steg. Koordinat 1: faktor $0{,}9$, så $e_1=0{,}9^{10}\cdot(-1)=-0{,}349$ og $\theta_1\approx0{,}651$.</p>
<p>(e) Når kurvaturen er svært ulik i ulike retninger (dårlig kondisjonert problem), må læringsraten tilpasses den bratteste retningen, og de flate retningene konvergerer sakte. Standardisering av kovariatene gjør kurvaturen mer lik og gradientmetodene (f.eks. for nevrale nett) mye raskere.</p>`);

X(MD, 'mx-md-6', 3, 'Straff og begrensning', R`<p>Betrakt (i) $\min_\theta(\theta-3)^2+\lambda\theta^2$ og (ii) $\min_\theta(\theta-3)^2$ under $\theta^2\le t$. (a) Løs (i). (b) Løs (ii) for alle $t>0$. (c) Finn sammenhengen mellom $\lambda$ og $t$ som gir samme løsning. (d) Tolk resultatet for ridge-regresjon.</p>`,
R`<p>(a) Derivert: $2(\theta-3)+2\lambda\theta=0$ ⇒ $\theta=3/(1+\lambda)$.</p>
<p>(b) Uten begrensning er minimum i $\theta=3$. Hvis $t\ge9$, er $\theta=3$ tillatt og optimalt. Hvis $t\lt9$, er minimum på randen nærmest 3: $\theta=\sqrt t$.</p>
<p>(c) For $t\lt9$: $3/(1+\lambda)=\sqrt t$ ⇔ $\lambda=3/\sqrt t-1$. Liten $t$ ⇔ stor $\lambda$; $t\ge9$ ⇔ $\lambda=0$.</p>
<p>(d) Det straffede og det begrensede problemet gir samme løsninger, med en én-til-én-sammenheng mellom $\lambda$ og $t$. Det er grunnlaget for den geometriske tolkningen av ridge (sirkel) og lasso (ruter).</p>`);

X(MD, 'mx-md-7', 3, 'Subderivert og myk terskling', R`<p>Minimer $g(\theta)=\tfrac12(z-\theta)^2+\lambda|\theta|$ for $\lambda>0$. (a) Løs for $\theta>0$ og $\theta\lt0$. (b) Bruk subderiverten $\partial|\theta|=[-1,1]$ i $\theta=0$ til å vise at $\theta=0$ er løsningen når $|z|\le\lambda$. (c) Skriv løsningen samlet. (d) Hvorfor blir terskelen $\lambda/2$ med formelarkets skalering $(z-\theta)^2+\lambda|\theta|$?</p>`,
R`<p>(a) $\theta>0$: $g'=-(z-\theta)+\lambda=0$ ⇒ $\theta=z-\lambda$, gyldig hvis $z>\lambda$. $\theta\lt0$: $g'=-(z-\theta)-\lambda=0$ ⇒ $\theta=z+\lambda$, gyldig hvis $z\lt-\lambda$.</p>
<p>(b) I $\theta=0$ er subderiverten $-z+\lambda[-1,1]=[-z-\lambda,\,-z+\lambda]$. Null ligger i intervallet ⇔ $-\lambda\le z\le\lambda$. Siden $g$ er konveks, er $\theta=0$ da minimum.</p>
<p>(c) $\hat\theta=\mathrm{sign}(z)(|z|-\lambda)_+$ – myk terskling.</p>
<p>(d) $(z-\theta)^2+\lambda|\theta|=2\big[\tfrac12(z-\theta)^2+\tfrac\lambda2|\theta|\big]$, så det tilsvarer $\lambda/2$ i formen over.</p>`);

/* ===================== Sannsynlighet og forventning ===================== */
X(SF, 'mx-sf-1', 1, 'Betinget forventning i en tabell', R`<p>Simultanfordeling for $X\in\{0,1\}$ og $Y\in\{1,2,3\}$:</p>
<table><thead><tr><th></th><th>$Y=1$</th><th>$Y=2$</th><th>$Y=3$</th></tr></thead><tbody><tr><td>$X=0$</td><td>0,2</td><td>0,2</td><td>0,1</td></tr><tr><td>$X=1$</td><td>0,1</td><td>0,1</td><td>0,3</td></tr></tbody></table>
<p>(a) Finn $\E(Y\mid X=0)$ og $\E(Y\mid X=1)$. (b) Finn $\E(Y)$ på to måter. (c) Finn $\Var(Y\mid X=x)$ og kontroller $\Var Y=\E[\Var(Y\mid X)]+\Var[\E(Y\mid X)]$. (d) Hva er forventet kvadratisk prediksjonsfeil for den beste prediktoren $f(X)$, og for den beste konstanten?</p>`,
R`<p>(a) $\Pr(X=0)=0{,}5$. $\E(Y\mid X=0)=\frac{1\cdot0{,}2+2\cdot0{,}2+3\cdot0{,}1}{0{,}5}=\frac{0{,}9}{0{,}5}=1{,}8$. $\E(Y\mid X=1)=\frac{0{,}1+0{,}2+0{,}9}{0{,}5}=2{,}4$.</p>
<p>(b) Dobbelt forventning: $0{,}5\cdot1{,}8+0{,}5\cdot2{,}4=2{,}1$. Direkte: $\Pr(Y=1)=0{,}3$, $\Pr(Y=2)=0{,}3$, $\Pr(Y=3)=0{,}4$ ⇒ $0{,}3+0{,}6+1{,}2=2{,}1$.</p>
<p>(c) $\E(Y^2\mid X=0)=(0{,}2+0{,}8+0{,}9)/0{,}5=3{,}8$ ⇒ $\Var=3{,}8-1{,}8^2=0{,}56$. $\E(Y^2\mid X=1)=(0{,}1+0{,}4+2{,}7)/0{,}5=6{,}4$ ⇒ $\Var=6{,}4-5{,}76=0{,}64$. $\E[\Var(Y\mid X)]=0{,}6$; $\Var[\E(Y\mid X)]=0{,}5(1{,}8-2{,}1)^2+0{,}5(2{,}4-2{,}1)^2=0{,}09$. Sum $0{,}69$. Direkte: $\E Y^2=0{,}3+1{,}2+3{,}6=5{,}1$, $\Var Y=5{,}1-4{,}41=0{,}69$.</p>
<p>(d) Beste prediktor $f(0)=1{,}8$, $f(1)=2{,}4$ gir EPE $=\E[\Var(Y\mid X)]=0{,}6$ (den irredusible feilen). Beste konstant $2{,}1$ gir $\Var Y=0{,}69$. Å bruke $X$ reduserer feilen med $\Var[\E(Y\mid X)]=0{,}09$.</p>`);

X(SF, 'mx-sf-2', 1, 'Forventning og kovarians av en lineær transformasjon', R`<p>$\mathbf Z=(Z_1,Z_2)^T$ har $\E\mathbf Z=(1,2)^T$ og $\Var\mathbf Z=\begin{pmatrix}4&1\\1&2\end{pmatrix}$. La $A=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, så $A\mathbf Z=(Z_1+Z_2,\;Z_1-Z_2)^T$. (a) Finn $\E(A\mathbf Z)$ og $\Var(A\mathbf Z)$ med matriseformlene. (b) Kontroller elementene med regnereglene for varians og kovarians av summer.</p>`,
R`<p>(a) $\E(A\mathbf Z)=A\E\mathbf Z=(3,-1)^T$. $A\Sigma=\begin{pmatrix}5&3\\3&-1\end{pmatrix}$, og $A\Sigma A^T=\begin{pmatrix}5+3&5-3\\3-1&3+1\end{pmatrix}=\begin{pmatrix}8&2\\2&4\end{pmatrix}$.</p>
<p>(b) $\Var(Z_1+Z_2)=4+2+2\cdot1=8$. $\Var(Z_1-Z_2)=4+2-2\cdot1=4$. $\Cov(Z_1+Z_2,Z_1-Z_2)=\Var Z_1-\Var Z_2=4-2=2$ (kryssleddene kansellerer).</p>`);

X(SF, 'mx-sf-3', 2, 'Gjennomsnitt av korrelerte variabler', R`<p>$X_1,\dots,X_n$ har varians $\sigma^2$ og parvis korrelasjon $\rho$. (a) Vis at $\Var(\bar X)=\rho\sigma^2+\frac{1-\rho}n\sigma^2$. (b) Vis at $\rho\ge-1/(n-1)$. (c) Hva er grensen når $n\to\infty$, og hva betyr det for random forests?</p>`,
R`<p>(a) $\Var\big(\sum X_i\big)=\sum_i\Var X_i+\sum_{i\ne j}\Cov(X_i,X_j)=n\sigma^2+n(n-1)\rho\sigma^2$. Del på $n^2$: $\frac{\sigma^2}n+\frac{n-1}n\rho\sigma^2=\rho\sigma^2+\frac{1-\rho}n\sigma^2$.</p>
<p>(b) Variansen er ikke-negativ: $n\sigma^2(1+(n-1)\rho)\ge0$ ⇒ $\rho\ge-1/(n-1)$.</p>
<p>(c) $\rho\sigma^2$. Uansett hvor mange trær man tar gjennomsnittet av, gjenstår korrelasjonsdelen – derfor dekorrelerer random forests trærne med $m\lt p$.</p>`);

X(SF, 'mx-sf-4', 2, 'Forventning av en kvadratisk form', R`<p>La $\mathbf z$ ha $\E\mathbf z=\boldsymbol\mu$ og $\Var\mathbf z=\Sigma$. (a) Vis at $\E(\mathbf z^TA\mathbf z)=\tr(A\Sigma)+\boldsymbol\mu^TA\boldsymbol\mu$. (b) Bruk resultatet til å vise at $\E(\mathrm{RSS})=\sigma^2(N-p-1)$ i lineær regresjon. (Hint: $\mathrm{RSS}=\by^T(\bI-\bH)\by$ og $(\bI-\bH)\bX=\mathbf0$.)</p>`,
R`<p>(a) $\mathbf z^TA\mathbf z=\tr(A\mathbf z\mathbf z^T)$. $\E(\mathbf z\mathbf z^T)=\Sigma+\boldsymbol\mu\boldsymbol\mu^T$. Altså $\E(\mathbf z^TA\mathbf z)=\tr(A\Sigma)+\tr(A\boldsymbol\mu\boldsymbol\mu^T)=\tr(A\Sigma)+\boldsymbol\mu^TA\boldsymbol\mu$.</p>
<p>(b) $\mathbf z=\by$, $\boldsymbol\mu=\bX\beta$, $\Sigma=\sigma^2\bI$, $A=\bI-\bH$. Første ledd: $\sigma^2\tr(\bI-\bH)=\sigma^2(N-(p+1))$. Andre ledd: $\beta^T\bX^T(\bI-\bH)\bX\beta=0$ fordi $\bH\bX=\bX$. Derfor er $\hat\sigma^2=\mathrm{RSS}/(N-p-1)$ forventningsrett.</p>`);

X(SF, 'mx-sf-5', 2, 'Bivariat normal: beste prediktor er lineær', R`<p>$(X,Y)$ er bivariat normalfordelt med forventning 0, varians 1 og korrelasjon $\rho$. Det er kjent at $Y\mid X=x\sim N(\rho x,1-\rho^2)$. (a) Hva er den beste prediktoren under kvadratisk tap, og hva er EPE? (b) Vis at den beste <i>lineære</i> prediktoren $a+bX$ har $b=\Cov(X,Y)/\Var X$ og $a=0$, og at den er lik den beste prediktoren her. (c) Beregn EPE for $\rho=0{,}8$.</p>`,
R`<p>(a) $f(x)=\E(Y\mid X=x)=\rho x$, med $\mathrm{EPE}=\E[\Var(Y\mid X)]=1-\rho^2$.</p>
<p>(b) $\E(Y-a-bX)^2=\Var(Y-bX)+(\E Y-a-b\E X)^2=1-2b\rho+b^2+a^2$. Derivasjon gir $a=0$ og $b=\rho=\Cov(X,Y)/\Var X$. Prediktoren $\rho X$ er den samme – under normalitet er regresjonsfunksjonen lineær, og lineær regresjon er optimal.</p>
<p>(c) $1-0{,}64=0{,}36$: $X$ forklarer 64 % av variansen i $Y$.</p>`);

X(SF, 'mx-sf-6', 3, 'Bayes\' formel og Bayes-feilraten', R`<p>To klasser med $\Pr(G=1)=0{,}3$, $X\mid G=1\sim N(2,1)$ og $X\mid G=0\sim N(0,1)$. (a) Finn $\Pr(G=1\mid X=1{,}5)$. (b) Finn Bayes-grensen. (c) Beregn Bayes-feilraten. Bruk $\phi(0{,}5)=0{,}3521$, $\phi(1{,}5)=0{,}1295$, $\Phi(-0{,}576)=0{,}282$ og $1-\Phi(1{,}424)=0{,}077$.</p>`,
R`<p>(a) $\Pr(G=1\mid x)=\frac{0{,}3\,\phi(x-2)}{0{,}3\,\phi(x-2)+0{,}7\,\phi(x)}$. For $x=1{,}5$: teller $0{,}3\cdot0{,}3521=0{,}1056$, nevner $0{,}1056+0{,}7\cdot0{,}1295=0{,}1963$, sannsynlighet $0{,}538$.</p>
<p>(b) Log-odds: $\log\frac{0{,}3}{0{,}7}-\frac12(x-2)^2+\frac12x^2=\log\frac37+2x-2$. Null når $x=\frac{2+\log(7/3)}2=\frac{2+0{,}847}2=1{,}424$.</p>
<p>(c) Feil = $\Pr(G=1)\Pr(X\lt1{,}424\mid G=1)+\Pr(G=0)\Pr(X>1{,}424\mid G=0)=0{,}3\,\Phi(-0{,}576)+0{,}7\,(1-\Phi(1{,}424))=0{,}3\cdot0{,}282+0{,}7\cdot0{,}077=0{,}085+0{,}054=0{,}139$. Ingen klassifikator kan gjøre det bedre enn ca. 13,9 %.</p>`);

X(SF, 'mx-sf-7', 3, 'Antall distinkte observasjoner i et bootstrap-utvalg', R`<p>(a) La $I_i$ være indikatoren for at observasjon $i$ er med i et bootstrap-utvalg av størrelse $N$. Finn $\E(I_i)$. (b) Finn forventet antall distinkte observasjoner. (c) Regn ut for $N=5$ og $N=1000$. (d) Hvorfor er naiv bootstrap-feil for optimistisk?</p>`,
R`<p>(a) $\E I_i=\Pr(i\text{ med})=1-(1-1/N)^N$.</p>
<p>(b) Linearitet av forventning (krever ikke uavhengighet): $\E\sum_iI_i=N\big(1-(1-1/N)^N\big)$.</p>
<p>(c) $N=5$: $5(1-0{,}8^5)=5(1-0{,}328)=3{,}36$. $N=1000$: $1-(0{,}999)^{1000}\approx1-e^{-1{,}0005}=0{,}632$, altså ca. 632.</p>
<p>(d) Omtrent 63 % av observasjonene som modellen evalueres på, er brukt i tilpasningen. Feilen på dem blir da like optimistisk som treningsfeilen.</p>`);

/* ===================== Statistisk inferens ===================== */
X(SI, 'mx-si-1', 1, 'ML-estimat og konfidensintervall for en andel', R`<p>18 av 60 kunder misligholder. (a) Finn ML-estimatet for $p$ ved å derivere log-likelihooden. (b) Finn Fisher-informasjonen og et tilnærmet 95 %-konfidensintervall.</p>`,
R`<p>(a) $\ell(p)=18\log p+42\log(1-p)$. $\ell'(p)=\frac{18}p-\frac{42}{1-p}=0$ ⇒ $18(1-p)=42p$ ⇒ $\hat p=18/60=0{,}3$.</p>
<p>(b) $-\ell''(p)=\frac{18}{p^2}+\frac{42}{(1-p)^2}$; i $\hat p$: $\frac{18}{0{,}09}+\frac{42}{0{,}49}=200+85{,}7=285{,}7=\frac{n}{\hat p(1-\hat p)}$. $\mathrm{SE}=1/\sqrt{285{,}7}=0{,}0592$. KI: $0{,}3\pm1{,}96\cdot0{,}0592=[0{,}184;\,0{,}416]$.</p>`);

X(SI, 'mx-si-2', 1, 'Lese en $t$-test', R`<p>En regresjon med $N=45$ og 5 parametre (inkl. skjæringsledd) gir $\hat\beta_j=0{,}84$ med standardfeil $0{,}31$. (a) Hvor mange frihetsgrader? (b) Regn ut $t$-verdien. (c) Finn et 95 %-KI ($t_{40;\,0{,}025}=2{,}021$). (d) Er $\beta_j$ signifikant på 1 %-nivå? (Tosidig p-verdi er ca. 0,0099.)</p>`,
R`<p>(a) $p+1=5$ parametre gir $N-p-1=45-5=40$ frihetsgrader. (b) $t=0{,}84/0{,}31=2{,}71$. (c) $0{,}84\pm2{,}02\cdot0{,}31=0{,}84\pm0{,}627=[0{,}21;\,1{,}47]$. (d) p ≈ 0,0099 \lt 0,01, så akkurat signifikant på 1 %-nivå. Merk at intervallet ikke inneholder 0, i samsvar med forkastning på 5 %-nivå.</p>`);

X(SI, 'mx-si-3', 2, 'ML for normalfordelingen og skjevhet', R`<p>$Y_1,\dots,Y_n$ uavhengige $N(\mu,\sigma^2)$. (a) Finn ML-estimatorene. (b) Vis at $\E\hat\sigma^2_{ML}=\frac{n-1}n\sigma^2$. (c) Hvordan henger dette sammen med $\mathrm{RSS}/(N-p-1)$ i regresjon?</p>`,
R`<p>(a) $\ell=-\frac n2\log(2\pi\sigma^2)-\frac1{2\sigma^2}\sum(y_i-\mu)^2$. $\partial\ell/\partial\mu=\frac1{\sigma^2}\sum(y_i-\mu)=0$ ⇒ $\hat\mu=\bar y$. $\partial\ell/\partial\sigma^2=-\frac n{2\sigma^2}+\frac1{2\sigma^4}\sum(y_i-\mu)^2=0$ ⇒ $\hat\sigma^2=\frac1n\sum(y_i-\bar y)^2$.</p>
<p>(b) $\sum(Y_i-\bar Y)^2=\sum Y_i^2-n\bar Y^2$. $\E Y_i^2=\sigma^2+\mu^2$ og $\E\bar Y^2=\sigma^2/n+\mu^2$. Så $\E\sum(Y_i-\bar Y)^2=n\sigma^2+n\mu^2-\sigma^2-n\mu^2=(n-1)\sigma^2$.</p>
<p>(c) Én parameter ($\mu$) er estimert, så én frihetsgrad «brukes opp». I regresjon estimeres $p+1$ parametre, og $\E\,\mathrm{RSS}=(N-p-1)\sigma^2$.</p>`);

X(SI, 'mx-si-4', 2, 'Likelihood-ratio-test, AIC og BIC', R`<p>To nøstede logistiske modeller på $N=400$ observasjoner: Modell A har 5 parametre og avvik ($-2\ell$) 512,4; Modell B har 8 parametre og avvik 498,1. (a) Utfør en likelihood-ratio-test på 5 %-nivå ($\chi^2_{3;\,0{,}05}=7{,}81$). (b) Beregn AIC og BIC for begge. (c) Kommenter at kriteriene er uenige.</p>`,
R`<p>(a) $\mathrm{LR}=512{,}4-498{,}1=14{,}3$ på $8-5=3$ frihetsgrader. $14{,}3>7{,}81$: forkast $H_0$ (de tre ekstra koeffisientene er null); p ≈ 0,0025.</p>
<p>(b) AIC: A $=512{,}4+10=522{,}4$; B $=498{,}1+16=514{,}1$. BIC ($\log400=5{,}991$): A $=512{,}4+29{,}96=542{,}4$; B $=498{,}1+47{,}93=546{,}0$.</p>
<p>(c) AIC og testen foretrekker B, BIC foretrekker A. BIC straffer hver parameter med $\log N\approx6$ i stedet for 2, og krever derfor en forbedring i avvik på minst ca. 18 for tre ekstra parametre. Valget avhenger av formålet: prediksjon (AIC) eller enkel, «sann» modell (BIC).</p>`);

X(SI, 'mx-si-5', 2, 'Poisson: ML og standardfeil', R`<p>Antall feil per dag: 3, 1, 4, 2, 5, antatt uavhengig Poisson($\lambda$). (a) Finn $\hat\lambda$. (b) Finn observert informasjon og standardfeil. (c) Gi et tilnærmet 95 %-KI.</p>`,
R`<p>(a) $\ell(\lambda)=\sum y_i\log\lambda-n\lambda-\sum\log y_i!$. $\ell'=\frac{\sum y_i}\lambda-n=0$ ⇒ $\hat\lambda=\bar y=15/5=3$.</p>
<p>(b) $-\ell''(\lambda)=\sum y_i/\lambda^2$; i $\hat\lambda$: $15/9=5/3$. $\mathrm{SE}=\sqrt{3/5}=0{,}775$.</p>
<p>(c) $3\pm1{,}96\cdot0{,}775=[1{,}48;\,4{,}52]$. Med så få observasjoner er normaltilnærmingen grov.</p>`);

X(SI, 'mx-si-6', 3, 'Deltametoden for en sannsynlighet', R`<p>En logistisk modell uten kovariater gir $\hat\beta_0=-1{,}386$ med standardfeil $0{,}25$. (a) Finn $\hat p=e^{\hat\beta_0}/(1+e^{\hat\beta_0})$. (b) Bruk deltametoden $\Var g(\hat\beta)\approx g'(\beta)^2\Var\hat\beta$ til å finne standardfeilen til $\hat p$. (c) Sammenlign med binomisk standardfeil hvis $N=100$, og forklar hvorfor de er like.</p>`,
R`<p>(a) $e^{-1{,}386}=0{,}25$, så $\hat p=0{,}25/1{,}25=0{,}2$.</p>
<p>(b) $g'(\beta)=p(1-p)=0{,}16$. $\mathrm{SE}(\hat p)\approx0{,}16\cdot0{,}25=0{,}04$.</p>
<p>(c) $\sqrt{0{,}2\cdot0{,}8/100}=0{,}04$. Like fordi $\Var\hat\beta_0=1/(Np(1-p))=1/16$, så $\mathrm{SE}(\hat\beta_0)=0{,}25$, og deltametoden gir $p(1-p)\cdot\frac1{\sqrt{Np(1-p)}}=\sqrt{p(1-p)/N}$.</p>`);

X(SI, 'mx-si-7', 3, 'Hvorfor er $t$-statistikken $t$-fordelt?', R`<p>Anta normal lineær modell. Bruk at (i) $\hat\beta\sim N(\beta,\sigma^2(\bX^T\bX)^{-1})$, (ii) $(N-p-1)\hat\sigma^2/\sigma^2\sim\chi^2_{N-p-1}$, og (iii) $\hat\beta$ og $\hat\sigma^2$ er uavhengige, til å vise at $T=\frac{\hat\beta_j-\beta_j}{\hat\sigma\sqrt{v_j}}\sim t_{N-p-1}$, der $v_j=[(\bX^T\bX)^{-1}]_{jj}$. Hvorfor gjelder (iii)?</p>`,
R`<p>Fra (i): $Z=\frac{\hat\beta_j-\beta_j}{\sigma\sqrt{v_j}}\sim N(0,1)$. Fra (ii): $U=(N-p-1)\hat\sigma^2/\sigma^2\sim\chi^2_{N-p-1}$. Da er</p>
$$T=\frac{Z}{\sqrt{U/(N-p-1)}}=\frac{(\hat\beta_j-\beta_j)/(\sigma\sqrt{v_j})}{\hat\sigma/\sigma}=\frac{\hat\beta_j-\beta_j}{\hat\sigma\sqrt{v_j}},$$
<p>og siden $Z$ og $U$ er uavhengige (iii), er $T\sim t_{N-p-1}$ per definisjon. (iii) gjelder fordi $\hat\beta$ er en funksjon av $\bH\by$ og $\hat\sigma^2$ av $(\bI-\bH)\by$. Disse er felles normalfordelt med kovarians $\sigma^2\bH(\bI-\bH)=\mathbf0$, og for normalfordelte vektorer betyr ukorrelert uavhengig.</p>`);
})();
