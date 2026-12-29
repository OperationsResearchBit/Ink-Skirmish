/* System: UI. Turn pre-match roster and scout hint into a short field briefing. */
(function(g){
function briefing(roster,mine,hint){
var t=Array.isArray(roster)?roster:[],a=t[mine]||{},b=t[1-mine]||{};
var count=x=>{var p=x.players||[];return{humans:p.filter(v=>!v.bot).length,bots:p.filter(v=>v.bot).length,total:p.length}};
var rival=count(b),scout=String(hint||'').replace(/^(Ranked match\. |Unranked\. )/,'').trim(),counter='No reliable opponent tendency reported. Do not assume an objective is open.';
if(/all out on attack/i.test(scout))counter='Aggressive AI tendency: keep a defense order for a lane you cannot leave open.';
else if(/dig in and guard/i.test(scout))counter='Defensive AI tendency: vary your approach side instead of repeating one lane.';
else if(/spread their squads/i.test(scout))counter='Distributed AI tendency: choose a priority objective; avoid leaving every objective open.';
return{you:count(a),rival:rival,scout:scout||'No scout report. Do not assume a lane is open.',
rule:'Your attack path chooses its approach side; your defense path chooses the side it guards. Vary the lane or coordinate pressure. Hills and boosts can strengthen a defense.',
counter:counter};
}
g.InkMusterBriefing={briefing:briefing};
})(window);
