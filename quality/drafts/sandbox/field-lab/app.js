/* System: Sandbox. Free deployment lab; Campaign spot-count rule only. */
const $=id=>document.getElementById(id),sum=a=>a.reduce((x,y)=>x+y,0);
let atk=[0,0,0],def=[0,0,0],result=null;
const plans=FieldLab.SCENARIOS;
plans.forEach((s,i)=>$('scenario').add(new Option(s.name,i)));
function render(){
 const s=plans[+$('scenario').value||0];
 $('spots').innerHTML=FieldLab.SPOTS.map((n,i)=>'<article><h3>'+n+'</h3><p>Rival: '+s.a[i]+' attack · '+s.d[i]+' defend</p><button data-k="atk" data-i="'+i+'">Attack + ('+atk[i]+')</button><button data-k="def" data-i="'+i+'">Defend + ('+def[i]+')</button><button data-k="remove" data-i="'+i+'">Remove one</button>'+(result?'<b>'+(result.mine[i]?'You take it':result.theirs[i]?'Rival takes it':'Contested / held')+'</b>':'')+'</article>').join('');
 $('spots').querySelectorAll('button').forEach(b=>b.onclick=()=>{
  if(result)return;const i=+b.dataset.i,k=b.dataset.k;
  if(k==='remove'){if(atk[i])atk[i]--;else if(def[i])def[i]--;else say('No order on this front to remove.')}
  else{const arr=k==='atk'?atk:def;if(sum(arr)<2)arr[i]++;else say('Both '+k+' orders are allocated. Remove one or reset.')}
  render();
 });
 $('resolve').disabled=!!result||sum(atk)!==2||sum(def)!==2;
 $('status').textContent=result?result.result+': '+result.a+' fronts taken, '+result.b+' lost. Nothing was saved.':sum(atk)+'/2 attacks · '+sum(def)+'/2 defenses allocated.';
}
$('scenario').onchange=()=>{result=null;atk=[0,0,0];def=[0,0,0];render()};
$('resolve').onclick=()=>{const s=plans[+$('scenario').value||0];result=FieldLab.resolve(atk,def,s.a,s.d);render()};
$('reset').onclick=()=>{atk=[0,0,0];def=[0,0,0];result=null;render()};
render();
