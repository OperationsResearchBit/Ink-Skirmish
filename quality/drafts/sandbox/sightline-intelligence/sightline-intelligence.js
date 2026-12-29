/* Fog-safe report aging; stores no positions or vectors. */
var SightlineIntel=(function(){
 function report(level,age){if(level==="unknown")return "No contact";if(level==="presence")return age>30?"Contact report expired":"Presence detected nearby";if(level==="observed")return age>15?"Observation stale":"Visible unit observed";return "No contact";}
 return {report:report};
}());
if(typeof module!=="undefined")module.exports=SightlineIntel;