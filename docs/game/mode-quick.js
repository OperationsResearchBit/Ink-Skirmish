/* Quick play: what differs from 5v5. Mode is read by opts, msgs, render, fallback, tap and init. */
const Mode={kb:'Play now',extraBtn:'',links:'<a href="5v5/" style="color:inherit">5v5 with friends</a>',
  kbOff:()=>state==='plan'||state==='radio',join:()=>({}),msg:()=>false,count:()=>humans,icon:()=>{},lobbyTap:()=>{},
  lobby:()=>box(30,380,660,200,'big',`Matchmaking\n${humans} of 10 joined\nBots fill in ${time}s`,42,'line-height:60px')};
