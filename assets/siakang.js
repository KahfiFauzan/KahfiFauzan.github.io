(()=>{'use strict';
const root=document.documentElement;
let lang='en',index=0,lastFocus=null;
try{lang=localStorage.getItem('kfh-language')==='id'?'id':'en'}catch{}
const $=id=>document.getElementById(id);
const images=Array.from(document.querySelectorAll('[data-diagram]'));
const dialog=$('imageDialog');
if(new URLSearchParams(location.search).get('embedded')==='1')root.classList.add('embedded-thesis');
function setLanguage(value){lang=value==='id'?'id':'en';root.lang=lang;document.querySelectorAll('[data-language]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.language===lang)));try{localStorage.setItem('kfh-language',lang)}catch{}document.title=lang==='id'?'SIAKANG — Skripsi Enterprise Architecture':'SIAKANG — Enterprise Architecture Thesis';if(dialog.open)showImage(index);}
function applyTheme(){let value='system';try{value=localStorage.getItem('kfh-theme')||'system'}catch{}root.dataset.theme=['light','dark'].includes(value)?value:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');}
function showImage(i){if(!images.length)return;index=(i+images.length)%images.length;const a=images[index],title=lang==='id'?a.dataset.titleId:a.dataset.titleEn;$('imageTitle').textContent=title;$('lightboxImage').src=a.href;$('lightboxImage').alt=title;$('originalImage').href=a.href;$('imagePosition').textContent=(index+1)+' / '+images.length;if(!dialog.open){lastFocus=document.activeElement;dialog.showModal();}}
images.forEach((a,i)=>a.addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;if(typeof dialog.showModal!=='function')return;event.preventDefault();showImage(i);}));
document.querySelectorAll('[data-language]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.language)));
$('closeImage').addEventListener('click',()=>dialog.close());
$('prevImage').addEventListener('click',()=>showImage(index-1));$('nextImage').addEventListener('click',()=>showImage(index+1));
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});dialog.addEventListener('close',()=>lastFocus?.focus());
document.addEventListener('keydown',event=>{if(!dialog.open)return;if(event.key==='ArrowLeft'){event.preventDefault();showImage(index-1)}else if(event.key==='ArrowRight'){event.preventDefault();showImage(index+1)}});
setLanguage(lang);applyTheme();matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyTheme);
if(location.hash==='#demo'){history.replaceState(null,'','#diagrams');$('diagrams').scrollIntoView();}
})();