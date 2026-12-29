/* System: quality. Guard client module size, syntax and split-loader references. */
const a=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'../../docs'),files=[];
function walk(dir){
  for(const e of fs.readdirSync(dir,{withFileTypes:true})){
    const f=path.join(dir,e.name);
    if(e.isDirectory())walk(f);else if(e.isFile()&&f.endsWith('.js'))files.push(f);
  }
}
walk(root);
const large=files.filter(f=>fs.statSync(f).size>2048).map(f=>[path.relative(root,f),fs.statSync(f).size]);
a.deepEqual(large,[],'docs JavaScript files must stay at or below 2,048 bytes');
for(const f of files)new vm.Script(fs.readFileSync(f,'utf8'),{filename:f});
const loader=fs.readFileSync(path.join(root,'game/files.js'),'utf8');
const units=loader.match(/units=p\('units','([^']+)'\)/);
a.ok(units&&units[1].split(' ')[0]==='splits','split helper loader must precede public unit modules');
const split=fs.readFileSync(path.join(root,'units/splits.js'),'utf8');
const refs=[...split.matchAll(/inkSplitPaths\('(units|ink-flow|game)','([^']+)'/g)];
a.ok(refs.length>=3,'split loader groups must be present');
for(const entry of refs)for(const name of entry[2].split(' ')){
  a.ok(fs.existsSync(path.join(root,entry[1],name+'.js')),'missing split helper: '+entry[1]+'/'+name+'.js');
}
console.log('client modules ok: '+files.length+' files parse and satisfy the 2,048-byte cap');
