/* System: Strategy. Field Sandbox plans and the Campaign spot-count rule. Saves nothing. */
(function(root){
const PLANS=[{name:'Balanced line',a:[1,0,1],d:[0,1,0]},{name:'Bridge assault',a:[0,2,0],d:[1,0,1]},{name:'Wide feint',a:[1,1,0],d:[0,0,2]}];
function resolve(atk,def,plan){
  const ok=x=>x.length===3&&x.every(n=>Number.isInteger(n)&&n>=0)&&x[0]+x[1]+x[2]===2;
  if(!ok(atk)||!ok(def))throw Error('Place exactly two attacks and two defenses.');
  const mine=atk.map((n,i)=>n>plan.d[i]),theirs=plan.a.map((n,i)=>n>def[i]),a=mine.filter(Boolean).length,b=theirs.filter(Boolean).length;
  return{mine,theirs,a,b,result:a>b?'Victory':a===b?'Stalemate':'Defeat'};
}
root.FieldLab={PLANS,resolve};
})(typeof window!=='undefined'?window:globalThis);
