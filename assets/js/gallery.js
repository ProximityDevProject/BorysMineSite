const shots=Array.from(document.querySelectorAll('.shot'));
const zoom=$('#zoom');
let current=0,visible=shots;
function show(i){
  current=(i+visible.length)%visible.length;
  const shot=visible[current],title=shot.querySelector('img').alt;
  $('#caption').textContent=title;
  $("#detail").textContent=shot.querySelector("p").textContent;
  $('#large').src=shot.href;
  $('#large').alt=title;
  $('#number').textContent=(current+1)+' / '+visible.length;
  $('#prev').disabled=$('#forward').disabled=visible.length===1;
}
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
  $('.filters [aria-pressed=true]').setAttribute('aria-pressed','false');
  b.setAttribute('aria-pressed','true');
  shots.forEach(s=>s.hidden=b.textContent!=='Все'&&b.textContent!==s.dataset.cat);
  visible=shots.filter(s=>!s.hidden)
});
shots.forEach(s=>s.onclick=e=>{
  if(e.ctrlKey||e.metaKey||!zoom.showModal)return;
  e.preventDefault();show(visible.indexOf(s));zoom.showModal();
});
$('#closeImage').onclick=()=>zoom.close();
$('#prev').onclick=()=>show(current-1);
$('#forward').onclick=()=>show(current+1);
zoom.onkeydown=e=>{
  if(e.key==='ArrowRight')show(current+1);
  if(e.key==='ArrowLeft')show(current-1)
};
zoom.onclick=e=>{if(e.target===zoom)zoom.close()};
let startTouch;
$('#large').addEventListener('touchstart', e=>{
  startTouch=e.touches.length===1 ? e.touches[0] : null;
},{passive:true});
$('#large').addEventListener('touchend', e=>{
  if(!startTouch||e.touches.length)return;
  const dx=e.changedTouches[0].clientX-startTouch.clientX;
  const dy=e.changedTouches[0].clientY-startTouch.clientY;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)show(current+(dx<0?1:-1));
  startTouch=null;
});
