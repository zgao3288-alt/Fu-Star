// Offline ambient layer. The two closed demonstration paths are not a live shuttle timetable.
const campusLife=(()=>{
 let traffic;const cfg={traffic:true,people:true,cars:true,stops:true},agents=[],stops=[],buses=[],paths=[],bins=new Map();
 let preferred=0,seed=73621,now=0,last=-1,low=false,actors,stationGroup,vehicleGroup,ready=false,active=[],previousX=-1e5,previousZ=-1e5;
 const random=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(random()*a.length)];
 const cream=0xf3eee3,ink=0x273142,iron=0x43555a,wood=0xa77347,red=0xc73730,skin=[0xf0bb93,0xd59a72,0xe8ac83,0xf2c39e];
 const shirts=[0x324b72,0xdc7351,0x447c71,0xf2eee4,0x96566b,0x779cbb,0xeee6cd,0x393d45,0x8c96b5,0xe3ac54],pants=[0x273243,0x446482,0x3a3636,0x938673,0x555f61];
 const point=(x,z,a,u,v)=>[x+Math.cos(a)*u+Math.sin(a)*v,z-Math.sin(a)*u+Math.cos(a)*v];
 function path(points){let distances=[0];for(let i=1;i<points.length;i++)distances.push(distances[i-1]+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));let length=distances.at(-1);return {length,at(t){t=Math.min(length,Math.max(0,t));let i=1,j=points.length-1;while(i<j){let k=(i+j)>>1;if(distances[k]<t)i=k+1;else j=k}let [x,z]=points[i-1],dx=points[i][0]-x,dz=points[i][1]-z,r=(t-distances[i-1])/(distances[i]-distances[i-1]||1);return [x+dx*r,z+dz*r,Math.atan2(dx,dz)]}}}
 function index(a,x,z){let k=Math.floor(x/56)*100+Math.floor(z/56);if(!bins.has(k))bins.set(k,[]);bins.get(k).push(a)}
 function person(){let role=pick(['本科生','本科生','本科生','研究生','博士生','教职工','访客']);return {role,shirt:role==='教职工'?pick([0xd8e0e4,0x495563]):pick(shirts),trousers:pick(pants),skin:pick(skin),hair:pick([0x251e1b,0x352923,0x16171a]),bag:pick([0x384254,0x915139,0x565449,0xd2b68b]),tall:.91+.14*random(),cut:random(),phase:random()*6.28}}
 function populate(){
  for(let [j,[density,coords]] of lifeData.paths.entries()){
   let line=path(coords);paths.push(line);let number=Math.min(19,Math.ceil(line.length/[13,6,4][density]));
   for(let n=0;n<number;n++){
    if(density===0&&random()<.08)continue;
    let many=density&&line.length>15&&random()<.64?pick([2,2,3,4]):1;
    let a={line,people:Array.from({length:many},person),phase:random(),speed:.85+random()*.86,turn:random()<.5,mode:many>1?'talk':pick(['walk','walk','walk','phone','drink','photo','read']),break:1.4+random()*6,priority:random()};
    let [x,z]=line.at(line.length/2);index(a,x,z);agents.push(a)
   }
  }
  for(let coords of lifeData.rides)for(let rep=0;rep<3;rep++){let line=path(coords),a={line,people:[person()],mode:'ride',speed:3.05+coords[0][0]%1,phase:(coords[0][1]%1+rep/3)%1,priority:random(),bike:Math.floor(random()*4)};agents.push(a);for(let i=0;i<line.length;i+=40)index(a,...line.at(i))}
  for(let [j,[x,z,a]] of lifeData.furn.entries()){
   let F=frameAt(x,z,a),base=.18;F.solid(0,0,.57,3.18,1.12);
   for(let v of [-.69,.69]){F(0,.41,v,.48,.46,.085,iron);F(.217,.79,v,.057,.65,.068,iron)}
   for(let k=-2;k<=2;k++)F(k*.096,.641,-.02,.085,.057,1.88,wood);for(let k=0;k<3;k++)F(.208,.837+k*.12,-.02,.07,.094,1.88,wood);
   for(let k of [0,1]){let v=1.16+.32*k;F(0,.563,v,.43,.77,.3,k?0x396d66:0x476484);F(0,.982,v,.47,.083,.311,iron);F(-.219,.808,v,.023,.131,.207,0x192a2e)}
   if(j%3!==0){let a1={x,z,yaw:a-Math.PI/2,people:[person()],mode:j%2?'laptop':'sit',priority:random()};agents.push(a1);index(a1,x,z)}
  }
 }
 function rack(F,i){let c=0x637175;for(let k=0;k<=10;k++){let x=(k-5)*.81;F(x,.44,.78,.038,.53,.042,c);F(x,.44,.39,.038,.53,.042,c);F(x,.714,.585,.038,.046,.43,c)}
  if(i%4!==1)return;for(let s of [-1,1]){F(3.97*s,1.5,.99,.086,2.66,.092,iron);F(3.97*s,2.806,-.15,.09,.13,2.57,iron);lineLocal(F,3.97*s,2.1,.99,3.97*s,2.79,-.44,.063,iron)}
  F(0,2.93,-.15,8.44,.12,2.63,0xb4c4c3);for(let j=-5;j<=5;j++)F(j*.822,3.008,-.15,.05,.05,2.65,iron);F(0,2.892,-1.47,8.49,.19,.069,0x486865)
 }
 function text(t,w,h,fg,bg){return fineType.paint(512,128,g=>{g.fillStyle=bg;g.fillRect(0,0,512,128);g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg;g.font='bold 86px Microsoft YaHei,sans-serif';g.fillText(t,256,65,482)})}
 function panel(parent,map,x,y,z,w,h,a=0){let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,alphaTest:.1}));m.position.set(x,y,z);m.rotation.y=a;parent.add(m);fineType.register(m);return m}
 function parts(root){const all={},o=new T.Object3D(),color=new T.Color();
  function add(key,x,y,z,w,h,d,c,rx=0,ry=0,rz=0){let b=all[key];if(!b){let g=key==='round'?new T.SphereGeometry(1,10,7):key==='tube'?new T.CylinderGeometry(.5,.5,1,14):new T.BoxGeometry();b=all[key]=new T.InstancedMesh(g,new T.MeshLambertMaterial(),180);b.count=0;root.add(b)}o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,rz,'YXZ');o.updateMatrix();b.setMatrixAt(b.count,o.matrix);b.setColorAt(b.count++,color.setHex(c))}
  return add
 }
 function station(rec){let [k,t,x,z,a,width,name]=rec,g=new T.Group();g.position.set(x,.18,z);g.rotation.y=a-1.76;stationGroup.add(g);let add=parts(g);
  // Both faces carry the same upright artwork. Route group, not a timetable.
  const route=['小东门','嘉树园','李9','东区田径场','图书馆','基地楼','人文楼','美术学院','音乐学院','传播学院','南门'].includes(name)?'常规线路一':['共青团广场','花香园餐厅','理工15号楼','知明楼','笃行楼','立诚楼','致广楼','音乐厅','兰苑'].includes(name)?'常规线路二':['西区田径场','星槎桥','协和大门'].includes(name)?'协和专线':name==='东门'?'体验增设':'补充点位';
  add('tube',0,1.35,0,.089,2.7,.089,iron);add('tube',0,.075,0,.32,.15,.32,0x646963);
  add('box',0,1.91,0,.124,1.62,.91,0x425458);add('box',0,2.74,0,.173,.045,1.01,0xc7ceca);
  const face=fineType.paint(384,704,c=>{
   const band=(y,h,color)=>{c.fillStyle=color;c.fillRect(0,y,384,h)},line=(txt,y,size,color)=>{c.fillStyle=color;c.font=`bold ${size}px Microsoft YaHei,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,192,y,352)};
   band(0,704,'#f9f8ef');band(0,193,'#175556');band(193,9,'#d9a549');
   c.fillStyle='#fff';c.fillRect(141,27,102,66);c.fillRect(150,93,13,12);c.fillRect(221,93,13,12);c.fillStyle='#175556';c.fillRect(149,36,86,33);for(let x of [156,228]){c.beginPath();c.arc(x,81,6,0,2*PI);c.fill()}
   line('小白通勤车',149,47,'white');let parts=name.length>4?[name.slice(0,Math.ceil(name.length/2)),name.slice(Math.ceil(name.length/2))]:[name];
   parts.forEach((t,i)=>line(t,parts.length===1?340:286+110*i,Math.min(112,346/t.length),'#173e3f'));
   band(475,3,'#c4d0c9');line(route,541,49,'#215958');band(607,97,'#175556');line('候车点 · 示意',654,39,'#fff');
  });for(let s of [-1,1])panel(g,face,s*.065,1.91,0,.87,1.58,s*PI/2);
  let n='小白 · '+name+'站（示意）',p=places.find(p=>p.n===n);p.top=2.8;p.service=route;p.stationName=name;p.alias='校车 通勤车 候车站 '+route+' '+({'协和大门':'协和学院','东区田径场':'东田','西区田径场':'西田','星槎桥':'协和桥','李9':'李苑9','人文楼':'体训馆人文楼','化学与材料学院':'化材学院'}[name]||'');p.info=route+' · '+p.info;let lateral=name==='致广楼'?1.52:name==='文化街'?2.11:name==='东门'?-1.62:-.68;let [u,v]=point(x,z,a,lateral,5.72);photoViews[n]=[u,v,a+Math.atan2(lateral-width*.32,5.72),.052];
  stops.push({k,t,x,z,a,name,width,n,p,g,waiting:[person(),person()]});
 }
 function busBody(k){let g=new T.Group(),b=parts(g),white=0xf5f5ec,gray=0x748083;vehicleGroup.add(g);
  let shade=panel(g,tile(128,256,c=>{c.scale(1,2);let v=c.createRadialGradient(64,64,12,64,64,64);v.addColorStop(0,'#1b1612ad');v.addColorStop(.78,'#211d1965');v.addColorStop(1,'#211d1900');c.fillStyle=v;c.fillRect(0,0,128,128)}),0,.012,-.49,2.78,7.24);shade.rotation.x=-PI/2;shade.material.depthWrite=false;
  let wheel=new T.Mesh(new T.TorusGeometry(.169,.018,6,24),new T.MeshLambertMaterial({color:ink}));wheel.rotation.x=-.85;wheel.position.set(.33,1.227,1.672);g.add(wheel);
  b('box',.33,1.117,1.776,.068,.37,.068,ink,-.74);b('box',0,.996,1.864,1.4,.14,.313,ink);
  for(let x of [-.762,.762]){b('box',x,.38,-.91,.14,.078,4.96,iron);b('box',x,.501,-.91,.035,.062,4.96,0x637d7d)}
  b('box',0,.353,2.18,1.49,.091,.185,0x536063);
  b('box',0,.294,-.488,1.34,.156,4.846,0x303739);b('box',0,.426,-.488,1.55,.266,5.106,white);b('round',0,.593,1.978,.774,.371,.321,white);b('box',0,.76,1.97,1.52,.56,.38,white);b('box',0,.661,-2.986,1.52,.61,.15,white);
  for(let s of [-1,1]){for(let z of [-2.35,1.428]){b('round',s*.739,.008,z,.135,.01,.23,0x343431);b('tube',s*.739,.291,z,.582,.17,.582,0x212225,0,0,PI/2);b('tube',s*.83,.291,z,.323,.02,.323,0xa0a3a0,0,0,PI/2);b('tube',s*.848,.291,z,.146,.023,.146,ink,0,0,PI/2)}
   for(let z of [-2.946,-1.97,-.98,.04,1.04])b('box',s*.732,1.36,z,.061,1.73,.064,white);
   b('box',s*.712,1.55,1.955,.083,1.37,.098,white,-.292);if(s>0)b('box',s*.708,1.217,-.928,.034,.037,3.996,gray);else b('box',-.845,.262,-.32,.26,.071,.62,iron);b('box',s*.704,2.068,-.858,.066,.12,4.246,white);b('round',s*.448,.878,2.18,.224,.105,.048,ink);b('round',s*.453,.886,2.224,.086,.07,.023,0xffefce);b('round',s*.608,.91,2.22,.039,.04,.023,0xe08a32);b('box',s*.57,.8,-3.073,.18,.15,.03,red);
   b('box',s*.802,1.67,1.738,.28,.037,.042,ink);b('box',s*.93,1.577,1.738,.129,.22,.066,ink)
  }
  b('box',0,2.204,-.58,1.67,.133,4.946,white);b('round',0,2.178,1.86,.835,.112,.244,white);b('box',0,1.01,2.104,1.46,.09,.068,ink);b('box',0,.45,2.298,.406,.132,.022,0x319461);
  for(let s of [-1,1]){for(let z of [-2.35,1.428])for(let i=0;i<6;i++){let a=i*PI/3;b('box',s*.852,.291+.105*Math.sin(a),z+.105*Math.cos(a),.013,.025,.097,0x45494b,-a)}
   b('box',s*.779,.448,-.598,.013,.047,4.606,0x207665);b('box',s*.779,.511,-.598,.014,.015,4.606,0xdcb96a);b('box',s*.687,1.704,1.89,.045,.044,.51,ink);b('box',s*.91,1.59,1.692,.106,.179,.016,0x778c93);
   b('box',s*.687,1.91,.074,.054,.075,3.34,white);for(let z of [-2.45,-1.47,-.47,.53]){b('box',s*.588,1.942,z,.031,.314,.034,0x484847);b('round',s*.588,1.79,z,.036,.042,.085,0xdab749)}}
  for(let i=0;i<5;i++)b('box',0,.568+i*.044,2.346,.71,.019,.019,0x39434b);
  let wind=new T.Mesh(new T.PlaneGeometry(1.39,1.172),new T.MeshPhongMaterial({color:0x5c7d90,transparent:true,opacity:.48,side:T.DoubleSide,depthWrite:false}));wind.rotation.x=-.292;wind.position.set(0,1.554,1.957);g.add(wind);
  b('box',0,1.24,2.097,.032,.72,.026,ink,-.298,0,.94);panel(g,text('福建师范大学校园巴士',0,0,'#ff5546','#411a1b'),0,2.014,1.913,1.52,.219).rotation.x=-.292;
  panel(g,fineType.paint(128,128,c=>{c.fillStyle='#c02119';c.beginPath();c.arc(64,64,61,0,7);c.fill();c.fillStyle='white';c.font='bold 71px Arial';if(k===0)c.fillText('33',24,88);else{c.font='bold 48px Microsoft YaHei';c.fillText('小白',15,80)}}),-.532,1.212,2.096,.242,.242).rotation.x=-.292;
  panel(g,text('福建师范大学校园巴士',0,0,'#ffb966','#271b18'),0,2.13,-3.065,1.55,.225,PI);for(let j=0;j<5;j++){let z=1.28-j*.976;b('box',0,.827,z,1.31,.131,.45,gray);b('box',0,1.07,z-.21,1.31,.514,.081,gray);b('box',0,.687,z,.94,.27,.236,iron);
  }
  g.userData.crew=Array.from({length:8},(_,i)=>({...person(),shirt:shirts[(k+i*3)%shirts.length],role:'乘车',cut:i===0?.72:random()}));
  return g
 }
 function dispatch(id){let stop=stops[id];if(!stop)return;preferred=stop.k;let b=buses[stop.k];b.departing=false;b.sleep=0;b.dest=stop;b.t=stop.t-14;b.hold=0;b.speed=4.5;b.visibleUntil=now+35;set('cars',true);set('stops',true);dirty=true}
 // Clearance along the vehicle's actual heading, not a radius that blocks oncoming lanes.
 const motors=[],junctions=campusJunctions();
 function clearance(x,z,a,half,width,ignore=null){
  let nearest=Infinity,s=Math.sin(a),c=Math.cos(a);
  function test(X,Z,yaw,h,w){
   let u=X-x,v=Z-z;if(Math.abs(u)>30||Math.abs(v)>30)return;
   let ahead=u*s+v*c;if(ahead<=0)return;
   let k=Math.abs(Math.sin(a-yaw)),q=Math.abs(Math.cos(a-yaw));
   if(Math.cos(a-yaw)<-.89&&Math.abs(u*c-v*s)>width+w+.05)return;
   if(k>.42){
    // Only yield to a crossing vehicle occupying our swept lane. Its far corner
    // must first clear our lane before the following vehicle can pull out.
    let lateral=Math.abs(u*c-v*s),offset=Math.abs(u*Math.sin(yaw)+v*Math.cos(yaw));
    if(offset>h+width+.25||lateral>w*q+h*k+width)return;
    if(offset>h+width-.08&&ahead<half+h*q+w*k+.85)return;
   }
   if(Math.abs(u*c-v*s)<width+w*q+h*k+.08)nearest=Math.min(nearest,ahead-half-h*q-w*k);
  }
  for(let car of motors)test(car.x,car.z,car.a,car.half,car.width);
  for(let b of buses)if(b!==ignore&&b.root.visible)test(b.root.position.x,b.root.position.z,b.root.rotation.y,3.12,.88);
  if(ignore){let rider=window.travelUI?.active;
   if(rider?.leg.mode===1)test(rider.x,rider.z,rider.a,1,.41);
   let cab=window.travelUI?.vehicle;if(cab)test(cab.position.x,cab.position.z,cab.rotation.y,3.12,.88)
  }
  return nearest
 }
 function advance(b,dt){
  let allowed=Math.min(campusSpeeds.shuttle,Math.max(0,(b.mergeGap??Infinity)*1.85));if(!b.hold&&b.root.visible){let [x,z,a]=b.line.at(b.t),gap=clearance(x,z,a,2.32,.88,b);
   allowed=Math.min(allowed,Math.max(0,(gap-.84)*1.16))
  }
  if(b.hold>0){b.hold=Math.max(0,b.hold-dt);if(b.hold<=0){b.dest.served=now;b.passenger=b.dest.waiting[1];b.dest.waiting=[person(),person()];if(b.k>1)b.departing=true;else b.dest=b.seq[(b.seq.indexOf(b.dest)+1)%b.seq.length]}}
  else if(b.departing){b.speed=Math.min(allowed,b.speed+dt*4);b.t+=b.speed*dt;if(b.t>b.line.length-2.6){b.departing=false;b.sleep=6+b.k%4;b.t=2.65;b.speed=0}}
  else{let rem=(b.dest.t-b.t+b.line.length)%b.line.length;b.speed=Math.min(allowed,b.speed+dt*4,Math.sqrt(8*rem));if(rem<.049||rem<=b.speed*dt){b.t=b.dest.t;b.speed=0;b.hold=5.6}else b.t=(b.t+dt*b.speed)%b.line.length}
  let [x,z,a]=b.line.at(b.t),l=b.line.length,[x0,z0]=b.line.at((b.t+l-1)%l),[x1,z1]=b.line.at((b.t+1)%l);a=Math.atan2(x1-x0,z1-z0);b.root.position.set(x,.04,z);b.root.rotation.y=a
 }
 function crowd(){let root=new T.Group();scene.add(root);let meshes={},m=new T.Matrix4(),o=new T.Object3D(),tint=new T.Color(),base=new T.Matrix4();
  function batch(id,geo,max,mat=new T.MeshLambertMaterial()) {let b=new T.InstancedMesh(geo,mat,max);b.count=0;b.frustumCulled=false;b.instanceMatrix.setUsage(T.DynamicDrawUsage);root.add(b);meshes[id]=b}
  clothingMeshes(batch);
  batch('umbrella',parasolGeometry,320,new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:15}));meshes.umbrella.name='露天雨雪伞';
  const canopies=[],fabric=[0x2a5064,0x97384b,0x355573,0xc17548,0xc6b396,0x4b6565,0x544066,0x292e3d,0x8ba8b8];
  batch('box',new T.BoxGeometry(),5100);batch('fine',new T.SphereGeometry(.5,7,5),8900);batch('oval',new T.SphereGeometry(.5,10,8),6200);batch('limb',new T.CylinderGeometry(.44,.5,1,9),3550);batch('shade',new T.CircleGeometry(.5,12),320,new T.MeshBasicMaterial({color:0x211e1c,transparent:true,opacity:.23,depthWrite:false}));
  for(let i=0;i<4;i++)batch(i,cycleGeometry(i),40,new T.MeshLambertMaterial({vertexColors:true}));
  function part(id,x,y,z,w,h,d,c,rx=0,rz=0,ry=0){let b=meshes[id],j=b.count;if(j>=b.instanceMatrix.count)return;o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,rz,'YXZ');o.updateMatrix();m.multiplyMatrices(base,o.matrix);b.setMatrixAt(j,m);b.setColorAt(j,tint.setHex(c));b.count++}
  function human(p,x,z,a,y,mode,phase,far,bike=0){let sit=mode==='driver'||mode==='sit'||mode==='laptop',ride=mode==='ride',walk=mode.startsWith('pair')||mode==='board'||mode==='run'||mode==='walk'||mode==='talk'||mode==='tow',h=mode==='board'?.885:ride||sit?1:p.tall;
   const openAir=climate.umbrellas&&!sit&&!ride&&mode!=='board'&&p.role!=='运动员'&&climate.shelter(x,z)<2.15;
   let covered=openAir&&!canopies.some(([u,v])=>(x-u)**2+(z-v)**2<.86);
   if(covered){canopies.push([x,z]);mode=walk?'walk':'wait'}
   base.makeRotationY(a).scale(o.scale.set(h*(.87+p.cut*.26),h,h*(.9+p.cut*.23)));base.setPosition(x,y,z);let swing=walk?Math.sin(phase)*(mode==='run'?.61:.35):0,bob=walk?.031*Math.abs(Math.sin(phase)):0,hip=(sit?.567:ride?.959:.864)+bob,top=hip+.566;
   if(covered)part('umbrella',.211,hip+.369,.31,1,1,1,fabric[Math.floor(p.phase*10)%fabric.length],0,.021*Math.sin(phase));
   part('shade',0,.016,0,ride?.68:.62,ride?1.76:.49,1,0xffffff,-Math.PI/2);
   if(ride)part(bike,0,0,.2,1,1,1,0xffffff,0,0,Math.PI);
   part('coat',0,hip,0,.91+p.cut*.12,1,1,p.shirt,ride?.34:0);part('oval',0,hip+.009,0,.361,.204,.282,p.trousers);part('head',0,top,ride?.211:.024,1,1,1,p.skin);part('haircap',0,top,ride?.211:.024,1,1,1,p.hair);
   if(!far){part('oval',0,top-.022,ride?.179:0,.182,.057,.162,p.shirt);part('limb',0,top,ride?.18:0,.137,.164,.123,p.skin);if(p.cut<.36)part('oval',0,top+.098,ride?.085:-.102,.297,.42,.152,p.hair);if(p.cut>.79){part('oval',0,top+.285,ride?.214:0,.277,.14,.266,p.shirt);part('box',0,top+.264,ride?.348:.142,.21,.021,.127,p.shirt)}
    let face=ride?.211:.024;
    closePortrait(part,p,face,top,hip,phase,ride,walk);
    if(p.cut<.19){part('oval',0,top+.157,face-.144,.146,.184,.14,p.hair);part('oval',0,top+.015,face-.187,.117,.281,.099,p.hair,.23)}
    if(p.cut>.49&&p.cut<.67){part('box',0,top+.171,face+.124,.185,.008,.013,ink);for(let s of [-1,1])part('box',s*.089,top+.161,face+.071,.008,.009,.106,ink)}
    if(!ride&&p.cut<.55){part('box',0,hip+.285,.154,.012,.465,.012,cream);part('box',.088,hip+.373,.146,.087,.067,.013,p.bag)}
    if(!sit&&p.role!=='运动员'&&mode!=='board'&&p.role!=='教职工'&&p.role!=='访客'){part('bag',0,hip+.273,ride?-.099:-.182,1,1,1,p.bag,ride?.35:0);part('bag',0,hip+.186,ride?-.175:-.258,.824,.46,.48,p.bag);part('box',.087,hip+.24,ride?-.216:-.302,.021,.047,.016,0xc4c1ac);part('box',0,hip+.264,ride?-.213:-.296,.2,.012,.012,iron);for(let s of [-1,1])part('box',s*.121,hip+.4,.111,.042,.304,.044,p.bag,.13)}
   }
   for(let s of [-1,1]){let X=s*.101,t=s*swing,footY=ride?.335+s*Math.sin(phase)*.095:.061;
    if(sit||ride){let knee=ride?.731+s*.072*Math.sin(phase):.518,ankle=ride?.105+s*.082*Math.cos(phase):.355;part('limb',X,(hip+knee)/2,.18,.164,.035+Math.hypot(.36,hip-knee),.166,p.trousers,-Math.atan2(.36,hip-knee));part('limb',X,(knee+footY)/2,(.36+ankle)*.5,.116,.04+Math.hypot(knee-footY,.36-ankle),.119,p.trousers,Math.atan2(.36-ankle,knee-footY));part('box',X,footY,ankle+.036,.143,.102,.235,cream)}
    else{let bend=t+(walk?.32*Math.max(0,-s*Math.cos(phase)):0),ky=hip-.415*Math.cos(t),kz=-.415*Math.sin(t);part('jeans',X,(hip+ky)/2,kz/2,.173,.47,.167,p.trousers,t);part('limb',X,ky-.173*Math.cos(bend),kz-.173*Math.sin(bend),.127,.374,.126,p.trousers,bend);let fy=ky-.39*Math.cos(bend),fz=kz+.046-.39*Math.sin(bend);part('shoe',X,fy,fz,1,1,1,p.cut>.52?p.bag:cream);if(!far){part('oval',X,fy-.038,fz,.134,.035,.277,cream);part('oval',X,fy+.012,fz+.041,.088,.046,.072,0xd4d1c8)}}
    if(ride){
     // Join shoulder, elbow and handle with the same two segments as the walking pose.
     const ey=1.21,ez=.324,hy=1,hz=.62;
     part('limb',s*.208,1.331,.235,.12,.331,.133,p.shirt,-.635);
     part('limb',s*.225,(ey+hy)/2,(ez+hz)/2,.089,Math.hypot(ey-hy,hz-ez)+.032,.096,p.skin,-Math.atan2(hz-ez,ey-hy));
     part('oval',s*.24,hy,hz,.115,.101,.121,p.skin);continue
    }
    if(covered&&s>0){part('limb',.211,hip+.322,.041,.14,.315,.135,p.shirt,-.27);part('limb',.211,hip+.264,.194,.092,.324,.093,p.skin,-2.32);part('oval',.211,hip+.369,.31,.104,.121,.112,p.skin);continue}
    if((mode==='pairR'&&s<0)||(mode==='pairL'&&s>0)){part('limb',s*.241,hip+.246,.03,.095,.52,.105,p.skin,.05,s*.145);part('oval',s*.284,hip-.01,.024,.109,.122,.117,p.skin);continue}
    let angle=mode==='driver'?-.83:mode==='dribble'&&s>0?-.71-.44*Math.sin(10*now):mode==='photo'?-1.87:mode==='read'||mode==='laptop'?-.69:mode==='drink'&&s===1?-.94:mode==='phone'&&s===1?-.71:mode==='talk'&&s===1?-.43-.36*Math.sin(phase):sit?-.36:-t;
    let Y=hip+.492,Z=0,elbow=Y-.293*Math.cos(angle),ez=Z-.293*Math.sin(angle);part('limb',s*.197,(Y+elbow)/2,(Z+ez)/2,.122,.312,.135,p.shirt,angle);
    if(!far){part('oval',s*.201,elbow,ez,.105,.118,.111,p.cut<.45?p.shirt:p.skin);part('oval',s*.204,elbow+.049*Math.cos(angle),ez+.049*Math.sin(angle),.126,.038,.144,p.shirt,angle)}
    let fore=mode==='driver'?-1.92:mode==='run'?angle-1.34:mode==='drink'&&s===1?-2.77:mode==='phone'&&s===1?-2.15:mode==='photo'?-1.83:mode==='read'?-1.94:mode==='laptop'?-1.13:angle-.16;
    part('limb',s*.211,elbow-.143*Math.cos(fore),ez-.143*Math.sin(fore),.089,.296,.096,p.cut<.45?p.shirt:p.skin,fore);
    if(!far)part('oval',s*.211,elbow-.285*Math.cos(fore),ez-.285*Math.sin(fore),.094,.109,.108,p.skin)
   }
   if(mode==='photo')part('box',0,top+.077,.54,.374,.158,.039,ink);if(mode==='phone')part('box',.21,hip+.45,.404,.1,.186,.024,ink,-.38);
   if(mode==='drink'){part('limb',.194,top+.02,.165,.125,.18,.125,0xe3ac6a);part('box',.194,top+.103,.165,.142,.028,.145,cream);part('box',.187,top+.15,.165,.014,.11,.014,ink)}
   if(mode==='laptop'||mode==='read'){let l=mode==='laptop';part('box',0,hip+(l?.084:.491),.39,.423,.246,.022,l?0x6e7e86:cream,l?.22:.95);if(l)part('box',0,hip+.041,.285,.42,.022,.253,0x92999f)}
   if(mode==='tow'){part('box',.296,.304,-.24,.312,.548,.249,0xac6348);part('box',.275,.637,-.165,.038,.421,.045,iron,-.32);for(let s of [-1,1])part('oval',.296+s*.117,.048,-.24,.064,.083,.069,ink)}
  }
  return {human,root,ball(x,y,z,w,c){base.identity();part('oval',x,y,z,w,w,w,c)},clear(){canopies.length=0;for(let b of Object.values(meshes))b.count=0},commit(){for(let b of Object.values(meshes))if(b.count){b.instanceMatrix.needsUpdate=true;b.instanceColor.needsUpdate=true}}}
 }
 // Actors are allocated once; only sectors in viewing range submit GPU instances.
 let sports=[],doors=[],teams=[];
 function gatherings(){
  sports.push(...playAreas.map(([x,z,w,h,a,k],j)=>({x,z,w,h,a,k,j,players:Array.from({length:k===1?6:k===2?2:16},(_,i)=>({...person(),shirt:i%2?0x336db2:0xd14934,trousers:i%2?0x263754:0xf3ece3,role:'运动员'}))})));
  for(let [x,z,w,h,a] of [[614,777,75,135,0],[225,936,75,137,0],[1004,1520,75,118,.246],[398,1516,76,119,.21]])teams.push({x,z,a,r:w/2,d:h-w,people:Array.from({length:25},()=>({...person(),role:'运动员'}))});
  for(let [,x,z,a] of entries9)doors.push({x,z,a,people:Array.from({length:6},person)});
  for(let p of places)if((p.ty==='dorm'||p.g==='食堂'&&p.f>0||p.n==='文旅学院')&&p.h>0){let [x,z]=point(p.x,p.z,p.angle,0,p.h/2+.9);doors.push({x,z,a:p.angle,people:Array.from({length:4},person)})}
 }
 function play(x,z,range,seen){let count=0;
  function show(p,X,Z,a,y,mode,phase){let d=Math.hypot(X-x,Z-z);if(d<1||d>range||count>=(low?35:142))return;actors.human(p,X,Z,a,y,mode,phase,d>36);count++;seen.push([X,Z])}
  for(let q of teams){if(Math.hypot(x-q.x,z-q.z)>range+73)continue;let {r,d,a}=q;
   q.people.forEach((p,i)=>{let R=r-1.43-(i%5)*.87,L=d+PI*R,t=(now*(2.46+.166*(i%7))+L*(i*.618%2))%(2*L),s=t>L?-1:1;t%=L;let angle=Math.max(0,(t-d)/R),u=R*Math.cos(angle),v=Math.min(t,d)-d/2+R*Math.sin(angle);show(p,...point(q.x,q.z,a,u*s,v*s),a-angle+(s<0?PI:0),.099,'run',now*10+p.phase)})
  }
  for(let q of sports){let {x:X,z:Z,w,h,k,a,j}=q;if(Math.hypot(x-X,z-Z)>range+h*.6)continue;let game=now+j*1.71,beat=game*(k===1?.83:.54),holder=Math.floor(game/3)%q.players.length,pass=Math.max(0,game%3-2),positions=[];
   for(let [i,p] of q.players.entries()){let col=k===1?3:k===2?1:4,row=Math.floor(i/col),u=((i%col+.5)/col-.5)*w*.68+Math.sin(beat+i*2.3)*w*.092,v=((row+.5)*col/q.players.length-.5)*h*.59+Math.sin(beat*.77+i*1.4)*h*.115;positions.push(point(X,Z,a,u,v))}
   let [bx,bz]=positions[holder],[tx,tz]=positions[(holder+1)%positions.length];let px=bx+(tx-bx)*pass,pz=bz+(tz-bz)*pass;
   for(let [i,p] of q.players.entries()){let [u,v]=positions[i],aim=Math.atan2(px-u,pz-v);if(i===holder)aim=Math.atan2(tx-u,tz-v);show(p,u,v,aim,.136,k===1&&i===holder?'dribble':'run',now*7+p.phase)}
   let dir=Math.atan2(tx-bx,tz-bz);actors.ball(px+Math.sin(dir)*.43,(k===1?.27+.73*Math.abs(Math.sin(now*5)):.26)+(k===2?1.1:0)+Math.sin(pass*PI)*(k===1?1.35:.88),pz+Math.cos(dir)*.43,k===2?.09:.235,k===1?0xe16a25:k===2?0xd3ef44:0xf7ebd5)
  }
  for(let q of doors){if(Math.hypot(q.x-x,q.z-z)>range+10)continue;for(let [i,p] of q.people.entries()){
    let t=(now+i*4.51+p.phase*.51)%29;if(t>9)continue;let away=i%2,d=(away?t:9-t)*1.11+1.27,[u,v]=point(q.x,q.z,q.a,away?.48:-.48,d);if(inLotus(u,v)||blocked(u,v)||seen.some(([X,Z])=>(X-u)**2+(Z-v)**2<.23))continue;show(p,u,v,q.a+(away?0:PI),d<1.86?.192:walkLift(u,v)+.042,'walk',now*5.7+p.phase)
  }}return count
 }
 function passengers(x,z,range,seen){
  for(let s of stops){if(Math.hypot(s.x-x,s.z-z)>range)continue;let b=buses.find(b=>b.root.visible&&b.dest===s&&b.hold>0);
   for(let i=0;i<2;i++){let [u,v]=point(s.x,s.z,s.a,.18,i?1.16:-1.16),y=.182,yaw=s.a+1.53,mode=i?'phone':'drink';
    if(!b&&!i&&Math.sin(now*.52+s.x)>.14){mode='read';yaw=s.a+.15*Math.sin(now*.91);[u,v]=point(s.x,s.z,s.a,.22,-1.23)}
    if(b){let t=5.6-b.hold,f=i?clamp((t-2.81)/2.55,0,1):1-clamp((t-.17)/2.46,0,1);if(!i&&t<.17||i&&t>5.36)continue;
     let side=-s.width+.18+(s.width-.63)*f,along=(i?1.16:-1.16)*(1-Math.min(1,f*1.5))-.33*Math.min(1,f*1.5);
     // Route around the pole, then turn into the open second-row footwell.
     side=Math.max(side,-s.width+.18+.43*Math.sin(f*PI));[u,v]=point(b.root.position.x,b.root.position.z,b.root.rotation.y,side,along);let step=clamp((side+1.16)/.55,0,1);y=.049+walkLift(u,v)+step*.49;yaw=s.a+(i?1:-1)*1.571;mode=f>0?'board':i?'phone':'walk';if(f===0&&!i){[u,v]=point(s.x,s.z,s.a,.18,-1.16-(t-2.63)*1.06);yaw=s.a+PI;if(!overWalk(u,v))continue}
    }else if(s.served&&now-s.served<5)continue;seen.push([u,v]);actors.human(!i&&b?.passenger?b.passenger:s.waiting[i],u,v,yaw,y,mode,now*5.6,false)
   }
  }
 }

 // Only a small foreground pool uses skinned actors. Distant crowds remain instanced.
 const rigs=new Map();
 function skinWalker(p,x,z,a,speed,dt){let rig=rigs.get(p);if(!rig){if(rigs.size>=(low?2:7))return false;rig=campusWalker(p);rigs.set(p,rig);actors.root.add(rig.actor);rig.actor.scale.set(p.tall*(.89+.21*p.cut),p.tall,p.tall)}
  rig.last=now;rig.actor.visible=true;rig.actor.position.set(x,.18,z);rig.actor.rotation.y=a;rig.step(dt,speed*2);return true}
 function people(dt){actors.clear();for(let [p,r] of rigs){r.actor.visible=false;if(now-r.last>2){r.actor.removeFromParent();r.actor.geometry.dispose();r.actor.material.dispose();r.actor.skeleton.dispose();rigs.delete(p)}}let x=cam.position.x,z=cam.position.z,range=low?55:105;
  if(Math.hypot(x-previousX,z-previousZ)>12){let candidates=new Set();previousX=x;previousZ=z;let depth=low?2:3;for(let i=-depth;i<=depth;i++)for(let j=-depth;j<=depth;j++)for(let a of bins.get((Math.floor(x/56)+i)*100+Math.floor(z/56)+j)||[])candidates.add(a);active=[...candidates].sort((a,b)=>{let d=q=>{let [u,v]=q.line?q.line.at(q.line.length/2):[q.x,q.z];return Math.hypot(u-x,v-z)};return d(a)-d(b)})}
  let seen=[],count=0;const busy=(u,v)=>seen.some(([m,n])=>(u-m)**2+(v-n)**2<.325);
  const shuttle=window.travelUI?.vehicle;
  for(let b of shuttle?[...buses,{root:shuttle}]:buses){if(!b.root.visible)continue;
   let {position,rotation,userData}=b.root;if(Math.hypot(position.x-x,position.z-z)>range)continue;
   for(let [i,[row,side]] of [[0,1],[1,-1],[1,1],[2,1],[3,-1],[3,1],[4,-1],[4,1]].entries()){
    let [u,v]=point(position.x,position.z,rotation.y,.33*side,1.28-row*.976);
    actors.human(userData.crew[i],u,v,rotation.y,.387,i?'sit':'driver',0,Math.hypot(u-x,v-z)>28)
   }
   if(shuttle===b.root||b.hold>0&&b.hold<=5.43&&b.hold>.24)continue;
   let p=b.hold>5.43?(b.passenger??b.dest.waiting[0]):b.hold>0?b.dest.waiting[1]:b.passenger??b.dest.waiting[0];let [u,v]=point(b.root.position.x,b.root.position.z,b.root.rotation.y,-.33,-.676);actors.human(p,u,v,b.root.rotation.y,.392,'sit',0,true)
  }
  if(cfg.stops)passengers(x,z,range,seen);count+=play(x,z,range,seen);
  for(let a of active){if(low&&a.priority>.66)continue;let X=a.x,Z=a.z,yaw=a.yaw,mode=a.mode,ride=mode==='ride',group=a.people.length,wait=false,step=0,span=0;
   if(a.line){let d=a.line.length,travel=(d-2)/a.speed,cycle=travel+(a.break||0),time=now+cycle*a.phase,turn=Math.floor(time/cycle),local=time%cycle,rev=!!(turn%2)!==!!a.turn;wait=local>travel;
    if(ride){let q=(now*a.speed+a.phase*d)%d;[X,Z,yaw]=a.line.at(q);if(q<1||q>d-1)continue;wait=false}
    else {let pos=1+Math.min(local,travel)*a.speed;[X,Z,yaw]=a.line.at(rev?d-pos:pos);if(rev)yaw+=Math.PI;span=Math.min(1,Math.min(pos,d-pos)/1.8);if(wait)yaw+=Math.PI*Math.min(1,(local-travel)*1.1);if(!wait&&mode!=='talk')mode=a.people[0].role==='访客'?'tow':'walk';if(wait&&mode==='walk'){mode=a.phase>.48?'phone':'read';yaw+=.31*Math.sin(local*.75)}if(wait&&mode==='talk'){yaw+=.22*Math.sin(local);mode='read'}if(mode==='talk')step=.1*Math.sin(now*1.34+a.phase*11)}
   }
   let dist=Math.hypot(X-x,Z-z);if(dist>range||dist<1.18)continue;
   for(let i=0;i<group;i++){
    let pair=group===2&&mode==='talk'&&a.phase<.54;let drift=group>1?.5+.5*Math.sin(now*.33+a.phase*50):0;
    let dx=group>1?(i%2?1:-1)*(pair?.286:.33+.087*drift):0,dz=-(i>>1)*1.08+(i%2&&!pair?step-.52*drift:0);let [u,v]=point(X,Z,yaw,dx,dz);
    if(climate.umbrellas&&group>1&&!ride){let q=point(X,Z,yaw,dx*1.65,dz*1.2+(i%2?.76:0));if(overWalk(...q)&&!blocked(...q))[u,v]=q}
    if(a.line&&!ride&&(!overWalk(u,v)||blocked(u,v)))continue;
    if(ride&&(shuttle&&Math.hypot(u-shuttle.position.x,v-shuttle.position.z)<3.6||motors.some(m=>Math.hypot(u-m.x,v-m.z)<m.half+.65)))continue;
    if(ride&&buses.some(b=>b.root.visible&&Math.hypot(u-b.root.position.x,v-b.root.position.z)<3.2))continue;
    
    if(a.line&&!ride){let q=a.people[i],offset=q.offset||0,goal=0;
     if(busy(u,v)||Math.hypot(u-x,v-z)<1.36||walkMode&&Math.hypot(u-state.x,v-state.z)<1.37){for(let sign of [1,-1]){let [m,n]=point(u,v,yaw,.73*sign,0);if(overWalk(m,n)&&!blocked(m,n)&&!busy(m,n)&&Math.hypot(m-x,n-z)>1.1){goal=sign*.73;break}}}
     q.offset=offset+(goal-offset)*Math.min(1,dt*6);[u,v]=point(u,v,yaw,q.offset,0);if(!overWalk(u,v)||blocked(u,v))continue;
    }if(Math.hypot(u-x,v-z)<.73||walkMode&&Math.hypot(u-state.x,v-state.z)<.74)continue;if(seen.some(([m,n])=>(u-m)**2+(v-n)**2<.18))continue;seen.push([u,v]);
    if(!climate.umbrellas&&mode==='walk'&&!wait&&dist<(low?7:14)&&skinWalker(a.people[i],u,v,yaw,a.speed||1,dt)){count++;continue}
    actors.human(a.people[i],u,v,yaw+(mode==='talk'?(i%2?-.32:.32):.055*Math.sin(now+(a.phase||0)*9)),ride?.041:.186,pair&&!wait?(i?'pairR':'pairL'):mode,now*(a.speed||1)*(ride?1.51:5.14)+a.people[i].phase,dist>39,a.bike);count++
   }if(count>=(low?72:248))break
  }actors.commit()
 }
 function set(k,on){cfg[k]=on;document.getElementById('life-'+k).checked=on;previousX=-1e5;last=-1;dirty=true}
 function choose(id){let s=stops[id];visit(s.p,true);detail.hidden=true;document.getElementById('life-menu').hidden=true}
 function streetView(seat){
  const [x,z,a]=seat?lifeData.furn[1]:footways.lots[1];let [u,v]=point(x,z,a,...(seat?[-4,2.6]:[-4,-5.8]));
  cancel();closeList();deselect();setWalk(true);labels=false;document.getElementById('lab').classList.remove('on');start=true;
  document.getElementById('life-menu').hidden=true;if(seat)set('people',true);
  fly({x:u,z:v,y:1.58,d:0,yaw:a+(seat?-1.04:3.75),pitch:seat?.14:.09});
 }
 function install(){stationGroup=new T.Group();vehicleGroup=new T.Group();scene.add(stationGroup,vehicleGroup);for(let rec of lifeData.stations)station(rec);
  for(let [k,coords] of lifeData.tracks.entries()){let line=path(coords),seq=stops.filter(s=>s.k===k);buses.push({k,root:busBody(k),line,seq,t:k>1?Math.max(2.6,seq[0].t-10-k%5):seq[0].t-17,dest:seq[0],speed:4,hold:0,visibleUntil:0})}
  actors=crowd();traffic=motorPool(path);populate();gatherings();for(let k=0;k<2;k++){let b=buses[k];for(let i=1;i<=[3,1][k];i++){let t=b.line.length*i/[4,2][k];buses.push({...b,root:busBody(k),t,dest:b.seq.find(s=>s.t>t)||b.seq[0]})}}ready=true;
  const res=document.getElementById('res-mode'),autoRatio=renderer.getPixelRatio();function quality(){renderer.setPixelRatio(+res.value?Math.min(renderer.capabilities.maxTextureSize,+res.value)/Math.max(innerWidth,innerHeight):autoRatio);renderer.setSize(campusScreen.width,campusScreen.height);dirty=true}res.onchange=quality;window.addEventListener('resize',quality);
  for(let k of ['water','cars'])document.getElementById('watch-'+k).onclick=()=>{cancel();closeList();deselect();setWalk(false);labels=false;document.getElementById('lab').classList.remove('on');start=true;menu.hidden=true;if(k==='cars')set('traffic',true);fly(k==='water'?{x:700,z:1188,d:6,y:.1,yaw:.2,pitch:1.17}:{x:937,z:1548,d:10,y:.78,yaw:.65,pitch:.2})};
  for(let k of Object.keys(cfg))document.getElementById('life-'+k).onchange=e=>set(k,e.target.checked);
  document.getElementById('life-bench').onclick=()=>streetView(true);document.getElementById('life-bay').onclick=()=>streetView(false);
  let menu=document.getElementById('life-menu');document.getElementById('life-toggle').onclick=()=>{$('journey').hidden=true;menu.hidden=!menu.hidden};document.getElementById('life-go').onclick=()=>choose(+document.getElementById('life-stop').value);
  const overview=document.getElementById('all-stops');overview.textContent=`查看全部小白站 · ${stops.length}`;
  overview.onclick=()=>{menu.hidden=true;set('stops',true);campusView.showStops();query.value='小白';search()};
  for(let [i,s] of stops.entries())document.getElementById('life-stop').add(new Option(s.name+'站',i,i===1,i===1));
 }
 function tick(ms,s){if(!ready||document.hidden)return false;let small=innerWidth<736||matchMedia('(pointer:coarse)').matches||/SwiftShader|Intel|WARP/i.test(document.getElementById('gpuInfo')?.title||'');if(low!==small){low=small;previousX=-1e5}
  // Rebase after a replay or simulated clock reset. Never reverse a pause or a queue.
  if(ms<last)last=-1;
  let dt=last<0?0:Math.min(.16,(ms-last)/1000);if(last>=0&&(!dirty||Math.hypot(previousX-cam.position.x,previousZ-cam.position.z)<12)&&dt<(low?.065:.033))return false;last=ms;now+=dt;
  stationGroup.visible=cfg.stops;for(let q of stops)q.g.visible=Math.hypot(q.x-cam.position.x,q.z-cam.position.z)<(low?126:310);actors.root.visible=cfg.people&&s.d<(low?70:225);vehicleGroup.visible=cfg.cars;let moving=false;
  junctions.update(motors,buses,window.travelUI);
  for(let b of buses){let enabled=cfg.cars&&(!low||preferred===b.k&&b===buses[b.k]);if(enabled){if(b.sleep>0)b.sleep-=dt;else advance(b,dt*(window.travelUI?.follower===b?window.travelUI.pace:1))}moving||=b.root.visible;b.root.visible=enabled&&(!window.travelUI?.vehicle||Math.hypot(b.root.position.x-cam.position.x,b.root.position.z-cam.position.z)>6)&&!(b.sleep>0)&&Math.hypot(b.root.position.x-cam.position.x,b.root.position.z-cam.position.z)<(low?155:480)&&s.d<(low?145:420);moving||=b.root.visible}
  let cab=window.travelUI?.vehicle;let cars=traffic(now,low,cfg.traffic&&s.d<(low?128:310),cab?[...buses,{root:cab}]:buses);if(actors.root.visible)people(dt);else previousX=-1e5;
  pondMat.uniforms.phase.value=now;const wet=s.d<380&&cam.position.z>870&&cam.position.x<890;return wet||cars||moving||actors.root.visible
 }
 return {motors,clearance,get peopleGroup(){return actors.root},sports,doors,teams,busBody,path,prefer:k=>preferred=k,install,tick,cfg,dispatch,choose,set,rack,buses,stops,agents,get low(){return low},get clock(){return now}}
})();
// Reserve the short shared merge at each offset crossroads. Only approaches
// whose path enters the conflict area wait. Traffic inside can always exit.
function campusJunctions(){
 const zones=[[470,925,14],[404,828,11],[712,1030,9]].map(([x,z,r])=>({x,z,r,vehicles:new Set()}));
 function approach(v){
  if(v.root)return [v.root.position.x,v.root.position.z,v.root.rotation.y];
  return [v.x,v.z,v.a];
 }
 return {update(cars,coaches,trip){
  for(const j of zones){
   for(const v of j.vehicles)v.mergeGap=Infinity;j.vehicles.clear();
   const player=trip?.vehicle?{root:trip.vehicle}:trip?.follower||(trip?.active?.leg.mode===1?trip.active:null);
   if(!player)continue;
   const [px,pz,pa]=approach(player),dx=j.x-px,dz=j.z-pz;
   if(Math.hypot(dx,dz)>j.r+48||dx*Math.sin(pa)+dz*Math.cos(pa)<-j.r)continue;
   function yieldAtEntry(v){
    if(v===player||v.root&&!v.root.visible)return;
    let [x,z,a]=approach(v),u=j.x-x,w=j.z-z;
    if(Math.hypot(u,w)>j.r+26||Math.abs(Math.cos(a-pa))>.86)return;
    const f=u*Math.sin(a)+w*Math.cos(a),side=Math.abs(u*Math.cos(a)-w*Math.sin(a));
    if(side>=j.r||f<=0)return;
    const gap=f-Math.sqrt(j.r*j.r-side*side);
    if(gap<.25)return;
    v.mergeGap=Math.min(v.mergeGap??Infinity,gap-.5);j.vehicles.add(v);
   }
   cars.forEach(yieldAtEntry);coaches.forEach(yieldAtEntry);
  }
 }};
}
