(() => {
 const buttons = document.querySelectorAll('[data-group]');
 function select(group){
   for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.group===group));
   for(const id of ['traits','mind','fun'])document.getElementById(id).hidden=group!=='all'&&group!==id;
 }
 for(const b of buttons)b.onclick=()=>select(b.dataset.group);
 function openFromLink(){
   const key=location.hash.slice(1);
   if(!key || modal.open)return;
   const index=['weather','bug','color'].indexOf(key);
   select('all');
   if(index>=0)start(quizzes[index]);
   else if(['types','ipip','stress','discipline','efficacy'].includes(key))document.getElementById(key).click();
 }
 openFromLink();
 if(location.protocol!=='file:'){
   window.addEventListener('hashchange',openFromLink);
   modal.addEventListener('close',()=>{if(location.hash)history.replaceState(null,'',location.pathname+location.search)});
 }
})();