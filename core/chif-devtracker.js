/* ============================================================================
   CHIFCHAF Admin Dev Studio — Hidden Game Roadmap & Notes Tracker (v243)
   Accessible ONLY from authenticated Admin Studio (locked to Admin UID).
   - Lists every game with artwork, category & modular status (Lazy vs Inline)
   - Quick status markings right on each row + Priority flags
   - Tap any game/item to open a dedicated Note & Universal Audit editor
   - Add, edit & delete custom non-game items (features, ideas, bugs, UX)
   - Auto-saves locally + syncs to Firebase appConfig/devTracker
   - 1-click Copy Markdown Summary + JSON Export/Import backup
   Exposes:
     - CHIF.devTracker.open() / close() / isOpen() / stats()
   ============================================================================ */
(function(global){
  "use strict";

  const LOCAL_KEY = "chif_dev_tracker_v1";

  const STATUSES = [
    { id: "",          ico: "⚪", lbl: "Unmarked",     short: "Unmarked",   col: "#64748b" },
    { id: "bugged",    ico: "🐛", lbl: "Bugged",       short: "Bugged",     col: "#f43f5e" },
    { id: "needswork", ico: "⚠️", lbl: "Needs Work",   short: "Needs Work", col: "#f59e0b" },
    { id: "modify",    ico: "🛠️", lbl: "Modify",       short: "Modify",     col: "#38bdf8" },
    { id: "uipolish",  ico: "🎨", lbl: "UI / Polish",  short: "UI Polish",  col: "#c084fc" },
    { id: "redesign",  ico: "🚧", lbl: "Redesign",     short: "Redesign",   col: "#fb923c" },
    { id: "idea",      ico: "💡", lbl: "Idea",         short: "Idea",       col: "#2dd4bf" },
    { id: "done",      ico: "✅", lbl: "Done / Ready", short: "Done",       col: "#4ade80" }
  ];
  const STATUS_MAP = Object.fromEntries(STATUSES.map(s => [s.id, s]));

  const PRIORITIES = [
    { id: "",     ico: "",   lbl: "No Priority" },
    { id: "high", ico: "🔥", lbl: "High" },
    { id: "med",  ico: "⚡", lbl: "Med" },
    { id: "low",  ico: "💤", lbl: "Low" }
  ];
  const PRIO_MAP = Object.fromEntries(PRIORITIES.map(p => [p.id, p]));

  const AUDIT_CHECKS = [
    { id: "univUi",    ico: "⛶",  lbl: "Universal FS/Pause" },
    { id: "landOk",    ico: "📱", lbl: "Mobile Landscape OK" },
    { id: "onlineOk",  ico: "🌐", lbl: "Online Sync OK" },
    { id: "tvOk",      ico: "📺", lbl: "TV Mode OK" }
  ];

  const CUSTOM_CATS = [
    "Custom Feature",
    "Bug / Fix",
    "New Game Idea",
    "UI / UX",
    "Universal System",
    "Other"
  ];
  const QUICK_EMOJIS = ["✨", "🐛", "🛠️", "🎨", "🎮", "📱", "📺", "🔊", "⚡", "🏆", "💡", "🔥"];

  let _open = false;
  let _filter = "all"; // "all" | "flagged" | "custom" | status id
  let _query = "";
  let _editKey = "";   // key currently open in note editor drawer
  let _addOpen = false;
  let _addDraft = { ico: "✨", title: "", cat: "Custom Feature", status: "modify", prio: "", note: "" };
  let _syncState = "local"; // "local" | "syncing" | "synced" | "error"
  let _saveTimer = 0;

  // Data shape: { items: { [key]: { status, prio, note, checks:{}, updatedAt } }, custom: [ { id, title, ico, cat, createdAt } ], updatedAt }
  let _data = loadLocal();

  function esc(v){
    if(global.CHIF?.utils?.esc) return global.CHIF.utils.esc(v);
    return String(v == null ? "" : v).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\x22":"&quot;"}[c]));
  }

  function normData(raw){
    const o = (raw && typeof raw === "object") ? raw : {};
    const items = {};
    if(o.items && typeof o.items === "object"){
      Object.entries(o.items).forEach(([k, v]) => {
        if(!v || typeof v !== "object") return;
        const st = STATUS_MAP[v.status] ? v.status : "";
        const pr = PRIO_MAP[v.prio] ? v.prio : "";
        const note = typeof v.note === "string" ? v.note.slice(0, 6000) : "";
        const checks = (v.checks && typeof v.checks === "object") ? { ...v.checks } : {};
        if(st || pr || note.trim() || Object.values(checks).some(Boolean)){
          items[k] = { status: st, prio: pr, note, checks, updatedAt: +v.updatedAt || 0 };
        }
      });
    }
    const custom = Array.isArray(o.custom)
      ? o.custom.filter(c => c && c.id && c.title).map(c => ({
          id: String(c.id),
          title: String(c.title).slice(0, 80),
          ico: String(c.ico || "✨").slice(0, 8),
          cat: String(c.cat || "Custom Feature").slice(0, 32),
          createdAt: +c.createdAt || Date.now()
        }))
      : [];
    return { items, custom, updatedAt: +o.updatedAt || 0 };
  }

  function loadLocal(){
    try {
      const raw = JSON.parse(localStorage.getItem(LOCAL_KEY) || "null");
      return normData(raw);
    } catch(_){
      return normData(null);
    }
  }

  function saveLocal(){
    _data.updatedAt = Date.now();
    try { localStorage.setItem(LOCAL_KEY, JSON.stringify(_data)); } catch(_){}
  }

  function mergeCloud(remoteRaw){
    const rem = normData(remoteRaw);
    const mergedItems = { ..._data.items };
    Object.entries(rem.items).forEach(([k, rv]) => {
      const lv = mergedItems[k];
      if(!lv || (+rv.updatedAt || 0) >= (+lv.updatedAt || 0)){
        mergedItems[k] = rv;
      }
    });
    const byId = new Map();
    _data.custom.forEach(c => byId.set(c.id, c));
    rem.custom.forEach(c => {
      if(!byId.has(c.id) || (+rem.updatedAt || 0) > (+_data.updatedAt || 0)){
        byId.set(c.id, c);
      }
    });
    _data = {
      items: mergedItems,
      custom: Array.from(byId.values()).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)),
      updatedAt: Math.max(_data.updatedAt || 0, rem.updatedAt || 0)
    };
    saveLocal();
  }

  const CLOUD_PATHS = ["appConfig/devTracker", "appConfig/ui/devTracker"];

  async function pullFromCloud(){
    const H = global.CHIF_HOST;
    if(!H || !H.db || !H.ref || !H.get || !global.CHIF?.auth?.isAdmin?.()) return false;
    _syncState = "syncing";
    updateSyncBadge();
    let pulledAny = false;
    for(let i = 0; i < CLOUD_PATHS.length; i++){
      try {
        const snap = await H.get(H.ref(H.db, CLOUD_PATHS[i]));
        if(snap.exists()){
          mergeCloud(snap.val());
          pulledAny = true;
        }
      } catch(err){
        console.warn("[CHIF.devTracker] cloud pull (" + CLOUD_PATHS[i] + "):", err?.code || err?.message || err);
      }
    }
    _syncState = pulledAny ? "synced" : "local";
    if(_open) render(true);
    return pulledAny;
  }

  async function pushToCloudNow(manual){
    saveLocal();
    const H = global.CHIF_HOST;
    if(!H || !H.db || !H.ref || !H.set || !global.CHIF?.auth?.isAdmin?.()){
      _syncState = "local";
      updateSyncBadge();
      if(manual) global.CHIF?.fx?.toast?.("Sign into Admin Studio first to cloud-sync.", 2200);
      return false;
    }
    _syncState = "syncing";
    updateSyncBadge();
    const payload = {
      items: _data.items,
      custom: _data.custom,
      updatedAt: _data.updatedAt
    };
    let savedOk = false;
    let lastErr = null;
    for(let i = 0; i < CLOUD_PATHS.length; i++){
      try {
        await H.set(H.ref(H.db, CLOUD_PATHS[i]), payload);
        savedOk = true;
        break;
      } catch(err){
        lastErr = err;
        console.warn("[CHIF.devTracker] cloud save (" + CLOUD_PATHS[i] + "):", err?.code || err?.message || err);
      }
    }
    _syncState = savedOk ? "synced" : "error";
    updateSyncBadge();
    if(manual){
      if(savedOk){
        global.CHIF?.fx?.toast?.("☁️ Dev Roadmap saved & synced to all your devices!", 2200);
      } else {
        global.CHIF?.fx?.toast?.("⚠️ Saved locally — cloud sync blocked: " + (lastErr?.code || lastErr?.message || "check rules"), 2800);
      }
    }
    return savedOk;
  }

  function scheduleCloudPush(immediate){
    saveLocal();
    if(_saveTimer){ clearTimeout(_saveTimer); _saveTimer = 0; }
    if(immediate){
      pushToCloudNow();
    } else {
      _syncState = "syncing";
      updateSyncBadge();
      _saveTimer = setTimeout(() => {
        _saveTimer = 0;
        pushToCloudNow();
      }, 450);
    }
  }

  function updateSyncBadge(){
    const el = document.getElementById("devt-sync-pill");
    if(!el) return;
    const map = {
      synced:  ["ok",   "☁️ Cloud Synced"],
      syncing: ["warn", "↻ Syncing…"],
      local:   ["dim",  "💾 Saved Locally"],
      error:   ["err",  "💾 Local (Sync Retry)"]
    };
    const [cls, txt] = map[_syncState] || map.local;
    el.className = "devt-sync-pill " + cls;
    el.textContent = txt;
  }

  function getEntry(key){
    const cur = _data.items[key];
    return cur ? cur : { status: "", prio: "", note: "", checks: {}, updatedAt: 0 };
  }

  function patchEntry(key, patch, immediate){
    const cur = getEntry(key);
    const next = {
      status: patch.status !== undefined ? patch.status : cur.status,
      prio: patch.prio !== undefined ? patch.prio : cur.prio,
      note: patch.note !== undefined ? patch.note : cur.note,
      checks: patch.checks !== undefined ? patch.checks : { ...(cur.checks || {}) },
      updatedAt: Date.now()
    };
    const hasAnything = Boolean(next.status || next.prio || (next.note && next.note.trim()) || Object.values(next.checks || {}).some(Boolean));
    if(hasAnything){
      _data.items[key] = next;
    } else {
      delete _data.items[key];
    }
    scheduleCloudPush(Boolean(immediate));
  }

  function getAllRows(){
    const hostGames = (typeof global.CHIF_HOST?.getDevGamesList === "function")
      ? global.CHIF_HOST.getDevGamesList()
      : [];

    const customRows = _data.custom.map(c => ({
      key: c.id,
      title: c.title,
      ico: c.ico || "✨",
      artHtml: "",
      cat: c.cat || "Custom Feature",
      isCustom: true,
      isModular: false
    }));

    const gameRows = hostGames.map(g => ({
      key: g.key,
      title: g.title || g.key,
      ico: g.ico || "🎮",
      artHtml: g.artHtml || "",
      cat: g.catLabel || g.cat || "Game",
      isCustom: false,
      isModular: Boolean(global.CHIF?.loader?.has?.(g.key))
    }));

    return [...customRows, ...gameRows];
  }

  function buildSummaryMarkdown(){
    const all = getAllRows();
    const byStatus = new Map();
    STATUSES.forEach(s => byStatus.set(s.id, []));

    all.forEach(row => {
      const e = getEntry(row.key);
      const flagged = Boolean(e.status || e.prio || (e.note && e.note.trim()) || row.isCustom);
      if(!flagged) return;
      const bucket = byStatus.get(e.status || "") || byStatus.get("");
      bucket.push({ row, e });
    });

    const lines = ["# CHIFCHAF Dev Tracker Summary", ""];
    const order = ["bugged", "needswork", "modify", "uipolish", "redesign", "idea", "", "done"];
    let total = 0;

    order.forEach(sid => {
      const list = byStatus.get(sid) || [];
      if(!list.length) return;
      const sm = STATUS_MAP[sid];
      lines.push("## " + sm.ico + " " + sm.lbl + " (" + list.length + ")");
      list.forEach(({ row, e }) => {
        total++;
        const pr = e.prio && PRIO_MAP[e.prio] ? (" [" + PRIO_MAP[e.prio].ico + " " + PRIO_MAP[e.prio].lbl + "]") : "";
        const tag = row.isCustom ? " [Custom: " + row.cat + "]" : (row.isModular ? " [Lazy Module]" : " [Inline]");
        lines.push("- **" + row.title + "**" + pr + tag);
        const checked = AUDIT_CHECKS.filter(c => e.checks && e.checks[c.id]).map(c => c.lbl);
        if(checked.length){
          lines.push("  - Verified: " + checked.join(", "));
        }
        if(e.note && e.note.trim()){
          e.note.trim().split("\n").forEach(nl => {
            lines.push("  - " + nl);
          });
        }
      });
      lines.push("");
    });

    if(!total){
      return "# CHIFCHAF Dev Tracker\nNo games or custom items marked yet.";
    }
    return lines.join("\n");
  }

  function renderNoteDrawer(allRows){
    if(!_editKey) return "";
    const row = allRows.find(r => r.key === _editKey);
    if(!row) return "";
    const e = getEntry(row.key);
    const thumb = row.artHtml
      ? '<div class="devt-ed-thumb">' + row.artHtml + '</div>'
      : '<div class="devt-ed-thumb is-ico">' + esc(row.ico) + '</div>';

    const statusBtns = STATUSES.map(s =>
      '<button type="button" class="devt-st-opt' + (e.status === s.id ? ' on' : '') + '" style="--st-col:' + s.col + '" data-devt="ed-status" data-v="' + s.id + '">' + s.ico + ' ' + esc(s.short) + '</button>'
    ).join("");

    const prioBtns = PRIORITIES.map(p =>
      '<button type="button" class="devt-pr-opt' + (e.prio === p.id ? ' on' : '') + '" data-devt="ed-prio" data-v="' + p.id + '">' + (p.ico ? p.ico + ' ' : '') + esc(p.lbl) + '</button>'
    ).join("");

    const checkBtns = row.isCustom ? "" : (
      '<div class="devt-ed-sec">'
        + '<label class="devt-ed-lbl">Universal Standards Checklist</label>'
        + '<div class="devt-chk-grid">'
          + AUDIT_CHECKS.map(c => {
              const on = Boolean(e.checks && e.checks[c.id]);
              return '<button type="button" class="devt-chk-btn' + (on ? ' on' : '') + '" data-devt="ed-check" data-v="' + c.id + '">' + (on ? '✓ ' : '') + c.ico + ' ' + esc(c.lbl) + '</button>';
            }).join("")
        + '</div>'
      + '</div>'
    );

    const customMetaEdit = row.isCustom ? (
      '<div class="devt-ed-sec">'
        + '<label class="devt-ed-lbl">Custom Item Title &amp; Category</label>'
        + '<div class="devt-cust-row">'
          + '<input id="devt-ed-cico" class="devt-inp ico" maxlength="6" value="' + esc(row.ico) + '" placeholder="✨">'
          + '<input id="devt-ed-ctitle" class="devt-inp" maxlength="80" value="' + esc(row.title) + '" placeholder="Item title">'
        + '</div>'
        + '<div class="devt-cust-row" style="margin-top:6px">'
          + '<select class="devt-sel" data-devt-sel="ed-ccat">'
            + CUSTOM_CATS.map(c => '<option value="' + esc(c) + '"' + (row.cat === c ? ' selected' : '') + '>' + esc(c) + '</option>').join("")
          + '</select>'
          + '<button type="button" class="devt-btn danger" data-devt="del-custom" data-k="' + esc(row.key) + '">🗑️ Delete</button>'
        + '</div>'
      + '</div>'
    ) : "";

    const updatedTxt = e.updatedAt ? ("Updated " + new Date(e.updatedAt).toLocaleString()) : "No notes saved yet";

    return '<div class="devt-ed-ov" data-devt="ed-close">'
      + '<div class="devt-ed-box" onclick="event.stopPropagation()">'
        + '<div class="devt-ed-head">'
          + thumb
          + '<div class="devt-ed-hcopy">'
            + '<h3>' + esc(row.title) + '</h3>'
            + '<small>' + esc(row.cat) + (row.isCustom ? ' · ⭐ Custom Item' : (row.isModular ? ' · ⚡ Lazy /games/' + esc(row.key) + '.js' : ' · 📄 Inline (Upcoming Extraction)')) + '</small>'
          + '</div>'
          + '<button type="button" class="devt-x" data-devt="ed-close" aria-label="Close">✕</button>'
        + '</div>'
        + '<div class="devt-ed-body">'
          + customMetaEdit
          + '<div class="devt-ed-sec">'
            + '<label class="devt-ed-lbl">Status Marking</label>'
            + '<div class="devt-st-grid">' + statusBtns + '</div>'
          + '</div>'
          + '<div class="devt-ed-sec">'
            + '<label class="devt-ed-lbl">Priority</label>'
            + '<div class="devt-pr-row">' + prioBtns + '</div>'
          + '</div>'
          + checkBtns
          + '<div class="devt-ed-sec">'
            + '<div class="devt-ed-lbl-row">'
              + '<label class="devt-ed-lbl" for="devt-note-txt">Dev Notes &amp; Upgrade Ideas</label>'
              + '<button type="button" class="devt-mini-btn" data-devt="ed-stamp">🕒 + Date</button>'
            + '</div>'
            + '<textarea id="devt-note-txt" class="devt-note-area" rows="6" placeholder="Write bugs, balance tweaks, UI changes, missing features, or ideas to tell Gemini next time…">' + esc(e.note || "") + '</textarea>'
            + '<div class="devt-ed-foot-meta"><span>' + esc(updatedTxt) + '</span><span>' + (e.note || "").length + ' chars</span></div>'
          + '</div>'
        + '</div>'
        + '<div class="devt-ed-acts">'
          + (!row.isCustom ? '<button type="button" class="devt-btn ghost" data-devt="launch-game" data-k="' + esc(row.key) + '">▶ Test Game</button>' : '')
          + '<button type="button" class="devt-btn primary" data-devt="ed-save">💾 Save &amp; Close</button>'
        + '</div>'
      + '</div>'
    + '</div>';
  }

  function renderAddForm(){
    if(!_addOpen) return "";
    return '<div class="devt-add-card">'
      + '<div class="devt-add-head"><b>➕ Add Custom Tracker Item</b><button type="button" class="devt-mini-btn" data-devt="toggle-add">Cancel</button></div>'
      + '<div class="devt-emoji-bar">' + QUICK_EMOJIS.map(em => '<button type="button" class="devt-em-btn' + (_addDraft.ico === em ? ' on' : '') + '" data-devt="add-em" data-v="' + em + '">' + em + '</button>').join("") + '</div>'
      + '<div class="devt-cust-row">'
        + '<input id="devt-cust-ico" class="devt-inp ico" maxlength="6" value="' + esc(_addDraft.ico) + '" placeholder="✨">'
        + '<input id="devt-cust-title" class="devt-inp" maxlength="80" value="' + esc(_addDraft.title) + '" placeholder="e.g. Safari Short-Landscape Fix, New Game Idea…">'
      + '</div>'
      + '<div class="devt-cust-row">'
        + '<select class="devt-sel" data-devt-sel="add-cat">'
          + CUSTOM_CATS.map(c => '<option value="' + esc(c) + '"' + (_addDraft.cat === c ? ' selected' : '') + '>' + esc(c) + '</option>').join("")
        + '</select>'
        + '<select class="devt-sel" data-devt-sel="add-status">'
          + STATUSES.map(s => '<option value="' + s.id + '"' + (_addDraft.status === s.id ? ' selected' : '') + '>' + s.ico + ' ' + esc(s.lbl) + '</option>').join("")
        + '</select>'
      + '</div>'
      + '<textarea id="devt-cust-note" class="devt-note-area sm" rows="3" placeholder="Optional notes about what to build, change, or fix…">' + esc(_addDraft.note) + '</textarea>'
      + '<button type="button" class="devt-btn primary full" data-devt="add-submit">✨ Add to Dev Tracker</button>'
    + '</div>';
  }

  function render(preserveScroll){
    let root = document.getElementById("chif-dev-root");
    if(!_open){
      if(root) root.remove();
      return;
    }
    if(!global.CHIF?.auth?.isAdmin?.()){
      _open = false;
      if(root) root.remove();
      return;
    }

    const prevListScroll = preserveScroll ? (root?.querySelector(".devt-list-scroll")?.scrollTop || 0) : 0;
    const prevFocusId = document.activeElement?.id || "";
    const prevSelStart = document.activeElement?.selectionStart;

    if(!root){
      root = document.createElement("div");
      root.id = "chif-dev-root";
      document.body.appendChild(root);
    }

    const allRows = getAllRows();

    // Compute live status counts
    const counts = { all: allRows.length, flagged: 0, custom: _data.custom.length };
    STATUSES.forEach(s => { counts[s.id] = 0; });
    allRows.forEach(r => {
      const e = getEntry(r.key);
      counts[e.status || ""] = (counts[e.status || ""] || 0) + 1;
      if(e.status || e.prio || (e.note && e.note.trim())) counts.flagged++;
    });

    const q = _query.trim().toLowerCase();
    const filtered = allRows.filter(r => {
      const e = getEntry(r.key);
      if(_filter === "flagged" && !(e.status || e.prio || (e.note && e.note.trim()))) return false;
      else if(_filter === "custom" && !r.isCustom) return false;
      else if(_filter !== "all" && _filter !== "flagged" && _filter !== "custom" && (e.status || "") !== _filter) return false;
      if(!q) return true;
      return (r.title + " " + r.cat + " " + r.key + " " + (e.note || "")).toLowerCase().includes(q);
    });

    const filterDefs = [
      { id: "all",       lbl: "All (" + counts.all + ")" },
      { id: "flagged",   lbl: "🚩 Flagged (" + counts.flagged + ")" },
      { id: "bugged",    lbl: "🐛 Bugged (" + counts.bugged + ")" },
      { id: "needswork", lbl: "⚠️ Needs Work (" + counts.needswork + ")" },
      { id: "modify",    lbl: "🛠️ Modify (" + counts.modify + ")" },
      { id: "uipolish",  lbl: "🎨 UI/Polish (" + counts.uipolish + ")" },
      { id: "redesign",  lbl: "🚧 Redesign (" + counts.redesign + ")" },
      { id: "idea",      lbl: "💡 Ideas (" + counts.idea + ")" },
      { id: "done",      lbl: "✅ Done (" + counts.done + ")" },
      { id: "custom",    lbl: "⭐ Custom (" + counts.custom + ")" }
    ];

    const rowsHtml = filtered.length ? filtered.map(r => {
      const e = getEntry(r.key);
      const sm = STATUS_MAP[e.status || ""] || STATUSES[0];
      const pr = e.prio ? PRIO_MAP[e.prio] : null;
      const hasNote = Boolean(e.note && e.note.trim());
      const noteSnippet = hasNote ? e.note.trim().replace(/\s+/g, " ").slice(0, 96) : "";
      const thumbHtml = r.artHtml
        ? '<div class="devt-thumb">' + r.artHtml + '</div>'
        : '<div class="devt-thumb is-ico">' + esc(r.ico) + '</div>';

      const statusSelectHtml =
        '<select class="devt-row-sel" style="--st-col:' + sm.col + '" data-devt-sel="row-status" data-k="' + esc(r.key) + '" aria-label="Status for ' + esc(r.title) + '">'
        + STATUSES.map(s => '<option value="' + s.id + '"' + (e.status === s.id ? ' selected' : '') + '>' + s.ico + ' ' + esc(s.short) + '</option>').join("")
        + '</select>';

      return '<div class="devt-row' + (e.status ? (' st-' + e.status) : '') + (r.isCustom ? ' is-custom' : '') + '" style="--st-col:' + sm.col + '">'
        + '<button type="button" class="devt-row-main" data-devt="open-note" data-k="' + esc(r.key) + '">'
          + thumbHtml
          + '<div class="devt-row-copy">'
            + '<div class="devt-row-top">'
              + '<b class="devt-row-title">' + esc(r.title) + '</b>'
              + (pr ? '<span class="devt-prio-tag p-' + pr.id + '">' + pr.ico + '</span>' : '')
              + (r.isCustom ? '<span class="devt-mod-tag cust">CUSTOM</span>' : (r.isModular ? '<span class="devt-mod-tag lazy">⚡ MOD</span>' : ''))
            + '</div>'
            + '<small class="devt-row-sub">' + esc(r.cat) + (noteSnippet ? (' · 📝 ' + esc(noteSnippet)) : '') + '</small>'
          + '</div>'
        + '</button>'
        + '<div class="devt-row-ctrls">'
          + statusSelectHtml
          + '<button type="button" class="devt-note-btn' + (hasNote ? ' has-note' : '') + '" data-devt="open-note" data-k="' + esc(r.key) + '" title="Open Notes">' + (hasNote ? '📝 Note' : '➕ Note') + '</button>'
        + '</div>'
      + '</div>';
    }).join("") : '<div class="devt-empty">No items match this filter. Tap <b>➕ Add Item</b> to create a custom tracker entry or clear your search.</div>';

    root.innerHTML =
      '<div class="devt-shell" role="dialog" aria-modal="true">'
        + '<div class="devt-top">'
          + '<div class="devt-head">'
            + '<div class="devt-head-l">'
              + '<span class="devt-badge-hidden">ADMIN ONLY</span>'
              + '<h2>🛠️ Dev Studio Roadmap</h2>'
            + '</div>'
            + '<div class="devt-head-r">'
              + '<button type="button" id="devt-sync-pill" class="devt-sync-pill dim" data-devt="sync-now" title="Tap to Save &amp; Sync across all devices">💾 Local</button>'
              + '<button type="button" class="devt-x" data-devt="close" aria-label="Close">✕</button>'
            + '</div>'
          + '</div>'
          + '<div class="devt-stats">'
            + '<div class="devt-stat"><b style="color:#f43f5e">' + counts.bugged + '</b><small>Bugged</small></div>'
            + '<div class="devt-stat"><b style="color:#f59e0b">' + counts.needswork + '</b><small>Needs Work</small></div>'
            + '<div class="devt-stat"><b style="color:#38bdf8">' + (counts.modify + counts.uipolish + counts.redesign) + '</b><small>Modify / UI</small></div>'
            + '<div class="devt-stat"><b style="color:#4ade80">' + counts.done + '</b><small>Done</small></div>'
          + '</div>'
          + '<div class="devt-toolbar">'
            + '<div class="devt-search-wrap">'
              + '<span>🔍</span>'
              + '<input id="devt-search" class="devt-search" type="search" autocomplete="off" value="' + esc(_query) + '" placeholder="Search games or notes…">'
              + (_query ? '<button type="button" class="devt-clr" data-devt="clear-q">✕</button>' : '')
            + '</div>'
            + '<button type="button" class="devt-btn primary" data-devt="toggle-add">' + (_addOpen ? '✕ Close' : '➕ Add Item') + '</button>'
          + '</div>'
          + '<div class="devt-filters">'
            + filterDefs.map(f => '<button type="button" class="devt-fchip' + (_filter === f.id ? ' on' : '') + '" data-devt="filter" data-v="' + f.id + '">' + esc(f.lbl) + '</button>').join("")
          + '</div>'
        + '</div>'
        + '<div class="devt-list-scroll">'
          + renderAddForm()
          + '<div class="devt-list">' + rowsHtml + '</div>'
        + '</div>'
        + '<div class="devt-footer">'
          + '<button type="button" class="devt-btn sync" data-devt="sync-now">☁️ Save &amp; Sync</button>'
          + '<button type="button" class="devt-btn gold" data-devt="copy-md">📋 Copy</button>'
          + '<button type="button" class="devt-btn ghost" data-devt="export-json" title="Export JSON">⬇️</button>'
          + '<button type="button" class="devt-btn ghost" data-devt="import-json" title="Import JSON">⬆️</button>'
          + '<input id="devt-import-file" type="file" accept="application/json,.json" style="display:none">'
        + '</div>'
        + renderNoteDrawer(allRows)
      + '</div>';

    updateSyncBadge();

    if(preserveScroll && prevListScroll){
      const sc = root.querySelector(".devt-list-scroll");
      if(sc) sc.scrollTop = prevListScroll;
    }
    if(prevFocusId && ["devt-search", "devt-note-txt", "devt-cust-title", "devt-cust-ico", "devt-cust-note", "devt-ed-ctitle", "devt-ed-cico"].includes(prevFocusId)){
      const fe = document.getElementById(prevFocusId);
      if(fe){
        fe.focus();
        if(typeof prevSelStart === "number"){
          try { fe.setSelectionRange(prevSelStart, prevSelStart); } catch(_){}
        }
      }
    }
  }

  function open(){
    if(!global.CHIF?.auth?.isAdmin?.()){
      global.CHIF?.fx?.toast?.("Admin sign-in required.", 1800);
      return false;
    }
    _open = true;
    _editKey = "";
    _addOpen = false;
    render(false);
    pullFromCloud();
    try { global.CHIF_SFX?.play?.("modal"); } catch(_){}
    return true;
  }

  function close(){
    _open = false;
    _editKey = "";
    _addOpen = false;
    render(false);
  }

  // --- Wire 100% onto Phase 5 O(1) CHIF.input Delegated Dispatcher! ---
  function bindInput(){
    if(!global.CHIF?.input) return;

    global.CHIF.input.onClick(["data-devt"], async e => {
      const btn = e.target.closest("[data-devt]");
      if(!btn) return;
      const act = btn.dataset.devt;
      if(act === "ed-close" && btn.classList.contains("devt-ed-ov") && e.target !== btn) return;
      e.preventDefault();
      e.stopImmediatePropagation();

      if(act === "open-studio"){ open(); return; }
      if(act === "sync-now"){ await pushToCloudNow(true); return; }
      if(act === "close"){ close(); return; }
      if(act === "clear-q"){ _query = ""; render(false); return; }
      if(act === "filter"){ _filter = btn.dataset.v || "all"; render(false); return; }
      if(act === "toggle-add"){ _addOpen = !_addOpen; render(true); return; }
      if(act === "add-em"){ _addDraft.ico = btn.dataset.v || "✨"; render(true); return; }

      if(act === "add-submit"){
        const title = String(document.getElementById("devt-cust-title")?.value || _addDraft.title || "").trim().slice(0, 80);
        if(!title){
          global.CHIF?.fx?.toast?.("Enter a title for your custom item.", 1800);
          return;
        }
        const ico = String(document.getElementById("devt-cust-ico")?.value || _addDraft.ico || "✨").trim().slice(0, 8) || "✨";
        const note = String(document.getElementById("devt-cust-note")?.value || _addDraft.note || "").slice(0, 6000);
        const id = "custom_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 5);
        _data.custom.unshift({ id, title, ico, cat: _addDraft.cat || "Custom Feature", createdAt: Date.now() });
        patchEntry(id, { status: _addDraft.status || "", prio: _addDraft.prio || "", note }, true);
        _addDraft = { ico: "✨", title: "", cat: "Custom Feature", status: "modify", prio: "", note: "" };
        _addOpen = false;
        global.CHIF?.fx?.toast?.("✨ Added \"" + title + "\" to Dev Tracker!", 1800);
        render(true);
        return;
      }

      if(act === "open-note"){
        _editKey = btn.dataset.k || "";
        render(true);
        return;
      }

      if(act === "ed-close" || act === "ed-save"){
        if(_editKey){
          const txtEl = document.getElementById("devt-note-txt");
          if(txtEl) patchEntry(_editKey, { note: txtEl.value }, true);
        }
        _editKey = "";
        if(act === "ed-save") global.CHIF?.fx?.toast?.("💾 Saved dev note!", 1400);
        render(true);
        return;
      }

      if(act === "ed-status" && _editKey){
        patchEntry(_editKey, { status: btn.dataset.v || "" }, true);
        render(true);
        return;
      }

      if(act === "ed-prio" && _editKey){
        patchEntry(_editKey, { prio: btn.dataset.v || "" }, true);
        render(true);
        return;
      }

      if(act === "ed-check" && _editKey){
        const cid = btn.dataset.v || "";
        const cur = getEntry(_editKey);
        const nextChecks = { ...(cur.checks || {}), [cid]: !(cur.checks && cur.checks[cid]) };
        patchEntry(_editKey, { checks: nextChecks }, true);
        render(true);
        return;
      }

      if(act === "ed-stamp" && _editKey){
        const ta = document.getElementById("devt-note-txt");
        if(ta){
          const stamp = "[" + new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" }) + "] ";
          const cur = ta.value;
          const next = (cur && !cur.endsWith("\n")) ? (cur + "\n" + stamp) : (cur + stamp);
          ta.value = next;
          patchEntry(_editKey, { note: next }, false);
          ta.focus();
          ta.setSelectionRange(next.length, next.length);
        }
        return;
      }

      if(act === "del-custom"){
        const k = btn.dataset.k || _editKey;
        const item = _data.custom.find(c => c.id === k);
        if(!item) return;
        const ok = await global.CHIF.ui.confirm("Delete custom tracker item \"" + item.title + "\" and its notes?", { title: "Delete Custom Item?", okText: "Delete", tone: "danger" });
        if(!ok) return;
        _data.custom = _data.custom.filter(c => c.id !== k);
        delete _data.items[k];
        if(_editKey === k) _editKey = "";
        scheduleCloudPush(true);
        global.CHIF?.fx?.toast?.("🗑️ Deleted \"" + item.title + "\"", 1600);
        render(true);
        return;
      }

      if(act === "launch-game"){
        const k = btn.dataset.k || "";
        if(!k) return;
        close();
        try {
          const admClose = document.querySelector('[data-adm="close"]');
          if(admClose) admClose.click();
        } catch(_){}
        if(global.CHIF?.nav?.go) global.CHIF.nav.go(k);
        return;
      }

      if(act === "copy-md"){
        const md = buildSummaryMarkdown();
        try {
          await navigator.clipboard.writeText(md);
          global.CHIF?.fx?.toast?.("📋 Copied Markdown summary to clipboard!", 2000);
        } catch(_){
          const ta = document.createElement("textarea");
          ta.value = md;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
          global.CHIF?.fx?.toast?.("📋 Copied Markdown summary!", 2000);
        }
        return;
      }

      if(act === "export-json"){
        const blob = new Blob([JSON.stringify({ app: "CHIFCHAF_DEV_TRACKER", version: 1, exportedAt: Date.now(), ..._data }, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "chifchaf-dev-tracker-" + new Date().toISOString().slice(0, 10) + ".json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        global.CHIF?.fx?.toast?.("⬇️ Exported Dev Tracker JSON!", 1800);
        return;
      }

      if(act === "import-json"){
        document.getElementById("devt-import-file")?.click();
        return;
      }
    }, true);

    global.CHIF.input.onInput(["#devt-search", "#devt-note-txt", "#devt-cust-title", "#devt-cust-ico", "#devt-cust-note", "#devt-ed-ctitle", "#devt-ed-cico"], e => {
      const t = e.target;
      if(!t) return;
      if(t.id === "devt-search"){
        _query = t.value;
        render(false);
        return;
      }
      if(t.id === "devt-note-txt" && _editKey){
        patchEntry(_editKey, { note: t.value }, false);
        return;
      }
      if(t.id === "devt-cust-title"){ _addDraft.title = t.value; return; }
      if(t.id === "devt-cust-ico"){ _addDraft.ico = t.value; return; }
      if(t.id === "devt-cust-note"){ _addDraft.note = t.value; return; }
      if(t.id === "devt-ed-ctitle" && _editKey){
        const c = _data.custom.find(x => x.id === _editKey);
        if(c){ c.title = t.value.slice(0, 80); scheduleCloudPush(false); }
        return;
      }
      if(t.id === "devt-ed-cico" && _editKey){
        const c = _data.custom.find(x => x.id === _editKey);
        if(c){ c.ico = t.value.slice(0, 8) || "✨"; scheduleCloudPush(false); }
        return;
      }
    }, true);

    global.CHIF.input.onChange(["data-devt-sel", "#devt-import-file"], async e => {
      const t = e.target;
      if(!t) return;
      if(t.id === "devt-import-file"){
        const f = t.files && t.files[0];
        t.value = "";
        if(!f) return;
        try {
          const parsed = JSON.parse(await f.text());
          const ok = await global.CHIF.ui.confirm("Merge imported Dev Tracker notes & custom items into your studio list?", { title: "Import Dev Tracker?", okText: "Import", tone: "accent" });
          if(!ok) return;
          mergeCloud(parsed);
          await pushToCloudNow();
          global.CHIF?.fx?.toast?.("⬆️ Imported & synced Dev Tracker!", 2000);
          render(false);
        } catch(err){
          global.CHIF?.fx?.toast?.("Invalid JSON file: " + (err?.message || err), 2400);
        }
        return;
      }
      const selType = t.dataset?.devtSel;
      if(selType === "row-status"){
        const k = t.dataset.k || "";
        if(k){
          patchEntry(k, { status: t.value || "" }, true);
          render(true);
        }
        return;
      }
      if(selType === "add-cat"){ _addDraft.cat = t.value || "Custom Feature"; return; }
      if(selType === "add-status"){ _addDraft.status = t.value || ""; return; }
      if(selType === "ed-ccat" && _editKey){
        const c = _data.custom.find(x => x.id === _editKey);
        if(c){ c.cat = t.value || "Custom Feature"; scheduleCloudPush(true); }
        return;
      }
    }, true);
  }

  bindInput();

  const devTrackerApi = {
    open,
    close,
    syncNow: (manual) => pushToCloudNow(Boolean(manual)),
    pullNow: () => pullFromCloud(),
    isOpen: () => _open,
    stats(){
      const items = Object.values(_data.items || {});
      return {
        open: _open,
        syncState: _syncState,
        flaggedCount: items.length,
        customCount: _data.custom.length,
        bugged: items.filter(x => x.status === "bugged").length,
        needsWork: items.filter(x => x.status === "needswork").length,
        modify: items.filter(x => x.status === "modify").length,
        done: items.filter(x => x.status === "done").length
      };
    }
  };

  if(global.CHIF){
    global.CHIF.devTracker = devTrackerApi;
  } else {
    global.CHIF = { devTracker: devTrackerApi };
  }
})(typeof window !== "undefined" ? window : globalThis);
