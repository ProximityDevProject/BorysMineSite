const shots=Array.from(document.querySelectorAll('.shot'));
const zoom=$('#zoom');
let current=0,visible=shots;
function show(i){
  current=(i+visible.length)%visible.length;
  const shot=visible[current],title=shot.querySelector('img').alt;
  $('#caption').textContent=title;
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
