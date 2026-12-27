function tutMsg(){
  const A=strokeSpot('atk'),D=strokeSpot('def'),okA=A&&A.i===2,okD=D&&D.i===1;
  if(okA&&okD)return'Attack Village, hold Bridge. That is the order.\nTap Ready.';
  if(!A&&!D)return'Your first order: hold the Bridge and attack the Village.\nDrag an arrow onto the Village.';
  if(A&&D)return'Both orders are locked.\nTap Ready.';
  if(A)return(okA?'Good, the arrow hits the Village.':`Your arrow is locked on the ${SPOTS[A.i].n}.`)+' Tap Defend, then draw a line across the Bridge.';
  return'Now draw the arrow onto the Village.';
}
