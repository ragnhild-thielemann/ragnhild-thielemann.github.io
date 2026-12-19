/* ===== Figurer (SVG) til modulene. MIKRO.figs[navn]() gir HTML. ===== */
(function(){
let N=0;
const r=v=>Math.round(v*10)/10;
function F(o){
 const W=o.w||460,H=o.h||330,m={l:o.box?30:48,r:o.box?30:26,t:o.box?26:20,b:o.box?30:42};const id='fg'+(++N);
 const [x0,x1]=o.x,[y0,y1]=o.y,pw=W-m.l-m.r,ph=H-m.t-m.b;
 const X=v=>m.l+(v-x0)/(x1-x0)*pw,Y=v=>H-m.b-(v-y0)/(y1-y0)*ph;
 const B=[],P=[],T=[];
 const d=pts=>'M'+pts.map(p=>r(X(p[0]))+','+r(Y(p[1]))).join('L');
 const g={X,Y,
  path(pts,c='c1'){P.push(`<path class="${c}" d="${d(pts)}"/>`);return g},
  line(a,b,c,e,cl='c1'){return g.path([[a,b],[c,e]],cl)},
  fn(f,a,b,cl='c1',n=200){const pts=[],lo=y0-(y1-y0),hi=y1+(y1-y0);for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=f(x);if(isFinite(y))pts.push([x,Math.max(lo,Math.min(hi,y))])}return g.path(pts,cl)},
  area(pts,cl='a1'){B.push(`<path class="${cl}" d="${d(pts)}Z"/>`);return g},
  dot(x,y,lab,pos='ne',cl=''){const dx=pos.includes('w')?-8:8,dy=pos.includes('s')?16:-8,an=pos.includes('w')?'end':'start';T.push(`<circle class="dt ${cl}" cx="${r(X(x))}" cy="${r(Y(y))}" r="4.2"/>`+(lab?`<text class="${cl}" x="${r(X(x)+dx)}" y="${r(Y(y)+dy)}" text-anchor="${an}">${lab}</text>`:''));return g},
  text(x,y,s,cl='',an='start'){T.push(`<text class="${cl}" x="${r(X(x))}" y="${r(Y(y))}" text-anchor="${an}">${s}</text>`);return g},
  guide(x,y,lx,ly){P.push(`<path class="gd" d="M${r(X(x))},${r(Y(y))}L${r(X(x))},${r(Y(y0))}M${r(X(x))},${r(Y(y))}L${r(X(x0))},${r(Y(y))}"/>`);if(lx!=null)T.push(`<text class="tk" x="${r(X(x))}" y="${r(Y(y0)+16)}" text-anchor="middle">${lx}</text>`);if(ly!=null)T.push(`<text class="tk" x="${r(X(x0)-6)}" y="${r(Y(y)+4)}" text-anchor="end">${ly}</text>`);return g},
  tx(x,s){T.push(`<text class="tk" x="${r(X(x))}" y="${r(Y(y0)+16)}" text-anchor="middle">${s}</text>`);return g},
  ty(y,s){T.push(`<text class="tk" x="${r(X(x0)-6)}" y="${r(Y(y)+4)}" text-anchor="end">${s}</text>`);return g},
  arrow(a,b,c,e,cl='ar'){T.push(`<path class="${cl}" marker-end="url(#${id}m)" d="M${r(X(a))},${r(Y(b))}L${r(X(c))},${r(Y(e))}"/>`);return g},
  brace(xa,xb,y,s,cl='br'){const ya=Y(y);T.push(`<path class="${cl}" marker-end="url(#${id}m)" marker-start="url(#${id}s)" d="M${r(X(xa))},${r(ya)}L${r(X(xb))},${r(ya)}"/><text class="tk ${cl}" x="${r((X(xa)+X(xb))/2)}" y="${r(ya-6)}" text-anchor="middle">${s}</text>`);return g},
  svg(){
   const ax=o.box?`<rect class="ax" x="${m.l}" y="${m.t}" width="${pw}" height="${ph}"/>`:
    `<path class="ax" marker-end="url(#${id}m)" d="M${m.l},${H-m.b}L${W-m.r+12},${H-m.b}"/><path class="ax" marker-end="url(#${id}m)" d="M${m.l},${H-m.b}L${m.l},${m.t-12}"/><text class="al" x="${W-m.r+8}" y="${H-m.b+30}" text-anchor="end">${o.xl||''}</text><text class="al" x="${m.l+10}" y="${m.t-4}" text-anchor="start">${o.yl||''}</text><text class="tk" x="${m.l-6}" y="${H-m.b+16}" text-anchor="end">0</text>`;
   return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.alt||''}"><defs><clipPath id="${id}c"><rect x="${m.l}" y="${m.t-4}" width="${pw+4}" height="${ph+4}"/></clipPath><marker id="${id}m" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M0,0L10,5L0,10z" class="mk"/></marker><marker id="${id}s" viewBox="0 0 10 10" refX="1" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto"><path d="M10,0L0,5L10,10z" class="mk"/></marker></defs><g clip-path="url(#${id}c)">${B.join('')}${P.join('')}</g>${ax}${T.join('')}</svg>`}
 };
 return g;
}
const LEG=items=>'<div class="leg">'+items.map(([c,t])=>`<span><i class="${c}"></i>${t}</span>`).join('')+'</div>';
const ic=(u,a)=>x=>Math.pow(u/Math.pow(x,a),1/(1-a)); // x2 på CD-kurve x1^a x2^(1-a)=u
const FIG={};

/* ---------- M1 ---------- */
FIG.budsjett=()=>{const g=F({x:[0,13],y:[0,13],xl:'x₁',yl:'x₂',alt:'Budsjettlinje og skift'});
 g.area([[0,0],[10,0],[0,10]],'a1').line(0,10,10,0,'c1').line(0,10,5,0,'c2 ds').line(0,12,12,0,'c4 ds');
 g.tx(5,'m/p₁′').tx(10,'m/p₁').tx(12,'m′/p₁').ty(10,'m/p₂').ty(12,'m′/p₂');
 g.text(5.6,4.9,'helning −p₁/p₂','c1').text(1.4,5.2,'p₁ øker','c2').text(7.4,5.6,'m øker','c4').text(2.2,2.2,'budsjettmengden','mu');
 return g.svg()+LEG([['c1','opprinnelig'],['c2','p₁ dobles: vrir rundt m/p₂'],['c4','inntekten øker: parallellforskyvning']])};
FIG.indiffkart=()=>{const g=F({x:[0,12],y:[0,12],xl:'x₁',yl:'x₂',alt:'Indifferenskart'});
 [8,18,32].forEach((u,i)=>g.fn(x=>u/x,u/12,12,i===1?'c1':'c3'));
 const s=18/16;g.fn(x=>4.5-s*(x-4),1,8,'c2 ds').dot(4,4.5,'A','ne').dot(2,9,'','ne').dot(8,2.25,'','ne');
 g.text(1.9,9.7,'MSB = 4,5','mu').text(8.2,2.9,'MSB ≈ 0,28','mu').text(4.6,6.4,'tangent: helning −MSB','c2');
 g.arrow(3,3,5.6,5.6).text(5.8,5.9,'høyere nytte','mu').text(10.2,2.2,'u = 18','c1');
 return g.svg()+LEG([['c1','indifferenskurve u = x₁x₂ = 18'],['c3','andre nyttenivåer'],['c2','tangent i A']])};
const mini=(title,draw,o={})=>{const g=F(Object.assign({w:260,h:220,x:[0,10],y:[0,10],xl:'x₁',yl:'x₂'},o));draw(g);return `<div><b>${title}</b>${g.svg()}</div>`};
FIG['pref-sub']=()=>'<div class="figrow">'+mini('Perfekte substitutter',g=>{[4,6,8].forEach((k,i)=>g.fn(x=>k-(2/3)*x,0,10,i===1?'c1':'c3'));g.text(4.2,4.6,'helning −2/3','c1')})+mini('Perfekte komplementer',g=>{[2,4,6].forEach((k,i)=>g.path([[k,10],[k,k],[10,k]],i===1?'c1':'c3'));g.line(0,0,10,10,'c2 ds');g.text(6.9,8.6,'x₁ = x₂','c2')})+'</div>';
FIG['pref-noyt']=()=>'<div class="figrow">'+mini('Nøytralt gode 2',g=>{[2,4,6].forEach((k,i)=>g.line(k,0,k,10,i===1?'c1':'c3'));g.arrow(3,5,5,5).text(5.3,5.3,'bedre','mu')})+mini('Gode 2 er et onde',g=>{[0,2,4].forEach((k,i)=>g.fn(x=>x-k,k,10,i===1?'c1':'c3'));g.arrow(5,5,6.5,3.5).text(6.6,3.2,'bedre','mu')})+'</div>';
FIG['pref-konk']=()=>'<div class="figrow">'+mini('Konkave preferanser',g=>{[3,5,7].forEach((R,i)=>g.fn(x=>Math.sqrt(Math.max(0,R*R-x*x)),0,R,i===1?'c1':'c3',120));g.dot(5,0,'hjørne','ne').dot(3.54,3.54,'blanding','ne')})+mini('Cobb–Douglas',g=>{[4,9,16].forEach((k,i)=>g.fn(x=>k/x,k/10,10,i===1?'c1':'c3'))})+'</div>';
FIG['pref-ql']=()=>'<div class="figrow">'+mini('Kvasilineær: u = 3 ln x₁ + x₂',g=>{[4,6,8].forEach((k,i)=>g.fn(x=>k-3*Math.log(x),0.3,10,i===1?'c1':'c3'));[4,6,8].forEach(k=>g.fn(x=>k-3*Math.log(3)-(x-3),1.8,4.2,'c2'));g.line(3,0,3,10,'gd');g.text(3.3,9.2,'like helninger','c2')},{x:[0,10],y:[-2,10]})+'</div>';
FIG.matkupong=()=>{const g=F({x:[0,135],y:[0,1350],xl:'mat x₁',yl:'annet x₂',alt:'Matkuponger'});
 g.area([[0,0],[0,1000],[20,1000],[120,0]],'a1').line(0,1000,100,0,'c3 ds').path([[0,1000],[20,1000],[120,0]],'c1').line(0,1200,120,0,'c2 ds');
 g.tx(20,'20').tx(100,'100').tx(120,'120').ty(1000,'1000').ty(1200,'1200').text(22,1060,'kupongene dekker 20 enheter mat','c1').text(3,1240,'kontanter i stedet','c2');
 return g.svg()+LEG([['c3','uten støtte'],['c1','matkuponger på 200 kr'],['c2','200 kr i kontanter']])};

FIG.lokalbutikk=()=>{const o={x:[0,7],y:[0,16],xl:'avstand d',yl:'konsum c'};const pts=g=>{g.dot(1,6,'N','se').dot(5,9,'S','se');g.arrow(4.2,4,3,6.5).text(2.4,7.2,'bedre','mu','end')};
 return '<div class="figrow">'+mini('Bratte kurver: velger nærbutikken',g=>{g.fn(d=>4+2*d,0,7,'c1').fn(d=>-1+2*d,0.5,7,'c3');pts(g)},o)+mini('Slake kurver: velger storbutikken',g=>{g.fn(d=>5.6+0.4*d,0,7,'c3').fn(d=>7+0.4*d,0,7,'c1');pts(g)},o)+'</div>'+LEG([['c1','kurven hun når (best)'],['c3','kurven gjennom det andre alternativet']])};
/* ---------- M2 ---------- */
FIG.optimum=()=>{const g=F({x:[0,12],y:[0,22],xl:'x₁',yl:'x₂',alt:'Optimum'});
 g.line(0,20,10,0,'c1').fn(x=>50/x,2.3,12,'c2').fn(x=>32/x,1.5,12,'c3').fn(x=>72/x,3.3,12,'c3');
 g.dot(5,10,'optimum: MSB = p₁/p₂','ne').dot(2,16,'A','ne').guide(5,10,'5','10');
 g.text(2.6,17.8,'MSB > p₁/p₂ i A','mu').text(9.4,4.5,'u = 50','c2').text(7.8,0.9,'budsjett','c1');
 return g.svg()+LEG([['c1','budsjettlinje (p₁ = 2, p₂ = 1, m = 20)'],['c2','høyeste nåbare kurve'],['c3','andre kurver']])};
FIG.hjorne=()=>{const g=F({x:[0,6],y:[0,14],xl:'x₁',yl:'x₂',alt:'Hjørneløsning'});
 const u=20*Math.log(3);g.line(0,12,3,0,'c1').fn(x=>u-20*Math.log(x),2,6,'c2').fn(x=>u+3-20*Math.log(x),2,6,'c3');
 g.dot(3,0,'hjørne: x₂ = 0','ne').fn(x=>-(20/3)*(x-3),2.2,3,'c4 ds').text(3.2,3.4,'MSB = 20/3 > p₁/p₂ = 4','c4');
 return g.svg()+LEG([['c1','budsjett: 4x₁ + x₂ = 12'],['c2','kurve gjennom hjørnet'],['c4','kurvens helning i hjørnet']])};

/* ---------- M3 ---------- */
FIG.slutsky=()=>{const g=F({x:[0,110],y:[0,300],xl:'x₁',yl:'x₂',w:500,h:360,alt:'Slutsky-dekomponering'});
 const uA=Math.pow(40,0.4)*Math.pow(120,0.6),uB=Math.pow(28,0.4)*Math.pow(168,0.6),uC=Math.pow(20,0.4)*Math.pow(120,0.6);
 g.line(0,200,100,0,'c1').line(0,200,50,0,'c2').line(0,280,70,0,'c4 ds');
 g.fn(ic(uA,0.4),12,110,'c1 th').fn(ic(uC,0.4),6,110,'c2 th');
 g.dot(40,120,'A','ne').dot(28,168,'B','ne').dot(20,120,'C','sw');
 g.guide(40,120,'40').guide(28,168,'28').guide(20,120,'20');
 g.brace(40,28,14,'SE','c4').brace(28,20,44,'IE','c2');
 return g.svg()+LEG([['c1','gammel linje (p₁ = 2)'],['c2','ny linje (p₁ = 4)'],['c4','kompensert linje gjennom A']])};

/* ---------- M4 ---------- */
FIG.beholdning=()=>{const g=F({x:[0,60],y:[0,90],xl:'x₁',yl:'x₂',alt:'Beholdningsbudsjett'});
 g.line(0,50,50,0,'c1').line(0,80,40,0,'c2').dot(30,20,'ω','ne').guide(30,20,'ω₁','ω₂');
 g.area([[0,50],[0,80],[30,20]],'a3').text(2,58,'nettoselger av gode 1','c4').text(36,10,'nettokjøper','c2');
 return g.svg()+LEG([['c1','p₁/p₂ = 1'],['c2','p₁/p₂ = 2: vrir rundt ω'],['a3','nye muligheter for en selger']])};
FIG.arbeid=()=>{const g=F({x:[0,19],y:[0,220],xl:'fritid R',yl:'konsum c',alt:'Arbeidstilbud'});
 g.area([[0,0],[0,200],[16,40],[16,0]],'a1').path([[0,200],[16,40],[16,0]],'c1').fn(x=>1000/x,4.6,19,'c2');
 g.dot(10,100,'optimum','ne').dot(16,40,'(T, M)','ne').guide(10,100,'R* = 10','100').tx(16,'T = 16');
 g.brace(16,10,12,'arbeid L = 6','c4').text(1,190,'helning −w','c1');
 return g.svg()+LEG([['c1','budsjett: c = M + w(T − R)'],['c2','indifferenskurve']])};

/* ---------- M5 ---------- */
FIG.intertemp=()=>{const g=F({x:[0,320],y:[0,360],xl:'c₁',yl:'c₂',alt:'Intertemporalt budsjett'});
 g.line(0,330,300,0,'c1').line(0,340,283.3,0,'c2').dot(100,220,'(m₁, m₂)','ne').dot(150,165,'gammelt','ne').dot(141.7,170,'nytt','sw');
 g.fn(x=>24750/x,80,320,'c1 th').fn(x=>24083/x,76,320,'c2 th').tx(300,'W').tx(100,'m₁');
 g.text(210,40,'lån: c₁ > m₁','mu');
 return g.svg()+LEG([['c1','r = 10 %'],['c2','r = 20 %: vrir rundt beholdningen']])};

/* ---------- M6 ---------- */
FIG.isoprofitt=()=>{const g=F({x:[0,3],y:[0,22],xl:'L',yl:'y',alt:'Isoprofittlinjer'});
 g.fn(x=>10*Math.sqrt(x),0,3,'c1').fn(x=>5+5*x,0,3,'c2').fn(x=>2.5+5*x,0,3,'c3').fn(x=>7.5+5*x,0,3,'c3');
 g.dot(1,10,'p·MP = w','ne').guide(1,10,'1','10').text(2.25,14.4,'y = 10√L','c1').text(0.1,8.3,'helning w/p','c2');
 return g.svg()+LEG([['c1','produktfunksjon'],['c2','høyeste nåbare isoprofittlinje'],['c3','andre profittnivåer']])};

/* ---------- M7 ---------- */
FIG.isokost=()=>{const g=F({x:[0,14],y:[0,50],xl:'L',yl:'K',alt:'Kostnadsminimering'});
 g.fn(x=>100/x,2.1,14,'c2').line(0,40,10,0,'c1').line(0,30,7.5,0,'c3').line(0,50,12.5,0,'c3');
 g.dot(5,20,'MTSB = w/r','ne').guide(5,20,'5','20').text(10.5,9.5,'y = 10','c2').text(7.6,3,'4L + K = 40','c1');
 return g.svg()+LEG([['c2','isokvant √(LK) = 10'],['c1','laveste isokostlinje'],['c3','andre kostnadsnivåer']])};
FIG.kostkurver=()=>{const g=F({x:[0,10],y:[0,30],xl:'y',yl:'kr',alt:'Kostnadskurver'});
 g.fn(y=>2*y+4,0,10,'c1').fn(y=>y+4+16/y,0.6,10,'c2').fn(y=>y+4,0,10,'c4').fn(y=>16/y,0.6,10,'c3');
 g.dot(4,12,'min AC','se').guide(4,12,'4','12').text(9.1,23.5,'MC','c1').text(9.2,16.6,'AC','c2').text(9.2,12.2,'AVC','c4').text(8.6,3.1,'AFC','c3');
 return g.svg()+LEG([['c1','MC = 2y + 4'],['c2','AC'],['c4','AVC'],['c3','AFC']])};

/* ---------- M8 ---------- */
FIG.tilbud=()=>{const g=F({x:[0,16],y:[0,20],xl:'y',yl:'p',alt:'Tilbudskurve'});
 g.fn(y=>y+2,0,16,'c3').fn(y=>0.5*y+2+32/y,1.8,16,'c2').fn(y=>0.5*y+2,0,16,'c4');
 g.path([[8,10],[16,18]],'c1 th').path([[0,0],[0,10]],'c1 th').dot(8,10,'min AC','se').guide(8,10,'8','10');
 g.text(13.3,17.6,'MC','mu').text(14,11.2,'AC','c2').text(14,7.2,'AVC','c4');
 return g.svg()+LEG([['c1','tilbud når faste kostnader kan unngås (p ≥ 10)'],['c3','MC: tilbud ned til min AVC hvis de er uunngåelige']])};
FIG.meritorder=()=>{const g=F({x:[0,950],y:[0,130],xl:'MWh',yl:'pris',w:500,alt:'Merit order'});
 g.area([[0,5],[300,5],[300,90],[0,90]],'a3').area([[300,30],[500,30],[500,90],[300,90]],'a2');
 g.path([[0,5],[300,5],[300,30],[500,30],[500,90],[900,90],[900,130]],'c1 th').fn(q=>(700-q)/2,440,700,'c2');
 g.dot(520,90,'likevekt','ne').guide(520,90,'520','90').ty(30,'30').ty(5,'5');
 g.text(40,50,'rente vann','c4').text(320,60,'rente kjerne','mu').text(560,18,'etterspørsel','c2').text(780,96,'gass','c1');
 return g.svg()+LEG([['c1','tilbudstrapp (vann, kjerne, gass)'],['c2','etterspørsel'],['a3','inframarginal rente']])};
FIG.skattekile=()=>{const g=F({x:[0,125],y:[0,64],xl:'q',yl:'p',alt:'Skattekile'});
 g.area([[0,17],[68,17],[68,26],[0,26]],'a1').area([[68,26],[68,17],[80,20]],'a4');
 g.fn(q=>60-q/2,0,120,'c2').fn(q=>q/4,0,125,'c1');
 g.dot(80,20,'','ne').guide(68,26,'68','26').guide(68,17,null,'17').tx(80,'80').ty(20,'20');
 g.text(20,21,'skatteproveny','mu').text(84,24.5,'dødvektstap','bd').text(104,8,'D','c2').text(112,30,'S','c1');
 return g.svg()+LEG([['c2','etterspørsel'],['c1','tilbud'],['a4','dødvektstap'],['a1','proveny']])};

/* ---------- M9 ---------- */
FIG.edgeworth=()=>{const g=F({x:[0,10],y:[0,10],box:true,w:400,h:400,alt:'Edgeworth-boks'});
 const lens=[];for(let i=0;i<=40;i++){const x=2+6*i/40;lens.push([x,16/x])}for(let i=40;i>=0;i--){const x=2+6*i/40;lens.push([x,10-16/(10-x)])}g.area(lens,'a3');
 g.line(0,0,10,10,'c3 ds').line(0,10,10,0,'c2').fn(x=>25/x,2.5,10,'c1').fn(x=>16/x,1.6,10,'c1 th0').fn(x=>10-25/(10-x),0,7.5,'c4').fn(x=>10-16/(10-x),0,8.4,'c4 th0');
 g.dot(8,2,'ω','se').dot(5,5,'likevekt','nw');
 return g.svg().replace('</svg>',`<text class="al" x="12" y="392">O_A</text><text class="al" x="372" y="20">O_B</text></svg>`)+LEG([['c1','A sine kurver'],['c4','B sine kurver'],['c3','kontraktkurve'],['c2','budsjettlinje gjennom ω'],['a3','Pareto-forbedringer fra ω']])};

/* ---------- M10 ---------- */
FIG.pmk=()=>{const g=F({x:[0,11],y:[0,130],xl:'kokos K',yl:'fisk F',alt:'Produksjonsmulighetskurve'});
 const u=Math.pow(75,0.6)*Math.pow(5,0.4);
 g.area([[0,0],...Array.from({length:41},(_,i)=>[i/4,100-(i/4)**2])],'a1').fn(k=>100-k*k,0,10,'c1').fn(k=>125-10*k,0.5,11,'c2 ds').fn(k=>Math.pow(u/Math.pow(k,0.4),1/0.6),2.4,11,'c4');
 g.dot(5,75,'MSB = MTB = p_K/p_F','ne').guide(5,75,'5','75');
 return g.svg()+LEG([['c1','PMK: F = 100 − K²'],['c2','isoverdilinje F + 10K = 125'],['c4','indifferenskurve']])};

/* ---------- M11 ---------- */
FIG.ks=()=>{const g=F({x:[0,10],y:[0,8],xl:'x',yl:'p',alt:'Konsumentoverskudd'});
 const pts=[[0.25,8]];for(let i=0;i<=40;i++){const x=0.25+3.75*i/40;pts.push([x,4/Math.sqrt(x)])}pts.push([4,2],[0,2],[0,8]);g.area(pts,'a3');
 g.fn(x=>4/Math.sqrt(x),0.2,10,'c1').line(0,2,10,2,'c2').dot(4,2,'','ne').guide(4,2,'4','2').text(0.6,3.6,'KO','c4').text(8,1.4,'pris','c2').text(6.5,2.1,'u′(x) = p','c1');
 return g.svg()+LEG([['c1','invers etterspørsel = marginal betalingsvilje'],['a3','konsumentoverskudd']])};

/* ---------- M12 ---------- */
FIG.pigou=()=>{const g=F({x:[0,75],y:[0,130],xl:'q',yl:'kr',alt:'Pigou-skatt'});
 g.area([[26.67,73.33],[40,100],[40,60]],'a4').fn(q=>100-q,0,75,'c2').fn(q=>20+q,0,75,'c1').fn(q=>20+2*q,0,55,'c4');
 g.dot(40,60,'marked','se').dot(26.67,73.33,'optimum','nw').guide(40,60,'40','60').guide(26.67,73.33,'26,7',null);
 g.text(57,40,'D','c2').text(62,88,'privat MC','c1').text(41,118,'samfunnets MC','c4').text(42,82,'DWL','bd');
 return g.svg()+LEG([['c4','MC + ekstern kostnad'],['a4','dødvektstap uten skatt']])};
FIG.monopol=()=>{const g=F({x:[0,110],y:[0,110],xl:'q',yl:'p',alt:'Monopol'});
 g.area([[40,60],[40,20],[80,20]],'a4').fn(q=>100-q,0,100,'c2').fn(q=>100-2*q,0,50,'c3').line(0,20,110,20,'c1');
 g.dot(40,60,'monopol','ne').dot(80,20,'konkurranse','ne').guide(40,60,'40','60').ty(20,'MC');
 g.text(46,40,'MR','mu').text(88,15,'D','c2').text(48,28,'DWL','bd');
 return g.svg()+LEG([['c2','etterspørsel'],['c3','grenseinntekt'],['c1','marginalkostnad']])};
FIG.fellesgode=()=>{const g=F({x:[0,55],y:[0,105],xl:'G',yl:'kr',alt:'Kollektivt gode'});
 g.fn(G=>50-G,0,50,'c3').fn(G=>30-G,0,30,'c3').fn(G=>20-G,0,20,'c3');
 g.path([[0,100],[20,40],[30,20],[50,0]],'c1 th').line(0,40,55,40,'c2').dot(20,40,'Samuelson','ne').guide(20,40,'G* = 20',null).dot(10,40,'A alene','nw');
 g.text(38,16,'ΣMSB','c1').text(48,44,'MC','c2').text(45,3,'A','mu').text(25,3,'B','mu').text(15,3,'C','mu');
 return g.svg()+LEG([['c1','vertikal sum av betalingsviljene'],['c3','hver persons betalingsvilje']])};

MIKRO.figs=FIG;MIKRO.F=F;MIKRO.ic=ic;MIKRO.LEG=LEG;MIKRO.mini=mini;
MIKRO.drawFigs=el=>{el.querySelectorAll('.figslot[data-fig]:not([data-done])').forEach(s=>{const f=FIG[s.dataset.fig];s.dataset.done=1;if(!f)return;try{s.innerHTML=`<figure class="fig">${f()}${s.dataset.cap?`<figcaption>${s.dataset.cap}</figcaption>`:''}</figure>`}catch(e){s.textContent=''}})};
})();
