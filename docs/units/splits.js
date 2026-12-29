/* Load unit and presentation helpers before public modules. */
const p=(d,s)=>s.split(' ').map(n=>d+'/'+n+'.js');
inkLoad([...p('units','disk-data disk-face unlock-card link-draw link-plan'),...p('ink-flow','glue-frame'),...p('game','live-render drawers-gear drawers-playback battle-story')]);
