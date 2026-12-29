/* System: UI. Turn pre-match roster and scout hint into a short field briefing. */
(function(g){
function briefing(roster,mine,hint){
var teams=Array.isArray(roster)?roster:[];
var side=teams[mine]||{},foe=teams[1-mine]||{};
var count=t=>{var p=t.players||[];return{humans:p.filter(x=>!x.bot).length,bots:p.filter(x=>x.bot).length,total:p.length}};
var rival=count(foe),text=String(hint||'').replace(/^(Ranked match\. |Unranked\. )/,'').trim();
var advice='A defender guards one approach side. Your attack path chooses its side, so vary the approach or coordinate pressure when a lane looks covered.';
if(/all out on attack/i.test(text))advice='Scout expects aggressive AI pressure. Keep a defense order available for a lane you cannot afford to leave open.';
else if(/dig in and guard/i.test(text))advice='Scout expects defensive AI. Avoid repeating one approach lane; change the attack path or coordinate another squad.';
else if(/spread their squads/i.test(text))advice='Scout expects distributed AI orders. Avoid leaving every objective uncontested; choose the objective that matters most to your plan.';
return{you:count(side),rival:rival,scout:text||'No scout report. Do not assume a lane is open.',advice:advice};
}
g.InkMusterBriefing={briefing:briefing};
})(window);
