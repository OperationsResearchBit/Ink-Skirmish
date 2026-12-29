/* System: UI. Field Sandbox: try two attacks and two defenses against a known rival plan. No rewards. */
function fieldLab(p=0){
  const d=document.createElement('dialog'),plan=FieldLab.PLANS[p],atk=[0,0,0],def=[0,0,0],say=document.createElement('p'),body=document.createElement('div');
  let res=null;
  d.style.cssText='background:#fbf8f1;color:#2b2b2b;border:3px solid #2b2b2b;border-radius:14px;width:min(94vw,420px);padding:12px';
  d.innerHTML=`<b style="font:20px 'Permanent Marker',cursive">Field Sandbox</b><br><small>Free practice. The rival plan is shown. Nothing is saved.</small>`;
  say.setAttribute('role','status');say.style.fontWeight=900;
  const sum=a=>a[0]+a[1]+a[2];
  function ui(){
    body.textContent='';
    FieldLab.PLANS.forEach((q,i)=>labBtn(body,(i===p?'● ':'')+q.name,()=>{d.close();fieldLab(i)}).setAttribute('aria-pressed',i===p));
    SPOTS.forEach((o,i)=>{
      const row=document.createElement('div');row.style.cssText='border-top:2px solid #2b2b2b;margin-top:8px;padding-top:6px';
      row.innerHTML=`<b>${o.n}</b> <small>Rival: ${plan.a[i]} attack, ${plan.d[i]} defend</small>${res?`<br><b>${res.mine[i]?'You take it. ':''}${res.theirs[i]?'Rival takes yours.':res.mine[i]?'':'No capture.'}</b>`:''}<br>`;
      for(const [label,a] of [['Attack',atk],['Defend',def]]){
        labBtn(row,`${label} + (${a[i]})`,()=>{a[i]++;ui()},res||sum(a)>=2);labBtn(row,'−',()=>{a[i]--;ui()},res||!a[i]).setAttribute('aria-label',`Remove ${label.toLowerCase()} from ${o.n}`)}
      body.append(row);
    });
    labBtn(body,'Resolve',()=>{res=FieldLab.resolve(atk,def,plan);ui()},res||sum(atk)<2||sum(def)<2);
    labBtn(body,'Reset',()=>{atk.fill(0);def.fill(0);res=null;ui()});labBtn(body,'Close',()=>d.close());
    say.textContent=res?`${res.result}: you took ${res.a}, they took ${res.b}.`:`${sum(atk)} of 2 attacks, ${sum(def)} of 2 defenses placed.`;
  }
  d.onclose=()=>d.remove();d.append(body,say);document.body.append(d);ui();d.showModal();
}
