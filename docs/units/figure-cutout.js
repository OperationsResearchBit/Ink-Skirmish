function trim(c){
  const g=c.getContext('2d'),W=c.width,d=g.getImageData(0,0,W,c.height),a=d.data,seen=new Uint8Array(W*c.height);
  for(let i=0;i<seen.length;i++){
    if(seen[i]||a[i*4+3]<16)continue;
    const part=[i];seen[i]=1;let lo=i%W,hi=lo;
    for(let n=0;n<part.length;n++){const q=part[n],x=q%W;lo=Math.min(lo,x);hi=Math.max(hi,x);
      for(const r of [q-1,q+1,q-W,q+W])if(r>=0&&r<seen.length&&!seen[r]&&a[r*4+3]>=16){seen[r]=1;part.push(r)}}
    if(hi-lo<4)for(const q of part)a[q*4+3]=0;
  }
  g.putImageData(d,0,0);return c;
}
function cutout(col,row){
  const key=col+':'+row;if(CUTS[key])return CUTS[key];
  const make=()=>{const c=document.createElement('canvas');c.width=124+PAD*2;c.height=96+PAD*2;return c};
  const art=make();art.getContext('2d').drawImage(ART,col*124,row*96,124,96,PAD,PAD,124,96);trim(art);
  const silhouette=colour=>{const c=make(),g=c.getContext('2d');g.drawImage(art,0,0);
    g.globalCompositeOperation='source-in';g.fillStyle=colour;g.fillRect(0,0,c.width,c.height);return c};
  const out=make(),g=out.getContext('2d'),ring=(s,r)=>{for(let a=0;a<12;a++)g.drawImage(s,Math.cos(a*.5236)*r,Math.sin(a*.5236)*r)};
  const edge=silhouette('#6b5335');
  g.globalAlpha=.28;g.drawImage(edge,4,6);g.globalAlpha=1;
  if(row<4){ring(edge,5);ring(silhouette('#fffaea'),3.5)} // veteran art has its own splash, which a rim would turn to clutter
  g.drawImage(art,0,0);
  return CUTS[key]=out;
}
