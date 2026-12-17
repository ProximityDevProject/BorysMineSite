(()=>{
const chapters=[
  [
    "Алый лепесток",
    "В переплёте застрял рыжий волосок и отпечаток лапы. Боря узнал запах мака. Такие цветы росли у старой переправы.",
    "Покажи Боре мак. Возьми его в основную руку и нажми «Исследовать»."
  ],
  [
    "Чернила реки",
    "На лепестке проступило имя — Искра. Рыжая кошка носила письма через реку. На обороте осталась половина карты.",
    "У открытой воды покажи лист бумаги. Подойди к воде на два блока."
  ],
  [
    "Высокий берег",
    "У воды на бумаге проявились три точки. Смотрители зажигали фонари, чтобы путники видели отмель с высокого берега.",
    "С компасом поднимись под открытое небо на Y 95 или выше."
  ],
  [
    "Звук в камне",
    "Стрелка дрогнула над пропастью. Боря вспомнил звон под скалой. Искра прятала записки в полых кристаллах.",
    "Спустись на Y 32 или ниже с осколком аметиста в руке."
  ],
  [
    "Свет в окне",
    "В аметисте отозвался голос реки. В ночь паводка Искра сняла последний фонарь и ушла с ним через лес.",
    "С заката до рассвета принеси фонарь к кровати в доме Бори. Построй дом во вкладке «Дом»."
  ],
  [
    "Две дороги",
    "Искра вела за собой тех, кто отстал. На карте остались два знака. Огонёк у двери или след на тропе? Реши, что беречь.",
    "Выбор навсегда. Хранитель получает хлеб у дома, Следопыт — опыт за экспедиции."
  ],
  [
    "Хранитель",
    "Вы зажгли свет для тех, кто ищет дорогу домой. По утрам у порога видны маленькие следы. Рыжий волосок остался в книге.",
    "С золотым шарфом заходи домой за хлебом раз в игровой день."
  ],
  [
    "Следопыт",
    "Вы вышили на шарфе знак переправы. На другом берегу кто-то ответил тремя вспышками. Теперь и вы носите свет в дорогу.",
    "С золотым шарфом завершай экспедиции. Дополнительные 12 опыта раз в игровой день."
  ]
];
const photos=['hill','scarf','home1','bow','home4','home3','story','home2'];
let story=0,slot=0,writing=false;
const field=$('#note'), drafts=new Map();
function page(){
 const i=writing?slot:story, n=writing?8:6;
 const jump=$("#jump");jump.replaceChildren(...Array.from({length:n},(_,k)=>new Option(writing?"Лист "+(k+1):(k+1)+" · "+chapters[k][0],k)));jump.value=i;
 $("#read").setAttribute("aria-pressed",String(!writing));$("#write").setAttribute("aria-pressed",String(writing));
 $('#where').textContent=(i+1)+' / '+n;
 $('#prev').disabled=i===0;$('#forward').disabled=i===n-1;
 $('#read').classList.toggle('gold',!writing);$('#write').classList.toggle('gold',writing);
 $('#rubric').textContent=writing?'Путевой альбом':'Глава '+(i+1);
 $('#chapter').textContent=writing?'Привал '+(i+1):chapters[i][0];
 $('#prose').textContent=writing?'':chapters[i][1];
 $('#print').src='assets/images/'+photos[i]+'.webp';
 $('#heading').textContent=writing?'Моя запись':i===5?'Две судьбы':'Следующая улика';
 $('#clue').hidden=writing;$('#memo').hidden=!writing;
 $('#secret').hidden=i!==5;$('#secret').open=false;
 $('#verso').textContent=i*2+1;$('#recto').textContent=i*2+2;
 if(!writing){$('#goal').textContent=chapters[i][2];return}
 try{field.value=drafts.get(i)??localStorage.getItem('borya.note.'+i)??'';$('#saved').textContent=drafts.has(i)?'Только до перезагрузки':field.value.length+' / 320'}
 catch{field.value=drafts.get(i)??'';$('#saved').textContent='Хранилище недоступно'}
}
field.oninput=()=>{
 try{localStorage.setItem('borya.note.'+slot,field.value);drafts.delete(slot);$('#saved').textContent='Сохранено · '+field.value.length+' / 320'}
 catch{drafts.set(slot,field.value);$('#saved').textContent='Только до перезагрузки'}
};
$('#endA').textContent=chapters[6].join(' · ');
$('#endB').textContent=chapters[7].join(' · ');
$('#read').onclick=()=>{writing=false;page()};
$('#write').onclick=()=>{writing=true;page()};
function turn(d){if(writing)slot+=d;else story+=d;page()}
$('#prev').onclick=()=>turn(-1);$('#forward').onclick=()=>turn(1);
document.addEventListener('keydown',e=>{
 if(e.target===field||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='ArrowRight')$('#forward').click();
 if(e.key==='ArrowLeft')$('#prev').click();
});
$("#jump").onchange=e=>{if(writing)slot=+e.target.value;else story=+e.target.value;page()};
$("#exportNotes").onclick=()=>{
 const entries=[];
 for(let k=0;k<8;k++){
  let value=drafts.get(k);
  try{value??=localStorage.getItem("borya.note."+k)}catch{}
  if(value)entries.push("Лист "+(k+1)+"\n"+value);
 }
 if(!entries.length){writing=true;page();$("#saved").textContent="Записей пока нет";field.focus();return}
 const link=document.createElement("a");link.download="Дневник Бори.txt";
 link.href=URL.createObjectURL(new Blob(["\ufeff"+entries.join("\n\n")],{type:"text/plain;charset=utf-8"}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
};
page();
})();
