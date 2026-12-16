// Flere begreper til begrepslisten. Legges til ETTER eksisterende begreper,
// slik at «kan»-markeringene (lagret med modul + indeks) ikke forskyves. Legg alltid nye begreper til på slutten.
(function () {
  const add = (id, list) => { const m = MODULES[id]; m.concepts = (m.concepts || []).concat(list); };
  add("M1", [
    ["Kort sikt og lang sikt", "Kort sikt: priser og lønninger er stive, og etterspørselen bestemmer produksjonen. Lang sikt: produksjonen bestemmes av produksjonsevnen (kapital, arbeid og teknologi)."],
    ["De tre markedene", "Varemarkedet, arbeidsmarkedet og penge- og kapitalmarkedet. Makromodellene i kurset bygger på sammenhengene mellom dem."],
    ["Positiv og normativ analyse", "Positiv: hva som skjer (kan testes). Normativ: hva som bør skje (inneholder verdivalg)."]
  ]);
  add("M2", [
    ["Produktinnsats", "Varer og tjenester som brukes opp i produksjonen (for eksempel stål i bilproduksjon). Trekkes fra for å unngå dobbelttelling."],
    ["Realligningen", "Tilgang = anvendelse: $Y + Q = C + I + G + X$, eller $Y = C + I + G + X - Q$."],
    ["Kapitalslit", "Verdien av realkapital som slites ut eller blir foreldet i løpet av perioden. Netto nasjonalprodukt = BNP − kapitalslit."]
  ]);
  add("M3", [
    ["Produktfunksjon", "$Y = F(N, K)$: sammenhengen mellom innsatsen av arbeid og kapital og produksjonen."],
    ["Marginalproduktivitet", "Økningen i produksjonen når innsatsen av én produksjonsfaktor økes med én enhet. Normalt avtakende."],
    ["BNP-gap", "$\\frac{Y-Y^n}{Y^n}$. Positivt i høykonjunktur, negativt i lavkonjunktur."]
  ]);
  add("M4", [
    ["Substitusjonseffekt (rente)", "Høyere realrente gjør det mer lønnsomt å spare og dyrere å låne, så konsumet i dag faller."],
    ["Inntektseffekt (rente)", "Høyere rente gir sparere høyere og låntakere lavere inntekt. Fortegnet for samlet konsum er uklart."],
    ["Formueseffekt", "Høyere boligpriser eller aksjekurser gir høyere formue og høyere konsum (fanges opp av $z^C$)."]
  ]);
  add("M6", [
    ["Lønnskurven", "Sammenhengen mellom ledighet og reallønnen arbeidstakerne oppnår i lønnsdannelsen. Faller med ledigheten."],
    ["Priskurven", "Reallønnen som følger av bedriftenes prisfastsetting (påslag på marginalkostnad). Flat når produktiviteten er konstant."],
    ["Arbeidsstyrken", "Sysselsatte pluss arbeidsledige. Ledighetsraten = ledige / arbeidsstyrken."]
  ]);
  add("M7", [
    ["Statiske forventninger", "Forventet inflasjon er konstant, for eksempel lik inflasjonsmålet. Gir en stabil Phillips-kurve."],
    ["Stagflasjon", "Høy inflasjon og høy ledighet samtidig, typisk etter kostnadssjokk (1970-tallet)."]
  ]);
  add("M9", [
    ["Basispenger", "Sedler og mynt samt bankenes innskudd i sentralbanken. Bare sentralbanken kan skape basispenger."],
    ["Fisher-ligningen", "$i \\approx r + \\pi^e$: nominell rente ≈ realrente + forventet inflasjon."]
  ]);
  add("M10", [
    ["Statens pensjonsfond utland (SPU)", "Oljefondet. Statens netto kontantstrøm fra petroleumsvirksomheten settes inn, og avkastningen kan brukes etter handlingsregelen."],
    ["Konjunkturjustert budsjettbalanse", "Budsjettbalansen korrigert for at skatteinngang og trygdeutgifter svinger med konjunkturene."]
  ]);
  add("M11", [
    ["Løpetidstransformasjon", "Bankene finansierer langsiktige utlån med kortsiktige innskudd. Det gjør dem sårbare for innskuddsflukt (bank run)."],
    ["Pengemarkedsrente", "Renten på kortsiktige lån mellom banker (for eksempel NOWA og Nibor). Følger styringsrenten og forventningene om den."],
    ["Innskuddsgaranti", "Garanti for bankinnskudd opp til et lovfestet beløp. Reduserer faren for innskuddsflukt."]
  ]);
  add("M12", [
    ["Depresiering og appresiering", "Depresiering: egen valuta svekkes ($E$ øker). Appresiering: egen valuta styrkes ($E$ faller)."],
    ["Valutaunion", "Flere land med felles valuta og felles pengepolitikk, for eksempel euroområdet."],
    ["Den umulige treenigheten", "Et land kan ikke samtidig ha fast valutakurs, fri kapitalflyt og selvstendig pengepolitikk."]
  ]);
  add("M13", [
    ["Avtakende avkastning på kapital", "Hver ny kapitalenhet gir mindre ekstra produksjon når kapitalen per arbeider øker. Kapital alene kan derfor ikke gi varig vekst."],
    ["Teknologisk fremgang", "Bedre metoder og ny kunnskap som gir mer produksjon av samme innsats. Den viktigste kilden til varig vekst."]
  ]);
  add("M14", [
    ["Stabiliseringspolitikk", "Bruk av penge- og finanspolitikk for å dempe konjunktursvingningene i produksjon, sysselsetting og inflasjon."],
    ["Liten åpen økonomi", "Et land som tar renter, priser og etterspørsel i utlandet som gitt, men der kronekursen og eksporten betyr mye for konjunkturene."],
    ["Arbeidsmarkedstiltak", "Kurs, lønnstilskudd og arbeidstrening for ledige. Motvirker hysterese og strukturledighet."]
  ]);
})();
