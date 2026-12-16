(function () {
const R = String.raw;
const U = 'https://www.uio.no/studier/emner/matnat/math/STK2100/';
const L = U + 'v26/undervisningsmateriell/losningsforslag/';
window.STK.modules.push({
id: 'm06', num: 6, title: 'Basisutvidelser og splines', short: 'Splines',
eslShort: 'ESL 5.1–5.6', deps: ['m02', 'm03'],
esl: R`5.1 Introduction (s. 139), 5.2 Piecewise Polynomials and Splines (s. 141) inkl. 5.2.1 Natural Cubic Splines (s. 144), 5.3 Filtering and Feature Extraction (s. 150), 5.4 Smoothing Splines (s. 151) – <b>bare de to første avsnittene og likning (5.16)</b> ifølge pensum 2025/foliene 2026 – med 5.4.1 Degrees of Freedom and Smoother Matrices (s. 153), 5.5 Automatic Selection of the Smoothing Parameters (s. 156), 5.6 Nonparametric Logistic Regression (s. 161). <span class="faint">2024: 5.1, 5.2, 5.4, 5.5.</span>`,
islr: R`7.1–7.5 (polynomer, trinnfunksjoner, basisfunksjoner, regresjonssplines, glattende splines).`,
lectures: [{ label: 'STK2100-6: Basis expansions and regularisation (v26)', url: U + 'v26/undervisningsmateriell/presentasjoner-i-rekkefolge/stk2100-6.pdf' }],
intro: R`<p>Lineære modeller er sjelden sanne, men vi kan gjøre dem fleksible ved å erstatte $x$ med <b>basisfunksjoner</b> $h_m(x)$ og fortsatt bruke lineær regresjon. Splines – stykkevise polynomer som er glatte i skjøtene – er den viktigste typen. Med <b>glattende splines</b> lar vi i stedet en straff på krumning styre fleksibiliteten. Dette er grunnlaget for de additive modellene (GAM) som har stått på hver eneste regresjonsoppgave på eksamen 2017–2026.</p>`,
goals: [
 'Forklare basisutvidelser $f(x)=\\sum_m\\beta_mh_m(x)$ og hvorfor de fortsatt er lineære modeller.',
 'Skrive opp den trunkerte potensbasisen for kubiske splines og telle frihetsgrader.',
 'Forklare naturlige kubiske splines og hvorfor de har færre frihetsgrader.',
 'Formulere glattende splines som et straffet kriterium og forklare grensetilfellene $\\lambda=0$ og $\\lambda=\\infty$.',
 'Definere glattematrisen $\\bS_\\lambda$ og effektive frihetsgrader $\\mathrm{df}_\\lambda=\\tr\\bS_\\lambda$.',
 'Forklare valg av $\\lambda$ (fast df, CV/GCV) og ikke-parametrisk logistisk regresjon.'
],
prereq: ['Modul 2 (OLS på matriseform), modul 3 (df og CV), modul 4 (ridge-type straff).', 'Polynomer, kontinuitet og deriverte; integraler av kvadrater.'],
intuition: R`
<h2>Når sammenhengen ikke er en rett linje</h2>
<p>Sykkelutleie gjennom døgnet (eksamen 2025) har topper morgen og ettermiddag; betongstyrke mot vannmengde (2026) er ikke lineær; lønn mot alder (oblig 2) flater ut. Et globalt polynom av høy grad kan følge slike mønstre, men oppfører seg vilt i endene og reagerer på data langt unna. <b>Splines</b> løser dette ved å bruke lavgradspolynomer lokalt, mellom knuter, og sy dem glatt sammen.</p>
<h2>To måter å styre fleksibiliteten</h2>
<ul><li><b>Regresjonssplines:</b> velg antall og plassering av knuter; tilpass med vanlig OLS. Flere knuter = flere frihetsgrader.</li>
<li><b>Glattende splines:</b> bruk en knute i hvert datapunkt (maksimal fleksibilitet), men straff krumning med $\lambda\int f''(t)^2dt$. $\lambda$ styrer bias–varians, akkurat som i ridge.</li></ul>
<p>I begge tilfeller blir den tilpassede kurven en <i>lineær</i> funksjon av $\by$: $\hat{\mathbf f}=\bS\by$. Derfor kan vi snakke om effektive frihetsgrader $\tr\bS$, og bruke AIC/BIC/CV.</p>
`,
theory: R`
<h2>Basisutvidelser (ESL 5.1)</h2>
<div class="def"><b>Definisjon</b><br>$f(X)=\sum_{m=1}^M\beta_mh_m(X)$, der $h_m:\R^p\to\R$ er kjente transformasjoner. Eksempler: $h_m(X)=X_m$ (lineær), $X_j^2$ og $X_jX_k$ (kvadratisk), $\log X_j$, indikatorer $I(L_m\le X_k\lt U_m)$ (stykkevis konstant). Siden $f$ er lineær i $\beta$, tilpasses den med OLS på designmatrisen $\mathbf H=[h_m(x_i)]$.</div>

<h2>Stykkevise polynomer og splines (ESL 5.2)</h2>
<div class="def"><b>Kubisk spline med knuter $\xi_1\lt \dots\lt \xi_K$</b><br>En funksjon som er et kubisk polynom på hvert intervall mellom knutene, og som er kontinuerlig med kontinuerlige første- og andrederiverte i knutene. Trunkert potensbasis (formelarket 3c):
$$h_1=1,\ h_2=x,\ h_3=x^2,\ h_4=x^3,\ h_{4+k}=(x-\xi_k)_+^3,\ k=1,\dots,K,$$
der $(z)_+=\max(z,0)$. Antall frihetsgrader: $K+4$.</div>
<div class="deriv"><div class="head"><b>Telling av frihetsgrader.</b> Vi vil vise at kubiske splines med $K$ knuter har $K+4$ parametre.</div>
<ol><li>$K+1$ intervaller, hvert med et kubisk polynom (4 parametre): $4(K+1)$.</li>
<li>I hver knute krever vi kontinuitet i $f$, $f'$ og $f''$: 3 begrensninger per knute, $3K$ totalt.</li>
<li>$4(K+1)-3K=K+4$.</li></ol>
<p>Hvorfor gir $(x-\xi_k)_+^3$ akkurat dette? Funksjonen og dens to første deriverte, $3(x-\xi_k)_+^2$ og $6(x-\xi_k)_+$, er null til venstre for knuten og kontinuerlige gjennom den; bare tredjederiverte hopper. Hvert ledd legger altså til nøyaktig én ny frihetsgrad – et hopp i $f'''$.</p></div>
<p>Generelt har en spline av orden $M$ (grad $M-1$) med $K$ knuter $M+K$ frihetsgrader. Kubiske splines ($M=4$) er det laveste ordenstallet der øyet ikke ser knutene. I praksis brukes B-splines (numerisk stabile), men de spenner over samme funksjonsrom.</p>

<h3>Naturlige kubiske splines (ESL 5.2.1)</h3>
<div class="def"><b>Definisjon</b><br>En kubisk spline som i tillegg er <b>lineær utenfor randknutene</b> $\xi_1$ og $\xi_K$.</div>
<p>Begrunnelse: polynomtilpasninger er ustabile i endene (høy varians nær randen). Å kreve linearitet der reduserer variansen, mot litt bias. Linearitet til venstre for $\xi_1$ krever $\beta_3=\beta_4=0$ (ingen $x^2$, $x^3$), og linearitet til høyre krever at $x^2$- og $x^3$-leddene fra de trunkerte funksjonene kansellerer: $\sum_k\theta_k=0$ og $\sum_k\theta_k\xi_k=0$. Det er 4 begrensninger, så en naturlig kubisk spline med $K$ knuter har $K+4-4=K$ frihetsgrader (inkludert skjæringsleddet). De frigjorte frihetsgradene kan brukes på flere knuter i det indre.</p>

<h2>Filtrering og egenskapsuttrekking (ESL 5.3)</h2>
<p>Når hver observasjon er en hel kurve (f.eks. et lydsignal med 256 frekvenser, ESL fonem-eksemplet), kan vi først projisere kurven på en spline-basis, $x^*=\mathbf H^Tx$, og bruke de få koeffisientene som kovariater. Det glatter koeffisientfunksjonen og reduserer dimensjonen drastisk.</p>

<h2>Glattende splines (ESL 5.4)</h2>
<div class="def"><b>Kriterium</b><br>Blant alle funksjoner med to kontinuerlige deriverte, minimer
$$\mathrm{RSS}(f,\lambda)=\sum_{i=1}^N\big(y_i-f(x_i)\big)^2+\lambda\int f''(t)^2\,dt.$$</div>
<ul><li>$\lambda=0$: enhver funksjon som interpolerer dataene (ingen straff).</li>
<li>$\lambda=\infty$: $f''\equiv0$ tvinges, altså den lineære minste kvadraters linjen.</li></ul>
<div class="thm"><b>Resultat</b><br>Minimeringen har en entydig løsning som er en <b>naturlig kubisk spline med knuter i de unike $x_i$</b>. Skriv $f(x)=\sum_jN_j(x)\theta_j$ med naturlig spline-basis $N_j$, og la $\mathbf N_{ij}=N_j(x_i)$ og $\Omega_{jk}=\int N_j''(t)N_k''(t)\,dt$. Da blir kriteriet
$$(\by-\mathbf N\theta)^T(\by-\mathbf N\theta)+\lambda\theta^T\Omega\theta,\qquad \hat\theta=(\mathbf N^T\mathbf N+\lambda\Omega)^{-1}\mathbf N^T\by,$$
en generalisert ridge-regresjon.</div>
<p>Selv om det er $N$ parametre, gjør straffen at koeffisientene krympes mot den lineære tilpasningen.</p>

<h3>Frihetsgrader og glattematriser (ESL 5.4.1)</h3>
<div class="def"><b>Glattematrise</b><br>$\hat{\mathbf f}=\mathbf N(\mathbf N^T\mathbf N+\lambda\Omega)^{-1}\mathbf N^T\by=\bS_\lambda\by$. $\bS_\lambda$ avhenger av $x_i$ og $\lambda$, men ikke av $\by$ – en <b>lineær glatter</b>. Effektive frihetsgrader: $\mathrm{df}_\lambda=\tr\bS_\lambda$.</div>
<p>Sammenlign med regresjonssplines: $\mathbf H_\xi=\mathbf B(\mathbf B^T\mathbf B)^{-1}\mathbf B^T$ er en projeksjon ($\mathbf H_\xi^2=\mathbf H_\xi$) med egenverdier 0 og 1, og $\tr\mathbf H_\xi=M$ = antall basisfunksjoner. $\bS_\lambda$ er derimot <i>ikke</i> idempotent: $\bS_\lambda\bS_\lambda\preceq\bS_\lambda$ (den krymper). Egenverdiene er $\rho_k(\lambda)=\frac1{1+\lambda d_k}\in(0,1]$, der $d_k\ge0$ er egenverdier til en straffmatrise. De to første er 1 (konstante og lineære funksjoner straffes ikke), og resten krympes mer jo mer «krokete» egenvektoren er. Derfor kalles glattende splines en <i>krympende</i> glatter, mens regresjonssplines er en <i>projiserende</i> glatter.</p>
<p>I R-utskrifter for GAM (f.eks. <code>gam::s(x, df=4)</code>) oppgis df per glatteledd; summen over alle ledd pluss skjæringsleddet er modellens effektive antall parametre, som inngår i AIC/BIC (eksamen 2017 1c, 2018 1d, 2022 1d, 2023 1d).</p>

<h2>Automatisk valg av glatteparameter (ESL 5.5)</h2>
<ul><li><b>Fast frihetsgrader:</b> siden $\mathrm{df}_\lambda$ er monotont avtagende i $\lambda$, kan vi spesifisere ønsket df (f.eks. 4 eller 5) og løse for $\lambda$. Intuitivt og vanlig i praksis.</li>
<li><b>Kryssvalidering:</b> for lineære glattere er LOOCV $=\frac1N\sum_i\Big(\frac{y_i-\hat f_\lambda(x_i)}{1-S_\lambda(i,i)}\Big)^2$, eller GCV med $\tr\bS_\lambda/N$ i nevneren. Velg $\lambda$ som minimerer.</li>
<li><b>Bias–varians:</b> $\Cov(\hat{\mathbf f})=\bS_\lambda\bS_\lambda^T\sigma^2$ og $\mathrm{Bias}(\hat{\mathbf f})=\mathbf f-\bS_\lambda\mathbf f$. Liten df: glatt, høy bias; stor df: krokete, høy varians.</li></ul>

<h2>Ikke-parametrisk logistisk regresjon (ESL 5.6)</h2>
<p>Erstatt den lineære log-oddsen med en glatt funksjon: $\log\frac{\Pr(Y=1\mid x)}{\Pr(Y=0\mid x)}=f(x)$, og maksimer den straffede log-likelihooden</p>
$$\ell(f;\lambda)=\sum_i\big[y_if(x_i)-\log(1+e^{f(x_i)})\big]-\tfrac12\lambda\int f''(t)^2\,dt.$$
<p>Løsningen er igjen en naturlig spline, og tilpasses med en straffet versjon av IRLS (Newton–Raphson). Utvidet til flere kovariater får vi additiv logistisk regresjon (formelarket 4d, modul 8).</p>
`,
examples: R`
<h2>Eksempel 1 (intuisjon): frihetsgrader</h2>
<table><thead><tr><th>Modell</th><th>Knuter</th><th>Frihetsgrader (inkl. skjæringsledd)</th></tr></thead><tbody>
<tr><td>Kubisk polynom</td><td>0</td><td>4</td></tr>
<tr><td>Stykkevis kubisk, ingen kontinuitet</td><td>3</td><td>16</td></tr>
<tr><td>Kubisk spline</td><td>3</td><td>7</td></tr>
<tr><td>Naturlig kubisk spline</td><td>3</td><td>3</td></tr>
<tr><td>Naturlig kubisk spline</td><td>7</td><td>7</td></tr>
<tr><td>Glattende spline, $\lambda\to\infty$</td><td>$N$</td><td>2 (rett linje)</td></tr></tbody></table>
<p>I R gir <code>bs(x, df=6)</code> 6 basisfunksjoner (uten skjæringsledd) og dermed 3 indre knuter; <code>ns(x, df=4)</code> gir en naturlig spline med 4 basisfunksjoner.</p>

<h2>Eksempel 2 (universitetsnivå): å evaluere en spline</h2>
<p>En kubisk spline med knuter $\xi_1=2$ og $\xi_2=5$ har koeffisienter $\beta=(1;\,0{,}5;\,0;\,0{,}1;\,-0{,}3;\,0{,}2)$ i den trunkerte basisen. Beregn $f(4)$ og $f(6)$ og vurder om den er naturlig.</p>
<p>$f(4)=1+0{,}5\cdot4+0+0{,}1\cdot64-0{,}3\cdot(4-2)^3+0{,}2\cdot0=1+2+6{,}4-2{,}4=7{,}0$.</p>
<p>$f(6)=1+3+21{,}6-0{,}3\cdot64+0{,}2\cdot1=25{,}6-19{,}2+0{,}2=6{,}6$.</p>
<p>Ikke naturlig: $\beta_4=0{,}1\neq0$ gir kubisk oppførsel til venstre for første knute, og for $x\gt 5$ er $x^3$-koeffisienten $0{,}1-0{,}3+0{,}2=0$ men $x^2$-koeffisienten er $3(0{,}3\cdot2-0{,}2\cdot5)=3(0{,}6-1)=-1{,}2\neq0$.</p>
<p><i>Utregning av $x^2$-koeffisienten:</i> $(x-\xi)^3=x^3-3\xi x^2+3\xi^2x-\xi^3$, så $\theta_k(x-\xi_k)^3$ bidrar med $-3\theta_k\xi_k$ til $x^2$. Sum: $-3(-0{,}3\cdot2+0{,}2\cdot5)=-3(0{,}4)=-1{,}2$.</p>

<h2>Eksempel 3: tolkning av et spline-plott (eksamensstil)</h2>
<p>I en additiv modell vises $\hat f_{\rm water}(x)$ med punktvise konfidensbånd. Slik svarer du: «Effekten av vann er tilnærmet konstant opp til ca. 140, avtar deretter tydelig fram til ca. 210, og er usikker over dette (brede bånd, få observasjoner). Formen er klart ikke-lineær: en rett linje får ikke plass innenfor båndene. ANOVA-tabellen for ikke-parametriske effekter gir lav p-verdi for leddet, som støtter dette.» Husk at plottet viser effekten <i>sentrert</i> rundt null, med de andre kovariatene holdt fast.</p>
`,
connections: R`
<ul><li><b>Modul 2:</b> Regresjonssplines er OLS med en annen designmatrise; tester og intervaller virker som før.</li>
<li><b>Modul 3:</b> $\mathrm{df}_\lambda=\tr\bS_\lambda$ og LOOCV-snarveien.</li>
<li><b>Modul 4:</b> Glattende spline = generalisert ridge, $\hat\theta=(\mathbf N^T\mathbf N+\lambda\Omega)^{-1}\mathbf N^T\by$.</li>
<li><b>Modul 7:</b> Kjerneglattere er en annen type lineær glatter; både splines og kjerner kan skrives $\hat{\mathbf f}=\bS\by$.</li>
<li><b>Modul 8:</b> GAM: $f(x)=\alpha+\sum_jf_j(x_j)$ med en glattende spline for hver $f_j$, tilpasset med backfitting.</li>
<li><b>Modul 11:</b> Nevrale nett er også basisutvidelser – men basisfunksjonene læres fra data.</li></ul>
`,
summary: R`
<h2>Viktigste formler</h2>
<div class="formula-box">$$f(x)=\sum_{j=0}^3\beta_jx^j+\sum_{k=1}^K\theta_k(x-\xi_k)_+^3\quad(K+4\text{ df}),\qquad \text{naturlig: }K\text{ df}$$
$$\min_f\sum_i(y_i-f(x_i))^2+\lambda\int f''(t)^2dt\ \Rightarrow\ \hat{\mathbf f}=\mathbf N(\mathbf N^T\mathbf N+\lambda\Omega)^{-1}\mathbf N^T\by=\bS_\lambda\by,\quad \mathrm{df}_\lambda=\tr\bS_\lambda$$</div>
<h2>Du må kunne forklare</h2><ul><li>Hva en spline er og hvorfor kubiske splines brukes.</li><li>Hvorfor naturlige splines er lineære i endene.</li><li>Grensetilfellene for $\lambda$ og hva $\lambda$ styrer.</li><li>Hvordan df for GAM/glattende splines beregnes ($\tr\bS$).</li><li>Hvordan man tolker et spline-plott og avgjør om en effekt er ikke-lineær.</li><li>Hvorfor splines ikke brukes på kategoriske kovariater (oblig 2, 2b).</li></ul>
<h2>Du må kunne regne ut</h2><ul><li>Frihetsgrader for ulike spline-typer.</li><li>Verdien av en spline gitt basis og koeffisienter.</li></ul>
<h2>Typiske eksamensfeller</h2><ul><li>Si at $\lambda=0$ gir den lineære tilpasningen (det er $\lambda=\infty$).</li><li>Glemme de to ustraffede frihetsgradene (konstant og lineær).</li><li>Tolke et spline-plott uten å kommentere usikkerheten (konfidensbåndene).</li></ul>
`,
exercises: [
{ id: 'm06-1', level: 1, title: 'Hvor mange frihetsgrader?', q: R`<p>Hvor mange frihetsgrader har (a) en kvadratisk spline med 4 knuter, (b) en kubisk spline med 5 knuter, (c) en naturlig kubisk spline med 5 knuter, (d) en stykkevis lineær kontinuerlig funksjon med 3 knuter?</p>`, sol: R`<p>(a) Orden 3: $3+4=7$. (b) $4+5=9$. (c) 5. (d) Orden 2: $2+3=5$ (basis $1,x,(x-\xi_k)_+$).</p>` },
{ id: 'm06-2', level: 1, title: 'Grensetilfeller', q: R`<p>Beskriv den glattende spline-løsningen når (a) $\lambda=0$, (b) $\lambda\to\infty$. Hva er $\mathrm{df}_\lambda$ i hvert tilfelle (anta at alle $x_i$ er forskjellige)?</p>`, sol: R`<p>(a) Ingen straff: kurven interpolerer alle punktene; $\bS_0=\bI$ og df $=N$. (b) $\int f''^2$ må være 0, så $f$ er lineær: OLS-linjen, df $=2$.</p>` },
{ id: 'm06-3', level: 2, title: 'Naturlighetsbetingelsene', q: R`<p>La $f(x)=\sum_{j=0}^3\beta_jx^j+\sum_{k=1}^K\theta_k(x-\xi_k)_+^3$. Vis at $f$ er lineær for $x\lt \xi_1$ og $x\gt \xi_K$ hvis og bare hvis $\beta_2=\beta_3=0$, $\sum_k\theta_k=0$ og $\sum_k\theta_k\xi_k=0$.</p>`, sol: R`<p>For $x\lt \xi_1$ er alle trunkerte ledd null, så $f=\beta_0+\beta_1x+\beta_2x^2+\beta_3x^3$; lineær ⇔ $\beta_2=\beta_3=0$. For $x\gt \xi_K$ er alle ledd aktive: $f=\beta_0+\beta_1x+\sum_k\theta_k(x^3-3\xi_kx^2+3\xi_k^2x-\xi_k^3)$. $x^3$-koeffisient: $\sum\theta_k$; $x^2$-koeffisient: $-3\sum\theta_k\xi_k$. Lineær ⇔ begge er null. Til sammen 4 begrensninger, så df blir $K+4-4=K$.</p>` },
{ id: 'm06-4', level: 2, title: 'Projeksjon vs. krymping', q: R`<p>(a) Vis at $\mathbf H=\mathbf B(\mathbf B^T\mathbf B)^{-1}\mathbf B^T$ har bare egenverdier 0 og 1. (b) Glattematrisen kan skrives $\bS_\lambda=(\bI+\lambda\mathbf K)^{-1}$ med symmetrisk positivt semidefinit $\mathbf K$. Vis at egenverdiene er $1/(1+\lambda d_k)$ der $d_k$ er egenverdier til $\mathbf K$, og at $\mathrm{df}_\lambda$ avtar i $\lambda$.</p>`, sol: R`<p>(a) $\mathbf H$ er idempotent: $\mathbf Hv=\mu v$ ⇒ $\mathbf H^2v=\mu^2v=\mathbf Hv=\mu v$ ⇒ $\mu^2=\mu$ ⇒ $\mu\in\{0,1\}$.</p><p>(b) $\mathbf K=\mathbf U\mathbf D\mathbf U^T$ ⇒ $\bI+\lambda\mathbf K=\mathbf U(\bI+\lambda\mathbf D)\mathbf U^T$ ⇒ $\bS_\lambda=\mathbf U\,\mathrm{diag}\big(\frac1{1+\lambda d_k}\big)\mathbf U^T$. $\mathrm{df}_\lambda=\sum_k\frac1{1+\lambda d_k}$, og hvert ledd avtar i $\lambda$ (strengt hvis $d_k\gt 0$).</p>` },
{ id: 'm06-5', level: 3, title: 'Bias–varians for en lineær glatter', q: R`<p>La $\hat{\mathbf f}=\bS\by$, $\by=\mathbf f+\boldsymbol\varepsilon$, $\Var\boldsymbol\varepsilon=\sigma^2\bI$. (a) Finn $\E\hat{\mathbf f}$ og $\Cov\hat{\mathbf f}$. (b) Vis at $\frac1N\E\lVert\hat{\mathbf f}-\mathbf f\rVert^2=\frac1N\lVert(\bI-\bS)\mathbf f\rVert^2+\frac{\sigma^2}N\tr(\bS\bS^T)$. (c) Tolk hva som skjer med begge leddene når $\lambda$ øker for en glattende spline.</p>`, sol: R`<p>(a) $\E\hat{\mathbf f}=\bS\mathbf f$, $\Cov\hat{\mathbf f}=\sigma^2\bS\bS^T$.</p><p>(b) $\hat{\mathbf f}-\mathbf f=(\bS-\bI)\mathbf f+\bS\boldsymbol\varepsilon$. Kryssleddet har forventning 0. $\E\lVert\bS\boldsymbol\varepsilon\rVert^2=\E\,\boldsymbol\varepsilon^T\bS^T\bS\boldsymbol\varepsilon=\sigma^2\tr(\bS^T\bS)$.</p><p>(c) Når $\lambda$ øker krymper $\bS$ mer mot lineær tilpasning: $\tr(\bS\bS^T)=\sum\rho_k^2$ synker (lavere varians), mens $(\bI-\bS)\mathbf f$ vokser hvis $\mathbf f$ ikke er lineær (høyere bias).</p>` },
{ id: 'm06-6', level: 3, title: 'Eksamenstrening: lineær vs. additiv modell', q: R`<p>En lineær modell med 8 kovariater (+ skjæringsledd + $\sigma$) har $\ell=-2410{,}0$. En additiv modell med glattende splines (4 df hver) for tre av kovariatene og lineære ledd for resten har $\ell=-2350{,}0$, $N=687$. (a) Hvor mange effektive parametre har den additive modellen? (b) Beregn AIC og BIC for begge. (c) Konkluder, og forklar hvordan du ville undersøkt om hver av de tre effektene faktisk er ikke-lineær.</p>`, sol: R`<p>(a) Lineær: $1+8+1=10$. Additiv: de tre glattede leddene har 4 df hver i stedet for 1, altså $10+3\cdot3=19$.</p><p>(b) $\log687=6{,}532$. Lineær: AIC $=4820+20=4840$, BIC $=4820+65{,}3=4885{,}3$. Additiv: AIC $=4700+38=4738$, BIC $=4700+124{,}1=4824{,}1$.</p><p>(c) Begge kriterier foretrekker den additive modellen tydelig. For hvert ledd: se på ANOVA-tabellen for ikke-parametriske effekter (tester om ikke-lineær del er null) og på plottet – får en rett linje plass innenfor konfidensbåndene? Alternativt sammenlign modellen med og uten glatting av leddet med en avvikstest.</p>` }
],
bookExercises: [
 { label: 'ESL 5.1', note: 'trunkert potensbasis representerer kubiske splines', sol: [{ t: 'yuhangzhou88', url: 'https://yuhangzhou88.github.io/ESL_Solution/ESL-Solution/5-Basis%20Expansions%20and%20Regularization/ex5-01/' }] },
 { label: 'ESL 5.4', note: 'naturlighetsbetingelsene', sol: [{ t: 'Vera', url: L + 'esl_5_4_vera.pdf' }] },
 { label: 'ESL 5.7', note: 'glattende spline minimerer kriteriet', sol: [{ t: 'Vera', url: L + 'esl_5_7_vera.pdf' }] },
 { label: 'ISLR 7.1, 7.9', note: '7.1 ligner ESL 5.1; 7.9 bruker labben i ISLR 7.8', sol: [{ t: 'rpubs 7.1', url: 'https://rpubs.com/lmorgan95/ISLR_CH7_Solutions' }] },
 { label: 'Ekstraoppgave 7', note: '', sol: [{ t: 'Vinnie s. 22–27', url: L + 'stk2100-extra-exercises-solutions-vinnie.pdf' }] },
 { label: 'Oblig 2 2026, oppgave 2b', note: 'naturlige kubiske splines for year og age i Wage-data', sol: [] }
],
examRefs: ['2026-1', '2025-1', '2023-1', '2022-1', '2022-3', '2021-2', '2018-1', '2017-1'],
checklist: [
 'Jeg kan skrive opp den trunkerte potensbasisen og telle frihetsgrader.',
 'Jeg kan forklare naturlige kubiske splines og deres df.',
 'Jeg kan formulere glattende spline-kriteriet og grensetilfellene.',
 'Jeg kan forklare $\\bS_\\lambda$ og $\\mathrm{df}_\\lambda=\\tr\\bS_\\lambda$.',
 'Jeg vet hvordan $\\lambda$ velges (fast df, CV, GCV).',
 'Jeg kan tolke et spline-plott med konfidensbånd og vurdere ikke-linearitet.'
],
quiz: [
 { q: 'En kubisk spline med 4 indre knuter har hvor mange frihetsgrader?', opts: ['4', '7', '8', '16'], a: 2, expl: '$K+4=8$.' },
 { q: 'En glattende spline med $\\lambda\\to\\infty$ gir', opts: ['interpolasjon', 'konstant funksjon', 'OLS-linjen', 'en naturlig spline med én knute'], a: 2, expl: 'Straffen tvinger $f\'\'=0$; blant lineære funksjoner velges minste kvadraters linje.' },
 { q: 'Hvilken påstand om glattematrisen $\\bS_\\lambda$ er riktig?', opts: ['Den er idempotent', 'Den avhenger av $\\by$', 'Egenverdiene ligger i $(0,1]$', 'Sporet er alltid et heltall'], a: 2, expl: 'Egenverdiene er $1/(1+\\lambda d_k)$. Den er ikke en projeksjon.' },
 { q: 'Naturlige kubiske splines er', opts: ['kubiske utenfor randknutene', 'lineære utenfor randknutene', 'konstante utenfor randknutene', 'ikke definert utenfor randknutene'], a: 1, expl: 'Dette reduserer variansen i endene.' },
 { q: 'Den glattende spline-løsningen har knuter', opts: ['ved kvartilene', 'i alle unike $x_i$', 'valgt med CV', 'bare ved randen'], a: 1, expl: 'Løsningen er en naturlig kubisk spline med knuter i de unike $x_i$.' }
]
});
})();
