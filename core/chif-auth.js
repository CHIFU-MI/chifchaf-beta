/* ============================================================================
   CHIFCHAF Base OS — 3-Tier Auth & Security Kernel (Phase 3 · v233a)
   1) Quick Special ID (default, zero friction, optional security reminder)
   2) Optional Special ID Password Lock (Firebase Email/Password — 0 passwords in RTDB)
   3) Optional Google/Gmail Sign-In (Admin-toggled, OFF by default)
   4) Real Firebase Admin Auth locked to Admin UID (wjF2QhAgneWqiV2bBT0X2Ydtg3p1)
   ============================================================================ */
(function(global){
  "use strict";

  const ADMIN_UID = "wjF2QhAgneWqiV2bBT0X2Ydtg3p1";
  const SYNTH_DOMAIN = "id.chifchaf.app";

  let _ctx = null; // { auth, db, ref, get, set, update, fbAuth }
  let _secOpen = false, _secBusy = false, _secErr = "", _secOk = "";
  let _pwPrompt = null; // { targetId, authMethod, onVerified, err, busy }

  function normId(raw){
    return String(raw || "").toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 16);
  }

  function synthEmail(id, ver){
    const clean = normId(id).toLowerCase().replace(/[^a-z0-9_-]/g, "");
    const hasVer = ver !== undefined && ver !== null && ver !== "" && ver !== 0 && ver !== "0";
    const suffix = hasVer ? (".v" + String(ver).toLowerCase().replace(/[^a-z0-9]/g, "")) : "";
    return clean + suffix + "@" + SYNTH_DOMAIN;
  }

  function friendlyErr(err){
    const code = String(err?.code || "");
    if(code.includes("wrong-password") || code.includes("invalid-credential") || code.includes("invalid-login-credentials")) return "Incorrect email/password. Double-check and try again.";
    if(code.includes("user-not-found")) return "No login found for that account.";
    if(code.includes("weak-password")) return "Password must be at least 6 characters.";
    if(code.includes("email-already-in-use") || code.includes("credential-already-in-use")) return "This User Tag is already secured with a password. Sign in with that password instead.";
    if(code.includes("popup-closed-by-user")) return "Google sign-in popup was closed.";
    if(code.includes("popup-blocked")) return "Popup blocked by browser — allow popups and try again.";
    if(code.includes("too-many-requests")) return "Too many attempts — wait a minute and try again.";
    if(code.includes("operation-not-allowed")) return "Enable Email/Password or Google sign-in in Firebase Console -> Authentication.";
    return err?.message || String(err);
  }

  function currentUser(){ return _ctx?.auth?.currentUser || null; }
  function currentUid(){ return currentUser()?.uid || ""; }
  function isAdmin(){ return Boolean(currentUid() && currentUid() === ADMIN_UID); }

  function isGoogleEnabled(){
    try {
      if(typeof global.__chifGetGoogleAuthEnabled === "function") return Boolean(global.__chifGetGoogleAuthEnabled());
    } catch(_){}
    return false;
  }

  function needsAuthForAccount(acctData){
    if(!acctData || typeof acctData !== "object") return false;
    if(isAdmin()) return false;
    const owner = String(acctData.ownerUid || "");
    const isProt = Boolean(acctData.protected || owner);
    if(!isProt) return false;
    return owner !== currentUid();
  }

  async function signInAdmin(email, password){
    if(!_ctx) throw new Error("Auth not initialized yet.");
    const em = String(email || "").trim();
    const pw = String(password || "");
    if(!em || !pw) throw new Error("Enter your Firebase Admin email and password.");
    const cred = await _ctx.fbAuth.signInWithEmailAndPassword(_ctx.auth, em, pw);
    if(!cred?.user || cred.user.uid !== ADMIN_UID){
      try { await _ctx.fbAuth.signOut(_ctx.auth); } catch(_){}
      try { await _ctx.fbAuth.signInAnonymously(_ctx.auth); } catch(_){}
      throw new Error("This account is not authorised as CHIFCHAF Admin.");
    }
    global.CHIF?.state?.set({ uid: cred.user.uid });
    global.CHIF?.events?.emit("auth:admin", { uid: cred.user.uid });
    return cred.user;
  }

  async function signOutToGuest(){
    if(!_ctx) return;
    try { await _ctx.fbAuth.signOut(_ctx.auth); } catch(_){}
    try {
      const cred = await _ctx.fbAuth.signInAnonymously(_ctx.auth);
      if(cred?.user) global.CHIF?.state?.set({ uid: cred.user.uid });
    } catch(_){}
  }

  async function secureIdWithPassword(rawId, password){
    if(!_ctx) throw new Error("Auth not initialized yet.");
    const id = normId(rawId);
    const pw = String(password || "");
    if(id.length < 3) throw new Error("Create or load a User Tag first.");
    if(pw.length < 6) throw new Error("Password must be at least 6 characters.");

    // Verify account state in RTDB before touching Firebase Auth
    const snap = await _ctx.get(_ctx.ref(_ctx.db, "chifAccounts/" + id));
    if(!snap.exists()) throw new Error("Account @" + id + " not found.");
    const data = snap.val() || {};
    const curUid = currentUid();
    if((data.protected || data.ownerUid) && data.ownerUid !== curUid && !isAdmin()){
      throw new Error("This User Tag is already protected with a password.");
    }

    let ver = (data.authVer !== undefined && data.authVer !== null && data.authVer !== "") ? data.authVer : 0;
    let user = null;
    let lastErr = null;

    for(let attempt = 0; attempt < 4; attempt++){
      const email = synthEmail(id, ver);
      const cur = currentUser();
      try {
        if(cur && cur.isAnonymous){
          try {
            const cred = _ctx.fbAuth.EmailAuthProvider.credential(email, pw);
            const res = await _ctx.fbAuth.linkWithCredential(cur, cred);
            user = res.user;
          } catch(linkErr){
            const lCode = String(linkErr?.code || "");
            if(lCode.includes("provider-already-linked")){
              const res = await _ctx.fbAuth.createUserWithEmailAndPassword(_ctx.auth, email, pw);
              user = res.user;
            } else {
              throw linkErr;
            }
          }
        } else {
          const res = await _ctx.fbAuth.createUserWithEmailAndPassword(_ctx.auth, email, pw);
          user = res.user;
        }
        break;
      } catch(err){
        lastErr = err;
        const code = String(err?.code || "");
        // Account is confirmed unprotected in RTDB, so any existing Auth email is an orphaned pre-reset record -> bump version & retry!
        if(code.includes("email-already-in-use") || code.includes("credential-already-in-use")){
          ver = (attempt === 0 && typeof ver === "number" && Number.isFinite(ver))
            ? (ver + 1)
            : (Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36));
          continue;
        }
        throw err;
      }
    }
    if(!user) throw (lastErr || new Error("Could not secure this User Tag. Try again."));

    const now = Date.now();
    await _ctx.update(_ctx.ref(_ctx.db, "chifAccounts/" + id), {
      ownerUid: user.uid,
      protected: true,
      authMethod: "password",
      authVer: ver,
      securedAt: now,
      updatedAt: now
    });
    await _ctx.set(_ctx.ref(_ctx.db, "chifUidToId/" + user.uid), id).catch(() => {});
    global.CHIF?.state?.set({ uid: user.uid, acctId: id });
    global.CHIF?.events?.emit("auth:secured", { id, uid: user.uid, method: "password", authVer: ver });
    return user;
  }

  async function signInProtectedId(rawId, password){
    if(!_ctx) throw new Error("Auth not initialized yet.");
    const id = normId(rawId);
    const pw = String(password || "");
    if(id.length < 3) throw new Error("Enter your User Tag.");
    if(!pw) throw new Error("Enter the password for @" + id + ".");

    const snap = await _ctx.get(_ctx.ref(_ctx.db, "chifAccounts/" + id));
    if(!snap.exists()) throw new Error("Account @" + id + " no longer exists.");
    const data = snap.val() || {};
    const ver = (data.authVer !== undefined && data.authVer !== null && data.authVer !== "") ? data.authVer : 0;

    const res = await _ctx.fbAuth.signInWithEmailAndPassword(_ctx.auth, synthEmail(id, ver), pw);
    const user = res.user;
    if(data.ownerUid && data.ownerUid !== user.uid && user.uid !== ADMIN_UID){
      throw new Error("That password does not match the owner of @" + id + ".");
    }
    if(!data.ownerUid){
      await _ctx.update(_ctx.ref(_ctx.db, "chifAccounts/" + id), {
        ownerUid: user.uid,
        protected: true,
        authMethod: "password",
        authVer: ver,
        updatedAt: Date.now()
      }).catch(() => {});
    }
    await _ctx.set(_ctx.ref(_ctx.db, "chifUidToId/" + user.uid), id).catch(() => {});
    global.CHIF?.state?.set({ uid: user.uid, acctId: id });
    return { user, id, data };
  }

  async function linkGoogleToId(rawId){
    if(!_ctx) throw new Error("Auth not initialized yet.");
    if(!isGoogleEnabled()) throw new Error("Google Sign-In is currently disabled by Admin.");
    const id = normId(rawId);
    if(id.length < 3) throw new Error("Create or load a Special ID first.");
    const provider = new _ctx.fbAuth.GoogleAuthProvider();
    const cur = currentUser();
    let user = null;
    if(cur && cur.isAnonymous){
      try {
        const res = await _ctx.fbAuth.linkWithPopup(cur, provider);
        user = res.user;
      } catch(err){
        if(String(err?.code || "").includes("credential-already-in-use")){
          const res = await _ctx.fbAuth.signInWithPopup(_ctx.auth, provider);
          user = res.user;
        } else throw err;
      }
    } else {
      const res = await _ctx.fbAuth.signInWithPopup(_ctx.auth, provider);
      user = res.user;
    }
    const now = Date.now();
    await _ctx.update(_ctx.ref(_ctx.db, "chifAccounts/" + id), {
      ownerUid: user.uid,
      protected: true,
      authMethod: "google",
      securedAt: now,
      updatedAt: now
    });
    await _ctx.set(_ctx.ref(_ctx.db, "chifUidToId/" + user.uid), id).catch(() => {});
    global.CHIF?.state?.set({ uid: user.uid, acctId: id });
    global.CHIF?.events?.emit("auth:secured", { id, uid: user.uid, method: "google" });
    return user;
  }

  async function signInWithGoogle(){
    if(!_ctx) throw new Error("Auth not initialized yet.");
    if(!isGoogleEnabled()) throw new Error("Google Sign-In is currently disabled by Admin.");
    const provider = new _ctx.fbAuth.GoogleAuthProvider();
    const res = await _ctx.fbAuth.signInWithPopup(_ctx.auth, provider);
    const user = res.user;
    let existingId = "";
    try {
      const s = await _ctx.get(_ctx.ref(_ctx.db, "chifUidToId/" + user.uid));
      if(s.exists() && typeof s.val() === "string") existingId = normId(s.val());
    } catch(_){}
    global.CHIF?.state?.set({ uid: user.uid });
    return { user, existingId };
  }

  async function adminUnlockProtectedId(rawId){
    if(!_ctx) throw new Error("Auth not initialized yet.");
    if(!isAdmin()) throw new Error("Admin sign-in required.");
    const id = normId(rawId);
    if(id.length < 3) throw new Error("Enter a valid Special ID (3–16 chars).");
    const snap = await _ctx.get(_ctx.ref(_ctx.db, "chifAccounts/" + id));
    if(!snap.exists()) throw new Error("Special ID @" + id + " not found.");
    const curVal = snap.val() || {};
    const oldOwner = curVal.ownerUid || "";
    const oldVer = curVal.authVer;
    const nextVer = (typeof oldVer === "number" && Number.isFinite(oldVer))
      ? (oldVer + 1)
      : (Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36));
    await _ctx.update(_ctx.ref(_ctx.db, "chifAccounts/" + id), {
      ownerUid: null,
      protected: false,
      authMethod: null,
      authVer: nextVer,
      updatedAt: Date.now()
    });
    if(oldOwner){
      await _ctx.set(_ctx.ref(_ctx.db, "chifUidToId/" + oldOwner), null).catch(() => {});
    }
    return id;
  }

  // --- Sleek Player Security Modal ---
  function renderSecureModal(){
    let root = document.getElementById("chif-auth-sec-root");
    if(!_secOpen){ if(root) root.remove(); return; }
    if(!root){ root = document.createElement("div"); root.id = "chif-auth-sec-root"; document.body.appendChild(root); }
    const esc = global.CHIF.utils.esc;
    const info = (typeof global.__chifGetActiveAcct === "function") ? global.__chifGetActiveAcct() : { id: "", protected: false, authMethod: "" };
    const isProt = Boolean(info.protected || info.ownerUid);
    const gOn = isGoogleEnabled();
    root.innerHTML =
      '<div class="idg-modal" data-chifauth="sec-close"><div class="idg-modal-box chif-auth-box" onclick="event.stopPropagation()">'
        + '<div class="row"><h2>' + (isProt ? '🔒 ID Protected' : '🛡️ Secure Your User Tag') + '</h2><span style="flex:1"></span><button type="button" class="chip" data-chifauth="sec-close">Close</button></div>'
        + '<div class="chif-auth-idchip">🆔 <b>' + esc(info.id || "No ID") + '</b>'
          + (isProt ? ' <span class="chif-sec-badge ok">🔒 Protected (' + esc(info.authMethod || "locked") + ')</span>' : ' <span class="chif-sec-badge warn">🔓 Unprotected</span>')
        + '</div>'
        + (isProt
          ? '<p class="idg-small" style="margin:6px 0 10px">Your Special ID, packs, cards, coins &amp; friends are locked to your verified login. Nobody else can sign into <b>@' + esc(info.id) + '</b> without your credentials.</p>'
            + (gOn && info.authMethod !== "google" ? '<button type="button" class="chif-google-btn" data-chifauth="link-google" ' + (_secBusy ? 'disabled' : '') + '>🔵 Also Link Google Account</button>' : '')
          : '<p class="idg-small" style="margin:6px 0 10px">Keep your <b>@' + esc(info.id) + '</b> Special ID, packs, cards, coins &amp; friends safe! Add an optional password so nobody else can use your ID.</p>'
            + '<label class="idg-field">Choose a password (min 6 chars)<input id="chif-sec-pw1" type="password" autocomplete="new-password" placeholder="At least 6 characters"></label>'
            + '<label class="idg-field" style="margin-top:6px">Confirm password<input id="chif-sec-pw2" type="password" autocomplete="new-password" placeholder="Re-enter password"></label>'
            + '<p class="idg-small" style="margin:6px 0 8px;color:#fde68a">⚠️ Remember your password! Passwords are stored securely with Firebase Auth (never in the database). If forgotten, ask an Admin to unlock your ID.</p>'
            + '<button type="button" class="btn" style="margin:0" data-chifauth="do-sec-pw" ' + (_secBusy ? 'disabled' : '') + '>' + (_secBusy ? 'Securing…' : '🔒 Lock ID with Password') + '</button>'
            + (gOn ? '<div style="text-align:center;font-size:11px;color:#94a3b8;margin:8px 0">— or —</div><button type="button" class="chif-google-btn" data-chifauth="link-google" ' + (_secBusy ? 'disabled' : '') + '>🔵 Secure &amp; Link with Google</button>' : ''))
        + (_secErr ? '<div class="idg-error" style="margin-top:8px">' + esc(_secErr) + '</div>' : '')
        + (_secOk ? '<div class="adm-status ok" style="margin-top:8px">' + esc(_secOk) + '</div>' : '')
      + '</div></div>';
  }

  function openSecureModal(){
    _secOpen = true; _secBusy = false; _secErr = ""; _secOk = "";
    renderSecureModal();
  }
  function closeSecureModal(){
    _secOpen = false; _secErr = ""; _secOk = "";
    renderSecureModal();
  }

  // --- Password Prompt Modal (When Loading a Protected Special ID) ---
  function renderPwPrompt(){
    let root = document.getElementById("chif-auth-pw-root");
    if(!_pwPrompt){ if(root) root.remove(); return; }
    if(!root){ root = document.createElement("div"); root.id = "chif-auth-pw-root"; document.body.appendChild(root); }
    const esc = global.CHIF.utils.esc;
    const p = _pwPrompt;
    const gOnly = p.authMethod === "google";
    const gOn = isGoogleEnabled();
    root.innerHTML =
      '<div class="idg-modal" data-chifauth="pw-close"><div class="idg-modal-box chif-auth-box" onclick="event.stopPropagation()">'
        + '<div class="row"><h2>🔒 Protected Special ID</h2><span style="flex:1"></span><button type="button" class="chip" data-chifauth="pw-close">Cancel</button></div>'
        + '<p class="idg-small" style="margin:6px 0 10px"><b>@' + esc(p.targetId) + '</b> is protected. Verify it’s you to restore your packs, coins &amp; friends.</p>'
        + (!gOnly
          ? '<label class="idg-field">Password for @' + esc(p.targetId) + '<input id="chif-unlock-pw" type="password" autocomplete="current-password" value="' + esc(p.pwDraft || "") + '" placeholder="Enter your ID password" ' + (p.busy ? 'disabled' : '') + '></label>'
            + '<button type="button" class="btn" style="margin-top:8px" data-chifauth="do-unlock-pw" ' + (p.busy ? 'disabled' : '') + '>' + (p.busy ? 'Verifying…' : '🔓 Unlock &amp; Sign In') + '</button>'
          : '')
        + (gOn && (gOnly || p.authMethod !== "password")
          ? '<button type="button" class="chif-google-btn" style="margin-top:8px" data-chifauth="do-unlock-google" ' + (p.busy ? 'disabled' : '') + '>🔵 Continue with Google</button>'
          : (gOnly ? '<div class="idg-error" style="margin-top:8px">This ID was linked with Google Sign-In, which is currently paused by Admin.</div>' : ''))
        + (p.err ? '<div class="idg-error" style="margin-top:8px">' + esc(p.err) + '</div>' : '')
      + '</div></div>';
    if(!gOnly) setTimeout(() => document.getElementById("chif-unlock-pw")?.focus(), 40);
  }

  function openPasswordPrompt(targetId, authMethod, onVerified){
    _pwPrompt = { targetId: normId(targetId), authMethod: authMethod || "password", onVerified, err: "", busy: false, pwDraft: "" };
    renderPwPrompt();
  }

  global.CHIF.input.onClick(["data-chifauth"], async e => {
    const btn = e.target.closest("[data-chifauth]");
    if(!btn) return;
    const act = btn.dataset.chifauth;
    if((act === "sec-close" || act === "pw-close") && btn.classList.contains("idg-modal") && e.target !== btn) return;
    e.preventDefault(); e.stopImmediatePropagation();

    if(act === "open-sec"){ openSecureModal(); return; }
    if(act === "sec-close"){ closeSecureModal(); return; }
    if(act === "pw-close"){ _pwPrompt = null; renderPwPrompt(); return; }

    if(act === "do-sec-pw"){
      const info = (typeof global.__chifGetActiveAcct === "function") ? global.__chifGetActiveAcct() : { id: "" };
      const p1 = document.getElementById("chif-sec-pw1")?.value || "";
      const p2 = document.getElementById("chif-sec-pw2")?.value || "";
      if(p1.length < 6){ _secErr = "Password must be at least 6 characters."; renderSecureModal(); return; }
      if(p1 !== p2){ _secErr = "Passwords do not match."; renderSecureModal(); return; }
      _secBusy = true; _secErr = ""; _secOk = ""; renderSecureModal();
      try {
        await secureIdWithPassword(info.id, p1);
        _secOk = "✓ Your Special ID @" + info.id + " is now password-protected!";
        if(typeof global.__chifRefreshAfterAuth === "function") global.__chifRefreshAfterAuth(info.id, "password");
      } catch(err){
        _secErr = friendlyErr(err);
      } finally {
        _secBusy = false; renderSecureModal();
      }
      return;
    }

    if(act === "link-google"){
      const info = (typeof global.__chifGetActiveAcct === "function") ? global.__chifGetActiveAcct() : { id: "" };
      _secBusy = true; _secErr = ""; _secOk = ""; renderSecureModal();
      try {
        await linkGoogleToId(info.id);
        _secOk = "✓ Linked Google account to @" + info.id + "!";
        if(typeof global.__chifRefreshAfterAuth === "function") global.__chifRefreshAfterAuth(info.id, "google");
      } catch(err){
        _secErr = friendlyErr(err);
      } finally {
        _secBusy = false; renderSecureModal();
      }
      return;
    }

    if(act === "do-unlock-pw" && _pwPrompt){
      const pw = document.getElementById("chif-unlock-pw")?.value || _pwPrompt.pwDraft || "";
      _pwPrompt.pwDraft = pw;
      if(!pw){ _pwPrompt.err = "Please enter your password."; renderPwPrompt(); return; }
      _pwPrompt.busy = true; _pwPrompt.err = ""; renderPwPrompt();
      try {
        const res = await signInProtectedId(_pwPrompt.targetId, pw);
        const cb = _pwPrompt.onVerified;
        _pwPrompt = null; renderPwPrompt();
        if(typeof cb === "function") await cb(res);
      } catch(err){
        if(_pwPrompt){ _pwPrompt.busy = false; _pwPrompt.err = friendlyErr(err); renderPwPrompt(); }
      }
      return;
    }

    if(act === "do-unlock-google" && _pwPrompt){
      _pwPrompt.busy = true; _pwPrompt.err = ""; renderPwPrompt();
      try {
        const res = await signInWithGoogle();
        const tid = _pwPrompt.targetId;
        const snap = await _ctx.get(_ctx.ref(_ctx.db, "chifAccounts/" + tid));
        const data = snap.val() || {};
        if(data.ownerUid && data.ownerUid !== res.user.uid && res.user.uid !== ADMIN_UID){
          throw new Error("That Google account does not own @" + tid + ".");
        }
        const cb = _pwPrompt.onVerified;
        _pwPrompt = null; renderPwPrompt();
        if(typeof cb === "function") await cb({ user: res.user, id: tid || res.existingId, data });
      } catch(err){
        if(_pwPrompt){ _pwPrompt.busy = false; _pwPrompt.err = friendlyErr(err); renderPwPrompt(); }
      }
      return;
    }
  }, { capture: true, priority: true });

  document.addEventListener("keydown", e => {
    if(e.key !== "Enter") return;
    const id = e.target?.id || "";
    if(id === "adm-email" || id === "adm-pass"){
      document.querySelector('[data-adm="unlock"]')?.click();
    } else if(id === "chif-unlock-pw"){
      document.querySelector('[data-chifauth="do-unlock-pw"]')?.click();
    } else if(id === "chif-sec-pw2"){
      document.querySelector('[data-chifauth="do-sec-pw"]')?.click();
    } else if(id === "ob-ex-id" || id === "ob-ex-pw"){
      e.preventDefault();
      document.querySelector('[data-chifob="submit-ex"]')?.click();
    }
  });

  const authApi = {
    ADMIN_UID,
    synthEmail,
    friendlyErr,
    currentUser,
    currentUid,
    isAdmin,
    isGoogleEnabled,
    needsAuthForAccount,
    signInAdmin,
    signOutToGuest,
    secureIdWithPassword,
    signInProtectedId,
    linkGoogleToId,
    signInWithGoogle,
    adminUnlockProtectedId,
    openSecureModal,
    closeSecureModal,
    openPasswordPrompt
  };

  global.CHIF_INIT_AUTH = function(ctx){
    _ctx = ctx;
    if(global.CHIF) global.CHIF.auth = authApi;
    return authApi;
  };
  if(global.CHIF) global.CHIF.auth = authApi;
})(typeof window !== "undefined" ? window : globalThis);
