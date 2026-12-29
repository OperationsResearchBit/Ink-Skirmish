/* Compare victim-selection policies; not game resolution. */
var InterceptOrder=(function(){
 function choose(rows,policy){var a=rows.slice().sort(function(x,y){return x.arrival-y.arrival||x.id-y.id;});if(policy==="slowest")a.sort(function(x,y){return y.arrival-x.arrival||x.id-y.id;});return a[0]||null;}
 return {choose:choose};
}());
if(typeof module!=="undefined")module.exports=InterceptOrder;