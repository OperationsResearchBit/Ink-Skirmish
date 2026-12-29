/* System: presentation. Pre-capture squad collision motion. */
function behaviorDuel(o,m,t,step,known,atk,clamp){
const duel=battle.orders.find(e=>e.team!==o.team&&e.i===o.i&&(atk?true:e.k==='atk'));
  if(!calm&&duel&&t>known-step*.55&&t<known){
    const p=t/(o.vet?170:200),bump=Math.abs(Math.sin(p)); // a soft, bouncy bump
    m.dx+=(o.team===side?1:-1)*bump*10;m.dy-=(o.team===side?1:-1)*bump*(atk?8:16)+Math.abs(Math.cos(p))*4;
    m.tilt=(o.team===side?1:-1)*bump*.08;if(m.say!=='!')m.say='';m.moving=true;
  }
}
