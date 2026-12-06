import { useState, useEffect, useRef, useMemo } from 'react';
import { Crown, X } from './icons.jsx';
import { tapFx } from '../lib/audio.js';

export const TUT_REG=[2,2,3,3,2,2,3,3,0,3,3,3,1,1,1,3];
export const TUT_STEPS=[
 {t:'Welcome to 99 Queens',b:'Place one queen in every row, every column and every colour region. Queens can never touch, not even corners. Let’s learn on a tiny board.',btn:'Let’s try'},
 {t:'Tap twice for a queen',b:'This region has only one square, so its queen must go here. Tap once for ✕, tap again for a queen.',goal:8,hl:[8]},
 {t:'Mark blocked squares',b:'That queen blocks its row, its column and every square touching it. Tap or swipe across the glowing squares to mark them ✕.',mark:[9,10,11,0,4,5,12,13]},
 {t:'Only one spot left',b:'The bottom region now has a single open square. Put a queen there.',goal:14,hl:[14]},
 {t:'Same idea again',b:'After those two queens, the top-left region has just one place a queen can go.',goal:1,hl:[1]},
 {t:'Your turn',b:'One region still needs a queen. Rows, columns and touching squares will lead you to it.',goal:7},
 {t:'You’re ready!',b:'Earn ★ for few mistakes, no hints and beating the par time. Stuck? The Hint button always shows a next step.',btn:'Start playing',done:true}];
export function Tutorial({cols,cb,onDone}){
 const [st,setSt]=useState(0);const [cells,setCells]=useState(Array(16).fill(0));const [oops,setOops]=useState(null);const drag=useRef(null);const bref=useRef(null);
 const S=TUT_STEPS[st];const n=4;
 const lines=useMemo(()=>{let d='';const reg=TUT_REG;
  for(let r=0;r<n-1;r++)for(let c=0;c<n;c++)if(reg[r*n+c]!==reg[(r+1)*n+c])d+=`M${c} ${r+1}H${c+1}`;
  for(let c=0;c<n-1;c++)for(let r=0;r<n;r++)if(reg[r*n+c]!==reg[r*n+c+1])d+=`M${c+1} ${r}V${r+1}`;return d},[]);
 useEffect(()=>{if(!S.mark)return;if(S.mark.every(i=>cells[i]===1)){const id=setTimeout(()=>{tapFx('q');setSt(x=>x+1)},450);return()=>clearTimeout(id)}},[cells,st]);
 const next=()=>{if(S.done){onDone();return}setSt(x=>x+1)};
 const act=(i,v)=>{if(S.btn)return;
  if(v===2){
   if(S.goal===i){tapFx('q');setCells(c=>{const k=c.slice();k[i]=2;return k});setOops(null);setTimeout(()=>setSt(x=>x+1),700);return}
   tapFx('bad');setCells(c=>{const k=c.slice();k[i]=2;return k});setOops(i);
   setTimeout(()=>{setCells(c=>{const k=c.slice();if(k[i]===2)k[i]=0;return k});setOops(null)},800);return}
  tapFx(v===1?'x':'clear');setCells(c=>{const k=c.slice();k[i]=v;return k})};
 const at=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);const c=el&&el.closest&&el.closest('[data-t]');return c&&bref.current.contains(c)?+c.dataset.t:null};
 const down=e=>{if(S.btn)return;const i=at(e);if(i==null)return;drag.current={s:i,m:false};try{e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}};
 const move=e=>{const d=drag.current;if(!d)return;const i=at(e);if(i==null)return;
  if(i!==d.s||d.m){if(!d.m){d.m=true;if(cells[d.s]===0)act(d.s,1)}
   if(cells[i]===0){setCells(c=>{if(c[i]!==0)return c;const k=c.slice();k[i]=1;return k});tapFx('drag')}}};
 const up=()=>{const d=drag.current;drag.current=null;if(!d||d.m)return;const i=d.s;
  if(cells[i]===2&&TUT_STEPS.some(x=>x.goal===i))return;act(i,(cells[i]+1)%3)};
 const hl=new Set(S.hl||(S.mark?S.mark.filter(i=>cells[i]!==1):[]));
 return (<div className="tut" role="dialog" aria-label="Tutorial">
  <div className="tutin">
   <div className="tdots">{TUT_STEPS.map((_,k)=>(<i key={k} className={k<=st?'on':''}></i>))}</div>
   <div className="tcase"><div className={'board tb'+(cb?' cb':'')} ref={bref} style={{gridTemplateColumns:'repeat(4,minmax(0,1fr))',gridTemplateRows:'repeat(4,minmax(0,1fr))'}} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
    {cells.map((v,i)=>(<div key={i} data-t={i} className={'c'+(cb?' p'+TUT_REG[i]:'')+(hl.has(i)?' hint':'')+(v===2?' q':'')+(oops===i?' bad badq':'')} style={{backgroundColor:cols[TUT_REG[i]]}}>{v===2?(<Crown/>):v===1?(<X/>):null}</div>))}
    <svg className="rl" viewBox="0 0 4 4" preserveAspectRatio="none" aria-hidden="true"><path d={lines}/></svg></div></div>
   <div className="tbox" key={st}><h3>{S.t}</h3><p>{oops!=null?'Not there. That square breaks a rule, so try again.':S.b}</p>
    <div className="tbtns">{!S.done&&(<button className="btn alt" onClick={onDone}>Skip</button>)}{S.btn&&(<button className="btn" onClick={next}>{S.btn}</button>)}</div></div>
  </div></div>)}
