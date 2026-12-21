/* Banner shop prices and achievements. Shop: [coins, XP needed]; index 0 of each list is free.
   The server is the only judge of ownership. Achievement coins are small on purpose (a win pays 50). */
exports.CAT={color:[[0,0],[80,0],[80,20],[150,60],[200,100],[250,150]],pattern:[[0,0],[0,0],[60,0],[100,40],[150,100]],emblem:[[0,0],[50,0],[100,40],[100,60],[150,100]],
  skin:[[0,0],[60,0],[60,0],[120,30]],
  cast:[[0,0],[40,0],[60,0],[90,20],[120,60]]}; // army painters: Nell free, then Marco, Dot, Sam, Ravi // line skins: Ink, Crayon, Pencil, Powder. Prices are a starting guess.
exports.CH=[
 {id:'first',n:'First Splat',d:'Finish your first match',coins:20,goal:1,stat:'games'},
 {id:'win',n:'Top Brush',d:'Win a match',coins:30,goal:1,stat:'wins'},
 {id:'buy',n:'Fresh Paint',d:'Buy a banner item',coins:15,goal:1,stat:'buys'},
 {id:'g10',n:'Studio Regular',d:'Play 10 matches',coins:40,goal:10,stat:'games'},
 {id:'w5',n:'Gallery Wall',d:'Win 5 matches',coins:60,goal:5,stat:'wins'},
 {id:'xp150',n:'Old Master',d:'Reach 150 XP',coins:50,goal:150,stat:'xp'}];
