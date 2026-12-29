/* Campaign chapters 3-4. */
CAMP.push(
 {n:'Night Harbour',t:'Five spots. They guard the water and the customs house.',a:2,d:2,ea:[0,1,0,1,0],ed:[1,0,1,0,0],sc:'d',
  sp:[['Dock',80,290],['Warehouse',220,170],['Lighthouse',110,80],['Pier',400,300],['Customs',520,150]],
  art:[['r',[[0,340],[200,350],[380,360],[600,330]]],['p',[[80,290],[220,170],[520,150]]],['p',[[220,170],[110,80]]],['p',[[220,170],[400,300]]],['h',330,70],['t',470,60]]},
 {n:'Winter Ridge',t:'Six spots, three of each. They split their forces: find the pattern.',a:3,d:3,ea:[1,1,1,0,0,0],ed:[0,0,0,1,1,1],sc:'',
  sp:[['Pass',90,290],['Cabin',100,150],['Lake',210,60],['Summit',330,200],['Mine',470,290],['Fort',510,100]],
  art:[['h',140,230],['h',260,300],['h',400,140],['h',320,60],['p',[[90,290],[330,200],[510,100]]],['p',[[100,150],[330,200],[470,290]]],['t',40,60],['t',550,230],['t',580,320]]}
);
const campHint=s=>{const nm=(v)=>s.sp.filter((_,i)=>v[i]).map(p=>p[0]).join(', ')||'nothing';
  return s.sc==='ad'?`Scout: they attack ${nm(s.ea)} and defend ${nm(s.ed)}.`:s.sc==='a'?`Scout: their attackers go to ${nm(s.ea)}.`:s.sc==='d'?`Scout: they defend ${nm(s.ed)}.`:'No scout report. Their attackers go west, their defenders east.'};
