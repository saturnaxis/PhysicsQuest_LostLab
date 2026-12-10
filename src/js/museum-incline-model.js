'use strict';
// Museum-only P2 model. Finite-segment intersection algorithm adapted from relay-model.js;
// the Tower fixture and implementation are deliberately untouched.
const MuseumIncline=(()=>{
 const clone=v=>JSON.parse(JSON.stringify(v)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const angles=[0,45,90,135],slots=[-24,0,24],source=[28,165],receiver=[245,135],bounds=[10,10,290,210],half=10;
 const mounts=[{x:110,y:165,axis:'y'},{x:110,y:55,axis:'x'},{x:245,y:55,axis:'y'}];
 const initialPose=()=>({m1:45,m2:90,m3:0,p1:0,p2:24,p3:-24});
 const poseValid=r=>!!r&&[1,2,3].every(i=>angles.includes(r['m'+i])&&slots.includes(r['p'+i]));
 const center=(r,i)=>{const m=mounts[i],p=r['p'+(i+1)];return [m.x+(m.axis==='x'?p:0),m.y+(m.axis==='y'?p:0)];};
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],add=(a,b,t)=>[a[0]+t*b[0],a[1]+t*b[1]];
 function trace(r){let o=source.slice(),d=[1,0],points=[o],hits=[],reached=false;if(!poseValid(r))return {points,hits,reached,powered:false};for(let step=0;step<8;step++){let t=Math.min(...[0,1].map(i=>Math.abs(d[i])<1e-8?Infinity:((d[i]>0?bounds[i+2]:bounds[i])-o[i])/d[i])),kind='wall',idx=-1,normal;const q=[receiver[0]-o[0],receiver[1]-o[1]],along=dot(q,d),disc=64-(dot(q,q)-along*along);if(disc>=0){const v=along-Math.sqrt(disc);if(v>1e-6&&v<t){t=v;kind='receiver';}}for(let i=0;i<3;i++){const c=center(r,i),a=r['m'+(i+1)]*Math.PI/180,u=[Math.cos(a),-Math.sin(a)],rel=[c[0]-o[0],c[1]-o[1]],den=cross(d,u);if(Math.abs(den)<1e-8)continue;const v=cross(rel,u)/den,s=cross(rel,d)/den;if(v>1e-6&&v<t&&Math.abs(s)<=half+1e-8){t=v;kind='mirror';idx=i;normal=[-u[1],u[0]];}}o=add(o,d,t);points.push(o);if(kind==='receiver'){reached=true;break;}if(kind!=='mirror')break;hits.push(idx+1);d=add(d,normal,-2*dot(d,normal));}return {points,hits,reached,powered:reached&&hits.join(',')==='1,2,3'};}
 const motion=t=>{if(!Number.isFinite(t)||t<0||t>3)throw RangeError('Outside incline recording');return {t,x:15*t*t,v:30*t};};
 const samples=Object.freeze([0,1,2,3].map(t=>Object.freeze({...motion(t),v:t===2?null:motion(t).v})));
 const specs={a:[-100,100,10,'cm/s²','Acceleration'],v2:[-200,200,10,'cm/s','Tangent velocity at 2 s']};
 const expected=()=>({a:(samples[3].v-samples[1].v)/2,v2:motion(2).v});
 const validSetting=(k,v)=>Object.hasOwn(specs,k)&&Number.isInteger(v)&&v>=specs[k][0]&&v<=specs[k][1]&&v%10===0;
 const fresh=()=>({pose:initialPose(),opticalLatched:false,keeperWithdrawn:false,coverOpen:false,catchReady:false,observedIncline:false,traceExposed:false,traceRead:false,cursors:[0,0],settings:{a:0,v2:0},lastTrial:null,sealed:false,ticket:null,collected:false});
 const inTrace=p=>p.room==='trace-room',inHall=p=>p.room==='incline-hall';
 function adjust(p,i,kind,v){const s=p.incline;if(!inTrace(p)||s.opticalLatched||!Number.isInteger(i)||i<0||i>2||!Number.isFinite(v)||!['angle','position'].includes(kind))return false;s.pose[(kind==='angle'?'m':'p')+(i+1)]=kind==='angle'?((Math.round(v/45)*45)%180+180)%180:Math.max(-24,Math.min(24,Math.round(v/24)*24));return true;}
 function release(p){const s=p.incline;if(!inTrace(p)||s.opticalLatched||!trace(s.pose).powered)return false;s.opticalLatched=true;s.keeperWithdrawn=true;return true;}
 function openCover(p){const s=p.incline;if(!inTrace(p)||!s.keeperWithdrawn||s.coverOpen)return false;s.coverOpen=true;return true;}
 function cock(p){if(!inHall(p)||!p.clues.includes('MO-C04'))return false;p.incline.catchReady=true;return true;}
 function observe(p){const s=p.incline;if(!inHall(p)||!s.catchReady)return false;s.catchReady=false;s.observedIncline=true;return true;}
 function crank(p){const s=p.incline;if(!inTrace(p)||!s.coverOpen||!s.observedIncline||s.traceExposed)return false;s.traceExposed=true;return true;}
 function read(p){const s=p.incline;if(!inTrace(p)||!s.traceExposed||s.traceRead)return false;s.traceRead=true;if(!p.clues.includes('MO-C06'))p.clues.push('MO-C06');return true;}
 function cursor(p,i,v){const s=p.incline;if(!inTrace(p)||!s.traceRead||s.sealed||![0,1].includes(i)||!Number.isInteger(v)||v<0||v>3)return false;if(s.cursors[i]!==v){s.cursors[i]=v;s.lastTrial=null;}return true;}
 function set(p,k,v){const s=p.incline;if(!inTrace(p)||!s.traceRead||s.sealed||!validSetting(k,v))return false;if(s.settings[k]!==v){s.settings[k]=v||0;s.lastTrial=null;}return true;}
 // Two moving cylinders (hundreds and tens), fixed engraved zero; independent rotation.
 function spin(k,v,i,delta,negative=v<0){if(!validSetting(k,v)||![0,1].includes(i)||!Number.isInteger(delta))return null;const place=100/10**i,mag=Math.abs(v);let n=mag;for(let j=0;j<Math.abs(delta)%10;j++){const d=Math.floor(n/place)%10;for(let l=1;l<=10;l++){const candidate=n+(((d+Math.sign(delta)*l+100)%10)-d)*place;if(validSetting(k,(negative?-1:1)*candidate)){n=candidate;break;}}}return (negative?-1:1)*n||0;}
 const ready=p=>p.incline.opticalLatched&&p.incline.traceRead&&p.incline.observedIncline&&same(p.incline.cursors,[1,3]);
 const mismatch=s=>Object.keys(specs).filter(k=>s[k]!==expected()[k]);
 function trial(p){const s=p.incline;if(!inTrace(p)||!ready(p)||s.sealed)return false;s.lastTrial={settings:clone(s.settings),cursors:clone(s.cursors),accepted:!mismatch(s.settings).length};return true;}
 function certificate(){return {type:'mo-incline-v1',verified:true,scenario:'mo-v1',a:expected().a,v2:expected().v2,x0:0,v0:0,axis:'+x down incline',samples:[0,1,2,3].map(motion),resolution:10};}
 function verify(p){const s=p.incline;if(!inTrace(p)||s.sealed||!ready(p)||!s.lastTrial?.accepted||!same(s.lastTrial.settings,s.settings)||!same(s.lastTrial.cursors,s.cursors)||mismatch(s.settings).length)return false;s.sealed=true;s.ticket=certificate();return true;}
 function collect(p){const s=p.incline;if(!inTrace(p)||!s.sealed||s.collected||!same(s.ticket,certificate()))return false;s.collected=true;return true;}
 function validate(p){try{const s=p.incline;if(s===undefined)return !p.clues.some(k=>['MO-C04','MO-C05','MO-C06','MO-C07'].includes(k));if(!s||!poseValid(s.pose)||!['opticalLatched','keeperWithdrawn','coverOpen','catchReady','observedIncline','traceExposed','traceRead','sealed','collected'].every(k=>typeof s[k]==='boolean')||!Array.isArray(s.cursors)||s.cursors.length!==2||!s.cursors.every(v=>Number.isInteger(v)&&v>=0&&v<=3)||!s.settings||Object.keys(s.settings).length!==2||!Object.keys(specs).every(k=>validSetting(k,s.settings[k])))return false;if((s.catchReady||s.observedIncline)&&(!p.visited.includes('incline-hall')||!p.clues.includes('MO-C04')))return false;if((!same(s.pose,initialPose())||s.opticalLatched)&&!p.visited.includes('trace-room'))return false;if(s.opticalLatched&&!trace(s.pose).powered||s.keeperWithdrawn!==s.opticalLatched||s.coverOpen&&!s.keeperWithdrawn||s.traceExposed&&(!s.coverOpen||!s.observedIncline)||s.traceRead&&!s.traceExposed||s.traceRead!==p.clues.includes('MO-C06')||p.clues.includes('MO-C07')&&!s.traceRead)return false;if(!s.traceRead&&(!same(s.cursors,[0,0])||!same(s.settings,{a:0,v2:0})))return false;if(s.lastTrial!==null&&(!ready(p)||!same(s.lastTrial.settings,s.settings)||!same(s.lastTrial.cursors,s.cursors)||s.lastTrial.accepted!==!mismatch(s.settings).length))return false;return s.sealed?!!s.lastTrial?.accepted&&same(s.ticket,certificate()):s.ticket===null&&!s.collected;}catch{return false;}}
 return {angles,slots,source,receiver,bounds,half,mounts,center,trace,initialPose,poseValid,motion,samples,specs,expected,validSetting,fresh,adjust,release,openCover,cock,observe,crank,read,cursor,set,spin,ready,mismatch,trial,certificate,verify,collect,validate};
})();
if(typeof module==='object')module.exports=MuseumIncline;
