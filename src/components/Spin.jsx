import { useState } from 'react';
import { fanfare } from './Queen.jsx';
import { I } from './icons.jsx';
import { AC, FX, buzz, tone, unlockAudio } from '../lib/audio.js';
import { SKINS, skinOpen } from '../lib/utils.js';

export const PRIZES=[{l:'+1 hint',h:1,w:16,c:'#8fd17a'},{l:'Skin',s:1,w:10,c:'#b06bff'},{l:'+2 hints',h:2,w:14,c:'#4fb3e8'},{l:'+1 hint',h:1,w:16,c:'#ffbf2e'},{l:'+3 hints',h:3,w:8,c:'#ff7a6b'},{l:'Skin',s:1,w:10,c:'#e2237d'},{l:'+2 hints',h:2,w:14,c:'#2fa36b'},{l:'Jackpot',h:5,s:1,w:4,c:'#1d1838'}];

export function Spin({meta,setMeta,stars,onClose}){
 const [rot,setRot]=useState(0);const [busy,setBusy]=useState(false);const [won,setWon]=useState(null);
 const left=10-(meta.solves%10);
 const spin=()=>{if(busy||meta.spins<1)return;unlockAudio();setWon(null);setBusy(true);
  let r=Math.random()*PRIZES.reduce((a,p)=>a+p.w,0),idx=0;for(let i=0;i<PRIZES.length;i++){r-=PRIZES[i].w;if(r<=0){idx=i;break}}
  const target=rot-(rot%360)+360*6+(360-(idx*45+22.5));setRot(target);
  const N=28;for(let i=1;i<=N;i++){const at=4.2*(1-Math.sqrt(1-i/N));setTimeout(()=>{if(FX.snd&&AC){try{tone(AC.currentTime+.005,1500,.03,{type:'triangle',g:.05})}catch(e){}}if(i%3===0)buzz(4)},at*1000)}
  setTimeout(()=>{const P=PRIZES[idx];const m={...meta,spins:meta.spins-1,free:meta.free+(P.h||0),skins:[...meta.skins]};let skin=null;
   if(P.s){const locked=SKINS.filter(s=>!skinOpen(m,s.id,stars));if(locked.length){skin=locked[Math.floor(Math.random()*locked.length)];m.skins.push(skin.id)}else m.free+=3}
   setMeta(m);setWon({P,skin});setBusy(false);fanfare()},4400)};
 return (<div className="ov sheetov" onClick={()=>{if(!busy)onClose()}}><div className="sheet spinsh" role="dialog" aria-label="Lucky spin" onClick={e=>e.stopPropagation()}>
  <div className="shh"><b>Lucky spin</b><button className="ib" onClick={onClose} disabled={busy} aria-label="Close">{I.close}</button></div>
  <div className="wheelbox"><div className="ptr"></div>
   <svg className="wheel" viewBox="-100 -100 200 200" style={{transform:`rotate(${rot}deg)`}}>
    {PRIZES.map((P,i)=>{const a0=(i*45-90-22.5)*Math.PI/180,a1=((i+1)*45-90-22.5)*Math.PI/180;const x0=96*Math.cos(a0),y0=96*Math.sin(a0),x1=96*Math.cos(a1),y1=96*Math.sin(a1);
     return (<g key={i}><path d={`M0 0L${x0} ${y0}A96 96 0 0 1 ${x1} ${y1}Z`} fill={P.c} stroke="#fff" strokeWidth="2"/><text transform={`rotate(${i*45}) translate(0 -62)`} textAnchor="middle" dominantBaseline="middle" fill="#fff" fontFamily="Fredoka" fontWeight="700" fontSize={P.l.length>7?11:14}>{P.l}</text></g>)})}
    <circle r="96" fill="none" stroke="#ffc531" strokeWidth="5"/><circle r="17" fill="#ffc531" stroke="#1d1838" strokeWidth="3"/>
   </svg></div>
  <div className="spinfo">{won?(<div className="prize"><b>{won.P.l==='Jackpot'?'Jackpot!':'You won'}</b> {won.P.h?`${won.P.h} free hint${won.P.h>1?'s':''}`:''}{won.P.h&&won.skin?' and ':''}{won.skin?`the ${won.skin.n} skin`:''}{won.P.s&&!won.skin&&!won.P.h?'3 free hints':''}</div>)
   :meta.spins>0?(<div>You have <b>{meta.spins}</b> spin{meta.spins>1?'s':''}. Free hints don’t cost you a star.</div>):(<div>Solve <b>{left}</b> more new level{left>1?'s':''} to earn a spin.</div>)}
   <div className="spinsub">Free hints: <b>{meta.free}</b></div></div>
  <button className="btn" onClick={spin} disabled={busy||meta.spins<1}>{busy?'Spinning…':meta.spins>0?'Spin!':'No spins yet'}</button>
 </div></div>)}
