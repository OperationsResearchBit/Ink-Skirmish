/* Export the map spots and unit roster as Unity-ready JSON. Read only: changes no rules. */
(function(global){
  function build(){
    // The battlefield is the 660x500 area at (30,245), the same box the trails are clipped to.
    return {
      schemaVersion:'1.0.0',
      nodes:SPOTS.map(s=>({id:s.n.toLowerCase(),label:s.n,xNorm:(s.x-30)/660,yNorm:(s.y-245)/500})),
      units:UNITS.map(u=>({id:u.n.toLowerCase(),title:u.n,colorHex:u.c||'#2b1e14',unlockXp:u.xp}))
    };
  }
  function download(){
    const url=URL.createObjectURL(new Blob([JSON.stringify(build(),null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='ink_skirmish_unity_manifest.json';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  global.InkUnityExport={build,download};
})(window);
