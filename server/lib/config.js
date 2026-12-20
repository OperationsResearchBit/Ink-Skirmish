/* Server settings and fixed lists. Env vars override the timing. */
module.exports={
  PORT:process.env.PORT||3000,LOBBY:+process.env.LOBBY||5,PLAN:+process.env.PLAN||40,STEP:+process.env.STEP||2600,
  SPOTS:[['Ridge',170,350],['Bridge',360,500],['Village',550,350]],
  NAMES:['Alpha','Bravo','Charlie','Delta','Echo','Foxtrot','Golf','Hotel','India','Juliett'],
  DAY:864e5,STALE_DAYS:+process.env.STALE_DAYS||30,
};
