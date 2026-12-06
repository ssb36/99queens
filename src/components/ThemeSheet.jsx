import { useState } from 'react';
import { Queen } from './Queen.jsx';
import { Crown, I } from './icons.jsx';
import { AC, FX, buzz, chime, musicStart, musicStop, tapFx, unlockAudio } from '../lib/audio.js';
import { THEMES } from '../lib/themes.js';
import { SKINS, skinOpen } from '../lib/utils.js';

export function ThemeSheet({cur,onPick,onClose,onFx,onTut,meta,setMeta,stars}){
 const [msg,setMsg]=useState('');const [tab,setTab]=useState('themes');
 const [fx,setFx]=useState({...FX});
 const tog=k=>{const n={...fx,[k]:(k==='taps'||k==='music'||k==='amb')?fx[k]===false:!fx[k]};if(k==='music'){if(n.music){unlockAudio();setTimeout(musicStart,50)}else musicStop()}Object.assign(FX,n);setFx(n);onFx&&onFx(n);try{localStorage.setItem('q99-fx',JSON.stringify(n))}catch(e){}if(k==='hap'&&n.hap)buzz(30);if(k==='taps'&&n.taps!==false){unlockAudio();tapFx('q')}if(k==='snd'&&n.snd){unlockAudio();try{chime(AC.currentTime+.02,988,.15)}catch(e){}}};
 return (<div className="ov sheetov" onClick={onClose}><div className="sheet" role="dialog" aria-label="Choose a theme" onClick={e=>e.stopPropagation()}>
  <div className="shh"><b>Settings</b><span className="shr"><button className="howb" onClick={onTut}>How to play</button><button className="ib" onClick={onClose} aria-label="Close">{I.close}</button></span></div>
  <div className="tabs3" role="tablist">{[['themes','Themes'],['skins','Skins'],['fx','Effects']].map(([k,l])=>(<button key={k} role="tab" aria-selected={tab===k} className={'t3'+(tab===k?' on':'')} onClick={()=>setTab(k)}>{l}</button>))}</div>
  {tab==='fx'&&(<div className="fxr"><button className={'sw'+(fx.music!==false?' on':'')} role="switch" aria-checked={fx.music!==false} onClick={()=>tog('music')}><i></i>Music</button><button className={'sw'+(fx.amb!==false?' on':'')} role="switch" aria-checked={fx.amb!==false} onClick={()=>tog('amb')}><i></i>Living background</button><button className={'sw'+(fx.snd?' on':'')} role="switch" aria-checked={fx.snd} onClick={()=>tog('snd')}><i></i>Sound</button><button className={'sw'+(fx.hap?' on':'')} role="switch" aria-checked={fx.hap} onClick={()=>tog('hap')}><i></i>Vibration</button><button className={'sw'+(fx.taps!==false?' on':'')} role="switch" aria-checked={fx.taps!==false} onClick={()=>tog('taps')}><i></i>Tap sounds & buzz</button><button className={'sw'+(fx.cb?' on':'')} role="switch" aria-checked={!!fx.cb} onClick={()=>tog('cb')}><i></i>Colour-blind patterns</button></div>)}
  {tab==='skins'&&(<div className="skwrap">{msg&&(<div className="skmsg">{msg}</div>)}<div className="skr">{SKINS.map(k=>{const open=skinOpen(meta,k.id,stars);return (<button key={k.id} className={'skb'+(meta.skin===k.id?' on':'')+(open?'':' lk')} onClick={()=>{if(!open){setMsg(`Earn ${k.req} stars or win it on the lucky spin`);return}setMsg('');setMeta({...meta,skin:k.id});tapFx('q')}} aria-label={k.n+(open?'':' locked')}>
   <span className="skp">{open?(<Queen k={k.id} key={meta.skin===k.id?'on':'off'}/>):I.lock}</span><small>{open?k.n:'★ '+k.req}</small></button>)})}</div></div>)}
  {tab==='themes'&&(<div className="tg"><button className={'tc auto'+(cur==='auto'?' on':'')} onClick={()=>onPick('auto')} style={{'--a':'#ffbf2e','--l':'var(--line)'}} aria-pressed={cur==='auto'}>
   <span className="tp ap"><span style={{background:THEMES[1].v.bg}}></span><span style={{background:THEMES[0].v.bg}}></span><i className="sun">☀</i><i className="moon">☾</i></span>
   <span className="tn"><b>Auto</b><small>Follows your phone · Ivory Court / Midnight Royal</small></span>
   {cur==='auto'&&(<span className="tck" style={{background:'#ffbf2e'}}>✓</span>)}</button>{THEMES.map(t=>(<button key={t.id} className={'tc'+(t.id===cur?' on':'')} onClick={()=>onPick(t.id)} style={{background:t.v.bg,color:t.v.ink,'--a':t.v.gold,'--l':t.v.line}} aria-pressed={t.id===cur}>
   <span className="tp" style={{background:t.v.pur}}>{t.c.slice(0,9).map((c,i)=>(<i key={i} style={{background:c}}>{i===4?(t.id==='teddy'?(<Queen k="teddy"/>):(<Crown/>)):null}</i>))}</span>
   <span className="tn"><b>{t.n}</b><small style={{color:t.v.mut}}>{t.d?'Dark':'Light'}</small></span>
   {t.id===cur&&(<span className="tck" style={{background:t.v.gold}}>✓</span>)}</button>))}</div>)}
 </div></div>)}
