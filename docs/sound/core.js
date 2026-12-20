/* Sound core: Web Audio is synthesized, no audio files. Shared state lives on window.SND. */
window.SND=(function(root){
const S={ac:null,master:null,noise:null,pen:null,muted:false};
try{S.muted=localStorage.getItem('inkMuted')==='1'}catch(e){}
S.boot=function(){
  if(S.ac)return S.ac;
  const A=root.AudioContext||root.webkitAudioContext;
  if(!A)return null;
  try{if(root.navigator.audioSession)root.navigator.audioSession.type='playback'}catch(e){} // iPhone: play even with the silent switch on
  const ac=S.ac=new A();
  S.master=ac.createGain();
  S.master.gain.value=S.muted?0:0.35;
  S.master.connect(ac.destination);
  const n=ac.sampleRate*2,d=(S.noise=ac.createBuffer(1,n,ac.sampleRate)).getChannelData(0);
  let last=0;
  for(let i=0;i<n;i++){last=(last+0.02*(Math.random()*2-1))/1.02;d[i]=last*3.5}
  return ac;
};
S.ready=()=>S.boot()&&!S.muted;
S.tone=function(f,t0,dur,type,vol,f2){
  const ac=S.ac,o=ac.createOscillator(),g=ac.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t0);
  if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);
  g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(vol,t0+0.01);
  g.gain.exponentialRampToValueAtTime(0.001,t0+dur);
  o.connect(g);g.connect(S.master);o.start(t0);o.stop(t0+dur+0.02);
};
S.burst=function(t0,dur,freq,vol,type){
  const ac=S.ac,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
  s.buffer=S.noise;f.type=type||'lowpass';f.frequency.value=freq;
  g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+dur);
  s.connect(f);f.connect(g);g.connect(S.master);s.start(t0);s.stop(t0+dur+0.05);
};
S.arp=(notes,step,type,vol)=>{const t=S.ac.currentTime+0.05;notes.forEach((f,i)=>S.tone(f,t+i*step,0.4,type,vol))};
return S})(window);
