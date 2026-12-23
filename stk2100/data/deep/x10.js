/* Utvidede forklaringer, modul 9 (id m10): boosting. */
(function () {
const R = String.raw; const X = window.STK.ext;

X('m10', 'adaboost', {
  pre: R`Tenk på en klasse der læreren gir ekstra oppgaver på det elevene bommet på sist. Hver ny svak klassifikator trenes på data der de vanskelige punktene veier tyngre. Til slutt stemmer alle klassifikatorene, men de som var flinkest, får størst stemme.`,
  post: R`<h3>Hvorfor er $\alpha_m=\log\frac{1-\mathrm{err}_m}{\mathrm{err}_m}$ et fornuftig valg?</h3>
<p>Det er log-oddsen for at klassifikatoren har rett (målt med vektene). $\mathrm{err}=0{,}5$ gir $\alpha=0$: en klassifikator som er like god som myntkast, får ingen stemme. $\mathrm{err}\to0$ gir $\alpha\to\infty$: en perfekt klassifikator bestemmer alene. I ESL 10.4 vises det at akkurat dette valget (med faktoren $\frac12$) minimerer det eksponentielle tapet i hvert steg.</p>
<h3>Hvorfor øker vektene bare for feilklassifiserte?</h3>
<p>Oppdateringen $w_i\leftarrow w_ie^{\alpha_m}$ for feil og uendret for riktige er ekvivalent (etter normalisering) med å gange feil med $e^{\alpha_m/2}$ og riktige med $e^{-\alpha_m/2}$. Det er den formen som faller ut av det eksponentielle tapet: $w_i^{(m+1)}=w_i^{(m)}e^{-\beta_my_iG_m(x_i)}$ der $y_iG_m(x_i)=+1$ for riktig og $-1$ for feil.</p>`
});

X('m10', 'ada-regnet', {
  pre: R`Etter oppdateringen har de feilklassifiserte punktene til sammen akkurat halvparten av vekten. Det betyr at den forrige klassifikatoren nå er «myntkast» på de nye vektene – den neste må derfor finne noe den forrige ikke så.`,
  post: R`<h3>Bevis for at feilene får vekt $\frac12$</h3>
<div class="deriv"><p>Før oppdateringen: feilene har total vekt $\varepsilon=\mathrm{err}_m$ (med normaliserte vekter), de riktige $1-\varepsilon$. Etter: feilene har $\varepsilon\cdot\frac{1-\varepsilon}\varepsilon=1-\varepsilon$, de riktige fortsatt $1-\varepsilon$. Andelen til feilene er $\frac{1-\varepsilon}{2(1-\varepsilon)}=\frac12$. ∎</p></div>`
});

X('m10', 'additiv', {
  pre: R`Boosting bygger en sum av enkle funksjoner, akkurat som en spline er en sum av basisfunksjoner. Forskjellen er at boosting velger formen på hver basisfunksjon ut fra dataene – hvert nytt tre er skreddersydd til det som mangler.`
});

X('m10', 'stagewise', {
  pre: R`I hvert steg spør vi: «hvilken ene ny bit forbedrer modellen mest akkurat nå?», legger den til og går videre. Gamle biter endres aldri. Med kvadratisk tap er «det som mangler» rett og slett residualene, så hvert nytt tre tilpasses det de forrige ikke forklarte.`,
  post: R`<h3>Sammenligning med backfitting</h3>
<p>Backfitting (modul 7) går tilbake og justerer alle funksjonene om og om igjen. Trinnvis framover-tilpasning legger bare til; det er billigere og fungerer som en form for regularisering, særlig med krymping. Med svært mange små steg og krymping $\nu\to0$ ligner stien til boosting på lasso-stien (ESL 16.2) – en sammenheng som forklarer hvorfor små steg gir god prediksjon.</p>`
});

X('m10', 'stumper-regnet', {
  pre: R`Hver stump kan bare si «venstre for $s$: legg til $a$; høyre: legg til $b$». Én stump er en svært grov modell. Men stumper som splitter på ulike steder, legges oppå hverandre, og summen blir en trappefunksjon som kan følge en komplisert kurve.`
});

X('m10', 'boosting-traer', {
  pre: R`Tre knotter: hvor store trær ($J$), hvor mange ($M$) og hvor små steg ($\nu$). Store trær fanger samspill, men overtilpasser raskere. Mange trær gir lavere treningsfeil, men til slutt tilpasser de støy. Små steg gjør at hvert tre bidrar lite, så modellen bygges forsiktig – det trenger flere trær, men gir nesten alltid bedre testfeil.`,
  post: R`<h3>Hvordan velge i praksis</h3>
<ol><li>Velg $J$ mellom 4 og 8 (eller <code>interaction.depth</code> 2–6). Bruk stumper hvis du vil ha en additiv modell.</li>
<li>Velg en liten $\nu$, f.eks. 0,01–0,1.</li>
<li>Kjør mange trær og velg $M$ med kryssvalidering eller valideringsdata der feilen er lavest.</li>
<li>Bruker du subsampling (tilfeldig halvparten av dataene per tre, «stokastisk gradient boosting»), får du ofte både raskere tilpasning og litt lavere testfeil.</li></ol>`
});
})();
