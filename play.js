(()=>{
const el=id=>document.getElementById(id),tabs=[...document.querySelectorAll('[data-tool]')];
function show(id){for(const b of tabs){let on=id===b.dataset.tool;b.setAttribute('aria-pressed',String(on));el(b.dataset.tool).hidden=!on}}
function route(){let id=location.hash.split('#').pop();show(tabs.some(b=>b.dataset.tool===id)?id:'wheel')}
route();window.addEventListener('hashchange',route);
for(const b of tabs)b.onclick=()=>{const id=b.dataset.tool;show(id);history.replaceState(null,'',location.protocol==='file:'?'#/play/#'+id:'#'+id)};
const list=el('choicesList'),disc=el('disc'),pick=el('pick'),spin=el('spin'),food=el('food'),menu=list.value;
let entries=[],angle=0;
function draw(){entries=[...new Set(list.value.split('\n').map(s=>s.trim()).filter(Boolean))];disc.replaceChildren();disc.style.transition='none';disc.style.transform='none';angle=0;
 const n=entries.length;spin.disabled=n<2||n>12;pick.textContent=spin.disabled?'请填 2–12 个不同选项':'交给转盘吧。';disc.style.background='#ffe6de';if(spin.disabled)return;
 const colors=['#ffcedb','#ffdeb6','#e8d4f2','#bde1db','#f6e3ab'];const step=360/n;
 disc.style.background='conic-gradient(from '+(-step/2)+'deg,'+entries.map((_,i)=>`${colors[i===n-1&&i%5===0?2:i%5]} ${i*step}deg ${(i+1)*step}deg`).join(',')+')';
 entries.forEach((s,i)=>{const label=document.createElement('span');label.textContent=Array.from(s).slice(0,4).join('');label.style.transform=`rotate(${step*i}deg) translateY(-90px)`;disc.append(label)})}
list.oninput=draw;food.onclick=()=>{list.value=menu;draw()};draw();
spin.onclick=()=>{const index=Math.floor(Math.random()*entries.length),duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:2100;angle=Math.ceil(angle/360)*360+1440-360*index/entries.length;spin.disabled=list.disabled=food.disabled=true;pick.textContent='…';disc.style.transition=`transform ${duration}ms cubic-bezier(.15,.7,.14,1)`;disc.style.transform=`rotate(${angle}deg)`;setTimeout(()=>{pick.textContent=entries[index];spin.disabled=list.disabled=food.disabled=false},duration)};
let minutes=25,left=minutes*60000,until=0,interval;const run=el('run'),state=el('clockState');
function paint(){const seconds=Math.ceil(left/1000);el('digits').textContent=[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':')}
function stop(){clearInterval(interval);until=0}
function tick(){left=Math.max(0,until-Date.now());paint();if(!left){stop();state.textContent=minutes===5?'休息结束，欢迎回来。':'时间到，起来活动一下吧。';run.textContent='再来一次'}}
function reset(){stop();left=minutes*60000;paint();state.textContent=minutes===5?'离开屏幕一小会儿。':'今天先做一件小事。';run.textContent='开始'}
run.onclick=()=>{if(until){tick();if(left){stop();state.textContent='已暂停';run.textContent='继续'}return}if(!left)reset();until=Date.now()+left;interval=setInterval(tick,200);state.textContent=minutes===5?'休息中':'专注中';run.textContent='暂停'};
el('reset').onclick=reset;document.querySelectorAll('[data-min]').forEach(b=>b.onclick=()=>{if(until||left>0&&left!==minutes*60000){if(!confirm('切换时长会重置本轮计时，继续吗？'))return}minutes=Number(b.dataset.min);reset()});
const base=el('baseColor'),status=el('copyState');function swatches(){status.textContent='';el('tones').replaceChildren();const rgb=base.value.slice(1).match(/../g).map(x=>parseInt(x,16));for(const t of [.78,.4,0,-.24,-.51]){const hex='#'+rgb.map(v=>Math.round(v*(1-Math.abs(t))+(t>0?255*t:0)).toString(16).padStart(2,'0')).join('').toUpperCase();const b=document.createElement('button');b.textContent=hex;b.style.setProperty('--color',hex);b.onclick=async()=>{try{await navigator.clipboard.writeText(hex);status.textContent='已复制 '+hex}catch{status.textContent='请手动复制 '+hex}};el('tones').append(b)}}
base.oninput=swatches;el('shuffle').onclick=()=>{base.value='#'+Math.floor(Math.random()*16777216).toString(16).padStart(6,'0');swatches()};swatches();
})();