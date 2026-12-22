/* Randkommentarer som i Word: marker tekst, skriv kommentar, vis alle i et sidepanel til høyre. */
(function(){
const A=window.MAPP;if(!A)return;const MOD=A.MOD,TABS=A.TABS,save=A.save,route=A.route,mathEl=el=>{try{A.math(el)}catch(e){}};
const app=document.getElementById('app'),wrap=document.querySelector('.wrap');
if(!Array.isArray(A.S.cm))A.S.cm=[];
const cms=()=>{if(!Array.isArray(A.S.cm))A.S.cm=[];return A.S.cm};
const OPEN='mikro2-cm-open';
let open=false,filter='page',pending=null,editing=null,active=null,obs=null,busy=false,refT=null;
try{open=localStorage.getItem(OPEN)==='1'}catch(e){}
const h=(t)=>String(t??'').replace(/\u200b/g,'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wide=()=>matchMedia('(min-width:1100px)').matches;
function page(){const k=(location.hash||'#dashboard').slice(1);if(MOD[k])return k+':'+(A.S.ui['tab-'+k]||'oversikt');return k}
function pageLabel(p){const [k,t]=p.split(':');if(MOD[k]){const tl=(TABS.find(x=>x[0]===t)||[,t])[1];return 'Modul '+MOD[k].num+': '+MOD[k].short+' · '+tl}
 const a=document.querySelector(`#side a[data-k="${k}"]`);return a?a.textContent.trim():k}
function go(p,cid){const [k,t]=p.split(':');if(MOD[k]&&t){A.S.ui['tab-'+k]=t;save()}active=cid;filter='page';
 if((location.hash||'').slice(1)===k){route()}else location.hash=k;setTimeout(()=>focusMark(cid),500)}
function fmt(ts){try{return new Date(ts).toLocaleString('nb-NO',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}catch(e){return ''}}

/* ---------- tekstindeks over siden (uten MathML-kopien av KaTeX, figurer og knapper) ---------- */
function walk(){const nodes=[];let txt='';
 const tw=document.createTreeWalker(app,NodeFilter.SHOW_TEXT,{acceptNode(n){const p=n.parentElement;if(!p||p.closest('.katex-mathml,svg,script,style,textarea,button,select,option,.cmui'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT}});
 let n;while((n=tw.nextNode())){nodes.push({n,s:txt.length});txt+=n.nodeValue}
 return{nodes,txt}}
function rangeToOffsets(r){const{nodes,txt}=walk();let a=-1,b=-1;
 for(const o of nodes){if(!r.intersectsNode(o.n))continue;const L=o.n.nodeValue.length;
  const st=o.n===r.startContainer?o.s+r.startOffset:o.s, en=o.n===r.endContainer?o.s+r.endOffset:o.s+L;
  if(a<0)a=st;b=en}
 if(a<0||b<=a)return null;
 while(a<b&&/\s/.test(txt[a]))a++;while(b>a&&/\s/.test(txt[b-1]))b--;
 if(b<=a)return null;return{a,b,txt}}
function locate(c,idx){const{txt}=idx;let best=-1,bs=-1,i=txt.indexOf(c.quote);
 while(i>=0){let s=0;const pre=txt.slice(Math.max(0,i-c.pre.length),i),suf=txt.slice(i+c.quote.length,i+c.quote.length+c.suf.length);
  for(let k=1;k<=Math.min(pre.length,c.pre.length)&&pre[pre.length-k]===c.pre[c.pre.length-k];k++)s++;
  for(let k=0;k<Math.min(suf.length,c.suf.length)&&suf[k]===c.suf[k];k++)s++;
  if(s>bs){bs=s;best=i}i=txt.indexOf(c.quote,i+1)}
 return best}
function wrapRange(idx,a,b,cid){const segs=[];
 for(const o of idx.nodes){const L=o.n.nodeValue.length;if(o.s+L<=a||o.s>=b)continue;const s=Math.max(0,a-o.s),e=Math.min(L,b-o.s);if(e>s&&o.n.nodeValue.slice(s,e).trim())segs.push([o.n,s,e])}
 segs.forEach(([n,s,e])=>{const r=document.createRange();r.setStart(n,s);r.setEnd(n,e);const m=document.createElement('mark');m.className='cmk';m.dataset.cid=cid;try{r.surroundContents(m)}catch(x){}})}
function unwrapAll(){app.querySelectorAll('mark.cmk').forEach(m=>{const p=m.parentNode;while(m.firstChild)p.insertBefore(m.firstChild,m);p.removeChild(m);p.normalize()})}

/* ---------- UI ---------- */
const btn=document.createElement('button');btn.id='cmb';btn.className='cmbtn';btn.type='button';
document.getElementById('chatb').before(btn);
const panel=document.createElement('aside');panel.id='cmp';panel.className='cmp cmui';panel.setAttribute('aria-label','Kommentarer');
panel.innerHTML=`<div class="cmh"><b>Kommentarer</b><div class="cmf"><button type="button" data-f="page">Denne siden</button><button type="button" data-f="all">Alle</button></div><button type="button" class="sm ghost" id="cmx" aria-label="Skjul kommentarer">✕</button></div><p class="small cmtip">Marker tekst på siden og trykk <b>Kommenter</b> (eller Ctrl+Alt+M).</p><div class="cml" id="cml"></div>`;
wrap.appendChild(panel);
const add=document.createElement('button');add.id='cmadd';add.className='cmadd cmui';add.type='button';add.textContent='💬 Kommenter ▾';add.hidden=true;document.body.appendChild(add);
const menu=document.createElement('div');menu.className='cmmenu cmui';menu.hidden=true;menu.innerHTML='<button type="button" data-k="own"><b>✎ Egen kommentar</b><span>Et notat til deg selv</span></button><button type="button" data-k="claude"><b>✦ Spør Claude om dette</b><span>Svaret lagres under kommentaren</span></button>';document.body.appendChild(menu);
const list=panel.querySelector('#cml');

function setOpen(v){open=v;try{localStorage.setItem(OPEN,v?'1':'0')}catch(e){}document.body.classList.toggle('cm-open',v);render()}
btn.onclick=()=>setOpen(!open);panel.querySelector('#cmx').onclick=()=>setOpen(false);
panel.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{filter=b.dataset.f;render()});

function updBtn(){const p=page(),n=cms().filter(c=>c.page===p).length,N=cms().length;
 btn.setAttribute('aria-label',(open?'Skjul':'Vis')+' kommentarer');btn.innerHTML=`<span class="cmlbl">${open?'Skjul':'Vis'} kommentarer</span><span class="cmico" aria-hidden="true">💬</span>`+(n?` <span class="cmcount">${n}</span>`:(N&&!open?` <span class="cmcount dim">${N}</span>`:''));
 btn.title=n?`${n} kommentarer på denne siden, ${N} totalt`:`${N} kommentarer totalt`}

function card(c,isNew){const ed=isNew||editing===c.id;
 return `<div class="cmc${active===c.id?' on':''}${c._orphan?' orphan':''}" data-cid="${h(c.id)}">
 ${c.quote?`<div class="cmq">«${h(c.quote.length>140?c.quote.slice(0,140)+'…':c.quote)}»</div>`:''}
 ${c._orphan?'<div class="small cmw">Finner ikke den markerte teksten på siden lenger.</div>':''}
 ${c.kind==='claude'?'<div class="cmkind">✦ Spørsmål til Claude</div>':''}
 ${ed?`<textarea class="cme" placeholder="${c.kind==='claude'?'Hva lurer du på? (tomt = «Forklar dette grundigere»)':'Skriv kommentaren …'}">${h(isNew?'':c.text)}</textarea><div class="cma"><button type="button" class="sm pri" data-a="ok">${isNew&&c.kind==='claude'?'Send til Claude':'Lagre'}</button><button type="button" class="sm ghost" data-a="no">Avbryt</button></div>`
 :`<div class="cmt">${h(c.text).replace(/\n/g,'<br>')}</div><div class="cmm"><span>${fmt(c.ts)}${c.ed?' · endret':''}</span><button type="button" class="sm ghost" data-a="ed">Rediger</button><button type="button" class="sm ghost" data-a="del">Slett</button></div>`}
 ${!ed?aiBox(c):''}
 </div>`}
function aiBox(c){const t=aiTemp[c.id];
 if(t)return `<div class="cmai"><div class="cmaih">✦ Claude</div><div class="cmait">${t.html}</div></div>`;
 if(c.ai&&c.ai.text)return `<div class="cmai"><div class="cmaih">✦ Claude <span>${fmt(c.ai.ts)}</span></div><div class="cmait">${md(c.ai.text)}</div><div class="cmm"><span></span><button type="button" class="sm ghost" data-a="ask">Spør på nytt</button><button type="button" class="sm ghost" data-a="aidel">Fjern svar</button></div></div>`;
 return `<div class="cmm cmaskrow"><button type="button" class="sm ghost cmask" data-a="ask">✦ Spør Claude om dette</button></div>`}
const md=t=>h(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
const aiTemp={};

function render(){updBtn();document.body.classList.toggle('cm-open',open);if(!open){list.innerHTML='';return}
 panel.querySelectorAll('[data-f]').forEach(b=>b.classList.toggle('on',b.dataset.f===filter));
 panel.classList.toggle('all',filter==='all');
 if(filter==='all'){const groups={};cms().forEach(c=>(groups[c.page]=groups[c.page]||[]).push(c));
  const ks=Object.keys(groups);
  list.innerHTML=ks.length?ks.map(p=>`<div class="cmg"><a href="#" data-go="${h(p)}">${h(pageLabel(p))}</a> <span class="small">(${groups[p].length})</span>${groups[p].map(c=>`<div class="cmc cmli" data-go="${h(p)}" data-cid="${h(c.id)}"><div class="cmq">«${h(c.quote.length>90?c.quote.slice(0,90)+'…':c.quote)}»</div><div class="cmt">${c.kind==='claude'?'✦ ':''}${h(c.text).replace(/\n/g,'<br>')}</div><div class="cmm"><span>${fmt(c.ts)}${c.ai?' · ✦ Claude har svart':''}</span></div></div>`).join('')}</div>`).join(''):'<p class="small">Ingen kommentarer ennå.</p>';
  list.style.height='';
  list.querySelectorAll('[data-go]').forEach(el=>el.onclick=e=>{e.preventDefault();go(el.dataset.go,el.dataset.cid)});return}
 const p=page(),mine=cms().filter(c=>c.page===p);
 const items=mine.map(c=>({c,isNew:false}));if(pending&&pending.page===p)items.push({c:pending,isNew:true});
 list.innerHTML=items.length?items.map(x=>card(x.c,x.isNew)).join(''):'<p class="small cmempty">Ingen kommentarer på denne siden.</p>';
 wire();list.querySelectorAll('.cmait').forEach(mathEl);layout();
 const ta=list.querySelector('.cmc textarea');if(ta&&(pending||editing))setTimeout(()=>ta.focus({preventScroll:true}),30)}

function wire(){list.querySelectorAll('.cmc').forEach(el=>{const id=el.dataset.cid;
 el.onmouseenter=()=>hl(id,true);el.onmouseleave=()=>hl(id,false);
 el.onclick=e=>{if(e.target.closest('button,textarea'))return;active=id;list.querySelectorAll('.cmc').forEach(x=>x.classList.toggle('on',x.dataset.cid===id));focusMark(id,true)};
 el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a,ta=el.querySelector('textarea');
  if(a==='ok'){let t=ta.value.trim();if(!t&&pending&&pending.id===id&&pending.kind==='claude')t='Forklar dette grundigere.';if(!t){ta.focus();return}
   if(pending&&pending.id===id){const c=pending;c.text=t;c.ts=Date.now();delete c._y;cms().push(c);pending=null;active=id;if(c.kind==='claude'){save();refresh();ask(c);return}}
   else{const c=cms().find(x=>x.id===id);if(c){c.text=t;c.ed=Date.now()}editing=null}
   save();refresh();return}
  if(a==='no'){if(pending&&pending.id===id)pending=null;editing=null;refresh();return}
  if(a==='ed'){editing=id;render();return}
  if(a==='ask'){const c=cms().find(x=>x.id===id);if(c)ask(c);return}
  if(a==='aidel'){const c=cms().find(x=>x.id===id);if(c){delete c.ai;save();render()}return}
  if(a==='del'){if(b.dataset.sure){A.S.cm=cms().filter(x=>x.id!==id);save();refresh()}else{b.dataset.sure=1;b.textContent='Slett?';b.classList.add('warn');setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent='Slett';b.classList.remove('warn')}},3000)}}
 });
 const ta=el.querySelector('textarea');if(ta)ta.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();el.querySelector('[data-a=ok]').click()}if(e.key==='Escape')el.querySelector('[data-a=no]').click()};
})}

function hl(id,on){app.querySelectorAll(`mark.cmk[data-cid="${CSS.escape(id)}"]`).forEach(m=>m.classList.toggle('hot',on))}
function visibleAnchor(el){while(el&&el!==app&&!el.getClientRects().length)el=el.parentElement;
 const d=el&&el.closest&&el.closest('details:not([open])');if(d){const s=d.querySelector('summary');if(s)return s}return el}
function anchorFor(id){const m=app.querySelector(`mark.cmk[data-cid="${CSS.escape(id)}"]`);return m?visibleAnchor(m):null}
function focusMark(id,flash){const a=anchorFor(id);if(!a)return;
 const m=app.querySelector(`mark.cmk[data-cid="${CSS.escape(id)}"]`);let d=m&&m.closest('details:not([open])');while(d){d.open=true;d=d.parentElement&&d.parentElement.closest('details:not([open])')}
 const t=anchorFor(id);if(t)t.scrollIntoView({block:'center',behavior:'smooth'});
 if(flash!==false){hl(id,true);setTimeout(()=>hl(id,false),1400)}
 if(open){list.querySelectorAll('.cmc').forEach(x=>x.classList.toggle('on',x.dataset.cid===id));setTimeout(layout,350)}}

/* Plassér kortene ved siden av markeringen (bred skjerm), ellers som liste */
function layout(){if(!open||filter!=='page')return;const cards=[...list.querySelectorAll('.cmc')];
 if(!wide()){list.style.height='';cards.forEach(c=>{c.style.position='';c.style.top=''});return}
 const base=list.getBoundingClientRect().top;
 const pos=cards.map(el=>{const id=el.dataset.cid;let y=null;
  const a=anchorFor(id);if(a){y=a.getBoundingClientRect().top-base}
  return{el,y}});
 const placed=pos.filter(p=>p.y!=null).sort((a,b)=>a.y-b.y),rest=pos.filter(p=>p.y==null);
 let bottom=0;const act=placed.findIndex(p=>p.el.classList.contains('on'));
 placed.forEach(p=>{p.el.style.position='absolute';p.el.style.top='0px'});
 placed.forEach(p=>{const y=Math.max(p.y,bottom);p.el.style.top=y+'px';bottom=y+p.el.offsetHeight+10});
 rest.forEach(p=>{p.el.style.position='absolute';p.el.style.top=bottom+'px';bottom+=p.el.offsetHeight+10});
 list.style.height=bottom+'px'}

/* Bruk markeringene på siden på nytt etter hver endring av innholdet */
function apply(){const p=page();busy=true;if(obs)obs.disconnect();
 unwrapAll();
 cms().filter(c=>c.page===p).forEach(c=>{const idx=walk();const i=locate(c,idx);c._orphan=i<0;if(i>=0)wrapRange(idx,i,i+c.quote.length,c.id)});
 if(pending&&pending.page===p){const idx=walk();const i=locate(pending,idx);if(i>=0)wrapRange(idx,i,i+pending.quote.length,pending.id)}
 app.querySelectorAll('mark.cmk').forEach(m=>{m.onclick=e=>{const id=m.dataset.cid;active=id;if(!open)setOpen(true);else render();focusMark(id,true)};
  m.onmouseenter=()=>{const c=list.querySelector(`.cmc[data-cid="${CSS.escape(m.dataset.cid)}"]`);if(c)c.classList.add('hot')};
  m.onmouseleave=()=>list.querySelectorAll('.cmc.hot').forEach(c=>c.classList.remove('hot'))});
 busy=false;observe()}
function refresh(){apply();render()}
function observe(){if(!obs)obs=new MutationObserver(()=>{if(busy)return;clearTimeout(refT);refT=setTimeout(()=>{if(lastPage!==page()){pending=null;editing=null;lastPage=page()}refresh()},200)});
 obs.observe(app,{childList:true,subtree:true})}
let lastPage=page();

/* Ny kommentar fra markert tekst */
let sel=null;
function onSel(){const s=getSelection();if(!s||s.isCollapsed||!s.rangeCount){if(!menu.contains(document.activeElement)){add.hidden=true;menu.hidden=true;sel=null}return}
 const r=s.getRangeAt(0);if(!app.contains(r.commonAncestorContainer)||(r.commonAncestorContainer.nodeType===1&&r.commonAncestorContainer.closest&&r.commonAncestorContainer.closest('.cmui,textarea,input'))){add.hidden=true;sel=null;return}
 const o=rangeToOffsets(r);if(!o||o.b-o.a<1){add.hidden=true;sel=null;return}
 sel={o,rect:r.getBoundingClientRect()};const rc=sel.rect;add.hidden=false;
 const x=Math.min(innerWidth-add.offsetWidth-8,Math.max(8,rc.left+rc.width/2-add.offsetWidth/2));
 let y=rc.top-add.offsetHeight-8;if(y<70)y=rc.bottom+8;add.style.left=x+'px';add.style.top=y+'px'}
let selT;const onSC=()=>{clearTimeout(selT);selT=setTimeout(onSel,120)};if(window.__selHooks)window.__selHooks.push(onSC);else document.addEventListener('selectionchange',onSC);
function startNew(kind){if(!sel)return;menu.hidden=true;const{o,rect}=sel,q=o.txt.slice(o.a,o.b);if(q.length>2000)return;
 pending={id:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),page:page(),quote:q,pre:o.txt.slice(Math.max(0,o.a-40),o.a),suf:o.txt.slice(o.b,o.b+40),text:'',ts:Date.now(),_y:rect.top};if(kind==='claude')pending.kind='claude';
 active=pending.id;editing=null;filter='page';add.hidden=true;getSelection().removeAllRanges();sel=null;
 if(!open){open=true;try{localStorage.setItem(OPEN,'1')}catch(e){}}apply();render();
 if(!wide()){const ta=list.querySelector(`.cmc[data-cid="${pending.id}"] textarea`);if(ta)ta.scrollIntoView({block:'center'})}}
add.addEventListener('mousedown',e=>e.preventDefault());menu.addEventListener('mousedown',e=>e.preventDefault());
add.onclick=()=>{if(!menu.hidden){menu.hidden=true;return}const r=add.getBoundingClientRect();menu.hidden=false;menu.style.left=Math.min(innerWidth-menu.offsetWidth-8,Math.max(8,r.left))+'px';const y=r.bottom+6;menu.style.top=(y+menu.offsetHeight>innerHeight-8?r.top-menu.offsetHeight-6:y)+'px'};
menu.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>startNew(b.dataset.k));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.hidden=true});
addEventListener('scroll',()=>{if(!menu.hidden){menu.hidden=true}},{passive:true});
document.addEventListener('keydown',e=>{if(e.ctrlKey&&e.altKey&&(e.key==='m'||e.key==='M'||e.code==='KeyM')){e.preventDefault();onSel();startNew('own')}});

/* Spør Claude om den markerte teksten; svaret lagres under kommentaren */
function context(c){const m=app.querySelector(`mark.cmk[data-cid="${CSS.escape(c.id)}"]`);let blk=m&&m.closest('p,li,td,figcaption,details,.box,section,div');
 const around=blk?(blk.innerText||'').slice(0,1500):'';const [k,t]=c.page.split(':');
 const where=MOD[k]?('Modul '+MOD[k].num+' «'+MOD[k].title+'», fanen '+((TABS.find(x=>x[0]===t)||[,t])[1])):k;
 return{around,where}}
function prompt(c){const{around,where}=context(c);
 return `Du er en tålmodig læringsassistent for emnet ECON2220 Mikroøkonomi 2 ved UiO (lærebok Varian, kurset bruker MSB, MTSB og MTB). Svar på norsk bokmål, kort og presist (helst under 200 ord). Bruk matematikk med \\( \\) og \\[ \\]. Forklar den økonomiske intuisjonen, og si fra hvis du er usikker.\n\nStudenten leser ${where} og har markert denne teksten:\n«${c.quote}»\n\nAvsnittet rundt:\n${around}\n\nStudentens ${c.kind==='claude'?'spørsmål':'kommentar (svar på den, rett opp misforståelser og forklar)'}: ${c.text}`}
async function ask(c){let sm=null;try{sm=await A.getSample()}catch(e){}
 const pr=prompt(c);
 if(!sm){let ok=true;try{await navigator.clipboard.writeText(pr)}catch(e){ok=false}
  aiTemp[c.id]={html:ok?'Her på nettsiden er ikke Claude koblet til. Spørsmålet ditt (med den markerte teksten) er kopiert. Lim det inn i chatten som åpnes, og lim gjerne svaret inn i kommentaren med <b>Rediger</b>.':'Her på nettsiden er ikke Claude koblet til, og spørsmålet kunne ikke kopieres automatisk.'};
  render();if(ok)window.open('https://claude.ai/new','_blank','noopener');setTimeout(()=>{delete aiTemp[c.id];render()},12000);return}
 aiTemp[c.id]={html:'<span class="cmthink">Tenker …</span>'};active=c.id;if(!open)setOpen(true);else render();
 let last='';const upd=()=>{const el=list.querySelector(`.cmc[data-cid="${CSS.escape(c.id)}"] .cmait`);if(el){el.innerHTML=md(last);}layout()};
 try{await sm([{role:'user',content:pr}],{cache:false,onText:({text})=>{last=text;aiTemp[c.id].html=md(text);upd()}});
  const cc=cms().find(x=>x.id===c.id);if(cc&&last){cc.ai={text:last,ts:Date.now()};save()}delete aiTemp[c.id]}
 catch(e){aiTemp[c.id]={html:'<span class="bad">'+(e&&e.code==='rate_limited'?'For mange spørsmål akkurat nå. Prøv igjen om litt.':'Kunne ikke få svar ('+h(e&&(e.message||e.code)||'feil')+').')+'</span>'};setTimeout(()=>{delete aiTemp[c.id];render()},8000)}
 render()}

addEventListener('resize',()=>{clearTimeout(refT);refT=setTimeout(layout,150)});
document.addEventListener('toggle',()=>setTimeout(layout,30),true);
addEventListener('load',()=>setTimeout(layout,300));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(layout,100));
addEventListener('hashchange',()=>{pending=null;editing=null});
/* Kommentarer fra en annen enhet (db) lastes inn etter oppstart */
setTimeout(refresh,2500);
document.body.classList.toggle('cm-open',open);refresh();
window.MIKRO_CM={refresh,layout};
})();
