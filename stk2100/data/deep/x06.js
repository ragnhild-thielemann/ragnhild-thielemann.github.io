/* Utvidede forklaringer, modul 5 (id m06): splines. */
(function () {
const R = String.raw; const X = window.STK.ext;

X('m06', 'basis', {
  pre: R`Tenk på $h_1,\dots,h_M$ som nye «kolonner» du lager i datasettet ditt. I stedet for én kolonne $x$ har du nå kolonner som $x$, $x^2$, $(x-2)_+$ osv. Resten er vanlig lineær regresjon: du finner den beste vektede summen av kolonnene. Alt det vanskelige ligger i å velge kolonnene lurt.`,
  post: R`<h3>Hvorfor ikke bare polynomer?</h3>
<p>Et polynom av høy grad er <b>globalt</b>: koeffisientene bestemmes av alle punktene samtidig. Hvis dataene har en knekk ved $x=2$, må polynomet «bøye seg» overalt for å fange den, og det svinger gjerne kraftig ved endene (Runges fenomen). Stykkevise funksjoner er <b>lokale</b>: en basisfunksjon som er null utenfor et område, påvirker bare tilpasningen der.</p>
<h3>Et lite eksempel som gir perfekt tilpasning</h3>
<div class="deriv"><p>Data: $x=(0,1,2,3,4)$ og $y=(0,1,2,2,2)$ – stiger lineært til $x=2$ og flater så ut.</p>
<p><b>Polynom av grad 1</b> ($h=1,x$) kan ikke fange knekken.</p>
<p><b>Basis $h_1=1$, $h_2=x$, $h_3=(x-2)_+$:</b> prøv $\beta=(0,1,-1)$. Da er $f(x)=x-(x-2)_+$, som er $x$ for $x\le2$ og $x-(x-2)=2$ for $x\gt2$. Det treffer alle fem punktene: RSS $=0$ med bare tre parametre.</p>
<p><b>Tolkning:</b> $\beta_3=-1$ er <i>endringen i helning</i> ved knuten: fra 1 til $1-1=0$. Slik leses koeffisientene i en trunkert basis alltid: hvert ledd $(x-\xi_k)_+^d$ legger til en endring i den $d$-te deriverte ved $\xi_k$.</p></div>` ,
  checks: [{ id: 'xb1', q: R`<p>Med basisen $1,x,(x-2)_+$ og $\beta=(1;\ 0{,}5;\ 1{,}5)$: hva er helningen til $f$ for $x\gt2$?</p>`, ans: [{ l: 'Helning', v: 2 }], hint: R`Helningen er $\beta_2$ til venstre og $\beta_2+\beta_3$ til høyre for knuten.`, errs: [{ v: 1.5, m: R`$\beta_3$ er <i>endringen</i> i helning, ikke den nye helningen.` }], sol: R`<p>$0{,}5+1{,}5=2$.</p>` }]
});

X('m06', 'stykkevis', {
  pre: R`Hver knute deler aksen, og i hvert stykke får vi et eget polynom. Uten krav ville stykkene ikke henge sammen. Hvert kontinuitetskrav «limer» stykkene sammen og koster én frihetsgrad. Tellingen er derfor alltid: (parametre per stykke × antall stykker) − (krav per knute × antall knuter).`,
  post: R`<h3>Hvorfor nettopp $M-1$ krav per knute?</h3>
<p>Et polynom av grad $M-1$ har deriverte opp til orden $M-1$. Krever vi at funksjonen og <i>alle</i> $M-1$ deriverte er kontinuerlige, er de to polynomene på hver side helt like – knuten forsvinner. Vi krever derfor kontinuitet opp til og med den $(M-2)$-te deriverte, som er $M-1$ krav (orden $0,1,\dots,M-2$). Da er det akkurat én frihetsgrad igjen per knute: hoppet i den $(M-1)$-te deriverte. Det er nøyaktig det $\beta_{4+k}$ i den trunkerte basisen styrer.</p>
<table><thead><tr><th>Type</th><th>Orden $M$</th><th>Krav per knute</th><th>df med $K$ knuter</th></tr></thead><tbody>
<tr><td>Stykkevis konstant</td><td>1</td><td>0</td><td>$K+1$</td></tr><tr><td>Kontinuerlig stykkevis lineær</td><td>2</td><td>1</td><td>$K+2$</td></tr>
<tr><td>Kvadratisk spline</td><td>3</td><td>2</td><td>$K+3$</td></tr><tr><td>Kubisk spline</td><td>4</td><td>3</td><td>$K+4$</td></tr>
<tr><td>Naturlig kubisk spline</td><td>4</td><td>3 + 4 ekstra totalt</td><td>$K$</td></tr></tbody></table>
<p><b>Merk om skjæringsleddet:</b> R sin <code>bs(x, df = ...)</code> teller uten konstantleddet (det ligger i <code>lm</code>), så <code>bs</code> med $K$ knuter gir $K+3$ kolonner. Les alltid hva en oppgave mener med «frihetsgrader».</p>`
});

X('m06', 'trunkert', {
  pre: R`Den trunkerte basisen er den enkleste måten å skrive en spline på: start med et vanlig kubisk polynom, og hver gang du passerer en knute «slår du på» et nytt ledd $(x-\xi_k)^3$ som er null før knuten. Leddet starter så forsiktig (null, flat og uten krumning) at kurven ikke får noen synlig knekk.`,
  post: R`<h3>Hvorfor brukes B-splines i praksis?</h3>
<p>Ta knuter tett i $[0,100]$. Da er $x^3$ opptil $10^6$ mens $(x-99)_+^3$ er bitteliten nesten overalt, og mange av kolonnene i $\mathbf B$ blir nesten lineært avhengige. $\mathbf B^T\mathbf B$ får da et enormt kondisjonstall, og datamaskinen mister siffer når den inverterer. B-spline-basisen spenner ut <i>nøyaktig samme</i> funksjonsrom, så tilpassede verdier $\hat f$ blir like – men hver basisfunksjon er en liten «klokke» over noen få intervaller, og $\mathbf B^T\mathbf B$ blir en godt oppført båndmatrise.</p>
<p><b>Eksamensråd:</b> regn med den trunkerte basisen når du skal vise at noe er en spline eller telle frihetsgrader; nevn B-splines når spørsmålet handler om beregning.</p>`
});

X('m06', 'naturlig', {
  pre: R`Ved kantene har vi lite data, og et kubisk polynom har stor frihet til å svinge. Naturlige splines sier: «utenfor dataene tror vi ikke på krumning – fortsett i en rett linje». Det koster litt bias hvis sannheten faktisk krummer der, men sparer mye varians.`,
  post: R`<h3>Hvor kommer de fire ekstra kravene fra?</h3>
<div class="deriv"><p>Til venstre for $\xi_1$ er splinen et kubisk polynom $a+bx+cx^2+dx^3$. Lineær betyr $c=d=0$: to krav. Det samme til høyre for $\xi_K$: to krav til. Totalt fire, så df $=K+4-4=K$.</p>
<p>I den trunkerte basisen er venstresiden bare polynomdelen, så $\beta_3=\beta_4=0$ direkte. Til høyre er alle leddene aktive, og kravene blir $\sum_k\beta_{4+k}=0$ og $\sum_k\beta_{4+k}\xi_k=0$ (koeffisientene foran $x^3$ og $x^2$ må forsvinne). Dette er grunnlaget for basisen $N_1,\dots,N_K$ i ESL (5.4)–(5.5).</p></div>
<h3>Når er naturlig spline et dårlig valg?</h3>
<p>Hvis du skal <i>ekstrapolere</i> og har god grunn til å tro at kurven fortsetter å krumme (vekstkurver, fysiske lover), kan lineær ekstrapolasjon gi systematisk feil. Men ekstrapolasjon er risikabelt med alle fleksible metoder.</p>`
});

X('m06', 'glattende', {
  pre: R`Glattende splines erstatter spørsmålet «hvor skal knutene stå?» med «hvor mye krumning er jeg villig til å betale for?». Første ledd vil følge dataene, andre ledd vil ha en rett linje. $\lambda$ er prisen på krumning: lav pris gir en kurve som følger hvert punkt, høy pris gir en linje.`,
  post: R`<h3>Hva måler $\int f''(t)^2dt$?</h3>
<div class="deriv"><p>$f''$ er krumningen. Kvadrering gjør at både krumning opp og ned teller, og integralet summerer over hele området.</p>
<p><b>Eksempler på $[0,1]$:</b> $f=a+bx$: $f''=0$, straff $0$. $f=x^2$: $f''=2$, straff $\int_0^14\,dt=4$. $f=x^3$: $f''=6x$, straff $\int_0^136t^2dt=12$.</p></div>
<h3>Hvorfor blir løsningen endelig-dimensjonal?</h3>
<p>Problemet er formulert over et uendelig-dimensjonalt funksjonsrom, men resultatet sier at vi bare trenger å lete blant naturlige kubiske splines med knuter i dataene. Det er $N$ basisfunksjoner – mange, men endelig. Straffen sørger for at de mange parametrene ikke gir overtilpasning, akkurat som ridge med $p\gt N$.</p>
<h3>Sammenhengen med ridge</h3>
<p>Kriteriet $(\by-\mathbf N\theta)^T(\by-\mathbf N\theta)+\lambda\theta^T\mathbf\Omega_N\theta$ er ridge med en annen straffematrise. Med $\mathbf\Omega_N=\bI$ ville vi straffet alle koeffisientene likt; med $\mathbf\Omega_N$ straffer vi akkurat de kombinasjonene som gir mye krumning, og lineære funksjoner går fri.</p>`,
  checks: [{ id: 'xg1', q: R`<p>Regn ut straffen $\int_0^1f''(t)^2dt$ for $f(t)=t^3$.</p>`, ans: [{ l: 'Straff', v: 12 }], hint: R`$f''(t)=6t$, så integranden er $36t^2$.`, errs: [{ v: 36, m: R`Husk å integrere: $\int_0^1t^2dt=\frac13$.` }, { v: 3, m: R`$f''(t)=6t$, ikke $3t$.` }], sol: R`<p>$\int_0^136t^2dt=36\cdot\frac13=12$.</p>` }]
});

X('m06', 'glatter', {
  pre: R`Hver tilpasset verdi $\hat f(x_i)$ er et vektet gjennomsnitt av alle $y$-ene; vektene står i rad $i$ av $\mathbf S_\lambda$. Diagonalen $S_{ii}$ sier hvor mye punkt $i$ «stemmer på seg selv». Summen av disse selvstemmene er de effektive frihetsgradene: hvor mange parametre modellen oppfører seg som om den hadde.`,
  post: R`<h3>Hvorfor er $\tr(\mathbf S_\lambda)$ et fornuftig mål på frihetsgrader?</h3>
<div class="deriv"><p>For vanlig regresjon er $\mathbf S=\mathbf H=\bX(\bX^T\bX)^{-1}\bX^T$ og $\tr(\mathbf H)=\tr\big((\bX^T\bX)^{-1}\bX^T\bX\big)=\tr(\bI_p)=p$. Altså gir sporet nøyaktig antall parametre når modellen er en projeksjon.</p>
<p>Fra modul 3: optimismen er $\frac2N\sum_i\Cov(\hat y_i,y_i)=\frac2N\sigma^2\tr(\mathbf S)$ for lineære glattere. Sporet er dermed det som bestemmer hvor mye treningsfeilen undervurderer testfeilen – akkurat rollen $d$ har i $C_p$.</p></div>
<h3>Egenverdiene forteller hva glatteren gjør</h3>
<p>Skriv $\mathbf S_\lambda=\sum_k\rho_k(\lambda)\mathbf u_k\mathbf u_k^T$ med $\rho_k=\frac1{1+\lambda d_k}$. Egenvektorene $\mathbf u_k$ er «bølger» med økende frekvens (ESL fig. 5.7). Glatteren beholder de glatte bølgene ($d_k$ liten, $\rho_k\approx1$) og demper de raske ($d_k$ stor, $\rho_k\approx0$). Det er et <b>lavpassfilter</b>. Til sammenligning har en regresjonsspline $\rho_k\in\{0,1\}$ – den beholder eller kaster.</p>`
});

X('m06', 'velge', {
  pre: R`Vi trenger et mål på testfeil som ikke krever nye data. LOOCV er ideelt, men å tilpasse $N$ ganger er dyrt. Trikset er at for lineære glattere vet vi nøyaktig hvor mye punkt $i$ trakk tilpasningen mot seg selv ($S_{ii}$), så vi kan «trekke det ut igjen» ved å dele residualen på $1-S_{ii}$.`,
  post: R`<h3>Hvorfor deler vi på $1-S_{ii}$?</h3>
<div class="deriv"><p>La $\hat f^{(-i)}$ være tilpasningen uten punkt $i$. For glattere der det å erstatte $y_i$ med $\hat f^{(-i)}(x_i)$ gir samme tilpasning (ESL øv. 5.13), gjelder
$\hat f(x_i)=S_{ii}y_i+\sum_{j\ne i}S_{ij}y_j$ og $\hat f^{(-i)}(x_i)=S_{ii}\hat f^{(-i)}(x_i)+\sum_{j\ne i}S_{ij}y_j$.</p>
<p>Trekk den andre fra den første: $\hat f(x_i)-\hat f^{(-i)}(x_i)=S_{ii}\big(y_i-\hat f^{(-i)}(x_i)\big)$.</p>
<p>Skriv $y_i-\hat f^{(-i)}(x_i)=\big(y_i-\hat f(x_i)\big)+\big(\hat f(x_i)-\hat f^{(-i)}(x_i)\big)$ og sett inn: $y_i-\hat f^{(-i)}=(y_i-\hat f)+S_{ii}(y_i-\hat f^{(-i)})$, som gir
$$y_i-\hat f^{(-i)}(x_i)=\frac{y_i-\hat f(x_i)}{1-S_{ii}}.$$</p></div>
<p><b>Praktisk:</b> LOOCV-kurven mot df er ofte flat nær minimum. Da er det rimelig å velge en litt glattere modell (færre df) – samme tankegang som én-SE-regelen.</p>`
});
})();
