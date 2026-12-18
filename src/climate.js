// Local weather demonstration. All pavement elevations and water levels are scene units.
const climate=(()=>{
 const names=['晴天','多云','阴天','小雨','暴雨','雷暴雨','小雪','暴雪','大暴雪','校园内涝'];
 // clouds, precipitation, drift, wetness, snow cover, extra fog, sun, ambient, water
 const presets=[[0,0,0,0,0,0,2.61,1.69,-.09],[.37,0,0,0,0,.00017,1.93,1.65,-.09],[.73,0,0,0,0,.00053,1,1.42,-.09],[.69,.28,.9,.47,0,.00095,1.04,1.48,-.09],[.87,.79,3,.9,0,.00095, .62,1.29,-.09],[1,1,5,1,0,.00125,.39,1.13,-.09],[.53,.22,.5,0,.43,.00035,1.58,1.85,-.09],[.72,.69,3,0,.76,.0009,1.22,1.79,-.09],[.83,1,6,0,.98,.00135,1.05,1.78,-.09],[.79,.54,1.8,.87,0,.00082,.87,1.42,.34]];
 const traffic=scene.children.filter(o=>o.userData.motor);let id=0,values=presets[0].slice(),flash=0,next=0,level=1,fade=0;
 const hemi=scene.children.find(o=>o.isHemisphereLight),baseFog=scene.fog.color.clone(),sun=light.color.clone(),ambient=hemi.color.clone();
 const surfaces=[grass,...scene.children.filter(o=>['水泥路面','路缘','步道','浅灰透水砖','黄色分隔','白色导流'].includes(o.name))];
 const evening=eveningPass();
 const weather={night:campusLighting.night,streetLux:{value:evening.map},cloud:campusLighting.cloud,snow:{value:0},flashing:{value:0},wet:{value:0}};
 const winter=winterCampus(weather,surfaces);
 const pool=new T.Mesh(new T.PlaneGeometry(1400,1840),new T.MeshPhongMaterial({color:0x698d90,transparent:true,opacity:.6,depthWrite:false,shininess:80,specular:0xadbdb7}));pool.rotation.x=-PI/2;pool.position.set(700,-.09,920);pool.visible=false;scene.add(pool);
 const alert=document.createElement('div');alert.id='floodNotice';alert.textContent='校园内涝 · 演示场景，非真实灾情';alert.hidden=true;document.body.append(alert);
 const cap=11520,geo=new T.BufferGeometry(),a=new Float32Array(cap*3);for(let i=0;i<a.length;i++)a[i]=Math.random();geo.setAttribute('position',new T.BufferAttribute(a,3));
 const uni={roofHeight:winter.exposure,clock:{value:0},flakes:{value:0},drift:{value:new T.Vector3()},wind:{value:0},extent:{value:0},amount:{value:0},busPose:{value:new T.Vector4()},cabin:{value:0},userShade:{value:new V()}};
 const rain=new T.Points(geo,new T.ShaderMaterial({uniforms:uni,transparent:true,depthWrite:false,vertexShader:`uniform sampler2D roofHeight;uniform float clock,flakes,wind,extent,amount,cabin;uniform vec3 drift,userShade;uniform vec4 busPose;varying float phase,visibility;
 void main(){phase=position.z*64.+clock*1.8;float span=extent*mix(.52,1.6,step(.66,position.x));vec3 p=vec3(fract(position.x*3.),position.y,position.z)*span+drift; p.x+=flakes*.42*sin(phase);p.z+=flakes*.29*cos(phase*.72);
 p=mod(p-cameraPosition+span*.5,span)-span*.5;vec3 wp=p+cameraPosition;
 float ceiling=texture2D(roofHeight,vec2(wp.x/1400.,1.-wp.z/1840.)).r*128.;float dist=length(p);
 visibility=(1.-smoothstep(.37,.50,dist/span))*smoothstep(.32+cabin*1.4,1.4+cabin*1.5,dist);
 vec2 busLocal=wp.xz-busPose.xy;float along=dot(busLocal,busPose.zw),across=dot(busLocal,vec2(busPose.w,-busPose.z));
 if(wp.y<2.32&&abs(across)<.84&&abs(along+.48)<2.54)visibility=0.;
 if(wp.y<max(.12,ceiling+.23)|| (wp.y<userShade.y&&distance(wp.xz,userShade.xz)<.66))visibility=0.;
 vec4 mv=viewMatrix*vec4(wp,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(mix(138.,49.,flakes)/max(1.,-mv.z)*sqrt(extent/36.),2.,mix(21.,9.,flakes));}`,
 fragmentShader:`uniform float flakes,wind,amount;varying float phase,visibility;void main(){if(visibility<.01)discard;vec2 p=gl_PointCoord-.5;float v;if(flakes>.5){p=mat2(cos(phase),sin(phase),-sin(phase),cos(phase))*p;p.x*=1.25+.22*sin(phase);v=1.-smoothstep(.18,.47,length(p));}else{p.x-=wind*.054*p.y;v=(1.-smoothstep(.015,.115,abs(p.x)))*(1.-abs(p.y)*2.);}gl_FragColor=vec4(.91,.96,1.,v*visibility*mix(.59,.98,flakes)*min(1.,amount*7.));}`}));rain.frustumCulled=false;rain.visible=false;scene.add(rain);
 const low=()=>innerWidth<736||campusLife.low;
 function render(dt,now){if(!id&&!fade)return;if(id>=3)winter.bake();winter.clock.value+=dt;let target=presets[id],change=false;for(let i=0;i<values.length;i++){let q=i===8&&id===9?[.105,.216,.34][level]:target[i],dif=q-values[i];if(Math.abs(dif)>.000002){values[i]+=Math.sign(dif)*Math.min(Math.abs(dif),dt*(i===8?(id===9?.12:.32):Math.max(.001,Math.abs(dif)*5)));change=true}else values[i]=q}
 let [c,r,w,wet,s,f,l,h,y]=values;fade=change||id!==0;let flakes=id>=6&&id<=8||id<3&&s>.001;
 if(id===5&&now>next){flash=.48;next=now+4200+Math.random()*8000}flash=Math.max(0,flash-dt*1.9);weather.flashing.value=flash;weather.cloud.value=c;weather.wet.value=wet;weather.snow.value=s;winter.snowDetails(s);
 light.intensity=l+flash*3;light.color.copy(sun).lerp(new T.Color(0xc4d8fc),c);hemi.intensity=h+flash;hemi.color.copy(ambient).lerp(new T.Color(0xcfe2ef),c);scene.fog.color.copy(baseFog).lerp(new T.Color(0x849da6),c*(1-s));scene.fog.density+=f*Math.min(1,48/Math.max(1,state.d));
 if(weather.night.value){
  light.intensity=l*.139+flash*2.4;light.color.setHex(0xa1bbee);hemi.intensity=h*.255+flash;hemi.color.setHex(0x849dc5);
  scene.fog.color.setHex(0x293d56).lerp(new T.Color(0x526073),c*.52);scene.fog.density*=1.22;
 }
 // Snow is shaded on the underlying surfaces; markings and steps stay at their surveyed elevations.
 // Use a common offset for the vehicle and its passengers; these are simplified flood poses.
 const lift=Math.max(0,y-.035);campusLife.peopleGroup.position.y=lift;
 for(let b of campusLife.buses)b.root.position.y=.04+lift;
 if(travel.vehicle)travel.vehicle.position.y=.04+lift;
 for(let m of traffic)m.position.y=lift;
 pool.position.y=y;alert.hidden=!(pool.visible=y>.001)&&id!==9;pool.material.opacity=Math.min(.68,Math.max(0,y*5));pool.material.shininess=low()?4:80;
 const extent=Math.max(52,Math.min(3200,state.d*2.4));
 let bus=travel.vehicle||travel.follower?.root,nearest=18;
 if(!bus)for(let b of campusLife.buses){if(!b.root.visible)continue;let dist=cam.position.distanceTo(b.root.position);if(dist<nearest){bus=b.root;nearest=dist}}
 if(bus)uni.busPose.value.set(bus.position.x,bus.position.z,Math.sin(bus.rotation.y),Math.cos(bus.rotation.y));else uni.busPose.value.set(-900,-900,0,1);
 uni.drift.value.x+=dt*w;uni.drift.value.z+=dt*.21;uni.drift.value.y-=dt*(flakes?1.45+r*1.45:10+r*10);uni.cabin.value=Number(travel.active?.leg.mode>=2);uni.userShade.value.set(state.x,walkMode&&!travel.active?2.13:-1,state.z);
 rain.visible=r>.001;geo.setDrawRange(0,Math.floor(r*(low()?2200:cap)));uni.amount.value=r;uni.wind.value=w;uni.clock.value+=dt;uni.extent.value=extent;uni.flakes.value=+flakes;
 }
 return {get night(){return !!weather.night.value},setNight(on){evening.switchTime(on);fade=true;$('weather').textContent=on?'夜景':'天气'},shelter:winter.height,get umbrellas(){return values[1]>.06},names,render,rain,pool,get id(){return id},set(i){id=i;fade=true;dirty=true},water(i){level=i;this.set(9)},get active(){return !!fade},skipMirror:()=>low()&&values[1]>.45,get height(){return Math.max(0,values[8])}};
})();

