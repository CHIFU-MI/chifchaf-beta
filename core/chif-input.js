/* ============================================================================
   CHIFCHAF Base OS — Central Delegated Event Dispatcher (Phase 5 · v233a)
   Replaces 148 scattered document click/input/change listeners with 6 fast
   delegated listeners using O(1) attribute/ID lookup & single-pass ancestor walk.
   Exposes:
     - CHIF.input.onClick(keys, fn, opts?)   // keys: "*" | string | string[]
     - CHIF.input.onInput(keys, fn, opts?)   // keys: "*" | "#id" | "data-*" | string[]
     - CHIF.input.onChange(keys, fn, opts?)  // keys: "*" | "#id" | "data-*" | string[]
     - CHIF.input.stats()
   ============================================================================ */
(function(global){
  "use strict";

  let _seq = 0;

  function makeBucket(){
    return {
      globals: [],        // [{ fn, seq }]
      byAttr: new Map(),  // attrName (e.g. "data-f7") -> [{ fn, seq }]
      byId: new Map(),    // id (e.g. "nv-search-inp") -> [{ fn, seq }]
      count: 0
    };
  }

  const _buckets = {
    click:  { cap: makeBucket(), bub: makeBucket() },
    input:  { cap: makeBucket(), bub: makeBucket() },
    change: { cap: makeBucket(), bub: makeBucket() }
  };

  function register(evType, keys, fn, opts){
    if(typeof fn !== "function") return () => {};
    const o = (typeof opts === "boolean") ? { capture: opts } : (opts || {});
    const phase = o.capture ? "cap" : "bub";
    const bucket = _buckets[evType][phase];
    const seq = o.priority ? (-100000 + (++_seq)) : (++_seq);
    const entry = { fn, seq };
    bucket.count++;

    const list = (keys === "*" || !keys) ? ["*"] : (Array.isArray(keys) ? keys : [keys]);
    const clean = [];
    for(let i = 0; i < list.length; i++){
      const raw = String(list[i] || "").trim();
      if(!raw) continue;
      if(raw === "*"){
        bucket.globals.push(entry);
        bucket.globals.sort((a, b) => a.seq - b.seq);
        clean.push({ type: "global" });
      } else if(raw.charCodeAt(0) === 35){ // '#'
        const id = raw.slice(1);
        let arr = bucket.byId.get(id);
        if(!arr){ arr = []; bucket.byId.set(id, arr); }
        arr.push(entry);
        clean.push({ type: "id", key: id });
      } else {
        const attr = raw.toLowerCase();
        let arr = bucket.byAttr.get(attr);
        if(!arr){ arr = []; bucket.byAttr.set(attr, arr); }
        arr.push(entry);
        clean.push({ type: "attr", key: attr });
      }
    }

    return function unregister(){
      for(let i = 0; i < clean.length; i++){
        const c = clean[i];
        if(c.type === "global"){
          const idx = bucket.globals.indexOf(entry);
          if(idx >= 0) bucket.globals.splice(idx, 1);
        } else if(c.type === "id"){
          const arr = bucket.byId.get(c.key);
          if(arr){
            const idx = arr.indexOf(entry);
            if(idx >= 0) arr.splice(idx, 1);
            if(!arr.length) bucket.byId.delete(c.key);
          }
        } else {
          const arr = bucket.byAttr.get(c.key);
          if(arr){
            const idx = arr.indexOf(entry);
            if(idx >= 0) arr.splice(idx, 1);
            if(!arr.length) bucket.byAttr.delete(c.key);
          }
        }
      }
    };
  }

  function collectMatched(bucket, target){
    const matched = [];
    const seen = new Set();

    // 1. Add true global guards (typically 0-5 tiny functions)
    for(let i = 0; i < bucket.globals.length; i++){
      const entry = bucket.globals[i];
      if(!seen.has(entry)){ seen.add(entry); matched.push(entry); }
    }

    // 2. Single upward DOM ancestor walk with O(1) Map lookup by #id and attribute name
    const hasIds = bucket.byId.size > 0;
    const hasAttrs = bucket.byAttr.size > 0;
    if(hasIds || hasAttrs){
      let el = (target && target.nodeType === 1) ? target : (target && target.parentElement ? target.parentElement : null);
      while(el && el.nodeType === 1){
        if(hasIds && el.id){
          const arr = bucket.byId.get(el.id);
          if(arr){
            for(let i = 0; i < arr.length; i++){
              if(!seen.has(arr[i])){ seen.add(arr[i]); matched.push(arr[i]); }
            }
          }
        }
        if(hasAttrs && el.attributes){
          const attrs = el.attributes;
          for(let a = 0; a < attrs.length; a++){
            const arr = bucket.byAttr.get(attrs[a].name);
            if(arr){
              for(let i = 0; i < arr.length; i++){
                if(!seen.has(arr[i])){ seen.add(arr[i]); matched.push(arr[i]); }
              }
            }
          }
        }
        el = el.parentElement;
      }
    }

    if(matched.length > 1){
      matched.sort((a, b) => a.seq - b.seq);
    }
    return matched;
  }

  let _postInteractionQueued = false;
  function schedulePostInteraction(){
    if(_postInteractionQueued) return;
    _postInteractionQueued = true;
    queueMicrotask(() => {
      _postInteractionQueued = false;
      try { global.CHIF?.events?.emit?.("ui:interaction"); } catch(_){}
    });
  }

  function runDispatch(evType, phase, e){
    const bucket = _buckets[evType][phase];
    if(!bucket.count) return;
    if(e.__chifStopped) return;

    const matched = collectMatched(bucket, e.target);
    if(!matched.length) return;

    // Wrap stopImmediatePropagation once per event so JS dispatch honors it identically to native DOM
    if(!e.__chifStopWrapped){
      e.__chifStopWrapped = true;
      const origStop = typeof e.stopImmediatePropagation === "function" ? e.stopImmediatePropagation.bind(e) : null;
      e.stopImmediatePropagation = function(){
        e.__chifStopped = true;
        if(origStop) origStop();
      };
    }

    for(let i = 0; i < matched.length; i++){
      if(e.__chifStopped) break;
      try {
        const res = matched[i].fn(e);
        if(res && typeof res.catch === "function"){
          res.catch(err => console.error("[CHIF.input async " + evType + "]", err));
        }
      } catch(err){
        console.error("[CHIF.input " + evType + "]", err);
      }
    }

    if(evType === "click" && phase === "bub"){
      schedulePostInteraction();
    }
  }

  // Install exactly 6 master listeners on document (replacing 148 individual listeners!)
  document.addEventListener("click",  e => runDispatch("click",  "cap", e), true);
  document.addEventListener("click",  e => runDispatch("click",  "bub", e), false);
  document.addEventListener("input",  e => runDispatch("input",  "cap", e), true);
  document.addEventListener("input",  e => runDispatch("input",  "bub", e), false);
  document.addEventListener("change", e => runDispatch("change", "cap", e), true);
  document.addEventListener("change", e => runDispatch("change", "bub", e), false);

  const inputApi = {
    onClick(keys, fn, opts){ return register("click", keys, fn, opts); },
    onInput(keys, fn, opts){ return register("input", keys, fn, opts); },
    onChange(keys, fn, opts){ return register("change", keys, fn, opts); },
    stats(){
      return {
        nativeListeners: 6,
        click:  { capture: _buckets.click.cap.count,  bubble: _buckets.click.bub.count,  globals: _buckets.click.cap.globals.length + _buckets.click.bub.globals.length,  indexedAttrs: _buckets.click.cap.byAttr.size + _buckets.click.bub.byAttr.size },
        input:  { capture: _buckets.input.cap.count,  bubble: _buckets.input.bub.count,  indexedIds: _buckets.input.cap.byId.size + _buckets.input.bub.byId.size,   indexedAttrs: _buckets.input.cap.byAttr.size + _buckets.input.bub.byAttr.size },
        change: { capture: _buckets.change.cap.count, bubble: _buckets.change.bub.count, indexedIds: _buckets.change.cap.byId.size + _buckets.change.bub.byId.size, indexedAttrs: _buckets.change.cap.byAttr.size + _buckets.change.bub.byAttr.size }
      };
    }
  };

  if(global.CHIF){
    global.CHIF.input = inputApi;
  } else {
    global.CHIF = { input: inputApi };
  }
})(typeof window !== "undefined" ? window : globalThis);
