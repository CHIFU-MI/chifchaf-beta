/* ============================================================================
   CHIFCHAF Base OS — Game Registry, Router, Lifecycle & Crash Boundary (Phase 4 · v233a)
   Exposes:
     - CHIF.games  (register, registerMany, get, has, list, resolveId)
     - CHIF.nav    (go, goHome, unmountCurrent, setHomeHandler, setGlobalCleanup, current, history)
     - CHIF.crash  (report, dismiss, install)
   ============================================================================ */
(function(global){
  "use strict";

  const _registry = new Map();
  const _aliases = new Map();
  let _homeHandler = null;
  let _globalCleanup = null;
  let _activeId = "";
  let _unmounting = false;
  let _navHistory = [];

  function normKey(raw){
    return String(raw || "").trim();
  }

  function resolveId(raw){
    const k = normKey(raw);
    if(!k) return "";
    if(_registry.has(k)) return k;
    const low = k.toLowerCase();
    if(_aliases.has(k)) return _aliases.get(k);
    if(_aliases.has(low)) return _aliases.get(low);
    return k;
  }

  // --- 1. Central Game Registry (CHIF.games) ---
  const games = {
    register(id, spec){
      const key = normKey(id);
      if(!key || !spec || typeof spec !== "object") return false;
      const entry = {
        id: key,
        title: String(spec.title || key),
        mount: typeof spec.mount === "function" ? spec.mount : null,
        unmount: typeof spec.unmount === "function" ? spec.unmount : null,
        aliases: Array.isArray(spec.aliases) ? spec.aliases.map(normKey).filter(Boolean) : []
      };
      _registry.set(key, entry);
      _aliases.set(key.toLowerCase(), key);
      entry.aliases.forEach(a => {
        _aliases.set(a, key);
        _aliases.set(a.toLowerCase(), key);
      });
      return true;
    },
    registerMany(list){
      if(!Array.isArray(list)) return 0;
      let count = 0;
      list.forEach(item => {
        if(item && item.id && games.register(item.id, item)) count++;
      });
      return count;
    },
    resolveId,
    get(id){
      const r = resolveId(id);
      return r ? (_registry.get(r) || null) : null;
    },
    has(id){
      return Boolean(games.get(id));
    },
    list(){
      return Array.from(_registry.values()).map(g => ({ id: g.id, title: g.title, aliases: [...g.aliases] }));
    }
  };

  // --- 2. Unified Router & Guaranteed Lifecycle (CHIF.nav) ---
  function recordHistory(entry){
    _navHistory.push({ ...entry, ts: Date.now() });
    if(_navHistory.length > 25) _navHistory = _navHistory.slice(-25);
  }

  const nav = {
    setHomeHandler(fn){
      if(typeof fn === "function") _homeHandler = fn;
    },
    setGlobalCleanup(fn){
      if(typeof fn === "function") _globalCleanup = fn;
    },
    current(){
      return _activeId || global.CHIF?.state?.get?.("activeGame") || "";
    },
    history(){
      return _navHistory.slice();
    },
    unmountCurrent(reason = "switch", opts = {}){
      if(_unmounting) return false;
      _unmounting = true;
      const prev = _activeId || global.CHIF?.state?.get?.("activeGame") || "";
      try {
        if(prev){
          const reg = games.get(prev);
          if(reg && typeof reg.unmount === "function"){
            try { reg.unmount(reason, opts); }
            catch(err){ console.error("[CHIF.nav] unmount error (" + prev + "):", err); }
          }
        }
        if(typeof _globalCleanup === "function"){
          try { _globalCleanup(opts || {}); }
          catch(err){ console.error("[CHIF.nav] globalCleanup error:", err); }
        }
        _activeId = "";
        global.CHIF?.state?.set?.({ activeGame: "", room: "", isTv: false, isCtrl: false });
        global.CHIF?.events?.emit?.("game:unmount", { prev, reason, opts });
        return true;
      } finally {
        _unmounting = false;
      }
    },
    go(rawKey, opts = {}){
      const id = resolveId(rawKey);
      if(!id) return false;
      if(!opts.keepCurrent){
        nav.unmountCurrent("go:" + id, opts);
      }
      _activeId = id;
      recordHistory({ to: id, type: "game" });
      global.CHIF?.state?.set?.({ activeGame: id });
      global.CHIF?.events?.emit?.("nav:change", { to: id, opts });
      const reg = games.get(id);
      try {
        if(reg && typeof reg.mount === "function"){
          reg.mount(opts);
          return true;
        }
        if(typeof global.__chifFallbackLaunch === "function"){
          global.__chifFallbackLaunch(id, opts);
          return true;
        }
      } catch(err){
        crash.report(err, "Launching " + id);
      }
      return false;
    },
    goHome(opts = {}){
      nav.unmountCurrent("home", opts);
      recordHistory({ to: "home", type: "home" });
      global.CHIF?.state?.set?.({ screen: "home", activeGame: "", room: "", isTv: false, isCtrl: false });
      global.CHIF?.events?.emit?.("nav:home", { opts });
      try {
        if(typeof _homeHandler === "function"){
          _homeHandler(opts);
          return true;
        }
      } catch(err){
        crash.report(err, "Returning Home");
        return false;
      }
      return false;
    }
  };

  // --- 3. Global Runtime Crash Boundary (CHIF.crash) ---
  let _crashOpen = false;
  let _lastCrashTs = 0;

  function isHarmlessError(msg){
    const s = String(msg || "");
    if(!s) return true;
    if(s.includes("ResizeObserver loop")) return true;
    if(s === "Script error." || s === "Script error") return true;
    if(s.includes("AbortError") && s.includes("play()")) return true;
    if(s.includes("The play() request was interrupted")) return true;
    return false;
  }

  function renderCrashModal(message, context){
    if(_crashOpen) return;
    _crashOpen = true;
    let root = document.getElementById("chif-crash-root");
    if(!root){
      root = document.createElement("div");
      root.id = "chif-crash-root";
      document.body.appendChild(root);
    }
    const esc = global.CHIF?.utils?.esc || (v => String(v || "").replace(/[<>]/g, ""));
    const st = global.CHIF?.state?.snapshot?.() || {};
    const where = context || st.activeGame || st.screen || "CHIFCHAF";
    root.innerHTML =
      '<div class="chif-crash-ov">'
        + '<div class="chif-crash-box" role="alertdialog" aria-modal="true">'
          + '<div class="chif-crash-ico">🛟</div>'
          + '<h3>Something hiccuped</h3>'
          + '<p class="chif-crash-sub">CHIFCHAF caught an unexpected error inside <b>' + esc(where) + '</b>. Your saves, coins &amp; tournaments are safe.</p>'
          + '<pre class="chif-crash-msg">' + esc(String(message || "Unknown error").slice(0, 260)) + '</pre>'
          + '<div class="chif-crash-acts">'
            + '<button type="button" class="btn" data-chifcrash="home">🏠 Return Home Safely</button>'
            + '<div class="row" style="margin:6px 0 0;gap:8px">'
              + '<button type="button" class="btn ghost" style="margin:0;flex:1" data-chifcrash="dismiss">Continue</button>'
              + '<button type="button" class="btn ghost" style="margin:0;flex:1" data-chifcrash="reload">🔄 Reload App</button>'
            + '</div>'
          + '</div>'
        + '</div>'
      + '</div>';
  }

  const crash = {
    dismiss(){
      _crashOpen = false;
      document.getElementById("chif-crash-root")?.remove();
    },
    report(err, context = ""){
      const msg = err && err.message ? err.message : String(err || "Unexpected error");
      console.error("[CHIF.crash]", context || "runtime", err);
      if(!global.__CHIF_BOOT_OK) return;
      if(isHarmlessError(msg)) return;
      const now = Date.now();
      if(now - _lastCrashTs < 1500) return;
      _lastCrashTs = now;
      renderCrashModal(msg, context);
    },
    install(){
      if(global.__CHIF_CRASH_INSTALLED) return;
      global.__CHIF_CRASH_INSTALLED = true;
      global.addEventListener("error", ev => {
        if(!global.__CHIF_BOOT_OK) return;
        const msg = String(ev?.message || ev?.error?.message || "");
        if(isHarmlessError(msg)) return;
        const loc = ev?.lineno ? (" (line " + ev.lineno + ")") : "";
        crash.report(msg + loc, nav.current() || global.CHIF?.state?.get?.("screen") || "");
      });
      global.addEventListener("unhandledrejection", ev => {
        if(!global.__CHIF_BOOT_OK) return;
        const reason = ev?.reason;
        const msg = reason && reason.message ? reason.message : String(reason || "");
        if(isHarmlessError(msg)) return;
        if(/PERMISSION_DENIED|network-request-failed|Failed to fetch/i.test(msg)) return;
        crash.report(msg, nav.current() || global.CHIF?.state?.get?.("screen") || "");
      });
      global.CHIF.input.onClick(["data-chifcrash"], e => {
        const b = e.target.closest("[data-chifcrash]");
        if(!b) return;
        e.preventDefault(); e.stopImmediatePropagation();
        const a = b.dataset.chifcrash;
        crash.dismiss();
        if(a === "home"){
          nav.goHome({ clearSession: false });
        } else if(a === "reload"){
          location.reload();
        }
      }, { capture: true, priority: true });
    }
  };

  crash.install();

  if(global.CHIF){
    global.CHIF.games = games;
    global.CHIF.nav = nav;
    global.CHIF.crash = crash;
  } else {
    global.CHIF = { games, nav, crash };
  }
})(typeof window !== "undefined" ? window : globalThis);
