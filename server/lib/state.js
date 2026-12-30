/* Shared server state. wallets is replaced once at load, so always read G.wallets, never keep a copy. */
const path=require('path');
const DB=process.env.WALLETS||path.join(__dirname,'..','wallets.json'); // point WALLETS at a persistent disk to keep wallets across deploys
const store=require('../store')({file:DB,url:process.env.SUPABASE_URL,key:process.env.SUPABASE_SERVICE_KEY});
const G={store,wallets:{},open:null,ranked:null,rooms:new Map()}; // open/ranked: casual and Player vs rooms in the lobby; rooms: 5v5 invite rooms in the lobby
G.save=tokens=>store.save(G.wallets,tokens); // tokens: the wallets that changed (an array); leave out to check all
module.exports=G;
