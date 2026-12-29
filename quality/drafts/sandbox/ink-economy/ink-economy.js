/* Illustrative path-cost comparison; no gameplay integration. */
var InkEconomy=(function(){
 function length(p){var n=0;for(var i=1;i<(p||[]).length;i++)n+=Math.hypot(p[i].x-p[i-1].x,p[i].y-p[i-1].y);return n;}
 function compare(p,b){var d=length(p),v=Math.max(1,b||400);return {distance:Math.round(d),share:Math.round(d/v*100),delay:Math.round(Math.max(0,d-v*.25)*.02)};}
 return {length:length,compare:compare};
}());
if(typeof module!=="undefined")module.exports=InkEconomy;