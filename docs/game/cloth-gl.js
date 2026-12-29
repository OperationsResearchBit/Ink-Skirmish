/* Cloth */
const raw=view.getContext('webgl',{alpha:true,antialias:true}),gl=raw&&!raw.isContextLost()?raw:flatGL();
const sh=(t,c)=>{const s=gl.createShader(t);gl.shaderSource(s,c);gl.compileShader(s);return s};
const pr=gl.createProgram();
gl.attachShader(pr,sh(35633,'attribute vec2 p,uv;attribute float l;varying vec2 v;varying float s;void main(){gl_Position=vec4(p,0,1);v=uv;s=l;}'));
/* m: red and green are the ink flow's pull, blue marks the river. k: ink flow on. w: water on, t: seconds.
   d: last ripple (x, y, age in seconds), a: page height over width, so the ripple ring is round. */
gl.attachShader(pr,sh(35632,`precision mediump float;
uniform sampler2D u,m;uniform float k,w,t,a;uniform vec3 d;varying vec2 v;varying float s;
void main(){
  vec3 f=texture2D(m,v).rgb;float r=f.b*w;
  vec2 o=(f.rg-.50196)*.9*k+r*vec2(sin(v.y*160.-t*2.)*.0018,sin(v.x*75.-t*3.)*.0028);
  vec2 q=(v-d.xy)*vec2(1.,a);float l=length(q),x=l-d.z*.25;
  o+=q/(l+.001)*sin(x*160.)*exp(-x*x*900.)*max(0.,1.-d.z)*.006*w;
  vec4 c=texture2D(u,v+o);
  float ink=smoothstep(.15,.35,1.-dot(c.rgb,vec3(.333))),glint=pow(max(0.,sin(v.x*95.+v.y*45.-t*4.)),8.);
  c.rgb+=r*ink*glint*.3;
  gl_FragColor=vec4(c.rgb*s*c.a,c.a);
}`));
gl.linkProgram(pr);flatGuard(gl,pr);gl.useProgram(pr);
const N=30,M=36,data=new Float32Array((N+1)*(M+1)*5),idx=[];
for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+N+1;idx.push(a,a+1,b,a+1,b+1,b)}
const vb=gl.createBuffer();gl.bindBuffer(34962,vb);
gl.bindBuffer(34963,gl.createBuffer());gl.bufferData(34963,new Uint16Array(idx),35044);
[['p',2,0],['uv',2,8],['l',1,16]].forEach(([n,c,o])=>{const a=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,c,5126,false,20,o)});
gl.bindTexture(3553,gl.createTexture());
for(const k of [10242,10243])gl.texParameteri(3553,k,33071);
gl.texParameteri(3553,10241,9729);
const pos=[];let phase=0,last=0,amp=.5;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
