(function () {
const R = String.raw;
const M = window.STK.math;
const D = (want, assume, rules, steps, meaning) => R`<div class="deriv">
<p><b>1. Hva vi vil vise:</b> ${want}</p>
<p><b>2. Antakelser:</b> ${assume}</p>
<p><b>3. Regler vi bruker:</b> ${rules}</p>
<p><b>4. Mellomregninger:</b></p><ol>${steps.map(s => '<li>' + s + '</li>').join('')}</ol>
<p><b>5. Statistisk betydning:</b> ${meaning}</p></div>`;

/* ---------------- Lineær algebra ---------------- */
M.push({ id: 'matrisederivasjon', group: 'Lineær algebra og optimering', title: 'Matrisederivasjon', must: false, mods: ['m02', 'm03', 'm07'], html: R`
<p>For $\theta\in\R^q$ definerer vi gradienten $\partial f/\partial\theta$ som vektoren av partielle deriverte. Regnereglene under gis i eksamensoppgavene (f.eks. 2026, oppgave 3a) og må kunne brukes flytende.</p>
<div class="formula-box">$$\frac{\partial}{\partial\theta}\mathbf a^T\theta=\mathbf a,\qquad \frac{\partial}{\partial\theta}\theta^TA\theta=(A+A^T)\theta=2A\theta\ \ (A\text{ symmetrisk}),\qquad \frac{\partial^2}{\partial\theta\partial\theta^T}\theta^TA\theta=2A$$</div>
${D('$\\partial(\\theta^TA\\theta)/\\partial\\theta=(A+A^T)\\theta$.', '$A$ er $q\\times q$ og konstant.', 'Definisjonen av partiell derivert; produktregelen.',
 ['Skriv ut: $\\theta^TA\\theta=\\sum_j\\sum_k\\theta_jA_{jk}\\theta_k$.', 'Deriver med hensyn på $\\theta_\\ell$: ledd med $j=\\ell$ gir $\\sum_kA_{\\ell k}\\theta_k$, ledd med $k=\\ell$ gir $\\sum_j\\theta_jA_{j\\ell}$.', 'Sum: $(A\\theta)_\\ell+(A^T\\theta)_\\ell$. Er $A$ symmetrisk blir det $2(A\\theta)_\\ell$.'],
 'Alle «normallikninger» i faget (OLS, WLS, ridge, lokal regresjon) kommer fra å derivere en kvadratisk form og sette lik null. Hessematrisen $2A$ forteller om vi har et minimum ($A$ positivt definit).')}
<p><b>Typisk bruk:</b> $(\by-\bX\beta)^T\bW(\by-\bX\beta)=\by^T\bW\by-2\beta^T\bX^T\bW\by+\beta^T\bX^T\bW\bX\beta$, med gradient $-2\bX^T\bW\by+2\bX^T\bW\bX\beta$.</p>` });

M.push({ id: 'spor', group: 'Lineær algebra og optimering', title: 'Spor, rang og projeksjonsmatriser', must: false, mods: ['m02', 'm03', 'm06'], html: R`
<ul><li>$\tr(A)=\sum_iA_{ii}$; $\tr(A+B)=\tr A+\tr B$; $\tr(AB)=\tr(BA)$ (syklisk); $\tr A=\sum\lambda_i$ (sum av egenverdier).</li>
<li>For en skalar $c$ er $c=\tr(c)$, som gir trikset $\E[\mathbf z^TA\mathbf z]=\tr(A\,\E[\mathbf z\mathbf z^T])$.</li>
<li>En matrise $P$ er en <b>ortogonal projeksjon</b> hvis $P=P^T$ og $P^2=P$. Da er egenverdiene 0 eller 1, og $\tr P=\mathrm{rang}\,P$.</li></ul>
${D('$\\E[\\boldsymbol\\varepsilon^TA\\boldsymbol\\varepsilon]=\\sigma^2\\tr A$ når $\\E\\boldsymbol\\varepsilon=\\mathbf0$, $\\Var\\boldsymbol\\varepsilon=\\sigma^2\\bI$.', 'Konstant $A$.', 'Skalar = sitt eget spor; syklisk spor; linearitet av forventning og spor.',
 ['$\\boldsymbol\\varepsilon^TA\\boldsymbol\\varepsilon=\\tr(\\boldsymbol\\varepsilon^TA\\boldsymbol\\varepsilon)=\\tr(A\\boldsymbol\\varepsilon\\boldsymbol\\varepsilon^T)$.', '$\\E\\tr(A\\boldsymbol\\varepsilon\\boldsymbol\\varepsilon^T)=\\tr(A\\,\\E\\boldsymbol\\varepsilon\\boldsymbol\\varepsilon^T)=\\tr(A\\sigma^2\\bI)=\\sigma^2\\tr A$.'],
 'Med $A=\\bI-\\bH$ gir dette $\\E(\\mathrm{RSS})=\\sigma^2(N-p-1)$, som forklarer nevneren i $\\hat\\sigma^2$. Spor er også grunnlaget for «effektive frihetsgrader» $\\tr\\bS$.')}` });

M.push({ id: 'egenverdier', group: 'Lineær algebra og optimering', title: 'Egenverdier, spektraldekomposisjon og SVD', must: false, mods: ['m03', 'm06', 'm12'], html: R`
<div class="def"><b>Spektralteoremet</b><br>En symmetrisk $p\times p$-matrise $A$ kan skrives $A=\mathbf V\Lambda\mathbf V^T$ med ortonormale egenvektorer i $\mathbf V$ og reelle egenverdier i $\Lambda$. $A$ er positivt (semi)definit ⇔ alle egenverdier $\gt 0$ ($\ge0$). Da er $A^{-1}=\mathbf V\Lambda^{-1}\mathbf V^T$ og $A+\lambda\bI=\mathbf V(\Lambda+\lambda\bI)\mathbf V^T$.</div>
<div class="def"><b>Singulærverdidekomposisjon</b><br>$\bX=\mathbf U\mathbf D\mathbf V^T$ ($N\times p$), $\mathbf U^T\mathbf U=\bI_p$, $\mathbf V^T\mathbf V=\bI_p$, $\mathbf D=\mathrm{diag}(d_1\ge\dots\ge d_p\ge0)$. Da er $\bX^T\bX=\mathbf V\mathbf D^2\mathbf V^T$: høyresingulærvektorene er egenvektorene til $\bX^T\bX$ og $d_j^2$ egenverdiene.</div>
<p><b>Bruk i faget:</b> ridge ($d_j^2/(d_j^2+\lambda)$), PCA ($\mathbf v_j$ er prinsipalkomponentretningene, $d_j^2/N$ variansene), glattematriser ($\rho_k=1/(1+\lambda d_k)$), LDA-beregninger (sfæring med $\hat\Sigma^{-1/2}$).</p>
<p><b>2×2-oppskrift:</b> egenverdiene til $\begin{pmatrix}a&b\\b&c\end{pmatrix}$ løser $\lambda^2-(a+c)\lambda+(ac-b^2)=0$.</p>` });

M.push({ id: 'optimering', group: 'Lineær algebra og optimering', title: 'Optimering: førsteordensbetingelser, Lagrange, konveksitet og gradientmetoder', must: false, mods: ['m03', 'm05', 'm11'], html: R`
<ul><li><b>Ubetinget:</b> sett gradienten lik null; sjekk at Hessematrisen er positivt definit (minimum). En konveks funksjon har bare globale minima.</li>
<li><b>Med likhetsbetingelse</b> $g(\theta)=c$: Lagrange-funksjon $\mathcal L=f(\theta)-\gamma(g(\theta)-c)$; løs $\nabla_\theta\mathcal L=0$ og $g=c$. Brukes for PCA og ESL 4.1.</li>
<li><b>Straff vs. begrensning:</b> $\min\mathrm{RSS}+\lambda J(\beta)$ ⇔ $\min\mathrm{RSS}$ gitt $J(\beta)\le t$ (for konvekse $J$).</li>
<li><b>Ikke-deriverbare punkter</b> (lasso): bruk subderivert; minimum der $0\in\partial f$.</li>
<li><b>Newton–Raphson</b> (formelarket 6d): $\theta^{(s+1)}=\theta^{(s)}-H^{-1}\nabla\ell$. Kvadratisk konvergens nær løsningen. Logistisk regresjon: IRLS.</li>
<li><b>Gradientnedstigning:</b> $\theta\leftarrow\theta-\gamma\nabla R(\theta)$ med læringsrate $\gamma$; nevrale nett (tilbakepropagering). Ikke-konvekse problemer gir lokale minima.</li>
<li><b>Koordinatvis optimering:</b> optimer én blokk om gangen – backfitting (GAM), K-means (alternerer tilordning og sentre), koordinatvis nedstigning for lasso.</li></ul>` });

/* ---------------- Sannsynlighet ---------------- */
M.push({ id: 'lineaertransf', group: 'Sannsynlighetsregning', title: 'Forventning og kovarians av lineære transformasjoner', must: false, mods: ['m02', 'm03', 'm09'], html: R`
<div class="formula-box">$$\E(A\mathbf Z+\mathbf b)=A\E\mathbf Z+\mathbf b,\qquad \Var(A\mathbf Z+\mathbf b)=A\Var(\mathbf Z)A^T,\qquad \Cov(A\mathbf Z,B\mathbf Z)=A\Var(\mathbf Z)B^T$$
$$\Var\Big(\sum_ib_iX_i\Big)=\sum_ib_i^2\Var X_i+\sum_{i\ne j}b_ib_j\Cov(X_i,X_j)$$</div>
${D('$\\Var(A\\mathbf Z)=A\\Var(\\mathbf Z)A^T$.', '$\\mathbf Z$ har endelige andremomenter; $A$ konstant.', 'Definisjonen $\\Var\\mathbf Y=\\E[(\\mathbf Y-\\E\\mathbf Y)(\\mathbf Y-\\E\\mathbf Y)^T]$; linearitet av forventning.',
 ['$A\\mathbf Z-\\E(A\\mathbf Z)=A(\\mathbf Z-\\boldsymbol\\mu)$.', '$\\Var(A\\mathbf Z)=\\E[A(\\mathbf Z-\\boldsymbol\\mu)(\\mathbf Z-\\boldsymbol\\mu)^TA^T]=A\\,\\E[(\\mathbf Z-\\boldsymbol\\mu)(\\mathbf Z-\\boldsymbol\\mu)^T]A^T$.'],
 'Gir $\\Var\\hat\\beta=\\sigma^2(\\bX^T\\bX)^{-1}$, $\\Var\\hat\\beta_W$, $\\Cov(\\hat{\\mathbf f})=\\sigma^2\\bS\\bS^T$ og variansen til et gjennomsnitt av korrelerte trær.')}` });

M.push({ id: 'normal', group: 'Sannsynlighetsregning', title: 'Multivariat normalfordeling og avledede fordelinger', must: false, mods: ['m02', 'm05'], html: R`
<p>$\mathbf X\sim N_d(\boldsymbol\mu,\Sigma)$ har tetthet $f(\mathbf x)=(2\pi)^{-d/2}|\Sigma|^{-1/2}\exp\big(-\tfrac12(\mathbf x-\boldsymbol\mu)^T\Sigma^{-1}(\mathbf x-\boldsymbol\mu)\big)$ (formelarket 8f).</p>
<ul><li>$A\mathbf X+\mathbf b\sim N(A\boldsymbol\mu+\mathbf b,A\Sigma A^T)$ ⇒ $\hat\beta\sim N(\beta,\sigma^2(\bX^T\bX)^{-1})$.</li>
<li>Komponenter er uavhengige ⇔ ukorrelerte (bare for multinormal!).</li>
<li>$\chi^2_n$: sum av $n$ uavhengige $Z^2$. $t_n=Z/\sqrt{U/n}$. $F_{q,n}=\frac{U_1/q}{U_2/n}$ med uavhengige $\chi^2$.</li>
<li>$\log f(\mathbf x)=-\tfrac d2\log(2\pi)-\tfrac12\log|\Sigma|-\tfrac12(\mathbf x-\boldsymbol\mu)^T\Sigma^{-1}(\mathbf x-\boldsymbol\mu)$ – utgangspunktet for LDA og QDA.</li>
<li>Mahalanobis-avstand $(\mathbf x-\boldsymbol\mu)^T\Sigma^{-1}(\mathbf x-\boldsymbol\mu)$: LDA klassifiserer til nærmeste sentroid i denne avstanden (korrigert for $\log\pi_k$).</li></ul>` });

M.push({ id: 'betinget', group: 'Sannsynlighetsregning', title: 'Betinget forventning, dobbelt forventning og Bayes\' formel', must: false, mods: ['m01', 'm05'], html: R`
<div class="formula-box">$$\E(Y)=\E[\E(Y\mid X)],\qquad \Var(Y)=\E[\Var(Y\mid X)]+\Var[\E(Y\mid X)],\qquad \Pr(G=k\mid x)=\frac{\pi_kf_k(x)}{\sum_\ell\pi_\ell f_\ell(x)}$$</div>
<p>Den totale variansformelen viser direkte at $\E(Y\mid X)$ er den beste prediktoren: den «forklarer» $\Var[\E(Y\mid X)]$, og det som gjenstår er den irredusible feilen $\E[\Var(Y\mid X)]$.</p>
<p><b>Binomisk:</b> $\E=np$, $\Var=np(1-p)$, maksimert i $p=1/2$ (eksamen 2021 1a). Summer av uavhengige binomiske med samme $p$ er binomiske (eksamen 2023 2a).</p>` });

/* ---------------- Inferens ---------------- */
M.push({ id: 'ml', group: 'Statistisk inferens', title: 'Maksimum likelihood, Newton–Raphson og asymptotisk normalitet', must: false, mods: ['m02', 'm03', 'm05'], html: R`
<p>Formelarket 6: $L(\theta)=\prod_if(x_i;\theta)$, $\ell=\log L$, $\hat\theta=\argmax\ell$. Løs score-likningen $\partial\ell/\partial\theta=0$. Asymptotisk $\hat\theta\approx N(\theta,J(\hat\theta)^{-1})$ med observert informasjon $J=-\partial^2\ell/\partial\theta\partial\theta^T$. Standardfeil i R-utskrifter er kvadratroten av diagonalen i $J(\hat\theta)^{-1}$, og «z value» er $\hat\theta_j/\mathrm{SE}$.</p>
${D('For den normale lineære modellen er $-2\\ell(\\hat\\theta)=N\\log(2\\pi\\hat\\sigma^2)+N$ med $\\hat\\sigma^2=\\mathrm{RSS}/N$.', '$y_i\\sim N(x_i^T\\beta,\\sigma^2)$ uavhengige.', 'Logaritme av produkt = sum av logaritmer; derivasjon.',
 ['$\\ell(\\beta,\\sigma^2)=-\\tfrac N2\\log(2\\pi\\sigma^2)-\\tfrac1{2\\sigma^2}\\sum_i(y_i-x_i^T\\beta)^2$.', 'For fast $\\sigma^2$ maksimeres $\\ell$ av OLS-estimatet $\\hat\\beta$ (minimerer RSS).', '$\\partial\\ell/\\partial\\sigma^2=-\\tfrac N{2\\sigma^2}+\\tfrac{\\mathrm{RSS}}{2\\sigma^4}=0$ ⇒ $\\hat\\sigma^2_{ML}=\\mathrm{RSS}/N$.', 'Sett inn: $\\ell=-\\tfrac N2\\log(2\\pi\\hat\\sigma^2)-\\tfrac N2$.'],
 'AIC og BIC for lineære modeller avhenger av dataene bare gjennom $N\\log\\mathrm{RSS}$. ML-estimatet av $\\sigma^2$ deler med $N$ og er forventningsskjevt; det forventningsrette estimatet deler med $N-p-1$.')}
<p><b>Avvik og likelihood-ratio-test:</b> for nøstede modeller er $2(\ell_1-\ell_0)\approx\chi^2_q$ under $H_0$. Lav log-likelihood i en redusert modell er alltid forventet – spørsmålet er om forskjellen er større enn straffen (eksamen 2018 1c, 2022 3b).</p>` });

/* ---------------- Sentrale utledninger ---------------- */
M.push({ id: 'ols', group: 'Sentrale utledninger', title: 'Minste kvadraters estimator og egenskapene', must: true, mods: ['m02'], html: D(
 '$\\hat\\beta=(\\bX^T\\bX)^{-1}\\bX^T\\by$ minimerer RSS, er forventningsrett og har $\\Var\\hat\\beta=\\sigma^2(\\bX^T\\bX)^{-1}$.',
 '$\\bX$ fast med full kolonnerang; $\\E\\boldsymbol\\varepsilon=\\mathbf0$; $\\Var\\boldsymbol\\varepsilon=\\sigma^2\\bI$.',
 'Matrisederivasjon; $\\E(A\\mathbf Z)=A\\E\\mathbf Z$; $\\Var(A\\mathbf Z)=A\\Var(\\mathbf Z)A^T$.',
 ['$\\mathrm{RSS}=\\by^T\\by-2\\beta^T\\bX^T\\by+\\beta^T\\bX^T\\bX\\beta$.', 'Gradient $-2\\bX^T\\by+2\\bX^T\\bX\\beta=\\mathbf0$ ⇒ $\\hat\\beta=(\\bX^T\\bX)^{-1}\\bX^T\\by$; Hessian $2\\bX^T\\bX$ positivt definit.', '$\\hat\\beta=\\beta+(\\bX^T\\bX)^{-1}\\bX^T\\boldsymbol\\varepsilon$ ⇒ $\\E\\hat\\beta=\\beta$.', '$\\Var\\hat\\beta=(\\bX^T\\bX)^{-1}\\bX^T(\\sigma^2\\bI)\\bX(\\bX^T\\bX)^{-1}=\\sigma^2(\\bX^T\\bX)^{-1}$.'],
 'Grunnlaget for $t$-tester, konfidensintervaller og Gauss–Markov. Store diagonalelementer i $(\\bX^T\\bX)^{-1}$ (korrelerte kovariater) gir usikre koeffisienter.') });

M.push({ id: 'wls', group: 'Sentrale utledninger', title: 'Vektet minste kvadrat', must: true, mods: ['m02', 'm07'], html: D(
 '$\\hat\\beta_W=(\\bX^T\\bW\\bX)^{-1}\\bX^T\\bW\\by$, forventningsrett, $\\Var\\hat\\beta_W=\\sigma^2(\\bX^T\\bW\\bX)^{-1}$ (eksamen 2023 oppg. 3).',
 '$\\Var\\varepsilon_i=\\sigma^2/w_i$, uavhengige feil, kjente vekter.',
 'Diagonal matrise: $\\mathbf r^T\\bW\\mathbf r=\\sum w_ir_i^2$; matrisederivasjon; kovarians av lineær transformasjon.',
 ['$\\sum_iw_i(y_i-x_i^T\\beta)^2=(\\by-\\bX\\beta)^T\\bW(\\by-\\bX\\beta)$.', 'Gradient: $-2\\bX^T\\bW\\by+2\\bX^T\\bW\\bX\\beta=\\mathbf0$.', '$\\hat\\beta_W-\\beta=(\\bX^T\\bW\\bX)^{-1}\\bX^T\\bW\\boldsymbol\\varepsilon$ ⇒ forventning $\\mathbf0$.', '$\\Var\\hat\\beta_W=(\\bX^T\\bW\\bX)^{-1}\\bX^T\\bW\\,\\sigma^2\\bW^{-1}\\,\\bW\\bX(\\bX^T\\bW\\bX)^{-1}=\\sigma^2(\\bX^T\\bW\\bX)^{-1}$.', 'Transformasjon $\\tilde y_i=\\sqrt{w_i}y_i$, $\\tilde x_i=\\sqrt{w_i}x_i$ gir homoskedastiske feil, og OLS på transformerte data gir $\\hat\\beta_W$.'],
 'Observasjoner med lav varians får mest vekt. Samme formel med $w_i=K_\\lambda(x_0,x_i)$ gir lokal regresjon (eksamen 2026 oppg. 3), og med $w_i=p_i(1-p_i)$ et IRLS-steg i logistisk regresjon.') });

M.push({ id: 'ridge', group: 'Sentrale utledninger', title: 'Ridge-estimatoren og det ortonormale tilfellet', must: true, mods: ['m03'], html: D(
 '$\\hat\\beta_0=\\bar y$ og $\\hat\\beta^{\\rm ridge}=(\\bX^T\\bX+\\lambda\\bI)^{-1}\\bX^T\\by$; for $\\bX^T\\bX=\\bI$ er $\\hat\\beta^{\\rm ridge}=\\hat\\beta^{\\rm ls}/(1+\\lambda)$.',
 'Sentrerte kovariater ($\\sum_ix_{ij}=0$); $\\beta_0$ straffes ikke; $\\lambda\\gt 0$.',
 'Partiell derivasjon; matrisederivasjon.',
 ['$\\partial/\\partial\\beta_0$: $-2\\sum_i(y_i-\\beta_0-x_i^T\\beta)=-2N(\\bar y-\\beta_0)=0$ ⇒ $\\hat\\beta_0=\\bar y$.', 'Med sentrert $\\by$: minimer $(\\by-\\bX\\beta)^T(\\by-\\bX\\beta)+\\lambda\\beta^T\\beta$.', 'Gradient $-2\\bX^T\\by+2\\bX^T\\bX\\beta+2\\lambda\\beta=\\mathbf0$ ⇒ $(\\bX^T\\bX+\\lambda\\bI)\\beta=\\bX^T\\by$.', 'Ortonormal: $\\bX^T\\bX=\\bI$ ⇒ $\\hat\\beta^{\\rm ridge}=\\frac1{1+\\lambda}\\bX^T\\by=\\frac{\\hat\\beta^{\\rm ls}}{1+\\lambda}$; $\\E=\\frac{\\beta}{1+\\lambda}$, $\\Var=\\frac{\\sigma^2}{(1+\\lambda)^2}\\bI$.'],
 'Krymping gir bias $-\\frac{\\lambda}{1+\\lambda}\\beta$ men varians redusert med faktoren $(1+\\lambda)^{-2}$; litt krymping reduserer alltid MSE. Eksamen 2017 oppg. 3, 2018 oppg. 2 og 2022 oppg. 2 var varianter.') });

M.push({ id: 'biasvar', group: 'Sentrale utledninger', title: 'Bias–varians-dekomponeringen', must: true, mods: ['m01', 'm03'], html: D(
 '$\\E[(Y-\\hat f(x_0))^2]=\\sigma^2_\\varepsilon+[\\E\\hat f(x_0)-f(x_0)]^2+\\Var\\hat f(x_0)$.',
 '$Y=f(x_0)+\\varepsilon$, $\\E\\varepsilon=0$, $\\Var\\varepsilon=\\sigma_\\varepsilon^2$, $\\varepsilon$ uavhengig av treningsdata (og dermed av $\\hat f$).',
 'Legg til og trekk fra; linearitet; $\\E(XY)=\\E X\\E Y$ ved uavhengighet.',
 ['$Y-\\hat f=\\varepsilon+(f-\\E\\hat f)+(\\E\\hat f-\\hat f)$.', 'Kvadrer: seks ledd. $\\E[\\varepsilon(f-\\E\\hat f)]=0$, $\\E[\\varepsilon(\\E\\hat f-\\hat f)]=\\E\\varepsilon\\,\\E(\\E\\hat f-\\hat f)=0$, $\\E[(f-\\E\\hat f)(\\E\\hat f-\\hat f)]=(f-\\E\\hat f)\\cdot0=0$.', 'Gjenstår $\\E\\varepsilon^2+(f-\\E\\hat f)^2+\\E(\\hat f-\\E\\hat f)^2$.'],
 'Fleksible metoder har lav bias men høy varians, og omvendt. For $k$-NN: bias avhenger av hvor langt naboene ligger, varians $\\sigma^2/k$. Eksamen 2017 2f og 2021 1a.') });

M.push({ id: 'optimisme', group: 'Sentrale utledninger', title: 'Optimisme og effektive frihetsgrader', must: true, mods: ['m03', 'm06'], html: D(
 'For en lineær glatter $\\hat\\by=\\bS\\by$ er $\\sum_i\\Cov(\\hat y_i,y_i)=\\sigma^2\\tr\\bS$, slik at optimismen er $\\frac{2\\sigma^2}{N}\\tr\\bS$.',
 '$\\bS$ avhenger ikke av $\\by$; $\\Var\\by=\\sigma^2\\bI$.',
 '$\\Cov(A\\mathbf Z,\\mathbf Z)=A\\Var\\mathbf Z$; spor.',
 ['$\\Cov(\\hat\\by,\\by)=\\Cov(\\bS\\by,\\by)=\\bS\\Var(\\by)=\\sigma^2\\bS$.', '$\\sum_i\\Cov(\\hat y_i,y_i)=\\tr(\\sigma^2\\bS)=\\sigma^2\\tr\\bS$.', 'For OLS: $\\bS=\\bH$, $\\tr\\bH=p+1$.'],
 'Begrunner definisjonen $\\mathrm{df}=\\tr\\bS$ for ridge, splines, kjerneglattere og GAM (formelarket 1a), og dermed $C_p$ og AIC for slike modeller.') });

M.push({ id: 'lda', group: 'Sentrale utledninger', title: 'Beslutningsgrenser: logistisk regresjon, LDA og QDA', must: true, mods: ['m05'], html: D(
 'Grensen $\\Pr(G=1\\mid x)=\\Pr(G=0\\mid x)$ er lineær for logistisk regresjon og LDA, og kvadratisk for QDA (eksamen 2025 oppg. 2).',
 'Logistisk: $\\log\\frac{p}{1-p}=\\beta_0+x^T\\beta$. LDA: $X\\mid G=k\\sim N(\\mu_k,\\Sigma)$. QDA: $X\\mid G=k\\sim N(\\mu_k,\\Sigma_k)$.',
 'Bayes\' formel; logaritmen til normaltettheten; utgang av kvadratiske former.',
 ['Like sannsynligheter ⇔ log-odds $=0$. Logistisk: $\\beta_0+x^T\\beta=0$ – et hyperplan ($p+1$ parametre).', 'LDA: log-odds $=\\log\\frac{\\pi_1}{\\pi_0}-\\tfrac12(x-\\mu_1)^T\\Sigma^{-1}(x-\\mu_1)+\\tfrac12(x-\\mu_0)^T\\Sigma^{-1}(x-\\mu_0)$.', 'Gang ut; $x^T\\Sigma^{-1}x$ kansellerer: $\\log\\frac{\\pi_1}{\\pi_0}-\\tfrac12(\\mu_1^T\\Sigma^{-1}\\mu_1-\\mu_0^T\\Sigma^{-1}\\mu_0)+(\\mu_1-\\mu_0)^T\\Sigma^{-1}x=0$.', 'QDA: $\\log\\frac{\\pi_1}{\\pi_0}-\\tfrac12\\log\\frac{|\\Sigma_1|}{|\\Sigma_0|}-\\tfrac12x^T(\\Sigma_1^{-1}-\\Sigma_0^{-1})x+x^T(\\Sigma_1^{-1}\\mu_1-\\Sigma_0^{-1}\\mu_0)+\\text{konst}=0$ – kvadratisk.', 'Parametre: logistisk $p+1$; LDA $1+2p+p(p+1)/2$; diagonal QDA $4p+1$; QDA $p^2+3p+1$.'],
 'Grensens form og modellens antall parametre er to ulike mål på kompleksitet; begge påvirker bias og varians.') });

M.push({ id: 'logistisk', group: 'Sentrale utledninger', title: 'Logistisk regresjon: score, Hessian og IRLS', must: true, mods: ['m05'], html: D(
 '$\\nabla\\ell=\\bX^T(\\by-\\mathbf p)$, $\\nabla^2\\ell=-\\bX^T\\bW\\bX$, og Newton-steget er en vektet regresjon.',
 'Uavhengige $y_i\\in\\{0,1\\}$, $p_i=e^{x_i^T\\beta}/(1+e^{x_i^T\\beta})$.',
 'Kjerneregel; $\\frac{d}{d\\eta}\\log(1+e^\\eta)=\\frac{e^\\eta}{1+e^\\eta}$; $\\frac{dp}{d\\eta}=p(1-p)$; Newton–Raphson.',
 ['$\\ell=\\sum_i[y_ix_i^T\\beta-\\log(1+e^{x_i^T\\beta})]$.', '$\\partial\\ell/\\partial\\beta=\\sum_ix_i(y_i-p_i)$.', '$\\partial^2\\ell/\\partial\\beta\\partial\\beta^T=-\\sum_ix_ix_i^Tp_i(1-p_i)$.', 'Newton: $\\beta^{\\rm new}=\\beta+(\\bX^T\\bW\\bX)^{-1}\\bX^T(\\by-\\mathbf p)=(\\bX^T\\bW\\bX)^{-1}\\bX^T\\bW\\mathbf z$, $\\mathbf z=\\bX\\beta+\\bW^{-1}(\\by-\\mathbf p)$.'],
 'Log-likelihooden er konkav (entydig maksimum når det finnes). Score-likningene gir $\\sum\\hat p_i=\\sum y_i$. Standardfeilene i R-utskriften er fra $(\\bX^T\\bW\\bX)^{-1}$.') });

M.push({ id: 'lokalregresjon', group: 'Sentrale utledninger', title: 'Lokal regresjon på matriseform', must: true, mods: ['m07'], html: D(
 '$\\hat\\theta_x=(\\mathbf B^T\\bW_x\\mathbf B)^{-1}\\mathbf B^T\\bW_x\\by$; med $b=1$ fås NW (kjernevekter) og $k$-NN (indikatorvekter). Eksamen 2026 oppg. 3.',
 'Kjente vekter $w(x,x_i)\\ge0$; $\\mathbf B^T\\bW_x\\mathbf B$ inverterbar.',
 'Diagonal kvadratisk form; matrisederivasjon.',
 ['$\\sum_iw(x,x_i)(y_i-b(x_i)^T\\theta)^2=(\\by-\\mathbf B\\theta)^T\\bW_x(\\by-\\mathbf B\\theta)$.', 'Gradient $-2\\mathbf B^T\\bW_x\\by+2\\mathbf B^T\\bW_x\\mathbf B\\theta=\\mathbf0$.', '$b=1$: $\\mathbf B^T\\bW_x\\mathbf B=\\sum_iw_i$, $\\mathbf B^T\\bW_x\\by=\\sum_iw_iy_i$.', '$w_i=K_\\lambda(x,x_i)$ ⇒ Nadaraya–Watson; $w_i=I(x_i\\in N_k(x))$ ⇒ $\\frac1k\\sum_{N_k(x)}y_i$.'],
 'Lokale metoder er vektede regresjoner i hvert punkt. De er lineære glattere med $\\mathrm{df}=\\tr\\bS_\\lambda$, og svikter i høy dimensjon fordi nabolagene ikke er lokale.') });

M.push({ id: 'bagging', group: 'Sentrale utledninger', title: 'Bagging og variansen til et gjennomsnitt av korrelerte trær', must: true, mods: ['m09'], html: D(
 '(i) $\\E(Y-\\hat f^*)^2\\ge\\E(Y-f_{\\rm ag})^2$; (ii) $\\Var(\\frac1B\\sum T_b)=\\rho\\sigma^2+\\frac{1-\\rho}B\\sigma^2$.',
 '(i) $f_{\\rm ag}=\\E\\hat f^*$, ny $Y$ uavhengig av utvalget. (ii) Identisk fordelte $T_b$ med varians $\\sigma^2$ og parvis korrelasjon $\\rho$.',
 'Legg til og trekk fra; uavhengighet; varians av sum (formelarket 7).',
 ['(i) $Y-\\hat f^*=(Y-f_{\\rm ag})+(f_{\\rm ag}-\\hat f^*)$; kryssleddet har forventning 0; $\\E(f_{\\rm ag}-\\hat f^*)^2=\\Var\\hat f^*\\ge0$.', '(ii) $\\Var\\sum_bT_b=B\\sigma^2+B(B-1)\\rho\\sigma^2$; del på $B^2$.'],
 'Aggregering fjerner variansen til enkeltestimatet; korrelasjon mellom trærne setter en nedre grense $\\rho\\sigma^2$, som random forests senker ved å trekke $m\\lt p$ kovariater per splitt. Eksamen 2024 oppg. 2.') });

M.push({ id: 'pca', group: 'Sentrale utledninger', title: 'Prinsipalkomponenter via Lagrange', must: true, mods: ['m03', 'm12'], html: D(
 '$\\argmax_{\\mathbf a^T\\mathbf a=1}\\mathbf a^T\\bS\\mathbf a$ er egenvektoren til største egenverdi, og maksimal varians er egenverdien.',
 '$\\bS$ symmetrisk positivt semidefinit (utvalgskovariansmatrise).',
 'Lagrange-multiplikator; $\\partial(\\mathbf a^T\\bS\\mathbf a)/\\partial\\mathbf a=2\\bS\\mathbf a$.',
 ['$\\mathcal L=\\mathbf a^T\\bS\\mathbf a-\\gamma(\\mathbf a^T\\mathbf a-1)$.', '$2\\bS\\mathbf a-2\\gamma\\mathbf a=0$ ⇒ $\\bS\\mathbf a=\\gamma\\mathbf a$.', '$\\mathbf a^T\\bS\\mathbf a=\\gamma$ ⇒ velg største $\\gamma$.', 'Neste komponent med ekstra krav $\\mathbf a^T\\mathbf a_1=0$ gir nest største egenvektor.'],
 'Komponentene er ukorrelerte og ordnet etter varians; andel forklart varians er $\\gamma_k/\\sum\\gamma_j$. Grunnlag for PCR og dimensjonsreduksjon før klustring.') });

M.push({ id: 'klustring', group: 'Sentrale utledninger', title: 'Klustringskriteriet: $T=W+B$ og K-means', must: true, mods: ['m12'], html: D(
 '$T=W(C)+B(C)$, og med kvadrert euklidsk avstand $W(C)=\\sum_kN_k\\sum_{C(i)=k}\\lVert x_i-\\bar x_k\\rVert^2$.',
 'Klyngene er disjunkte og dekker alle punkter; $d_{ii\'}=\\lVert x_i-x_{i\'}\\rVert^2$ i andre del.',
 'Oppsplitting av summer; legg til og trekk fra $\\bar x_k$; $\\sum_{C(i)=k}(x_i-\\bar x_k)=\\mathbf0$.',
 ['$\\sum_{i\'}d_{ii\'}=\\sum_{C(i\')=C(i)}d_{ii\'}+\\sum_{C(i\')\\ne C(i)}d_{ii\'}$; summer over $i$ og gang med $\\tfrac12$.', '$\\lVert x_i-x_{i\'}\\rVert^2=\\lVert x_i-\\bar x_k\\rVert^2+\\lVert x_{i\'}-\\bar x_k\\rVert^2-2(x_i-\\bar x_k)^T(x_{i\'}-\\bar x_k)$.', 'Summer over $i,i\'$ i klynge $k$: kryssleddet blir 0, resten $2N_k\\sum_i\\lVert x_i-\\bar x_k\\rVert^2$; gang med $\\tfrac12$.'],
 'Å minimere spredning innad er å maksimere spredning mellom klynger. K-means alternerer mellom å oppdatere sentre (gjennomsnitt minimerer kvadratsum) og tilordninger, og finner et lokalt minimum.') });

M.push({ id: 'bootstrap', group: 'Sentrale utledninger', title: 'Bootstrap: sannsynligheten 0,632', must: false, mods: ['m03', 'm09'], html: D(
 '$\\Pr(i\\in\\mathcal Z^*)=1-(1-1/N)^N\\to1-e^{-1}\\approx0{,}632$.',
 'Bootstrap-utvalg av størrelse $N$ trukket uniformt med tilbakelegging.',
 'Komplementsetningen; uavhengige trekninger; $(1+x/N)^N\\to e^x$.',
 ['Én trekning bommer på $i$ med sannsynlighet $1-1/N$.', '$N$ uavhengige trekninger bommer alle: $(1-1/N)^N$.', 'Grense: $(1-1/N)^N\\to e^{-1}=0{,}368$.'],
 'Hvert bootstrap-utvalg inneholder ca. 63,2 % av observasjonene; resten er out-of-bag. Forklarer vektene i 0.632-estimatoren og OOB-feilen i random forests.') });
})();
