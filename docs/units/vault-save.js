/* System: units. Saves the six by permanent dot id. The old index list is still written, so a rollback keeps the shelf. */
INK.vaultSave={
  load(){
    try{
      const ids=JSON.parse(localStorage.getItem('inkSixIds'));
      const list=Array.isArray(ids)?ids.map(id=>UNITS.findIndex(u=>u.id===id)):JSON.parse(localStorage.getItem('inkDeploy')||'[]');
      return [...new Set(list.filter(i=>Number.isInteger(i)&&UNITS[i]))].slice(0,6);
    }catch(e){return []}
  },
  save(list){
    try{
      localStorage.setItem('inkDeploy',JSON.stringify(list));
      localStorage.setItem('inkSixIds',JSON.stringify(list.map(i=>UNITS[i].id)));
    }catch(e){}
  }
};
