/* Utvidede forklaringer, modul 10 (id m11): nevrale nett. */
(function () {
const R = String.raw; const X = window.STK.ext;

X('m11', 'modell', {
  pre: R`Hver skjult enhet ser på en bestemt retning i dataene ($\alpha_m^TX$) og svarer med et tall mellom 0 og 1 – en myk «av/på-bryter». Utgangen er en vektet sum av bryterne. Med nok brytere i ulike retninger kan summen tilnærme nesten hvilken som helst form.`,
  post: R`<h3>Hva gjør sigmoiden?</h3>
<p>$\sigma(v)$ er nær 0 for svært negative $v$, nær 1 for svært positive, og nesten lineær nær $v=0$ ($\sigma(v)\approx\frac12+\frac v4$). Lengden på $\alpha_m$ styrer hvor brå overgangen er: små vekter gir en slak, nesten lineær kurve; store vekter gir en nesten trappeformet overgang. Det er derfor nett med små vekter oppfører seg som lineære modeller.</p>
<h3>Sammenhengen med kjente modeller</h3>
<ul><li>Uten skjult lag og med softmax-utgang: multinomisk logistisk regresjon.</li><li>Med identitet som aktivering: lineær regresjon.</li>
<li>Med ett skjult lag: en basisutvidelse som i modul 5, men der basisfunksjonene $\sigma(\alpha_{0m}+\alpha_m^TX)$ estimeres fra data – som boosting, men alle samtidig.</li></ul>`
});

X('m11', 'parametre', {
  pre: R`Hver pil i diagrammet over nettet er en parameter, og hver node (unntatt innputt) har i tillegg et konstantledd. Tell pilene inn til hver node og legg til én.`
});

X('m11', 'framover', {
  pre: R`Framoverpasset er bare å regne ut modellen lag for lag: først de lineære kombinasjonene i skjult lag, så sigmoiden, så den lineære kombinasjonen i utgangslaget. Skriv mellomresultatene i en tabell, så er det lett å holde orden.`
});

X('m11', 'backprop', {
  pre: R`Kjerneregelen sier hvor mye tapet endres når en vekt endres. For vekter nær utgangen er det enkelt: feilen ganger det som kom inn. For vekter lenger bak må vi vite hvor mye feilen ved utgangen «skyldes» hver skjult enhet – det er feilen sendt bakover gjennom vektene $\beta$ og ganget med helningen til sigmoiden.`,
  post: R`<h3>Hvorfor er backpropagation effektivt?</h3>
<p>Alle gradientene kan regnes med ett framoverpass (lagre $z_{mi}$) og ett bakoverpass (regn $\delta_{ki}$ og $s_{mi}$). Hver vekt brukes én gang i hver retning, så kostnaden er proporsjonal med antall vekter – omtrent det samme som å evaluere nettet. Å regne gradienter ved å endre én vekt om gangen (numerisk derivasjon) ville kostet ett framoverpass <i>per vekt</i>.</p>
<h3>Lokalitet</h3>
<p>Hver enhet trenger bare informasjon fra enhetene den er koblet til: $s_{mi}$ bruker bare $\delta_{ki}$ fra utgangene og $\beta_{km}$. Derfor kan beregningene gjøres parallelt, noe som er grunnen til at store nett kan trenes på grafikkort.</p>
<h3>Vanlige feil på eksamen</h3>
<ul><li>Glemme faktoren $\sigma'(v)=\sigma(v)(1-\sigma(v))$ i skjult lag.</li><li>Bruke $v_m$ i stedet for $z_m$ i gradienten for $\beta$.</li><li>Glemme at konstantleddet har «innputt» 1.</li><li>Fortegnsfeil: gradienten av $(y-f)^2$ med hensyn på $f$ er $-2(y-f)$.</li></ul>`
});

X('m11', 'trening', {
  pre: R`Treningen er en lang serie små steg nedover i et kupert landskap med mange daler. Hvor du starter, avgjør hvilken dal du havner i. Derfor starter vi flere ganger, starter nær en «nesten lineær» modell, og stopper gjerne før vi når bunnen for å unngå overtilpasning.`
});

X('m11', 'weight-decay', {
  pre: R`Weight decay er ridge for nevrale nett: store vekter koster. Små vekter holder sigmoidene i det nesten lineære området, så modellen blir glattere. $\lambda$ er knotten mellom en nesten lineær modell og en svært fleksibel en.`
});

X('m11', 'skalering', {
  pre: R`Nettet behandler alle innputt likt i starten (samme fordeling på startvektene, samme straff). Det gir bare mening hvis innputtene er på samme skala. En variabel målt i tusener ville ellers dominert alt.`
});
})();
