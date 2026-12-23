(() => {
  const find = s => document.querySelector(s);
  const root=document.documentElement, toggle=find('#mode');
  const moon=toggle.innerHTML;
  function applyTheme(night){
    root.dataset.mode=night?'night':'day';
    toggle.innerHTML=night?'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"/></svg>':moon;
    toggle.title=night?'切换到白天':'切换到夜晚';toggle.setAttribute('aria-label',toggle.title);
  }
  applyTheme(root.dataset.mode==='night');
  toggle.onclick=()=>{applyTheme(root.dataset.mode!=='night');try{localStorage.setItem('xfan-mode',root.dataset.mode)}catch{}};
  const motto=find('#motto i');
  if(motto){const lines=['Just for fun.','想法很多，标签页也是。','今天先不改了。真的。','此处原本打算放一句名言。','如果卡住了，先去吃饭。','写给路过的人，也写给以后的我。'];let n=0;
    find('#motto').onclick=()=>{n=(n+1+Math.floor(Math.random()*(lines.length-1)))%lines.length;motto.textContent=lines[n]};}
  const search=find('#lookup'),input=find('#query'),items=[...search.querySelectorAll('a')];
  function filter(){const words=input.value.toLowerCase().trim().split(/\s+/);let hits=0;
    for(const item of items){const content=(item.textContent+' '+item.dataset.words).toLowerCase();item.hidden=!words.every(w=>content.includes(w));if(!item.hidden)hits++}
    find('#matches').textContent=hits?`找到 ${hits} 项`:'没找到，试试「人格」或「天气」。';
  }
  function open(){if(document.querySelector('dialog[open]'))return;input.value='';filter();search.showModal();input.focus()}
  find('#search-open').onclick=open;find('#search-close').onclick=()=>search.close();input.oninput=filter;
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}});
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)items.find(a=>!a.hidden)?.click()};
  items.forEach(a=>a.addEventListener('click',()=>search.close()));
  const bar=find('#read-progress');
  if(bar){const track=()=>bar.value=Math.min(1,scrollY/Math.max(1,root.scrollHeight-innerHeight));track();addEventListener('scroll',track,{passive:true});addEventListener('resize',track);addEventListener('load',track)}
})();