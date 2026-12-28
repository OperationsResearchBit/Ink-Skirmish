/* System: Maps. Objective spots and road geometry. Also holds server settings and lists. Env vars override the timing. */
const HQ=[360,690];
// Same points as the painted roads in docs/game/woodland-board.js.
const ROADS=[[170,350],[360,500],[550,350]].map(([x,y])=>[HQ,[(360+x)/2+(x<360?-25:25),(690+y)/2],[x,y]]);
module.exports={
  HQ,ROADS,
  PORT:process.env.PORT||3000,LOBBY:+process.env.LOBBY||20,PLAN:+process.env.PLAN||40,STEP:+process.env.STEP||2600,
  SPOTS:[['Ridge',170,350],['Bridge',360,500],['Village',550,350]],
  NAMES:['Alpha','Bravo','Charlie','Delta','Echo','Foxtrot','Golf','Hotel','India','Juliett'],
  DAY:864e5,STALE_DAYS:+process.env.STALE_DAYS||30,
};
