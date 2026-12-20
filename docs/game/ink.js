view.onpointermove=e=>{
  if(!pen||state!=='plan')return;
  const p=pick(e);if(p){pen.push(p);Sound.ink(Math.hypot(p[0]-pen.at(-2)[0],p[1]-pen.at(-2)[1]));refresh();if(Date.now()-sentAt>100){sentAt=Date.now();sendOrder(pen)}}
};
view.onpointerup=view.onpointercancel=()=>{Sound.inkEnd();if(pen){sendOrder(pen);pen=null;if(state==='plan'){tool=pen===null&&strokes.length<2?(strokes[0].k==='atk'?'def':'atk'):tool;render()}}};
