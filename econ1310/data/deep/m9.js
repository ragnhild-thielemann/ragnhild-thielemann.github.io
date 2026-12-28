// Grundig gjennomgang M9 – penger og inflasjon. Følger F10 og seminar 8 og 10.
(function () {
const R = String.raw; window.DEEP = window.DEEP || {};
DEEP.M9 = {
intro: R`Hva er penger, hvem lager dem, og hvorfor er inflasjon et problem? Denne modulen gir faste kortsvar på eksamen (pengenes funksjoner har kommet nesten hvert semester), og den forklarer hvorfor Norges Bank sikter mot 2 % inflasjon og ikke 0. Regneverktøyene er Fisher-ligningen, kvantitetsteorien og prisindekser.`,
sections: [
{ title: 'Hvorfor vi har penger: tre funksjoner', html: R`
<p>Tenk deg en bytteøkonomi: vil du ha korn, må du finne en kornbonde som samtidig vil ha det du har. Dette kravet om <b>dobbelt sammenfall av behov</b> gjør byttehandel svært ineffektiv. Penger løser problemet. F10 lister tre funksjoner:</p>
<ol><li><b>Betalingsmiddel:</b> noe alle aksepterer i bytte for varer og tjenester.</li>
<li><b>Regneenhet (verdimål):</b> prisene oppgis i samme enhet, så vi kan sammenligne verdier direkte.</li>
<li><b>Verdioppbevaringsmiddel:</b> kjøpekraft kan flyttes over tid. Mange varer forringes; penger gjør ikke det (så lenge inflasjonen er lav).</li></ol>
<p><b>Hva gir penger verdi i dag?</b> Gull var sjeldent, holdbart og hadde få andre bruksområder. Dagens penger er <b>fiat-penger</b> uten egenverdi. Verdien bygger på <b>tillit</b>: at du kan bruke dem senere, at staten krever skatt i kroner, og at sentralbanken holder verdien stabil.</p>
<div data-ov="m9-1a"></div><div data-ov="m9-1b"></div>`,
checks: [
{ id: 'm9-1a', q: R`Hvilken funksjon svekkes mest av høy inflasjon?`, opts: [R`Betalingsmiddel`, R`Regneenhet`, R`Verdioppbevaringsmiddel`, R`Ingen av dem`], a: 2, why: R`Med høy inflasjon taper pengene raskt kjøpekraft, så de egner seg dårlig til å spare i. Ved svært høy inflasjon svekkes også regneenhetsfunksjonen fordi prisene endres hele tiden.` },
{ id: 'm9-1b', q: R`Hvorfor regnes bankinnskudd som penger, men ikke aksjer?`, opts: [R`Fordi aksjer er ulovlige å betale med`, R`Fordi innskudd kan brukes direkte til betaling og har fast nominell verdi, mens aksjer må selges først og svinger i verdi`, R`Fordi aksjer ikke har verdi`, R`Fordi innskudd er garantert av Norges Bank`], a: 1, why: R`Penger må fungere som betalingsmiddel. Et innskudd kan overføres med kort eller Vipps. En aksje må gjøres om til penger, og verdien er usikker.` }
] },
{ title: 'Pengemengden og hvordan bankene skaper penger', html: R`
<p><b>Basispenger</b> er sedler og mynt pluss bankenes innskudd (reserver) i Norges Bank. <b>Pengemengden</b> som publikum disponerer, måles med M1 (sedler, mynt og transaksjonsinnskudd) og bredere mål som M3 (også andre innskudd). I Norge er kontanter bare noen få prosent av pengemengden; resten er bankinnskudd.</p>
<p><b>Bankene skaper penger når de gir lån.</b> Når banken låner deg 3 mill. kr til bolig, setter den inn 3 mill. på kontoen din. Begge sider av bankens balanse øker:</p>
<table class="stack"><thead><tr><th>Bankens eiendeler</th><th>Bankens gjeld</th></tr></thead><tbody><tr><td>Utlån +3 mill.</td><td>Innskudd +3 mill.</td></tr></tbody></table>
<p>Innskuddet er penger, så pengemengden har økt med 3 mill. Når lånet betales ned, forsvinner pengene igjen.</p>
<p><b>Hva begrenser pengeskapingen?</b> Lønnsomhet og risiko (banken må tro at lånet blir betalt), kapitalkrav, og at banken må ha reserver for å gjøre opp betalinger til andre banker. Norges Bank påvirker kostnaden ved reserver gjennom styringsrenten, og dermed utlånsrentene.</p>
<p><b>Pengemultiplikator (forenklet):</b> hvis bankene holder en andel $\rho$ av innskuddene som reserver og publikum ikke holder kontanter, kan ekstra reserver $\Delta R$ gi inntil $\Delta M = \Delta R/\rho$ i nye innskudd. Det er en lærebokforenkling; i praksis styrer Norges Bank renta, ikke mengden reserver.</p>
<div data-ov="m9-2a"></div><div data-ov="m9-2b"></div>`,
checks: [
{ id: 'm9-2a', q: R`Hva skjer med pengemengden (M3) når du betaler ned 200 000 kr på boliglånet fra bankkontoen din?`, opts: [R`Den øker med 200 000`, R`Den faller med 200 000`, R`Den er uendret`, R`Den faller med 200 000 ganger pengemultiplikatoren`], a: 1, why: R`Innskuddet ditt (penger) og bankens utlån (en fordring) reduseres like mye. Pengene «forsvinner», det motsatte av pengeskaping ved utlån.` },
{ id: 'm9-2b', q: R`Reservekravet er $\rho = 0{,}1$, og publikum holder ingen kontanter. Bankene får 50 mill. kr i nye reserver. Hva er den maksimale økningen i innskudd i lærebokmodellen?`, fields: [{ label: 'ΔM (mill. kr)', ans: 500, tol: 0.5 }], why: R`$\Delta M = \Delta R/\rho = 50/0{,}1 = 500$. I praksis begrenses utlånene av lønnsomhet og kapitalkrav, og Norges Bank styrer renta.` }
] },
{ title: 'Kvantitetsteorien og hyperinflasjon', html: R`
<p><b>Kvantitetsligningen</b> er en identitet: $MV = PY$, der $V$ er omløpshastigheten (hvor mange ganger hver krone brukes per år). På vekstform:</p>
$$\frac{\Delta M}{M} + \frac{\Delta V}{V} \approx \frac{\Delta P}{P} + \frac{\Delta Y}{Y}\quad\Longrightarrow\quad \pi \approx \mu_M + g_V - g_Y .$$
<p><b>Kvantitetsteorien</b> legger til antakelser: $V$ er stabil og $Y$ bestemmes av tilbudssiden på lang sikt. Da gir høyere pengevekst bare høyere inflasjon: penger er <b>nøytrale</b> på lang sikt.</p>
<p><b>Talleksempel.</b> Pengemengden vokser 8 % per år, realveksten er 2 % og $V$ er stabil: $\pi \approx 8 - 2 = 6$ %.</p>
<p><b>Hyperinflasjon</b> (for eksempel Tyskland 1923, Zimbabwe 2008) oppstår typisk når staten finansierer store underskudd ved å la sentralbanken trykke penger. Inntekten staten får av å utstede penger kalles <b>seigniorage</b>; høy inflasjon virker som en skatt på dem som holder penger (<b>inflasjonsskatt</b>).</p>
<p><b>Hvorfor styrer ikke Norges Bank etter pengemengden?</b> Omløpshastigheten har vist seg ustabil, og sammenhengen mellom pengemengde og inflasjon er svak på kort sikt i land med lav inflasjon. Derfor styres det etter renta (M8).</p>
<div data-ov="m9-3a"></div>`,
checks: [
{ id: 'm9-3a', q: R`Pengemengden vokser 10 %, realveksten er 3 %, og omløpshastigheten faller 2 %. Hva er inflasjonen ifølge kvantitetsligningen på vekstform?`, fields: [{ label: 'π (%)', ans: 5, tol: 0.01 }], why: R`$\pi \approx \mu_M + g_V - g_Y = 10 + (-2) - 3 = 5$ %.` }
] },
{ title: 'Måling: KPI og KPI-JAE', html: R`
<p><b>KPI</b> måler prisen på en fast kurv av varer og tjenester som husholdningene kjøper, med vekter fra forbruksundersøkelsen:</p>
$$\text{KPI}_t = 100\cdot\frac{\text{kostnad for kurven i år } t}{\text{kostnad i basisåret}},\qquad \pi_t = \frac{\text{KPI}_t - \text{KPI}_{t-1}}{\text{KPI}_{t-1}} .$$
<p><b>KPI-JAE</b> er KPI justert for avgiftsendringer og uten energivarer. Den måler <b>underliggende inflasjon</b>: prisvekst som ikke skyldes avgiftsvedtak eller svingninger i strøm- og drivstoffpriser. Norges Banks mål er knyttet til KPI, men banken ser på KPI-JAE for å vurdere den underliggende utviklingen (seminar 8).</p>
<p><b>Relativ prisendring eller inflasjon?</b> Inflasjon er en vedvarende økning i det <em>generelle</em> prisnivået. En strømprisøkning er en relativ prisendring, men den løfter KPI og kan spre seg til andre priser fordi energi er en innsatsfaktor.</p>
<p><b>Reallønn.</b> Realverdi = nominell verdi / prisindeks × 100. Lønna stiger fra 40 000 til 42 000 og KPI fra 100 til 104: reallønnen er $42\,000/1{,}04 \approx 40\,385$, en vekst på knapt 1 %.</p>
<div data-ov="m9-4a"></div><div data-ov="m9-4b"></div>`,
checks: [
{ id: 'm9-4a', lv: 3, q: R`KPI går fra 125 til 130. Lønna går fra 50 000 til 53 000. Finn inflasjonen og reallønnsveksten i prosent.`, fields: [{ label: 'π (%)', ans: 4, tol: 0.01 }, { label: 'Reallønnsvekst (%)', ans: 1.923, tol: 0.01 }], why: R`$\pi = 5/125 = 4$ %. Reallønnsvekst: $(53\,000/50\,000)/(130/125) - 1 = 1{,}06/1{,}04 - 1 \approx 1{,}92$ %.` },
{ id: 'm9-4b', q: R`Strømprisene faller kraftig. Hva skjer typisk med KPI og KPI-JAE den måneden?`, opts: [R`Begge faller like mye`, R`KPI faller, KPI-JAE påvirkes lite direkte`, R`KPI-JAE faller, KPI er uendret`, R`Ingen av dem endres`], a: 1, why: R`Energi er med i KPI, men holdes utenfor KPI-JAE. Indirekte kan lavere energikostnader etter hvert gi lavere priser også på andre varer.` }
] },
{ title: 'Realrente og Fisher-ligningen', html: R`
<p>Den <b>nominelle renta</b> $i$ sier hvor mange kroner du får. Den <b>reelle renta</b> sier hvor mye kjøpekraft du får. Eksakt:</p>
$$1 + i = (1 + r)(1 + \pi^e)\quad\Longrightarrow\quad r = \frac{1+i}{1+\pi^e} - 1 \approx i - \pi^e .$$
<p>Tilnærmingen er god når tallene er små. Med $i = 5$ % og $\pi^e = 3$ %: eksakt $r = 1{,}05/1{,}03 - 1 \approx 1{,}94$ %, tilnærmet 2 %.</p>
<ul><li><b>Ex ante</b> realrente bruker forventet inflasjon. Det er den som styrer konsum og investering (M8).</li>
<li><b>Ex post</b> realrente bruker faktisk inflasjon. Den viser hvem som faktisk vant eller tapte.</li></ul>
<p><b>Fisher-effekten:</b> stiger inflasjonsforventningene varig, vil nominelle renter på sikt stige omtrent like mye.</p>
<p><b>Inflasjon og gjeld.</b> Realverdien av en fast nominell gjeld faller med inflasjonen. Et lån på 1 mill. kr er verdt $1/1{,}05 \approx 0{,}952$ mill. i dagens kroner etter ett år med 5 % inflasjon.</p>
<div data-ov="m9-5a"></div><div data-ov="m9-5b"></div>`,
checks: [
{ id: 'm9-5a', q: R`Du låner til fast nominell rente 4 %. Alle ventet 2 % inflasjon, men den ble 6 %. Finn forventet og faktisk realrente med tilnærmingen.`, fields: [{ label: 'Ex ante r (%)', ans: 2, tol: 0.01 }, { label: 'Ex post r (%)', ans: -2, tol: 0.01 }], why: R`Ex ante: $4 - 2 = 2$ %. Ex post: $4 - 6 = -2$ %. Uventet inflasjon flyttet kjøpekraft fra långiver til låntaker.` },
{ id: 'm9-5b', lv: 3, q: R`Bruk den eksakte Fisher-ligningen: $i = 8$ % og $\pi^e = 5$ %. Finn realrenta.`, fields: [{ label: 'r (%)', ans: 2.857, tol: 0.01 }], why: R`$r = 1{,}08/1{,}05 - 1 \approx 2{,}86$ %. Tilnærmingen $i - \pi^e = 3$ % overvurderer litt.` }
] },
{ title: 'Kostnader ved inflasjon', html: R`
<p>Holden kap. 11.4 og seminar 8 skiller mellom forventet og uventet inflasjon.</p>
<p><b>Også forventet inflasjon koster:</b></p>
<ul><li><b>Skolærkostnader:</b> folk holder mindre kontanter og bruker tid og ressurser på å unngå tap av kjøpekraft.</li>
<li><b>Menykostnader:</b> priser og lister må endres oftere.</li>
<li><b>Skjevheter i skattesystemet:</b> skatt på nominell avkastning gir høyere skatt på realavkastningen når inflasjonen er høy.</li>
<li><b>Forstyrrede prissignaler:</b> det blir vanskeligere å skille relative prisendringer fra det generelle prisnivået.</li></ul>
<p><b>Uventet inflasjon</b> omfordeler i tillegg vilkårlig: fra långivere til låntakere, fra dem med faste nominelle inntekter (for eksempel uindekserte pensjoner) til andre. Usikkerheten gjør langsiktige kontrakter og investeringer dyrere.</p>
<p><b>Indeksering</b> (lønn, pensjon eller lån knyttet til KPI) demper omfordelingen, men gjør det lettere for inflasjonen å bite seg fast.</p>
<div data-ov="m9-6a"></div>`,
checks: [
{ id: 'm9-6a', q: R`Hvem taper typisk på uventet høy inflasjon?`, opts: [R`Personer med stort fastrentelån`, R`Staten som har nominell gjeld`, R`Sparere med innskudd til fast nominell rente`, R`Bedrifter med mye gjeld`], a: 2, why: R`Sparerens realavkastning blir lavere enn ventet. Låntakere med fast nominell rente (husholdninger, bedrifter, stat) vinner fordi realverdien av gjelden faller.` }
] },
{ title: 'Deflasjon, nullgrensen og målet på 2 %', html: R`
<p><b>Deflasjon</b> er fallende prisnivå. Det kan være farlig:</p>
<ul><li>Med nominell rente ved nullgrensen gir deflasjon <b>høyere realrente</b> ($r = i - \pi^e$ med $\pi^e < 0$), som demper etterspørselen enda mer.</li>
<li>Forbrukere kan utsette kjøp i påvente av lavere priser.</li>
<li><b>Gjeldsdeflasjon:</b> realverdien av gjeld øker, låntakere kutter forbruk, og etterspørselen faller videre.</li></ul>
<p><b>Hvorfor 2 % og ikke 0?</b> (1) En buffer mot deflasjon og nullgrensen: normal nominell rente blir høyere, så sentralbanken har mer å sette ned. (2) Nominell lønnsstivhet nedover: litt inflasjon gjør det mulig å justere reallønninger uten nominelle kutt. (3) Prisindekser overvurderer trolig inflasjonen noe (kvalitetsforbedringer, nye varer).</p>
<p><b>Hvorfor ikke høyere?</b> Kostnadene over øker med inflasjonen, og høy inflasjon er gjerne mer ustabil. Norge har hatt 2 % som mål siden 2018 (2,5 % fra 2001), i tråd med mange handelspartnere.</p>
<p><b>Inflasjonsmålstyring</b> krever troverdighet: en uavhengig sentralbank, åpenhet (Norges Bank publiserer rentebane og begrunnelser) og forankrede forventninger.</p>
<div data-ov="m9-7a"></div><div data-ov="m9-7b"></div>`,
checks: [
{ id: 'm9-7a', q: R`Nominell rente er 0 % og ventet inflasjon er $-2$ %. Hva er realrenta, og hva gjør det med etterspørselen?`, opts: [R`$-2$ %, etterspørselen stimuleres`, R`$+2$ %, etterspørselen dempes, og sentralbanken kan ikke sette renta lavere`, R`0 %, ingen effekt`, R`$+2$ %, men det stimulerer sparing og dermed investeringer`], a: 1, why: R`$r = 0 - (-2) = 2$ %. Med renta ved nullgrensen kan sentralbanken ikke senke realrenta ved å kutte nominell rente. Det er hovedgrunnen til et positivt inflasjonsmål.` },
{ id: 'm9-7b', q: R`Hvilket argument for et positivt inflasjonsmål handler om arbeidsmarkedet?`, opts: [R`Buffer mot nullgrensen`, R`Nominell lønnsstivhet nedover: litt inflasjon gjør det mulig å senke reallønnen uten å kutte nominell lønn`, R`Prisindeksene overvurderer inflasjonen`, R`Seigniorage gir staten inntekter`], a: 1, why: R`Arbeidstakere aksepterer sjelden nominelle lønnskutt. Med 2 % inflasjon kan reallønnen i en bransje falle ved at nominell lønn står stille.` }
] },
{ title: 'Eksamen og nyere erfaringer', html: R`
<p><b>Kortsvar som går igjen:</b> pengenes tre funksjoner (én setning hver, med et eksempel), om bankene kan skape penger (ja, ved utlån; begrunn med balansen), forskjellen på KPI og KPI-JAE, og hvorfor målet er 2 %.</p>
<p><b>2021–23.</b> Seminar 8 peker på kraftig prisvekst på energi, mat og transport (krigen i Ukraina, flaskehalser etter pandemien). Høyere kostnader spredte seg til andre priser og etter hvert til lønningene. En svak krone holdt importprisene oppe. I IS–RR–PK er dette kostnadssjokk: PK og RR skifter opp, renta øker, og BNP faller (M8).</p>
<p><b>Kobling til M8:</b> inflasjonsmålet $\pi^*$ står i renteregelen, og realrenta $i - \pi^e$ er det som påvirker etterspørselen.</p>
<div data-ov="m9-8a"></div>`,
checks: [
{ id: 'm9-8a', q: R`«Kan banker skape penger?» Hvilket svar gir full uttelling?`, opts: [R`Nei, bare Norges Bank kan lage penger`, R`Ja: når en bank gir et lån, settes beløpet inn på låntakerens konto. Innskuddet er nye penger, og bankens utlån og innskudd øker like mye`, R`Ja, ved å trykke sedler`, R`Nei, bankene låner bare ut innskudd andre har spart`], a: 1, why: R`Svaret må begrunnes med mekanismen. De fleste pengene i Norge er bankinnskudd skapt ved utlån. Begrensningene (lønnsomhet, kapitalkrav, rentenivå) er et godt tillegg.` }
] }
]
};
})();
