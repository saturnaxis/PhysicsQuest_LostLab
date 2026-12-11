'use strict';
// P4: isolated shutter demonstrator, typed reference tickets and physical rewards.
const MuseumSync=(()=>{
 const ids=['mo-level-v1','mo-incline-v1','mo-drop-v1'];
 const line=240,oldDelay=3,maxTime=5;
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const fresh=()=>({slots:[false,false,false],delay:0,velocity:0,originalSeen:false,lastTrial:null,sealed:false,ticket:null,module:null,completed:false});
 const at=p=>p.room==='synchronizer';
 // Call only after the parent model has checked the reference states. Canonical ticket comparison also protects insertion.
 function references(p){const M=typeof MuseumModel!=='undefined'?MuseumModel:require('./museum-model.js');return [p.collected&&p.sealed&&same(p.ticket,M.certificate(p.scenarioVersion)),p.incline?.collected&&p.incline.sealed&&same(p.incline.ticket,M.incline.certificate()),p.drop?.collected&&p.drop.sealed&&same(p.drop.ticket,M.drop.certificate())].map(Boolean);}
 function motion(t,a=30){if(!Number.isFinite(t)||t<0||t>maxTime)throw RangeError('Outside demonstrator interval');return {t,x:.5*a*t*t,v:a*t};}
 function comparison(p,delay){if(!Number.isInteger(delay)||delay<0||delay>maxTime)throw RangeError('Invalid cam detent');const speed=p.ticket.outboundSpeed,a=p.incline.ticket.a,crossing=Math.sqrt(2*line/a),trigger=motion(delay,a);return {levelTime:line/speed,crossing,crossingSpeed:a*crossing,delay,triggerX:trigger.x,offset:trigger.x-line,phase:Math.sign(delay-crossing),duration:Math.max(delay,crossing)};}
 function insert(p,i){const s=p.sync;if(!at(p)||s.sealed||!p.clues.includes('MO-C13')||![0,1,2].includes(i)||!references(p)[i])return false;s.slots[i]=true;return true;}
 function ready(p){return p.sync.slots.every(Boolean)&&references(p).every(Boolean)&&['MO-C11','MO-C12','MO-C13'].every(k=>p.clues.includes(k));}
 const validVelocity=v=>Number.isInteger(v)&&v>=-200&&v<=200&&v%10===0;
 function set(p,k,n){const s=p.sync;if(!at(p)||s.sealed||!(['delay','velocity'].includes(k))||(k==='delay'?!Number.isInteger(n)||n<0||n>5:!validVelocity(n)))return false;if(s[k]!==n){s[k]=n||0;s.lastTrial=null;}return true;}
 function spin(n,i,d,negative=n<0){if(!validVelocity(n)||![0,1].includes(i)||!Number.isInteger(d))return null;const place=i?10:100;let mag=Math.abs(n);for(let j=0;j<Math.abs(d)%10;j++){const digit=Math.floor(mag/place)%10;for(let k=1;k<=10;k++){const next=mag+(((digit+Math.sign(d)*k+100)%10)-digit)*place;if(validVelocity((negative?-1:1)*next)){mag=next;break;}}}return (negative?-1:1)*mag||0;}
 function original(p){if(!at(p)||!ready(p))return false;p.sync.originalSeen=true;return true;}
 function trialResult(p){const s=p.sync,e=comparison(p,s.delay);return {delay:s.delay,velocity:s.velocity,event:e,accepted:e.phase===0&&s.velocity===Math.round(e.crossingSpeed/10)*10};}
 function trial(p){if(!at(p)||!ready(p)||p.sync.sealed)return false;p.sync.lastTrial=trialResult(p);return true;}
 function certificate(p){const old=comparison(p,oldDelay),correct=comparison(p,Math.round(old.crossing));return {type:'mo-timing-v1',verified:true,scenario:'mo-v1',sources:ids.slice(),line,levelSpeed:p.ticket.outboundSpeed,acceleration:p.incline.ticket.a,levelTime:old.levelTime,originalDelay:oldDelay,originalX:old.triggerX,shortfall:-old.offset,correctedDelay:correct.delay,correctedX:correct.triggerX,crossingSpeed:correct.crossingSpeed,clockResolution:p.drop.ticket.resolution,caveat:'Current reference comparison; historical causation not established.'};}
 function verify(p){const s=p.sync;if(!at(p)||!ready(p)||s.sealed||!s.lastTrial?.accepted||!same(s.lastTrial,trialResult(p)))return false;s.sealed=true;s.ticket=certificate(p);return true;}
 const moduleRecord=()=>({type:'mo-module-v1',scenario:'mo-v1',source:'mo-timing-v1'});
 function collect(p){const s=p.sync;if(!at(p)||!s.sealed||s.module||!ready(p)||!same(s.ticket,certificate(p)))return false;s.module=moduleRecord();return true;}
 function complete(p){const s=p.sync;if(p.room!=='dispatch'||!s.module||!p.clues.includes('MO-C19')||s.completed)return false;s.completed=true;return true;}
 function gate(p){return !!p.sync?.sealed&&same(p.sync.module,moduleRecord())&&ready(p)&&same(p.sync.ticket,certificate(p));}
 function validate(p){try{const s=p.sync,ids4=['MO-C11','MO-C12','MO-C13','MO-C19'];if(s===undefined)return !p.clues.some(k=>ids4.includes(k))&&!p.visited.includes('dispatch');if(!s||!Array.isArray(s.slots)||s.slots.length!==3||!s.slots.every(v=>typeof v==='boolean')||!['originalSeen','sealed','completed'].every(k=>typeof s[k]==='boolean')||!Number.isInteger(s.delay)||s.delay<0||s.delay>5||!validVelocity(s.velocity))return false;if(!p.visited.includes('synchronizer')&&!same(s,fresh()))return false;if(s.slots.some((v,i)=>v&&(!references(p)[i]||!p.clues.includes('MO-C13'))))return false;if(s.originalSeen&&!ready(p)||s.lastTrial!==null&&(!ready(p)||!same(s.lastTrial,trialResult(p))))return false;if(s.sealed?(!s.lastTrial?.accepted||!same(s.ticket,certificate(p))):s.ticket!==null||s.module!==null)return false;if(s.module!==null&&(!s.sealed||!same(s.module,moduleRecord())))return false;if(p.visited.includes('dispatch')&&!gate(p)||p.clues.includes('MO-C19')&&!gate(p)||s.completed&&(!gate(p)||!p.clues.includes('MO-C19')||!p.visited.includes('dispatch')))return false;return true;}catch{return false;}}
 return {ids,line,oldDelay,maxTime,fresh,references,motion,comparison,insert,ready,set,spin,original,trial,certificate,verify,moduleRecord,collect,complete,gate,validate};
})();
if(typeof module==='object')module.exports=MuseumSync;
