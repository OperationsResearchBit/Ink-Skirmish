/* System: Gameplay. One tap during the march: nearer your attacker sprints, nearer your guard braces. */
function marchTap(p){
  const mine=['atk','def'].map(ownMarch).filter(Boolean);
  const far=o=>{const [x,y]=o.k==='atk'?along(pathOf(o),marchF()):[SPOTS[o.i].x,SPOTS[o.i].y];return Math.hypot(x-p[0],y-p[1])};
  const o=mine.sort((a,b)=>far(a)-far(b))[0];
  if(o){battleMarch.tap=o.k;tx({t:'tap',k:o.k});Sound.tap()}
}
