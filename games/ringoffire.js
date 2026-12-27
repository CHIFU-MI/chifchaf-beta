/* ============================================================================
   CHIFCHAF Lazy Game Module — ringoffire (Phase 14 · v242)
   Loaded on demand via CHIF.loader.load('ringoffire')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, BUILD,
    app, esc, BG_GAMES, BG_GAME_LIST, CG_RANKS, CHIF_AVATARS, CHIF_CHAT_ROOT, CHIF_HM_FA,
    CHIF_HM_FR, ChifChat, UNO_AV_COLORS, admGetVisibleSectionItems, admRenderHubButtonsHtml, admRenderModal, bgChessRankRows, bgClearAnim,
    bgEnsureRanksSync, bgEsc, bgGameMeta, bgMain, bgRankKey, bgRankRows, bgRecordWin, bgSaveLocalRanks,
    bgStopAi, cahStopAll, catApplyHomeUi, catShowToast, cgBuildDeck, cgCardRank, cgCardSuit, cgFlushFlights,
    cgHideRemoteDragDom, cgQueueFlight, cgStop, cgSyncRemoteDragDom, chEloTitle, chifAcctAddCoins, chifAcctPersist, chifActivePlayersMap,
    chifApplyGameModeClasses, chifAvatarDataUrl, chifAwardMatchCoins, chifCoinSvg, chifCountLabel, chifFailoverCancel, chifFailoverRun, chifGetEcon,
    chifGetPackCost, chifGmFabHtml, chifGmRenderMenuModal, chifIsFamilySafe, chifIsPermErr, chifIsTvDevice, chifLaunchGameKey, chifMergeLocalClaims,
    chifNormId, chifNovaHubHeroHtml, chifPreferTranslated, chifPushPresenceNow, chifQrLobbyCardHtml, chifRewardFromB20, chifRewardFromIndexedScores, chifRewardFromMafia,
    chifRewardFromScoreMap, chifRewardFromScores, chifSaveLocalAcct, chifSaveLocalClaims, chifSetGameOrient, chifShowFamilyBlockedToast, chifSmartDirectJoin, chifStatsTrackRoom,
    chifTr, chifUidJitterMs, clearSession, doStopAll, ek2TriggerFx, ekShuf, ekStopAll, ekUid,
    fsButtonsHtml, fsEnter, fsExit, getProfile, indStopAll, jhStopAll, profileFieldHtml, qgAwardLocalQuickGame,
    queueDraw, renderToApp, rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence,
    trFinishPillHtml, trSeatOppositeOrder, trTeamNumOf, trTeamPillHtml, tvGroupSeats, tvLiveToggleBtnHtml, tvLobbyControlsHtml, tvPartyApplyClasses,
    tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml, tvPartySlotCardHtml, tvPartyTopbarHtml, tvResolveSides, uiOpenHub,
    unoNextActiveIdx
  } = H;

let rofSyncErr=false;
// RING OF FIRE (OFFLINE & ONLINE): 52-card circular ring around the King's Cup, pop-out card rule prompts, optional seating order with suspenseful starter + clockwise/anti-clockwise reveal, live Question/Thumb/Rule/Mate holders, Kings counter & 4th-King drink reveal.
const ROF_RULES={
  A:{title:"Waterfall",emoji:"🌊",important:true,desc:"Everyone starts drinking at the same time! You can’t stop until the person before you stops — starting with the drawer."},
  2:{title:"You",emoji:"👉",desc:"Pick anyone at the table to take a drink!"},
  3:{title:"Me",emoji:"🫵",desc:"Take a drink yourself!"},
  4:{title:"Girls",emoji:"💃",desc:"All girls take a drink!"},
  5:{title:"Thumb Master",emoji:"👍",important:true,power:"thumb",desc:"You’re the Thumb Master! Place your thumb on the table edge anytime — the last person to notice and copy you drinks. Holds until the next 5 is drawn."},
  6:{title:"Guys",emoji:"🕺",desc:"All guys take a drink!"},
  7:{title:"Heaven",emoji:"☝️",important:true,desc:"Point to the sky right now! The last person to raise their hand takes a drink."},
  8:{title:"Mate",emoji:"🤝",important:true,power:"mate",desc:"Pick a drinking mate! Whenever you drink, they have to drink too — until the next 8 is drawn."},
  9:{title:"Rhyme",emoji:"🎤",desc:"Say a word and go round the circle saying words that rhyme. First person to hesitate or repeat drinks!"},
  10:{title:"Categories",emoji:"🗂️",desc:"Pick a category (e.g. car brands, crisps, movies). Go round naming items — first to hesitate or repeat drinks!"},
  J:{title:"Make a Rule",emoji:"📜",important:true,power:"rule",desc:"Make up a new rule everyone must follow (e.g. no saying names, drink with your left hand). Break the rule = drink!"},
  Q:{title:"Question Master",emoji:"❓",important:true,power:"question",desc:"You’re the Question Master! Anyone who answers a question you ask has to drink. Holds until the next Queen is drawn."},
  K:{title:"King’s Cup",emoji:"👑",important:true,desc:"Pour some of your drink into the middle cup! Whoever draws the 4th and final King must drink the whole middle cup!"}
};
const ROF_IMPORTANT_RANKS=["K","Q","5","J","A","8","7"];
let rofScreen="",rofErr="",rofRoom="",rofHost=false,rofMeta={},rofState={},rofPlayers={},rofJoinCode="",rofRulesOpen=false,rofBusy=false,rofUn=[],rofProcessingSeq=0,rofLastAction=null,rofRuleDraft="",rofMateDraft="",rofLocalHideDrawTs=0;
let rofIntroTimer=null,rofIntroStartedId=0,rofIntroRevealedId=0,rofIntroDismissedId=0;
// Offline Ring of Fire local state
let rofOff=null;
const rofR=p=>ref(db,"rooms/"+rofRoom+"/"+p),rofEsc=s=>esc(s);
const rofIds=()=>Object.keys(rofPlayers).sort((a,b)=>(rofPlayers[a]?.joined||0)-(rofPlayers[b]?.joined||0));
const rofName=id=>(rofPlayers[id]&&rofPlayers[id].name)||"Player";
function rofOrderedIds(){
  const joined=rofIds();
  if(!rofMeta.seatingOrder)return joined;
  const saved=Array.isArray(rofMeta.seatOrder)?rofMeta.seatOrder:[];
  const valid=saved.filter(id=>rofPlayers[id]);
  const missing=joined.filter(id=>!valid.includes(id));
  return [...valid,...missing];
}
function rofEmptyRankCounts(){return Object.fromEntries(CG_RANKS.map(r=>[r,4]))}
function rofRemainingCounts(pickedCards){
  const left=rofEmptyRankCounts();
  (pickedCards||[]).forEach(c=>{const r=cgCardRank(c);if(r in left)left[r]=Math.max(0,left[r]-1)});
  return left;
}
function rofStopIntro(){if(rofIntroTimer){clearTimeout(rofIntroTimer);rofIntroTimer=null}}
function rofResetIntro(){rofStopIntro();rofIntroStartedId=0;rofIntroRevealedId=0;rofIntroDismissedId=0}
function rofStop(){rofResetIntro();rofUn.forEach(f=>f&&f());if(rofUn.action)rofUn.action();rofUn=[];rofProcessingSeq=0;rofLastAction=null}
function rofMain(){clearSession();stopPresence();rofStop();rofRoom="";rofHost=false;rofMeta={};rofState={};rofPlayers={};rofRulesOpen=false;rofRuleDraft="";rofMateDraft="";rofLocalHideDrawTs=0;rofOff=null;rofScreen="";rofErr="";CHIF.nav.goHome()}
function rofHomeCards(){
  if(!app.querySelector("h1"))return;
  const grid=app.querySelector(".game-grid");
  if(!app.querySelector('[data-rofhome]')){
    const b=document.createElement("button");
    b.className="card game-tile rof-tile";
    b.dataset.rofhome="hub";
    b.innerHTML='<span class="tile-icon">🔥</span><span class="tile-copy"><b>Ring of Fire</b><small>Draw cards from the ring, follow every rule, and dodge the 4th King — 1 phone or online.</small></span><span class="tile-tag">PASS &amp; PLAY · ONLINE</span><span class="tile-arrow">↗</span>';
    const old=app.querySelector(".rof-offline-placeholder");
    old?old.replaceWith(b):grid?grid.appendChild(b):app.appendChild(b);
  }
}
/* Phase 5: Classic Grid rofHomeCards observer removed */
function rofNewOfflineGame(){
  rofOff={
    deck:cgBuildDeck(1),
    picked:{},
    drawnList:[],
    kingsDrawn:0,
    fourthKingDone:false,
    modal:null,
    finished:false,
    dealId:Date.now()
  };
}
function rofStartIntro(dealId,order,starterUid,direction){
  rofStopIntro();
  rofIntroStartedId=dealId;
  rofIntroRevealedId=0;
  rofIntroDismissedId=0;
  const list=order.length?order:[starterUid].filter(Boolean);
  const delays=[65,65,70,75,85,95,105,120,135,155,180,210,250,305,375];
  let step=0,pIdx=Math.random()*Math.max(1,list.length)|0,dirFlip=Math.random()<0.5?1:-1;
  const run=()=>{
    rofIntroTimer=null;
    const drawn=Array.isArray(rofState.drawnCards)?rofState.drawnCards.length:0;
    if(!rofRoom||rofScreen!=="game"||+rofState.dealId!==dealId||drawn>0||rofState.activeDraw){
      return;
    }
    if(step>=delays.length){
      rofIntroRevealedId=dealId;
      window.CHIF_SFX.play("reveal");
      if(navigator.vibrate)try{navigator.vibrate([45,35,95])}catch(_){}
      queueDraw("rof",rofRender);
      return;
    }
    if(list.length>1){
      pIdx=(pIdx+1)%list.length;
      if(step===delays.length-1&&list[pIdx]===starterUid)pIdx=(pIdx+1)%list.length;
    }
    dirFlip=-dirFlip;
    window.CHIF_SFX.play("diceTick");
    const pid=list[pIdx]||starterUid;
    const avEl=document.getElementById("rof-spin-av");
    const nmEl=document.getElementById("rof-spin-name");
    const drEl=document.getElementById("rof-spin-dir");
    if(avEl&&rofPlayers[pid]?.photo)avEl.src=rofPlayers[pid].photo;
    if(nmEl)nmEl.textContent=rofName(pid);
    if(drEl){
      drEl.textContent=dirFlip===1?"↻ CLOCKWISE":"↺ ANTI-CLOCKWISE";
      drEl.className="rof-dir-pill "+(dirFlip===1?"cw":"ccw");
    }
    if(step>=delays.length-5&&navigator.vibrate)try{navigator.vibrate(12)}catch(_){}
    const wait=delays[step++];
    rofIntroTimer=setTimeout(run,wait);
  };
  rofIntroTimer=setTimeout(run,80);
}
function rofIntroModalHtml(order){
  const dId=+rofState.dealId||0;
  const starterUid=rofState.turnUid||order[0]||"";
  const dir=rofState.direction===-1?-1:1;
  const isCw=dir===1;
  if(rofIntroRevealedId!==dId){
    const initUid=order[0]||starterUid;
    return '<div class="rof-pop-modal"><div class="rof-pop-box rof-intro-box spinning" id="rof-intro-spin" data-anim-key="rof-spin:'+dId+'">'
      +'<span class="rof-rule-kicker">🔥 SETTING THE CIRCLE 🔥</span>'
      +'<h2 style="font-size:21px;margin:4px 0 8px">Who goes first &amp; which way?</h2>'
      +'<div class="rof-spin-ring"><img id="rof-spin-av" src="'+rofEsc(rofPlayers[initUid]?.photo||"")+'" alt=""></div>'
      +'<div class="rof-intro-name" id="rof-spin-name">'+rofEsc(rofName(initUid))+'</div>'
      +'<div><span class="rof-dir-pill cw" id="rof-spin-dir">↻ CLOCKWISE</span></div>'
      +'<p class="idg-small" style="margin:12px 0 0">Locking in starter &amp; direction…</p>'
      +'</div></div>';
  }
  const sIdx=Math.max(0,order.indexOf(starterUid));
  const previewSeq=[];
  if(order.length>1){
    const maxShow=Math.min(order.length,4);
    for(let k=0;k<maxShow;k++){
      previewSeq.push(order[(sIdx+k*dir+order.length*4)%order.length]);
    }
  }
  const previewHtml=previewSeq.length>1
    ? '<div class="rof-order-preview">'+previewSeq.map((id,idx)=>(idx===0?'<b>'+rofEsc(rofName(id))+'</b>':'<span>'+rofEsc(rofName(id))+'</span>')).join('<span class="rof-order-arrow">→</span>')+(order.length>4?'<span class="rof-order-arrow">→ …</span>':'<span class="rof-order-arrow">↻</span>')+'</div>'
    : '';
  const iStart=starterUid===H.uid;
  return '<div class="rof-pop-modal"><div class="rof-pop-box rof-intro-box revealed" data-anim-key="rof-rev:'+dId+'">'
    +'<span class="rof-rule-kicker">🔥 CIRCLE LOCKED IN 🔥</span>'
    +'<div class="rof-spin-ring"><img src="'+rofEsc(rofPlayers[starterUid]?.photo||"")+'" alt=""></div>'
    +'<div class="rof-intro-name">'+(iStart?'⭐ YOU GO FIRST!':rofEsc(rofName(starterUid))+' goes first!')+'</div>'
    +'<div class="rof-dir-hero '+(isCw?'cw':'ccw')+'"><span class="rof-dir-ico">'+(isCw?'↻':'↺')+'</span><span>'+(isCw?'GOING CLOCKWISE':'GOING ANTI-CLOCKWISE')+'</span></div>'
    +previewHtml
    +'<button class="btn" data-rof="dismiss-intro">'+(iStart?'Pick the first card 🔥':'Let’s play! 🔥')+'</button>'
    +'</div></div>';
}
function rofRulesModalHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    return '<div class="idg-modal" data-rof="rules-close" data-i18n-skip="1"><div class="idg-modal-box">'
      +'<div class="row"><h2>🔥 قوانین حلقه آتش (جام شاه)</h2><button type="button" class="chip" data-rof="rules-close">بستن</button></div>'
      +'<p class="idg-small" style="margin:6px 0 10px">به نوبت از حلقه دورِ جام شاه یک کارت بکشید و قانون آن کارت را اجرا کنید. مراقب چهارمین شاه باشید!</p>'
      +Object.entries(ROF_RULES).map(([k,r])=>'<div class="rof-rule-list-row"><div class="rof-rule-badge">'+k+'</div><div><b>'+r.emoji+' '+chifTr(r.title)+'</b><small>'+chifTr(r.desc)+'</small></div></div>').join("")
      +'</div></div>';
  }
  return '<div class="idg-modal" data-rof="rules-close"><div class="idg-modal-box"><div class="row"><h2>📖 Ring of Fire Rules</h2><button class="chip" data-rof="rules-close">Close</button></div>'
    +CG_RANKS.map(r=>{const info=ROF_RULES[r];return '<div class="rof-rule-list-row"><span class="rof-rule-badge">'+r+'</span><div><b>'+info.emoji+' '+rofEsc(info.title)+'</b><small>'+rofEsc(info.desc)+'</small></div></div>'}).join('')
    +'</div></div>';
}
function rofTrackerHtml(leftCounts,kingsDrawn,cardsLeft){
  const pills=ROF_IMPORTANT_RANKS.map(r=>{
    const n=leftCounts[r]??0;
    const lbl=r==="K"?"👑 Kings":r==="Q"?"❓ Queens":r==="5"?"👍 5s (Thumb)":r==="J"?"📜 Jacks (Rule)":r==="A"?"🌊 Aces":r==="8"?"🤝 8s (Mate)":"☝️ 7s (Heaven)";
    return '<span class="rof-track-pill '+(r==="K"?"king ":"")+(n===0?"done":"")+'">'+lbl+': '+n+'/4</span>';
  }).join('');
  const allRanks='<div class="rof-all-ranks">'+CG_RANKS.map(r=>{
    const n=leftCounts[r]??0;
    return '<div class="rof-rank-cell '+(n===0?"zero":"")+'"><span>'+r+'</span><span>'+n+'/4</span></div>';
  }).join('')+'</div>';
  return '<div class="sec"><h3><span>Cards left in the ring</span><span>'+cardsLeft+' / 52 · 👑 '+kingsDrawn+'/4 Kings</span></h3>'
    +'<div class="rof-track-grid">'+pills+'</div>'
    +'<details class="b-category" style="margin:10px 0 0;padding:8px 10px"><summary style="font-size:13px">View all cards remaining (A–K)</summary>'+allRanks+'</details>'
    +'</div>';
}
function rofRingHtml(pickedMap,canPick,kingsDrawn,cardsLeft,dir=1){
  const fillPct=Math.min(100,kingsDrawn*25);
  const slots=Array.from({length:52},(_,i)=>{
    const ang=((i/52)*360).toFixed(2)+"deg";
    const isPicked=Boolean(pickedMap&&pickedMap[i]);
    return '<button type="button" class="rof-slot '+(isPicked?'picked ':(canPick?'can-pick ':''))+'" style="--ang:'+ang+'" data-rof="pick" data-slot="'+i+'" '+(isPicked||!canPick?'disabled':'')+' aria-label="Card '+(i+1)+'"></button>';
  }).join('');
  return '<div class="rof-arena"><div class="rof-ring-glow '+(dir===-1?'ccw':'')+'"></div>'+slots
    +'<div class="rof-cup-core">'
    +'<div class="rof-cup-glass"><div class="rof-cup-fill '+(kingsDrawn>=4?'full':'')+'" style="height:'+fillPct+'%"></div><div class="rof-cup-crown">'+(kingsDrawn>=4?'🍺':'👑')+'</div></div>'
    +'<div class="rof-cup-kings">'+(kingsDrawn>=4?'4/4 KINGS!':kingsDrawn+'/4 KINGS')+'</div>'
    +'<div class="rof-cup-left">'+cardsLeft+' left</div>'
    +'</div></div>';
}
function rofBigCardHtml(cardCode,isKing,animKey){
  const r=cgCardRank(cardCode),st=cgCardSuit(cardCode);
  return '<div class="rof-big-card-stage"><div class="rof-big-card" data-anim-key="'+rofEsc(animKey)+'">'
    +'<div class="rof-big-face rof-big-front">🔥</div>'
    +'<div class="rof-big-face rof-big-back '+(st.r?'red ':'')+(isKing?'king-card':'')+'">'
    +'<div class="rof-big-corner"><span>'+rofEsc(r)+'</span><span style="font-size:15px">'+st.s+'</span></div>'
    +'<div class="rof-big-suit-mid">'+st.s+'</div>'
    +'<div class="rof-big-corner bot"><span>'+rofEsc(r)+'</span><span style="font-size:15px">'+st.s+'</span></div>'
    +'</div></div></div>';
}
function rofPopModalHtml(draw,isOnline){
  if(!draw||!draw.card)return "";
  const rank=cgCardRank(draw.card),info=ROF_RULES[rank]||{title:rank,emoji:"🃏",desc:""};
  const isKing=rank==="K",isFinalKing=Boolean(draw.isFinalKing);
  const drawerUid=draw.byUid||"",drawer=isOnline?rofPlayers[drawerUid]:null;
  const iDrew=isOnline&&drawerUid===H.uid,canAdvance=!isOnline||iDrew||rofHost;
  const drawerBar=isOnline
    ? '<div class="rof-drawer-bar">'+(drawer?.photo?'<img src="'+rofEsc(drawer.photo)+'" alt="">':'')+'<b>'+rofEsc(rofName(drawerUid))+' drew '+rofEsc(rank)+cgCardSuit(draw.card).s+'</b></div>'
    : '<div class="rof-drawer-bar"><b>Card #'+draw.drawNo+' of 52</b></div>';
  if(isFinalKing){
    const cardsLeft=Math.max(0,+draw.cardsLeftAfter||0);
    const victimHtml=isOnline
      ? '<div class="rof-king-victim">'+(drawer?.photo?'<img src="'+rofEsc(drawer.photo)+'" alt="">':'')+'<b style="font-size:22px;color:#ffe36a">'+rofEsc(rofName(drawerUid))+'</b></div>'
      : '';
    const btns=(!isOnline||rofHost)
      ? (cardsLeft>0?'<button class="btn" data-rof="continue-after-king">Continue playing ('+cardsLeft+' cards left)</button>':'')
        +'<button class="btn '+(cardsLeft>0?'ghost':'')+'" data-rof="restart">Start new Ring of Fire</button>'
      : '<p class="idg-small">Waiting for the host ('+rofEsc(rofName(rofMeta.hostUid))+') to continue or start a new ring…</p>';
    return '<div class="rof-pop-modal"><div class="rof-pop-box final-king">'
      +drawerBar
      +rofBigCardHtml(draw.card,true,"fk:"+draw.ts)
      +'<span class="rof-rule-kicker">🔥 4TH &amp; FINAL KING 🔥</span>'
      +'<h2>KING’S CUP!</h2>'
      +victimHtml
      +'<div class="rof-cup-callout">🍺 '+(isOnline?rofEsc(rofName(drawerUid))+', DOWN THE MIDDLE CUP!':'DOWN THE MIDDLE CUP!')+'</div>'
      +'<p class="rof-pop-desc">All 4 Kings have been drawn! You can keep playing until the ring is empty or deal a fresh Ring of Fire.</p>'
      +btns+'</div></div>';
  }
  const kingNote=isKing
    ? '<div class="rof-cup-callout">👑 King #'+draw.kingNo+' of 4 · Pour into the middle cup! ('+(4-draw.kingNo)+' '+(4-draw.kingNo===1?'King':'Kings')+' left)</div>'
    : '';
  let extraInput="";
  if(isOnline&&(iDrew||rofHost)){
    if(rank==="J"){
      extraInput='<div class="rof-extra-box"><label for="rof-rule-inp">Optional: write your new rule for everyone to see</label><input id="rof-rule-inp" maxlength="80" value="'+rofEsc(rofRuleDraft)+'" placeholder="e.g. No saying names / Drink with left hand"></div>';
    }else if(rank==="8"){
      const others=rofIds().filter(id=>id!==drawerUid);
      if(others.length){
        extraInput='<div class="rof-extra-box"><label>Optional: tap who '+rofEsc(rofName(drawerUid))+' picked as their Mate</label><div class="chips">'
          +others.map(id=>'<button type="button" class="chip '+(rofMateDraft===id?'on':'')+'" data-rof="pickmate" data-v="'+rofEsc(id)+'">'+rofEsc(rofName(id))+'</button>').join('')
          +'</div></div>';
      }
    }
  }
  const actionArea=!isOnline
    ? '<button class="btn" data-rof="off-next">Done · Pass the phone</button>'
    : canAdvance
    ? '<button class="btn" data-rof="online-next" '+(rofBusy?'disabled':'')+'>'+(iDrew?'Done · Next player':'Host: Advance to next player')+'</button>'
    : '<p class="idg-small">Waiting for '+rofEsc(rofName(drawerUid))+' to finish their turn…</p><button class="btn ghost" style="padding:11px;font-size:15px" data-rof="local-hide">Hide card to peek at table</button>';
  return '<div class="rof-pop-modal"><div class="rof-pop-box">'
    +drawerBar
    +rofBigCardHtml(draw.card,isKing,"draw:"+draw.ts)
    +'<span class="rof-rule-kicker">'+info.emoji+' '+rofEsc(rank)+' · RING OF FIRE</span>'
    +'<h2>'+rofEsc(info.title)+'</h2>'
    +'<p class="rof-pop-desc">'+rofEsc(info.desc)+'</p>'
    +kingNote
    +extraInput
    +actionArea
    +'</div></div>';
}
function rofMount(body,modalHtml=""){
  const isOff=rofScreen==="offline";
  const inGame=isOff||Boolean(rofRoom&&rofScreen==="game");
  const title=isOff?"🔥 Ring of Fire":"👑 Ring of Fire Online";
  renderToApp("rof:"+rofScreen+":"+(inGame?(isOff?"off":rofState.phase||""):""),
    '<div class="row b-page-head"><button class="ib" data-rof="back" aria-label="Back">‹</button><h2>'+title+'</h2><span style="flex:1"></span>'
    +(inGame?'<button class="chip" data-rof="rules">📖 Rules</button>':'')
    +'<button class="chip" data-rof="main">⌂ Main menu</button></div>'
    +'<main class="b-flow">'+body+'</main>'
    +modalHtml
    +(rofRulesOpen?rofRulesModalHtml():'')
    +(rofErr?'<div class="idg-error">'+rofEsc(rofErr)+'</div>':'')
    +'<p class="idg-small" style="text-align:center">Ring of Fire · '+BUILD+'</p>'
  );
}
function rofRenderOffline(){
  if(!rofOff)rofNewOfflineGame();
  const d=rofOff,cardsLeft=52-d.drawnList.length;
  const leftCounts=rofRemainingCounts(d.drawnList);
  if(d.finished){
    rofMount('<div class="b-winner"><div>🔥</div><p>RING COMPLETE</p><h1>All 52 cards drawn!</h1><p class="b-winner-caption">You survived the full Ring of Fire.</p></div>'
      +'<button class="btn" data-rof="restart">Start a fresh Ring of Fire</button>'
      +'<button class="btn ghost" data-rof="main">Back to Main Menu</button>');
    return;
  }
  const last=d.drawnList.length?d.drawnList[d.drawnList.length-1]:"";
  const lastRank=last?cgCardRank(last):"",lastInfo=lastRank?ROF_RULES[lastRank]:null;
  const bannerTitle=d.kingsDrawn>=4?"🔥 4/4 Kings Drawn — Bonus Round!":"🔥 Pass & Play · Tap any card in the ring";
  const bannerSub=lastInfo?("Last card: "+lastRank+cgCardSuit(last).s+" — "+lastInfo.emoji+" "+lastInfo.title):"Tap a card around the King’s Cup to reveal its rule.";
  const board='<section class="rof-board">'
    +'<div class="cg-turn-banner '+(d.kingsDrawn>=4?'fish':'mine')+'" data-anim-key="off:'+d.drawnList.length+'"><div class="cg-turn-banner-txt"><strong>'+rofEsc(bannerTitle)+'</strong><span>'+rofEsc(bannerSub)+'</span></div></div>'
    +rofRingHtml(d.picked,!d.modal,d.kingsDrawn,cardsLeft,1)
    +'<button class="btn" style="margin:2px 0 0" data-rof="pick-random" '+(d.modal||cardsLeft<=0?'disabled':'')+'>🎲 Pick a random card</button>'
    +'</section>';
  const body=board
    +rofTrackerHtml(leftCounts,d.kingsDrawn,cardsLeft)
    +'<button class="btn ghost" data-rof="restart">Shuffle &amp; restart ring</button>';
  rofMount(body,d.modal?rofPopModalHtml(d.modal,false):"");
}
function rofRender(){
  if(!rofScreen)return;
  if(rofScreen==="offline"){rofRenderOffline();return}
  if(rofScreen==="start"){
    rofMount('<div class="idg-intro"><b>👑 Ring of Fire Online</b><p>Everyone joins the same Ring of Fire on their own phone. The game picks a random starter and cycles turns around the group — tracking Question Master, Thumb Master, Rules, Mates, and Kings live.</p></div><button class="btn" data-rof="hostform">Create a room</button><button class="btn ghost" data-rof="joinform">Join a room</button>');
    return;
  }
  if(rofScreen==="create"||rofScreen==="join"){
    const c=rofScreen==="create";
    rofMount('<div class="idg-entry-hero"><span>'+(c?'HOST RING OF FIRE':'JOIN RING OF FIRE')+'</span><b>'+(c?'Create a room':'Enter the room code')+'</b><p>'+(c?'Create a room and share the 7-character code with your group.':'Use the 7-character code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(c?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="rof-code" maxlength="7" value="'+rofEsc(rofJoinCode)+'" placeholder="7-character code" autocapitalize="characters"></div>')
      +'<button class="btn" data-rof="'+(c?'make':'join')+'">'+(c?'Create room':'Join room')+'</button>');
    return;
  }
  if(!rofRoom){rofScreen="start";rofRender();return}
  const ps=rofOrderedIds();
  if(rofScreen==="lobby"){
    const seatOn=Boolean(rofMeta.seatingOrder);
    const seatingBox=rofHost
      ? '<div class="sec"><h3><span>Circle seating order</span><span>'+(seatOn?'On':'Off')+'</span></h3><div class="chips"><button type="button" class="chip '+(seatOn?'on':'')+'" data-rof="toggle-seating">🪑 Put players in seating order: '+(seatOn?'On':'Off')+'</button></div><p class="idg-small" style="margin:8px 0 0">'+(seatOn?'Arrange players clockwise around the room using ▲ / ▼ below. When you start, a dramatic reveal picks the random starter and whether play goes Clockwise or Anti-Clockwise!':'Enable this if everyone is sitting in a circle — you can match who sits next to who, and the game will randomly pick the starter &amp; direction.')+'</p></div>'
      : (seatOn?'<div class="sec"><h3><span>🪑 Circle seating order</span><span>On</span></h3><p class="idg-small" style="margin:0">The host arranged everyone in clockwise seating order below. Starter &amp; direction (Clockwise or Anti-Clockwise) will be chosen randomly at kickoff!</p></div>':'');
    const playersHtml=ps.map((id,idx)=>'<div class="idg-player">'
      +(seatOn?'<span class="rof-seat-num">#'+(idx+1)+'</span>':'')
      +'<img class="idg-avatar" src="'+rofEsc(rofPlayers[id]?.photo)+'" alt="">'
      +'<div style="min-width:0;flex:1"><b>'+rofEsc(rofName(id))+'</b><div class="idg-small">'+(id===H.uid?'You':'Player')+(id===rofMeta.hostUid?' · Host':'')+'</div></div>'
      +(seatOn&&rofHost?'<div class="rof-seat-move"><button type="button" data-rof="seat-move" data-v="'+rofEsc(id)+'" data-d="-1" '+(idx===0?'disabled':'')+' aria-label="Move up">▲</button><button type="button" data-rof="seat-move" data-v="'+rofEsc(id)+'" data-d="1" '+(idx===ps.length-1?'disabled':'')+' aria-label="Move down">▼</button></div>':'')
      +'</div>').join('');
    rofMount('<div class="idg-intro"><p>ROOM CODE</p><div class="idg-code">'+rofRoom+'</div><p style="text-align:center">Share with your group. A random player will go first, then turns cycle in order.</p></div>'
      +seatingBox
      +'<div class="sec"><h3><span>'+(seatOn?'Seating order (clockwise)':'Players')+' · '+ps.length+'</span>'+(seatOn&&ps.length>1?'<span>#1 → #'+ps.length+' → #1</span>':'')+'</h3>'+playersHtml+'</div>'
      +(rofHost?'<button class="btn" data-rof="start" '+(ps.length<1?'disabled':'')+'>Start Ring of Fire</button>':'<p class="idg-intro">Waiting for the host to start…</p>')
      +'<button class="btn ghost" data-rof="leave">Leave room</button>');
    return;
  }
  if(rofScreen==="finished"||rofState.phase==="finished"){
    const victimId=rofState.fourthKingUid||"";
    const victimHtml=victimId?'<div class="nhie-winner-avatars"><img src="'+rofEsc(rofPlayers[victimId]?.photo)+'" alt=""></div><p class="b-winner-caption">🍺 '+rofEsc(rofName(victimId))+' drew the 4th King and drank the middle cup!</p>':'<p class="b-winner-caption">All 52 cards were drawn!</p>';
    rofMount('<div class="b-winner"><div>🔥</div><p>RING COMPLETE</p><h1>Game Over!</h1>'+victimHtml+'</div>'
      +(rofHost?'<button class="btn" data-rof="restart">Play another Ring of Fire</button><button class="btn ghost" data-rof="returnlobby">Return everyone to lobby</button><button class="btn ghost" data-rof="close">Close room</button>':'<p class="idg-small" style="text-align:center">Waiting for the host…</p><button class="btn ghost" data-rof="leave">Leave room</button>'));
    return;
  }
  // Active Online Ring of Fire table
  const picked=rofState.picked||{};
  const drawnCards=Array.isArray(rofState.drawnCards)?rofState.drawnCards:[];
  const cardsLeft=Math.max(0,52-drawnCards.length);
  const kingsDrawn=+rofState.kingsDrawn||0;
  const activeDraw=rofState.activeDraw||null;
  const order=Array.isArray(rofState.order)&&rofState.order.length?rofState.order.filter(id=>rofPlayers[id]):ps;
  const dir=rofState.direction===-1?-1:1;
  const seatMode=Boolean(rofState.seatingOrder);
  const dId=+rofState.dealId||0;
  const showIntro=Boolean(seatMode&&drawnCards.length===0&&!activeDraw&&dId&&rofIntroDismissedId!==dId);
  const showDrawModal=Boolean(activeDraw&&activeDraw.card&&(activeDraw.isFinalKing||rofLocalHideDrawTs!==activeDraw.ts));
  const myTurn=rofState.turnUid===H.uid;
  const canPick=myTurn&&!activeDraw&&!showIntro&&cardsLeft>0&&!rofBusy;
  const leftCounts=rofRemainingCounts(drawnCards);
  const curPos=Math.max(0,order.indexOf(rofState.turnUid));
  const nextUid=order.length>1?order[(curPos+dir+order.length)%order.length]:"";
  const dirLabel=dir===-1?"↺ Anti-Clockwise":"↻ Clockwise";
  let bannerCls="",bannerAv="",bannerTitle="",bannerSub="",bannerKey="";
  if(activeDraw&&activeDraw.card){
    const r=cgCardRank(activeDraw.card),info=ROF_RULES[r]||{title:r,emoji:"🃏"};
    bannerCls=activeDraw.isFinalKing?"fish":"settled";
    bannerAv=rofPlayers[activeDraw.byUid]?.photo||"";
    bannerKey="ad:"+activeDraw.ts;
    bannerTitle=activeDraw.isFinalKing?("👑 "+rofName(activeDraw.byUid)+" drew the 4th King!"):(info.emoji+" "+rofName(activeDraw.byUid)+" drew "+r+cgCardSuit(activeDraw.card).s+" — "+info.title);
    bannerSub=activeDraw.isFinalKing?"Waiting for host to continue or restart":"Tap below to reopen card prompt";
  }else if(myTurn){
    bannerCls="mine";bannerKey="turn:"+H.uid+":"+drawnCards.length;
    bannerTitle="⭐ YOUR TURN — PICK A CARD!";
    bannerSub=seatMode?(dirLabel+(nextUid?" · Next: "+rofName(nextUid):"")):"Tap any card in the ring below (or tap Pick random card)";
  }else{
    bannerAv=rofPlayers[rofState.turnUid]?.photo||"";bannerKey="turn:"+rofState.turnUid+":"+drawnCards.length;
    bannerTitle="⏳ "+rofName(rofState.turnUid)+"’s turn";
    bannerSub=seatMode?(dirLabel+(nextUid?" · Next: "+rofName(nextUid):"")):("Waiting for "+rofName(rofState.turnUid)+" to pull a card from the ring…");
  }
  const turnBanner='<div class="cg-turn-banner '+bannerCls+'" data-anim-key="'+rofEsc(bannerKey)+'">'+(bannerAv?'<img src="'+rofEsc(bannerAv)+'" alt="">':'')+'<div class="cg-turn-banner-txt"><strong>'+rofEsc(bannerTitle)+'</strong><span>'+rofEsc(bannerSub)+'</span></div></div>';
  const powers=rofState.powers||{};
  const renderPower=(ico,label,uidVal,subText,wide)=>{
    const has=Boolean(uidVal&&rofPlayers[uidVal]);
    return '<div class="rof-power-card '+(has?'active ':'')+(wide?'wide':'')+'">'
      +(has?'<img class="rof-power-av" src="'+rofEsc(rofPlayers[uidVal]?.photo)+'" alt="">':'<div class="rof-power-ico">'+ico+'</div>')
      +'<div class="rof-power-body"><small>'+ico+' '+label+'</small><b>'+(has?rofEsc(rofName(uidVal)):'Nobody yet')+'</b>'+(subText?'<span>'+rofEsc(subText)+'</span>':'')+'</div></div>';
  };
  const mateSub=powers.mateTargetUid&&rofPlayers[powers.mateTargetUid]?("Paired with "+rofName(powers.mateTargetUid)):(powers.mateUid?"Drinking buddy active":"");
  const ruleSub=powers.ruleText?("“"+powers.ruleText+"”"):(powers.ruleUid?"Active table rule":"");
  const powersHtml='<div class="sec"><h3><span>Current role holders</span><span>Live</span></h3><div class="rof-powers-grid">'
    +renderPower("❓","Question Master (Q)",powers.questionUid,powers.questionUid?"Don’t answer their questions!":"",false)
    +renderPower("👍","Thumb Master (5)",powers.thumbUid,powers.thumbUid?"Watch their thumb!":"",false)
    +renderPower("🤝","Mate (8)",powers.mateUid,mateSub,false)
    +renderPower("📜","Rule Maker (J)",powers.ruleUid,ruleSub,false)
    +(rofState.fourthKingUid?renderPower("🍺","4th King Cup Drinker",rofState.fourthKingUid,"Pulled the final King!",true):"")
    +'</div></div>';
  const orderHtml='<div class="sec"><h3><span>'+(seatMode?'Seating order':'Turn order')+'</span><span>'+(seatMode?dirLabel:(order.length+' players'))+'</span></h3><div class="chips">'
    +order.map((id,idx)=>'<span class="chip '+(id===rofState.turnUid?'on':'')+'" style="cursor:default">'+(seatMode?'#'+(idx+1)+' ':'')+(id===rofState.turnUid?'▶ ':'')+rofEsc(rofName(id))+(id===H.uid?' (You)':'')+'</span>').join('')
    +'</div>'+(seatMode&&nextUid?'<p class="idg-small" style="margin:8px 0 0">Going <b>'+(dir===-1?'anti-clockwise ↺':'clockwise ↻')+'</b> · Up next: <b>'+rofEsc(rofName(nextUid))+'</b></p>':'')+'</div>';
  const board='<section class="rof-board">'
    +turnBanner
    +rofRingHtml(picked,canPick,kingsDrawn,cardsLeft,dir)
    +(canPick?'<button class="btn" style="margin:2px 0 0" data-rof="pick-random">🎲 Pick a random card</button>':(activeDraw&&!showDrawModal?'<button class="btn ghost" style="margin:2px 0 0" data-rof="reopen-draw">Show drawn card prompt</button>':''))
    +'</section>';
  const hostControls=rofHost
    ? '<div class="row" style="gap:8px"><button class="btn ghost" style="margin:0;padding:13px;font-size:15px" data-rof="restart">🔄 New Ring</button><button class="btn ghost" style="margin:0;padding:13px;font-size:15px" data-rof="returnlobby">Lobby</button></div>'
    : '';
  const modalHtml=showDrawModal?rofPopModalHtml(activeDraw,true):(showIntro?rofIntroModalHtml(order):"");
  rofMount(board+powersHtml+rofTrackerHtml(leftCounts,kingsDrawn,cardsLeft)+orderHtml+hostControls,modalHtml);
}
async function rofToggleSeating(){
  if(!rofHost||!rofRoom)return;
  const next=!rofMeta.seatingOrder;
  const order=next?rofOrderedIds():(Array.isArray(rofMeta.seatOrder)?rofMeta.seatOrder:[]);
  rofMeta={...rofMeta,seatingOrder:next,seatOrder:order};
  queueDraw("rof",rofRender);
  await update(rofR("meta"),{seatingOrder:next,seatOrder:order});
}
async function rofMoveSeat(targetUid,delta){
  if(!rofHost||!rofRoom)return;
  const list=rofOrderedIds();
  const i=list.indexOf(targetUid),j=i+delta;
  if(i<0||j<0||j>=list.length)return;
  [list[i],list[j]]=[list[j],list[i]];
  rofMeta={...rofMeta,seatingOrder:true,seatOrder:list};
  queueDraw("rof",rofRender);
  await update(rofR("meta"),{seatingOrder:true,seatOrder:list});
}
async function rofDealOnline(){
  if(!rofHost)throw Error("Only the host can start the game.");
  const seatMode=Boolean(rofMeta.seatingOrder);
  const ps=seatMode?rofOrderedIds():rofIds();
  if(ps.length<1)throw Error("Need at least 1 player to start.");
  const deck=cgBuildDeck(1);
  const startIdx=Math.random()*ps.length|0;
  const direction=seatMode?(Math.random()<0.5?1:-1):1;
  const now=Date.now();
  await Promise.all([
    set(rofR("rofDeck"),{cards:deck}),
    remove(rofR("rofAction"))
  ]);
  await set(rofR("rofState"),{
    hostUid:H.uid,
    phase:"playing",
    dealId:now,
    seatingOrder:seatMode,
    direction,
    order:ps,
    turnIdx:startIdx,
    turnUid:ps[startIdx],
    picked:{},
    drawnCards:[],
    kingsDrawn:0,
    fourthKingUid:null,
    powers:{questionUid:null,thumbUid:null,mateUid:null,mateTargetUid:null,ruleUid:null,ruleText:""},
    activeDraw:null,
    actionSeq:1
  });
}
async function rofCheckHostAction(failover=false){
  if((!rofHost&&!failover)||!rofRoom||rofState.phase!=="playing"||!rofLastAction)return;
  const act=rofLastAction;
  const seq=+rofState.actionSeq||1;
  if(!act||+act.seq!==seq)return;
  const allowedBy=act.byUid===rofState.turnUid||act.byUid===H.uid;
  if(!allowedBy)return;
  if(rofProcessingSeq===seq)return;
  rofProcessingSeq=seq;
  try{
    const deckSnap=await get(rofR("rofDeck"));
    const st=(rofState&&rofState.phase==="playing"&&+rofState.actionSeq===seq)?rofState:((await get(rofR("rofState"))).val()||{});
    if(st.phase!=="playing"||+st.actionSeq!==seq)return;
    const deck=Array.isArray(deckSnap.val()?.cards)?deckSnap.val().cards:[];
    const order=(Array.isArray(st.order)?st.order:rofOrderedIds()).filter(id=>rofPlayers[id]);
    const dir=st.direction===-1?-1:1;
    const picked={...(st.picked||{})};
    const drawnCards=Array.isArray(st.drawnCards)?[...st.drawnCards]:[];
    const powers={...(st.powers||{})};
    if(act.type==="pick"&&!st.activeDraw){
      if(act.byUid!==st.turnUid&&act.byUid!==H.uid)return;
      let slot=Number(act.slot);
      if(!Number.isInteger(slot)||slot<0||slot>=52||picked[slot]){
        const avail=Array.from({length:52},(_,i)=>i).filter(i=>!picked[i]);
        if(!avail.length){await update(rofR("rofState"),{phase:"finished",actionSeq:seq+1});return}
        slot=avail[Math.random()*avail.length|0];
      }
      const card=deck[slot];
      if(!card)return;
      picked[slot]=true;
      drawnCards.push(card);
      const rank=cgCardRank(card),actor=st.turnUid;
      let kingsDrawn=+st.kingsDrawn||0,fourthKingUid=st.fourthKingUid||null,isFinalKing=false;
      if(rank==="K"){
        kingsDrawn++;
        if(kingsDrawn===4){isFinalKing=true;fourthKingUid=actor}
      }
      if(rank==="Q")powers.questionUid=actor;
      if(rank==="5")powers.thumbUid=actor;
      if(rank==="8"){powers.mateUid=actor;powers.mateTargetUid=null}
      if(rank==="J"){powers.ruleUid=actor;powers.ruleText=""}
      const activeDraw={
        card,slot,byUid:actor,
        drawNo:drawnCards.length,
        kingNo:rank==="K"?kingsDrawn:0,
        isFinalKing,
        cardsLeftAfter:Math.max(0,52-drawnCards.length),
        ts:Date.now()
      };
      await update(rofR("rofState"),{
        picked,drawnCards,kingsDrawn,fourthKingUid,powers,activeDraw,actionSeq:seq+1
      });
    }else if((act.type==="next"||act.type==="continueAfterKing")&&st.activeDraw){
      const draw=st.activeDraw;
      if(draw.isFinalKing&&act.byUid!==H.uid)return;
      if(act.ruleText&&cgCardRank(draw.card)==="J"){
        powers.ruleUid=draw.byUid;
        powers.ruleText=String(act.ruleText).trim().slice(0,80);
      }
      if(act.mateTargetUid&&cgCardRank(draw.card)==="8"&&rofPlayers[act.mateTargetUid]){
        powers.mateUid=draw.byUid;
        powers.mateTargetUid=act.mateTargetUid;
      }
      const cardsLeft=Math.max(0,52-drawnCards.length);
      if(cardsLeft<=0){
        await update(rofR("rofState"),{phase:"finished",powers,activeDraw:null,actionSeq:seq+1});
        return;
      }
      const curPos=Math.max(0,order.indexOf(st.turnUid));
      const nextIdx=order.length?(curPos+dir+order.length)%order.length:0;
      await update(rofR("rofState"),{
        powers,
        activeDraw:null,
        turnIdx:nextIdx,
        turnUid:order[nextIdx]||st.turnUid,
        actionSeq:seq+1
      });
    }
  }catch(e){
    console.error("Ring of Fire action processing",e);
    rofErr=e.message||"Could not update Ring of Fire.";
    queueDraw("rof",rofRender);
  }finally{
    if(rofProcessingSeq===seq)rofProcessingSeq=0;
  }
}
async function rofSendPick(slot){
  if(rofBusy||rofState.phase!=="playing"||rofState.turnUid!==H.uid||rofState.activeDraw)return;
  rofBusy=true;rofRender();
  try{
    await set(rofR("rofAction"),{type:"pick",slot,seq:+rofState.actionSeq||1,byUid:H.uid,ts:Date.now()});
  }finally{
    rofBusy=false;queueDraw("rof",rofRender);
  }
}
async function rofSendNext(type){
  if(rofBusy||rofState.phase!=="playing"||!rofState.activeDraw)return;
  const payload={type,seq:+rofState.actionSeq||1,byUid:H.uid,ts:Date.now()};
  const ruleInp=document.getElementById("rof-rule-inp");
  const rText=(ruleInp?.value??rofRuleDraft).trim();
  if(rText)payload.ruleText=rText.slice(0,80);
  if(rofMateDraft)payload.mateTargetUid=rofMateDraft;
  rofRuleDraft="";rofMateDraft="";
  rofBusy=true;rofRender();
  try{
    await set(rofR("rofAction"),payload);
  }finally{
    rofBusy=false;queueDraw("rof",rofRender);
  }
}
function rofPickOfflineSlot(slot){
  if(!rofOff||rofOff.modal||rofOff.finished)return;
  const d=rofOff;
  if(!Number.isInteger(slot)||slot<0||slot>=52||d.picked[slot]){
    const avail=Array.from({length:52},(_,i)=>i).filter(i=>!d.picked[i]);
    if(!avail.length){d.finished=true;rofRender();return}
    slot=avail[Math.random()*avail.length|0];
  }
  const card=d.deck[slot];
  if(!card)return;
  d.picked[slot]=true;
  d.drawnList.push(card);
  const rank=cgCardRank(card);
  let isFinalKing=false;
  if(rank==="K"){
    d.kingsDrawn++;
    if(d.kingsDrawn===4)isFinalKing=true;
  }
  d.modal={
    card,slot,
    drawNo:d.drawnList.length,
    kingNo:rank==="K"?d.kingsDrawn:0,
    isFinalKing,
    cardsLeftAfter:Math.max(0,52-d.drawnList.length),
    ts:Date.now()
  };
  window.CHIF_SFX.play(isFinalKing?"alarm":"cardFlip");
  if(navigator.vibrate)try{navigator.vibrate(isFinalKing?[120,60,180]:20)}catch(_){}
  rofRender();
}
async function rofSync(code,isHost){
  rofStop();rofSyncErr=false;rofRoom=code;rofHost=isHost;rofScreen="lobby";rofErr="";rofRulesOpen=false;rofRuleDraft="";rofMateDraft="";rofLocalHideDrawTs=0;
  rofUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{if(!s.exists()||s.val()?.gameType!=="rofOnline"){rofMain();return}rofMeta=s.val()||{};queueDraw("rof",rofRender)},e=>{rofErr="Room settings sync failed: "+e.message;queueDraw("rof",rofRender)}));
  rofUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{rofPlayers=chifActivePlayersMap(s.val());queueDraw("rof",rofRender)},e=>{rofErr="Player list sync failed: "+e.message;queueDraw("rof",rofRender)}));
  rofUn.action=onValue(ref(db,"rooms/"+code+"/rofAction"),s=>{
    rofLastAction=s.val()||null;
    if(!rofLastAction)return;
    chifFailoverRun("rof:"+code,rofLastAction.byUid===H.uid,rofHost,()=>{if(rofRoom&&rofLastAction)rofCheckHostAction(true)});
  },e=>console.warn("rofAction listener",e));
  rofUn.push(onValue(ref(db,"rooms/"+code+"/rofState"),s=>{
    if(!s.exists()){rofScreen="lobby";queueDraw("rof",rofRender);return}
    const st=s.val()||{};
    const prevTs=rofState.activeDraw?.ts||0,nextTs=st.activeDraw?.ts||0;
    if(nextTs&&nextTs!==prevTs){
      rofRuleDraft="";rofMateDraft="";rofLocalHideDrawTs=0;
      window.CHIF_SFX.play(st.activeDraw.isFinalKing?"alarm":"cardFlip");
      if(navigator.vibrate)try{navigator.vibrate(st.activeDraw.isFinalKing?[120,60,180]:20)}catch(_){}
    }
    rofState=st;
    if(st.phase==="closed"){remove(ref(db,"rooms/"+code+"/players/"+H.uid)).catch(()=>{}).finally(()=>{if(rofRoom===code)rofMain()});return}
    if(st.phase==="waiting"){rofResetIntro();rofRulesOpen=false;rofScreen="lobby"}
    else if(st.phase==="finished"){rofResetIntro();rofRulesOpen=false;rofScreen="finished"}
    else{
      rofScreen="game";
      const dId=+st.dealId||0;
      const drawnLen=Array.isArray(st.drawnCards)?st.drawnCards.length:0;
      if(st.seatingOrder&&dId&&drawnLen===0&&!st.activeDraw&&rofIntroStartedId!==dId){
        const ord=Array.isArray(st.order)&&st.order.length?st.order:rofOrderedIds();
        rofStartIntro(dId,ord,st.turnUid,st.direction===-1?-1:1);
      }else if(drawnLen>0||st.activeDraw){
        rofStopIntro();
      }
      if(isHost)rofCheckHostAction();
    }
    queueDraw("rof",rofRender);
  },e=>{rofSyncErr=true;rofErr="Game sync failed: "+e.message;queueDraw("rof",rofRender)}));
}
async function rofCreate(){
  if(!H.uid)throw Error("Firebase is still signing in.");
  let p=await getProfile(),code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
  rofRoom=code;rofHost=true;
  rofMeta={hostUid:H.uid,gameType:"rofOnline",seatingOrder:false,seatOrder:[H.uid]};
  await set(ref(db,"rooms/"+code+"/meta"),rofMeta);
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  await set(ref(db,"rooms/"+code+"/rofState"),{hostUid:H.uid,phase:"waiting",actionSeq:0});
  saveSession("rofOnline",code,true,p);
  await rofSync(code,true);
}
async function rofJoin(){
  const code=(document.getElementById("rof-code")?.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"rofOnline");
  let p=await getProfile();
  if(code.length!==7)throw Error("Enter the 7-character room code.");
  let m=await get(ref(db,"rooms/"+code+"/meta"));
  if(!m.exists()||m.val()?.gameType!=="rofOnline")throw Error("That Ring of Fire room was not found.");
  rofRoom=code;
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  let st;
  try{st=await get(ref(db,"rooms/"+code+"/rofState"))}catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));rofRoom="";throw e}
  if(st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));rofRoom="";throw Error("This game has already started.")}
  rofHost=false;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("rofOnline",code,false,p);
  await rofSync(code,false);
}
async function rofReturnLobby(){
  if(!rofHost)throw Error("Only the host can return everyone to the lobby.");
  rofResetIntro();
  await Promise.all([remove(rofR("rofDeck")),remove(rofR("rofAction"))]);
  await set(rofR("rofState"),{hostUid:H.uid,phase:"waiting",actionSeq:0});
}
async function rofLeave(){
  if(rofRoom){
    rofResetIntro();
    if(rofHost)await update(rofR("rofState"),{phase:"closed"});
    stopPresence();
    await remove(ref(db,"rooms/"+rofRoom+"/players/"+H.uid));
  }
  rofMain();
}
CHIF.input.onClick(["data-rof", "data-rofhome"],async e=>{
  let home=e.target.closest("[data-rofhome]");
  if(home){
    e.preventDefault();e.stopImmediatePropagation();
    rofErr="";rofRulesOpen=false;
    if(home.dataset.rofhome==="hub"){uiOpenHub("rof");return}
    H.uiFromHub="";
    if(home.dataset.rofhome==="offline"){rofNewOfflineGame();rofScreen="offline";rofRender()}
    else{rofScreen="start";rofRender()}
    return;
  }
  let x=e.target.closest("[data-rof]");
  if(!x)return;
  e.preventDefault();e.stopImmediatePropagation();
  let a=x.dataset.rof;rofErr="";
  try{
    if(a==="main"){
      if(rofRoom&&!(await CHIF.ui.confirm(rofHost?"Leave and close this room for everyone?":"Leave this room?")))return;
      await rofLeave();return;
    }
    if(a==="back"){
      if(rofScreen==="create"||rofScreen==="join"){rofScreen="start";rofRender();return}
      if((rofScreen==="start"||rofScreen==="offline")&&H.uiFromHub==="rof"){rofScreen="";uiOpenHub("rof");return}
      if(rofRoom){if((await CHIF.ui.confirm(rofHost?"Leave and close this room for everyone?":"Leave this room?")))await rofLeave();return}
      rofMain();return;
    }
    if(a==="hostform"){H.resetInlineProfile();rofScreen="create";rofRender();return}
    if(a==="joinform"){H.resetInlineProfile();rofJoinCode="";rofScreen="join";rofRender();return}
    if(a==="make"){await rofCreate();return}
    if(a==="join"){await rofJoin();return}
    if(a==="toggle-seating"){await rofToggleSeating();return}
    if(a==="seat-move"){await rofMoveSeat(x.dataset.v,+x.dataset.d);return}
    if(a==="dismiss-intro"){if(rofState.dealId){rofIntroDismissedId=+rofState.dealId;rofRender()}return}
    if(a==="start"){await rofDealOnline();return}
    if(a==="pick"){
      const slot=+x.dataset.slot;
      if(rofScreen==="offline")rofPickOfflineSlot(slot);
      else await rofSendPick(slot);
      return;
    }
    if(a==="pick-random"){
      if(rofScreen==="offline")rofPickOfflineSlot(-1);
      else await rofSendPick(-1);
      return;
    }
    if(a==="off-next"){
      if(rofOff){
        rofOff.modal=null;
        if(rofOff.drawnList.length>=52)rofOff.finished=true;
        rofRender();
      }
      return;
    }
    if(a==="online-next"){await rofSendNext("next");return}
    if(a==="continue-after-king"){
      if(rofScreen==="offline"){
        if(rofOff){rofOff.modal=null;if(rofOff.drawnList.length>=52)rofOff.finished=true;rofRender()}
      }else{
        await rofSendNext("continueAfterKing");
      }
      return;
    }
    if(a==="restart"){
      if(rofScreen==="offline"){
        if(!rofOff||rofOff.finished||rofOff.modal?.isFinalKing||(await CHIF.ui.confirm("Shuffle and start a new Ring of Fire?"))){rofNewOfflineGame();rofRender()}
      }else{
        if(!rofHost)return;
        if(rofState.phase==="finished"||rofState.activeDraw?.isFinalKing||(await CHIF.ui.confirm("Deal a fresh Ring of Fire for everyone?")))await rofDealOnline();
      }
      return;
    }
    if(a==="pickmate"){rofMateDraft=rofMateDraft===x.dataset.v?"":x.dataset.v;rofRender();return}
    if(a==="local-hide"){if(rofState.activeDraw?.ts){rofLocalHideDrawTs=rofState.activeDraw.ts;rofRender()}return}
    if(a==="reopen-draw"){rofLocalHideDrawTs=0;rofRender();return}
    if(a==="rules"){rofRulesOpen=true;rofRender();return}
    if(a==="rules-close"){if(e.target===x){rofRulesOpen=false;rofRender()}return}
    if(a==="returnlobby"){await rofReturnLobby();return}
    if(a==="close"){if(rofHost&&(await CHIF.ui.confirm("Close this room for everyone?")))await rofLeave();return}
    if(a==="leave"){if(!rofRoom||(await CHIF.ui.confirm(rofHost?"Leave and close this room for everyone?":"Leave this room?")))await rofLeave();return}
  }catch(q){
    rofErr=q.message||"Ring of Fire could not be updated.";
    rofRender();
  }
},true);
CHIF.input.onInput(["#rof-code", "#rof-rule-inp"],e=>{
  if(e.target.id==="rof-code"&&rofScreen==="join")rofJoinCode=e.target.value;
  if(e.target.id==="rof-rule-inp")rofRuleDraft=e.target.value;
},true);


  return {
    id: "ringoffire",
    kind: "rof",
    title: "Ring of Fire",
    open: (mode) => {
      rofErr = ""; rofRulesOpen = false;
      if(mode === "online" || mode === "start"){
        rofScreen = "start"; rofRender();
      } else {
        rofNewOfflineGame(); rofScreen = "offline"; rofRender();
      }
    },
    onSync: async (code, isHost) => { rofRoom = code; rofHost = isHost; return rofSync(code, isHost); },
    stopAll: () => { rofStop(); rofRoom = ""; rofHost = false; rofScreen = ""; rofErr = ""; },
    render: rofRender,
    getScreen: () => rofScreen,
    getRoom: () => rofRoom,
    isHost: () => rofHost,
    setError: (msg) => { rofErr = msg; rofRender(); },
    retrySync: () => {
      if(!rofRoom) return false;
      if(rofSyncErr){ rofSyncErr = false; rofSync(rofRoom, rofHost); return true; }
      rofCheckHostAction();
      return true;
    },
    getOnlineTitle: () => "Ring of Fire",
    isLobbyScreen: (scr) => scr === "lobby"
  };

}
