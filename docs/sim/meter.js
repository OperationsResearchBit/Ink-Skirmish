/* System: UI (sim only). Formation time and the closest any dot came to an edge or rock, read from dot positions. */
const METER=(()=>{
  let walked=0,held=0,tight=Infinity;
  return{reset(){walked=0;held=0;tight=Infinity},
    tick(s,q){if(!q||s.state!=='moving')return;walked++;if(!q.hold)held++;
      for(const [x,y] of q.dots)tight=Math.min(tight,x-30,690-x,y-225,725-y,...s.blocks.map(b=>Math.hypot(x-b[0],y-b[1])-b[2]-9))},
    text:()=>walked?` · in formation ${Math.round(held/walked*100)}% · closest clearance ${tight.toFixed(0)}`:''};
})();
