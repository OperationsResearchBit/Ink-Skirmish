/* System: presentation. Teammate order labels. */
function allyNames(){
  ctx.save();ctx.globalAlpha=1;ctx.setLineDash([]);ctx.font='400 18px Nunito,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.lineWidth=7;ctx.strokeStyle='#fbf8f1';ctx.fillStyle='#16224a';
  SPOTS.forEach((o,i)=>{ // one short line per spot, however many teammates are there
    const n=k=>team.filter(t=>t.i===i&&t.k===k).length,s=[n('atk')&&n('atk')+' attack',n('def')&&n('def')+' hold'].filter(Boolean).join(' · ');
    if(s){ctx.strokeText(s,o.x,o.y+77);ctx.fillText(s,o.x,o.y+77)}
  });
  ctx.restore();
}
