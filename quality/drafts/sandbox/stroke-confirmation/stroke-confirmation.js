/* System: UI. Keep valid order labels primary; show only nonredundant confirmations. */
(function(g){
function message(e,oldSpot,newSpot){
if(e==="placed")return{show:false,kind:"map",text:"Map label: "+newSpot};
if(e==="moved")return{show:oldSpot!==newSpot,kind:"replace",text:"Order moved · "+oldSpot+" → "+newSpot};
var m={short:["error","Too short. Your last order stays."],locked:["error","That order is locked. Choose the other order or READY."],ready:["lock","ORDERS LOCKED · Waiting for resolution."],blocked:["result","ATTACK STOPPED · The route was blocked."],breakthrough:["result","LINE BROKEN · Your force passed the opposing line."]};
var x=m[e];return x?{show:true,kind:x[0],text:x[1]}:{show:false,kind:"none",text:""};
}
g.InkStrokeConfirm={message:message};
})(window);
