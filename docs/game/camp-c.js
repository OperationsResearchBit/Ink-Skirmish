/* System: campaign data. Eight-chapter story, I-IV. Same record shape as camp-a.js. */
const CHRON=[
 {n:'The Misty Ford',t:'First crossing, mist hides the far bank. Cross now or wait?',a:1,d:1,ea:[1,0,0],ed:[0,0,0],sc:'ad',
  sp:[['Near Ford',90,255],['Midstream Stones',300,190],['Far Bank',510,95]],
  art:[]},
 {n:'The Sunlit Ridge',t:'High ground in full sun. Hold the ridge or advance through the trees?',a:1,d:1,ea:[0,0,1,0],ed:[0,0,0,0],sc:'a',
  sp:[['Lower Trail',80,290],['Woodland Fork',220,250],['Ridge Crest',400,105],['East Pass',530,255]],
  art:[]},
 {n:'Hold the Timber Span',t:'One bridge, one chokepoint. Attack the span or defend the bank?',a:2,d:1,ea:[1,0,0,0],ed:[0,1,0,0],sc:'ad',
  sp:[['West Bank',85,185],['Timber Span',280,185],['East Bank',485,185],['South Ford',280,315]],
  art:[]},
 {n:'Crimson Banners at Dusk',t:'Red banners over the stone bridge. Retake it at dusk or fall back?',a:2,d:2,ea:[1,0,0,1],ed:[0,0,1,0],sc:'ad',
  sp:[['Western Causeway',85,255],['Stone Bridge',280,190],['Banner Court',495,95],['Riverside Track',280,325]],
  art:[]}
];
