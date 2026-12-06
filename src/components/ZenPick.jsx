import { I } from './icons.jsx';
import { DIFFS } from '../lib/utils.js';

export function ZenPick({onPick,onClose}){
 return (<div className="ov sheetov" onClick={onClose}><div className="sheet" role="dialog" aria-label="Choose Zen size" onClick={e=>e.stopPropagation()}>
  <div className="shh"><b>Zen mode</b><button className="ib" onClick={onClose} aria-label="Close">{I.close}</button></div>
  <p className="zp">Fresh puzzles forever. No clock, no stars, no pressure.</p>
  <div className="zg">{DIFFS.filter(x=>x.z).map((x,k)=>(<button key={x.k} className={'zb d'+k} onClick={()=>onPick(x)}><b>{x.n}</b><small>{x.s}</small></button>))}</div>
 </div></div>)}
