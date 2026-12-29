/* Six selected units form one six-dot shelf squad. */
INK.vaultFormation=function(parent,deployed,redraw,saveDeploy){
    const wrap=document.createElement('section');
    wrap.style.cssText='margin:8px 0;padding:9px;background:#eee3cc;border:1.5px solid #9b805b;border-radius:12px';
    const head=document.createElement('b');head.textContent='Your six-dot formation';wrap.append(head);
    const note=document.createElement('small');note.textContent=' · '+deployed.length+'/6 selected · collection display only';note.style.display='block';wrap.append(note);
    const grid=document.createElement('div');
    grid.style.cssText='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;max-width:270px;margin:8px auto 0';
    for(let slot=0;slot<6;slot++){
      const cell=document.createElement('div'),i=deployed[slot];
      cell.style.cssText='min-height:70px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#fdfaf2;border:1px dashed #a58a63;border-radius:9px;font-size:10px';
      if(i!==undefined&&UNITS[i]){
        cell.append(portrait(UNITS[i],'atk',40,false));
        const label=document.createElement('span');label.textContent=(slot+1)+'. '+UNITS[i].n;cell.append(label);
        const remove=document.createElement('button');remove.textContent='Remove';remove.onclick=()=>{deployed.splice(0,deployed.length,...deployed.filter(x=>x!==i));saveDeploy();redraw()};cell.append(remove);
      }else{
        const n=document.createElement('b');n.textContent=String(slot+1);n.style.cssText='font-size:20px;color:#9b805b';cell.append(n);
        const label=document.createElement('span');label.textContent='Empty';cell.append(label);
      }
      grid.append(cell);
    }
    wrap.append(grid);parent.append(wrap);
};
