// Keep all scene and input coordinates in the same landscape viewport, even
// when the host browser keeps the physical screen locked in portrait.
const campusScreen = (()=>{
 const root=document.documentElement;
 const touch=matchMedia('(pointer:coarse)');
 let phone=false, rotated=false, width=0, height=0;
 function measure(){
  phone=touch.matches && Math.min(innerWidth,innerHeight)<=600;
  rotated=phone && innerHeight>innerWidth;
  width=rotated?innerHeight:innerWidth;
  height=rotated?innerWidth:innerHeight;
  root.classList.toggle('phone',phone);
  root.classList.toggle('sideways',rotated);
  root.style.setProperty('--scene-w',width+'px');
  root.style.setProperty('--scene-h',height+'px');
 }
 function point(e){return rotated?[e.clientY,height-e.clientX]:[e.clientX,e.clientY]}
 function rect(node){
  const r=node.getBoundingClientRect();
  if(!rotated)return r;
  return new DOMRect(r.top,height-r.right,r.height,r.width);
 }
 async function landscape(){
  if(!phone || !screen.orientation?.lock)return;
  try{
   if(!document.fullscreenElement && document.fullscreenEnabled)
    await root.requestFullscreen({navigationUI:'hide'});
   await screen.orientation.lock('landscape');
  }catch{ /* The rotated layout remains usable without fullscreen permission. */ }
 }
 measure();
 window.addEventListener('resize',measure);
 return {point,rect,landscape,get phone(){return phone},get width(){return width},get height(){return height}};
})();
