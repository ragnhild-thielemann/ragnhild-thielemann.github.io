/* Utvidede forklaringer, modul 4 (id m05): klassifikasjon. Talleksemplene er kontrollert i Python. */
(function () {
const R = String.raw; const X = window.STK.ext;

X('m05', 'forkunnskaper', {
  notes: [
    [R`Odds`, R`$\frac p{1-p}$: hvor mange ganger mer sannsynlig noe er enn at det ikke skjer. $p=0{,}8$ gir odds 4 («4 mot 1»).`],
    [R`Logit`, R`$\log\frac p{1-p}$, logaritmen av oddsen. Den går fra $-\infty$ til $\infty$, så den kan modelleres som en lineær funksjon.`],
    [R`Kovariansmatrise $\Sigma$`, R`Varianser på diagonalen, kovarianser utenfor. Den beskriver formen på en «sky» av punkter: hvor bred den er i hver retning og om den heller.`],
    [R`$\Sigma^{-1}$ i Mahalanobis-avstand`, R`Måler avstand i «antall standardavvik» langs hver retning, slik at en lang retning i skyen teller mindre.`]],
  pre: R`Klassifikasjon handler om å anslå sannsynligheten for hver klasse og velge den største. Sannsynligheter er begrenset til $[0,1]$, og det passer dårlig med lineære modeller. Trikset er å gå via odds og logit, som kan være hvilket som helst tall. Logistisk regresjon modellerer logit lineært; LDA kommer fram til det samme ved å anta normalfordelte klasser.`,
  ex: [
    { lvl: 1, t: 'Fram og tilbake mellom sannsynlighet, odds og logit', q: R`<p>a) Gjør om $p=0{,}8$ til odds og logit. b) Hvilken sannsynlighet svarer til logit $-1$?</p>`,
      sol: R`<p>a) Odds $=0{,}8/0{,}2=4$, logit $=\log4=1{,}386$.</p><p>b) $p=\frac1{1+e^{1}}=0{,}269$. Logit 0 svarer til $p=0{,}5$; positive logit-verdier gir $p\gt0{,}5$.</p>` },
    { lvl: 2, t: 'Mahalanobis mot vanlig avstand', q: R`<p>$\mu=(0,0)$, $\Sigma=\begin{pmatrix}1&0\\0&4\end{pmatrix}$. Sammenlign kvadrert euklidsk avstand og Mahalanobis-avstand fra $\mu$ til $x=(1,1)$ og til $x'=(0,2)$.</p>`,
      sol: R`<p>$\Sigma^{-1}=\mathrm{diag}(1;\ 0{,}25)$.</p><p>$x=(1,1)$: euklidsk $1+1=2$; Mahalanobis $1+0{,}25=1{,}25$.</p><p>$x'=(0,2)$: euklidsk $4$; Mahalanobis $0{,}25\cdot4=1$.</p><p>Etter euklidsk avstand er $x'$ lengst unna, men målt i standardavvik er den nærmest: andre koordinat har standardavvik 2, så 2 enheter er bare ett standardavvik.</p>` }]
});

X('m05', 'lda-utledning', {
  pre: R`LDA spør: «hvis hver klasse er en normalfordelt sky med samme form, hvilken sky er det mest sannsynlig at punktet kom fra?». Fordi skyene har samme form, kansellerer de kvadratiske leddene, og grensen mellom klassene blir en rett linje (et hyperplan).`
});

X('m05', 'lda-1d', {
  pre: R`I én dimensjon betyr LDA: regn ut snittet i hver klasse og en felles varians, og legg grensen omtrent midt mellom snittene. Er den ene klassen mye vanligere, flyttes grensen mot den sjeldne klassen, slik at den vanlige klassen får et større område.`,
  ex: [
    { lvl: 3, t: 'Hvor mye flytter a priori-sannsynligheten grensen?', q: R`<p>$\mu_1=0$, $\mu_2=2$, $\sigma^2=1$ og $\pi_1=0{,}8$. Finn LDA-grensen, og sammenlign med like a priori-sannsynligheter.</p>`,
      sol: R`<p><b>Formel:</b> $x^*=\frac{\mu_1+\mu_2}2+\frac{\sigma^2\log(\pi_2/\pi_1)}{\mu_1-\mu_2}=1+\frac{\log0{,}25}{-2}=1+0{,}693=1{,}693$.</p><p>Med like $\pi_k$ er grensen 1. Fordi klasse 1 er fire ganger så vanlig, flyttes grensen 0,69 mot klasse 2, og klasse 1 «får» flere punkter.</p><p><b>Sjekk i $x=1{,}5$:</b> tettheten er høyest for klasse 2 (punktet er nærmere 2 enn 0), men $\delta_1=\log0{,}8=-0{,}22$ og $\delta_2=1{,}5\cdot2-2+\log0{,}2=-0{,}61$, så klasse 1 vinner likevel – i tråd med at $1{,}5\lt1{,}693$.</p>` }]
});

X('m05', 'lda-2d', { pre: R`I to dimensjoner er LDA-grensen en rett linje. Retningen bestemmes ikke bare av hvor forventningene ligger, men også av formen på skyene: dersom variablene er korrelerte, vrir $\Sigma^{-1}$ retningen slik at den overflødige informasjonen ikke telles to ganger.` });

X('m05', 'qda-rda', {
  pre: R`QDA lar hver klasse ha sin egen form, og grensene kan bli kurver. Det koster mange flere parametre. Regularisert diskriminantanalyse velger en mellomting: hver klasses kovarians trekkes mot den felles kovariansen.`,
  ex: [
    { lvl: 2, t: 'RDA mellom LDA og QDA', q: R`<p>$\hat\Sigma_1=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ og felles $\hat\Sigma=\begin{pmatrix}2&0\\0&2\end{pmatrix}$. Hva er $\hat\Sigma_1(\alpha)$ for $\alpha=0$, $0{,}5$ og $1$?</p>`,
      sol: R`<p>$\hat\Sigma_1(\alpha)=\alpha\hat\Sigma_1+(1-\alpha)\hat\Sigma$.</p><p>$\alpha=0$: $\mathrm{diag}(2,2)$ (LDA). $\alpha=0{,}5$: $\mathrm{diag}(1{,}5;\ 1{,}5)$. $\alpha=1$: $\mathrm{diag}(1,1)$ (QDA).</p><p>$\alpha$ velges med kryssvalidering, akkurat som $\lambda$ i ridge.</p>` }]
});

X('m05', 'indikator', {
  pre: R`Det enkleste man kan gjøre, er å kode klassene som 0/1 og kjøre vanlig regresjon. For to klasser gir det en fornuftig grense, men prediksjonene er ikke sannsynligheter – de kan bli under 0 og over 1 – og med tre eller flere klasser på rad kan en klasse forsvinne helt (maskering).`,
  ex: [
    { lvl: 2, t: 'Prediksjoner utenfor $[0,1]$', q: R`<p>$x=(0,1,2,10)$ og $y=(0,0,1,1)$. Tilpass minste kvadraters linje og prediker i $x=12$ og $x=-1$.</p>`,
      sol: R`<p>Linjen blir $\hat y=0{,}215+0{,}0876x$.</p><p>$x=12$: $\hat y=1{,}27$. $x=-1$: $\hat y=0{,}13$.</p><p>1,27 kan ikke være en sannsynlighet. Logistisk regresjon løser dette ved å sende den lineære prediktoren gjennom $\sigma(\eta)=1/(1+e^{-\eta})$, som alltid ligger mellom 0 og 1.</p>` }]
});

X('m05', 'logit-modell', {
  notes: [
    [R`$\sigma(\eta)=\frac1{1+e^{-\eta}}$`, R`Den logistiske funksjonen (sigmoiden). Den gjør om et hvilket som helst tall $\eta$ til en sannsynlighet.`],
    [R`Score og Hesse-matrise`, R`Score er gradienten av log-likelihooden (første deriverte); Hesse-matrisen er andrederiverte. I maksimum er scoren null.`]],
  pre: R`Logistisk regresjon sier: log-oddsen for $Y=1$ er en lineær funksjon av $x$. Koeffisientene finnes ved å gjøre de observerte utfallene så sannsynlige som mulig (maksimum likelihood). Det finnes ingen formel som for minste kvadrater, så vi må løse likningene numerisk.`,
  ex: [
    { lvl: 1, t: 'Sannsynlighet fra koeffisienter', q: R`<p>En modell for risiko har $\hat\beta_0=-3$ og $\hat\beta_1=0{,}05$ per leveår. Hva er predikert sannsynlighet for en på 60 og en på 80?</p>`,
      sol: R`<p>60 år: $\eta=-3+3=0$, $p=0{,}5$.</p><p>80 år: $\eta=-3+4=1$, $p=\frac1{1+e^{-1}}=0{,}731$.</p><p>Effekten på sannsynligheten er ikke konstant: 20 år til gir +0,23 her, men ville gitt mye mindre om vi allerede var nær $p=1$.</p>` }]
});

X('m05', 'irls', { pre: R`Newton–Raphson finner toppen av log-likelihooden ved å tilnærme den med en parabel, hoppe til toppen av parabelen og gjenta. For logistisk regresjon viser hvert hopp seg å være en vektet minste kvadraters regresjon – derav navnet IRLS. Punktene der modellen er usikker ($p\approx0{,}5$), får størst vekt.` });

X('m05', 'tolkning', {
  pre: R`En koeffisient i logistisk regresjon sier hvor mye log-oddsen endres per enhet. Ta eksponentialfunksjonen, så får du hvor mange ganger oddsen ganges. Det er ikke det samme som endringen i sannsynlighet, som avhenger av hvor du starter.`,
  ex: [
    { lvl: 2, t: 'Oddsratio for en større endring', q: R`<p>$\hat\beta_1=0{,}05$ per år. Hva er oddsratioen for 10 år?</p>`,
      sol: R`<p>10 år endrer log-oddsen med $10\cdot0{,}05=0{,}5$, så oddsen ganges med $e^{0{,}5}=1{,}65$: 65 % høyere odds. Merk: oddsratioer ganges, så 10 år er <i>ikke</i> $10\cdot e^{0{,}05}$.</p>` }]
});

X('m05', 'multinom', {
  pre: R`Med flere enn to klasser velger vi én referanseklasse og modellerer log-oddsen for hver av de andre mot den. Sannsynlighetene fås ved å eksponentiere og normalisere – det samme som softmax i nevrale nett.`,
  ex: [
    { lvl: 2, t: 'Sannsynligheter med tre klasser', q: R`<p>Klasse 3 er referanse. I et punkt er $\eta_1=1$ og $\eta_2=0$. Finn sannsynlighetene for alle tre klassene.</p>`,
      sol: R`<p>Referansen har $\eta_3=0$. Nevner: $e^1+e^0+e^0=2{,}718+1+1=4{,}718$.</p><p>$p_1=2{,}718/4{,}718=0{,}576$, $p_2=p_3=1/4{,}718=0{,}212$.</p><p>$\eta_2=0$ betyr at klasse 2 og referansen er like sannsynlige – ikke at klasse 2 har sannsynlighet 0.</p>` }]
});

X('m05', 'lda-vs-logit', { pre: R`De to metodene ender med samme type grense, men kommer dit på ulike måter. LDA antar mye om hvordan $X$ ser ut i hver klasse og utnytter det. Logistisk regresjon antar bare noe om sammenhengen mellom $X$ og klassen. Stemmer LDA-antakelsene, er LDA litt mer presis; stemmer de ikke, er logistisk regresjon tryggere.` });

X('m05', 'evaluering', {
  notes: [
    [R`Forvekslingsmatrise`, R`Tabell over sanne klasser mot predikerte: sanne positive (TP), falske negative (FN), falske positive (FP) og sanne negative (TN).`],
    [R`Sensitivitet og spesifisitet`, R`Andelen syke som oppdages, TP/(TP+FN), og andelen friske som frikjennes, TN/(TN+FP).`],
    [R`Presisjon`, R`TP/(TP+FP): andelen av dem vi sier er positive, som faktisk er det.`]],
  pre: R`Én feilrate forteller lite når klassene er skjeve eller feilene koster ulikt. Forvekslingsmatrisen viser hva slags feil modellen gjør. ROC-kurven viser alle avveiningene mellom å fange positive og å unngå falske alarmer, og AUC oppsummerer den i ett tall.`,
  ex: [
    { lvl: 2, t: 'Alle målene fra én forvekslingsmatrise', q: R`<p>Av 200 personer er 50 syke. Modellen gir TP $=40$, FN $=10$, FP $=20$, TN $=130$. Finn treffsikkerhet, sensitivitet, spesifisitet og presisjon, og sammenlign med «alltid frisk».</p>`,
      sol: R`<p>Treffsikkerhet $=(40+130)/200=0{,}85$. Sensitivitet $=40/50=0{,}8$. Spesifisitet $=130/150=0{,}867$. Presisjon $=40/60=0{,}667$.</p><p>«Alltid frisk» har treffsikkerhet $150/200=0{,}75$ – ikke langt unna – men sensitivitet 0. Derfor må treffsikkerhet alltid sammenlignes med grunnraten.</p>` }]
});
})();
