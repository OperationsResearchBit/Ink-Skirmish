/* The army the player builds before a game: face, name and accent per soldier. Saved on this device. */
const ACCENTS={Red:'#d92d20',Ochre:'#c8860d',Green:'#2e7d4f',Violet:'#6b4fa0'};
const squad=CAST.map((p,i)=>({f:i,n:p.n,a:'Red'}));
try{JSON.parse(localStorage.getItem('inkSquad')).forEach((s,i)=>{
  if(squad[i]&&CAST[s.f])squad[i]={f:s.f,n:String(s.n).slice(0,10),a:ACCENTS[s.a]?s.a:'Red'};
})}catch(e){}
const saveSquad=()=>{try{localStorage.setItem('inkSquad',JSON.stringify(squad))}catch(e){}};
