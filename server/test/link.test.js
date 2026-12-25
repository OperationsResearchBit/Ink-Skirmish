/* Squad linking: drawn attacks can join a teammate's path or a bot's straight trail. */
const a=require('assert'),{pairs}=require('../lib/link');
const player={team:0,orders:{atk:{i:1,pts:[[360,550],[360,500]]}}};
const bot={team:0,bot:true,orders:{atk:{i:1}}};
pairs([player,bot]);
a.equal(player.orders.atk.link,0);
a.equal(bot.orders.atk.link,0);
a.deepEqual(player.orders.atk.knot,[360,550]);
a.equal(bot.orders.atk.knot,undefined);

player.orders.atk.link=4;player.orders.atk.knot=[1,2];
pairs([player,{team:1,orders:{atk:{i:1}}}]);
a.equal(player.orders.atk.link,undefined);
a.equal(player.orders.atk.knot,undefined);
console.log('link ok');
