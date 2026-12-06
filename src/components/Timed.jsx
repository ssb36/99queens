import { useState, useEffect, useRef } from 'react';
import { Game } from './Game.jsx';
import { Home } from './Home.jsx';
import { I } from './icons.jsx';
import { AC, FX, buzz, celebrate, chime, tone } from '../lib/audio.js';
import { genPuzzle } from '../lib/generator.js';
import { TIMED_TOTAL, boardSecs, fmt, loadBest, loadCp, saveBest, saveCp } from '../lib/utils.js';

export function Timed({onBack,onTheme,cols,cb,hold,skin}){
 const [left,setLeft]=useState(()=>boardSecs(loadCp()));const [score,setScore]=useState(loadCp);const [p,setP]=useState(null);const [k,setK]=useState(0);
 const [over,setOver]=useState(false);const [best,setBest]=useState(loadBest);const [nb_,setNb]=useState(false);const [flash,setFlash]=useState(0);const [hid,setHid]=useState(false);const [run,setRun]=useState(0);const [wonAll,setWonAll]=useState(false);
 const nextRef=useRef(null);
 const sizeFor=sc=>sc<8?5:6;
 useEffect(()=>{let live=true;const s0=score;genPuzzle(sizeFor(s0)).then(q=>{if(live){setP(q);setLeft(boardSecs(s0));genPuzzle(sizeFor(s0+1)).then(x=>nextRef.current=x)}});return()=>{live=false}},[run]);
 useEffect(()=>{const f=()=>setHid(document.hidden);document.addEventListener('visibilitychange',f);return()=>document.removeEventListener('visibilitychange',f)},[]);
 useEffect(()=>{if(over||hold||hid||!p)return;const id=setInterval(()=>setLeft(x=>Math.max(0,x-1)),1000);return()=>clearInterval(id)},[over,hold,hid,!p]);
 useEffect(()=>{if(left>0&&left<=5&&!over&&p){if(FX.snd&&AC){try{tone(AC.currentTime+.01,left<=2?1320:990,.07,{type:'square',g:.04})}catch(e){}}}
  if(left===0&&!over){setOver(true);saveCp(score);const nb=score>best;if(nb){setBest(score);saveBest(score)}setNb(nb);buzz([60,40,60]);
  if(FX.snd&&AC){try{const t0=AC.currentTime+.02;[784,659,523].forEach((f,i)=>tone(t0+i*.12,f,.4,{type:'triangle',g:.15}));if(nb)[1047,1319,1568].forEach((f,i)=>tone(t0+.5+i*.08,f,.5,{g:.12}))}catch(e){}}}},[left]);
 const solved=()=>{const ns=score+1;setScore(ns);saveCp(ns>=TIMED_TOTAL?0:ns);if(ns>=TIMED_TOTAL){setWonAll(true);setOver(true);const nb=ns>best;if(nb){setBest(ns);saveBest(ns)}setNb(nb);celebrate();return}setFlash(f=>f+1);buzz(25);if(FX.snd&&AC){try{chime(AC.currentTime+.02,1175,.16)}catch(e){}}
  const use=q=>{setP(q);setK(x=>x+1);setLeft(boardSecs(ns));genPuzzle(sizeFor(ns+1)).then(x=>nextRef.current=x)};
  const q=nextRef.current;nextRef.current=null;if(q&&q.n===sizeFor(ns))use(q);else{setP(null);genPuzzle(sizeFor(ns)).then(use)}};
 const again=(from=0)=>{saveCp(from);setLeft(boardSecs(from));setWonAll(false);setScore(from);setOver(false);setNb(false);setP(null);nextRef.current=null;setRun(r=>r+1)};
 if(over)return (<div className="game"><div className="top"><button className="ib" onClick={onBack} aria-label="Home">{I.back}</button><div className="ttl">Timed challenge<small>30s down to 10s, then 9s for the last 10</small></div></div>
  <div className="tend"><div className="tcard">{nb_&&(<div className="nbest">New best!</div>)}<div className="tlab">{wonAll?'Challenge complete!':`Time's up on board ${score+1}`}</div><div className="tnum">{score}</div><div className="tlab">of {TIMED_TOTAL} boards solved</div>
   <div className="tbest">Best: <b>{best}</b></div>
   {wonAll?(<div className="rbtns"><button className="btn alt" onClick={onBack}>Home</button><button className="btn" onClick={()=>again(0)}>Play again</button></div>)
    :(<><button className="btn" onClick={()=>again(score)}>Retry board {score+1} · {boardSecs(score)}s</button><div className="rbtns" style={{marginTop:'8px'}}><button className="btn alt" onClick={onBack}>Home</button><button className="btn alt" onClick={()=>again(0)}>Restart from 1</button></div></>)}</div></div></div>);
 return (<div className="tmode">{flash>0&&(<div key={flash} className="plus1">+1</div>)}
  {p?(<Game key={k+'-'+run} p={p} mode="timed" title={'Board '+(score+1)+' of '+TIMED_TOTAL} sub={'Solved '+score+' · Best '+best} clock={fmt(left)} clockWarn={left<=5} onBack={onBack} onWin={solved} onHintUsed={()=>setLeft(x=>Math.max(0,x-3))} onTheme={onTheme} cols={cols} cb={cb} skin={skin}/>)
   :(<div className="game"><div className="top"><button className="ib" onClick={onBack} aria-label="Home">{I.back}</button><div className="ttl">Board {score+1}<small>Solved {score} · Best {best}</small></div><div className={'clock'+(left<=5?' warn':'')}>{fmt(left)}</div></div><div className="gen">Shuffling the next board…</div></div>)}
 </div>)}
