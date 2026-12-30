/* System: Strategy. A dot's stored traits, drift limits and doctrine. */
const {TRAITS,CAP,STEP,VETERAN,DOCTRINES,START}=require('./data');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const make=k=>({xp:0,origin:Object.fromEntries(TRAITS.map((t,n)=>[t,START[k][n]])),drift:Object.fromEntries(TRAITS.map(t=>[t,0])),doctrine:null,bonds:{},recent:[]});
const fixDots=w=>{w.dots??={atk:make('atk'),def:make('def')};return w.dots};
function applyDrift(dot,trait,change){
  if(!TRAITS.includes(trait)||!Number.isFinite(change))return;
  const o=dot.origin[trait];
  dot.drift[trait]=clamp(dot.drift[trait]+clamp(change,-STEP,STEP),Math.max(-CAP,-o),Math.min(CAP,100-o));
}
function equip(w,k,id){
  const d=(k==='atk'||k==='def')&&fixDots(w)[k];
  if(!d||d.xp<VETERAN||!Object.hasOwn(DOCTRINES,id))return false;
  d.doctrine=id;return true;
}
// Permission for a veteran dot to ask for abilities. Off until the player turns it on.
function ask(w,k,on){
  const d=(k==='atk'||k==='def')&&fixDots(w)[k];
  if(!d||d.xp<VETERAN)return false;
  d.ask=on===true;return true;
}
module.exports={fixDots,applyDrift,equip,ask};
