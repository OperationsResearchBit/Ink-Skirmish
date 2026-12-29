/* System: Sandbox. Free deployment lab; Campaign spot-count rule only. */
const $=id=>document.getElementById(id),sum=a=>a.reduce((x,y)=>x+y,0);
let atk=[0,0,0],def=[0,0,0],result=null,notice='';
const plans=FieldLab.SCENARIOS;
plans.forEach((s,i)=>$('scenario').add(new Option(s.name,i)));
function render(){
 const s=plans[+$('scenario').value||0];
 $('spots').innerHTML=FieldLab.SPOTS.map((n,i)=>'<article><h3>'+n+'</h3><p>Rival: '+s.a[i]+' attack · '+s.d[i]+' defend</p><button data-k="a" data-i="'+i+'">Attack + ('+atk[i]+')</button><button data-k="d" data-i="'+i+'">Defend + ('+def[i]+')</button><button data-k="ra" data-i="'+i+'">Attack −</button><button data-k="rd" data-i="'+i+'">Defend −</button>'+(result?'<b>'+(result.mine[i]?'You take it':result.theirs[i]?'Rival takes it':'Contested / held')+'</b>':'')+'</article>').join('');
 $('spots').querySelectorAll('button').forEach(b=>b.onclick=()=>{
  if(result)return;const i=+b.dataset.i,k=b.dataset.k,arr=k==='a'||k==='ra'?atk:def;
  if(k==='ra'||k==='rd'){if(arr[i])arr[i]--;else notice='No order of that type on this front.'}
  else if(sum(arr)<2){arr[i]++;notice=''}else notice='Both orders are allocated. Remove one or reset.';
  render();
 });
 $('resolve').disabled=!!result||sum(atk)!==2||sum(def)!==2;
 $('status').textContent=result?result.result+': '+result.a+' fronts taken, '+result.b+' lost. Nothing was saved.':notice||sum(atk)+'/2 attacks · '+sum(def)+'/2 defenses allocated.';
}
$('scenario').onchange=()=>{result=null;notice='';atk=[0,0,0];def=[0,0,0];render()};
$('resolve').onclick=()=>{const s=plans[+$('scenario').value||0];result=FieldLab.resolve(atk,def,s.a,s.d);notice='';render()};
$('reset').onclick=()=>{atk=[0,0,0];def=[0,0,0];result=null;notice='';render()};
render();
