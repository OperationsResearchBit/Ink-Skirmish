/* System: UI. Small helpers: toast message, progress bar, mini canvas. */
(function(B){
const queue=[];let shown=false;
function next(){
  const q=queue.shift();shown=!!q;if(!q)return;
  const d=document.createElement('div');d.textContent=q.text;d.setAttribute('role','status');
  d.style.cssText='position:fixed;left:50%;top:'+(typeof state!=='undefined'&&state==='done'?96:14)+'px;transform:translateX(-50%);z-index:9;background:#ffd23f;color:#16224a;font:900 15px Nunito,sans-serif;padding:8px 14px;border-radius:20px;max-width:90vw;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.3)';
  document.body.append(d);setTimeout(()=>{d.remove();next()},q.ms);
}
B.toast=function(list,text){
  const t=text||list.map(a=>`🏆 ${a.n} +${a.coins} coins`).join('   ');
  if(queue.some(q=>q.text===t))return;
  queue.push({text:t,ms:text?9000:4500});if(!shown)next();
};
B.bar=function(label,frac,thin){
  const d=document.createElement('div'),l=document.createElement('small'),p=document.createElement('div'),i=document.createElement('i');
  l.textContent=label;p.className='pb'+(thin?' thin':'');i.style.width=Math.round(Math.min(1,frac)*100)+'%';p.append(i);d.append(l,p);return d;
};
B.mini=function(w,h,fn){const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const x=c.getContext('2d');x.scale(2,2);fn(x);return c};
B.save=function(){try{localStorage.setItem('ink-banner',JSON.stringify(B.cfg))}catch(e){}};
})(window.BN);
