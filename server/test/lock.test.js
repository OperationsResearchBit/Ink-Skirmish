const a=require('assert'),war=require('../lib/war');
war.fog=()=>{};
const {order}=require('../lib/orders');
const p={orders:{},team:0,name:'A'};p.room={phase:'plan',seats:[p]};
const one=[[100,300],[300,400]],two=[[500,500],[600,300]];
order(p,{k:'atk',pts:one});order(p,{k:'atk',pts:two});a.deepEqual(p.orders.atk.pts,two); // still drawing
order(p,{k:'atk',pts:one,done:true});order(p,{k:'atk',pts:two,done:true});a.deepEqual(p.orders.atk.pts,one); // locked
order(p,{k:'def',pts:two,done:true});a.deepEqual(p.orders.def.pts,two);
console.log('lock ok');process.exit();
