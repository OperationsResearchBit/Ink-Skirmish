function recap(){
  const A=strokeSpot('atk'),D=strokeSpot('def'),n=x=>SPOTS[x.i].n;
  if(!A&&!D)return'Drag to draw one attack arrow and one defense line';
  const warn=[];
  if(D&&D.far)warn.push(`Defense line middle is off target (nearest: ${n(D)}).`);
  if(A&&A.far)warn.push(`Arrow tip is off target (nearest: ${n(A)}).`);
  const say=[A?`Attack ${n(A)}`:'No attack yet',D?`hold ${n(D)}`:'no defense yet'].join(', ');
  return warn.length?warn.join(' ')+'\n'+say:say+'.\n'+(A&&D?'Tap Ready when you are set.':'Draw the other order too.');
}
