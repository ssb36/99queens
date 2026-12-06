import { useMemo } from 'react';
import { AC, FX, buzz, chime, tone } from '../lib/audio.js';

export const Teddy=()=>{const v=useMemo(()=>{const R=Math.random;return{'--k':(0.8+R()*.45).toFixed(2),'--o1':(R()*1.8).toFixed(2)+'s','--o2':(R()*2.5).toFixed(2)+'s','--o3':(R()*2.5).toFixed(2)+'s','--o4':(R()*4).toFixed(2)+'s','--o5':(R()*3.5).toFixed(2)+'s'}},[]);return (<><span className="tdw" style={v}><svg viewBox="0 0 40 40" className="qn sk-teddy" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
 
 <ellipse className="tdsh" cx="20" cy="38.2" rx="12" ry="1.8" fill="url(#tdShade)"/>
 <g className="tdbody">
  <ellipse cx="13.2" cy="35" rx="4.6" ry="3.2" fill="url(#tdFur)"/><ellipse cx="26.8" cy="35" rx="4.6" ry="3.2" fill="url(#tdFur)"/>
  <ellipse cx="13.2" cy="35.4" rx="2.4" ry="1.7" fill="url(#tdLite)"/><ellipse cx="26.8" cy="35.4" rx="2.4" ry="1.7" fill="url(#tdLite)"/>
  <circle cx="20" cy="27.2" r="10.4" fill="url(#tdFur)"/>
  <ellipse className="tdbelly" cx="20" cy="29" rx="6.2" ry="5.8" fill="url(#tdLite)"/>
  <ellipse cx="18" cy="26.6" rx="2.2" ry="1.2" fill="#fff" opacity=".35"/>
  <ellipse cx="20" cy="22.6" rx="7.5" ry="2.2" fill="#3a1d0c" opacity=".25"/>
  <g className="tdarmL"><circle cx="9.6" cy="26.5" r="3.6" fill="url(#tdFur)"/><circle cx="8.9" cy="27.6" r="1.4" fill="url(#tdLite)"/></g>
  <g className="tdarmR"><circle cx="30.4" cy="26.5" r="3.6" fill="url(#tdFur)"/><circle cx="31.1" cy="27.6" r="1.4" fill="url(#tdLite)"/></g>
 </g>
 <g className="tdhead">
  <g className="tdearL"><circle cx="11.6" cy="6.8" r="4.3" fill="url(#tdFur)"/><circle cx="11.8" cy="7.1" r="2.2" fill="url(#tdLite)"/></g>
  <g className="tdearR"><circle cx="28.4" cy="6.8" r="4.3" fill="url(#tdFur)"/><circle cx="28.2" cy="7.1" r="2.2" fill="url(#tdLite)"/></g>
  <circle cx="20" cy="14.6" r="10" fill="url(#tdFur)"/>
  <ellipse className="tdshine" cx="16" cy="9.2" rx="4" ry="2.2" fill="#fff" opacity=".24" transform="rotate(-20 16 9.2)"/>
  <ellipse cx="20" cy="18.4" rx="4.9" ry="3.7" fill="url(#tdLite)"/>
  <ellipse cx="20" cy="16.7" rx="1.9" ry="1.35" fill="url(#tdNose)"/><ellipse cx="19.4" cy="16.3" rx=".6" ry=".35" fill="#fff" opacity=".75"/>
  <path className="tdmouth" d="M20 18v1.1M18.1 19.6q1.9 1.4 3.8 0" fill="none" stroke="#1d1838" strokeWidth=".9" strokeLinecap="round"/>
  <g className="eyes"><circle cx="15.6" cy="13.2" r="1.45" fill="#1d1838"/><circle cx="24.4" cy="13.2" r="1.45" fill="#1d1838"/><circle cx="16.1" cy="12.7" r=".5" fill="#fff"/><circle cx="24.9" cy="12.7" r=".5" fill="#fff"/></g>
  <g className="tdcheek"><ellipse cx="12.9" cy="17" rx="1.9" ry="1.1" fill="#ff8fa3"/><ellipse cx="27.1" cy="17" rx="1.9" ry="1.1" fill="#ff8fa3"/></g>
 </g>
</svg></span><span className="temo"><i>❤️</i><i>😆</i><i>✨</i><i>💛</i></span></>)};
export const boing=()=>{if(FX.taps===false||!FX.snd||!AC)return;try{const t=AC.currentTime+.005;tone(t,220,.16,{type:'triangle',g:.16,to:520});tone(t+.13,520,.28,{type:'sine',g:.12,to:180});tone(t+.3,700,.12,{type:'triangle',g:.05,to:900})}catch(e){}};
export const SK='#1d1838';
export const Queen=({k})=>{
 if(k==='teddy')return (<Teddy/>);
 if(k==='star')return (<svg viewBox="0 0 24 24" className="qn sk-star" aria-hidden="true"><path d="M12 2.2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.1l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9Z" fill="#ffc531" stroke={SK} strokeWidth="1.3" strokeLinejoin="round"/><path d="M12 5.6l1.6 3.4" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" opacity=".8"/></svg>);
 if(k==='gem')return (<svg viewBox="0 0 32 32" className="qn sk-gem" aria-hidden="true"><path d="M5 12 10.5 4.5h11L27 12 16 28.5Z" fill="#5fc8f5" stroke={SK} strokeWidth="1.6" strokeLinejoin="round"/><path d="M5 12h22L21.5 4.5h-11Z" fill="#b8ecff" stroke={SK} strokeWidth="1.6" strokeLinejoin="round"/><path d="M12.5 12 16 28.5 19.5 12M12.5 12 16 4.5 19.5 12" fill="none" stroke={SK} strokeWidth="1.2" strokeLinejoin="round"/></svg>);
 if(k==='blossom')return (<svg viewBox="0 0 32 32" className="qn sk-blossom" aria-hidden="true">{[0,1,2,3,4].map(i=>{const a=(i*72-90)*Math.PI/180;return (<circle key={i} cx={16+7*Math.cos(a)} cy={16.5+7*Math.sin(a)} r="5.6" fill="#ff8fb8" stroke={SK} strokeWidth="1.5"/>)})}<circle cx="16" cy="16.5" r="4.4" fill="#ffd23f" stroke={SK} strokeWidth="1.5"/></svg>);
 if(k==='moon')return (<svg viewBox="0 0 32 32" className="qn sk-moon" aria-hidden="true"><path d="M19 3.5a12.5 12.5 0 1 0 9.5 19.6A10.5 10.5 0 0 1 19 3.5Z" fill="#ffe27a" stroke={SK} strokeWidth="1.6" strokeLinejoin="round"/><path d="M25 6.5l.8 1.8 1.8.8-1.8.8-.8 1.8-.8-1.8-1.8-.8 1.8-.8Z" fill="#fff" stroke={SK} strokeWidth=".8"/></svg>);
 if(k==='flame')return (<svg viewBox="0 0 32 32" className="qn sk-flame" aria-hidden="true"><path d="M16 2.5c2 6.5 9.5 8.5 9.5 17a9.5 9.5 0 0 1-19 0c0-5 3-7.5 4-11.5 1.2 3 2.2 4.2 3.2 5.2C15 9 15 6 16 2.5Z" fill="#ff7a2b" stroke={SK} strokeWidth="1.6" strokeLinejoin="round"/><path d="M16 15c1.2 3 4.3 4.2 4.3 8.2a4.3 4.3 0 0 1-8.6 0c0-2.2 1.2-3.3 2-5 .9 1 1.3 1.8 2 2.1.2-2 .1-3.3.3-5.3Z" fill="#ffd23f"/></svg>);
 if(k==='bolt')return (<svg viewBox="0 0 32 32" className="qn sk-bolt" aria-hidden="true"><path d="M19 2.5 6.5 18.5h7.5l-2.5 11 14-18h-8.5Z" fill="#ffe14d" stroke={SK} strokeWidth="1.6" strokeLinejoin="round"/></svg>);
 if(k==='kitty')return (<svg viewBox="0 0 32 32" className="qn sk-kitty" aria-hidden="true"><path d="M5.5 15 6.5 3.5l8 6M26.5 15l-1-11.5-8 6" fill="#ffb35c" stroke={SK} strokeWidth="1.6" strokeLinejoin="round"/><ellipse cx="16" cy="18.5" rx="11.5" ry="9.5" fill="#ffb35c" stroke={SK} strokeWidth="1.6"/><circle cx="11.8" cy="17.5" r="1.7" fill={SK}/><circle cx="20.2" cy="17.5" r="1.7" fill={SK}/><path d="M14.8 21h2.4L16 22.6Z" fill="#ff6b8a"/><path d="M3.5 20.5l5 .5M3.5 23.5l5-1M28.5 20.5l-5 .5M28.5 23.5l-5-1" stroke={SK} strokeWidth="1" strokeLinecap="round"/></svg>);
 return (<svg viewBox="0 0 32 32" className="qn sk-crown" aria-hidden="true"><path d="M5 24 3.5 10l7 5.5L16 6l5.5 9.5 7-5.5L27 24Z" fill="currentColor"/><rect x="5" y="25.5" width="22" height="3.2" rx="1.4" fill="currentColor"/><circle cx="3.5" cy="9" r="2.2" fill="currentColor"/><circle cx="16" cy="5" r="2.2" fill="currentColor"/><circle cx="28.5" cy="9" r="2.2" fill="currentColor"/></svg>)};
export const fanfare=()=>{buzz([40,40,80]);if(!FX.snd||!AC)return;try{const t0=AC.currentTime+.02;[523,659,784,1047].forEach((f,i)=>chime(t0+i*.11,f,.13));[1319,1568].forEach((f,i)=>tone(t0+.5+i*.08,f,.6,{g:.07}))}catch(e){}};
