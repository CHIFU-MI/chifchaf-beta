/* ============================================================================
   CHIFCHAF Base OS — Core Kernel (Phase 2 · v233a)
   Central Event Bus, Live App State, Safe Storage Registry & Shared Utilities
   ============================================================================ */
(function(global){
  "use strict";

  const VERSION = "v233a";
  const BUILD = "2026-12-26-chif-core-v233a";
  const IS_BETA = typeof location !== "undefined" && (location.pathname || "").toLowerCase().includes("beta");

  // --- 1. Pub/Sub Event Bus (CHIF.events) ---
  const _listeners = new Map();
  const events = {
    on(event, fn){
      if(!event || typeof fn !== "function") return () => {};
      let set = _listeners.get(event);
      if(!set){ set = new Set(); _listeners.set(event, set); }
      set.add(fn);
      return () => events.off(event, fn);
    },
    once(event, fn){
      if(!event || typeof fn !== "function") return () => {};
      const wrap = payload => { events.off(event, wrap); fn(payload); };
      return events.on(event, wrap);
    },
    off(event, fn){
      const set = _listeners.get(event);
      if(set){ set.delete(fn); if(!set.size) _listeners.delete(event); }
    },
    emit(event, payload){
      const set = _listeners.get(event);
      if(!set || !set.size) return;
      Array.from(set).forEach(fn => {
        try { fn(payload); }
        catch(err) { console.error("[CHIF.events]", event, err); }
      });
    },
    clear(event){
      if(event) _listeners.delete(event);
      else _listeners.clear();
    }
  };

  // --- 2. Central Reactive App State (CHIF.state) ---
  const _state = {
    version: VERSION,
    build: BUILD,
    isBeta: IS_BETA,
    screen: "home",
    activeGame: "",
    room: "",
    uid: "",
    acctId: "",
    isTv: false,
    isCtrl: false,
    orient: "portrait",
    online: typeof navigator !== "undefined" ? navigator.onLine !== false : true
  };
  const state = {
    get(key){ return key ? _state[key] : { ..._state }; },
    snapshot(){ return { ..._state }; },
    set(patch){
      if(!patch || typeof patch !== "object") return _state;
      const changed = {};
      let any = false;
      Object.keys(patch).forEach(k => {
        if(_state[k] !== patch[k]){
          _state[k] = patch[k];
          changed[k] = patch[k];
          any = true;
        }
      });
      if(any){
        events.emit("state:change", { changed, state: { ..._state } });
        Object.keys(changed).forEach(k => events.emit("state:" + k, changed[k]));
      }
      return _state;
    }
  };

  if(typeof window !== "undefined"){
    window.addEventListener("online", () => state.set({ online: true }));
    window.addEventListener("offline", () => state.set({ online: false }));
  }

  // --- 3. Safe Storage & Canonical Key Registry (CHIF.store) ---
  // Preserves 100% of existing production keys so zero tournaments/profiles/ranks are ever lost.
  const KEYS = Object.freeze({
    PROFILE: "chif_profile_v1",
    SESSION: "chif_session_v1",
    ADMIN_UI: "chif_admin_ui_v1",
    ACCT_ID: "chif_acct_id_v1",
    ACCT_DATA: "chif_acct_data_v1",
    TOURNAMENT_SAVES: "chifchaf_saved_tournaments_v1",
    TOURNAMENT_ACTIVE: "chifchaf_active_tournament_v1",
    TOURNAMENT_MATCH: "chifchaf_tr_active_match_v1",
    BG_RANKS: "chif_bg_ranks_v1",
    UI_LAYOUT: "chif_ui_layout_v1",
    LANG: "chif_lang_v1",
    TV_DEVICE: "chif_tv_dev_v1",
    TV_CTRL_ORIENT: "chif_tv_ctrl_orient_v1",
    GM_ORIENT: "chif_gm_orient_v1",
    CTR_CTRL: "chif_ctr_ctrl_v1",
    MN_PREF: "chif_mn_pref_v1"
  });

  const store = {
    KEYS,
    get(key, fallback = ""){
      try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : v;
      } catch(_) { return fallback; }
    },
    set(key, val){
      try {
        if(val === undefined || val === null) localStorage.removeItem(key);
        else localStorage.setItem(key, String(val));
        return true;
      } catch(_) { return false; }
    },
    remove(key){
      try { localStorage.removeItem(key); return true; }
      catch(_) { return false; }
    },
    getJSON(key, fallback = null){
      try {
        const raw = localStorage.getItem(key);
        if(raw === null || raw === "") return fallback;
        const parsed = JSON.parse(raw);
        return parsed === null || parsed === undefined ? fallback : parsed;
      } catch(_) { return fallback; }
    },
    setJSON(key, obj){
      try {
        if(obj === undefined || obj === null) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(obj));
        return true;
      } catch(_) { return false; }
    }
  };

  // --- 4. Shared Core Utilities (CHIF.utils) ---
  const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\x22": "&quot;", "\x27": "&#39;" };
  const ESC_RE = new RegExp("[&<>\x22\x27]", "g");
  const REGEX_ESC_RE = new RegExp("[.*+?^${}()|[\\]\\\\]", "g");
  const CODE_STRIP_RE = new RegExp("[^A-Z0-9]", "g");

  const utils = {
    ALPHABET,
    randInt(n){
      const max = Math.floor(+n || 0);
      return max > 0 ? ((Math.random() * max) | 0) : 0;
    },
    clamp(v, lo, hi){
      return Math.max(lo, Math.min(hi, v));
    },
    pick(arr){
      if(!Array.isArray(arr) || !arr.length) return undefined;
      return arr[(Math.random() * arr.length) | 0];
    },
    shuffle(arr){
      const a = Array.isArray(arr) ? [...arr] : [];
      for(let i = a.length - 1; i > 0; i--){
        const j = (Math.random() * (i + 1)) | 0;
        const t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    },
    seededShuffle(arr, seedStr){
      let h = 2166136261;
      const s = String(seedStr || "");
      for(let i = 0; i < s.length; i++){
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      const a = Array.isArray(arr) ? [...arr] : [];
      for(let i = a.length - 1; i > 0; i--){
        h += 0x6D2B79F5;
        let t = Math.imul(h ^ (h >>> 15), 1 | h);
        t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
        const r = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        const j = Math.floor(r * (i + 1));
        const tmp = a[i]; a[i] = a[j]; a[j] = tmp;
      }
      return a;
    },
    roomCode(len = 7){
      let out = "";
      const n = Math.max(1, Math.floor(+len || 7));
      for(let i = 0; i < n; i++){
        out += ALPHABET[(Math.random() * ALPHABET.length) | 0];
      }
      return out;
    },
    normCode(raw, maxLen = 7){
      return String(raw || "").toUpperCase().replace(CODE_STRIP_RE, "").slice(0, maxLen);
    },
    esc(s){
      return String(s == null ? "" : s).replace(ESC_RE, c => ESC_MAP[c]);
    },
    escRegex(s){
      return String(s == null ? "" : s).replace(REGEX_ESC_RE, "\\$&");
    },
    deepClone(obj){
      if(obj === null || typeof obj !== "object") return obj;
      try { return JSON.parse(JSON.stringify(obj)); }
      catch(_) { return obj; }
    },
    fmtTime(sec){
      const t = Math.max(0, Math.floor(+sec || 0));
      return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
    },
    debounce(fn, ms = 120){
      let id = null;
      return function(...args){
        if(id) clearTimeout(id);
        id = setTimeout(() => { id = null; fn.apply(this, args); }, ms);
      };
    }
  };

  // --- 5. Unified Match Completion Hook (CHIF.match) ---
  const match = {
    finish(result){
      if(!result || typeof result !== "object") return;
      const payload = {
        game: result.game || _state.activeGame || "",
        room: result.room || _state.room || "",
        ts: Date.now(),
        ...result
      };
      events.emit("match:finish", payload);
      return payload;
    }
  };

  const CHIF = {
    meta: Object.freeze({ version: VERSION, build: BUILD, isBeta: IS_BETA }),
    events,
    state,
    store,
    utils,
    match
  };

  global.CHIF = CHIF;
})(typeof window !== "undefined" ? window : globalThis);
