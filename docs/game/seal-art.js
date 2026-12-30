/* System: UI. Wax seal drawings for Attack, Ready and Defend (EAS-019, from Easel). */
(()=>{
const wax='M32 3c6-1 9 4 15 5s9 6 9 11 6 8 5 14-5 8-6 13-5 9-11 10-8 6-13 5-10-3-15-5-10-6-10-12-5-9-3-15 5-8 7-13 6-9 11-9 6-3 11-4z';
const ink='fill="none" stroke="#fdf6e6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
const mark={
  Attack:`<path d="M44 15l-1 8-18 19-7-7 19-18zM15 33l16 16M21 43l-8 8" ${ink}/>`,
  Defend:`<path d="M32 15l15 5v11c0 10-15 18-15 18S17 41 17 31V20zM32 21v21M23 29h18" ${ink}/>`,
  Ready:`<path d="M32 13c-7 9-7 17 0 26 7-9 7-17 0-26zM28 39c-2-13-17-13-15-2 1 6 9 5 8 0M36 39c2-13 17-13 15-2-1 6-9 5-8 0M22 41h20M32 42v9" ${ink}/>`
};
const tone={Attack:'#a9242b',Defend:'#1f4f94',Ready:'#8a4a24'};
window.SEAL_ART=name=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path class="wax" d="${wax}" fill="${tone[name]}"/><circle cx="32" cy="32" r="23" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="2"/>${mark[name]}</svg>`;
})();
