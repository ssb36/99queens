import { useState, useEffect } from 'react';
import { Levels } from './Levels.jsx';
import { Teddy } from './Queen.jsx';
import { Timed } from './Timed.jsx';
import { I, Star } from './icons.jsx';
import { DIFFS, DIFF_OF, bossDaysLeft, dailySize, dkey, fmt, isoWeek, loadCp, starsOf, streakOf } from '../lib/utils.js';

export function Home({prog,pick,onTheme,onReset,resume,onResume,onZen,onTimed,best,meta,onDaily,onBoss,onSpin}){
 const today=dkey();const dsolved=meta.daily[today];const st=streakOf(meta.daily);const wk=isoWeek();const bb=meta.boss[wk.key];
 const tcp=loadCp();
 const [arm,setArm]=useState(false);
 useEffect(()=>{if(!arm)return;const id=setTimeout(()=>setArm(false),3000);return()=>clearTimeout(id)},[arm]);
 const any=Object.values(prog).some(d=>Object.keys(d||{}).length);
 return (<div className="home">
  <div className="hero"><div className="hbtns"><button className="thb2" onClick={onSpin} aria-label="Lucky spin">{I.wheel}{meta.spins>0&&(<span className="badge">{meta.spins}</span>)}</button><button className="thb2" onClick={onTheme} aria-label="Themes and settings">{I.pal}</button></div><svg className="big" viewBox="0 0 32 32" style={{color:'var(--gold)'}}><path d="M5 24 3.5 10l7 5.5L16 6l5.5 9.5 7-5.5L27 24Z" fill="currentColor"/><rect x="5" y="25.5" width="22" height="3.2" rx="1.4" fill="currentColor"/></svg>
   <h1>99 Queens</h1><p>One queen in every row, column and colour. Queens can't touch.</p><span className="heroTed" aria-hidden="true"><Teddy/></span></div>
  {resume&&(<button className="resm" onClick={onResume}><span className="rsi">{I.play}</span><span className="rst2"><b>Continue</b><small>{DIFF_OF(resume.diff).n} · Level {resume.idx+1} · {fmt(resume.t||0)}</small></span><span className="go" aria-hidden="true">›</span></button>)}
  <div className="sect">Levels</div>
  <div className="tiers">{DIFFS.map((x,k)=>{const done=Object.keys(prog[x.k]||{}).length;return (<button key={x.k} className={'tier d'+k} onClick={()=>pick(x.k)}>
   <b>{x.n}</b><small>{x.hs||x.s}</small>
   <span className="bar"><i style={{width:(done/33*100)+'%'}}></i></span>
   <span className="tf"><span>{done}/33</span><span className="sc"><Star on={true}/>{starsOf(prog,x.k)}</span></span></button>)})}</div>
  <div className="sect">Modes</div>
  <div className="modes m4">
   <button className="mode dly" onClick={onDaily}><span className="mi">{I.cal}</span><span><b>Daily</b><small>{dsolved?'Solved ✓':dailySize()+'×'+dailySize()}{st?` · ${st} day${st>1?'s':''}`:''}</small></span></button>
   <button className="mode bos" onClick={onBoss}><span className="mi">{I.trophy}</span><span><b>Boss</b><small>{bb?'Beaten ✓':'12×12'} · {bossDaysLeft()}d left</small></span></button>
   <button className="mode zen" onClick={onZen}><span className="mi">{I.leaf}</span><span><b>Zen</b><small>No timer, relax</small></span></button>
   <button className="mode tmd" onClick={onTimed}><span className="mi">{I.bolt}</span><span><b>Timed</b><small>{tcp>0?`Board ${tcp+1}`:'31 boards'} · Best {best}</small></span></button>
  </div>
 </div>)}
