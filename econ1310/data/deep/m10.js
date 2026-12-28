// Grundig gjennomgang M10 – finanspolitikk og handlingsregelen. Følger F5, F11 (Finansdepartementet) og Holden kap. 12.
(function () {
const R = String.raw; window.DEEP = window.DEEP || {};
DEEP.M10 = {
intro: R`Finanspolitikk er bruk av offentlige utgifter og skatter. I Norge kommer et særtrekk i tillegg: oljeinntektene går inn i Statens pensjonsfond utland, og handlingsregelen styrer hvor mye som brukes. Gjestforelesningen fra Finansdepartementet (F11) trakk fram tre hensyn: konjunkturene, oljefondet og de langsiktige utfordringene. Vi tar dem i den rekkefølgen, med matematikken fra M5 der den trengs. Handlingsregelen og forskjellen på oljekorrigert og strukturelt underskudd er faste kortsvar på eksamen.`,
sections: [
{ title: 'Hva finanspolitikken skal gjøre', html: R`
<p>Finanspolitikken har tre hovedoppgaver: <b>fordeling</b> (skatter og overføringer), <b>effektiv ressursbruk</b> (fellesgoder, korrigere markedssvikt) og <b>stabilisering</b> av økonomien. F11 understreket at finanspolitikk først og fremst er politikk: makroøkonomiske hensyn er ledestjerner, ikke fasitsvar.</p>
<p><b>Årshjulet:</b> regjeringen legger fram statsbudsjettet og Nasjonalbudsjettet i oktober, Stortinget vedtar i desember, og revidert nasjonalbudsjett kommer i mai med vedtak i juni.</p>
<p><b>Offentlig konsum eller overføringer?</b> Offentlig konsum ($G$) er etterspørsel direkte. Overføringer (pensjoner, dagpenger) virker via husholdningenes disponible inntekt og konsum, som en negativ skatt. Derfor er multiplikatoren for overføringer mindre, som skattemultiplikatoren i M5: $c_1/M$ mot $1/M$.</p>
<p><b>Budsjettbalansen</b> $B = T - G$ (med $T$ som nettoskatter). Offentlig sparing i nasjonalregnskapet er inntekter minus konsum og overføringer.</p>
<div data-ov="m10-1a"></div>`,
checks: [
{ id: 'm10-1a', q: R`I modell 3 fra M5 (åpen økonomi med skatt og import, se <a href="#g-m5">grundig gjennomgang M5</a>, avsnitt 5) er $M = 0{,}5$ og $c_1 = 0{,}8$. Staten øker enten offentlig konsum eller overføringene med 10 mrd. kr. Finn BNP-effekten av hver.`, fields: [{ label: 'ΔY via G', ans: 20, tol: 0.05 }, { label: 'ΔY via overføringer', ans: 16, tol: 0.05 }], why: R`$\Delta G = 10$: $\Delta Y = 10/0{,}5 = 20$. Overføringer virker som $\Delta z^T = -10$: $\Delta Y = c_1\cdot 10/M = 8/0{,}5 = 16$. Husholdningene sparer en del av overføringen.` }
] },
{ title: 'Stabilisering: automatisk og aktiv', html: R`
<p><b>Automatiske stabilisatorer</b> virker uten nye vedtak: når BNP faller, faller skatteinngangen ($T = z^T + tY$), og utgifter som dagpenger stiger. Budsjettet svekkes, og det demper fallet i disponibel inntekt. I Norge er stabilisatorene store fordi offentlig sektor og skattenivået er store.</p>
<p><b>Talleksempel</b> (M5-tall, $M = 0{,}5$, $t = 0{,}25$): investeringene faller med 10, $\Delta Y = -20$, og skatteinngangen faller med $0{,}25\cdot 20 = 5$. Budsjettet svekkes med 5 helt av seg selv.</p>
<p><b>Aktiv finanspolitikk</b> er nye vedtak om utgifter eller skatter. Den har tre typer <b>tidsetterslep</b>: å oppdage problemet (erkjennelse), å vedta tiltak (beslutning) og at tiltakene virker (virkning). Offentlige investeringer kan ta år. I tillegg kan midlertidige utgiftsøkninger bli permanente, og størrelsen på offentlig sektor bør ikke bestemmes av konjunkturene.</p>
<p><b>Målrettede tiltak</b> til dem som rammes hardest (for eksempel kompensasjonsordninger under pandemien) kan gi stor effekt per krone, men må avvikles i tide.</p>
<div data-ov="m10-2a"></div><div data-ov="m10-2b"></div>`,
checks: [
{ id: 'm10-2a', q: R`Med $M = 0{,}4$ og $t = 0{,}3$ faller eksporten med 8. Finn fallet i BNP og den automatiske svekkelsen av budsjettet.`, fields: [{ label: 'ΔY', ans: -20, tol: 0.05 }, { label: 'ΔB', ans: -6, tol: 0.05 }], why: R`$\Delta Y = -8/0{,}4 = -20$. $\Delta B = \Delta T = t\Delta Y = 0{,}3\cdot(-20) = -6$.` },
{ id: 'm10-2b', q: R`Hvilket tidsetterslep er typisk lengre for finanspolitikk enn for pengepolitikk?`, opts: [R`Erkjennelsesetterslepet`, R`Beslutningsetterslepet: budsjettet må gjennom regjering og Storting`, R`Ingen, de er like`, R`Virkningsetterslepet er alltid kortere for finanspolitikk`], a: 1, why: R`Norges Bank kan endre renta på et rentemøte. Budsjettendringer krever politiske forhandlinger og vedtak.` }
] },
{ title: 'Rollefordelingen: pengepolitikken er førstelinjeforsvaret', html: R`
<p>F11: pengepolitikken har ett virkemiddel som virker bredt og forholdsvis raskt, kan justeres ofte, og det er bred enighet om å la sentralbanken ta beslutningene. Derfor er den <b>førstelinjeforsvaret</b> mot konjunktursvingninger.</p>
<p><b>Men finanspolitikken må også se til konjunkturene</b> fordi:</p>
<ul><li>store og raske renteendringer kan være uheldige (gjeld, boligmarkedet, kronekursen),</li>
<li>noen sjokk rammer svært skjevt (en region, en bransje), og renta treffer alle,</li>
<li>ved nullgrensen kan renta ikke settes mer ned, og finanspolitikken virker sterkere når renta ikke motvirker den (M8: vannrett RR).</li></ul>
<p><b>Samspill.</b> I IS–RR–PK demper renteregelen finanspolitikken: ekspansiv finanspolitikk gir høyere rente og sterkere krone. Ekspansiv finanspolitikk i en høykonjunktur gjør jobben vanskeligere for Norges Bank.</p>
<p>Under pandemien i 2020 ble både renta satt til null og oljepengebruken økt kraftig. Handlingsregelen åpner for slike avvik i dype kriser.</p>
<div data-ov="m10-3a"></div>`,
checks: [
{ id: 'm10-3a', q: R`Når bør finanspolitikken ta en større stabiliseringsrolle?`, opts: [R`Alltid, fordi den virker raskere enn renta`, R`Når renta er ved nullgrensen eller sjokket rammer svært skjevt`, R`Bare i høykonjunktur`, R`Aldri, fordi Norges Bank har ansvaret`], a: 1, why: R`Ved nullgrensen har pengepolitikken lite igjen å gi, og en skjev nedgang kan treffes mer presist med målrettede tiltak.` }
] },
{ title: 'Statens pensjonsfond utland og handlingsregelen', html: R`
<p>Statens netto kontantstrøm fra petroleumsvirksomheten (skatter, utbytte, SDØE) settes i sin helhet inn i <b>Statens pensjonsfond utland (SPU)</b>, investert i utlandet. Det skjermer norsk økonomi mot svingninger i oljeinntektene og gjør oljeformuen om til en finansformue som også kommer fremtidige generasjoner til gode.</p>
<div class="def"><b>Handlingsregelen</b> (2001): bruken av oljepenger, målt ved det <b>strukturelle oljekorrigerte underskuddet</b>, skal over tid følge den forventede realavkastningen av fondet, anslått til <b>3 %</b> (4 % før 2017). Avvik er tillatt for å jevne ut svingninger i økonomien og i fondsverdien.</div>
<p><b>Begrunnelsen:</b> bruker vi bare avkastningen, bevares fondets realverdi, og alle generasjoner får glede av formuen. Gradvis innfasing hindrer at økt pengebruk gir for rask omstilling bort fra konkurranseutsatt sektor.</p>
<p><b>Talleksempel.</b> Fondet er 20 000 mrd. kr ved inngangen til året: 3 % gir et uttak på om lag 600 mrd. kr. Faller fondet til 17 000 mrd., gir regelen 510 mrd.; regelen sier da at bruken bør tilpasses gradvis, ikke over natten.</p>
<p><b>F11 om risiko:</b> fondet er nå stort, så risikoen har skiftet fra oljepris til finansmarkedene. Fordi fondet kan falle kraftig, kan det være klokt å sikte noe under 3 % i normale tider.</p>
<div data-ov="m10-4a"></div><div data-ov="m10-4b"></div>`,
checks: [
{ id: 'm10-4a', q: R`Fondet er 18 000 mrd. kr. Hva tilsier handlingsregelen at bruken av oljepenger over tid bør være? Og hvor mye er dette i prosent av et Fastlands-BNP på 4 500 mrd.?`, fields: [{ label: 'Uttak (mrd. kr)', ans: 540, tol: 0.5 }, { label: 'Andel av Fastlands-BNP (%)', ans: 12, tol: 0.05 }], why: R`$0{,}03\cdot 18\,000 = 540$ mrd. $540/4\,500 = 12$ %.` },
{ id: 'm10-4b', q: R`Oljeprisen stiger kraftig ett år. Hva skjer med bruken av oljepenger etter handlingsregelen på kort sikt?`, opts: [R`Bruken øker like mye som oljeinntektene`, R`Bruken påvirkes lite direkte: inntektene går til fondet, og bare forventet avkastning av fondet brukes`, R`Bruken må reduseres`, R`Handlingsregelen sier ingenting om dette`], a: 1, why: R`Oljeinntektene går inn i fondet. Uttaket følger fondsverdien, ikke årets oljeinntekter. Over tid gir et større fond litt høyere bruk.` }
] },
{ title: 'Oljekorrigert og strukturelt underskudd, og budsjettimpulsen', html: R`
<p>Tre mål som ofte blandes:</p>
<ol><li><b>Oljekorrigert underskudd:</b> statsbudsjettets underskudd når petroleumsinntekter og -utgifter holdes utenfor. Det viser hvor mye oljepenger som faktisk brukes dette året.</li>
<li><b>Strukturelt oljekorrigert underskudd:</b> det oljekorrigerte underskuddet korrigert for konjunkturer (skatter og ledighetsutgifter som avviker fra normalt), renter, regnskapsomlegginger og andre midlertidige forhold. Det måler den <em>underliggende</em> bruken, og det er dette handlingsregelen gjelder.</li>
<li><b>Budsjettimpulsen:</b> endringen i det strukturelle oljekorrigerte underskuddet, målt som andel av trend-BNP for Fastlands-Norge. Positiv impuls = ekspansiv finanspolitikk.</li></ol>
<p><b>Hvorfor korrigere for konjunkturer?</b> I en lavkonjunktur øker det faktiske underskuddet av seg selv (automatiske stabilisatorer). Uten korreksjon ville handlingsregelen tvinge fram innstramming i nedgangstider, akkurat feil vei (jf. budsjettbalansemålet i M5).</p>
<p><b>Talleksempel.</b> Oljekorrigert underskudd 450 mrd. Lavkonjunkturen gjør skatteinngangen 30 mrd. lavere og dagpengene 10 mrd. høyere enn normalt. Strukturelt underskudd: $450 - 30 - 10 = 410$ mrd. Var det strukturelle underskuddet 370 mrd. året før og trend-BNP for Fastlands-Norge 4 000 mrd., er impulsen $40/4\,000 = 1$ %.</p>
<div data-ov="m10-5a"></div><div data-ov="m10-5b"></div>`,
checks: [
{ id: 'm10-5a', lv: 3, q: R`Oljekorrigert underskudd er 380 mrd. Høykonjunkturen gir 25 mrd. høyere skatteinngang enn normalt. Fjorårets strukturelle underskudd var 390 mrd., og trend-BNP for Fastlands-Norge er 4 200 mrd. Finn strukturelt underskudd og budsjettimpulsen.`, fields: [{ label: 'Strukturelt (mrd.)', ans: 405, tol: 0.5 }, { label: 'Impuls (%)', ans: 0.357, tol: 0.005 }], why: R`I en høykonjunktur er skatteinngangen ekstra høy, så det faktiske underskuddet er lavere enn det underliggende. Strukturelt: $380 + 25 = 405$ mrd. Impuls: $(405 - 390)/4\,200 \approx 0{,}36$ %, en svakt ekspansiv finanspolitikk.` },
{ id: 'm10-5b', q: R`Det oljekorrigerte underskuddet øker i en lavkonjunktur, men det strukturelle er uendret. Hvordan tolker du det?`, opts: [R`Regjeringen har ført en ekspansiv finanspolitikk`, R`Økningen skyldes de automatiske stabilisatorene; den underliggende politikken er nøytral`, R`Handlingsregelen er brutt`, R`Oljeinntektene har falt`], a: 1, why: R`Konjunkturkorreksjonen fjerner effekten av lavere skatteinngang og høyere ledighetsutgifter. Uendret strukturelt underskudd betyr null budsjettimpuls.` }
] },
{ title: 'Innfasing, kronekurs og hollandsk syke', html: R`
<p>Økt bruk av oljepenger øker etterspørselen etter norske varer og tjenester, særlig skjermede tjenester. Det trekker arbeidskraft til skjermet sektor, gir høyere lønninger og kan styrke krona. Konkurranseutsatt sektor får svakere lønnsomhet.</p>
<p><b>Hollandsk syke</b> (fra Nederlands gassfunn på 1960-tallet): en råvareboom fortrenger annen konkurranseutsatt næring. Når råvareinntektene en dag faller, kan det være vanskelig å bygge den opp igjen.</p>
<p>Handlingsregelens <b>gradvise innfasing</b> skal gjøre omstillingen langsom og forutsigbar. Forutsigbarhet er også viktig for Norges Bank, som tar hensyn til budsjettopplegget i Nasjonalbudsjettet når renta settes.</p>
<div data-ov="m10-6a"></div>`,
checks: [
{ id: 'm10-6a', q: R`Hvorfor kan en rask økning i oljepengebruken skade konkurranseutsatt sektor?`, opts: [R`Fordi skattene på industrien øker`, R`Fordi økt etterspørsel gir høyere lønninger og ofte sterkere krone, som svekker lønnsomheten i eksportnæringene`, R`Fordi fondet må selge norske aksjer`, R`Fordi renta settes ned`], a: 1, why: R`Pengebruken øker etterspørselen og presset i arbeidsmarkedet. Høyere kostnader og sterkere krone gjør norske varer dyrere ute. Norges Bank vil også sette opp renta, som styrker krona ytterligere.` }
] },
{ title: 'Statsgjeld og gjeldsbærekraft', html: R`
<p>Mange land finansierer underskudd ved å låne. La $b$ være gjeld som andel av BNP, $r$ realrenta, $g$ realveksten og $s$ primæroverskuddet (overskudd før renteutgifter) som andel av BNP. Da er</p>
$$b_{t+1} = b_t\,\frac{1 + r}{1 + g} - s_t \;\approx\; b_t + (r - g)\,b_t - s_t .$$
<p><b>Mellomregning.</b> Gjelden i kroner vokser med renta minus primæroverskuddet: $D_{t+1} = (1+r)D_t - S_t$. Del på $Y_{t+1} = (1+g)Y_t$, så får du formelen.</p>
<p>Er $r > g$, vokser gjeldsandelen av seg selv med mindre staten har primæroverskudd. Er $r < g$, kan et land ha små primærunderskudd uten at gjeldsandelen stiger. Stabil gjeldsandel krever $s = (r - g)b$.</p>
<p><b>Talleksempel.</b> $b = 1{,}0$ (100 % av BNP), $r = 3$ %, $g = 1$ %: for stabil gjeld trengs $s \approx 0{,}02\cdot 1{,}0 = 2$ % av BNP i primæroverskudd. Under eurokrisen steg rentene i flere land, og kravet til innstramming ble stort.</p>
<p><b>Norge</b> har lav <em>netto</em> statsgjeld fordi fondet er langt større enn gjelden. Staten låner likevel noe (brutto) for å ha et velfungerende marked for statsobligasjoner og til statsbankenes utlån.</p>
<div data-ov="m10-7a"></div>`,
checks: [
{ id: 'm10-7a', lv: 3, q: R`Gjelden er 80 % av BNP, realrenta 4 % og realveksten 1,5 %. Hvor stort primæroverskudd (i prosent av BNP) trengs for å holde gjeldsandelen stabil (bruk tilnærmingen)? Og hva blir gjeldsandelen neste år med primæroverskudd 0?`, fields: [{ label: 's (%)', ans: 2, tol: 0.01 }, { label: 'b neste år (%)', ans: 82, tol: 0.05 }], why: R`$s = (r - g)b = 0{,}025\cdot 80 = 2$ % av BNP. Uten primæroverskudd: $b \approx 80 + 0{,}025\cdot 80 = 82$ %. (Eksakt: $80\cdot 1{,}04/1{,}015 \approx 81{,}97$.)` }
] },
{ title: 'Ricardiansk ekvivalens', html: R`
<p>Anta at staten gir en skattelette i dag og finansierer den med lån. Gjelden må betales med høyere skatt senere. <b>Ricardiansk ekvivalens</b> sier at fremoverskuende husholdninger forstår dette og sparer hele skatteletten for å betale den fremtidige skatten. Da endres ikke konsumet, og skatteletten har ingen effekt på etterspørselen.</p>
<p><b>Forutsetninger:</b> husholdningene er fremoverskuende og rasjonelle, de kan låne og spare fritt (ingen kredittbegrensninger), skatteøkningen kommer i deres egen levetid (eller de bryr seg om etterkommerne), og skattene er ikke-vridende.</p>
<p><b>Hvorfor holder den neppe helt:</b> mange husholdninger er kredittbegrensede og bruker ekstra inntekt med en gang; mange er kortsiktige; skatten kan komme på en annen generasjon; og usikkerhet om fremtidig politikk. Kredittbegrensninger svekker ekvivalensen mest, og det er derfor overføringer til husholdninger med lav inntekt ofte har høy multiplikator.</p>
<p>I Keynes-modellen tilsvarer full Ricardiansk ekvivalens at $c_1 = 0$ for midlertidige, lånefinansierte skattelettelser. Offentlig kjøp av varer og tjenester ($G$) påvirker etterspørselen uansett.</p>
<div data-ov="m10-8a"></div>`,
checks: [
{ id: 'm10-8a', q: R`Hvilket forhold svekker Ricardiansk ekvivalens mest?`, opts: [R`At husholdningene har høy utdanning`, R`At mange husholdninger er kredittbegrensede og bruker ekstra inntekt med en gang`, R`At staten har et oljefond`, R`At renta er positiv`], a: 1, why: R`En husholdning som ønsker å låne, men ikke får, vil bruke skatteletten nå, uansett hva den venter om fremtidig skatt. Da får skatteletten effekt på konsumet.` }
] },
{ title: 'Langsiktige utfordringer og eksamen', html: R`
<p><b>Aldring:</b> flere pensjonister per yrkesaktiv øker utgiftene til pensjon, helse og omsorg, mens skattegrunnlaget vokser saktere. Samtidig vil fondet ikke vokse like raskt som før i prosent av økonomien. Svarene er høyere sysselsetting (pensjonsreformen skal gjøre det lønnsomt å stå lenger i jobb), bedre produktivitet i offentlig sektor og prioritering.</p>
<p><b>Skattekiler:</b> skatt på arbeid gjør at det arbeidsgiveren betaler, er høyere enn det arbeidstakeren sitter igjen med. Det kan påvirke arbeidstilbudet og likevektsledigheten (M6).</p>
<p><b>På eksamen</b> kommer M10 som kortsvar («Hva er handlingsregelen?» – nevn strukturelt oljekorrigert underskudd, 3 %, forventet realavkastning, over tid) og i drøftingene i oppgave 3: hvilke finanspolitiske tiltak, med fordeler og ulemper, og samspillet med renta.</p>
<div data-ov="m10-9a"></div>`,
checks: [
{ id: 'm10-9a', q: R`Hvilket kortsvar på «Hva er handlingsregelen?» er mest fullstendig?`, opts: [R`Staten skal bruke 3 % av oljeinntektene hvert år`, R`Bruken av oljepenger, målt ved det strukturelle oljekorrigerte underskuddet, skal over tid tilsvare forventet realavkastning av SPU, anslått til 3 %. Avvik tillates for å jevne ut svingninger`, R`Staten skal ha balansert budsjett hvert år`, R`Norges Bank skal sette renta slik at inflasjonen er 3 %`], a: 1, why: R`Fire elementer gir full uttelling: målet for bruken (strukturelt oljekorrigert underskudd), referansen (forventet realavkastning, 3 %), «over tid», og at avvik tillates ved svingninger.` }
] }
]
};
})();
