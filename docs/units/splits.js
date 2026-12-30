/* Load unit and presentation helpers before public modules. */
const inkSplitPaths=(d,s)=>s.split(' ').map(n=>d+'/'+n+'.js');
inkLoad([...inkSplitPaths('units','disk-data disk-face unlock-card link-draw link-plan vault-save'),...inkSplitPaths('ink-flow','glue-frame'),...inkSplitPaths('game','live-render drawers-gear drawers-playback battle-story hud-keys')]);
