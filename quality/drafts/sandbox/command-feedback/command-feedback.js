/* Review-only command-loop feedback model. No game files import this. */
(function(root){
  function feedback(e){
    var map={
      attack_drawn:["ATTACK DRAWN","Your attack order is on the board."],
      defense_drawn:["DEFEND DRAWN","Your defense order is on the board."],
      acknowledged:["ORDERS RECEIVED","Both orders are visible to the command desk."],
      locked:["ORDERS LOCKED","Orders are set for this resolution."],
      blocked:["ATTACK STOPPED","The route was blocked; the objective was not reached."],
      breakthrough:["LINE BROKEN","Your force passed the opposing line."],
      captured:["OBJECTIVE TAKEN","Your force now controls the objective."],
      missed:["NO CONTACT","The attack did not reach an enemy or objective."]
    };
    var item=map[e];
    return item?{title:item[0],detail:item[1],kind:e}:
      {title:"",detail:"",kind:"unknown"};
  }
  root.InkCommandFeedback={feedback:feedback};
})(typeof globalThis!=="undefined"?globalThis:this);
