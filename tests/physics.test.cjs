const test=require('node:test'),assert=require('node:assert/strict'),P=require('../src/physics.js');
test('reproducible and variable investigation codes',()=>{assert.deepEqual(P.scenario('DEMO-04'),P.scenario('DEMO-04'));assert.notDeepEqual(P.scenario('DEMO-04'),P.scenario('TEST-42'));});
test('survey coordinates and directly measured laboratory speed agree',()=>{for(let i=0;i<1000;i++){const s=P.scenario('T'+i),c=P.calibration(s);assert.equal(s.x1-s.x0,s.dx);assert.equal(s.y1-s.y0,s.dy);assert.equal(P.round(c.speed,1),s.testSpeed);}});
test('all sampled seeds have a solvable descending launch with direct speed rounded to 0.1 m/s',()=>{for(let i=0;i<10000;i++){const s=P.scenario('C'+i),v=P.requiredSpeed(s),dial=P.round(v,1),r=P.projectile(s,dial);assert.ok(r.success,JSON.stringify({s,dial,r}));assert.equal(r.speed,dial);assert.ok(r.samples.every(p=>p.y>=0));assert.ok(Math.abs(r.x-s.dx)<1e-8);assert.ok(r.vy-P.g*r.time<0);}});
test('short shot stops at ground and fails; high shot fails',()=>{const s=P.scenario('DEMO-04');let r=P.projectile(s,5);assert.equal(r.reached,false);assert.equal(r.success,false);assert.equal(r.y,0);r=P.projectile(s,40);assert.equal(r.success,false);});
test('ferry cancels current in shore frame',()=>{const s=P.scenario('DEMO-04'),r=P.ferry(s,-s.current,s.north);assert.equal(r.drift,0);assert.equal(r.success,true);assert.equal(P.ferry(s,0,s.north).success,false);assert.equal(P.ferry(s,-s.current,s.north+1).success,false);});
test('invalid settings rejected',()=>{const s=P.scenario('A');assert.throws(()=>P.projectile(s,NaN));assert.throws(()=>P.projectile(s,41));assert.throws(()=>P.ferry(s,0,0));});
test('survey head locks only at receiver after signed relative travel',()=>{for(let i=0;i<1000;i++){const s=P.scenario('S'+i),r=P.surveyAlignment(s,s.dx,s.dy);assert.equal(r.headX,s.x1);assert.equal(r.headY,s.y1);assert.equal(r.success,true);assert.equal(P.surveyAlignment(s,s.dx+1,s.dy).success,false);assert.equal(P.surveyAlignment(s,s.dx,-s.dy).success,false);assert.equal(P.surveyAlignment(s,s.x1,s.y1).success,false);}const s=P.scenario('A');assert.throws(()=>P.surveyAlignment(s,51,0));assert.throws(()=>P.surveyAlignment(s,1.5,0));});
test('horizontal test measures flight time and range independently of timer prediction',()=>{for(let i=0;i<1000;i++){const s=P.scenario('LAB'+i),t=P.sig(Math.sqrt(2*s.drop/P.g)),r=P.horizontalTest(s,t),wrong=P.horizontalTest(s,.3);assert.equal(r.accepted,true);assert.equal(wrong.accepted,false);assert.equal(r.measuredRange,s.calibrationRange);assert.equal(wrong.measuredTime,r.measuredTime);assert.equal(wrong.measuredRange,r.measuredRange);assert.equal(r.speed,s.testSpeed);}});
test('speed bench and final computer accept a consistent measured record for every sampled investigation',()=>{for(let i=0;i<10000;i++){const s=P.scenario('LAB'+i),r=P.horizontalTest(s,P.sig(Math.sqrt(2*s.drop/P.g))),speed=P.round(r.measuredRange/r.measuredTime,1),b=P.speedTest(s,r.measuredTime,speed);assert.ok(b.accepted);assert.ok(!P.speedTest(s,r.measuredTime+.02,speed).accepted);assert.ok(!P.speedTest(s,r.measuredTime,speed+1).accepted);assert.ok(P.calibrationReport(s,r,b,r.measuredTime,speed));assert.ok(!P.calibrationReport(s,r,b,r.measuredTime,speed+.1));assert.ok(!P.calibrationReport(s,null,b,r.measuredTime,speed));assert.ok(!P.calibrationReport(s,r,null,r.measuredTime,speed));}});
test('invalid timer and comparator settings are rejected',()=>{const s=P.scenario('A');assert.throws(()=>P.horizontalTest(s,0));assert.throws(()=>P.horizontalTest(s,NaN));assert.throws(()=>P.speedTest(s,0,8));assert.throws(()=>P.speedTest(s,1,21));});

test('flight predictions use three significant figures, not decimal places or a fixed tolerance',()=>{for(const [drop,correct,incorrect] of [[4,.903,.904],[5,1.01,1.02],[6,1.11,1.12]]){const s={...P.scenario('A'),drop};assert.ok(P.horizontalTest(s,correct).accepted);assert.ok(P.horizontalTest(s,Math.sqrt(2*drop/P.g)).accepted);assert.ok(!P.horizontalTest(s,incorrect).accepted);}assert.ok(!P.matchesSigFigs(.90,.903047));assert.ok(P.matchesSigFigs(1.010,1.009637));assert.ok(!P.matchesSigFigs(NaN,1));});

test('fixed-throttle ferry heading reaches the opposite dock for 10,000 seeds',()=>{for(let i=0;i<10000;i++){const s=P.scenario('HELM'+i),heading=P.round(-Math.asin(s.current/s.north)*180/Math.PI,1),r=P.helmCrossing(s,heading);assert.ok(r.success);assert.ok(Math.abs(r.drift)<=.3);assert.ok(!P.helmCrossing(s,0).success);assert.ok(!P.helmCrossing(s,-heading).success);assert.ok(Math.abs(Math.hypot(r.east,r.north)-s.north)<1e-9);}assert.throws(()=>P.helmCrossing(P.scenario('A'),61));});
test('exhaust every supported launcher, laboratory and ferry parameter combination with displayed precision',()=>{const base=P.scenario('A');let n=0;for(const dx of [24,27,30,33,36])for(const dy of [2,3,4])for(const angle of [40,45,50]){const s={...base,dx,dy,angle};const drop=P.round(P.launchDrop(s),3),speed=P.round(P.requiredSpeed(s,drop),1);assert.ok(P.projectile(s,speed).success);n++;}assert.equal(n,45);for(const drop of [4,5,6])for(const testSpeed of [10.0,10.2,10.9,11.0]){const s={...base,drop,testSpeed},r=P.horizontalTest(s,Number(Math.sqrt(2*drop/P.g).toPrecision(3))),speed=P.round(r.measuredRange/r.measuredTime,1);assert.ok(r.accepted);assert.ok(P.speedTest(s,r.measuredTime,speed).accepted);assert.equal(speed,testSpeed);}for(const current of [1.2,1.5,1.8,2.1])for(const width of [24,30,36])for(const north of [3,4,5]){const s={...base,current,width,north};assert.ok(P.helmCrossing(s,P.round(-Math.asin(current/north)*180/Math.PI,1)).success);}});

test('three-significant-figure measurements reproduce the true speed without hidden digits',()=>{for(const drop of [4,5,6])for(const testSpeed of [10,10.2,10.9,11]){const s={...P.scenario('A'),drop,testSpeed};const t=Math.sqrt(2*drop/P.g),r=P.horizontalTest(s,P.sig(t));assert.equal(r.measuredTime,P.sig(t));assert.equal(r.measuredRange,P.sig(testSpeed*t));assert.ok(Math.abs(r.measuredRange/r.measuredTime-testSpeed)<.025);assert.ok(P.speedTest(s,r.measuredTime,testSpeed).accepted);assert.ok(!P.speedTest(s,r.measuredTime,testSpeed+.1).accepted);assert.ok(!P.speedTest(s,r.measuredTime,testSpeed-.1).accepted);}});

test('all nine roof targets accept the nearest 0.01 s and reject a neighboring setting', () => {
  for (const radius of [1.20,1.50,1.80]) {
    for (const target of [3,4.5,6]) {
      const period = P.round(2*Math.PI*Math.sqrt(radius/target),2);
      const result = P.roofRotor({radius,target},period);
      assert.equal(result.success,true);
      assert.ok(Math.abs(result.acceleration-target)<.03);
      assert.equal(P.roofRotor({radius,target},period+.01).success,false);
    }
  }
});

test('every seeded buoy position has a signed, verifiable three-dimensional displacement', () => {
  const seen = new Set();
  const outcomes = new Set();
  for (let i=0;i<10000 && seen.size<27;i++) {
    const scenario = P.roofRangeScenario('BUOY-'+i);
    const key = scenario.buoy.join(',');
    if (seen.has(key)) continue;
    seen.add(key);
    const displacement = scenario.buoy.map((coordinate,axis)=>coordinate-scenario.station[axis]);
    const distance = Math.sqrt(displacement.reduce((sum,value)=>sum+value**2,0));
    const rounded = Number(distance.toFixed(1));
    const result = P.roofRange(scenario,displacement,rounded);
    assert.deepEqual(result.displacement,displacement);
    assert.ok(Math.abs(result.range-distance)<1e-10);
    assert.equal(result.inRange,distance<=scenario.maxRange);
    outcomes.add(result.inRange);
    assert.equal(result.accepted,true);
    assert.equal(P.roofRange(scenario,displacement,rounded+.1).accepted,false);
    for (let axis=0;axis<3;axis++) {
      const wrong = displacement.map((value,index)=>axis===index?-value:value);
      assert.equal(P.roofRange(scenario,wrong,rounded).accepted,false);
    }
  }
  assert.equal(seen.size,27);
  assert.equal(outcomes.size,2);
});
