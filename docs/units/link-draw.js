/* System: unit presentation. */
/* System: unit presentation. Draw linked squad tethers and knots. */
function drawLink(c,list,time){ // list: [{link,team,x,y}]
    const seen={};
    for(const u of list){
      if(u.link===undefined)continue;
      const k=u.team+':'+u.link,a=seen[k];if(!a){seen[k]=u;continue}
      const mx=(a.x+u.x)/2,my=(a.y+u.y)/2,sag=Math.sin(time*3.5)*3,rgb=u.team?'31,90,166':'184,41,47';
      c.save();c.beginPath();c.moveTo(a.x,a.y);c.quadraticCurveTo(mx,my+sag,u.x,u.y);
      c.strokeStyle=`rgba(${rgb},.22)`;c.lineWidth=7;c.stroke();
      c.strokeStyle=`rgb(${rgb})`;c.lineWidth=2.2;c.setLineDash([6,3]);c.stroke();c.setLineDash([]);
      c.fillStyle='#2b1e14';c.strokeStyle='#d4af37';c.lineWidth=1.6;c.beginPath();c.roundRect(mx-14,my-9,28,18,9);c.fill();c.stroke();
      c.fillStyle='#fdfaf2';c.font='700 10px Georgia,serif';c.textAlign='center';c.textBaseline='middle';c.fillText('×2',mx,my+.5);c.restore();
    }
  }
function knotLink(c,[x,y]){
    const loops=()=>{c.beginPath();c.ellipse(x,y,10,5,.6,0,7);c.stroke();c.beginPath();c.ellipse(x,y,10,5,-.6,0,7);c.stroke()};
    c.save();c.setLineDash([]);c.strokeStyle='#fdfaf2';c.lineWidth=7;loops();c.strokeStyle='#2b1e14';c.lineWidth=2.6;loops();
    c.fillStyle='#2b1e14';c.beginPath();c.arc(x,y,3.5,0,7);c.fill();c.restore();
  }
