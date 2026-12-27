/* System: Presentation. trails drawing, part 6 of 12. */
function drawFog(){
  const k=1-side,now=calm?0:performance.now()/900,img=stain(k);
  ctx.save();ctx.globalCompositeOperation='multiply';
  for(const list of Object.values(fogs))list.forEach(([x,y,a],n)=>{
    const w=92*(1+.04*Math.sin(now+n+x));
    ctx.save();ctx.translate(x,y);ctx.rotate((x*7+y*3)%63/10);ctx.globalAlpha=Math.min(1,.62*a);
    ctx.drawImage(img,-w/2,-w/2,w,w);ctx.restore();
  });
  ctx.restore();
}
/* Squad marks, inked beside a dot: gold-leaf chevrons for rank (up to three), a bandage for a wounded squad.
   Without a rank, a veteran shows two. */
function squadMark(x,y,vet,hurt,rank){
  const n=hurt?0:Math.min(3,rank??(vet?2:0));
  if(!n&&!hurt)return;
  ctx.save();ctx.translate(x,y);ctx.strokeStyle='#2b1a10';ctx.lineWidth=1.8;ctx.lineJoin=ctx.lineCap='round';ctx.setLineDash([]);
  for(let i=0;i<n;i++){
    const dy=4-i*7;
    ctx.beginPath();ctx.moveTo(-9,dy+3);ctx.lineTo(0,dy-4);ctx.lineTo(9,dy+3);ctx.lineTo(7,dy+6);ctx.lineTo(0,dy+1);ctx.lineTo(-7,dy+6);ctx.closePath();
    ctx.fillStyle='#d9a441';ctx.fill();ctx.lineWidth=1.6;ctx.strokeStyle='#2b1a10';ctx.stroke();
    ctx.beginPath();ctx.moveTo(-6,dy+2);ctx.lineTo(0,dy-2.4);ctx.lineWidth=1;ctx.strokeStyle='#fff6d6';ctx.stroke(); // gold-leaf glint
  }
  if(hurt){ctx.rotate(-.6);ctx.fillStyle='#fbf8f1';ctx.fillRect(-10,-4,20,8);ctx.strokeRect(-10,-4,20,8);ctx.beginPath();ctx.moveTo(-3,-4);ctx.lineTo(-3,4);ctx.moveTo(3,-4);ctx.lineTo(3,4);ctx.stroke()}
  ctx.restore();
}
/* Commander abilities: picked on ink cards, used in place of your defense line. */
const CMDS=[['guard','Keep guard','Your line glows. The first enemy to cross it is wounded.',1],['rally','Rally','Your team’s attackers at your spot need two guards to stop.',3],['splash','Ink Splash','Removes a guard for your first blocked attacker.',5]];
