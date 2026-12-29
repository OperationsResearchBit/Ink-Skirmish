/* System: UI. Review HUD snapshot and pen-state adapter. */
(function(g){function mount(root,view,data,action){
var hud=document.createElement('section');hud.className='doc-hud';
hud.innerHTML='<header><div class="name"></div><div class="counts"><span>CRIMSON <b data-n="red">6</b></span><span>ROUND <b data-n="round">2</b></span><span>COBALT <b data-n="blue">6</b></span></div></header><footer><p></p><nav><button data-a="attack">ATTACK</button><button data-a="ready">READY</button><button data-a="defend">DEFEND</button></nav></footer>';
root.appendChild(hud);var $=s=>hud.querySelector(s),active=null;
function count(k,x){var n=$('[data-n="'+k+'"]'),v=String(Math.max(0,Number(x)||0));if(n.textContent!==v){n.textContent=v;n.classList.remove('pulse');void n.offsetWidth;n.classList.add('pulse')}}
function update(d){d=d||{};if(d.scenario!==undefined)$('.name').textContent=d.scenario;if(d.caption!==undefined)$('footer p').textContent=d.caption;['red','blue','round'].forEach(k=>{if(d[k]!==undefined)count(k,d[k])})}
function down(e){if(e.isPrimary===false)return;active=e.pointerId;hud.classList.add('drawing')}
function up(e){if(active!==e.pointerId)return;active=null;hud.classList.remove('drawing')}
view.addEventListener('pointerdown',down);g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);view.addEventListener('lostpointercapture',up);
hud.querySelectorAll('[data-a]').forEach(b=>b.addEventListener('click',()=>action&&action(b.dataset.a)));update(data);
return{update:update,destroy:function(){view.removeEventListener('pointerdown',down);g.removeEventListener('pointerup',up);g.removeEventListener('pointercancel',up);view.removeEventListener('lostpointercapture',up);hud.remove()}};
}g.InkDocHud={mount:mount}})(window);
