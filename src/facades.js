// Stable variation by bay. Geometry is emitted after architecture() has applied storey heights.
const campusLighting={night:{value:0},cloud:{value:0},lamps:[],open:0,bays:0};
const campusSpeeds={shuttle:50/3.6,bike:40/3.6};
function makeWalls(){
 const palettes={5:0xbe7256,6:0xaa5744,10:0xd5c9b4,12:0xc39a77,14:0xb46544};
 for(const [style,{pos,uv}] of Object.entries(walls)){
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.computeVertexNormals();
  if(style==='library'){libraryCladding(geo,uv);continue}
  const body=mesh(geo,new T.MeshLambertMaterial({color:palettes[style]||0xc87c61}),0,0,0);body.castShadow=body.receiveShadow=true;
  for(let i=0;i<pos.length;i+=18){
   const x=pos[i],z=pos[i+2],dx=pos[i+3]-x,dz=pos[i+5]-z,a=Math.atan2(-dz,dx),F=frameAt(x,z,a);
   const cols=uv[i/3*2+4],rows=uv[i/3*2+5],len=Math.hypot(dx,dz),span=len/cols,H=pos[i+7]/rows;
   const labs=style==14||style==12,trim=style==6?0xe5d8c5:0xd7d1c5;
   let seed=Math.floor((x*193+z*491)*37)+1;const random=()=>((seed=seed*16807%2147483647)/2147483647);
   for(let j=0;j<rows;j++){
    const y=H*(j+.545),h=H*(labs?.62:.595),w=span*(labs?.84:.716);
    if(j)F(len/2,j*H,.047,len,.105,.15,labs?trim:0xa56049);
    if(j&&labs)F(len/2,j*H+.09,.115,len,.085,.32,trim);
    for(let k=0;k<cols;k++){
     const u=(k+.5)*span,[X,Z]=F.at(u,.086),swing=random()<.245,side=random()>.5?1:-1;
     campusLighting.bays++;
     // The reveal stands proud of the brick plane. The sill casts a real shadow.
     F(u,y,.029,w+.135,h+.135,.092,trim);F(u,y-h/2-.049,.129,w+.24,.096,.35,trim);
     inst('bay',X,y,Z,w,h,.048,swing&&w>1.45?(side>0?0x344459:0x344450):0x3a505a,a);
     if(swing&&w>1.45){
      const angle=.29+random()*.52,bw=w*.303;
      const [sx,sz]=F.at(u+side*(w*.479-bw*Math.cos(angle)/2),.136+bw*Math.sin(angle)/2);
      inst('casement',sx,y-.105*h,sz,bw,h*.73,.035,0x526978,a+side*angle);campusLighting.open++;
     }
    }
   }
   if(len>13)for(let k=3;k<cols;k+=4)F(k*span,H*rows*.5,.075,.18,H*rows,.23,trim);
  }
 }
}
// One continuous masonry drum with mirrored colonnades. Only the documented front has lettering.
function music6(p){
 const {x,z,angle:a}=p,B=frameAt(x,z,a);p.top=11;p.front=33;
 p.info='音乐厅 · 两侧对称弧墙和柱廊依据校园照片及反馈调整，尺寸为示意。';
 for(const [y,d,h,c] of [[1.59,22,3.18,0x233239],[3.24,25.54,.33,stone],[5.54,25,4.54,0x9c564d],[7.91,25.84,.39,stone],[8.17,25.62,.15,slate],[8.31,24.88,.15,0x404d53]])inst('drum',x,y,z,d,h,d,c,a);
 for(let i=0;i<12;i++)inst('drum',x,8.45+i*.103,z,23.8-i*1.35,.12,23.8-i*1.35,slate,a);
 // Inscribed strips approximate the round footprint for the walk collision index.
 for(let j=-5;j<=5;j++){let v=j*2;B.solid(0,v,2*Math.sqrt(121-v*v),2,8.4)}
 for(let k=0;k<2;k++)for(let j=-6;j<=6;j++){
  const t=k*PI+j*PI/13,F=frameAt(...B.at(12.5*Math.sin(t),12.5*Math.cos(t)),a+t);
  F(0,1.64,-.44,.39,3.28,.61,stone);F(0,.23,-.44,.57,.46,.72,stone);
  if(Math.abs(j)>=3)grid(F,0,5.68,.035,1.17,2.11,2,2);
  F(0,1.62,-1.48,.088,3.05,.16,0xa5a49a);F.solid(0,-.44,.39,.61,3.2);
 }
 entrance(B,0,11,6.1);B.art(fineType.paint(768,192,c=>{c.font='bold 152px KaiTi,serif';c.fillStyle='#efd48a';c.textAlign='center';c.fillText('音 乐 厅',384,148,730)}),0,5.63,12.63,5.12,1.28);steps(B,10,13.22,4,.105);pavement(B,24,7,16.5);
}
// Recessed side galleries below the open eaves of the administration building.
function adminGallery(F,u,C,R){
 F(u,32,5.92,10.25,2.63,.25,R);grid(F,u,32,6.12,8.76,1.97,6,1);
 for(const y of [30.66,33.38])F(u,y,8.01,10.65,.29,3.97,C);
 for(let j=-2;j<=2;j++)F(u+j*2.47,32,9.54,j%2?.27:.35,2.62,.44,C);
 F(u,31.52,9.69,10.19,.085,.09,0x655e58);
 for(let j=-20;j<=20;j++)F(u+j*.246,31.13,9.68,.035,.73,.048,0x797269);
 F(u,34.57,6.64,10.11,2.29,.48,R);
 for(let j of [-1,1]){
  const x=u+Math.sign(u)*1.04+j*1.43;
  F(x,34.56,6.91,1.54,1.77,.17,C);grid(F,x,34.56,7.02,1.34,1.58,2,1);
  F(x,35.46,7.09,1.83,.09,.44,C);
 }
}
function adminCrown(B,C,R){
 // Keep the centre recessed under the canopy. Open air between independent supports on all four faces.
 B(0,31.99,0,35.8,2.78,11.54,R);B(0,34.56,0,38.43,2.33,13.18,R);
 B(0,35.78,0,39.44,.21,14.83,C);B(0,35.96,0,39.62,.13,14.92,0x8a796e);
 for(let s of [-1,1]){
  B(s*17.6,32,0,.28,2.77,18.75,R);
  for(let j=-2;j<=2;j++)B(s*19.06,32,j*4.54,.37,2.67,.38,C);
  for(let y of [30.66,33.38])B(s*18.54,y,0,2.36,.29,19.65,C);
  B(s*19.19,31.52,0,.09,.08,19,0x655e58);
  for(let j=-37;j<=37;j++)B(s*19.19,31.13,j*.253,.045,.73,.04,0x797269);
  for(let j=-1;j<=1;j++)B(s*18.83,36.64,j*3.06,.33,1.39,.35,C);
  for(let j of [-1,1]){
   B(s*15.39,36.24,j*6.65,6.48,.06,.07,0x716962);
   for(let k=0;k<18;k++)B(s*(12.38+.35*k),36.09,j*6.65,.035,.29,.05,0x746d63);
  }
 }
 adminRoof(B,C);
}
// Reuse the original style-5 canvas only for the two wings of 又玄图书馆.
function libraryCladding(geo,uv){
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 const map=tile(128,128,c=>{
  const fill=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  fill(0,0,128,128,'#d08263');
  for(let j=0;j<16;j++)fill(0,j*8,128,1,'#56261611');
  fill(14,15,100,84,'#fff1d9');fill(18,19,92,76,'#345064');
  fill(18,25,92,58,'#668a99');fill(18,29,35,52,'#9bb4bc');fill(18,79,92,16,'#426074');
  fill(62,19,4,77,'#e4e4d9');fill(18,40,92,4,'#e0e4dc');
  fill(0,0,128,8,'#12202833');fill(0,118,128,10,'#ffeed3');
 });
 const m=mesh(geo,new T.MeshLambertMaterial({map}),0,0,0);m.name='又玄图书馆 · 原版双翼';m.castShadow=m.receiveShadow=true;
}

// The aerial view in photos/ea72fe49169f2037a4.webp shows four pale ribs,
// a short raised middle ridge and two lower ridges. Local dimensions are estimates.
function adminRoof(B,C){
 const a=.256,base=37.61,slope=3.07,half=21.36,depth=10.36,edge=0xd4cbb9;
 // Open slots at each end of the soffit leave daylight between the outriggers.
 B(0,37.31,0,38.64,.34,depth*2,C);B(0,37.31,0,half*2,.34,15.26,C);
 B(0,37.33,0,22.42,.39,22.18,C);
 for(const s of [-1,1]){
  B(0,37.42,s*11.04,22.64,.39,.28,edge);
  B(s*half,37.41,0,.26,.35,depth*2+.24,C);
  for(const t of [-1,1]){
   B(s*16.35,37.41,t*depth,10.31,.35,.24,C);
   B(s*11.19,37.41,t*10.7,.21,.35,.77,C);
   for(let k=0;k<7;k++)B(s*20.29,37.33,t*(7.77+k*.412),2.08,.2,.123,C);
  }
 }
 const tileMap=tile(256,256,g=>{
  g.fillStyle='#474748';g.fillRect(0,0,256,256);
  for(let j=0;j<8;j++)for(let i=0;i<8;i++){
   const x=i*32,y=j*32,v=64+(13*i+29*j+i*j)%13;
   g.fillStyle=`rgb(${v},${v+1},${v+4})`;g.fillRect(x+1,y+1,30,29);
   g.fillStyle='#25262b';g.fillRect(x+1,y+1,5,31);g.fillRect(x+4,y+29,28,3);
   g.fillStyle='#737477';g.fillRect(x+6,y+1,3,29);g.fillRect(x+8,y+27,23,2);
  }
 });
 const pos=[],uv=[];
 function face(A,B,C,D){
  for(const p of [A,B,C,A,C,D]){pos.push(...p.slice(0,3));uv.push(p[3]/1.75,p[4]/2.2)}
 }
 const height=t=>slope*(.36*t+.64*t*t),width=t=>half-1.94-7.4*t,inner=t=>9.52-6.32*t;
 const point=(s,t,x,raised)=>[x,height(t)+(raised?.48*t:0),s*(depth-t*depth+(raised?.57*(1-t):0)),x,t*depth];
 const cuts=24;
 for(let j=0;j<cuts;j++){
  let t=j/cuts,q=(j+1)/cuts;
  for(const s of [-1,1]){
   face(point(s,t,-inner(t),true),point(s,t,inner(t),true),point(s,q,inner(q),true),point(s,q,-inner(q),true));
   for(const k of [-1,1]){
    const P=(v,mid,high=false)=>point(s,v,k*(mid?inner(v):width(v)),high);
    face(P(t,true),P(t,false),P(q,false),P(q,true));
    face(P(t,true),P(t,true,true),P(q,true,true),P(q,true));
    for(const mid of [false,true]){
     const A=P(t,mid,mid),D=P(q,mid,mid);
     const [x,z]=B.at((A[0]+D[0])/2,(A[2]+D[2])/2),dx=D[0]-A[0],dy=D[1]-A[1],dz=D[2]-A[2];
     inst('slope',x,base+(A[1]+D[1])/2+.064,z,mid?.235:.212,.164,Math.hypot(dx,dy,dz)+.044,edge,a+Math.atan2(dx,dz),-Math.atan2(dy,Math.hypot(dx,dz)));
    }
   }
   const side=(v,k)=>[s*width(v),height(v),k*depth*(1-v),k*depth*(1-v),v*7.4];
   face(side(t,-1),side(q,-1),side(q,1),side(t,1));
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
 const roof=solid7(g,0xffffff,B,a,0,base,0);roof.material.map=tileMap;roof.name='行政楼 · 灰瓦坡顶';
 B(0,base+slope+.66,0,6.66,.39,.43,C);
 for(const s of [-1,1]){
  B(s*7.67,base+slope+.16,0,9.15,.34,.39,edge);
  B(s*3.22,base+slope+.45,0,.24,.82,.48,C);
  B(s*12.16,base+slope+.23,0,.2,.49,.45,C);
 }
}
