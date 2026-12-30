/* System: Strategy. Personality, veteran and synergy definitions. No maps or drawing. */
const TRAITS=['leadership','aggression','independence','support'],CAP=10,STEP=.5,VETERAN=300;
const DOCTRINES={mentors_call:'Mentor’s Call',last_stand:'Last Stand',coordinated:'Coordinated',independent:'Independent'};
const START={atk:[48,65,35,42],def:[55,40,30,60]};
// Labels come from how a dot has actually played; EARN marks earn one.
const EARN=3,SYNERGIES={anvil:['Anvil & Hammer',8],breakthrough:['Breakthrough',6],rally:['Rallying Bond',6],timing:['Perfect Timing',6],flexible:['Flexible Formation',6],warning:['Early Warning',6],loose:['Loose Command',6],flank:['Open Flank',6]};
// Each synergy nudges one trait. Only the FIGHT ones also affect battles.
const NUDGE={anvil:'support',breakthrough:'aggression',rally:'support',timing:'aggression',flexible:'independence',warning:'leadership',loose:'independence',flank:'independence'},FIGHT=['anvil','breakthrough','rally'];
const LEVEL={guard:1,rally:3,splash:5}; // commander level needed for each ability
const level=xp=>1+Math.floor((xp||0)/100);
const REVEAL=3; // a synergy is only a hint until it has happened this often
module.exports={LEVEL,level,TRAITS,CAP,STEP,VETERAN,DOCTRINES,START,EARN,SYNERGIES,NUDGE,FIGHT,REVEAL};
