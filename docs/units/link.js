/* Draws the tether and ×2 clasp between linked squads. The server decides who is linked. */
(function(g){
  function draw(c,list,time){ // list: [{link,team,x,y}]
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
  g.SquadLinks={draw};
})(window);
