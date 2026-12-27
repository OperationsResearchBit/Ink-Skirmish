/* System: Presentation. trails drawing, part 12 of 12. */
/* Dot squad record on the Army screen. Rank and wounds change only through battle. */
function squadShop(){
  const box=document.createElement('div');
  const draw=()=>{
    box.innerHTML=`<b style="font-family:'Permanent Marker',cursive;font-size:19px">Your dots</b><br><small>Rank is earned in battle. Wounds clear after a match without a beating.</small>`;
    for(const [k,n] of [['atk','Attack dots'],['def','Guard dots']]){
      const s=(wallet.squad||{})[k]||{r:0,hurt:false},card=document.createElement('div');
      card.style.cssText=INK_CARD+'margin:6px 0;padding:8px 12px;text-align:left';
      card.innerHTML=`<b>${n}</b> ${'★'.repeat(s.r)}${'☆'.repeat(3-s.r)}${s.hurt?' · wounded':s.r>=2?' · veterans':''}`;
      box.append(card);
    }
  };
  window.onSquad=()=>{if(box.isConnected)draw()};draw();return box;
}
/* Fog of war: dark beyond what your HQ can see. Drawing never lifts it; only moving dots do. Looks only. */
let WAR;
const stainsOnly=drawFog;
drawFog=function(){
  stainsOnly();
  WAR=WAR||Object.assign(document.createElement('canvas'),{width:660,height:500});
  const m=WAR.getContext('2d');m.globalCompositeOperation='source-over';m.clearRect(0,0,660,500);
  m.fillStyle='rgba(30,30,40,.74)';m.fillRect(0,0,660,500);m.globalCompositeOperation='destination-out';
  const see=(x,y,r)=>{const g=m.createRadialGradient(x-30,y-245,r*.55,x-30,y-245,r);g.addColorStop(0,'#000');g.addColorStop(1,'transparent');m.fillStyle=g;m.fillRect(0,0,660,500)};
  see(360,720,300);
  ctx.drawImage(WAR,30,245);
};
