(() => {
// Original IPIP keys: https://ipip.ori.org/newNEOKey.htm. Alternate + and - where possible.
const facets=[
 {id:'stress',code:'N6',title:'压力下的反应',hint:'忙起来时，你通常怎么应对？',meaning:'在压力下更容易感到难以招架。这不是近期压力大小，也不代表你的心理健康水平。',prompt:'回想最近一次事情扎堆的下午，什么让你稍微稳住了？',
 plus:['我很容易慌张。','发生的事情会让我感到不堪重负。','我觉得自己应付不了眼前的事。','我拿不定主意。','我会被情绪淹没。'],minus:['我在压力下仍能保持冷静。','我能处理复杂的问题。','我知道该怎样应对。','我能很快从挫折中恢复过来。','即使情况紧张，我也很镇定。']},
 {id:'discipline',code:'C5',title:'任务启动与自律',hint:'从打算做，到真的开始。',meaning:'更倾向于及时开始任务、落实计划。它不是拖延症诊断，也不衡量你的努力程度。',prompt:'最近哪件事特别容易开始？那一次，你给自己安排的第一步有多小？',
 plus:['我会立刻把杂事做完。','我总是准备充分。','我会马上开始一项任务。','我会立刻投入工作。','我会落实自己的计划。'],minus:['我觉得很难静下心来开始工作。','我会浪费时间。','我需要有人推一把才会开始。','我很难着手开始任务。','我会把决定往后拖。']},
 {id:'efficacy',code:'C1',title:'自我效能',hint:'面对任务时，你对自己有多少把握？',meaning:'更相信自己能找到办法并完成任务。它描述自我感受，不是能力考试。',prompt:'想一件最近靠自己解决的小事。下次碰到相似情况，你会再用哪一步？',
 plus:['我能顺利完成任务。','我在自己做的事情上表现出色。','我处理任务很顺手。','我对自己的判断有把握。','我能想出好的解决办法。','我知道怎样把事情办成。'],minus:['我会误判形势。','我弄不明白事情是怎么回事。','我能贡献的东西很少。','我看不出事情会有什么后果。']}
];
const labels=['很不符合','比较不符合','介于两者之间','比较符合','很符合'];
const refs='<small>IPIP · <a target="_blank" rel="noopener" href="https://ipip.ori.org/newNEOKey.htm">英文原题与正反向标记</a> · <a target="_blank" rel="noopener" href="https://ipip.ori.org/newScoringInstructions.htm">计分说明</a></small>';
function begin(q){
 const items=q.plus.flatMap((text,i)=>[{text},...(q.minus[i]?[{text:q.minus[i],reverse:true}]:[])]);
 const answers=[];let i=0;
 function page(body){panel.innerHTML=`<small>心理自评 · IPIP ${q.code}</small>${body}`;const h=panel.querySelector('h3');h.tabIndex=-1;h.focus();modal.scrollTop=0}
 modal.showModal();page(`<h3>${q.title}</h3><p>${q.hint} 请按平时的自己作答，不用考虑应该怎样。</p><p>这组题来自 IPIP 的人格分面题库，中文为本站试译，未经独立信效度验证。仅供自我观察，不用于诊断。</p>${refs}<p><small>10 题 · 仅在本页计分，关闭即清空。</small></p><button class="pink" id="beginMind">开始 →</button>`);
 $('#beginMind').onclick=ask;
 function ask(){page(`<p>${q.title} · ${i+1} / 10</p><progress max="10" value="${i+1}"></progress><h3>${items[i].text}</h3>${labels.map((text,j)=>`<button class="option ${answers[i]===j+1?'selected':''}">${text}</button>`).join('')}<div class="row"><button id="prev" ${i?'':'disabled'}>← 上一题</button><small>选平时更像你的描述</small></div>`);
 panel.querySelectorAll('.option').forEach((b,j)=>b.onclick=()=>{answers[i]=j+1;if(answers.length===10)report();else{i++;ask()}});$('#prev').onclick=()=>{i--;ask()}}
 function report(){const points=items.map((x,j)=>x.reverse?6-answers[j]:answers[j]);const sum=points.reduce((a,b)=>a+b,0);
 page(`<h3>${q.title} · <output>${sum}</output> 分</h3><p>范围 10–50 分。分数越高，表示在这次自评中${q.meaning}</p><p>没有使用人群常模，不划分高低等级。中文为本站试译，不用于诊断。</p><h4>留给自己的一个问题</h4><p>${q.prompt}</p><details><summary>逐题查看和修改</summary><small>正向题直接计分，反向题用 6 减去所选分值，最后相加。</small>${items.map((x,j)=>`<button class="answer">${x.text}<br><small>${labels[answers[j]-1]} · ${x.reverse?'反向':'正向'} · ${points[j]} 分　修改 ↗</small></button>`).join('')}</details>${refs}<div class="row"><button class="pink" id="finishMind">完成</button></div>`);
 panel.querySelectorAll('.answer').forEach((b,j)=>b.onclick=()=>{i=j;ask()});$('#finishMind').onclick=()=>modal.close()}
}
for(const q of facets){const b=document.createElement('button');b.id=q.id;b.className='scale';b.innerHTML=`<span>${q.code} · 10 题</span><strong>${q.title}</strong><small>${q.hint}</small><b>→</b>`;b.onclick=()=>begin(q);$('#facets').append(b)}
})();