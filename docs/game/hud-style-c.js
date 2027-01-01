/* System: presentation. HUD responsive and motion styles. */
const HUD_CSS_C=`#hrow button.atk.on::after,#hrow button.def.on::after{content:'';position:absolute;left:12%;right:12%;bottom:3px;height:11px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 12' preserveAspectRatio='none'%3E%3Cpath d='M3 8Q45 3 90 6M82 2l12 4-11 5' fill='none' stroke='%23fdfaf2' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E") 0 0/100% 100% no-repeat;animation:inkdraw .45s ease-out both}
#hrow button.def.on::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 12' preserveAspectRatio='none'%3E%3Cpath d='M5 6H95M10 2v8M90 2v8' fill='none' stroke='%23fdfaf2' stroke-width='2.8' stroke-linecap='round'/%3E%3C/svg%3E");animation-name:inkpress}
@keyframes inkdraw{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}@keyframes inkpress{from{clip-path:inset(0 50%)}to{clip-path:inset(0)}}
@media(prefers-reduced-motion:reduce){#hrow button.on::after{animation:none!important}}
#hzoom{display:flex;gap:8px;justify-content:center;align-items:center;margin:0 0 10px}@media(orientation:landscape){#hzoom{display:none}}
#hrow{display:flex;gap:7px;padding-bottom:5px;max-width:560px;margin:auto}@media(prefers-reduced-motion:reduce){#hmore{transition:none}}
@media(orientation:landscape) and (max-height:500px){#hdock #htab{left:96px}}`;
