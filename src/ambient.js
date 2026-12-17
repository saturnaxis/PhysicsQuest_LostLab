/* Offline ambient recordings and room-to-room crossfades. */
var stationAmbient = (() => {
  window.stationAmbient?.dispose();
  const listeners = new AbortController();
  const tracks = {
    coast: 'assets/audio/coastal-surf.mp3',
    rain: 'assets/audio/window-rain.mp3',
    lab: 'assets/audio/lab-room-tone.mp3',
    river: 'assets/audio/river-flow.mp3',
    music: 'assets/audio/timber-and-tide.mp3',
    houseMusic: 'assets/audio/brass-caliper.mp3',
    hallMusic: 'assets/audio/solitary-waltz.mp3',
    forest: 'assets/audio/pantheon-forest.mp3',
    towerMusic: 'assets/audio/meridian-register.mp3',
    underMusic: 'assets/audio/beneath-meridian.mp3'
  };
  // Imported, licensed field recordings are registered by scripts/import-chapter2-audio.py.
  const recordings = /* IMPORTED_AUDIO */ {"collapseSample": "assets/audio/masonry-collapse.mp3", "detentSample": "assets/audio/mechanical-detent.mp3", "drawerSample": "assets/audio/wood-drawer.mp3", "gateSample": "assets/audio/iron-gate.mp3", "hatchSample": "assets/audio/metal-hatch.mp3", "printerSample": "assets/audio/ticket-printer.mp3", "relaySample": "assets/audio/electrical-relay.mp3", "shutterSample": "assets/audio/optical-shutter.mp3", "undergroundAmbience": "assets/audio/underground-ambience.mp3", "unlockSample": "assets/audio/service-lock.mp3", "windAmbience": "assets/audio/tower-wind.mp3"};
  Object.assign(tracks, recordings);
  // Coastal mix: distinct perspectives, existing recorded regional score.
  const rooms = [
    {track:'coast',level:.62,cutoff:10000}, // approach
    {track:'rain',level:.42,cutoff:4000}, // survey office
    {track:'lab',level:.48,cutoff:4800}, // test lab
    {track:'coast',level:.32,cutoff:3200}, // launcher
    {track:'coast',level:.60,cutoff:9000}, // dock
    {track:'coast',level:.68,cutoff:11000}, // roof
    {track:'coast',level:.30,cutoff:3400}, // roof stair
    {track:'coast',level:.43,cutoff:5400}, // passage
    {track:'rain',level:.42,cutoff:4000}, // keeper office
    {track:'lab',level:.36,cutoff:3300} // communications
  ];
  const coastalViews={
    '0:4':{track:'coast',level:.50,cutoff:7600},'0:5':{track:'coast',level:.44,cutoff:6200},'0:6':{track:'coast',level:.44,cutoff:6200},
    '2:0':{track:'lab',level:.54,cutoff:5200},'2:1':{track:'lab',level:.44,cutoff:4200},'2:2':{track:'lab',level:.52,cutoff:5000},'2:3':{track:'coast',level:.30,cutoff:3100},
    '3:0':{track:'lab',level:.36,cutoff:3300},'3:1':{track:'coast',level:.36,cutoff:3700},'3:2':{track:'lab',level:.34,cutoff:3200},
    '4:0':{track:'coast',level:.38,cutoff:5000},'4:1':{track:'coast',level:.60,cutoff:10000},'4:2':{track:'coast',level:.31,cutoff:3000},'4:3':{track:'coast',level:.54,cutoff:8500}
  };
  const transition = .8;
  const button = document.getElementById('ambientToggle');
  const dialog = document.getElementById('ambientDialog');
  const Context = window.AudioContext || window.webkitAudioContext;
  const buffers = new Map();
  const gains = {};
  const channels = {ambient:10,effects:20,music:5};
  let profile = rooms[0], context, current, request = 0;
  // Measured regional source trims; coastal score is louder than the early scores.
  const musicTrim = track => track==='music'?.20:['hallMusic','houseMusic','towerMusic','underMusic'].includes(track) ? .30 : 1;
  const machineLevels = {'clock-miss':.48,'clock-steady':.48, timing:.38, generator:.42, tram:.46, 'ferry-engine':.28};
  let machineWanted = null, machineCurrent, machineRoom = null;
  const machineBuffers = new Map(), localCues = new Set();
  let musicTrack = 'music', musicPending, musicSource, retiringMusic, disposed = false;
  let region = null, scene = null, cueEpoch = 0;
  const coastalRegion = r => Number.isInteger(r)&&r>=0&&r<=9;
  const earlyRegion = r => coastalRegion(r)||['arrival-hall','pantheon','instrument-house','cartography-tower'].includes(r);
  const earlyLast=new Map(), earlyRecorded=new Set();
  let earlyMaster, retiringRoom, earlyRouted=false;
  // Same soft knee and hard digital ceiling as the Museum, including the station.
  function routeLegacy(early) {
    if(!context||earlyRouted===early)return;
    earlyRouted=early;
    if(early&&!earlyMaster){
      earlyMaster=context.createGain();
      if(context.createWaveShaper){const limiter=context.createWaveShaper();limiter.curve=Float32Array.from({length:8193},(_,i)=>{const x=i/4096-1,a=Math.abs(x);return Math.sign(x)*(a<=.15?a:.15+.05*Math.tanh((a-.15)/.05));});earlyMaster.connect(limiter).connect(context.destination);}
      else {earlyMaster.gain.value=.04;earlyMaster.connect(context.destination);}
    }
    for(const g of Object.values(gains)){g.disconnect();g.connect(early?earlyMaster:context.destination);}
  }
  const houseProfiles={
    approach:{track:'forest',level:6,cutoff:9500},
    'clock-hall':{track:'lab',level:.46,cutoff:4200},
    'service-gallery':{track:'lab',level:.48,cutoff:3100},
    'archive-passage':{track:'lab',level:.36,cutoff:2900},
    'reference-archive':{track:'lab',level:.35,cutoff:3500},
    'stair-to-fitting-workshop':{track:'lab',level:.42,cutoff:3700},
    'fitting-workshop':{track:'lab',level:.56,cutoff:4900},
    'stock-room':{track:'lab',level:.40,cutoff:3500},
    'stair-to-timing-workshop':{track:'lab',level:.42,cutoff:3700},
    'timing-workshop':{track:'lab',level:.43,cutoff:4000},
    'timing-rear':{track:'lab',level:.35,cutoff:2700},
    'certification-office':{track:'lab',level:.38,cutoff:4000},
    'generator-room':{track:'lab',level:.39,cutoff:3300},
    'stair-to-tram-platform':{track:'windAmbience',level:.36,cutoff:3800},
    'tram-platform':{track:'windAmbience',level:.65,cutoff:9000},
    'tram-ride':{track:'windAmbience',level:.46,cutoff:4500},
    'tower-landing':{track:'windAmbience',level:.63,cutoff:9000}
  };
  function quietLegacy(){
    request++;musicPending=undefined;
    for(const v of [current,retiringRoom,musicSource,retiringMusic])if(v){try{v.source.stop();v.gain.disconnect();}catch{}}
    current=retiringRoom=musicSource=retiringMusic=undefined;
    stopMachine(true);stopLocalCues();
  }
  function retireRoom(){if(!current)return;const now=context.currentTime;
    if(retiringRoom){try{retiringRoom.source.stop(now);retiringRoom.gain.disconnect();}catch{}}
    const old=current;current=undefined;retiringRoom=old;
    old.gain.gain.setTargetAtTime(0,now,transition/5);old.source.stop(now+transition);
    old.source.onended=()=>{if(retiringRoom===old)retiringRoom=undefined;old.source.disconnect();old.filter.disconnect();old.gain.disconnect();};
  }
  const recordedEffects = {collapse:'collapseSample',gate:'gateSample',unlock:'unlockSample',drawer:'drawerSample',detent:'detentSample',shutter:'shutterSample',relay:'relaySample',hatch:'hatchSample',printer:'printerSample'};
  function preloadEffects() { if (earlyRegion(region)) for (const track of [...Object.values(recordedEffects),'page','step',...(coastalRegion(region)?['catch']:[])]) if (tracks[track]) getBuffer(track).catch(()=>{}); }

  try {
    const oldMute = localStorage.getItem('lost-laboratory-ambient-muted') === 'true';
    const oldVolume = localStorage.getItem('lost-laboratory-ambient-volume');
    for (const name of Object.keys(channels)) {
      const legacy = name==='music' ? null : oldMute ? '0' : oldVolume;
      const saved = localStorage.getItem('lost-laboratory-sound-'+name) ?? legacy;
      if (saved!==null && /^\d{1,3}$/.test(saved) && Number(saved)<=100) channels[name] = Number(saved);
    }
  } catch {}

  button.onclick = () => dialog.showModal();
  document.getElementById('closeAmbient').onclick = () => dialog.close();
  for (const name of Object.keys(channels)) {
    const slider = document.getElementById(name+'Volume');
    const reading = document.getElementById(name+'Reading');
    const update = () => {
      slider.value = channels[name];
      slider.setAttribute('aria-valuetext', channels[name]+'%');
      reading.textContent = channels[name]+'%';
      if(context){gains[name]?.gain.setTargetAtTime(museumScene?0:channels[name]/100, context.currentTime, .035);museumVolume(name);}
    };
    update();
    slider.disabled = !Context;
    slider.oninput = () => {
      channels[name] = slider.valueAsNumber;
      try { localStorage.setItem('lost-laboratory-sound-'+name, String(channels[name])); } catch {}
      update();
      unlock();
      if (name==='ambient') syncMachine();
      if(name==='effects'&&!channels.effects&&earlyRegion(region))stopLocalCues();
    };
  }
  if (!Context) return {setRoom() {}, setCoastalMotion(){}, stopEarlyCues(){}, setHouseMachines() {}, clearRoom() {}, cue() {}, dispose() {}, setMuseumScene(){}, setMuseumDetail(){}, museumCue(){}, museumMotion(){}, leaveMuseum(){}};

  // Chapter 3 owns an isolated mixer. Other completed regions use the protected shared bus.
  const museumTracks = {
    room:'assets/audio/museum/museum-room.mp3', tick:'assets/audio/museum/clock-tick.mp3',
    gear:'assets/audio/museum/gear-turn.mp3', precision:'assets/audio/museum/precision-gear.mp3',
    cart:'assets/audio/museum/cart-roll.mp3', catch:'assets/audio/museum/metal-catch.mp3',
    page:'assets/audio/museum/page-turn.mp3', step:'assets/audio/museum/stone-step.mp3',
    projector:'assets/audio/museum/projector-run.mp3', reelEnd:'assets/audio/museum/projector-end.mp3',
    idle:'assets/audio/museum/train-idle.mp3', trainStart:'assets/audio/museum/train-start.mp3',
    trainInterior:'assets/audio/museum/train-interior.mp3', rattle:'assets/audio/museum/train-rattle.mp3',
    whistle:'assets/audio/museum/train-whistle.mp3', trainStop:'assets/audio/museum/train-stop.mp3',
    measure:'assets/audio/museum/measure-of-motion.mp3', echoes:'assets/audio/museum/echoes-of-iron-road.mp3',
    beyond:'assets/audio/museum/beyond-museum.mp3', sea:'assets/audio/museum/land-meets-sea.mp3'
  };
  Object.assign(tracks,museumTracks);
  // Each slot is [recording, bus, relative gain, lowpass Hz, loop].
  // Bus sliders are actual linear multipliers; .2 is a DIGITAL peak ceiling, not OS volume.
  const bed=(track,level,cutoff=8500)=>[track,'ambient',level,cutoff,true];
  const score=(track,level,loop=true)=>[track,'music',level,16000,loop];
  const hallMix=(level=.75,music=.70)=>({bed:bed('room',level),music:score('measure',music)});
  const museumProfiles={
    'front-entry':{bed:bed('forest',.48,10000),music:score('measure',.45)},
    vestibule:hallMix(.70,.65), 'service-entry':{bed:bed('undergroundAmbience',.54,2200)},
    'service-stair':{bed:bed('undergroundAmbience',.35,3000),music:score('measure',.35)},
    'service-landing':hallMix(.65,.58), 'west-gallery':{...hallMix(.72,.62),local:bed('tick',.40,5200)},
    'central-hall':hallMix(1.0,.76),'public-gallery':hallMix(.88,.72),
    library:hallMix(.52,.42),archive:hallMix(.48,.40),
    workshop:{bed:bed('lab',.55,3900),music:score('measure',.44)},
    'level-track':hallMix(.65,.48),'incline-hall':hallMix(.68,.49),
    'trace-room':hallMix(.54,.38),'drop-lab':hallMix(.54,.38),
    synchronizer:hallMix(.55,.40),dispatch:hallMix(.54,.55),
    platform:{bed:bed('windAmbience',.42,8500),local:bed('idle',.72,7000),music:score('measure',.30)},
    boarded:{bed:bed('idle',.46,2600),music:score('measure',.24)},
    outbound:{bed:bed('trainInterior',.94,7000),local:bed('rattle',.38,4900),music:score('beyond',1.0,false)},
    stopped:{bed:bed('idle',.36,2400),local:bed('forest',.18,2200)},wayside:{bed:bed('forest',.78,9500),local:bed('idle',.20,2200)},
    ready:{bed:bed('idle',.47,3200)},
    resumed:{bed:bed('trainInterior',.85,7000),local:bed('rattle',.32,5000),music:score('sea',1.0,false)},
    arrived:{bed:bed('coast',.50,7500),local:bed('idle',.27,5500)},
    crossing:{bed:bed('forest',.65,9000),local:bed('idle',.09,1700)},
    morning:{bed:bed('coast',.62,5500)},transfer:{bed:bed('trainInterior',.56,4600),local:bed('rattle',.18,3500)},'coastal-path':{bed:bed('coast',.62,5500)},
  };
  const museumEffects={
    footstep:['step',.55],paper:['page',.60],escapement:['gear',.65],'escapement-beat':['precision',.26], 'coupling-turn':['gear',.70],
    'coupling-latch':['catch',.78],detent:['precision',.45],'mirror-detent':['precision',.26],
    'datum-seat':['catch',.62],selector:['relaySample',.58],isolator:['catch',.76],
    'shunt-stop':['catch',.76],'incline-catch':['catch',.60],'incline-release':['relaySample',.44],'incline-stop':['catch',.72],
    'diorama-contact':['relaySample',.50],'keeper-release':['unlockSample',.63],
    'cover-open':['hatchSample',.52],'drum-feed':['gear',.55],'trace-stylus':['precision',.50],
    'drop-catch-seat':['catch',.64],'drop-shield-latch':['hatchSample',.53],'drop-shield-open':['hatchSample',.45],
    'drop-clock-reset':['precision',.48],'drop-release':['relaySample',.60],
    'drop-capture':['catch',.75],'drop-clock-latch':['relaySample',.50],
    'ticket-eject':['printerSample',.65],'ticket-print':['printerSample',.65],
    'ticket-pickup':['page',.55],'ticket-withdraw':['page',.55],'ticket-seat':['page',.44],
    'shutter-open':['shutterSample',.64],'phase-latch':['catch',.70],
    'module-pickup':['catch',.55],'module-withdraw':['catch',.55],'module-dock':['catch',.68],
    'dispatch-complete':['page',.65],'rail-points':['gear',.74],'rail-check':['relaySample',.55],
    'rail-commission':['catch',.78],'rail-signal':['catch',.72], 'review-confirm':['relaySample',.58],
    'rail-board':['step',.60],'rail-brake':['trainStop',.82],'rail-whistle':['whistle',.72],
    'rail-start':['trainStart',.82],'reel-cut':['reelEnd',.68]
  };
  let museumTravelFraction=0;
  let museumScene=null,museumDetail='',museumFilm=false,museumMotion=null,museumGraph=null,museumEpoch=0,museumFilmStarted=0,museumSceneStarted=0;
  const museumSlots=new Map(), museumRetired=new Map(), museumShots=new Set(), museumPending=new Map(), museumLast=new Map();
  const museumClock=()=>typeof performance==='undefined'?Date.now()/1000:performance.now()/1000;
  const museumReduced=()=>typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function museumInit(){
    if(museumGraph||!context)return;
    const master=context.createGain(), buses={};
    // Near-linear below .15; soft knee above it, hard asymptote +/- .20 FS.
    const curve=Float32Array.from({length:8193},(_,i)=>{const x=i/4096-1,a=Math.abs(x);return Math.sign(x)*(a<=.15?a:.15+.05*Math.tanh((a-.15)/.05));});
    if(context.createWaveShaper){const limiter=context.createWaveShaper();limiter.curve=curve;master.connect(limiter).connect(context.destination);}
    else {master.gain.value=.2;master.connect(context.destination);}
    for(const name of Object.keys(channels)){const g=context.createGain();g.gain.value=channels[name]/100;g.connect(master);buses[name]=g;}
    museumGraph={master,buses};
  }
  function museumVolume(name){if(museumGraph&&context)museumGraph.buses[name].gain.setTargetAtTime(channels[name]/100,context.currentTime,.025);}
  function museumLegacyMute(){if(!context)return;for(const name of Object.keys(channels))gains[name]?.gain.setTargetAtTime(museumScene?0:channels[name]/100,context.currentTime,.025);}
  function museumStopVoice(v,fade=.12){if(!v)return;const t=context.currentTime;try{const param=v.gain.gain;if(param.cancelAndHoldAtTime)param.cancelAndHoldAtTime(t);else{const value=param.value;param.cancelScheduledValues(t);param.setValueAtTime(value,t);}param.linearRampToValueAtTime(0,t+fade);}catch{}try{v.source.stop(t+fade+.01);}catch{}}
  function museumStopShots(){museumEpoch++;for(const v of museumShots)museumStopVoice(v,.025);museumShots.clear();}
  function museumStopSlot(key,fade=.8){museumPending.delete(key);const v=museumSlots.get(key);if(!v)return;museumSlots.delete(key);const old=museumRetired.get(key);if(old){try{old.source.stop();}catch{}}museumRetired.set(key,v);museumStopVoice(v,fade);}
  function museumQuiet(){museumStopShots();for(const v of museumRetired.values())try{v.source.stop();}catch{}museumRetired.clear();for(const key of [...museumSlots.keys()])museumStopSlot(key,.035);museumPending.clear();}
  async function museumSlot(key,spec,started=0){
    if(!spec){museumStopSlot(key,key==='motion'||key==='cinematic'?.07:key==='music'&&museumScene==='stopped'?.06:.75);return;}
    const [track,bus,level,cutoff,loop]=spec;
    if(!museumGraph||context.state!=='running'||document.hidden)return;
    const current=museumSlots.get(key);
    if(current?.track===track&&current.loop===loop){museumPending.delete(key);current.gain.gain.setTargetAtTime(level,context.currentTime,.15);current.filter.frequency.setTargetAtTime(cutoff,context.currentTime,.15);return;}
    const previous=museumPending.get(key);if(previous?.track===track&&previous?.level===level&&previous?.cutoff===cutoff)return;
    const token={track,level,cutoff};museumPending.set(key,token);
    try{const buffer=await getBuffer(track);if(museumPending.get(key)!==token||!museumScene||document.hidden||disposed)return;
      const offset=!loop&&started?Math.max(0,museumClock()-started):0;if(!loop&&offset>=buffer.duration)return;
      museumStopSlot(key,.8);const t=context.currentTime,source=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain();
      source.buffer=buffer;source.loop=loop;filter.type='lowpass';filter.frequency.value=cutoff;gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(level,t+(loop?.8:.16));
      source.connect(filter).connect(gain).connect(museumGraph.buses[bus]);const v={track,loop,source,gain,filter};museumSlots.set(key,v);
      source.onended=()=>{if(museumSlots.get(key)===v)museumSlots.delete(key);if(museumRetired.get(key)===v)museumRetired.delete(key);source.disconnect();filter.disconnect();gain.disconnect();};source.start(t,offset);
    }catch{}finally{if(museumPending.get(key)===token)museumPending.delete(key);}
  }
  function museumSync(){if(!museumScene||!context||context.state!=='running'||document.hidden)return;museumInit();
    const profile={...museumProfiles[museumScene]};if(museumReduced()&&['outbound','resumed'].includes(museumScene)){for(const key of [...museumSlots.keys(),...museumPending.keys()])museumStopSlot(key,.04);return;}
    if(museumDetail==='Escapement model')delete profile.local;
    if(museumScene==='wayside'&&/Wayside (survey cabinet|motion recorder|signal box)/.test(museumDetail)){profile.bed=bed('forest',.58,7000);profile.local=bed('idle',.12,1800);}
    if(museumFilm){profile.bed=bed('room',.22,3500);profile.local=bed('projector',.85,6800);profile.music=score('measure',0);profile.cinematic=score('echoes',.92,false);}
    if(museumScene==='resumed'&&profile.music){profile.music=[profile.music[0],profile.music[1],profile.music[2]*Math.min(1,Math.max(0,(1-museumTravelFraction)*6)),profile.music[3],profile.music[4]];}
    if(museumMotion){profile.motion=['cart','effects',.70,6500,true];if(profile.music)profile.music=[profile.music[0],profile.music[1],profile.music[2]*.6,profile.music[3],profile.music[4]];}
    for(const key of ['bed','local','music','motion','cinematic'])museumSlot(key,profile[key],museumFilm?museumFilmStarted:museumSceneStarted);
  }
  function museumPreload(){if(!museumScene||!context||context.state!=='running')return;const list=['cart',...new Set(Object.values(museumEffects).map(v=>v[0]))];if(museumScene==='incline-hall')list.push('echoes','projector');if(['platform','boarded','wayside','stopped','ready'].includes(museumScene))list.push('trainInterior','rattle',museumScene==='platform'||museumScene==='boarded'?'beyond':'sea');for(const track of new Set(list))if(!buffers.has(track))getBuffer(track).catch(()=>{});}
  function museumSetScene(id){if(!museumProfiles[id])return;if(id!==museumScene){if(!museumScene&&earlyRegion(region))quietLegacy();museumStopShots();museumScene=id;museumTravelFraction=0;museumDetail='';museumFilm=false;museumMotion=null;museumSceneStarted=museumClock();museumLegacyMute();}museumSync();museumPreload();}
  function museumSetDetail(title){if(!museumScene||title===museumDetail)return;if(['Escapement model','Optical recorder release','Recording drum · keeper and cover','Incline carriage · release catch'].includes(museumDetail))museumStopShots();museumDetail=title;museumFilm=false;museumMotion=null;museumSync();}
  function museumTravelProgress(f){if(museumScene!=='resumed')return;const previous=museumTravelFraction;museumTravelFraction=Math.max(0,Math.min(1,f));if(museumTravelFraction<=5/6&&previous<=5/6)return;const v=museumSlots.get('music');if(v&&context)v.gain.gain.setTargetAtTime(Math.min(1,Math.max(0,(1-museumTravelFraction)*6)),context.currentTime,.10);}
  function museumSetMotion(active){const next=active&&!museumReduced();if(museumMotion===next)return;museumMotion=next;museumSync();}
  function museumLeave(){if(!museumScene)return;museumQuiet();museumScene=null;museumDetail='';museumFilm=false;museumMotion=null;museumLast.clear();museumLegacyMute();}
  async function museumShot(name){const spec=museumEffects[name];if(!spec||!museumScene||!context||document.hidden||context.state!=='running'||!channels.effects)return;
    museumInit();const now=context.currentTime;const last=museumLast.get(name)??-100;if(now-last<(name==='mirror-detent'?.52:['detent','coupling-turn'].includes(name)?.085:.15))return;museumLast.set(name,now);
    const epoch=museumEpoch;try{const buffer=await getBuffer(spec[0]);if(epoch!==museumEpoch||!museumScene||document.hidden||!channels.effects||disposed)return;
      // Bound transient polyphony, even when a control is spun rapidly.
      if(museumShots.size>=4){const oldest=museumShots.values().next().value;museumShots.delete(oldest);museumStopVoice(oldest,.015);}
      const source=context.createBufferSource(),gain=context.createGain();source.buffer=buffer;gain.gain.value=spec[1];source.connect(gain).connect(museumGraph.buses.effects);const v={source,gain};museumShots.add(v);source.onended=()=>{museumShots.delete(v);source.disconnect();gain.disconnect();};source.start();
    }catch{}
  }
  function museumCue(name){if(!museumScene)return;
    if(name==='projector-start'||name==='projector-loop'){if(!museumFilm&&!museumReduced()){museumFilm=true;museumFilmStarted=museumClock();museumSync();}return;}
    if(name==='projector-stop'||name==='reel-cut'){const active=museumFilm;museumFilm=false;museumSync();if(name==='reel-cut'&&active)museumShot(name);return;}
    if(name==='shunt-start'){museumSetMotion(true);return;}
    if(name==='shunt-stop')museumSetMotion(false);
    if(name==='rail-brake'&&museumReduced())return;
    if(name==='rail-depart'||name==='rail-resume'){if(!museumReduced()){museumShot('rail-start');museumShot('rail-whistle');}return;}
    museumShot(name);
  }

  function getBuffer(track) {
    if (!buffers.has(track)) {
      const url = tracks[track];
      const data = url.startsWith('data:')
        ? Promise.resolve(Uint8Array.from(atob(url.split(',')[1]), char => char.charCodeAt(0)).buffer)
        : fetch(url).then(response => {
            if (!response.ok) throw Error('Could not load ambient audio');
            return response.arrayBuffer();
          });
      buffers.set(track, data.then(bytes => context.decodeAudioData(bytes)).catch(error => {
        buffers.delete(track);
        throw error;
      }));
    }
    return buffers.get(track);
  }
  async function syncRoom() {
    if (!context || disposed || context.state !== 'running' || (earlyRegion(region)&&document.hidden)) return;
    const expected = ++request;
    if (!profile) {
      retireRoom();
      return;
    }
    const {track, level, cutoff} = profile;
    try {
      const buffer = await getBuffer(track);
      if (expected !== request || disposed) return;
      const now = context.currentTime;
      if (current?.track === track) {
        current.gain.gain.setTargetAtTime(level, now, transition/4);
        current.filter.frequency.setTargetAtTime(cutoff, now, transition/4);
        return;
      }
      retireRoom();
      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();
      source.buffer = buffer;
      source.loop = true;
      filter.type = 'lowpass';
      filter.frequency.value = cutoff;
      gain.gain.value = 0;
      source.connect(filter).connect(gain).connect(gains.ambient);
      gain.gain.linearRampToValueAtTime(level, now+transition);
      source.start(now);
      current = {track, source, filter, gain};
    } catch {
      // The scene remains playable if audio decoding is unavailable.
    }
  }

  async function startMusic() {
    if (disposed || context?.state !== 'running' || (earlyRegion(region)&&document.hidden)) return;
    const track = musicTrack;
    if(musicSource?.track===track){musicPending=undefined;return;}
    if(musicPending?.track===track)return;
    if (track && !channels.music && !musicSource) return;
    const pending = {track};
    musicPending = pending;
    try {
      const buffer = track ? await getBuffer(track) : null;
      if (disposed || musicPending !== pending || musicTrack !== track) return;
      const now = context.currentTime;
      if (musicSource) {
        // A second transition during the first fade must not accumulate a third track.
        if(retiringMusic){try{retiringMusic.source.stop(now);retiringMusic.gain.disconnect();}catch{}retiringMusic=undefined;}
        musicSource.gain.gain.cancelAndHoldAtTime(now);
        musicSource.gain.gain.linearRampToValueAtTime(0, now + transition);
        musicSource.source.stop(now + transition);
        retiringMusic=musicSource;
        const retired=retiringMusic;
        retired.source.onended=()=>{if(retiringMusic===retired)retiringMusic=undefined;};
        musicSource = undefined;
      }
      if (!buffer) return;
      const source = context.createBufferSource();
      const gain = context.createGain();
      source.buffer = buffer;
      source.loop = true;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(musicTrim(track), now + transition);
      source.connect(gain).connect(gains.music);
      source.start(now);
      musicSource = {track, gain, source};
    } catch {
      // Air and effects remain available if music decoding fails.
    } finally {
      if (musicPending === pending) musicPending = undefined;
    }
  }
  function startAudio() {
    if (disposed) return;
    if(museumScene){museumLegacyMute();museumSync();museumPreload();return;}
    if (earlyRegion(region)&&document.hidden)return;
    if (!current) syncRoom();
    startMusic();
    syncMachine();
    preloadEffects();
  }
  function unlock() {
    if (disposed) return;
    try {
      if (!context) {
        context = new Context();
        for (const [name,value] of Object.entries(channels)) {
          const gain = context.createGain();
          gain.gain.value = value/100;
          gain.connect(context.destination);
          gains[name] = gain;
        }
        if(earlyRegion(region))routeLegacy(true);
      }
      if (context.state !== 'running') context.resume().then(startAudio).catch(() => {});
      else startAudio();
    } catch {}
  }
  document.addEventListener('pointerdown', unlock, {capture:true, signal:listeners.signal});
  document.addEventListener('keydown', unlock, {capture:true, signal:listeners.signal});

  // Continuous, local mechanical beds. Buffers are generated once per context;
  // one looping source per active room, with a short outgoing fade.
  function mechanicalBuffer(kind) {
    if (machineBuffers.has(kind)) return machineBuffers.get(kind);
    const rate = context.sampleRate;
    const clock = kind.startsWith('clock-');
    const duration = clock ? 4.4 : 4;
    const buffer = context.createBuffer(1, Math.round(rate * duration), rate);
    const data = buffer.getChannelData(0);
    let seed = 0x7517, smooth = 0;
    const random = () => {seed = (Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296*2-1;};
    const beats = kind === 'clock-miss' ? [0,.55,1.7,2.28,3.3] : [0,.55,1.1,1.65,2.2,2.75,3.3,3.85];
    const wave = (f,t) => Math.sin(2*Math.PI*f*t);
    for (let i=0;i<data.length;i++) {
      const t=i/rate, r=random(); smooth=.95*smooth+.05*r;
      if (clock) {
        let value=0;
        for (const [j,beat] of beats.entries()) {
          const d=t-beat;
          if (d>=0 && d<.11) value += Math.min(1,d/.002)*Math.exp(-d/ .017)*(.11*r+.075*wave(j%2?730:960,d)+.036*wave(270,d));
        }
        data[i]=value;
      } else {
        // Integer-cycle periodic harmonics; noise fades at the seam.
        const seam=Math.min(1,t/.05,(duration-t)/.05);
        if(kind==='generator') data[i]=.055*wave(48,t)+.032*wave(96,t)+.015*wave(144,t)+.035*smooth*seam;
        else if(kind==='ferry-engine')data[i]=(.048*wave(31,t)+.026*wave(62,t)+.012*wave(93,t)+.038*smooth*seam)*(.85+.15*wave(2,t));
        else if(kind==='timing') data[i]=(.027*wave(76,t)+.045*r*seam)*(.38+.32*wave(3,t)+.22*wave(6,t));
        else data[i]=.04*wave(37,t)+.02*wave(74,t)+(.10*smooth+.035*r)*seam*(.60+.30*wave(2.5,t)+.08*wave(5,t));
      }
    }
    machineBuffers.set(kind,buffer);
    return buffer;
  }
  function stopMachine(immediate=false) {
    if (!machineCurrent || !context) return;
    const old=machineCurrent; machineCurrent=undefined;
    const now=context.currentTime;
    old.gain.gain.cancelAndHoldAtTime(now);
    old.gain.gain.linearRampToValueAtTime(0,now+(immediate?0:.25));
    try {old.source.stop(now+(immediate?0:.26));} catch {}
  }
  function syncMachine() {
    if (disposed || context?.state!=='running') return;
    const kind=document.hidden || !channels.ambient ? null : machineWanted;
    if (machineCurrent?.kind===kind) return;
    stopMachine();
    if (!kind) return;
    const source=context.createBufferSource(), gain=context.createGain();
    source.buffer=mechanicalBuffer(kind); source.loop=true;
    gain.gain.value=0;
    source.connect(gain).connect(gains.ambient);
    gain.gain.linearRampToValueAtTime(machineLevels[kind],context.currentTime+.35);
    source.onended=()=>{source.disconnect();gain.disconnect();};
    source.start(); machineCurrent={kind,source,gain};
  }
  function setMachine(kind) { machineWanted=kind; syncMachine(); }
  function stopLocalCues() {
    cueEpoch++;
    for (const source of localCues) {try {source.stop();} catch {}}
    localCues.clear();earlyRecorded.clear();earlyLast.clear();
  }
  function duckMusic(seconds) {
    if (!musicSource || !['hallMusic','houseMusic','towerMusic','underMusic'].includes(musicSource.track)) return;
    const now=context.currentTime, param=musicSource.gain.gain, base=musicTrim(musicSource.track);
    param.cancelAndHoldAtTime(now);
    param.linearRampToValueAtTime(base*.48,now+.08);
    param.setTargetAtTime(base,now+seconds,.22);
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) {if(museumScene)museumQuiet();else if(earlyRegion(region))quietLegacy();else {stopMachine(true);stopLocalCues();}} else {if(museumScene)museumSync();else if(earlyRegion(region))startAudio();else syncMachine();}
  },{signal:listeners.signal});

  const cues = {
    step: [[0,.11,480,.13]],
    stone: [[0,.10,460,.10],[.03,.10,210,.08,'sine']],
    'clock-miss': [[0,.05,1150,.12],[.55,.05,1150,.12],[1.7,.05,1150,.14]],
    'clock-steady': [[0,.05,1150,.12],[.55,.05,1150,.12],[1.1,.05,1150,.12],[1.65,.05,1150,.12]],
    'generator-start': [[0,.48,94,.16,'sine'],[.19,.56,140,.14,'sine'],[.44,.65,210,.12,'sine']],
    gravel: [[0,.15,1300,.10]],
    collapse: [[0,.8,65,.09,'sine',35],[.06,.65,160,.075],[.3,.4,270,.065],[.46,.2,650,.04]],
    paper: [[0,.12,2400,.075]],
    detent: [[0,.028,1900,.09]],
    lever: [[0,.13,360,.18],[.065,.055,1250,.075],[0,.09,140,.13,'triangle',55]],
    latch: [[0,.11,630,.19],[.10,.15,520,.11,'sine']],
    door: [[0,.35,260,.16],[.18,.28,160,.12]],
    launch: [[0,.24,1650,.18],[0,.09,140,.18,'sine',55]],
    hit: [[0,.45,660,.18,'sine'],[0,.45,990,.09,'sine']],
    horn: [[0,.7,185,.14,'sawtooth'],[0,.7,277,.075,'triangle']],
    splash: [[0,.35,950,.17]],
    drawer: [[0,.23,240,.12],[.12,.13,550,.08],[.25,.04,780,.08]],
    key: [[0,.05,1800,.09],[.045,.09,970,.12,'triangle']],
    hinge: [[0,.25,310,.10],[.19,.06,740,.10]],
    stamp: [[0,.09,130,.17,'triangle',70],[.01,.12,450,.12]],
    'wrench-bind': [[0,.075,850,.14],[.025,.08,180,.10,'triangle']],
    'wrench-slip': [[0,.10,1650,.11],[.09,.07,1100,.10],[.16,.09,530,.10]],
    'wrench-tighten': [[0,.055,2100,.15],[.04,.16,510,.12],[.16,.36,120,.10,'triangle',65],[.48,.08,1200,.12],[.76,.12,1850,.10]],
    'tram-gate': [[0,.16,420,.14],[.13,.09,1450,.13]],
    'tram-brake': [[0,.22,320,.13],[.10,.19,870,.10]],
    'tram-arrive': [[0,.35,510,.12],[.16,.5,110,.12,'triangle',40],[.48,.10,740,.12]],
    'tram-depart': [[0,.11,690,.12],[.14,.16,240,.11],[.31,.7,92,.11,'sine']],
    printer: [[0,.05,1000,.10],[.085,.05,1100,.10],[.17,.05,980,.10]],
    gate: [[0,.55,95,.12,'triangle',55],[.12,.75,330,.10],[.70,.18,180,.15]],
    unlock: [[0,.06,1300,.12],[.10,.08,720,.13],[.20,.18,230,.13,'triangle',90]],
    shutter: [[0,.06,1400,.13],[.08,.22,500,.10],[.27,.09,220,.15]],
    relay: [[0,.024,1800,.12],[.035,.06,330,.13,'triangle',190]],
    hatch: [[0,.34,520,.12],[.25,.30,180,.13],[.55,.08,780,.12]]
  };
  const variedCues = new Set(['step','gravel','paper','detent']);
  let noise, lastDetent = -1;
  function cue(name) {
    if (!context || disposed || document.hidden || context.state!=='running' || !channels.effects) return;
    const early=earlyRegion(region)&&!museumScene;
    if(museumScene)return;
    const local = early || /^(wrench-|tram-|generator-start)/.test(name);
    if (['wrench-tighten','generator-start','tram-depart','tram-arrive'].includes(name)) duckMusic(1.1);
    const now = context.currentTime;
    if(early){const interval=name==='mirror-detent'?.52:name==='detent'?.12:.16;if(now-(earlyLast.get(name)??-100)<interval)return;earlyLast.set(name,now);}
    else if (name==='detent') {
      if (now-lastDetent<.06) return;
      lastDetent=now;
    }
    // Reuse existing recorded effects across completed regions.
    const sample = early ? ({paper:'page',step:'step','mirror-detent':'detentSample',...(coastalRegion(region)?{lever:'catch',latch:'unlockSample',hit:'relaySample'}:{})}[name]||recordedEffects[name]) : null;
    if (sample && tracks[sample]) {
      const epoch=cueEpoch;
      getBuffer(sample).then(buffer=>{
        if(disposed||epoch!==cueEpoch||document.hidden||!channels.effects||context.state!=='running')return;
        const source=context.createBufferSource(), gain=context.createGain();
        if(earlyRecorded.size>=4){const old=earlyRecorded.values().next().value;earlyRecorded.delete(old);localCues.delete(old);try{old.stop();}catch{}}
        source.buffer=buffer; gain.gain.value=({collapse:.60,paper:.44,step:.38,stone:.34,detent:.42,'mirror-detent':.32,shutter:.58,unlock:.52,hatch:.38}[name]??.44);
        if(source.playbackRate)source.playbackRate.value=['detent','drawer'].includes(name)? .95+Math.random()*.10:1;
        source.connect(gain).connect(gains.effects); localCues.add(source);earlyRecorded.add(source);
        source.onended=()=>{localCues.delete(source);earlyRecorded.delete(source);source.disconnect();gain.disconnect();};
        if(name==='collapse')duckMusic(Math.min(5,buffer.duration));
        source.start();
      }).catch(()=>{if(epoch===cueEpoch&&!disposed&&!document.hidden&&channels.effects) synthCue(name,local);});
      return;
    }
    if(name==='collapse')duckMusic(1.1);
    synthCue(name,local);
  }
  function synthCue(name,local) {
    if(name==='mirror-detent')name='detent';
    if(earlyRegion(region))while(localCues.size>=12){const old=localCues.values().next().value;localCues.delete(old);earlyRecorded.delete(old);try{old.stop();}catch{}}
    const now=context.currentTime;
    const pitch = variedCues.has(name) ? .92+Math.random()*.16 : 1;
    for (const [delay,duration,frequency,level,tone,endFrequency] of cues[name]??[]) {
      const start=now+delay;
      const end=start+duration;
      const gain=context.createGain();
      gain.gain.setValueAtTime(.0001,start);
      gain.gain.linearRampToValueAtTime(level,start+(name==='horn'?.24:Math.min(.009,duration/3)));
      gain.gain.exponentialRampToValueAtTime(.0001,end);
      gain.connect(gains.effects);
      if (tone) {
        const source=context.createOscillator();
        source.type=tone;
        source.frequency.value=frequency;
        if (endFrequency) {
          source.frequency.setValueAtTime(frequency,start);
          source.frequency.exponentialRampToValueAtTime(endFrequency,end);
        }
        if (name==='horn') {
          const filter=context.createBiquadFilter();
          filter.type='lowpass';
          filter.frequency.value=480;
          source.connect(filter).connect(gain);
        } else source.connect(gain);
        if (local) {localCues.add(source);source.onended=()=>{localCues.delete(source);source.disconnect();gain.disconnect();};}
        source.start(start);
        source.stop(end);
        continue;
      }
      if (!noise) {
        noise=context.createBuffer(1,Math.ceil(context.sampleRate*.4),context.sampleRate);
        const samples=noise.getChannelData(0);
        for (let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1;
      }
      const source=context.createBufferSource();
      const filter=context.createBiquadFilter();
      source.buffer=noise;
      filter.type='bandpass';
      filter.frequency.value=frequency*pitch;
      filter.Q.value=.8;
      source.connect(filter).connect(gain);
      if (local) {localCues.add(source);source.onended=()=>{localCues.delete(source);source.disconnect();filter.disconnect();gain.disconnect();};}
      source.start(start,0,duration);
    }
  }

  return {
    cue,
    setCoastalMotion(active){if(region!==4||![2,3].includes(scene))return;setMachine(active?'ferry-engine':null);profile=active?{track:'coast',level:.42,cutoff:4400}:coastalViews[`4:${scene}`];syncRoom();},
    stopEarlyCues(){if(earlyRegion(region)&&!museumScene)stopLocalCues();},
    setMuseumScene:museumSetScene,setMuseumDetail:museumSetDetail,museumCue,museumMotion:museumSetMotion,museumTravelProgress,leaveMuseum:museumLeave,
    setHouseMachines(room, state) {
      if (machineRoom !== room) {
        const arriving = machineRoom==='tram-ride' && (room==='tower-landing'||room==='tram');
        stopLocalCues(); machineRoom=room;
        if(arriving) cue('tram-arrive');
      }
      setMachine(room==='clock-hall' ? state.clock ? 'clock-steady':'clock-miss' :
        room==='timing-workshop' && state.timing ? 'timing' :
        room==='generator-room' && state.generator ? 'generator' :
        room==='tram-ride' && state.departed ? 'tram' : null);
    },
    dispose() {
      museumLeave();
      disposed = true;
      if(earlyRegion(region))quietLegacy();
      stopMachine(true); stopLocalCues();
      listeners.abort();
      request++;
      if (context) context.close().catch(() => {});
    },
    clearRoom() {
      museumLeave();
      if(earlyRegion(region))quietLegacy();
      routeLegacy(false);
      machineRoom=null; region=null; scene=null; setMachine(null); stopLocalCues();
      profile = null;
      musicTrack = null;
      syncRoom();
      startMusic();
    },
    setRoom(room, dockStep, houseScore) {
      museumLeave();
      const house = room === 'instrument-house';
      if(earlyRegion(region)!==earlyRegion(room))quietLegacy();
      routeLegacy(earlyRegion(room));
      if (region!==room || scene!==dockStep) {stopLocalCues();region=room;scene=dockStep;}
      if (!house) {machineRoom=null;setMachine(null);}
      const hall = room === 'arrival-hall';
      const tower = room === 'cartography-tower';
      const outdoors = room === 'pantheon';
      const underground = tower && /^(ct-b[12]|ct-s10$|ct-s0b$)/.test(dockStep);
      musicTrack = tower ? underground ? 'underMusic' : 'towerMusic' : outdoors ? null : hall ? 'hallMusic' : house ? houseScore ? 'houseMusic' : null : 'music';
      startMusic();
      if (context?.state==='running') preloadEffects();
      const exposed=['ct-4a','ct-3d','ct-1h'].includes(dockStep);
      const floor=Number(/^ct-([1-4])/.exec(dockStep)?.[1] || ({'ct-s43':3.5,'ct-s32':2.5,'ct-s21':1.5}[dockStep]??1));
      const next = tower ? underground
        ? {track:tracks.undergroundAmbience?'undergroundAmbience':'lab',level:.52,cutoff:2300}
        : {track:tracks.windAmbience?'windAmbience':exposed?'forest':'lab',level:exposed?.72:.13+floor*.085,cutoff:exposed?10000:1400+floor*950}
        : outdoors ? {track:dockStep ? 'river' : 'forest', level:dockStep ? .38 : 6.0, cutoff:10000} :
        house ? (houseProfiles[dockStep]||{track:'lab',level:.46,cutoff:4000}) : hall ? {track:'lab',level:.60,cutoff:4000} :
        coastalViews[`${room}:${dockStep}`] || rooms[room];
      if (!next) return;
      if(next.track===profile?.track&&next.level===profile.level&&next.cutoff===profile.cutoff){if(!current)syncRoom();return;}
      profile = next;
      syncRoom();
    }
  };
})();
