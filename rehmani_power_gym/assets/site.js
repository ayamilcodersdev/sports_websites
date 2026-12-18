const menu=document.querySelector('[data-menu]');
const nav=document.querySelector('#navigation');
const closeButton=nav?.querySelector('.nav-close');
const mobile=window.matchMedia('(max-width: 680px)');
if(menu&&nav&&closeButton){
  document.documentElement.dataset.enhanced='true';
  menu.hidden=false;
  let lastFocus=null;
  const close=(restore=true)=>{
    const wasOpen=nav.hasAttribute('data-open');
    nav.removeAttribute('data-open');
    nav.removeAttribute('role');
    nav.removeAttribute('aria-modal');
    menu.setAttribute('aria-expanded','false');
    menu.setAttribute('aria-label','Open navigation');
    document.body.classList.remove('menu-open');
    if(mobile.matches)nav.inert=true;else nav.inert=false;
    if(wasOpen&&restore)(lastFocus||menu).focus();
  };
  const open=()=>{
    if(!mobile.matches)return;
    lastFocus=document.activeElement;
    nav.inert=false;
    nav.setAttribute('data-open','');
    nav.setAttribute('role','dialog');
    nav.setAttribute('aria-modal','true');
    menu.setAttribute('aria-expanded','true');
    menu.setAttribute('aria-label','Close navigation');
    document.body.classList.add('menu-open');
    closeButton.focus();
  };
  const sync=()=>{if(!mobile.matches)close(false);else if(!nav.hasAttribute('data-open'))nav.inert=true};
  menu.addEventListener('click',()=>nav.hasAttribute('data-open')?close():open());
  closeButton.addEventListener('click',()=>close());
  nav.addEventListener('click',e=>{
    if(e.target===nav)close();
    if(e.target.closest('a'))close(false);
  });
  document.addEventListener('keydown',e=>{
    if(!nav.hasAttribute('data-open'))return;
    if(e.key==='Escape'){e.preventDefault();close();return}
    if(e.key!=='Tab')return;
    const focusables=[...nav.querySelectorAll('button,a[href]')].filter(el=>!el.hidden);
    if(!focusables.length)return;
    const first=focusables[0],last=focusables.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  });
  mobile.addEventListener('change',sync);
  sync();
}
// Progressive enhancement: content remains visible even if JS, animation, or observation fails.
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      entry.target.animate([{opacity:.83,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)'});
      observer.unobserve(entry.target);
    }
  },{threshold:.08,rootMargin:'0px 0px -24px 0px'});
  document.querySelectorAll('.content-band .chapter-main,.content-band .stage-board').forEach(el=>observer.observe(el));
}
