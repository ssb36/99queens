import { Teddy } from '../components/Queen.jsx';

export const THEMES=[
 {id:'midnight',n:'Midnight Royal',d:1,v:{bg:'#141225',card:'#211e3a',ink:'#efeaff',mut:'#a49dc8',pur:'#5b2bd6',pur2:'#2e2856',gold:'#ffbf2e',line:'#36305c'},c:['#c9b3ff','#ffc993','#96beff','#b3dfa0','#bfbfbf','#ff9b80','#e0e57e','#b8b2a4','#80d9cb','#f2a6d6','#a0e7ff']},
 {id:'ivory',n:'Ivory Court',d:0,v:{bg:'#f6f3ff',card:'#ffffff',ink:'#1d1838',mut:'#6c6590',pur:'#5b2bd6',pur2:'#ebe4ff',gold:'#ffb800',line:'#e3ddf5'},c:['#c9b3ff','#ffc993','#96beff','#b3dfa0','#cfcfcf','#ff9b80','#e0e57e','#c8c2b4','#80d9cb','#f2a6d6','#a0e7ff']},
 {id:'lagoon',n:'Deep Lagoon',d:1,v:{bg:'#071a26',card:'#0f2c40',ink:'#e4f6ff',mut:'#8cb4cc',pur:'#0b86c9',pur2:'#153d57',gold:'#38e0c4',line:'#1e4a66'},c:['#7fd6e0','#9fb8ff','#ffd28a','#a6e3a1','#f5a3b5','#c3b1ff','#6fe0bd','#ffb38a','#b9d3e6','#e6e08a','#ffcce0']},
 {id:'grove',n:'Emerald Grove',d:1,v:{bg:'#0d1a13',card:'#16291f',ink:'#eaf6ec',mut:'#96b8a0',pur:'#1f8a4c',pur2:'#1e3a2a',gold:'#f2c14e',line:'#29452f'},c:['#a8d58f','#e9c46a','#8fc1b5','#f4a261','#cdb4db','#d9ed92','#e5989b','#9ec5e8','#d4a373','#b8e0d2','#f6bd60']},
 {id:'dusk',n:'Desert Dusk',d:0,v:{bg:'#fff3ea',card:'#ffffff',ink:'#3a1a12',mut:'#946556',pur:'#e2552f',pur2:'#ffe1d3',gold:'#ffae00',line:'#f4d5c6'},c:['#ffb38a','#ffd27a','#ff9aa2','#c9e4a4','#b8d8ff','#f6c1ff','#ffe8b0','#a0e0d0','#e8b4a0','#d0c4ff','#9ad18b']},
 {id:'blossom',n:'Cherry Blossom',d:0,v:{bg:'#fff4f8',card:'#ffffff',ink:'#3d1b2c',mut:'#a06a82',pur:'#d9467a',pur2:'#ffdde9',gold:'#ffb547',line:'#f5d3e0'},c:['#ffc4d6','#ffd6a5','#cdeac0','#bde0fe','#e2c6ff','#fdffb6','#ffadad','#a0e7e5','#f1c0e8','#d8c3a5','#caffbf']},
 {id:'frost',n:'Arctic Frost',d:0,v:{bg:'#eef6fc',card:'#ffffff',ink:'#102536',mut:'#5d7a90',pur:'#1f6fd1',pur2:'#dcecfb',gold:'#ff8a3d',line:'#d3e4f2'},c:['#bfe3ff','#d4c8ff','#b9f0e0','#ffd6e0','#fff1b8','#c6d8ff','#a8e6f0','#e6d4ff','#d0f0c0','#ffd0b0','#b0b8ff']},
 {id:'espresso',n:'Espresso',d:1,v:{bg:'#1a1310',card:'#2a1f1a',ink:'#f6ebe3',mut:'#b9a394',pur:'#a8653b',pur2:'#3b2c24',gold:'#f2c57c',line:'#46362d'},c:['#e6b98a','#c9d6a3','#e8a598','#a9c7d8','#d9c2e9','#f2d88c','#b7d3b0','#f0c0a0','#c4b8a8','#9fd0c4','#e0b0c8']},
 {id:'arcade',n:'Neon Arcade',d:1,v:{bg:'#09090f',card:'#14141f',ink:'#f2f2ff',mut:'#9a9ab8',pur:'#e2237d',pur2:'#2a1630',gold:'#22e6ff',line:'#2a2a3e'},c:['#ff6fb1','#4de8ff','#ffe156','#8cff7a','#b48cff','#ff9e5e','#5ea8ff','#ff5e6c','#5effc4','#e8e8ff','#ffb3ff']},
 {id:'graphite',n:'Graphite',d:1,v:{bg:'#121314',card:'#1d1f21',ink:'#f1f1f1',mut:'#9a9fa5',pur:'#3a3d42',pur2:'#2a2c30',gold:'#ff7a2f',line:'#33363b'},c:['#d9d9d9','#ffb37a','#a5c8ff','#b8e0a0','#e8b4c8','#ffe08a','#9fe0d6','#c8b8ff','#f0a8a0','#c8c8a8','#9ce39c']},
 {id:'velvet',n:'Royal Velvet',d:1,v:{bg:'#1b0b12',card:'#2b131e',ink:'#fbecf1',mut:'#c49aac',pur:'#a3123f',pur2:'#3d1a29',gold:'#f5c451',line:'#4a2434'},c:['#f2b8c6','#f6d58e','#b8c8f0','#c8e6b0','#e0c0f0','#ffc8a0','#a8dcd8','#f0a0a8','#d8d0b8','#c0b0e8','#9fd0f5']},
 {id:'matcha',n:'Matcha Latte',d:0,v:{bg:'#f3f6ec',card:'#ffffff',ink:'#1e2b16',mut:'#6c7d5f',pur:'#5a8a2e',pur2:'#e3ecd3',gold:'#e8a33d',line:'#dbe4cc'},c:['#c5e1a5','#ffe0b2','#b3e5fc','#f8bbd0','#d1c4e9','#fff59d','#a5d6a7','#ffccbc','#b2dfdb','#e6ee9c','#c8b6e2']},
];
export const sysDark=()=>{try{return matchMedia('(prefers-color-scheme: dark)').matches}catch(e){return true}};
export const _tdT={id:'teddy',n:'Teddy Bear',d:0,v:{bg:'#fbefe2',card:'#fffaf4',ink:'#3b2414',mut:'#94705a',pur:'#b8743f',pur2:'#f6dfc6',gold:'#ff7f9b',line:'#efd7bf'},c:['#f7c59f','#c9e4a4','#ffd6e0','#b8d8ff','#fde59a','#d9c2f0','#ffb38a','#a8e0d0','#f2b8a0','#e8d4b8','#c6e2ff']};
THEMES.push(_tdT);
export const getTheme=id=>id==='auto'?(sysDark()?THEMES[0]:THEMES[1]):(THEMES.find(t=>t.id===id)||THEMES[0]);
export const applyTheme=t=>{const r=document.documentElement;Object.entries(t.v).forEach(([k,v])=>r.style.setProperty('--'+k,v));r.style.colorScheme=t.d?'dark':'light';r.dataset.skin=t.id};
try{applyTheme(getTheme(localStorage.getItem('cg-theme')||'auto'))}catch(e){applyTheme(THEMES[0])}

export const AMB={teddy:'teddies',midnight:'stars',ivory:'dust',lagoon:'bubbles',grove:'fireflies',dusk:'dust',blossom:'petals',frost:'snow',espresso:'dust',arcade:'stars',graphite:'dust',velvet:'dust',matcha:'petals'};
export const AMBC={blossom:'#ffb3cf',matcha:'#a9d68f',frost:'#ffffff',lagoon:'#9fe3ff'};
