// Generates unique-solution Queens puzzles, deterministic via seed.
function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const shuffle=(a,r)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

function placeQueens(n,r){const cols=[];const used=new Array(n).fill(false);
  function bt(row){if(row===n)return true;for(const c of shuffle([...Array(n).keys()],r)){if(used[c])continue;if(row>0&&Math.abs(cols[row-1]-c)<=1)continue;used[c]=true;cols[row]=c;if(bt(row+1))return true;used[c]=false}return false}
  bt(0);return cols}

function solve(n,reg,limit=2){const sols=[];const cols=[];let usedC=0,usedR=0;
  function bt(row){if(sols.length>=limit)return;if(row===n){sols.push(cols.slice());return}
    for(let c=0;c<n;c++){if(usedC>>c&1)continue;const g=reg[row*n+c];if(usedR>>g&1)continue;if(row>0&&Math.abs(cols[row-1]-c)<=1)continue;
      usedC|=1<<c;usedR|=1<<g;cols[row]=c;bt(row+1);usedC&=~(1<<c);usedR&=~(1<<g)}}
  bt(0);return sols}

const nb=(n,i)=>{const r=Math.floor(i/n),c=i%n,o=[];if(r>0)o.push(i-n);if(r<n-1)o.push(i+n);if(c>0)o.push(i-1);if(c<n-1)o.push(i+1);return o};

function connected(n,reg,g,skip){const cells=[];for(let i=0;i<n*n;i++)if(reg[i]===g&&i!==skip)cells.push(i);if(!cells.length)return false;
  const seen=new Set([cells[0]]),st=[cells[0]];while(st.length){const x=st.pop();for(const y of nb(n,x))if(y!==skip&&reg[y]===g&&!seen.has(y)){seen.add(y);st.push(y)}}return seen.size===cells.length}

function grow(n,queens,r){const reg=new Array(n*n).fill(-1);queens.forEach((c,row)=>reg[row*n+c]=row);
  let left=n*n-n;
  // weights give uneven region sizes
  const w=queens.map(()=>0.3+r()*1.7);
  while(left>0){const front=[];for(let i=0;i<n*n;i++)if(reg[i]===-1){for(const y of nb(n,i))if(reg[y]>=0)front.push([i,reg[y]])}
    let tot=0;for(const f of front)tot+=w[f[1]];let x=r()*tot,pick=front[0];for(const f of front){x-=w[f[1]];if(x<=0){pick=f;break}}
    reg[pick[0]]=pick[1];left--}
  return reg}

function make(n,seed){const r=rng(seed);
  for(let attempt=0;attempt<500;attempt++){
    const q=placeQueens(n,r);const qset=new Set(q.map((c,i)=>i*n+c));const reg=grow(n,q,r);
    for(let it=0;it<300;it++){const s=solve(n,reg,2);if(s.length===1){return{n,reg,sol:s[0]}}
      const alt=s.find(x=>x.some((c,i)=>c!==q[i]));
      // pick a cell of alt solution that's not a true queen, move it to a neighbor region
      const cand=shuffle(alt.map((c,i)=>i*n+c).filter(i=>!qset.has(i)),r);let moved=false;
      for(const cell of cand){const g=reg[cell];if(!connected(n,reg,g,cell))continue;
        const opts=shuffle([...new Set(nb(n,cell).map(y=>reg[y]).filter(h=>h!==g))],r);if(!opts.length)continue;
        reg[cell]=opts[0];moved=true;break}
      if(!moved)break}
  }
  throw new Error('fail '+n+' '+seed)}

const plan={easy:[5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6],
medium:[...Array(16).fill(7),...Array(17).fill(8)],hard:[...Array(16).fill(9),...Array(17).fill(10)]};
const out={};const t=Date.now();let seed=1000;
for(const [k,sizes] of Object.entries(plan)){out[k]=sizes.map(n=>{const p=make(n,seed++);
  // verify
  if(solve(n,p.reg,2).length!==1)throw 'x';
  // encode: regions as letters string, solution as cols string
  return p.reg.map(x=>String.fromCharCode(97+x)).join('')+'|'+p.sol.join(',')})}
console.error('ms',Date.now()-t);
require('fs').writeFileSync(__dirname+'/../src/data/levels.json',JSON.stringify(out));
