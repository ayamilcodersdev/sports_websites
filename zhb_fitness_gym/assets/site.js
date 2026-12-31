'use strict';
const dialog=document.querySelector('#menu-dialog'), open=document.querySelector('#menu-open'), close=document.querySelector('#menu-close');
open?.addEventListener('click',()=>{dialog.showModal();document.documentElement.classList.add('overlay');open.setAttribute('aria-expanded','true');close.focus()});
close?.addEventListener('click',()=>dialog.close());
dialog?.addEventListener('close',()=>{document.documentElement.classList.remove('overlay');open.setAttribute('aria-expanded','false');open.focus()});
const box=document.querySelector('#checklist');
if(box){const key='ayamil-zhb-visit-v1', checks=[...box.querySelectorAll('input[type=checkbox]')], note=box.querySelector('textarea'), out=box.querySelector('output');let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')}catch{};checks.forEach((c,i)=>c.checked=!!saved.checked?.[i]);note.value=typeof saved.note==='string'?saved.note:'';function update(){out.value=checks.filter(c=>c.checked).length+' / '+checks.length+' ready';try{localStorage.setItem(key,JSON.stringify({checked:checks.map(c=>c.checked),note:note.value}))}catch{out.value+=' · storage unavailable'}}box.addEventListener('input',update);box.querySelector('button').addEventListener('click',()=>{checks.forEach(c=>c.checked=false);note.value='';update()});update()}
