/* ============================================================================
   CHIFCHAF Base OS — Lazy Game Module Loader (Phase 10 · v242)
   Dynamically imports /games/<id>.js on first launch, Quick Join, or Session
   Restore so heavy flagship engines cost zero parse/memory overhead at boot.
   Head-safe (never touches document.body on load).
   Exposes:
     - CHIF.loader.register(id, { path, kind, title })
     - CHIF.loader.has(idOrKind) / get(idOrKind)
     - CHIF.loader.load(idOrKind) -> Promise<gameApi>
     - CHIF.loader.open(idOrKind) -> Promise<void>
     - CHIF.loader.joinOnline(idOrKind, code, isHost) -> Promise<void>
     - CHIF.loader.stop(idOrKind) / stopAllLoaded()
     - CHIF.loader.renderActive() / refreshHubs()
     - CHIF.loader.detectActivity(rCode)
     - CHIF.loader.gmExtraButtons(ctx) / gmAction(kind, action) / onOrientChange(kind, orient)
     - CHIF.loader.stats()
   ============================================================================ */
(function(global){
  "use strict";

  const _specs = new Map();
  const _byKind = new Map();
  const _loaded = new Map();
  const _pending = new Map();
  let _pillTimer = 0;

  function resolveId(raw){
    const k = String(raw || "").trim();
    if(!k) return "";
    if(_specs.has(k)) return k;
    if(_byKind.has(k)) return _byKind.get(k);
    const low = k.toLowerCase();
    if(_specs.has(low)) return low;
    if(_byKind.has(low)) return _byKind.get(low);
    return "";
  }

  function showLoadingPill(title){
    if(!document.body) return;
    let el = document.getElementById("chif-loader-pill");
    if(!el){
      el = document.createElement("div");
      el.id = "chif-loader-pill";
      el.className = "chif-loader-pill";
      document.body.appendChild(el);
    }
    el.textContent = "⚡ Loading " + (title || "game") + "…";
    el.classList.add("show");
  }

  function hideLoadingPill(){
    if(_pillTimer){ clearTimeout(_pillTimer); _pillTimer = 0; }
    const el = document.getElementById("chif-loader-pill");
    if(el) el.remove();
  }

  function register(id, spec){
    const key = String(id || "").trim();
    if(!key || !spec || !spec.path) return false;
    const entry = {
      id: key,
      path: String(spec.path),
      kind: String(spec.kind || key),
      title: String(spec.title || key)
    };
    _specs.set(key, entry);
    _specs.set(key.toLowerCase(), entry);
    if(entry.kind) _byKind.set(entry.kind, key);
    if(Array.isArray(spec.aliases)){
      spec.aliases.forEach(al => {
        const a = String(al || "").trim();
        if(a){ _byKind.set(a, key); _byKind.set(a.toLowerCase(), key); }
      });
    }
    return true;
  }

  function has(idOrKind){
    return Boolean(resolveId(idOrKind));
  }

  function get(idOrKind){
    const id = resolveId(idOrKind);
    return id ? (_loaded.get(id) || null) : null;
  }

  async function load(idOrKind){
    const id = resolveId(idOrKind);
    if(!id) throw new Error("Unknown lazy game module: " + idOrKind);
    if(_loaded.has(id)) return _loaded.get(id);
    if(_pending.has(id)) return _pending.get(id);

    const spec = _specs.get(id);
    const host = global.CHIF_HOST;
    if(!host) throw new Error("CHIF_HOST bridge is not ready yet.");

    if(_pillTimer) clearTimeout(_pillTimer);
    _pillTimer = setTimeout(() => showLoadingPill(spec.title), 140);

    const url = new URL(spec.path, global.location.href).href;
    const p = import(url).then(mod => {
      if(!mod || typeof mod.initGame !== "function"){
        throw new Error("Game module " + id + " is missing initGame()");
      }
      const api = mod.initGame(host);
      _loaded.set(id, api);
      _pending.delete(id);
      hideLoadingPill();
      try { global.CHIF?.events?.emit?.("game:module-loaded", { id, kind: spec.kind, title: spec.title }); } catch(_){}
      return api;
    }).catch(err => {
      _pending.delete(id);
      hideLoadingPill();
      console.error("[CHIF.loader] Failed loading " + id + ":", err);
      if(global.CHIF?.fx?.toast){
        global.CHIF.fx.toast("Could not load " + spec.title + " — check connection & retry.", 2400);
      }
      throw err;
    });

    _pending.set(id, p);
    return p;
  }

  async function open(idOrKind, arg){
    const api = await load(idOrKind);
    if(api && typeof api.open === "function") api.open(arg);
    return api;
  }

  function hasActiveScreen(){
    let active = false;
    _loaded.forEach(api => {
      if(active || !api) return;
      try { if(typeof api.getScreen === "function" && api.getScreen()) active = true; } catch(_){}
    });
    return active;
  }

  function setActiveError(msg){
    let did = false;
    _loaded.forEach(api => {
      if(did || !api) return;
      try {
        if(typeof api.getScreen === "function" && api.getScreen() && typeof api.setError === "function"){
          api.setError(msg);
          did = true;
        }
      } catch(_){}
    });
    return did;
  }

  function retrySyncErrors(){
    let did = false;
    _loaded.forEach(api => {
      if(did || !api) return;
      try { if(typeof api.retrySync === "function" && api.retrySync()) did = true; } catch(_){}
    });
    return did;
  }

  function extractTournamentResult(ctx, helpers){
    let res = null;
    _loaded.forEach(api => {
      if(res || !api) return;
      try {
        if(typeof api.extractTournamentResult === "function"){
          const r = api.extractTournamentResult(ctx, helpers);
          if(r) res = r;
        }
      } catch(_){}
    });
    return res;
  }

  async function joinOnline(idOrKind, code, isHost, extra){
    const api = await load(idOrKind);
    if(api && typeof api.onSync === "function"){
      await api.onSync(code, isHost, extra);
    }
    return api;
  }

  function stop(idOrKind){
    const api = get(idOrKind);
    if(api && typeof api.stopAll === "function"){
      try { api.stopAll(); } catch(e){ console.warn("[CHIF.loader] stop error:", e); }
    }
  }

  function stopAllLoaded(){
    _loaded.forEach(api => {
      if(api && typeof api.stopAll === "function"){
        try { api.stopAll(); } catch(_){}
      }
    });
  }

  function renderActive(){
    let did = false;
    _loaded.forEach(api => {
      if(did || !api) return;
      try {
        if(typeof api.getScreen === "function" && api.getScreen()){
          if(typeof api.render === "function") api.render();
          did = true;
        }
      } catch(_){}
    });
    return did;
  }

  function refreshHubs(){
    _loaded.forEach(api => {
      try {
        if(api && typeof api.getScreen === "function" && api.getScreen() === "hub" && typeof api.render === "function"){
          api.render();
        }
      } catch(_){}
    });
  }

  function detectActivity(rCode){
    let found = null;
    if(rCode){
      _loaded.forEach(api => {
        if(found || !api) return;
        try {
          if(typeof api.detectOnlineActivity === "function"){
            const custom = api.detectOnlineActivity(rCode);
            if(custom){ found = custom; return; }
          }
          if(typeof api.getRoom === "function" && api.getRoom() === rCode){
            const scr = typeof api.getScreen === "function" ? api.getScreen() : "";
            const gTitle = typeof api.getOnlineTitle === "function" ? api.getOnlineTitle() : (api.title || api.id);
            const inLob = typeof api.isLobbyScreen === "function" ? Boolean(api.isLobbyScreen(scr)) : (scr === "on-lobby");
            found = { gameName: gTitle, inLobby: inLob };
          }
        } catch(_){}
      });
      return found;
    }
    _loaded.forEach(api => {
      if(found || !api) return;
      try {
        if(typeof api.getOfflineActivity === "function"){
          const customAct = api.getOfflineActivity();
          if(customAct){ found = customAct; return; }
        }
        if(typeof api.getScreen === "function" && api.getScreen() === "off-play"){
          found = { status: "offline_game", gameName: api.title || api.id, room: "" };
        }
      } catch(_){}
    });
    return found;
  }

  function gmExtraButtons(c){
    if(!c || !c.kind) return "";
    const api = get(c.kind);
    if(api && typeof api.gmExtraButtons === "function"){
      try { return api.gmExtraButtons(c) || ""; } catch(_){ return ""; }
    }
    return "";
  }

  async function gmAction(kind, action){
    const api = get(kind);
    if(api && typeof api.gmAction === "function"){
      return Boolean(await api.gmAction(action));
    }
    return false;
  }

  function onOrientChange(kind, orient){
    const api = get(kind);
    if(api && typeof api.onOrientChange === "function"){
      try { api.onOrientChange(orient); return true; } catch(_){}
    }
    return false;
  }

  register("flip7",         { path: "./games/flip7.js?v=242",         kind: "f7",  title: "Flip 7" });
  register("bombbusters",   { path: "./games/bombbusters.js?v=242",   kind: "bb",  title: "Bomb Busters" });
  register("trapquest",     { path: "./games/trapquest.js?v=242",     kind: "trq", title: "Trap Quest" });
  register("chiftrapsruns", { path: "./games/chiftrapsruns.js?v=242", kind: "ctr", title: "Chif Traps Runs" });
  register("monopoly",      { path: "./games/monopoly.js?v=242",      kind: "mn",  title: "Chifopoly" });
  register("dixit",         { path: "./games/dixit.js?v=242",         kind: "dx",  title: "Dixit" });
  register("pokemontcg",    { path: "./games/pokemontcg.js?v=242",    kind: "pk",  title: "Pokémon TCG" });
  register("casino",        { path: "./games/casino.js?v=242",        kind: "cas", title: "Casino Royale" });
  register("spyfall",       { path: "./games/spyfall.js?v=242",       kind: "sf",  title: "Spyfall" });
  register("guesswho",      { path: "./games/guesswho.js?v=242",      kind: "gw",  title: "Guess Who?" });
  register("cah",           { path: "./games/cah.js?v=242",           kind: "cah", title: "Cards Against Humanity" });
  register("imnotdrunk",    { path: "./games/imnotdrunk.js?v=242",    kind: "ind", title: "I’m NOT Drunk" });
  register("mafia",         { path: "./games/mafia.js?v=242",         kind: "maf", title: "Mafia" });
  register("explodingkittens",{ path: "./games/explodingkittens.js?v=242", kind: "ek", title: "Exploding Kittens" });
  register("jokinghazard",  { path: "./games/jokinghazard.js?v=242",  kind: "jh",  title: "Joking Hazard" });
  register("hotseat",       { path: "./games/hotseat.js?v=242",       kind: "hs",  title: "Hot Seat" });
  register("detectiveclub", { path: "./games/detectiveclub.js?v=242", kind: "dc",  title: "Detective Club" });
  register("truthOrDare",   { path: "./games/truthordare.js?v=242",   kind: "tod", title: "Truth or Dare", aliases: ["truthordare", "todOnline"] });
  register("wouldYouRather",{ path: "./games/wouldyourather.js?v=242",kind: "wyr", title: "Would You Rather", aliases: ["wouldyourather", "wyrOnline"] });
  register("drunkopoly",    { path: "./games/drunkopoly.js?v=242",    kind: "do",  title: "Drunk-Opoly" });
  register("guessing",      { path: "./games/guessing.js?v=242",      kind: "gg",  title: "World Guessing" });
  register("whoami",        { path: "./games/whoami.js?v=242",        kind: "wai", title: "Who Am I?" });
  register("huescues",      { path: "./games/huescues.js?v=242",      kind: "hc",  title: "Hues & Cues" });
  register("liarsdice",     { path: "./games/liarsdice.js?v=242",     kind: "ld",  title: "Liar’s Dice" });
  register("taboo",         { path: "./games/taboo.js?v=242",         kind: "tb",  title: "Taboo" });
  register("codenames",     { path: "./games/codenames.js?v=242",     kind: "cn",  title: "Codenames" });
  register("ringoffire",    { path: "./games/ringoffire.js?v=242",    kind: "rof", title: "Ring of Fire", aliases: ["rof", "rofOnline", "rofOffline"] });
  register("boardgames",    { path: "./games/boardgames.js?v=242",    kind: "bg",  title: "Board Games", aliases: ["boardGames"] });
  register("blind20",       { path: "./games/blind20.js?v=242",       kind: "b20", title: "Blind 20" });
  register("spoon",         { path: "./games/spoon.js?v=242",         kind: "sr",  title: "Spoon Roulette" });
  register("penpaper",      { path: "./games/penpaper.js?v=242",      kind: "pp",  title: "Pen & Paper", aliases: ["penPaper"] });
  register("cardtable",     { path: "./games/cardtable.js?v=242",     kind: "cg",  title: "Card Table", aliases: ["cards", "uno", "unoflip", "gofish", "crazy8", "cheat"] });
  register("bingo",         { path: "./games/bingo.js?v=242",         kind: "bingo", title: "Bingo", aliases: ["classicBingo", "classic"] });
  register("nhie",          { path: "./games/nhie.js?v=242",          kind: "nhie", title: "Never Have I Ever" });
  register("impostor",      { path: "./games/impostor.js?v=242",      kind: "imp", title: "Impostor Online", aliases: ["impOnline"] });

  const loaderApi = {
    register,
    has,
    get,
    load,
    open,
    joinOnline,
    stop,
    stopAllLoaded,
    hasActiveScreen,
    setActiveError,
    retrySyncErrors,
    extractTournamentResult,
    renderActive,
    refreshHubs,
    detectActivity,
    gmExtraButtons,
    gmAction,
    onOrientChange,
    stats(){
      return {
        registered: Array.from(new Set(Array.from(_specs.values()).map(s => s.id))),
        loaded: Array.from(_loaded.keys()),
        pending: Array.from(_pending.keys())
      };
    }
  };

  if(global.CHIF){
    global.CHIF.loader = loaderApi;
  } else {
    global.CHIF = { loader: loaderApi };
  }
})(typeof window !== "undefined" ? window : globalThis);
