// West gate, local +Z points out to the street; measurements are photographic estimates.
function westEntry(p){
 const a=1.5425-Math.PI,F=frameAt(p.x,p.z,a),blue=0x2255aa,steel=0x435879,white=0xe3e1d9,ink=0x242933,gold=0xdfad39;
 p.angle=a;p.top=4.6;p.info='按补充的校外近照与全景重建。灰石墙上的校名和「西门」由原图校正提取。伸缩门留出漫游通道，开度、车辆和尺度为示意。';facadeView(p,F,-3.13,12.56,a-.224,-.092);
 const rod=(...args)=>lineLocal(F,...args);
 // Granite piers and raised, UV-matched photographic lettering.
 const u=-7.73,w=5.42,h=4.38,y=.16+h/2;
 F(u,y,0,w,h,.76,0x676d76);F.solid(u,0,w,.76,h);F.art('westStone',u,y,.389,w,h);
 for(let i=1;i<4;i++)F(u-w/2+w*i/4,y,.391,.012,h,.008,0x393c41);
 for(let i=1;i<6;i++)F(u,.16+h*i/6,.392,w,.012,.01,0x373c41);
 const shapes=westContours.map(paths=>{let loops=paths.map(path=>path.map(([x,y])=>new T.Vector2((x/800-.5)*w,(.5-y/690)*h)));let shape=new T.Shape(loops[0]);for(let hole of loops.slice(1))shape.holes.push(new T.Path(hole));return shape});
 const geom=new T.ExtrudeGeometry(shapes,{depth:.064,bevelEnabled:false}),pos=geom.attributes.position;
 for(let i=0;i<pos.count;i++)geom.attributes.uv.setXY(i,.5+pos.getX(i)/w,.5+pos.getY(i)/h);
 const [X,Z]=F.at(u,.398),letters=mesh(geom,[new T.MeshBasicMaterial({map:loadSkin('westStone'),color:0xfff8e6}),new T.MeshStandardMaterial({color:0x825921,metalness:.38,roughness:.54})],X,y,Z);letters.rotation.y=a;letters.castShadow=true;
 F(-15.44,1.63,-.13,10,3.26,.65,0x767472);F.solid(-15.44,-.13,10,.65,3.26);for(let j=0;j<2;j++)F.art('westRock',-12.94-5*j,1.7,.21,5,3.1);
 F(-10.44,1.72,.1,.39,3.44,.79,0x656970);F(-15.44,3.28,-.13,10,.12,.8,0x737579);
 F(-4.94,3.83,.58,.135,7.66,.14,white);F(-4.94,.44,.58,.22,.88,.24,white);rod(-4.94,7.65,.58,-4.69,8,.58,.115,white);rod(-4.69,8,.58,-3.45,8.54,.58,.115,white);F(-3.26,8.61,.58,.56,.15,.21,ink,-.02);
 // Blue fascia, overhanging canopy, recessed glazing and wall returns.
 F(10.98,1.67,-3.15,10.79,3.34,5.57,white);F.solid(10.98,-3.15,10.79,5.57,3.34);
 F(10.47,3.48,-2.08,12.39,.32,8.26,white);F(10.47,3.74,1.97,12.48,.39,.23,blue);F(4.31,3.74,-2.08,.23,.39,8.27,blue);F.art('westBlue',8.52,3.745,2.094,4.21,.38);
 F.art('westRoof',8.52,4.4,1.9,3.52,1.07);for(let j=-2;j<=2;j++)F(8.52+j*.76,4.17,1.84,.026,1.04,.035,ink);for(let h of [4.09,4.53])F(8.52,h,1.84,3.42,.027,.031,ink);
 F(10.73,.062,2.94,11.52,.145,10.51,0xb6b3ac);F(10.34,.12,.53,10.52,.102,4.06,0xbebdb9);
 for(let i=0;i<4;i++){let x=6.95+i*2.66;F(x,1.68,-.32,2.23,2.22,.15,ink);grid(F,x,1.68,-.19,2.06,2.06,4,2);F(x,.51,-.14,2.4,.89,.22,blue);F(x,1,-.05,2.45,.1,.4,white)}
 for(let x of [5.68,9.11,12.69,16.16]){F(x,1.72,1.29,.38,3.44,.44,white);F(x,.54,1.29,.45,1.08,.48,blue)}
 let side=frameAt(...F.at(5.59,-3.15),a-PI/2);grid(side,0,1.78,.07,4.79,2.14,8,3);
 F(5.1,1,0,.86,2,.91,0x817b73);F.art('westRock',5.1,1,.47,.84,1.92);F.solid(5.1,0,.86,.91,2);
 for(let x of [6.36,8.21,10.06]){F(x,.61,1.86,.59,1.16,.38,steel);F(x,.74,2.062,.51,.72,.04,white);F(x,.23,1.86,.63,.46,.44,ink)}
 // Paired sliding spans stop short of the center to preserve the walk-through path.
 for(let s of [-1,1]){let end=1.35;for(let j=0;j<=11;j++){let x=s*(end+j*.295);F(x,.87,.09,.073,1.52,.18,steel);F(x,1.63,.09,.1,.11,.21,white);F(x,.153,.09,.14,.135,.26,ink);if(j===11)continue;for(let k of [-1,1])rod(x,.88+.6*k,.207,x+s*.295,.88-.6*k,.207,.037,0xa1acc1)}
 F(s*end,.9,.1,.37,1.65,.37,steel);F(s*end,.97,.303,.28,1.16,.032,0xaaa9a0);F(s*end,1.33,.33,.23,.22,.025,ink);F.solid(s*3,0,3.65,.38,1.69)}
 F(0,.071,10.9,10.1,.081,21.93,0xb9b8b5);for(let j=-7;j<=7;j++)F(j*.655,.123,6.4,.33,.012,3.15,0xedece6);
 F(-12.98,.119,4.04,16,.19,7.39,0xb9b5af);F(-5.04,.17,4.04,.18,.24,7.39,0x989797);
 F(-10,.047,9.8,10,.09,4.21,0xb9b5af);for(let i=0;i<5;i++){let x=-4.47+i*.035,z=2.28+1.51*i;F(x,.21,z,.53,.27,1.4,gold);F(x,.51,z,.31,.52,1.4,gold);for(let t of [-.49,0,.49]){F(x,.51,z+t,.322,.535,.214,ink);F(x,.21,z+t,.541,.28,.214,ink)}F(x,.782,z,.33,.048,1.4,gold);F(x,.525,z+.711,.18,.48,.03,ink)}F.solid(-4.4,5.32,.56,7.51,.81);
 for(let i=0;i<7;i++)westScooter(F,a,-6.32-i*1.12,2.46+.32*Math.cos(i*4),[0xedeae1,0x35363f,0xdfb6bf,0x252c33,0x292e31,0xddd7bd,0x38414a][i],i);
 for(let s of [-1,1])for(let j=0;j<10;j++){let v=-2.6-j*.77;F(s*5.16,.65,v,.06,1.18,.06,steel);for(let h of [.29,1.15])F(s*5.16,h,v,.06,.06,.79,steel)}
}
function westScooter(F,a,x,z,c,i){let angle=a+.21*Math.sin(i+1),G=frameAt(...F.at(x,z),angle),black=0x202328,silver=0xabb3bc;
 function part(kind,u,y,v,w,h,d,col,r=0){let [X,Z]=G.at(u,v);inst(kind,X,y,Z,w,h,d,col,angle+r)}
 for(let s of [-1,1]){part('wheel',0,.48,s*.59,.227,.227,.39,black,PI/2);part('orb',0,.48,s*.59,.077,.153,.153,silver);G(s*.095,.72,-.57,.054,.46,.05,silver)}
 G(0,.58,0,.47,.116,1.02,black);part('orb',0,.8,.37,.31,.224,.52,c);part('orb',0,1.03,.31,.295,.083,.47,black);part('orb',0,.94,-.47,.278,.39,.121,c);G(0,1.35,-.52,.9,.069,.079,black);part('orb',0,1.37,-.55,.25,.137,.16,c);G(0,.77,.865,.235,.08,.043,0xb42827);
 for(let s of [-1,1]){lineLocal(G,s*.26,1.34,-.5,s*.4,1.67,-.57,.019,black);part('orb',s*.4,1.68,-.57,.094,.066,.034,silver)}
 if(i%3!==2){part('orb',0,1.22,.76,.338,.2,.26,c);G(0,1.196,.76,.64,.046,.48,black)}G.solid(0,0,.62,1.58,1.33)
}
