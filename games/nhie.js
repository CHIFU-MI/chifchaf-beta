/* ============================================================================
   CHIFCHAF Lazy Game Module — nhie (Phase 14B · v242)
   Loaded on demand via CHIF.loader.load('nhie')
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

let nhieSyncErr=false;
// NEVER HAVE I EVER (NHIE): isolated multiplayer state, 3s suspense countdown, anonymous voting, reprompt loop & scoreboard.
let nhieScreen="",nhieErr="",nhieRoom="",nhieHost=false,nhieMeta={},nhieState={},nhiePlayers={},nhieReady={},nhieMyPrompt=null,nhieVotes={},nhieVoteStatus={},nhieScores={},nhieScoreOpen=false,nhiePick="",nhieDraft="",nhieJoinCode="",nhieUn=[],nhieRoundUn=[],nhieRoundSub=0,nhieCdTimer=null,nhieCdLast="",nhieCdKey="",nhieCdEnd=0,nhieAutoLock="",nhieSubmitting=false;
const nhieR=p=>ref(db,"rooms/"+nhieRoom+"/"+p),nhieEsc=s=>esc(s);
const nhieIds=()=>Object.keys(nhiePlayers).sort((a,b)=>(nhiePlayers[a]?.joined||0)-(nhiePlayers[b]?.joined||0));
const nhieName=id=>(nhiePlayers[id]&&nhiePlayers[id].name)||"Player";
function nhieFormatPrompt(raw){
  let t=String(raw||"").trim().replace(/^never\s+have\s+i\s+ever[\s:,.\-–—…]*\s*/i,"").trim();
  return t;
}
function nhieStopCd(){if(nhieCdTimer){clearInterval(nhieCdTimer);nhieCdTimer=null}nhieCdLast="";nhieCdKey="";nhieCdEnd=0}
function nhieClearRoundSubs(){nhieRoundUn.forEach(f=>f&&f());if(nhieRoundUn.votes)nhieRoundUn.votes();nhieRoundUn=[];nhieRoundSub=0}
function nhieStop(){nhieStopCd();nhieClearRoundSubs();nhieUn.forEach(f=>f&&f());nhieUn=[];nhieAutoLock=""}
function nhieMain(){clearSession();stopPresence();nhieStop();nhieRoom="";nhieHost=false;nhieMeta={};nhieState={};nhiePlayers={};nhieReady={};nhieMyPrompt=null;nhieVotes={};nhieVoteStatus={};nhieScores={};nhieScoreOpen=false;nhiePick="";nhieDraft="";nhieScreen="";nhieErr="";CHIF.nav.goHome()}
function nhieHomeCard(){
  if(!app.querySelector("h1")||app.querySelector("[data-nhiehome]"))return;
  let b=document.createElement("button");
  b.className="card game-tile nhie-tile";
  b.dataset.nhiehome="1";
  b.innerHTML='<span class="tile-icon">🤫</span><span class="tile-copy"><b>Never Have I Ever</b><small>Drop anonymous confessions, guess who wrote them, and reload the deck.</small></span><span class="tile-tag">CONFESS · GUESS · REVEAL</span><span class="tile-arrow">↗</span>';
  let old=app.querySelector(".nhie-placeholder"),grid=app.querySelector(".game-grid");
  old?old.replaceWith(b):grid?grid.appendChild(b):app.appendChild(b);
}
/* Phase 5: Classic Grid nhieHomeCard observer removed */
function nhieScoreTotals(){
  let t={};nhieIds().forEach(id=>t[id]={correct:0,total:0});
  Object.values(nhieScores||{}).forEach(r=>Object.entries(r||{}).forEach(([id,v])=>{
    if(id in t){t[id].total++;t[id].correct+=Number(v)?1:0}
  }));
  return t;
}
function nhieScoreRows(){
  let t=nhieScoreTotals();
  return nhieIds().map(id=>({id,n:t[id]?.correct||0,total:t[id]?.total||0}))
    .sort((a,b)=>b.n-a.n||(b.total?b.n/b.total:0)-(a.total?a.n/a.total:0)||nhieIds().indexOf(a.id)-nhieIds().indexOf(b.id));
}
function nhieScoreBoardHtml(){
  let rows=nhieScoreRows();
  return '<div class="idg-modal" data-nhie="scoreboard-close"><div class="idg-modal-box"><div class="row"><h2>🏆 Scoreboard</h2><button class="chip" data-nhie="scoreboard-close">Close</button></div>'
    +rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><img class="idg-avatar" src="'+nhieEsc(nhiePlayers[r.id]?.photo)+'" alt=""><b>'+nhieEsc(nhieName(r.id))+'</b><span class="idg-score-num">'+r.n+' / '+r.total+' ✓</span></div>').join('')
    +'</div></div>';
}
function nhieMount(body){
  const inGame=Boolean(nhieRoom&&nhieScreen==="game");
  renderToApp("nhie:"+nhieScreen+":"+(inGame?nhieState.phase||"":"")+(inGame&&nhieState.phase==="countdown"?":"+nhieState.round:""),
    '<div class="row b-page-head"><button class="ib" data-nhie="back" aria-label="Back">‹</button><h2>🤫 Never Have I Ever</h2><span style="flex:1"></span>'
    +(inGame?'<button class="chip" data-nhie="scoreboard">🏆 Scores</button>':'')
    +'<button class="chip" data-nhie="main">⌂ Main menu</button></div>'
    +'<main class="b-flow">'+body+'</main>'
    +(nhieScoreOpen&&inGame?nhieScoreBoardHtml():'')
    +(nhieErr?'<div class="idg-error">'+nhieEsc(nhieErr)+'</div>':'')
    +'<p class="idg-small" style="text-align:center">Never Have I Ever · '+BUILD+'</p>'
  );
}
function nhieStartCdTick(){
  if(!nhieRoom||nhieScreen!=="game"||nhieState.phase!=="countdown")return;
  const targetRound=+nhieState.round||1,key=nhieRoom+":"+targetRound+":"+(nhieState.countdownUntil||0);
  if(nhieCdKey===key&&nhieCdTimer)return;
  nhieStopCd();
  nhieCdKey=key;
  // Use local 3.1s clock on each phone so clock skew never skips 3..2..1, while host also respects countdownUntil.
  nhieCdEnd=nhieHost&&nhieState.countdownUntil?Math.min(Date.now()+3200,Math.max(Date.now()+1500,+nhieState.countdownUntil)):(Date.now()+3100);
  const updateTick=()=>{
    const ms=nhieCdEnd-Date.now();
    const num=Math.max(1,Math.min(3,Math.ceil(ms/1000)));
    const el=document.getElementById("nhie-cd-num");
    if(el&&String(num)!==nhieCdLast){
      nhieCdLast=String(num);
      el.textContent=nhieCdLast;
      el.classList.remove("nhie-pop");
      void el.offsetWidth;
      el.classList.add("nhie-pop");
      window.CHIF_SFX.play("countdown",num);
      if(navigator.vibrate)try{navigator.vibrate(25)}catch(_){}
    }
    if(ms<=0){
      nhieStopCd();
      window.CHIF_SFX.play("reveal");
      if(nhieHost)nhieShowPrompt(targetRound).catch(e=>{nhieErr=e.message;nhieRender()});
    }
  };
  updateTick();
  nhieCdTimer=setInterval(updateTick,90);
}
function nhieRender(){
  if(!nhieScreen)return;
  if(nhieScreen==="start"){
    nhieMount('<div class="idg-intro"><b>Anonymous confession party game</b><p>Everyone secretly writes a “Never have I ever” prompt. Guess who wrote each one—then the revealed player writes a fresh one to keep the mystery going.</p></div><button class="btn" data-nhie="hostform">Create a room</button><button class="btn ghost" data-nhie="joinform">Join a room</button>');
    return;
  }
  if(nhieScreen==="create"||nhieScreen==="join"){
    let c=nhieScreen==="create";
    nhieMount('<div class="idg-entry-hero"><span>'+(c?'HOST A GAME':'JOIN YOUR GROUP')+'</span><b>'+(c?'Create a room':'Enter the room code')+'</b><p>'+(c?'Start a room and share the 7-character code with friends.':'Use the code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(c?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="nhie-code" maxlength="7" value="'+nhieEsc(nhieJoinCode)+'" placeholder="7-character code" autocapitalize="characters"></div>')
      +'<button class="btn" data-nhie="'+(c?'make':'join')+'">'+(c?'Create room':'Join room')+'</button>');
    return;
  }
  if(!nhieRoom){nhieScreen="start";nhieRender();return}
  let ps=nhieIds();
  if(nhieScreen==="lobby"){
    nhieMount('<div class="idg-intro"><p>ROOM CODE</p><div class="idg-code">'+nhieRoom+'</div><p style="text-align:center">Share with your group. Once the host starts, everyone enters their first confession.</p></div>'
      +'<div class="sec"><h3>Players · '+ps.length+'</h3>'+ps.map(id=>'<div class="idg-player"><img class="idg-avatar" src="'+nhieEsc(nhiePlayers[id]?.photo)+'" alt=""><b>'+nhieEsc(nhieName(id))+'</b>'+(id===H.uid?' · You':'')+(id===nhieMeta.hostUid?' · Host':'')+'</div>').join('')+'</div>'
      +(nhieHost?'<button class="btn" data-nhie="start" '+(ps.length<2?'disabled':'')+'>Start game</button>':'<p class="idg-intro">Waiting for the host to start…</p>')
      +'<button class="btn ghost" data-nhie="leave">Leave room</button>');
    return;
  }
  if(nhieScreen==="finished"||nhieState.phase==="finished"){
    let rows=nhieScoreRows(),topScore=rows.length?rows[0].n:0,winners=rows.filter(r=>r.n===topScore&&topScore>0);
    let winTitle=winners.length===1?nhieName(winners[0].id):(winners.length>1?winners.map(w=>nhieName(w.id)).join(" & "):"No points yet");
    let winSub=winners.length>1?"Tied for first with "+topScore+" correct "+(topScore===1?"guess":"guesses")+"!":(winners.length===1?topScore+" correct "+(topScore===1?"guess":"guesses")+"!":"Play a round to score points.");
    nhieMount('<div class="b-winner"><div>🏆</div><p>'+(winners.length>1?'JOINT WINNERS':'MOST CORRECT GUESSES')+'</p><h1>'+nhieEsc(winTitle)+'</h1>'
      +(winners.length?'<div class="nhie-winner-avatars">'+winners.map(w=>'<img src="'+nhieEsc(nhiePlayers[w.id]?.photo)+'" alt="">').join('')+'</div>':'')
      +'<p class="b-winner-caption">'+nhieEsc(winSub)+'</p></div>'
      +'<div class="sec"><h3><span>Final scoreboard</span><span>'+(+nhieState.round||0)+' rounds</span></h3>'+rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><img class="idg-avatar" src="'+nhieEsc(nhiePlayers[r.id]?.photo)+'" alt=""><b>'+nhieEsc(nhieName(r.id))+'</b><span class="idg-score-num">'+r.n+' / '+r.total+' ✓</span></div>').join('')+'</div>'
      +(nhieHost?'<button class="btn" data-nhie="returnlobby">Return everyone to lobby</button><button class="btn ghost" data-nhie="close">Close room</button>':'<p class="idg-small" style="text-align:center">Waiting for the host to return everyone to the lobby.</p><button class="btn ghost" data-nhie="leave">Leave room</button>'));
    return;
  }
  let phase=nhieState.phase||"collect",rn=+nhieState.round||1;
  if(phase==="collect"){
    let token=nhieState.sessionToken;
    let lockedCount=ps.filter(id=>nhieReady[id]?.ready&&nhieReady[id]?.token===token).length;
    let iLocked=Boolean(nhieReady[H.uid]?.ready&&nhieReady[H.uid]?.token===token);
    let myCard=iLocked
      ? '<div class="nhie-author-wait"><h3>✓ Confession locked in!</h3><p class="idg-small">Waiting for everyone else to finish. The game starts automatically once all '+ps.length+' players lock in.</p></div>'
      : '<div class="sec"><h3><span>Your confession</span><span>Secret</span></h3><label class="idg-field">Never have I ever…<textarea id="nhie-input" class="nhie-prompt-box" maxlength="160" placeholder="e.g. lied about my age, snuck into a club, texted an ex at 3am…">'+nhieEsc(nhieDraft)+'</textarea></label><button class="btn" data-nhie="lock" '+(nhieSubmitting?'disabled':'')+'>Lock in confession</button></div>';
    let list='<div class="sec"><h3><span>Locked in</span><span>'+lockedCount+' / '+ps.length+'</span></h3>'
      +ps.map(id=>{const ok=Boolean(nhieReady[id]?.ready&&nhieReady[id]?.token===token);return '<div class="idg-player"><img class="idg-avatar" src="'+nhieEsc(nhiePlayers[id]?.photo)+'" alt=""><b>'+nhieEsc(nhieName(id))+'</b>'+(id===H.uid?' · You':'')+'<span class="b-who-badge '+(ok?'ok':'wait')+'">'+(ok?'✓ Locked in':'… Writing')+'</span></div>'}).join('')+'</div>';
    nhieMount('<div class="idg-intro"><b>Write your Never Have I Ever</b><p>Enter something spicy, funny, or oddly specific. Nobody knows who wrote what until the reveal.</p></div>'+myCard+list+(nhieHost?'<button class="btn ghost" data-nhie="endgame">End game & show results</button>':''));
    return;
  }
  if(phase==="countdown"){
    let label=nhieState.countdownLabel||(rn===1?"First confession incoming…":"Now for the next confession…");
    let initNum=nhieCdLast||"3";
    nhieMount('<div class="nhie-countdown-wrap"><span class="nhie-cd-kicker">ROUND '+rn+'</span><h2 class="nhie-cd-title">'+nhieEsc(label)+'</h2><div class="nhie-cd-ring"><span id="nhie-cd-num" class="nhie-cd-num nhie-pop">'+initNum+'</span></div><p class="dim">Get ready to guess who wrote it…</p></div>');
    nhieStartCdTick();
    return;
  }
  if(phase==="voting"){
    let isAuthor=Boolean(nhieMyPrompt&&nhieMyPrompt.id&&nhieMyPrompt.id===nhieState.promptId);
    let expectedVoters=Math.max(1,ps.length-1);
    let votedCount=Object.keys(nhieVoteStatus||{}).filter(id=>nhiePlayers[id]).length;
    let pct=Math.min(100,Math.round((votedCount/expectedVoters)*100));
    let allVoted=votedCount>=expectedVoters;
    let iVoted=Boolean(nhieVoteStatus[H.uid]);
    let progressBox='<div class="sec"><h3><span>Guesses locked in</span><span>'+votedCount+' / '+expectedVoters+'</span></h3><div class="nhie-progress"><div style="width:'+pct+'%"></div></div><p class="idg-small" style="margin:8px 0 0">'+(allVoted?'✓ Everyone has guessed! Waiting for the host to reveal.':'Player names stay hidden until reveal so nobody can tell who wrote it.')+'</p></div>';
    let body='<div class="nhie-confession"><small>ROUND '+rn+' · NEVER HAVE I EVER…</small><h2>“'+nhieEsc(nhieState.promptText||"")+'”</h2></div>';
    if(isAuthor){
      body+='<div class="nhie-author-wait"><h3>🤫 This is your confession!</h3><p>Keep a straight face—you can’t vote on your own prompt. Sit back while everyone tries to guess it’s you.</p></div>'+progressBox;
    }else{
      body+='<div class="sec"><h3><span>Who wrote this?</span><span>'+(iVoted?'✓ Guess saved':'Pick a name')+'</span></h3>'
        +ps.map(id=>{const self=id===H.uid,on=nhiePick===id;return '<button type="button" class="nhie-pick '+(on?'on':'')+'" data-nhie="pick" data-v="'+nhieEsc(id)+'" '+(self?'disabled':'')+'><img class="idg-avatar" style="width:42px;height:42px" src="'+nhieEsc(nhiePlayers[id]?.photo)+'" alt=""><b>'+nhieEsc(nhieName(id))+'</b><span class="nhie-pick-tag">'+(self?'You':on?'✓ Selected':'Tap')+'</span></button>'}).join('')
        +'<button class="btn" data-nhie="vote" '+(!nhiePick?'disabled':'')+'>'+(iVoted?'Change my guess':'Lock in guess')+'</button>'
        +(iVoted?'<p class="idg-small" style="text-align:center">✓ Locked in. You can still change your guess until the host reveals.</p>':'')
        +'</div>'+progressBox;
    }
    if(nhieHost){
      body+='<button class="btn '+(allVoted?'':'red')+'" data-nhie="reveal">'+(allVoted?'Reveal who wrote it':'Reveal answer ('+votedCount+'/'+expectedVoters+' guessed)')+'</button>'
        +'<button class="btn ghost" data-nhie="endgame">End game & show results</button>';
    }
    nhieMount(body);
    return;
  }
  if(phase==="reveal"){
    let author=nhieState.authorUid,voters=ps.filter(id=>id!==author);
    let votesHtml=voters.map(id=>{
      let g=nhieVotes[id]?.guessUid,ok=g&&g===author;
      return '<div class="idg-player"><img class="idg-avatar" style="width:42px;height:42px" src="'+nhieEsc(nhiePlayers[id]?.photo)+'" alt=""><div><b>'+nhieEsc(nhieName(id))+'</b><div class="idg-small">'+(g?'Guessed '+nhieEsc(nhieName(g)):'No guess')+'</div></div><b style="margin-left:auto;color:'+(ok?'#82e2c2':'#ff9dba')+'">'+(ok?'✓ +1':'✗')+'</b></div>';
    }).join('');
    let body='<div class="nhie-reveal-card"><small>ROUND '+rn+' REVEAL · IT WAS</small><img src="'+nhieEsc(nhiePlayers[author]?.photo)+'" alt=""><h2>'+nhieEsc(nhieName(author))+'!</h2><div class="nhie-reveal-quote">Never have I ever… '+nhieEsc(nhieState.promptText||"")+'</div></div>'
      +'<div class="sec"><h3><span>Guesses</span><span>'+voters.filter(id=>nhieVotes[id]?.guessUid===author).length+' / '+voters.length+' right</span></h3>'+(votesHtml||'<p class="idg-small">No guesses this round.</p>')+'</div>'
      +(nhieHost?'<button class="btn" data-nhie="next">Next confession</button><button class="btn ghost" data-nhie="endgame">End game & show results</button>':'<p class="idg-small" style="text-align:center">Waiting for the host to press Next…</p>');
    nhieMount(body);
    return;
  }
  if(phase==="reprompt"){
    let target=nhieState.repromptUid,isMe=target===H.uid,stillHere=Boolean(nhiePlayers[target]);
    let body="";
    if(isMe){
      body='<div class="idg-intro"><b>Reload the deck!</b><p>Your previous confession has been removed. Write a brand-new Never Have I Ever prompt—it goes straight back into the mystery pool so you could pop up again anytime.</p></div>'
        +'<div class="sec"><h3><span>New confession</span><span>Secret</span></h3><label class="idg-field">Never have I ever…<textarea id="nhie-input" class="nhie-prompt-box" maxlength="160" placeholder="Write a fresh confession…">'+nhieEsc(nhieDraft)+'</textarea></label><button class="btn" data-nhie="lock" '+(nhieSubmitting?'disabled':'')+'>Lock in new confession</button></div>';
    }else{
      body='<div class="nhie-wait-hero">'+(nhiePlayers[target]?.photo?'<img src="'+nhieEsc(nhiePlayers[target].photo)+'" alt="">':'')+'<span class="b-overline">RELOADING THE DECK</span><h2>Waiting for '+nhieEsc(nhieName(target))+'…</h2><p class="dim">'+nhieEsc(nhieName(target))+' is typing a new confession to replace their last one. The next round will start automatically as soon as they lock it in.</p></div>';
    }
    if(nhieHost){
      if(!stillHere)body+='<button class="btn" data-nhie="skip-reprompt">Player left — continue to next confession</button>';
      body+='<button class="btn ghost" data-nhie="endgame">End game & show results</button>';
    }
    nhieMount(body);
    return;
  }
}
async function nhieCheckHostAuto(){
  if(!nhieHost||!nhieRoom)return;
  const phase=nhieState.phase;
  if(phase==="collect"){
    const ps=nhieIds(),token=nhieState.sessionToken;
    if(ps.length<2||!token)return;
    const allReady=ps.every(id=>nhieReady[id]?.ready&&nhieReady[id]?.token===token);
    if(allReady)await nhieLaunchCountdown(1,"First confession incoming…");
  }else if(phase==="reprompt"){
    const target=nhieState.repromptUid,token=nhieState.repromptToken;
    if(target&&token&&nhieReady[target]?.ready&&nhieReady[target]?.token===token){
      await nhieLaunchCountdown((+nhieState.round||1)+1,"Now for the next confession…");
    }
  }else if(phase==="countdown"&&nhieState.countdownUntil&&Date.now()>=+nhieState.countdownUntil){
    await nhieShowPrompt(+nhieState.round||1);
  }
}
async function nhieLaunchCountdown(nextRound,label){
  const key="cd:"+nextRound;
  if(!nhieHost||nhieAutoLock===key)return;
  nhieAutoLock=key;
  try{
    const snap=await get(nhieR("nhiePrompts"));
    const allPrompts=snap.val()||{};
    const pool=Object.entries(allPrompts).filter(([id,p])=>nhiePlayers[id]&&p&&p.text&&p.id);
    if(!pool.length)throw Error("No confessions are ready yet.");
    const [authorUid,picked]=pool[Math.random()*pool.length|0];
    await set(nhieR("nhieSecret"),{round:nextRound,authorUid,promptId:picked.id,promptText:picked.text});
    await update(nhieR("nhieState"),{
      phase:"countdown",
      round:nextRound,
      countdownUntil:Date.now()+3300,
      countdownLabel:label,
      promptId:null,
      promptText:null,
      authorUid:null,
      repromptUid:null,
      repromptToken:null
    });
  }catch(e){
    nhieErr=e.message||"Could not start the next round.";
    nhieRender();
  }finally{
    if(nhieAutoLock===key)nhieAutoLock="";
  }
}
async function nhieShowPrompt(targetRound){
  const key="show:"+targetRound;
  if(!nhieHost||nhieAutoLock===key)return;
  nhieAutoLock=key;
  try{
    const [stSnap,secSnap]=await Promise.all([get(nhieR("nhieState")),get(nhieR("nhieSecret"))]);
    const st=stSnap.val()||{},sec=secSnap.val()||{};
    if(st.phase!=="countdown"||+st.round!==+targetRound)return;
    if(!sec.promptId||!sec.promptText)throw Error("Missing next confession.");
    await update(nhieR("nhieState"),{
      phase:"voting",
      round:targetRound,
      promptId:sec.promptId,
      promptText:sec.promptText,
      authorUid:null,
      countdownUntil:0
    });
  }finally{
    if(nhieAutoLock===key)nhieAutoLock="";
  }
}
async function nhieSync(code,isHost){
  nhieStop();nhieSyncErr=false;nhieRoom=code;nhieHost=isHost;nhieScreen="lobby";nhieErr="";nhieScoreOpen=false;nhiePick="";nhieDraft="";nhieVotes={};nhieVoteStatus={};nhieScores={};nhieReady={};nhieMyPrompt=null;
  nhieUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{if(!s.exists()||s.val()?.gameType!=="nhie"){nhieMain();return}nhieMeta=s.val()||{};queueDraw("nhie",nhieRender)},e=>{nhieErr="Room settings sync failed: "+e.message;queueDraw("nhie",nhieRender)}));
  nhieUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{nhiePlayers=chifActivePlayersMap(s.val());nhieCheckHostAuto();queueDraw("nhie",nhieRender)},e=>{nhieErr="Player list sync failed: "+e.message;queueDraw("nhie",nhieRender)}));
  nhieUn.push(onValue(ref(db,"rooms/"+code+"/nhieReady"),s=>{nhieReady=s.val()||{};nhieCheckHostAuto();queueDraw("nhie",nhieRender)},e=>{nhieErr="Ready status sync failed: "+e.message;queueDraw("nhie",nhieRender)}));
  nhieUn.push(onValue(ref(db,"rooms/"+code+"/nhiePrompts/"+H.uid),s=>{nhieMyPrompt=s.val()||null;queueDraw("nhie",nhieRender)},e=>console.warn("NHIE own prompt listener",e)));
  nhieUn.push(onValue(ref(db,"rooms/"+code+"/nhieScores"),s=>{nhieScores=s.val()||{};if(nhieScoreOpen||nhieScreen==="finished")queueDraw("nhie",nhieRender)},e=>console.warn("NHIE scores listener",e)));
  nhieUn.push(onValue(ref(db,"rooms/"+code+"/nhieState"),s=>{
    if(!s.exists()){nhieScreen="lobby";queueDraw("nhie",nhieRender);return}
    const st=s.val()||{};
    nhieState=st;
    if(st.phase==="closed"){remove(ref(db,"rooms/"+code+"/players/"+H.uid)).catch(()=>{}).finally(()=>{if(nhieRoom===code)nhieMain()});return}
    if(st.phase==="waiting"){nhieStopCd();nhieClearRoundSubs();nhieVotes={};nhieVoteStatus={};nhiePick="";nhieDraft="";nhieScoreOpen=false;nhieScreen="lobby"}
    else if(st.phase==="finished"){nhieStopCd();nhieScoreOpen=false;nhieScreen="finished";if(typeof chifRewardFromScoreMap==="function")chifRewardFromScoreMap("nhie_"+code+"_"+(st.round||1),nhieScores,Object.keys(nhiePlayers||{}),"Never Have I Ever")}
    else{
      nhieScreen="game";
      if(st.phase!=="countdown")nhieStopCd();
      if(st.round&&nhieRoundSub!==+st.round){
        nhieClearRoundSubs();
        nhieRoundSub=+st.round;
        nhieVotes={};nhieVoteStatus={};nhiePick="";
        nhieRoundUn.push(onValue(ref(db,"rooms/"+code+"/nhieVoteStatus/"+st.round),x=>{nhieVoteStatus=x.val()||{};queueDraw("nhie",nhieRender)},e=>console.warn("NHIE vote status listener",e)));
        nhieRoundUn.push(onValue(ref(db,"rooms/"+code+"/nhieVotes/"+st.round+"/"+H.uid),x=>{const v=x.val();if(v&&v.guessUid&&!nhiePick)nhiePick=v.guessUid;queueDraw("nhie",nhieRender)},()=>{}));
      }
      if(st.phase==="reveal"&&st.round&&!nhieRoundUn.votes){
        nhieRoundUn.votes=onValue(ref(db,"rooms/"+code+"/nhieVotes/"+st.round),x=>{nhieVotes=x.val()||{};queueDraw("nhie",nhieRender)},e=>{nhieErr="Could not load round votes: "+e.message;queueDraw("nhie",nhieRender)});
      }
      if(st.phase==="collect"||st.phase==="reprompt")nhieCheckHostAuto();
    }
    queueDraw("nhie",nhieRender);
  },e=>{nhieSyncErr=true;nhieErr="Game sync failed: "+e.message;queueDraw("nhie",nhieRender)}));
}
async function nhieCreate(){
  if(!H.uid)throw Error("Firebase is still signing in.");
  let p=await getProfile(),code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
  nhieRoom=code;nhieHost=true;
  nhieMeta={hostUid:H.uid,gameType:"nhie"};
  await set(ref(db,"rooms/"+code+"/meta"),nhieMeta);
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  await set(ref(db,"rooms/"+code+"/nhieState"),{hostUid:H.uid,phase:"waiting",round:0,sessionToken:Date.now()});
  saveSession("nhie",code,true,p);
  await nhieSync(code,true);
}
async function nhieJoin(){
  const code=(document.getElementById("nhie-code")?.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"nhie");
  let p=await getProfile();
  if(code.length!==7)throw Error("Enter the 7-character room code.");
  let m=await get(ref(db,"rooms/"+code+"/meta"));
  if(!m.exists()||m.val()?.gameType!=="nhie")throw Error("That Never Have I Ever room was not found.");
  nhieRoom=code;
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  let st;
  try{st=await get(ref(db,"rooms/"+code+"/nhieState"))}catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));nhieRoom="";throw e}
  if(st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));nhieRoom="";throw Error("This game has already started.")}
  nhieHost=false;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("nhie",code,false,p);
  await nhieSync(code,false);
}
async function nhieStart(){
  if(!nhieHost)throw Error("Only the host can start the game.");
  if(nhieIds().length<2)throw Error("At least two players must join.");
  await Promise.all([
    remove(nhieR("nhiePrompts")),
    remove(nhieR("nhieReady")),
    remove(nhieR("nhieVotes")),
    remove(nhieR("nhieVoteStatus")),
    remove(nhieR("nhieScores")),
    remove(nhieR("nhieSecret"))
  ]);
  await set(nhieR("nhieState"),{hostUid:H.uid,phase:"collect",round:0,sessionToken:Date.now(),countdownUntil:0,promptId:null,promptText:null,authorUid:null,repromptUid:null,repromptToken:null});
}
async function nhieSubmitPrompt(){
  if(nhieSubmitting)return;
  const box=document.getElementById("nhie-input");
  const raw=(box?.value??nhieDraft).trim();
  const clean=nhieFormatPrompt(raw);
  if(clean.length<3)throw Error("Write a short confession first (at least 3 characters).");
  const token=nhieState.phase==="reprompt"?nhieState.repromptToken:nhieState.sessionToken;
  if(!token)throw Error("Round is still syncing. Try again in a moment.");
  nhieSubmitting=true;nhieRender();
  try{
    const id=H.uid+"_"+Date.now();
    const saved={text:clean.slice(0,160),id,token};
    await set(nhieR("nhiePrompts/"+H.uid),saved);
    nhieMyPrompt=saved;
    nhieDraft="";
    await set(nhieR("nhieReady/"+H.uid),{ready:true,token,at:serverTimestamp()});
  }finally{
    nhieSubmitting=false;
    queueDraw("nhie",nhieRender);
  }
}
async function nhieSendVote(){
  if(nhieState.phase!=="voting")return;
  if(nhieMyPrompt&&nhieMyPrompt.id===nhieState.promptId)throw Error("You can’t vote on your own confession.");
  if(!nhiePick||nhiePick===H.uid)throw Error("Choose who you think wrote this confession.");
  const r=+nhieState.round||1;
  await set(nhieR("nhieVotes/"+r+"/"+H.uid),{guessUid:nhiePick});
  await set(nhieR("nhieVoteStatus/"+r+"/"+H.uid),Date.now());
  nhieVoteStatus={...nhieVoteStatus,[H.uid]:Date.now()};
  queueDraw("nhie",nhieRender);
}
async function nhieReveal(){
  if(!nhieHost||nhieState.phase!=="voting")return;
  const r=+nhieState.round||1;
  const [secSnap,votesSnap]=await Promise.all([get(nhieR("nhieSecret")),get(nhieR("nhieVotes/"+r))]);
  const sec=secSnap.val()||{},vmap=votesSnap.val()||{};
  if(!sec.authorUid)throw Error("Could not find the confession author.");
  const scoreObj={};
  nhieIds().filter(id=>id!==sec.authorUid).forEach(id=>{
    scoreObj[id]=vmap[id]?.guessUid===sec.authorUid?1:0;
  });
  await set(nhieR("nhieScores/"+r),scoreObj);
  await update(nhieR("nhieState"),{phase:"reveal",authorUid:sec.authorUid,promptText:sec.promptText||nhieState.promptText});
}
async function nhieStartReprompt(){
  if(!nhieHost||nhieState.phase!=="reveal")return;
  const author=nhieState.authorUid,curRound=+nhieState.round||1;
  if(!author||!nhiePlayers[author]){
    await nhieLaunchCountdown(curRound+1,"Now for the next confession…");
    return;
  }
  await update(nhieR("nhieState"),{phase:"reprompt",round:curRound,repromptUid:author,repromptToken:Date.now()});
}
async function nhieEndGame(){
  if(!nhieHost)throw Error("Only the host can end the game.");
  nhieStopCd();
  await update(nhieR("nhieState"),{phase:"finished",countdownUntil:0});
}
async function nhieReturnLobby(){
  if(!nhieHost)throw Error("Only the host can return everyone to the lobby.");
  nhieStopCd();
  await Promise.all([
    remove(nhieR("nhiePrompts")),
    remove(nhieR("nhieReady")),
    remove(nhieR("nhieVotes")),
    remove(nhieR("nhieVoteStatus")),
    remove(nhieR("nhieScores")),
    remove(nhieR("nhieSecret"))
  ]);
  await set(nhieR("nhieState"),{hostUid:H.uid,phase:"waiting",round:0,sessionToken:Date.now()});
}
async function nhieLeave(){
  if(nhieRoom){
    if(nhieHost)await update(nhieR("nhieState"),{phase:"closed"});
    stopPresence();
    await remove(ref(db,"rooms/"+nhieRoom+"/players/"+H.uid));
  }
  nhieMain();
}
CHIF.input.onClick(["data-nhie", "data-nhiehome"],async e=>{
  let home=e.target.closest("[data-nhiehome]");
  if(home){e.preventDefault();e.stopImmediatePropagation();nhieScreen="start";nhieErr="";nhieRender();return}
  let x=e.target.closest("[data-nhie]");
  if(!x)return;
  e.preventDefault();e.stopImmediatePropagation();
  let a=x.dataset.nhie;nhieErr="";
  try{
    if(a==="main"){if(nhieRoom&&!(await CHIF.ui.confirm(nhieHost?"Leave and close this room for everyone?":"Leave this room?")))return;await nhieLeave();return}
    if(a==="back"){
      if(nhieScreen==="create"||nhieScreen==="join"){nhieScreen="start";nhieRender();return}
      if(nhieRoom){if((await CHIF.ui.confirm(nhieHost?"Leave and close this room for everyone?":"Leave this room?")))await nhieLeave();return}
      nhieMain();return;
    }
    if(a==="hostform"){H.resetInlineProfile();nhieScreen="create";nhieRender();return}
    if(a==="joinform"){H.resetInlineProfile();nhieJoinCode="";nhieScreen="join";nhieRender();return}
    if(a==="make"){await nhieCreate();return}
    if(a==="join"){await nhieJoin();return}
    if(a==="start"){await nhieStart();return}
    if(a==="lock"){await nhieSubmitPrompt();return}
    if(a==="pick"){if(x.dataset.v&&x.dataset.v!==H.uid){nhiePick=x.dataset.v;nhieRender()}return}
    if(a==="vote"){await nhieSendVote();return}
    if(a==="reveal"){await nhieReveal();return}
    if(a==="next"){await nhieStartReprompt();return}
    if(a==="skip-reprompt"){if(nhieHost)await nhieLaunchCountdown((+nhieState.round||1)+1,"Now for the next confession…");return}
    if(a==="endgame"){if((await CHIF.ui.confirm("End the game now and show the final results?")))await nhieEndGame();return}
    if(a==="returnlobby"){await nhieReturnLobby();return}
    if(a==="close"){if(nhieHost&&(await CHIF.ui.confirm("Close this room for everyone?")))await nhieLeave();return}
    if(a==="leave"){if(!nhieRoom||(await CHIF.ui.confirm(nhieHost?"Leave and close this room for everyone?":"Leave this room?")))await nhieLeave();return}
    if(a==="scoreboard"){nhieScoreOpen=true;nhieRender();return}
    if(a==="scoreboard-close"){if(e.target===x){nhieScoreOpen=false;nhieRender()}return}
  }catch(q){
    nhieErr=q.message||"Never Have I Ever could not be updated.";
    nhieRender();
  }
},true);
CHIF.input.onInput(["#nhie-code", "#nhie-input"],e=>{
  if(e.target.id==="nhie-code"&&nhieScreen==="join")nhieJoinCode=e.target.value;
  if(e.target.id==="nhie-input")nhieDraft=e.target.value;
},true);



  return {
    id: "nhie",
    kind: "nhie",
    title: "Never Have I Ever",
    open: () => { nhieScreen = "start"; nhieErr = ""; nhieRender(); },
    onSync: async (code, isHost) => { nhieRoom = code; nhieHost = isHost; return nhieSync(code, isHost); },
    stopAll: () => { nhieStop(); nhieRoom = ""; nhieHost = false; nhieScreen = ""; nhieErr = ""; },
    render: nhieRender,
    getScreen: () => nhieScreen,
    getRoom: () => nhieRoom,
    isHost: () => nhieHost,
    setError: (msg) => { nhieErr = msg; nhieRender(); },
    retrySync: () => {
      if(!nhieRoom) return false;
      if(nhieSyncErr){ nhieSyncErr = false; nhieSync(nhieRoom, nhieHost); return true; }
      nhieCheckHostAuto();
      return true;
    },
    isLobbyScreen: (scr) => scr === "lobby"
  };

}
