/* Cap and save the six-dot selection. */
INK.vaultToggleDeploy=function(i,deployed,saveDeploy,redraw){
    if(wallet.xp<UNITS[i].xp)return;
    if(deployed.includes(i))deployed=deployed.filter(x=>x!==i);
    else if(deployed.length<6)deployed.push(i);
    saveDeploy();redraw();
};
