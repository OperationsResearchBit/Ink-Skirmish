/* System: sandbox. Drawing and input for the engagement prototype. */
const c=document.querySelector('canvas'),x=c.getContext('2d'),start=[180,390];
let path=[],down=false;
for(const s of [a,b])for(const t of ['untrained','aggression','support','independence','leadership'])s.add(new Option(t,t==='untrained'?'':t));
a.value='aggression';b.value='support';
const defs=()=>[[a.value,-1],[b.value,1]].map(([trait,side])=>({trait,x:180+side*gap.value/2,y:160}));
const circle=(px,py,r,fill)=>{x.beginPath();x.arc(px,py,r,0,7);fill?(x.fillStyle=fill,x.fill()):x.stroke()};
function paint(){
  const D=defs(),hit=path.length>1&&first(path,D);
  x.clearRect(0,0,360,420);x.lineWidth=2;x.strokeStyle='#2f5bea';
  D.forEach(d=>{circle(d.x,d.y,radius(d,D));circle(d.x,d.y,8,'#2f5bea')});
  circle(...start,10,'#d92d20');
  x.strokeStyle='#d92d20';x.lineWidth=4;x.beginPath();path.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();
  if(hit)circle(hit.d.x,hit.d.y,14);
  out.textContent=path.length<2?'Drag an attack from the red dot.':hit?`Contact: ${hit.d.x<180?'left':'right'} defender`:'No contact: the attack slips past.';
}
const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*360/r.width,(e.clientY-r.top)*420/r.height]};
c.onpointerdown=e=>{down=true;path=[start,at(e)];c.setPointerCapture(e.pointerId);paint()};
c.onpointermove=e=>{if(down){path.push(at(e));paint()}};
c.onpointerup=c.onpointercancel=()=>down=false;
a.onchange=b.onchange=gap.oninput=paint;paint();
