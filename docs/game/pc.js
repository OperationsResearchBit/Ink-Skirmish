/* System: presentation. Playback button state and appearance. */
function paintPlayback(pause,paused,rates,speed,bar){
const look=(b,on)=>b.style.cssText=`min-width:44px;min-height:40px;font:900 15px Nunito,sans-serif;border:2px solid #2b1a10;border-radius:12px 9px 13px 8px;background:${on?'#2b1a10':'#fbf8f1'};color:${on?'#fbf8f1':'#2b1a10'}`;

    pause.textContent=paused?'▶':'❚❚';pause.setAttribute('aria-label',paused?'Play':'Pause');look(pause,paused);
    [...bar.children].slice(1).forEach(b=>look(b,false));rates.forEach(([r,b])=>look(b,r===speed));
  }

}
