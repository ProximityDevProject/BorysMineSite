const $ = selector => document.querySelector(selector);
const menu = $('#burger');
function setOpen(open) {
  menu.setAttribute('aria-expanded', open);
  $('#links').classList.toggle('open',open);
}
document.documentElement.classList.add('js');
menu.onclick=()=>setOpen(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){setOpen(false);menu.focus()}
});
document.addEventListener('click',e=>{if(!e.target.closest('nav'))setOpen(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('nav'))setOpen(false)});
