/* System: UI. Fullscreen button for landscape mode. */
function addLandscapeFullscreen(root){
if(root.requestFullscreen&&document.fullscreenEnabled){
const b=document.createElement('button');b.id='fsbtn';b.textContent='⛶';b.setAttribute('aria-label','Fullscreen');
b.onclick=()=>(document.fullscreenElement?document.exitFullscreen():root.requestFullscreen()).catch(()=>{});
document.body.append(b);
}
}
