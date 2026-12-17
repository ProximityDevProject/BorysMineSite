const search=$('#search');
const norm=s=>s.toLowerCase().replaceAll('ё','е').trim();
function filter(){
 const q=norm(search.value);
 let n=0;
 document.querySelectorAll('#entries section').forEach(section=>{
   const full=norm(section.querySelector('h2').textContent).includes(q);
   let count=0;
   section.querySelectorAll('p').forEach(p=>{
     p.hidden=!(full||norm(p.textContent).includes(q));if(!p.hidden)count++
   });
   section.hidden=count===0;
   n+=count;
 });
 $('#matches').textContent=q?'Найдено: '+n:'';
 $('#empty').hidden=n!==0
}
function clearSearch(){search.value='';filter()}
search.oninput=filter;
$('#clearSearch').onclick=()=>{clearSearch();search.focus()};
document.querySelectorAll('aside a').forEach(a=>a.onclick=clearSearch);
window.addEventListener('hashchange',()=>{clearSearch();document.getElementById(location.hash.slice(1))?.scrollIntoView()});
filter();
