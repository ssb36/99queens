import { useState, useEffect } from 'react';
import LEVELS from './data/levels.json';
import { Ambient } from './components/Ambient.jsx';
import { Game } from './components/Game.jsx';
import { Home } from './components/Home.jsx';
import { Hub } from './components/Hub.jsx';
import { Levels } from './components/Levels.jsx';
import { boing } from './components/Queen.jsx';
import { Spin } from './components/Spin.jsx';
import { ThemeSheet } from './components/ThemeSheet.jsx';
import { Timed } from './components/Timed.jsx';
import { Tutorial } from './components/Tutorial.jsx';
import { ZenPick } from './components/ZenPick.jsx';
import { I } from './components/icons.jsx';
import { FX, tapFx } from './lib/audio.js';
import { genPuzzle } from './lib/generator.js';
import { applyTheme, getTheme, sysDark } from './lib/themes.js';
import { cachedPuzzle, clearResume, dailySize, dkey, isoWeek, load, loadBest, loadMeta, loadResume, parse, save, saveMeta, saveResume, streakOf, totalStars } from './lib/utils.js';

export default function App(){
 const [prog,setProg]=useState(load);const [scr,setScr]=useState({s:'home'});
 const [theme,setTheme]=useState(()=>{try{const v=localStorage.getItem('cg-theme');return v==='auto'?'auto':v?getTheme(v).id:'auto'}catch(e){return'auto'}});const [sysD,setSysD]=useState(sysDark);
 useEffect(()=>{let mq;try{mq=matchMedia('(prefers-color-scheme: dark)');const f=()=>setSysD(mq.matches);mq.addEventListener('change',f);return()=>mq.removeEventListener('change',f)}catch(e){}},[]);const [sheet,setSheet]=useState(false);
 const [cb,setCb]=useState(!!FX.cb);const [amb,setAmb]=useState(FX.amb!==false);const [dir,setDir]=useState('fwd');const [resume,setResume]=useState(loadResume);const [zpick,setZpick]=useState(false);const [best,setBest]=useState(loadBest);const [tut,setTut]=useState(()=>{try{return !localStorage.getItem('q99-tut')}catch(e){return false}});
 const [meta,setMetaS]=useState(loadMeta);const setMeta=m=>{setMetaS(m);saveMeta(m)};const [spinOpen,setSpinOpen]=useState(false);const [evP,setEvP]=useState(null);
 const stars=totalStars(prog);
 const endTut=()=>{setTut(false);try{localStorage.setItem('q99-tut','1')}catch(e){}};
 const T=getTheme(theme);
 useEffect(()=>{applyTheme(T);try{localStorage.setItem('cg-theme',theme)}catch(e){}},[theme,sysD]);
 const openT=()=>setSheet(true);
 const RANK={home:0,levels:1,hub:1,timed:1,zen:1,game:2,ev:2};const go=x=>{setDir((RANK[x.s]||0)>=(RANK[scr.s]||0)?'fwd':'back');setScr(x);if(x.s==='home')setBest(loadBest())};
 const openLevel=(diff,idx)=>go({s:'game',diff,idx});
 const win=(t,st)=>{const {diff,idx}=scr;clearResume();setResume(null);if(!(prog[diff]||{})[idx+1]){const so=meta.solves+1;setMeta({...meta,solves:so,spins:meta.spins+(so%10===0?1:0)})}setProg(p=>{const d={...(p[diff]||{})};const old=d[idx+1];d[idx+1]={t:old?Math.min(old.t,t):t,s:old?Math.max(old.s||0,st):st};const np={...p,[diff]:d};save(np);return np})};
 const onSave=st=>{const r={diff:scr.diff,idx:scr.idx,...st};saveResume(r);setResume(r)};
 const playEvent=kind=>{const key=kind==='daily'?dkey():isoWeek().key;const n=kind==='daily'?dailySize():12;go({s:'ev',kind,id:Math.random()});if(!(evP&&evP.key===key))cachedPuzzle(kind==='daily'?'q99-daily-p':'q99-boss-p',key,n).then(p=>setEvP({key,p}))};
 const evWin=(kind,key,t)=>{const bag={...meta[kind]};const old=bag[key];bag[key]={t:old?Math.min(old.t,t):t};setMeta({...meta,[kind]:bag})};
 const startZen=tier=>{setZpick(false);const n=tier.z[Math.floor(Math.random()*tier.z.length)];go({s:'zen',tier,p:null,id:Math.random()});genPuzzle(n).then(q=>setScr(c=>c.s==='zen'&&c.tier===tier?{...c,p:q,id:Math.random()}:c))};
 let body;
 if(scr.s==='game'){const p=parse(LEVELS[scr.diff][scr.idx]);const init=resume&&resume.diff===scr.diff&&resume.idx===scr.idx?resume:null;
  body=(<Game key={scr.diff+scr.idx+'-'+(scr.r||0)} onReplay={()=>{clearResume();setResume(null);setScr(c=>({...c,r:(c.r||0)+1}))}} onRestart={()=>{clearResume();setResume(null)}} p={p} diff={scr.diff} idx={scr.idx} init={init} onSave={onSave} skin={meta.skin} freeHints={meta.free} onFree={()=>setMeta({...meta,free:Math.max(0,meta.free-1)})} onBack={()=>go({s:'levels',diff:scr.diff})} onWin={win} onNext={()=>openLevel(scr.diff,scr.idx+1)} onTheme={openT} cols={T.c} cb={cb} hold={sheet}/>)}
 else if(scr.s==='levels')body=(<Levels diff={scr.diff} prog={prog} resume={resume} onBack={()=>go({s:'home'})} open={openLevel} onTheme={openT}/>);
 else if(scr.s==='zen')body=scr.p?(<Game key={scr.id} onReplay={()=>setScr(c=>({...c,id:Math.random()}))} p={scr.p} mode="zen" title={'Zen · '+scr.p.n+'×'+scr.p.n} sub={scr.tier.n+' · take your time'} onBack={()=>go({s:'home'})} onNext={()=>startZen(scr.tier)} onTheme={openT} cols={T.c} cb={cb} skin={meta.skin}/>)
  :(<div className="game"><div className="top"><button className="ib" onClick={()=>go({s:'home'})} aria-label="Home">{I.back}</button><div className="ttl">Zen<small>{scr.tier.n}</small></div></div><div className="gen">Growing a fresh puzzle…</div></div>);
 else if(scr.s==='timed')body=(<Timed onBack={()=>go({s:'home'})} onTheme={openT} cols={T.c} cb={cb} hold={sheet} skin={meta.skin}/>);
 else if(scr.s==='hub')body=(<Hub kind={scr.kind} meta={meta} onBack={()=>go({s:'home'})} onTheme={openT} onPlay={()=>playEvent(scr.kind)}/>);
 else if(scr.s==='ev'){const key=scr.kind==='daily'?dkey():isoWeek().key;
  body=evP&&evP.key===key?(<Game key={scr.kind+key+scr.id} onReplay={()=>setScr(c=>({...c,id:Math.random()}))} p={evP.p} mode={scr.kind} title={scr.kind==='daily'?'Daily · '+new Date().toLocaleDateString(undefined,{day:'numeric',month:'short'}):'Boss · Week '+isoWeek().w} sub={evP.p.n+'×'+evP.p.n+(scr.kind==='boss'?' · the weekly giant':' · same board htmlFor everyone')} onBack={()=>go({s:'hub',kind:scr.kind})} onWin={t=>evWin(scr.kind,key,t)} onTheme={openT} cols={T.c} cb={cb} hold={sheet} skin={meta.skin} extra={scr.kind==='daily'?{v:streakOf(meta.daily),l:'Day streak'}:{v:Object.keys(meta.boss).length,l:'Trophies'}}/>)
  :(<div className="game"><div className="top"><button className="ib" onClick={()=>go({s:'hub',kind:scr.kind})} aria-label="Back">{I.back}</button><div className="ttl">{scr.kind==='daily'?'Daily puzzle':'Weekly boss'}<small>Getting the board ready</small></div></div><div className="gen">{scr.kind==='boss'?'Summoning this week’s boss…':'Laying out today’s board…'}</div></div>)}
 else body=(<Home prog={prog} pick={d=>go({s:'levels',diff:d})} onTheme={openT} resume={resume} onResume={()=>openLevel(resume.diff,resume.idx)} onZen={()=>setZpick(true)} meta={meta} onDaily={()=>go({s:'hub',kind:'daily'})} onBoss={()=>go({s:'hub',kind:'boss'})} onSpin={()=>setSpinOpen(true)} onTimed={()=>go({s:'timed'})} best={best} onReset={()=>{setProg({});save({});clearResume();setResume(null)}}/>);
 const skey=scr.s+(scr.diff||'')+(scr.idx!=null?scr.idx:'')+(scr.kind||'');
 return (<><svg className="gdefs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
  <radialGradient id="tdFur" cx=".36" cy=".3" r=".78"><stop offset="0" stopColor="#eab580"/><stop offset=".55" stopColor="#b8743f"/><stop offset="1" stopColor="#6a381a"/></radialGradient>
  <radialGradient id="tdLite" cx=".4" cy=".3" r=".8"><stop offset="0" stopColor="#fff3e0"/><stop offset=".7" stopColor="#f0c99a"/><stop offset="1" stopColor="#c99663"/></radialGradient>
  <radialGradient id="tdNose" cx=".35" cy=".3" r=".7"><stop offset="0" stopColor="#6a5a7a"/><stop offset="1" stopColor="#1d1838"/></radialGradient>
  <radialGradient id="tdShade" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#000" stopOpacity=".35"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
 
  <linearGradient id="rcG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6c2"/><stop offset=".3" stopColor="#ffd447"/><stop offset=".62" stopColor="#c47d0e"/><stop offset=".82" stopColor="#ffd86a"/><stop offset="1" stopColor="#8a5208"/></linearGradient>
  <linearGradient id="rcE" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a4a06"/><stop offset=".5" stopColor="#ffe9a0"/><stop offset="1" stopColor="#7a4a06"/></linearGradient>
  <radialGradient id="rcB" cx=".35" cy=".3" r=".7"><stop offset="0" stopColor="#cfe8ff"/><stop offset=".45" stopColor="#2f6bff"/><stop offset="1" stopColor="#0b1f7a"/></radialGradient>
  <radialGradient id="rcP" cx=".35" cy=".3" r=".7"><stop offset="0" stopColor="#ffd6ff"/><stop offset=".45" stopColor="#b44cff"/><stop offset="1" stopColor="#4a0f7a"/></radialGradient>
  <radialGradient id="rcR" cx=".35" cy=".3" r=".7"><stop offset="0" stopColor="#ffe0c2"/><stop offset=".45" stopColor="#ff6a2b"/><stop offset="1" stopColor="#8a1c05"/></radialGradient>
 </defs></svg>{amb&&(<Ambient tid={T.id} gold={T.v.gold}/>)}<div className="app"><div className={'scr '+dir} key={skey}>{body}</div>
  {zpick&&(<ZenPick onPick={startZen} onClose={()=>setZpick(false)}/>)}
  {spinOpen&&(<Spin meta={meta} setMeta={setMeta} stars={stars} onClose={()=>setSpinOpen(false)}/>)}
  {sheet&&(<ThemeSheet meta={meta} setMeta={setMeta} stars={stars} cur={theme} onPick={id=>{setTheme(id);if(id==='teddy'){setMeta({...meta,skin:'teddy',skins:[...new Set([...meta.skins,'teddy'])]});tapFx('q');boing()}}} onFx={n=>{setCb(!!n.cb);setAmb(n.amb!==false)}} onClose={()=>setSheet(false)} onTut={()=>{setSheet(false);setTut(true)}}/>)}
  {tut&&(<Tutorial cols={T.c} cb={cb} onDone={endTut}/>)}</div></>)}

