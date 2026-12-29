/* System: presentation. Shared parchment panels, gradients and braid. */
function panel(x,y,w,h,r,fill,edge,lw=2){ctx.fillStyle=fill;ctx.strokeStyle=edge;ctx.lineWidth=lw;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();ctx.stroke()}
const shade=(x,y,w,h,...stops)=>{const g=ctx.createLinearGradient(x,y,x+w,y+h);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));return g};
const PARCH=()=>shade(0,0,720,0,'#d9c49a','#f4e8cb','#f7edd3','#f4e8cb','#d9c49a');
function braid(x,y0,y1){
  ctx.fillStyle='#4f6690';ctx.fillRect(x,y0,16,y1-y0);
  ctx.strokeStyle='#e6d3a3';ctx.lineWidth=2.4;
  for(const p of [0,Math.PI]){ctx.beginPath();for(let y=y0;y<=y1;y+=3)ctx.lineTo(x+8+5*Math.sin(y/7+p),y);ctx.stroke()}
}
const shade=(x,y,w,h,...stops)=>{const g=ctx.createLinearGradient(x,y,x+w,y+h);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));return g};

const PARCH=()=>shade(0,0,720,0,'#d9c49a','#f4e8cb','#f7edd3','#f4e8cb','#d9c49a');

function braid(x,y0,y1){
  ctx.fillStyle='#4f6690';ctx.fillRect(x,y0,16,y1-y0);
  ctx.strokeStyle='#e6d3a3';ctx.lineWidth=2.4;
  for(const p of [0,Math.PI]){ctx.beginPath();for(let y=y0;y<=y1;y+=3)ctx.lineTo(x+8+5*Math.sin(y/7+p),y);ctx.stroke()}
}
