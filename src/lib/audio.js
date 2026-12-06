

export const FX={snd:true,hap:true,taps:true,music:true,amb:true};
try{const o=JSON.parse(localStorage.getItem('q99-fx')||'{}');Object.assign(FX,o)}catch(e){}
export let AC=null;
export const unlockAudio=()=>{try{if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}if(AC&&AC.state==='suspended')AC.resume()}catch(e){}};
document.addEventListener('pointerdown',unlockAudio,{capture:true});
export const buzz=p=>{if(!FX.hap)return;try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
export function tone(t,f,d,{type='sine',g=.25,to=null,at=.008}={}){const o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);
 v.gain.setValueAtTime(0.0001,t);v.gain.exponentialRampToValueAtTime(g,t+at);v.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(v).connect(AC.destination);o.start(t);o.stop(t+d+.05)}
export function noise(t,d,{g=.3,f1=400,f2=3000,q=1.2,type='bandpass'}={}){const n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),c=b.getChannelData(0);for(let i=0;i<n;i++)c[i]=Math.random()*2-1;
 const src=AC.createBufferSource();src.buffer=b;const fl=AC.createBiquadFilter();fl.type=type;fl.Q.value=q;fl.frequency.setValueAtTime(f1,t);fl.frequency.exponentialRampToValueAtTime(f2,t+d);
 const v=AC.createGain();v.gain.setValueAtTime(0.0001,t);v.gain.exponentialRampToValueAtTime(g,t+d*.4);v.gain.exponentialRampToValueAtTime(0.0001,t+d);src.connect(fl).connect(v).connect(AC.destination);src.start(t);src.stop(t+d)}
export function chime(t,f,g=.22){tone(t,f,1.1,{g});tone(t,f*2,.7,{type:'triangle',g:g*.35});tone(t,f*3,.35,{g:g*.15});tone(t-.12,f*.5,.18,{type:'triangle',g:.06,to:f})}
export const tapFx=k=>{if(FX.taps===false)return;
 if(document.documentElement.dataset.skin==='teddy'&&(k==='x'||k==='drag'||k==='clear')){if(FX.hap)buzz(k==='drag'?5:9);if(FX.snd&&AC){try{const t=AC.currentTime+.005;tone(t,k==='clear'?1100:900,.09,{type:'triangle',g:k==='drag'?.04:.07,to:k==='clear'?700:1500})}catch(e){}}return}
 if(FX.hap)buzz({x:8,q:18,clear:6,bad:[25,30,25],drag:5}[k]||6);
 if(!FX.snd||!AC)return;try{const t=AC.currentTime+.005;
  if(k==='x')tone(t,1750,.05,{type:'triangle',g:.05});
  else if(k==='drag')tone(t,2100,.03,{type:'triangle',g:.03});
  else if(k==='q'){tone(t,523,.2,{type:'triangle',g:.13,to:784});tone(t+.03,1568,.18,{g:.04})}
  else if(k==='clear')tone(t,700,.07,{g:.045,to:420});
  else if(k==='bad'){tone(t,196,.22,{type:'square',g:.045,to:130});tone(t+.09,185,.2,{type:'square',g:.035,to:120})}}catch(e){}};
export function celebrate(){
 const land=[0,1,2].map(k=>0.3+k*0.9+0.47);
 land.forEach((x,k)=>setTimeout(()=>buzz(k===2?[25,40,35]:30),x*1000));
 setTimeout(()=>buzz(15),3000);setTimeout(()=>buzz([70,50,110]),4300);
 if(!FX.snd||!AC)return;
 try{const t0=AC.currentTime+.02;
  land.forEach((x,k)=>{const f=[784,988,1175][k];noise(t0+x-.38,.38,{g:.08,f1:2500,f2:600});chime(t0+x,f);tone(t0+x,f*1.5,.5,{type:'triangle',g:.05})});
  [1047,1319,1568,2093].forEach((f,i)=>tone(t0+3.0+i*.07,f,.45,{type:'triangle',g:.11}));
  noise(t0+3.7,.6,{g:.22,f1:300,f2:3500,q:.8});
  const b=t0+4.3;tone(b,150,.45,{g:.85,to:38,at:.004});noise(b,.25,{g:.5,f1:1800,f2:120,type:'lowpass',q:.5});
  [523,659,784,1047,1319].forEach((f,i)=>tone(b+.03+i*.015,f,1.6,{type:i%2?'triangle':'sine',g:.09}));
  [2637,3136,3520].forEach((f,i)=>tone(b+.12+i*.09,f,.3,{g:.05}));
 }catch(e){}}
export const MUS={on:false,timer:null,next:0,bar:0,g:null};
export const CHORDS=[[261.63,329.63,392,493.88],[220,261.63,329.63,392],[174.61,220,261.63,329.63],[196,246.94,293.66,392],[164.81,196,246.94,329.63],[174.61,220,261.63,349.23],[146.83,174.61,220,261.63],[196,246.94,293.66,349.23]];
export const BAR=4.8;
export function mtone(t,f,d,g,type,att){const o=AC.createOscillator(),v=AC.createGain();o.type=type||'sine';o.frequency.value=f;v.gain.setValueAtTime(0.0001,t);v.gain.exponentialRampToValueAtTime(g,t+(att||.02));v.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(v).connect(MUS.g);o.start(t);o.stop(t+d+.1)}
export function musBar(t,ch){
 ch.forEach((f,i)=>{mtone(t,f/2,BAR+1.4,.05,'triangle',1.4);if(i%2===0)mtone(t+.05,f,BAR+1.2,.025,'sine',1.6)});
 mtone(t,ch[0]/4,BAR+.6,.07,'sine',.6);
 const tones=[...ch.map(f=>f*2),ch[0]*4];
 for(let k=0;k<8;k++){if(Math.random()<.4)continue;const f=tones[Math.floor(Math.random()*tones.length)];mtone(t+k*BAR/8+Math.random()*.04,f,1.6,.028,'sine',.01)}}
export function musTick(){if(!MUS.on||!AC)return;while(MUS.next<AC.currentTime+1.5){musBar(MUS.next,CHORDS[MUS.bar%CHORDS.length]);MUS.next+=BAR;MUS.bar++}}
export function musicStart(){if(!AC||MUS.on||FX.music===false||document.hidden)return;MUS.on=true;
 try{MUS.g=AC.createGain();const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2200;MUS.g.gain.setValueAtTime(0.0001,AC.currentTime);MUS.g.gain.exponentialRampToValueAtTime(.9,AC.currentTime+3);MUS.g.connect(lp).connect(AC.destination);
  MUS.next=AC.currentTime+.15;musTick();MUS.timer=setInterval(musTick,300)}catch(e){MUS.on=false}}
export function musicStop(){if(!MUS.on)return;MUS.on=false;clearInterval(MUS.timer);const g=MUS.g;try{const t=AC.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(Math.max(g.gain.value,.0001),t);g.gain.exponentialRampToValueAtTime(.0001,t+.8);setTimeout(()=>{try{g.disconnect()}catch(e){}},1200)}catch(e){}}
document.addEventListener('pointerdown',()=>{if(FX.music!==false)setTimeout(musicStart,0)},{capture:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)musicStop();else if(FX.music!==false&&AC)musicStart()});
