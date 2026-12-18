// Coordinates from the public master plan (0.54 scene units / PDF point).
// East-facing entrance: sdyy.fjnu.edu.cn/15291/list.htm, flag campus outpatient photo.
function outpatient(p){
 const F=frameAt(p.x,p.z,p.angle),tileWhite=0xe3e5e3,base=0x666d73,steel=0xa1acb0;
 p.top=11.98;p.alias='福建师范大学医院 旗山校区门诊部 医务所';facadeView(p,F,1,30,p.angle+.04,-.23);
 function windows(B,u,v){for(let j=0;j<3;j++){
  let y=2.04+3.67*j;B(u,y,v,2.52,2.13,.115,steel);B(u,y,v+.07,2.38,1.98,.047,[0x4f626e,0x84959d,0x6a808f][j]);
  for(let t of [-1,0,1])B(u+t*.595,y,v+.106,.055,2,.051,tileWhite);B(u,y+.41,v+.11,2.4,.054,.052,tileWhite);B(u,y-1.09,v+.085,2.73,.105,.26,steel);
 }}
 for(let s of [-1,1]){
  let u=s*8.21;F.solid(u,0,7.58,31,11.3);F(u,5.6,0,7.58,11.2,31,tileWhite);F(u,1.83,0,7.68,3.66,31.11,base);
  F(u,11.29,0,8.26,.32,31.79,0xd3d6d5);F(u,11.53,0,7.85,.18,31.45,steel);
  for(let a of [0,PI]){let B=frameAt(p.x,p.z,p.angle+a);for(let k of [-1,1])windows(B,u+k*1.76,15.59)}
  let B=frameAt(p.x,p.z,p.angle+s*PI/2);for(let k=-4;k<=4;k++)windows(B,k*3.34,12.09);
  let C=frameAt(...F.at(u,0),p.angle-s*PI/2);for(let k of [-1,1])windows(C,k*13.19,3.88);
 }
 F.solid(0,0,8.85,20.8,9.8);F(0,4.86,0,8.85,9.72,20.8,base);F(0,9.83,0,9.29,.26,21.34,tileWhite);
 for(let a of [0,PI]){let B=frameAt(p.x,p.z,p.angle+a);grid(B,0,5.15,10.53,8.74,2.82,9,2);grid(B,0,8.17,10.53,8.74,2.54,12,3);
  for(let k of [-1,1])B(k*1.52,8.17,10.78,.28,2.66,.28,tileWhite);B(0,6.7,10.68,8.85,.29,.55,steel);grid(B,0,1.98,10.54,8.7,3.22,8,2)}
 F(0,.22,12.79,8.82,.44,4.9,0xb3b5b5);for(let j=0;j<3;j++)F(0,.069*(3-j),15.42+j*.34,5.86,.138*(3-j),.36,0xb6b7b4);
 F(0,3.62,13.41,8.9,.24,6.18,0x424f58);for(let k of [-1,1]){F(k*2.19,1.94,15.75,.17,3.53,.17,steel);F(k*3.57,1.65,10.83,1.68,.13,.04,0x3075a0)}
 for(let k=-4;k<=4;k++)F(k,3.77,13.41,.046,.07,6.2,steel);
 // Paved forecourt and approach to the existing kerb, without extending into traffic.
 F(0,.059,20.76,7.94,.11,9.21,0xc4c1b9);
 for(let k of [-1,1]){
  F(k*3.02,.105,16.87,.17,.2,3.22,0xa5a8a8);
  for(let j=0;j<4;j++)F(k*3.02,.59,15.55+j*.92,.055,.91,.055,steel);
  F(k*3.02,1.05,16.9,.069,.074,2.91,steel);
 }
 F.label('旗山校区门诊部',0,3.12,10.85,4.34,.53,'#205678');
}
function youthSquare(p){
 p.top=.44;p.alias='团广 翠竹园广场';let {x,z}=p;
 // Keep the north access lane and the bicycle rack east of the plaza clear.
 cyl(x,.111,z,40,.185,22,0xb99d89);cyl(x,.213,z,37.9,.024,20.5,0xe2d2bc);cyl(x,.231,z,26,.015,14.8,0xbca28b);cyl(x,.245,z,25,.015,14,0xd9c6af);
 box(379,.078,669,5.1,.149,12.8,0xcdbda7);box(403.5,.071,658,16,.131,4.5,0xcdbda7);
 for(let i=0;i<10;i++){
  let a=(i+.5)*PI/5;if(Math.sin(a)<-.32)continue;
  let F=frameAt(x+16*Math.cos(a),z+8.1*Math.sin(a),Math.atan2(-8.1*Math.cos(a),-16*Math.sin(a)));
  F(0,.31,0,5.4,.44,2.4,0xc1b4a2);F(0,.54,0,5.14,.06,2.12,0x544635);
  for(let j=-3;j<=3;j++){let [u,v]=F.at(j*.71,.26*Math.sin(i+j));ball(u,.77,v,1.27,.69,1.33,j%2?0x687e39:0x526a32)}
 }
}
// Supplemental wayfinding plates use plan names, not transcriptions of unverified inscriptions.
function tyPlate(p){return p.ty==='science'||['体育馆','雕塑楼','协和图书馆','协和实验中心 D2','协和实验中心 D3','协和实验中心 D4','协和实验中心 D5'].includes(p.n)}
function campusPlate(F,n,v,y,w){
 F(0,y,v,w+.21,.98,.16,0xd8cbb3);F.label(n,0,y,v+.096,w,.86,'#234854');
}
