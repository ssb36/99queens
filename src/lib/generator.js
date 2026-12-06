

export const GEN_SRC=`function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const shuffle=(a,r)=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function placeQueens(n,r){const cols=[];const used=new Array(n).fill(false);function bt(row){if(row===n)return true;for(const c of shuffle([...Array(n).keys()],r)){if(used[c])continue;if(row>0&&Math.abs(cols[row-1]-c)<=1)continue;used[c]=true;cols[row]=c;if(bt(row+1))return true;used[c]=false}return false}bt(0);return cols}
function solve(n,reg,limit){const sols=[];const cols=[];let uc=0,ur=0;function bt(row){if(sols.length>=limit)return;if(row===n){sols.push(cols.slice());return}for(let c=0;c<n;c++){if(uc>>c&1)continue;const g=reg[row*n+c];if(ur>>g&1)continue;if(row>0&&Math.abs(cols[row-1]-c)<=1)continue;uc|=1<<c;ur|=1<<g;cols[row]=c;bt(row+1);uc&=~(1<<c);ur&=~(1<<g)}}bt(0);return sols}
const nb=(n,i)=>{const r=Math.floor(i/n),c=i%n,o=[];if(r>0)o.push(i-n);if(r<n-1)o.push(i+n);if(c>0)o.push(i-1);if(c<n-1)o.push(i+1);return o};
function connected(n,reg,g,skip){const cells=[];for(let i=0;i<n*n;i++)if(reg[i]===g&&i!==skip)cells.push(i);if(!cells.length)return false;const seen=new Set([cells[0]]),st=[cells[0]];while(st.length){const x=st.pop();for(const y of nb(n,x))if(y!==skip&&reg[y]===g&&!seen.has(y)){seen.add(y);st.push(y)}}return seen.size===cells.length}
function grow(n,q,r){const reg=new Array(n*n).fill(-1);q.forEach((c,row)=>reg[row*n+c]=row);let left=n*n-n;const w=q.map(()=>0.3+r()*1.7);while(left>0){const front=[];for(let i=0;i<n*n;i++)if(reg[i]===-1){for(const y of nb(n,i))if(reg[y]>=0)front.push([i,reg[y]])}let tot=0;for(const f of front)tot+=w[f[1]];let x=r()*tot,pick=front[0];for(const f of front){x-=w[f[1]];if(x<=0){pick=f;break}}reg[pick[0]]=pick[1];left--}return reg}
function make(n,seed){const r=rng(seed);for(let at=0;at<500;at++){const q=placeQueens(n,r);const qs=new Set(q.map((c,i)=>i*n+c));const reg=grow(n,q,r);for(let it=0;it<300;it++){const s=solve(n,reg,2);if(s.length===1)return{n,reg,sol:s[0]};const alt=s.find(x=>x.some((c,i)=>c!==q[i]));const cand=shuffle(alt.map((c,i)=>i*n+c).filter(i=>!qs.has(i)),r);let mv=false;for(const cell of cand){const g=reg[cell];if(!connected(n,reg,g,cell))continue;const opts=shuffle([...new Set(nb(n,cell).map(y=>reg[y]).filter(h=>h!==g))],r);if(!opts.length)continue;reg[cell]=opts[0];mv=true;break}if(!mv)break}}return null}`;
export let WK=null,wid=0;export const wcb={};
try{WK=new Worker(URL.createObjectURL(new Blob([GEN_SRC+';onmessage=e=>{const {id,n,seed}=e.data;postMessage({id,p:make(n,seed)})}'],{type:'text/javascript'})));WK.onmessage=e=>{const f=wcb[e.data.id];delete wcb[e.data.id];f&&f(e.data.p)}}catch(e){WK=null}
export let LOCALGEN=null;
export const genPuzzle=(n,sd)=>new Promise(res=>{const seed=sd!=null?sd:Math.floor(Math.random()*1e9);
 if(WK){const id=++wid;wcb[id]=res;WK.postMessage({id,n,seed});return}
 setTimeout(()=>{if(!LOCALGEN)LOCALGEN=new Function(GEN_SRC+';return make')();res(LOCALGEN(n,seed))},30)});
