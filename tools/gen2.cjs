const src=require('fs').readFileSync(__dirname+'/gen.cjs','utf8').split('const plan=')[0];
eval(src);
const t=Date.now();const out=[];let seed=5000;
for(let i=0;i<33;i++){const p=make(11,seed++);if(solve(11,p.reg,2).length!==1)throw 'x';out.push(p.reg.map(x=>String.fromCharCode(97+x)).join('')+'|'+p.sol.join(','))}
console.log('expert ms',Date.now()-t);
const L=JSON.parse(require('fs').readFileSync(__dirname+'/../src/data/levels.json','utf8'));L.expert=out;require('fs').writeFileSync(__dirname+'/../src/data/levels.json',JSON.stringify(L));
for(const n of [5,6,7,8,9,10,11]){const t2=Date.now();for(let i=0;i<10;i++)make(n,Math.floor(Math.random()*1e9));console.log(n,'avg ms',(Date.now()-t2)/10)}
