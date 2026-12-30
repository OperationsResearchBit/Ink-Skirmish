/* System: quality. Banner prices, XP-only labels and offline state. */
const a=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const sent=[],btn=[];
const node=()=>({style:{},append(){},setAttribute(){},set onclick(f){this.go=f}});
const win={};const ctx=vm.createContext({window:win,document:{createElement:node},localStorage:{getItem:()=>null,setItem(){}}});
for(const f of ['data','ui','wallet','chip','pane-chips','pane-next'])
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../../docs/banner',f+'.js'),'utf8'),ctx);
const B=win.BN;
B.mini=()=>({});
const chip=B.chip;B.chip=(...x)=>{const b=chip(...x);btn.push({k:x[0],i:x[1],b});return b};
B.sendFn=m=>sent.push(m);
const draw=()=>{btn.length=0;B.paneChips(node());B.paneNext(node())};
const get=(k,i)=>btn.find(c=>c.k===k&&c.i===i).b;
// Missing or malformed prices never throw and cannot be bought.
B.setWallet({coins:50,xp:0,owned:{color:[0]},shop:{color:[[0,0],null,[5]]}});
a.doesNotThrow(draw);
a.equal(get('color',1).disabled,true);a.equal(get('skin',1).disabled,true);
a.equal(B.priceLabel(B.price('color',2)),'Unavailable');
// XP-only items never show "0 coins".
a.equal(B.priceLabel([0,20]),'🔒 20 XP');B.wal.xp=20;a.equal(B.priceLabel([0,20]),'Unlock');
a.equal(B.priceLabel([80,20]),'80 coins');
// Offline after a session: owned items preview locally, locked ones are disabled, nothing is sent.
B.setWallet({owned:{color:[0,1],pattern:[0],emblem:[0],skin:[0]},shop:{color:[[0,0],[80,0],[1,0]]}});
B.offline();draw();
a.equal(get('color',2).disabled,true);
get('color',1).go();a.equal(B.cfg.color,1);a.equal(sent.length,0);
// Reconnect: the server's banner wins and taps go to the server again.
B.setWallet({banner:{color:0,pattern:0,emblem:0,skin:0}});draw();
a.equal(B.cfg.color,0);get('color',1).go();a.equal(sent[0].t,'equip');
console.log('banner ok');
