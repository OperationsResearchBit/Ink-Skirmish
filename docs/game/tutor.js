function tutMsg(){
  const A=strokeSpot('atk'),D=strokeSpot('def'),okA=A&&A.i===2,okD=D&&D.i===1;
  if(okA&&okD)return'Attack Village, hold Bridge. That is the order.\nTap Ready.';
  if(!A&&!D)return'Your first order: hold the Bridge and attack the Village.\nDrag an arrow onto the Village.';
  if(A&&!okA)return`That arrow ends at the ${SPOTS[A.i].n}. Redraw it so the tip lands on the Village.`;
  if(!D)return'Good, the arrow hits the Village. Tap Defend, then draw a line across the Bridge.';
  if(!okD)return`A line counts at its middle, and yours is on the ${SPOTS[D.i].n}.\nRedraw it so the middle sits on the Bridge.`;
  return'Now draw the arrow onto the Village.';
}
