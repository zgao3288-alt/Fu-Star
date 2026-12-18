// Measured against the site plan in model units. The unavailable rear elevations are simplified.
const photoViews={};
function photoFrontClear(x,z){let u=(x-749.52)*.96741-(z-980.64)*.25322,v=(x-749.52)*.25322+(z-980.64)*.96741;
 return (u>-22&&u<23&&v>4&&v<28)||(u>56&&u<85&&v>-12&&v<29)}
function facadeView(p,F,u,v,yaw,pitch){photoViews[p.n]=[...F.at(u,v),yaw,pitch]}
function railPhoto(F,x,y,z,w){let c=0xe2e3dd;for(let h of [.08,.86,1.02])F(x,y+h,z,w,.045,.054,c);let n=Math.ceil(w/.158);for(let i=0;i<=n;i++)F(x-w/2+i*w/n,y+.51,z,i%8?.022:.046,1.02,.04,c)}
function panelFace(F,u,y,v,w,h,color){F(u,y,v,w,h,.38,color);for(let j=.53;j<h;j+=.53)F(u,y-h/2+j,v+.193,w,.011,.01,0x5b2e2d);for(let j=1.06;j<w;j+=1.06)F(u-w/2+j,y,v+.193,.009,h,.01,0x733532)}
function memorial9(p){
 const a=.256+PI/2,F=frameAt(p.x,p.z,a),red=0x903f3b,white=0xe6e3da,under=0x643334;
 p.top=17.7;p.alias='索莱达 海外教育学院 研究生教学科研综合楼 Soledad Roa Duterte';facadeView(p,F,-17.4,39,a-.386,-.249);
 // Three wings, a continuous exterior corridor and a covered open stair court.
 for(let k of [-1,1]){
  let L=frameAt(...F.at(k*15,-3),a+k*PI/2);L(0,7.3,0,31,14.6,8,white);L.solid(0,0,31,8,14.6);
  for(let j=0;j<5;j++){let y=1.55+2.82*j;grid(L,0,y,4.08,29,2.16,29,2);L(0,y-1.14,4.26,29.4,.14,.61,0x887873);for(let u=-13;u<14;u+=2.92){L(u,y,4.24,.53,2.12,.14,0x383638);for(let i=-5;i<=5;i++)L(u,y+i*.166,4.33,.49,.02,.05,0x696567)}}
  F(k*18.3,8.56,15.51,1.44,17.12,8.67,red);panelFace(F,k*18.3,8.56,19.86,1.44,17.12,red);F.solid(k*18.3,15.51,1.44,8.67,17.12);
 }
 F(0,7,-15,22,14,8,red);F.solid(0,-15,22,8,14);for(let j=0;j<5;j++)grid(F,0,j*2.78+1.38,-10.96,21.3,1.98,19,2);
 F(-9.85,7.13,9.15,17,14.26,5,under);F.solid(-9.85,9.15,17,5,14.26);
 for(let j=0;j<5;j++){let y=3.23+j*2.71;grid(F,-10.1,y-1.34,11.74,14.86,2.27,12,2);F(-10.07,y-.17,14.4,15.5,.39,5.43,white);railPhoto(F,-10.07,y+.03,17.04,15.5);
  if(j<4){F(-19.39,y-.16,12.73,2.9,.35,2.68,white);railPhoto(F,-19.39,y+.02,14.04,2.9);railPhoto(frameAt(...F.at(-20.8,12.73),a-PI/2),0,y+.02,0,2.65)}
 }
 F(0,16.96,18.1,38,.77,3.69,red);F(0,16.96,11.5,38,.77,3.7,red);panelFace(F,0,16.94,19.94,38,1.03,red);
 for(let i=-5;i<=5;i++){F(i*3.48,16.94,14.8,.68,.76,3.12,red);for(let j=1;j<5&&i<5;j++)F(i*3.48+j*.69,17,14.8,.086,.166,3.14,white)}
 F(9.7,3.12,9.21,16,.38,14.45,0xb5afa1);railPhoto(F,12.9,3.32,16.34,8.42);
 for(let x of [-16,-9,-3,5.5,12.8,16.3])F.post(x,x<0?15.32:9.9,15.58,.39,x<0?2.62:13.57,white);
 // Projecting portrait volume: the stairs are beside it, not underneath the plaque.
 F(-1.51,8.73,17.73,10.61,10.47,7.26,red);panelFace(F,-1.51,8.73,21.42,10.61,10.47,0x8b3936);F.solid(-1.51,16.47,10.6,6.2,13.97);
 let glass=frameAt(...F.at(3.8,17.72),a+PI/2);grid(glass,0,8.4,.05,5.76,8.8,5,8);
 let face=texloader.load(badgePhoto,()=>dirty=true);face.colorSpace=T.SRGBColorSpace;face.anisotropy=8;F.art(face,-1.46,9.35,21.633,4.25,5.27);
 for(let x of [-5.32,2.36])F.post(x,1.78,20.21,.87,3.56,white);grid(F,-1.51,1.57,17.08,8.76,3.11,8,2);
 for(let i=0;i<23;i++){let h=(23-i)*3.31/23,z=16.59+i*.347;F(7.6,h/2,z,6.89,h,.36,0x92877d);for(let k of [-1,1])F(7.6+k*3.5,(h+.39)/2,z,.22,h+.39,.36,0xbab2a5)}
 F.solid(7.6,20.41,6.8,7.87,3.31);F(0,.05,25.21,38,.064,9.52,0xc9c3b9);for(let x=-17;x<18;x+=2.8)F.post(x,.232,29.25,.36,.39,0xa5a19b);
}
function techWing(p){
 let F=frameAt(p.x,p.z,.256),wall=0x995f4e,cap=0xd4cbbd;p.top=13.46;facadeView(p,F,-14,21,.39,-.23);
 F(0,4.72,0,50.76,9.44,12.42,wall);F.solid(0,0,50.76,12.42,12.8);F(4.6,11.03,0,41.56,3.18,12.42,wall);F(-24.68,11.03,0,1.4,3.18,12.42,wall);F(0,12.86,0,50.95,.62,12.68,cap);F(0,13.23,0,51.17,.14,12.92,0x867d76);railPhoto(F,-20.09,9.46,6.19,7.84);
 for(let k of [0,1]){let B=frameAt(p.x,p.z,.256+k*PI);for(let i=-7;i<=7;i++)for(let j=0;j<4;j++){
  if(j===3&&i*(k?-1:1)<-4)continue;
  let y=1.57+j*3.12,x=i*3.27;B(x,y,6.25,2.19,2.01,.14,0x2e323a);for(let t of [-1,1]){let shade=[0x4f5661,0x878383,0x666a71,0x434955][(i+9+j+(t+1))%4];B(x+.515*t,y-.181,6.334,.962,1.53,.045,shade);B(x,y+t*1.05,6.41,2.39,.116,.39,cap)}B(x,y+.52,6.344,2.07,.35,.04,0x62646a)
 }}grid(F,-5.77,1.73,6.47,5.23,2.88,6,2);
}
function shiHall(p){
 const a=.256-PI/2,F=frameAt(p.x,p.z,a),B=frameAt(749.52,980.64,.256),wall=0x945448,cream=0xe4d7bd;
 p.top=8.24;p.alias='施学共 施學共樓';photoViews[p.n]=[...B.at(-11.5,22),-.456,-.236];
 F(0,4,0,18,8,19,wall);F.solid(0,0,18,19,8);F(0,8.08,0,18.27,.27,19.34,0xaea49a);F(0,7.82,9.55,18.19,.11,.34,cream);
 for(let i=-3;i<=3;i++){grid(F,i*2.46,4.48,9.57,2.25,1.12,3,1);F(i*2.46,3.86,9.72,2.48,.13,.47,cream)}F(0,5.07,9.7,18.04,.13,.41,cream);
 for(let u of [-7,-2.32,2.32,7]){F(u,7.21,9.67,.73,.73,.19,cream);F(u,7.21,9.78,.59,.59,.08,0x8e7565);let [x,z]=F.at(u,9.86);inst('arch',x,7.21,z,.421,.421,.114,cream,a,PI/4)}
 Object.assign(letter9,shiLetters);[...'施学共楼'].forEach((ch,i)=>raised9(F,a,ch,(i-1.5)*1.49,6.09,9.66,1.24,1,.097,0xf2c16a,0x745028));
 // Quarter-circle portico linking the two perpendicular façades.
 const link=frameAt(...B.at(.25,6.21),.256);for(let j=0;j<32;j++){let theta=-(j+.5)*PI/64;let M=frameAt(...link.at(8.83*Math.sin(theta),8.83*Math.cos(theta)),.256+theta);M(0,3.94,0,.452,.77,.21,0x686569);M(0,3.83,-4.4,.446,.48,8.83,0x565358);for(let l=0;l<5;l++)M(0,.057*(5-l),1.45+l*.34,.56,.114*(5-l),.36,0xada294)}
 link(-4.46,.307,4.51,8.96,.61,9.02,0xbdb2a3);for(let j=0;j<6;j++){let t=(j+.35)*PI/11.5;link.post(-7.93*Math.cos(t),2,7.93*Math.sin(t),.56,3.89,cream)}
 for(let j=0;j<4;j++)B.post(-20+2.43*j,1.74,9,.145,3.48,0x665340);
}
