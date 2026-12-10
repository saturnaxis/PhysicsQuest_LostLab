'use strict';
// P3: integer register detents in tenths; analytic free fall ends at first contact.
const MuseumDrop=(()=>{
 const g=9.8, y0=0, yf=-180, h=-yf/100, flight=Math.sqrt(2*h/g), velocity=-g*flight;
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b), clone=x=>JSON.parse(JSON.stringify(x));
 const specs={time:[0,20,'s','Flight time'],velocity:[-100,100,'m/s','Pre-contact velocity']};
 const expected=()=>({time:Math.round(flight*10),velocity:Math.round(velocity*10)});
 function motion(t){if(!Number.isFinite(t)||t<0||t>flight)throw RangeError('Outside free fall');return {t,y:-50*g*t*t,v:-g*t};}
 // Two independent modeled clock channels: direct event time and first crossing of the
 // module's own half-tick boundaries. Both report nearest tenth, not extra precision.
 function readings(){const master=Math.round(flight*10);let module=0;while(-50*g*((module+.5)/10)**2>yf)module++;return {master,module};}
 const fresh=()=>({catchY:-100,seated:false,shield:false,armed:[false,false],settings:{time:0,velocity:0},lastTrial:null,sealed:false,ticket:null,collected:false});
 const at=p=>p.room==='drop-lab',validCatch=y=>Number.isInteger(y)&&y>=-200&&y<=-50&&y%10===0;
 const validSetting=(k,n)=>Object.hasOwn(specs,k)&&Number.isInteger(n)&&n>=specs[k][0]&&n<=specs[k][1];
 function moveCatch(p,y){const s=p.drop;if(!at(p)||s.sealed||s.shield||!validCatch(y))return false;if(s.catchY!==y){s.catchY=y;s.seated=false;s.lastTrial=null;s.armed=[false,false];}return true;}
 function seat(p){const s=p.drop;if(!at(p)||s.sealed||s.shield||s.catchY!==yf||!p.clues.includes('MO-C08'))return false;s.seated=true;return true;}
 function shield(p,closed){const s=p.drop;if(!at(p)||s.sealed||typeof closed!=='boolean'||closed&&(!s.seated||!p.clues.includes('MO-C10')))return false;if(s.shield!==closed){s.shield=closed;s.lastTrial=null;s.armed=[false,false];}return true;}
 function arm(p,i){const s=p.drop;if(!at(p)||s.sealed||!s.seated||!s.shield||![0,1].includes(i))return false;s.armed[i]=true;s.lastTrial=null;return true;}
 function set(p,k,n){const s=p.drop;if(!at(p)||s.sealed||!validSetting(k,n))return false;if(s.settings[k]!==n){s.settings[k]=n||0;s.lastTrial=null;}return true;}
 function spin(k,n,i,delta,negative=n<0){if(!validSetting(k,n)||!Number.isInteger(i)||i<0||i>(k==='time'?1:2)||!Number.isInteger(delta))return null;const place=10**((k==='time'?1:2)-i);let mag=Math.abs(n);for(let j=0;j<Math.abs(delta)%10;j++){const d=Math.floor(mag/place)%10;for(let l=1;l<=10;l++){const candidate=mag+(((d+Math.sign(delta)*l+100)%10)-d)*place;if(validSetting(k,(negative?-1:1)*candidate)){mag=candidate;break;}}}return (negative?-1:1)*mag||0;}
 const ready=p=>p.drop.seated&&p.drop.catchY===yf&&p.drop.shield&&p.drop.armed.every(Boolean);
 const mismatch=s=>Object.keys(specs).filter(k=>s[k]!==expected()[k]);
 function trial(p){const s=p.drop;if(!at(p)||s.sealed||!ready(p))return false;s.lastTrial={settings:clone(s.settings),clocks:readings(),accepted:!mismatch(s.settings).length};s.armed=[false,false];return true;}
 function certificate(){const e=expected(),c=readings();return {type:'mo-drop-v1',verified:true,scenario:'mo-v1',y0:0,yf:-1.8,g,t:e.time/10,v:e.velocity/10,master:c.master/10,module:c.module/10,agreement:true,resolution:0.1,axis:'+y up'};}
 function verify(p){const s=p.drop;if(!at(p)||s.sealed||!s.seated||!s.shield||!s.lastTrial?.accepted||!same(s.lastTrial.settings,s.settings)||!same(s.lastTrial.clocks,readings())||mismatch(s.settings).length)return false;s.sealed=true;s.ticket=certificate();return true;}
 function collect(p){const s=p.drop;if(!at(p)||!s.sealed||s.collected||!same(s.ticket,certificate()))return false;s.collected=true;return true;}
 function validate(p){try{const s=p.drop;if(s===undefined)return !p.clues.some(k=>['MO-C08','MO-C09','MO-C10'].includes(k));if(!s||!validCatch(s.catchY)||!['seated','shield','sealed','collected'].every(k=>typeof s[k]==='boolean')||!Array.isArray(s.armed)||s.armed.length!==2||!s.armed.every(v=>typeof v==='boolean')||!s.settings||Object.keys(s.settings).length!==2||!Object.keys(specs).every(k=>validSetting(k,s.settings[k])))return false;if(!p.visited.includes('drop-lab')&&!same(s,fresh()))return false;if(s.seated&&(s.catchY!==yf||!p.clues.includes('MO-C08'))||s.shield&&(!s.seated||!p.clues.includes('MO-C10'))||s.armed.some(Boolean)&&!s.shield)return false;if(s.lastTrial!==null&&(!s.shield||s.armed.some(Boolean)||!same(s.lastTrial.settings,s.settings)||!same(s.lastTrial.clocks,readings())||s.lastTrial.accepted!==!mismatch(s.settings).length))return false;return s.sealed?!!s.lastTrial?.accepted&&same(s.ticket,certificate()):s.ticket===null&&!s.collected;}catch{return false;}}
 return {g,y0,yf,flight,velocity,specs,expected,motion,readings,fresh,moveCatch,seat,shield,arm,set,spin,ready,mismatch,trial,verify,certificate,collect,validate};
})();
if(typeof module==='object')module.exports=MuseumDrop;
