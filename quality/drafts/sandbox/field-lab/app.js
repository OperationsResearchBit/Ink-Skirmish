/* System: Sandbox. Free deployment lab; Campaign spot-count rule only. */
const $=id=>document.getElementById(id),sum=a=>a.reduce((x,y)=>x+y,0);
let atk=[0,0,0],def=[0,0,0],result=null;
const plans=FieldLab.SCENARIOS;
plans.forEach((s,i)=>$('scenario').add(new Option(s.name,i)));
function render(){
 const s=plans[+$('scenario').value||0];
 $('spots').innerHTML=FieldLab.SPOTS.map((n,i)=>'<article><h3>'+n+'</h3><p>Rival: '+s.a[i]+' attack · '+s.d[i]+' defend</p><button data-k="atk" data-i="'+i+'">Attack +1 ('+atk[i]+')</button><button data-k="def" data-i="'+i+'">Defend +1 ('+def[i]+')</button>'+(result?'<b>'+(result.mine[i]?'You take it':result.theirs[i]?'Rival takes it':'Contested / held')+'</b>':'')+'</article>').join('');
 $('spots').querySelectorAll('button').forEach(b=>b.onclick=()=>{
  if(result)return;const arr=b.dataset.k==='atk'?atk:def,i=+b.dataset.i;
  if(sum(arr)<2){arr[i]++;render()}else say('Both '+b.dataset.k+' orders are allocated. Reset to try another plan.');
 });
 $('resolve').disabled=!!result||sum(atk)!==2||sum(def)!==2;
 $('status').textContent=result?result.result+': '+result.a+' fronts taken, '+result.b+' lost. Nothing was saved.':sum(atk)+'/2 attacks · '+sum(def)+'/2 defenses allocated.';
}
$('scenario').onchange=()=>{result=null;atk=[0,0,0];def=[0,0,0];render()};
$('resolve').onclick=()=>{const s=plans[+$('scenario').value||0];result=FieldLab.resolve(atk,def,s.a,s.d);render()};
$('reset').onclick=()=>{atk=[0,0,0];def=[0,0,0];result=null;render()};
render();
