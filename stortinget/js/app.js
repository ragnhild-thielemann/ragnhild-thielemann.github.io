{
const V=window.VOTERINGER;
const P=[["R","Rødt","#7d0b14",9],["SV","SV","#c8236e",9],["MDG","MDG","#5b8c1a",8],["A","Ap","#e4202c",53],["Sp","Sp","#008542",9],["KrF","KrF","#e6b800",7],["V","Venstre","#00807a",3],["H","Høyre","#1f6fd1",24],["FrP","FrP","#003a78",47]];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const tid=ms=>new Date(ms).toLocaleTimeString("nb-NO",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Oslo"});
const kort=t=>t.replace("Forslag nr. ","Forslag ").replace(" på vegne av "," fra ").replace(/\.$/,"").replace("samt romertallene","og romertall").replace("Romertallene","Romertall");
let cur=14;

/* salkart: 169 seter i rader, sortert etter vinkel */
const seats=[];
{const rows=8,r0=.42;let tot=0;const cap=[];
 for(let i=0;i<rows;i++){cap.push(r0+(1-r0)*i/(rows-1));tot+=cap[i]}
 let left=169;const per=cap.map((c,i)=>{const n=i==rows-1?left:Math.round(169*c/tot);left-=n;return n});
 per.forEach((n,i)=>{const r=cap[i];for(let k=0;k<n;k++){const a=Math.PI*(1-(k+.5)/n);seats.push({r,a})}});
 seats.sort((x,y)=>y.a-x.a||x.r-y.r);
 let j=0;P.forEach(p=>{for(let k=0;k<p[3];k++)seats[j++].p=p[0]})}
const s=document.getElementById("hall");
const draw=()=>{const W=s.clientWidth,H=s.clientHeight;if(!W)return;
 const R=Math.min(W/2-8,H-12),cx=W/2,cy=H-6,dot=R*.032;
 s.innerHTML=seats.map((t,i)=>`<circle class="seat" data-i="${i}" cx="${(cx+Math.cos(t.a)*R*t.r).toFixed(1)}" cy="${(cy-Math.sin(t.a)*R*t.r).toFixed(1)}" r="${dot.toFixed(1)}"/>`).join("");
 paint()};
const paint=()=>{const v=V[cur];const left={};
 for(const p of P){const c=v.p[p[0]]||[0,0,p[3]];left[p[0]]={f:c[0],m:c[1]}}
 const dots=s.querySelectorAll("circle");const col=Object.fromEntries(P.map(p=>[p[0],p[2]]));
 dots.forEach(d=>{const t=seats[+d.dataset.i];const L=left[t.p];let k="x";
  if(!Object.keys(v.p).length)k="f";else if(L.f>0){k="f";L.f--}else if(L.m>0){k="m";L.m--}
  const sw=parseFloat(d.getAttribute("r"))*.45;
  if(k=="f"){d.style.fill=col[t.p];d.style.stroke="none"}
  else if(k=="m"){d.style.fill="var(--bg)";d.style.stroke=col[t.p];d.style.strokeWidth=sw}
  else{d.style.fill="var(--empty)";d.style.stroke="none"}});
 document.getElementById("rtema").textContent=kort(v.tema);
 document.getElementById("rnum").textContent=v.f<0?"Vedtatt enstemmig":`${v.f} for, ${v.m} mot · ${v.ok?"vedtatt":"falt"}`;
 document.querySelectorAll(".vlist button").forEach((b,i)=>b.setAttribute("aria-pressed",i==cur));
 document.querySelectorAll(".mx tbody tr").forEach((r,i)=>r.classList.toggle("on",i==cur))};
const hallRO=new ResizeObserver(draw);hallRO.observe(s);

document.getElementById("vlist").innerHTML=V.map((v,i)=>`<li><button type="button" data-i="${i}" aria-pressed="false"><span>${esc(kort(v.tema))}</span><span class="s ${v.ok?"ok":""}">${v.f<0?"enstemmig":esc(v.f+"–"+v.m)}</span><span class="s" style="text-align:left">${tid(v.tid)}</span><span class="s ${v.ok?"ok":""}">${v.ok?"vedtatt":"falt"}</span></button></li>`).join("");
document.getElementById("vlist").addEventListener("click",e=>{const b=e.target.closest("button");if(b){cur=+b.dataset.i;paint()}});

/* matrise */
document.getElementById("mx").innerHTML=`<thead><tr><th>Votering</th>${P.map(p=>`<th class="c"><span style="background:${p[2]}"></span>${esc(p[0])}</th>`).join("")}<th class="num">Resultat</th></tr></thead><tbody>`+
 V.map((v,i)=>`<tr data-i="${i}"><td>${esc(kort(v.tema))}</td>${P.map(p=>{const c=v.p[p[0]];if(!c)return`<td class="c"><span class="cell cs" title="Ikke registrert">·</span></td>`;
  return c[0]>0?`<td class="c"><span class="cell cf" title="${esc(p[1])}: ${c[0]} for">${c[0]}</span></td>`:c[1]>0?`<td class="c"><span class="cell cm" title="${esc(p[1])}: ${c[1]} mot">${c[1]}</span></td>`:`<td class="c"><span class="cell cs">0</span></td>`}).join("")}<td class="num">${v.f<0?"enst.":esc(v.f+"–"+v.m)}</td></tr>`).join("")+"</tbody>";
document.getElementById("mx").addEventListener("click",e=>{const r=e.target.closest("tbody tr");if(r){cur=+r.dataset.i;paint();document.getElementById("hallfig").scrollIntoView({behavior:"smooth",block:"center"})}});

/* partikort */
const K=[
 {p:"A",n:"Arbeiderpartiet",st:"Ga seg på drivstoff",krav:["Norgespris opp fra 40 til 45 øre per kWh","Skattelette der de med høyest inntekt får mest i kroner","Nei til lavere drivstoff- og veibruksavgifter"],fikk:["Flertall for budsjettet med fem partier","«Fortsatt Norgespris» i 2027, men kildene sier ikke på hvilket nivå","Måtte gi Sp kutt i drivstoffavgiften"]},
 {p:"SV",n:"SV",st:"Delvis",krav:["Tydeligere klimaprofil","Stans i oljeleting i Arktis","Norgespris justert etter prisstigningen"],fikk:["Iskantsonen flyttet sørover (forslag 76)","Mål for økt CO2-pris på sokkelen til 2035 (forslag 80)","Prisjustert Norgespris: ikke bekreftet"]},
 {p:"Sp",n:"Senterpartiet",st:"Innfridd",krav:["Ultimatum: lavere drivstoff- og veibruksavgifter"],fikk:["Kutt i drivstoffavgiften. Beløpet står ikke i kildene","Dagens lufthavnstruktur i nord består (romertall XIV)"]},
 {p:"R",n:"Rødt",st:"Delvis",krav:["Beholde Norgespris på 40 øre","Kutte drivstoff- og veibruksavgifter med 1,70 kr","Tannhelse"],fikk:["Tannhelsereformen: 1,9 mrd. kr. Over 75 år får dekket 75 % fra 1. juli (romertall VI–VIII)","700 mill. kr mer til sykehus, ifølge Rødt. Ap oppgir 1 mrd.","Kutt på 1,70 kr og 40 øre: ikke bekreftet"]},
 {p:"MDG",n:"MDG",st:"Delvis",krav:["Kraftigere og raskere klimakutt","Lavere billettpriser","Nei til Sps drivstoffultimatum"],fikk:["4 mrd. kr mer til klima enn firepartiavtalen, ifølge MDG","3 mrd. kr til Enova for tungtransport og anleggsmaskiner (forslag 82–83). TV 2 oppgir 2 mrd.","Månedskort til 499 kr (romertall XII) og vern av iskantsonen","Drivstoffkuttet ble stående. Liland: ikke «voldsomme krafttak» på klima"]}];
document.getElementById("parts").innerHTML=K.map(k=>{const p=P.find(x=>x[0]==k.p);return`<article class="card" style="--c:${p[2]}"><h3>${esc(k.n)}<span class="chip">${esc(k.st)}</span></h3><dl><dt>Krevde underveis</dt><dd><ul>${k.krav.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></dd><dt>Fikk</dt><dd><ul>${k.fikk.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></dd></dl></article>`}).join("");

/* vedtak */
const sel=document.getElementById("vsel"),q=document.getElementById("q");
sel.innerHTML=V.map((v,i)=>`<option value="${i}">${esc(kort(v.tema))} (${v.ok?"vedtatt":"falt"})</option>`).join("");sel.value="14";
const list=()=>{const v=V[+sel.value],w=q.value.trim().toLowerCase();
 const fs=v.fs.filter(f=>!w||(f.t+" "+f.n+" "+f.av).toLowerCase().includes(w));
 document.getElementById("cnt").textContent=`${fs.length} av ${v.fs.length} forslag · ${v.ok?"vedtatt":"falt"} ${v.f<0?"enstemmig":v.f+"–"+v.m}`;
 document.getElementById("items").innerHTML=fs.length?fs.map(f=>{const t=f.t.length>420?f.t.slice(0,420)+" …":f.t;return`<li><b>${esc(f.n)}</b>${f.av?`<small>Fra ${esc(f.av.replace(/:$/,""))}</small>`:""}<p>${esc(t)}</p></li>`}).join(""):`<li><p>Ingen forslag passer søket.</p></li>`};
sel.addEventListener("change",list);q.addEventListener("input",list);list();
}
