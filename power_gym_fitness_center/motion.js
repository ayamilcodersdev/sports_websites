
document.documentElement.classList.add('js');
const menu=document.querySelector('#menu'),toggle=document.querySelector('.toggle'),close=document.querySelector('.close');
function closeMenu(){if(menu.open)menu.close();}
toggle.addEventListener('click',()=>{menu.showModal();toggle.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';close.focus()});
close.addEventListener('click',closeMenu);
menu.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');document.body.style.overflow='';toggle.focus()});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
const media=matchMedia('(min-width:1024px)');media.addEventListener('change',e=>{if(e.matches)closeMenu()});
let pending=false;function progress(){const h=document.documentElement.scrollHeight-innerHeight;document.querySelector('.progress').style.width=(h>0?Math.min(100,scrollY/h*100):0)+'%';pending=false}
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(progress)}},{passive:true});progress();
if('IntersectionObserver' in window){const ob=new IntersectionObserver(items=>items.forEach(it=>{if(it.isIntersecting){it.target.classList.add('in-view');ob.unobserve(it.target)}}),{threshold:.16});document.querySelectorAll('.chapter').forEach(s=>ob.observe(s))}
document.querySelectorAll('.checklist').forEach(box=>{const inputs=[...box.querySelectorAll('input')],status=box.querySelector('.check-status');function update(){status.textContent=inputs.filter(x=>x.checked).length+' / '+inputs.length+' noted'}inputs.forEach(i=>i.addEventListener('change',update));box.querySelector('[data-reset]').addEventListener('click',()=>{inputs.forEach(i=>i.checked=false);update()});update()});
