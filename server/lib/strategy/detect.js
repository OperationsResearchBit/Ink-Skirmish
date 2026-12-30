/* System: Strategy. Which synergies one player's orders just showed. */
module.exports=function detect(p,seats){
  const mates=seats.filter(s=>s!==p&&s.team===p.team),mine=p.orders,hit={};
  const name=s=>s.name||s.nick||'Ally',adv=o=>o&&o.stop===undefined;
  for(const m of mates){
    const a=mine.atk,b=m.orders.atk,linked=a&&b&&a.link!==undefined&&a.link===b.link;
    if((mine.def?.did&&adv(b))||(m.orders.def?.did&&adv(a)))hit.anvil??=name(m);
    if(linked&&(adv(a)||adv(b))&&seats.some(e=>e.team!==p.team&&e.orders.def?.i===a.i))hit.breakthrough??=name(m);
    if(linked&&(a.hurt||b.hurt)&&adv(a)&&adv(b))hit.rally??=name(m);
    const open=o=>!seats.some(e=>e.team!==p.team&&e.orders.def?.i===o.i);
    // Loose Command: I lead a link through while a teammate gets through alone elsewhere.
    if(adv(a)&&a.link!==undefined&&!a.knot&&adv(b)&&b.link===undefined&&b.i!==a.i)hit.loose??=name(m);
    // Open Flank: a teammate is stopped at a guarded spot and I get through an unguarded one.
    if(adv(a)&&open(a)&&b&&!adv(b)&&!open(b)&&b.i!==a.i)hit.flank??=name(m);
    if(linked&&p.grant?.k==='atk'&&m.grant?.k==='atk'&&adv(a)&&adv(b))hit.timing??=name(m);
    if(a&&!adv(a)&&mine.def?.did&&adv(b)&&b.i!==a.i)hit.flexible??=name(m);
    if(mine.def?.did&&adv(b)&&!seats.some(e=>e.team!==p.team&&e.orders.def?.i===b.i))hit.warning??=name(m);
  }
  return hit;
};
