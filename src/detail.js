const parkedFleet=[];
// Lofted anatomical sections. Each level carries an independent width, depth and forward offset.
function campusProfile(rows,n=16){
 let v=[],ids=[];
 for(let [i,[y,w,d,z=0]] of rows.entries())for(let j=0;j<n;j++){
  let a=j*2*Math.PI/n,k=i*n+j,l=i*n+(j+1)%n;
  v.push(Math.sin(a)*w,y,z+d*Math.cos(a));if(i)ids.push(k-n,l-n,k,k,l-n,l)
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ids);g.computeVertexNormals();return g
}
function clothingMeshes(batch){
 batch('coat',campusProfile([[-.032,0,0],[-.03,.186,.132],[-.006,.195,.142],[.015,.197,.15],[.073,.185,.139],[.17,.168,.128],[.31,.19,.139],[.394,.208,.147],[.451,.218,.126],[.492,.20,.108],[.525,.132,.091],[.536,.078,.079],[.53,0,0]]),320);
 batch('head',campusProfile([[.016,.001,.001,.068],[.026,.049,.047,.057],[.066,.084,.081,.037],[.105,.102,.103,.012],[.143,.111,.12],[.165,.112,.112],[.194,.114,.12],[.244,.106,.107],[.279,.072,.081],[.302,.001,.001]],20),320);
 batch('haircap',campusProfile([[.123,0,0,-.063],[.135,.093,.065,-.06],[.184,.117,.087,-.043],[.218,.122,.125,-.009],[.247,.121,.129],[.286,.1,.111],[.31,.059,.071],[.318,0,0]],16),320);
 batch('jeans',campusProfile([[-.5,.36,.38],[-.38,.418,.42],[-.11,.447,.47],[.13,.49,.51],[.32,.513,.522],[.5,.47,.5]],10),640);
 batch('bag',campusProfile([[-.21,0,0],[-.201,.125,.076],[-.173,.161,.101],[-.108,.165,.102],[.127,.152,.092],[.171,.137,.081],[.199,.095,.057],[.209,0,0]],12),320);
 batch('shoe',campusProfile([[-.049,.004,.004],[-.048,.059,.132],[-.026,.063,.134],[-.009,.063,.131],[.012,.058,.12,-.008],[.044,.053,.085,-.041],[.071,.047,.056,-.06],[.073,0,0,-.068]],12),640)
}
function closePortrait(part,p,face,top,hip,phase,ride,walk){
 const ink=0x322522,skin=p.skin;
 const blink=(phase*.21+p.phase)%5<.09;
 for(let s of [-1,1]){
  part('fine',s*.045,top+.16,face+.105,.042,blink?.004:.016,.012,0xeee4d8,0,0,s*.035,s*.28);
  if(!blink){part('fine',s*.044,top+.16,face+.111,.016,.015,.009,ink);part('fine',s*.043-.003,top+.162,face+.116,.003,.004,.002,0xffffff)}
  part('fine',s*.046,top+.18,face+.108,.049,.008,.012,p.hair,0,-s*.08,s*.33);
  part('fine',s*.11,top+.136,face,.025,.057,.041,skin);part('fine',s*.12,top+.137,face,.008,.033,.021,0xb47454);
  part('fine',s*.104,top+.186,face+.008,.028,.088,.088,p.hair);
  if(p.cut<.36)part('fine',s*.109,top+.086,face-.031,.047,.265,.139,p.hair,.12);
  if(p.cut>.48&&p.cut<.68){part('box',s*.048,top+.159,face+.121,.068,.044,.006,0x403933,0,0,s*.24);part('box',s*.048,top+.159,face+.125,.058,.033,.006,0x5b554b,0,0,s*.24)}
 }
 part('fine',0,top+.142,face+.119,.025,.056,.026,skin,-.19);part('fine',0,top+.121,face+.13,.034,.02,.018,skin);
 part('fine',0,top+.087,face+.118,.047,.013,.011,0xbb7467);part('fine',0,top+.089,face+.124,.041,.004,.005,0x743f36);
 for(let i=-3;i<=3;i++)part('fine',i*.024,top+.244+.019*Math.sin(i+p.phase),face+.096-.005*i*i,.049,.092,.055,p.hair,-.29,p.cut<.5?.37:-.37);
 if(!ride){part('fine',0,hip+.528,0,.213,.068,.185,p.cut>.44?p.shirt:p.bag);if(p.cut<.44)for(let s of [-1,1])part('box',s*.045,hip+.436,.142,.006,.135,.006,0xe0d7c1,-.21);
  if(p.role==='运动员')for(let s of [-1,1])part('box',s*.12,hip+.423,.115,.019,.153,.014,0xf3efe2);
  if(p.cut>.68)part('fine',0,hip+.403,-.144,.321,.225,.197,p.shirt);
  for(let s of [-1,1]){part('fine',s*.186,hip+.459,0,.135,.134,.151,p.shirt);part('fine',s*.071,hip+.055,.122,.151,.017,.013,p.shirt,0,0,.091*Math.sin(phase)*s)}
 }
}
// Closed coachwork with shoulder break, rocker, rolled roof edges and shaded glass.
function autoShell(rows,color,vert,glass=false){
 let prev;let tint=f=>new THREE.Color(color).multiplyScalar(f).getHex();
 for(let [z,w,b,h] of rows){let k=h-b;
  let half=glass?[[.92,b],[1,b+.035*k],[.96,b+.3*k],[.862,h-.078],[.78,h-.015],[.63,h],[0,h+.018]]:[[.84,b],[.97,b+.054],[1,b+.20*k],[.997,b+.69*k],[1,h-.16],[.965,h-.077],[.865,h-.026],[.61,h],[0,h+.012]];
  let ring=[...half.map(([u,y])=>[-w*u,y,z]),...half.slice(0,-1).reverse().map(([u,y])=>[w*u,y,z])];
  let cap=()=>{for(let i=1;i<ring.length-1;i++)for(let p of [ring[0],ring[i],ring[i+1]])vert(...p,color)};
  if(!prev)cap();else for(let j=0;j<ring.length;j++){let l=(j+1)%ring.length,f=Math.min(j,ring.length-2-j);let shade=glass?[.31,.55,.9,1.2,1.4,1.6]:[.35,.54,.83,1,.78,.98,1.04,1.06];let c=tint(shade[f]||.4);for(let p of [prev[j],ring[j],prev[l],prev[l],ring[j],ring[l]])vert(...p,c)}prev=ring;if(z===rows.at(-1)[0])cap()
 }
}
function campusCar(suv,H,color,vert,part,box,wheel,black){
 const chrome=0xaab5bd,glass=0x253c4d,bulb=0xeaf7fe,red=0xf63835;
 const capsule=new T.SphereGeometry(.5,10,6),trim=0x303338;
 autoShell([[-2.23,.73,.315,.788],[-2.21,.805,.245,.88],[-2.12,.871,.226,.968],[-1.83,.913,.214,1.012],[-1.35,.935,.21,1.018],[-.86,.918,.193,.985],[.42,.918,.193,.954],[1.19,.939,.21,.937],[1.6,.935,.23,.902],[1.92,.889,.22,.848],[2.116,.813,.233,.78],[2.194,.697,.266,.707],[2.213,.523,.31,.691]],color,vert);
 autoShell([[-1.982,.81,.881,1.024],[suv?-1.78:-1.55,.837,.881,suv?H-.09:1.228],[suv?-1.55:-1.065,.852,.904,H-.042],[-.74,.861,.911,H],[-.17,.868,.916,H],[.272,.864,.906,H-.033],[.466,.865,.902,H-.098],[1.163,.85,.889,.974],[1.28,.816,.875,.914]],glass,vert,true);
 autoShell([[suv?-1.84:-1.15,.608,H-.105,H-.043],[suv?-1.54:-.92,.726,H-.084,H+.009],[-.25,.74,H-.049,H+.038],[.24,.673,H-.078,H+.01],[.377,.597,H-.107,H-.028]],color,vert,true);
 for(let s of [-1,1]){
  for(let z of [-1.393,1.38]){
   for(let [x,w,d,c] of [[.853,.725,.208,0x141619],[.958,.546,.022,0x25282b],[.974,.471,.014,chrome],[.982,.414,.012,0x333536],[.994,.126,.021,0x8e979d]])part(wheel,s*x,.36,z,w,d,w,c,PI/2);
   for(let j=0;j<8;j++){let a=j*PI/4;part(box,s*.996,.36+Math.sin(a)*.131,z+Math.cos(a)*.131,.011,.039,.177,chrome,0,-a)}
   for(let i=0;i<13;i++){let a=PI*i/12;part(box,s*.937,.353+.389*Math.sin(a),z+.39*Math.cos(a),.036,.047,.111,suv?trim:color,0,a-PI/2)}
  }
  for(let z of [-1.02,-.245,.825])part(box,s*.922,.613,z,.012,.553,.014,trim);
  part(box,s*.929,.292,-.04,.057,.097,1.935,trim);part(box,s*.963,.324,-.037,.012,.021,1.92,chrome);
  for(let z of [-.876,.018])part(capsule,s*.924,.818,z,.051,.055,.192,chrome);
  part(box,s*.81,(H+.91)/2,-.25,.075,H-.91,.103,black,0,0,s*.158);
  part(box,s*.85,.978,-.18,.031,.037,2.41,chrome);
  part(box,s*.93,1.025,.729,.202,.053,.114,black);part(capsule,s*1.015,1.078,.732,.235,.126,.194,color);part(box,s*1.018,1.069,.66,.169,.076,.032,glass);
  part(capsule,s*.621,.705,2.098,.45,.143,.19,trim);part(box,s*.589,.727,2.19,.327,.026,.02,bulb);part(capsule,s*.51,.68,2.184,.092,.075,.042,bulb);
  part(box,s*.54,.826,-2.217,.51,.108,.051,0x971323);part(box,s*.54,.842,-2.249,.45,.031,.013,red);part(box,s*.72,.804,-2.248,.039,.095,.011,red);
  if(suv)part(box,s*.578,H+.075,-.668,.047,.043,1.771,chrome);
 }
 part(box,0,.546,2.213,.91,.235,.031,black);for(let j=0;j<5;j++)part(box,0,.451+j*.045,2.232,.872,.012,.009,j===4?chrome:0x424448);
 part(box,0,.34,2.204,1.204,.064,.03,trim);part(box,0,.32,-2.231,1.48,.095,.053,trim);
 for(let s of [-1,1]){part(box,0,.519,2.241*s,.352,.113,.027,0x265885);part(capsule,0,.657,s*2.253,.079,.057,.025,chrome)}
}
