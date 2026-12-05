'use strict';
// Shared, deterministic supporting-puzzle models. Coordinates are board units, y down.
const RelayModel=(()=>{
 const angles=[0,45,90,135],slots=[-24,-12,0,12,24];
 const source=[35,155],receiver=[85,105],bounds=[10,10,290,210],half=15;
 const mounts=[{x:240,y:155,axis:'y'},{x:240,y:48,axis:'x'},{x:85,y:48,axis:'x'}];
 const center=(r,i)=>{const m=mounts[i],p=r['p'+(i+1)];return [m.x+(m.axis==='x'?p:0),m.y+(m.axis==='y'?p:0)];};
 const initial=()=>({m1:0,m2:0,m3:0,p1:24,p2:-24,p3:24,open:false});
 const solved=()=>({m1:45,m2:135,m3:45,p1:0,p2:0,p3:0,open:true});
 const valid=r=>!!r&&[1,2,3].every(i=>angles.includes(r['m'+i])&&slots.includes(r['p'+i]))&&typeof r.open==='boolean';
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]; const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
 const add=(a,b,t=1)=>[a[0]+b[0]*t,a[1]+b[1]*t];
 const rad=a=>a*Math.PI/180;
 function trace(r){
  let o=source.slice(),d=[1,0],points=[o],hits=[],reached=false;
  if(!valid(r))return {points,hits,reached,powered:false};
  for(let step=0;step<8;step++){
   // Nearest positive intersection with board, receiver, or a finite mirror segment.
   const limits=[d[0]>1e-8?(bounds[2]-o[0])/d[0]:d[0]<-1e-8?(bounds[0]-o[0])/d[0]:Infinity,d[1]>1e-8?(bounds[3]-o[1])/d[1]:d[1]<-1e-8?(bounds[1]-o[1])/d[1]:Infinity];
   let t=Math.min(...limits),kind='wall',idx=-1,normal;
   const q=[receiver[0]-o[0],receiver[1]-o[1]],along=dot(q,d),disc=8*8-(dot(q,q)-along*along);
   if(disc>=0){const v=along-Math.sqrt(disc);if(v>1e-6&&v<t){t=v;kind='receiver';}}
   for(let i=0;i<3;i++){
    const c=center(r,i),a=rad(r['m'+(i+1)]),u=[Math.cos(a),-Math.sin(a)],rel=[c[0]-o[0],c[1]-o[1]],den=cross(d,u);
    if(Math.abs(den)<1e-8)continue; // edge-on ray, no transverse interception
    const v=cross(rel,u)/den,s=cross(rel,d)/den;
    if(v>1e-6&&v<t&&Math.abs(s)<=half+1e-8){t=v;kind='mirror';idx=i;normal=[-u[1],u[0]];}
   }
   o=add(o,d,t);points.push(o);if(kind==='receiver'){reached=true;break;}if(kind!=='mirror')break;
   hits.push(idx+1);d=add(d,normal,-2*dot(d,normal));
  }
  return {points,hits,reached,powered:reached&&hits.join(',')==='1,2,3'};
 }
 function setAngle(r,i,a){if(!valid(r)||r.open||!Number.isInteger(i)||i<0||i>2||!Number.isFinite(a))return false;r['m'+(i+1)]=((Math.round(a/45)*45)%180+180)%180;return true;}
 function setPosition(r,i,p){if(!valid(r)||r.open||!Number.isInteger(i)||i<0||i>2||!Number.isFinite(p))return false;r['p'+(i+1)]=Math.max(-24,Math.min(24,Math.round(p/12)*12));return true;}
 // Three SPDT selectors route a single source through a chain. Wrong throws
 // terminate at insulated posts, never feed the next selector or receiver.
 const circuitRoutes=Object.freeze([Object.freeze(['B','dead-A']),Object.freeze(['dead-B','C']),Object.freeze(['receiver','dead-C'])]);
 function circuitTrace(s){if(!Array.isArray(s)||s.length!==3||!s.every(v=>v===0||v===1))return {powered:false,path:[]};const path=['source','A'];for(let i=0;i<3;i++){const next=circuitRoutes[i][s[i]];path.push(next);if(next.startsWith('dead-'))break;}return {powered:path.at(-1)==='receiver',path};}
 return {angles,slots,source,receiver,bounds,mounts,half,center,initial,solved,valid,trace,setAngle,setPosition,circuitRoutes,circuitTrace};
})();
if(typeof module==='object')module.exports=RelayModel;
