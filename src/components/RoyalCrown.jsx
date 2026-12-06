import { AC, FX, buzz, noise, tone } from '../lib/audio.js';

export const RoyalCrown=()=>(<svg viewBox="0 0 200 150" className="rcrown">
 
 <ellipse cx="100" cy="132" rx="70" ry="12" fill="none" stroke="#ffcf5a" strokeWidth="4" opacity=".9" className="rcring"/>
 <path d="M28 96 L20 40 Q44 58 52 70 L62 30 Q78 52 82 62 L100 10 L118 62 Q122 52 138 30 L148 70 Q156 58 180 40 L172 96 Z" fill="url(#rcG)" stroke="#6e4205" strokeWidth="2.5" strokeLinejoin="round"/>
 <path d="M44 88q8-14 18-6M80 84q10-16 20-4 10-12 20 4M138 88q-8-14-18-6" fill="none" stroke="#8a5208" strokeWidth="2.4" strokeLinecap="round"/>
 <path d="M30 92q10-20 24-12M146 80q14-8 24 12" fill="none" stroke="#fff2b0" strokeWidth="1.6" opacity=".7"/>
 <circle cx="20" cy="38" r="6" fill="url(#rcG)" stroke="#6e4205" strokeWidth="2"/><circle cx="62" cy="28" r="6" fill="url(#rcG)" stroke="#6e4205" strokeWidth="2"/>
 <circle cx="138" cy="28" r="6" fill="url(#rcG)" stroke="#6e4205" strokeWidth="2"/><circle cx="180" cy="38" r="6" fill="url(#rcG)" stroke="#6e4205" strokeWidth="2"/>
 <path d="M100 2 l7 10 -7 10 -7-10Z" fill="url(#rcB)" stroke="#6e4205" strokeWidth="1.6"/>
 <ellipse cx="100" cy="50" rx="7" ry="10" fill="url(#rcB)" stroke="#6e4205" strokeWidth="2"/>
 <circle cx="62" cy="58" r="5" fill="url(#rcR)" stroke="#6e4205" strokeWidth="1.6"/><circle cx="138" cy="58" r="5" fill="url(#rcR)" stroke="#6e4205" strokeWidth="1.6"/>
 <rect x="24" y="94" width="152" height="24" rx="6" fill="url(#rcG)" stroke="#6e4205" strokeWidth="2.5"/>
 <rect x="24" y="94" width="152" height="5" rx="2" fill="url(#rcE)" opacity=".9"/><rect x="24" y="113" width="152" height="5" rx="2" fill="url(#rcE)" opacity=".9"/>
 <path d="M40 106q6-5 12 0t12 0M136 106q6-5 12 0t12 0" fill="none" stroke="#7a4a06" strokeWidth="1.6"/>
 <rect x="91" y="98" width="18" height="16" rx="3" transform="rotate(45 100 106)" fill="url(#rcB)" stroke="#6e4205" strokeWidth="1.6"/>
 <circle cx="70" cy="106" r="5.5" fill="url(#rcP)" stroke="#6e4205" strokeWidth="1.5"/><circle cx="130" cy="106" r="5.5" fill="url(#rcP)" stroke="#6e4205" strokeWidth="1.5"/>
 <circle cx="34" cy="106" r="4" fill="url(#rcB)" stroke="#6e4205" strokeWidth="1.4"/><circle cx="166" cy="106" r="4" fill="url(#rcB)" stroke="#6e4205" strokeWidth="1.4"/>
</svg>);
export const crownFx=()=>{buzz([20,60,20]);setTimeout(()=>buzz([90,40,60]),1500);if(!FX.snd||!AC)return;try{const t0=AC.currentTime+.02;
 [523,659,784,988,1175,1568].forEach((f,i)=>{tone(t0+i*.09,f,1.2,{type:'sine',g:.07});tone(t0+i*.09,f*2,.6,{type:'triangle',g:.025})});
 [1568,2093,2637,3136].forEach((f,i)=>tone(t0+.6+i*.07,f,.4,{g:.03}));
 noise(t0+.95,.55,{g:.26,f1:3200,f2:300,q:.6});
 const b=t0+1.48;tone(b,110,.55,{g:.75,to:40,at:.003});noise(b,.3,{g:.45,f1:2200,f2:120,type:'lowpass',q:.5});
 [523,659,784,1047].forEach((f,i)=>tone(b+.02+i*.02,f,1.4,{type:'triangle',g:.08}))}catch(e){}};
