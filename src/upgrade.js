// Keep the originally traced strokes, including counters. World-space extrusion is independent of screen resolution.
function unionScript(F,a,x,y,z,w,h,roof){
 const shapes=[];for(let rings of unionGlyphs){let paths=rings.map(r=>r.map(([u,v])=>new T.Vector2((u-.5)*w,(.5-v)*h))),s=new T.Shape(paths[0]);for(let q of paths.slice(1))s.holes.push(new T.Path(q));shapes.push(s)}
 const color=roof?0xff3923:0x9b1716,[X,Z]=F.at(x,z),m=mesh(new T.ExtrudeGeometry(shapes,{depth:roof?.24:.1,bevelThickness:.009,bevelSize:.008,bevelSegments:1}),[new T.MeshPhongMaterial({color,emissive:roof?0x8f1804:0x440505}),new T.MeshLambertMaterial({color:0x862119})],X,y,Z);m.rotation.y=a;m.name='福建师范大学协和学院';
}
// Capture only the objects emitted by the architectural passes, before GPU batching.
function architecture(fn){
 const first=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,(v.pos||v).length]));
 const start=first(groups),wall=first(walls),i=scene.children.length,j=signs.length,k=solid.length,H=1.18;
 fn();for(let [key,rows] of Object.entries(groups))for(let n=start[key]||0;n<rows.length;n++){
  const v=rows[n];if(v[1]+v[4]/2<.31||['bush','tree'].includes(key))continue;v[1]*=H;v[4]*=H;
 }
 for(let [key,{pos}] of Object.entries(walls))for(let n=(wall[key]||0)+1;n<pos.length;n+=3)pos[n]*=H;
 for(let v of signs.slice(j)){v[2]*=H;v[5]*=H}for(let v of solid.slice(k))v[5]*=H;
 for(let m of scene.children.slice(i)){m.updateMatrix();m.matrix.premultiply(new T.Matrix4().makeScale(1,H,1));m.matrix.decompose(m.position,m.quaternion,m.scale);m.matrixAutoUpdate=false}
}
function redSchool(p){let {x,z,w,h,angle:a,f}=p,F=frameAt(x,z,a),H=f*2.83,R=0x9d3b30;p.top=H+1;p.info='依据圈图调整为红色楼体；门窗和立面比例为示意。';F.solid(0,0,w,h,H);F(0,H/2,0,w,H,h,R);
 for(let i=0;i<4;i++){let B=frameAt(x,z,a+i*PI/2),v=(i%2?w:h)/2,L=i%2?h:w,n=i%2?2:13,d=L/n;
 for(let j=0;j<n;j++){let u=(j+.5)*d-L/2;B(u-d/2+.2,H/2,v+.17,.42,H,.49,0x872e25);
 for(let l=0;l<f;l++){if(!l&&i===0&&Math.abs(u)<5)continue;grid(B,u,l*2.83+1.54,v+.12,d-.99,1.84,4,2);B(u,l*2.83+.56,v+.28,d-.72,.12,.4,0xc38b72)}}B(0,H+.22,v,L+.45,.59,.52,R)}
 F(0,H+.04,0,w,.09,h,0x847572);F(0,.017,h/2+12.8,4.3,.031,25.6,0xb8ada1);for(let s of [-1,1]){F(2.26*s,.042,h/2+12.8,.19,.079,25.6,0x998d80);for(let j=1;j<8;j++)F(0,.034,h/2+3.12*j,4.28,.004,.025,0x8b857b)}entrance(F,0,h/2+.16,11);F.label(p.n,0,3.85,h/2+1.55,5.7,.94,'#8a3023');facadeView(p,F,0,26,a,-.26)
}
function storefront(B,x,v,t,color,w=8,y=2.86){B(x,y,v,w,1.04,.36,0x403d35);B.label(t,x,y,v+.192,w-.08,.95,color);for(let k of [-1,1])B(x+k*w*.47,y-.6,v+.21,.085,.12,.22,0xffedc7)}
function foodFront(p,i){let {x,z,w,h,angle:a,f}=p,F=frameAt(x,z,a),v=h/2,W=0xf5f2e9,D=0x414647;
 if(i===0){let H=f*2.66;F(0,.053,v+3.23,w,.1,6.56,0xbdb8af);
 for(let j=0;j<=5;j++){let u=(j/5-.5)*(w-1.65);F(u,H/2,v+5.58,j&&j<5?.69:1.42,H,1.36,W);F(u,.67,v+5.58,1.45,1.34,1.49,0xcfcac2);F(u,H-.23,v+3.04,.6,.56,6.96,W)}
 F(0,H+.1,v+5.63,w,.54,1.29,W);for(let j=0;j<16;j++)F(0,H-.24,v+.28+j*.35,w,.13,.143,D);
 for(let j=1;j<=3;j++){let y=j*2.66;F(0,y,v+1.58,w,.22,3.71,W);F(0,y+.87,v+3.4,w,.074,.09,D);for(let k=-43;k<=43;k++)F(k*.47,y+.46,v+3.4,.034,.81,.034,D)}
 for(let k=0;k<19;k++){let u=-17.9+k*.38;F(u,.07*(k+1),v+4.25,.394,.14*(k+1),1.63,0xcec7b6);F(u,.14*(k+1)+.39,v+5,.049,.8,.051,D)}lineLocal(F,-17.9,.93,v+5,-11.06,3.46,v+5,.073,D);
 storefront(F,0,v+.72,'嘉树园餐厅','#514544',7,2.07);storefront(F,0,v+.69,'桃李园餐厅','#79513b',7,4.77);F.art('peach8',4.45,4.02,v+.69,1.13,1.48);p.info+=' 白色通高柱廊、顶棚格栅与分层门厅参照补充照片。';
 }else if(i===1){for(let j=-7;j<=7;j++)F(j*4.76,2.68,v+1.68,.35,5.36,.39,W);
 F(0,.012,v+6.85,w-.9,.023,13.8,0xc2b8a9);F(0,2.64,v+1.26,w,.2,3.21,W);F(0,5.45,v+1.25,w+.32,.35,3.87,W);
 for(let k=-7;k<=7;k++){let t=k*.113,B=frameAt(...F.at(-12+Math.sin(t)*9,v-4.3+Math.cos(t)*9),a+t);for(let j=0;j<2;j++){grid(B,0,1.28+j*2.66,0,1.04,2.44,1,2);B(0,2.46+j*2.66,.29,1.13,.47,.72,0x9d9888)}for(let y of [3,3.25,3.5])B(0,y,.46,1.11,.058,.065,D);if(k%3===0)B.post(0,2.68,.24,.31,5.36,W)}
 storefront(F,-12,v+5.88,'千叶园餐厅','#b58619',8.86,2.37);storefront(F,-12,v+5.88,'溢香美食餐厅','#514e40',9.2,5.03);storefront(F,5,v+2.99,'文化街美食餐厅','#a33225',11.5,4.92);storefront(F,13,v+1.19,'KFC','#b31223',4.28,2.11);
 for(let j=0;j<19;j++){F(-4+j*.39,(j+1)*.07,v+4,.403,.14*(j+1),2.64,0xbfbbae);for(let s of [-1,1])F(-4+j*.39,(j+1)*.14+.41,v+4+s*1.27,.059,.84,.06,D)}for(let s of [-1,1])lineLocal(F,-4,.98,v+4+s*1.27,3.02,3.52,v+4+s*1.27,.096,0xb89764);
 }else if(i===3){storefront(F,9,v+.95,'百草园美食城','#293933',7.21,5.01);for(let k=-4;k<=4;k++)F(k*1.26,.143,v+3.95,1.24,.271,1.29,0xc1b9ab)}
}
const lotusOutline=[[527,1375],[537,1369],[577,1357],[583,1362],[589,1393],[599,1427],[606,1459],[604,1476],[610,1496],[586,1502],[582,1489],[560,1437],[545,1409]];
function inLotus(x,z){if(x<527||x>610||z<1357||z>1502)return false;let yes=false,prev=lotusOutline.at(-1);for(let [u,v] of lotusOutline){let [a,b]=prev;if((v>z)!=(b>z)&&x<(a-u)*(z-v)/(b-v)+u)yes=!yes;prev=[u,v]}return yes}
function lotusBed(){
 // Replace baked shadows left by the two removed footprints with low planting on the cleared plots.
 let fill=tile(512,128,g=>{g.fillStyle='#697e48';g.fillRect(0,0,512,128);let seed=84;for(let i=0;i<32000;i++){let r=()=>((seed=seed*16807%2147483647)/2147483647);g.fillStyle=i%2?'#d3c98425':'#142e1b44';g.fillRect(r()*512,r()*128,1+r()*4,2+r()*4)}});
 for(let [x,z,w,offset] of [[835.38,1622.7,80,0],[832.68,1574.64,76,-10]]){let B=frameAt(x,z,.26);for(let [u,L] of [[(-w*.5+offset-3)*.5,w*.5+offset-3],[(w*.5+offset+3)*.5,w*.5-offset-3]]){let [X,Z]=B.at(u,0),m=mesh(new T.PlaneGeometry(L,12.4),new T.MeshLambertMaterial({map:fill}),X,.011,Z);m.rotation.set(-PI/2,.26,0,'YXZ');m.receiveShadow=true;for(let j=0;j<L-2;j+=3.3){let [a,b]=B.at(u-L/2+1.7+j,Math.sin(j)*3);inst('bush',a,.44,b,1.24,.57,1.21,j%3>1.6?0x708747:0x405e36)}}}
let seed=919,r=()=>((seed=seed*16807%2147483647)/2147483647),tint=[0x568139,0x356633,0x759945,0x396e43];
 const geom=new T.CircleGeometry(1,12,.15,5.97);geom.rotateX(-PI/2);let leaves=new T.InstancedMesh(geom,new T.MeshLambertMaterial({side:T.DoubleSide}),8500),o=new T.Object3D(),c=new T.Color();leaves.count=0;scene.add(leaves);
 for(let n=0;n<680;n++){let u=527+84*r(),v=1357+145*r();if(!inLotus(u,v))continue;
 for(let k=0;k<21;k++){let x=u+8*r()-4,z=v+8*r()-4;if(!inLotus(x,z))continue;let h=.15+r()*.22,w=.19+r()*.29;o.position.set(x,h,z);o.scale.set(w,1,w*.88);o.rotation.set(r()*.24,r()*6.28,r()*.27,'YXZ');o.updateMatrix();leaves.setMatrixAt(leaves.count,o.matrix);leaves.setColorAt(leaves.count++,c.setHex(tint[k%4]));
 if(r()<.087){let y=h+.34;inst('box',x,y*.5,z,.021,y,.021,0x447234);for(let j=0;j<7;j++){let a=j*.898;inst('orb',x+.096*Math.cos(a),y,z-.096*Math.sin(a),.105,.145,.068,j%2?0xffbed5:0xe77794,a,.51)}inst('orb',x,y+.074,z,.075,.067,.075,0xf1c549)}}}
 photoViews['立诚楼南侧荷塘']=[594,1379,1.95,.18]
}
function lotusWater(){let sh=new T.Shape(lotusOutline.map(([x,z])=>new T.Vector2(x-575,1430-z))),m=mesh(new T.ShapeGeometry(sh),pondMat,575,.088,1430);m.rotation.x=-Pi2;ponds.push(m)}
const playAreas=[];
function clearSports(x,z){return playAreas.some(([X,Z,w,h,a])=>{let dx=x-X,dz=z-Z;return Math.abs(dx)<60&&Math.abs(dz)<70&&Math.abs(dx*Math.cos(a)-dz*Math.sin(a))<w/2+1.3&&Math.abs(dx*Math.sin(a)+dz*Math.cos(a))<h/2+1.3})}
function adjustViews(){
 for(let [name,x,z,a,u,v,yaw,pitch] of [['协和学院东门',288.36,1449.9,1.79,15,19,1.79,-.04],['行政楼',812.68,1056.4,.256,15,53,.55,-.42],['A · 嘉树园',344.52,457.92,0,4,42,.1,-.416],['B · 千叶园',527,502,0,-4,29,-.14,-.16],['文化街',450,385,2.06,0,12,2.06,-.125],['协和办公楼区',188.46,1433.16,.26,0,32,.26,-.48]]){
  const F=frameAt(x,z,a);for(let dx of [0,2,-2,4,-4,7,-7]){let [X,Z]=F.at(u+dx,v);if(blocked(X,Z))continue;photoViews[name]=[X,Z,yaw+Math.atan2(dx,v),pitch];break}
 }
}
