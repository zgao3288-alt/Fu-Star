// Curved eight-panel canopies. Ribs, binding, grip and shaft share a single draw per batch.
function campusParasol(){
 const vertices=[],rgb=[],tone=new THREE.Color();
 function add(p,c){vertices.push(...p);tone.setHex(c);rgb.push(tone.r,tone.g,tone.b)}
 function quad(a,b,c,d,t){for(let p of [a,b,c,a,c,d])add(p,t)}
 function at(t,r){let a=Math.PI*t/4,edge=Math.sin(Math.PI*(t-Math.floor(t))),w=.611*r*(1-.05*edge*r);return [-.136+Math.cos(a)*w,.923-.254*r*r+.034*edge*r*r,-.212+Math.sin(a)*w]}
 function pipe(a,b,r,c){let A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),n=B.clone().sub(A).normalize(),u=new THREE.Vector3(0,0,1).cross(n).normalize(),v=n.clone().cross(u);function pt(P,i){return P.clone().addScaledVector(u,Math.cos(i*Math.PI/3)*r).addScaledVector(v,Math.sin(i*Math.PI/3)*r).toArray()}for(let i=0;i<6;i++)quad(pt(A,i),pt(A,i+1),pt(B,i+1),pt(B,i),c)}
 for(let i=0;i<8;i++){
  for(let j=0;j<3;j++)for(let k=0;k<4;k++){let a=i+j/3,b=a+1/3,r=k/4,t=(k+1)/4;quad(at(a,r),at(a,t),at(b,t),at(b,r),i%2?0xe9e9e9:0xffffff)}
  for(let j=0;j<3;j++){let a=i+j/3;pipe(at(a,1),at(a+1/3,1),.008,0xbab9b4)}
  for(let j=0;j<4;j++)pipe(at(i,j/4),at(i,(j+1)/4),.005,0x585c67);
  pipe([-.10,.64,-.16],at(i,.57),.005,0x535563)
 }
 pipe([0,-.11,0],[-.136,.967,-.212],.012,0x696869);pipe([.012,-.138,.021],[-.008,.065,-.012],.023,0x4a4137);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3));g.computeVertexNormals();return g
}
const parasolGeometry=campusParasol();
function playerParasol(actor){let group=new THREE.Group();actor.add(group);group.visible=false;
 const umbrella=new THREE.Mesh(parasolGeometry,new THREE.MeshPhongMaterial({color:0x306483,vertexColors:true,side:T.DoubleSide,shininess:20}));umbrella.position.set(.22,1.226,.304);group.add(umbrella);
 function segment(a,b,r,c){let u=new THREE.Vector3(...a),v=new THREE.Vector3(...b),d=v.clone().sub(u);let o=new THREE.Mesh(new THREE.CylinderGeometry(r*.91,r,d.length()+.026,10),new THREE.MeshLambertMaterial({color:c}));o.position.lerpVectors(u,v,.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());group.add(o)}
 segment([.22,1.32,0],[.24,1.041,.085],.078,0x206153);segment([.24,1.041,.085],[.22,1.226,.304],.048,0xe0ac88);segment([.22,1.197,.304],[.22,1.253,.304],.059,0xe0ac88);
 return group
}
