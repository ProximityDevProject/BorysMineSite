const models=[
 ['9 × 9','Еловая крыша','Тёплый дуб, еловая крыша, светлые окна и красная дорожка.'],
 ['9 × 9','Тёмный дуб','Глубокое крыльцо с двумя дополнительными столбами и тёмными ступенями.'],
 ['9 × 9','Вишнёвый дом','Розовая кровля и увеличенные окна по обе стороны от входа.'],
 ['7 × 7','Загон с коровами','Подготовь 16 пшеницы. Если ограда цела и в центре есть место, Боря поселит в загоне пару коров.'],
 ['7 × 6','Кузница','За каменными стенами под навесом помещаются плавильная печь, наковальня, бочка и стол кузнеца.'],
 ['7 × 13','Шахта','Широкая лестница уходит на восемь блоков вглубь. Боря заменяет камень и землю без добычи. Перед стройкой проверь подземные помещения.'],
 ['11 × 11','Большой дом','Два этажа, спальня, библиотека и место зачарования. Лестница на второй этаж у боковой стены.'],
 ['7 × 9','Теплица','Стеклянная крыша, компостеры, котлы и грядки. Наполни котлы и засей землю любимыми культурами.'],
 ['9 × 7','Летняя кухня','Две коптильни, кирпичные трубы, столики, бочки и фонари для поздних ужинов.']
];
const buttons=[...document.querySelectorAll('.blueprints button')];
let boxes=[],storeKey;
function refresh(){
 const done=boxes.filter(b=>b.checked).length;
 $('#total').textContent=done+' / '+boxes.length+' позиций';
 $('#supplyProgress').max=boxes.length;$('#supplyProgress').value=done;
 $('#clear').disabled=!done;
 try{localStorage.setItem(storeKey,JSON.stringify(boxes.map(b=>b.checked)))}catch{}
}
function choose(index){
 projectIndex=index;plan=blueprints[index][0];level.max=plan.length;level.value=plan.length;
 stop();pitch=.46;yaw=-.54;toggleCut(false);
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));
 $('#modelStep').textContent=index<3?'Стартовый дом':'Этап '+(index-2)+' из 6';
 const [size,title,help]=models[index];
 $('#modelTitle').textContent=title;$('#modelSize').textContent=size;$('#modelHelp').textContent=help;
 $('#extra0').parentElement.parentElement.hidden=index>=3;
 $('#extra0').parentElement.parentElement.nextElementSibling.hidden=index>=3;
 $('#cut').disabled=index===3;
 storeKey='boryacraft22.plan.'+index;
 let saved=[];try{saved=JSON.parse(localStorage.getItem(storeKey))||[]}catch{}
 $('.items').replaceChildren();boxes=[];
 for(const [name,count] of Object.entries(blueprints[index][1])){
  const label=document.createElement('label'),check=document.createElement('input'),text=document.createElement('span'),amount=document.createElement('b');
  check.type='checkbox';check.checked=!!saved[boxes.length];check.onchange=refresh;
  text.textContent=name;amount.textContent='×'+count;
  label.append(check,text,amount);$('.items').append(label);boxes.push(check);
 }
 refresh();upgrades();
}
function upgrades(){
 const selected=[0,1,2].filter(i=>$('#extra'+i).checked);
 const list=selected.map(i=>['бочка','компостер и дубовые листья','стол кузнеца'][i]);
 const lights=selected.filter(i=>i!==1).length;
 if(lights)list.push('фонарь ×'+lights);
 $('#extraList').textContent=projectIndex<3&&selected.length?'Дополнительно нужны булыжник ×'+2*selected.length+', '+list.join(', ')+'.':'';
}
buttons.forEach((b,i)=>b.onclick=()=>choose(i));
document.querySelectorAll('.options input').forEach(el=>el.addEventListener('change',upgrades));
$('#clear').onclick=()=>{boxes.forEach(b=>b.checked=false);refresh()};
choose(0);
