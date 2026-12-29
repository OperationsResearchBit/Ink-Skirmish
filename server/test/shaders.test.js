/* System: quality. Some Android WebViews refuse to link a name used as both attribute and uniform. */
const a=require('assert'),fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../../docs/game/cloth-gl.js'),'utf8');
const names=kind=>[...src.matchAll(new RegExp(kind+' \\w+ ([\\w,]+);','g'))].flatMap(m=>m[1].split(','));
const attrs=names('attribute'),uniforms=names('uniform');
a.ok(attrs.length&&uniforms.length,'shader declarations not found');
a.deepEqual(attrs.filter(n=>uniforms.includes(n)),[],'name used as both attribute and uniform');
for(const n of attrs)a.ok(src.includes("['"+n+"',"),'attribute not bound: '+n);
console.log('shader names ok');
