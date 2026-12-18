const menu=document.querySelector('[data-menu]'); const nav=document.querySelector('#navigation');
if(menu&&nav){menu.hidden=false; const close=()=>{delete nav.dataset.open;menu.setAttribute('aria-expanded','false')};
menu.addEventListener('click',()=>{if(nav.dataset.open){close()}else{nav.dataset.open='true';menu.setAttribute('aria-expanded','true')}});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.dataset.open){close();menu.focus()}});
nav.addEventListener('click',event=>{if(event.target.closest('a'))close()});}
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.animate([{opacity:.75,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:400,easing:'ease-out'});observer.unobserve(entry.target)}}),{threshold:.18});
 document.querySelectorAll('.content-band').forEach(card=>observer.observe(card));}
