/* System: Sandbox. Free deployment lab; campaign scoring preview only. */
const $=id=>document.getElementById(id),sum=a=>a.reduce((x,y)=>x+y,0);
let mode='atk',atk=[0,0,0],def=[0,0,0],result=null;
const scenarios=FieldLab.SCENARIOS;
scenarios.forEach((s,i)=>$('scenario').add(new Option(s.name,i)));
function say(t){$('status').textContent=t}
function render(){
 const s=scenarios[+$('scenario').value||0];
 $('spots').innerHTML=FieldLab.SPOTS.map((n,i)=>'<article class="spot"><h3>'+n+'</h3><p>Rival: '+s.a[i]+' attack · '+s.d[i]+' defend</p><div><button data-i="'+i+'" data-k="atk">Attack '+atk[i]+'</button><button data-i="'+i+'" data-k="def">Defend '+def[i]+'</button></div>'+(result?'<b>'+(result.mine[i]?'You take it':result.theirs[i]?'Rival takes it':'Contested / held')+'</b>':'')+'</article>').join('');
 $('spots').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(result)return;const arr=b.dataset.k==='atk'?atk:def;if(arr[+b.dataset.i])arr[+b.dataset.i]--;else if(sum(arr)<2)arr[+b.dataset.i]++;else return say('Two '+b.dataset.k+' orders used. Tap a placed order to move it.');render();say('Orders are still editable. Resolve when ready.')});
 $('atk').classList.toggle('active',mode==='atk');$('def').classList.toggle('active',mode==='def');
 $('resolve').disabled=!!result||sum(atk)!==2||sum(def)!==2;
 $('clear').disabled=!sum(atk)&&!sum(def);
 $('status').textContent=result?result.result+': '+result.a+' fronts taken, '+result.b+' lost. Nothing was saved.':sum(atk)+'/2 attacks · '+sum(def)+'/2 defenses allocated.';
}
$('scenario').onchange=()=>{result=null;render()};
$('atk').onclick=()=>{mode='atk';render();say('Choose a front for each attack.')};
$('def').onclick=()=>{mode='def';render();say('Choose a front for each defense.')};
$('clear').onclick=()=>{atk=[0,0,0];def=[0,0,0];result=null;render()};
$('resolve').onclick=()=>{const s=scenarios[+$('scenario').value||0];result=FieldLab.resolve(atk,def,s.a,s.d);render()};
$('reset').onclick=()=>{atk=[0,0,0];def=[0,0,0];result=null;render()};
render();
