import { useState, useEffect, useRef } from 'react';
import LEVELS from '../data/levels.json';
import { I, Star } from './icons.jsx';
import { DIFFS, starsOf, unlocked } from '../lib/utils.js';

export function Levels({diff,prog,open,onBack,onTheme,resume}){
 const d=DIFFS.find(x=>x.k===diff);const done=Object.keys(prog[diff]||{}).length;
 const box=useRef(null);const [fit,setFit]=useState({c:5,sz:60});
 useEffect(()=>{const el=box.current;if(!el)return;const G=8,N=33;
  const calc=()=>{const W=el.clientWidth,H=el.clientHeight;let best={c:5,sz:0};
   for(let c=3;c<=9;c++){const r=Math.ceil(N/c);const sz=Math.floor(Math.min((W-G*(c-1))/c,(H-G*(r-1))/r));if(sz>best.sz)best={c,sz}}
   setFit(best)};
  calc();const ro=new ResizeObserver(calc);ro.observe(el);return()=>ro.disconnect()},[]);
 return (<div className="home">
  <div className="top"><button className="ib" onClick={onBack} aria-label="Back to home">{I.back}</button>
   <div className="ttl">{d.n}<small>{done} of 33 solved · ★ {starsOf(prog,diff)}/99</small></div>
   <button className="ib" onClick={onTheme} aria-label="Change theme">{I.pal}</button></div>
  <div className="bar"><i style={{width:(done/33*100)+'%'}}></i></div>
  <div className="lvbox" ref={box}><div className="lv" style={{gridTemplateColumns:`repeat(${fit.c},${fit.sz}px)`,gridAutoRows:fit.sz+'px','--fs':Math.max(16,Math.round(fit.sz*.34))+'px'}}>{LEVELS[diff].map((_,i)=>{const r=(prog[diff]||{})[i+1];const open_=unlocked(prog,diff,i);const nx=open_&&!r;return (<button key={i} className={'lb'+(r?' done':'')+(nx?' next':'')+(open_?'':' lock')+(resume&&resume.diff===diff&&resume.idx===i?' inprog':'')} disabled={!open_} onClick={()=>open(diff,i)} aria-label={'Level '+(i+1)+(r?', '+(r.s||0)+' stars':open_?'':', locked')}>{open_?i+1:I.lock}{r&&(<span className="ls">{[0,1,2].map(k=>(<Star key={k} on={k<(r.s||0)}/>))}</span>)}</button>)})}</div></div>
 </div>)}
