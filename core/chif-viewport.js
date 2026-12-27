/* ============================================================================
   CHIFCHAF Base OS — Unified Viewport, TV, Zoom Lock & PC Swipe (Phase 6 · v243)
   Merges all 4 fullscreen/TV/orientation layers + iOS pinch-zoom lockout +
   universal desktop mouse drag-to-scroll & wheel horizontal scrolling.
   Exposes:
     - CHIF.viewport.applyFs(active, orient)
     - CHIF.viewport.enterNativeFs(orient) / exitNativeFs() / lockOrient(orient)
     - CHIF.viewport.applyGameMode(active, isTv, orient, fsActive)
     - CHIF.viewport.applyTvParty(isTv, isCtrl) / clearTvParty()
     - CHIF.viewport.applyTvCtrlOrient(isCtrlNow, orient, fsActive)
     - CHIF.viewport.applyEk2(inGame, isTvNow, isCtrlNow, orient, fsActive) / clearEk2()
     - CHIF.viewport.clearAll()
     - CHIF.viewport.registerTouchLockPredicate(fn)
     - CHIF.viewport.stats()
   ============================================================================ */
(function(global){
  "use strict";

  const BODY_CLEAR_CLASSES = [
    "app-fs", "app-fs-land", "app-fs-port",
    "gm-on", "gm-land", "gm-port",
    "tv-screen-on", "tv-ctrl-on", "tv-ctrl-land", "tvp-ctrl-on",
    "uno-wide", "ek2-on", "ek2-land", "ek2-wide",
    "hc-fs-studio", "hc-wide", "cb-grid-wide",
    "cas-studio-on", "pk-studio-on", "pk-in-battle", "pk-pocket-on", "pk-battle-dark",
    "ctr-live", "mn-live", "f7-live"
  ];
  const HTML_CLEAR_CLASSES = [
    "app-fs", "gm-on-html", "tv-ctrl-land-html", "ek2-land-html",
    "ctr-live-html", "mn-live-html"
  ];

  const _touchPredicates = [];
  let _installed = false;
  let _dragStats = { railsDragged: 0, wheelScrolled: 0 };

  // ==========================================================================
  // PHASE 15: BROWSER-ONLY SHORT-LANDSCAPE AUTO-FIT (Safari / Chrome Mobile Tab)
  // Strictly locked OFF for installed Home Screen PWAs (display-mode: standalone /
  // fullscreen / minimal-ui or navigator.standalone === true).
  // Preserves gm-land / app-fs-land 2-column horizontal layouts (CSS already gates
  // all rotate(90deg) transforms inside @media(orientation:portrait)).
  // ==========================================================================
  let _shortLandTipShown = false;
  try { _shortLandTipShown = sessionStorage.getItem("chif_short_land_tip_v1") === "1"; } catch(_){}

  function isStandalonePwa(){
    try {
      if(global.navigator && global.navigator.standalone === true) return true;
      if(global.matchMedia && (
        global.matchMedia("(display-mode: standalone)").matches ||
        global.matchMedia("(display-mode: fullscreen)").matches ||
        global.matchMedia("(display-mode: minimal-ui)").matches
      )) return true;
    } catch(_){}
    return false;
  }

  function syncViewportMetrics(){
    const w = global.innerWidth || 0;
    const h = global.innerHeight || 0;
    const vwPx = (global.visualViewport && global.visualViewport.width) ? global.visualViewport.width : w;
    const vhPx = (global.visualViewport && global.visualViewport.height) ? global.visualViewport.height : h;
    const isStandalone = isStandalonePwa();
    const isTouch = Boolean(("ontouchstart" in global) || (navigator.maxTouchPoints > 0));
    // Strictly browser-tab mobile landscape with compressed height (<= 430px)
    const isBrowserShortLand = Boolean(!isStandalone && isTouch && vwPx > vhPx && vhPx > 0 && vhPx <= 430);

    if(document.documentElement){
      document.documentElement.style.setProperty("--chif-vh", Math.round(vhPx) + "px");
      document.documentElement.style.setProperty("--chif-vw", Math.round(vwPx) + "px");
      document.documentElement.classList.toggle("chif-short-land-html", isBrowserShortLand);
    }
    const b = document.body;
    if(!b) return;
    b.classList.toggle("chif-short-land", isBrowserShortLand);

    if(isBrowserShortLand && !_shortLandTipShown && global.CHIF?.fx?.toast && (b.classList.contains("gm-on") || b.classList.contains("app-fs"))){
      _shortLandTipShown = true;
      try { sessionStorage.setItem("chif_short_land_tip_v1", "1"); } catch(_){}
      global.CHIF.fx.toast("Tip: Tap aA / ≡ → Hide Toolbar (or Add to Home Screen) for full view", 2800);
    }
  }

  let _vpSyncTimer = 0;
  function scheduleViewportMetrics(){
    if(_vpSyncTimer) return;
    _vpSyncTimer = global.setTimeout(() => {
      _vpSyncTimer = 0;
      syncViewportMetrics();
    }, 50);
  }


  function emitViewportChange(patch){
    try {
      if(patch && global.CHIF?.state?.set) global.CHIF.state.set(patch);
      global.CHIF?.events?.emit?.("viewport:change", {
        ...(patch || {}),
        w: global.innerWidth || 0,
        h: global.innerHeight || 0
      });
    } catch(_){}
  }

  function lockOrient(orient){
    const o = orient === "landscape" ? "landscape" : "portrait";
    try {
      if(screen.orientation && screen.orientation.lock){
        screen.orientation.lock(o).catch(() => {});
      }
    } catch(_){}
  }

  function unlockOrient(){
    try {
      if(screen.orientation && screen.orientation.unlock){
        screen.orientation.unlock();
      }
    } catch(_){}
  }

  function enterNativeFs(orient){
    const o = orient === "landscape" ? "landscape" : "portrait";
    try {
      if(!document.fullscreenElement && document.documentElement.requestFullscreen){
        document.documentElement.requestFullscreen().then(() => lockOrient(o)).catch(() => {});
      } else {
        lockOrient(o);
      }
    } catch(_){}
  }

  function exitNativeFs(){
    try {
      if(document.fullscreenElement && document.exitFullscreen){
        document.exitFullscreen().catch(() => {});
      }
    } catch(_){}
    unlockOrient();
  }

  function applyFs(active, orient){
    const on = Boolean(active);
    const o = orient === "landscape" ? "landscape" : "portrait";
    document.documentElement.classList.toggle("app-fs", on);
    document.body.classList.toggle("app-fs", on);
    document.body.classList.toggle("app-fs-land", on && o === "landscape");
    document.body.classList.toggle("app-fs-port", on && o === "portrait");
    if(!on || o !== "landscape") document.body.classList.remove("hc-fs-studio");
    emitViewportChange({ orient: o });
    syncViewportMetrics();
  }

  function applyGameMode(active, isTv, orient, fsActive){
    const on = Boolean(active);
    const o = orient === "portrait" ? "portrait" : "landscape";
    const wantLand = Boolean(on && !isTv && o === "landscape" && !fsActive);
    const wantPort = Boolean(on && !isTv && o === "portrait" && !fsActive);
    document.documentElement.classList.toggle("gm-on-html", on);
    document.body.classList.toggle("gm-on", on);
    document.body.classList.toggle("gm-land", wantLand);
    document.body.classList.toggle("gm-port", wantPort);
    emitViewportChange({ isTv: Boolean(isTv), orient: o });
    syncViewportMetrics();
  }

  function applyTvParty(isTv, isCtrl){
    const tv = Boolean(isTv);
    const ctrl = Boolean(isCtrl && !tv);
    document.body.classList.toggle("tv-screen-on", tv);
    document.body.classList.toggle("tvp-ctrl-on", ctrl);
    if(tv || ctrl){
      document.body.classList.remove("tv-ctrl-on", "tv-ctrl-land");
      document.documentElement.classList.remove("tv-ctrl-land-html");
    }
    emitViewportChange({ isTv: tv, isCtrl: ctrl });
  }

  function clearTvParty(){
    applyGameMode(false, false, "landscape", false);
    document.body.classList.remove("tv-screen-on", "tv-ctrl-on", "tv-ctrl-land", "tvp-ctrl-on");
    document.documentElement.classList.remove("tv-ctrl-land-html");
    emitViewportChange({ isTv: false, isCtrl: false });
  }

  function applyTvCtrlOrient(isCtrlNow, orient, fsActive){
    const o = orient === "portrait" ? "portrait" : "landscape";
    const land = Boolean(isCtrlNow && o === "landscape" && !fsActive);
    document.documentElement.classList.toggle("tv-ctrl-land-html", land);
    document.body.classList.toggle("tv-ctrl-land", land);
    emitViewportChange({ isCtrl: Boolean(isCtrlNow), orient: o });
  }

  function applyEk2(inGame, isTvNow, isCtrlNow, orient, fsActive){
    const o = orient === "portrait" ? "portrait" : "landscape";
    const wantLand = Boolean(inGame && !isTvNow && !isCtrlNow && !fsActive && o === "landscape" && global.innerWidth < 900);
    document.documentElement.classList.toggle("ek2-land-html", wantLand);
    document.body.classList.toggle("ek2-land", wantLand);
    document.body.classList.toggle("ek2-wide", Boolean(inGame && !isTvNow && !isCtrlNow));
    emitViewportChange({ isTv: Boolean(isTvNow), isCtrl: Boolean(isCtrlNow), orient: o });
  }

  function clearEk2(){
    document.body.classList.remove("uno-wide", "tv-screen-on", "tv-ctrl-on", "tv-ctrl-land", "ek2-land", "ek2-wide");
    document.documentElement.classList.remove("tv-ctrl-land-html", "ek2-land-html");
  }

  function clearAll(){
    try {
      document.body.classList.remove(...BODY_CLEAR_CLASSES);
      document.documentElement.classList.remove(...HTML_CLEAR_CLASSES);
    } catch(_){}
    exitNativeFs();
    emitViewportChange({ isTv: false, isCtrl: false });
  }

  function isTouchLockActive(){
    const b = document.body;
    if(b && (b.classList.contains("gm-on") || b.classList.contains("app-fs") || b.classList.contains("tv-ctrl-on") || b.classList.contains("tvp-ctrl-on") || b.classList.contains("ctr-live") || b.classList.contains("mn-live"))){
      return true;
    }
    for(let i = 0; i < _touchPredicates.length; i++){
      try { if(_touchPredicates[i]()) return true; } catch(_){}
    }
    return false;
  }

  function registerTouchLockPredicate(fn){
    if(typeof fn === "function") _touchPredicates.push(fn);
  }

  // ==========================================================================
  // UNIVERSAL PC MOUSE SWIPE ENGINE (Left-Click Drag-to-Scroll + Wheel-to-X)
  // Makes every horizontal rail, Admin tab bar, filter strip & card fan
  // smoothly swipeable on desktop PCs without breaking buttons or native drags!
  // ==========================================================================
  const DRAG_SKIP_SEL = "input,textarea,select,option,[contenteditable],[data-pk-swipe-card],[data-pk-slice-zone],[data-pk-car-ring],[data-no-mouse-drag],#nv-car-viewport,canvas";

  function findHorizScroller(startEl){
    let el = (startEl && startEl.nodeType === 1) ? startEl : (startEl && startEl.parentElement ? startEl.parentElement : null);
    while(el && el !== document.body && el !== document.documentElement){
      if(el.scrollWidth > el.clientWidth + 4){
        const st = global.getComputedStyle(el);
        const ox = st.overflowX;
        if(ox === "auto" || ox === "scroll" || ox === "overlay"){
          return el;
        }
      }
      el = el.parentElement;
    }
    return null;
  }

  function installDesktopSwipe(){
    let drag = null;
    let suppressClickUntil = 0;

    // 1. Suppress accidental clicks right after completing a mouse drag-scroll
    document.addEventListener("click", e => {
      if(Date.now() < suppressClickUntil){
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);

    // 2. Prevent native browser ghost-image / link drag inside horizontal rails & TCG cards
    document.addEventListener("dragstart", e => {
      const t = e.target;
      if(!t || t.nodeType !== 1) return;
      if(t.closest("[data-pk-swipe-card],[data-pk-slice-zone],[data-pk-car-ring],#nv-car-viewport,.nv-rail,.nv-chips,.nv-qstrip,.adm-tabs,.adm-nv-subtabs,.adm-sec-tabs")){
        e.preventDefault();
        return;
      }
      if(drag || findHorizScroller(t)){
        e.preventDefault();
      }
    }, true);

    // 3. Left-click drag-to-scroll on any horizontally scrollable strip
    document.addEventListener("mousedown", e => {
      if(e.button !== 0) return; // Left-click ONLY!
      const t = e.target;
      if(!t || t.nodeType !== 1) return;
      if(t.closest(DRAG_SKIP_SEL)) return;
      const scroller = findHorizScroller(t);
      if(!scroller) return;
      drag = {
        el: scroller,
        startX: e.clientX,
        startY: e.clientY,
        startScroll: scroller.scrollLeft,
        lastX: e.clientX,
        lastT: performance.now(),
        vx: 0,
        moved: false,
        axis: ""
      };
    }, true);

    document.addEventListener("mousemove", e => {
      if(!drag) return;
      if((e.buttons & 1) === 0){
        // Mouse button released outside window
        finishDrag();
        return;
      }
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      if(!drag.axis){
        if(Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        // Lock horizontal if horizontal movement dominates (or container has no vertical scroll)
        const canScrollY = drag.el.scrollHeight > drag.el.clientHeight + 8;
        if(Math.abs(dx) >= Math.abs(dy) * 0.85 || !canScrollY){
          drag.axis = "x";
        } else {
          drag = null;
          return;
        }
      }
      if(drag.axis !== "x") return;
      if(!drag.moved){
        drag.moved = true;
        drag.el.classList.add("chif-dragging-x");
        document.body.classList.add("chif-dragging-x-body");
        _dragStats.railsDragged++;
      }
      e.preventDefault();
      const now = performance.now();
      const dt = Math.max(8, now - drag.lastT);
      drag.vx = (drag.lastX - e.clientX) / dt; // px/ms in scroll direction
      drag.lastX = e.clientX;
      drag.lastT = now;
      drag.el.scrollLeft = drag.startScroll - dx;
    }, { passive: false });

    function finishDrag(){
      if(!drag) return;
      const d = drag;
      drag = null;
      if(d.moved){
        d.el.classList.remove("chif-dragging-x");
        document.body.classList.remove("chif-dragging-x-body");
        suppressClickUntil = Date.now() + 180;
        // Subtle momentum coast on release
        let vel = Math.max(-2.2, Math.min(2.2, d.vx));
        if(Math.abs(vel) > 0.14){
          let last = performance.now();
          const step = ts => {
            const dt = Math.min(32, ts - last);
            last = ts;
            d.el.scrollLeft += vel * dt;
            vel *= Math.pow(0.92, dt / 16);
            if(Math.abs(vel) > 0.04) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      }
    }

    document.addEventListener("mouseup", finishDrag, true);
    global.addEventListener("blur", finishDrag);

    // 4. Mouse-wheel vertical -> horizontal scroll on horizontal-only strips (e.g. Admin tabs, Nova rails, Chips)
    document.addEventListener("wheel", e => {
      if(e.ctrlKey) return; // Never break browser pinch/zoom ctrl+wheel
      if(Math.abs(e.deltaY) < 1 && Math.abs(e.deltaX) < 1) return;
      const t = e.target;
      if(!t || t.nodeType !== 1) return;
      const scroller = findHorizScroller(t);
      if(!scroller) return;
      // Only hijack vertical wheel if user holds Shift OR the strip is purely horizontal (not vertically scrollable)
      const isPureHoriz = scroller.scrollHeight <= scroller.clientHeight + 6;
      if(!e.shiftKey && !isPureHoriz) return;
      if(Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const maxLeft = scroller.scrollWidth - scroller.clientWidth;
      if(maxLeft <= 2) return;
      const atStart = scroller.scrollLeft <= 0 && e.deltaY < 0;
      const atEnd = scroller.scrollLeft >= maxLeft - 1 && e.deltaY > 0;
      if(atStart || atEnd) return; // Let page scroll naturally once rail reaches edge!
      e.preventDefault();
      scroller.scrollLeft += e.deltaY;
      _dragStats.wheelScrolled++;
    }, { passive: false });
  }

  // ==========================================================================
  // UNIFIED iOS SAFARI PINCH-ZOOM & DOUBLE-TAP ZOOM GUARD
  // ==========================================================================
  function installIosZoomGuard(){
    ["gesturestart", "gesturechange", "gestureend"].forEach(ev => {
      document.addEventListener(ev, e => {
        if(isTouchLockActive()) e.preventDefault();
      }, { passive: false });
    });

    document.addEventListener("touchstart", e => {
      if(!isTouchLockActive()) return;
      if(e.touches && e.touches.length >= 2){
        e.preventDefault();
      }
    }, { passive: false, capture: true });

    let lastTouchEnd = 0;
    document.addEventListener("touchend", e => {
      if(!isTouchLockActive()) return;
      const t = e.target;
      if(t && t.closest && t.closest("input,textarea,select,a")) return;
      const now = Date.now();
      if(now - lastTouchEnd < 320){
        e.preventDefault();
      }
      lastTouchEnd = now;
    }, { passive: false });

    if(global.visualViewport){
      global.visualViewport.addEventListener("resize", () => {
        if(isTouchLockActive() && global.visualViewport.scale > 1.02){
          const vp = document.querySelector('meta[name="viewport"]');
          if(vp) vp.setAttribute("content", "width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover");
          global.scrollTo(0, 0);
        }
      });
    }
  }

  function install(){
    if(_installed) return;
    _installed = true;
    installDesktopSwipe();
    installIosZoomGuard();
    if(document.body){
      syncViewportMetrics();
    } else {
      document.addEventListener("DOMContentLoaded", syncViewportMetrics, { once: true });
    }
    global.addEventListener("resize", scheduleViewportMetrics, { passive: true });
    global.addEventListener("orientationchange", () => {
      syncViewportMetrics();
      global.setTimeout(syncViewportMetrics, 180);
    }, { passive: true });
    if(global.visualViewport){
      global.visualViewport.addEventListener("resize", scheduleViewportMetrics, { passive: true });
    }
    global.CHIF_CLEAR_FULLSCREEN = clearAll;
  }

  const viewportApi = {
    applyFs,
    enterNativeFs,
    exitNativeFs,
    lockOrient,
    unlockOrient,
    applyGameMode,
    applyTvParty,
    clearTvParty,
    applyTvCtrlOrient,
    applyEk2,
    clearEk2,
    clearAll,
    isTouchLockActive,
    isStandalonePwa,
    registerTouchLockPredicate,
    stats(){
      return {
        standalonePwa: isStandalonePwa(),
        touchLockActive: isTouchLockActive(),
        desktopDragCount: _dragStats.railsDragged,
        desktopWheelCount: _dragStats.wheelScrolled,
        orient: global.CHIF?.state?.get?.("orient") || "portrait",
        shortLandscape: Boolean(document.body && document.body.classList.contains("chif-short-land"))
      };
    }
  };

  if(global.CHIF){
    global.CHIF.viewport = viewportApi;
  } else {
    global.CHIF = { viewport: viewportApi };
  }
  try { install(); } catch(err){ console.error("[CHIF.viewport] install error:", err); }
})(typeof window !== "undefined" ? window : globalThis);
