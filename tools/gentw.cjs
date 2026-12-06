const s=require('fs').readFileSync(__dirname+'/../src/lib/generator.js','utf8');const m=s.match(/const GEN_SRC=`([\s\S]*?)`;/);
const G=new Function(m[1]+';return{rng,shuffle,placeQueens,grow,nb}')();
function solveX(n,reg,limit,rock,giv){const sols=[];const cols=[];let uc=0,ur=0;const gr={};giv.forEach(i=>gr[Math.floor(i/n)]=i%n);
 function bt(row){if(sols.length>=limit)return;if(row===n){sols.push(cols.slice());return}
  for(let c=0;c<n;c++){if(gr[row]!=null&&gr[row]!==c)continue;const i=row*n+c;if(rock.has(i))continue;if(uc>>c&1)continue;const g=reg[i];if(ur>>g&1)continue;if(row>0&&Math.abs(cols[row-1]-c)<=1)continue;
   uc|=1<<c;ur|=1<<g;cols[row]=c;bt(row+1);uc&=~(1<<c);ur&=~(1<<g)}}bt(0);return sols}
function makeTwist(n,seed,type){const r=G.rng(seed);
 for(let at=0;at<4000;at++){const q=G.placeQueens(n,r);const reg=G.grow(n,q,r);let sols=solveX(n,reg,40,new Set(),[]);
  if(sols.length<3||sols.length>=40)continue;
  const tru=sols.find(x=>x.every((c,i)=>c===q[i]));if(!tru)continue;
  const qset=new Set(q.map((c,i)=>i*n+c));const rock=new Set(),giv=[];
  let alts=sols.filter(x=>x!==tru);let guard=0;
  const wantRock=type!=='given',wantGiv=type!=='rock';
  while(alts.length&&guard++<12){
   const useRock=wantRock&&(!wantGiv||(guard%2===1));
   if(useRock){const cnt={};alts.forEach(a=>a.forEach((c,i)=>{const k=i*n+c;if(!qset.has(k))cnt[k]=(cnt[k]||0)+1}));const best=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];if(!best)break;rock.add(+best[0])}
   else{const cnt={};q.forEach((c,i)=>{const k=i*n+c;if(giv.includes(k))return;cnt[k]=alts.filter(a=>a[i]!==c).length});const best=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];giv.push(+best[0])}
   alts=solveX(n,reg,40,rock,giv).filter(x=>!x.every((c,i)=>c===q[i]))}
  if(alts.length)continue;
  if(type==='both'&&(!rock.size||!giv.length))continue;
  if(rock.size>4||giv.length>2)continue;
  if(solveX(n,reg,2,rock,giv).length!==1)continue;
  return{n,reg,sol:q,rock:[...rock],giv}}
 throw 'fail '+n+type}
const out=[];const types=['rock','given','both'];let seed=9100;
for(let i=0;i<33;i++){const n=i<11?6:i<22?7:8;const p=makeTwist(n,seed++,types[i%3]);
 out.push(p.reg.map(x=>String.fromCharCode(97+x)).join('')+'|'+p.sol.join(',')+'|'+p.rock.join(',')+'|'+p.giv.join(','))}
const L=JSON.parse(require('fs').readFileSync(__dirname+'/../src/data/levels.json','utf8'));L.twist=out;require('fs').writeFileSync(__dirname+'/../src/data/levels.json',JSON.stringify(L));
console.log(out.slice(0,4).join('\n'));console.log(out.map(x=>x.split('|')[2].split(',').filter(Boolean).length+'r'+x.split('|')[3].split(',').filter(Boolean).length+'g').join(' '));
