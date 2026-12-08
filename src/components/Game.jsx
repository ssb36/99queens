import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Home } from './Home.jsx';
import { Queen, boing, fanfare } from './Queen.jsx';
import { RoyalCrown, crownFx } from './RoyalCrown.jsx';
import { BigStar, I, Star, X } from './icons.jsx';
import { AC, FX, buzz, celebrate, chime, tapFx } from '../lib/audio.js';
import { analyse, logicHint } from '../lib/logic.js';
import { DIFF_OF, HCAP, MAXM, PAR, calcStars, fmt } from '../lib/utils.js';

export function Game({onReplay,onRestart,p,mode='level',diff,idx,title,sub,onBack,onWin,onNext,onTheme,cols,cb,hold,init,onSave,clock,clockWarn,onHintUsed,skin,freeHints=0,onFree,extra}){
 const {n,reg,sol}=p;const LV=mode==='level';const EV=mode==='daily'||mode==='boss';const TM=LV||EV;
 const base=useMemo(()=>{const b=Array(n*n).fill(0);(p.rock||[]).forEach(i=>b[i]=3);(p.given||[]).forEach(i=>b[i]=2);return b},[p]);
 const [cells,setCells]=useState(()=>(init&&init.cells&&init.cells.length===n*n)?init.cells:base.slice());
 const [hist,setHist]=useState([]);const [t,setT]=useState(()=>init&&init.t||0);const [paused,setPaused]=useState(false);
  const [reveal,setReveal]=useState(false);const [hint,setHint]=useState(null);const [hints,setHints]=useState(()=>init&&init.hints||0);const [miss,setMiss]=useState(()=>init&&init.miss||0);const [won,setWon]=useState(false);const [armR,setArmR]=useState(false);const [kc,setKc]=useState(null);const [finalQ,setFinalQ]=useState(null);const [pendQ,setPendQ]=useState(null);const kcRef=useRef(false);const finRef=useRef(null);const lastQ=useRef(null);const [shake,setShake]=useState(0);const [big,setBig]=useState(false);const [rain,setRain]=useState(false);const [phase,setPhase]=useState(null);const rstRef=useRef(null);const [dy,setDy]=useState(200);
 const A=useMemo(()=>analyse(p,cells),[p,cells]);
 const lines=useMemo(()=>{let d='';
  for(let r=0;r<n-1;r++){let c=0;while(c<n){if(reg[r*n+c]!==reg[(r+1)*n+c]){let e=c;while(e+1<n&&reg[r*n+e+1]!==reg[(r+1)*n+e+1])e++;d+=`M${c} ${r+1}H${e+1}`;c=e+1}else c++}}
  for(let c=0;c<n-1;c++){let r=0;while(r<n){if(reg[r*n+c]!==reg[r*n+c+1]){let e=r;while(e+1<n&&reg[(e+1)*n+c]!==reg[(e+1)*n+c+1])e++;d+=`M${c+1} ${r}V${e+1}`;r=e+1}else r++}}
  return d},[p]);

 useEffect(()=>{if(!TM||paused||won||hold||kc)return;const id=setInterval(()=>setT(x=>x+1),1000);return()=>clearInterval(id)},[paused,won,hold]);
 useEffect(()=>{if(!TM)return;const f=()=>{if(document.hidden)setPaused(true)};document.addEventListener('visibilitychange',f);return()=>document.removeEventListener('visibilitychange',f)},[]);
 useEffect(()=>{if(LV&&onSave&&!won&&(t>0||cells.some(v=>v)))onSave({cells,t,hints,miss})},[cells,t,hints,miss]);
 const finishWin=()=>{if(A.won&&!won&&!LV){setWon(true);setHint(null);if(EV)fanfare();if(mode==='zen'){buzz([30,40,50]);if(FX.snd&&AC){try{const t0=AC.currentTime+.02;[784,988,1175,1568].forEach((f,i)=>chime(t0+i*.13,f,.12))}catch(e){}}}onWin&&onWin(t);return}
  if(A.won&&!won){setWon(true);setHint(null);const par=PAR[n];const st=calcStars(miss,hints,t,n,diff);onWin(t,st);
  if(st===3){const rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(!rm){setPhase('fly');celebrate()}else{buzz([70,50,110])}}}};
 finRef.current=finishWin;
 useEffect(()=>{if(!A.won||won||kcRef.current)return;const rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fq=lastQ.current!=null&&cells[lastQ.current]===2?lastQ.current:A.qs[A.qs.length-1];
  if(mode==='timed'||rm){setFinalQ(fq);finishWin();return}
  kcRef.current=true;setPendQ(fq);let cx=innerWidth/2,cy=innerHeight/2,cs=40;try{const el=boardRef.current.querySelector(`[data-i="${lastQ.current!=null?lastQ.current:A.qs[A.qs.length-1]}"]`);const r=el.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;cs=r.width}catch(_){}
  const W=Math.min(innerWidth*.72,340);const ox=innerWidth/2,oy=innerHeight*.38;setKc({k:Date.now(),dx:cx-ox,dy:cy-oy,ds:(cs*1.15)/W,w:W});crownFx();
  setTimeout(()=>{setFinalQ(fq);setShake(1);setTimeout(()=>setShake(0),420)},1490);
  setTimeout(()=>{setKc(null);finRef.current&&finRef.current()},1850)},[A.won]);
 useEffect(()=>{if(phase!=='fly')return;
  const m=()=>{const el=rstRef.current;if(el){const r=el.getBoundingClientRect();setDy(Math.round(r.top+r.height/2-innerHeight/2))}};requestAnimationFrame(m);
  const a=setTimeout(()=>setPhase('bang'),4300),b=setTimeout(()=>setPhase(null),5700);return()=>{clearTimeout(a);clearTimeout(b)}},[phase==='fly']);
 const commit=useCallback(next=>{setHist(h=>[...h.slice(-200),cells]);setCells(next);setHint(null)},[cells]);
 const drag=useRef(null);const boardRef=useRef(null);
 const cellAt=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);const c=el&&el.closest&&el.closest('[data-i]');return c&&boardRef.current.contains(c)?+c.dataset.i:null};
 const down=e=>{if(won||paused||kc)return;const i=cellAt(e);if(i==null)return;drag.current={start:i,moved:false,next:cells.slice(),before:cells};try{e.currentTarget.setPointerCapture(e.pointerId)}catch(_){}};
 const move=e=>{const d=drag.current;if(!d)return;const i=cellAt(e);if(i==null)return;
  if(i!==d.start||d.moved){if(!d.moved){d.moved=true;d.er=d.next[d.start]===1;if(d.er){d.next[d.start]=0;setCells(d.next.slice())}else if(d.next[d.start]===0)d.next[d.start]=1}
   if(d.er){if(d.next[i]===1){d.next[i]=0;tapFx('clear');setCells(d.next.slice())}}else if(d.next[i]===0){d.next[i]=1;tapFx('drag');setCells(d.next.slice())}}};
 const up=()=>{const d=drag.current;drag.current=null;if(!d)return;
  if(d.moved){setHist(h=>[...h.slice(-200),d.before]);setCells(d.next);setHint(null);return}
  const i=d.start;lastQ.current=i;if(base[i]!==0){if(base[i]===3)tapFx('clear');return}const next=cells.slice();next[i]=(next[i]+1)%3;const an=analyse(p,next);const bad=next[i]===2&&an.badQ.has(i);if(next[i]===2&&an.won&&mode!=='timed'&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))setPendQ(i);if(bad)setMiss(m=>m+1);tapFx(next[i]===1?'x':next[i]===2?(bad?'bad':'q'):'clear');if(next[i]===2&&skin==='teddy')boing();commit(next)};
 const undo=()=>{if(!hist.length)return;tapFx('clear');setCells(hist[hist.length-1]);setHist(h=>h.slice(0,-1));setHint(null)};
 const clear=()=>{if(cells.every((v,i)=>v===base[i]))return;tapFx('clear');commit(base.slice())};
 const giveHint=()=>{if(LV&&freeHints>0&&onFree){onFree();computeHint(true);return}computeHint();onHintUsed&&onHintUsed()};
 const computeHint=free=>{if(!free)setHints(h=>h+1);
  const solSet=new Set(sol.map((c,r)=>r*n+c));
  if(A.badQ.size){setHint({cells:[...A.badQ],text:'These queens clash. Two can’t share a row, column, colour or touch.'});return}
  const wrong=A.qs.find(i=>!solSet.has(i));if(wrong!=null){setHint({cells:[wrong],text:'This queen can’t be part of the answer. Try removing it.'});return}
  const wx=cells.findIndex((v,i)=>v===1&&solSet.has(i));if(wx>=0){setHint({cells:[wx],text:'This ✕ is covering a spot a queen needs.'});return}
  setHint(logicHint(p,cells,A))};
 useEffect(()=>{if(won)setBig(false);if(won&&document.documentElement.dataset.skin==='teddy'){setRain(true);boing();const id=setTimeout(()=>setRain(false),3600);return()=>clearTimeout(id)}},[won]);
 useEffect(()=>{if(!big)return;const f=e=>{if(e.key==='Escape')setBig(false)};addEventListener('keydown',f);return()=>removeEventListener('keydown',f)},[big]);
 useEffect(()=>{if(!armR)return;const id=setTimeout(()=>setArmR(false),3000);return()=>clearTimeout(id)},[armR]);
 const restartTap=()=>{if(!armR){setArmR(true);tapFx('x');return}setArmR(false);tapFx('clear');setCells(base.slice());setHist([]);setT(0);setHints(0);setMiss(0);setHint(null);setPaused(false);lastQ.current=null;onRestart&&onRestart()};
 const hintSet=new Set(hint?hint.cells:[]);const focSet=new Set(hint&&hint.focus?hint.focus:[]);
 const sizeStyle={gridTemplateColumns:`repeat(${n},minmax(0,1fr))`,gridTemplateRows:`repeat(${n},minmax(0,1fr))`};
 return (<div className={'game'+(big?' big':'')}>
  {rain&&(<div className="train" aria-hidden="true">{Array.from({length:26},(_,k)=>(<i key={k} style={{'--l':(Math.random()*100)+'%','--d':(1.6+Math.random()*1.6)+'s','--dl':(Math.random()*1.2)+'s','--s':(22+Math.random()*30)+'px','--r':((Math.random()-.5)*720)+'deg'}}></i>))}</div>)}
{kc&&(<div className="kc" key={kc.k} aria-hidden="true" style={{'--dx':kc.dx+'px','--dy':kc.dy+'px','--ds':kc.ds,'--w':kc.w+'px'}}>
   <div className="kcveil"></div><div className="kcrays"></div>
   {Array.from({length:9},(_,j)=>(<i key={'b'+j} className={'kcstreak'+(j%3===0?' blue':'')} style={{'--l':(8+j*10.5+(j%2)*3)+'%','--dl':(j*0.07)+'s','--h':(30+(j%4)*12)+'vh'}}></i>))}
   {Array.from({length:28},(_,j)=>(<i key={'s'+j} className="kcspark" style={{'--l':(Math.random()*100)+'%','--t':(10+Math.random()*60)+'%','--dl':(Math.random()*1.1)+'s','--z':(2+Math.random()*4)+'px'}}></i>))}
   <div className="kcr"><div className="kcglow"></div><RoyalCrown/></div>
   <div className="kcboom" style={{left:`calc(50% + ${kc.dx}px)`,top:`calc(38% + ${kc.dy}px)`}}><i></i><i></i><b></b></div>
  </div>)}
  {phase==='fly'&&(<div className="cele" aria-hidden="true"><div className="cgrp" style={{'--dy':dy+'px'}}>{[0,1,2].map(k=>(<span key={k} className={'cs cs'+k} style={{'--dl':(0.3+k*0.9)+'s'}}>
   <span className="cin"><span className="cbob"><BigStar id={'bg'+k}/></span></span>
   <i className="cring"></i>{Array.from({length:10},(_,j)=>(<i key={j} className="cspk" style={{'--a':(j*36+k*12)+'deg','--d':(70+(j%3)*26)+'px'}}></i>))}</span>))}</div><div className="cword">Perfect!</div></div>)}
  <div className="top"><button className="ib" onClick={onBack} aria-label="Back">{I.back}</button>
   <div className="ttl">{LV?`Level ${idx+1}`:title}<small>{LV?`${DIFF_OF(diff).n} · Mistakes ${miss}/${MAXM[diff]}`:sub}</small></div>
   {TM?(<div className="clock" aria-label="Time">{fmt(t)}</div>):mode==='timed'?(<div className={'clock'+(clockWarn?' warn':'')} aria-label="Time left">{clock}</div>):null}
   {TM&&(<button className="ib" onClick={()=>setPaused(x=>!x)} aria-label={paused?'Resume':'Pause'} disabled={won}>{paused?I.play:I.pause}</button>)}
   <button className="ib" onClick={onTheme} aria-label="Change theme">{I.pal}</button></div>
  <div className={"stage"+(won&&!reveal?" solved":"")+(won?" tapme":"")} onClick={()=>{if(won)setReveal(r=>!r)}} aria-label={won?(reveal?"Tap to blur board":"Tap to see board clearly"):undefined}>
   {big&&(<div className="bigbar"><div className="bigt"><b>{LV?`Level ${idx+1}`:title}</b>{TM?(<span className="clock">{fmt(t)}</span>):mode==='timed'?(<span className={'clock'+(clockWarn?' warn':'')}>{clock}</span>):null}</div><button className="ib" onClick={()=>setBig(false)} aria-label="Exit full screen">{I.shrink}</button></div>)}
   <div className="case">
   {!big&&!won&&(<button className="xpand" onClick={e=>{e.stopPropagation();setBig(true);tapFx('x')}} aria-label="Full screen board">{I.expand}</button>)}
   <div className={"board"+(cb?" cb":"")+(shake?" shk":"")} ref={boardRef} style={sizeStyle} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} role="grid" aria-label="Puzzle board">
    {cells.map((v,i)=>{const r=Math.floor(i/n),c=i%n,g=reg[i];
     const cls=['c',i===finalQ&&v===2?'fq':'',i===pendQ&&i!==finalQ?'pend':'',v===2&&skin==='teddy'?'tdy':'',v===3?'rk':'',base[i]===2?'gv':'',cb?'p'+g:'',won?'wv':'',A.bad.has(i)?'bad':'',v===2?'q':'',A.badQ.has(i)?'badq':'',hintSet.has(i)?'hint':'',focSet.has(i)&&!hintSet.has(i)?'hfoc':''].join(' ');
     return (<div key={i} data-i={i} className={cls} style={{backgroundColor:cols[g],'--wd':((r+c)*38)+'ms'}} role="gridcell" aria-label={'Row '+(r+1)+' column '+(c+1)+(v===2?' queen':v===1?' marked':'')}>
      {v===3?(<span className="rock">{I.rock}</span>):v===2&&i===finalQ?(<span className="fcq"><RoyalCrown/></span>):v===2&&i===pendQ?null:v===2?(<><Queen k={skin||'crown'}/>{base[i]===2&&(<span className="pin">{I.lock}</span>)}</>):v===1?(<X/>):null}</div>)})}
    <svg className="rl" viewBox={`0 0 ${n} ${n}`} preserveAspectRatio="none" aria-hidden="true"><path d={lines}/></svg>
   </div>
   {paused&&(<button className="paused" onClick={()=>setPaused(false)}><div>{I.play}<div>Paused · tap to resume</div></div></button>)}
  </div>
   {big&&(<div className="bigtools"><div className={'msg'+(hint?' on':'')} aria-live="polite">{hint?(<><span className="dot"></span>{hint.text}</>):A.badQ.size?'Some queens clash — look for the red stripes.':`${A.qs.length} of ${n} queens placed`}</div>
    <div className={'tools'+(mode!=='timed'?' t4':'')}><button className="tool" onClick={undo} disabled={!hist.length}>{I.undo}Undo</button><button className="tool hintb" onClick={giveHint} disabled={paused}>{I.bulb}{mode==='timed'?'Hint −3s':LV&&freeHints>0?`Hint · ${freeHints} free`:'Hint'}</button><button className="tool" onClick={clear}>{I.clear}Clear</button>{mode!=='timed'&&!won&&(<button className={'tool rstb'+(armR?' arm':'')} onClick={restartTap} aria-label={armR?'Tap again to restart':'Restart puzzle'}>{I.replay}{armR?'Sure?':'Restart'}</button>)}</div></div>)}
  </div>
  <div className="dock">{won&&EV?(<div className="res evres" role="status"><div className={'evi '+mode}>{mode==='boss'?I.trophy:I.flame}</div><div className="rt"><h2>{mode==='boss'?'Boss defeated!':'Daily solved!'}</h2><span>{title}</span></div><div className="rstat two"><div className="ok"><b>{fmt(t)}</b><span>Time</span></div><div className="ok"><b>{extra?extra.v:'–'}</b><span>{extra?extra.l:''}</span></div></div><div className="rbtns"><button className="btn alt rpl" onClick={onReplay} aria-label="Replay this puzzle">{I.replay}Replay</button><button className="btn" onClick={onBack}>Done</button></div></div>):won&&mode==='zen'?(<div className="res zres" role="status"><div className="zleaf">{I.leaf}</div><div className="rt"><h2>Solved</h2><span>{title} · {hints} hint{hints===1?'':'s'}</span></div><div className="rbtns"><button className="btn alt" onClick={onBack}>Home</button><button className="btn alt rpl" onClick={onReplay} aria-label="Replay this puzzle">{I.replay}Replay</button><button className="btn" onClick={onNext}>Next puzzle</button></div></div>):won&&LV?(()=>{const stars=calcStars(miss,hints,t,n,diff);return (<div className="res" role="status" aria-label="Level solved">
   <div ref={rstRef} className={'rst'+(phase==='fly'?' hide':phase==='bang'?' bang':'')} aria-label={stars+' of 3 stars'}>{[0,1,2].map(k=>(<span key={k} className={'sw'+k} style={{animationDelay:(phase==='bang'?k*.08:k*.15)+'s'}}><Star on={k<stars}/></span>))}
    {phase==='bang'&&(<><i className="ring"></i>{Array.from({length:14},(_,k)=>(<i key={k} className="spk" style={{'--a':(k*360/14)+'deg','--d':(60+(k%3)*22)+'px',animationDelay:(k%2*.05)+'s'}}></i>))}</>)}</div>
   <div className="rt"><h2>Solved!</h2><span>{DIFF_OF(diff).n} · Level {idx+1}</span></div>
   <div className="rstat">
    <div className={miss<=MAXM[diff]?'ok':''}><b>{miss}</b><span>Mistakes · max {MAXM[diff]}</span></div>
    <div className={hints===0?'ok':hints>=HCAP(n)?'warn':''}><b>{hints}</b><span>{hints>=HCAP(n)?'Hints · max 1★':'Hints'}</span></div>
    <div className={t<=PAR[n]?'ok':''}><b>{fmt(t)}</b><span>Par {fmt(PAR[n])}</span></div>
   </div>
   <div className="rbtns"><button className="btn alt" onClick={onBack}>All levels</button><button className="btn alt rpl" onClick={onReplay} aria-label="Replay this level">{I.replay}Replay</button>{idx<32?(<button className="btn" onClick={onNext}>Next level</button>):null}</div>
  </div>)})():(<><div className={'msg'+(hint?' on':'')} aria-live="polite">{hint?(<><span className="dot"></span>{hint.text}</>):A.badQ.size?'Some queens clash — look for the red stripes.':`${A.qs.length} of ${n} queens placed`}</div>
  <div className={'tools'+(mode!=='timed'?' t4':'')}>
   <button className="tool" onClick={undo} disabled={!hist.length}>{I.undo}Undo</button>
   <button className="tool hintb" onClick={giveHint} disabled={paused}>{I.bulb}{mode==='timed'?'Hint −3s':LV&&freeHints>0?`Hint · ${freeHints} free`:'Hint'}{hints&&mode!=='timed'&&!(LV&&freeHints>0)?` (${hints})`:''}</button>
   <button className="tool" onClick={clear}>{I.clear}Clear</button>
   {mode!=='timed'&&!won&&(<button className={'tool rstb'+(armR?' arm':'')} onClick={restartTap} aria-label={armR?'Tap again to restart':'Restart puzzle'}>{I.replay}{armR?'Sure?':'Restart'}</button>)}</div>
  <div className="row2"><span className="drag">Tap: ✕ → queen → empty · Swipe to add ✕ · Start a swipe on ✕ to erase</span></div></>)}</div>
 </div>)}
