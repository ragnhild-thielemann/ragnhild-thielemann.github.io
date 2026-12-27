/* Setter sammen KAP (grunntekst) og DYP (utdyping) til moduler med nummererte avsnitt. */
(function () {
  const boks = (t, type) => { const ut = []; const rest = t.replace(new RegExp('::: *' + type + '[^\\n]*\\n[\\s\\S]*?\\n:::', 'g'), m => { ut.push(m); return ''; }); return [rest, ut.join('\n\n')]; };
  window.MOD = KAP.map((k, nr) => {
    let t = k.tekst, intu, sum, eks, feil; [t, intu] = boks(t, 'intu'); [t, sum] = boks(t, 'sum'); [t, eks] = boks(t, 'eksamen'); [t, feil] = boks(t, 'feil');
    const del = t.split(/^## /m), D = DYP[k.id], gammel = del.slice(1).map(x => { const i = x.indexOf('\n'); return { tittel: x.slice(0, i).trim(), t: x.slice(i).trim() }; });
    const sek = D.sek.map(s => s.i === undefined ? s : { tittel: gammel[s.i].tittel, t: (s.i === 0 ? del[0].trim() + '\n\n' : '') + gammel[s.i].t + '\n\n' + s.t, ov: s.ov });
    if (D.sek.filter(s => s.i !== undefined).length !== gammel.length) console.warn('Mangler avsnitt i', k.id);
    sek.push({ tittel: 'Vanlige misforståelser', t: feil, ov: D.feil });
    sek.forEach((s, i) => { s.id = k.id + '.' + (i + 1); s.nr = (nr + 1) + '.' + (i + 1); s.ov.forEach((o, j) => { o.id = s.id + '.' + (j + 1); o.nr = s.nr + (s.ov.length > 1 ? 'abc'[j] : ''); o.mod = k.id; o.sek = s; o.frittst = !/^(Samme|Bruk |I eksempelet|Maskinen over|Mauren på|For urnekjeden|Som i)|over\b/.test(o.t); }); });
    return Object.assign(k, { nr: nr + 1, intu, sum, eks, sek, mal: D.mal, utl: D.kan });
  });
  window.ALLEOV = MOD.flatMap(m => m.sek.flatMap(s => s.ov));
})();
