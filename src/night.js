// A baked irradiance map gives every street fixture a soft footprint without hundreds of shadow maps.
function eveningPass(){
 const {lamps,night}=campusLighting, size=campusScreen.phone?1024:2048;
 const map=tile(size,size,g=>{
  g.fillStyle='#000';g.fillRect(0,0,size,size);g.scale(size/1400,size/1840);g.globalCompositeOperation='lighter';
  function spot(x,z,r,amount){let f=g.createRadialGradient(x,z,0,x,z,r);for(let [s,v] of [[0,1],[.29,.77],[.67,.19],[1,0]])f.addColorStop(s,`rgba(255,255,255,${amount*v})`);g.fillStyle=f;g.fillRect(x-r,z-r,r*2,r*2)}
  for(let [x,z] of lamps)spot(x,z,10,.83);
  for(let p of places){if(!['admin','human','musicHall','dorm','lib','gate','teach'].includes(p.ty))continue;
   let F=frameAt(p.x,p.z,p.angle||0),v=p.ty==='admin'?13:p.ty==='musicHall'?12:p.h*.5;
   if(!Number.isFinite(v))continue;spot(...F.at(0,v),11,.72);
   if(p.ty==='admin')for(let s of [-1,1])for(let u of [-14,-6,6,14])spot(...F.at(u,10*s),9,.8);
  }
 });map.colorSpace=T.NoColorSpace;map.wrapS=map.wrapT=T.ClampToEdgeWrapping;
 const basicTints=new Map();scene.traverse(o=>{let m=o.material;if(m?.isMeshBasicMaterial&&m.color&&o!==paper&&o!==marker&&o!==routeLine&&!basicTints.has(m))basicTints.set(m,m.color.clone())});
 const material=new T.ShaderMaterial({uniforms:{night},transparent:true,blending:T.AdditiveBlending,depthWrite:false,
 vertexShader:`varying float strength;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;strength=1.-smoothstep(180.,610.,-q.z);gl_PointSize=clamp(projectionMatrix[1][1]*480./max(.5,-q.z),3.,95.);}`,
 fragmentShader:`uniform float night;varying float strength;void main(){float d=length(gl_PointCoord-.5);float a=.84*(1.-smoothstep(.035,.11,d))+.165*pow(max(0.,1.-2.*d),3.);gl_FragColor=vec4(1.,.84,.59,a*night*strength);}`});
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(lamps.flatMap(([x,z])=>[x,5.91,z]),3));
 const bulbs=new T.Points(geo,material);bulbs.name='路灯 · 暖光';bulbs.visible=false;scene.add(bulbs);
 const head=new T.InstancedMesh(new T.BoxGeometry(.6,.065,.26),new T.MeshBasicMaterial({color:0xffe6bc}),lamps.length);
 lamps.forEach(([x,z,a],i)=>head.setMatrixAt(i,new T.Matrix4().makeRotationY(a).setPosition(x,5.907,z)));head.visible=false;scene.add(head);
 function switchTime(on){night.value=Number(on);bulbs.visible=head.visible=on;for(let [m,tint] of basicTints)m.color.copy(tint).multiplyScalar(on?(m.transparent ? .34 : .12):1);dirty=true;mirrorAt=-Infinity}
 return {map,switchTime};
}
// Use the same sky and solar direction as the campus sun. Glass adds reflection only on glazed regions.
function eveningShader(m,road){
 const kind=m.userData.windowKind;
 const glass=kind||m===lit;
 const common=`
 if(night>.0){
  float lux=texture2D(streetLux,vec2(frostWorld.x/1400.,1.-frostWorld.z/1840.)).r;
  float lift=1.-smoothstep(.3,8.4,frostWorld.y);
  outgoingLight+=night*vec3(1.,.714,.43)*lux*lift*(diffuseColor.rgb*.83+.026);
  ${road?'outgoingLight*=1.-.35*wet;':''}
  vec2 local=mat2(.96741,.25321,-.25321,.96741)*(frostWorld.xz-vec2(812.68,1056.4));
  if(abs(local.x)<21.5&&abs(local.y)<12.&&frostWorld.y>3.){
   float scallop=pow(.5+.5*cos(local.x*2.30),2.);
   float wash=.145+scallop*.16+.24*smoothstep(33.,44.,frostWorld.y);
   outgoingLight+=diffuseColor.rgb*wash*vec3(1.,.67,.4);
  }
 }
 `;
 if(!glass)return common;
 return common+`
 vec3 nw=normalize(normal*mat3(viewMatrix));
 if(${kind?'true':'windowCenter.y<19. && frostWorld.y>.65 && abs(nw.y)<.14 && diffuseColor.b>diffuseColor.r*1.25 && diffuseColor.g>diffuseColor.r*1.09 && diffuseColor.b<.29'}){
  vec3 toEye=normalize(cameraPosition-frostWorld),rr=reflect(-toEye,nw);
  float grazing=pow(1.-abs(clamp(dot(nw,toEye),-1.,1.)),3.);
  float skyBand=smoothstep(-.14,.14,rr.y+.073*sin(47.*rr.x+11.*rr.z));
  float glint=pow(max(0.,dot(rr,normalize(vec3(-610.,780.,470.)))),180.);
  float cloudlet=smoothstep(.46,.68,texture2D(iceGrain,rr.xz*.028+rr.y*.038).r);
  vec3 environment=mix(vec3(.026,.055,.048),vec3(.19,.36,.5)+cloudlet*.155,skyBand);
  float clear=(1.-night)*(1.-cloud*.81);
  float shine=(.24+.47*grazing)*clear;
  vec3 reflection=environment*shine+vec3(1.,.91,.68)*glint*1.42*clear;
  vec2 cell=floor(windowCenter.xz*1.7)+floor(windowCenter.y*1.7)*vec2(7.,13.);
  vec3 rnd3=fract(vec3(cell.xyx)*vec3(.1031,.103,.0973));rnd3+=dot(rnd3,rnd3.yzx+33.33);
  vec3 r=fract((rnd3.xxy+rnd3.yzz)*rnd3.zyx);
  float occupied=step(.62,r.x);
  vec3 indoor=mix(vec3(.86,.52,.25),vec3(.73,.84,.89),r.y*r.y)*(.17+.45*r.z);
  ${kind?`
   vec2 q=frostUV;
   float shade=1.-.53*smoothstep(.69,1.,q.y);
   float edge=min(min(q.x,1.-q.x),min(q.y,1.-q.y));
   float mullion=1.-smoothstep(.014,.026,edge);
   ${kind==='bay'?`
   float bars=abs(fract(q.x*3.+.5)-.5);
   mullion=max(mullion,max(1.-smoothstep(.021,.045,bars),1.-smoothstep(.009,.017,abs(q.y-.768))));
   float drape=step(.51,r.y)*step(q.y,.739)*step(min(q.x,1.-q.x),.07+r.z*.36);
   float blind=step(.79,r.z)*step(.22+r.y*.42,q.y);
   outgoingLight=mix(outgoingLight*(.42+r.y*.97),vec3(.29,.255,.205)*(.74+.14*sin(q.x*82.))*(1.-.91*night),drape);
   outgoingLight=mix(outgoingLight,vec3(.25,.25,.23)*(.68+.22*cos(q.y*117.))*(1.-.88*night),blind);
   indoor*=1.-.51*drape-.31*blind;
   // Darken the open part behind the hinged sash, leaving the upper transom glazed.
   if(windowHinge!=0.&&q.y<.755&&(q.x-.5)*windowHinge>.17){outgoingLight=vec3(.009,.013,.017);reflection=vec3(0.);indoor*=.49;}
   `:''}
   outgoingLight=(outgoingLight+reflection)*shade+indoor*occupied*night*(.52+.48*q.y);
   outgoingLight=mix(outgoingLight,vec3(.39,.397,.371)*(.65+.35*q.y)*(1.-night*.89),mullion);
  `:`outgoingLight+=reflection*.85+indoor*occupied*night*.62;`}
 }
 `;
}

