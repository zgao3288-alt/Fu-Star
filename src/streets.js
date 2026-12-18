// Raised walk surfaces. The same baked triangles drive rendering, foliage exclusions and pedestrian height.
const walkIndex=new Map(),cycleGroups=[];
function walkBin(x,z){return Math.floor(x/8)*1000+Math.floor(z/8)}
function indexWalk(){const v=paving[2];for(let i=0;i<v.length;i+=6){const [x,z,X,Z,u,w]=v.slice(i,i+6);for(let a=Math.floor(Math.min(x,X,u)/8);a<=Math.floor(Math.max(x,X,u)/8);a++)for(let b=Math.floor(Math.min(z,Z,w)/8);b<=Math.floor(Math.max(z,Z,w)/8);b++){let k=a*1000+b;if(!walkIndex.has(k))walkIndex.set(k,[]);walkIndex.get(k).push(i)}}}
function overWalk(x,z){const a=walkIndex.get(walkBin(x,z)),v=paving[2];if(!a)return false;for(let i of a){let x0=v[i],z0=v[i+1],x1=v[i+2],z1=v[i+3],x2=v[i+4],z2=v[i+5];let p=(x-x0)*(z1-z0)-(z-z0)*(x1-x0),q=(x-x1)*(z2-z1)-(z-z1)*(x2-x1),r=(x-x2)*(z0-z2)-(z-z2)*(x0-x2);if(p>=0&&q>=0&&r>=0||p<=0&&q<=0&&r<=0)return true}return false}
function inCycleBay(x,z,pad=0){return footways.lots.some(([X,Z,a])=>{let u=x-X,v=z-Z;return Math.abs(u)<10&&Math.abs(v)<10&&Math.abs(u*Math.cos(a)-v*Math.sin(a))<4.3+pad&&Math.abs(u*Math.sin(a)+v*Math.cos(a )+.22)<1.45+pad})}
function vergeClear(x,z,r=0){return overWalk(x,z)||inCycleBay(x,z,r>0?3.15:1.2)}
function walkLift(x,z){
 if(x>357&&x<412&&z>641&&z<676){let r=((x-379)/20)**2+((z-653)/11)**2;if(r<1)return r<.42?.21:.17;if(Math.abs(x-379)<2.55&&z>663||x>395&&Math.abs(z-658)<2.25)return .1}
 if(x>358.65&&x<367.8&&Math.abs(z-410)<3.97)return .08;
 return (overWalk(x,z)||inCycleBay(x,z))?.145:0}
function walkBrick(pale=false){return tile(768,768,g=>{let seed=195,r=()=>((seed=seed*16807%2147483647)/2147483647);g.fillStyle=pale?'#827e78':'#82665a';g.fillRect(0,0,768,768);for(let y=0;y<16;y++)for(let x=-1;x<8;x++){let u=x*96+(y%2)*48,v=y*48,k=Math.floor(23*r());g.fillStyle=pale?`rgb(${170+k},${166+k},${155+k})`:`rgb(${167+k},${91+k},${73+k})`;g.fillRect(u+1,v+1,94,46);g.fillStyle='#ffd8b446';g.fillRect(u+2,v+1,91,2);g.fillRect(u+1,v+2,2,43)}let img=g.getImageData(0,0,768,768);for(let i=0;i<img.data.length;i+=4){let v=(r()-.5)*33;for(let j=0;j<3;j++)img.data[i+j]+=v}g.putImageData(img,0,0)})}
function urbanWalk(){indexWalk();let pos=[],e=footways.edges;for(let i=0;i<e.length;i+=4){let [x,z,u,v]=e.slice(i,i+4);pos.push(x,-.01,z,x,.18,z,u,.18,v,x,-.01,z,u,.18,v,u,-.01,v)}
 function surface(data,c){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(data,3));g.computeVertexNormals();let map=null;if(c===0xe3b156){let uv=[];for(let j=0;j<data.length;j+=3){let x=data[j],z=data[j+2];uv.push((x*.9675-z*.2534)/1.44,(x*.2534+z*.9675)/1.44)}g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));map=tile(512,512,g=>{g.fillStyle='#8c6e48';g.fillRect(0,0,512,512);for(let j=0;j<4;j++)for(let k=0;k<4;k++){let x=j*128,z=k*128;g.fillStyle=['#dca954','#d6a858','#e2b567'][(j*k+j+k)%3];g.fillRect(x+2,z+2,124,124);for(let v=14;v<128;v+=24){g.fillStyle='#996e3373';g.fillRect(x+v,z+10,12,109);g.fillStyle='#f0cf81';g.fillRect(x+v,z+9,9,106)}}});c=0xffffff}mesh(g,new T.MeshLambertMaterial({color:c,map,side:T.DoubleSide}),0,0,0).receiveShadow=true}
 surface(pos,0xbfb4a7);pos=[];let q=footways.stripe;for(let i=0;i<q.length;i+=2)pos.push(q[i],.187,q[i+1]);surface(pos,0xe3b156);
 // Aligned tree wells; avoid a second row of trunks and limit geometry in distant views.
 for(let [i,[x,z,a]] of footways.trees.entries()){if(facadeClear(x,z))continue;let F=frameAt(x,z,a);F(0,.187,0,1.07,.028,1.07,0xbdb2a3);F(0,.206,0,.94,.024,.94,0x564d40);inst('trunk',x,1.97,z,.263,3.68,.263,0x604a36);if(i%4===0){F.post(.52,3.12,-.58,.115,5.94,0x525d65);F.post(.52,.56,-.58,.22,.79,0x49535a);F(-.26,6.05,-.58,1.66,.086,.11,0x73787b);F(-1.14,6,-.58,.67,.14,.31,0x686f75);campusLighting.lamps.push([...F.at(-1.14,-.58),a])}}
 cycleBays()
 for(let [i,tag] of [[0,'行政楼东侧'],[20,'理工楼群'],[71,'兰苑'],[94,'协和公寓']]){let [x,z,a]=footways.lots[i],F=frameAt(x,z,a),n='自行车停放区 · '+tag+'（示意）';places.push({n,x,z,w:8.4,h:2.4,angle:a,i:places.length,ty:'cycle',g:'景观',top:2,alias:'单车 共享单车 哈啰 美团 山地车 公路车 停车区 人行道',info:'街景示意点。停车区根据模型空地布置，非实际站点，不表示此处有车。'});photoViews[n]=[...F.at(-4,-5.3),a+Math.PI+.61,.12]}
}
// Each bicycle type is merged once. The four meshes reference a shared GPU geometry per type.
function cycleGeometry(type){const shared=type>=2,road=type===0,c=[0xb73b2b,0x344c39,0x159cdd,0xffc72b][type],dark=0x202527,metal=0x959e9c,paint=shared?0xf2f0df:c;
 let verts=[],colors=[],mat=new T.Matrix4(),q=new T.Quaternion(),up=new T.Vector3(0,1,0),tmp=new T.Vector3(),unit=new T.CylinderGeometry(1,1,1,6),cube=new T.BoxGeometry();
 function push(geo,mid,scale,color,rot){mat.compose(new T.Vector3(...mid),rot,new T.Vector3(...scale));const p=geo.attributes.position,idx=geo.index,col=new T.Color(color);for(let i=0;i<idx.count;i++){tmp.fromBufferAttribute(p,idx.getX(i)).applyMatrix4(mat);verts.push(tmp.x,tmp.y,tmp.z);colors.push(col.r,col.g,col.b)}}
 const box=(x,y,z,w,h,d,color)=>push(cube,[x,y,z],[w,h,d],color,new T.Quaternion());
 function tube(A,B,r,col){let v=new T.Vector3(...B).sub(new T.Vector3(...A)),l=v.length();push(unit,A.map((a,i)=>(a+B[i])/2),[r,l,r],col,q.setFromUnitVectors(up,v.normalize()))}
 let radius=shared?.308:.338,H=radius+(road?.018:.033),rear=[0,H,.51],front=[0,H,-.51],pedal=[0,.31,.095],saddle=[0,.86,.21],head=[0,.82,-.39];
 for(let [x,y,z] of [front,rear]){let rot=new T.Quaternion().setFromAxisAngle(up,Math.PI/2);push(new T.TorusGeometry(radius,road?.018:.033,6,24),[0,y,z],[1,1,1],dark,rot);push(new T.TorusGeometry(radius-.036,.012,4,24),[0,y,z],[1,1,1],shared?c:metal,rot);tube([-.066,y,z],[.066,y,z],.033,dark);for(let j=0;j<8;j++){let t=j*Math.PI/4;tube([0,y,z],[0,y+(radius-.034)*Math.sin(t),z+(radius-.034)*Math.cos(t)],.004,metal)}}
 tube(rear,pedal,.019,paint);tube(rear,saddle,.016,paint);tube(pedal,saddle,.025,paint);tube([0,.78,.193],saddle,.027,dark);tube(front,head,road?.019:.029,c);tube(head,[0,1,-.42],.019,metal);tube(pedal,[0,.71,-.42],shared?.045:.029,paint);if(!shared)tube([0,road?.82:.69,.17],head,.024,c);
 box(0,.9,.236,.17,.066,.241,dark);tube([-.29,1,-.42],[.29,1,-.42],.018,dark);
 for(let h of [-1,1]){let x=h*.24; tube([x,1,-.42],[x,road?.89:1,road?-.55:-.31],.023,dark);if(road)tube([x,.89,-.55],[x,.8,-.4],.021,dark);box(.136*h,.32+.098*h,.095,.11,.024,.081,dark)}
 if(shared){box(0,.744,.482,.19,.055,.35,c);box(0,.733,-.648,.34,.035,.235,dark);for(let j=-2;j<=2;j++)tube([j*.08,.74,-.755],[j*.089,.923,-.8],.008,dark);for(let k of [-1,1]){tube([k*.18,.92,-.8],[k*.18,.92,-.51],.011,dark);box(k*.038,.612,.51,.026,.22,.32,c)}box(0,.922,-.8,.38,.018,.02,dark);box(0,.84,-.796,.28,.096,.021,c)}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g
}
function cycleBays(){let geom=[0,1,2,3].map(cycleGeometry),material=new T.MeshLambertMaterial({vertexColors:true});
 let badge=fineType.paint(768,160,g=>{g.fillStyle='#20486a';g.fillRect(0,0,768,160);g.fillStyle='#fff';g.font='bold 89px Microsoft YaHei,sans-serif';g.textAlign='center';g.fillText('P   自行车停放区',384,114)});
 let logos=['哈啰单车','美团单车'].map((t,k)=>fineType.paint(384,112,g=>{g.fillStyle=k?'#ffc725':'#0e9ed9';g.fillRect(0,0,384,112);g.fillStyle=k?'#232323':'#fff';g.font='bold 77px Microsoft YaHei,sans-serif';g.textAlign='center';g.fillText(t,192,84)}));
 const mats=[badge,...logos].map(map=>new T.MeshBasicMaterial({map}));const plane=new T.PlaneGeometry();
 for(let [i,[x,z,a]] of footways.lots.entries()){
  let F=frameAt(x,z,a),group=new T.Group();group.position.set(x,0,z);group.rotation.y=a;scene.add(group);cycleGroups.push(group);
  campusLife.rack(F,i);F(0,.086,-.22,8.44,.18,2.884,0x887e74);F.solid(0,.02,8.14,1.83,1.31);for(let s of [-1,1])F(0,.19,s*1.05,8.17,.015,.049,0xf4e6c7);
  for(let k=-5;k<=5;k++)F(k*.81,.19,0,.04,.014,2.12,0xf4e6c7);
  F(-3.85,1.1,1.08,.055,1.9,.055,0x525b5c);
  function label(u,y,v,w,h,k,a=0){let m=new T.Mesh(plane,mats[k]);m.position.set(u,y,v);m.rotation.y=Math.PI+a;m.scale.set(w,h,1);group.add(m);fineType.register(m)}label(-3.85,2,1.02,1.69,.36,0);
  let batches=[[],[],[],[]];for(let j=0;j<10;j++){if(j>3&&(i*3+j*7)%11<2)continue;let k=[0,1,2,2,2,3,3,3,1,0][j<4?[0,1,2,5][(i+j)%4]:(j+i*3)%10],u=(j-4.5)*.81,v=.124*Math.cos(j+i),angle=.159*Math.sin(i*7+j*1.61);let m=new T.Matrix4().makeRotationY(angle);m.setPosition(u,.195,v);batches[k].push(m);if(k>1)label(u-.809*Math.sin(angle),1.035,v-.811*Math.cos(angle),.28,.094,k-1,angle)}
  for(let k=0;k<4;k++){let obj=new T.InstancedMesh(geom[k],material,batches[k].length);batches[k].forEach((m,j)=>obj.setMatrixAt(j,m));obj.castShadow=obj.receiveShadow=true;group.add(obj)}
 }
}
function cycleLOD(cam){for(let group of cycleGroups)group.visible=group.position.distanceToSquared(cam.position)<190*190}
