// Route over baked paved segments. Costs are in model metres, not a published shuttle schedule.
const travel=window.travelUI=(()=>{
 const panel=$('journey'),menu=$('tripTo'),msg=$('tripStatus'),hint=$('unlock'),tray=$('journeyBar'),lots=footways.lots,stops=campusLife.stops;
 const delta=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),here=()=>[state.x,state.z],xy=p=>[p.x,p.z];
 function near(arr,q,project=x=>x){let best=Infinity,item;for(let a of arr){let d=delta(project(a),q);if(d<best){item=a;best=d}}return item}
 function routeFor(mode,from,to){let [nodes,edges,turns]=tripGraph[mode],a=nodes.indexOf(near(nodes,from)),b=nodes.indexOf(near(nodes,to));if(a===b)return null;
  let best=new Float64Array(nodes.length).fill(Infinity),prev=new Int32Array(nodes.length).fill(-1),heap=[];
  function push(k,d){let j=heap.length;while(j&&heap[(j-1)>>1][0]>d){heap[j]=heap[(j-1)>>1];j=(j-1)>>1}heap[j]=[d,k]}
  function pop(){let val=heap[0],last=heap.pop();if(heap.length){let j=0;for(;;){let c=2*j+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;if(heap[c][0]>=last[0])break;heap[j]=heap[c];j=c}heap[j]=last}return val[1]}
  const done=new Uint8Array(nodes.length);best[a]=0;push(a,0);
  while(heap.length){let k=pop();if(k===b)break;if(done[k])continue;done[k]=1;for(let i=0;i<edges[k].length;i++){let j=edges[k][i];if(done[j])continue;let cost=best[k]+delta(nodes[k],nodes[j])+(turns?.[k][i]||0);if(cost<best[j]){best[j]=cost;prev[j]=k;push(j,cost+delta(nodes[j],nodes[b]))}}}
  if(prev[b]===-1)return null;let points=[];for(let k=b;k>=0;k=prev[k])points.push(nodes[k]);points.reverse();
  // Follow the exact same directed polyline for the cabin and the route ribbon.
  // Limit corner cutting to a few centimetres inside the baked clearance margin.
  if(mode)points=roundTurns(points);
  return {points,line:campusLife.path(points)}
 }
 let run=null,rail=null,paused=false,rate=1,pan=0,tilt=0,drag=null,frameCount=0,cabin=null,bike=null,saved=true;
 const stopPos=s=>campusLife.buses[s.k].line.at(s.t).slice(0,2);
 function roundTurns(points){
  const out=[points[0]];
  for(let i=1;i<points.length-1;i++){
   let A=points[i-1],B=points[i],C=points[i+1],u=delta(A,B),v=delta(B,C);
   let dx=(A[0]-B[0])/u,dz=(A[1]-B[1])/u,ex=(C[0]-B[0])/v,ez=(C[1]-B[1])/v;
   const bend=Math.hypot(dx+ex,dz+ez);
   if(bend<.035||bend>1.96){out.push(B);continue}
   const cut=Math.min(u*.46,v*.46,.65/bend);
   for(let t of [0,.33,.67,1])out.push([B[0]+cut*(dx*(1-t)**2+ex*t*t),B[1]+cut*(dz*(1-t)**2+ez*t*t)]);
  }
  out.push(points.at(-1));return out
 }
 function draw(points){
  const pos=[],colors=[],ranges=[],blue=new T.Color(0x007fff),ice=new T.Color(0xd5faff);
  const emit=(c,...vs)=>{for(const v of vs){pos.push(...v);colors.push(c.r,c.g,c.b)}};
  let travelled=0,nextMark=3;
  for(let i=1;i<points.length;i++){
   let [x,z]=points[i-1],[u,v]=points[i],len=delta(points[i-1],points[i]);if(!len)continue;
   let dx=(u-x)/len,dz=(v-z)/len;
   const at=(t,w,y=0)=>{let a=x+dx*t-dz*w,b=z+dz*t+dx*w;return [a,.112+bridgeHeight(a,b)+y,b]};
   ranges.push([travelled,pos.length/3]);let A=at(0,-.14),B=at(0,.14),C=at(len,-.14),D=at(len,.14);
   emit(blue,A,B,C,B,C,D);
   if(run.leg.mode&&travelled+len>=nextMark&&len>.68){
    let t=clamp(nextMark-travelled,.33,len-.33);
    for(let side of [-1,1])emit(ice,at(t+.32,0,.014),at(t-.26,side*.26,.014),at(t-.09,0,.014));
    nextMark=travelled+t+6;
   }
   travelled+=len;
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  rail=mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}),0,0,0);rail.name='行进方向 · 车道导航';rail.userData.ranges=ranges;
 }
 function trimRail(i){if(!rail)return;let ranges=rail.userData.ranges;let start=ranges[Math.max(0,i-1)]?.[1]||0;rail.geometry.setDrawRange(start,rail.geometry.attributes.position.count-start)}
 function clear(){if(rail){scene.remove(rail);rail.geometry.dispose();rail.material.dispose();rail=null}if(cabin)cabin.visible=false;if(bike)bike.visible=false}
 function end(txt=''){clear();panel.hidden=heading.hidden=pad.hidden=true;driveKeys.clear();if(run){prompt.hidden=true;
   // Leave the passenger seat on a nearby walkable verge rather than in moving traffic.
   if(run.leg.mode>=1){const q=here();let best=Infinity,spot=null;for(let p of tripGraph[0][0]){let d=delta(p,q);if(d>24||d>=best||!overWalk(...p)||blocked(...p)||inCycleBay(...p))continue;if(campusLife.buses.some(b=>b.root.visible&&delta(p,[b.root.position.x,b.root.position.z])<2.8))continue;spot=p;best=d}if(spot)[state.x,state.z]=spot}
   labels=saved;$('lab').classList.toggle('on',labels);state.y=1.58;state.pitch=.04;dirty=true}run=null;drag=null;tray.hidden=!txt;msg.textContent=txt;$('tripPause').hidden=$('tripSpeed').hidden=!txt||!run;$('tripEnd').textContent='关闭';document.body.classList.remove('travelling')}
 const prompt=$('ridePrompt'),input=$('tripSearch'),pad=$('ridePad'),heading=$('headingHint');
 const connected=lots.filter(l=>delta(l,near(tripGraph[1][0],l))<=7.5&&delta(l,near(tripGraph[0][0],l))<=7.5);
 const ground=()=>walkMode&&!anim&&state.d<1&&!touring&&!routeRun;
 function bayAt(q=here()){let l=near(connected,q);return delta(l,q)<=7.5?l:null}
 function stationAt(){let s=near(stops,here(),xy);return delta(xy(s),here())<=6.6?s:null}
 const canUnlock=()=>!!(ground()&&!run&&bayAt());
 let modePick=0,dismissed=null,action=null,driveKeys=new Set(),onRoad;
 const catalog=places.filter(p=>p.g!=='路线').sort((a,b)=>a.n.localeCompare(b.n,'zh'));
 function listChoices(){let q=input.value.trim().replace(/\s/g,'');if(modePick===2)q=q.replace(/小白|站$/g,'');let items=modePick===2?stops.filter(s=>s!==stationAt()):catalog;
  let title=p=>modePick===2?p.name+'站':p.n;
  let matches=items.filter(p=>title(p).replace(/\s/g,'').includes(q)||modePick===2&&p.p.alias.includes(q)||modePick!==2&&q&&match(p).includes(q));matches.sort((a,b)=>Number(title(b).startsWith(q))-Number(title(a).startsWith(q)));
  menu.replaceChildren();for(let p of matches)menu.add(new Option(title(p),modePick===2?stops.indexOf(p):p.i));menu.selectedIndex=matches.length?0:-1;
  for(let id of ['byFoot','byBus','byBike'])$(id).disabled=!matches.length;refresh()
 }
 function refresh(){let at=stationAt(),ok=canUnlock();$('byBike').disabled=!ok||menu.selectedIndex<0;$('byBus').disabled=!ground()||!at||!!run||menu.selectedIndex<0;
  $('tripNote').textContent=menu.selectedIndex<0?'没找到匹配项，请换个关键词。':modePick===2?(at?'从'+at.name+'站出发，到站后点击「下车」。':'已离开站点。'):modePick===1?(ok?'W 前进 · S 刹车/倒车 · A / D 转向。沿蓝线骑到目的地附近的停车区，停车后确认还车。':'已离开停车区。'):'步行可直接出发。请靠近停车区解锁单车，或到小白站乘车。';
 }
 function open(m=0){if(run)return;if(document.pointerLockElement)document.exitPointerLock();modePick=m;tray.hidden=hint.hidden=prompt.hidden=$('life-menu').hidden=true;closeList();panel.hidden=false;
  $('tripHead').textContent=['校园出行','共享单车 · 选择目的地','乘坐小白 · 选择下车站'][m];input.placeholder=m===2?'输入站名，例如 图书馆':'输入目的地，例如 南门';input.value='';
  for(let [j,id] of ['byFoot','byBike','byBus'].entries())$(id).hidden=m!==j;
  $('toBay').hidden=$('toStop').hidden=$('followBus').hidden=m!==0;
  $('toBay').textContent=canUnlock()?'解锁共享单车':'步行去停车区';$('toStop').textContent=ground()&&stationAt()?'乘坐小白':'步行去小白站';listChoices();
  if(m!==2)menu.value=(selected&&catalog.includes(selected)?selected:places.find(p=>p.n==='又玄图书馆')).i;input.focus()
 }
 // Passing a stop is informational: never focus a control or change movement here.
 let offered=null;
 function offer(place,text,button,fn){
  const q=run?.leg.mode===1?[run.x,run.z]:here();
  if(dismissed&&delta(q,Array.isArray(dismissed)?dismissed:xy(dismissed))>11) dismissed=null;
  offered=place;action=fn;
  const hidden=!place||place===dismissed;
  if(prompt.hidden!==hidden||hint.hidden!==hidden)prompt.hidden=hint.hidden=hidden;
  if(hidden)return;
  if($('promptText').textContent!==text)$('promptText').textContent=text;
  if(hint.textContent!==button)hint.textContent=button;
 }
 function interact(){
  if(prompt.hidden||!panel.hidden||document.querySelector('dialog[open]'))return;
  if(run){if(run.leg.mode!==1||bayAt([run.x,run.z])!==offered)return}
  else if(!ground()||(Array.isArray(offered)?bayAt():stationAt())!==offered)return;
  action?.();
 }
 window.addEventListener('keydown',e=>{
  if(e.code!=='KeyR'||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.target.closest?.('input,textarea,select,[contenteditable]'))return;
  interact();
 });
 function nearby(){let s=stationAt(),p=bayAt();if(!panel.hidden){refresh();return}if(!ground()||!$('life-menu').hidden||viewer.open||help.open||document.activeElement===query){prompt.hidden=true;return}
  if(s&&(!p||delta(xy(s),here())<=delta(p,here())))offer(s,s.name+'站','乘坐小白',()=>open(2));
  else if(p)offer(p,'单车停放区','解锁单车',()=>open(1));else offer(null)
 }
 function begin(l){if(!l){$('tripNote').textContent='已在附近，或无法接入该路线。';return}cancel();closeList();deselect();setWalk(true);if(paper.visible)overlay();for(let k in keys)delete keys[k];start=true;saved=labels;labels=false;$('lab').classList.remove('on');$('life-menu').hidden=panel.hidden=hint.hidden=prompt.hidden=true;tray.hidden=false;document.body.classList.add('travelling');$('tripEnd').textContent='退出';$('tripPause').hidden=false;$('tripSpeed').hidden=l.mode===1;$('tripPause').textContent='暂停';$('tripSpeed').textContent='1×';rate=1;paused=false;run={leg:l,t:0,first:true};pan=tilt=0;driveKeys.clear();dismissed=null;document.activeElement.blur();
  if(l.points)draw(l.points);
  if(l.mode===2){if(!cabin){cabin=campusLife.busBody(20);scene.add(cabin)}cabin.visible=true}
  if(l.mode===1){bike??=riderRig();onRoad??=roadTest();bike.visible=true;heading.hidden=pad.hidden=false;let [x,z,a]=l.line.at(0);Object.assign(run,{x,z,a,speed:0,lastRoute:[x,z],cursor:0,steer:0});$('tripEnd').textContent='取消骑行'}dirty=true
 }
 function go(m){let from=here();if(m==='bay'||m==='stop'){
   let isBay=m==='bay';if(isBay?canUnlock():ground()&&stationAt())return open(isBay?1:2);
   let q=isBay?near(connected,from):xy(near(stops,from,xy)),r=routeFor(0,from,q);if(!r){let [x,z]=near(tripGraph[0][0],q);cancel();setWalk(true);fly({...state,x,z,y:1.58,d:0,pitch:.1},true);panel.hidden=true;return}return begin({...r,mode:0,title:isBay?'步行去停车区':'步行去小白站',transfer:true})
  }
  if(menu.selectedIndex<0)return;
  if(m===2){let a=stationAt(),b=stops[+menu.value];if(!ground()||!a||a===b||!b||modePick!==2)return refresh();let r=routeFor(2,stopPos(a),stopPos(b));return begin(r&&{...r,mode:m,title:a.name+' → '+b.name+'站',stop:b})}
  let target=places[+menu.value];if(!target)return;let to=xy(target);
  if(target.ty==='dorm'||target.g==='食堂'||target.n==='文旅学院'||target.n.startsWith('领先楼'))to=frameAt(target.x,target.z,target.angle).at(target.n.startsWith('C ·')?10:0,target.h*.5+3);
  if(m===1){if(!canUnlock()||modePick!==1)return refresh();let origin=bayAt(),dest=near(connected,to),r=routeFor(1,origin,dest);return begin(r&&{...r,mode:m,title:target.n,origin,dest})}
  let r=routeFor(0,from,to);begin(r&&{...r,mode:0,title:target.n})
 }
 function follow(){let b=near(campusLife.buses.filter((q,i)=>q.k<2&&(!campusLife.low||i<2)),here(),v=>v.line.at(v.t));campusLife.set('cars',true);begin({mode:3,b,title:'跟车 · 环线 '+(b.k+1)});campusLife.prefer(b.k)}
 function ride(dt){let r=run,l=r.leg,pressed=k=>Number(driveKeys.has('Key'+k)),turn=pressed('A')-pressed('D'),power=pressed('W')-pressed('S');
  r.steer+=(turn-r.steer)*Math.min(1,dt*12);r.a+=r.steer*dt*(1.95-.093*Math.abs(r.speed));
  let target=power>0?campusSpeeds.bike:power<0?-1.8:0,accel=power*r.speed<0?8:power?4.1:4.25;r.speed+=clamp(target-r.speed,-dt*accel,dt*accel);
  const gap=campusLife.clearance(r.x,r.z,r.a+(r.speed<0?PI:0),.97,.38),limit=Math.max(0,(gap-.55)*1.4);
  const yielding=Math.abs(r.speed)>limit;if(yielding)r.speed=Math.sign(r.speed)*limit;
  let dx=Math.sin(r.a),dz=Math.cos(r.a),travel=r.speed*dt,steps=Math.ceil(Math.abs(travel)/.14),wall=false;
  for(let i=0;i<steps;i++){let x=r.x+travel*dx/steps,z=r.z+travel*dz/steps;if(!onRoad(x,z)||blocked(x+.65*dx,z+.65*dz)||blocked(x-.55*dx,z-.55*dz)){r.speed=0;wall=true;break}r.x=x;r.z=z;r.t+=Math.abs(travel/steps)}
  let q=[r.x,r.z],points=l.points,closest=near(points,q);r.cursor=points.indexOf(closest);
  if(delta(q,r.lastRoute)>3&&delta(closest,q)>2.4){let path=routeFor(1,q,l.dest);r.lastRoute=q;if(path){Object.assign(l,path);points=l.points;r.cursor=0;rail.geometry.dispose();rail.material.dispose();scene.remove(rail);draw(points)}}
  trimRail(r.cursor);
  let next=r.cursor;while(next<points.length-1&&delta(q,points[next])<5.4)next++;let [X,Z]=points[next],angle=Math.atan2(X-r.x,Z-r.z)-r.a,deg=Math.atan2(Math.sin(angle),Math.cos(angle))*180/PI;
  let dist=delta(q,points[r.cursor]);for(let i=r.cursor+1;i<points.length;i++)dist+=delta(points[i-1],points[i]);
  let p=bayAt(q),arrive=p===l.dest;let dir=arrive?'已到目标停车区':yielding?'前方有车 · 减速':wall?'前方不可通行':Math.abs(deg)>135?'↶ 请掉头':deg>24?'↖ 向左':deg< -24?'↗ 向右':'↑ 直行';
  heading.textContent=dir+'　'+l.title+' 附近停车区 · '+Math.round(dist)+' m';msg.textContent=Math.round(Math.abs(r.speed)*3.6)+' km/h　W 前进　S 刹车 / 倒车　A D 转向';
  if(p&&(p!==l.origin||r.t>12)){let slow=Math.abs(r.speed)<.65;offer(p,arrive?'目标停车区':'途经停车区',slow?'确认还车':'停车',()=>{if(!slow){r.speed=0;driveKeys.clear();return}if(bayAt([r.x,r.z])===p&&Math.abs(r.speed)<.65){end('已还车 · 可继续步行');dismissed=p}})}else offer(null);
  bike.position.set(r.x,.045,r.z);bike.rotation.set(0,r.a+PI,r.steer*Math.abs(r.speed)*.012,'YXZ');Object.assign(state,{x:r.x-dx*.28,z:r.z-dz*.28,d:0,y:1.46+.008*Math.sin(r.t*3),yaw:r.a+PI+pan,pitch:.331+tilt});dirty=true
 }
 function tick(dt){if(!run){if(++frameCount%5===0)nearby();return}let l=run.leg,{mode,line}=l;if(paused)dt=0;if(mode===1)return ride(dt);let x,z,a,remain=0;
  if(mode===3){let b=l.b;x=b.root.position.x;z=b.root.position.z;a=b.root.rotation.y;remain=(b.dest.t-b.t+b.line.length)%b.line.length}
  else{let speed=mode===2?Math.min(campusSpeeds.shuttle,Math.sqrt(8*(line.length-run.t))+.18):2.15;if(mode===2){let [u,v,h]=line.at(run.t),gap=campusLife.clearance(u,v,h,2.32,.89);
    let aim=Math.min(speed,Math.max(0,(gap-.9)*1.12/rate));run.speed=Math.min(aim,(run.speed||0)+dt*rate*4);speed=run.speed;
   }
   run.t=Math.min(line.length,run.t+dt*rate*speed);remain=line.length-run.t;[x,z,a]=line.at(run.t);let [u,v]=line.at(run.t-1.4),[X,Z]=line.at(run.t+2.8);a=Math.atan2(X-u,Z-v)}
  if(run.first)run.a=a;else run.a+=Math.atan2(Math.sin(a-run.a),Math.cos(a-run.a))*Math.min(1,dt*rate*9);a=run.a;run.first=false;
  if(mode===2){let ranges=rail.userData.ranges;while((run.seg||0)+1<ranges.length&&ranges[(run.seg||0)+1][0]<=run.t)run.seg=(run.seg||0)+1;trimRail(run.seg||0);cabin.position.set(x,.04,z);cabin.rotation.y=a}
  let shift=mode>=2?-.335:0,front=mode>=2?1.31:0;
  Object.assign(state,{x:x+shift*Math.cos(a)+front*Math.sin(a),z:z-shift*Math.sin(a)+front*Math.cos(a),y:mode>=2?1.614:1.59+.022*Math.sin(run.t*7),d:0,yaw:a+PI+pan,pitch:(mode>=2?.064:.14)+tilt});dirty=true;
  msg.textContent=l.title+'　'+(mode>=2?Math.round((mode===3?l.b.speed:run.speed)*3.6)+' km/h · ':'')+Math.ceil(remain)+' m'+(mode===3?' · 下一站 '+l.b.dest.name:'');if(remain||mode===3)return;
  if(mode===2){run.arrived=true;msg.textContent=l.stop.name+'站已到 · 请下车';$('tripEnd').textContent='下车';$('tripPause').hidden=$('tripSpeed').hidden=true;return}
  end(l.transfer?'':'已到 '+l.title+' 附近');nearby()
 }
 function leave(){let stop=run?.arrived&&run.leg.stop;end(stop?'已下车 · '+stop.name+'站':'');if(stop){let [x,z]=near(tripGraph[0][0].filter(q=>overWalk(...q)&&!blocked(...q)),xy(stop));state.x=x;state.z=z;dismissed=stop;dirty=true}}
 function resetKeys(){driveKeys.clear();if(run?.leg.mode===1)run.speed=0}
 const arrowKeys={ArrowUp:'KeyW',ArrowDown:'KeyS',ArrowLeft:'KeyA',ArrowRight:'KeyD'};
 for(let name of ['keydown','keyup'])window.addEventListener(name,e=>{const key=arrowKeys[e.code]||e.code;if(run?.leg.mode!==1||!/^Key[WASD]$/.test(key))return;e.preventDefault();e.stopImmediatePropagation();if(name==='keydown')driveKeys.add(key);else driveKeys.delete(key)},true);
 window.addEventListener('blur',resetKeys);document.addEventListener('visibilitychange',resetKeys);
 for(let b of pad.children){b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);driveKeys.add(b.dataset.key)};b.onlostpointercapture=b.onpointerup=b.onpointercancel=()=>driveKeys.delete(b.dataset.key)}
 input.oninput=listChoices;input.onkeydown=e=>{if(e.code!=='Escape')e.stopPropagation();if(e.key==='Enter'&&!e.isComposing)go(modePick);if(e.key==='ArrowDown')menu.focus()};menu.ondblclick=()=>go(modePick);
 $('journeyToggle').onclick=()=>panel.hidden?open():panel.hidden=true;hint.onclick=interact;hint.setAttribute('aria-keyshortcuts','R');$('notNow').onclick=()=>{dismissed=offered;offer(null)};$('journeyClose').onclick=()=>panel.hidden=true;
 $('toBay').onclick=()=>go('bay');$('toStop').onclick=()=>go('stop');$('byFoot').onclick=()=>go(0);$('byBike').onclick=()=>go(1);$('byBus').onclick=()=>go(2);$('followBus').onclick=follow;$('tripEnd').onclick=leave;
 $('tripPause').onclick=()=>{resetKeys();paused=!paused;$('tripPause').textContent=paused?'继续':'暂停'};$('tripSpeed').onclick=()=>{rate=rate===1?2:rate===2?4:1;$('tripSpeed').textContent=rate+'×'};
 for(let name of ['pointerdown','pointerup','pointermove','pointercancel','wheel'])view.addEventListener(name,e=>{if(!run)return;e.stopImmediatePropagation();if(name==='pointerdown'){view.setPointerCapture(e.pointerId);drag=[...campusScreen.point(e),pan,tilt]}else if(name==='pointermove'&&drag){let [x,y]=campusScreen.point(e);pan=drag[2]+(drag[0]-x)*.005;tilt=clamp(drag[3]+(y-drag[1])*.004,-1.15,1.12)}else drag=null},true);
 return {connected,tick,end,go,follow,routeFor,canUnlock,get active(){return run},get follower(){return run?.leg.b},get pace(){return paused?0:rate},get vehicle(){return cabin?.visible?cabin:null}}
})();
