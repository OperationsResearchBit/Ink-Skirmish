/* Cloth */
const gl=view.getContext('webgl',{alpha:true,antialias:true});
const sh=(t,c)=>{const s=gl.createShader(t);gl.shaderSource(s,c);gl.compileShader(s);return s};
const pr=gl.createProgram();
gl.attachShader(pr,sh(35633,'attribute vec2 p,t;attribute float l;varying vec2 v;varying float s;void main(){gl_Position=vec4(p,0,1);v=t;s=l;}'));
gl.attachShader(pr,sh(35632,'precision mediump float;uniform sampler2D u,m;uniform float k;varying vec2 v;varying float s;void main(){vec4 c=texture2D(u,v+(texture2D(m,v).rg-.50196)*.9*k);gl_FragColor=vec4(c.rgb*s*c.a,c.a);}'));
gl.linkProgram(pr);gl.useProgram(pr);
const N=30,M=36,data=new Float32Array((N+1)*(M+1)*5),idx=[];
for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+N+1;idx.push(a,a+1,b,a+1,b+1,b)}
const vb=gl.createBuffer();gl.bindBuffer(34962,vb);
gl.bindBuffer(34963,gl.createBuffer());gl.bufferData(34963,new Uint16Array(idx),35044);
[['p',2,0],['t',2,8],['l',1,16]].forEach(([n,c,o])=>{const a=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,c,5126,false,20,o)});
gl.bindTexture(3553,gl.createTexture());
for(const k of [10242,10243])gl.texParameteri(3553,k,33071);
gl.texParameteri(3553,10241,9729);
const pos=[];let phase=0,last=0,amp=.5;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
