/* System: UI. Pre-match Muster card. */
/* Dismissible pre-match roster. It is an informational overlay; the uncovered board stays interactive. */
(()=> {
  const root=document.createElement('div');
  root.id='muster-layer';
  root.innerHTML='<button id="muster-reopen" type="button" hidden>Muster</button><section id="muster-card" hidden aria-label="Match muster" role="dialog" aria-modal="false"><header><strong>FIELD MUSTER</strong><button id="muster-close" type="button" aria-label="Close muster">×</button></header><div id="muster-teams"></div><p class="muster-foot">Your teams are set. Draw your orders when ready.</p></section>';
  document.body.append(root);
  const style=document.createElement('style');
  style.textContent=`
#muster-layer{position:fixed;inset:0;z-index:4;pointer-events:none;color:#2b1a10;font:700 12px Nunito,sans-serif}
#muster-card{pointer-events:auto;position:absolute;top:8px;left:50%;transform:translateX(-50%);box-sizing:border-box;width:min(94vw,520px);max-height:min(calc(100% - 16px),570px);overflow:auto;background:#f4e8cb;border:3px solid #8b6a3f;border-radius:15px;box-shadow:0 7px 24px #24170e66;padding:8px}
#muster-card[hidden],#muster-reopen[hidden]{display:none}
#muster-card header{position:sticky;top:-8px;background:#f4e8cb;display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #b08935;padding:1px 2px 6px;font:900 16px Georgia,serif;letter-spacing:1.2px}
#muster-card header button{pointer-events:auto;border:0;border-radius:8px;background:#2b1a10;color:#fff8e8;font-size:22px;width:34px;height:32px}
#muster-teams{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding-top:7px}
.muster-team{min-width:0;background:#fbf7ed;border:1px solid #c6a875;border-radius:10px;padding:5px}
.muster-team h3{margin:0 0 5px;font:900 12px Georgia,serif;letter-spacing:.7px}
.muster-player{display:flex;align-items:center;gap:5px;min-height:48px;padding:3px 0;border-top:1px solid #e2d4b9}
.muster-player canvas{width:25px;height:34px;flex:none}
.muster-copy{min-width:0;line-height:1.18}
.muster-name{font-weight:900;font-size:12px;overflow-wrap:anywhere}
.muster-meta,.muster-style{font-size:10px;color:#5c4a34;margin-top:2px;overflow-wrap:anywhere}
.muster-bot{display:inline-block;background:#ded0b5;border-radius:4px;padding:1px 4px;font-size:9px;margin-left:3px}
.muster-foot{margin:6px 2px 0;text-align:center;font-size:10px;color:#66543d}
#muster-reopen{pointer-events:auto;position:absolute;top:8px;right:8px;border:2px solid #8b6a3f;border-radius:18px;background:#f4e8cb;color:#2b1a10;padding:6px 11px;font:900 11px Georgia,serif}
@media(orientation:landscape){#muster-card{top:6px}#muster-teams{gap:12px}.muster-player{min-height:43px}}
@media(orientation:landscape) and (max-height:500px){
#muster-card{width:min(96vw,760px);top:4px;max-height:calc(100% - 6px);padding:3px 6px}
#muster-card header{top:-3px;font-size:12px;padding:0 2px 2px}#muster-card header button{height:28px;width:44px;font-size:18px}
#muster-teams{gap:8px;padding-top:3px}.muster-team{padding:1px 5px}.muster-team h3{margin:0;font-size:10px}
.muster-player{min-height:0;height:23px;padding:0;gap:4px}.muster-player canvas{width:14px;height:19px}
.muster-copy{flex:1;display:flex;align-items:baseline;gap:5px;white-space:nowrap}
.muster-name{font-size:11px;flex:none}.muster-meta,.muster-style{margin:0;font-size:9px;overflow:hidden;text-overflow:ellipsis;min-width:0}.muster-style{flex:none}
.muster-foot{display:none}}
@media(max-width:340px) and (orientation:portrait){#muster-card{width:96vw;padding:6px}.muster-team{padding:3px}.muster-player{gap:3px}.muster-player canvas{width:21px;height:30px}.muster-name{font-size:11px}}
`;
  document.head.append(style);
  const card=root.querySelector('#muster-card'),teams=root.querySelector('#muster-teams'),close=root.querySelector('#muster-close'),reopen=root.querySelector('#muster-reopen');
  let active=false;
  function banner(c,cfg){
    const B=window.BN;if(!B||!B.PAL)return;
    const cv=document.createElement('canvas');cv.width=72;cv.height=96;
    const g=cv.getContext('2d'),P=B.PAL[cfg?.color]||B.PAL[0],sx=72/B.W,sy=96/B.H;
    g.save();g.scale(sx,sy);B.shape(g);g.fillStyle=P.c;g.fill();g.clip();g.fillStyle=g.strokeStyle=P.p;B.drawPat(g,cfg?.pattern||0,B.W,B.H,1);
    g.fillStyle=P.t;g.save();g.translate(B.W/2,B.H*.46);B.emblem(g,cfg?.emblem||0,105);g.restore();
    if(cfg?.skin===1){g.fillStyle='rgba(255,255,255,.10)';for(let y=0;y<B.H;y+=70)g.fillRect(0,y,B.W,8)}
    if(cfg?.skin===2){g.fillStyle='rgba(0,0,0,.12)';for(let x=0;x<B.W;x+=52)g.fillRect(x,0,5,B.H)}
    if(cfg?.skin===3){g.fillStyle='rgba(255,255,255,.12)';for(let y=0;y<B.H;y+=48)for(let x=0;x<B.W;x+=48)g.fillRect(x,y,4,4)}
    g.restore();g.save();g.scale(sx,sy);B.shape(g);g.lineWidth=18;g.strokeStyle=P.t;g.stroke();g.restore();c.append(cv);
  }
  function render(roster){
    teams.replaceChildren();
    [0,1].forEach((side)=>{
      const group=document.createElement('section');group.className='muster-team';
      const h=document.createElement('h3');h.textContent=side===0?'✦ TEAM 1':'✦ TEAM 2';group.append(h);
      (roster?.[side]?.players||[]).slice(0,5).forEach(p=>{
        const item=document.createElement('div');item.className='muster-player';
        const cv=document.createElement('span');if(!p.bot)banner(cv,p.banner);else cv.textContent='♟';
        const copy=document.createElement('div');copy.className='muster-copy';
        const name=document.createElement('div');name.className='muster-name';name.textContent=p.name|| (p.bot?'Bot':'Painter');
        if(p.bot){const mark=document.createElement('span');mark.className='muster-bot';mark.textContent='BOT';name.append(mark)}
        const meta=document.createElement('div');meta.className='muster-meta';
        meta.textContent=p.bot?'Automated squad':([p.tier,p.distinctions?.join(' · ')].filter(Boolean).join(' · ')||'New painter');
        const play=document.createElement('div');play.className='muster-style';play.textContent=p.bot?'':(p.playstyle||'Balanced');
        copy.append(name,meta,play);item.append(cv,copy);group.append(item);
      });
      teams.append(group);
    });
  }
  // Keep the card and its buttons between the status bar and the order tray, which sit above this layer.
  let watch;
  function place(){
    const top=document.getElementById('htop'),dock=document.getElementById('hdock');
    root.style.top=(top?.offsetHeight||0)+'px';
    root.style.bottom=(dock?.offsetHeight?dock.offsetHeight+24:0)+'px'; // 24px: the tray tab sticks up
  }
  function show(roster){
    if(!Array.isArray(roster))return;
    active=true;render(roster);card.hidden=false;reopen.hidden=true;
    if(!watch){watch=new ResizeObserver(place);for(const id of ['htop','hdock']){const e=document.getElementById(id);if(e)watch.observe(e)}}
    place();
  }
  function hide(){active=false;card.hidden=true;reopen.hidden=true}
  close.onclick=()=>{card.hidden=true;reopen.hidden=false};
  reopen.onclick=()=>{if(active){card.hidden=false;reopen.hidden=true}};
  window.Muster={show,hide};
})();
