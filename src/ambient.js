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
    forest: 'assets/audio/pantheon-forest.mp3'
  };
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
  let musicTrack = 'music', musicPending, musicSource, disposed = false;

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
    };
  }
  if (!Context) return {setRoom() {}, clearRoom() {}, cue() {}, dispose() {}};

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
    if (track && !channels.music) return;
    const pending = {track};
    musicPending = pending;
    try {
      const buffer = track ? await getBuffer(track) : null;
      if (disposed || musicPending !== pending || musicTrack !== track) return;
      const now = context.currentTime;
      if (musicSource) {
        musicSource.gain.gain.cancelAndHoldAtTime(now);
        musicSource.gain.gain.linearRampToValueAtTime(0, now + transition);
        musicSource.source.stop(now + transition);
        musicSource = undefined;
      }
      if (!buffer) return;
      const source = context.createBufferSource();
      const gain = context.createGain();
      source.buffer = buffer;
      source.loop = true;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(1, now + transition);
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

  const cues = {
    step: [[0,.11,480,.13]],
    stone: [[0,.10,460,.10],[.03,.10,210,.08,'sine']],
    'clock-miss': [[0,.05,1150,.12],[.55,.05,1150,.12],[1.7,.05,1150,.14]],
    'clock-steady': [[0,.05,1150,.12],[.55,.05,1150,.12],[1.1,.05,1150,.12],[1.65,.05,1150,.12]],
    'generator-start': [[0,.48,94,.16,'sine'],[.19,.56,140,.14,'sine'],[.44,.65,210,.12,'sine']],
    gravel: [[0,.15,1300,.10]],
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
    'tram-depart': [[0,.11,690,.12],[.14,.16,240,.11],[.31,.7,92,.11,'sine']],
    printer: [[0,.05,1000,.10],[.085,.05,1100,.10],[.17,.05,980,.10]]
  };
  const variedCues = new Set(['step','gravel','paper','detent']);
  let noise, lastDetent = -1;
  function cue(name) {
    if (!context || context.state!=='running' || !channels.effects) return;
    const now = context.currentTime;
    if (name==='detent') {
      if (now-lastDetent<.06) return;
      lastDetent=now;
    }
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
      source.start(start,0,duration);
    }
  }

  return {
    cue,
    dispose() {
      disposed = true;
      listeners.abort();
      request++;
      if (context) context.close().catch(() => {});
    },
    clearRoom() {
      profile = null;
      musicTrack = null;
      syncRoom();
      startMusic();
    },
    setRoom(room, dockStep, houseScore) {
      const house = room === 'instrument-house';
      const hall = room === 'arrival-hall';
      const outdoors = room === 'pantheon';
      musicTrack = outdoors ? null : hall ? 'hallMusic' : house ? houseScore ? 'houseMusic' : null : 'music';
      startMusic();
      const next = outdoors ? {track:dockStep ? 'river' : 'forest', level:dockStep ? .20 : .24, cutoff:10000} :
        hall || house ? {track:'lab', level:.16, cutoff:dockStep==='approach' ? 7200 : 4000} :
        room===4 && dockStep===1 ? {track:'river', level:.28, cutoff:10000} : rooms[room];
      if (!next || (next.track===profile?.track && next.level===profile.level && next.cutoff===profile.cutoff)) return;
      profile = next;
      syncRoom();
    }
  };
})();
