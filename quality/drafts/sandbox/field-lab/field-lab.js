/* System: Sandbox. Deterministic three-front allocation model; no wallet or saved progression. */
(function(root){
const SPOTS=['Ridge','Bridge','Village'];
const SCENARIOS=[
 {name:'Balanced line',a:[1,0,1],d:[0,1,0]},
 {name:'Bridge assault',a:[0,2,0],d:[1,0,1]},
 {name:'Wide feint',a:[1,1,0],d:[0,0,2]}
];
function resolve(atk,def,foeAtk,foeDef){
 const valid=x=>Array.isArray(x)&&x.length===3&&x.every(n=>Number.isInteger(n)&&n>=0&&n<=2);
 if(![atk,def,foeAtk,foeDef].every(valid))throw Error('Orders must be three whole-number lane counts.');
 if(atk.reduce((a,b)=>a+b,0)>2||def.reduce((a,b)=>a+b,0)>2||foeAtk.reduce((a,b)=>a+b,0)>2||foeDef.reduce((a,b)=>a+b,0)>2)throw Error('Each side has two orders per phase.');
 const mine=atk.map((n,i)=>n>foeDef[i]),theirs=foeAtk.map((n,i)=>n>def[i]);
 const a=mine.filter(Boolean).length,b=theirs.filter(Boolean).length;
 return{mine,theirs,a,b,result:a>b?'Victory':a===b?'Stalemate':'Defeat'};
}
const api={SPOTS,SCENARIOS,resolve};
root.FieldLab=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
