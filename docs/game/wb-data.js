/* System: presentation. Woodland landmarks and safe cabin placements. */
/* Woodland scenery: WOOD_FORESTS first, then cabins on their edges. Looks only: no movement, damage or rewards. */

  const WOOD_FORESTS=[{x:90,y:520,radius:34},{x:630,y:470,radius:34},{x:265,y:300,radius:28},{x:465,y:295,radius:28},{x:170,y:660,radius:32}];
  const WOOD_LAKE={x:575,y:610,rx:62,ry:34};
  const WOOD_CLEAR=(x,y)=>x>55&&x<665&&y>265&&y<725&&SPOTS.every(s=>Math.hypot(s.x-x,s.y-y)>75)&&((x-WOOD_LAKE.x)/(WOOD_LAKE.rx+20))**2+((y-WOOD_LAKE.y)/(WOOD_LAKE.ry+20))**2>1;
  const WOOD_CABINS=WoodlandMini.generateCabins(WOOD_FORESTS,7,WOOD_CLEAR);
  const tree=(x,y)=>{ctx.fillStyle='#4f6b45';ctx.strokeStyle='#2b3a26';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x,y-14);ctx.lineTo(x+9,y+6);ctx.lineTo(x-9,y+6);ctx.closePath();ctx.fill();ctx.stroke()};
