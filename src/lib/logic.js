

export function analyse(p,cells){const {n,reg}=p;const qs=[];cells.forEach((v,i)=>{if(v===2)qs.push(i)});
 const bad=new Set(),badQ=new Set();
 const group=(keyFn,allFn)=>{const m={};qs.forEach(i=>{const k=keyFn(i);(m[k]=m[k]||[]).push(i)});
  Object.entries(m).forEach(([k,a])=>{if(a.length>1){a.forEach(i=>badQ.add(i));for(let i=0;i<n*n;i++)if(allFn(i,+k))bad.add(i)}})};
 group(i=>Math.floor(i/n),(i,k)=>Math.floor(i/n)===k);
 group(i=>i%n,(i,k)=>i%n===k);
 group(i=>reg[i],(i,k)=>reg[i]===k);
 for(const a of qs)for(const b of qs)if(a<b){const dr=Math.abs(Math.floor(a/n)-Math.floor(b/n)),dc=Math.abs(a%n-b%n);if(dr<=1&&dc<=1){badQ.add(a);badQ.add(b);bad.add(a);bad.add(b)}}
 const auto=new Set();qs.forEach(q=>{const r=Math.floor(q/n),c=q%n;for(let i=0;i<n*n;i++){if(i===q)continue;const ir=Math.floor(i/n),ic=i%n;if(ir===r||ic===c||reg[i]===reg[q]||(Math.abs(ir-r)<=1&&Math.abs(ic-c)<=1))auto.add(i)}});
 return{qs,bad,badQ,auto,won:qs.length===n&&badQ.size===0}}

export function logicHint(p,cells,A){
 const {n,reg,sol}=p;const R=i=>Math.floor(i/n),C=i=>i%n;
 const qR=new Set(A.qs.map(R)),qC=new Set(A.qs.map(C)),qG=new Set(A.qs.map(i=>reg[i]));
 let cand=new Set();for(let i=0;i<n*n;i++){if(cells[i]!==0)continue;if(A.auto.has(i))continue;if(qR.has(R(i))||qC.has(C(i))||qG.has(reg[i]))continue;cand.add(i)}
 const groups=[];for(let g=0;g<n;g++)if(!qG.has(g))groups.push({kind:'region',id:g,cells:[...cand].filter(i=>reg[i]===g)});
 for(let r=0;r<n;r++)if(!qR.has(r))groups.push({kind:'row',id:r,cells:[...cand].filter(i=>R(i)===r)});
 for(let c=0;c<n;c++)if(!qC.has(c))groups.push({kind:'col',id:c,cells:[...cand].filter(i=>C(i)===c)});
 const name=gr=>gr.kind==='row'?`row ${gr.id+1}`:gr.kind==='col'?`column ${gr.id+1}`:'the glowing region';
 const regionCells=g=>{const a=[];for(let i=0;i<n*n;i++)if(reg[i]===g)a.push(i);return a};
 for(const gr of groups)if(gr.cells.length===1){const t=gr.cells[0];
  return{cells:[t],focus:gr.kind==='region'?regionCells(gr.id):[],text:gr.kind==='region'?'Every other square in the glowing region is already ruled out, so its queen must go on the pulsing square.':`Only one square in ${name(gr)} can still take a queen, so it goes on the pulsing square.`}}
 for(const gr of groups.filter(x=>x.kind==='region')){const rows=new Set(gr.cells.map(R)),cols=new Set(gr.cells.map(C));
  if(rows.size===1){const r=[...rows][0];const el=[...cand].filter(i=>R(i)===r&&reg[i]!==gr.id);if(el.length)return{cells:el,focus:regionCells(gr.id),text:`The glowing region can only fit its queen in row ${r+1}. That means no other colour can use row ${r+1}, so mark the pulsing squares ✕.`}}
  if(cols.size===1){const c=[...cols][0];const el=[...cand].filter(i=>C(i)===c&&reg[i]!==gr.id);if(el.length)return{cells:el,focus:regionCells(gr.id),text:`The glowing region can only fit its queen in column ${c+1}. No other colour can use column ${c+1}, so mark the pulsing squares ✕.`}}}
 for(const gr of groups.filter(x=>x.kind!=='region')){const regs=new Set(gr.cells.map(i=>reg[i]));
  if(regs.size===1){const g=[...regs][0];const el=[...cand].filter(i=>reg[i]===g&&!gr.cells.includes(i));if(el.length)return{cells:el,focus:gr.cells,text:`Every open square in ${name(gr)} belongs to one colour, so that colour’s queen must sit in ${name(gr)}. Its other squares can be marked ✕.`}}}
 const rg=groups.filter(x=>x.kind==='region');
 for(let a=0;a<rg.length;a++)for(let b=a+1;b<rg.length;b++){for(const ax of [R,C]){const lines=new Set([...rg[a].cells,...rg[b].cells].map(ax));
  if(lines.size===2){const el=[...cand].filter(i=>lines.has(ax(i))&&reg[i]!==rg[a].id&&reg[i]!==rg[b].id);
   if(el.length){const L=[...lines].sort((x,y)=>x-y).map(x=>x+1);const w=ax===R?'rows':'columns';return{cells:el,focus:[...regionCells(rg[a].id),...regionCells(rg[b].id)],text:`The two glowing regions only fit inside ${w} ${L[0]} and ${L[1]}. Those ${w} are taken by them, so every other square there gets ✕.`}}}}}
 for(const i of cand){const hit=j=>j===i||R(j)===R(i)||C(j)===C(i)||reg[j]===reg[i]||(Math.abs(R(j)-R(i))<=1&&Math.abs(C(j)-C(i))<=1);
  for(const gr of groups){if(gr.cells.includes(i))continue;if(gr.cells.length&&gr.cells.every(hit))return{cells:[i],focus:gr.kind==='region'?regionCells(gr.id):gr.cells,text:`A queen on the pulsing square would block every open square of ${gr.kind==='region'?'the glowing region':name(gr)}. That can’t happen, so mark it ✕.`}}}
 const t=sol.map((c,r)=>r*n+c).find(i=>cells[i]!==2);
 return{cells:[t],focus:[],text:'This one needs deeper look-ahead than a single step. A queen belongs on the pulsing square.'}}
