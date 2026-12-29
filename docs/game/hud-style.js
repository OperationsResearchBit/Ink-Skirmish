/* HUD presentation styles, loaded before hud.js. */
const HUD_CSS=`.hud{position:fixed;left:0;right:0;z-index:5;display:none;background:#f4e8cb;color:#2b1a10;font:900 14px Nunito,sans-serif;text-align:center;white-space:pre-line}
html.battle #view{background:#e4d6b8}html.battle .hud{display:block}html.battle #gear,html.battle #vault-open{display:none}
#htop{top:0;padding:calc(6px + env(safe-area-inset-top,0px)) 40px 6px;border-bottom:3px solid #b08935}
#hdock{bottom:0;padding:0 8px calc(8px + env(safe-area-inset-bottom,0px));border-radius:18px 18px 0 0;border-top:1.5px solid #6e543c;box-shadow:inset 0 1.5px 0 #fffdf6,0 -2px 6px rgba(43,30,20,.12),0 -10px 26px rgba(36,23,14,.26)}
#hdock #htab{position:absolute;left:50%;transform:translateX(-50%);top:-21px;width:148px;height:44px;border:0;padding:6px 0 0;background:none;touch-action:none;cursor:grab}
#htab svg{position:absolute;left:0;top:0;width:148px;height:23px;z-index:-1}#hdock{isolation:isolate}
#hmore{height:0;overflow:hidden;transition:height 300ms cubic-bezier(.22,1,.36,1)}#hmore.drag{transition:none}
#hmore>div{padding-top:24px}#hmore #vault-tray{position:static;transform:none;visibility:visible;transition:none;max-width:560px;margin:0 auto 8px;border:1px solid #8c7355;border-radius:12px;box-shadow:inset 0 2px 6px rgba(36,23,14,.18)}#hmore #vault-tray[hidden]{display:none}#hmore #vault-tray .top button:last-child{display:none}
#hdock[data-state=peek] #vault-tray .top{display:none}#hdock[data-state=peek] #vault-tray .card{padding:3px}
#hdock[data-state=peek] #vault-tray .card>:first-child{display:block;width:30px!important;height:30px!important;margin:auto}
#hrow{padding-top:26px}#hdock.open #hrow{padding-top:8px}
#opts{box-shadow:inset 0 1.5px 0 #fffdf6,0 -10px 26px rgba(36,23,14,.26)}
#hrow button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;height:52px;min-width:0;flex:1;padding:0;border:2.5px solid var(--tone,#6e543c);border-radius:14px;background:var(--pale,#fdfaf2);color:var(--tone,#2b1e14);box-shadow:inset 0 0 0 1.5px #fffdf6,0 4px 0 rgba(43,30,20,.22);font:bold 12px Georgia,serif;letter-spacing:.6px;text-transform:uppercase}
#hrow svg{width:24px;height:24px}#hrow button.atk{--tone:#b8292f}#hrow button.def{--tone:#1f5aa6}#hrow button.ready{--tone:#fdfaf2;--pale:#2b1e14;border-color:#d4af37;box-shadow:inset 0 0 0 1.5px #e3c565,0 5px 0 rgba(43,30,20,.28)}
#hrow button.side{flex:0 0 48px;height:48px;background:#f9f3e4;font-size:9px}
#hrow button.on{background:var(--tone);color:#fdfaf2}
#hrow button.atk.on,#hrow button.def.on{position:relative;transform:translateY(-6px);height:60px;padding-bottom:9px;box-shadow:0 0 0 2px #d4af37,0 7px 0 rgba(43,30,20,.28)}
#hrow button.atk.on::after,#hrow button.def.on::after{content:'';position:absolute;left:12%;right:12%;bottom:3px;height:11px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 12' preserveAspectRatio='none'%3E%3Cpath d='M3 8Q45 3 90 6M82 2l12 4-11 5' fill='none' stroke='%23fdfaf2' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E") 0 0/100% 100% no-repeat;animation:inkdraw .45s ease-out both}
#hrow button.def.on::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 12' preserveAspectRatio='none'%3E%3Cpath d='M5 6H95M10 2v8M90 2v8' fill='none' stroke='%23fdfaf2' stroke-width='2.8' stroke-linecap='round'/%3E%3C/svg%3E");animation-name:inkpress}
@keyframes inkdraw{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}@keyframes inkpress{from{clip-path:inset(0 50%)}to{clip-path:inset(0)}}
@media(prefers-reduced-motion:reduce){#hrow button.on::after{animation:none!important}}
#hzoom{display:flex;gap:8px;justify-content:center;align-items:center;margin:0 0 10px}@media(orientation:landscape){#hzoom{display:none}}
#hrow{display:flex;gap:7px;padding-bottom:5px;max-width:560px;margin:auto}@media(prefers-reduced-motion:reduce){#hmore{transition:none}}`;
