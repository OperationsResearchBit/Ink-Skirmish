function play(){tx({t:'join',...Mode.join()})}
$('kb').onclick=play;
if(Mode.init)Mode.init();
$('how').onclick=()=>{tutOn=true;try{localStorage.removeItem('inkTut')}catch(e){}$('opts').hidden=true;render();Banner.say('Your next match starts with the first-order lesson.')};
Recovery.mount($('p-account'),{restore:code=>tx({t:'recover',code})});
Banner.mount($('opts'),{send:tx,onchange:refresh});$('gear').onclick=()=>{$('opts').hidden=!$('opts').hidden};
FLOW.mount();render();connect();
document.fonts.ready.then(()=>{Banner.invalidate();refresh()});
requestAnimationFrame(frame);
