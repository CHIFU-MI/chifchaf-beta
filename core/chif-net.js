/* ============================================================================
   CHIFCHAF Base OS — Unified Online & TV Room Kernel (Phase 8 · v237)
   Centralizes Firebase room allocation, session persistence, iOS-safe room
   presence, host failover timers, canonical player caps, and TV device state.
   Exposes:
     - CHIF.net.roomRef(code, subPath?)
     - CHIF.net.allocateRoomCode(maxTries?)
     - CHIF.net.fetchRoomMeta(code)
     - CHIF.net.saveSession(game, code, isHost, profile)
     - CHIF.net.loadSession() / clearSession()
     - CHIF.net.trackPresence(path, profile) / stopPresence()
     - CHIF.net.activePlayersMap(raw)
     - CHIF.net.failoverRun(key, isPrimary, isSecondary, fn, opts?)
     - CHIF.net.failoverCancel(key) / cancelAllFailovers()
     - CHIF.net.isPermErr(err) / uidJitterMs()
     - CHIF.net.CAP_MAP / maxPlayersFor(gt, meta, bgMetaFn?)
     - CHIF.net.isTvDevice() / setTvDevice(on)
     - CHIF.net.assignTv(code, tvUid) / setTvFocus(code, focus)
     - CHIF.net.stats()
   ============================================================================ */
(function(global){
  "use strict";

  const SESSION_KEY = "chif_session_v1";
  const TV_DEV_KEY = "chif_tv_device_v1";
  const SESSION_TTL_MS = 6 * 3600 * 1000;

  let _ctx = null; // { db, ref, get, set, update, remove, onValue, getUid, getAcctId, hooks }
  let _presenceUnsub = null;
  let _presenceToken = 0;
  let _presencePath = "";
  let _presenceProfile = null;
  let _activeRoom = "";
  const _failTimers = new Map();

  // Canonical room capacity map (single source of truth for Quick Join & lobbies)
  const CAP_MAP = Object.freeze({
    warships: 2, guesswho: 2, pokemontcg: 2,
    dotsboxes: 4, trapquest: 4, bombbusters: 5,
    chiftrapsruns: 8, monopoly: 8, dixit: 8, drunkopoly: 8, casino: 8, liarsdice: 8, detectiveclub: 8,
    huescues: 10, twentyq: 10, jokinghazard: 10, cah: 10,
    flip7: 12, spyfall: 12, whoami: 12, guessing: 12, hotseat: 12, imnotdrunk: 12,
    taboo: 14, codenames: 14, mafia: 14,
    tournament: 16, stoptimer: 16, wavelength: 16, highlow: 16
  });

  function normCode(raw){
    return global.CHIF?.utils?.normCode
      ? global.CHIF.utils.normCode(raw, 7)
      : String(raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
  }

  function roomRef(code, subPath){
    if(!_ctx) return null;
    const c = normCode(code);
    const p = subPath ? ("rooms/" + c + "/" + String(subPath).replace(/^\/+/, "")) : ("rooms/" + c);
    return _ctx.ref(_ctx.db, p);
  }

  async function allocateRoomCode(maxTries){
    const tries = Math.max(1, Math.min(16, maxTries || 8));
    let code = global.CHIF?.utils?.roomCode ? global.CHIF.utils.roomCode(7) : "CHIF001";
    if(!_ctx) return code;
    for(let i = 0; i < tries; i++){
      try {
        const snap = await _ctx.get(_ctx.ref(_ctx.db, "rooms/" + code + "/meta"));
        if(!snap.exists()) return code;
      } catch(_){
        return code;
      }
      code = global.CHIF?.utils?.roomCode ? global.CHIF.utils.roomCode(7) : code;
    }
    return code;
  }

  async function fetchRoomMeta(rawCode){
    if(!_ctx) return null;
    const code = normCode(rawCode);
    if(code.length !== 7) return null;
    const snap = await _ctx.get(_ctx.ref(_ctx.db, "rooms/" + code + "/meta"));
    return snap.exists() ? (snap.val() || null) : null;
  }

  // --- Session Persistence ---
  function saveSession(game, code, isHost, profile){
    const c = normCode(code);
    _activeRoom = c;
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({
        game, room: c, host: Boolean(isHost), profile, ts: Date.now()
      }));
    } catch(_){}
    try { global.CHIF?.state?.set?.({ room: c }); } catch(_){}
    if(global.CHIF?.services?.stats?.().initialized){
      try { global.CHIF?.events?.emit?.("net:session", { game, room: c, host: Boolean(isHost) }); } catch(_){}
    } else {
      try { _ctx?.hooks?.pushPresence?.(); } catch(_){}
      try { if(c && global.ChifGlobalChat) global.ChifGlobalChat.attach(c, game); } catch(_){}
      try { global.CHIF?.events?.emit?.("net:session", { game, room: c, host: Boolean(isHost) }); } catch(_){}
    }
  }

  function loadSession(){
    try {
      const s = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      if(s && s.game && s.room && Date.now() - (+s.ts || 0) < SESSION_TTL_MS) return s;
    } catch(_){}
    return null;
  }

  function clearSession(){
    _activeRoom = "";
    try { localStorage.removeItem(SESSION_KEY); } catch(_){}
    try { global.CHIF?.state?.set?.({ room: "" }); } catch(_){}
    if(global.CHIF?.services?.stats?.().initialized){
      try { global.CHIF?.events?.emit?.("net:session-clear", {}); } catch(_){}
    } else {
      try { _ctx?.hooks?.pushPresence?.(); } catch(_){}
      try { if(global.ChifGlobalChat) global.ChifGlobalChat.detach(); } catch(_){}
      try { global.CHIF?.events?.emit?.("net:session-clear", {}); } catch(_){}
    }
  }

  // --- Presence & Active Players ---
  function activePlayersMap(raw){
    const out = {};
    if(!raw || typeof raw !== "object") return out;
    Object.entries(raw).forEach(([k, v]) => {
      if(v && typeof v === "object" && !v.spectator) out[k] = v;
    });
    return out;
  }

  function stopPresence(){
    _presenceToken++;
    _presencePath = "";
    _presenceProfile = null;
    if(_presenceUnsub){
      try { _presenceUnsub(); } catch(_){}
      _presenceUnsub = null;
    }
    try { _ctx?.hooks?.lobbyStopWatch?.(); } catch(_){}
    try { _ctx?.hooks?.pushPresence?.(); } catch(_){}
  }

  function trackPresence(path, profile){
    stopPresence();
    if(!_ctx) return;
    const myAcct = (_ctx.getAcctId && _ctx.getAcctId()) || "";
    const enriched = (profile && typeof profile === "object" && myAcct) ? { ...profile, acctId: myAcct } : profile;
    _presencePath = String(path || "");
    _presenceProfile = enriched;
    const token = _presenceToken;
    const playerRef = _ctx.ref(_ctx.db, _presencePath);

    _presenceUnsub = _ctx.onValue(_ctx.ref(_ctx.db, ".info/connected"), async snap => {
      if(token !== _presenceToken || snap.val() !== true) return;
      try {
        let exists = false;
        try { exists = (await _ctx.get(playerRef)).exists(); } catch(_){}
        if(token === _presenceToken){
          const liveAcct = (_ctx.getAcctId && _ctx.getAcctId()) || "";
          if(!exists) await _ctx.set(playerRef, enriched);
          else if(liveAcct) await _ctx.update(playerRef, { acctId: liveAcct }).catch(() => {});
        }
      } catch(e){
        console.warn("[CHIF.net] presence update:", e);
      }
    });

    try {
      const m = _presencePath.match(/^rooms\/([A-Z0-9]+)\/players\//i);
      if(m && m[1]){
        _activeRoom = normCode(m[1]);
        global.CHIF?.state?.set?.({ room: _activeRoom });
        _ctx?.hooks?.lobbyStartWatch?.(m[1]);
      }
    } catch(_){}
  }

  // --- Host Failover Engine ---
  function uidJitterMs(){
    const s = String((_ctx?.getUid && _ctx.getUid()) || global.CHIF?.state?.get?.("uid") || "");
    let h = 0;
    for(let i = 0; i < s.length; i++) h = ((h * 31) + s.charCodeAt(i)) & 1023;
    return 40 + (h % 260);
  }

  function isPermErr(e){
    const msg = String(e?.code || e?.message || e || "").toLowerCase();
    return msg.includes("permission") || msg.includes("denied");
  }

  function failoverCancel(key){
    const prev = _failTimers.get(key);
    if(prev){
      clearTimeout(prev);
      _failTimers.delete(key);
    }
  }

  function cancelAllFailovers(){
    _failTimers.forEach(t => clearTimeout(t));
    _failTimers.clear();
  }

  function failoverRun(key, isPrimary, isSecondary, fn, opts){
    const o = opts || {};
    failoverCancel(key);
    const d = isPrimary
      ? (o.pDelay ?? 0)
      : (isSecondary ? (o.sDelay ?? 75) : ((o.oDelay ?? 210) + uidJitterMs()));
    if(d <= 0){
      Promise.resolve().then(() => fn()).catch(() => {});
      return;
    }
    const t = setTimeout(() => {
      _failTimers.delete(key);
      Promise.resolve().then(() => fn()).catch(() => {});
    }, d);
    _failTimers.set(key, t);
  }

  // --- Canonical Player Caps ---
  function maxPlayersFor(gt, meta, bgMetaFn){
    const m = meta || {};
    let maxP = CAP_MAP[gt] || 0;
    if(gt === "warships" && m.trTeams) maxP = 4;
    if(gt === "boardgames" && typeof bgMetaFn === "function"){
      maxP = bgMetaFn(m.boardGame || "snakes")?.maxP || maxP;
    }
    if(gt === "explodingkittens") maxP = (m.expansion === "party" || m.tvUid) ? 16 : 5;
    if(gt === "highlow" && m.hlMode === "duel") maxP = 2;
    return maxP;
  }

  // --- TV Device & Assignment ---
  function isTvDevice(){
    try { return localStorage.getItem(TV_DEV_KEY) === "1"; } catch(_){ return false; }
  }

  function setTvDevice(on){
    const v = Boolean(on);
    try {
      if(v) localStorage.setItem(TV_DEV_KEY, "1");
      else localStorage.removeItem(TV_DEV_KEY);
    } catch(_){}
    try { global.CHIF?.events?.emit?.("net:tv-device", v); } catch(_){}
  }

  async function assignTv(code, tvUid){
    if(!_ctx || !code) return false;
    await _ctx.update(roomRef(code, "meta"), { tvUid: tvUid || "" });
    return true;
  }

  async function setTvFocus(code, focus){
    if(!_ctx || !code) return false;
    const f = focus === "both" ? "both" : "tv-only";
    await _ctx.update(roomRef(code, "meta"), { tvFocus: f });
    return true;
  }

  const netApi = {
    CAP_MAP,
    normCode,
    roomRef,
    allocateRoomCode,
    fetchRoomMeta,
    saveSession,
    loadSession,
    clearSession,
    activePlayersMap,
    trackPresence,
    stopPresence,
    uidJitterMs,
    isPermErr,
    failoverRun,
    failoverCancel,
    cancelAllFailovers,
    maxPlayersFor,
    isTvDevice,
    setTvDevice,
    assignTv,
    setTvFocus,
    stats(){
      return {
        initialized: Boolean(_ctx),
        activeRoom: _activeRoom,
        presenceActive: Boolean(_presenceUnsub),
        presencePath: _presencePath,
        activeFailovers: _failTimers.size,
        isTvDevice: isTvDevice(),
        capCount: Object.keys(CAP_MAP).length
      };
    }
  };

  global.CHIF_INIT_NET = function(ctx){
    _ctx = ctx;
    if(global.CHIF) global.CHIF.net = netApi;
    return netApi;
  };

  if(global.CHIF){
    global.CHIF.net = netApi;
  } else {
    global.CHIF = { net: netApi };
  }
})(typeof window !== "undefined" ? window : globalThis);
