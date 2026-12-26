/* ============================================================================
   CHIFCHAF Base OS — Unified Platform Services Kernel (Phase 9 · v237)
   Rewires ChifChat, Tournaments (CHIF.match.finish), Ranks, Economy/Coins,
   Friends/Social Presence, and Admin Studio onto CHIF Core & CHIF.events.
   Exposes:
     - CHIF.match    (finish, emitTournamentResult, recent, hasCommitted, clearCommittedPrefix)
     - CHIF.chat     (attach, detach, open, close, send, refreshRoster, count, room)
     - CHIF.ranks    (recordWin, recordMatch, recordTournamentWin, rowsFor, allPlayers, refresh)
     - CHIF.economy  (getCoins, getFreePacks, getWins, getAccount, persist, addCoins, awardMatch)
     - CHIF.friends  (ids, onlineList, cache, isOnlineVisible, toggleOnlineStatus, pushPresence, syncSubs, openModal)
     - CHIF.admin    (isUnlocked, getConfig, save, refreshHubs, applyTheme, isFamilySafe, isFilterActive, open)
     - CHIF.services (stats, init)
   ============================================================================ */
(function(global){
  "use strict";

  let _bridges = null;
  let _wiredEvents = false;
  const _recentMatches = [];
  const _finishedKeys = new Set();

  function emit(name, payload){
    try { global.CHIF?.events?.emit?.(name, payload); } catch(_){}
  }

  // --- 1. Unified Match Finish Bus (CHIF.match) ---
  const match = {
    finish(payload){
      const p = (payload && typeof payload === "object") ? payload : {};
      const matchKey = String(p.matchKey || p.sig || "");
      const dedupeKey = matchKey ? (matchKey + "::" + String(p.source || "game")) : "";
      if(dedupeKey && _finishedKeys.has(dedupeKey)){
        return { duplicate: true, matchKey };
      }
      if(dedupeKey){
        _finishedKeys.add(dedupeKey);
        if(_finishedKeys.size > 400){
          const first = _finishedKeys.values().next().value;
          if(first) _finishedKeys.delete(first);
        }
      }

      const record = {
        matchKey,
        gameId: String(p.gameId || p.game || "").trim(),
        gameLabel: String(p.gameLabel || p.gameId || "Match").trim(),
        rankedUids: Array.isArray(p.rankedUids) ? p.rankedUids.slice() : [],
        rankedNames: Array.isArray(p.rankedNames) ? p.rankedNames.slice() : [],
        totalPlayers: Number(p.totalPlayers || (Array.isArray(p.rankedUids) ? p.rankedUids.length : (Array.isArray(p.rankedNames) ? p.rankedNames.length : 0))) || 0,
        winnerName: String(p.winnerName || "").trim(),
        winTeam: Number(p.winTeam || 0) || 0,
        draw: Boolean(p.draw),
        photoUrl: String(p.photoUrl || ""),
        source: String(p.source || "direct"),
        ts: Date.now()
      };

      _recentMatches.push(record);
      if(_recentMatches.length > 30) _recentMatches.shift();

      let coinsTriggered = false;
      let rankTriggered = false;
      let tournamentCommitted = false;

      // 1) Coins & Match Rewards (when called directly by new/migrated game modules)
      if(!p.skipCoins && record.matchKey && record.rankedUids.length && _bridges?.economy?.awardMatch){
        try {
          _bridges.economy.awardMatch(record.matchKey, record.rankedUids, record.totalPlayers, record.gameLabel);
          coinsTriggered = true;
        } catch(e){ console.warn("[CHIF.match] awardMatch:", e); }
      }

      // 2) Named Winner Rank Recording (for offline / AI / explicit named winners)
      if(!p.skipRanks && record.winnerName && !record.draw && record.gameId && _bridges?.ranks?.recordNamedWinner){
        try {
          _bridges.ranks.recordNamedWinner(record.matchKey || ("m_" + record.ts), record.gameId, record.winnerName, record.photoUrl);
          rankTriggered = true;
        } catch(e){ console.warn("[CHIF.match] recordNamedWinner:", e); }
      }

      // 3) Active Tournament Auto-Commit
      if(!p.skipTournament && _bridges?.tournaments?.onMatchFinish){
        try {
          tournamentCommitted = Boolean(_bridges.tournaments.onMatchFinish(record, p.tournamentCtx || null));
        } catch(e){ console.warn("[CHIF.match] tournament hook:", e); }
      }

      emit("match:finish", { ...record, coinsTriggered, rankTriggered, tournamentCommitted });
      return { duplicate: false, record, coinsTriggered, rankTriggered, tournamentCommitted };
    },

    recent(){
      return _recentMatches.slice();
    },

    hasFinished(key){
      return _finishedKeys.has(String(key || ""));
    },

    clearPrefix(prefix){
      const p = String(prefix || "");
      if(!p) return;
      Array.from(_finishedKeys).forEach(k => {
        if(k.startsWith(p)) _finishedKeys.delete(k);
      });
    }
  };

  // --- 2. Unified ChifChat Service (CHIF.chat) ---
  function chatObj(){
    return _bridges?.chat || global.ChifGlobalChat || null;
  }
  const chat = {
    attach(code, gameName){
      const c = chatObj();
      if(c && typeof c.attach === "function") c.attach(code, gameName);
    },
    detach(){
      const c = chatObj();
      if(c && typeof c.detach === "function") c.detach();
    },
    open(){
      const c = chatObj();
      if(c && typeof c.open === "function") c.open();
    },
    close(){
      const c = chatObj();
      if(c && typeof c.close === "function") c.close();
    },
    send(text, type){
      const c = chatObj();
      if(c && typeof c.send === "function") return c.send(text, type);
      return Promise.resolve();
    },
    refreshRoster(){
      const c = chatObj();
      if(c && typeof c.refreshRoster === "function") c.refreshRoster();
    },
    count(){
      const c = chatObj();
      return (c && typeof c.count === "function") ? c.count() : 0;
    },
    room(){
      const c = chatObj();
      return (c && typeof c.room === "function") ? c.room() : "";
    }
  };

  // --- 3. Unified Ranks & Leaderboard Service (CHIF.ranks) ---
  const ranks = {
    async recordWin(winnerName, gameKey, photoUrl){
      if(_bridges?.ranks?.recordWin){
        await _bridges.ranks.recordWin(winnerName, gameKey, photoUrl || "");
        emit("ranks:updated", { winnerName, gameKey });
        return true;
      }
      return false;
    },
    recordMatch(matchKey, winKey, gameLabel){
      if(_bridges?.ranks?.recordMatch){
        _bridges.ranks.recordMatch(matchKey, winKey, gameLabel);
        emit("ranks:updated", { matchKey, winKey });
      }
    },
    recordTournamentWin(trId, champName){
      if(_bridges?.ranks?.recordTournamentWin){
        _bridges.ranks.recordTournamentWin(trId, champName);
        emit("ranks:updated", { trId, champName, gameKey: "tournaments" });
      }
    },
    rowsFor(tab){
      return _bridges?.ranks?.rowsFor ? _bridges.ranks.rowsFor(tab || "overall") : [];
    },
    allPlayers(){
      return _bridges?.ranks?.allPlayers ? _bridges.ranks.allPlayers() : [];
    },
    refresh(){
      if(_bridges?.ranks?.refresh) _bridges.ranks.refresh();
    }
  };

  // --- 4. Unified Economy & Account Wallet Service (CHIF.economy) ---
  const economy = {
    getAccount(){
      return _bridges?.economy?.getAccount ? _bridges.economy.getAccount() : { id: "", coins: 5, freePacks: 0, gamesWon: 0 };
    },
    getCoins(){
      const a = economy.getAccount();
      return typeof a.coins === "number" ? a.coins : 5;
    },
    getFreePacks(){
      const a = economy.getAccount();
      return Math.max(0, Math.floor(+a.freePacks || 0));
    },
    getWins(){
      const a = economy.getAccount();
      return Math.max(0, Math.floor(+a.gamesWon || 0));
    },
    async persist(patch){
      if(_bridges?.economy?.persist){
        await _bridges.economy.persist(patch);
        emit("economy:updated", { patch });
        return true;
      }
      return false;
    },
    async addCoins(delta, reason){
      if(_bridges?.economy?.addCoins){
        const ok = await _bridges.economy.addCoins(delta, reason || "");
        if(ok) emit("economy:coins", { delta, reason: reason || "", coins: economy.getCoins() });
        return ok;
      }
      return false;
    },
    awardMatch(matchKey, rankedUids, totalPlayers, gameLabel){
      if(_bridges?.economy?.awardMatch){
        _bridges.economy.awardMatch(matchKey, rankedUids, totalPlayers, gameLabel);
      }
    }
  };

  // --- 5. Unified Friends & Presence Service (CHIF.friends) ---
  const friends = {
    ids(){
      return _bridges?.friends?.ids ? _bridges.friends.ids() : [];
    },
    onlineList(){
      return _bridges?.friends?.onlineList ? _bridges.friends.onlineList() : [];
    },
    cache(){
      return _bridges?.friends?.cache ? _bridges.friends.cache() : {};
    },
    isOnlineVisible(){
      return _bridges?.friends?.isOnlineVisible ? Boolean(_bridges.friends.isOnlineVisible()) : true;
    },
    async toggleOnlineStatus(){
      if(_bridges?.friends?.toggleOnlineStatus){
        await _bridges.friends.toggleOnlineStatus();
        emit("friends:visibility", { visible: friends.isOnlineVisible() });
      }
    },
    pushPresence(force){
      if(_bridges?.friends?.pushPresence) _bridges.friends.pushPresence(Boolean(force));
    },
    syncSubs(){
      if(_bridges?.friends?.syncSubs) _bridges.friends.syncSubs();
    },
    openModal(){
      if(_bridges?.friends?.openModal) _bridges.friends.openModal();
    }
  };

  // --- 6. Unified Admin Studio Config Service (CHIF.admin) ---
  const admin = {
    isUnlocked(){
      return _bridges?.admin?.isUnlocked ? Boolean(_bridges.admin.isUnlocked()) : Boolean(global.CHIF?.auth?.isAdmin?.());
    },
    getConfig(){
      return _bridges?.admin?.getConfig ? _bridges.admin.getConfig() : null;
    },
    async save(resetting){
      if(_bridges?.admin?.save){
        await _bridges.admin.save(Boolean(resetting));
        emit("admin:config", { resetting: Boolean(resetting), source: "save" });
      }
    },
    refreshHubs(){
      if(_bridges?.admin?.refreshHubs) _bridges.admin.refreshHubs();
    },
    applyTheme(){
      if(_bridges?.admin?.applyTheme) _bridges.admin.applyTheme();
    },
    isFamilySafe(){
      return _bridges?.admin?.isFamilySafe ? Boolean(_bridges.admin.isFamilySafe()) : false;
    },
    isFilterActive(){
      return _bridges?.admin?.isFilterActive ? Boolean(_bridges.admin.isFilterActive()) : false;
    },
    open(){
      if(_bridges?.admin?.open) _bridges.admin.open();
    }
  };

  function wireCoreEvents(){
    if(_wiredEvents || !global.CHIF?.events?.on) return;
    _wiredEvents = true;

    // Auto-manage ChifChat & Friends presence from core network/navigation events
    global.CHIF.events.on("net:session", ev => {
      if(ev && ev.room) chat.attach(ev.room, ev.game || "");
      friends.pushPresence(false);
    });
    global.CHIF.events.on("net:session-clear", () => {
      chat.detach();
      friends.pushPresence(false);
    });
    global.CHIF.events.on("nav:home", () => {
      friends.pushPresence(false);
    });
    global.CHIF.events.on("auth:ready", () => {
      friends.syncSubs();
      friends.pushPresence(false);
    });
    global.CHIF.events.on("admin:config", () => {
      try { _bridges?.admin?.onConfigApplied?.(); } catch(_){}
    });
  }

  const services = {
    init(bridges){
      _bridges = bridges || {};
      wireCoreEvents();
      emit("services:ready", { services: ["match", "chat", "ranks", "economy", "friends", "admin"] });
      return services;
    },
    stats(){
      return {
        initialized: Boolean(_bridges),
        wiredEvents: _wiredEvents,
        recentMatches: _recentMatches.length,
        chatRoom: chat.room(),
        chatMessages: chat.count(),
        coins: economy.getCoins(),
        freePacks: economy.getFreePacks(),
        friendsCount: friends.ids().length,
        onlineFriends: friends.onlineList().length,
        ranksPlayers: ranks.allPlayers().length,
        adminUnlocked: admin.isUnlocked(),
        familySafe: admin.isFamilySafe()
      };
    }
  };

  global.CHIF_INIT_SERVICES = services.init;

  if(global.CHIF){
    global.CHIF.match = match;
    global.CHIF.chat = chat;
    global.CHIF.ranks = ranks;
    global.CHIF.economy = economy;
    global.CHIF.friends = friends;
    global.CHIF.admin = admin;
    global.CHIF.services = services;
  } else {
    global.CHIF = { match, chat, ranks, economy, friends, admin, services };
  }
})(typeof window !== "undefined" ? window : globalThis);
