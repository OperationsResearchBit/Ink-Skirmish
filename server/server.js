/* Ink Skirmish server. Pieces live in lib/ (config, rules, wallet, rooms, match flow); see README. */
const http=require('http'),fs=require('fs'),path=require('path');
const {WebSocketServer}=require('ws');
const G=require('./lib/state'),{PORT}=require('./lib/config'),sweep=require('./lib/sweep');
const server=http.createServer((req,res)=>{
  if(req.url.split('?')[0]!=='/'){res.writeHead(404);return res.end()}
  res.writeHead(200,{'content-type':'text/html; charset=utf-8'});
  const f=path.join(__dirname,'..','docs','online.html');
  fs.existsSync(f)?fs.createReadStream(f).pipe(res):res.end('Ink Skirmish server');
});
new WebSocketServer({server,maxPayload:8192}).on('connection',require('./lib/conn'));
G.store.load().then(w=>{
  G.wallets=w;
  for(const t in w)w[t].seen??=Date.now(); // wallets from before this feature start their clock now
  sweep();setInterval(sweep,6*3600e3).unref();
  server.listen(PORT,()=>console.log(`Ink Skirmish on http://localhost:${PORT} (${Object.keys(w).length} wallets, storage: ${G.store.remote?'Supabase':'file'})`));
}).catch(e=>{console.error('Could not load wallets:',e.message);process.exit(1)});
for(const sig of ['SIGTERM','SIGINT'])process.on(sig,()=>G.store.flush().finally(()=>process.exit(0))); // save pending changes when Render stops the server
