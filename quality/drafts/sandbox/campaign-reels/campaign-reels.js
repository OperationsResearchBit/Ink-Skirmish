/* System: UI. Review-only campaign field-reel selector. */
(function(g){
var chapters=[
['DAWN AT THE BRIDGE','A quiet river. Learn to read your rival.','FORD · BRIDGE · VILLAGE','Scout: enemy attacks Bridge; defends Village.','M20 170 C90 130 130 205 205 150 S320 95 385 150 S500 205 580 120'],
['ORCHARD CROSSROADS','Four spots, two arrows, one shield. Spend them well.','MILL · ORCHARD · CROSSROADS · BARN','Scout: enemy attackers target Crossroads.','M25 75 Q120 210 205 125 T390 145 T575 250'],
['NIGHT HARBOUR','Five spots. They guard the water and customs house.','DOCK · WAREHOUSE · LIGHTHOUSE · PIER · CUSTOMS','Scout: enemy defenders hold Dock and Lighthouse.','M25 260 C100 180 150 90 260 145 S420 280 575 105'],
['WINTER RIDGE','Six spots, three of each. They split their forces: find the pattern.','PASS · CABIN · LAKE · SUMMIT · MINE · FORT','No scout report. Enemy attackers west; defenders east.','M20 250 Q130 45 250 150 T420 90 T580 255']
];
g.CampaignReels={mount:function(root){var i=0,route=root.querySelector('.route');
function show(){var c=chapters[i];root.querySelector('[data-index]').textContent='FIELD DISPATCH · '+('0'+(i+1)).slice(-2)+' / 04';root.querySelector('[data-title]').textContent=c[0];root.querySelector('[data-copy]').textContent=c[1];root.querySelector('[data-spots]').textContent=c[2];root.querySelector('[data-scout]').textContent=c[3];route.setAttribute('d',c[4]);route.classList.remove('draw');void route.getBoundingClientRect();route.classList.add('draw');root.querySelector('[data-prev]').disabled=i===0;root.querySelector('[data-next]').disabled=i===3;}
root.querySelector('[data-prev]').onclick=function(){if(i){i--;show()}};root.querySelector('[data-next]').onclick=function(){if(i<3){i++;show()}};root.querySelector('[data-replay]').onclick=show;show();return{show:show};}};
})(window);
