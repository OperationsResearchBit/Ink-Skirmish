/* Ink flow: a small fluid on a grid that bends the result page like wet ink. One global, FLOW.
   grid.js holds the fields; advect, project, splat and step are the simulation; glue.js connects it to the cloth.
   Positions are fractions of the sheet (0..1). dx, dy is how far the page is pulled at each cell. */
const FLOW=(()=>{
  const NX=64,NY=80,S=NX*NY,f=()=>new Float32Array(S);
  return {NX,NY,S,u:f(),v:f(),u2:f(),v2:f(),p:f(),div:f(),dx:f(),dy:f(),dx2:f(),dy2:f(),
    awake:false,idle:0,settle:false,skip:false,frame:()=>{}}; // frame is replaced by glue.js when the cloth is there
})();
