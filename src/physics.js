(function(root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LabPhysics = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function() {
  'use strict';
  const g = 9.81;
  const radians = degrees => degrees * Math.PI / 180;
  const near = (a,b,tolerance) => Number.isFinite(a) && Math.abs(a-b) <= tolerance + 1e-9;
  const round = (v,n=3) => Number(v.toFixed(n));
  const sig = (v,n=3) => Number(v.toPrecision(n));
  // Accept the correctly rounded value or additional precision that rounds to it.
  const matchesSigFigs = (value, expected, digits=3) => Number.isFinite(value) && Number.isFinite(expected) && Number(value.toPrecision(digits)) === Number(expected.toPrecision(digits));
  function hash(text) {
    let h = 2166136261;
    for (const c of String(text)) { h ^= c.charCodeAt(0); h = Math.imul(h,16777619); }
    return h >>> 0;
  }
  function scenario(seed) {
    let state = hash(seed);
    const pick = a => { state = (Math.imul(state,1664525)+1013904223) >>> 0; return a[Math.floor(state/4294967296*a.length)]; };
    const x0 = pick([4,6,8]), y0 = pick([3,5,7]);
    const dx = pick([24,27,30,33,36]), dy = pick([2,3,4]);
    const angle = pick([40,45,50]);
    const drop = pick([4,5,6]);
    const testSpeed = pick([10.0,10.2,10.9,11.0]);
    const calibrationRange = sig(testSpeed*Math.sqrt(2*drop/g));
    const current = pick([1.2,1.5,1.8,2.1]);
    const width = pick([24,30,36]);
    const north = pick([3,4,5]);
    return {x0,y0,x1:x0+dx,y1:y0+dy,dx,dy,angle,drop,testSpeed,calibrationRange,current,width,north,targetHalfHeight:0.3};
  }
  function surveyAlignment(s,dx,dy) {
    if(!Number.isInteger(dx)||!Number.isInteger(dy)||Math.abs(dx)>50||Math.abs(dy)>12)throw new RangeError('Invalid survey dial settings');
    const headX=s.x0+dx,headY=s.y0+dy;
    return {dx,dy,headX,headY,success:near(headX,s.x1,.05)&&near(headY,s.y1,.05)};
  }
  function calibration(s) { const time = Math.sqrt(2*s.drop/g); return {time,speed:s.calibrationRange/sig(time)}; }
  function horizontalTest(s,prediction) {
    if(!Number.isFinite(prediction)||prediction<=0||prediction>3)throw new RangeError('Invalid timer prediction');
    const time=Math.sqrt(2*s.drop/g), speed=s.testSpeed;
    const measuredTime=sig(time), measuredRange=sig(speed*time);
    return {prediction,measuredTime,measuredRange,time,speed,accepted:matchesSigFigs(prediction,time,3)};
  }
  function speedTest(s,measuredTime,speed) {
    if(!Number.isFinite(measuredTime)||measuredTime<=0||measuredTime>3||!Number.isFinite(speed)||speed<0||speed>20)throw new RangeError('Invalid speed bench settings');
    const shot=horizontalTest(s,1), predictedRange=speed*measuredTime;
    const timeOK=near(measuredTime,shot.measuredTime,1e-9), rangeOK=near(predictedRange,shot.measuredRange,.05*shot.measuredTime);
    return {measuredTime,speed,predictedRange,measuredRange:shot.measuredRange,timeOK,rangeOK,accepted:timeOK&&rangeOK};
  }
  function calibrationReport(s,shot,bench,time,speed) {
    return Boolean(shot?.accepted&&bench?.accepted&&near(time,shot.measuredTime,1e-9)&&near(speed,bench.speed,1e-9));
  }
  const receiverCentre = s => s.dy + s.targetHalfHeight;
  const launchDrop = s => s.dx*Math.tan(radians(s.angle)) - receiverCentre(s);
  function requiredSpeed(s, drop = launchDrop(s)) {
    return Math.sqrt(g*s.dx*s.dx/(2*Math.cos(radians(s.angle))**2*drop));
  }
  function projectile(s,dial) {
    if (!Number.isFinite(dial) || dial < 5 || dial > 40) throw new RangeError('Dial must be 5–40');
    const a=radians(s.angle), speed=dial, vx=speed*Math.cos(a), vy=speed*Math.sin(a);
    const targetTime=s.dx/vx, groundTime=2*vy/g;
    const time=Math.min(targetTime,groundTime), x=vx*time, y=Math.max(0,vy*time-g*time*time/2);
    const reached=targetTime <= groundTime+1e-9;
    const error=reached ? y-receiverCentre(s) : null;
    const success=reached && near(y,receiverCentre(s),s.targetHalfHeight) && vy-g*time < 0;
    const samples=Array.from({length:61},(_,i)=>{const t=time*i/60;return {t,x:vx*t,y:Math.max(0,vy*t-g*t*t/2),vx,vy:vy-g*t};});
    return {speed,vx,vy,time,x,y,error,reached,success,samples};
  }
  function ferry(s,east,north) {
    if (!Number.isFinite(east)||!Number.isFinite(north)||east < -8||east > 8||north <= 0||north > 8) throw new RangeError('Invalid ferry velocity');
    const groundEast=east+s.current, time=s.width/north, drift=groundEast*time;
    return {east,north,groundEast,time,drift,success:near(drift,0,0.3)&&near(north,s.north,0.05)};
  }
  // Fixed engine speed; heading is signed east of north. The dock is 0.30 m either side of center.
  function helmCrossing(s,heading) {
    if(!Number.isFinite(heading)||Math.abs(heading)>60)throw new RangeError('Heading must be within 60 degrees of north');
    const speed=s.north, east=speed*Math.sin(radians(heading)),north=speed*Math.cos(radians(heading));
    const groundEast=east+s.current,time=s.width/north,drift=groundEast*time;
    return {heading,speed,east,north,groundEast,time,drift,success:near(drift,0,.3)};
  }
  // Rotate the legacy northbound frame clockwise into the eastbound channel.
  // Positive heading is south of east, negative heading is north of east.
  function eastCrossing(s,heading) {
    const r=helmCrossing(s,heading);
    return {...r,frame:'eastbound',waterEast:r.north,waterNorth:-r.east,shoreEast:r.north,shoreNorth:-r.groundEast,driftSouth:r.drift};
  }
  function roofScenario(seed) {
    const n = hash(seed);
    return {radius:[1.20,1.50,1.80][n%3], target:[3.00,4.50,6.00][Math.floor(n/3)%3]};
  }
  function roofRangeScenario(seed) {
    const index = hash(seed) % 27;
    return {
      station: [12,-4,18],
      buoy: [[92,116,140][index%3],[-35,20,44][Math.floor(index/3)%3],[-2,0,2][Math.floor(index/9)]],
      maxRange: 120
    };
  }
  function roofRange({station,buoy,maxRange}, components, distance) {
    const displacement = buoy.map((value,axis)=>value-station[axis]);
    const range = Math.hypot(...displacement);
    return {
      displacement, range, inRange:range<=maxRange,
      accepted:displacement.every((value,axis)=>value===components[axis]) && distance===round(range,1)
    };
  }
  function roofRotor({radius,target}, period) {
    if (!Number.isFinite(period)||period<=0||period>9.99) throw new RangeError('Invalid rotor period');
    const omega = 2*Math.PI/period;
    const acceleration = omega**2*radius;
    const expected = round(2*Math.PI*Math.sqrt(radius/target),2);
    return {period,acceleration,success:round(period,2)===expected};
  }
  // Independent enclosed upward test: integer speed and fixed elevation, no core interlock.
  function apexScenario(seed) { return {speed: 6 + hash(String(seed)+'-apex') % 5, angle: 30, gravity:g}; }
  function apexExposure({speed,angle,gravity}, time) {
    const vy0=speed*Math.sin(radians(angle)), vx=speed*Math.cos(radians(angle));
    const apexTime=vy0/gravity, apexHeight=vy0*vy0/(2*gravity), impactTime=2*apexTime;
    if(!Number.isFinite(time)||time<0||time>impactTime) return {valid:false};
    const accepted=Math.abs(time-round(apexTime,2))<1e-8;
    return {valid:true,accepted,time,apexTime,apexHeight,impactTime,x:vx*time,y:vy0*time-gravity*time*time/2,vy:vy0-gravity*time,phase:accepted?'apex':time<apexTime?'early':'late'};
  }
  return {apexScenario,apexExposure,eastCrossing,roofScenario,roofRotor,roofRangeScenario,roofRange,helmCrossing,g,near,round,sig,matchesSigFigs,scenario,surveyAlignment,calibration,horizontalTest,speedTest,calibrationReport,receiverCentre,launchDrop,requiredSpeed,projectile,ferry};
});
