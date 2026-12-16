// Interaktive figurer. Hver widget monteres på <div class="widget" data-widget="navn">.
// Alt tegnes som SVG i full bredde og tegnes på nytt når størrelsen endres.
window.WIDGETS = (function () {
  const f = (x, d = 2) => (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("nb-NO", { minimumFractionDigits: 0, maximumFractionDigits: d });
  const slider = (id, label, min, max, step, val) =>
    `<label>${label}<output id="${id}-o">${val}</output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"></label>`;

  // Lager koordinatsystem: verdier → piksler
  function frame(W, H, x0, x1, y0, y1, pad) {
    pad = pad || { l: 44, r: 16, t: 14, b: 30 };
    const X = v => pad.l + (v - x0) / (x1 - x0) * (W - pad.l - pad.r);
    const Y = v => H - pad.b - (v - y0) / (y1 - y0) * (H - pad.t - pad.b);
    return { X, Y, pad, W, H, x0, x1, y0, y1 };
  }
  function axes(F, xl, yl, id) {
    const { X, Y, x0, x1, y0, y1 } = F;
    return `<defs><clipPath id="${id}"><rect x="${X(x0)}" y="${Y(y1)}" width="${X(x1) - X(x0)}" height="${Y(y0) - Y(y1)}"/></clipPath></defs>
      <line class="ax" x1="${X(x0)}" y1="${Y(y0)}" x2="${X(x1)}" y2="${Y(y0)}"/>
      <line class="ax" x1="${X(x0)}" y1="${Y(y0)}" x2="${X(x0)}" y2="${Y(y1)}"/>
      <text class="lbl" x="${X(x1) - 4}" y="${Y(y0) + 22}" text-anchor="end">${xl}</text>
      <text class="lbl" x="${X(x0) + 6}" y="${Y(y1) + 12}">${yl}</text>`;
  }
  const seg = (F, x1, y1, x2, y2, cls, clip) =>
    `<line class="${cls}" clip-path="url(#${clip})" x1="${F.X(x1)}" y1="${F.Y(y1)}" x2="${F.X(x2)}" y2="${F.Y(y2)}"/>`;
  const dot = (F, x, y, cls, txt) =>
    `<circle class="${cls}" cx="${F.X(x)}" cy="${F.Y(y)}" r="5"/><text class="lbl" x="${F.X(x) + 8}" y="${F.Y(y) - 8}">${txt}</text>`;
  const lbl = (F, x, y, txt, anchor) => `<text class="lbl" x="${F.X(x)}" y="${F.Y(y)}" text-anchor="${anchor || "start"}">${txt}</text>`;

  function observe(el, draw) {
    const ro = new ResizeObserver(draw); ro.observe(el);
    el.querySelectorAll("input,select").forEach(i => i.addEventListener("input", draw));
  }
  const val = (el, id) => {
    const i = el.querySelector("#" + id); const o = el.querySelector("#" + id + "-o");
    if (o) o.textContent = i.value; return parseFloat(i.value);
  };

  // ---------- 1. Linje: skift vs. vridning ----------
  function line(el, uid) {
    el.innerHTML = `<div class="wgrid"><div><svg id="${uid}-s" role="img" aria-label="Linje y = a + b x"></svg></div>
      <div class="ctl">${slider(uid + "a", "Konstantledd $a$ (eksogent)", -4, 6, 0.5, 2)}${slider(uid + "b", "Helning $b$ (parameter)", -1.5, 1.5, 0.1, 0.5)}${slider(uid + "x", "$x$ (bevegelse langs)", -8, 8, 0.5, 2)}
      <p class="readout" id="${uid}-r"></p></div></div>`;
    const svg = el.querySelector("svg");
    function draw() {
      const a = val(el, uid + "a"), b = val(el, uid + "b"), x = val(el, uid + "x");
      const W = svg.clientWidth || 500, H = Math.min(320, Math.max(220, W * 0.6));
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("height", H);
      const F = frame(W, H, -10, 10, -10, 10), c = uid + "c";
      svg.innerHTML = axes(F, "x", "y", c) +
        seg(F, -10, 2 + 0.5 * -10, 10, 2 + 0.5 * 10, "c2 old", c) +
        seg(F, -10, a + b * -10, 10, a + b * 10, "c1", c) +
        dot(F, x, a + b * x, "ptB", `(${f(x, 1)}, ${f(a + b * x, 1)})`) +
        lbl(F, -9.5, 2 + 0.5 * -9.5 + 0.8, "utgangspunkt") ;
      el.querySelector(`#${uid}-r`).innerHTML = `$a$ ≠ 2 gir <b>skift</b>, $b$ ≠ 0,5 gir <b>vridning</b>, og endringer i $x$ gir <b>bevegelse langs</b> linjen.`;
      if (window.renderMath) renderMath(el.querySelector(`#${uid}-r`));
    }
    observe(el, draw);
  }

  // ---------- 2. Keynes-krysset ----------
  function keynes(el, uid) {
    el.innerHTML = `<div class="wgrid"><div><svg role="img" aria-label="Keynes-kryss med 45-graderslinje og etterspørselslinje"></svg></div>
      <div class="ctl">
      ${slider(uid + "c1", "$c_1$ konsumtilbøyelighet", 0.3, 0.95, 0.05, 0.8)}
      ${slider(uid + "t", "$t$ skattesats", 0, 0.5, 0.05, 0.25)}
      ${slider(uid + "b1", "$b_1$ investeringstilbøyelighet", 0, 0.25, 0.01, 0.1)}
      ${slider(uid + "a", "$a$ importtilbøyelighet", 0, 0.5, 0.05, 0.3)}
      ${slider(uid + "dg", "Sjokk $\\Delta G$ (eller $\\Delta z^I$, $\\Delta X$)", -150, 150, 10, 60)}
      <p class="readout" id="${uid}-r"></p></div></div>`;
    const svg = el.querySelector("svg");
    const A0 = 1170;
    function draw() {
      const c1 = val(el, uid + "c1"), t = val(el, uid + "t"), b1 = val(el, uid + "b1"), a = val(el, uid + "a"), dG = val(el, uid + "dg");
      const s = c1 * (1 - t) + b1 - a, M = 1 - s;
      const W = svg.clientWidth || 500, H = Math.min(360, Math.max(240, W * 0.7));
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("height", H);
      const r = el.querySelector(`#${uid}-r`);
      if (M <= 0.05) {
        svg.innerHTML = `<text class="lbl" x="20" y="40">Nevneren 1 − c₁(1−t) − b₁ + a er ≤ 0: ingen meningsfull likevekt.</text>`;
        r.textContent = "Senk c₁ eller b₁, eller øk t eller a."; return;
      }
      const YA = A0 / M, YB = (A0 + dG) / M;
      const top = Math.max(2400, 1.2 * Math.max(YA, YB));
      const F = frame(W, H, 0, top, 0, top), c = uid + "c";
      svg.innerHTML = axes(F, "Y (produksjon)", "AD (etterspørsel)", c) +
        seg(F, 0, 0, top, top, "ax", c) + lbl(F, top * 0.86, top * 0.93, "45°", "end") +
        seg(F, 0, A0, top, A0 + s * top, "c1 old", c) +
        seg(F, 0, A0 + dG, top, A0 + dG + s * top, "c1", c) +
        lbl(F, top * 0.02, A0 + dG + (dG >= 0 ? top * 0.03 : -top * 0.05), "AD₂") +
        lbl(F, top * 0.02, A0 + (dG >= 0 ? -top * 0.05 : top * 0.03), "AD₁") +
        seg(F, YA, 0, YA, YA, "guide", c) + seg(F, YB, 0, YB, YB, "guide", c) +
        dot(F, YA, YA, "pt", "A") + dot(F, YB, YB, "ptB", "B");
      const dY = dG / M;
      r.innerHTML = `Nevner $M$ = <b>${f(M, 3)}</b>, multiplikator $1/M$ = <b>${f(1 / M)}</b><br>
        $Y_A$ = ${f(YA, 0)}, $Y_B$ = ${f(YB, 0)}, $\\Delta Y$ = <b>${f(dY, 1)}</b><br>
        $\\Delta T = t\\Delta Y$ = ${f(t * dY, 1)}, $\\Delta Q = a\\Delta Y$ = ${f(a * dY, 1)}<br>
        $\\Delta B$ ved $\\Delta G$ = ${f(t * dY - dG, 1)}, men ved $\\Delta z^I$ eller $\\Delta X$ = ${f(t * dY, 1)}<br>
        <span class="mute">Autonom etterspørsel $A$ = 1170 som i eksempel 2.</span>`;
      if (window.renderMath) renderMath(r);
    }
    observe(el, draw);
  }

  // ---------- 3. IS–RR–PK ----------
  const SHOCKS = {
    zC: { t: "Konsum (Δzᶜ)", d: 1 }, zI: { t: "Investering (Δzᴵ)", d: 1 }, G: { t: "Offentlig bruk (ΔG)", d: 1 },
    zT: { t: "Skatt (Δzᵀ)", d: 1 }, ps: { t: "Inflasjonsmål (Δπ*)", d: -0.5 }, pe: { t: "Inflasjonsforventninger (Δπᵉ)", d: 0.5 },
    zp: { t: "Kostnadssjokk (Δz^π)", d: 1 }, zi: { t: "Renteregel (Δzⁱ)", d: 0.5 }
  };
  function isrrpk(el, uid) {
    el.innerHTML = `<div class="wgrid"><div><svg role="img" aria-label="IS–RR-diagram over PK-diagram"></svg></div>
      <div class="ctl">
      <label>Sjokk<select id="${uid}sh">${Object.entries(SHOCKS).map(([k, v]) => `<option value="${k}">${v.t}</option>`).join("")}</select></label>
      ${slider(uid + "sz", "Størrelse på sjokket", -3, 3, 0.25, 1)}
      <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="${uid}pr" style="width:20px;min-height:0"> Forutsi først (skjul B)</label>
      <button type="button" id="${uid}go" class="pri">Vis</button>
      <details><summary>Parametere</summary>
      ${slider(uid + "c1", "$c_1$", 0.3, 0.8, 0.05, 0.6)}${slider(uid + "t", "$t$", 0, 0.4, 0.05, 0.25)}${slider(uid + "b1", "$b_1$", 0, 0.15, 0.01, 0.05)}
      ${slider(uid + "h", "$h = c_2 + b_2$", 0.5, 4, 0.25, 2)}${slider(uid + "d1", "$d_1$", 0.5, 2.5, 0.1, 1.5)}${slider(uid + "d2", "$d_2$", 0, 1.5, 0.1, 0.5)}${slider(uid + "be", "$\\beta$", 0.1, 1, 0.05, 0.4)}
      </details>
      <p class="readout" id="${uid}-r"></p></div></div>`;
    const svg = el.querySelector("svg");
    let shown = true;
    const sel = el.querySelector(`#${uid}sh`), pr = el.querySelector(`#${uid}pr`);
    sel.addEventListener("change", () => { el.querySelector(`#${uid}sz`).value = SHOCKS[sel.value].d; shown = !pr.checked; draw(); });
    el.querySelector(`#${uid}sz`).addEventListener("input", () => { shown = !pr.checked; });
    pr.addEventListener("change", () => { shown = !pr.checked; draw(); });
    el.querySelector(`#${uid}go`).addEventListener("click", () => { shown = true; draw(); });

    function solve(p, s) {
      const A = 100 * p.M + p.h * (4 - 2) + s.A, pe = 2 + s.pe, ps = 2 + s.ps, zp = s.zp, zi = 4 + s.zi, k = p.d1 * p.be + p.d2;
      const Y = (A + p.h * pe - p.h * (p.d1 * (pe - ps) + p.d1 * zp + zi - 100 * k)) / (p.M + p.h * k);
      const i = p.d1 * (pe - ps) + p.d1 * zp + k * (Y - 100) + zi;
      const pi = pe + p.be * (Y - 100) + zp;
      return { Y, i, pi, IS: y => pe + (A - p.M * y) / p.h, RR: y => p.d1 * (pe - ps) + p.d1 * zp + k * (y - 100) + zi, PK: y => pe + p.be * (y - 100) + zp, A, pe };
    }
    function draw() {
      const p = { c1: val(el, uid + "c1"), t: val(el, uid + "t"), b1: val(el, uid + "b1"), h: val(el, uid + "h"), d1: val(el, uid + "d1"), d2: val(el, uid + "d2"), be: val(el, uid + "be") };
      p.M = 1 - p.c1 * (1 - p.t) - p.b1;
      const k = sel.value, z = val(el, uid + "sz");
      const s = { A: 0, pe: 0, ps: 0, zp: 0, zi: 0 };
      if (k === "zC" || k === "zI" || k === "G") s.A = z; else if (k === "zT") s.A = -p.c1 * z; else s[k] = z;
      const a = solve(p, { A: 0, pe: 0, ps: 0, zp: 0, zi: 0 }), b = solve(p, s);
      const W = svg.clientWidth || 520, Hp = Math.min(250, Math.max(170, W * 0.42)), H = Hp * 2 + 16;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("height", H);
      const F1 = frame(W, Hp, 90, 110, -2, 10), F2 = frame(W, Hp, 90, 110, -2, 6);
      const isMove = s.A !== 0 || s.pe !== 0, rrMove = s.pe || s.ps || s.zp || s.zi, pkMove = s.pe || s.zp;
      const c1 = uid + "k1", c2 = uid + "k2";
      const curve = (F, fn, cls, clip) => seg(F, 90, fn(90), 110, fn(110), cls, clip);
      // Finn en x der kurven er synlig, og plasser etiketten der
      const spot = (F, fn, from, to, dy) => { const st = (to - from) / 40; for (let x = from; (st > 0 ? x <= to : x >= to); x += st) { const y = fn(x) + dy; if (y > F.y0 + 0.4 && y < F.y1 - 0.2) return [x, y]; } return [from, Math.min(F.y1 - 0.3, Math.max(F.y0 + 0.4, fn(from) + dy))]; };
      const tag = (F, fn, from, to, dy, t, anc) => { const [x, y] = spot(F, fn, from, to, dy); return lbl(F, x, y, t, anc); };
      let g1 = axes(F1, "Y", "i", c1) + seg(F1, 100, -2, 100, 10, "guide", c1) + lbl(F1, 100.3, -1.4, "Yⁿ");
      g1 += curve(F1, a.IS, "c1" + (shown && isMove ? " old" : ""), c1) + curve(F1, a.RR, "c2" + (shown && rrMove ? " old" : ""), c1);
      g1 += tag(F1, a.IS, 91, 99, 0.4, "IS₁") + tag(F1, a.RR, 108.6, 101, -0.9, "RR₁", "end");
      let g2 = `<g transform="translate(0 ${Hp + 16})">` + axes(F2, "Y", "π", c2) + seg(F2, 100, -2, 100, 6, "guide", c2);
      g2 += curve(F2, a.PK, "c3" + (shown && pkMove ? " old" : ""), c2) + tag(F2, a.PK, 91, 99, -0.6, "PK₁");
      if (shown) {
        if (isMove) g1 += curve(F1, b.IS, "c1", c1) + tag(F1, b.IS, 108.5, 101, 0.4, "IS₂", "end");
        if (rrMove) g1 += curve(F1, b.RR, "c2", c1) + tag(F1, b.RR, 108.6, 101, 0.6, "RR₂", "end");
        if (pkMove) g2 += curve(F2, b.PK, "c3", c2) + tag(F2, b.PK, 108.5, 101, 0.4, "PK₂", "end");
      }
      g1 += dot(F1, a.Y, a.i, "pt", "A"); g2 += dot(F2, a.Y, a.pi, "pt", "A");
      if (shown) {
        g1 += seg(F1, b.Y, -2, b.Y, b.i, "guide", c1) + dot(F1, b.Y, b.i, "ptB", "B");
        g2 += seg(F2, b.Y, b.pi, b.Y, 6, "guide", c2) + dot(F2, b.Y, b.pi, "ptB", "B");
      }
      svg.innerHTML = g1 + g2 + "</g>";
      const r = el.querySelector(`#${uid}-r`);
      if (!shown) { r.innerHTML = "Hvilke kurver skifter? Hvilken vei går $Y$, $i$ og $\\pi$? Trykk «Vis» når du har bestemt deg."; if (window.renderMath) renderMath(r); return; }
      const fixed = (s.A + p.h * s.pe) / p.M;
      const sh = [isMove && "IS", rrMove && "RR", pkMove && "PK"].filter(Boolean);
      r.innerHTML = `Skifter: <b>${sh.length ? sh.join(", ") : "ingen"}</b><br>
        $\\Delta Y$ = <b>${f(b.Y - a.Y)}</b> (% av $Y^n$), $\\Delta i$ = <b>${f(b.i - a.i)}</b> pp, $\\Delta\\pi$ = <b>${f(b.pi - a.pi)}</b> pp<br>
        Nevner: $M$ = ${f(p.M, 3)}, $M + hk$ = ${f(p.M + p.h * (p.d1 * p.be + p.d2), 3)}<br>
        ${s.A || s.pe ? `Med fast rente ville IS-skiftet alene gitt $\\Delta Y$ = ${f(fixed)}.` : ""}`;
      if (window.renderMath) renderMath(r);
    }
    observe(el, draw);
  }

  const REG = { line, keynes, isrrpk };
  let n = 0;
  return {
    mount(root) {
      root.querySelectorAll("[data-widget]").forEach(el => { const fn = REG[el.dataset.widget]; if (fn) fn(el, "w" + (n++)); });
    }
  };
})();
