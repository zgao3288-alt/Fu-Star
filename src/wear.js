(()=>{
 // Local repairs and worn aggregate: clip each patch to concrete, away from kerbs and crossings.
 let patches=[],uvWear=[],paved=roadTest(),seedWear=4739,randWear=()=>((seedWear=seedWear*16807%2147483647)/2147483647);
 roads.forEach((r,j)=>{let w=plan[5][j][0];if(w<3.8||j===34)return;let main=w>=10;for(let i=1;i<r.length;i++){
  let [x,z]=r[i-1],[u,v]=r[i],d=Math.hypot(u-x,v-z),dx=(u-x)/d,dz=(v-z)/d;
  for(let l=6+randWear()*10;l<d-5;l+=(main?36:14)+randWear()*17){let off=(.19+randWear()*.11)*w*(randWear()>.5?1:-1),X=x+l*dx+off*dz,Z=z+l*dz-off*dx,a=.33+randWear()*.67,b=.16+randWear()*.36;
   let circle=Array.from({length:13},(_,k)=>{let t=2*PI*k/13,q=Math.cos(t)*a*(.82+randWear()*.31),h=Math.sin(t)*b*(.74+randWear()*.35);return [X+dx*q+dz*h,Z+dz*q-dx*h]});if(circle.some(([x,z])=>!paved(x,z)))continue;
   for(let k=0;k<circle.length;k++)for(let [xx,zz,c] of [[X,Z,main?.71:.48],[...circle[k],.95],[...circle[(k+1)%13],.95]]){patches.push(xx,.037,zz);uvWear.push(c,c,c*.99)}
  }
 }});let patchGeo=new T.BufferGeometry();patchGeo.setAttribute('position',new T.Float32BufferAttribute(patches,3));patchGeo.setAttribute('color',new T.Float32BufferAttribute(uvWear,3));patchGeo.computeVertexNormals();let repairs=mesh(patchGeo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.44,color:0xb6b4aa,polygonOffset:true,polygonOffsetFactor:-.15,polygonOffsetUnits:-1}),0,0,0);repairs.receiveShadow=true;repairs.name='concreteRepairs';
})();
