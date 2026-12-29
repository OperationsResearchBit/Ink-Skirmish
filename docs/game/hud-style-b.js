/* System: presentation. HUD interaction styles. */
const HUD_CSS_B=`#hdock[data-state=peek] #vault-tray .top{display:none}#hdock[data-state=peek] #vault-tray .card{padding:3px}
#hdock[data-state=peek] #vault-tray .card>:first-child{display:block;width:30px!important;height:30px!important;margin:auto}
#hrow{padding-top:26px}#hdock.open #hrow{padding-top:8px}
#opts{box-shadow:inset 0 1.5px 0 #fffdf6,0 -10px 26px rgba(36,23,14,.26)}
#hrow button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;height:52px;min-width:0;flex:1;padding:0;border:2.5px solid var(--tone,#6e543c);border-radius:14px;background:var(--pale,#fdfaf2);color:var(--tone,#2b1e14);box-shadow:inset 0 0 0 1.5px #fffdf6,0 4px 0 rgba(43,30,20,.22);font:bold 12px Georgia,serif;letter-spacing:.6px;text-transform:uppercase}
#hrow svg{width:24px;height:24px}#hrow button.atk{--tone:#b8292f}#hrow button.def{--tone:#1f5aa6}#hrow button.ready{--tone:#fdfaf2;--pale:#2b1e14;border-color:#d4af37;box-shadow:inset 0 0 0 1.5px #e3c565,0 5px 0 rgba(43,30,20,.28)}
#hrow button.side{flex:0 0 48px;height:48px;background:#f9f3e4;font-size:9px}
#hrow button.on{background:var(--tone);color:#fdfaf2}
#hrow button.atk.on,#hrow button.def.on{position:relative;transform:translateY(-6px);height:60px;padding-bottom:9px;box-shadow:0 0 0 2px #d4af37,0 7px 0 rgba(43,30,20,.28)}`;
