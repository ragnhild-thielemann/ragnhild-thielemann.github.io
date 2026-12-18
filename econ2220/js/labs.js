/* ===== INTERAKTIVE MODELLER (Plotly). Hver modell: kontroller -> draw(v, plot, info). ===== */
const COL={teal:'#0b6e75',acc:'#c2410c',blue:'#2f5fb3',grey:'#8a929b',green:'#3b7d3a',plum:'#7a3e8f'};
const lin=(a,b,n=200)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim()||'#222';
function L(x,y,name,color,o={}){return Object.assign({x,y,name,mode:'lines',line:{color,width:o.w||2.5,dash:o.dash||'solid'},hoverinfo:'skip',showlegend:!!name},o.extra||{})}
function Pt(x,y,name,color,txt){return{x:[x],y:[y],name,mode:'markers+text',text:[txt||''],textposition:'top right',marker:{color,size:11},textfont:{color},hovertemplate:'('+'%{x:.2f}, %{y:.2f})<extra>'+(name||'')+'</extra>',showlegend:false}}
function Area(x,y,name,color){return{x,y,name,fill:'toself',mode:'lines',line:{width:0},fillcolor:color,hoverinfo:'name',showlegend:!!name}}
function plot(el,tr,lay){const ink=css('--ink'),grid=css('--rule');
 const base={paper_bgcolor:'rgba(0,0,0,0)',plot_bgcolor:'rgba(0,0,0,0)',font:{family:'Inter, system-ui, sans-serif',size:13,color:ink},margin:{l:56,r:16,t:12,b:48},
  legend:{orientation:'h',y:1.12,x:0},hovermode:'closest',dragmode:false};
 const ax=a=>Object.assign({zeroline:false,gridcolor:grid,linecolor:ink,showline:true,ticks:'outside'},a||{});
 lay=Object.assign(base,lay);lay.xaxis=ax(lay.xaxis);lay.yaxis=ax(lay.yaxis);if(lay.xaxis2)lay.xaxis2=ax(lay.xaxis2);if(lay.yaxis2)lay.yaxis2=ax(lay.yaxis2);
 Plotly.react(el,tr,lay,{displayModeBar:false,responsive:true});}
const ff=(x,d=2)=>isFinite(x)?String(+x.toFixed(d)):'–';

const LABS=[
/* 1 Konsument */
{id:'konsument',mod:'konsument',title:'Optimal konsumenttilpasning',intro:'Endre priser, inntekt og preferanser. Optimum er der den høyeste indifferenskurven berører budsjettlinjen.',
sel:[{id:'type',l:'Preferanser',o:[['cd','Cobb–Douglas'],['sub','Perfekte substitutter'],['kom','Perfekte komplementer'],['ql','Kvasilineær']]}],
ctrls:[{id:'p1',l:'p₁',min:0.5,max:10,step:0.5,v:2},{id:'p2',l:'p₂',min:0.5,max:10,step:0.5,v:3},{id:'m',l:'Inntekt m',min:10,max:200,step:5,v:60},{id:'a',l:'a (vekt på gode 1)',min:0.1,max:0.9,step:0.05,v:0.5}],
draw(v,el,info){const{p1,p2,m,a,type}=v;let x1,x2,U,ic,note;const X=m/p1*1.15,Y=m/p2*1.15,xs=lin(0.01,X*1.3,300);
 if(type==='cd'){x1=a*m/p1;x2=(1-a)*m/p2;U=x1**a*x2**(1-a);ic=u=>xs.map(x=>(u/x**a)**(1/(1-a)));note=R`\(x_1^*=\frac{a m}{p_1}=${ff(x1)},\;x_2^*=\frac{(1-a)m}{p_2}=${ff(x2)}\).<br>\(MSB=\frac{a}{1-a}\frac{x_2}{x_1}=${ff(a/(1-a)*x2/x1)}=\frac{p_1}{p_2}=${ff(p1/p2)}\).`;}
 else if(type==='sub'){const one=a/p1>(1-a)/p2;x1=one?m/p1:0;x2=one?0:m/p2;U=a*x1+(1-a)*x2;ic=u=>xs.map(x=>(u-a*x)/(1-a));note=R`\(u=${ff(a)}x_1+${ff(1-a)}x_2\). Nytte per krone: \(${ff(a/p1,3)}\) mot \(${ff((1-a)/p2,3)}\). Hjørneløsning: \(x_1^*=${ff(x1)},x_2^*=${ff(x2)}\).`;}
 else if(type==='kom'){const k=a/(1-a);x2=m/(k*p1+p2);x1=k*x2;U=Math.min(x1,k*x2);ic=u=>null;note=R`\(u=\min\{x_1,${ff(k)}x_2\}\). Optimum i knekkpunktet: \(x_1=${ff(k)}x_2\Rightarrow x_2^*=\frac{m}{${ff(k)}p_1+p_2}=${ff(x2)},\;x_1^*=${ff(x1)}\).`;}
 else{const vv=20*a;if(m>=vv*p2){x1=vv*p2/p1;x2=(m-vv*p2)/p2;note=R`\(u=${ff(vv)}\ln x_1+x_2\). Indre løsning: \(x_1^*=\frac{${ff(vv)}p_2}{p_1}=${ff(x1)}\) (uavhengig av \(m\)), \(x_2^*=${ff(x2)}\).`}else{x1=m/p1;x2=0;note=R`\(m\lt ${ff(vv)}p_2\): hjørneløsning \(x_1^*=m/p_1=${ff(x1)},x_2^*=0\). Øk inntekten og se når den blir indre.`}U=vv*Math.log(x1)+x2;ic=u=>xs.map(x=>u-vv*Math.log(x));}
 const tr=[L([0,m/p1],[m/p2,0],'Budsjettlinje',COL.teal)];
 if(type==='kom'){const k=a/(1-a);[0.6,1,1.4].forEach((s,i)=>{const u=U*s;tr.push(L([u,u,X*1.3],[Y*1.3,u/k,u/k],i===1?'Indifferenskurve':'',i===1?COL.acc:COL.grey,{w:i===1?2.5:1.2,dash:i===1?'solid':'dot'}))})}
 else [0.7,1,1.3].forEach((s,i)=>{const u=type==='ql'?U+(s-1)*8:U*s;tr.push(L(xs,ic(u),i===1?'Indifferenskurve':'',i===1?COL.acc:COL.grey,{w:i===1?2.5:1.2,dash:i===1?'solid':'dot'}))});
 tr.push(Pt(x1,x2,'Optimum',COL.acc,'optimum'));
 plot(el,tr,{xaxis:{title:'x₁',range:[0,X]},yaxis:{title:'x₂',range:[0,Y]}});
 info.innerHTML=R`<p>Budsjett: \(${p1}x_1+${p2}x_2=${m}\), helning \(-p_1/p_2=${ff(-p1/p2)}\).</p><p>${note}</p>`;}},

/* 2 Slutsky */
{id:'slutsky',mod:'slutsky',title:'Slutsky-dekomponering',intro:'Prisen på gode 1 endres. A er utgangspunktet, B er tilpasningen med kompensert inntekt (gammel kurv akkurat tilgjengelig), C er ny tilpasning.',
ctrls:[{id:'a',l:'a',min:0.2,max:0.8,step:0.05,v:0.5},{id:'m',l:'m',min:40,max:200,step:5,v:120},{id:'p1',l:'p₁ før',min:0.5,max:8,step:0.25,v:2},{id:'p1n',l:'p₁ etter',min:0.5,max:8,step:0.25,v:3},{id:'p2',l:'p₂',min:0.5,max:8,step:0.25,v:2}],
draw(v,el,info){const{a,m,p1,p1n,p2}=v;const xA=a*m/p1,yA=(1-a)*m/p2,mc=m+xA*(p1n-p1),xB=a*mc/p1n,yB=(1-a)*mc/p2,xC=a*m/p1n,yC=(1-a)*m/p2;
 const X=Math.max(m/p1,mc/p1n)*1.1,Y=Math.max(m/p2,mc/p2)*1.1,xs=lin(0.05,X,300),ic=(u)=>xs.map(x=>(u/x**a)**(1/(1-a)));
 const uA=xA**a*yA**(1-a),uC=xC**a*yC**(1-a);
 plot(el,[L([0,m/p1],[m/p2,0],'Opprinnelig budsjett',COL.teal),L([0,m/p1n],[m/p2,0],'Nytt budsjett',COL.blue),L([0,mc/p1n],[mc/p2,0],'Kompensert budsjett',COL.grey,{dash:'dash'}),
 L(xs,ic(uA),'IK gjennom A',COL.acc,{w:1.5}),L(xs,ic(uC),'IK gjennom C',COL.plum,{w:1.5}),Pt(xA,yA,'A',COL.acc,'A'),Pt(xB,yB,'B',COL.grey,'B'),Pt(xC,yC,'C',COL.blue,'C')],
 {xaxis:{title:'x₁',range:[0,X]},yaxis:{title:'x₂',range:[0,Y]}});
 info.innerHTML=R`<p>\(m'=m+x_1^A\Delta p_1=${m}+${ff(xA)}\cdot${ff(p1n-p1)}=${ff(mc)}\)</p><p>Substitusjonseffekt \(x_1^B-x_1^A=${ff(xB-xA)}\)<br>Inntektseffekt \(x_1^C-x_1^B=${ff(xC-xB)}\)<br>Totaleffekt \(${ff(xC-xA)}\)</p><p class="small">Merk at \(x_2\) er uendret fra A til C: med Cobb–Douglas utligner substitusjons- og inntektseffekten seg for det andre godet.</p>`;}},

/* 3 Intertemporal */
{id:'intertemp',mod:'intertemp',title:'Konsum over to perioder',intro:'Beholdningspunktet (m₁, m₂) ligger alltid på budsjettlinjen. Endre renten og se linjen dreie rundt det.',
ctrls:[{id:'m1',l:'m₁',min:0,max:200,step:5,v:120},{id:'m2',l:'m₂',min:0,max:200,step:5,v:60},{id:'r',l:'Rente r',min:0,max:0.5,step:0.01,v:0.1},{id:'b',l:'β (tålmodighet)',min:0.3,max:1.5,step:0.05,v:0.9}],
draw(v,el,info){const{m1,m2,r,b}=v;const W=m1+m2/(1+r),c1=W/(1+b),c2=b*(1+r)*c1,u=Math.log(c1)+b*Math.log(c2),X=W*1.1,Y=W*(1+r)*1.1,xs=lin(0.5,X,300);
 const dr=-m2/((1+b)*(1+r)**2);
 plot(el,[L([0,W],[W*(1+r),0],'Budsjett',COL.teal),L(xs,xs.map(x=>Math.exp((u-Math.log(x))/b)),'Indifferenskurve',COL.acc),Pt(m1,m2,'Beholdning',COL.grey,'(m₁,m₂)'),Pt(c1,c2,'Optimum',COL.acc,'optimum')],
 {xaxis:{title:'c₁ (i dag)',range:[0,X]},yaxis:{title:'c₂ (i morgen)',range:[0,Y]}});
 info.innerHTML=R`<p>\(W=m_1+\frac{m_2}{1+r}=${ff(W)}\), \(c_1^*=\frac{W}{1+\beta}=${ff(c1)}\), \(c_2^*=\beta(1+r)c_1^*=${ff(c2)}\).</p><p><b>${c1<m1?'Sparer':c1>m1?'Låntaker':'Verken sparer eller låntaker'}</b>: \(s=m_1-c_1^*=${ff(m1-c1)}\).</p><p>\(\partial c_1^*/\partial r=-\frac{m_2}{(1+\beta)(1+r)^2}=${ff(dr,3)}\). Sett \(m_2=0\) og se at renten ikke påvirker \(c_1\).</p>`;}},

/* 4 Arbeidstilbud */
{id:'arbeid',mod:'intertemp',title:'Arbeidstilbud og studiestøtte',intro:'Studiestøtte M er inntekt uten arbeid. Se hvordan arbeidstimene endres med preferansene, og når studenten slutter å jobbe (hjørneløsning).',
sel:[{id:'type',l:'Preferanser',o:[['cd','Cobb–Douglas: a ln c + (1−a) ln ℓ'],['ql','Kvasilineær: c + b ln ℓ']]}],
ctrls:[{id:'w',l:'Lønn w',min:50,max:400,step:10,v:200},{id:'M',l:'Støtte M',min:0,max:20000,step:250,v:3000},{id:'a',l:'a (eller b/10 000)',min:0.1,max:0.9,step:0.05,v:0.5}],
draw(v,el,info){const T=60,{w,M,a,type}=v;let l,c,txt;
 if(type==='cd'){l=Math.min(T,(1-a)*(M+w*T)/w);c=M+w*(T-l);txt=R`\(h^*=aT-(1-a)\frac{M}{w}=${ff(a*T-(1-a)*M/w)}\)`+(l>=T?R` &lt; 0, så hjørne: <b>jobber ikke</b>. Terskel \(\bar M=\frac{a wT}{1-a}=${ff(a*w*T/(1-a),0)}\).`:'')}
 else{const bb=a*10000;l=Math.min(T,bb/w);c=M+w*(T-l);txt=R`\(\ell^*=b/w=${ff(bb/w)}\), \(h^*=${ff(T-l)}\). <b>Uavhengig av M</b>: ingen inntektseffekt.`}
 const h=T-l,u=type==='cd'?a*Math.log(c)+(1-a)*Math.log(l):c+a*10000*Math.log(l),ls=lin(1,T,200),Y=(M+w*T)*1.15;
 const icv=type==='cd'?ls.map(x=>Math.exp((u-(1-a)*Math.log(x))/a)):ls.map(x=>u-a*10000*Math.log(x));
 plot(el,[L([0,T,T],[M+w*T,M,0],'Budsjett',COL.teal),L(ls,icv,'Indifferenskurve',COL.acc),Pt(l,c,'Optimum',COL.acc,'h = '+ff(h,1)+' t')],
 {xaxis:{title:'Fritid ℓ (timer per uke, T = 60)',range:[0,T*1.05]},yaxis:{title:'Konsum c (kr)',range:[0,Y]}});
 info.innerHTML=R`<p>Budsjett: \(c+w\ell=M+wT\) for \(\ell\le T\). Knekk i \(\ell=T\): studiestøtten flytter hele linjen opp.</p><p>${txt}</p><p>Timer: <b>${ff(h,1)}</b> per uke, konsum ${ff(c,0)} kr.</p>`;}},

/* 5 Produsent: kostnadsminimering */
{id:'produsent',mod:'produsent',title:'Isokvant, isokost og skalautbytte',intro:'Cobb–Douglas F = K^a L^b. Venstre: billigste måte å produsere y på. Høyre: kostnadsfunksjonen c(y) og hvordan skalautbyttet bestemmer formen.',
ctrls:[{id:'a',l:'a (kapital)',min:0.1,max:1,step:0.05,v:0.5},{id:'b',l:'b (arbeid)',min:0.1,max:1,step:0.05,v:0.5},{id:'w',l:'Lønn w',min:1,max:10,step:0.5,v:4},{id:'r',l:'Kapitalpris r',min:1,max:10,step:0.5,v:2},{id:'y',l:'Produksjon y',min:1,max:20,step:0.5,v:8}],
draw(v,el,info){const{a,b,w,r,y}=v;const k=a*w/(b*r),Lc=yy=>(yy/k**a)**(1/(a+b)),L0=Lc(y),K0=k*L0,C=w*L0+r*K0,s=a+b;
 const Ls=lin(0.05,Math.max(L0*3,1),300),iso=Ls.map(x=>(y/x**b)**(1/a)),X=Math.max(L0*2.5,C/w*1.05),Ymax=Math.max(K0*2.5,C/r*1.05);
 const ys=lin(0.01,25,120),cs=ys.map(q=>{const l=Lc(q);return w*l+r*k*l});
 plot(el,[L(Ls,iso,'Isokvant',COL.acc),L([0,C/w],[C/r,0],'Isokost',COL.teal),L([0,0.7*C/w],[0.7*C/r,0],'',COL.grey,{w:1,dash:'dot'}),L([0,1.3*C/w],[1.3*C/r,0],'',COL.grey,{w:1,dash:'dot'}),Pt(L0,K0,'Optimum',COL.acc,'min kostnad'),
  Object.assign(L(ys,cs,'c(y)',COL.blue),{xaxis:'x2',yaxis:'y2'}),Object.assign(Pt(y,C,'',COL.blue,''),{xaxis:'x2',yaxis:'y2'})],
 {grid:{rows:1,columns:2,pattern:'independent'},xaxis:{title:'L',range:[0,X],domain:[0,0.47]},yaxis:{title:'K',range:[0,Ymax]},xaxis2:{title:'y',domain:[0.58,1],anchor:'y2'},yaxis2:{title:'c(y)',anchor:'x2'}});
 info.innerHTML=R`<p>Tangering \(\frac{F'_L}{F'_K}=\frac{bK}{aL}=\frac{w}{r}\Rightarrow K=${ff(k,3)}L\).</p><p>\(L^c=${ff(L0)}\), \(K^c=${ff(K0)}\), kostnad \(c=${ff(C)}\).</p><p>\(a+b=${ff(s)}\): <b>${s<0.999?'avtakende skalautbytte, konveks c(y)':s>1.001?'økende skalautbytte, konkav c(y)':'konstant skalautbytte, lineær c(y)'}</b>.</p>`;}},

/* 6 Kostnadskurver og tilbud */
{id:'kostnad',mod:'kostnad',title:'Kostnadskurver, profitt og nedstengning',intro:'Kubisk variabel kostnad gir U-formede kurver. MC = s + (y − k)². Flytt prisen og se når bedriften produserer, går med overskudd eller stenger.',
ctrls:[{id:'k',l:'k (MC-minimum ved y=k)',min:0,max:5,step:0.25,v:3},{id:'s',l:'s (minste MC)',min:1,max:20,step:0.5,v:4},{id:'F',l:'Fast kostnad F',min:0,max:120,step:5,v:40},{id:'p',l:'Pris p',min:1,max:60,step:0.5,v:20}],
draw(v,el,info){const{k,s,F,p}=v,q=k*k+s,ys=lin(0.1,12,300),MC=y=>s+(y-k)**2,AVC=y=>q-k*y+y*y/3,AC=y=>AVC(y)+F/y,minAVC=s+0.25*k*k;
 const y=p>=minAVC?k+Math.sqrt(p-s):0,ac=y>0?AC(y):NaN,pi=y>0?(p-ac)*y:-F;
 const tr=[L(ys,ys.map(MC),'MC',COL.acc),L(ys,ys.map(AC),'AC',COL.teal),L(ys,ys.map(AVC),'AVC',COL.grey,{dash:'dash'}),L([0,12],[p,p],'Pris',COL.blue,{w:1.5})];
 if(y>0){tr.unshift(Area([0,y,y,0,0],[ac,ac,p,p,ac],pi>=0?'Profitt':'Tap',pi>=0?'rgba(47,95,179,.25)':'rgba(194,65,12,.25)'));tr.push(Pt(y,p,'Tilbud',COL.blue,'y* = '+ff(y)))}
 plot(el,tr,{xaxis:{title:'y',range:[0,12]},yaxis:{title:'kr per enhet',range:[0,Math.max(60,p+5)]}});
 info.innerHTML=R`<p>\(c(y)=\frac{y^3}{3}-${ff(k)}y^2+${ff(q)}y+${F}\).</p><p>min AVC \(=s+k^2/4=${ff(minAVC)}\) (nedstengningspris).</p><p>${y>0?R`\(p=MC\Rightarrow y^*=k+\sqrt{p-s}=${ff(y)}\), \(AC=${ff(ac)}\), profitt \(=(p-AC)y=${ff(pi)}\). ${pi<0?'Tap, men mindre enn F: produser på kort sikt.':''}`:R`\(p\lt \min AVC\): <b>steng ned</b>, tap \(=F=${F}\).`}</p>`;}},

/* 7 Marked */
{id:'marked',mod:'marked',title:'Marked, skatt og prisregulering',intro:'Lineær etterspørsel og tilbud. Velg politikk og se overskudd, skatteinntekt og dødvektstap.',
sel:[{id:'pol',l:'Politikk',o:[['ingen','Ingen'],['skatt','Stykkskatt'],['sub','Subsidie'],['maks','Maksimalpris'],['min','Minstepris']]}],
ctrls:[{id:'A',l:'Etterspørsel: makspris A',min:40,max:150,step:5,v:100},{id:'B',l:'Helning etterspørsel B',min:0.5,max:4,step:0.1,v:1},{id:'C',l:'Tilbud: skjæring C',min:0,max:40,step:2,v:10},{id:'D',l:'Helning tilbud D',min:0.2,max:4,step:0.1,v:1},{id:'t',l:'Skatt/subsidie/pris',min:0,max:80,step:1,v:20}],
draw(v,el,info){const{A,B,C,D,t,pol}=v,q0=(A-C)/(B+D),p0=A-B*q0,Q=q0*1.8;let q=q0,pk=p0,pp=p0,txt='';const tr=[];
 if(pol==='skatt'||pol==='sub'){const tt=pol==='skatt'?t:-t;q=(A-C-tt)/(B+D);pk=A-B*q;pp=pk-tt;
  tr.push(Area([q,q0,q,q],[pk,p0,pp,pk],'Dødvektstap','rgba(194,65,12,.35)'));
  if(pol==='skatt')tr.push(Area([0,q,q,0],[pp,pp,pk,pk],'Skatteinntekt','rgba(122,62,143,.25)'));
  txt=R`Konsumentpris \(${ff(pk)}\), produsentpris \(${ff(pp)}\), mengde \(${ff(q)}\). Konsumentenes andel av skatten: \(\frac{D}{B+D}=${ff(D/(B+D))}\). ${pol==='skatt'?'Skatteinntekt':'Subsidiekostnad'} \(${ff(Math.abs(tt*q))}\). DWL \(=\tfrac12|t|\Delta q=${ff(0.5*Math.abs(tt)*Math.abs(q0-q))}\).`;}
 else if(pol==='maks'||pol==='min'){const pr=pol==='maks'?p0-t*0.5:p0+t*0.5;const binds=pol==='maks'?pr<p0:pr>p0;
  if(binds){q=pol==='maks'?(pr-C)/D:(A-pr)/B;q=Math.max(q,0);pk=pr;tr.push(Area([q,q0,q,q],[A-B*q,p0,C+D*q,A-B*q],'Dødvektstap','rgba(194,65,12,.35)'));tr.push(L([0,Q],[pr,pr],pol==='maks'?'Maksimalpris':'Minstepris',COL.plum,{dash:'dash'}));
   txt=R`Pris \(${ff(pr)}\). Etterspurt \(${ff((A-pr)/B)}\), tilbudt \(${ff((pr-C)/D)}\): ${pol==='maks'?'etterspørselsoverskudd':'tilbudsoverskudd'}. Omsatt \(${ff(q)}\). DWL \(${ff(0.5*(q0-q)*((A-B*q)-(C+D*q)))}\).`}else txt='Reguleringen binder ikke.'}
 else txt=R`Likevekt \(q^*=\frac{A-C}{B+D}=${ff(q0)}\), \(p^*=${ff(p0)}\). KO \(=${ff(0.5*(A-p0)*q0)}\), PO \(=${ff(0.5*(p0-C)*q0)}\).`;
 tr.push(L([0,Q],[A,A-B*Q],'Etterspørsel',COL.teal),L([0,Q],[C,C+D*Q],'Tilbud',COL.acc),Pt(q,pk,'Likevekt',css('--ink'),''));
 plot(el,tr,{xaxis:{title:'q',range:[0,Q]},yaxis:{title:'p',range:[0,A*1.05]}});info.innerHTML='<p>'+txt+'</p>';}},

/* 8 Monopol */
{id:'monopol',mod:'monopol',title:'Monopol og dødvektstap',intro:'Monopolisten setter grenseinntekt lik grensekostnad. Sammenlign med konkurranse.',
ctrls:[{id:'A',l:'A',min:40,max:200,step:5,v:100},{id:'B',l:'B',min:0.5,max:5,step:0.1,v:1},{id:'c',l:'Grensekostnad c',min:0,max:80,step:1,v:20}],
draw(v,el,info){const{A,B,c}=v,ym=(A-c)/(2*B),pm=(A+c)/2,yk=(A-c)/B,Q=A/B;
 plot(el,[Area([0,ym,ym,0],[c,c,pm,pm],'Profitt','rgba(47,95,179,.22)'),Area([ym,yk,ym,ym],[pm,c,c,pm],'Dødvektstap','rgba(194,65,12,.35)'),L([0,Q],[A,0],'Etterspørsel',COL.teal),L([0,Q/2],[A,0],'Grenseinntekt',COL.grey,{dash:'dash'}),L([0,Q],[c,c],'MC',COL.acc),Pt(ym,pm,'Monopol',COL.blue,'monopol'),Pt(yk,c,'Konkurranse',COL.acc,'konkurranse')],
 {xaxis:{title:'y',range:[0,Q]},yaxis:{title:'p',range:[0,A*1.05]}});
 info.innerHTML=R`<p>\(MR=A-2By=c\Rightarrow y_m=${ff(ym)},\;p_m=${ff(pm)}\).</p><p>Konkurranse: \(y_k=${ff(yk)}\). DWL \(=\frac{(A-c)^2}{8B}=${ff((A-c)**2/(8*B))}\). Profitt \(${ff((pm-c)*ym)}\).</p><p>Elastisitet i monopolpunktet: \(|\varepsilon|=${ff(pm/(B*ym))}\) (alltid ≥ 1).</p>`;}},

/* 9 Bytteboks */
{id:'bytte',mod:'bytte',title:'Bytteboks (Edgeworth-boks)',intro:'A måles fra nedre venstre hjørne, B fra øvre høyre. Flytt prisen og se overskuddsetterspørselen. Linsen viser gevinster ved handel; kontraktkurven viser alle Pareto-effektive allokeringer.',
ctrls:[{id:'aA',l:'a for A',min:0.1,max:0.9,step:0.05,v:0.5},{id:'aB',l:'a for B',min:0.1,max:0.9,step:0.05,v:0.5},{id:'w1',l:'A eier av gode 1 (av 10)',min:0.5,max:9.5,step:0.5,v:8},{id:'w2',l:'A eier av gode 2 (av 10)',min:0.5,max:9.5,step:0.5,v:2},{id:'p',l:'Pris p₁ (p₂ = 1)',min:0.1,max:5,step:0.05,v:1.5}],
btns:[{t:'Sett likevektspris',fn:v=>{const O=10,pe=(v.aA*v.w2+v.aB*(O-v.w2))/((1-v.aA)*v.w1+(1-v.aB)*(O-v.w1));return{p:Math.min(5,Math.max(0.1,+pe.toFixed(2)))}}}],
draw(v,el,info){const O=10,{aA,aB,w1,w2,p}=v,mA=p*w1+w2,mB=p*(O-w1)+(O-w2),xA=aA*mA/p,yA=(1-aA)*mA,xB=aB*mB/p,yB=(1-aB)*mB,z1=xA+xB-O,pe=(aA*w2+aB*(O-w2))/((1-aA)*w1+(1-aB)*(O-w1));
 const xs=lin(0.02,9.98,250),uA0=w1**aA*w2**(1-aA),uB0=(O-w1)**aB*(O-w2)**(1-aB),uA=xA**aA*yA**(1-aA),uB=xB**aB*yB**(1-aB);
 const icA=u=>xs.map(x=>(u/x**aA)**(1/(1-aA))),icB=u=>xs.map(x=>O-(u/(O-x)**aB)**(1/(1-aB)));
 const kA=aA/(1-aA),kB=aB/(1-aB),cc=xs.map(x=>kB*x*O/(kA*(O-x)+kB*x));
 const clip=a=>a.map(y=>y>=0&&y<=O?y:null);
 plot(el,[L([0,O,O,0,0],[0,0,O,O,0],'',css('--ink'),{w:1.5}),L(xs,clip(cc),'Kontraktkurve',COL.green,{dash:'dot'}),L(xs,clip(icA(uA0)),'IK A gjennom W',COL.acc,{w:1.2,dash:'dash'}),L(xs,clip(icB(uB0)),'IK B gjennom W',COL.blue,{w:1.2,dash:'dash'}),
 L(xs,clip(icA(uA)),'IK A',COL.acc),L(xs,clip(icB(uB)),'IK B',COL.blue),L([0,O],[w2+p*w1,w2+p*w1-p*O].map((y,i)=>y),'Budsjettlinje',COL.teal),
 Pt(w1,w2,'W',css('--ink'),'W'),Pt(xA,yA,'A ønsker',COL.acc,'A'),Pt(O-xB,O-yB,'B ønsker',COL.blue,'B')],
 {xaxis:{title:'Gode 1 for A →',range:[0,O],constrain:'domain'},yaxis:{title:'Gode 2 for A →',range:[0,O],scaleanchor:'x'}});
 info.innerHTML=R`<p>Etterspørsel: A \((${ff(xA)},${ff(yA)})\), B \((${ff(xB)},${ff(yB)})\).</p><p>Overskuddsetterspørsel gode 1: \(z_1=${ff(z1)}\) ${Math.abs(z1)<0.05?'≈ 0: <b>likevekt</b>':z1>0?'&gt; 0: prisen bør opp':'&lt; 0: prisen bør ned'}. Walras: \(z_2=-p z_1=${ff(-p*z1)}\).</p><p>Likevektspris \(p^*=\frac{\sum a_i\omega_2^i}{\sum(1-a_i)\omega_1^i}=${ff(pe,3)}\).</p>`;}},

/* 10 Produksjonsmulighetskurve */
{id:'produksjon',mod:'produksjon',title:'Produksjonsmulighetskurve og likevekt',intro:'PMK x₁² + x₂² = L. Bedriften velger MTB = p₁/p₂; konsumenten (Robinson) velger MSB = p₁/p₂ på samme isoinntektslinje. Likevekt når de faller sammen.',
ctrls:[{id:'L',l:'Arbeidskraft L',min:10,max:200,step:5,v:100},{id:'p',l:'p₁/p₂',min:0.1,max:4,step:0.05,v:1.5},{id:'a',l:'Konsumentens a',min:0.1,max:0.9,step:0.05,v:0.5}],
btns:[{t:'Sett likevektspris',fn:v=>({p:+Math.sqrt(v.a/(1-v.a)).toFixed(2)})}],
draw(v,el,info){const{L:Lb,p,a}=v,R0=Math.sqrt(Lb),k=Math.sqrt(Lb/(p*p+1)),x1=p*k,x2=k,I=p*x1+x2,c1=a*I/p,c2=(1-a)*I,ts=lin(0,Math.PI/2,200);
 const u=a*Math.log(c1)+(1-a)*Math.log(c2),xs=lin(0.2,R0*1.6,200);
 plot(el,[L(ts.map(t=>R0*Math.cos(t)),ts.map(t=>R0*Math.sin(t)),'PMK',COL.teal),L([0,I/p],[I,0],'Isoinntekt',COL.grey,{dash:'dash'}),L(xs,xs.map(x=>Math.exp((u-a*Math.log(x))/(1-a))),'IK konsument',COL.acc,{w:1.5}),Pt(x1,x2,'Produksjon',COL.teal,'produksjon'),Pt(c1,c2,'Konsum',COL.acc,'ønsket konsum')],
 {xaxis:{title:'x₁',range:[0,R0*1.6],constrain:'domain'},yaxis:{title:'x₂',range:[0,R0*1.6],scaleanchor:'x',constrain:'domain'}});
 info.innerHTML=R`<p>Bedrift: \(MTB=\frac{x_1}{x_2}=p\Rightarrow (x_1,x_2)=(${ff(x1)},${ff(x2)})\).</p><p>Konsument: \((c_1,c_2)=(${ff(c1)},${ff(c2)})\). Overskuddsetterspørsel gode 1: \(${ff(c1-x1)}\).</p><p>Likevekt: \(p^*=\sqrt{a/(1-a)}=${ff(Math.sqrt(a/(1-a)),3)}\), der \(MSB=MTB\).</p>`;}},

/* 11 Eksternalitet */
{id:'eksternalitet',mod:'eksternalitet',title:'Negativ eksternalitet og Pigou-skatt',intro:'Markedet ser bare privat grensekostnad. Legg på en skatt og se dødvektstapet forsvinne når skatten er lik den eksterne grensekostnaden i optimum.',
ctrls:[{id:'A',l:'Betalingsvilje A',min:50,max:200,step:5,v:120},{id:'B',l:'Helning B',min:0.5,max:4,step:0.1,v:1},{id:'C',l:'MPC skjæring',min:0,max:40,step:2,v:10},{id:'D',l:'MPC helning',min:0.2,max:4,step:0.1,v:1},{id:'E',l:'Ekstern kostnad per enhet',min:0,max:60,step:1,v:30},{id:'t',l:'Skatt t',min:0,max:60,step:1,v:0}],
btns:[{t:'Sett Pigou-skatt',fn:v=>({t:v.E})}],
draw(v,el,info){const{A,B,C,D,E,t}=v,qm=(A-C)/(B+D),qs=(A-C-E)/(B+D),qt=(A-C-t)/(B+D),Q=qm*1.4;
 const dwl=0.5*Math.abs(qt-qs)*Math.abs((C+E+D*qt)-(A-B*qt));
 plot(el,[Area(qt>=qs?[qs,qt,qt,qs]:[qt,qs,qt,qt],qt>=qs?[A-B*qs,A-B*qt,C+E+D*qt,A-B*qs]:[A-B*qt,A-B*qs,C+E+D*qt,A-B*qt],'Dødvektstap','rgba(194,65,12,.35)'),
 L([0,Q],[A,A-B*Q],'MB (etterspørsel)',COL.teal),L([0,Q],[C,C+D*Q],'MPC',COL.grey),L([0,Q],[C+E,C+E+D*Q],'MSC = MPC + MEC',COL.acc),L([0,Q],[C+t,C+t+D*Q],t>0?'MPC + t':'',COL.blue,{dash:'dash'}),Pt(qt,A-B*qt,'Marked',COL.blue,t>0?'med skatt':'marked'),Pt(qs,A-B*qs,'Optimum',COL.acc,'optimum')],
 {xaxis:{title:'q',range:[0,Q]},yaxis:{title:'kr',range:[0,A*1.05]}});
 info.innerHTML=R`<p>Marked uten skatt: \(q_m=${ff(qm)}\). Optimum: \(q^*=\frac{A-C-E}{B+D}=${ff(qs)}\).</p><p>Med \(t=${t}\): \(q=${ff(qt)}\), dødvektstap \(${ff(dwl)}\). ${Math.abs(t-E)<0.5?'<b>Pigou-skatt: effektivt utfall.</b>':''}</p>`;}},

/* 12 Kollektive goder */
{id:'kollektiv',mod:'kollektiv',title:'Kollektivt gode: Samuelson mot frivillig bidrag',intro:'Tre personer med u = aᵢ ln G + xᵢ. Effektivt nivå: summen av marginal betalingsvilje lik MC (vertikal summering). Frivillig: bare den ivrigste bidrar.',
ctrls:[{id:'a1',l:'a₁',min:5,max:60,step:1,v:30},{id:'a2',l:'a₂',min:5,max:60,step:1,v:20},{id:'a3',l:'a₃',min:5,max:60,step:1,v:10},{id:'c',l:'Grensekostnad c',min:1,max:10,step:0.5,v:2}],
draw(v,el,info){const{a1,a2,a3,c}=v,S=a1+a2+a3,Gs=S/c,Gn=Math.max(a1,a2,a3)/c,X=Gs*1.4,gs=lin(X/60,X,200);
 plot(el,[L(gs,gs.map(g=>a1/g),'MB₁',COL.grey,{w:1.2}),L(gs,gs.map(g=>a2/g),'MB₂',COL.grey,{w:1.2,dash:'dash'}),L(gs,gs.map(g=>a3/g),'MB₃',COL.grey,{w:1.2,dash:'dot'}),L(gs,gs.map(g=>S/g),'ΣMB',COL.teal),L([0,X],[c,c],'MC',COL.acc),Pt(Gs,c,'G*',COL.teal,'G*'),Pt(Gn,c,'Gᴺ',COL.blue,'Gᴺ')],
 {xaxis:{title:'G',range:[0,X]},yaxis:{title:'kr',range:[0,c*5]}});
 info.innerHTML=R`<p>Samuelson: \(\sum a_i/G=c\Rightarrow G^*=${ff(Gs)}\).</p><p>Frivillig (Nash): \(G^N=\max a_i/c=${ff(Gn)}\), bare ${f(Math.max(a1,a2,a3)===a1?1:Math.max(a1,a2,a3)===a2?2:3)} bidrar.</p><p>Tilbudet er ${ff(Gn/Gs*100,0)} % av effektivt nivå.</p>`;}},

/* 13 Usikkerhet (ekstra) */
{id:'usikkerhet',mod:'usikkerhet',title:'Forventet nytte og risikoaversjon (ekstrastoff)',intro:'u(x) = x^(1−ρ)/(1−ρ). Korden mellom de to utfallene ligger under nyttekurven når u er konkav.',
ctrls:[{id:'x1',l:'Dårlig utfall x₁',min:1,max:100,step:1,v:20},{id:'x2',l:'Godt utfall x₂',min:1,max:200,step:1,v:150},{id:'pi',l:'Sannsynlighet for x₁',min:0,max:1,step:0.05,v:0.5},{id:'rho',l:'Risikoaversjon ρ',min:0,max:3,step:0.1,v:0.5}],
draw(v,el,info){const{x1,x2,pi,rho}=v,u=x=>Math.abs(rho-1)<1e-9?Math.log(x):x**(1-rho)/(1-rho),ui=y=>Math.abs(rho-1)<1e-9?Math.exp(y):((1-rho)*y)**(1/(1-rho)),EU=pi*u(x1)+(1-pi)*u(x2),E=pi*x1+(1-pi)*x2,CE=ui(EU),xs=lin(0.5,210,300);
 plot(el,[L(xs,xs.map(u),'u(x)',COL.teal),L([x1,x2],[u(x1),u(x2)],'Korde',COL.grey,{dash:'dash'}),Pt(E,EU,'E[u]',COL.acc,'E[u]'),Pt(CE,EU,'CE',COL.blue,'CE'),L([CE,E],[EU,EU],'Risikopremie',COL.plum,{w:4})],{xaxis:{title:'x'},yaxis:{title:'u'}});
 info.innerHTML=R`<p>\(E[x]=${ff(E)}\), \(E[u]=${ff(EU,3)}\), \(CE=${ff(CE)}\).</p><p>Risikopremie \(E[x]-CE=${ff(E-CE)}\).</p>`;}}
];

/* Spillteori-lab: HTML-tabell, ikke Plotly */
const GAMES={pd:[[3,3],[0,5],[5,0],[1,1]],koord:[[2,2],[0,0],[0,0],[1,1]],kylling:[[0,0],[-1,1],[1,-1],[-5,-5]],mp:[[1,-1],[-1,1],[-1,1],[1,-1]]};
