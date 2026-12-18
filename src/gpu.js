// Shared resources, conservative grid for pedestrian queries and spatial GPU batches.
const treePlane=new THREE.PlaneGeometry(),forestMaterials=[],cells=new Map(),emptyCell=[];
let uiAt=-Infinity,mirrorAt=-Infinity,lastDraw=-Infinity,indexed=-1;
function treeMat(i){return forestMaterials[i]??=new THREE.MeshLambertMaterial({map:loadSkin('tree'+i),alphaTest:.43,side:THREE.DoubleSide})}
function gpuBlocks(rows,z=2){
 if(rows.length<4500)return [rows];
 const map=new Map(),span=rows.length>40000?225:360;
 for(const row of rows){const id=Math.floor(row[0]/span)*100+Math.floor(row[z]/span);if(!map.has(id))map.set(id,[]);map.get(id).push(row)}
 return map.values();
}
function nearbySolid(x,z){
 if(indexed!==solid.length){cells.clear();indexed=solid.length;
  for(const block of solid){const [cx,cz,w,h]=block,r=Math.hypot(w+.6,h+.6);
   for(let i=Math.floor((cx-r)/32);i<=Math.floor((cx+r)/32);i++)for(let j=Math.floor((cz-r)/32);j<=Math.floor((cz+r)/32);j++){
    const k=i*1000+j;if(!cells.has(k))cells.set(k,[]);cells.get(k).push(block)
   }
  }
 }
 return cells.get(Math.floor(x/32)*1000+Math.floor(z/32))||emptyCell;
}
function gpuFrame(now){if(document.hidden||now-lastDraw<15.8)return false;lastDraw=now;return true}
function setupGPU(renderer){
 const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
 const name=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'浏览器未公开设备名称';
 const cpu=/SwiftShader|llvmpipe|Basic Render|WARP/i.test(name),rtx=/RTX 3050/i.test(name);
 const dpr=Math.min(devicePixelRatio,rtx?1.4:1,Math.sqrt((rtx?3300000:1800000)/(innerWidth*innerHeight)));
 renderer.setPixelRatio(dpr);
 const badge=document.createElement('button');badge.id='gpuInfo';badge.type='button';
 badge.style.cssText='position:fixed;right:12px;bottom:9px;z-index:12;border:1px solid #ffffff46;color:white;background:#10292de0;border-radius:12px;font:12px/18px Microsoft Yahei,sans-serif;padding:3px 10px;max-width:88vw;cursor:pointer';
 const short=cpu?'软件渲染 · 请用独显启动':rtx?'RTX 3050':/Intel/i.test(name)?'Intel 核显 · 可用独显启动':'渲染设备';
 badge.title=name;badge.textContent=short;badge.onclick=()=>{badge.textContent=badge.textContent===short?name+' · WebGL '+(renderer.capabilities.isWebGL2?'2':'1')+' · '+gl.drawingBufferWidth+'×'+gl.drawingBufferHeight:short};document.body.append(badge)
}
