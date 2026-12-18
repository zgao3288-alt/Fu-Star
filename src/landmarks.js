// Geometry in local frames, +Z faces the street. Dimensions inferred from the site plan and photographs.
function landmarkClear(x,z){return Math.hypot(x-698,z-1026)<12||Math.hypot(x-635,z-1411)<10||Math.hypot(x-628,z-1418)<6||Math.hypot(x-197,z-1458)<16||Math.hypot(x-303,z-1444)<17||Math.hypot(x-287,z-1450)<18||Math.hypot(x-681,z-1458)<13||Math.hypot(x-244,z-666)<9||(x>229&&x<250&&z>650&&z<684)}
function extraCampus(p){
 if(p.n==='协和学院东门')xhGate(p);
 else if(p.n==='协和办公楼区')xhBlock(p);
 else if(p.n.includes('老子像'))sage(p);
 else if(p.n==='星雨湖畔石亭')pavilion(p);
 else if(p.n.startsWith('东门电子屏')){p.top=5.3;facadeView(p,frameAt(p.x,p.z,p.angle),0,17,p.angle,-.11)}
 else return false;return true
}
function lineLocal(F,x,y,z,X,Y,Z,d,c){link8(...F.at(x,z),y,...F.at(X,Z),Y,d,d,c)}
function rearLibrary(p,F){
 p.info='保留临鼎的弧窗正面，按总图扩展后馆。两馆间东侧的侧门和坐像可搜索「老子像」。后馆未拍到的立面为近似。';
 let W=0xd4cfc5,R=0xa45542,A=.256+PI/2,S=frameAt(...F.at(0,-13),A);
 F(0,9.95,-32.5,61,19.9,27,R);F.solid(0,-32.5,61,27,20);F(0,20,-32.5,62,.42,28,W);
 for(let r of [0,PI,PI/2,-PI/2]){let G=frameAt(...F.at(0,-32.5),.256+r),w=Math.abs(r)===PI/2?27:61,v=w===27?30.5:13.5,n=w===27?7:17;
  for(let j=0;j<n;j++){let u=(j-(n-1)/2)*3.22;G(u,10,v+.06,2.72,18.6,.16,0x344651);G(u,10,v+.17,.09,18.6,.09,0x98a7a9);for(let k=0;k<7;k++){G(u,k*2.68+.75,v+.19,2.88,.84,.4,R);G(u,k*2.68+1.18,v+.33,2.86,.08,.28,W)}}
  G(0,21.6,v,w+2,.36,3.8,0x777676);for(let k=1;k<w;k+=2.6)G(k-w/2,20.8,v,.22,1.46,1,W)
 }
 S(0,4.4,1,11.95,8.8,41,0x485159);S.solid(0,1,11.95,41,9);grid(S,0,3.7,21.62,11.58,7.28,10,4);
 for(let k=0;k<3;k++){let w=12-k*1.25,h=10-k*.76,v=24-k*.68;for(let s of [-1,1])S(s*(w-.63)/2,h/2,v,.63,h,1.7,W);S(0,h-.34,v,w,.73,1.7,W);S(0,h+.08,v,w,.07,1.75,0x827e77)}
 S(0,6.47,22,8.45,2.25,.36,0x212227);S.art(fineType.paint(1024,192,g=>{g.fillStyle='#e03d32';g.textAlign='center';g.font='bold 78px SimHei,sans-serif';g.fillText('热烈欢迎2026级新同学',512,125)}),0,6.46,22.22,8.22,1.69);
 for(let j=0;j<13;j++)S(0,1.07-.078*j,22.2+j*.58,11.94,2.1-.156*j,.61,0xc3b9ae);S(0,.068,33.1,12,.12,8.2,0xc7bfb1);
 for(let s of [-1,1]){S(s*5.2,.85,26,1,1.7,6,0xb9ab99);for(let j=0;j<6;j++)ball(...[S.at(s*5.2,23+j)[0],2.02,S.at(s*5.2,23+j)[1]],.58,.95,.61,0x315535)}
}
function sage(p){let F=frameAt(p.x,p.z,p.angle),C=0x36393c,D=0x242729,L=0x525454;p.top=3.9;p.alias='老子雕像 图书馆侧面';facadeView(p,F,-1.1,7.4,p.angle-.13,-.17);
 F(0,.055,2.97,9,.1,5.74,0xbab4aa);F(0,.39,0,5.8,.76,3.45,0xb3a591);F(0,.79,0,5.9,.12,3.55,0xd2c8b6);F.solid(0,0,5.8,3.45,4);
 function o(u,y,v,w,h,d,c=C){let [x,z]=F.at(u,v);inst('orb',x,y,z,w,h,d,c,p.angle)}
 function fold(pts,r,c){let curve=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q)));solid7(new T.TubeGeometry(curve,14,r,7,false),c,F,p.angle,0,0,0)}
 o(0,1.02,0,2.59,.24,1.42,D);o(-.78,1.96,-.23,1.23,1.27,.91);o(.61,1.55,.12,1.48,.7,.94);o(-1.56,1.67,.23,.68,.84,.78);o(.71,2.14,-.14,.82,.91,.81);o(1.76,1.24,.23,.76,.32,.46);o(-.97,3.19,.02,.43,.55,.43);o(-1.04,3.37,-.12,.46,.41,.42,D);o(-1.12,3.77,-.24,.21,.16,.2);o(-1.32,3.19,.31,.11,.093,.135,L);o(-.64,3.18,.24,.1,.164,.077);o(-1.19,3.29,.419,.105,.035,.036,D);
 for(let i=0;i<6;i++){let k=i*.076;fold([[-1.41,2.96-k,.46],[-1.92,2.46-k,.68],[-2.1,1.67-k,.42],[-1.72,1.21,.87]],.068,i%2?C:L);fold([[.45,2.8-k,.44],[.14,2.32-k,.77],[-.16,1.62-k,1.02],[.34,1.17,1.34]],.063,i%2?C:L)}
 o(-1.31,3.35,.327,.16,.048,.107,L);o(-1.33,3.15,.385,.115,.07,.094,C);o(-1.07,3.57,-.02,.415,.21,.39,C);
 for(let i=0;i<9;i++){let t=i*.085;fold([[-1.62,2.54-t,.49],[-1.1,2.3-t,1.01],[-.42,1.72-t*.7,1.16],[.58,1.34-t*.32,1.12],[1.54,1.18,.83]],.059,i%2?C:L);fold([[-.51+t,2.55,.58],[.34,2.91-t*.93,.69],[.97,2.76-t,.63],[1.73-t*.33,1.48,.65]],.066,i%3?C:L);fold([[-1.39+t*.63,3.09,.36],[-1.16+t*.61,2.78,.75],[-.83+t*.47,2.34,.88],[-.6+t*.29,2.12,.97]],.035,i%3?D:L)}
}
function lead9(p){p.angle=.256+PI;let F=frameAt(p.x,p.z,.256+PI),W=0xe2d8bb,R=0xa44b40;p.top=14.5;p.alias='历史楼 社会历史学院';p.info='按补充近照重做拱廊、玻璃栏板及蓝字楼牌。照片未覆盖的背面和开间数量为估算。';facadeView(p,F,-3,17,PI+.08,-.432);
 F(0,.061,12,30,.113,6.84,0xbeb5a7);F(0,6.52,-.8,46,13.04,12.35,R);F.solid(0,0,46,14,13);F(0,13.55,0,46.7,.46,14.8,W);F(0,13.86,0,47,.21,15,0xbcb39b);
 for(let s of [-1,1]){let G=frameAt(p.x,p.z,.256+PI+(s<0?PI:0));let v=s<0?7.04:5.47;
 for(let j=-5;j<=5;j++){let u=j*4,w=3.2;if(Math.abs(j)===1)continue;if(!j)w=10.95;
 for(let k=0;k<3;k++){let y=1.83+3.36*k;grid(G,u,y,v,w,2.72,j?4:12,3);G(u,y-1.46,6.24,w+.9,.54,1.78,R);if(k){G(u,y-.85,7.04,w,.94,.07,0x537986);for(let i=0;i<=Math.ceil(w);i++)G(u-w/2+w*i/Math.ceil(w),y-.83,7.12,.045,.93,.054,0x242f38);G(u,y-.38,7.12,w,.06,.07,0x292f37)}}
 G(u,11.7,6.99,w+.91,3.25,.34,W);grid(G,u,12.07,7.22,w,2.09,j?4:12,3);
 let sh=new T.Shape();sh.moveTo(-w/2,0);sh.quadraticCurveTo(0,1.28,w/2,0);sh.lineTo(w/2,1.27);sh.lineTo(-w/2,1.27);sh.closePath();solid7(new T.ExtrudeGeometry(sh,{depth:1.34,bevelEnabled:false}),R,G,.256+PI+(s<0?PI:0),u,9.01,5.67);
 for(let i=0;i<20;i++){let t=i/20,b=t+.05;lineLocal(G,u+w*(t-.5),9.01+2.56*t*(1-t),7.09,u+w*(b-.5),9.01+2.56*b*(1-b),7.09,.145,W)}
 }
 for(let j of [-22,-18,-14,-10,-6,6,10,14,18,22]){G(j,5.09,6.2,1.03,10.18,1.91,R);G(j,11.76,6.74,.87,3.42,1.26,W);G(j,10.08,7.13,1.14,.22,.68,W)}
 G(0,10.22,7.14,46,.23,.6,W);G(0,13.31,7.14,46.7,.21,.56,W);
 }
 F(0,11.04,7.44,11.21,1.76,.22,W);for(let u of [-3.42,0,3.42])F(u,11.05,7.59,1.53,1.42,.12,0xc4c5bf);F.art('leadInk',0,11.06,7.78,9.78,1.69);
 for(let k=0;k<6;k++)F(0,.51-.08*k,7.48+k*.41,40,1-.16*k,.44,0xbab2a4);for(let s of [-1,1]){railPhoto(F,s*11.8,.94,8,15);for(let k=0;k<5;k++)F(s*(4.3+k*3.75),1.48,8,.46,1.25,.51,W)}
}
function pavilion(p){let a=.256,F=frameAt(p.x,p.z,a),W=0xa59e90,D=0x41444b;p.top=6.9;p.alias='湖边亭子 十分旁边';facadeView(p,F,-4,13,a-.39,-.135);
 F(0,.07,2.77,12,.13,16.42,0xb5ac9f);for(let k=0;k<4;k++)F(0,.15+k*.15,0,8.4-.56*k,.16,8.4-.56*k,W);
 for(let j=0;j<4;j++){let G=frameAt(p.x,p.z,a+j*PI/2);G.post(2.75,2.36,2.75,.4,3.64,W);G.solid(2.75,2.75,.4,.4,4);for(let y of [.93,3.83,4.06])G(2.75,y,2.75,.63,.29,.63,W);G(0,4.14,2.75,6.48,.34,.43,D);if(j){G(0,1.23,2.71,5.14,.17,.48,W);for(let x of [-2,0,2])G(x,.97,2.71,.29,.52,.37,W)}
 // Curved eaves and individual tile ribs, evaluated on the same roof surface.
 function surface(t,r){return [t*(.94+3.24*r),6.4-3.59*r+1.62*r*r+.62*t**6*r**3,.94+3.24*r]}
 let pos=[];for(let k=-24;k<24;k++){let t=k/24,b=(k+1)/24;for(let i=0;i<10;i++){let r=i/10,s=r+.1,A=surface(t,r),B=surface(b,r),C=surface(b,s),H=surface(t,s);pos.push(...A,...B,...C,...A,...C,...H);lineLocal(G,...A,...H,.054,0x676b70)}lineLocal(G,...surface(t,1),...surface(b,1),.17,D)}
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.computeVertexNormals();solid7(geo,D,G,a+j*PI/2,0,0,0);
 for(let i=0;i<10;i++)lineLocal(G,...surface(1,i/10),...surface(1,(i+1)/10),.15,0x85827a);lineLocal(G,4.16,5.05,4.16,4.45,5.62,4.45,.14,D)
 }
 F(0,6.48,0,2.18,.21,2.18,0x696964);for(let k of [-1,1])for(let l of [-1,1])F.post(k*1.23,6.68,l*1.23,.18,.53,W);
 for(let i=-10;i<=10;i++){let t=i*.11,[x,z]=F.at(4.98*Math.sin(t),4.83*Math.cos(t));ball(x,.5,z,.52,.52,.53,i%2?0x476831:0x547438)}
}
function xhGate(p){let F=frameAt(p.x,p.z,1.79),W=0xc7bfb2,M=0x706662;p.top=5.1;p.info='依据两侧实拍及总图主入口，重建校名墙、校徽柱、门房与伸缩门。门体尺寸和开合程度为估计。';facadeView(p,F,3,25,1.81,-.033);
 F(0,.041,7,46,.074,24,0xbdb6af);F(16.6,1.43,0,18.7,2.86,1.08,0xafa398);F(16.6,2.92,0,18.9,.12,1.23,W);F.solid(16.6,0,18.7,1.1,3);
 for(let j=0;j<16;j++)F(7.4+j*1.2,1.43,.55,.012,2.86,.012,0x807670);unionScript(F,1.79,16.32,1.58,.59,16.87,2.24,false);
 F(6.58,2.36,-.15,2.39,4.72,1.52,M);F(6.14,2.04,.48,1.98,4.08,1.21,W);F.solid(6.45,0,2.69,1.89,4.9);F(6.15,1.95,1.13,.32,2.49,.12,0x936428);for(let k=0;k<2;k++){let [x,z]=F.at(6.15,1.23+.09*k);inst('orb',x,3.09,z,.5-.11*k,.49-.11*k,.093,k?0x734229:0xdca750,1.79)}
 for(let i=0;i<9;i++){let [x,z]=F.at(17.98+i,1.31);ball(x,.35,z,.78,.33,.66,0x375738)}
 F(-13,1.53,0,10.8,3.06,4.12,0x605753);F.solid(-13,0,10.8,4.12,3.51);F(-12.7,3.21,0,12.31,.29,5.76,W);F(-12.7,3.45,0,12.54,.19,5.85,M);
 for(let i=0;i<3;i++){let u=-16.64+3.58*i;F(u,1.62,2.2,3.43,3.24,.39,W);grid(F,u,1.62,2.45,2.94,2.69,5,2);if(i<2)for(let k=-5;k<=5;k++)for(let s of [-1,1])lineLocal(F,u+k*.23-.35*s,.31,2.62,u+k*.23+.35*s,2.94,2.62,.066,0x856355)}
 for(let s of [-1,1]){F(s*5.18,.93,0,.62,1.86,.71,M);for(let j=0;j<7;j++){let x=s*(5.28-j*.44);F(x,.77,0,.068,1.51,.39,0x96958f);for(let k of [-1,1])lineLocal(F,x,.77+k*.55,.13,x-s*.44,.77-k*.55,.13,.046,W)}}
}
function xhBlock(p){let a=.26,F=frameAt(p.x,p.z,a),R=0x734a43,W=0xddd6c2;p.top=24;p.info='院系办公楼按总图定位。临桥照片中的红瓦、窗格和屋顶字暂按此处展示，照片与楼号的对应尚未核实。';facadeView(p,F,6,36,a+.17,-.25);
 F(0,.039,17,4.6,.076,20,0xbdb3a6);F(0,6.4,0,46.4,12.8,14,R);F.solid(0,0,46.4,14,16);F(0,14.24,0,46,2.88,13.7,W);
 for(let r of [0,PI,PI/2,-PI/2]){let G=frameAt(p.x,p.z,a+r),n=Math.abs(r)===PI/2?6:22,v=n===6?23.21:7.01;
 for(let i=0;i<n;i++){let x=(i-(n-1)/2)*2.01;for(let y of [1.6,4.7,7.8,10.9,14.16]){let w=y>13?1.55:1.14;G(x,y,v,w,2.09,.17,0x292c30);G(x,y-.41,v+.1,w,.1,.08,0xb5a59a);G(x,y-.79,v+.11,w,.51,.12,0xd4cebc);G(x,y+.23,v+.1,.065,1.52,.08,0x7f7773)}}G(0,12.87,v,n*2.1,.17,.52,W)}
 for(let j=0;j<15;j++)F(0,15.72+j*.134,0,48.6-j*.54,.158,16-j*.82,j%2?0x9f392d:0xad4935);
 for(let j=-6;j<=6;j++){F(j*2.87,20.38,4.92,.073,6.75,.07,0x534341);lineLocal(F,j*2.87,23.63,4.92,j*2.87,17,-2,.068,0x534341)}for(let y=19.1;y<23.5;y+=1.04)F(0,y,4.92,38.76,.056,.08,0x534341);unionScript(F,a,0,21.54,5.02,39,4.31,true);
}
function southDetail(F,a){let W=0xd3cfc5;F(0,.015,17,56,.027,16,0xb8b6b2);for(let s of [-1,1]){let x=s*12.6;for(let k of [-1,0,1]){F(x+k*1.29,12.71,-7,.43,1.73,3.75,0x96938d);F(x+k*1.29,13.61,-7,.46,.12,3.78,W)}
 let G=frameAt(...F.at(x,-7),a+PI);for(let k of [-1,1]){G(k*1.58,10.71,1.78,.32,3.21,.27,W);for(let j=0;j<8;j++)lineLocal(G,k*j*.18,9.42+j*.17,1.78,k*(j+1)*.18,9.42+(j+1)*.17,1.78,.17,W)}
 for(let j of [-1,1])for(let t of [-1,1])lineLocal(F,x,10.76+t*1.21,-5.16,x+j*1.21,10.76,-5.16,.142,0x86827d);
 for(let k=-2;k<=2;k++){F(s*25.17+k*1.33,4.11,-4.39,1.21,.43,.27,W);F(s*25.17+k*1.33,2.01,-4.31,.138,4.01,.34,W)}
 }}
