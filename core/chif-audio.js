/* ============================================================================
   CHIFCHAF Base OS — Unified Audio Engine (Phase 7 · v233a)
   Replaces all 4 competing AudioContexts with ONE single master AudioContext,
   shared SFX/BGM gain buses, iOS ambient audio session, automatic background
   suspend/resume, per-game sound packs, and unified BGM lifecycle.
   Exposes:
     - CHIF.audio.getContext(holdMs?)
     - CHIF.audio.createBus(gainVal, busType?)
     - CHIF.audio.getNoiseBuffer()
     - CHIF.audio.setAmbient() / unlock()
     - CHIF.audio.isMuted() / setMuted(bool) / toggleMute()
     - CHIF.audio.registerBgm(id, { stop, sync }) / setBgmActive(id, active)
     - CHIF.audio.stopAllBgm() / syncAllBgm()
     - CHIF.audio.registerPack(id, fn) / playPack(id, key, ...args)
     - CHIF.audio.playTone(opts) / playNoise(opts)
     - CHIF.audio.stats()
   ============================================================================ */
(function(global){
  "use strict";

  const MUTE_KEY = "chif_sfx_muted_v1";
  let _muted = false;
  try { _muted = localStorage.getItem(MUTE_KEY) === "1"; } catch(_){}

  let _ctx = null;
  let _masterGain = null;
  let _sfxBus = null;
  let _bgmBus = null;
  let _noiseBuf = null;
  let _idleTimer = null;

  const _activeBgms = new Set();
  const _bgmCtrls = new Map();
  const _packs = new Map();

  function setAmbient(){
    try {
      if("audioSession" in navigator && navigator.audioSession && navigator.audioSession.type !== "ambient"){
        navigator.audioSession.type = "ambient";
      }
    } catch(_){}
  }

  function scheduleIdle(ms){
    clearTimeout(_idleTimer);
    if(_activeBgms.size > 0) return;
    const delay = Math.max(2500, ms || 3500);
    _idleTimer = setTimeout(() => {
      _idleTimer = null;
      if(_activeBgms.size === 0 && _ctx && _ctx.state === "running"){
        _ctx.suspend().catch(() => {});
      }
    }, delay);
  }

  function ensureGraph(){
    if(_ctx) return _ctx;
    const AC = global.AudioContext || global.webkitAudioContext;
    if(!AC) return null;
    try {
      _ctx = new AC();
      _masterGain = _ctx.createGain();
      _masterGain.gain.value = _muted ? 0.0001 : 1.0;
      _masterGain.connect(_ctx.destination);

      _sfxBus = _ctx.createGain();
      _sfxBus.gain.value = 1.0;
      _sfxBus.connect(_masterGain);

      _bgmBus = _ctx.createGain();
      _bgmBus.gain.value = 1.0;
      _bgmBus.connect(_masterGain);
    } catch(_){
      _ctx = null;
      return null;
    }
    return _ctx;
  }

  function getContext(holdMs){
    if(_muted || document.hidden) return null;
    setAmbient();
    const c = ensureGraph();
    if(!c) return null;
    if(c.state === "suspended"){
      c.resume().catch(() => {});
    }
    if(holdMs !== 0){
      scheduleIdle(holdMs || 3500);
    }
    return c;
  }

  function createBus(gainVal, busType){
    const c = ensureGraph();
    if(!c) return null;
    const g = c.createGain();
    g.gain.value = typeof gainVal === "number" ? gainVal : 0.2;
    g.connect(busType === "bgm" ? _bgmBus : _sfxBus);
    return g;
  }

  function getNoiseBuffer(){
    const c = ensureGraph();
    if(!c) return null;
    if(_noiseBuf && _noiseBuf.sampleRate === c.sampleRate) return _noiseBuf;
    const len = Math.floor(c.sampleRate * 0.6);
    const b = c.createBuffer(1, len, c.sampleRate);
    const d = b.getChannelData(0);
    for(let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    _noiseBuf = b;
    return b;
  }

  function syncAllBgm(){
    _bgmCtrls.forEach(ctrl => {
      try { if(typeof ctrl.sync === "function") ctrl.sync(); } catch(_){}
    });
  }

  function stopAllBgm(){
    _activeBgms.clear();
    _bgmCtrls.forEach(ctrl => {
      try { if(typeof ctrl.stop === "function") ctrl.stop(); } catch(_){}
    });
    scheduleIdle(2500);
  }

  function registerBgm(id, ctrl){
    if(!id || !ctrl) return;
    _bgmCtrls.set(String(id), ctrl);
  }

  function setBgmActive(id, active){
    const key = String(id || "");
    if(!key) return;
    if(active){
      _activeBgms.add(key);
      clearTimeout(_idleTimer);
      _idleTimer = null;
    } else {
      _activeBgms.delete(key);
      if(_activeBgms.size === 0) scheduleIdle(3000);
    }
  }

  function isMuted(){
    return _muted;
  }

  function setMuted(next){
    _muted = Boolean(next);
    try { localStorage.setItem(MUTE_KEY, _muted ? "1" : "0"); } catch(_){}
    if(_masterGain && _ctx){
      try { _masterGain.gain.setValueAtTime(_muted ? 0.0001 : 1.0, _ctx.currentTime); } catch(_){}
    }
    if(_muted){
      clearTimeout(_idleTimer);
      if(_ctx && _ctx.state === "running") _ctx.suspend().catch(() => {});
    } else {
      setAmbient();
    }
    syncAllBgm();
    try { global.CHIF?.events?.emit?.("audio:mute", _muted); } catch(_){}
    return _muted;
  }

  function toggleMute(){
    return setMuted(!_muted);
  }

  function registerPack(id, fn){
    if(id && typeof fn === "function") _packs.set(String(id), fn);
  }

  function playPack(id, key){
    const fn = _packs.get(String(id));
    if(!fn) return false;
    const rest = Array.prototype.slice.call(arguments, 2);
    try {
      fn.apply(null, [key].concat(rest));
      return true;
    } catch(_){
      return false;
    }
  }

  function playTone(opts){
    const o = opts || {};
    const c = getContext(o.holdMs || 3000);
    if(!c) return;
    const now = c.currentTime + (o.delay || 0);
    const dur = Math.max(0.015, o.dur || 0.12);
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = o.type || "triangle";
    osc.frequency.setValueAtTime(o.f1 || 440, now);
    if(o.f2 && o.f2 !== o.f1){
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.f2), now + dur);
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(o.vol || 0.16, now + (o.attack || 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(o.dest || (o.bus === "bgm" ? _bgmBus : _sfxBus));
    osc.start(now);
    osc.stop(now + dur + 0.025);
  }

  function playNoise(opts){
    const o = opts || {};
    const c = getContext(o.holdMs || 3000);
    if(!c) return;
    const buf = getNoiseBuffer();
    if(!buf) return;
    const now = c.currentTime + (o.delay || 0);
    const dur = Math.max(0.02, o.dur || 0.1);
    const src = c.createBufferSource();
    src.buffer = buf;
    const flt = c.createBiquadFilter();
    flt.type = o.filter || "bandpass";
    flt.frequency.setValueAtTime(o.freq || 1200, now);
    if(o.q) flt.Q.setValueAtTime(o.q, now);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(o.vol || 0.12, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(o.dest || _sfxBus);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  function unlock(){
    setAmbient();
    if(!_muted && _ctx && _ctx.state === "suspended" && !document.hidden){
      _ctx.resume().catch(() => {});
    }
    syncAllBgm();
  }

  setAmbient();

  document.addEventListener("visibilitychange", () => {
    if(document.hidden){
      clearTimeout(_idleTimer);
      if(_ctx && _ctx.state === "running") _ctx.suspend().catch(() => {});
      syncAllBgm();
    } else {
      setAmbient();
      if(!_muted && _activeBgms.size > 0 && _ctx && _ctx.state === "suspended"){
        _ctx.resume().catch(() => {});
      }
      syncAllBgm();
    }
  });
  document.addEventListener("pointerdown", unlock, { passive: true, capture: true });
  document.addEventListener("keydown", unlock, { passive: true, capture: true });

  const audioApi = {
    getContext,
    createBus,
    getNoiseBuffer,
    setAmbient,
    unlock,
    isMuted,
    setMuted,
    toggleMute,
    registerBgm,
    setBgmActive,
    stopAllBgm,
    syncAllBgm,
    registerPack,
    playPack,
    playTone,
    playNoise,
    stats(){
      return {
        contextCount: _ctx ? 1 : 0,
        state: _ctx ? _ctx.state : "idle",
        muted: _muted,
        activeBgms: Array.from(_activeBgms),
        registeredBgms: Array.from(_bgmCtrls.keys()),
        packs: Array.from(_packs.keys())
      };
    }
  };

  if(global.CHIF){
    global.CHIF.audio = audioApi;
  } else {
    global.CHIF = { audio: audioApi };
  }
})(typeof window !== "undefined" ? window : globalThis);
