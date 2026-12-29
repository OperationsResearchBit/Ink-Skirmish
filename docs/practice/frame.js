/* System: Presentation. Practice: advance the dot and draw one frame. */
function frame(now){
  step(Math.min(.05,(now-last)/1000));last=now;field(d.p);
  const seen=sees(d.p,FOE);known||=seen;
  if(known&&!used)line(GUARD,glow?'#d4af37':'#1f5aa6',glow?9:6);
  if(seen)disc(FOE,15,'#1f5aa6');else if(hyp(d.p,FOE)<HEAR){disc([545,372],34,'#1f5aa62a');c.fillStyle='#1f5aa6';c.fillText('?',545,378)}
  line(trail,'#b8292f55',3);arrow([d.p,...path].slice(0,path.length?undefined:1),'#b8292f',4,[10,7]);
  if(draft)arrow(draft,'#b8292f',5);
  disc(d.p,d.sprint?19:16,'#b8292f');
  requestAnimationFrame(frame);
}
