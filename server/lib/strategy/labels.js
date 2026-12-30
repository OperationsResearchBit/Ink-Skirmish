/* System: Strategy. Behaviour labels earned from how a dot played. */
const {EARN}=require('./data');
const won=(k,o)=>k==='atk'?o.stop===undefined:!!o.did;
function mark(d,k,o,p,seats,scout){
  const got=[];
  if(o.style==='charge')got.push('Aggressive','Bold');
  if(o.style==='sneak')got.push('Cautious','Patient');
  if(o.style==='loop'&&won(k,o))got.push('Opportunist');
  if(k==='def'&&o.did)got.push('Steadfast');
  if(k==='atk'&&o.link!==undefined&&!o.knot)got.push('Leadership');
  if(k==='atk'&&o.link===undefined&&won(k,o))got.push('Lonewolf');
  if(o.hurt&&won(k,o))got.push('Resilient');
  if(p.grant?.k===k)got.push('Disciplined');
  if(k==='atk'){const s=o.style||'plain';if(d.style&&d.style!==s)got.push('Adaptive');d.style=s;if(scout)got.push('Scout')}
  d.marks??={};for(const l of got)d.marks[l]=(d.marks[l]||0)+1;
  d.labels=Object.keys(d.marks).filter(l=>d.marks[l]>=EARN);
}
module.exports=mark;
