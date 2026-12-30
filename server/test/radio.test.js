/* System: quality. Replay radio events: server payload and client release order. */
const a=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
process.env.STEP=20;
const got=[],ws={readyState:1,send:s=>got.push(JSON.parse(s))};
const resolve=require('../lib/resolve'),G=require('../lib/state');G.wallets={};
const room={phase:'plan',seats:[0,1].map(team=>({team,ws,token:'t'+team,orders:{},bot:true}))};
resolve(room);
setTimeout(()=>{
  const beats=got.filter(m=>m.beat).map(m=>m.line),events=got.filter(m=>m.t==='battle').flatMap(m=>m.radio);
  a.deepEqual(events.slice(0,3).map(e=>e.at),[20,40,60]);
  a.deepEqual([...events.map(e=>e.line)].sort(),[...beats].sort());
  const seen=[],box={state:'radio',log:['HQ'],battle:{clock:0,radio:events.slice(0,3)},Sound:{radio(){}},render(){},handle:m=>seen.push(m),Playback:{tick(){}}};
  vm.createContext(box);vm.runInContext(fs.readFileSync(path.join(__dirname,'../../docs/game/radio-sync.js'),'utf8'),box);
  const at=c=>{box.battle.clock=c;box.Playback.tick();return box.log.length};
  a.deepEqual([at(0),at(20),at(59),at(60),at(0),at(40)],[1,2,3,4,1,3]); // forward, then Replay
  box.handle({t:'radio',beat:true});box.handle({t:'radio'});a.equal(seen.length,1);
  console.log('radio ok');process.exit(0);
},150);
