// Spatial bins use the same triangles as the concrete road surface. The bridge deck is a separate mesh.
function roadTest(){
 const bins=new Map(),v=paving[0];
 for(let i=0;i<v.length;i+=6){let [x,z,X,Z,u,w]=v.slice(i,i+6);for(let a=Math.floor(Math.min(x,X,u)/8);a<=Math.floor(Math.max(x,X,u)/8);a++)for(let b=Math.floor(Math.min(z,Z,w)/8);b<=Math.floor(Math.max(z,Z,w)/8);b++){let key=1000*a+b;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(i)}}
 const [[x0,z0],[x1,z1]]=roads[34],dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz);
 return (x,z)=>{if(blocked(x,z))return false;let u=((x-x0)*dx+(z-z0)*dz)/L;if(u>=0&&u<=L&&Math.abs((x-x0)*dz-(z-z0)*dx)<3.25*L)return true;
 for(let i of bins.get(walkBin(x,z))||[]){let a=v[i],b=v[i+1],c=v[i+2],d=v[i+3],e=v[i+4],f=v[i+5];let p=(x-a)*(d-b)-(z-b)*(c-a),q=(x-c)*(f-d)-(z-d)*(e-c),r=(x-e)*(b-f)-(z-f)*(a-e);if(p>=0&&q>=0&&r>=0||p<=0&&q<=0&&r<=0)return true}return false}
}
function riderRig(){
 const rig=new T.Group(),metal=0x384651,rubber=0x1c2530,blue=0x159fc6,skin=0xe6ae84;
 rig.add(new T.Mesh(cycleGeometry(2),new T.MeshPhongMaterial({vertexColors:true,shininess:32})));scene.add(rig);
 function add(g,c,x,y,z){let m=new T.Mesh(g,new T.MeshPhongMaterial({color:c,shininess:18}));m.position.set(x,y,z);rig.add(m);return m}
 function link(a,b,r,c){const A=new T.Vector3(...a),B=new T.Vector3(...b),mid=A.clone().lerp(B,.5);let m=add(new T.CylinderGeometry(r,r*1.1,A.distanceTo(B),12),c,...mid.toArray());m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize())}
 function cord(pts,r,c){add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(u=>new T.Vector3(...u))),14,r,7,false),c,0,0,0)}
 for(let s of [-1,1]){
  link([s*.15,1,-.42],[s*.298,1,-.42],.024,rubber);link([s*.125,1,-.42],[s*.15,1,-.42],.027,blue);
  cord([[s*.159,1,-.434],[s*.175,.992,-.469],[s*.263,.984,-.482]],.006,metal);
  cord([[s*.152,1,-.436],[s*.049,.943,-.55],[-s*.082,.82,-.515],[0,.62,-.48]],.004,rubber);
  for(let j=0;j<5;j++)link([s*.18,.747,-.52-j*.055],[s*.18,.92,-.52-j*.065],.003,metal);
  for(let j=0;j<3;j++)link([s*.18,.77+j*.057,-.519],[s*.18,.77+j*.057,-.77-j*.01],.003,metal);
  link([s*.34,.918,-.047],[s*.239,1.013,-.359],.042,0x30445b);link([s*.256,.998,-.31],[s*.237,1.013,-.36],.044,0x202d41);
  let palm=add(new T.SphereGeometry(1,16,12),skin,s*.233,1.018,-.392);palm.scale.set(.051,.033,.068);palm.rotation.y=-s*.23;
  for(let j=0;j<4;j++){let x=s*(.196+j*.022);link([x,1.037,-.411],[x,1.024,-.449+j*.003],.011,skin);link([x,1.024,-.449+j*.003],[x,.99,-.448],.01,skin)}
  link([s*.215,1.01,-.374],[s*.178,.992,-.41],.015,skin);
 }
 add(new T.BoxGeometry(.101,.035,.091),rubber,0,1.012,-.415);add(new T.BoxGeometry(.081,.008,.066),blue,0,1.033,-.415);
 return rig
}
