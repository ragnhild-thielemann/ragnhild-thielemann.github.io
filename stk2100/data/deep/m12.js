/* Grundig gjennomgang, modul 11 (id m12): ikke-veiledet læring og klyngeanalyse, ESL 14.1 og 14.3 (unntatt 14.3.9).
   Talleksemplene er kontrollert i Python. */
(function () {
const R = String.raw;
window.STK.deep.m12 = {
intro: R`Uten respons finnes ingen fasit, og spørsmålet blir hvordan vi måler likhet og hva en «god» gruppering er. Du regner avstander, kjører $K$-means for hånd til konvergens, sjekker at total spredning deles i innen- og mellom-klynge, ser hvor mange mulige oppdelinger det finnes, og bygger et dendrogram med ulike koblingsmetoder.`,
sections: [
{ key: 'ikke-veiledet', title: 'Hva er ikke-veiledet læring? (ESL 14.1)', html: R`
<p>I veiledet læring har vi $(X,Y)$ og vil estimere $\Pr(Y\mid X)$, og tapet gir en klar fasit. I ikke-veiledet læring har vi bare $X_1,\dots,X_N$ fra en fordeling $\Pr(X)$, og målet er å si noe om <b>egenskapene til $\Pr(X)$</b>: hvor tettheten er høy (klynger), hvilke lavdimensjonale strukturer dataene ligger nær (hovedkomponenter), eller hvilke kombinasjoner som opptrer sammen (assosiasjonsregler).</p>
<ul><li>Det finnes ikke noe direkte mål på suksess som CV-feil. Vurderingen blir ofte heuristisk og avhenger av formålet.</li>
<li>Med lav dimensjon kunne vi estimert tettheten direkte (kjerneestimering); i høy dimensjon må vi nøye oss med grove beskrivelser.</li></ul>
<div data-ov="iv1"></div>`,
checks: [{ id: 'iv1', q: R`<p>Hvorfor er det vanskeligere å vurdere en klyngeanalyse enn en regresjonsmodell?</p>`, opts: [R`Klyngeanalyse bruker flere parametre`, R`Det finnes ingen respons å sammenligne med, så ingen naturlig testfeil`, R`Klyngeanalyse krever normalfordeling`, R`Den er alltid overtilpasset`], a: 1, sol: R`<p>Uten $Y$ har vi ingen fasit. Om en gruppering er «god» avhenger av hva den skal brukes til.</p>` }] },

{ key: 'avstand', title: 'Avstander og ulikhetsmål', html: R`
<p>Klyngeanalyse starter med en ulikhet $d(x_i,x_{i'})$ mellom objekter, ofte bygget fra ulikheter per attributt:
$$D(x_i,x_{i'})=\sum_{j=1}^pw_j\,d_j(x_{ij},x_{i'j}),\qquad\sum_jw_j=1.$$</p>
<ul><li><b>Kvantitative:</b> $d_j=(x_{ij}-x_{i'j})^2$ (kvadrert euklidsk) eller $|x_{ij}-x_{i'j}|$.</li>
<li><b>Ordinale:</b> erstatt nivå $i$ av $M$ med $\frac{i-1/2}M$ og behandle som kvantitativ.</li>
<li><b>Kategoriske:</b> $d_j=0$ hvis like, 1 ellers (eller en kostnadsmatrise).</li>
<li><b>Korrelasjonsbasert:</b> $1-\rho(x_i,x_{i'})$ – likhet i <i>form</i> i stedet for nivå.</li></ul>
<p><b>Vekting er en subtil sak (ESL 14.3.3):</b> like vekter $w_j=1/p$ gir <i>ikke</i> lik innflytelse. Innflytelsen til variabel $j$ er $w_j\bar d_j$, der $\bar d_j$ er gjennomsnittlig ulikhet. For kvadrert euklidsk er $\bar d_j=2\,\mathrm{var}_j$. Å standardisere alle variabler gir dem lik innflytelse – men det kan også viske ut en variabel som faktisk skiller klyngene (ESL fig. 14.5).</p>
<div data-ov="av1"></div><div data-ov="av2"></div>`,
checks: [
{ id: 'av1', q: R`<p>Hva er den kvadrerte euklidske avstanden mellom $(1,1)$ og $(4,3)$?</p>`, ans: [{ l: R`$d$`, v: 13, tol: 0 }], hint: R`$(4-1)^2+(3-1)^2$.`, errs: [{ v: Math.sqrt(13), m: R`Det er den vanlige euklidske avstanden. Kvadrert avstand tar ikke roten.` }], sol: R`<p>$9+4=13$.</p>` },
{ id: 'av2', q: R`<p>Variabel 1 har varians 1 og variabel 2 har varians 100. Med kvadrert euklidsk avstand og like vekter: hvor mange ganger større innflytelse har variabel 2?</p>`, ans: [{ l: 'Faktor', v: 100, tol: 0 }], hint: R`$\bar d_j=2\,\mathrm{var}_j$.`, sol: R`<p>$\frac{2\cdot100}{2\cdot1}=100$. Uten standardisering bestemmer variabel 2 nesten alene.</p>` }] },

{ key: 'kombinatorisk', title: 'Kombinatoriske kriterier: $W(C)$, $B(C)$ og antall oppdelinger', html: R`
<p>En klyngetilordning $C(i)\in\{1,\dots,K\}$. Total spredning deles opp (ESL 14.3.5):
$$T=\tfrac12\sum_i\sum_{i'}d_{ii'}=W(C)+B(C),$$
der $W(C)$ er spredningen <b>innen</b> klyngene og $B(C)$ <b>mellom</b> dem. Siden $T$ er fast, er det å minimere $W$ det samme som å maksimere $B$.</p>
<div class="deriv"><p><b>Hvor mange tilordninger finnes?</b> Antall måter å dele $N$ objekter i $K$ ikke-tomme grupper er Stirling-tallet
$$S(N,K)=\frac1{K!}\sum_{k=1}^K(-1)^{K-k}\binom Kk k^N.$$
$S(5,2)=15$, $S(10,4)=34\,105$ og $S(19,4)\approx1{,}1\cdot10^{10}$. Fullstendig søk er umulig selv for små $N$, så vi bruker <b>iterative grådige</b> metoder som $K$-means – som bare finner lokale optimum.</p></div>
<div data-ov="ko1"></div>`,
checks: [
{ id: 'ko1', q: R`<p>Regn ut $S(4,2)$: antall måter å dele 4 objekter i 2 ikke-tomme grupper.</p>`, ans: [{ l: R`$S(4,2)$`, v: 7, tol: 0 }], hint: R`$\frac12\big[-\binom21 1^4+\binom22 2^4\big]$, eller tell direkte: $\frac{2^4-2}{2}$.`, errs: [{ v: 14, m: R`Du har talt med rekkefølgen på klyngene. Klynge «1» og «2» kan byttes, så del på $K!=2$.` }, { v: 16, m: R`$2^4$ teller også tilordningene der en klynge er tom, og rekkefølgen.` }], sol: R`<p>$\frac{16-2}{2}=7$: fire måter med 1+3 og tre med 2+2.</p>` }] },

{ key: 'kmeans', title: '$K$-means: kriteriet og algoritmen', html: R`
<p>Med kvadrert euklidsk avstand er innen-spredningen
$$W(C)=\tfrac12\sum_{k=1}^K\sum_{C(i)=k}\sum_{C(i')=k}\|x_i-x_{i'}\|^2=\sum_{k=1}^KN_k\sum_{C(i)=k}\|x_i-\bar x_k\|^2.$$</p>
<div class="deriv"><p><b>Nøkkeltrikset:</b> for en fast mengde $S$ er $\bar x_S=\arg\min_m\sum_{i\in S}\|x_i-m\|^2$. Derfor kan vi minimere det utvidede problemet $\min_{C,\{m_k\}}\sum_kN_k\sum_{C(i)=k}\|x_i-m_k\|^2$ ved å veksle:</p>
<ol><li><b>Gitt $C$:</b> sett $m_k=\bar x_k$ (klyngesnittene).</li>
<li><b>Gitt $\{m_k\}$:</b> tilordne hver observasjon til nærmeste $m_k$: $C(i)=\arg\min_k\|x_i-m_k\|^2$.</li>
<li>Gjenta til tilordningene ikke endres.</li></ol>
<p>Hvert steg kan bare redusere kriteriet, og det er endelig mange tilordninger, så algoritmen konvergerer – men til et <b>lokalt</b> minimum. Kjør fra mange tilfeldige starter og behold beste.</p></div>
<div data-lab="kmeans"></div>`,
checks: [] },

{ key: 'kmeans-regnet', title: '$K$-means regnet for hånd', html: R`
<div class="deriv"><p><b>Data:</b> $x_1=(1,1)$, $x_2=(2,1)$, $x_3=(4,3)$, $x_4=(5,4)$. $K=2$, startsentre $m_1=(1,1)$, $m_2=(2,1)$ (dårlig valgt med vilje).</p>
<p><b>Iterasjon 1 – tilordning:</b> $x_1\to m_1$ (avstand 0). $x_2\to m_2$. $x_3$: $\|x_3-m_1\|^2=13$, $\|x_3-m_2\|^2=8$, så $m_2$. $x_4$: $25$ mot $18$, så $m_2$. $C=(1,2,2,2)$.</p>
<p><b>Oppdatering:</b> $m_1=(1,1)$, $m_2=\frac13\big((2,1)+(4,3)+(5,4)\big)=(3{,}667;\ 2{,}667)$. Innen-kvadratsum $9{,}33$.</p>
<p><b>Iterasjon 2 – tilordning:</b> $x_2$: $\|x_2-m_1\|^2=1$ mot $\|x_2-m_2\|^2=2{,}78+2{,}78=5{,}56$, så nå $m_1$. $C=(1,1,2,2)$.</p>
<p><b>Oppdatering:</b> $m_1=(1{,}5;\ 1)$, $m_2=(4{,}5;\ 3{,}5)$. Innen-kvadratsum $\sum_k\sum_{C(i)=k}\|x_i-\bar x_k\|^2=0{,}5+1=1{,}5$.</p>
<p><b>Iterasjon 3:</b> ingen endring → konvergert.</p>
<p><b>Sjekk av dekomponeringen:</b> total kvadratsum rundt totalsnittet $(3;\ 2{,}25)$ er $16{,}75$. Mellom-klynge: $2\cdot\|(1{,}5;1)-(3;2{,}25)\|^2+2\cdot\|(4{,}5;3{,}5)-(3;2{,}25)\|^2=2\cdot3{,}8125+2\cdot3{,}8125=15{,}25$. Og $1{,}5+15{,}25=16{,}75$ ✓.</p></div>
<div data-ov="km1"></div><div data-ov="km2"></div><div data-prob="g-km"></div>`,
checks: [
{ id: 'km1', q: R`<p>Samme data, men start med $m_1=(1,1)$ og $m_2=(5,4)$. Hva er $m_1$ etter første oppdatering? Oppgi første koordinat.</p>`, ans: [{ l: R`$m_{1,1}$`, v: 1.5 }], hint: R`Tilordne alle fire punktene til nærmeste senter først.`, sol: R`<p>$x_1,x_2\to m_1$ og $x_3,x_4\to m_2$ med en gang, så $m_1=(1{,}5;\ 1)$. Med gode startverdier konvergerer algoritmen i én runde.</p>` },
{ id: 'km2', q: R`<p>For de konvergerte klyngene: hva er innen-kvadratsummen for klynge 2, $\{(4,3),(5,4)\}$?</p>`, ans: [{ l: 'Kvadratsum', v: 1 }], hint: R`Senteret er $(4{,}5;\ 3{,}5)$.`, errs: [{ v: 2, m: R`Du har tatt den kvadrerte avstanden mellom de to punktene. Mål avstanden til senteret.` }], sol: R`<p>$(0{,}25+0{,}25)+(0{,}25+0{,}25)=1$.</p>` }] },

{ key: 'blanding', title: 'Gaussiske blandingsmodeller som «myk» $K$-means', html: R`
<p>$K$-means tilordner hvert punkt hardt til én klynge. I en gaussisk blandingsmodell med EM-algoritmen (ESL 14.3.7) får hvert punkt en <b>ansvarlighet</b> for hver klynge:
$$r_{ik}=\frac{\pi_k\,\phi(x_i;\mu_k,\sigma^2\bI)}{\sum_l\pi_l\,\phi(x_i;\mu_l,\sigma^2\bI)}.$$</p>
<div class="deriv"><p><b>Eksempel (én dimensjon):</b> $\mu_1=0$, $\mu_2=4$, $\sigma=1$, like $\pi_k$.</p>
<p>$x=2$ (midt mellom): $r_{1}=0{,}5$. $x=1$: $r_1=\frac{e^{-1/2}}{e^{-1/2}+e^{-9/2}}=\frac1{1+e^{-4}}=0{,}982$. $x=3$: $r_1=0{,}018$.</p></div>
<p>Når $\sigma\to0$ går $r_{ik}$ mot 0 eller 1, og EM blir $K$-means. Med fast liten $\sigma$ er $K$-means altså et grensetilfelle av blandingsmodellen.</p>
<div data-ov="bl1"></div>`,
checks: [
{ id: 'bl1', q: R`<p>Samme oppsett. Hva er ansvarligheten $r_1$ for $x=1{,}5$?</p>`, ans: [{ l: R`$r_1$`, v: 1 / (1 + Math.exp(-2)) }], hint: R`$\frac{\phi(1{,}5;0)}{\phi(1{,}5;0)+\phi(1{,}5;4)}=\frac1{1+\exp\big(-\frac{2{,}5^2-1{,}5^2}2\big)}$.`, sol: R`<p>$\frac{2{,}5^2-1{,}5^2}{2}=2$, så $r_1=\frac1{1+e^{-2}}=0{,}881$.</p>` }] },

{ key: 'medoider-k', title: '$K$-medoider og valg av $K$', html: R`
<p><b>$K$-medoider (ESL 14.3.10):</b> krev at hvert senter er en av observasjonene (en medoide), og bruk en vilkårlig ulikhet $D$. Da trengs bare ulikhetsmatrisen, og metoden er mer robust mot uteliggere – men dyrere: å finne medoiden i en klynge med $N_k$ punkter krever $O(N_k^2)$ beregninger.</p>
<p><b>Valg av $K$ (ESL 14.3.11):</b> $W_K$ synker alltid når $K$ øker (ved $K=N$ er den 0), så vi kan ikke bare minimere den.</p>
<ul><li><b>Albuen:</b> plott $W_K$ mot $K$ og se etter et knekkpunkt – en markant reduksjon ved riktig $K$, deretter små reduksjoner.</li>
<li><b>Gap-statistikken:</b> sammenlign $\log W_K$ med forventningen under en uniform referansefordeling: $\mathrm{Gap}(K)=\E^*[\log W_K]-\log W_K$. Velg minste $K$ med $\mathrm{Gap}(K)\ge\mathrm{Gap}(K+1)-s'_{K+1}$.</li></ul>
<div data-ov="mk1"></div><div data-prob="g-pve"></div>`,
checks: [
{ id: 'mk1', q: R`<p>$W_1=100$, $W_2=40$, $W_3=34$, $W_4=30$. Hvilken $K$ peker albuen på?</p>`, ans: [{ l: '$K$', v: 2, tol: 0 }], hint: R`Se på reduksjonene: $60$, $6$, $4$.`, sol: R`<p>Fra $K=1$ til 2 faller $W$ med 60, deretter bare 6 og 4. Albuen er ved $K=2$.</p>` }] },

{ key: 'hierarkisk', title: 'Hierarkisk klyngeanalyse og koblingsmetoder', html: R`
<p><b>Agglomerativ</b> (nedenfra og opp, ESL 14.3.12): start med $N$ klynger med ett punkt hver, og slå i hvert steg sammen de to klyngene som er nærmest hverandre. Resultatet er et <b>dendrogram</b>; å kutte det i en høyde gir en klyngeløsning. Avstanden mellom klynger $G$ og $H$:</p>
<ul><li><b>Enkel kobling</b> (nærmeste nabo): $d_{SL}=\min_{i\in G,i'\in H}d_{ii'}$. Gir lange, «kjedede» klynger.</li>
<li><b>Fullstendig kobling</b> (fjerneste nabo): $d_{CL}=\max d_{ii'}$. Gir kompakte klynger, men kan bryte opp naturlige grupper.</li>
<li><b>Gjennomsnittlig kobling:</b> $d_{GA}=\frac1{N_GN_H}\sum\sum d_{ii'}$. Et kompromiss.</li></ul>
<div class="deriv"><p><b>Eksempel:</b> klyngene $G=\{(1,1),(2,1)\}$ og $H=\{(4,3),(5,4)\}$. De fire avstandene er $3{,}61;\ 5{,}00;\ 2{,}83;\ 4{,}24$. Enkel: $2{,}83$. Fullstendig: $5{,}00$. Gjennomsnitt: $3{,}92$.</p></div>
<div class="deriv"><p><b>Dendrogram i én dimensjon:</b> punktene $1,2,4,8,13$.</p>
<p><b>Enkel kobling:</b> $\{1,2\}$ i høyde 1, så $+4$ i høyde 2, $+8$ i høyde 4 og $+13$ i høyde 5.</p>
<p><b>Fullstendig kobling:</b> $\{1,2\}$ i høyde 1; deretter $\{1,2,4\}$ i høyde 3 (avstanden fra 1 til 4); så $\{8,13\}$ i høyde 5; til slutt alt i høyde $13-1=12$.</p></div>
<p><b>Divisiv</b> (ovenfra og ned) starter med alt i én klynge og deler rekursivt. Hierarkiske metoder trenger ikke $K$ på forhånd, men gir et hierarki selv om dataene ikke har ett.</p>
<div data-ov="hi1"></div><div data-ov="hi2"></div><div data-prob="g-link"></div>`,
checks: [
{ id: 'hi1', q: R`<p>Med fullstendig kobling på punktene $1,2,4,8,13$: i hvilken høyde slås $\{1,2,4\}$ og $\{8,13\}$ sammen?</p>`, ans: [{ l: 'Høyde', v: 12, tol: 0 }], hint: R`Største avstand mellom et punkt i hver klynge.`, errs: [{ v: 4, m: R`$4$ er den <i>minste</i> avstanden (enkel kobling). Fullstendig kobling bruker den største.` }], sol: R`<p>$13-1=12$.</p>` },
{ id: 'hi2', q: R`<p>Hvilken koblingsmetode har størst tendens til å gi lange, kjedede klynger?</p>`, opts: [R`Enkel kobling`, R`Fullstendig kobling`, R`Gjennomsnittlig kobling`, R`Alle like`], a: 0, sol: R`<p>Enkel kobling slår sammen så lenge <i>ett</i> par er nært, så klynger kan vokse som kjeder gjennom tynne broer av punkter.</p>` }] },

{ key: 'eksamen', title: 'I R og eksamensoppskrift', html: R`
<pre><code>km &lt;- kmeans(scale(x), centers = 3, nstart = 25)   # mange starter!
km$tot.withinss; km$betweenss
hc &lt;- hclust(dist(scale(x)), method = "complete")  # "single", "average"
plot(hc); cutree(hc, k = 3)</code></pre>
<p><b>Typiske eksamensspørsmål:</b></p>
<ol><li>Regn ut avstander og diskuter standardisering.</li><li>Kjør $K$-means for hånd fra gitte startsentre.</li>
<li>Vis at hvert steg i $K$-means reduserer kriteriet, og forklar lokale minima.</li>
<li>Bygg et dendrogram med enkel og fullstendig kobling, og kutt det.</li>
<li>Diskuter valg av $K$.</li></ol>` }
]
};
})();
