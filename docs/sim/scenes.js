/* System: Maps (sim only). Repeatable scenarios. The seed shifts the points the same way every time. */
const SCENES={
  Curve:[[[360,680],[220,620],[190,520],[280,450],[420,440],[520,370],[500,290]]],
  'Sharp turns':[[[360,680],[180,640],[420,590],[180,530],[440,480],[200,420],[360,300]]],
  Obstacle:[[[360,680],[360,560],[360,420],[360,280]]],
  Terrain:[[[360,680],[190,450],[360,350],[550,350]]],
  Redirect:[[[360,680],[200,560],[180,380],[260,280]],[[380,540],[520,520],[600,420],[580,300]]]
};
function scene(name,seed){
  let n=seed%2147483646+1;const r=()=>(n=n*48271%2147483647)/2147483647;
  // Points every 4 units, as dense as a real finger stroke.
  const fill=l=>l.flatMap((b,i)=>{if(!i)return[b];const a=l[i-1],m=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/4);return Array.from({length:m},(_,j)=>[0,1].map(k=>a[k]+(b[k]-a[k])*(j+1)/m))});
  return SCENES[name].map(line=>fill(line.map(([x,y],i)=>i?[x+(r()-.5)*16,y+(r()-.5)*16]:[x,y])));
}
