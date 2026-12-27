/* ============================================================================
   CHIFCHAF Lazy Game Module — impostor (Phase 14B · v243)
   Loaded on demand via CHIF.loader.load('impostor')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, serverTimestamp,
    BUILD, app, esc, BG_GAMES, BG_GAME_LIST, CG_RANKS, CG_SUITS, CG_RANK_IDX,
    CG_SUIT_MAP, CG_RANK_NAME, CG_RANK_PLURAL, CG_PIP_COORDS, CHIF_AVATARS, CHIF_CHAT_ROOT, CHIF_HM_FA, CHIF_HM_FR,
    ChifChat, UNO_AV_COLORS, admGetVisibleSectionItems, admRenderHubButtonsHtml, admRenderModal, bgChessRankRows, bgClearAnim, bgEnsureRanksSync,
    bgEsc, bgGameMeta, bgMain, bgRankKey, bgRankRows, bgRecordWin, bgSaveLocalRanks, bgStopAi,
    cahStopAll, catApplyHomeUi, catShowToast, cgAceSvg, cgActiveTableEl, cgBuildDeck, cgBuildPerimeterLayout, cgCardRank,
    cgCardSuit, cgCourtSvg, cgDeckLayersHtml, cgEsc, cgFlushFlights, cgHideRemoteDragDom, cgIsRotatedFs, cgLowCardCls,
    cgMiniHandHtml, cgModernCardHtml, cgQueueFlight, cgRotateOppsClockwise, cgSeatBubbleHtml, cgSortCards, cgStop, cgSyncRemoteDragDom,
    cgTinyCardHtml, cgTriggerActionFlare, cgTriggerPileFlare, chEloTitle, chifAcctAddCoins, chifAcctPersist, chifActivePlayersMap, chifAmSpectator,
    chifApplyGameModeClasses, chifAvatarDataUrl, chifAwardMatchCoins, chifCoinSvg, chifCountLabel, chifFailoverCancel, chifFailoverRun, chifGetEcon,
    chifGetPackCost, chifGmFabHtml, chifGmRenderMenuModal, chifIsFamilySafe, chifIsPermErr, chifIsTvDevice, chifLaunchGameKey, chifMergeLocalClaims,
    chifNormId, chifNovaHubHeroHtml, chifPreferTranslated, chifPushPresenceNow, chifQrLobbyCardHtml, chifRewardFromB20, chifRewardFromCardTable, chifRewardFromIndexedScores,
    chifRewardFromMafia, chifRewardFromScoreMap, chifRewardFromScores, chifSaveLocalAcct, chifSaveLocalClaims, chifSetGameOrient, chifShowFamilyBlockedToast, chifSmartDirectJoin,
    chifStatsTrackRoom, chifTr, chifUidJitterMs, clearSession, doStopAll, ek2TriggerFx, ekShuf, ekStopAll,
    ekUid, fsButtonsHtml, fsEnter, fsExit, getProfile, indStopAll, jhStopAll, profileFieldHtml,
    qgAwardLocalQuickGame, queueDraw, renderToApp, rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence,
    trackPresence, trFinishPillHtml, trSeatOppositeOrder, trTeamNumOf, trTeamPillHtml, tvCtrlOrientBtnHtml, tvGroupSeats, tvLiveToggleBtnHtml,
    tvLobbyControlsHtml, tvPartyApplyClasses, tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml, tvPartySlotCardHtml, tvPartyTopbarHtml,
    tvRender4SidePodsHtml, tvResolveSides, tvSpotlightCls, tvTriggerSplash, uiOpenHub, unoDirectionArrowsHtml, unoNextActiveIdx
  } = H;

let impSyncErr=false;
// ONLINE IMPOSTOR: host-only setup, hold-to-reveal roles + seen tracking, timed multi-impostor/jester voting, 3s suspense countdown, scoreboard & winners/losers.
const IMP_CATS=()=>Array.isArray(window.CHIF_CATS)?window.CHIF_CATS:[];
const IMP_DEFAULT_CATS=()=>IMP_CATS().filter(c=>!c.s).map(c=>c.n);
const impGetCats=()=>{
  if(Array.isArray(impMeta.cats))return impMeta.cats.filter(n=>IMP_CATS().some(c=>c.n===n));
  if(impMeta.cats&&typeof impMeta.cats==="object")return Object.values(impMeta.cats).filter(n=>IMP_CATS().some(c=>c.n===n));
  if(impMeta.catsSet)return [];
  return IMP_DEFAULT_CATS();
};
let impScreen="",impErr="",impRoom="",impHost=false,impMeta={},impState={},impPlayers={},impRole=null,impSeen={},impVotes={},impVoteStatus={},impScores={},impScoreOpen=false,impHolding=false,impPickImps=[],impPickJester="",impVoteMsg="",impJoinCode="",impUn=[],impRoundUn=[],impRoundSub=0,impCdTimer=null,impCdLast="",impCdKey="",impCdEnd=0,impVoteTimer=null,impRoundTimer=null,impAutoLock="";
const impR=p=>ref(db,"rooms/"+impRoom+"/"+p),impEsc=s=>esc(s);
const impIds=()=>Object.keys(impPlayers).sort((a,b)=>(impPlayers[a]?.joined||0)-(impPlayers[b]?.joined||0));
const impName=id=>(impPlayers[id]&&impPlayers[id].name)||"Player";
const impMaxImps=n=>Math.max(1,Math.floor((Math.max(3,n)-1)/2));
function impFmtClock(s){s=Math.max(0,s|0);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
function impStopCd(){if(impCdTimer){clearInterval(impCdTimer);impCdTimer=null}impCdLast="";impCdKey="";impCdEnd=0}
function impStopClocks(){if(impVoteTimer){clearInterval(impVoteTimer);impVoteTimer=null}if(impRoundTimer){clearInterval(impRoundTimer);impRoundTimer=null}}
function impClearRoundSubs(){impRoundUn.forEach(f=>f&&f());if(impRoundUn.votes)impRoundUn.votes();impRoundUn=[];impRoundSub=0}
function impStop(){impStopCd();impStopClocks();impClearRoundSubs();impUn.forEach(f=>f&&f());impUn=[];impAutoLock="";impHolding=false}
function impMain(){clearSession();stopPresence();impStop();impRoom="";impHost=false;impMeta={};impState={};impPlayers={};impRole=null;impSeen={};impVotes={};impVoteStatus={};impScores={};impScoreOpen=false;impPickImps=[];impPickJester="";impVoteMsg="";impScreen="";impErr="";CHIF.nav.goHome()}
// Impostor Online now lives inside the unified Impostor game hub (Offline / Online).
function impScoreTotals(){
  let t={};impIds().forEach(id=>t[id]={pts:0,rounds:0});
  Object.values(impScores||{}).forEach(r=>Object.entries(r||{}).forEach(([id,v])=>{
    if(id in t){t[id].rounds++;t[id].pts+=Number(v)||0}
  }));
  return t;
}
function impScoreRows(){
  let t=impScoreTotals();
  return impIds().map(id=>({id,pts:t[id]?.pts||0,rounds:t[id]?.rounds||0}))
    .sort((a,b)=>b.pts-a.pts||impIds().indexOf(a.id)-impIds().indexOf(b.id));
}
function impScoreBoardHtml(){
  let rows=impScoreRows();
  return '<div class="idg-modal" data-imp="scoreboard-close"><div class="idg-modal-box"><div class="row"><h2>🏆 Scoreboard</h2><button class="chip" data-imp="scoreboard-close">Close</button></div>'
    +rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><img class="idg-avatar" src="'+impEsc(impPlayers[r.id]?.photo)+'" alt=""><b>'+impEsc(impName(r.id))+'</b><span class="idg-score-num">'+r.pts+' '+(r.pts===1?'pt':'pts')+'</span></div>').join('')
    +'</div></div>';
}
function impHoldCardHtml(compact){
  let roleCls=impRole?.role==="imp"?"role-imp":impRole?.role==="jester"?"role-jester":"role-crew";
  let revealInner="";
  if(!impRole){
    revealInner='<p class="dim">Loading your role…</p>';
  }else if(impRole.role==="jester"){
    revealInner='<p class="dim">YOU ARE THE</p><h2>🃏 JESTER</h2><p>The word is <b>'+impEsc(impRole.word)+'</b></p><div class="pill">🤫 Impostor: '+impEsc(impRole.buddyName)+'</div><p class="dim" style="font-size:13px">Help them blend in. Don’t get voted purple as Jester!</p>';
  }else if(impRole.role==="imp"){
    revealInner='<p class="dim">YOU ARE AN</p><h2>🕵️ IMPOSTOR</h2>'
      +(impRole.hint?'<p>'+impEsc(impRole.emoji||"")+' '+impEsc(impRole.cat||"")+'</p><div class="pill">💡 Hint: “'+impEsc(impRole.hint)+'”</div>':'<p>No hint. Blend in.</p>')
      +(impRole.jesterName?'<div class="partner-callout" style="margin-top:8px;padding:10px"><strong>🃏 YOUR JESTER PARTNER</strong><b style="font-size:20px">'+impEsc(impRole.jesterName)+'</b></div>':'');
  }else{
    revealInner='<p class="dim">THE SECRET WORD IS</p><h2>'+impEsc(impRole.word)+'</h2><div class="pill">'+impEsc(impRole.emoji||"")+' '+impEsc(impRole.cat||"")+' · Civilian</div>';
  }
  return '<div class="imp-hold-wrap"><p class="imp-hold-label">YOUR ROLE · HOLD TO REVEAL</p>'
    +'<div class="imp-hold-card '+(compact?'compact ':'')+(impHolding?'holding ':'')+roleCls+'" data-imphold="1" role="button" tabindex="0" aria-label="Hold to reveal your role">'
    +'<div class="imp-hold-cover"><div class="imp-hold-icon">👁️</div><b>Press &amp; hold to peek</b><p class="dim" style="font-size:13px">Release your finger to hide it again</p></div>'
    +'<div class="imp-hold-reveal">'+revealInner+'</div>'
    +'</div></div>';
}
function impMount(body){
  const inGame=Boolean(impRoom&&impScreen==="game");
  renderToApp("imp:"+impScreen+":"+(inGame?impState.phase||"":"")+(inGame&&impState.phase==="countdown"?":"+impState.round:""),
    '<div class="row b-page-head"><button class="ib" data-imp="back" aria-label="Back">‹</button><h2>🎭 Impostor Online</h2><span style="flex:1"></span>'
    +(inGame?'<button class="chip" data-imp="scoreboard">🏆 Scores</button>':'')
    +'<button class="chip" data-imp="main">⌂ Main menu</button></div>'
    +'<main class="b-flow">'+body+'</main>'
    +(impScoreOpen&&inGame?impScoreBoardHtml():'')
    +(impErr?'<div class="idg-error">'+impEsc(impErr)+'</div>':'')
    +'<p class="idg-small" style="text-align:center">Impostor Online · '+BUILD+'</p>'
  );
}
function impStartCdTick(){
  if(!impRoom||impScreen!=="game"||impState.phase!=="countdown")return;
  const targetRound=+impState.round||1,key=impRoom+":"+targetRound+":"+(impState.countdownUntil||0);
  if(impCdKey===key&&impCdTimer)return;
  impStopCd();
  impCdKey=key;
  impCdEnd=impHost&&impState.countdownUntil?Math.min(Date.now()+3200,Math.max(Date.now()+1500,+impState.countdownUntil)):(Date.now()+3100);
  const tickFn=()=>{
    const ms=impCdEnd-Date.now();
    const num=Math.max(1,Math.min(3,Math.ceil(ms/1000)));
    const el=document.getElementById("imp-cd-num");
    if(el&&String(num)!==impCdLast){
      impCdLast=String(num);
      el.textContent=impCdLast;
      el.classList.remove("nhie-pop");
      void el.offsetWidth;
      el.classList.add("nhie-pop");
      window.CHIF_SFX.play("countdown",num);
      if(navigator.vibrate)try{navigator.vibrate(25)}catch(_){}
    }
    if(ms<=0){
      impStopCd();
      window.CHIF_SFX.play("reveal");
      if(impHost)impRevealRound(targetRound).catch(e=>{impErr=e.message;impRender()});
    }
  };
  tickFn();
  impCdTimer=setInterval(tickFn,90);
}
function impSyncClocks(){
  impStopClocks();
  if(!impRoom||impScreen!=="game")return;
  if(impState.phase==="playing"&&+impState.roundUntil>0){
    const until=+impState.roundUntil;
    const upd=()=>{
      const rem=Math.max(0,Math.ceil((until-Date.now())/1000));
      const el=document.getElementById("imp-round-clock");
      if(el)el.textContent=rem>0?impFmtClock(rem):"Time up";
      if(rem<=0){
        if(impRoundTimer){clearInterval(impRoundTimer);impRoundTimer=null}
        if(navigator.vibrate)try{navigator.vibrate([200,100,200])}catch(_){}
      }
    };
    upd();impRoundTimer=setInterval(upd,300);
  }
  if(impState.phase==="voting"&&+impState.voteUntil>0){
    const until=+impState.voteUntil,r=+impState.round||1;
    const upd=()=>{
      const rem=Math.max(0,Math.ceil((until-Date.now())/1000));
      const el=document.getElementById("imp-vote-clock");
      if(el)el.textContent=impFmtClock(rem);
      if(rem<=0){
        if(impVoteTimer){clearInterval(impVoteTimer);impVoteTimer=null}
        if(impHost)impLaunchCountdown(r).catch(e=>{impErr=e.message;impRender()});
      }
    };
    upd();impVoteTimer=setInterval(upd,300);
  }
}
function impRender(){
  if(!impScreen)return;
  if(impScreen==="start"){
    impMount('<div class="idg-intro"><b>Online multiplayer Impostor</b><p>Everyone plays on their own phone. Hold to peek your secret role, discuss clues, vote out the impostor (and spot the Jester), and track points across rounds.</p></div><button class="btn" data-imp="hostform">Create a room</button><button class="btn ghost" data-imp="joinform">Join a room</button>');
    return;
  }
  if(impScreen==="create"||impScreen==="join"){
    let c=impScreen==="create";
    impMount('<div class="idg-entry-hero"><span>'+(c?'HOST IMPOSTOR ONLINE':'JOIN YOUR GROUP')+'</span><b>'+(c?'Create a room':'Enter the room code')+'</b><p>'+(c?'Only the host configures game settings. Share the code once the room opens.':'Use the 7-character code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(c?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="imp-code" maxlength="7" value="'+impEsc(impJoinCode)+'" placeholder="7-character code" autocapitalize="characters"></div>')
      +'<button class="btn" data-imp="'+(c?'make':'join')+'">'+(c?'Create room':'Join room')+'</button>');
    return;
  }
  if(!impRoom){impScreen="start";impRender();return}
  let ps=impIds();
  if(impScreen==="lobby"){
    let maxI=impMaxImps(ps.length),curImp=Math.min(Math.max(1,+impMeta.impCount||1),maxI);
    let cats=impGetCats();
    let vSecs=impMeta.voteTimer==null?180:+impMeta.voteTimer,dSecs=+impMeta.discussTimer||0;
    let catChips=spicy=>IMP_CATS().filter(c=>!!c.s===!!spicy).map(c=>'<button type="button" class="chip '+(cats.includes(c.n)?'on':'')+'" data-imp="cat" data-v="'+impEsc(c.n)+'">'+c.e+' '+impEsc(c.n)+'</button>').join('');
    let hostControls=impHost
      ? '<div class="sec"><h3><span>How many impostors</span><span>max '+maxI+'</span></h3><div class="row" style="justify-content:center;gap:28px"><button type="button" class="ib" data-imp="imp-" '+(curImp<=1?'disabled':'')+'>−</button><b style="font-size:34px">'+curImp+'</b><button type="button" class="ib" data-imp="imp+" '+(curImp>=maxI?'disabled':'')+'>+</button></div></div>'
        +'<div class="sec"><h3><span>Hints &amp; special roles</span></h3><div class="chips"><button type="button" class="chip '+(impMeta.hints!==false?'on':'')+'" data-imp="hints">💡 Hints: '+(impMeta.hints!==false?'On':'Off')+'</button><button type="button" class="chip '+(impMeta.jester?'on':'')+'" data-imp="jester">🃏 Jester: '+(impMeta.jester?'On':'Off')+'</button></div>'
        +(impMeta.jester?'<p class="idg-small" style="margin:8px 0 0">Jester knows the word &amp; one Impostor. During voting, tap a player for Impostor (red) or their 🃏 button for Jester (purple).</p>':'')
        +'<h3 style="margin-top:14px"><span>Voting timer</span></h3><div class="chips">'+[0,60,120,180,300].map(s=>'<button type="button" class="chip '+(vSecs===s?'on':'')+'" data-imp="voteTimer" data-v="'+s+'">'+(s?(s/60)+' min':'Off')+'</button>').join('')+'</div>'
        +'<h3 style="margin-top:14px"><span>Discussion timer (optional)</span></h3><div class="chips">'+[0,120,180,300,480].map(s=>'<button type="button" class="chip '+(dSecs===s?'on':'')+'" data-imp="discussTimer" data-v="'+s+'">'+(s?(s/60)+' min':'Off')+'</button>').join('')+'</div></div>'
        +'<div class="sec"><h3><span>Categories ('+cats.length+' · '+IMP_CATS().filter(c=>cats.includes(c.n)).reduce((a,c)=>a+c.w.length,0)+' words)</span><span><a data-imp="allcats" style="color:var(--ac);cursor:pointer">All</a> / <a data-imp="nonecats" style="color:var(--ac);cursor:pointer">None</a></span></h3><div class="chips">'+catChips(false)+'</div><h3 style="margin-top:14px"><span>🌶️ Spicy (18+)</span><span><a data-imp="allspicy" style="color:var(--ac);cursor:pointer">All</a> / <a data-imp="nonespicy" style="color:var(--ac);cursor:pointer">None</a></span></h3><div class="chips">'+catChips(true)+'</div></div>'
        +'<button class="btn" data-imp="start" '+(ps.length<3||!cats.length?'disabled':'')+'>'+(ps.length<3?'Need at least 3 players ('+ps.length+'/3)':(!cats.length?'Pick at least 1 category':'Deal roles & start'))+'</button>'
      : '<div class="sec"><h3>Room settings (host controls)</h3><p class="idg-small" style="margin:0">🕵️ '+curImp+' '+(curImp===1?'impostor':'impostors')+' · 💡 Hints '+(impMeta.hints!==false?'On':'Off')+' · 🃏 Jester '+(impMeta.jester?'On':'Off')+' · ⏱ Vote timer '+(vSecs?(vSecs/60)+' min':'Off')+' · '+cats.length+' categories</p></div><p class="idg-intro">Waiting for the host to start…</p>';
    impMount('<div class="idg-intro"><p>ROOM CODE</p><div class="idg-code">'+impRoom+'</div><p style="text-align:center">Share with your group (3+ players).</p></div>'
      +'<div class="sec"><h3>Players · '+ps.length+'</h3>'+ps.map(id=>'<div class="idg-player"><img class="idg-avatar" src="'+impEsc(impPlayers[id]?.photo)+'" alt=""><b>'+impEsc(impName(id))+'</b>'+(id===H.uid?' · You':'')+(id===impMeta.hostUid?' · Host':'')+'</div>').join('')+'</div>'
      +hostControls
      +'<button class="btn ghost" data-imp="leave">Leave room</button>');
    return;
  }
  if(impScreen==="finished"||impState.phase==="finished"){
    let rows=impScoreRows(),topPts=rows.length?rows[0].pts:0,lowPts=rows.length?rows[rows.length-1].pts:0;
    let winners=rows.filter(r=>r.pts===topPts&&(topPts>0||rows.length>0));
    let losers=rows.length>1&&lowPts<topPts?rows.filter(r=>r.pts===lowPts):[];
    let winTitle=topPts>0?winners.map(w=>impName(w.id)).join(" & "):"All tied at 0";
    let winSub=topPts>0?(winners.length>1?"Tied for 1st with ":"Won with ")+topPts+" "+(topPts===1?"point":"points")+"!":"Play a round to score points.";
    let loserHtml=losers.length?'<div class="imp-loser-card"><small>'+(losers.length>1?'BOTTOM OF THE TABLE':'BIGGEST LOSER')+'</small><div class="imp-loser-avatars">'+losers.map(l=>'<img src="'+impEsc(impPlayers[l.id]?.photo)+'" alt="">').join('')+'</div><h2>'+impEsc(losers.map(l=>impName(l.id)).join(" & "))+'</h2><p class="dim" style="color:#ffd1dc">Finished last with '+lowPts+' '+(lowPts===1?'point':'points')+'</p></div>':'';
    impMount('<div class="b-winner"><div>🏆</div><p>'+(winners.length>1&&topPts>0?'JOINT WINNERS':'GAME WINNER')+'</p><h1>'+impEsc(winTitle)+'</h1>'
      +(topPts>0?'<div class="nhie-winner-avatars">'+winners.map(w=>'<img src="'+impEsc(impPlayers[w.id]?.photo)+'" alt="">').join('')+'</div>':'')
      +'<p class="b-winner-caption">'+impEsc(winSub)+'</p></div>'
      +loserHtml
      +'<div class="sec"><h3><span>Final scoreboard</span><span>'+(+impState.round||0)+' rounds</span></h3>'+rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><img class="idg-avatar" src="'+impEsc(impPlayers[r.id]?.photo)+'" alt=""><b>'+impEsc(impName(r.id))+'</b><span class="idg-score-num">'+r.pts+' '+(r.pts===1?'pt':'pts')+'</span></div>').join('')+'</div>'
      +(impHost?'<button class="btn" data-imp="returnlobby">Return everyone to lobby</button><button class="btn ghost" data-imp="close">Close room</button>':'<p class="idg-small" style="text-align:center">Waiting for the host to return everyone to the lobby.</p><button class="btn ghost" data-imp="leave">Leave room</button>'));
    return;
  }
  let phase=impState.phase||"roles",rn=+impState.round||1;
  if(phase==="roles"){
    let seenCount=ps.filter(id=>impSeen[id]).length,allSeen=seenCount>=ps.length&&ps.length>0;
    let seenList='<div class="sec"><h3><span>Role check</span><span>'+seenCount+' / '+ps.length+' seen</span></h3>'
      +ps.map(id=>{const ok=Boolean(impSeen[id]);return '<div class="idg-player"><img class="idg-avatar" style="width:42px;height:42px" src="'+impEsc(impPlayers[id]?.photo)+'" alt=""><b>'+impEsc(impName(id))+'</b>'+(id===H.uid?' · You':'')+'<span class="b-who-badge '+(ok?'ok':'wait')+'">'+(ok?'✓ Seen role':'… Waiting')+'</span></div>'}).join('')+'</div>';
    let hostBtns=impHost
      ? '<button class="btn" data-imp="begin-round" '+(!allSeen?'disabled':'')+'>'+(allSeen?'Start round':'Waiting for everyone to peek ('+seenCount+'/'+ps.length+')')+'</button>'
        +'<button class="btn ghost" data-imp="endgame">End game &amp; show results</button>'
      : '<p class="idg-small" style="text-align:center">'+(allSeen?'Everyone has seen their role! Waiting for the host to start…':'Hold the card above to see your secret role.')+'</p>';
    impMount('<div class="idg-intro"><b>ROUND '+rn+' · CHECK YOUR ROLE</b><p>Hold the card below to privately view your role. Lift your finger to hide it immediately.</p></div>'+impHoldCardHtml(false)+seenList+hostBtns);
    return;
  }
  if(phase==="playing"){
    let timerBox=+impState.roundUntil>0?'<div class="idg-timer"><strong>Discussion timer</strong><b id="imp-round-clock">--:--</b></div>':'';
    let hostBtns=impHost
      ? '<button class="btn red" data-imp="to-vote">Finish round &amp; start voting</button><button class="btn ghost" data-imp="endgame">End game &amp; show results</button>'
      : '<p class="idg-small" style="text-align:center">Discuss clues out loud. The host will start voting when the group is ready.</p>';
    impMount('<div class="idg-intro"><b>ROUND '+rn+' · '+impEsc(impName(impState.startUid))+' STARTS!</b><p>Go around the group giving one clue about the word without saying it. Hold the card below anytime if you need to check your role again.</p></div>'
      +timerBox
      +impHoldCardHtml(true)
      +hostBtns);
    impSyncClocks();
    return;
  }
  if(phase==="voting"){
    let maxI=Math.max(1,+impState.impCount||1),hasJester=Boolean(impState.jesterOn);
    let votedCount=ps.filter(id=>impVoteStatus[id]).length,allVoted=votedCount>=ps.length&&ps.length>0,iVoted=Boolean(impVoteStatus[H.uid]);
    let timerBox=+impState.voteUntil>0?'<div class="idg-timer"><strong>Voting closes in</strong><b id="imp-vote-clock">--:--</b></div>':'';
    let slots='<div class="imp-vote-bar"><span class="imp-slot-pill red">🕵️ Impostor: '+impPickImps.length+' / '+maxI+'</span>'
      +(hasJester?'<span class="imp-slot-pill purple">🃏 Jester: '+(impPickJester?1:0)+' / 1</span>':'')
      +((impPickImps.length||impPickJester)?'<button type="button" class="chip" style="padding:4px 10px;font-size:12px;margin-left:auto" data-imp="vclear">Clear</button>':'')
      +'</div>';
    let hintLine='<p class="idg-small" style="margin:0 0 8px">Tap a player to vote <b style="color:#ff8ea3">Impostor</b>'+(hasJester?' · Tap <b style="color:#d6bcff">🃏</b> on the right for Jester (optional)':'')+'. '+(maxI>1?'Top '+maxI+' most-voted players are accused — catching even 1 impostor scores points!':'Most-voted player is accused.')+'</p>';
    let pickList=ps.map(id=>{
      const self=id===H.uid,impIdx=impPickImps.indexOf(id),isImpPick=impIdx>=0,isJestPick=impPickJester===id;
      const cls=isImpPick?'v-imp':isJestPick?'v-jester':'';
      const tag=self?'You':isImpPick?(maxI>1?'🕵️ #'+(impIdx+1):'🕵️ Impostor'):isJestPick?'🃏 Jester':'Vote';
      const btn='<button type="button" class="imp-vote-pick '+cls+'" data-imp="vpick" data-v="'+impEsc(id)+'" '+(self?'disabled':'')+'><img class="idg-avatar" style="width:42px;height:42px" src="'+impEsc(impPlayers[id]?.photo)+'" alt=""><b>'+impEsc(impName(id))+'</b><span class="imp-vote-tag">'+tag+'</span></button>';
      if(!hasJester)return btn;
      return '<div class="imp-vote-row">'+btn+'<button type="button" class="imp-jbtn'+(isJestPick?' on':'')+'" data-imp="vjester" data-v="'+impEsc(id)+'" '+(self?'disabled':'')+' aria-label="Vote '+impEsc(impName(id))+' as Jester"><span>🃏</span>'+(isJestPick?'On':'Jester')+'</button></div>';
    }).join('');
    let statusList='<div class="sec"><h3><span>Votes locked in</span><span>'+votedCount+' / '+ps.length+'</span></h3>'
      +ps.map(id=>{const ok=Boolean(impVoteStatus[id]);return '<div class="idg-player" style="padding:7px 10px"><img class="idg-avatar" style="width:36px;height:36px" src="'+impEsc(impPlayers[id]?.photo)+'" alt=""><b>'+impEsc(impName(id))+'</b><span class="b-who-badge '+(ok?'ok':'wait')+'">'+(ok?'✓ Voted':'… Voting')+'</span></div>'}).join('')+'</div>';
    let hostBtns=impHost
      ? '<button class="btn red" data-imp="force-reveal">'+(allVoted?'Reveal results now':'End voting early &amp; reveal ('+votedCount+'/'+ps.length+')')+'</button><button class="btn ghost" data-imp="endgame">End game &amp; show results</button>'
      : '';
    impMount('<div class="idg-intro"><b>ROUND '+rn+' · VOTE NOW</b><p>Pick '+maxI+' '+(maxI===1?'suspect':'suspects')+' as Impostor'+(hasJester?' (plus optional Jester)':'')+'. Countdown starts automatically when everyone locks in.</p></div>'
      +timerBox
      +'<div class="sec"><h3><span>Cast your vote</span><span>'+(iVoted?'✓ Locked in':'Required')+'</span></h3>'+slots+hintLine+(impVoteMsg?'<div class="idg-error" style="margin:6px 0">'+impEsc(impVoteMsg)+'</div>':'')+pickList
      +'<button class="btn" data-imp="submit-vote" '+(impPickImps.length!==maxI?'disabled':'')+'>'+(iVoted?'Update my vote':'Lock in vote')+'</button>'
      +(iVoted?'<p class="idg-small" style="text-align:center">✓ Vote saved. You can still tweak it until everyone locks in.</p>':'')+'</div>'
      +statusList+impHoldCardHtml(true)+hostBtns);
    impSyncClocks();
    return;
  }
  if(phase==="countdown"){
    let maxI=Math.max(1,+impState.impCount||1);
    let initNum=impCdLast||"3";
    impMount('<div class="nhie-countdown-wrap"><span class="nhie-cd-kicker">ROUND '+rn+' · VOTES ARE IN</span><h2 class="nhie-cd-title">Revealing the '+(maxI>1?'impostors':'impostor')+'…</h2><div class="nhie-cd-ring"><span id="imp-cd-num" class="nhie-cd-num nhie-pop">'+initNum+'</span></div><p class="dim">Did the group catch them?</p></div>');
    impStartCdTick();
    return;
  }
  if(phase==="reveal"){
    let rev=impState.reveal||{},imps=Array.isArray(rev.imps)?rev.imps:[],accused=Array.isArray(rev.accusedImps)?rev.accusedImps:[],redCounts=rev.redCounts||{},purpleCounts=rev.purpleCounts||{},pts=rev.roundPoints||{};
    let caughtImps=Array.isArray(rev.caughtImps)?rev.caughtImps:imps.filter(id=>accused.includes(id));
    let escapedImps=Array.isArray(rev.escapedImps)?rev.escapedImps:imps.filter(id=>!accused.includes(id));
    let tiedPlayers=Array.isArray(rev.tiedPlayers)?rev.tiedPlayers:[];
    let outcome=rev.outcome||(caughtImps.length===imps.length&&imps.length>0?"civ":caughtImps.length>0?"partial":"imp");
    let caughtStr=caughtImps.map(id=>impName(id)).join(" & "),escapedStr=escapedImps.map(id=>impName(id)).join(" & ");
    let outcomeTitle=outcome==="civ"
      ? (imps.length>1?"ALL IMPOSTORS CAUGHT!":"IMPOSTOR CAUGHT!")
      : outcome==="partial"
        ? ("PARTIAL CATCH! ("+caughtImps.length+"/"+imps.length+")")
        : (imps.length>1?"ALL IMPOSTORS ESCAPED!":"IMPOSTOR ESCAPED!");
    let outcomeDesc=outcome==="civ"
      ? ("Group nailed "+caughtStr+" — Civilians score +"+caughtImps.length+(caughtImps.length===1?" pt!":" pts!"))
      : outcome==="partial"
        ? ("Caught "+caughtStr+" (+0), but "+escapedStr+" escaped (+1 pt)! Civilians still earn +"+caughtImps.length+(caughtImps.length===1?" pt.":" pts."))
        : (rev.tieOnImp&&tiedPlayers.length
            ? ("Vote tied between "+tiedPlayers.map(id=>impName(id)).join(", ")+" — "+escapedStr+" escaped (+2 pts)!")
            : (escapedStr+" dodged the vote and scored +2 pts!"));
    // Build voter map for each target so everyone sees WHO voted for WHOM
    let redVotersByTarget={};
    ps.forEach(id=>redVotersByTarget[id]=[]);
    Object.entries(impVotes||{}).forEach(([vid,v])=>{
      if(!v)return;
      (Array.isArray(v.imps)?v.imps:[]).forEach(t=>{if(redVotersByTarget[t])redVotersByTarget[t].push(impName(vid))});
    });
    // Sort players by red vote count descending for the Most Voted tally
    let tallyRows=ps.map(id=>({id,c:+redCounts[id]||0,voters:redVotersByTarget[id]||[]})).sort((a,b)=>b.c-a.c||ps.indexOf(a.id)-ps.indexOf(b.id));
    let maxRed=Math.max(1,...tallyRows.map(x=>x.c));
    let tallyHtml=tallyRows.filter(x=>x.c>0||imps.includes(x.id)).map(row=>{
      const isI=imps.includes(row.id),isAcc=accused.includes(row.id),isTie=tiedPlayers.includes(row.id);
      const rowCls=isI&&isAcc?"caught":isI?"wrong":isAcc?"wrong":isTie?"tied":"";
      const badgeCls=isI&&isAcc?"caught":isI?"escaped":isAcc?"wrong":isTie?"tied":"safe";
      const badgeTxt=isI&&isAcc?"✓ Caught":isI?"🏃 Escaped":isAcc?"✗ Innocent":isTie?"⚖ Tied":"Safe";
      const pct=Math.round((row.c/maxRed)*100);
      const vTxt=row.voters.length?("Voted by: "+row.voters.join(", ")):"No votes";
      return '<div class="imp-tally-row '+rowCls+'"><div class="imp-tally-top"><img src="'+impEsc(impPlayers[row.id]?.photo)+'" alt=""><div class="imp-tally-name"><b>'+impEsc(impName(row.id))+(isI?' · 🕵️':'')+'</b><div class="imp-tally-voters">'+impEsc(vTxt)+'</div></div><div class="imp-tally-right"><span class="imp-tally-cnt">🔴 '+row.c+' '+(row.c===1?'vote':'votes')+'</span><span class="imp-tally-badge '+badgeCls+'">'+badgeTxt+'</span></div></div><div class="imp-tally-bar"><i style="width:'+pct+'%"></i></div></div>';
    }).join('');
    let tieExplain=rev.tieOnImp&&tiedPlayers.length
      ? '<div class="imp-tie-note">⚖️ <b>Tie at cutoff ('+(+rev.tieVotes||0)+' votes):</b> '+impEsc(tiedPlayers.map(id=>impName(id)).join(', '))+' tied for the remaining accusation slot, so no one in that tie was accused.</div>'
      : '';
    // Dedicated Impostor Verdict section separating each impostor
    let impCardsHtml=imps.map(id=>{
      const caught=caughtImps.includes(id),rc=+redCounts[id]||0,pEarned=+pts[id]||0;
      const hintTxt=rev.impHints&&rev.impHints[id]?'Hint: “'+rev.impHints[id]+'”':'No hint';
      return '<div class="imp-verdict-card '+(caught?'caught':'escaped')+'"><img src="'+impEsc(impPlayers[id]?.photo)+'" alt=""><div style="min-width:0;flex:1"><b>'+impEsc(impName(id))+'</b><div class="idg-small">'+(caught?'✅ Caught ('+rc+' votes)':'🏃 Escaped ('+rc+' votes)')+' · '+impEsc(hintTxt)+'</div></div><span class="imp-pt-badge '+(pEarned?'win':'zero')+'">'+(pEarned?'+'+pEarned+(pEarned===1?' pt':' pts'):'+0')+'</span></div>';
    }).join('');
    let jesterBanner=rev.jester
      ? '<div class="result-link"><p class="dim">🃏 JESTER REVEAL</p><p style="margin:6px 0 0"><b>'+impEsc(impName(rev.jester))+'</b> was paired with <b>'+impEsc(impName(rev.buddy))+'</b>.</p>'+(rev.jesterCaught?'<div class="drink" style="font-size:18px;padding:12px;margin-top:10px">🍺 Exposed by purple votes! '+impEsc(impName(rev.jester))+' got caught!</div>':'<p class="dim" style="font-size:14px;margin:6px 0 0">'+(outcome==="civ"?'Stayed hidden, but civilians caught every impostor (+0).':'Stayed hidden while impostors escaped (+'+(+pts[rev.jester]||0)+' pts)!')+'</p>')+'</div>'
      : '';
    let rolesHtml=ps.map(id=>{
      const isI=imps.includes(id),isJ=rev.jester===id,cls=isI?'imp':isJ?'jest':'crew',lbl=isI?(caughtImps.includes(id)?'🕵️ Impostor · Caught':'🕵️ Impostor · Escaped'):isJ?'🃏 Jester':'✅ Civilian';
      const rc=+redCounts[id]||0,pc=+purpleCounts[id]||0,pEarned=+pts[id]||0;
      return '<div class="idg-player"><img class="idg-avatar" style="width:42px;height:42px" src="'+impEsc(impPlayers[id]?.photo)+'" alt=""><div style="min-width:0;flex:1"><b>'+impEsc(impName(id))+'</b><div><span class="imp-role-pill '+cls+'">'+lbl+'</span></div>'+(pc?'<div class="idg-small">🟣 '+pc+' Jester '+(pc===1?'vote':'votes')+'</div>':'')+'</div><span class="imp-pt-badge '+(pEarned?'win':'zero')+'">'+(pEarned?'+'+pEarned+(pEarned===1?' pt':' pts'):'+0')+'</span></div>';
    }).join('');
    impMount('<div class="imp-outcome-banner '+outcome+'"><small>ROUND '+rn+' RESULT</small><h2>'+outcomeTitle+'</h2><p>'+impEsc(outcomeDesc)+'</p></div>'
      +'<div class="result-head"><p class="dim">THE SECRET WORD</p><h2>'+impEsc(rev.word||"")+'</h2><p class="dim">'+impEsc(rev.emoji||"")+' '+impEsc(rev.cat||"")+'</p></div>'
      +'<div class="sec"><h3><span>🕵️ Impostor verdict</span><span>'+caughtImps.length+'/'+imps.length+' caught</span></h3><div class="imp-verdict-grid">'+impCardsHtml+'</div></div>'
      +'<div class="sec"><h3><span>🗳️ Most voted</span><span>Top '+imps.length+' accused</span></h3><div class="imp-tally-list">'+tallyHtml+'</div>'+tieExplain+'<div class="imp-score-rule"><b>Scoring:</b> Civilians earn <b>+1 pt per caught impostor</b>. Caught impostors get <b>+0</b>. Surviving impostors earn <b>+1 pt</b> (or <b>+2 pts</b> if every impostor escapes).</div></div>'
      +jesterBanner
      +'<div class="sec"><h3>All players &amp; round points</h3>'+rolesHtml+'</div>'
      +(impHost?'<button class="btn" data-imp="next-round">Next round</button><button class="btn ghost" data-imp="returnlobby">Back to lobby &amp; settings</button><button class="btn ghost" data-imp="endgame">End game &amp; show results</button>':'<p class="idg-small" style="text-align:center">Waiting for the host to start the next round…</p>'));
    return;
  }
}
async function impCheckHostAuto(){
  if(!impHost||!impRoom)return;
  const phase=impState.phase,r=+impState.round||1;
  if(phase==="voting"){
    const ps=impIds();
    const allVoted=ps.length>0&&ps.every(id=>impVoteStatus[id]);
    const expired=+impState.voteUntil>0&&Date.now()>=+impState.voteUntil;
    if(allVoted||expired)await impLaunchCountdown(r);
  }else if(phase==="countdown"&&impState.countdownUntil&&Date.now()>=+impState.countdownUntil){
    await impRevealRound(r);
  }
}
async function impDealRound(nextRound){
  if(!impHost)throw Error("Only the host can start a round.");
  const ps=impIds();
  if(ps.length<3)throw Error("At least 3 players must join.");
  const cats=impGetCats();
  if(!cats.length)throw Error("Pick at least one category first.");
  const picked=window.CHIF_IMP.pickWord(cats,"on");
  if(!picked)throw Error("Pick at least one category first.");
  const {word,hints:hs,cat,emoji,category}=picked;
  const impCount=Math.min(Math.max(1,+impMeta.impCount||1),impMaxImps(ps.length));
  const {imps,crew}=window.CHIF_IMP.pickImpostors(ps,impCount,"on");
  const pickedHints=window.CHIF_IMP.pickHints(hs,category,imps.length);
  const impHints={};
  imps.forEach((id,k)=>{impHints[id]=pickedHints[k]});
  const jester=impMeta.jester&&crew.length>1?crew[0]:null;
  const buddy=jester?imps[window.CHIF_IMP.randInt(imps.length)]:null;
  const startUid=window.CHIF_IMP.pickStarter(ps,"on");
  const hintsOn=impMeta.hints!==false;
  const rolesObj={};
  ps.forEach(id=>{
    if(id===jester){
      rolesObj[id]={role:"jester",word,cat,emoji,buddyName:impName(buddy)};
    }else if(imps.includes(id)){
      rolesObj[id]={role:"imp",cat,emoji,hint:hintsOn?(impHints[id]||""):"",jesterName:(jester&&buddy===id)?impName(jester):""};
    }else{
      rolesObj[id]={role:"crew",word,cat,emoji};
    }
  });
  await Promise.all([
    set(impR("impRoles/"+nextRound),rolesObj),
    set(impR("impSecret/"+nextRound),{word,cat,emoji,imps,impHints:hintsOn?impHints:{},jester,buddy,startUid}),
    remove(impR("impSeen/"+nextRound)),
    remove(impR("impVotes/"+nextRound)),
    remove(impR("impVoteStatus/"+nextRound))
  ]);
  await update(impR("impState"),{
    hostUid:H.uid,
    phase:"roles",
    round:nextRound,
    impCount,
    jesterOn:Boolean(jester),
    startUid,
    roundUntil:0,
    voteUntil:0,
    countdownUntil:0,
    reveal:null
  });
}
async function impBeginRound(){
  if(!impHost||impState.phase!=="roles")return;
  const dSecs=+impMeta.discussTimer||0;
  await update(impR("impState"),{phase:"playing",roundUntil:dSecs?Date.now()+dSecs*1000:0});
}
async function impStartVoting(){
  if(!impHost||impState.phase!=="playing")return;
  const vSecs=impMeta.voteTimer==null?180:+impMeta.voteTimer;
  await update(impR("impState"),{phase:"voting",roundUntil:0,voteUntil:vSecs?Date.now()+vSecs*1000:0});
}
async function impLaunchCountdown(targetRound){
  const key="cd:"+targetRound;
  if(!impHost||impAutoLock===key)return;
  impAutoLock=key;
  try{
    const st=(await get(impR("impState"))).val()||{};
    if(st.phase!=="voting"||+st.round!==+targetRound)return;
    await update(impR("impState"),{phase:"countdown",voteUntil:0,countdownUntil:Date.now()+3300});
  }finally{
    if(impAutoLock===key)impAutoLock="";
  }
}
async function impRevealRound(targetRound){
  const key="rev:"+targetRound;
  if(!impHost||impAutoLock===key)return;
  impAutoLock=key;
  try{
    const [stSnap,secSnap,votesSnap]=await Promise.all([
      get(impR("impState")),
      get(impR("impSecret/"+targetRound)),
      get(impR("impVotes/"+targetRound))
    ]);
    const st=stSnap.val()||{},sec=secSnap.val()||{},vmap=votesSnap.val()||{};
    if(st.phase!=="countdown"||+st.round!==+targetRound)return;
    const ps=impIds(),imps=Array.isArray(sec.imps)?sec.imps:[],impCount=imps.length||1;
    const redCounts={},purpleCounts={};
    ps.forEach(id=>{redCounts[id]=0;purpleCounts[id]=0});
    Object.values(vmap).forEach(v=>{
      if(!v)return;
      (Array.isArray(v.imps)?v.imps:[]).forEach(t=>{if(t in redCounts)redCounts[t]++});
      if(v.jester&&v.jester in purpleCounts)purpleCounts[v.jester]++;
    });
    // Tier-by-tier accusation: clear top vote-getters are ALWAYS accused even if lower slots tie!
    const rankedRed=ps.map(id=>({id,c:redCounts[id]||0})).filter(x=>x.c>0).sort((a,b)=>b.c-a.c);
    let accusedImps=[],tieOnImp=false,tiedPlayers=[],tieVotes=0,i=0;
    while(i<rankedRed.length&&accusedImps.length<impCount){
      const vc=rankedRed[i].c;
      const tier=[];
      while(i<rankedRed.length&&rankedRed[i].c===vc){tier.push(rankedRed[i].id);i++}
      const remSlots=impCount-accusedImps.length;
      if(tier.length<=remSlots){
        accusedImps.push(...tier);
      }else{
        tieOnImp=true;
        tiedPlayers=tier;
        tieVotes=vc;
        break;
      }
    }
    const caughtImps=imps.filter(id=>accusedImps.includes(id));
    const escapedImps=imps.filter(id=>!accusedImps.includes(id));
    const civiliansWin=caughtImps.length===imps.length&&imps.length>0;
    const outcome=civiliansWin?"civ":caughtImps.length>0?"partial":"imp";
    let accusedJester=null,jesterCaught=false;
    if(sec.jester){
      const rankedPurple=ps.map(id=>({id,c:purpleCounts[id]||0})).filter(x=>x.c>0).sort((a,b)=>b.c-a.c);
      if(rankedPurple.length&&(rankedPurple.length===1||rankedPurple[0].c>rankedPurple[1].c)){
        accusedJester=rankedPurple[0].id;
        jesterCaught=accusedJester===sec.jester;
      }
    }
    const roundPoints={};
    ps.forEach(id=>{
      const isI=imps.includes(id),isJ=sec.jester===id;
      if(isI){
        // Separated per-impostor scoring: caught = 0, escaped = +2 (clean sweep) or +1 (partial escape)
        roundPoints[id]=caughtImps.includes(id)?0:(caughtImps.length===0?2:1);
      }else if(isJ){
        roundPoints[id]=(jesterCaught||civiliansWin)?0:(caughtImps.length===0?2:1);
      }else{
        // Civilians earn +1 pt for EACH impostor caught!
        roundPoints[id]=caughtImps.length;
      }
    });
    await set(impR("impScores/"+targetRound),roundPoints);
    await update(impR("impState"),{
      phase:"reveal",
      countdownUntil:0,
      reveal:{
        word:sec.word||"",cat:sec.cat||"",emoji:sec.emoji||"",
        imps,impHints:sec.impHints||{},jester:sec.jester||null,buddy:sec.buddy||null,
        accusedImps,caughtImps,escapedImps,tieOnImp,tiedPlayers,tieVotes,
        civiliansWin,outcome,accusedJester,jesterCaught,
        redCounts,purpleCounts,roundPoints
      }
    });
  }finally{
    if(impAutoLock===key)impAutoLock="";
  }
}
function impToggleVotePick(targetUid){
  if(impState.phase!=="voting"||!targetUid||targetUid===H.uid)return;
  impVoteMsg="";
  const maxI=Math.max(1,+impState.impCount||1);
  if(impPickImps.includes(targetUid)){
    impPickImps=impPickImps.filter(x=>x!==targetUid);
  }else{
    if(impPickJester===targetUid)impPickJester="";
    if(impPickImps.length<maxI){
      impPickImps=[...impPickImps,targetUid];
    }else if(maxI===1){
      impPickImps=[targetUid];
    }else{
      impVoteMsg="You already picked "+maxI+" suspects. Tap a red player to unselect them first.";
    }
  }
  impRender();
}
function impToggleJesterPick(targetUid){
  if(impState.phase!=="voting"||!impState.jesterOn||!targetUid||targetUid===H.uid)return;
  impVoteMsg="";
  if(impPickJester===targetUid){
    impPickJester="";
  }else{
    impPickImps=impPickImps.filter(x=>x!==targetUid);
    impPickJester=targetUid;
  }
  impRender();
}
async function impSubmitVote(){
  if(impState.phase!=="voting")return;
  const maxI=Math.max(1,+impState.impCount||1),hasJester=Boolean(impState.jesterOn);
  const cleanImps=[...new Set(impPickImps)].filter(id=>id&&id!==H.uid&&impPlayers[id]);
  const cleanJester=hasJester&&impPickJester&&impPickJester!==H.uid&&!cleanImps.includes(impPickJester)&&impPlayers[impPickJester]?impPickJester:null;
  if(cleanImps.length!==maxI)throw Error("Select "+maxI+" "+(maxI===1?"impostor":"impostors")+" (red) before locking in.");
  const r=+impState.round||1;
  await set(impR("impVotes/"+r+"/"+H.uid),{imps:cleanImps,jester:cleanJester});
  await set(impR("impVoteStatus/"+r+"/"+H.uid),Date.now());
  impVoteStatus={...impVoteStatus,[H.uid]:Date.now()};
  impVoteMsg="";
  queueDraw("imp",impRender);
}
async function impMarkSeen(){
  if(!impRoom||!H.uid||!impState.round||impSeen[H.uid])return;
  const r=+impState.round;
  impSeen={...impSeen,[H.uid]:Date.now()};
  try{await set(impR("impSeen/"+r+"/"+H.uid),Date.now())}catch(e){console.warn("impSeen write",e)}
}
async function impSync(code,isHost){
  impStop();impSyncErr=false;impRoom=code;impHost=isHost;impScreen="lobby";impErr="";impScoreOpen=false;impRole=null;impSeen={};impVotes={};impVoteStatus={};impScores={};impPickImps=[];impPickJester="";impVoteMsg="";
  impUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{if(!s.exists()||s.val()?.gameType!=="impOnline"){impMain();return}impMeta=s.val()||{};queueDraw("imp",impRender)},e=>{impErr="Room settings sync failed: "+e.message;queueDraw("imp",impRender)}));
  impUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{impPlayers=chifActivePlayersMap(s.val());impCheckHostAuto();queueDraw("imp",impRender)},e=>{impErr="Player list sync failed: "+e.message;queueDraw("imp",impRender)}));
  impUn.push(onValue(ref(db,"rooms/"+code+"/impScores"),s=>{impScores=s.val()||{};if(impScoreOpen||impScreen==="finished")queueDraw("imp",impRender)},e=>console.warn("impScores listener",e)));
  impUn.push(onValue(ref(db,"rooms/"+code+"/impState"),s=>{
    if(!s.exists()){impScreen="lobby";queueDraw("imp",impRender);return}
    const st=s.val()||{};
    impState=st;
    if(st.phase==="closed"){remove(ref(db,"rooms/"+code+"/players/"+H.uid)).catch(()=>{}).finally(()=>{if(impRoom===code)impMain()});return}
    if(st.phase==="waiting"){impStopCd();impStopClocks();impClearRoundSubs();impRole=null;impSeen={};impVotes={};impVoteStatus={};impPickImps=[];impPickJester="";impVoteMsg="";impScoreOpen=false;impHolding=false;impScreen="lobby"}
    else if(st.phase==="finished"){impStopCd();impStopClocks();impScoreOpen=false;impHolding=false;impScreen="finished";if(typeof chifRewardFromScoreMap==="function")chifRewardFromScoreMap("imp_"+code+"_"+(st.round||1),impScores,Object.keys(impPlayers||{}),"Impostor")}
    else{
      impScreen="game";
      if(st.phase!=="countdown")impStopCd();
      if(st.round&&impRoundSub!==+st.round){
        impClearRoundSubs();
        impRoundSub=+st.round;
        impRole=null;impSeen={};impVotes={};impVoteStatus={};impPickImps=[];impPickJester="";impVoteMsg="";impHolding=false;
        const r=st.round;
        impRoundUn.push(onValue(ref(db,"rooms/"+code+"/impRoles/"+r+"/"+H.uid),x=>{impRole=x.val()||null;queueDraw("imp",impRender)},e=>{impErr="Could not load your role: "+e.message;queueDraw("imp",impRender)}));
        impRoundUn.push(onValue(ref(db,"rooms/"+code+"/impSeen/"+r),x=>{impSeen=x.val()||{};queueDraw("imp",impRender)},e=>console.warn("impSeen listener",e)));
        impRoundUn.push(onValue(ref(db,"rooms/"+code+"/impVoteStatus/"+r),x=>{impVoteStatus=x.val()||{};impCheckHostAuto();queueDraw("imp",impRender)},e=>console.warn("impVoteStatus listener",e)));
        impRoundUn.push(onValue(ref(db,"rooms/"+code+"/impVotes/"+r+"/"+H.uid),x=>{
          const v=x.val();
          if(v&&!impPickImps.length&&!impPickJester){
            impPickImps=Array.isArray(v.imps)?v.imps:[];
            impPickJester=v.jester||"";
            queueDraw("imp",impRender);
          }
        },()=>{}));
      }
      if(st.phase==="reveal"&&st.round&&!impRoundUn.votes){
        impRoundUn.votes=onValue(ref(db,"rooms/"+code+"/impVotes/"+st.round),x=>{impVotes=x.val()||{};queueDraw("imp",impRender)},e=>{impErr="Could not load round votes: "+e.message;queueDraw("imp",impRender)});
      }
      if(st.phase==="voting"||st.phase==="countdown")impCheckHostAuto();
    }
    queueDraw("imp",impRender);
  },e=>{impSyncErr=true;impErr="Game sync failed: "+e.message;queueDraw("imp",impRender)}));
}
async function impCreate(){
  if(!H.uid)throw Error("Firebase is still signing in.");
  let p=await getProfile(),code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
  impRoom=code;impHost=true;
  window.CHIF_IMP.reset("on");impMeta={hostUid:H.uid,gameType:"impOnline",impCount:1,hints:true,jester:false,voteTimer:180,discussTimer:0,cats:IMP_DEFAULT_CATS(),catsSet:true};
  await set(ref(db,"rooms/"+code+"/meta"),impMeta);
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  await set(ref(db,"rooms/"+code+"/impState"),{hostUid:H.uid,phase:"waiting",round:0});
  saveSession("impOnline",code,true,p);
  await impSync(code,true);
}
async function impJoin(){
  const code=(document.getElementById("imp-code")?.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"impOnline");
  let p=await getProfile();
  if(code.length!==7)throw Error("Enter the 7-character room code.");
  let m=await get(ref(db,"rooms/"+code+"/meta"));
  if(!m.exists()||m.val()?.gameType!=="impOnline")throw Error("That Impostor Online room was not found.");
  impRoom=code;
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  let st;
  try{st=await get(ref(db,"rooms/"+code+"/impState"))}catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));impRoom="";throw e}
  if(st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));impRoom="";throw Error("This game has already started.")}
  impHost=false;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("impOnline",code,false,p);
  await impSync(code,false);
}
async function impEndGame(){
  if(!impHost)throw Error("Only the host can end the game.");
  impStopCd();impStopClocks();
  await update(impR("impState"),{phase:"finished",roundUntil:0,voteUntil:0,countdownUntil:0});
}
async function impReturnLobby(){
  if(!impHost)throw Error("Only the host can return everyone to the lobby.");
  impStopCd();impStopClocks();
  if(impState.phase==="finished"){
    await Promise.all([remove(impR("impScores")),remove(impR("impRoles")),remove(impR("impSecret")),remove(impR("impSeen")),remove(impR("impVotes")),remove(impR("impVoteStatus"))]);
    await update(impR("impState"),{phase:"waiting",round:0,roundUntil:0,voteUntil:0,countdownUntil:0,reveal:null});
  }else{
    await update(impR("impState"),{phase:"waiting",roundUntil:0,voteUntil:0,countdownUntil:0,reveal:null});
  }
}
async function impLeave(){
  if(impRoom){
    if(impHost)await update(impR("impState"),{phase:"closed"});
    stopPresence();
    await remove(ref(db,"rooms/"+impRoom+"/players/"+H.uid));
  }
  impMain();
}
function impStartHold(e){
  const el=e.target.closest("[data-imphold]");
  if(!el)return;
  e.preventDefault();
  if(impHolding)return;
  impHolding=true;
  window.CHIF_SFX.play("cardFlip");
  el.classList.add("holding");
  impMarkSeen();
}
function impEndHold(){
  if(!impHolding)return;
  impHolding=false;
  const el=document.querySelector("[data-imphold]");
  if(el)el.classList.remove("holding");
}
document.addEventListener("pointerdown",impStartHold,true);
document.addEventListener("pointerup",impEndHold,true);
document.addEventListener("pointercancel",impEndHold,true);
document.addEventListener("touchend",impEndHold,true);
document.addEventListener("touchcancel",impEndHold,true);
document.addEventListener("contextmenu",e=>{if(e.target.closest("[data-imphold]"))e.preventDefault()},true);
window.addEventListener("blur",impEndHold);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")impEndHold()});
CHIF.input.onClick(["data-imp", "data-imphome"],async e=>{
  let home=e.target.closest("[data-imphome]");
  if(home){e.preventDefault();e.stopImmediatePropagation();H.uiFromHub="";impScreen="start";impErr="";impRender();return}
  let x=e.target.closest("[data-imp]");
  if(!x)return;
  e.preventDefault();e.stopImmediatePropagation();
  let a=x.dataset.imp;impErr="";
  try{
    if(a==="main"){if(impRoom&&!(await CHIF.ui.confirm(impHost?"Leave and close this room for everyone?":"Leave this room?")))return;await impLeave();return}
    if(a==="back"){
      if(impScreen==="create"||impScreen==="join"){impScreen="start";impRender();return}
      if(impScreen==="start"&&H.uiFromHub==="impostor"){impScreen="";uiOpenHub("impostor");return}
      if(impRoom){if((await CHIF.ui.confirm(impHost?"Leave and close this room for everyone?":"Leave this room?")))await impLeave();return}
      impMain();return;
    }
    if(a==="hostform"){H.resetInlineProfile();impScreen="create";impRender();return}
    if(a==="joinform"){H.resetInlineProfile();impJoinCode="";impScreen="join";impRender();return}
    if(a==="make"){await impCreate();return}
    if(a==="join"){await impJoin();return}
    if(a==="imp-"||a==="imp+"){
      if(!impHost)return;
      const mx=impMaxImps(impIds().length),cur=Math.min(Math.max(1,+impMeta.impCount||1),mx);
      const next=a==="imp-"?Math.max(1,cur-1):Math.min(mx,cur+1);
      await update(impR("meta"),{impCount:next});return;
    }
    if(a==="hints"){if(!impHost)return;await update(impR("meta"),{hints:impMeta.hints===false});return}
    if(a==="jester"){if(!impHost)return;await update(impR("meta"),{jester:!impMeta.jester});return}
    if(a==="voteTimer"){if(!impHost)return;await update(impR("meta"),{voteTimer:+x.dataset.v});return}
    if(a==="discussTimer"){if(!impHost)return;await update(impR("meta"),{discussTimer:+x.dataset.v});return}
    if(a==="cat"){
      if(!impHost)return;
      const cur=impGetCats(),v=x.dataset.v;
      const next=cur.includes(v)?cur.filter(c=>c!==v):[...cur,v];
      await update(impR("meta"),{cats:next.length?next:null,catsSet:true});return;
    }
    if(a==="allcats"){if(!impHost)return;await update(impR("meta"),{cats:IMP_CATS().map(c=>c.n),catsSet:true});return}
    if(a==="nonecats"){if(!impHost)return;await update(impR("meta"),{cats:null,catsSet:true});return}
    if(a==="allspicy"){
      if(!impHost)return;
      const next=[...new Set([...impGetCats(),...IMP_CATS().filter(c=>c.s).map(c=>c.n)])];
      await update(impR("meta"),{cats:next.length?next:null,catsSet:true});return;
    }
    if(a==="nonespicy"){
      if(!impHost)return;
      const next=impGetCats().filter(n=>!IMP_CATS().some(c=>c.s&&c.n===n));
      await update(impR("meta"),{cats:next.length?next:null,catsSet:true});return;
    }
    if(a==="start"){await impDealRound((+impState.round||0)+1);return}
    if(a==="next-round"){await impDealRound((+impState.round||0)+1);return}
    if(a==="begin-round"){await impBeginRound();return}
    if(a==="to-vote"){await impStartVoting();return}
    if(a==="vpick"){impToggleVotePick(x.dataset.v);return}
    if(a==="vjester"){impToggleJesterPick(x.dataset.v);return}
    if(a==="vclear"){impPickImps=[];impPickJester="";impVoteMsg="";impRender();return}
    if(a==="submit-vote"){await impSubmitVote();return}
    if(a==="force-reveal"){await impLaunchCountdown(+impState.round||1);return}
    if(a==="endgame"){if((await CHIF.ui.confirm("End the game now and show the winners & losers?")))await impEndGame();return}
    if(a==="returnlobby"){await impReturnLobby();return}
    if(a==="close"){if(impHost&&(await CHIF.ui.confirm("Close this room for everyone?")))await impLeave();return}
    if(a==="leave"){if(!impRoom||(await CHIF.ui.confirm(impHost?"Leave and close this room for everyone?":"Leave this room?")))await impLeave();return}
    if(a==="scoreboard"){impScoreOpen=true;impRender();return}
    if(a==="scoreboard-close"){if(e.target===x){impScoreOpen=false;impRender()}return}
  }catch(q){
    impErr=q.message||"Impostor Online could not be updated.";
    impRender();
  }
},true);
CHIF.input.onInput(["#imp-code"],e=>{
  if(e.target.id==="imp-code"&&impScreen==="join")impJoinCode=e.target.value;
},true);


  return {
    id: "impostor",
    kind: "imp",
    title: "Impostor Online",
    open: () => { impErr = ""; impScreen = "start"; impRender(); },
    onSync: async (code, isHost) => { impRoom = code; impHost = isHost; return impSync(code, isHost); },
    stopAll: () => { impStop(); impRoom = ""; impHost = false; impScreen = ""; impErr = ""; },
    render: impRender,
    getScreen: () => impScreen,
    getRoom: () => impRoom,
    isHost: () => impHost,
    setError: (msg) => { impErr = msg; impRender(); },
    retrySync: () => {
      if(!impRoom) return false;
      if(impSyncErr){ impSyncErr = false; impSync(impRoom, impHost); return true; }
      impCheckHostAuto();
      return true;
    },
    isLobbyScreen: (scr) => scr === "lobby",
    extractTournamentResult: (ctx, h) => {
      if(impRoom && impState?.phase === "finished"){
        const sp = Object.keys(impPlayers || {}).map(id => ({ name: impPlayers[id]?.name || "Player", score: +(impState.scores?.[id] || 0) })).sort((a, b) => b.score - a.score);
        return h.scoreRes("imp:" + impRoom + ":" + (impState.round || 1), sp);
      }
      return null;
    }
  };

}
