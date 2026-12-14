'use strict';
// Fictional local commissioning and review, separate from the four scientific certificates.
const MuseumRailway=(()=>{
 const phases=['interior','platform','boarded','outbound','stopped','wayside','ready','resumed','arrived'];
 const survey={east:30,north:-40,radial:50},motion={dx:100,v:20};
 const specs={east:[-90,90,10],north:[-90,90,10],radial:[0,90,10],dx:[-900,900,10],v:[-99,99,1]};
 const records={notice:['Harlan’s operating notice','Historical record','If the survey and motion references disagree, hold the service here. An unverified departure is not to be authorized. — Director Harlan'],vale:['Vale’s folded field note','Witness claim','A stop tells me that the mechanism responded. It does not tell me which observation was in error. I must retain the original strip before attempting another run. — M. Vale'],keeper:['Wayside keeper’s register','Historical record','Service held at the wayside post. No matching entry received from the town. Original strip retained. Further entry to follow. [The next page is absent.]'],crest:['Recurring monument motif','Observation','The wayside monument bears a familiar service motif. Its origin and commissioner are not established.']};
 const fresh=()=>({phase:'interior',angle:0,coupled:false,points:[false,false],proved:false,docked:false,commissioned:false,survey:{east:0,north:0,radial:0},motion:{dx:0,v:0},surveyOK:false,motionOK:false,marker:[0,0],observed:false,traceSeen:false,restored:false,lore:[]});
 const at=(p,...ph)=>ph.includes(p.railway.phase), completed=p=>!!p.sync?.completed&&!!p.sync.module;
 const unlocked=p=>p.railway.coupled&&p.railway.proved&&p.railway.commissioned&&!p.railway.docked;
 const match=(a,b)=>Object.keys(b).every(k=>a[k]===b[k]);
 const valid=(k,v)=>Number.isInteger(v)&&v>=specs[k][0]&&v<=specs[k][1]&&v%specs[k][2]===0;
 function rotate(p,delta){let r=p.railway;if(!at(p,'interior')||p.room!=='workshop'||r.coupled||!Number.isInteger(delta))return false;r.angle=((r.angle+delta)%8+8)%8;return true;}
 function couple(p){const r=p.railway;if(!at(p,'interior')||p.room!=='workshop'||r.angle!==2)return false;r.coupled=true;return true;}
 function platform(p){if(!at(p,'interior')||p.room!=='dispatch'||!completed(p))return false;p.railway.phase='platform';return true;}
 // Returning is always possible: explicitly withdraw the temporarily seated module before leaving.
 function back(p){if(!at(p,'platform'))return false;if(p.railway.docked&&!recover(p))return false;p.railway.phase='interior';return true;}
 function point(p,i){const r=p.railway;if(!at(p,'platform')||![0,1].includes(i))return false;r.points[i]=!r.points[i];r.proved=false;r.commissioned=false;return true;}
 function prove(p){const r=p.railway;if(!at(p,'platform')||!r.points.every(Boolean))return false;r.proved=true;return true;}
 function dock(p){if(!at(p,'platform')||!completed(p)||p.railway.docked)return false;p.railway.docked=true;return true;}
 function commission(p){const r=p.railway;if(!at(p,'platform')||!r.docked||!r.coupled||!r.proved)return false;r.commissioned=true;return true;}
 function recover(p){if(!at(p,'platform')||!p.railway.docked)return false;p.railway.docked=false;return true;}
 function transition(p,next){const r=p.railway;const allowed={platform:['boarded'],boarded:['platform','outbound'],outbound:['stopped'],stopped:['wayside'],wayside:['stopped','ready'],ready:['wayside','resumed'],resumed:['arrived']};if(!allowed[r.phase]?.includes(next))return false;if(next==='boarded'&&r.docked||next==='outbound'&&!unlocked(p)||next==='ready'&&!r.restored||next==='resumed'&&!r.restored)return false;r.phase=next;return true;}
 function set(p,k,n){const r=p.railway;if(!at(p,'wayside')||!Object.hasOwn(specs,k)||!valid(k,n))return false;const isSurvey=Object.hasOwn(survey,k);if(isSurvey?r.surveyOK:r.motionOK)return false;r[isSurvey?'survey':'motion'][k]=n;return true;}
 // Cycle through legal detents without carrying into another cylinder.
 function spin(k,value,index,delta,negative=value<0){if(!Object.hasOwn(specs,k)||!valid(k,value)||!Number.isInteger(index)||!Number.isInteger(delta))return null;const [min,max,step]=specs[k],digits=String(Math.floor(max/step)).length;if(index<0||index>=digits)return null;const place=step*10**(digits-index-1),sign=min<0&&negative?-1:1;let mag=Math.abs(value);for(let j=0;j<Math.abs(delta)%10;j++){const d=Math.floor(mag/place)%10;for(let l=1;l<=10;l++){const next=mag+(((d+Math.sign(delta)*l+100)%10)-d)*place;if(valid(k,sign*next)){mag=next;break;}}}return sign*mag||0;}
 function marker(p,i,t){const r=p.railway;if(!at(p,'wayside')||r.motionOK||![0,1].includes(i)||![0,2,5].includes(t))return false;r.marker[i]=t;return true;}
 function observe(p){if(!at(p,'wayside'))return false;p.railway.observed=true;return true;}
 function read(p){if(!at(p,'wayside')||!p.railway.observed)return false;p.railway.traceSeen=true;return true;}
 function verify(p,k){const r=p.railway;if(!at(p,'wayside'))return false;if(k==='survey'&&match(r.survey,survey)){r.surveyOK=true;return true;}if(k==='motion'&&r.traceSeen&&r.marker[0]===0&&r.marker[1]===5&&match(r.motion,motion)){r.motionOK=true;return true;}return false;}
 function restore(p){const r=p.railway;if(!at(p,'wayside')||!r.surveyOK||!r.motionOK)return false;r.restored=true;return true;}
 function discover(p,k){if(!at(p,'wayside')||!Object.hasOwn(records,k))return false;if(!p.railway.lore.includes(k))p.railway.lore.push(k);return true;}
 function validate(p){try{const r=p.railway;if(r===undefined)return true;if(!phases.includes(r.phase)||!Number.isInteger(r.angle)||r.angle<0||r.angle>7||!['coupled','proved','docked','commissioned','surveyOK','motionOK','observed','traceSeen','restored'].every(k=>typeof r[k]==='boolean')||!Array.isArray(r.points)||r.points.length!==2||!r.points.every(v=>typeof v==='boolean')||!Array.isArray(r.marker)||r.marker.length!==2||!r.marker.every(t=>[0,2,5].includes(t))||!Array.isArray(r.lore)||new Set(r.lore).size!==r.lore.length||r.lore.some(k=>!Object.hasOwn(records,k))||!Object.keys(survey).every(k=>valid(k,r.survey[k]))||!Object.keys(motion).every(k=>valid(k,r.motion[k])))return false;
 if((r.angle||r.coupled)&&!p.visited.includes('workshop')||r.coupled&&r.angle!==2||r.proved&&!r.points.every(Boolean)||r.commissioned&&(!r.proved||!r.coupled)||r.docked&&r.phase!=='platform')return false;
 if((r.phase!=='interior'||r.points.some(Boolean)||r.proved||r.commissioned)&&!completed(p)||r.phase!=='interior'&&p.room!=='dispatch')return false;
 const after=phases.indexOf(r.phase)>=4;if(phases.indexOf(r.phase)>=3&&!unlocked(p)||!after&&(r.surveyOK||r.motionOK||r.observed||r.traceSeen||r.restored||r.lore.length||r.marker.some(Boolean)||Object.values(r.survey).some(Boolean)||Object.values(r.motion).some(Boolean)))return false;
 if(r.traceSeen&&!r.observed||r.surveyOK&&!match(r.survey,survey)||r.motionOK&&(!r.traceSeen||!match(r.motion,motion)||r.marker[0]!==0||r.marker[1]!==5)||r.restored&&(!r.surveyOK||!r.motionOK)||['ready','resumed','arrived'].includes(r.phase)&&!r.restored)return false;return true;}catch{return false;}}
 function normalize(p){if(!p.railway)p.railway=fresh();if(p.railway.phase==='outbound')p.railway.phase='stopped';if(p.railway.phase==='resumed')p.railway.phase='arrived';return p;}
 return {fresh,rotate,couple,platform,back,point,prove,dock,commission,recover,transition,set,spin,marker,observe,read,verify,restore,discover,validate,normalize,unlocked,specs,survey,motion,records};
})();
if(typeof module==='object')module.exports=MuseumRailway;
