const boxes=Array.from(document.querySelectorAll('.items input'));
const storeKey='borya-materials-v2';
function refresh(){
  const done=boxes.filter(b=>b.checked).length;
  const progress=$("#supplyProgress");progress.max=boxes.length;progress.value=done;
  $('#total').textContent=done+' / '+boxes.length+' позиций';
  $('#clear').disabled=done===0;
  try {localStorage.setItem(storeKey,JSON.stringify(boxes.map(b=>b.checked)))}catch{}
}
try{
  const saved=JSON.parse(localStorage.getItem(storeKey)||'[]');
  boxes.forEach((b,i)=>b.checked=saved[i]===true)
}catch{}
boxes.forEach(b=>b.onchange=refresh);
$('#clear').onclick=()=>{boxes.forEach(b=>b.checked=false);refresh()};
refresh();
function upgrades(){
 const selected=[0,1,2].filter(i=>$('#extra'+i).checked);
 const parts=['бочка','компостер и дубовые листья','стол кузнеца'];
 const lamps=selected.filter(i=>i!==1).length;
 const list=selected.map(i=>parts[i]);
 if(lamps)list.push('фонарь ×'+lamps);
 $('#extraList').textContent=selected.length?'Дополнительно для пристроек нужны булыжник ×'+(2*selected.length)+', '+list.join(', ')+'.':'';
}
document.querySelectorAll('.options input').forEach(el=>el.addEventListener('change',upgrades));
upgrades();
