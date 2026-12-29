/* System: presentation. HUD base styles. */
const HUD_CSS_A=`.hud{position:fixed;left:0;right:0;z-index:5;display:none;background:#f4e8cb;color:#2b1a10;font:900 14px Nunito,sans-serif;text-align:center;white-space:pre-line}
html.battle #view{background:#e4d6b8}html.battle .hud{display:block}html.battle #gear,html.battle #vault-open{display:none}
#htop{top:0;padding:calc(6px + env(safe-area-inset-top,0px)) 40px 6px;border-bottom:3px solid #b08935}
#hdock{bottom:0;padding:0 8px calc(8px + env(safe-area-inset-bottom,0px));border-radius:18px 18px 0 0;border-top:1.5px solid #6e543c;box-shadow:inset 0 1.5px 0 #fffdf6,0 -2px 6px rgba(43,30,20,.12),0 -10px 26px rgba(36,23,14,.26)}
#hdock #htab{position:absolute;left:50%;transform:translateX(-50%);top:-21px;width:148px;height:44px;border:0;padding:6px 0 0;background:none;touch-action:none;cursor:grab}
#htab svg{position:absolute;left:0;top:0;width:148px;height:23px;z-index:-1}#hdock{isolation:isolate}
#hmore{height:0;overflow:hidden;transition:height 300ms cubic-bezier(.22,1,.36,1)}#hmore.drag{transition:none}
#hmore>div{padding-top:24px}#hmore #vault-tray{position:static;transform:none;visibility:visible;transition:none;max-width:560px;margin:0 auto 8px;border:1px solid #8c7355;border-radius:12px;box-shadow:inset 0 2px 6px rgba(36,23,14,.18)}#hmore #vault-tray[hidden]{display:none}#hmore #vault-tray .top button:last-child{display:none}`;
