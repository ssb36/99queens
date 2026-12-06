import { useMemo } from 'react';
import { Teddy } from './Queen.jsx';
import { AMB, AMBC } from '../lib/themes.js';

export function Ambient({tid,gold}){
 const kind=AMB[tid]||'dust';const col=AMBC[tid]||gold;
 const parts=useMemo(()=>Array.from({length:kind==='stars'?34:kind==='teddies'?28:22},(_,i)=>{const R=Math.random;const d=kind==='stars'?2.5+R()*4:kind==='fireflies'?6+R()*6:10+R()*14;
  return{l:(R()*100).toFixed(1)+'%',t:(R()*100).toFixed(1)+'%',d:d.toFixed(1)+'s',dl:(-R()*d).toFixed(1)+'s',s:(kind==='teddies'?(i%3===2?12+R()*8:22+R()*18):kind==='petals'?7+R()*7:kind==='bubbles'?6+R()*14:kind==='stars'?1.5+R()*2.5:kind==='snow'?2+R()*4:kind==='fireflies'?3+R()*3:2+R()*3).toFixed(1)+'px',x:((R()-.5)*120).toFixed(0)+'px',y:((R()-.5)*120).toFixed(0)+'px'}}),[kind]);
 return (<div className={'amb k-'+kind} style={{'--pc':col}} aria-hidden="true">{kind==='teddies'&&(<><span className="peek pl"><Teddy/></span><span className="peek pr"><Teddy/></span></>)}{parts.map((q,i)=>(<i key={i} style={{'--l':q.l,'--t':q.t,'--d':q.d,'--dl':q.dl,'--s':q.s,'--x':q.x,'--y':q.y}}></i>))}</div>)}
