// Near-field 2K re-rasterisation: retain the original world-space sizes and evict distant textures.
const fineType=(()=>{
 const sources=new Map(),hot=new Map();let lastX=Infinity,lastZ=Infinity,lastY=Infinity;
 function paint(w,h,fn){const t=tile(w,h,fn);sources.set(t,()=>{const k=2048/Math.max(w,h);return tile(Math.round(w*k),Math.round(h*k),g=>{g.scale(k,k);fn(g)})});return t}
 const targets=[];
 function register(m){if(sources.has(m.material.map))targets.push([m,m.material.map])}
 function tick(){let {x,z}=cam.position;if(Math.hypot(x-lastX,z-lastZ,cam.position.y-lastY)<2&&lastX!==Infinity)return;lastX=x;lastZ=z;lastY=cam.position.y;
  const candidates=[],v=new T.Vector3();for(let [m,t] of targets){if(!m.visible||!m.parent.visible)continue;const dist=m.getWorldPosition(v).distanceTo(cam.position);if(dist<54)candidates.push([m,t,dist])}candidates.sort((a,b)=>a[2]-b[2]);
  const needed=new Set([...new Set(candidates.map(q=>q[1]))].slice(0,innerWidth<736?6:16));for(let [t,h] of hot)if(!needed.has(t)){h.dispose();hot.delete(t)}
  for(let t of needed)if(!hot.has(t)){let tex=sources.get(t)();if(tex)hot.set(t,tex);else lastX=Infinity}for(let [m,t]of targets)m.material.map=hot.get(t)||t
 }
 function labels(){for(let [s,x,y,z,w,h,a,bg]of signs){let t=paint(512,Math.max(64,Math.round(512*h/w)),g=>{let H=Math.max(64,Math.round(512*h/w));g.fillStyle=bg;g.fillRect(0,0,512,H);g.fillStyle='#fff5d7';g.textAlign='center';g.textBaseline='middle';g.font=`bold ${Math.min(H*.81,482/s.length)}px Microsoft YaHei,sans-serif`;g.fillText(s,256,H*.5,490)});let m=printFace(t,x,y,z,w,h,a);m.material.polygonOffset=true;m.material.polygonOffsetFactor=-1;m.material.polygonOffsetUnits=-1}}
 return {paint,register,tick,labels,targets,hot,addSource:(t,fn)=>sources.set(t,fn)}
})();
function dormRenew(p){
 const {x,z,w,h,n,f,angle:a}=p,H=f*2.45,D=h*.5,edge=0xe9e5db,steel=0x51575a,slab=0xccc9c1;
 const facade=({'桃':0xc69378,'桂':0xa76a51,'兰':0xa85e49,'榕':0xb27257,'李':0xd7c2a9,'协':0xe1dfd3})[n[0]]||0xba795d;
 const F=frameAt(x,z,a),bays=Math.max(4,Math.max(4,Math.floor((w-4)/6.65)*2)),b=(w-4)/bays;
 p.top=H+1.65;p.front=D+14;p.info+=' 阳台、外廊及材料参考生活区影像，逐栋开间和色差为估算。';F.solid(0,0,w,h,H);
 F(0,H/2,0,w,H,h-2.1,facade);
 if(n.startsWith('兰苑')||n.startsWith('李苑'))for(let k of [-1,1]){F(k*(w*.5-1.51),H*.5,.12,2.78,H, h+.66,facade);for(let j=0;j<f;j++){F(k*(w*.5-1.51),1.31+j*2.45,D+.48,1.88,1.46,.11,0x344753);F(k*(w*.5-1.51),1.31+j*2.45,D+.56,.092,1.52,.08,edge)}}
 if(n.startsWith('协和')){for(let k of [-1,1])inst('slope',F.at(0,k*D*.51)[0],H+1.08,F.at(0,k*D*.51)[1],w+.52,.26,D*1.05,0x606360,a,k*.142);F(0,H+1.62,0,w,.28,.54,edge)}F(0,H+.09,0,w+.46,.24,h+.56,edge);F(0,H+.23,0,w-.38,.08,h-.51,0x8f9290);
 for(let s of [-1,1]){let B=frameAt(x,z,a+(s<0?PI:0));B(0,H+.36,D,w,.47,.18,edge);B(w/2-.1,H/2,0,.24,H+.74,h,edge);
  B(0,H/2,D-.55,3.42,H,1.37,edge);B(0,H+.67,D-2.05,3.66,1.29,4.05,slab);B(0,H+1.39,D-2.05,3.96,.16,4.35,edge);
  for(let j=0;j<f;j++){let y=j*2.45;B(0,y+.09,D-.34,w,.18,1.96,edge);B(0,y+1.26,D+.15,2.51,1.86,.12,0x324958);B(0,y+1.23,D+.24,.09,1.89,.09,edge);
   for(let k=0;k<bays;k++){let u=(k+.5-bays/2)*b+(k<bays/2?-1.92:1.92);if(u+b*.49>w/2)continue;let hash=(k*47+j*23+p.i*19)%37;
    B(u,y+1.24,D-.99,b-.33,1.96,.12,[0x405965,0x283d48,0x57676c,0x33474f][hash%4]);B(u-.23,y+1.24,D-.9,.078,2,.095,edge);B(u,y+1.93,D-.889,b-.32,.058,.088,edge);
    if(hash%5===2){const [cx,cz]=B.at(u+b*.31,D-.688);inst('casement',cx,y+1.13,cz,b*.245,1.47,.036,0x486774,a+(s<0?PI:0)+.52)}
    if(hash%5===0)B(u+b*.18,y+1.11,D-.87,b*.39,1.54,.025,[0xc4c1b2,0xa1978c,0x82909d][hash%3]);
    if(s===1){B(u,y+.31,D+.43,b-.09,.29,.09,edge);for(let r=-3;r<=3;r++)B(u+b*r/7.4,y+.68,D+.43,.03,.53,.04,steel)}else B(u,y+.54,D+.43,b-.09,.61,.06,slab);B(u,y+.93,D+.43,b,.065,.084,steel);
    if(!j){let wide=k%3===0;B(u-b/2,H/2,D-.18,wide?.52:.21,H,1.53,wide?facade:edge);if(wide)B(u-b/2+.17,H/2,D+.68,.067,H,.087,0x777a77)}
    if(s===1){B(u+.29*b,y+.53,D-.18,.63,.56,.5,0xd8d4c9);B(u+.29*b,y+.53,D+.082,.51,.37,.024,0x706e69);if(hash%4===1)B(u-.63,y+1.45,D-.18,.52,.84,.046,[0x93bbc0,0xc8baa5,0x82494b][hash%3])}
   }
  }
  let E=frameAt(x,z,a+s*PI/2);E(0,H*.5,w*.5,h*.43,H,.28,facade);for(let j=0;j<f;j++)for(let k of [-1,1])E(k*.83,1.32+j*2.45,w*.5+.167,.89,1.38,.11,0x405563);
 }
 entrance(F,0,D+.37,5.18);F(0,3.66,D+2.19,5.45,.81,.24,edge);if(n==='桂苑16号楼')F.art('gui3',0,3.66,D+2.32,4.12,.76);else F.label(n,0,3.66,D+2.32,4.78,.71,'#324f69');
 for(let side of [-1,1]){F(side*2.3,1.61,D+2.39,.28,3.22,.41,facade);F(side*2.31,1.63,D+2.615,.077,1.23,.044,0xf2e4cb)}
}
function diningRenew(p){
 const {x,z,w,h,f,angle:a}=p,i=p.n.charCodeAt(0)-65,B=frameAt(x,z,a),V=h/2,W=0xeee4d4; p.halls=canteen[i];
 if(i===6){p.info+=' 目前只标示片区，未推定建筑外观。';return}
 if(i===4){for(let s of [-1,1]){for(let j=0;j<7;j++)B(s*(2.64+j*.17),1.55,V+.99,.068,3.06,.13,0x704735);B(s*1.47,1.05,V+1.15,.054,.69,.08,0xe2c9a7)}for(let j=-3;j<=3;j++)B(j,3.08,V+1.91,.31,.052,.21,0xffe1b3);B(0,.027,V+1.56,7.95,.055,2.94,0x9f9589);for(let s of [-1,1]){B(s*1.58,1.45,V+1.06,.092,2.89,.17,0xa8a69b);B(s*.12,1.23,V+1.14,.063,.62,.072,0xf0ddc6)}B(0,3.65,V+2.24,4.72,.82,.16,0x724c3c);p.top=8.6;p.front=22;grid(B,0,1.51,V+.62,5.92,2.92,6,2);B(0,3.23,V+1.14,7.65,.26,2.31,W);for(let s of [-1,1])B(s*3.58,1.62,V+2,.22,3.24,.22,W);B.label('教工餐厅',0,3.67,V+2.34,4.54,.68,'#70483c');return}
 if(i===2||i===3){dining7(p,i);foodFront(p,i);for(let k of [-1,1]){let u=k*(w/2-1.37);B(u,f*1.31,V+.19,1.31,2.62*f,.66,0xbd7957);for(let j=0;j<f;j++)B(u,j*2.62+1.48,V+.54,.67,1.44,.19,0x374853)}for(let k of [-1,1]){let E=frameAt(x,z,a+k*PI/2);for(let m=-1;m<=1;m++)E(m*h*.31,1.31*f,w*.5+.54,.39,2.62*f,.34,W);for(let j=0;j<f;j++)E(0,2.62*j+2.23,w*.5+.51,h-.17,.085,.54,0x807769)}return}
 let H=f*2.66,R=[0xc48160,0xb3694c,0,0,0,0xb25642][i];p.top=H+1.28;p.front=V+17;B.solid(0,0,w,h,H);B(0,H/2,0,w-1,H,h-1,R);B(0,H+.18,0,w+.6,.38,h+.65,W);B(0,H+.4,0,w-.56,.12,h-.46,0x82898b);B(0,.025,V+3.28,spanWidth(i),.049,6.54,0xb7afa0);
 function spanWidth(i){return i===1?18:12}
 for(let t of [-1,1]){B(t*w*.28,H+.96,-h*.28,6.8,1.19,4.4,W);B(t*w*.28,H+1.59,-h*.28,7.15,.18,4.77,0x9c958d)}
 for(let k=0;k<4;k++){let T=frameAt(x,z,a+k*PI/2),v=(k%2?w:h)*.5,L=k%2?h:w,N=Math.round(L/(i===1?4.65:5.54)),b=L/N;
  for(let j=0;j<f;j++){let y=j*2.66;T(0,y+2.56,v,L+.46,.24,1.05,W);
   for(let m=0;m<N;m++){let u=(m+.5)*b-L/2;grid(T,u,y+1.38,v-.38,b-.53,j?1.61:2.24,4,1);T(u,y+1.83,v-.14,b-.53,.062,.096,W);
    if(j===0){T(u,y+.63,v-.164,b-.57,.089,.06,0xb7b3a8);for(let q of [-1,1])T(u+.16*q,1.31,v-.104,.055,.61,.047,0xddded7)}
    if(j>0&&i===0){T(u,y+.48,v-.06,b-.22,.48,.41,R);T(u,y+.791,v+.21,b-.22,.081,.34,W)}T(u,y+2.25,v-.1,b-.39,.102,.81,0xbab7af);if(!j)T(u-b/2,H/2,v,.37,H,.88,i===1?W:R)}
  }
  if(i===5){T(0,H+.82,v-.14,L,.82,.28,R);for(let j=-1;j<=1;j++)T(j*L*.37,H/2,v+.25,1.28,H,.7,W)}
 }
 if(i<2){foodFront(p,i);return}
 if(i===5){for(let s of [-1,1]){for(let m=0;m<4;m++){let u=s*(7.38+4.56*m);B(u,1.46,V+2,.33,2.92,.38,W);B(u,2.94,V+1.23,4.64,.2,2.51,W);for(let k=-2;k<=2;k++)B(u+.72*k,3.12,V+1.33,.069,.17,2.67,0x67483e)}B(s*8.02,.37,V+3.09,4.8,.66,1.65,0xafa59a);for(let j=0;j<7;j++)B(s*(6.16+.61*j),.89,V+3.07,.71,.51,1.33,0x50703b)}}let span=10.2;entrance(B,0,V+.28,span);B(0,3.77,V+1.93,span+.32,.95,.49,W);B.label(p.halls[0],0,3.77,V+2.2,6.32,.91,'#783f32');
 
 for(let m of [-1,1]){B(m*span*.41,1.61,V+2.23,.54,3.22,.55,R);B(m*span*.41,1.64,V+2.52,.27,1.63,.051,0xeee5ce)}
 
}
// Body shell lofted across transverse sections. One shared mesh per body/paint combination.
function motorPool(path){
 const palette=[0xf3f1ea,0x48505a,0x93a1ad,0x22262c,0x6a2430,0xced2cf,0xeae7d8],lanes=lifeData.cars.map((p,i)=>({line:path(p),i,phase:(i*.618+.25)%1,x:p[0][0],z:p[0][1]}));
 function buildVehicle(color,id,simple=false){
  const suv=id%2,H=suv?1.72:1.45,P=[],C=[],v=new T.Vector3(),rgb=new T.Color(),o=new T.Object3D();
  function vert(x,y,z,c){P.push(x,y,z);rgb.setHex(c);C.push(rgb.r,rgb.g,rgb.b)}
  function part(g,x,y,z,w,h,d,c,a=0,rx=0,ry=0){o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,a);o.updateMatrix();for(let i=0;i<g.index.count;i++){v.fromBufferAttribute(g.attributes.position,g.index.getX(i)).applyMatrix4(o.matrix);vert(v.x,v.y,v.z,c)}}
  const box=new T.BoxGeometry(),wheel=new T.CylinderGeometry(.5,.5,1,simple?10:22),black=0x181b1d;
  function shell(rows,c){let prev;for(let [z,w,b,y] of rows){let ring=[[-w,b,z],[-w,y-.09,z],[-w*.86,y,z],[w*.86,y,z],[w,y-.09,z],[w,b,z]];if(prev)for(let j=0;j<6;j++){let k=(j+1)%6;for(let q of [prev[j],ring[j],prev[k],prev[k],ring[j],ring[k]])vert(...q,c)}prev=ring}}
  if(id===6){
   shell([[-3.82,.99,.39,2.61],[-3.71,1.07,.29,2.78],[3.28,1.07,.29,2.78],[3.74,.99,.41,2.48]],color);
   part(box,0,1.88,3.694,1.94,1.21,.16,0x223439);part(box,0,1.85,-3.84,1.87,.94,.07,0x2f4552);part(box,0,2.835,-.27,1.51,.19,2.18,0xb6b6ae);
   for(let s of [-1,1]){for(let i=0;i<7;i++)part(box,1.077*s,1.97,i*1.01-3.04,.046,1.06,.96,0x223b49);
    part(box,1.077*s,1.22,0,.05,.25,7.31,0x328878);part(box,1.077*s,.98,0,.047,.093,7.31,0xb58b3d);
    for(let t of [-2.32,2.26]){part(wheel,s*1.01,.421,t,.84,.24,.84,black,PI/2);part(wheel,s*1.14,.421,t,.51,.025,.51,0xbec5c5,PI/2)}
    part(box,.76*s,.91,3.76,.32,.16,.07,0xfff9ca);part(box,.87*s,.82,-3.855,.19,.45,.04,0xc52726);part(box,1.159*s,2.07,3.29,.19,.38,.14,black)}
  }else if(simple){
   shell([[-2.28,.78,.32,.91],[-2.16,.91,.24,1.01],[1.54,.91,.24,.94],[2.26,.81,.31,.79]],color);
   part(box,0,.57,0,1.56,.5,4.53,color);
   shell([[-(suv?2:1.77),.81,.89,1.02],[-1.24,.73,.89,H-.06],[.54,.71,.89,H-.06],[1.41,.78,.87,.98]],0x283b44);
   part(box,0,H-.055,-.35,1.32,.111,1.84,color);
   for(let s of [-1,1]){for(let z of [-1.43,1.43]){part(wheel,.835*s,.34,z,.68,.204,.68,black,PI/2);part(wheel,.94*s,.34,z,.41,.02,.41,0xb7baba,PI/2)}
    part(box,.61*s,.68,2.26,.34,.11,.038,0xfffadd);part(box,.61*s,.76,-2.28,.33,.14,.04,0xbb2421)}
  }else{
  campusCar(suv,H,color,vert,part,box,wheel,black);
  }let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();let m=new T.InstancedMesh(g,new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:46}),100);m.userData.motor=id===6?"客车":suv?"SUV":"轿车";m.frustumCulled=false;m.count=0;scene.add(m);return m
 }
 const paint=palette.map((c,i)=>buildVehicle(c,i)),distant=palette.slice(0,6).map((c,i)=>buildVehicle(c,i,true));
 for(let i=0;i<6;i++){
  const objects=parkedFleet.filter(p=>p[3]===i);if(!objects.length)continue;
  const fleet=new T.InstancedMesh(paint[i].geometry,paint[i].material,objects.length),o=new T.Object3D();
  for(let [k,[x,z,a]] of objects.entries()){o.position.set(x,.117,z);o.rotation.y=a;o.updateMatrix();fleet.setMatrixAt(k,o.matrix)}fleet.userData.motor=paint[i].userData.motor;fleet.castShadow=true;fleet.receiveShadow=true;scene.add(fleet)
 }
 let shade=new T.InstancedMesh(new T.CircleGeometry(.5,20),new T.MeshBasicMaterial({color:0x161919,transparent:true,opacity:.32,depthWrite:false}),500);shade.frustumCulled=false;shade.count=0;scene.add(shade);
 let obj=new T.Object3D(),last=null;
 // Keep independent distance/speed per vehicle. Do not advance through a slower
 // rider, hide the car, then respawn it in front of the rider.
 // Some short map traces describe the same pavement as a longer carriageway
 // but cut diagonally into its opposing lane. Do not spawn a second stream there.
 const samples=new Map();
 function duplicate({line}){
  let shared=0,n=0;
  for(let t=1;t<line.length;t+=4){let [x,z,a]=line.at(t);n++;
   const key=Math.floor(x/12)*1000+Math.floor(z/12);
   if([0,1,-1,1000,999,1001,-1000,-999,-1001].some(k=>samples.get(key+k)?.some(([u,v,b])=>Math.cos(a-b)>.94&&Math.hypot(x-u,z-v)<4.6)))shared++;
  }
  if(shared>.62*n)return true;
  for(let t=1;t<line.length;t+=3){let q=line.at(t),key=Math.floor(q[0]/12)*1000+Math.floor(q[1]/12);if(!samples.has(key))samples.set(key,[]);samples.get(key).push(q)}return false;
 }
 const unique=lanes.slice().sort((a,b)=>b.line.length-a.line.length).filter(l=>!duplicate(l)).sort((a,b)=>a.i-b.i);
 const movers=unique.flatMap(({line,i,phase})=>{
  // Keep approach headways near three seconds at the new cruise speed.
  let count=Math.max(1,Math.floor(line.length/48));
  return Array.from({length:count},(_,j)=>{
   let u=(phase+j/count)%1*line.length,cruise=campusSpeeds.shuttle+.48+i%5*.48;
   let coach=line.length>135&&j===1&&[5,6,17,18,23].includes(i);
   return {line,i,j,u,cruise,speed:cruise,coach,half:coach?3.96:2.36,width:coach?1.15:.98};
  })
 });
 return function(t,low,show,buses){let changed=shade.count>0;for(let m of [...paint,...distant,shade])m.count=0;
  let dt=last===null?0:Math.min(.2,t-last);last=t;
  const fleet=campusLife.motors;fleet.length=0;
  if(show)for(let car of movers){let {line,i,j,coach,half,cruise}=car;if(low&&i%2)continue;
    let [X,Z,a]=line.at(car.u),dist=Math.hypot(X-cam.position.x,Z-cam.position.z);
    if(dist>(low?84:185)){car.u=(car.u+dt*cruise)%line.length;car.speed=cruise;continue}
    let limit=Math.min(cruise,Math.max(0,(car.mergeGap??Infinity)*1.85)),overlap=false;
    const check=(x,z,w,h,yaw,priority=false)=>{
     let dx=x-X,dz=z-Z;if(Math.abs(dx)>30||Math.abs(dz)>30)return;
     let front=dx*Math.sin(a)+dz*Math.cos(a),side=Math.abs(dx*Math.cos(a)-dz*Math.sin(a)),turn=Math.abs(Math.sin(a-yaw)),straight=Math.abs(Math.cos(a-yaw));
     // Hold cross traffic short of the passenger route, leaving a clear exit for vehicles already crossing.
     if(priority&&turn>.42){
      const lateral=dx*Math.cos(a)-dz*Math.sin(a),other=-lateral/Math.sin(yaw-a),crossing=front+other*Math.cos(yaw-a);
      const stop=half+(w+car.width*straight)/turn+.85;
      if(crossing>stop-.18&&other>0&&other<26&&crossing<24)limit=Math.min(limit,Math.max(0,(crossing-stop)*1.5));
     }
     if(side>car.width+w*straight+h*turn+.09)return;
     if(Math.cos(a-yaw)<-.89&&side>car.width+w+.05)return;
     // A vehicle already crossing must clear the junction. The approach yields;
     // treating the other's front corner as a stopped leader deadlocks both.
     if(turn>.42){
      const across=Math.abs(dx*Math.sin(yaw)+dz*Math.cos(yaw));
      if(across>h+car.width+.28)return;
      if(priority&&front>0&&side<car.width+w*straight+h*turn&&Math.abs(dx*Math.cos(yaw)-dz*Math.sin(yaw))<half*turn+car.width*straight+w&&front>half+w*turn+h*straight)return;
     }
     let gap=Math.abs(front)-half-h*straight-w*turn;
     if(gap<-.02)overlap=true;
     if(front>0)limit=Math.min(limit,Math.max(0,(gap-.82)*1.13));
    };
    for(let q of fleet)check(q.x,q.z,q.width,q.half,q.a);
    for(let b of buses)if(b.root.visible)check(b.root.position.x,b.root.position.z,.9,3.13,b.root.rotation.y,b.root===window.travelUI?.vehicle||b===window.travelUI?.follower);
    let rider=window.travelUI?.active;if(rider?.leg.mode===1)check(rider.x,rider.z,.41,1,rider.a,true);
    car.speed=Math.min(limit,car.speed+dt*4.4);car.u=(car.u+dt*car.speed)%line.length;
    if(car.u<half+.6||car.u>line.length-half-.6||overlap||shade.count>=shade.instanceMatrix.count)continue;
    [X,Z,a]=line.at(car.u);
    let m=coach?paint[6]:(Math.hypot(X-cam.position.x,Z-cam.position.z)>48?distant:paint)[(i+j)%6];if(m.count>=100)continue;Object.assign(car,{x:X,z:Z,a});fleet.push(car);obj.position.set(X,.042,Z);obj.rotation.set(0,a,0);obj.scale.setScalar(1);obj.updateMatrix();m.setMatrixAt(m.count++,obj.matrix);obj.position.y=.051;obj.rotation.set(-PI/2,a,0,'YXZ');obj.scale.set(coach?2.55:2.21,coach?8.05:4.86,1);obj.updateMatrix();shade.setMatrixAt(shade.count++,obj.matrix)
   }
  for(let m of [...paint,...distant,shade])if(m.count)m.instanceMatrix.needsUpdate=true;return changed||shade.count>0}
}
function animateWater(){
 const mat=pondMat;mat.uniforms.night=campusLighting.night;mat.uniforms.phase={value:0};mat.fragmentShader=`uniform sampler2D image;uniform float phase,ready,night;varying vec4 clip;varying vec3 wc;
 float rip(vec2 p){return sin(5.3*p.x+2.7*p.y+phase*1.55+sin(1.78*p.y+phase))+.52*sin(14.9*p.y-4.2*p.x-phase*2.2)+.23*sin(29.*p.x+8.*p.y-phase*3.8);}
 void main(){vec2 p=wc.xz;float d=distance(cameraPosition,wc);float a=rip(p),b=rip(p.yx*.81);vec3 n=normalize(vec3(.064*a,1.,.047*b));vec3 eye=normalize(cameraPosition-wc);float fres=pow(1.-clamp(dot(n,eye),0.,1.),3.);
 vec2 st=vec2(.5,-.5)*clip.xy/clip.w+.5+vec2(a,b)*.0036;vec3 ref=texture2D(image,clamp(st,.002,.998)).rgb;
 vec3 col=mix(vec3(.026,.078,.052),vec3(.104,.191,.084),.48+.23*sin(.22*p.x+.15*p.y)+.19*sin(.13*p.y-.08*p.x));
 if(d<41.&&wc.y<.1){vec2 id=floor(p/8.);float r=fract(sin(dot(id,vec2(17.12,31.7)))*357.6);vec2 q=mod(p,8.)-4.;
 for(int i=0;i<3;i++){float f=float(i),t=phase*(.23+r*.11)+r*6.28+.4*f;vec2 dir=normalize(vec2(-2.45*sin(t),1.62*cos(t)));vec2 rel=q-vec2(2.45*cos(t),1.62*sin(t))*(.8+.11*f)+vec2(a,b)*.015;float u=dot(rel,dir),v=dot(rel,vec2(-dir.y,dir.x))+.038*sin(u*14.-phase*7.)*smoothstep(.0,.31,-u);float body=length(vec2(u*3.95,v*(12.-u*15.)));float tail=max(abs(u+.287)*14.,abs(v)/max(.003,(-u-.2)*.72));float fish=(1.-smoothstep(.78,1.,min(body,tail)))*(.61+.22*sin(phase*.93+f+id.x));float fin=1.-smoothstep(.72,1.,length(vec2((u-.02)*18.,(abs(v)-.095)*34.)));float eyeSpot=1.-smoothstep(.006,.015,length(vec2(u-.147,abs(v)-.044)));vec3 pigment=mix(vec3(.008,.02,.011),vec3(.85,.25,.029),step(.44,fract(r+f*.36)));pigment=mix(pigment,vec3(.83,.76,.58),.52*smoothstep(.46,.85,sin(31.*u+v*13.+r*12.)));col=mix(col,pigment*(1.-.93*eyeSpot),max(fish,.34*fin));}}
 col*=mix(vec3(1.),vec3(.06,.094,.19),night);col=mix(col,ref,ready*(.08+.44*fres));col+=.006*a+.004*b+.28*(1.-night)*pow(max(dot(reflect(-eye,n),normalize(vec3(-.5,.78,.39))),0.),185.);gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`;
 for(let path of lifeData.rivers){let shape=new T.Shape(path.map(([x,z])=>new T.Vector2(x,-z)));let water=mesh(new T.ShapeGeometry(shape),mat,0,.019,0);water.rotation.x=-PI/2;water.name='溪源江及河西水面';ponds.push(water)}
}
let dialTexture;
function clockFace(){return dialTexture??=tile(2048,2048,c=>{c.translate(1024,1024);c.fillStyle='#dedbd0';c.fillRect(-1024,-1024,2048,2048);c.fillStyle=c.strokeStyle='#302f32';for(let r of [960,935,685,85]){c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.lineWidth=18;c.stroke()}for(let i=0;i<60;i++){c.fillRect(-8,-930,16,i%5?60:105);c.rotate(Math.PI/30)}c.textAlign='center';c.textBaseline='middle';c.font='bold 168px Georgia';for(let i=1;i<=12;i++)c.fillText(i,764*Math.sin(i*PI/6),-764*Math.cos(i*PI/6));for(let [a,l] of [[-1.04,574],[1.92,847]]){c.save();c.rotate(a);c.fillRect(-29,-l,58,l+140);c.restore()}})}
// Re-typeset only readable inscriptions. Keep calligraphy/stamps as source pixels.
const inscriptionMaps=new Map();
function renewedSkin(key){
 const title={screen5:['服务国家战略需求','全力推动“双一流”建设实现新跨越'],east5:['东','门'],arch5:['南 门'],mediaName:[...'传播学院'],xuName:[...'创新创业园'],huaEntry:['花 香 园 餐 厅'],cuiEntry:['翠竹园美食餐厅'],lakeName:['星 雨 湖'],gui3:['桂苑15-16'],oldPlaque:['堂學範師建福']};
 if(inscriptionMaps.has(key))return inscriptionMaps.get(key);
 const src=loadSkin(key);if(!title[key]&&!['gate','lib','ad','cc','food','rock5','script5','crest5','leadInk','xhInk','xhRoof','peach8','sports8','carbon','earth','earthWall','carbonWall','cui3','baosign','plinth','adminSign'].includes(key))return src;
 const rebuild=()=>{const img=src.image;if(!img?.width)return;const k=2048/Math.max(img.width,img.height),w=Math.round(img.width*k),h=Math.round(img.height*k),t=tile(w,h,g=>{
   g.imageSmoothingQuality='high';g.drawImage(img,0,0,w,h);
   const words=title[key];if(!words)return;
   const led=key==='screen5',entry=key.endsWith('Entry');let x=entry?w*.15:0;let width=entry?w*.76:w;
   g.clearRect(x,0,width,h);g.fillStyle=led?'#2c2831':key==='mediaName'?'transparent':key==='xuName'?'#804b42':key==='lakeName'?'#938c71':'#e7e1da';g.fillRect(x,0,width,h);
   g.textAlign='center';g.textBaseline='middle';g.font=`bold ${Math.min(h/words.length*.78,width/Math.max(...words.map(t=>t.length))*.94)}px ${led?'Microsoft YaHei':'KaiTi'},serif`;
   g.fillStyle=led?'#ff6443':entry?'#a02b25':key==='mediaName'?'#c79a54':key==='xuName'?'#ece3d6':'#253445';if(led){g.shadowColor='#fa302d';g.shadowBlur=9}
   words.forEach((line,i)=>g.fillText(line,x+width*.5,h*(i+.52)/words.length,width*.96));
  });return t};fineType.addSource(src,rebuild);inscriptionMaps.set(key,src);return src
}
function facadeClear(x,z){if((x>325&&x<371&&z>396&&z<423)||(x>356&&x<400&&z>641&&z<666||x>375&&x<383&&z>661&&z<675||x>397&&x<412&&z>655&&z<661)||inLotus(x,z)||clearSports(x,z)||Math.hypot(x-458,z-380)<11||(x>281&&x<308&&z>1418&&z<1442)||Math.hypot(x-832,z-1088)<6||Math.abs(x-527)<23&&z>510&&z<534||Math.abs(x-345)<22&&z>481&&z<501||Math.hypot(x-824,z-1570)<11||Math.hypot(x-194,z-1456)<18)return true;
 if((x-629)**2+(z-1465)**2<155||(x-475)**2+(z-1199)**2<23||Math.abs(x-554)<12&&Math.abs(z-588)<5)return true;
 return places.some(p=>{if(p.g!=='食堂'&&p.ty!=='dorm')return false;const dx=x-p.x,dz=z-p.z;if(Math.abs(dx)+Math.abs(dz)>68)return false;const c=Math.cos(p.angle),s=Math.sin(p.angle),u=dx*c-dz*s,v=dx*s+dz*c-p.h/2;return v>=-.3&&v<(p.g==='食堂'?16:8)&&Math.abs(u-(p.n[0]==='C'?8:0))<(p.g==='食堂'?11:4)})
}
function publicViews(){
 for(let p of places){let {n,x,z,h,angle:a}=p;if(p.ty!=='dorm'&&p.g!=='食堂'&&n!=='音乐厅'||n[0]==='G')continue;
  let F=frameAt(x,z,a),offset=n[0]==='C'?10:0;let dist=n[0]==='A'?28:n[0]==='B'?21:p.g==='食堂'?14:p.ty==='dorm'?11:9;
  tries:for(let d of [dist,dist-3,dist+2,7,5])outer:for(let u of [-2,0,2,-4,4]){let [X,Z]=F.at(offset+u,h*.5+d);if(blocked(X,Z)||inCycleBay(X,Z)||footways.trees.some(([x,z])=>Math.hypot(X-x,Z-z)<1.25))continue;
   for(let i=1;i<d-2;i++){let [tx,tz]=F.at(offset+u*(1-i/d),h*.5+d-i);if(blocked(tx,tz))continue outer}
   photoViews[n]=[X,Z,a+Math.atan2(u,d),p.ty==='dorm'?-.39:n==='音乐厅'?-.18:-.205];break tries}
 }
}

