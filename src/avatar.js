// Original campus walker. Bake profile sections into a small articulated rig, in metres.
function campusWalker(style={}){
 const parts={},bones=[],verts=[],colors=[],indices=[],weights=[],ink=style.trousers??0x283948,skin=style.skin??0xe0ac88,green=style.shirt??0x206153;
 clothingMeshes((key,g)=>parts[key]=g);parts.round=new T.SphereGeometry(.5,12,8);parts.pad=new T.BoxGeometry();
 function joint(name,x,y,z,parent){let b=new T.Bone();b.name=name;b.position.set(x,y,z);parent?.add(b);bones.push(b);return b}
 const root=joint('Base',0,0,0);
 function put(key,b,c,x,y,z,w,h,d){let g=parts[key],rgb=new T.Color(c),p=new V(),j=bones.indexOf(b);for(let i=0;i<g.index.count;i++){p.fromBufferAttribute(g.attributes.position,g.index.getX(i));verts.push(x+w*p.x,y+h*p.y,z+d*p.z);colors.push(rgb.r,rgb.g,rgb.b);indices.push(j,0,0,0);weights.push(1,0,0,0)}}
 put('coat',root,green,0,.88,0,1,1,1);put('round',root,skin,0,1.43,0,.16,.2,.15);put('head',root,skin,0,1.44,.02,1,1,1);put('haircap',root,style.hair??0x312622,0,1.44,.02,1.03,1,1.04);put('bag',root,style.bag??0x99613f,0,1.15,-.197,1.09,1.05,1);put('bag',root,style.bag??0xb17e56,0,1.066,-.269,.92,.48,.55);put('pad',root,0xecd6ac,0,1.23,-.303,.082,.044,.007);
 if(style.cut<.35){put('round',root,style.hair,0,1.548,-.073,.26,.402,.161);put('round',root,style.hair,0,1.47,-.171,.111,.36,.108)}
 put('round',root,skin,0,1.57,.148,.03,.05,.032);put('round',root,0x985d4e,0,1.531,.137,.063,.009,.011);
 const tracks=[];
 for(const s of [-1,1]){
  const hip=joint('Thigh'+(s+1),s*.104,.88,0,root),knee=joint('Knee'+(s+1),0,-.42,0,hip),arm=joint('Arm'+(s+1),s*.224,1.327,0,root);
  put('jeans',hip,ink,s*.104,.676,0,.189,.485,.178);put('jeans',knee,ink,s*.104,.276,0,.14,.43,.142);put('shoe',knee,0xede6d3,s*.104,.065,.037,1,1,1);
  put('round',arm,green,s*.233,1.18,0,.156,.427,.167);put('round',arm,skin,s*.24,.926,.038,.101,.336,.111);put('round',arm,skin,s*.24,.792,.071,.109,.15,.095);
  put('pad',root,0x795440,s*.131,1.182,.134,.036,.34,.034);put('round',root,0x302627,s*.045,1.605,.138,.022,.014,.012);put('round',root,0x362c25,s*.045,1.626,.132,.049,.009,.012);put('round',root,skin,s*.109,1.571,0,.041,.063,.041);
  for(let i=0;i<4;i++)put('round',arm,skin,s*.24,.739,.043+i*.019,.036,.068,.019);
  for(let [b,ang] of [[hip,[.43*s,0,-.43*s,0,.43*s]],[arm,[-.38*s,0,.38*s,0,-.38*s]],[knee,[0,s>0?.6:0,0,s<0?.6:0,0]]])tracks.push(new T.NumberKeyframeTrack(b.name+'.rotation[x]',[0,.25,.5,.75,1],ang));
 }
 const geo=new T.BufferGeometry();for(let [k,v,size] of [['position',verts,3],['color',colors,3],['skinWeight',weights,4]])geo.setAttribute(k,new T.Float32BufferAttribute(v,size));geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4));geo.computeVertexNormals();
 const actor=new T.SkinnedMesh(geo,new T.MeshPhongMaterial({vertexColors:true,shininess:4,side:T.DoubleSide}));actor.add(root);actor.bind(new T.Skeleton(bones));actor.visible=false;actor.frustumCulled=false;scene.add(actor);
 const shade=style.shirt?null:playerParasol(actor),right=bones.find(b=>b.name==='Arm2');
 const mixer=new T.AnimationMixer(actor),clip=mixer.clipAction(new T.AnimationClip('walk',1,tracks));clip.play();return {actor,shade,step(dt,speed){clip.setEffectiveWeight(Math.min(1,speed*.48));mixer.update(dt*(.88+speed*.15));if(shade){shade.visible=climate.umbrellas&&climate.shelter(actor.position.x,actor.position.z)<actor.position.y+2.14;right.scale.setScalar(shade.visible?.001:1);shade.rotation.z=.017*Math.sin(mixer.time*4);}}}
}
