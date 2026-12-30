/* System: Gameplay. Standings: placed players only, order, ties, paging, own row and the field allowlist. */
const a=require('assert'),os=require('os'),path=require('path');
process.env.WALLETS=path.join(os.tmpdir(),'ink-stand-'+process.pid+'.json');
const {board}=require('../lib/standings');
const W={};const add=(id,r,games,hist=[])=>W[id]={nick:'N'+id,coins:9,xp:9,code:'SECRET',ladder:{r,games,hist}};
for(let n=0;n<60;n++)add('p'+String(n).padStart(2,'0'),1000+n,6);
add('tie',1059,9);add('new',2000,4);add('up',900,6,[{from:800,to:860},{from:860,to:900}]);
const one=board(W,'p00','top',0),two=board(W,'p00','top',1);
a.equal(one.rows.length,50);a.equal(one.pages,2);a.equal(two.rows.length,12);a.equal(two.rows[0].pos,51);
a.equal(one.rows[0].nick,'Ntie','equal rating: more games first');a.ok(!one.rows.some(r=>r.nick==='Nnew'),'provisional players hold no place');
a.equal(one.you.pos,61,'own row even when off the page');
a.equal(board(W,'new','top',0).you.pos,null);
a.equal(board(W,'p00','rising',0).rows[0].nick,'Nup');a.equal(board(W,'p00','rising',0).rows[0].gain,100);
a.equal(board(W,'p00','top',99).page,1);
for(const r of [...one.rows,one.you])a.deepEqual(Object.keys(r).sort(),['gain','games','nick','pos','r','tier']);
a.ok(!/SECRET|coins|hist|"p00"/.test(JSON.stringify(one)));
console.log('standings ok');
