/* ext2: sjekkspørsmål underveis, grundigere forklaringer, flere spørsmål og oppgaver */
(function(){
const esc=s=>s;
function block(d,c){
  let h='';
  if(d) h+='<div class="grundig"><div class="gh">Grundigere forklaring</div>'+d+'</div>';
  if(c&&c.length){
    h+='<div class="sjekk"><div class="sjh">Sjekk deg selv underveis <span>(tenk først, åpne svaret etterpå)</span></div>';
    c.forEach((p,i)=>{h+='<details><summary><b>'+(i+1)+'.</b> '+p[0]+'</summary><div class="svar">'+p[1]+'</div></details>';});
    h+='</div>';
  }
  return h;
}
MIKRO.ext2=function(id,o){
  const M=MIKRO.modules.find(m=>m.id===id); if(!M) return;
  const keys=new Set([...Object.keys(o.c||{}),...Object.keys(o.d||{})]);
  keys.forEach(k=>{
    const t=M.theory; const re=/<h2[^>]*>([\s\S]*?)<\/h2>/g; let mm,pos=-1;
    while((mm=re.exec(t))){ if(mm[1].replace(/<[^>]+>/g,'').trim().startsWith(k)){pos=re.lastIndex;break;} }
    const b=block((o.d||{})[k],(o.c||{})[k]);
    if(pos<0){ M.theory+=b; return; }
    let nx=t.indexOf('<h2',pos); if(nx<0) nx=t.length;
    M.theory=t.slice(0,nx)+b+t.slice(nx);
  });
  if(o.quiz) M.quiz.push(...o.quiz);
  if(o.ex) M.exercises.push(...o.ex);
};
})();
