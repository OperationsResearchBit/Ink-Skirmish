function play(){tx({t:'join',...Mode.join()})}
$('kb').onclick=play;
if(Mode.init)Mode.init();
$('how').onclick=()=>{tutOn=true;try{localStorage.removeItem('inkTut')}catch(e){}$('opts').hidden=true;render();Banner.say('Your next match starts with the first-order lesson.')};
Recovery.mount($('p-account'),{restore:code=>ws&&ws.readyState===1?tx({t:'recover',code}):Recovery.error('You are offline. Reconnect, then restore.')});
Banner.mount($('opts'),{send:tx,onchange:refresh});$('gear').onclick=()=>{$('opts').hidden=!$('opts').hidden};
FLOW.mount();render();connect();
document.fonts.ready.then(()=>{Banner.invalidate();refresh()});
requestAnimationFrame(frame);
/* Swipe up on the Options button to open the panel, swipe down to close it. */
{let y0=null;const g=$('gear');g.addEventListener('pointerdown',e=>{y0=e.clientY});
g.addEventListener('pointerup',e=>{const d=y0===null?0:e.clientY-y0;y0=null;if(Math.abs(d)>30){$('opts').hidden=d>0;g.addEventListener('click',c=>c.stopImmediatePropagation(),{capture:true,once:true})}})}
