const picker=$('#verify'), result=$('#result');
picker.onchange=async()=>{
 const file=picker.files[0];
 result.textContent='';
 if(!file)return;
 if(file.size>15*1024*1024){result.textContent='Файл больше обеих сборок. Проверь выбор.';return}
 result.textContent='Проверяю…';
 try{
  const sum=await crypto.subtle.digest('SHA-256',await file.arrayBuffer());
  const hex=Array.from(new Uint8Array(sum),n=>n.toString(16).padStart(2,'0')).join('');
  const card=Array.from(document.querySelectorAll('.downloads article')).find(c=>c.querySelector('code').textContent===hex);
  if(picker.files[0]===file)result.textContent=card?'Совпадает с релизом · '+card.querySelector('h3').textContent:'Не совпадает с этой сборкой. Проверь версию и источник файла.';
 }catch{result.textContent='Не удалось проверить. Сравни SHA-256 вручную.'}
};
