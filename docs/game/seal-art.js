/* System: UI. Wax seal drawings for Attack, Ready and Defend (EAS-019, EAS-034, from Easel). */
(()=>{
const wax='M32 3c6-1 9 4 15 5s9 6 9 11 6 8 5 14-5 8-6 13-5 9-11 10-8 6-13 5-10-3-15-5-10-6-10-12-5-9-3-15 5-8 7-13 6-9 11-9 6-3 11-4z';
const ink='fill="none" stroke="#fdf6e6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
const mark={
  Attack:`<path d="M44 15l-1 8-18 19-7-7 19-18zM15 33l16 16M21 43l-8 8" ${ink}/>`,
  Defend:`<path d="M32 15l15 5v11c0 10-15 18-15 18S17 41 17 31V20zM32 21v21M23 29h18" ${ink}/>`,
  Ready:`<g transform="rotate(-28 32 32)"><path d="M28 17a5 5 0 1 1 8 0c-2 3-2 8-1 12h7v8H22v-8h7c1-4 1-9-1-12zM19 43h26" ${ink}/></g><path d="M15 46l-4 4M22 49l-2 5" ${ink}/>`
};
const tone={Attack:'#a9242b',Defend:'#1f4f94',Ready:'#a4551f'};
window.SEAL_ART=name=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path class="wax" d="${wax}" fill="${tone[name]}" stroke="#fdf6e6" stroke-opacity=".55" stroke-width="1.5"/><circle cx="32" cy="32" r="23" fill="none" stroke="#000" stroke-opacity=".3" stroke-width="3"/><path d="M12 25C16 13 28 7 40 10" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>${mark[name]}</svg>`;
})();
