'use strict';
// Independent oracle for the documented observations, not a runtime model.
const levelSamples=Object.freeze([[0,-40],[3,200],[4,200],[6,40]].map(Object.freeze));
function levelPosition(t){if(!Number.isFinite(t)||t<0||t>6)throw RangeError('outside reference interval');return t<=3?-40+80*t:t<=4?200:200-80*(t-4);}
function levelSummary(){const dt=levelSamples.at(-1)[0]-levelSamples[0][0],dx=levelSamples.at(-1)[1]-levelSamples[0][1],path=levelSamples.slice(1).reduce((n,p,i)=>n+Math.abs(p[1]-levelSamples[i][1]),0);return {dt,dx,path,meanVelocity:dx/dt,meanSpeed:path/dt};}
function incline(t){if(!Number.isFinite(t)||t<0||t>3)throw RangeError('outside current trace');return {x:15*t*t,v:30*t,a:30};}
function secant(t0,t1){if(t1<=t0)throw RangeError('positive interval required');return (incline(t1).x-incline(t0).x)/(t1-t0);}
module.exports={levelSamples,levelPosition,levelSummary,incline,secant};
