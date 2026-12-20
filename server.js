/* Ink Skirmish server. Pieces live in server/ (config, rules, wallet, rooms, match flow); see README. */
const http=require('http'),fs=require('fs'),path=require('path');
const {WebSocketServer}=require('ws');
const G=require('./server/state'),{PORT}=require('./server/config'),sweep=require('./server/sweep');
const server=http.createServer((req,res)=>{
  if(req.url.split('?')[0]!=='/'){res.writeHead(404);return res.end()}
  res.writeHead(200,{'content-type':'text/html; charset=utf-8'});
  fs.createReadStream(path.join(__dirname,'docs/online.html')).pipe(res);
});
new WebSocketServer({server,maxPayload:8192}).on('connection',require('./server/conn'));
G.store.load().then(w=>{
  G.wallets=w;
  for(const t in w)w[t].seen??=Date.now(); // wallets from before this feature start their clock now
  sweep();setInterval(sweep,6*3600e3).unref();
  server.listen(PORT,()=>console.log(`Ink Skirmish on http://localhost:${PORT} (${Object.keys(w).length} wallets, storage: ${G.store.remote?'Supabase':'file'})`));
}).catch(e=>{console.error('Could not load wallets:',e.message);process.exit(1)});
for(const sig of ['SIGTERM','SIGINT'])process.on(sig,()=>G.store.flush().finally(()=>process.exit(0))); // save pending changes when Render stops the server
