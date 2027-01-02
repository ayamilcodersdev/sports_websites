(() => {
  const dialog=document.querySelector('#chapter-nav'),menu=document.querySelector('#menu'),shut=document.querySelector('#close');
  if(dialog&&menu&&shut){
    menu.addEventListener('click',()=>{if(!dialog.open){dialog.showModal();menu.setAttribute('aria-expanded','true');shut.focus();}});
    shut.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{menu.setAttribute('aria-expanded','false');menu.focus();});
  }
  if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.body.classList.add('motion');
    const obs=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{if(isIntersecting){target.classList.add('inview');obs.unobserve(target);}}),{threshold:.25});
    document.querySelectorAll('.chapter-panel').forEach(el=>obs.observe(el));
  }
  const box=document.querySelector('#decision'),count=document.querySelector('#count'),reset=document.querySelector('#reset');
  if(!box||!count||!reset)return;
  const inputs=[...box.querySelectorAll('input[type=checkbox]')],key='ideal-gym-common-ground-v1';
  let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
  inputs.forEach(input=>{input.checked=saved[input.name]===true;});
  function update(save=true){
    count.textContent=`${inputs.filter(el=>el.checked).length} of ${inputs.length} conditions confirmed.`;
    if(save)try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(inputs.map(el=>[el.name,el.checked]))));}catch{}
  }
  inputs.forEach(el=>el.addEventListener('change',()=>update()));
  reset.addEventListener('click',()=>{inputs.forEach(el=>el.checked=false);try{localStorage.removeItem(key)}catch{}update(false)});
  update(false);
})();
