/* Utvidede forklaringer, modul 11 (id m12): klyngeanalyse. */
(function () {
const R = String.raw; const X = window.STK.ext;

X('m12', 'ikke-veiledet', {
  pre: R`I veiledet læring har vi en fasit ($Y$) å sammenligne med. Her har vi bare en haug med observasjoner og spør: «finnes det grupper, mønstre eller enklere beskrivelser av disse dataene?». Det finnes ikke ett riktig svar, så valgene (avstandsmål, antall klynger) må begrunnes ut fra formålet.`
});

X('m12', 'avstand', {
  pre: R`Klyngeanalyse er bare så god som avstandsmålet. To kunder er «like» hvis de handler det samme – men skal vi måle i kroner eller antall varer? Skal en variabel med stor spredning få dominere? Disse valgene påvirker resultatet mer enn valget av algoritme.`,
  post: R`<h3>Et eksempel på at skala betyr alt</h3>
<p>To variabler: inntekt i kroner (standardavvik 100 000) og alder i år (standardavvik 10). Med euklidsk avstand er en aldersforskjell på 40 år like «langt» som 40 kroner i inntekt. Klyngene blir bestemt av inntekt alene. Standardiserer vi, teller de likt. Men hvis det bare er alder som skiller gruppene, kan standardisering av inntekten gjøre at støyen i inntekt fortsatt drukner signalet – vekting bør styres av hva som er viktig, ikke bare av spredning.</p>`
});

X('m12', 'kombinatorisk', {
  pre: R`Den totale spredningen i dataene er fast. Hver gruppering deler den i to: spredning innen gruppene og spredning mellom dem. En god gruppering har lite innen og mye mellom – og siden summen er fast, er det det samme målet sett fra to sider.`
});

X('m12', 'kmeans', {
  pre: R`$K$-means bytter mellom to enkle steg: «flytt hvert senter til midten av punktene sine» og «gi hvert punkt til nærmeste senter». Hvert steg kan bare gjøre totalavstanden mindre, så algoritmen stopper til slutt – men kanskje i en dårlig løsning, avhengig av hvor sentrene startet.`,
  post: R`<h3>Hvorfor kan hvert steg bare forbedre?</h3>
<div class="deriv"><p><b>Tilordningssteget:</b> med faste sentre minimerer vi $\sum_i\|x_i-m_{C(i)}\|^2$ ved å velge nærmeste senter for hvert punkt – hvert ledd blir så lite som mulig.</p>
<p><b>Oppdateringssteget:</b> med fast tilordning er $\sum_{C(i)=k}\|x_i-m\|^2$ minimert av $m=\bar x_k$. Deriver: $-2\sum(x_i-m)=0\Rightarrow m=\bar x_k$.</p>
<p>Kriteriet er altså ikke-økende i hvert steg, og det finnes endelig mange tilordninger, så algoritmen må stoppe.</p></div>
<h3>Svakheter</h3>
<ul><li>Lokale minima: bruk mange tilfeldige starter (<code>nstart</code>).</li><li>Forutsetter omtrent «runde» klynger av lik størrelse; lange eller ulikt store klynger håndteres dårlig.</li>
<li>Følsom for uteliggere (gjennomsnitt) – bruk $K$-medoider om det er et problem.</li><li>Krever at $K$ velges.</li></ul>`
});

X('m12', 'kmeans-regnet', {
  pre: R`Lag en tabell med én rad per punkt og én kolonne per senter, fyll inn kvadrerte avstander, og marker minste verdi i hver rad. Det gir tilordningen. Regn så nye sentre som snitt av punktene i hver gruppe, og gjenta til ingenting endres.`
});

X('m12', 'blanding', {
  pre: R`$K$-means sier «dette punktet tilhører klynge 1, punktum». En blandingsmodell sier «dette punktet tilhører klynge 1 med 98 % sannsynlighet». Punkter midt mellom to klynger får delt ansvar, og sentrene beregnes som vektede gjennomsnitt der hvert punkt teller med sin andel.`
});

X('m12', 'medoider-k', {
  pre: R`Å velge $K$ er som å velge hvor mange grupper du vil dele en klasse i: flere grupper gir alltid mer like elever innen hver gruppe, så vi ser etter punktet der én gruppe til ikke lenger gir mye.`
});

X('m12', 'hierarkisk', {
  pre: R`Hierarkisk klyngeanalyse bygger et slektstre: start med hvert punkt for seg, slå sammen de to nærmeste, og fortsett til alt er én gruppe. Dendrogrammet viser hele historien, og du velger antall klynger etterpå ved å kutte treet i en passende høyde. Spørsmålet er hva «nærmeste» betyr for grupper – det er koblingsmetoden.`
});
})();
