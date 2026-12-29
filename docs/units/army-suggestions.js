/* System: UI. Suggested role picks and the complete dot shelf. */
function armySuggestedRows(box,xp,show,grid){
  if(grid)for(const [k,n,names] of [['atk','Suggested attackers',['Ink','Turbo','Extreme','Fire','Laser']],['def','Suggested defenders',['Solar','Thorn','Align','Ice','Metal']]]){
    const row=document.createElement('div');row.innerHTML='<b>'+n+'</b><br>';row.style.margin='8px 0';
    for(const name of names){
      const i=UNITS.findIndex(u=>u.n===name),u=UNITS[i],b=document.createElement('button'),open=xp>=u.xp;
      b.style.cssText='width:19%;padding:2px;border:0;background:none;color:inherit;font-size:11px';b.disabled=!open;b.style.opacity=open?1:.45;
      b.append(portrait(u,k,48),document.createElement('br'),open?name:name+' 🔒');
      b.onclick=()=>{army[k]=i;try{localStorage.setItem('inkArmy',JSON.stringify(army))}catch(e){}show()};row.append(b);
    }
    box.querySelector('.picks').append(row);
  }
  if(grid)renderDotShelf(box.querySelector('.all'),xp,show);
}
