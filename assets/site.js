/* Felles for Studielogg: meny, søk (Ctrl K) og «Fortsett der du slapp». Ingen data forlater nettleseren. */
(function () {
  const rot = document.documentElement.dataset.rot || '';
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Eksamensdatoer (samme som i timeplanen). Oppdateres her.
  window.EKSAMENER = [
    { fag: 'FYS1030', dato: [2027, 5, 3], url: 'timeplan.html' },
    { fag: 'Exphil', dato: [2027, 5, 4], url: 'timeplan.html' },
    { fag: 'STK2100', dato: [2027, 5, 26], url: 'stk2100/' },
    { fag: 'ECON1310', dato: [2027, 5, 28], url: 'econ1310/' },
    { fag: 'STK2130', dato: [2027, 6, 1], url: 'stk2130/' }
  ].map(e => ({ ...e, d: new Date(e.dato[0], e.dato[1] - 1, e.dato[2]) }));

  const sider = [
    ['Forside', 'index.html', 'Studielogg'], ['Studier: alle emner', 'studier.html', 'Studielogg'], ['Timeplan vår 2027', 'timeplan.html', 'Studielogg'],
    ['Prosjekter', 'prosjekter.html', 'Studielogg'],
    ['Statsbudsjettet 2027: slik stemte Stortinget', 'stortinget/', 'Prosjekt'], ['Taler og stemmer i Stortinget', 'stortinget/analyse.html', 'Prosjekt'],
    ['PCA: det politiske landskapet', 'stortinget/landskap.html', 'Prosjekt'], ['Politisk retorikk vs. faktisk handling', 'stortinget/retorikk.html', 'Prosjekt'],
    ['Kraftinnsikt: strømpriser, Norgespris og kraftflyt', 'kraftinnsikt/', 'Prosjekt'],
    ['Kraftinnsikt: utenlandsforbindelser på kart', 'kraftinnsikt/forbindelser.html', 'Prosjekt'],
    ['Kraftinnsikt: høye strømpriser, kraftselskaper, nettleie og datasentre', 'kraftinnsikt/hoye-priser.html', 'Prosjekt'],
    ['Kraftinnsikt: økonomi og flaskehalsinntekter', 'kraftinnsikt/okonomi.html', 'Prosjekt'],
    ['Kraftinnsikt: statistikk over strømpriser', 'kraftinnsikt/statistikk.html', 'Prosjekt'],
    ['En kraftanalyse: europeiske og norske strømpriser', 'kraftanalyse.html', 'Prosjekt'],
    ['Videregående lineær algebra', 'mat1125.html', 'MAT1125'], ['Maskinlæring og statistiske metoder', 'stk2100/', 'STK2100'],
    ['Makroøkonomi 1', 'econ1310/', 'ECON1310'], ['Mikroøkonomi 2', 'econ2220/', 'ECON2220'], ['Modellering av stokastiske prosesser', 'stk2130/', 'STK2130'],
    ['Eksamensbank', 'stk2100/#/eksamen', 'STK2100'], ['Eksamensbank', 'econ1310/#eksamen', 'ECON1310'], ['Eksamensbank', 'econ2220/#eksamen', 'ECON2220'], ['Eksamenstrening', 'stk2130/#eksamen', 'STK2130'],
    ['Eksamensquiz', 'stk2130/#eksamensquiz', 'STK2130'], ['Interaktive modeller', 'stk2100/#/modeller', 'STK2100'], ['Økonomiske modeller', 'econ1310/#modeller', 'ECON1310'], ['Interaktive modeller', 'econ2220/#modeller', 'ECON2220'], ['Simuleringer', 'stk2130/#lab', 'STK2130'], ['Formelsamling', 'stk2130/#formler', 'STK2130']
  ];
  const mod = (fag, fast, liste) => liste.forEach(([id, t]) => sider.push([t, fast + id, fag]));
  mod('ECON2220', 'econ2220/#', [["m01", "Budsjettbetingelse og preferanser"], ["m02", "Nyttefunksjoner, konsumentens tilpasning og etterspørsel"], ["m03", "Slutsky-likningen: substitusjons- og inntektseffekt"], ["m04", "Kjøp og salg: beholdning, Slutsky med beholdning og arbeidstilbud"], ["m05", "Intertemporale valg, nåverdi og inflasjon"], ["m06", "Teknologi og profittmaksimering"], ["m07", "Kostnadsminimering og kostnadskurver"], ["m08", "Tilbudskurver, bransjetilbud og strømmarkedet"], ["m09", "Generell likevekt i en bytteøkonomi og velferdsteoremene"], ["m10", "Generell likevekt med produksjon (Robinson Crusoe)"], ["m11", "Kvasilineære preferanser: fra partiell til generell likevekt"], ["m12", "Markedssvikt: eksternaliteter, fellesgoder, skatt vs. subsidie og markedsmakt"]]);
  mod('ECON1310', 'econ1310/#', [["m0", "Matematisk verktøykasse"], ["m5", "Keynes-modeller og finanspolitisk stabilisering"], ["m8", "Pengepolitikk: IS–RR–PK-modellen"], ["m1", "Hva er makroøkonomi?"], ["m2", "Nasjonalregnskapet"], ["m3", "Produksjon, tilbud og potensielt BNP"], ["m4", "Konsum og investering"], ["m6", "Arbeidsmarkedet og likevektsledighet"], ["m7", "Phillips-kurven: ledighet, BNP-gap og inflasjon"], ["m9", "Penger og inflasjon"], ["m10", "Finanspolitikk og handlingsregelen"], ["m11", "Finansmarkedet"], ["m12", "Valuta og valutamarkedet"], ["m13", "Økonomisk vekst"], ["m14", "Syntese: politikkdrøfting (eksamensoppgave 3)"]]);
  mod('STK2100', 'stk2100/#/modul/', [["m01", "Grunnprinsipper i statistisk læring"], ["m02", "Lineær regresjon og variabelseleksjon"], ["m03", "Modellvalg og regularisering"], ["m05", "Lineære metoder for klassifikasjon"], ["m06", "Basisutvidelser og splines"], ["m07", "Kjerneglatting og lokal regresjon"], ["m08", "Additive modeller og beslutningstrær"], ["m09", "Bagging og random forests"], ["m10", "Boosting og additive trær"], ["m11", "Nevrale nettverk"], ["m12", "Ikke-styrt læring og klustring"]]);
  mod('STK2130', 'stk2130/#', [["grunnlag", "Grunnlaget: sannsynlighet og stokastiske prosesser"], ["markovkjeder", "Markovkjeder og overgangsmatriser"], ["treffetider", "Klasser, treffetider og absorpsjon"], ["rekurrens", "Rekurrens og transiens"], ["stasjonaer", "Invariante fordelinger"], ["konvergens", "Konvergens og ergodeteoremet"], ["reversibilitet", "Reversibilitet og MCMC"], ["forgrening", "Forgreningsprosesser"], ["lagerstyring", "Lagerstyring og styrte kjeder"], ["poisson", "Poissonprosessen"], ["kontinuerlig", "Markovkjeder i kontinuerlig tid"], ["fodselsdod", "Fødsels- og dødsprosesser og køer"], ["fornyelse", "Fornyelsesprosesser"], ["brownsk", "Brownsk bevegelse"]]);

  // Meny
  const mk = $('.menyknapp'), meny = $('.meny'), ned = $('.meny details');
  if (mk) mk.addEventListener('click', () => mk.setAttribute('aria-expanded', meny.classList.toggle('apen')));
  if (ned) {
    document.addEventListener('click', e => { if (!ned.contains(e.target)) ned.open = false; });
    ned.addEventListener('keydown', e => { if (e.key === 'Escape') { ned.open = false; ned.querySelector('summary').focus(); } });
  }

  // Søk
  const dlg = document.createElement('dialog');
  dlg.className = 'sok'; dlg.setAttribute('aria-label', 'Søk på siden');
  dlg.innerHTML = '<input type="search" id="sokefelt" placeholder="Søk etter emne, modul eller analyse" aria-label="Søk" autocomplete="off"><ul></ul><p hidden></p>';
  document.body.append(dlg);
  const felt = dlg.querySelector('input'), ul = dlg.querySelector('ul'), tom = dlg.querySelector('p');
  let treff = [], valgt = 0;
  function vis() {
    const ord = felt.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    treff = (ord.length ? sider.filter(s => ord.every(o => (s[0] + ' ' + s[2]).toLowerCase().includes(o))) : sider.slice(0, 14)).slice(0, 30);
    valgt = 0;
    ul.innerHTML = treff.map((s, i) => `<li><a href="${rot + s[1]}"${i ? '' : ' class="valgt"'}>${esc(s[0])}<span>${s[2]}</span></a></li>`).join('');
    tom.hidden = treff.length > 0;
    tom.textContent = 'Ingen treff. Prøv en emnekode eller et tema, for eksempel «STK2100» eller «Slutsky».';
  }
  function apne() { if (dlg.open) return; felt.value = ''; vis(); dlg.showModal(); felt.focus(); }
  felt.addEventListener('input', vis);
  felt.addEventListener('keydown', e => {
    if (e.key === 'Enter') { const a = ul.querySelector('.valgt'); if (a) a.click(); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' || !treff.length) return;
    e.preventDefault(); const a = [...ul.querySelectorAll('a')]; a[valgt].classList.remove('valgt');
    valgt = (valgt + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % a.length; a[valgt].classList.add('valgt'); a[valgt].scrollIntoView({ block: 'nearest' });
  });
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('a')) dlg.close(); });
  const sk = $('.sokknapp'); if (sk) sk.addEventListener('click', apne);
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); apne(); } });

  // Fortsett der du slapp: husker de siste øvingssidene og analysene som ble åpnet herfra
  const NOKKEL = 'studielogg.sist';
  window.SIST = () => { try { return JSON.parse(localStorage.getItem(NOKKEL)) || []; } catch (e) { return []; } };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]'); if (!a) return;
    let h = a.getAttribute('href'); if (rot && h.startsWith(rot)) h = h.slice(rot.length);
    const s = sider.find(x => x[1] === h && !['Studielogg'].includes(x[2])); if (!s) return;
    try { localStorage.setItem(NOKKEL, JSON.stringify([s, ...SIST().filter(x => x[1] !== s[1])].slice(0, 3))); } catch (e2) { }
  });
})();
