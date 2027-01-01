/* Run every test: node test/run.js  (prints one line per test; full output goes to test/last.log) */
const {spawnSync}=require('child_process'),fs=require('fs'),path=require('path');
let bad=0,log='';
for(const f of ['client-modules','rules','save','match','lock','dots','fair','speed','affinity','wallet','limits','ladder','ladder-rules','muster','arrival','contact','engage','shaders','sandbox','campaign','card-orders','clean','campaign-menu','banner','dot-id','toast','army-shelf','radio','near','sneak-march','request','sneak-march','standings','compat']){
  const r=spawnSync('node',[path.join(__dirname,f+'.test.js')],{encoding:'utf8'});
  log+=`== ${f}\n${r.stdout}${r.stderr}\n`;console.log(f,r.status?'FAILED':'ok');if(r.status){console.error(r.stdout||'',r.stderr||'')}bad+=!!r.status;
}
fs.writeFileSync(path.join(__dirname,'last.log'),log);process.exit(bad?1:0);
