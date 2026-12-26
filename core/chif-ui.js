/* ============================================================================
   CHIFCHAF Base OS — Glassy Dialog & Confirm Engine (Phase 4.5A · v233a)
   Replaces ugly browser confirm()/alert() with smooth centered dark-glass modals
   Exposes:
     - CHIF.ui.confirm(message, opts?) -> Promise<boolean>
     - CHIF.ui.alert(message, opts?)   -> Promise<void>
     - CHIF.ui.close(result?)
   ============================================================================ */
(function(global){
  "use strict";

  let _active = null;
  const _queue = [];
  const FALLBACK_ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\x22": "&quot;" };
  const FALLBACK_ESC_RE = new RegExp("[&<>\x22]", "g");

  function escHtml(v){
    if(global.CHIF?.utils?.esc) return global.CHIF.utils.esc(v);
    return String(v == null ? "" : v).replace(FALLBACK_ESC_RE, c => FALLBACK_ESC_MAP[c]);
  }

  function inferMeta(rawMsg, opts){
    const o = (opts && typeof opts === "object") ? opts : {};
    const msg = String(rawMsg || "Are you sure?");
    const low = msg.toLowerCase();

    let icon = o.icon || "❓";
    let title = o.title || "Confirm Action";
    let okText = o.okText || "Confirm";
    let cancelText = o.cancelText || "Cancel";
    let tone = o.tone || "accent"; // "danger" | "warn" | "accent"
    let badge = o.badge || "";

    if(!o.title){
      if(low.includes("for everyone") || low.includes("for both players") || low.includes("leaving as host") || low.includes("close the room")){
        icon = "🚪";
        title = "Close Room for Everyone?";
        okText = o.okText || "Close Room";
        cancelText = o.cancelText || "Stay";
        tone = "danger";
        badge = "HOST ACTION";
      } else if(low.includes("permanently delete") || low.includes("wipe") || low.includes("factory default") || low.includes("permanently reset")){
        icon = "⚠️";
        title = "Permanent Action";
        okText = o.okText || "Yes, Continue";
        cancelText = o.cancelText || "Cancel";
        tone = "danger";
        badge = "CANNOT BE UNDONE";
      } else if(low.includes("reset") || low.includes("remove") || low.includes("clear all") || low.includes("take off")){
        icon = "🗑️";
        title = "Confirm Reset";
        okText = o.okText || "Confirm";
        cancelText = o.cancelText || "Cancel";
        tone = "danger";
      } else if(low.includes("leave") || low.includes("exit") || low.includes("end this") || low.includes("end the")){
        icon = "👋";
        title = low.includes("room") || low.includes("table") ? "Leave Room?" : "Leave Match?";
        okText = o.okText || "Leave";
        cancelText = o.cancelText || "Stay";
        tone = "warn";
      } else if(low.includes("resign") || low.includes("bankruptcy") || low.includes("give up") || low.includes("accuse") || low.includes("reveal yourself")){
        icon = "⚡";
        title = "Are You Sure?";
        okText = o.okText || "Confirm";
        cancelText = o.cancelText || "Cancel";
        tone = "warn";
      } else if(low.includes("restore") || low.includes("replace") || low.includes("rename") || low.includes("shuffle") || low.includes("deal a fresh") || low.includes("restart")){
        icon = "✨";
        title = "Confirm Change";
        okText = o.okText || "Continue";
        cancelText = o.cancelText || "Cancel";
        tone = "accent";
      }
    }

    return { msg, icon, title, okText, cancelText, tone, badge };
  }

  function nextFromQueue(){
    if(_active || !_queue.length) return;
    const item = _queue.shift();
    _active = item;
    renderDialog(item);
  }

  function renderDialog(item){
    let root = document.getElementById("chif-dialog-root");
    if(!root){
      root = document.createElement("div");
      root.id = "chif-dialog-root";
      document.body.appendChild(root);
    }
    const m = item.meta;
    const isAlert = item.kind === "alert";
    const bodyHtml = escHtml(m.msg).split("\n").join("<br>");

    root.innerHTML =
      '<div class="chif-dlg-ov" data-chifdlg="backdrop">'
        + '<div class="chif-dlg-box tone-' + escHtml(m.tone) + '" role="alertdialog" aria-modal="true">'
          + (m.badge ? '<span class="chif-dlg-badge">' + escHtml(m.badge) + '</span>' : '')
          + '<div class="chif-dlg-ico">' + m.icon + '</div>'
          + '<h3 class="chif-dlg-title">' + escHtml(m.title) + '</h3>'
          + '<p class="chif-dlg-msg">' + bodyHtml + '</p>'
          + '<div class="chif-dlg-acts">'
            + (!isAlert ? '<button type="button" class="chif-dlg-btn cancel" data-chifdlg="cancel">' + escHtml(m.cancelText) + '</button>' : '')
            + '<button type="button" class="chif-dlg-btn ok tone-' + escHtml(m.tone) + '" data-chifdlg="ok">' + escHtml(m.okText) + '</button>'
          + '</div>'
        + '</div>'
      + '</div>';

    try { global.CHIF_SFX?.play?.("modal"); } catch(_){}
    setTimeout(() => {
      const focusEl = root.querySelector(isAlert ? '[data-chifdlg="ok"]' : '[data-chifdlg="cancel"]');
      try { focusEl?.focus(); } catch(_){}
    }, 30);
  }

  function finishActive(result){
    const cur = _active;
    if(!cur) return;
    _active = null;
    const root = document.getElementById("chif-dialog-root");
    if(root) root.remove();
    try { cur.resolve(result); } catch(_){}
    if(_queue.length) setTimeout(nextFromQueue, 16);
  }

  function confirmDialog(message, opts){
    return new Promise(resolve => {
      const meta = inferMeta(message, opts);
      _queue.push({ kind: "confirm", meta, resolve });
      nextFromQueue();
    });
  }

  function alertDialog(message, opts){
    return new Promise(resolve => {
      const o = { ...(opts || {}), okText: opts?.okText || "OK" };
      const meta = inferMeta(message, o);
      _queue.push({ kind: "alert", meta, resolve: () => resolve() });
      nextFromQueue();
    });
  }

  global.CHIF.input.onClick(["data-chifdlg"], e => {
    if(!_active) return;
    const hit = e.target.closest("[data-chifdlg]");
    if(!hit) return;
    const act = hit.dataset.chifdlg;
    if(act === "backdrop" && e.target !== hit) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if(act === "ok"){
      try { global.CHIF_SFX?.play?.("click"); } catch(_){}
      finishActive(true);
    } else {
      try { global.CHIF_SFX?.play?.("soft"); } catch(_){}
      finishActive(false);
    }
  }, { capture: true, priority: true });

  document.addEventListener("keydown", e => {
    if(!_active) return;
    if(e.key === "Escape"){
      e.preventDefault(); e.stopImmediatePropagation();
      finishActive(false);
    } else if(e.key === "Enter"){
      const activeTag = document.activeElement?.dataset?.chifdlg;
      e.preventDefault(); e.stopImmediatePropagation();
      finishActive(activeTag === "cancel" ? false : true);
    }
  }, true);

  const uiApi = {
    confirm: confirmDialog,
    alert: alertDialog,
    close: finishActive,
    isOpen: () => Boolean(_active)
  };

  if(global.CHIF){
    global.CHIF.ui = uiApi;
  } else {
    global.CHIF = { ui: uiApi };
  }
})(typeof window !== "undefined" ? window : globalThis);
