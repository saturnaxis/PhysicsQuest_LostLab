/* Offline ambient recordings and room-to-room crossfades. */
var stationAmbient = (() => {
  window.stationAmbient?.dispose();
  const listeners = new AbortController();
  const tracks = {
    coast: 'assets/audio/coastal-surf.mp3',
    rain: 'assets/audio/window-rain.mp3',
    lab: 'assets/audio/lab-room-tone.mp3',
    river: 'assets/audio/river-flow.mp3'
  };
  const rooms = [
    {track:'coast', level:.27, cutoff:10000},
    {track:'rain', level:.20, cutoff:4400},
    {track:'lab', level:.19, cutoff:5500},
    {track:'coast', level:.22, cutoff:3000},
    {track:'river', level:.16, cutoff:2100},
    {track:'coast', level:.30, cutoff:11000}
  ];
  const preferenceKey = 'lost-laboratory-ambient-muted';
  const volumeKey = 'lost-laboratory-ambient-volume';
  const transition = .8;
  const button = document.getElementById('ambientToggle');
  const buttonValue = document.getElementById('ambientButtonValue');
  const dialog = document.getElementById('ambientDialog');
  const slider = document.getElementById('ambientVolume');
  const reading = document.getElementById('ambientReading');
  const mute = document.getElementById('ambientMute');
  const Context = window.AudioContext || window.webkitAudioContext;
  const buffers = new Map();
  let profile = rooms[0], muted = false, volume = 15, context, master, current, request = 0;

  try {
    muted = localStorage.getItem(preferenceKey) === 'true';
    const saved = localStorage.getItem(volumeKey);
    if (saved !== null && Number.isInteger(Number(saved)) && Number(saved)>=0 && Number(saved)<=100) volume = Number(saved);
  } catch {}
  function updateControls() {
    buttonValue.textContent = muted || volume===0 ? 'Off' : `${volume}%`;
    slider.value = volume;
    reading.textContent = `${volume}%`;
    mute.checked = muted;
    if (master) master.gain.setTargetAtTime(muted ? 0 : volume/100, context.currentTime, .035);
  }
  updateControls();
  if (!Context) {
    button.disabled = true;
    buttonValue.textContent = 'Unavailable';
    return {setRoom() {}, cue() {}, dispose() {}};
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
    if (!context || muted || context.state !== 'running') return;
    const expected = ++request;
    const {track, level, cutoff} = profile;
    try {
      const buffer = await getBuffer(track);
      if (expected !== request || muted) return;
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
      source.connect(filter).connect(gain).connect(master);
      gain.gain.linearRampToValueAtTime(level, now+transition);
      source.start(now);
      current = {track, source, filter, gain};
    } catch {
      // The scene remains playable if audio decoding is unavailable.
    }
  }

  function unlock() {
    if (muted) return;
    try {
      if (!context) {
        context = new Context();
        master = context.createGain();
        master.gain.value = volume/100;
        master.connect(context.destination);
      }
      if (context.state !== 'running') context.resume().then(syncRoom).catch(() => {});
      else if (!current) syncRoom();
    } catch {}
  }
  document.addEventListener('pointerdown', unlock, {capture:true, signal:listeners.signal});
  document.addEventListener('keydown', unlock, {capture:true, signal:listeners.signal});
  button.onclick = () => dialog.showModal();
  document.getElementById('closeAmbient').onclick = () => dialog.close();
  slider.oninput = () => {
    volume = slider.valueAsNumber;
    try { localStorage.setItem(volumeKey, String(volume)); } catch {}
    updateControls();
  };
  mute.onchange = () => {
    muted = mute.checked;
    try { localStorage.setItem(preferenceKey, String(muted)); } catch {}
    updateControls();
    if (muted) request++;
    else {
      unlock();
      syncRoom();
    }
  };

  const cues = {
    step: [[0,.11,480,.13]],
    gravel: [[0,.15,1300,.10]],
    paper: [[0,.12,2400,.075]],
    detent: [[0,.028,1900,.12]],
    lever: [[0,.13,360,.18],[.065,.055,1250,.075],[0,.09,140,.13,'triangle',55]],
    latch: [[0,.11,630,.19],[.10,.15,520,.11,'sine']],
    launch: [[0,.24,1650,.18],[0,.09,140,.18,'sine',55]],
    hit: [[0,.45,660,.18,'sine'],[0,.45,990,.09,'sine']],
    horn: [[0,.7,185,.19,'sawtooth'],[0,.7,277,.10,'triangle']],
    splash: [[0,.35,950,.17]],
    printer: [[0,.05,1000,.10],[.085,.05,1100,.10],[.17,.05,980,.10]]
  };
  const variedCues = new Set(['step','gravel','paper','detent']);
  let noise, lastDetent = -1;
  function cue(name) {
    if (!context || context.state!=='running' || muted || volume===0) return;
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
      gain.connect(master);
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
      listeners.abort();
      request++;
      if (context) context.close().catch(() => {});
    },
    setRoom(room, dockStep) {
      const next = room===4 && dockStep===1 ? {track:'river', level:.28, cutoff:10000} : rooms[room];
      if (!next || (next.track===profile.track && next.level===profile.level)) return;
      profile = next;
      syncRoom();
    }
  };
})();
