/* ===== Mikro 2 – studieplattform: app ===== */
{
const M=MIKRO,$=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const math=el=>{try{MIKRO.drawFigs&&MIKRO.drawFigs(el)}catch(e){}try{renderMathInElement(el,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}catch(e){}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dparse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const daysBetween=(a,b)=>Math.round((dparse(b)-dparse(a))/864e5);
const nbDate=s=>dparse(s).toLocaleDateString('nb-NO',{weekday:'short',day:'numeric',month:'short'});
const MODS=M.modules.sort((a,b)=>a.num-b.num),MOD={};MODS.forEach(m=>MOD[m.id]=m);
/* gamle emne-id-er i oppgavebank, labber og formler -> moduler */
const T2M={budsjett:'m01',beholdning:'m04',arbeid:'m04',gl:'m11',konsument:'m02',slutsky:'m03',intertemp:'m05',produsent:'m06',kostnad:'m07',marked:'m08',bytte:'m09',produksjon:'m10',eksternalitet:'m12',kollektiv:'m12',monopol:'m12',metoder:'matte',spill:'ekstra',usikkerhet:'ekstra'};
const TNAME={budsjett:'Budsjett og preferanser',beholdning:'Beholdningsmodellen',arbeid:'Arbeidstilbud',gl:'Generell likevekt',konsument:'Konsumentens tilpasning',slutsky:'Slutsky og beholdning',intertemp:'Arbeid og valg over tid',produsent:'Teknologi og profitt',kostnad:'Kostnader og tilbud',marked:'Marked og skatt (Mikro 1)',bytte:'Bytteøkonomi',produksjon:'Produksjon i likevekt',eksternalitet:'Eksternaliteter',kollektiv:'Fellesgoder',monopol:'Markedsmakt',metoder:'Matematiske verktøy',spill:'Spillteori (ekstrastoff)',usikkerhet:'Usikkerhet (ekstrastoff)'};
const LV=['','Nivå 1','Nivå 2','Nivå 3','Nivå 4'];
const STATUS=['Ikke startet','Påbegynt','Behersker'];

/* ---------- lagring: lokalt + Claude-konto (db) ---------- */
const KEY='mikro2-v2';
let S={ts:0,sec:{},mods:{},plan:{},prob:{},ex:{},exams:{},hist:[],stars:{},drill:{},quiz:{},notes:{},ui:{}};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.mods)S=Object.assign(S,s)}catch(e){}S.sec=S.sec||{};
let storeMode='lokalt i denne nettleseren',dbDoc=null,saveT=null;
function save(){S.ts=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(saveT);if(dbDoc)saveT=setTimeout(()=>dbDoc.set({json:JSON.stringify(S),ts:S.ts}).catch(()=>{}),1500)}
(async()=>{try{const db=await window.claude?.use?.('db'),user=await window.claude?.use?.('user');if(!db||!user)return;const id=await user.id();if(!id)return;dbDoc=db.doc('data/users/'+id+'/state');const snap=await dbDoc.get();if(snap.exists){const d=snap.data();if(d.ts>S.ts&&d.json){const r=JSON.parse(d.json);if(r&&r.mods){S=Object.assign(S,r);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}route()}}}else if(!snap.metadata?.fromCache&&S.ts)dbDoc.set({json:JSON.stringify(S),ts:S.ts});storeMode='på Claude-kontoen din (og lokalt)';const st=$('#store');if(st)st.textContent='Lagring: '+storeMode}catch(e){}})();
const mstate=id=>S.mods[id]||(S.mods[id]={status:0,hard:false,sess:[],last:'',reps:0,checks:[]});
function touch(id){const s=mstate(id);if(s.status===0)s.status=1;s.last=today();save()}

/* ---------- uttrykksparser ---------- */
function parseExpr(src){const s=src.replace(/,/g,'.').replace(/\s+/g,'').replace(/·|×/g,'*').replace(/−/g,'-');let i=0;
 const peek=()=>s[i],num=()=>{const m=/^\d*\.?\d+(e[-+]?\d+)?/i.exec(s.slice(i));if(!m)throw 0;i+=m[0].length;return()=>+m[0]};
 const ident=()=>{const m=/^[a-zA-Z_][a-zA-Z_0-9]*/.exec(s.slice(i));i+=m[0].length;return m[0]};
 const FN={sqrt:Math.sqrt,ln:Math.log,log:Math.log,exp:Math.exp};
 function prim(){const c=peek();if(c==='('){i++;const e=add();if(s[i++]!==')')throw 0;return e}
  if(c==='-'){i++;const e=pow();return V=>-e(V)}
  if(/[\d.]/.test(c))return num();
  if(/[a-zA-Z_]/.test(c)){const n=ident();if(FN[n]){if(s[i++]!=='(')throw 0;const e=add();if(s[i++]!==')')throw 0;return V=>FN[n](e(V))}
   return V=>{if(!(n in V))throw 'ukjent:'+n;return V[n]}}
  throw 0}
 function pow(){const b=prim();if(peek()==='^'){i++;const e=pow();return V=>Math.pow(b(V),e(V))}return b}
 function mul(){let l=pow();for(;;){const c=peek();if(c==='*'||c==='/'){i++;const r=pow(),L=l;l=c==='*'?V=>L(V)*r(V):V=>L(V)/r(V)}else if(c&&/[a-zA-Z_(\d.]/.test(c)){const r=pow(),L=l;l=V=>L(V)*r(V)}else return l}}
 function add(){let l=mul();for(;;){const c=peek();if(c==='+'||c==='-'){i++;const r=mul(),L=l;l=c==='+'?V=>L(V)+r(V):V=>L(V)-r(V)}else return l}}
 const e=add();if(i<s.length)throw 0;return e}
const numVal=t=>{try{const v=parseExpr(t)({});return isFinite(v)?v:NaN}catch(e){return NaN}};
const close=(x,y,tol=0.01)=>Math.abs(x-y)<=Math.max(0.011,tol*Math.abs(y));

/* ---------- oppgavegenerator-komponent ---------- */
let uid=0;const box=()=>{const d=document.createElement('div');d.id='pb'+(++uid);return d};
function Problem(p,el,mode='practice',P0){
 const St={P:P0||p.gen(),help:0,step:0};let opts=null;
 function render(){const P=St.P;opts=p.type==='mc'?shuffle(p.opts(P)):null;el.className='prob';
  el.innerHTML=`<div class="phead"><span class="tag">${esc(TNAME[p.topic]||p.topic)}</span><span class="lvl l${p.lvl}">${LV[p.lvl]}</span><span class="skill">${esc(p.skill||'')}</span></div><h3>${p.title}</h3><div class="q">${p.q(P)}</div><div class="inp">${inputs()}</div>
  ${mode==='practice'?`<div class="btns"><button class="pri" data-a="check">Sjekk svar</button><button data-a="help">Hint</button><button data-a="full" class="ghost">Vis full løsning</button><button data-a="new" class="ghost">Ny variant</button><button data-a="ask" class="ghost">Spør Claude</button></div>`:''}<div class="fb" aria-live="polite"></div><div class="help"></div>`;
  math(el);el.querySelectorAll('button[data-a]').forEach(b=>b.onclick=()=>act(b.dataset.a));
  el.querySelectorAll('input').forEach(x=>x.addEventListener('keydown',e=>{if(e.key==='Enter'&&mode==='practice')act('check')}))}
 function inputs(){const P=St.P;
  if(p.type==='num')return p.ans(P).map((a,i)=>`<label class="num"><span>${a.l}</span><input id="${el.id}-n${i}" inputmode="decimal" autocomplete="off" placeholder="tall eller brøk"><b class="mk"></b></label>`).join('');
  if(p.type==='mc')return '<div class="mc">'+opts.map((o,i)=>`<label class="opt"><input type="radio" name="${el.id}-mc" value="${i}"><span>${o.t}</span></label>`).join('')+'</div>';
  return `<label class="num wide"><span>Uttrykk</span><input id="${el.id}-e" autocomplete="off" spellcheck="false" placeholder="f.eks. 0.5*m/p1"><b class="mk"></b></label><div class="small">Variabler: ${p.vars.map(v=>'<code>'+v+'</code>').join(' ')} · + − * / ^ · sqrt(), ln(), exp()</div>`}
 function grade(){const P=St.P,fb=[];let ok=true,any=false;
  if(p.type==='num'){p.ans(P).forEach((a,i)=>{const inp=el.querySelector('#'+el.id+'-n'+i),mk=inp.nextElementSibling,t=inp.value.trim();if(t)any=true;const v=numVal(t),g=close(v,a.v,a.tol||0.01);ok=ok&&g;mk.textContent=t?(g?'✓':'✗'):'';mk.className='mk '+(t?(g?'ok':'no'):'');
   if(t&&!g){let msg='';(p.errs?p.errs(P):[]).forEach(e=>{if(close(v,e.v))msg=e.m});if(!msg&&isFinite(v)&&close(-v,a.v))msg='Riktig tallverdi, men feil fortegn.';if(!msg&&isFinite(v)&&a.v!==0&&(close(v*10,a.v)||close(v/10,a.v)))msg='Du er en faktor 10 unna.';if(!msg&&isNaN(v))msg='Kunne ikke tolke svaret.';if(msg)fb.push(a.l+': '+msg)}})}
  else if(p.type==='mc'){const c=el.querySelector(`input[name="${el.id}-mc"]:checked`);if(c){any=true;const o=opts[+c.value];ok=!!o.ok;if(o.w)fb.push('<b>Begrunnelse:</b> '+o.w)}else ok=false}
  else{const inp=el.querySelector('#'+el.id+'-e'),mk=inp.nextElementSibling,t=inp.value.trim();any=!!t;try{const fn=parseExpr(t);ok=true;for(let k=0;k<6;k++){const V={};p.vars.forEach(v=>V[v]=0.5+Math.random()*4);if(!(Math.abs(fn(V)-p.expect(P,V))<=1e-6*Math.max(1,Math.abs(p.expect(P,V)))))ok=false}}catch(e){ok=false;fb.push(typeof e==='string'?'Ukjent variabel: '+e.slice(7):'Kunne ikke tolke uttrykket.')}mk.textContent=t?(ok?'✓':'✗'):'';mk.className='mk '+(t?(ok?'ok':'no'):'')}
  return{ok,any,fb}}
 function act(a){const P=St.P,h=el.querySelector('.help'),fbEl=el.querySelector('.fb');
  if(a==='new'){St.P=p.gen();St.help=0;St.step=0;render();return}
  if(a==='ask'){openChat(`Jeg jobber med denne oppgaven. Gi meg et lite hint, ikke hele løsningen:\n\n${el.querySelector('.q').innerText}`);return}
  if(a==='check'){const g=grade();if(!g.any){fbEl.innerHTML='<p class="warn">Skriv inn et svar først.</p>';return}
   const r=S.prob[p.id]||(S.prob[p.id]={t:0,c:0});r.t++;if(g.ok)r.c++;r.last=g.ok?1:0;r.help=St.help>0;const mm=T2M[p.topic];if(MOD[mm])touch(mm);else save();
   fbEl.innerHTML=g.ok?`<p class="good"><b>Riktig.</b></p>`+(g.fb.length?'<p>'+g.fb.join(' ')+'</p>':''):`<p class="bad"><b>Ikke helt.</b> Prøv igjen, eller be om et hint.</p>`+(g.fb.length?'<ul>'+g.fb.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'');math(fbEl);return}
  const steps=p.steps(P);
  if(a==='full'){St.help=3;St.step=steps.length}else{if(St.help===0)St.help=1;else if(St.help<=2){St.help=2;St.step++;if(St.step>=steps.length)St.help=3}else St.help=4}
  let html=`<div class="hint"><b>Hint.</b> ${p.hint(P)}</div>`;if(St.help>=2)html+='<ol class="steps">'+steps.slice(0,St.step).map(s=>'<li>'+s+'</li>').join('')+'</ol>';
  if(St.help>=4)html+=`<div class="interp"><b>Økonomisk tolkning.</b> ${p.interp(P)}</div>`;h.innerHTML=html;math(h);
  const hb=el.querySelector('[data-a="help"]');if(hb){hb.textContent=St.help===1?'Neste steg':St.help===2?(St.step<steps.length?'Neste steg':'Økonomisk tolkning'):St.help===3?'Økonomisk tolkning':'Hjelp vist';if(St.help>=4)hb.disabled=true}}
 render();
 return{grade,p,S:St,reveal(){const P=St.P,h=el.querySelector('.help');let ans='';if(p.type==='num')ans='<p><b>Fasit:</b> '+p.ans(P).map(a=>a.l+' = '+f(a.v,3)).join(', ')+'</p>';if(p.type==='mc')ans='<p><b>Fasit:</b> '+opts.find(o=>o.ok).t+'</p>';h.innerHTML=ans+`<ol class="steps">${p.steps(P).map(s=>'<li>'+s+'</li>').join('')}</ol><div class="interp"><b>Økonomisk tolkning.</b> ${p.interp(P)}</div>`;math(h);el.querySelectorAll('input').forEach(i=>i.disabled=true)}};
}

/* ---------- statisk oppgave (seminarstil) ---------- */
function Exercise(e,el,modId){const st=()=>S.ex[e.id]||'';const star=()=>S.stars['ex:'+e.id];
 const draw=()=>{el.className='ex';el.innerHTML=`<div class="exhead"><span class="lvl l${e.level}">${LV[e.level]}</span>${e.src?`<span class="src">${esc(e.src)}</span>`:''}${st()?`<span class="chip done">${st()==='self'?'Løst selvstendig':'Løst med hjelp'}</span>`:''}</div>
 <h3>${e.title} <button class="sm ghost" data-s title="Stjerne">${star()?'★':'☆'}</button></h3><div class="q">${e.q}</div>
 <div class="btns"><button class="pri" data-v>Vis løsningsforslag</button><button data-k="self">Løst selvstendig</button><button data-k="help">Løst med hjelp</button><button class="ghost" data-c>Spør Claude om hint</button></div><div class="solbox"></div>`;math(el);
 el.querySelector('[data-v]').onclick=()=>{const b=el.querySelector('.solbox');if(b.innerHTML){b.innerHTML='';return}b.innerHTML=`<div class="sol">${e.sol}</div>`;math(b)};
 el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{S.ex[e.id]=st()===b.dataset.k?'':b.dataset.k;if(modId)touch(modId);else save();draw()});
 el.querySelector('[data-s]').onclick=()=>{if(star())delete S.stars['ex:'+e.id];else S.stars['ex:'+e.id]=e.title+(modId?' ('+MOD[modId].short+')':'');save();draw()};
 el.querySelector('[data-c]').onclick=()=>openChat('Gi meg et hint (ikke full løsning) til denne oppgaven i ECON2220:\n\n'+el.querySelector('.q').innerText)};draw()}

/* ---------- labber ---------- */
function Lab(lab,el){const v={};(lab.sel||[]).forEach(s=>v[s.id]=s.o[0][0]);lab.ctrls.forEach(c=>v[c.id]=c.v);
 el.innerHTML=`<div class="lab"><div class="ctrl">${(lab.sel||[]).map(s=>`<label class="sel"><span>${s.l}</span><select id="${lab.id}-${s.id}">${s.o.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select></label>`).join('')}
 ${lab.ctrls.map(c=>`<label class="rng"><span>${c.l} <output id="${lab.id}-${c.id}-o">${c.v}</output></span><input type="range" id="${lab.id}-${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.v}"></label>`).join('')}
 ${(lab.btns||[]).map((b,i)=>`<button class="pri" data-b="${i}">${b.t}</button>`).join('')}<button class="ghost" data-reset>Tilbakestill</button></div><div class="plotwrap"><div class="plot"></div></div><div class="info"></div></div>`;
 const plotEl=el.querySelector('.plot'),info=el.querySelector('.info'),draw=()=>{try{lab.draw(v,plotEl,info);math(info)}catch(e){info.textContent='Feil i modellen: '+e.message}};
 lab.ctrls.forEach(c=>{const i=el.querySelector('#'+lab.id+'-'+c.id),o=el.querySelector('#'+lab.id+'-'+c.id+'-o');i.oninput=()=>{v[c.id]=+i.value;o.textContent=i.value;draw()}});
 (lab.sel||[]).forEach(s=>{const i=el.querySelector('#'+lab.id+'-'+s.id);i.onchange=()=>{v[s.id]=i.value;draw()}});
 const set=o=>{Object.entries(o).forEach(([k,x])=>{v[k]=x;const i=el.querySelector('#'+lab.id+'-'+k);if(i){i.value=x;const out=el.querySelector('#'+lab.id+'-'+k+'-o');if(out)out.textContent=x}});draw()};
 el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>set(lab.btns[+b.dataset.b].fn(v)));el.querySelector('[data-reset]').onclick=()=>{const o={};lab.ctrls.forEach(c=>o[c.id]=c.v);(lab.sel||[]).forEach(s=>o[s.id]=s.o[0][0]);set(o)};
 if(window.Plotly)draw();else{info.textContent='Laster grafbibliotek …';const t=setInterval(()=>{if(window.Plotly){clearInterval(t);draw()}},150)}}
function GameLab(el){el.innerHTML=`<div class="lab"><div class="ctrl"><label class="sel"><span>Forhåndsvalg</span><select id="g-pre"><option value="pd">Fangens dilemma</option><option value="koord">Koordinering</option><option value="kylling">Kylling</option><option value="mp">Matching pennies</option></select></label><p class="small">Gevinster (rad, kolonne). Beste responser markeres, Nash-likevekter rammes inn.</p></div>
 <div><table class="gm"><tr><th></th><th>Venstre</th><th>Høyre</th></tr>${[0,1].map(r=>`<tr><th>${r?'Ned':'Opp'}</th>${[0,1].map(c=>`<td id="g${r}${c}"><input id="g${r}${c}a" inputmode="decimal" aria-label="Spiller 1"><input id="g${r}${c}b" inputmode="decimal" aria-label="Spiller 2"></td>`).join('')}</tr>`).join('')}</table></div><div class="info" id="g-info"></div></div>`;
 const load=k=>{GAMES[k].forEach((g,i)=>{const r=i>>1,c=i&1;el.querySelector(`#g${r}${c}a`).value=g[0];el.querySelector(`#g${r}${c}b`).value=g[1]});calc()};
 function calc(){const a=[[0,0],[0,0]],b=[[0,0],[0,0]];for(let r=0;r<2;r++)for(let c=0;c<2;c++){a[r][c]=+el.querySelector(`#g${r}${c}a`).value||0;b[r][c]=+el.querySelector(`#g${r}${c}b`).value||0}
  const ne=[];for(let r=0;r<2;r++)for(let c=0;c<2;c++){const b1=a[r][c]>=a[1-r][c],b2=b[r][c]>=b[r][1-c];el.querySelector(`#g${r}${c}`).className=(b1&&b2?'ne ':'')+(b1?'br1 ':'')+(b2?'br2':'');if(b1&&b2)ne.push(`(${r?'Ned':'Opp'}, ${c?'Høyre':'Venstre'})`)}
  el.querySelector('#g-info').innerHTML=`<p><b>Rene Nash-likevekter:</b> ${ne.length?ne.join(', '):'ingen'}.</p>`}
 el.querySelectorAll('input').forEach(i=>i.oninput=calc);el.querySelector('#g-pre').onchange=e=>load(e.target.value);load('pd')}

/* ---------- beregninger ---------- */
function weekNow(){const t=today(),W=M.plan.weeks;let w=W[0];for(const x of W)if(x.start<=t)w=x;return w}
function dueList(){const t=today(),out=[];MODS.forEach(m=>{const s=mstate(m.id);if(!s.status||!s.last)return;const base=s.status===2?[3,7,14,30][Math.min(s.reps,3)]:2;const iv=s.hard?Math.max(1,Math.round(base/2)):base;const due=daysBetween(s.last,t);if(due>=iv)out.push({m,over:due-iv})});return out.sort((a,b)=>b.over-a.over)}
/* mestring per modul (som MAT1125): pensumkart + forståelse + oppgaver */
const LVL=['Ikke startet','Lest','Øvd','Sitter'],GN=['ikke startet','påbegynt','øvd','sitter'];
const slug=t=>t.toLowerCase().replace(/<[^>]+>|\\\(.*?\\\)/g,'').replace(/[^a-zæøå0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40);
const SECC={};function secs(m){if(SECC[m.id])return SECC[m.id];const out=[],re=/<h2>(.*?)<\/h2>/g;let x;while((x=re.exec(m.theory))){const t=x[1].replace(/<[^>]+>/g,'').trim();if(/^vanlige feil/i.test(t))continue;out.push({id:m.id+':'+slug(t),t:t.replace(/^\d+\.\s*/,'').replace(/^Fordypning [A-Z]:\s*/,'')})}return SECC[m.id]=out}
const genOf=m=>PROBLEMS.filter(p=>T2M[p.topic]===m.id||m.topics.includes(p.topic));
const exOf=m=>examTasks().filter(t=>t.mods.includes(m.id));
function mastery(m){const sc=secs(m),P=sc.length?sc.reduce((a,c)=>a+(S.sec[c.id]||0),0)/(3*sc.length):0;
 const ql=m.quiz.length,qz=S.quiz[m.id],gs=genOf(m).map(p=>S.prob[p.id]).filter(Boolean),gr=gs.filter(r=>r.last).length;
 const Q=((qz?qz.s:0)+gr)/Math.max(24,(qz?ql:0)+gs.length);
 const os=m.exercises.reduce((a,e)=>a+(S.ex[e.id]==='self'?1:S.ex[e.id]==='help'?0.5:0),0)+exOf(m).filter(t=>S.exams[t.id]).length;
 const O=Math.min(1,os/10),Mm=0.3*P+0.35*Q+0.35*O;return{M:Mm,P,Q,O,g:Mm<0.15?0:Mm<0.4?1:Mm<0.7?2:3}}
function progress(){return Math.round(100*MODS.reduce((a,m)=>a+mastery(m).M,0)/MODS.length)}
const exTotal=()=>MODS.reduce((a,m)=>a+m.exercises.length,0),exDone=()=>Object.values(S.ex).filter(Boolean).length;
const examTasks=()=>M.exams.flatMap(e=>e.tasks.filter(t=>t.mods.length)),examDone=()=>examTasks().filter(t=>S.exams[t.id]).length;
const sessions=()=>Object.values(S.mods).reduce((a,s)=>a+(s.sess||[]).length,0)+Object.values(S.plan).filter(Boolean).length;

/* ---------- visninger ---------- */
const V={};
V.dashboard=()=>{const w=weekNow(),due=dueList(),t=today(),up=M.lectures.filter(l=>l.date>=t).slice(0,3);
 const dr=S.drill.date===t?S.drill:{n:0,ok:0},dd=Math.ceil((new Date(M.exam.date)-new Date())/864e5);
 app.innerHTML=`<section class="board card"><div class="btop"><div><h1>ECON2220 – studielogg</h1><p>Mikroøkonomi 2. Klikk en rute i pensumkartet for å flytte seksjonen ett steg fram: lest, øvd, sitter.</p></div>
 <div class="figs"><div class="fg"><b>${dd>0?dd:'✓'}</b><span>dager til eksamen 18. mai</span></div><div class="fg"><b>${progress()} %</b><span>samlet mestring</span></div></div></div>
 <div id="pmap"></div>
 <div class="plegend"><span><i></i>Ikke startet</span><span><i class="s1"></i>Lest</span><span><i class="s2"></i>Øvd på oppgaver</span><span><i class="s3"></i>Sitter (kan forklare og bruke)</span></div>
 <div class="ptip" id="ptip" aria-live="polite"></div>
 <h2 class="ph">Oppgaver per modul</h2><div class="pprog" id="pprog"></div>
 <div class="plegend"><span><i class="g"></i>Riktig / løst selvstendig</span><span><i class="y"></i>Forsøkt / løst med hjelp</span><span><i></i>Ikke gjort</span></div>
 <details class="mgx"><summary>Slik regnes mestring per modul</summary><p>Mestring = 30 % pensumkart (lest = 1/3, øvd = 2/3, sitter = 1 per seksjon) + 35 % forståelse (riktige svar på kunnskapstesten og i oppgavegeneratoren, med full vekt etter 24 besvarte) + 35 % oppgaver (løst selvstendig = 1, med hjelp = ½, pluss tidligere eksamensoppgaver du har løst; full vekt ved 10 poeng). Nivåer: under 15 % = ikke startet, 15–40 % = påbegynt, 40–70 % = øvd, over 70 % = sitter. Å åpne en modul eller registrere en økt gir ingen mestring i seg selv.</p></details></section>
 <div class="two"><div class="card"><h2 style="margin-top:0">Denne uken · ${esc(w.label)}</h2><p class="small">Fase ${w.phase}: ${esc(M.plan.phases[w.phase-1].name)} · ${esc(w.title)}</p><div id="wk"></div><p><a href="#plan">Hele studieplanen →</a></p></div>
 <div><div class="card"><h2 style="margin-top:0">Bør repeteres</h2>${due.length?'<ul class="list">'+due.slice(0,6).map(d=>`<li><a href="#${d.m.id}">Modul ${d.m.num}: ${esc(d.m.short)}</a> ${d.over>0?`<span class="chip warn">${d.over} d over</span>`:'<span class="chip">i dag</span>'}</li>`).join('')+'</ul>':'<p class="small"><i>Ingenting forfaller ennå. Moduler kommer i repetisjonskøen når du har jobbet med dem.</i></p>'}<p class="small">Trening i dag: ${dr.n} oppgaver, ${dr.ok} riktige · <a href="#trening">Tren nå</a></p></div>
 <div class="card" style="margin-top:14px"><h2 style="margin-top:0">Neste forelesninger</h2>${up.length?'<ul class="list">'+up.map(l=>`<li><b>${nbDate(l.date)}</b> · F${l.n}: ${esc(l.t)} <span class="small">${esc(l.ch)}</span>${l.mod?` <a class="chip" href="#${l.mod}">Modul ${MOD[l.mod].num}</a>`:''}</li>`).join('')+'</ul>':'<p class="small">Ingen flere forelesninger.</p>'}</div></div></div>`;
 planWeek(w,$('#wk'));drawMap();drawProg();math(app)};
function drawMap(){const el=$('#pmap');if(!el)return;el.innerHTML=MODS.map(m=>{const sc=secs(m),ms=mastery(m);return `<div class="prow"><h3><a href="#${m.id}">${m.num}. ${esc(m.short)}</a><small>${sc.length} seksjoner · ${GN[ms.g]}</small></h3><div class="pcells">${sc.map((c,i)=>{const v=S.sec[c.id]||0;return `<button class="pcell" data-c="${esc(c.id)}" data-s="${v}" title="${esc(m.num+'.'+(i+1)+' '+c.t+' – '+LVL[v])}" aria-label="${esc(m.num+'.'+(i+1)+' '+c.t+': '+LVL[v])}">${m.num}.${i+1}</button>`}).join('')}</div><div class="ppct" title="Mestring i modulen">${Math.round(100*ms.M)} %</div></div>`}).join('');
 el.querySelectorAll('.pcell').forEach(b=>{b.onclick=()=>{const id=b.dataset.c,v=((S.sec[id]||0)+1)%4;if(v)S.sec[id]=v;else delete S.sec[id];const mid=id.split(':')[0];if(v)touch(mid);else save();const sc=secs(MOD[mid]),c=sc.find(x=>x.id===id);drawMap();drawProg();const tot=document.querySelector('.fg:nth-child(2) b');if(tot)tot.textContent=progress()+' %';$('#ptip').innerHTML=`<b>${MOD[mid].num}.${sc.indexOf(c)+1} ${esc(c.t)}</b>: ${LVL[v].toLowerCase()} · <a href="#${mid}" data-teori="${mid}">les seksjonen</a>`;const a=$('#ptip a');if(a)a.onclick=()=>{S.ui['tab-'+mid]='teori';save()}};b.onmouseenter=()=>{$('#ptip').textContent=b.title}})}
function barRow(lbl,ok,tr,n){const g=n?100*ok/n:0,y=n?100*tr/n:0;return `<div class="pr"><span>${lbl}</span><div class="pbar" role="img" aria-label="${ok} riktig/løst, ${tr} forsøkt, ${n-ok-tr} ikke gjort av ${n}"><i class="g" style="width:${g}%"></i><i class="y" style="width:${y}%"></i></div><b>${ok}/${n}</b></div>`}
function drawProg(){const el=$('#pprog');if(!el)return;el.innerHTML=MODS.map(m=>{const ms=mastery(m),qz=S.quiz[m.id],gp=genOf(m),gr=gp.filter(p=>S.prob[p.id]&&S.prob[p.id].last).length,gt=gp.filter(p=>S.prob[p.id]&&!S.prob[p.id].last).length,es=m.exercises.filter(e=>S.ex[e.id]==='self').length,eh=m.exercises.filter(e=>S.ex[e.id]==='help').length,xs=exOf(m);
 return `<div class="pk"><h3><a href="#${m.id}">${m.num}. ${esc(m.short)}</a> <span class="mg g${ms.g}">${GN[ms.g]} · ${Math.round(100*ms.M)} %</span></h3>${barRow('Kunnskapstest',qz?qz.s:0,qz?m.quiz.length-qz.s:0,m.quiz.length)}${barRow('Generator',gr,gt,gp.length)}${barRow('Oppgaver',es,eh,m.exercises.length)}${xs.length?barRow('Eksamen',xs.filter(t=>S.exams[t.id]).length,0,xs.length):''}</div>`}).join('')}
const mcard=m=>{const s=mstate(m.id),d=m.exercises.filter(e=>S.ex[e.id]).length;return `<a class="mcard" href="#${m.id}"><span class="meta">Modul ${m.num} · ${esc(m.varian)}</span><b>${esc(m.title)}</b><span class="meta">${STATUS[s.status]}${s.hard?' · vanskelig':''} · ${d}/${m.exercises.length} oppgaver</span><i class="bar"><i style="width:${s.status===2?100:Math.round(100*(0.4*(s.status>0)+0.6*d/m.exercises.length))}%"></i></i></a>`};
function planWeek(w,el){el.innerHTML=w.tasks.map((t,i)=>{const id=w.id+'-'+i;return `<label class="task"><input type="checkbox" data-t="${id}" ${S.plan[id]?'checked':''}><span class="k">${({les:'Les',oppg:'Oppgaver',matte:'Matte',modell:'Modell',rep:'Repetisjon',forel:'Forelesning',seminar:'Seminar',eksamen:'Eksamen'})[t[0]]}</span><span>${esc(t[1])} <span class="small">≈ ${t[2]} min</span> ${t[3].map(m=>`<a class="chip" href="#${m}">M${MOD[m].num}</a>`).join('')}</span></label>`}).join('');
 el.querySelectorAll('[data-t]').forEach(c=>c.onchange=()=>{S.plan[c.dataset.t]=c.checked;save()})}

V.plan=()=>{const w0=weekNow();app.innerHTML=`<h1>Studieplan</h1><p class="lead">Ukeplan fra nå til eksamen tirsdag 18. mai 2027. Forelesningsdatoene er fra UiOs timeplan for V27; temaene antas å følge samme rekkefølge som i V26.</p>
 ${M.plan.phases.map(p=>`<h2>Fase ${p.n}: ${esc(p.name)}</h2><p class="small">${esc(p.period)} · ${esc(p.goal)}</p>${M.plan.weeks.filter(w=>w.phase===p.n).map(w=>{const n=w.tasks.length,d=w.tasks.filter((t,i)=>S.plan[w.id+'-'+i]).length;return `<details class="week${w.id===w0.id?' now':''}" ${w.id===w0.id?'open':''}><summary><b>${esc(w.label)}</b><span class="small">${nbDate(w.start)}</span><span>${esc(w.title)}</span><span class="chip ${d===n?'done':''}">${d}/${n}</span></summary><div class="body" data-w="${w.id}"></div></details>`}).join('')}`).join('')}`;
 M.plan.weeks.forEach(w=>planWeek(w,app.querySelector(`[data-w="${w.id}"]`)))};

V.moduler=()=>{app.innerHTML=`<h1>Pensum og moduler</h1><p class="lead">Tolv moduler som følger forelesningene i ECON2220. Lærebok: Varian & Melitz, <i>Intermediate Microeconomics with Calculus</i> (2024; 2014/2019 går også). GL-notatet og forelesningsslides er også pensum.</p>
 <table class="t"><tr><th>Modul</th><th>Pensum</th><th>Forelesning</th><th>Seminar</th><th>Status</th></tr>${MODS.map(m=>`<tr><td><a href="#${m.id}">${m.num}. ${esc(m.short)}</a></td><td>${esc(m.varian)}</td><td>${m.lect.map(n=>'F'+n).join(', ')}</td><td>${m.seminars.join(', ')}</td><td>${STATUS[mstate(m.id).status]}</td></tr>`).join('')}</table>
 <h2>Ekstrastoff (ikke pensum)</h2><p class="small">Spillteori ble tatt ut av ECON2220 fra V2023, og usikkerhet hører til Mikro 3. Modellene ligger under <a href="#modeller">Økonomiske modeller</a> for den som er nysgjerrig.</p>`};

const TABS=[['oversikt','Oversikt'],['intuisjon','Intuisjon'],['teori','Grundig gjennomgang'],['matte','Matematisk fundament'],['eksempler','Eksempler'],['modell','Modell'],['sammenheng','Sammenhenger'],['oppgaver','Oppgaver'],['oppsummering','Oppsummering'],['test','Kunnskapstest']];
function moduleView(id){const m=MOD[id];if(!m)return V.moduler();const s=mstate(id);const tab=S.ui['tab-'+id]||'oversikt';
 app.innerHTML=`<div class="mhead"><p class="kick"><a href="#moduler">← Alle moduler</a></p><p class="kick">MODUL ${m.num} · ${esc(m.varian)}</p><h1><button id="mstar" title="Stjerne">${S.stars['mod:'+id]?'★':'☆'}</button>${esc(m.title)}</h1>
 <div class="status"><span class="seg">${STATUS.map((t,i)=>`<button data-st="${i}" class="${s.status===i?'on':''}">${t}</button>`).join('')}</span><label class="chk"><input type="checkbox" id="hard" ${s.hard?'checked':''}> Marker som vanskelig</label><input id="min" type="number" min="5" max="480" value="60" style="width:80px" aria-label="Minutter"> min <button id="sess">+ Registrer læringsøkt</button></div>
 <p class="small">${s.last?'Sist arbeidet med '+nbDate(s.last)+' · '+(s.sess||[]).length+' økter':'Ikke arbeidet med ennå'}</p></div>
 <nav class="tabs">${TABS.map(([k,l])=>`<button data-tab="${k}" class="${tab===k?'on':''}">${l}</button>`).join('')}</nav><div id="tb"></div>`;
 app.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{s.status=+b.dataset.st;if(s.status)s.last=s.last||today();if(s.status===2)s.reps=s.reps||0;save();moduleView(id)});
 $('#hard').onchange=e=>{s.hard=e.target.checked;save()};$('#sess').onclick=()=>{(s.sess=s.sess||[]).push({d:today(),min:+$('#min').value||60});touch(id);moduleView(id)};
 $('#mstar').onclick=()=>{if(S.stars['mod:'+id])delete S.stars['mod:'+id];else S.stars['mod:'+id]='Modul '+m.num+': '+m.short;save();moduleView(id)};
 app.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{S.ui['tab-'+id]=b.dataset.tab;save();moduleView(id)});
 const tb=$('#tb');
 const T={oversikt:()=>`<div class="prose">${m.intro}</div><div class="boxes"><div class="card"><h3 style="margin-top:0">Læringsmål</h3><ul>${m.goals.map(g=>'<li>'+g+'</li>').join('')}</ul></div><div class="card"><h3 style="margin-top:0">Nødvendige forkunnskaper</h3><ul>${m.prereq.map(g=>'<li>'+g+'</li>').join('')}</ul><h3>Forelesninger V27</h3><ul>${m.lect.map(n=>{const l=M.lectures[n-1];return `<li>${nbDate(l.date)}: ${esc(l.t)} (${esc(l.ch)})</li>`}).join('')}</ul></div></div>
  <div class="card"><h3 style="margin-top:0">Fra tidligere eksamener</h3>${m.examRefs.map(r=>{const t=examTasks().find(x=>x.id===r),e=M.exams.find(x=>x.tasks.some(y=>y.id===r));return t?`<p><a href="#eksamen" class="chip">${esc(e.label)}, oppg. ${t.n}</a> ${esc(t.title)}</p>`:''}).join('')}</div>
  <h3>Mine notater for modulen</h3><textarea id="note" placeholder="Skriv notater her. De lagres automatisk.">${esc(S.notes[id]||'')}</textarea>`,
  intuisjon:()=>`<div class="prose">${m.intuition}</div>`,teori:()=>`<div class="prose">${m.theory}</div>`,
  matte:()=>m.math.map(k=>{const x=M.math.find(y=>y.id===k);return x?`<div class="card" style="margin:12px 0"><h3 style="margin-top:0">${esc(x.title)}</h3>${x.html}</div>`:''}).join('')+'<p><a href="#matte">Alt matematisk fundament →</a></p>',
  eksempler:()=>`<div class="prose">${m.examples}</div>`,modell:()=>'<div id="labs"></div>',sammenheng:()=>`<div class="prose">${m.connections}</div>`,
  oppgaver:()=>`<p class="small">Oppgavene er basert på seminaroppgavene og tidligere eksamener i Canvas, skrevet om. Prøv selv før du åpner løsningsforslaget.</p><div id="exs"></div><h2>Oppgavegenerator med nye tall</h2><div id="gen"></div><p><a href="#oppgaver">Hele oppgavebanken →</a></p>`,
  oppsummering:()=>`<div class="prose">${m.summary}</div><h3>Sjekkliste</h3>${m.checklist.map((c,i)=>`<label class="chk"><input type="checkbox" data-ck="${i}" ${(s.checks||[])[i]?'checked':''}> <span>${c}</span></label>`).join('')}`,
  test:()=>'<div id="quiz"></div>'};
 tb.innerHTML=T[tab]();math(tb);
 if(tab==='oversikt'){const n=$('#note');let t;n.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{S.notes[id]=n.value;save()},600)}}
 if(tab==='oppsummering')tb.querySelectorAll('[data-ck]').forEach(c=>c.onchange=()=>{s.checks=s.checks||[];s.checks[+c.dataset.ck]=c.checked;if(s.checks.filter(Boolean).length===m.checklist.length&&s.status<2){s.status=2;s.last=today()}save()});
 if(tab==='modell'){const L=$('#labs');m.labs.forEach(lid=>{const l=LABS.find(x=>x.id===lid);if(!l)return;const d=document.createElement('div');d.innerHTML=`<h3>${l.title}</h3><p class="small">${l.intro}</p>`;const c=document.createElement('div');d.appendChild(c);L.appendChild(d);Lab(l,c)})}
 if(tab==='oppgaver'){const X=$('#exs');m.exercises.forEach(e=>{const d=document.createElement('div');X.appendChild(d);Exercise(e,d,id)});const G=$('#gen');const gp=PROBLEMS.filter(p=>T2M[p.topic]===id||m.topics.includes(p.topic));gp.slice(0,6).forEach(p=>{const d=box();G.appendChild(d);Problem(p,d)});const b=document.createElement('p');b.innerHTML=`<b>${gp.length} oppgavemaler</b> hører til denne modulen. <button class="pri" id="mdrill">Drill 10 oppgaver fra modulen</button>`;G.appendChild(b);$('#mdrill').onclick=()=>{let bag=[],ids=[];while(ids.length<10){if(!bag.length)bag=shuffle(gp.map(p=>p.id));ids.push(bag.pop())}DRILL={ids,i:0,res:[],over:false,name:'Drill 10 · M'+m.num};location.hash='trening'}}
 if(tab==='test')Quiz(m,$('#quiz'))}

function Quiz(m,el){const qs=m.quiz,done={},ord=qs.map(q=>shuffle(q.opts.map((_,j)=>j)));
 el.innerHTML=`<p class="small">Velg et svar, så får du med en gang vite om det er riktig og hvorfor.</p>`+qs.map((q,i)=>`<div class="ex" data-qq="${i}"><h3>${i+1}. ${q.q}</h3><div class="mc">${ord[i].map(j=>`<label class="opt" data-q="${i}" data-o="${j}"><input type="radio" name="q${i}" value="${j}"><span>${q.opts[j]}</span></label>`).join('')}</div><div class="fb" aria-live="polite"></div></div>`).join('')+`<div class="card" id="qsum" style="display:none"></div><p><button class="ghost" id="qr">Nullstill testen</button></p>${S.quiz[m.id]?`<p class="small">Forrige resultat: ${S.quiz[m.id].s}/${qs.length} (${nbDate(S.quiz[m.id].d)})</p>`:''}`;math(el);
 el.querySelectorAll('input[type=radio]').forEach(r=>r.onchange=()=>{const i=+r.name.slice(1),q=qs[i],v=+r.value;if(i in done)return;done[i]=v===q.a;
  el.querySelectorAll(`input[name="q${i}"]`).forEach(x=>x.disabled=true);el.querySelectorAll(`[data-q="${i}"]`).forEach(o=>{if(+o.dataset.o===q.a)o.classList.add('right');else if(+o.dataset.o===v)o.classList.add('wrong')});
  const fb=el.querySelector(`[data-qq="${i}"] .fb`);fb.innerHTML=`<div class="${v===q.a?'hint':'interp'}"><p class="${v===q.a?'good':'bad'}"><b>${v===q.a?'Riktig.':'Ikke riktig.'}</b>${v===q.a?'':' Riktig svar: '+q.opts[q.a]+'.'}</p><p><b>Begrunnelse:</b> ${q.expl}</p></div>`;math(fb);
  const n=Object.keys(done).length;if(n===qs.length){const sc=Object.values(done).filter(Boolean).length;S.quiz[m.id]={s:sc,d:today()};touch(m.id);const sm=$('#qsum');sm.style.display='';sm.innerHTML=`<h3 style="margin-top:0">${sc} av ${qs.length} riktige</h3><p class="small">${sc===qs.length?'Alt riktig. Marker modulen som «Behersker» hvis oppgavene også sitter.':'Les begrunnelsene for de du bommet på, og ta testen igjen om et par dager.'}</p>`}});
 $('#qr').onclick=()=>Quiz(m,el)}

V.matte=()=>{const groups=[...new Set(M.math.map(x=>x.group))];app.innerHTML=`<h1>Matematisk fundament</h1><p class="lead">Verktøyene fra ECON1100 og kursets kompendium «Matematikk for ECON2220». Merket «Må kunne» brukes på nesten hver eksamen.</p>
 ${groups.map(g=>`<h2>${esc(g)}</h2>${M.math.filter(x=>x.group===g).map(x=>`<details class="week"><summary><b>${esc(x.title)}</b>${x.must?'<span class="chip warn">Må kunne</span>':''}${x.mods.map(k=>`<a class="chip" href="#${k}">M${MOD[k].num}</a>`).join('')}</summary><div class="body">${x.html}</div></details>`).join('')}`).join('')}
 <h2>Øvingsoppgaver</h2><div id="mx"></div>`;math(app);const X=$('#mx');M.mathEx.forEach(e=>{const d=document.createElement('div');X.appendChild(d);Exercise(e,d,null)})};

V.modeller=()=>{app.innerHTML=`<h1>Økonomiske modeller</h1><p class="lead">Endre parametre og se kurver, optimum og formler oppdatere seg.</p><div class="mgrid">${LABS.map(l=>`<a class="mcard" href="#lab-${l.id}"><span class="meta">${T2M[l.mod]==='ekstra'?'Ekstrastoff':MOD[T2M[l.mod]]?'Modul '+MOD[T2M[l.mod]].num:''}</span><b>${esc(l.title)}</b><span class="meta">${esc(l.intro.slice(0,110))}…</span></a>`).join('')}<a class="mcard" href="#lab-spill"><span class="meta">Ekstrastoff</span><b>2×2-spill og Nash-likevekt</b><span class="meta">Ikke pensum etter V2023.</span></a></div>`};
function labView(id){if(id==='spill'){app.innerHTML='<p><a href="#modeller">← Modeller</a></p><h1>Strategiske spill (ekstrastoff)</h1><div id="lv"></div>';GameLab($('#lv'));return}const l=LABS.find(x=>x.id===id);if(!l)return V.modeller();app.innerHTML=`<p><a href="#modeller">← Modeller</a></p><h1>${esc(l.title)}</h1><p class="lead">${l.intro}</p><div id="lv"></div>`;Lab(l,$('#lv'))}

const F={mod:'',lvl:'',kind:'alle'};
V.oppgaver=()=>{app.innerHTML=`<h1>Oppgaver</h1><p class="lead">${exTotal()} seminar- og eksamensbaserte oppgaver med løsningsforslag, og ${PROBLEMS.length} oppgavemaler som gir nye tall hver gang, med hint, steg og tolkning.</p>
 <div class="filters"><label class="sel"><span>Modul</span><select id="fm"><option value="">Alle</option>${MODS.map(m=>`<option value="${m.id}">${m.num}. ${esc(m.short)}</option>`).join('')}</select></label><label class="sel"><span>Nivå</span><select id="fl"><option value="">Alle</option>${[1,2,3,4].map(n=>`<option>${n}</option>`).join('')}</select></label><label class="sel"><span>Type</span><select id="fk"><option value="alle">Begge</option><option value="sem">Seminar/eksamen-stil</option><option value="gen">Generator (nye tall)</option></select></label><span id="fn" class="small"></span></div><div id="ol"></div>`;
 ['mod','lvl','kind'].forEach((k,i)=>{const e=$(['#fm','#fl','#fk'][i]);e.value=F[k];e.onchange=()=>{F[k]=e.value;list()}});
 function list(){const ol=$('#ol');ol.innerHTML='';let n=0;
  if(F.kind!=='gen')MODS.filter(m=>!F.mod||m.id===F.mod).forEach(m=>{const es=m.exercises.filter(e=>!F.lvl||e.level==F.lvl);if(!es.length)return;const h=document.createElement('h2');h.textContent='Modul '+m.num+': '+m.short;ol.appendChild(h);es.forEach(e=>{const d=document.createElement('div');ol.appendChild(d);Exercise(e,d,m.id);n++})});
  if(F.kind!=='sem'){const ps=PROBLEMS.filter(p=>(!F.mod||T2M[p.topic]===F.mod)&&(!F.lvl||p.lvl==F.lvl)&&T2M[p.topic]!=='ekstra');if(ps.length){const h=document.createElement('h2');h.textContent='Oppgavegenerator';ol.appendChild(h)}let i=0;const more=()=>{ps.slice(i,i+10).forEach(p=>{const d=box();ol.appendChild(d);Problem(p,d)});i+=10;$('#more')?.remove();if(i<ps.length){const b=document.createElement('button');b.id='more';b.textContent='Vis flere ('+(ps.length-i)+')';b.onclick=more;ol.appendChild(b)}};more();n+=ps.length}
  $('#fn').textContent=n+' oppgaver'}list()};

/* trening + eksamensmodus */
let EXAM=null;
let DRILL=null;
const drillPool=(mm,lv)=>PROBLEMS.filter(p=>T2M[p.topic]!=='ekstra'&&(mm==='svak'||!mm||T2M[p.topic]===mm)&&(!lv||(lv==='12'?p.lvl<=2:lv==='34'?p.lvl>=3:p.lvl==+lv)));
function weakMods(){const r={};PROBLEMS.forEach(p=>{const k=T2M[p.topic];if(!MOD[k])return;const x=S.prob[p.id];r[k]=r[k]||{t:0,c:0};if(x){r[k].t+=x.t;r[k].c+=x.c}});return Object.entries(r).map(([k,v])=>({k,s:v.t?v.c/v.t:0.5,t:v.t})).sort((a,b)=>a.s-b.s||a.t-b.t).slice(0,4).map(x=>x.k)}
V.trening=()=>{if(EXAM&&!EXAM.done)return examRun();if(DRILL&&!DRILL.over)return drillRun();const t=today();if(S.drill.date!==t)S.drill={date:t,n:0,ok:0};const ui=S.ui.drill||{n:10,m:'',l:''};
 app.innerHTML=`<h1>Trening</h1><p class="lead">${PROBLEMS.filter(p=>T2M[p.topic]!=='ekstra').length} oppgavemaler som gir nye tall hver gang. Velg et sett, eller ta en prøve på tid.</p><div class="cards"><div class="card stat"><b>${S.drill.n}</b><span>oppgaver i dag</span></div><div class="card stat"><b>${S.drill.ok}</b><span>riktige i dag</span></div></div>
 <h2>Drill</h2><div class="filters"><label class="sel"><span>Antall oppgaver</span><select id="dk">${[5,10,15,20,30,50,100].map(n=>`<option ${n==ui.n?'selected':''}>${n}</option>`).join('')}</select></label>
 <label class="sel"><span>Modul</span><select id="dm"><option value="">Blandet, alle moduler</option><option value="svak" ${ui.m==='svak'?'selected':''}>Mine svakeste moduler</option>${MODS.map(m=>`<option value="${m.id}" ${ui.m===m.id?'selected':''}>${m.num}. ${esc(m.short)}</option>`).join('')}<option value="matte" ${ui.m==='matte'?'selected':''}>Matematiske verktøy</option></select></label>
 <label class="sel"><span>Nivå</span><select id="dl"><option value="">Alle nivåer</option><option value="12" ${ui.l==='12'?'selected':''}>Nivå 1–2</option><option value="34" ${ui.l==='34'?'selected':''}>Nivå 3–4</option>${[1,2,3,4].map(n=>`<option value="${n}" ${ui.l==n?'selected':''}>Bare nivå ${n}</option>`).join('')}</select></label>
 <button class="pri" id="dn">Start drill</button></div><p class="small" id="dinfo"></p>
 <h2>Prøve på tid</h2><div class="filters"><label class="sel"><span>Antall</span><select id="xn">${[4,6,8,10,12,15].map(n=>`<option ${n===6?'selected':''}>${n}</option>`).join('')}</select></label><label class="sel"><span>Tid</span><select id="xt"><option value="30">30 min</option><option value="60" selected>60 min</option><option value="120">2 timer</option><option value="180">3 timer</option></select></label><button class="pri" id="xg">Start prøven</button></div>
 ${S.hist.length?'<h3>Tidligere prøver og drill</h3><table class="t"><tr><th>Dato</th><th>Type</th><th>Resultat</th></tr>'+S.hist.slice(-10).reverse().map(e=>`<tr><td>${esc(e.d)}</td><td>${esc(e.n)}</td><td>${e.pct} %</td></tr>`).join('')+'</table>':''}`;
 const info=()=>{const mm=$('#dm').value,pool=drillPool(mm==='svak'?'':mm,$('#dl').value).filter(p=>mm!=='svak'||weakMods().includes(T2M[p.topic]));$('#dinfo').textContent=pool.length+' oppgavemaler passer'+(mm==='svak'?' (moduler: '+weakMods().map(k=>MOD[k].short).join(', ')+')':'')+'. Malene gjentas med nye tall hvis settet er større enn antall maler.'};['#dm','#dl'].forEach(x=>$(x).onchange=info);info();
 $('#dn').onclick=()=>{const n=+$('#dk').value,mm=$('#dm').value,lv=$('#dl').value;S.ui.drill={n,m:mm,l:lv};save();let pool=drillPool(mm==='svak'?'':mm,lv);if(mm==='svak'){const w=weakMods();pool=pool.filter(p=>w.includes(T2M[p.topic]))}if(!pool.length){$('#dinfo').textContent='Ingen oppgaver passer filteret.';return}
  const ids=[];let bag=[];while(ids.length<n){if(!bag.length)bag=shuffle(pool.map(p=>p.id));const id=bag.pop();if(ids[ids.length-1]!==id)ids.push(id)}
  DRILL={ids,i:0,res:[],over:false,name:'Drill '+n+(mm&&MOD[mm]?' · M'+MOD[mm].num:mm==='svak'?' · svakeste':'')};drillRun()};
 $('#xg').onclick=()=>{const n=+$('#xn').value,pools=MODS.map(m=>shuffle(PROBLEMS.filter(p=>T2M[p.topic]===m.id&&p.lvl>=2))).filter(x=>x.length),ids=[];let k=0;while(ids.length<n&&pools.some(x=>x.length)){const pl=pools[k++%pools.length];if(pl.length)ids.push(pl.pop().id)}startExam(shuffle(ids),+$('#xt').value,'Blandet prøve')}};
function drillRun(){const D=DRILL;if(D.i>=D.ids.length)return drillEnd();const p=PROBLEMS.find(q=>q.id===D.ids[D.i]);
 app.innerHTML=`<div class="timer"><b>${esc(D.name)}</b><span>Oppgave ${D.i+1} av ${D.ids.length} · ${D.res.filter(r=>r.ok).length} riktige</span><button class="ghost sm" id="dq">Avslutt</button></div><i class="bar" style="margin:10px 0"><i style="width:${Math.round(100*D.i/D.ids.length)}%"></i></i><div id="dr"></div><div class="btns"><button class="pri" id="dnx" disabled>Neste oppgave →</button><button class="ghost" id="dsk">Hopp over</button></div>`;
 const d=box();$('#dr').appendChild(d);Problem(p,d);let rec=null;
 d.querySelector('[data-a="check"]').addEventListener('click',()=>{const g=d.querySelector('.fb').textContent;if(!g||g.startsWith('Skriv'))return;const ok=g.startsWith('Riktig');if(!rec){rec={id:p.id,ok,help:!!d.querySelector('.help').innerHTML};D.res.push(rec);S.drill.n++;if(ok)S.drill.ok++;save()}else if(ok&&!rec.ok){rec.second=true}$('#dnx').disabled=false;$('#dnx').classList.toggle('pri',true)});
 d.querySelector('[data-a="full"]').addEventListener('click',()=>{if(!rec){rec={id:p.id,ok:false,shown:true};D.res.push(rec);S.drill.n++;save()}$('#dnx').disabled=false});
 $('#dnx').onclick=()=>{D.i++;drillRun();scrollTo(0,0)};$('#dsk').onclick=()=>{D.res.push({id:p.id,ok:false,skip:true});D.i++;drillRun()};$('#dq').onclick=()=>{D.ids=D.ids.slice(0,D.i);drillEnd()}}
function drillEnd(){const D=DRILL;D.over=true;const n=D.res.length,ok=D.res.filter(r=>r.ok).length,pct=n?Math.round(100*ok/n):0;if(n){S.hist.push({d:new Date().toLocaleDateString('nb-NO'),n:D.name,pct});save()}
 const by={};D.res.forEach(r=>{const p=PROBLEMS.find(q=>q.id===r.id),k=T2M[p.topic];by[k]=by[k]||{n:0,ok:0};by[k].n++;if(r.ok)by[k].ok++});const wrong=[...new Set(D.res.filter(r=>!r.ok).map(r=>r.id))];
 app.innerHTML=`<h1>Drill ferdig</h1><div class="cards"><div class="card stat"><b>${ok}<small> / ${n}</small></b><span>riktige på første forsøk</span></div><div class="card stat"><b>${pct} %</b><span>treffsikkerhet</span></div><div class="card stat"><b>${D.res.filter(r=>r.help).length}</b><span>med hint</span></div></div>
 <div class="card"><h2 style="margin-top:0">Per modul</h2>${Object.entries(by).sort((a,b)=>a[1].ok/a[1].n-b[1].ok/b[1].n).map(([k,v])=>`<div class="trow"><span>${MOD[k]?'Modul '+MOD[k].num+': '+esc(MOD[k].short):'Matematiske verktøy'}</span><i class="bar"><i style="width:${Math.round(100*v.ok/v.n)}%"></i></i><b>${v.ok}/${v.n}</b>${MOD[k]?`<a href="#${k}">Teori</a>`:'<a href="#matte">Teori</a>'}</div>`).join('')}</div>
 ${wrong.length?`<h2>Oppgaver du bommet på</h2><ul class="list">${wrong.map(id=>{const p=PROBLEMS.find(q=>q.id===id);return `<li>${esc(p.title)} <span class="small">${LV[p.lvl]} · ${esc(TNAME[p.topic]||'')}</span></li>`}).join('')}</ul>`:''}
 <div class="btns">${wrong.length?'<button class="pri" id="dw">Øv på de samme typene igjen (nye tall)</button>':''}<button id="dn2">Ny drill</button></div>`;
 if(wrong.length)$('#dw').onclick=()=>{DRILL={ids:shuffle(wrong),i:0,res:[],over:false,name:'Repetisjon av feil'};drillRun()};$('#dn2').onclick=()=>{DRILL=null;V.trening()};scrollTo(0,0)}
function startExam(ids,min,name){EXAM={ids,name,end:Date.now()+min*6e4,done:false};location.hash='trening';examRun()}
function examRun(){const E=EXAM;app.innerHTML=`<div class="timer"><b>${esc(E.name)}</b><span id="clock"></span><button class="pri" id="xs">Lever</button></div><div id="xl"></div>`;const xl=$('#xl');
 E.c=E.ids.map((id,i)=>{const p=PROBLEMS.find(q=>q.id===id),d=box(),h=document.createElement('h2');h.textContent='Oppgave '+(i+1);xl.appendChild(h);xl.appendChild(d);return Problem(p,d,'exam',E.P?E.P[i]:undefined)});E.P=E.c.map(c=>c.S.P);
 if(/github\.io$/.test(location.hostname))$('#homeLink').hidden=false;
const tick=()=>{if(!EXAM||EXAM.done||!$('#clock')){clearInterval(E.iv);return}const s=Math.max(0,Math.round((E.end-Date.now())/1000));$('#clock').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+' igjen';$('#clock').classList.toggle('late',s<300);if(!s)submit()};clearInterval(E.iv);E.iv=setInterval(tick,1000);tick();$('#xs').onclick=submit}
function submit(){const E=EXAM;if(!E||E.done)return;E.done=true;clearInterval(E.iv);let pts=0,max=0;const by={};E.c.forEach(c=>{const g=c.grade(),w=c.p.lvl,mm=MOD[T2M[c.p.topic]];max+=w;if(g.ok)pts+=w;const k=mm?mm.id:'x';by[k]=by[k]||{p:0,m:0};by[k].m+=w;if(g.ok)by[k].p+=w;c.reveal()});
 const pct=Math.round(100*pts/max);S.hist.push({d:new Date().toLocaleDateString('nb-NO'),n:E.name,pct});save();
 const r=document.createElement('div');r.className='card';r.innerHTML=`<h2 style="margin-top:0">Resultat: ${pts} av ${max} poeng (${pct} %)</h2><h3>Moduler, svakest først</h3>${Object.entries(by).sort((a,b)=>a[1].p/a[1].m-b[1].p/b[1].m).map(([k,v])=>`<div class="trow"><span>${MOD[k]?esc('Modul '+MOD[k].num+': '+MOD[k].short):'Annet'}</span><i class="bar"><i style="width:${Math.round(100*v.p/v.m)}%"></i></i><b>${Math.round(100*v.p/v.m)} %</b>${MOD[k]?`<a href="#${k}">Repeter</a>`:''}</div>`).join('')}<p><button class="pri" id="xa">Ny prøve</button></p>`;
 $('#xl').before(r);$('.timer').remove();$('#xa').onclick=()=>{EXAM=null;V.trening()};scrollTo(0,0)}

V.eksamen=()=>{const tasks=examTasks(),cnt={};tasks.forEach(t=>t.mods.forEach(m=>cnt[m]=(cnt[m]||0)+1));
 app.innerHTML=`<h1>Tidligere eksamener</h1><p class="lead">Alle ECON2220-eksamener med lenker til UiO. Relevans følger kursets egen liste i Canvas. Oppgavene er gjengitt kort i egne ord, og løsningsskissene er ikke UiOs sensorveiledning.</p>
 <div class="two"><div class="card"><h2 style="margin-top:0">Hva kommer på eksamen?</h2><p class="small">Antall eksamensoppgaver (V23–V26) som bruker hver modul.</p>${MODS.map(m=>`<div class="trow"><span><a href="#${m.id}">${m.num}. ${esc(m.short)}</a></span><i class="bar"><i style="width:${Math.round(100*(cnt[m.id]||0)/Math.max(...Object.values(cnt)))}%"></i></i><b>${cnt[m.id]||0}</b><span></span></div>`).join('')}</div><div class="card">${M.examTips}</div></div>
 ${M.exams.map(e=>`<div class="card" style="margin:14px 0"><h2 style="margin-top:0">${esc(e.label)}</h2><p class="small">Relevant: ${esc(e.rel)} · <a href="${e.src}" target="_blank" rel="noopener">Oppgave (PDF)</a> · <a href="${e.sens}" target="_blank" rel="noopener">Sensorveiledning (PDF)</a></p>
 ${e.tasks.map(t=>`<div class="etask"><b>Oppgave ${t.n}${t.w?' ('+t.w+')':''}: ${t.title}</b> ${t.mods.map(k=>`<a class="chip" href="#${k}">M${MOD[k].num}</a>`).join('')}<p>${t.desc}</p>${t.sol?`<details><summary>Løsningsskisse (ikke offisiell)</summary><p>${t.sol}</p></details>`:''}${t.mods.length?`<label class="chk"><input type="checkbox" data-x="${t.id}" ${S.exams[t.id]?'checked':''}> Løst selvstendig</label>`:''}</div>`).join('')}</div>`).join('')}`;
 math(app);app.querySelectorAll('[data-x]').forEach(c=>c.onchange=()=>{S.exams[c.dataset.x]=c.checked;save()})};

V.repetisjon=()=>{const due=dueList(),t=today();app.innerHTML=`<h1>Repetisjon</h1><p class="lead">Moduler kommer tilbake med økende mellomrom: påbegynte etter 2 dager, beherskede etter 3, 7, 14 og 30 dager. Moduler merket vanskelig kommer dobbelt så ofte.</p>
 <h2>Forfaller nå</h2>${due.length?due.map(d=>`<div class="card" style="margin:10px 0"><b><a href="#${d.m.id}">Modul ${d.m.num}: ${esc(d.m.title)}</a></b> <span class="small">${STATUS[mstate(d.m.id).status]} · sist ${nbDate(mstate(d.m.id).last)}</span><p class="small">Gjør kunnskapstesten og sjekklisten, og to oppgaver du ikke har løst før.</p><button data-r="${d.m.id}">Repetert i dag</button></div>`).join(''):'<p class="small">Ingenting forfaller nå.</p>'}
 <h2>Alle moduler</h2><table class="t"><tr><th>Modul</th><th>Status</th><th>Sist</th><th>Repetisjoner</th><th>Kunnskapstest</th></tr>${MODS.map(m=>{const s=mstate(m.id);return `<tr><td><a href="#${m.id}">${m.num}. ${esc(m.short)}</a>${s.hard?' <span class="chip warn">vanskelig</span>':''}</td><td>${STATUS[s.status]}</td><td>${s.last?nbDate(s.last):'–'}</td><td>${s.reps||0}</td><td>${S.quiz[m.id]?S.quiz[m.id].s+'/'+m.quiz.length:'–'}</td></tr>`}).join('')}</table>`;
 app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const s=mstate(b.dataset.r);s.reps=(s.reps||0)+1;s.last=t;save();V.repetisjon()})};

V.progresjon=()=>{const bt={};PROBLEMS.forEach(p=>{const k=T2M[p.topic];if(!MOD[k])return;bt[k]=bt[k]||{n:0,ok:0};bt[k].n++;if(S.prob[p.id]?.last)bt[k].ok++});
 app.innerHTML=`<h1>Progresjon</h1><p class="small" id="st2">Lagring: ${esc(storeMode)}.</p><div class="cards"><div class="card stat"><b>${progress()} %</b><span>samlet mestring</span></div><div class="card stat"><b>${exDone()}/${exTotal()}</b><span>moduloppgaver</span></div><div class="card stat"><b>${examDone()}/${examTasks().length}</b><span>eksamensoppgaver</span></div><div class="card stat"><b>${S.hist.length}</b><span>prøver levert</span></div></div>
 <h2>Mestring per modul</h2>${MODS.map(m=>{const ms=mastery(m),pc=Math.round(100*ms.M);return `<div class="trow"><span><a href="#${m.id}">${m.num}. ${esc(m.short)}</a></span><i class="bar"><i style="width:${pc}%"></i></i><b>${pc} %</b><span class="small">${GN[ms.g]}</span></div><div class="small" style="margin:-4px 0 8px">pensumkart ${Math.round(100*ms.P)} % · forståelse ${Math.round(100*ms.Q)} % · oppgaver ${Math.round(100*ms.O)} %</div>`}).join('')}
 <p class="small"><a href="#dashboard">Pensumkartet og oppgavene per modul ligger på dashbordet.</a></p>
 <h2>Sikkerhetskopi</h2><p class="small">Kopier teksten for å flytte fremdriften til en annen nettleser, eller lim inn en kopi og trykk «Gjenopprett».</p><textarea id="bk">${esc(JSON.stringify(S))}</textarea><div class="btns"><button id="bc">Kopier</button><button id="bi">Gjenopprett fra teksten</button><button class="ghost" id="br">Nullstill alt</button></div><p id="bm" class="small"></p>`;
 $('#bc').onclick=async()=>{try{await navigator.clipboard.writeText($('#bk').value);$('#bm').textContent='Kopiert.'}catch(e){$('#bk').select();$('#bm').textContent='Merk teksten og kopier manuelt.'}};
 $('#bi').onclick=()=>{try{const r=JSON.parse($('#bk').value);if(!r.mods)throw 0;S=Object.assign(S,r);save();$('#bm').textContent='Gjenopprettet.'}catch(e){$('#bm').textContent='Teksten kunne ikke leses.'}};
 $('#br').onclick=()=>{$('#bm').innerHTML='Sikker? <button id="by" class="sm">Ja, nullstill</button>';$('#by').onclick=()=>{S={ts:0,sec:{},mods:{},plan:{},prob:{},ex:{},exams:{},hist:[],stars:{},drill:{},quiz:{},notes:{},ui:{}};save();V.progresjon()}}};

V.begreper=()=>{app.innerHTML=`<h1>Begreper og formler</h1><div class="filters"><label class="sel grow"><span>Søk</span><input id="q" type="search" placeholder="f.eks. Slutsky, MSB, Pigou, grunnrente"></label></div><h2>Formelsamling</h2><div id="fo" class="fgrid"></div><h2>Begreper</h2><dl id="be" class="terms"></dl>`;
 const draw=()=>{const q=$('#q').value.toLowerCase(),mm=k=>MOD[T2M[k]];
  $('#fo').innerHTML=M.formulas.filter(x=>!q||(x.n+' '+x.i+' '+x.s+' '+x.f).toLowerCase().includes(q)).map(x=>`<div class="card"><h3 style="margin-top:0">${x.n}</h3><div class="fm">\\[${x.f}\\]</div>${x.s?`<p class="small"><b>Symboler:</b> ${x.s}</p>`:''}${x.c?`<p class="small"><b>Forutsetninger:</b> ${x.c}</p>`:''}${x.i?`<p><b>Tolkning:</b> ${x.i}</p>`:''}${x.e?`<p class="small"><b>Eksempel:</b> ${x.e}</p>`:''}${mm(x.m)?`<a class="chip" href="#${mm(x.m).id}">Modul ${mm(x.m).num}</a>`:''}</div>`).join('');
  $('#be').innerHTML=M.terms.slice().sort((a,b)=>a[0].localeCompare(b[0],'nb')).filter(t=>!q||(t[0]+' '+t[2]).toLowerCase().includes(q)).map(t=>`<div><dt>${t[0]}</dt><dd>${t[2]} ${mm(t[1])?`<a class="chip" href="#${mm(t[1]).id}">M${mm(t[1]).num}</a>`:''}</dd></div>`).join('');math(app)};$('#q').oninput=draw;draw()};

V.notater=()=>{const st=Object.entries(S.stars);app.innerHTML=`<h1>Notater og stjerner</h1><h2>Stjernemerket</h2>${st.length?'<ul class="list">'+st.map(([k,v])=>`<li>${k.startsWith('mod:')?`<a href="#${k.slice(4)}">${esc(v)}</a>`:esc(v)}</li>`).join('')+'</ul>':'<p class="small">Ingen stjerner ennå. Trykk ☆ på en modul eller oppgave.</p>'}
 <h2>Notater per modul</h2>${MODS.map(m=>`<h3><a href="#${m.id}">Modul ${m.num}: ${esc(m.short)}</a></h3><textarea data-n="${m.id}" placeholder="Notater …">${esc(S.notes[m.id]||'')}</textarea>`).join('')}`;
 app.querySelectorAll('[data-n]').forEach(t=>{let h;t.oninput=()=>{clearTimeout(h);h=setTimeout(()=>{S.notes[t.dataset.n]=t.value;save()},600)}})};

V.kilder=()=>{const s=M.sources;app.innerHTML=`<h1>Kilder og kartlegging</h1><p class="lead">Hva plattformen bygger på, og hva den ikke har sett.</p>
 <div class="card"><h2 style="margin-top:0">Emnet</h2><p><b>ECON2220 – Mikroøkonomi 2</b> (det tidligere ECON2200 er nedlagt). Eksamen: 3 timer skriftlig, karakter A–F, én obligatorisk oppgave må være godkjent. Pensum: Varian & Melitz, <i>Intermediate Microeconomics with Calculus</i>, kapitlene i forelesningsplanen, GL-notatet og forelesningsslides. Spillteori, asymmetrisk informasjon, auksjoner og nyttekostnadsanalyse ble tatt ut fra V2023.</p></div>
 <div class="two"><div class="card"><h2 style="margin-top:0">Canvas (ECON2220 V25 og V26)</h2><ul>${s.canvas.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul><p class="small">Innholdet er omskrevet og brukt som grunnlag. Originalfilene ligger i Canvas.</p></div>
 <div class="card"><h2 style="margin-top:0">Ikke brukt eller ikke lest</h2><ul>${s.notread.map(x=>'<li>'+esc(x)+'</li>').join('')}</ul></div></div>
 <div class="card" style="margin-top:14px"><h2 style="margin-top:0">UiO-sider</h2><ul>${s.uio.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul></div>`};

/* ---------- chat med Claude ---------- */
let chatLog=[];
let SM;const getSample=async()=>{if(SM!==undefined)return SM;try{SM=window.claude?.use?await window.claude.use('sample'):null}catch(e){SM=null}return SM};
async function openChat(prefill){const c=$('#chat');c.classList.add('open');$('#fab').style.display='none';if(prefill)$('#cin').value=prefill;$('#cin').focus();const sm=await getSample();if(!sm){$('#clog').innerHTML='<p class="small">Her på nettsiden er ikke Claude koblet til. Skriv eller rediger spørsmålet nedenfor og trykk «Kopier og åpne claude.ai». Da kopieres spørsmålet sammen med et utdrag av siden du er på, og du kan lime det inn i en ny chat.</p>';$('#cf button').textContent='Kopier og åpne claude.ai'}}
async function sendChat(){const sm=await getSample(),inp=$('#cin'),t=inp.value.trim();if(!t)return;if(!sm){const txt='Jeg tar ECON2220 Mikroøkonomi 2 ved UiO (Varian, begrepene MSB, MTSB, MTB). Svar på norsk, gi hint før fasit.\n\nSpørsmål: '+t+'\n\nUtdrag fra siden jeg ser på:\n'+(app.innerText||'').slice(0,2000);try{await navigator.clipboard.writeText(txt);$('#clog').insertAdjacentHTML('beforeend','<p class="good small">Kopiert. Lim inn i chatten som åpnes.</p>')}catch(e){$('#clog').insertAdjacentHTML('beforeend','<p class="bad small">Kunne ikke kopiere automatisk. Merk og kopier teksten i feltet.</p>');inp.value=txt;return}window.open('https://claude.ai/new','_blank','noopener');return}inp.value='';chatLog.push({role:'user',content:t});drawChat();const ctx=(app.innerText||'').slice(0,2500);
 const sys=`Du er en tålmodig læringsassistent for emnet ECON2220 Mikroøkonomi 2 ved UiO (lærebok Varian, kurset bruker MSB, MTSB og MTB). Svar på norsk bokmål, kort og presist. Bruk matematikk med \\( \\) og \\[ \\]. Gi hint før fasit når studenten jobber med en oppgave, og forklar den økonomiske intuisjonen. Si fra hvis du er usikker. Studenten ser nå denne siden (utdrag):\n---\n${ctx}\n---`;
 const msgs=chatLog.slice(-10).map((m,i)=>i===0&&m.role==='user'?{role:'user',content:sys+'\n\nSpørsmål: '+m.content}:m);if(msgs[0].role!=='user')msgs.shift();
 const ai={role:'assistant',content:'Tenker …'};chatLog.push(ai);drawChat();
 try{await sm(msgs,{cache:false,onText:({text})=>{ai.content=text;drawChat()}})}catch(e){ai.content=e.code==='rate_limited'?'For mange spørsmål akkurat nå. Prøv igjen om litt.':'Kunne ikke få svar ('+(e.message||e.code||'feil')+').'}drawChat()}
function drawChat(){const l=$('#clog');l.innerHTML=chatLog.map(m=>`<div class="msg ${m.role==='user'?'me':'ai'}">${esc(m.content).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>')}</div>`).join('');math(l);l.scrollTop=l.scrollHeight}

/* ---------- ruter ---------- */
const NAV=[['dashboard','Dashboard'],['plan','Studieplan'],['moduler','Pensum og moduler'],['matte','Matematisk fundament'],['modeller','Økonomiske modeller'],['oppgaver','Oppgaver'],['trening','Trening'],['eksamen','Tidligere eksamener'],['repetisjon','Repetisjon'],['progresjon','Progresjon'],['begreper','Begreper og formler']];
$('#side').innerHTML=NAV.map(([k,t],i)=>`<a href="#${k}" data-k="${k}"><i>${i+1}</i>${t}</a>`).join('')+'<a href="#notater" data-k="notater"><i>★</i>Notater og stjerner</a><hr>'+MODS.map(m=>`<a href="#${m.id}" data-k="${m.id}"><i>M${m.num}</i>${esc(m.short)}</a>`).join('')+'<hr><a href="#kilder" data-k="kilder"><i>ⓘ</i>Kilder og kartlegging</a><p class="store" id="store">Lagring: '+storeMode+'</p>';
function route(){const h=(location.hash||'#dashboard').slice(1);document.querySelectorAll('#side a').forEach(a=>a.classList.toggle('on',a.dataset.k===h||(h.startsWith('lab-')&&a.dataset.k==='modeller')));$('#side').classList.remove('open');
 if(MOD[h])moduleView(h);else if(h.startsWith('lab-'))labView(h.slice(4));else(V[h]||V.dashboard)();if(!(h==='trening'&&EXAM&&!EXAM.done))scrollTo(0,0)}
const tick=()=>{const d=Math.ceil((new Date(M.exam.date)-new Date())/864e5);$('#cnt').innerHTML=d>0?`Eksamen ti. 18. mai 2027 kl. 15–18 · <b>${d} dager</b> igjen`:'Eksamen er gjennomført';};tick();setInterval(tick,36e5);
$('#burger').onclick=()=>$('#side').classList.toggle('open');$('#chatb').onclick=()=>openChat();$('#fab').onclick=()=>openChat();$('#cx').onclick=()=>{$('#chat').classList.remove('open');$('#fab').style.display=''};
$('#cf').onsubmit=e=>{e.preventDefault();sendChat()};$('#cin').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendChat()}});
window.MAPP={get S(){return S},save:()=>save(),route:()=>route(),MOD,TABS,getSample,math:el=>math(el)};addEventListener('hashchange',route);const boot=()=>{if(window.renderMathInElement)route();else setTimeout(boot,80)};boot();
}
