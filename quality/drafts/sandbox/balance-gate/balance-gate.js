/* Aggregate-only balance gate. Does not run matches or change game rules. */
(function(root){
  function rate(w,l,d){
    [w,l,d].forEach(function(n){if(!Number.isInteger(n)||n<0)throw Error("counts must be non-negative integers");});
    var total=w+l+d;
    if(!total)throw Error("at least one match is required");
    return {matches:total,winRate:(w+d/2)/total};
  }
  function gate(w,l,d,min,limit){
    min=min||10000; limit=limit==null?.52:limit;
    var r=rate(w,l,d);
    return {matches:r.matches,winRate:r.winRate,limit:limit,
      status:r.matches<min?"INSUFFICIENT_SAMPLE":r.winRate>limit?"OVER_LIMIT":"WITHIN_LIMIT",
      remaining:Math.max(0,min-r.matches)};
  }
  root.InkBalanceGate={rate:rate,gate:gate};
})(typeof globalThis!=="undefined"?globalThis:this);
