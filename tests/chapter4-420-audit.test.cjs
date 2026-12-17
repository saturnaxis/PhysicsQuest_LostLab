const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const read=n=>fs.readFileSync('src/js/'+n+'.js','utf8');
test('trial token accepts only the originating scene and is invalidated on cancellation',()=>{
 const state={room:4},button={isConnected:true},stopped=[],timers=[];
 const c=vm.createContext({state,button,labAnimation:27,launchFlying:true,clearTimeout:id=>timers.push(id),stationAmbient:{setCoastalMotion:v=>stopped.push(v)}});
 vm.runInContext(read('rooms/relay-controls'),c);
 vm.runInContext('var trial={progress:state,room:4,view:2,button}; activeStationTrial420=trial',c);
 const check=expression=>vm.runInContext(expression,c);
 assert.equal(check('stationTrialCurrent420(trial,state,2)'),true);
 assert.equal(check('stationTrialCurrent420(trial,state,1)'),false);
 assert.equal(check('stationTrialCurrent420(trial,{room:4},2)'),false);
 button.isConnected=false;assert.equal(check('stationTrialCurrent420(trial,state,2)'),false);button.isConnected=true;
 check('cancelStationTrial420()');
 assert.equal(check('stationTrialCurrent420(trial,state,2)'),false);
 assert.equal(c.labAnimation,0);assert.equal(c.launchFlying,false);
 assert.deepEqual(timers,[27]);assert.deepEqual(stopped,[false]);
 check('cancelStationTrial420()');assert.deepEqual(stopped,[false]);
});
test('all seven Chapter 4 physical grip action IDs remain registered and mounted',()=>{
 const tactile=read('tactile');
 for(const [file,ids] of [['survey',['surveyActivate']],['lab',['labRelease','benchRun','apexRun414']],['roof',['runRoof','checkRoofRange']],['relay-controls',['actionRun']]]){
  const code=read('rooms/'+file);
  for(const id of ids){assert.ok(tactile.includes('"'+id+'"'));assert.ok(code.includes(id));}
  assert.ok(code.includes('mountPhysicalLever('));
 }
 assert.ok(tactile.includes('#gameWorkspace[hidden]'));
});
test('navigation and title invalidate trial callbacks; the map records the actual perspective',()=>{
 for(const file of ['main','arrival'])assert.match(read(file),/cancelStationTrial420\(\);\s*cancelFerryTransfer419\(\);/);
 assert.match(read('rooms/relay-controls'),/running&&valid\(\)/);
 assert.match(read('expedition'),/Certificate tabulator.*Speed calibration bench.*Roof staircase/);
 assert.match(read('expedition'),/Departure dock.*Ferry helm/);
 assert.match(read('rooms/ferry'),/Expedition log · recorded crossing/);
});

test('crossing panels contain direction and Skip only, never a model clock or progress bar',()=>{
 const c=vm.createContext({});vm.runInContext(read('rooms/ferry'),c);
 for(const direction of ['east','west']){
  const html=vm.runInContext('ferryTravelPanel419('+JSON.stringify(direction)+')',c);
  assert.match(html,new RegExp('Crossing '+direction+'</span>'));
  assert.match(html,/>Skip animation<\/button>/);
  assert.doesNotMatch(html,/clock|<output|<progress|ferryTravelProgress/i);
 }
 assert.doesNotMatch(read('rooms/ferry'),/ferryTravelClock|ferryTravelProgress/);
});
