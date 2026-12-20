/* Wallet backend 1: a local JSON file (a free Render plan wipes it on redeploy). */
const fs=require('fs');
module.exports=function fileBackend(file){
  return {
    load:async()=>{let w={};try{w=JSON.parse(fs.readFileSync(file))}catch{}return w},
    write:cur=>new Promise(res=>fs.writeFile(file,JSON.stringify(cur),e=>{e&&console.error(e);res()})),
  };
};
