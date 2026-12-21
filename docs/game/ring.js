/* Points round an ellipse in 24 steps; the default 25 repeats the first point so a drawn line closes. Art team. */
function ringPts(x,y,rx,ry,n=25){return Array.from({length:n},(_,a)=>[x+Math.cos(a*.2618)*rx,y+Math.sin(a*.2618)*ry])}
