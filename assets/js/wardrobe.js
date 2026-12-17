(()=>{
const canvas=$('#dress'),ctx=canvas.getContext('2d'),slots=Array.from(document.querySelectorAll('#lookPanel select'));
let angle=-.32,drag=null;
const index=()=>slots.map(s=>s.selectedIndex);
function render(){
 const [hat,scarf,clothes,pack]=index(),parts=[],co=Math.cos(angle),si=Math.sin(angle);
 const cube=(x,y,z,w,h,d,c)=>parts.push({x,y,z,w,h,d,c,order:x*si+z*co-y*.18});
 const fur='#16151f',tan='#f5cb69',ink='#100f17';
 const jacket=[fur,'#318665','#b63843','#f2a52c','#9e5032','#2a4779'][clothes];
 cube(0,17,0,9,10,5,jacket);
 cube(0,8.5,0,10,9,9,fur);
 for(const a of [-1,1]){
  cube(3.2*a,3.8,0,2.3,2.3,3,fur);cube(a*3.2,3.6,-1.55,1.3,1.2,.3,'#723d57');
  cube(a*2.35,8.6,-4.65,3.6,3.6,.4,'#ffde48');cube(a*2.35,8.6,-4.95,2,2,.4,ink);
  cube(a*6,17,0,3.1,10,4,[2,3,5].includes(clothes)?jacket:fur);
  cube(a*6,21.3,0,3.2,1.7,4.2,ink);cube(a*2.15,27,0,4,10,4,fur);
  cube(a*2.15,31,-.5,4.1,2.5,5,'#100e17');
 }
 if(clothes){
  cube(0,21,0,9.3,1,5.2,clothes===4?ink:tan);
  if(clothes===2)for(let y of [15,18])cube(0,y,0,9.2,1.1,5.2,'#ffe9c9');
  else if(clothes===4)cube(0,18,-2.7,5,3,.6,'#603424');
  else for(let y of [15,17,19])cube(0,y,-2.7,.78,.8,.5,tan);
 }
 if(pack){
  const tone=['','#a25b29','#31627e','#529280'][pack];
  cube(0,16,4.6,pack===3?12:8,pack===1?8:4,4,tone);
  for(const a of [-1,1])cube(a*3,16,1.8,1,pack===3?4.3:7,9.9,'#744222');
  if(pack!==3){cube(0,14.4,6.8,8,2,1,'#e1ad71');cube(0,16.3,7,2,2,1,tan)}
 }
 if(scarf===2){for(const a of [-1,1])cube(a*2,14,-3.9,3,3,1.7,'#3abbc6');cube(0,14,-4.4,2,2,1.5,tan)}
 else if(scarf){
  const c=['','#ce3730','','#395698','#32c3a9','#a968dc','#f18724'][scarf];
  cube(0,13,0,10,2.4,8,c);cube(-2,16,-3.8,2.2,6,1,c);cube(-2,18,-4,2.3,1,1.1,tan);
  if(scarf===3){cube(1.7,14,-4.4,3,1,.6,tan);cube(1.7,14,-4.4,1,3,.6,tan)}
 }
 if(hat){
  const c=['','#efbf62','#be3340','#477fbc','#332c3d','#ed8c26','#ffcc35'][hat];
  if(hat===6){
   cube(0,4.1,0,10.5,2,9.6,c);
   for(const a of [-4,0,4])for(const z of [-4,4])cube(a,2.4,z,1.75,2,1.7,c);
   cube(0,3.5,-5,2,2,1,'#32beac');
  }else{
   const w=hat===1?16:hat===4?13:10,h=hat===4?6:hat===2?2:3;
   cube(0,4,0,w,1,w,c);cube(hat===2?1:0,4-h/2,0,9.5,h,9.5,c);
   cube(0,3.2,0,9.8,1,9.8,hat===3?'#fff5df':hat===4?'#b52830':'#693b26');
   if(hat===2)for(let j=0;j<3;j++)cube(3+j,2-j,-3,1.5,2,1,tan);
   if(hat===3)cube(0,0,0,2.8,2.8,2.8,'#fff5df');
   if(hat===5){cube(0,2.5,-5,3,3,1,ink);cube(0,2.5,-5.7,2,2,.5,'#ffeb86')}
  }
 }
 const point=(x,y,z)=>[350+15*(x*co-z*si),82+15*(y-.18*(x*si+z*co))];
 ctx.clearRect(0,0,700,630);ctx.fillStyle='#0613224a';ctx.beginPath();ctx.ellipse(350,571,160,29,0,0,Math.PI*2);ctx.fill();
 parts.sort((a,b)=>b.order-a.order);
 for(let {x,y,z,w,h,d,c} of parts){
  const sx=si>0?-1:1,sz=co>0?-1:1;
  function face(p,u,v,shade){
   ctx.beginPath();
   for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]])ctx.lineTo(...point(...p.map((t,i)=>t+a*u[i]+b*v[i])));
   ctx.closePath();ctx.fillStyle=c;ctx.fill();ctx.fillStyle=shade;ctx.fill();
  }
  face([x+sx*w/2,y-h/2,z-d/2],[0,h,0],[0,0,d],'#07021a54');
  face([x-w/2,y-h/2,z+sz*d/2],[w,0,0],[0,h,0],'#00000000');
  face([x-w/2,y-h/2,z-d/2],[w,0,0],[0,0,d],'#fff4cd20');
 }
}
function select(arr){slots.forEach((s,i)=>s.selectedIndex=arr[i]);render()}
slots.forEach(s=>s.onchange=render);
$('#stripLook').onclick=()=>select([0,0,0,0]);
$('#randomLook').onclick=()=>select(slots.map(s=>1+Math.floor(Math.random()*(s.length-1))));
$('#front').onclick=()=>{angle=0;render()};
canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{if(drag!==null){angle+=(e.clientX-drag)*.016;drag=e.clientX;render()}};
canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=()=>drag=null;
canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){angle+=e.key==='ArrowRight'?.2:-.2;e.preventDefault();render()}};
select([1,4,1,1]);
})();
