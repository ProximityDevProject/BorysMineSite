const boxes=Array.from(document.querySelectorAll('.items input'));
const storeKey='borya-materials-v2';
function refresh(){
  const done=boxes.filter(b=>b.checked).length;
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
