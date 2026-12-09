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
  const rooms = [
    {track:'coast', level:.24, cutoff:10000},
    {track:'rain', level:.20, cutoff:4400},
    {track:'lab', level:.19, cutoff:5500},
    {track:'coast', level:.22, cutoff:3000},
    {track:'river', level:.16, cutoff:2100},
    {track:'coast', level:.26, cutoff:11000},
    {track:'coast', level:.18, cutoff:6500},
    {track:'coast', level:.16, cutoff:2300}
  ];
  const transition = .8;
  const button = document.getElementById('ambientToggle');
  const dialog = document.getElementById('ambientDialog');
  const Context = window.AudioContext || window.webkitAudioContext;
  const buffers = new Map();
  const gains = {};
  const channels = {ambient:10,effects:20,music:5};
  let profile = rooms[0], context, current, request = 0;
  // Chapter 1 source trims; numeric station profiles retain their original mix.
  const musicTrim = track => ['hallMusic','houseMusic','towerMusic','underMusic'].includes(track) ? .30 : 1;
  const machineLevels = {'clock-miss':.48,'clock-steady':.48, timing:.38, generator:.42, tram:.46};
  let machineWanted = null, machineCurrent, machineRoom = null;
  const machineBuffers = new Map(), localCues = new Set();
  let musicTrack = 'music', musicPending, musicSource, retiringMusic, disposed = false;
  let region = null, scene = null, cueEpoch = 0;
  const recordedEffects = {collapse:'collapseSample',gate:'gateSample',unlock:'unlockSample',drawer:'drawerSample',detent:'detentSample',shutter:'shutterSample',relay:'relaySample',hatch:'hatchSample',printer:'printerSample'};
  function preloadEffects() { if (['cartography-tower','arrival-hall','instrument-house'].includes(region)) for (const track of Object.values(recordedEffects)) if (tracks[track]) getBuffer(track).catch(()=>{}); }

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
      gains[name]?.gain.setTargetAtTime(channels[name]/100, context.currentTime, .035);
    };
    update();
    slider.disabled = !Context;
    slider.oninput = () => {
      channels[name] = slider.valueAsNumber;
      try { localStorage.setItem('lost-laboratory-sound-'+name, String(channels[name])); } catch {}
      update();
      unlock();
      if (name==='ambient') syncMachine();
    };
  }
  if (!Context) return {setRoom() {}, setHouseMachines() {}, clearRoom() {}, cue() {}, dispose() {}};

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
    if (!context || disposed || context.state !== 'running') return;
    const expected = ++request;
    if (!profile) {
      if (current) {
        const now = context.currentTime;
        current.gain.gain.setTargetAtTime(0, now, transition/5);
        current.source.stop(now+transition);
        current = undefined;
      }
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
      if (current) {
        current.gain.gain.setTargetAtTime(0, now, transition/5);
        current.source.stop(now+transition);
      }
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
    if (disposed || context?.state !== 'running') return;
    const track = musicTrack;
    if (musicSource?.track === track || musicPending?.track === track) return;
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
    localCues.clear();
  }
  function duckMusic(seconds) {
    if (!musicSource || !['hallMusic','houseMusic','towerMusic','underMusic'].includes(musicSource.track)) return;
    const now=context.currentTime, param=musicSource.gain.gain, base=musicTrim(musicSource.track);
    param.cancelAndHoldAtTime(now);
    param.linearRampToValueAtTime(base*.48,now+.08);
    param.setTargetAtTime(base,now+seconds,.22);
  }
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden) {stopMachine(true);stopLocalCues();} else syncMachine();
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
    const local = /^(wrench-|tram-|generator-start)/.test(name);
    if (['wrench-tighten','generator-start','tram-depart','tram-arrive'].includes(name)) duckMusic(1.1);
    const now = context.currentTime;
    if (name==='detent') {
      if (now-lastDetent<.06) return;
      lastDetent=now;
    }
    // Only the Prologue, Chapter 1 and Chapter 2 are eligible for replacement cues.
    const sample = ['cartography-tower','arrival-hall','instrument-house'].includes(region) ? recordedEffects[name] : null;
    if (sample && tracks[sample]) {
      const epoch=cueEpoch;
      getBuffer(sample).then(buffer=>{
        if(disposed||epoch!==cueEpoch||document.hidden||!channels.effects||context.state!=='running')return;
        const source=context.createBufferSource(), gain=context.createGain();
        source.buffer=buffer; gain.gain.value=name==='collapse'?.72:.48;
        if(source.playbackRate)source.playbackRate.value=['detent','drawer'].includes(name)? .95+Math.random()*.10:1;
        source.connect(gain).connect(gains.effects); localCues.add(source);
        source.onended=()=>{localCues.delete(source);source.disconnect();gain.disconnect();};
        if(name==='collapse')duckMusic(Math.min(5,buffer.duration));
        source.start();
      }).catch(()=>{if(epoch===cueEpoch&&!disposed&&!document.hidden&&channels.effects) synthCue(name,local);});
      return;
    }
    if(name==='collapse')duckMusic(1.1);
    synthCue(name,local);
  }
  function synthCue(name,local) {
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
      disposed = true;
      stopMachine(true); stopLocalCues();
      listeners.abort();
      request++;
      if (context) context.close().catch(() => {});
    },
    clearRoom() {
      machineRoom=null; region=null; scene=null; setMachine(null); stopLocalCues();
      profile = null;
      musicTrack = null;
      syncRoom();
      startMusic();
    },
    setRoom(room, dockStep, houseScore) {
      const house = room === 'instrument-house';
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
        ? {track:tracks.undergroundAmbience?'undergroundAmbience':'lab',level:.46,cutoff:2300}
        : {track:tracks.windAmbience?'windAmbience':exposed?'forest':'lab',level:exposed?.85:.13+floor*.10,cutoff:exposed?10000:1400+floor*950}
        : outdoors ? {track:dockStep ? 'river' : 'forest', level:dockStep ? .30 : 3.0, cutoff:10000} :
        hall || house ? {track:'lab', level:.60, cutoff:dockStep==='approach' ? 7200 : 4000} :
        room===4 && dockStep===1 ? {track:'river', level:.28, cutoff:10000} : rooms[room];
      if (!next || (next.track===profile?.track && next.level===profile.level && next.cutoff===profile.cutoff)) return;
      profile = next;
      syncRoom();
    }
  };
})();
