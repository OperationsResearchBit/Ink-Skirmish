/* Banner cloth patterns: stripes, dots, waves, checks. */
(function(B){
B.drawPat=function(c,k,w,h,s){
  if(k===1){c.lineWidth=14*s;for(let q=-h;q<w;q+=36*s){c.beginPath();c.moveTo(q,0);c.lineTo(q+h,h);c.stroke()}}
  else if(k===2){for(let y=60*s;y<h;y+=40*s)for(let x=20*s;x<w;x+=40*s){c.beginPath();c.arc(x,y,5*s,0,7);c.fill()}}
  else if(k===3){c.lineWidth=5*s;for(let y=70*s;y<h;y+=44*s){c.beginPath();for(let x=0;x<=w;x+=10*s)c.lineTo(x,y+Math.sin(x/(28*s))*8*s);c.stroke()}}
  else if(k===4){for(let j=0;j*40*s<h;j++)for(let i=0;i*40*s<w;i++)if((i+j)%2)c.fillRect(i*40*s,j*40*s,40*s,40*s)}
};
})(window.BN);
