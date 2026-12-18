// One overhead pass for static roof heights. The same map shelters pedestrians and precipitation.
function winterCampus(weather,surfaces){
 const mobile=innerWidth<736||matchMedia('(pointer:coarse)').matches;
 const W=mobile?1024:2048,H=W,N=128,roof=new T.WebGLRenderTarget(W,H,{minFilter:T.NearestFilter,magFilter:T.NearestFilter}),pixels=new Uint8Array(W*H*4);
 const staticParts=scene.children.filter(o=>o.isMesh&&o.material?.isMeshLambertMaterial&&!o.userData.motor&&!o.material.transparent&&!forestMaterials.includes(o.material));
 const roofParts=staticParts.filter(o=>![geoSet.tree,geoSet.bush,geoSet.trunk,geoSet.mount,geoSet.orb].includes(o.geometry)&&!surfaces.includes(o));
 let ready=false;
 function bake(){if(ready)return;
  const camera=new T.OrthographicCamera(-700,700,920,-920,.1,145);camera.position.set(700,130,920);camera.up.set(0,0,-1);camera.lookAt(700,0,920);camera.layers.set(29);
  const pass=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:`varying float level;void main(){vec4 p=vec4(position,1.);
    #ifdef USE_INSTANCING
    p=instanceMatrix*p;
    #endif
    p=modelMatrix*p;level=p.y;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader:`varying float level;void main(){if(level<2.1)discard;gl_FragColor=vec4(level/128.,0.,0.,1.);}`});
  const prev=renderer.getRenderTarget(),saved=scene.overrideMaterial,bg=scene.background,shadow=renderer.shadowMap.enabled;
  try{for(let o of roofParts)o.layers.enable(29);scene.overrideMaterial=pass;scene.background=new T.Color(0);renderer.shadowMap.enabled=false;renderer.setRenderTarget(roof);renderer.clear();renderer.render(scene,camera);renderer.readRenderTargetPixels(roof,0,0,W,H,pixels);ready=true}
  finally{renderer.setRenderTarget(prev);renderer.shadowMap.enabled=shadow;scene.overrideMaterial=saved;scene.background=bg;for(let o of roofParts)o.layers.disable(29);pass.dispose()}
 }
 function height(x,z){if(!ready||x<0||x>=1400||z<=0||z>1840)return 0;return pixels[4*(Math.floor(x*W/1400)+W*Math.floor((1-z/1840)*H))]*N/255}
 const repairs=scene.getObjectByName("concreteRepairs");
 const outside=scene.children.find(o=>o.geometry?.parameters?.width===6600),outsideBase=outside.material.color.clone(),iceTint=new T.Color(0xc6d2de);
 let banks,tracks;
 function snowDetails(snow){
  if(repairs)repairs.material.opacity=.44*(1-snow);
  outside.material.color.copy(outsideBase).lerp(iceTint,Math.min(1,snow*1.1));
  if(!banks&&snow>.01){
   // Snow berms follow actual sidewalk edges, excluding entrances and short corner pieces.
   let edges=footways.edges,rows=[],dummy=new T.Object3D();
   for(let j=0;j<edges.length;j+=4){let [x,z,u,v]=edges.slice(j,j+4),length=Math.hypot(x-u,z-v);if(length<3.8)continue;let dx=(u-x)/length,dz=(v-z)/length;
    for(let t=1;t<length-.8;t+=1.05){let X=x+dx*t,Z=z+dz*t;if(inCycleBay(X,Z,.22)||blocked(X,Z)||inLotus(X,Z)||Math.sin(t*.35+j)<-.78)continue;
     dummy.position.set(X,.115,Z);dummy.rotation.y=Math.atan2(dx,dz);dummy.scale.set(.21+.07*Math.sin(t+j),.155+.053*Math.sin(t*.73+j),1.14);dummy.updateMatrix();rows.push(dummy.matrix.clone())}}
   banks=new T.InstancedMesh(new T.SphereGeometry(1,8,5),new T.MeshLambertMaterial({color:0xe6eef7,emissive:0x9ba6ae}),rows.length);rows.forEach((m,i)=>banks.setMatrixAt(i,m));banks.receiveShadow=true;scene.add(banks);
   // Soft paired tyre impressions use the simulated car trajectories, never cross onto paving.
   const verts=[],tones=[],road=roadTest();
   for(let line of lifeData.cars)for(let j=1;j<line.length;j++){let [x,z]=line[j-1],[u,v]=line[j],L=Math.hypot(x-u,z-v);if(L<.04)continue;let dx=(u-x)/L,dz=(v-z)/L;
    for(let k=0;k<L;k+=4){let end=Math.min(k+4,L);for(let side of [-.72,.72]){
     let pt=(t,d)=>[x+dx*t+dz*(side+d),.048,z+dz*t-dx*(side+d)];if(![k,end].every(t=>{let [a,,b]=pt(t,0);return road(a,b)}))continue;
     for(let f of [-1,1])for(let [t,d] of [[k,0],[k,.153],[end,.153],[k,0],[end,.153],[end,0]]){verts.push(...pt(t,d*f));let c=d?1:.58;tones.push(c,c,c, d?0:.34)}
    }}
   }
   let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(tones,4));tracks=new T.Mesh(g,new T.MeshBasicMaterial({color:0x94a5b6,vertexColors:true,side:T.DoubleSide,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));scene.add(tracks)
  }
  if(banks){banks.visible=tracks.visible=snow>.015;banks.scale.y=snow*.89;tracks.material.opacity=snow*.81}
 }
 const exposure={value:roof.texture},clock={value:0};
 // The sky is angular, with two drifting high cloud decks. No transparent planes intersect the scene.
 sky.material.uniforms={...weather,cloudTime:clock};sky.material.fragmentShader=`varying vec3 dir;uniform float night,cloud,snow,flashing,cloudTime;
 float hashCloud(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.54);}
 float vapor(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hashCloud(i),hashCloud(i+vec2(1.,0.)),f.x),mix(hashCloud(i+vec2(0.,1.)),hashCloud(i+1.),f.x),f.y);}
 void main(){vec3 d=normalize(dir);float h=smoothstep(-.04,.86,d.y);vec2 uv=d.xz/max(d.y+.19,.21);vec2 p=uv*2.9+vec2(.004,-.001)*cloudTime;float layer=.54*vapor(p)+.26*vapor(p*2.17)+.13*vapor(p*4.39)+.07*vapor(uv*13.+cloudTime*.013);
 float sun=pow(max(0.,dot(d,normalize(vec3(-.6,.6,.42)))),96.);vec3 horizon=mix(vec3(.91,.95,.97),vec3(.61,.69,.75),cloud*(1.-snow));vec3 zenith=mix(vec3(.28,.63,.91),vec3(.27,.36,.46),cloud);vec3 color=mix(horizon,zenith,h)+sun*.64*(1.-cloud);
 vec3 clouds=mix(vec3(1.),vec3(.39,.46,.54)+.20*layer,cloud);clouds=mix(clouds,vec3(.89,.93,.98),snow);float cover=smoothstep(.59-.46*cloud,.82-.34*cloud,layer);color=mix(color,clouds,smoothstep(.18,.60,d.y)*cover);vec3 dusk=mix(vec3(.16,.242,.34),vec3(.021,.049,.133),sqrt(h));
 dusk+=vec3(.086,.091,.10)*cover*(.39+cloud*.68);color=mix(color,dusk,night);gl_FragColor=vec4(color+flashing,1.);}`;sky.material.needsUpdate=true;
 const mats=new Map();for(let o of staticParts)mats.set(o.material,'solid');for(let m of forestMaterials)if(m)mats.set(m,'tree');for(let o of surfaces)mats.set(o.material,'paving');
 for(let [m,kind] of mats){let original=m.onBeforeCompile,tree=kind==='tree',road=kind==='paving';
  m.customProgramCacheKey=()=>`winter-${m.userData.windowKind||''}-${kind}-${m===lit?'lit':m===libraryFinish?'library':m===grass.material?'base':'plain'}`;
  m.onBeforeCompile=function(sh,renderer){original.call(this,sh,renderer);Object.assign(sh.uniforms,weather,{coverMap:exposure,iceGrain:{value:grit}});
   sh.vertexShader='varying float windowHinge;varying vec3 windowCenter;varying vec3 frostWorld;varying vec2 frostUV;\n'+sh.vertexShader.replace('#include <project_vertex>',`vec4 fp=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     
    #ifdef USE_INSTANCING_COLOR
     windowHinge=abs(instanceColor.g-.05781)<.001?(instanceColor.b>.09?1.:-1.):0.;
    #endif
    windowCenter=instanceMatrix[3].xyz;fp=instanceMatrix*fp;
    #endif
    frostWorld=(modelMatrix*fp).xyz;frostUV=uv;
    #include <project_vertex>`);
   sh.fragmentShader=`uniform float night,cloud,snow,wet;uniform sampler2D streetLux;varying float windowHinge;varying vec3 windowCenter;uniform sampler2D coverMap,iceGrain;varying vec3 frostWorld;varying vec2 frostUV;\n`+sh.fragmentShader.replace('#include <opaque_fragment>',`
   ${road?'outgoingLight*=1.-wet*.26;outgoingLight+=vec3(.18,.26,.34)*wet*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);':''}
   if(snow>.001){vec2 xy=frostWorld.xz+frostWorld.y*vec2(.59,.84);float fineIce=texture2D(iceGrain,xy*.72).g;float driftIce=texture2D(iceGrain,xy*.065).g;
   float upIce=normalize(normal*mat3(viewMatrix)).y;float coverage;
   ${tree?`float branch=smoothstep(.23,.73,frostUV.y);float leaves=dot(diffuseColor.rgb,vec3(.18,.74,.08));coverage=branch*smoothstep(.98-.71*snow,1.39-.62*snow,fineIce*.48+driftIce*.18+leaves*.65+frostUV.y*.31);`:
   `float topY=texture2D(coverMap,vec2(frostWorld.x/1400.,1.-frostWorld.z/1840.)).r*128.;float openSky=1.-smoothstep(.55,2.25,topY-frostWorld.y);
    coverage=${road?'1.':'smoothstep(.23,.88,upIce)'}*mix(.16,1.,openSky)*smoothstep(.24,.86,snow+.36*(driftIce-.5)+.12*(fineIce-.5));`}
   vec3 powder=vec3(.79,.875,.976)*(.90+.12*driftIce+.08*fineIce);float shadeIce=clamp(.72+dot(outgoingLight,vec3(.13,.24,.08)),.72,1.02);
   outgoingLight=mix(outgoingLight,powder*shadeIce,coverage*${tree?'.95':'.965'});}
   ${m===grass.material?'vec2 rim=min(frostWorld.xz,vec2(1400.,1840.)-frostWorld.xz);outgoingLight=mix(outgoingLight,vec3(.565,.645,.73),smoothstep(.44,.95,snow)*(1.-smoothstep(0.,51.,min(rim.x,rim.y))));':''}
   if(night>.0)outgoingLight*=1.-snow*.79-wet*.12;
   ${eveningShader(m,road)}
   #include <opaque_fragment>`);
  };m.needsUpdate=true
 }
 return {height,bake,exposure,clock,snowDetails};
}
