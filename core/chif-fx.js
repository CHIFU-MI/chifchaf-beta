/* ============================================================================
   CHIFCHAF Base OS — Unified FX & Auto-Pausing RAF Hub (Phase 7 · v233a)
   Consolidates continuous game/visual requestAnimationFrame loops into ONE
   auto-pausing master tick (zero CPU burn when tab is hidden), plus shared
   cinema pop-out banners, toasts, and GPU-accelerated particle bursts.
   Exposes:
     - CHIF.fx.loop(id, fn, opts?)     // opts: { keepOnUnmount?: boolean }
     - CHIF.fx.stopLoop(id)
     - CHIF.fx.hasLoop(id)
     - CHIF.fx.stopGameLoops()
     - CHIF.fx.stopAllLoops()
     - CHIF.fx.toast(msg, ms?)
     - CHIF.fx.cinema({ ico, title, sub, tone, ms }) / clearCinema()
     - CHIF.fx.burst({ x, y, count, colors, emojis })
     - CHIF.fx.stats()
   ============================================================================ */
(function(global){
  "use strict";

  const _loops = new Map();
  let _rafId = 0;
  let _paused = Boolean(document.hidden);
  let _frameCount = 0;
  let _toastTimer = null;
  let _cinemaTimer = null;

  function tickMaster(ts){
    _rafId = 0;
    if(_paused || !_loops.size) return;
    _frameCount++;

    const entries = Array.from(_loops.entries());
    for(let i = 0; i < entries.length; i++){
      const id = entries[i][0];
      const rec = entries[i][1];
      if(!_loops.has(id)) continue;
      const dt = rec.lastTs ? Math.min(0.05, Math.max(0.001, (ts - rec.lastTs) / 1000)) : (1 / 60);
      rec.lastTs = ts;
      try {
        const res = rec.fn(ts, dt);
        if(res === false){
          _loops.delete(id);
        }
      } catch(err){
        console.warn("[CHIF.fx loop:" + id + "]", err);
      }
    }

    if(!_paused && _loops.size > 0){
      _rafId = global.requestAnimationFrame(tickMaster);
    }
  }

  function ensureRunning(){
    if(_paused || !_loops.size || _rafId) return;
    _rafId = global.requestAnimationFrame(tickMaster);
  }

  function loop(id, fn, opts){
    const key = String(id || "");
    if(!key || typeof fn !== "function") return () => {};
    const o = opts || {};
    _loops.set(key, {
      fn,
      keepOnUnmount: Boolean(o.keepOnUnmount),
      lastTs: 0
    });
    ensureRunning();
    return () => stopLoop(key);
  }

  function stopLoop(id){
    const key = String(id || "");
    if(!key) return;
    _loops.delete(key);
    if(!_loops.size && _rafId){
      global.cancelAnimationFrame(_rafId);
      _rafId = 0;
    }
  }

  function hasLoop(id){
    return _loops.has(String(id || ""));
  }

  function stopGameLoops(){
    Array.from(_loops.entries()).forEach(([id, rec]) => {
      if(!rec.keepOnUnmount) _loops.delete(id);
    });
    if(!_loops.size && _rafId){
      global.cancelAnimationFrame(_rafId);
      _rafId = 0;
    }
  }

  function stopAllLoops(){
    _loops.clear();
    if(_rafId){
      global.cancelAnimationFrame(_rafId);
      _rafId = 0;
    }
  }

  document.addEventListener("visibilitychange", () => {
    _paused = Boolean(document.hidden);
    if(_paused){
      if(_rafId){
        global.cancelAnimationFrame(_rafId);
        _rafId = 0;
      }
    } else {
      _loops.forEach(rec => { rec.lastTs = 0; });
      ensureRunning();
    }
  });

  function toast(msg, ms){
    let el = document.getElementById("cat-toast-el");
    if(!el){
      el = document.createElement("div");
      el.id = "cat-toast-el";
      el.className = "cat-toast";
      document.body.appendChild(el);
    }
    el.textContent = String(msg == null ? "" : msg);
    clearTimeout(_toastTimer);
    _toastTimer = setTimeout(() => {
      _toastTimer = null;
      const cur = document.getElementById("cat-toast-el");
      if(cur) cur.remove();
    }, Math.max(600, ms || 1600));
  }

  const CINEMA_PALS = {
    fire: ["#dc2626", "#450a0a", "#fde047", "rgba(239,68,68,.78)"],
    gold: ["#d97706", "#451a03", "#fef08a", "rgba(250,204,21,.72)"],
    good: ["#16a34a", "#052e16", "#86efac", "rgba(34,197,94,.72)"],
    wild: ["#db2777", "#500724", "#fbcfe8", "rgba(236,72,153,.74)"],
    ice:  ["#0284c7", "#082f49", "#7dd3fc", "rgba(56,189,248,.72)"]
  };

  function clearCinema(){
    if(_cinemaTimer){ clearTimeout(_cinemaTimer); _cinemaTimer = null; }
    document.body.querySelectorAll(".ek2-fx-layer").forEach(el => el.remove());
  }

  function cinema(opts){
    const o = opts || {};
    clearCinema();
    const esc = global.CHIF?.utils?.esc || (v => String(v == null ? "" : v).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\x22":"&quot;"}[c])));
    const pal = CINEMA_PALS[o.tone] || CINEMA_PALS.fire;
    const layer = document.createElement("div");
    layer.className = "ek2-fx-layer";
    layer.innerHTML =
      '<div class="ek2-fx-ring" style="--fx-bd:' + pal[2] + '"></div>'
      + '<div class="ek2-fx-badge" style="--fx-c1:' + pal[0] + ';--fx-c2:' + pal[1] + ';--fx-bd:' + pal[2] + ';--fx-glow:' + pal[3] + '">'
        + '<div class="ek2-fx-ico">' + (o.ico || "✨") + '</div>'
        + '<div class="ek2-fx-title">' + esc(o.title || "") + '</div>'
        + (o.sub ? '<div class="ek2-fx-sub">' + esc(o.sub) + '</div>' : '')
      + '</div>';
    document.body.appendChild(layer);
    _cinemaTimer = setTimeout(() => {
      layer.remove();
      _cinemaTimer = null;
    }, Math.max(500, o.ms || 1400));
  }

  function burst(opts){
    const o = opts || {};
    const reduced = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduced) return;
    const cx = typeof o.x === "number" ? o.x : (global.innerWidth || 390) * 0.5;
    const cy = typeof o.y === "number" ? o.y : (global.innerHeight || 700) * 0.42;
    const count = Math.min(36, Math.max(6, o.count || 18));
    const colors = o.colors || ["#fde047", "#38bdf8", "#fb7185", "#4ade80", "#c084fc", "#f97316"];
    const emojis = Array.isArray(o.emojis) && o.emojis.length ? o.emojis : null;

    const wrap = document.createElement("div");
    wrap.className = "chif-fx-burst";
    wrap.style.left = cx + "px";
    wrap.style.top = cy + "px";
    for(let i = 0; i < count; i++){
      const p = document.createElement("span");
      const ang = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
      const dist = 55 + Math.random() * 115;
      p.className = emojis ? "chif-fx-p emoji" : "chif-fx-p";
      p.style.setProperty("--bx", Math.round(Math.cos(ang) * dist) + "px");
      p.style.setProperty("--by", Math.round(Math.sin(ang) * dist - 20) + "px");
      p.style.setProperty("--br", Math.round((Math.random() - 0.5) * 420) + "deg");
      if(emojis){
        p.textContent = emojis[i % emojis.length];
      } else {
        p.style.background = colors[i % colors.length];
      }
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 820);
  }

  const fxApi = {
    loop,
    stopLoop,
    hasLoop,
    stopGameLoops,
    stopAllLoops,
    toast,
    cinema,
    clearCinema,
    burst,
    stats(){
      return {
        masterRafRunning: Boolean(_rafId),
        paused: _paused,
        activeLoops: Array.from(_loops.keys()),
        frameCount: _frameCount,
        cinemaActive: Boolean(_cinemaTimer)
      };
    }
  };

  if(global.CHIF){
    global.CHIF.fx = fxApi;
  } else {
    global.CHIF = { fx: fxApi };
  }
})(typeof window !== "undefined" ? window : globalThis);
