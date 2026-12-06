import { Home } from './Home.jsx';
import { I } from './icons.jsx';
import { bossDaysLeft, dailySize, dkey, fmt, isoWeek, streakOf } from '../lib/utils.js';

export function Hub({kind,meta,onBack,onPlay,onTheme}){
 const now=new Date();const today=dkey(now);
 if(kind==='daily'){const solved=meta.daily[today];const st=streakOf(meta.daily);const y=now.getFullYear(),mo=now.getMonth();const first=new Date(y,mo,1);const lead=(first.getDay()+6)%7;const days=new Date(y,mo+1,0).getDate();
  const mname=now.toLocaleDateString(undefined,{month:'long',year:'numeric'});const done=Object.keys(meta.daily).filter(k=>k.startsWith(today.slice(0,7))).length;
  return (<div className="home"><div className="top"><button className="ib" onClick={onBack} aria-label="Home">{I.back}</button><div className="ttl">Daily puzzle<small>{now.toLocaleDateString(undefined,{weekday:'long',day:'numeric',month:'long'})}</small></div><button className="ib" onClick={onTheme} aria-label="Themes">{I.pal}</button></div>
   <div className="hubc daily"><div className="hstat"><span className="fl">{I.flame}</span><b>{st}</b><small>day streak</small></div><div className="hstat"><b>{dailySize(now)}×{dailySize(now)}</b><small>today’s board</small></div><div className="hstat"><b>{done}</b><small>this month</small></div></div>
   <div className="cal"><div className="calh">{mname}</div><div className="calg">{['M','T','W','T','F','S','S'].map((d,i)=>(<i key={'h'+i} className="dw">{d}</i>))}{Array.from({length:lead},(_,i)=>(<i key={'b'+i}></i>))}
    {Array.from({length:days},(_,i)=>{const k=dkey(new Date(y,mo,i+1));return (<i key={k} className={(meta.daily[k]?'ok ':'')+(k===today?'td':'')}>{i+1}</i>)})}</div></div>
   <button className="btn hubgo" onClick={onPlay}>{solved?`Solved in ${fmt(solved.t)} · Play again`:'Play today’s puzzle'}</button></div>)}
 const wk=isoWeek(now);const beat=meta.boss[wk.key];const total=Object.keys(meta.boss).length;const dl=bossDaysLeft(now);
 return (<div className="home"><div className="top"><button className="ib" onClick={onBack} aria-label="Home">{I.back}</button><div className="ttl">Weekly boss<small>Week {wk.w} · {dl} day{dl>1?'s':''} left</small></div><button className="ib" onClick={onTheme} aria-label="Themes">{I.pal}</button></div>
  <div className="bossart"><div className={'trophy'+(beat?' won':'')}>{I.trophy}</div><h2>{beat?'Boss defeated':'A 12×12 giant awaits'}</h2><p>{beat?`You beat this week’s boss in ${fmt(beat.t)}. A new one arrives in ${dl} day${dl>1?'s':''}.`:'One huge board, the same for everyone this week. Beat it to win a trophy.'}</p></div>
  <div className="hubc"><div className="hstat"><b>{total}</b><small>trophies</small></div><div className="hstat"><b>12×12</b><small>board</small></div><div className="hstat"><b>{beat?fmt(beat.t):'–'}</b><small>your time</small></div></div>
  <button className="btn hubgo" onClick={onPlay}>{beat?'Play again':'Fight the boss'}</button></div>)}
