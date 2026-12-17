let projectIndex=0,plan=blueprints[0][0];
const cv=$('#model'),ctx=cv.getContext('2d'),level=$('#level');
let yaw=-.54,pitch=.46,cut=false,timer=0,drag=null;
const palette={cobblestone:'#89919c',oak_log:'#735135',oak_planks:'#d99e61',glass:'#9edbe5',spruce_stairs:'#8c5734',spruce_slab:'#a97043',white_bed:'#f5efdc',red_carpet:'#b63e42',lantern:'#ffbd43',oak_door:'#b6773a',oak_fence:'#815834',barrel:'#af7544',crafting_table:'#cb8643',furnace:'#586473',cobblestone_wall:'#767c89'};
Object.assign(palette,{dark_oak_stairs:'#50362a',dark_oak_slab:'#533726',cherry_stairs:'#ed9cac',cherry_slab:'#f9aab1',cherry_trapdoor:'#f4aaaa',spruce_planks:'#996334',spruce_log:'#4a3329',spruce_door:'#86582f',stone_bricks:'#858794',stone_brick_slab:'#8f8e98',stone_brick_stairs:'#9fa0a4',blast_furnace:'#526474',anvil:'#36343e',smithing_table:'#543d39',bookshelf:'#c17b38',enchanting_table:'#89304b',red_bed:'#c32b3b',bricks:'#ad6250',cauldron:'#403e49',hay_block:'#e4b648',composter:'#876042',dirt:'#78543b',smoker:'#564940'});
function draw(){
 const middle=[3,3,3,3,2.5,6,5,4,3][projectIndex];
 const radius=Math.ceil(middle+1.5);
 const scale=[53,53,53,65,56,35,34,49,49][projectIndex];
 const height=[2.55,2.55,2.55,1,2.3,0,4.6,2,2.6][projectIndex];
 let n=+level.value,co=Math.cos(yaw),si=Math.sin(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch),parts=[];
 $('#count').textContent=n+' / '+plan.length;
 ctx.clearRect(0,0,1000,750);
 function project(x,y,z){y-=height;let r=x*si+z*co;return [500+scale*(x*co-z*si),393-scale*(y*cp+r*sp),r*cp-y*sp]}
 function box(x,y,z,w,h,d,color,pattern=''){
  let a=project(x,y,z);parts.push({a,x,y,z,w,h,d,color,pattern})
 }
 for(let x=-radius;x<=radius;x++)for(let z=-radius;z<=radius;z++){
  if(Math.abs(x)+Math.abs(z)>2*radius-1)continue;
  if(projectIndex===5&&Math.abs(x)<=1&&z>=-1)continue;
  box(x,-.54,z,1,1,1,Math.abs(x)<=1&&z< -3?'#ae8858':(x*3+z)%2?'#79aa58':'#6a9c51','grass');
  if(Math.abs(x)===5&&z%2===0){box(x,.18,z,.09,.43,.09,'#418442');box(x,.45,z,.34,.23,.3,z%4?'#ffe589':'#fff2ee')}
 }
 for(let i=0;i<n;i++){
  let [x,y,z,b,dir]=plan[i];z-=middle;if(b==="air"||cut&&y>=[4,4,4,3,4,4,8,4,4][projectIndex])continue;
  let col=palette[b]||'#ba8761';
  if(b.endsWith('_stairs')){
   let dx=dir==='east'?1:dir==='west'?-1:0,dz=dir==='south'?1:dir==='north'?-1:0;
   box(x,y+.25,z,1,.5,1,col,'wood');box(x+dx*.25,y+.75,z+dz*.25,dx?.5:1,.5,dz?.5:1,col,'wood')
  }else if(b==='oak_fence'||b==='cobblestone_wall')box(x,y+.5,z,.43,1,.43,col);
  else if(b==='bookshelf'){
   box(x,y+.5,z,1,1,1,col,'wood');
   for(let j=0;j<5;j++)box(x+.18*(j-2),y+.5,z-.51,.15,.68,.05,['#586740','#962927','#cc9250','#457392','#742822'][j]);
  }else if(b==='anvil'){box(x,y+.45,z,.5,.9,.45,col);box(x,y+.85,z,.9,.3,.7,col)}
  else if(b==='ladder'){for(let t of [.2,.7])box(x-.42,y+t,z,.15,.14,1,col)}
  else if(b==='lantern'){box(x,y+.62,z,.42,.49,.42,col,'light');box(x,y+.925,z,.32,.15,.32,'#443531')}
  else if(b.endsWith('_door')){box(x,y+.5,z-.41,1,1,.18,col,'door');if(y===1)box(x+.28,y+.87,z-.53,.11,.11,.09,'#ffcb71')}
  else if(b==='red_carpet')box(x,y+.03,z,1,.06,1,col);
  else if(b.endsWith('_bed')||b.endsWith('_slab'))box(x,y+.25,z,1,.5,1,col);
  else box(x,y+.5,z,1,1,1,col,b==='glass'?'glass':b.endsWith('_planks')||b==='barrel'?'wood':b.endsWith('_log')?'log':b==='cobblestone'||b==='stone_bricks'?'stone':'')
 }
 const cat=(x,y,z,w,h,d,c)=>box(x-(projectIndex<3?3.85:2.7),y,z-middle-1.45,w,h,d,c);
 cat(0,1.34,0,.91,.85,.85,'#161724');cat(0,.69,0,.7,.75,.49,'#212337');
 for(let s of [-1,1]){
  cat(s*.19,.22,0,.32,.44,.33,'#171725');cat(s*.44,.65,0,.21,.65,.26,'#10121b');
  cat(s*.31,1.81,0,.23,.18,.28,'#15141e');cat(s*.23,1.38,-.45,.32,.31,.05,'#ffe159');cat(s*.23,1.38,-.49,.18,.19,.04,'#11101d')
 }
 const outfit=$('#styleCat').selectedIndex;
 if(outfit===1||outfit===4){
  const tone=outfit===1?'#dc3436':'#3855a0';
  cat(0,.9,0,.81,.16,.68,tone);cat(-.18,.69,-.32,.16,.38,.09,tone);
  if(outfit===4){cat(.15,.83,-.4,.11,.29,.06,'#ffe068');cat(.15,.83,-.4,.29,.11,.06,'#ffe068')}
 }else if(outfit===2){
  for(const s of [-1,1])cat(s*.16,.85,-.35,.2,.2,.1,'#29afe3');
  cat(0,.85,-.36,.13,.14,.12,'#ffc554');
 }else if(outfit===3){
  cat(0,.62,.39,.66,.61,.32,'#995732');
  for(const s of [-1,1])cat(s*.22,.68,0,.08,.54,.56,'#cd9458');
 }
 if(projectIndex===3&&n===plan.length){
  for(const x of [-1.4,1.4]){
   box(x,1,0,1,.85,1.5,'#613c2c');box(x,1.35,-.84,.85,.85,.8,'#513023');
   box(x,1.17,-1.3,.65,.3,.14,'#dc9e93');
   for(let a of [-1,1]){
    box(x+a*.28,1.48,-1.26,.15,.11,.08,'#fff7dd');
    box(x+a*.53,1.55,-.77,.25,.13,.21,'#be9e7a');
    box(x+a*.52,1,0,.06,.47,.72,'#f8f3df');
    for(let b of [-1,1])box(x+a*.32,.4,b*.46,.26,.7,.27,'#392c2a');
   }
  }
 }
 if(projectIndex<3&&n===plan.length) [[5,-2],[5,1],[-5,-1]].forEach(([x,z],i)=>{
  if(!$('#extra'+i).checked)return;
  for(let k=0;k<2;k++)box(x,.5,z+k,1,1,1,palette.cobblestone,'stone');
  box(x,1.5,z,1,1,1,[palette.barrel,'#86512b','#474153'][i],i===2?'stone':'wood');
  if(i===1)box(x,1.5,z+1,1,1,1,'#468642','grass');
  else box(x,1.29,z+1,.48,.58,.48,palette.lantern,'light');
 });
 parts.sort((p,q)=>q.a[2]-p.a[2]);
 function adjust(hex,s){let a=parseInt(hex.slice(1),16);return 'rgb('+[16,8,0].map(b=>Math.min(255,Math.round(((a>>b)&255)*s))).join(',')+')'}
 for(let {x,y,z,w,h,d,color,pattern} of parts){
  let sx=si>0?-1:1,sz=co>0?-1:1;
  function face(p,u,v,shade,top){
   let a=project(...p),b=project(...p.map((t,i)=>t+u[i])),c=project(...p.map((t,i)=>t+v[i]));
   let ux=b[0]-a[0],uy=b[1]-a[1],vx=c[0]-a[0],vy=c[1]-a[1];
   if(Math.abs(ux*vy-uy*vx)<.01)return;
   ctx.save();ctx.transform(ux,uy,vx,vy,a[0],a[1]);ctx.fillStyle=adjust(color,shade);
   if(pattern==='glass')ctx.globalAlpha=.68;
   ctx.fillRect(-.003,-.003,1.006,1.006);
   ctx.fillStyle='#160f172b';ctx.fillRect(0,0,1,.024);ctx.fillRect(0,0,.023,1);
   if(pattern==='wood'||pattern==='door'||pattern==='log'){
    for(let k=1;k<4;k++)if(pattern==='wood')ctx.fillRect(0,k/4,1,.034);else ctx.fillRect(k/4,0,.034,1);
   }
   if(pattern==='grass'&&!top){ctx.fillStyle='#78563c';ctx.fillRect(0,.25,1,.75)}
   if(pattern==='stone'||pattern==='grass'){for(let k=0;k<6;k++){let seed=13*x+29*z+k*37+y;ctx.fillStyle=k%2?'#fdfdff20':'#0917262a';ctx.fillRect(Math.abs(Math.cos(seed))*.74,Math.abs(Math.sin(seed*5))*.86,.19,.12)}}
   if(pattern==='glass'||pattern==='door'&&y===2){ctx.fillStyle='#ceeaf0';ctx.fillRect(.08,.09,.84,.83);ctx.fillStyle='#6795af';for(let i=0;i<4;i++)ctx.fillRect(.14+i%2*.39,.15+Math.floor(i/2)*.38,.33,.32)}
   if(pattern==='light'){ctx.fillStyle='#fff9ab';ctx.fillRect(.12,.12,.76,.76)}
   ctx.restore();
  }
  face([x-w/2,y+h/2,z+sz*d/2],[w,0,0],[0,-h,0],.93,false);
  face([x+sx*w/2,y+h/2,z-d/2],[0,0,d],[0,-h,0],.72,false);
  face([x-w/2,y+h/2,z-d/2],[w,0,0],[0,0,d],1.16,true)
 }
}
function stop(){clearInterval(timer);timer=0;$('#play').textContent=+level.value===plan.length?'▶ Построить':'▶ Продолжить'}
function toggleCut(c){cut=c;$('#cut').textContent=cut?'С крышей':'Без крыши';$('#cut').setAttribute('aria-pressed',String(cut));draw()}
$('#cut').onclick=()=>{pitch=cut?.46:1.04;toggleCut(!cut)};
$('#play').onclick=()=>{if(timer){stop();return}if(+level.value>=plan.length)level.value=0;pitch=.46;toggleCut(false);$('#play').textContent='Ⅱ Пауза';timer=setInterval(()=>{level.value=+level.value+2;if(+level.value>=plan.length)stop();draw()},80)};
level.oninput=()=>{stop();draw()};
cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};
cv.onlostpointercapture=cv.onpointerup=cv.onpointercancel=()=>drag=null;
function rotate(u,v){yaw+=u;pitch=Math.max(.15,Math.min(1.3,pitch+v));draw()}
cv.onpointermove=e=>{if(!drag)return;rotate((e.clientX-drag[0])*.012,(e.clientY-drag[1])*.009);drag=[e.clientX,e.clientY]};
cv.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();rotate(e.key==='ArrowRight'?.12:e.key==='ArrowLeft'?-.12:0,e.key==='ArrowDown'?.1:e.key==='ArrowUp'?-.1:0)}};draw();
$('#resetView').onclick=()=>{yaw=-.54;pitch=.46;toggleCut(false)};
document.querySelectorAll('.options input,.options select').forEach(el=>el.onchange=draw);
