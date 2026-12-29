/* System: UI. Button emblems and assembled HUD styles. */
const HUD_CSS=HUD_CSS_A+HUD_CSS_B+HUD_CSS_C;
INK.hudArt=function(){
const svg=d=>`<svg viewBox="0 0 32 32" aria-hidden="true">${d}</svg>`;
  const ART={
    Attack:svg('<circle cx="16" cy="16" r="15" fill="#b8292f" stroke="#fdfaf2" stroke-width="1.5"/><path d="M9 9L23 23M23 9L9 23M8 19l5 5M24 19l-5 5" stroke="#fdfaf2" stroke-width="2.2" stroke-linecap="round"/>'),
    Ready:svg('<circle cx="16" cy="16" r="15" fill="#d4af37"/><path d="M9 16l5 5 10-11" fill="none" stroke="#2b1e14" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
    Defend:svg('<path d="M16 2l13 5v9c0 8-13 15-13 15S3 24 3 16V7z" fill="#1f5aa6" stroke="#fdfaf2" stroke-width="1.5"/><path d="M16 7v18M9 13h14" stroke="#fdfaf2" stroke-width="2"/>'),
    Units:svg('<path d="M16 8l11 15H5z" fill="#2b1e14"/>'),
    '⚙':'<span style="font-size:22px">⚙</span>'};
return ART;
};
