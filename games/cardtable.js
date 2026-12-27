/* ============================================================================
   CHIFCHAF Lazy Game Module — cardtable (Phase 14B · v241)
   Loaded on demand via CHIF.loader.load('cardtable')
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
    cgMiniHandHtml, cgModernCardHtml, cgQueueFlight, cgRotateOppsClockwise, cgSeatBubbleHtml, cgSortCards, cgSyncRemoteDragDom, cgTinyCardHtml,
    cgTriggerActionFlare, cgTriggerPileFlare, chEloTitle, chifAcctAddCoins, chifAcctPersist, chifActivePlayersMap, chifAmSpectator, chifApplyGameModeClasses,
    chifAvatarDataUrl, chifAwardMatchCoins, chifCoinSvg, chifCountLabel, chifFailoverCancel, chifFailoverRun, chifGetEcon, chifGetPackCost,
    chifGmFabHtml, chifGmRenderMenuModal, chifIsFamilySafe, chifIsPermErr, chifIsTvDevice, chifLaunchGameKey, chifMergeLocalClaims, chifNormId,
    chifNovaHubHeroHtml, chifPreferTranslated, chifPushPresenceNow, chifQrLobbyCardHtml, chifRewardFromB20, chifRewardFromCardTable, chifRewardFromIndexedScores, chifRewardFromMafia,
    chifRewardFromScoreMap, chifRewardFromScores, chifSaveLocalAcct, chifSaveLocalClaims, chifSetGameOrient, chifShowFamilyBlockedToast, chifSmartDirectJoin, chifStatsTrackRoom,
    chifTr, chifUidJitterMs, clearSession, doStopAll, ek2TriggerFx, ekShuf, ekStopAll, ekUid,
    fsButtonsHtml, fsEnter, fsExit, getProfile, indStopAll, jhStopAll, profileFieldHtml, qgAwardLocalQuickGame,
    queueDraw, renderToApp, rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence,
    trFinishPillHtml, trSeatOppositeOrder, trTeamNumOf, trTeamPillHtml, tvCtrlOrientBtnHtml, tvGroupSeats, tvLiveToggleBtnHtml, tvLobbyControlsHtml,
    tvPartyApplyClasses, tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml, tvPartySlotCardHtml, tvPartyTopbarHtml, tvRender4SidePodsHtml,
    tvResolveSides, tvSpotlightCls, tvTriggerSplash, uiOpenHub, unoDirectionArrowsHtml, unoNextActiveIdx
  } = H;

let cgSyncErr=false;
let cgScreen="",cgMode="gofish",cgErr="",cgRoom="",cgHost=false,cgMeta={},cgState={},cgPlayers={},cgHand=[],cgJoinCode="",cgScoreOpen=false,cgSelRank="",cgSelTarget="",cgSelCard="",cgSelCards=[],cgSelClaimRank="",cgLastChSeq=-1,cgBusy=false,cgUn=[],cgProcessingSeq=0,cgLastAction=null;
function chAllowedRankIdxs(baseIdx,mustExact){const b=((+baseIdx||0)%13+13)%13;return mustExact?[b]:[(b+12)%13,b,(b+1)%13];}
function chAllowedRanks(baseIdx,mustExact){return chAllowedRankIdxs(baseIdx,mustExact).map(i=>CG_RANKS[i]);}
let cgLastDealId=-1,cgDealStep=999,cgDealTotal=0,cgDealTimer=null,cgPrevHand=[],cgFreshCards=new Set(),cgFreshTimer=null,bjPrevCards=[],bjDealerTimer=null,bjDealerLock="";
const cgR=p=>ref(db,"rooms/"+cgRoom+"/"+p);
const cgAllIds=()=>Object.keys(cgPlayers).sort((a,b)=>(cgPlayers[a]?.joined||0)-(cgPlayers[b]?.joined||0));
const cgTvUid=()=>String(cgMeta?.tvUid||"");
const cgIsTvScreen=()=>Boolean(cgRoom&&cgTvUid()&&H.uid===cgTvUid());
const cgIsTvOnlyCtrl=()=>Boolean(cgRoom&&cgTvUid()&&H.uid!==cgTvUid()&&(cgMeta?.tvFocus||"tv-only")==="tv-only");
const cgCanManage=()=>Boolean(cgHost||cgIsTvScreen());
const cgIds=()=>cgAllIds().filter(id=>id!==cgTvUid());
const cgName=id=>(cgPlayers[id]&&cgPlayers[id].name)||"Player";

function cgExtractBooks(cards){
  const byRank={},found=[],rest=[];
  for(const c of (cards||[])){const r=cgCardRank(c);(byRank[r]||(byRank[r]=[])).push(c)}
  for(const r of CG_RANKS){
    const grp=byRank[r]||[];
    if(grp.length===4)found.push(r);
    else rest.push(...grp);
  }
  return {books:found,cards:cgSortCards(rest)};
}
function bjHandInfo(cards){
  let total=0,aces=0;
  const arr=Array.isArray(cards)?cards:[];
  for(const c of arr){
    const r=cgCardRank(c);
    if(r==="A"){aces++;total+=11}
    else if(r==="K"||r==="Q"||r==="J")total+=10;
    else total+=Number(r)||0;
  }
  while(total>21&&aces>0){total-=10;aces--}
  return {total,soft:aces>0&&total<=21,bust:total>21,blackjack:arr.length===2&&total===21};
}
function bjFormatTotal(info,showSoft){
  if(!info)return "0";
  if(info.blackjack)return "21 · BJ";
  if(info.bust)return "BUST "+info.total;
  if(showSoft&&info.soft&&info.total<21)return (info.total-10)+" / "+info.total;
  return String(info.total);
}
function cgStopDealAnim(){if(cgDealTimer){clearInterval(cgDealTimer);cgDealTimer=null}cgDealStep=999;cgDealTotal=0}
function bjStopDealerTimer(){if(bjDealerTimer){clearTimeout(bjDealerTimer);bjDealerTimer=null}}
function cgMarkFresh(list){
  if(!list||!list.length)return;
  list.forEach(c=>cgFreshCards.add(c));
  if(cgFreshTimer)clearTimeout(cgFreshTimer);
  cgFreshTimer=setTimeout(()=>{cgFreshTimer=null;if(cgFreshCards.size){cgFreshCards.clear();queueDraw("cg",cgRender)}},1100);
}
function cgStartDealAnim(dealId,totalSteps,stepMs){
  cgStopDealAnim();
  cgLastDealId=dealId;
  cgDealTotal=Math.max(1,totalSteps|0);
  cgDealStep=0;
  cgFreshCards.clear();
  const startedAt=Date.now();
  const maxDur=Math.max(900,cgDealTotal*stepMs+450);
  cgDealTimer=setInterval(()=>{
    cgDealStep++;
    if(Date.now()-startedAt>=maxDur)cgDealStep=cgDealTotal;
    window.CHIF_SFX.play("cardDeal");
    if(navigator.vibrate)try{navigator.vibrate(10)}catch(_){}
    if(cgDealStep>=cgDealTotal){
      clearInterval(cgDealTimer);cgDealTimer=null;
    }
    queueDraw("cg",cgRender);
  },stepMs);
}

function cgCardHtml(c,opts={}){
  if(opts.back)return '<div class="cg-card cg-card-back" aria-label="Hidden card"><span>✦</span></div>';
  const r=cgCardRank(c),st=cgCardSuit(c),tag=opts.btn?"button":"div";
  const act=opts.act||"pickrank",val=opts.val!=null?opts.val:r;
  const attrs=(opts.btn?' type="button" data-cg="'+cgEsc(act)+'" data-v="'+cgEsc(val)+'" '+(opts.disabled?'disabled':''):'')
    +(opts.animKey?' data-anim-key="'+cgEsc(opts.animKey)+'"':'');
  const isCourt=(r==="J"||r==="Q"||r==="K");
  const artHtml=isCourt?('<span class="cg-card-court-ico">'+cgCourtSvg(r,st.r)+'</span>'):('<span class="cg-card-suit-bg">'+st.s+'</span>');
  return '<'+tag+attrs+' class="cg-card '+(st.r?'red ':'')+(opts.sel?'sel ':'')+(opts.fresh?'cg-card-fresh ':'')+(opts.extraCls?opts.extraCls+' ':'')+'" aria-label="'+cgEsc(CG_RANK_NAME[r]||r)+' of '+cgEsc(st.s)+'">'
    +'<span class="cg-card-rank">'+cgEsc(r)+'</span>'
    +'<span class="cg-card-suit-sm">'+st.s+'</span>'
    +artHtml+'</'+tag+'>';
}
function bjHoleFlipHtml(card,revealed,dealId){
  const hasCard=Boolean(revealed&&card);
  const r=hasCard?cgCardRank(card):"",st=hasCard?cgCardSuit(card):CG_SUITS[0];
  return '<div class="bj-flip-card '+(hasCard?'flipped':'')+'" data-anim-key="d-hole:'+cgEsc(dealId||0)+'">'
    +'<div class="bj-flip-inner">'
    +'<div class="bj-flip-face bj-flip-front" aria-label="Hidden dealer card"><span>♠</span></div>'
    +'<div class="bj-flip-face bj-flip-back '+(st.r?'red':'')+'">'
    +(hasCard?'<span class="cg-card-rank">'+cgEsc(r)+'</span><span class="cg-card-suit-sm">'+st.s+'</span><span class="cg-card-suit-bg">'+st.s+'</span>':'')
    +'</div></div></div>';
}
function cgStop(){cgStopDealAnim();bjStopDealerTimer();if(typeof cgStopAuthTimer==="function")cgStopAuthTimer();unoStopAiTimer();document.body.classList.remove("uno-wide","tv-screen-on","tv-ctrl-on","tv-ctrl-land");document.documentElement.classList.remove("tv-ctrl-land-html");if(cgFreshTimer){clearTimeout(cgFreshTimer);cgFreshTimer=null}cgFreshCards.clear();cgPrevHand=[];bjPrevCards=[];cgLastDealId=-1;bjDealerLock="";cgUn.forEach(f=>f&&f());if(cgUn.hand)cgUn.hand();if(cgUn.action)cgUn.action();if(cgUn.drag)cgUn.drag();cgUn=[];cgProcessingSeq=0;cgLastAction=null;H.cgRemoteDrag=null;H.cgRemoteDragRecvAt=0;H.cgPendingFlights=[];cgHideRemoteDragDom();unoClearShoutPopup();unoClearFlipBanner();unoFlipPeekOpen=false;if(window.CHIF_BGM)window.CHIF_BGM.stop()}
function cgMain(){fsExit(true);clearSession();stopPresence();cgStop();cgRoom="";cgHost=false;cgMeta={};cgState={};cgPlayers={};cgHand=[];cgScoreOpen=false;cgSelRank="";cgSelTarget="";cgSelCard="";cgSelCards=[];cgSelClaimRank="";cgLastChSeq=-1;cgScreen="";cgErr="";CHIF.nav.goHome()}

function cgHomeCard(){
  if(!app.querySelector("h1")||app.querySelector("[data-cghome]"))return;
  let b=document.createElement("button");
  b.className="card game-tile cards-tile";
  b.dataset.cghome="1";
  b.innerHTML='<span class="tile-icon">🃏</span><span class="tile-copy"><b>Cards</b><small>Hot Seat, Pokémon TCG, Exploding Kittens, UNO, Joking Hazard, CAH, I’m NOT Drunk, Go Fish, Crazy 8s &amp; Cheat.</small></span><span class="tile-tag">'+chifCountLabel("cards",true)+' · OFFLINE &amp; ONLINE</span><span class="tile-arrow">↗</span>';
  let old=app.querySelector(".cards-placeholder"),grid=app.querySelector(".game-grid");
  old?old.replaceWith(b):grid?grid.appendChild(b):app.appendChild(b);
}
/* Phase 5: Classic Grid cgHomeCard observer removed */
function cgBookRows(){
  const booksMap=cgState.books||{};
  return cgIds().map(id=>{
    const b=Array.isArray(booksMap[id])?booksMap[id]:[];
    return {id,books:b,n:b.length,cards:+(cgState.counts?.[id]||0)};
  }).sort((a,b)=>b.n-a.n||cgIds().indexOf(a.id)-cgIds().indexOf(b.id));
}
function bjChipRows(){
  const chipsMap=cgState.chips||{},winsMap=cgState.wins||{},rebuysMap=cgState.rebuys||{};
  return cgIds().map(id=>({
    id,
    chips:chipsMap[id]==null?500:+chipsMap[id],
    wins:+winsMap[id]||0,
    rebuys:+rebuysMap[id]||0
  })).sort((a,b)=>b.chips-a.chips||b.wins-a.wins||cgIds().indexOf(a.id)-cgIds().indexOf(b.id));
}
function cgHandStandingsRows(){
  const countsMap=cgState.counts||{},winsMap=cgState.wins||{};
  return cgIds().map(id=>({
    id,
    cards:Math.max(0,+(countsMap[id]||0)),
    wins:+winsMap[id]||0
  })).sort((a,b)=>a.cards-b.cards||b.wins-a.wins||cgIds().indexOf(a.id)-cgIds().indexOf(b.id));
}
function cgScoreModalHtml(){
  const g=cgState.game||cgMode;
  if(g==="blackjack"){
    const rows=bjChipRows();
    return '<div class="idg-modal" data-cg="scores-close"><div class="idg-modal-box"><div class="row"><h2>🏆 Chip standings</h2><button class="chip" data-cg="scores-close">Close</button></div>'
      +rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><img class="idg-avatar" src="'+cgEsc(cgPlayers[r.id]?.photo)+'" alt=""><div style="min-width:0;flex:1"><b>'+cgEsc(cgName(r.id))+'</b><div class="idg-small">'+r.wins+' '+(r.wins===1?'win':'wins')+(r.rebuys?' · '+r.rebuys+' '+(r.rebuys===1?'rebuy':'rebuys'):'')+'</div></div><span class="idg-score-num">🪙 '+r.chips+'</span></div>').join('')
      +'</div></div>';
  }
  if(g==="uno"){
    const rows=unoStandingsRows();
    return '<div class="idg-modal" data-cg="scores-close"><div class="idg-modal-box"><div class="row"><h2>🏆 UNO Standings</h2><button class="chip" data-cg="scores-close">Close</button></div>'
      +rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b>'+(r.photo?'<img class="idg-avatar" src="'+cgEsc(r.photo)+'" alt="">':'<div class="idg-avatar" style="display:grid;place-items:center;font-weight:950;font-size:20px;background:'+r.bg+';color:#16112e">'+cgEsc(r.init)+'</div>')+'<div style="min-width:0;flex:1"><b>'+cgEsc(r.name)+'</b><div class="idg-small">'+r.wins+' '+(r.wins===1?'win':'wins')+' · '+r.pts+' pts</div></div><span class="idg-score-num">🃏 '+r.cards+'</span></div>').join('')
      +'<p class="idg-small" style="margin:10px 0 0;line-height:1.4">Official UNO scoring: winner scores the points remaining in opponents’ hands (Numbers = face value, Skip/Reverse/+2 = 20, Wild/+4 = 50).</p>'
      +'</div></div>';
  }
  if(g==="crazy8"||g==="cheat"){
    const rows=cgHandStandingsRows();
    return '<div class="idg-modal" data-cg="scores-close"><div class="idg-modal-box"><div class="row"><h2>🏆 Table standings</h2><button class="chip" data-cg="scores-close">Close</button></div>'
      +rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><img class="idg-avatar" src="'+cgEsc(cgPlayers[r.id]?.photo)+'" alt=""><div style="min-width:0;flex:1"><b>'+cgEsc(cgName(r.id))+'</b><div class="idg-small">'+r.wins+' '+(r.wins===1?'round win':'round wins')+'</div></div><span class="idg-score-num">🃏 '+r.cards+'</span></div>').join('')
      +'</div></div>';
  }
  const rows=cgBookRows();
  return '<div class="idg-modal" data-cg="scores-close"><div class="idg-modal-box"><div class="row"><h2>🏆 Books collected</h2><button class="chip" data-cg="scores-close">Close</button></div>'
    +rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><img class="idg-avatar" src="'+cgEsc(cgPlayers[r.id]?.photo)+'" alt=""><div style="min-width:0;flex:1"><b>'+cgEsc(cgName(r.id))+'</b><div class="cg-hand-books" style="margin-top:4px">'+(r.books.length?r.books.map(rk=>'<span class="cg-book-chip">'+cgEsc(rk)+'</span>').join(''):'<span class="idg-small">No books yet</span>')+'</div></div><span class="idg-score-num">'+r.n+'</span></div>').join('')
    +'</div></div>';
}
function cgMount(body){
  const isUnoOff=cgScreen==="uno-off-game";
  const inGame=Boolean((cgRoom&&cgScreen==="game")||isUnoOff);
  if(!inGame&&H.fsActive)fsExit(true);
  const mode=cgRoom?(cgState.game||cgMeta.cardGame||cgMode):cgMode;
  const isTvNow=Boolean(cgRoom&&(cgScreen==="game"||cgScreen==="lobby"||cgScreen==="finished")&&cgIsTvScreen());
  const isCtrlNow=Boolean(cgRoom&&cgScreen==="game"&&cgIsTvOnlyCtrl()&&(mode==="uno"||mode==="crazy8"||mode==="cheat"||mode==="gofish"||mode==="blackjack"));
  const isUnoFlipNow=mode==="uno"&&(isUnoOff?(unoNormVariant(unoOff?.variant)==="flip"):(cgRoom?(unoNormVariant(cgState?.variant||cgMeta?.unoVariant)==="flip"):(unoNormVariant(unoCfg.variant)==="flip")));
  const flipSideNow=isUnoOff?(unoOff?.side||"light"):(cgState?.side||"light");
  const title=cgScreen==="hub"?"🃏 Cards":(mode==="uno"?(isUnoFlipNow?"🟣 UNO FLIP!":"🟥 UNO"):mode==="blackjack"?"🃏 Blackjack":mode==="crazy8"?"🎱 Crazy 8s":mode==="cheat"?"🤥 Cheat":"🐟 Go Fish");
  document.body.classList.toggle("tv-screen-on",isTvNow);
  document.body.classList.toggle("tv-ctrl-on",isCtrlNow);
  document.body.classList.remove("tv-ctrl-land");
  document.documentElement.classList.remove("tv-ctrl-land-html");
  if(window.CHIF_BGM){
    if(inGame&&isUnoFlipNow)window.CHIF_BGM.setMood(flipSideNow==="dark"?"flip-dark":"flip-light");
    else window.CHIF_BGM.stop();
  }
  if(inGame){
    H.chifGmCtx={kind:"cg",title,isOnline:Boolean(cgRoom),isHost:cgHost,isTv:isTvNow,isCtrl:isCtrlNow,isUnoFlip:isUnoFlipNow,flipShowPhones:unoCfg.flipShowPhones!==false,hasScores:true,hasRules:false,meta:cgMeta};
    chifApplyGameModeClasses(true,isTvNow);
  }else{
    chifApplyGameModeClasses(false,false);
  }
  document.body.classList.toggle("uno-wide",Boolean(inGame&&(mode==="uno"||mode==="crazy8"||mode==="cheat"||mode==="gofish")&&!isCtrlNow));
  const scoreBtn=mode==="blackjack"?"🏆 Chips":(mode==="crazy8"||mode==="cheat"||mode==="uno")?"🏆 Standings":"🏆 Books";
  renderToApp("cg:"+cgScreen+":"+mode+":"+(inGame?(isUnoOff?(unoOff?.phase||""):(cgState.phase||"")):""),
    '<div class="row b-page-head"><button class="ib" data-cg="back" aria-label="Back">‹</button><h2>'+title+'</h2><span style="flex:1"></span>'
    +(inGame?'<button class="chip" data-cg="scores">'+scoreBtn+'</button>':'')
    +(H.fsActive?'':'<button class="chip" data-cg="main">⌂ Main menu</button>')+'</div>'
    +'<main class="b-flow">'+body+'</main>'
    +(inGame?chifGmFabHtml(H.chifGmCtx)+chifGmRenderMenuModal():'')
    +(cgScoreOpen&&inGame?cgScoreModalHtml():'')
    +(cgErr?'<div class="idg-error">'+cgEsc(cgErr)+'</div>':'')
    +'<p class="idg-small" style="text-align:center">Cards · '+BUILD+'</p>'
  );
  requestAnimationFrame(()=>{cgSyncRemoteDragDom();cgFlushFlights()});
}

function cgRenderBlackjackTable(ps){
  const order=Array.isArray(cgState.order)&&cgState.order.length?cgState.order.filter(id=>cgPlayers[id]):ps;
  const opps=order.filter(id=>id!==H.uid);
  const sub=cgState.subPhase||"playing",settled=sub==="settled",dealerPhase=sub==="dealer";
  const dStage=cgState.dealerStage||"";
  const dealing=cgDealTotal>0&&cgDealStep<cgDealTotal;
  const seatsM=order.length+1,dealerSeatIdx=order.length;
  const visSeatCards=(seatIdx,cards)=>{
    if(!dealing)return cards;
    return cards.filter((_,ci)=>ci>=2||cgDealStep>=(ci*seatsM+seatIdx+1));
  };
  const mySeatIdx=Math.max(0,order.indexOf(H.uid));
  const rawMyCards=Array.isArray(cgState.hands?.[H.uid])?cgState.hands[H.uid]:[];
  const myCards=visSeatCards(mySeatIdx,rawMyCards);
  const myInfo=bjHandInfo(myCards);
  const myTurn=!dealing&&!settled&&!dealerPhase&&cgState.turnUid===H.uid;
  const dealerCards=Array.isArray(cgState.dealerCards)?cgState.dealerCards:[];
  const holeRevealed=!dealing&&(settled||(dealerPhase&&dStage!=="pause"&&dealerCards.length>=2));
  const dealerInfo=bjHandInfo(dealerCards);
  const showD0=!dealing||cgDealStep>=(dealerSeatIdx+1);
  const showD1=!dealing||cgDealStep>=(seatsM+dealerSeatIdx+1);
  const dealerLabel=dealing
    ? (showD0&&dealerCards[0]?bjHandInfo([dealerCards[0]]).total+" + ?":"Dealing…")
    : holeRevealed
    ? (dealerInfo.blackjack?"21 · BLACKJACK":dealerInfo.bust?"BUST "+dealerInfo.total:String(dealerInfo.total))
    : (dealerCards[0]?bjHandInfo([dealerCards[0]]).total+" + ?":"—");
  const dealerPillCls=holeRevealed?(dealerInfo.bust?"bust":dealerInfo.blackjack?"bj":""):"";
  let dealerCardsHtml="";
  if(showD0&&dealerCards[0])dealerCardsHtml+=cgCardHtml(dealerCards[0],{animKey:"d0:"+cgState.dealId});
  if(showD1)dealerCardsHtml+=bjHoleFlipHtml(dealerCards[1],holeRevealed,cgState.dealId);
  if(holeRevealed&&dealerCards.length>2){
    for(let i=2;i<dealerCards.length;i++)dealerCardsHtml+=cgCardHtml(dealerCards[i],{animKey:"d"+i+":"+cgState.dealId});
  }
  const myChips=cgState.chips?.[H.uid]==null?500:+cgState.chips[H.uid];
  const myBet=+cgState.bets?.[H.uid]||+cgMeta.bjStake||50;
  const myStatus=cgState.statuses?.[H.uid]||"";
  const myOutcome=cgState.outcomes?.[H.uid]||null;
  const canDouble=myTurn&&myCards.length===2&&myChips>=myBet;
  let bannerCls="",bannerAv="",bannerTitle="",bannerSub="",bannerKey="";
  if(dealing){
    bannerCls="dealing";bannerKey="deal:"+cgState.dealId;
    bannerTitle="🃏 Dealing Hand #"+(+cgState.handNo||1)+"…";
    bannerSub="Cards are sliding out from the shoe";
  }else if(dealerPhase){
    bannerCls="dealer-act";bannerKey="dealer:"+cgState.dealId+":"+dStage+":"+dealerCards.length;
    if(dStage==="pause"){
      bannerTitle="🎩 Dealer’s turn…";
      bannerSub="Get ready for the hole card reveal";
    }else if(dStage==="flip"){
      bannerTitle="🎩 Dealer flips the hole card!";
      bannerSub="Dealer shows "+bjFormatTotal(dealerInfo,false);
    }else{
      bannerTitle=dealerInfo.bust?"💥 Dealer busts on "+dealerInfo.total+"!":"🎩 Dealer draws… (Total: "+dealerInfo.total+")";
      bannerSub=dealerInfo.bust?"Settling chips…":(dealerInfo.total<17?"Dealer must hit under 17":"Dealer stands on "+dealerInfo.total);
    }
  }else if(settled){
    bannerCls="settled";bannerKey="settled:"+cgState.dealId;
    bannerTitle=dealerInfo.bust?"💥 Dealer Busted ("+dealerInfo.total+")!":(dealerInfo.blackjack?"🎩 Dealer Blackjack (21)!":"🎩 Hand #"+(+cgState.handNo||1)+" Complete — Dealer "+dealerInfo.total);
    bannerSub=myOutcome?(myOutcome.code==="blackjack"?"You hit Blackjack! +"+myOutcome.delta+" chips":myOutcome.code==="win"?"You beat the dealer! +"+myOutcome.delta+" chips":myOutcome.code==="push"?"Push — your "+myBet+" chip bet was returned":"You lost "+Math.abs(myOutcome.delta)+" chips this hand"):"Results are in!";
  }else if(myTurn){
    bannerCls="mine";bannerKey="turn:"+H.uid+":"+myCards.length;
    bannerTitle="⭐ YOUR TURN — Total: "+bjFormatTotal(myInfo,true);
    bannerSub="Choose Hit for another card, Stand to hold"+(canDouble?", or Double Down":"");
  }else{
    bannerAv=cgPlayers[cgState.turnUid]?.photo||"";bannerKey="turn:"+cgState.turnUid;
    const tCards=Array.isArray(cgState.hands?.[cgState.turnUid])?cgState.hands[cgState.turnUid]:[];
    bannerTitle="⏳ "+cgName(cgState.turnUid)+"’s turn";
    bannerSub="Currently holding "+bjFormatTotal(bjHandInfo(tCards),true)+" · waiting for Hit or Stand";
  }
  const turnBanner='<div class="cg-turn-banner '+bannerCls+'" data-anim-key="'+cgEsc(bannerKey)+'">'+(bannerAv?'<img src="'+cgEsc(bannerAv)+'" alt="">':'')+'<div class="cg-turn-banner-txt"><strong>'+cgEsc(bannerTitle)+'</strong><span>'+cgEsc(bannerSub)+'</span></div></div>';
  const oppHtml=opps.length?'<div class="cg-opponents">'+opps.map(id=>{
    const sIdx=Math.max(0,order.indexOf(id));
    const cards=visSeatCards(sIdx,Array.isArray(cgState.hands?.[id])?cgState.hands[id]:[]),info=bjHandInfo(cards);
    const chips=cgState.chips?.[id]==null?500:+cgState.chips[id],bet=+cgState.bets?.[id]||0;
    const isTurn=!dealing&&!settled&&!dealerPhase&&cgState.turnUid===id;
    const out=cgState.outcomes?.[id],st=cgState.statuses?.[id]||"";
    let badge="";
    if(!dealing){
      if(settled&&out){
        const lbl=out.code==="blackjack"?"BJ +"+out.delta:out.code==="win"?"WIN +"+out.delta:out.code==="push"?"PUSH":"LOSE "+out.delta;
        badge='<span class="bj-res-tag '+out.code+'">'+cgEsc(lbl)+'</span>';
      }else if(isTurn){
        badge='<span class="cg-opp-turntag">PLAYING</span>';
      }else if(st==="blackjack"){
        badge='<span class="bj-res-tag blackjack">BJ 21!</span>';
      }else if(st==="bust"){
        badge='<span class="bj-res-tag bust">BUST '+info.total+'</span>';
      }else if(st==="stood"){
        badge='<span class="bj-res-tag push">STOOD '+info.total+'</span>';
      }
    }
    const miniCards=cards.map((c,ci)=>{const r=cgCardRank(c),su=cgCardSuit(c);return '<span class="bj-mini-chip '+(su.r?'red':'')+'" data-anim-key="mc:'+cgState.dealId+':'+id+':'+ci+'">'+cgEsc(r)+su.s+'</span>'}).join('');
    return '<div class="cg-opp '+(isTurn?'turn ':'')+'">'
      +'<div class="cg-opp-top"><img class="cg-opp-av" src="'+cgEsc(cgPlayers[id]?.photo)+'" alt=""><span class="cg-opp-name">'+cgEsc(cgName(id))+'</span></div>'
      +'<div class="cg-opp-meta"><span>🪙 '+chips+'</span><span>Bet '+bet+'</span>'+badge+'</div>'
      +'<div class="bj-mini-cards">'+miniCards+'</div>'
      +'</div>';
  }).join('')+'</div>':'';
  const ev=cgState.lastEvent||{};
  const evHtml=!dealing&&ev.text?'<div class="cg-event '+cgEsc(ev.type||"")+'" data-anim-key="ev:'+cgEsc(ev.ts||0)+'">'+cgEsc(ev.text)+'</div>':'';
  let myPillCls=myInfo.bust?"bust":myInfo.blackjack?"bj":"";
  let myBadgeHtml="";
  if(!dealing){
    if(settled&&myOutcome){
      const lbl=myOutcome.code==="blackjack"?"★ BLACKJACK +"+myOutcome.delta:myOutcome.code==="win"?"✓ WIN +"+myOutcome.delta:myOutcome.code==="push"?"= PUSH":"✗ LOSE "+myOutcome.delta;
      myBadgeHtml='<span class="bj-res-tag '+myOutcome.code+'">'+cgEsc(lbl)+'</span>';
    }else if(myStatus==="blackjack"){
      myBadgeHtml='<span class="bj-res-tag blackjack">★ BLACKJACK!</span>';
    }else if(myStatus==="bust"){
      myBadgeHtml='<span class="bj-res-tag bust">💥 BUST</span>';
    }else if(myStatus==="stood"){
      myBadgeHtml='<span class="bj-res-tag push">✋ STOOD</span>';
    }
  }
  const totalDisp=myCards.length?bjFormatTotal(myInfo,myTurn):"—";
  if(cgIsTvScreen()){
    const allItems=order.map((id,i)=>{
      const sIdx=Math.max(0,order.indexOf(id));
      const cards=visSeatCards(sIdx,Array.isArray(cgState.hands?.[id])?cgState.hands[id]:[]),info=bjHandInfo(cards);
      const chips=cgState.chips?.[id]==null?500:+cgState.chips[id],bet=+cgState.bets?.[id]||0;
      const isTurn=!dealing&&!settled&&!dealerPhase&&cgState.turnUid===id;
      const out=cgState.outcomes?.[id],st=cgState.statuses?.[id]||"";
      let badge="";
      if(!dealing){
        if(settled&&out)badge='<span class="bj-res-tag '+out.code+'">'+cgEsc(out.code==="blackjack"?"BJ +"+out.delta:out.code==="win"?"WIN +"+out.delta:out.code==="push"?"PUSH":"LOSE "+out.delta)+'</span>';
        else if(isTurn)badge='<span class="cg-opp-turntag">PLAYING</span>';
        else if(st==="blackjack")badge='<span class="bj-res-tag blackjack">BJ 21!</span>';
        else if(st==="bust")badge='<span class="bj-res-tag bust">BUST '+info.total+'</span>';
        else if(st==="stood")badge='<span class="bj-res-tag push">STOOD '+info.total+'</span>';
      }
      const mini=cards.map((c,ci)=>{const r=cgCardRank(c),su=cgCardSuit(c);return '<span class="bj-mini-chip '+(su.r?'red':'')+'">'+cgEsc(r)+su.s+'</span>'}).join('');
      return {
        id,name:cgName(id),photo:cgPlayers[id]?.photo||"",init:(cgName(id)[0]||"P").toUpperCase(),
        bg:UNO_AV_COLORS[i%UNO_AV_COLORS.length],cards:cards.length,isTurn,dealing:true,
        extraPill:'<span class="uno-cnt-pill">🪙 '+chips+' · '+info.total+'</span>'+badge+'<div class="bj-mini-cards" style="padding:2px 0 0">'+mini+'</div>'
      };
    });
    const pods=tvRender4SidePodsHtml(tvGroupSeats(allItems,cgMeta),{isUno:false,hideFan:true,totalPlayers:order.length});
    const spot=tvSpotlightCls(order,cgState.turnUid,cgMeta);
    const tvHtml='<div class="cg-arena tv-table-arena mode-bj'+spot+(order.length>=9?' tv-dense':(order.length>=5?' tv-mid':''))+'">'
      +'<div class="uno-top-bar">'
        +'<div class="uno-turn-chip mine">📺 '+cgEsc(bannerTitle)+'</div>'
        +'<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">'
          +tvLiveToggleBtnHtml("cg",cgMeta,cgCanManage())
          +(settled&&cgHost?'<button type="button" class="chip on" style="padding:5px 12px;font-size:12px" data-cg="bj-next">🃏 Deal Next Hand</button>':'')
          +(cgHost?'<button type="button" class="chip" style="padding:5px 10px;font-size:12px" data-cg="endgame">End Game</button>':'')
        +'</div>'
      +'</div>'
      +pods.topHtml
      +'<div class="uno-mid-arena'+(pods.hasSides?'':' no-sides')+'">'
        +pods.leftHtml
        +'<div class="uno-center">'
          +'<div class="bj-dealer '+(dealerPhase?'active':'')+'" style="min-width:min(92%,340px)"><div class="bj-dealer-head"><span>🎩 DEALER</span><span class="bj-total-pill '+dealerPillCls+'" data-anim-key="dt:'+cgEsc(dealerLabel)+'">'+cgEsc(dealerLabel)+'</span><span class="idg-small" style="color:#bfe8d3">Shoe '+Math.max(0,+cgState.deckCount||0)+'</span></div><div class="bj-dealer-cards">'+dealerCardsHtml+'</div></div>'
          +(!dealing&&ev.text?'<div class="uno-event-strip" data-anim-key="ev:'+cgEsc(ev.ts||0)+'">'+cgEsc(ev.text)+'</div>':'')
        +'</div>'
        +pods.rightHtml
      +'</div>'
      +pods.bottomHtml
    +'</div>';
    cgMount(tvHtml);
    return;
  }
  if(cgIsTvOnlyCtrl()){
    const ctrlAct=dealing?'<div class="gm-ctrl-dock"><span class="gm-wait-pill">🃏 Dealing cards… Watch the TV!</span></div>'
      :dealerPhase?'<div class="gm-ctrl-dock"><span class="gm-wait-pill">🎩 Dealer’s turn — Look at TV!</span></div>'
      :myTurn?'<div class="gm-ctrl-dock"><button type="button" class="gm-pill-btn gold" data-cg="bj-hit" '+(cgBusy?'disabled':'')+'>🃏 Hit</button><button type="button" class="gm-pill-btn glass" data-cg="bj-stand" '+(cgBusy?'disabled':'')+'>✋ Stand</button>'+(canDouble?'<button type="button" class="gm-pill-btn teal" data-cg="bj-double" '+(cgBusy?'disabled':'')+'>⚡ Double (+'+myBet+')</button>':'')+'</div>'
      :settled?(cgHost?'<div class="gm-ctrl-dock"><button type="button" class="gm-pill-btn gold" data-cg="bj-next" '+(cgBusy?'disabled':'')+'>🃏 Deal Next Hand</button></div>':'<div class="gm-ctrl-dock"><span class="gm-wait-pill">📺 Hand complete — check TV!</span></div>')
      :'<div class="gm-ctrl-dock"><span class="gm-wait-pill">👀 Eyes on TV · '+cgEsc(cgName(cgState.turnUid))+'’s turn</span></div>';
    const ctrlHtml='<div class="tv-ctrl-stage mode-bj">'
      +'<div class="tv-ctrl-head">'
        +'<div class="uno-turn-chip'+(myTurn?' mine':'')+'">'+(myTurn?'⚡ YOUR TURN':cgEsc(bannerTitle))+'</div>'
        +'<div style="display:flex;align-items:center;gap:6px"><span class="bj-total-pill '+myPillCls+'">'+cgEsc(totalDisp)+'</span><span class="tv-ctrl-eyebrow">📺 TV</span>'+tvCtrlOrientBtnHtml("cg")+'</div>'
      +'</div>'
      +'<div class="tv-launch-zone'+(myTurn?' my-turn':'')+'" style="min-height:84px">'
        +'<div class="tv-launch-title">'+(myBadgeHtml||('💰 '+myChips+' Chips · Bet '+myBet))+'</div>'
        +'<div class="tv-launch-sub">Dealer shows '+cgEsc(dealerLabel)+' · Look at the TV for the full casino table</div>'
      +'</div>'
      +ctrlAct
      +'<div class="uno-hand-zone"><div class="uno-hand-head"><span>🃏 Your Blackjack Hand ('+cgEsc(totalDisp)+')</span><span>Bet 🪙 '+myBet+'</span></div>'
        +'<div class="cg-hand-fan">'+(myCards.length?myCards.map((c,ci)=>cgCardHtml(c,{fresh:!dealing&&cgFreshCards.has(c+":"+ci),animKey:"my:"+cgState.dealId+":"+ci})).join(''):'<div class="cg-empty-hand">Dealing…</div>')+'</div></div>'
    +'</div>';
    cgMount(ctrlHtml);
    return;
  }
  let bjDockHtml="";
  if(myTurn){
    bjDockHtml='<div class="gm-float-dock">'
      +'<button type="button" class="gm-pill-btn gold" data-cg="bj-hit" '+(cgBusy?'disabled':'')+'>🃏 Hit</button>'
      +'<button type="button" class="gm-pill-btn glass" data-cg="bj-stand" '+(cgBusy?'disabled':'')+'>✋ Stand</button>'
      +(canDouble?'<button type="button" class="gm-pill-btn teal" data-cg="bj-double" '+(cgBusy?'disabled':'')+'>⚡ Double (+'+myBet+')</button>':'')
      +'</div>';
  }else if(settled&&cgHost){
    bjDockHtml='<div class="gm-float-dock"><button type="button" class="gm-pill-btn gold" data-cg="bj-next" '+(cgBusy?'disabled':'')+'>🃏 Deal Next Hand</button></div>';
  }
  const tableHtml='<section class="cg-table">'
    +turnBanner
    +'<div class="bj-dealer '+(dealerPhase?'active':'')+'"><div class="bj-dealer-head"><span>🎩 DEALER</span><span class="bj-total-pill '+dealerPillCls+'" data-anim-key="dt:'+cgEsc(dealerLabel)+'">'+cgEsc(dealerLabel)+'</span><span class="idg-small" style="color:#bfe8d3">Shoe '+Math.max(0,+cgState.deckCount||0)+'</span></div><div class="bj-dealer-cards">'+dealerCardsHtml+'</div></div>'
    +oppHtml
    +(evHtml?'<div class="cg-center">'+evHtml+'</div>':'')
    +bjDockHtml
    +'<div class="cg-hand-zone"><div class="cg-hand-head"><span>YOUR HAND <span class="bj-total-pill '+myPillCls+'" data-anim-key="mt:'+cgEsc(totalDisp)+'" style="margin-left:4px">'+cgEsc(totalDisp)+'</span></span><span style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">'+myBadgeHtml+'<span>Bet 🪙 '+myBet+' · 💰 '+myChips+'</span></span></div>'
    +'<div class="cg-hand-fan">'+(myCards.length?myCards.map((c,ci)=>cgCardHtml(c,{fresh:!dealing&&cgFreshCards.has(c+":"+ci),animKey:"my:"+cgState.dealId+":"+ci})).join(''):'<div class="cg-empty-hand">Dealing cards…</div>')+'</div></div>'
    +'</section>';
  cgMount('<div class="cg-fs-wrap">'+tableHtml+'</div>');
}
const CG_SUIT_NAMES={S:"Spades",H:"Hearts",C:"Clubs",D:"Diamonds"};
function c8CanPlay(card,topCard,activeSuit){
  if(!card||!topCard)return false;
  const r=cgCardRank(card),s=cgCardSuit(card).k;
  return r==="8"||s===activeSuit||r===cgCardRank(topCard);
}


function unoTinyCardHtml(cardId,activeColor,side="light"){
  const p=unoParse(cardId,side);
  const col=p.isWild?(activeColor||"W"):p.c;
  const sym=p.v==="WL"?"W":p.v==="FL"?"FL":p.v==="WDC"?"+C":unoValLabel(p.v);
  return '<span class="cg-tcard uno-t uc-'+cgEsc(p.isWild?"W":col)+'">'+cgEsc(sym)+'</span>';
}

function cgRenderCrazy8Table(ps){
  const dealing=cgDealTotal>0&&cgDealStep<cgDealTotal;
  const order=Array.isArray(cgState.order)&&cgState.order.length?cgState.order.filter(id=>cgPlayers[id]):ps;
  const rotOpps=cgRotateOppsClockwise(order,H.uid);
  const myTurn=!dealing&&cgState.turnUid===H.uid;
  const deckCount=Math.max(0,+cgState.deckCount||0);
  const discardCount=Math.max(1,+cgState.discardCount||1);
  const topCard=cgState.topCard||"";
  const prevCards=Array.isArray(cgState.prevCards)?cgState.prevCards.slice(-3):[];
  const activeSuit=cgState.activeSuit||cgCardSuit(topCard).k;
  const suitObj=CG_SUIT_MAP[activeSuit]||CG_SUITS[0];
  const hasDrawn=Boolean(cgState.hasDrawn);
  const shownHand=dealing?cgHand.slice(0,cgDealStep):cgHand;
  const playableCards=shownHand.filter(c=>c8CanPlay(c,topCard,activeSuit));
  if(cgSelCard&&(!shownHand.includes(cgSelCard)||!c8CanPlay(cgSelCard,topCard,activeSuit)))cgSelCard="";
  const selIsWild=cgSelCard&&cgCardRank(cgSelCard)==="8";

  const c8La=!dealing?cgState.lastAction:null;
  const c8BubbleFor=id=>{
    if(!c8La||c8La.byUid!==id)return null;
    if(c8La.type==="play"&&c8La.card){
      const rk=cgCardRank(c8La.card),sk=cgCardSuit(c8La.card).k;
      const newS=c8La.wild&&c8La.suit&&CG_SUIT_MAP[c8La.suit]?(' → <span style="color:'+(CG_SUIT_MAP[c8La.suit].r?'#ff7a96':'#a5b4fc')+'">'+CG_SUIT_MAP[c8La.suit].s+'</span>'):'';
      return {tone:c8La.wild?"uno":"",key:"c8:"+c8La.ts,html:cgTinyCardHtml(rk,sk,{wild:c8La.wild})+newS};
    }
    if(c8La.type==="draw")return {tone:"",key:"c8:"+c8La.ts,html:'🃏 +1'};
    if(c8La.type==="pass")return {tone:"",key:"c8:"+c8La.ts,html:'⏭ Pass'};
    return null;
  };
  const oppsData=rotOpps.map((id,i)=>{
    const fullCnt=Math.max(0,+(cgState.counts?.[id]||0)),cnt=dealing?Math.min(fullCnt,cgDealStep):fullCnt;
    return {
      id,name:cgName(id),photo:cgPlayers[id]?.photo||"",init:(cgName(id)[0]||"P").toUpperCase(),
      bg:UNO_AV_COLORS[i%UNO_AV_COLORS.length],cards:cnt,
      isTurn:!dealing&&cgState.turnUid===id,
      dealing,
      alert:cnt===1&&!dealing,
      say:c8BubbleFor(id),
      extraPill:cnt===1&&!dealing?'<span class="uno-badge-fire">LAST!</span>':''
    };
  });
  const seats=cgBuildPerimeterLayout(oppsData);

  const needDraw=myTurn&&playableCards.length===0&&!hasDrawn;
  const deckCls="cg-std-deck-btn"+(dealing?" dealing":(needDraw?" need-draw":""));
  const deckMetaCls="uno-deck-meta"+(needDraw?" hot":"");
  const deckLabel=dealing?"Dealing…":(needDraw?"Tap to draw":(deckCount+" left"));

  // Build layered physical discard stack (shows thickness + up to 3 previous cards peeking out)
  const ghostRots=[-14,11,-7],ghostTx=[-11,10,-5],ghostTy=[5,-4,2];
  const extraDepth=Math.min(3,Math.max(0,Math.floor(discardCount/5)));
  const depthHtml=Array.from({length:extraDepth},(_,k)=>'<span class="cg-std-layer" style="width:92px;height:134px;left:8px;top:4px;transform:translate(-'+((extraDepth-k)*2.5)+'px,'+((extraDepth-k)*2.5)+'px) rotate('+((k%2?1:-1)*3)+'deg);opacity:.38"></span>').join('');
  const ghostsHtml=prevCards.map((c,idx)=>'<div class="cg-pile-ghost" style="--rot:'+ghostRots[idx%3]+'deg;--tx:'+ghostTx[idx%3]+'px;--ty:'+ghostTy[idx%3]+'px">'+cgModernCardHtml(c,{lg:true,wild8:cgCardRank(c)==="8"})+'</div>').join('');

  const ev=cgState.lastEvent||{};
  const evCls="uno-event-strip"+(ev.type==="book"?" uno":ev.type==="fish"?" action":"");
  const railCls="uno-hand-rail"+(shownHand.length>=12?" crowded":shownHand.length>=8?" dense":"");
  const handHtml=shownHand.length
    ? '<div class="'+railCls+'">'+shownHand.map(c=>{
        const ok=myTurn&&c8CanPlay(c,topCard,activeSuit);
        return cgModernCardHtml(c,{
          btn:true,act:"c8-pick",val:c,
          wild8:cgCardRank(c)==="8",
          playable:ok,unplayable:myTurn&&!ok,
          sel:myTurn&&cgSelCard===c,selBadge:myTurn&&cgSelCard===c,
          fresh:!dealing&&cgFreshCards.has(c),
          disabled:!ok,
          extraCls:ok?"c8-playable":"c8-dim",
          animKey:"c8:"+cgState.dealId+":"+c
        });
      }).join('')+'</div>'
    : '<div class="cg-empty-hand">Hand empty!</div>';

  const handHint=dealing?"Dealing starting hands…":(myTurn?(selIsWild?"Pick the next suit below!":(playableCards.length?(playableCards.length+" playable · drag to middle or tap"):"No match · tap Draw Pile")):("Waiting for "+cgName(cgState.turnUid)+"…"));

  if(cgIsTvScreen()){
    const allItems=order.map((id,i)=>{
      const fullCnt=Math.max(0,+(cgState.counts?.[id]||0)),cnt=dealing?Math.min(fullCnt,cgDealStep):fullCnt;
      return {
        id,name:cgName(id),photo:cgPlayers[id]?.photo||"",init:(cgName(id)[0]||"P").toUpperCase(),
        bg:UNO_AV_COLORS[i%UNO_AV_COLORS.length],cards:cnt,
        isTurn:!dealing&&cgState.turnUid===id,dealing,alert:cnt===1&&!dealing,
        say:c8BubbleFor(id),extraPill:cnt===1&&!dealing?'<span class="uno-badge-fire">LAST!</span>':''
      };
    });
    const pods=tvRender4SidePodsHtml(tvGroupSeats(allItems,cgMeta),{isUno:false});
    const tvHtml='<div class="cg-arena tv-table-arena suit-'+cgEsc(activeSuit)+tvSpotlightCls(order,cgState.turnUid,cgMeta)+(order.length>=9?' tv-dense':(order.length>=5?' tv-mid':''))+'">'
      +'<div class="uno-top-bar">'
        +'<div class="uno-turn-chip mine">'+(dealing?'🎱 Dealing…':('📺 '+cgEsc(cgName(cgState.turnUid))+'’s Turn'))+'</div>'
        +'<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">'
          +'<span class="uno-color-pill" style="border-color:var(--ca)">'+suitObj.s+' '+CG_SUIT_NAMES[activeSuit]+'</span>'
          +'<span class="uno-dir-badge">📚 '+discardCount+' in pile</span>'
          +tvLiveToggleBtnHtml("cg",cgMeta,cgCanManage())
          +(cgHost?'<button type="button" class="chip" style="padding:5px 10px;font-size:12px" data-cg="endgame">End Game</button>':'')
        +'</div>'
      +'</div>'
      +pods.topHtml
      +'<div class="uno-mid-arena'+(pods.hasSides?'':' no-sides')+'">'
        +pods.leftHtml
        +'<div class="uno-center">'
          +'<div class="uno-orbit" style="border-color:var(--ca)"></div>'
          +'<div class="uno-piles">'
            +'<div class="uno-draw-wrap"><div class="cg-std-deck-btn'+(dealing?' dealing':'')+'">'+cgDeckLayersHtml(deckCount)+'<div class="cg-std-top"><div class="cg-std-top-emblem"><b>🎱</b><small>DECK</small></div></div></div><span class="uno-deck-meta">'+deckCount+' left</span></div>'
            +'<div class="uno-discard-wrap"><div class="cg-pile-stage c8-discard-stack" data-cg-drop="1">'+depthHtml+ghostsHtml+(topCard?'<div class="cg-pile-top" data-anim-key="c8top:'+cgState.dealId+':'+cgState.actionSeq+'">'+cgModernCardHtml(topCard,{lg:true,wild8:cgCardRank(topCard)==="8"})+'</div>':'')+'<span class="cg-pile-count-float">'+discardCount+' cards</span></div><span class="uno-deck-meta" style="margin-top:6px">'+suitObj.s+' '+cgEsc(CG_SUIT_NAMES[activeSuit])+' · '+cgEsc(cgCardRank(topCard))+'</span></div>'
          +'</div>'
          +(!dealing&&ev.text?'<div class="'+evCls+'" data-anim-key="ev:'+cgEsc(ev.ts||0)+'">'+cgEsc(ev.text)+'</div>':'')
        +'</div>'
        +pods.rightHtml
      +'</div>'
      +pods.bottomHtml
    +'</div>';
    cgMount(tvHtml);
    return;
  }

  if(cgIsTvOnlyCtrl()){
    const selLbl=cgSelCard?(cgCardRank(cgSelCard)+cgCardSuit(cgSelCard).s):"";
    const ctrlAct=dealing?'<div class="gm-ctrl-dock"><span class="gm-wait-pill">🎱 Dealing starting hands…</span></div>'
      :myTurn?(selIsWild
        ?'<div class="gm-ctrl-dock"><div class="gm-drawn-pill"><b>🎱 Wild Suit:</b>'+CG_SUITS.map(s=>'<button type="button" class="gm-pill-btn suit '+(s.r?'red':'')+'" data-cg="c8-wildsuit" data-v="'+s.k+'" '+(cgBusy?'disabled':'')+'>'+s.s+'</button>').join('')+'</div></div>'
        :'<div class="gm-ctrl-dock">'
          +(cgSelCard?'<button type="button" class="gm-pill-btn gold" data-cg="c8-play" '+(cgBusy?'disabled':'')+'>🎱 Play '+cgEsc(selLbl)+'</button>':'')
          +(!hasDrawn?'<button type="button" class="gm-pill-btn '+(needDraw?'gold':'glass')+'" data-cg="c8-draw" '+(cgBusy?'disabled':'')+'>🃏 Draw ('+deckCount+')</button>':'<button type="button" class="gm-pill-btn glass" data-cg="c8-pass" '+(cgBusy?'disabled':'')+'>⏭ Pass</button>')
        +'</div>')
      :'<div class="gm-ctrl-dock"><span class="gm-wait-pill">👀 Eyes on TV · '+cgEsc(cgName(cgState.turnUid))+'’s turn</span></div>';
    const ctrlHtml='<div class="tv-ctrl-stage suit-'+cgEsc(activeSuit)+'">'
      +'<div class="tv-ctrl-head">'
        +'<div class="uno-turn-chip'+(myTurn?' mine':'')+'">'+(myTurn?'⚡ YOUR TURN':('⏳ '+cgEsc(cgName(cgState.turnUid))+'’s Turn'))+'</div>'
        +'<div style="display:flex;align-items:center;gap:6px"><span class="uno-color-pill" style="border-color:var(--ca)">'+suitObj.s+' '+CG_SUIT_NAMES[activeSuit]+' · '+cgEsc(cgCardRank(topCard))+'</span><span class="tv-ctrl-eyebrow">📺 TV</span>'+tvCtrlOrientBtnHtml("cg")+'</div>'
      +'</div>'
      +'<div class="tv-launch-zone'+(myTurn?' my-turn':'')+'" data-cg-drop="1">'
        +'<div class="tv-launch-arrow">'+(myTurn?'⬆️':'📺')+'</div>'
        +'<div class="tv-launch-title">'+(myTurn?(playableCards.length?'Drag Card Up to Throw to TV!':'No Match — Tap Draw Below'):('Eyes on the TV · '+cgEsc(cgName(cgState.turnUid))+'’s Turn'))+'</div>'
        +'<div class="tv-launch-sub">'+(myTurn?('Match '+suitObj.s+' '+CG_SUIT_NAMES[activeSuit]+' or '+cgCardRank(topCard)+'s (8 is Wild)'):('Your hand: '+shownHand.length+' cards'))+'</div>'
      +'</div>'
      +ctrlAct
      +'<div class="uno-hand-zone"><div class="uno-hand-head"><span>🃏 Your Private Hand ('+shownHand.length+')</span><span>'+cgEsc(handHint)+'</span></div>'+handHtml+'</div>'
    +'</div>';
    cgMount(ctrlHtml);
    return;
  }

  const arenaHtml='<div class="cg-arena suit-'+cgEsc(activeSuit)+'">'
    +'<div class="uno-top-bar">'
    +'<div class="uno-turn-chip'+(myTurn?' mine':'')+'">'+(dealing?'🎱 Dealing…':myTurn?'⚡ Your Turn':('⏳ '+cgEsc(cgName(cgState.turnUid))+'’s Turn'))+'</div>'
    +'<div style="display:flex;align-items:center;gap:6px">'
    +'<span class="uno-color-pill" style="border-color:var(--ca)">'+suitObj.s+' '+CG_SUIT_NAMES[activeSuit]+'</span>'
    +'<span class="uno-dir-badge">📚 '+discardCount+' in pile</span>'
    +'</div></div>'
    +seats.topHtml
    +'<div class="uno-mid-arena'+(seats.hasSides?'':' no-sides')+'">'
    +seats.leftHtml
    +'<div class="uno-center">'
    +'<div class="uno-orbit" style="border-color:var(--ca)"></div>'
    +'<div class="uno-piles">'
    +'<div class="uno-draw-wrap">'
    +'<button type="button" class="'+deckCls+'" data-cg="c8-draw" '+(myTurn&&!hasDrawn&&!cgBusy?'':'disabled')+' aria-label="Draw from deck">'
    +cgDeckLayersHtml(deckCount)
    +'<div class="cg-std-top"><div class="cg-std-top-emblem"><b>🎱</b><small>DRAW</small></div></div>'
    +'</button>'
    +'<span class="'+deckMetaCls+'">'+cgEsc(deckLabel)+'</span>'
    +'</div>'
    +'<div class="uno-discard-wrap">'
    +'<div class="cg-pile-stage c8-discard-stack" data-cg-drop="1">'
    +depthHtml+ghostsHtml
    +(topCard?'<div class="cg-pile-top" data-anim-key="c8top:'+cgState.dealId+':'+cgState.actionSeq+'">'+cgModernCardHtml(topCard,{lg:true,wild8:cgCardRank(topCard)==="8"})+'</div>':'')
    +'<span class="cg-pile-count-float">'+discardCount+' '+(discardCount===1?'card':'cards')+'</span>'
    +'</div>'
    +'<span class="uno-deck-meta" style="margin-top:6px">'+suitObj.s+' '+cgEsc(CG_SUIT_NAMES[activeSuit])+' · '+cgEsc(cgCardRank(topCard))+'</span>'
    +'</div>'
    +'</div>'
    +'</div>'
    +seats.rightHtml
    +'</div>'
    +(!dealing&&ev.text?'<div class="'+evCls+'" data-anim-key="ev:'+cgEsc(ev.ts||0)+'">'+cgEsc(ev.text)+'</div>':'')
    +(myTurn&&selIsWild
      ?('<div class="gm-float-dock"><div class="gm-drawn-pill"><b>🎱 Wild Suit:</b>'+CG_SUITS.map(s=>'<button type="button" class="gm-pill-btn suit '+(s.r?'red':'')+'" data-cg="c8-wildsuit" data-v="'+s.k+'" '+(cgBusy?'disabled':'')+'>'+s.s+'</button>').join('')+'</div></div>')
      :(myTurn&&(cgSelCard||hasDrawn)
        ?('<div class="gm-float-dock">'
          +(cgSelCard?'<button type="button" class="gm-pill-btn gold" data-cg="c8-play" '+(cgBusy?'disabled':'')+'>🎱 Play '+cgEsc(cgCardRank(cgSelCard)+cgCardSuit(cgSelCard).s)+'</button>':'')
          +(hasDrawn?'<button type="button" class="gm-pill-btn glass" data-cg="c8-pass" '+(cgBusy?'disabled':'')+'>⏭ Pass Turn</button>':'')
          +'</div>')
        :''))
    +'<div class="uno-hand-zone"><div class="uno-hand-head"><span>🃏 Your Hand ('+shownHand.length+')</span><span>'+cgEsc(handHint)+'</span></div>'+handHtml+'</div>'
    +'</div>';
  cgMount('<div class="cg-arena-wrap">'+arenaHtml+'</div>');
}

function cgRenderCheatTable(ps){
  const dealing=cgDealTotal>0&&cgDealStep<cgDealTotal;
  const order=Array.isArray(cgState.order)&&cgState.order.length?cgState.order.filter(id=>cgPlayers[id]):ps;
  const rotOpps=cgRotateOppsClockwise(order,H.uid);
  const sub=cgState.subPhase||"play";
  const inWinCheck=sub==="wincheck";
  const myTurn=!dealing&&!inWinCheck&&cgState.turnUid===H.uid;
  const curSeq=+cgState.actionSeq||0;
  if(curSeq!==cgLastChSeq){
    cgLastChSeq=curSeq;
    cgSelClaimRank="";
    if(!myTurn)cgSelCards=[];
  }
  const baseIdx=((+cgState.targetRankIdx||0)%13+13)%13;
  const mustExact=Boolean(cgState.mustPlayExact);
  const allowedRanks=chAllowedRanks(baseIdx,mustExact);
  if(!cgSelClaimRank||!allowedRanks.includes(cgSelClaimRank)){
    cgSelClaimRank=mustExact?allowedRanks[0]:(allowedRanks[1]||allowedRanks[0]);
  }
  const activeRank=cgSelClaimRank;
  const activePlural=CG_RANK_PLURAL[activeRank]||activeRank;
  const optsShort=allowedRanks.join(" · ");
  const pileCount=Math.max(0,+cgState.pileCount||0);
  const lastPlay=cgState.lastPlay||null;
  const lastRev=cgState.lastReveal||null;
  const canCallCheat=!dealing&&Boolean(lastPlay&&lastPlay.byUid!==H.uid);
  const fullCntMine=cgHand.length;
  const shownHand=dealing?cgHand.slice(0,Math.ceil((fullCntMine*cgDealStep)/Math.max(1,cgDealTotal))):cgHand;
  cgSelCards=cgSelCards.filter(c=>shownHand.includes(c)).slice(0,4);
  const passedMap=cgState.winCheckPassed||{};
  const iPassed=Boolean(passedMap[H.uid]);

  const chBubbleFor=id=>{
    if(dealing)return null;
    if(lastPlay&&lastPlay.byUid===id){
      return {
        tone:"claim",
        key:"chp:"+lastPlay.seq,
        html:'<span class="cg-say-mult">'+lastPlay.count+'×</span>'+cgTinyCardHtml(lastPlay.rank,"")
      };
    }
    if(lastRev&&lastRev.ts){
      if(lastRev.wasCheat&&lastRev.accusedUid===id){
        return {tone:"danger",key:"chr:"+lastRev.ts,html:'🤥 +'+lastRev.pilePicked};
      }
      if(!lastRev.wasCheat&&lastRev.callerUid===id){
        return {tone:"danger",key:"chr:"+lastRev.ts,html:'😅 +'+lastRev.pilePicked};
      }
      if(!lastRev.wasCheat&&lastRev.accusedUid===id){
        return {tone:"good",key:"chr:"+lastRev.ts,html:'😇 Honest!'};
      }
    }
    return null;
  };
  const oppsData=rotOpps.map((id,i)=>{
    const fullCnt=Math.max(0,+(cgState.counts?.[id]||0));
    const cnt=dealing?Math.min(fullCnt,Math.ceil((fullCnt*cgDealStep)/Math.max(1,cgDealTotal))):fullCnt;
    const isLast=!dealing&&lastPlay&&lastPlay.byUid===id;
    return {
      id,name:cgName(id),photo:cgPlayers[id]?.photo||"",init:(cgName(id)[0]||"P").toUpperCase(),
      bg:UNO_AV_COLORS[i%UNO_AV_COLORS.length],cards:cnt,
      isTurn:!dealing&&!inWinCheck&&cgState.turnUid===id,
      dealing,zeroIsCrit:true,
      alert:cnt===0&&!dealing,
      picked:isLast,
      say:chBubbleFor(id),
      extraPill:cnt===0&&!dealing?'<span class="uno-badge-fire">0 CARDS!</span>':''
    };
  });
  const seats=cgBuildPerimeterLayout(oppsData);

  // Visual Face-Down Card Mountain scaling physically with pileCount!
  let mountainHtml="";
  if(pileCount===0){
    mountainHtml='<div class="cg-pile-empty"><b>🃏</b><small>'+(myTurn?'Drop 1–4 cards here':'Empty pile')+'</small></div>';
  }else{
    const visCards=Math.min(12,pileCount);
    const seedAngles=[-14,9,-8,15,-11,6,-17,12,-5,8,-12,4];
    const seedX=[-10,8,-6,11,-9,5,-12,9,-4,7,-7,2];
    const seedY=[7,-5,4,-7,5,-3,6,-6,3,-4,2,-1];
    const lastN=lastPlay?Math.min(visCards,Math.max(1,+lastPlay.count||1)):1;
    let stack="";
    for(let k=0;k<visCards;k++){
      const isTop=k>=visCards-lastN;
      const lift=Math.round((k/Math.max(1,visCards))*10);
      stack+='<div class="ch-mcard'+(isTop?' latest':'')+'" style="--tx:'+seedX[k%12]+'px;--ty:'+(seedY[k%12]-lift)+'px;--rot:'+seedAngles[k%12]+'deg"><span>♠</span></div>';
    }
    mountainHtml=stack+'<span class="cg-pile-count-float">🃏 '+pileCount+' '+(pileCount===1?'card':'cards')+'</span>';
  }

  const lastClaimName=lastPlay?(lastPlay.count===1?(CG_RANK_NAME[lastPlay.rank]||lastPlay.rank):(CG_RANK_PLURAL[lastPlay.rank]||lastPlay.rank)):"";
  const callCheatDock=canCallCheat&&!inWinCheck
    ? '<div class="ch-call-dock"><button type="button" class="ch-call-dock-btn" data-cg="ch-call" '+(cgBusy?'disabled':'')+'>'
      +'<span>🚨 CALL CHEAT!</span>'
      +'<span class="ch-call-dock-sub">'+cgEsc(cgName(lastPlay.byUid))+': '+lastPlay.count+'× '+cgTinyCardHtml(lastPlay.rank,"")+'</span>'
      +'</button></div>'
    : '';
  const selfClaimPill=!dealing&&lastPlay&&lastPlay.byUid===H.uid
    ? '<span class="cg-self-say-pill">You said '+lastPlay.count+'× '+cgTinyCardHtml(lastPlay.rank,"")+'</span>'
    : '';
  const revHtml=!dealing&&lastRev&&Array.isArray(lastRev.cards)&&lastRev.cards.length
    ? '<div class="ch-arena-reveal '+(lastRev.wasCheat?'caught':'honest')+'" data-anim-key="rev:'+lastRev.ts+'">'
      +'<div class="ch-reveal-title">'+(lastRev.wasCheat?('🤥 CAUGHT! '+cgEsc(cgName(lastRev.accusedUid))+' took '+lastRev.pilePicked+' cards!'):('😇 HONEST! '+cgEsc(cgName(lastRev.callerUid))+' took '+lastRev.pilePicked+' cards!'))+'</div>'
      +'<div class="ch-arena-reveal-cards">'+lastRev.cards.map(c=>cgModernCardHtml(c,{sm:true})).join('')+'</div>'
      +'</div>'
    : '';

  const dirTags=mustExact?["🎲"]:["↓","=","↑"];
  const rankPickerHtml=myTurn
    ? '<div class="ch-claim-wrap" style="max-width:440px;margin:0 auto">'
      +'<span class="ch-claim-lbl">'+(mustExact?'Opening rank (must play as)':'Call your cards as')+'</span>'
      +'<div class="ch-rank-choices'+(mustExact?' single':'')+'">'
      +allowedRanks.map((rk,idx)=>{
        const isOn=rk===activeRank;
        const hasReal=shownHand.some(c=>cgCardRank(c)===rk);
        const plural=CG_RANK_PLURAL[rk]||rk;
        return '<button type="button" class="ch-rank-opt'+(isOn?' on':'')+(hasReal?' has-cards':'')+'" data-cg="ch-rank" data-v="'+cgEsc(rk)+'" '+(mustExact?'disabled':'')+'><strong>'+dirTags[idx]+' '+cgEsc(rk)+'</strong><small>'+cgEsc(plural)+'</small></button>';
      }).join('')
      +'</div></div>'
    : '';

  const matchCount=shownHand.filter(c=>cgCardRank(c)===activeRank).length;
  const railCls="uno-hand-rail"+(shownHand.length>=12?" crowded":shownHand.length>=8?" dense":"");
  const handHtml=shownHand.length
    ? '<div class="'+railCls+'">'+shownHand.map(c=>{
        const isSel=cgSelCards.includes(c);
        const isMatch=myTurn&&cgCardRank(c)===activeRank;
        return cgModernCardHtml(c,{
          btn:true,act:"ch-toggle",val:c,
          playable:myTurn&&!isSel,
          matchHl:isMatch,
          sel:isSel,selBadge:isSel,
          fresh:!dealing&&cgFreshCards.has(c),
          disabled:!myTurn,
          animKey:"ch:"+cgState.dealId+":"+c
        });
      }).join('')+'</div>'
    : '<div class="cg-empty-hand">'+(inWinCheck?'🤞 0 cards left — waiting for the table!':'Dealing…')+'</div>';

  const topStatus=dealing?'🤥 Dealing…':inWinCheck?(cgState.winCheckUid===H.uid?'🤞 0 Cards Left!':('🚨 '+cgName(cgState.winCheckUid)+' Has 0 Cards!')):(myTurn?'⚡ Your Turn':('⏳ '+cgName(cgState.turnUid)+'’s Turn'));
  if(cgIsTvScreen()){
    const allItems=order.map((id,i)=>{
      const fullCnt=Math.max(0,+(cgState.counts?.[id]||0));
      const cnt=dealing?Math.min(fullCnt,Math.ceil((fullCnt*cgDealStep)/Math.max(1,cgDealTotal))):fullCnt;
      const isLast=!dealing&&lastPlay&&lastPlay.byUid===id;
      return {
        id,name:cgName(id),photo:cgPlayers[id]?.photo||"",init:(cgName(id)[0]||"P").toUpperCase(),
        bg:UNO_AV_COLORS[i%UNO_AV_COLORS.length],cards:cnt,
        isTurn:!dealing&&!inWinCheck&&cgState.turnUid===id,
        dealing,zeroIsCrit:true,alert:cnt===0&&!dealing,picked:isLast,
        say:chBubbleFor(id),extraPill:cnt===0&&!dealing?'<span class="uno-badge-fire">0 CARDS!</span>':''
      };
    });
    const pods=tvRender4SidePodsHtml(tvGroupSeats(allItems,cgMeta),{isUno:false});
    const tvTopStatus=dealing?'🤥 Dealing…':inWinCheck?('🚨 '+cgName(cgState.winCheckUid)+' Has 0 Cards!'):('📺 '+cgName(cgState.turnUid)+'’s Turn');
    const tvHtml='<div class="cg-arena tv-table-arena mode-cheat ch-table'+(inWinCheck||lastPlay?' alert':'')+tvSpotlightCls(order,cgState.turnUid,cgMeta)+(order.length>=9?' tv-dense':(order.length>=5?' tv-mid':''))+'">'
      +'<div class="uno-top-bar">'
        +'<div class="uno-turn-chip mine">'+cgEsc(tvTopStatus)+'</div>'
        +'<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">'
          +'<span class="uno-color-pill" style="border-color:var(--ca)">'+(mustExact?('🎲 '+cgEsc(activePlural)):('PLAY: '+cgEsc(optsShort)))+'</span>'
          +'<span class="uno-dir-badge">🃏 '+pileCount+' in pile</span>'
          +tvLiveToggleBtnHtml("cg",cgMeta,cgCanManage())
          +(cgHost?'<button type="button" class="chip" style="padding:5px 10px;font-size:12px" data-cg="endgame">End Game</button>':'')
        +'</div>'
      +'</div>'
      +pods.topHtml
      +'<div class="uno-mid-arena'+(pods.hasSides?'':' no-sides')+'">'
        +pods.leftHtml
        +'<div class="uno-center">'
          +'<div class="uno-orbit" style="border-color:var(--ca)"></div>'
          +'<div class="cg-pile-stage ch-pile-box" data-cg-drop="1" style="background:transparent;border:0;padding:0">'+mountainHtml+'</div>'
          +(lastPlay&&!inWinCheck?'<div class="uno-event-strip action">'+cgEsc(cgName(lastPlay.byUid))+' played <b>'+lastPlay.count+'× '+cgEsc(lastClaimName)+'</b> face-down!</div>':'')
          +revHtml
        +'</div>'
        +pods.rightHtml
      +'</div>'
      +pods.bottomHtml
    +'</div>';
    cgMount(tvHtml);
    return;
  }

  if(cgIsTvOnlyCtrl()){
    const nSel=cgSelCards.length;
    const isBluff=nSel>0&&cgSelCards.some(c=>cgCardRank(c)!==activeRank);
    const playLbl=nSel?('Throw '+nSel+' as '+activePlural+(isBluff?' (🎭 Bluff)':' (✓ Truth)')):('Select or drag 1–4 cards as '+activePlural);
    let ctrlAct="";
    if(dealing)ctrlAct='<div class="gm-ctrl-dock"><span class="gm-wait-pill">🤥 Dealing the deck…</span></div>';
    else if(inWinCheck){
      if(cgState.winCheckUid===H.uid)ctrlAct='<div class="gm-ctrl-dock"><span class="gm-wait-pill">🤞 0 cards left! Watch the TV…</span></div>';
      else{
        const oppIds=order.filter(id=>id!==cgState.winCheckUid);
        const passedCnt=oppIds.filter(id=>passedMap[id]).length;
        ctrlAct='<div class="gm-ctrl-dock"><div class="gm-drawn-pill"><b>'+cgEsc(cgName(cgState.winCheckUid))+' wins? ('+passedCnt+'/'+oppIds.length+')</b>'
          +'<button type="button" class="gm-pill-btn sm fire" data-cg="ch-call" '+(cgBusy?'disabled':'')+'>🚨 CALL CHEAT!</button>'
          +'<button type="button" class="gm-pill-btn sm teal" data-cg="ch-accept" '+(iPassed||cgBusy?'disabled':'')+'>'+(iPassed?'✓ Accepted':'✓ Accept')+'</button></div></div>';
      }
    }else if(myTurn&&nSel){
      ctrlAct='<div class="gm-ctrl-dock"><button type="button" class="gm-pill-btn '+(isBluff?'gold':'teal')+'" data-cg="ch-play" '+(cgBusy?'disabled':'')+'>'+cgEsc('Play '+nSel+'× '+activePlural+(isBluff?' (🎭 Bluff)':' (✓ Truth)'))+'</button>'
        +'<button type="button" class="gm-pill-btn sm glass" data-cg="ch-clear">✕</button></div>';
    }else if(!myTurn){
      ctrlAct='<div class="gm-ctrl-dock"><span class="gm-wait-pill">👀 Eyes on TV · '+cgEsc(cgName(cgState.turnUid))+'’s turn</span></div>';
    }
    const ctrlHtml='<div class="tv-ctrl-stage mode-cheat ch-table">'
      +'<div class="tv-ctrl-head">'
        +'<div class="uno-turn-chip'+(myTurn||inWinCheck?' mine':'')+'">'+cgEsc(topStatus)+'</div>'
        +'<div style="display:flex;align-items:center;gap:6px"><span class="uno-color-pill" style="border-color:var(--ca)">'+(mustExact?('🎲 '+cgEsc(activePlural)):('PLAY: '+cgEsc(optsShort)))+'</span><span class="tv-ctrl-eyebrow">📺 TV</span>'+tvCtrlOrientBtnHtml("cg")+'</div>'
      +'</div>'
      +callCheatDock
      +rankPickerHtml
      +'<div class="tv-launch-zone'+(myTurn?' my-turn':'')+'" data-cg-drop="1" style="min-height:86px;padding:10px">'
        +'<div class="tv-launch-arrow">'+(myTurn?'⬆️':'📺')+'</div>'
        +'<div class="tv-launch-title">'+(myTurn?(nSel?('Drag '+nSel+' Card'+(nSel>1?'s':'')+' Up to Throw Face-Down to TV!'):'Tap 1–4 Cards or Drag Up to TV!'):('Eyes on the TV · '+pileCount+' Cards in Pile'))+'</div>'
        +(selfClaimPill||'<div class="tv-launch-sub">'+(myTurn?(matchCount?'🟢 '+matchCount+' real '+activePlural+' in hand':'🎭 Bluffing '+activePlural):'Watch the TV &amp; hit 🚨 CALL CHEAT if they bluff!')+'</div>')
      +'</div>'
      +ctrlAct
      +'<div class="uno-hand-zone"><div class="uno-hand-head"><span>🃏 Your Private Hand ('+shownHand.length+')</span><span>'+(myTurn?('Calling: '+activePlural):'Look at TV')+'</span></div>'+handHtml+'</div>'
    +'</div>';
    cgMount(ctrlHtml);
    return;
  }

  const arenaHtml='<div class="cg-arena mode-cheat ch-table'+(inWinCheck||canCallCheat?' alert':'')+'">'
    +'<div class="uno-top-bar">'
    +'<div class="uno-turn-chip'+(myTurn||inWinCheck?' mine':'')+'">'+cgEsc(topStatus)+'</div>'
    +'<div style="display:flex;align-items:center;gap:6px">'
    +'<span class="uno-color-pill" style="border-color:var(--ca)">'+(mustExact?('🎲 '+cgEsc(activePlural)):('PLAY: '+cgEsc(optsShort)))+'</span>'
    +'<span class="uno-dir-badge">🃏 '+pileCount+' in pile</span>'
    +'</div></div>'
    +seats.topHtml
    +'<div class="uno-mid-arena'+(seats.hasSides?'':' no-sides')+'">'
    +seats.leftHtml
    +'<div class="uno-center">'
    +'<div class="uno-orbit" style="border-color:var(--ca)"></div>'
    +'<div class="cg-pile-stage ch-pile-box" data-cg-drop="1" style="background:transparent;border:0;padding:0">'+mountainHtml+'</div>'
    +revHtml
    +'</div>'
    +seats.rightHtml
    +'</div>'
    +callCheatDock
    +rankPickerHtml
    +(function(){
      if(inWinCheck&&cgState.winCheckUid!==H.uid){
        const oppIds=order.filter(id=>id!==cgState.winCheckUid);
        const passedCnt=oppIds.filter(id=>passedMap[id]).length;
        return '<div class="gm-float-dock"><div class="gm-drawn-pill"><b>'+cgEsc(cgName(cgState.winCheckUid))+' wins? ('+passedCnt+'/'+oppIds.length+')</b>'
          +'<button type="button" class="gm-pill-btn sm fire" data-cg="ch-call" '+(cgBusy?'disabled':'')+'>🚨 CALL CHEAT!</button>'
          +'<button type="button" class="gm-pill-btn sm teal" data-cg="ch-accept" '+(iPassed||cgBusy?'disabled':'')+'>'+(iPassed?'✓ Accepted':'✓ Accept')+'</button></div></div>';
      }
      if(myTurn&&cgSelCards.length>0){
        const nSel=cgSelCards.length;
        const isBluff=cgSelCards.some(c=>cgCardRank(c)!==activeRank);
        return '<div class="gm-float-dock"><button type="button" class="gm-pill-btn '+(isBluff?'gold':'teal')+'" data-cg="ch-play" '+(cgBusy?'disabled':'')+'>'+cgEsc('Play '+nSel+'× '+activePlural+(isBluff?' (🎭 Bluff)':' (✓ Truth)'))+'</button>'
          +'<button type="button" class="gm-pill-btn sm glass" data-cg="ch-clear">✕</button></div>';
      }
      return '';
    })()
    +'<div class="uno-hand-zone"><div class="uno-hand-head"><span>🃏 Your Hand ('+shownHand.length+')</span>'+(selfClaimPill||('<span>'+(myTurn?(matchCount?'🟢 '+matchCount+' real '+activePlural+' · drag or tap':'🎭 Bluffing '+activePlural+' · drag or tap'):(mustExact?('Start: '+activePlural):('Valid: '+optsShort)))+'</span>'))+'</div>'+handHtml+'</div>'
    +'</div>';
  cgMount('<div class="cg-arena-wrap">'+arenaHtml+'</div>');
}

function cgRender(){
  if(!cgScreen)return;
  const mode=cgRoom?(cgState.game||cgMeta.cardGame||cgMode):cgMode;
  if(cgScreen==="hub"){
    const cRows=(typeof rkRowsFor==="function")?rkRowsFor("cards"):[];
    const cTop=cRows[0];
    const cItems=admGetVisibleSectionItems("cards");
    const heroHtml=chifNovaHubHeroHtml({artKey:"cards",fallbackIco:"🃏",kicker:"CARD TABLE · OFFLINE & ONLINE",title:"Cards",sub:"Pass &amp; Play on one device or sync live across everyone’s phones.",accent:"#38bdf8",count:cItems.length});
    const cgRankBar='<div class="nvh-rank-bar"><span class="nvh-rank-ico">🏆</span><div class="nvh-rank-copy"><b>All-Time Card Games Ranks</b><small>'+(cTop?('Current #1: '+esc(cTop.name)+' · '+cTop.wins+' '+(cTop.wins===1?'win':'wins')):'No card wins recorded yet — claim #1!')+'</small></div><button type="button" class="nvh-rank-btn" data-rk-open="cards">🏆 Ranks</button></div>';
    cgMount(heroHtml+cgRankBar+'<div class="nvh-grid">'+admRenderHubButtonsHtml("cards","hub")+'</div>');
    return;
  }
  const modeInfo={
    uno:{t:"🟥 UNO",u:"UNO",p:"2–8",d:"Match color or number, unleash Skip, Reverse, Draw Two & Wild +4, stack penalties, and shout UNO before anyone catches you!"},
    gofish:{t:"🐟 Go Fish",u:"GO FISH",p:"2–6",d:"Collect books of 4 matching cards. On your turn, pick a card from your hand and ask another player if they have that rank. Miss, and it’s Go Fish!"},
    blackjack:{t:"🃏 Blackjack",u:"BLACKJACK",p:"1–6",d:"Everyone starts with 500 chips and plays against the Dealer. Get closer to 21 than the Dealer without busting—natural Blackjack pays 3:2!"},
    crazy8:{t:"🎱 Crazy 8s",u:"CRAZY 8S",p:"2–6",d:"Match the top discard card by suit or rank—or drop any 8 as a Wild card to pick the new suit! First player to empty their hand wins."},
    cheat:{t:"🤥 Cheat",u:"CHEAT",p:"2–6",d:"The whole 52-card deck is dealt out. Round 1 starts on a random card; after that, call one down, same, or one up (wraps K↔A), play 1–4 cards face-down (truth or bluff!), and shout CHEAT to catch liars!"}
  }[mode]||{t:"🐟 Go Fish",u:"GO FISH",p:"2–6",d:""};
  if(cgScreen==="uno-off-setup"){unoRenderOfflineSetup();return}
  if(cgScreen==="uno-off-game"){unoRenderOfflineGame();return}
  if(cgScreen==="uno-off-over"){unoRenderOfflineOver();return}
  if(cgScreen==="uno-on-start"){
    cgMount('<div class="idg-intro"><b>🌐 UNO Online Multiplayer</b><p>Host a live UNO table for 2–8 players on their own phones. Share the 7-character code, customize house rules in the lobby, and play live!</p></div><button class="btn" data-cg="hostform">Create a room</button><button class="btn ghost" data-cg="joinform">Join a room</button>');
    return;
  }
  if(cgScreen==="start"){
    if(mode==="uno"){
      const isFl=unoNormVariant(unoCfg.variant)==="flip";
      const artKey=isFl?"unoflip":"uno";
      const artThumb=window.CHIF_ART&&window.CHIF_ART.isReady(artKey)
        ?('<div class="uno-hero-thumb">'+window.CHIF_ART.imgHtml(artKey,"",isFl?"UNO FLIP!":"UNO")+'</div>')
        :'<div class="uno-hero-thumb" style="display:grid;place-items:center;font-size:36px">'+(isFl?'🟣':'🟥')+'</div>';
      cgMount('<div class="uno-hero'+(isFl?' is-flip':'')+'">'+artThumb+'<div class="uno-hero-copy"><small>'+(isFl?'112 DOUBLE-SIDED CARDS · LIGHT &amp; DARK':'108-CARD DECK · OFFLINE &amp; ONLINE')+'</small><b>'+(isFl?'UNO FLIP!':'Classic &amp; Chaos UNO')+'</b><p>'+(isFl?'Flip the deck between Shiny Prism Light Side &amp; Purple Night Dark Side (+5, Skip Everyone, Wild Draw Color) with adaptive mood music &amp; visible rival backs!':'Spacious color-reactive table, +2/+4 stacking, 7-0 swaps, UNO shout &amp; catch penalties, plus Portrait &amp; Horizontal Fullscreen.')+'</p></div></div>'
        +'<div class="sec"><h3><span>🎮 Game Version</span><span>'+(isFl?'🟣 UNO FLIP!':'🟥 Classic UNO')+'</span></h3>'
        +unoVersionPickerHtml(unoCfg.variant,"uno-set-ver",true)
        +(isFl?'<div class="uno-tv-rec"><span style="font-size:20px;line-height:1">📺</span><div><b>TV Mode Recommended for UNO FLIP!</b> Because both sides have colored cards, a TV screen shows every rival’s outward-facing cards at full scale. No TV? Phones also include a sleek toggle &amp; tap-to-peek drawer!</div></div>':'')
        +'</div>'
        +'<div class="cg-mode-grid">'
        +'<button type="button" class="uno-hub-btn m-ai" data-cg="uno-open-ai"><span class="cg-m-ico">🤖</span><div><b>Offline · Solo vs Smart AI</b><small>'+(isFl?'Battle 1–5 AI bots across Light &amp; Purple Night Dark Sides!':'Play immediately with zero internet against 1–5 clever AI bots.')+'</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
        +'<button type="button" class="uno-hub-btn m-pass" data-cg="uno-open-pass"><span class="cg-m-ico">📱</span><div><b>Offline · Pass &amp; Play</b><small>2–8 players on 1 phone with privacy handoff shields between turns.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
        +'<button type="button" class="uno-hub-btn m-on" data-cg="uno-open-online"><span class="cg-m-ico">🌐</span><div><b>Online Multiplayer</b><small>'+(isFl?'2–16 players + TV Mode recommended to see everyone’s opposite-side backs!':'2–16 players on their own phones via 7-character room code &amp; live sync.')+'</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
        +'</div>');
      return;
    }
    cgMount('<div class="idg-intro"><b>'+modeInfo.t+'</b><p>'+modeInfo.d+'</p></div><button class="btn" data-cg="hostform">Create a room</button><button class="btn ghost" data-cg="joinform">Join a room</button>');
    return;
  }
  if(cgScreen==="create"||cgScreen==="join"){
    const c=cgScreen==="create";
    cgMount('<div class="idg-entry-hero"><span>'+(c?'HOST ':'JOIN ')+modeInfo.u+'</span><b>'+(c?'Open a card table':'Enter the room code')+'</b><p>'+(c?'Create a room and share the 7-character code ('+modeInfo.p+' players).':'Use the code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(c?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="cg-code" maxlength="7" value="'+cgEsc(cgJoinCode)+'" placeholder="7-character code" autocapitalize="characters"></div>')
      +'<button class="btn" data-cg="'+(c?'make':'join')+'">'+(c?'Create room':'Join room')+'</button>');
    return;
  }
  if(!cgRoom){cgScreen="start";cgRender();return}
  const ps=cgIds();
  if(cgScreen==="lobby"){
    if(mode==="blackjack"){
      const stake=+cgMeta.bjStake||50;
      const bjPs=unoOrderedIds();
      const tvUidBj=cgTvUid(),tvOnBj=Boolean(tvUidBj&&cgPlayers[tvUidBj]),isMeTvBj=tvOnBj&&tvUidBj===H.uid;
      const sideMapBj=tvResolveSides(bjPs,cgMeta);
      const tvCardBj=tvLobbyControlsHtml({prefix:"cg",isHost:cgHost,allIds:cgAllIds(),activeOrder:bjPs,meta:cgMeta,playersMap:cgPlayers,nameFn:cgName});
      const tvRowBj=tvOnBj?'<div class="idg-player" style="border:1.5px solid #fde047;background:rgba(250,204,21,.08)"><span class="rof-seat-num" style="background:#fde047;color:#1f1300">📺</span><img class="idg-avatar" src="'+cgEsc(cgPlayers[tvUidBj]?.photo)+'" alt=""><b style="flex:1">'+cgEsc(cgName(tvUidBj))+(tvUidBj===H.uid?' (This Screen)':'')+' <span class="tv-badge gold">TV SCREEN</span></b>'+(cgHost?'<button type="button" class="tv-assign-btn is-tv" data-cg="tv-set" data-v="">✕ Unassign</button>':'')+'</div>':'';
      const bjRows=tvRowBj+bjPs.map((id,idx)=>{
        const curSide=sideMapBj[id]||"bottom";
        const sideBtns=tvOnBj&&cgHost?('<div class="tv-side-pills">'+["top","left","bottom","right"].map(sk=>'<button type="button" class="tv-side-btn'+(curSide===sk?' on':'')+'" data-cg="tv-side" data-ek-id="'+cgEsc(id)+'" data-v="'+sk+'">'+TV_SIDE_META[sk].ico+'</button>').join('')+'</div>'):'';
        const mvHtml=cgHost&&bjPs.length>1?('<div class="rof-seat-move"><button type="button" data-cg="uno-seat-up" data-i="'+idx+'" '+(idx===0?'disabled':'')+'>▲</button><button type="button" data-cg="uno-seat-dn" data-i="'+idx+'" '+(idx===bjPs.length-1?'disabled':'')+'>▼</button></div>'):'';
        const tvBtn=cgHost&&!tvOnBj?'<button type="button" class="tv-assign-btn" data-cg="tv-set" data-v="'+cgEsc(id)+'">📺 TV</button>':'';
        return '<div class="idg-player" style="flex-wrap:wrap;gap:8px"><span class="rof-seat-num">#'+(idx+1)+'</span><img class="idg-avatar" src="'+cgEsc(cgPlayers[id]?.photo)+'" alt=""><b style="flex:1;min-width:0">'+cgEsc(cgName(id))+(id===H.uid?' · You':'')+(id===cgMeta.hostUid?' · Host':'')+'</b>'+tvBtn+sideBtns+mvHtml+'</div>';
      }).join('');
      const hostBox=cgHost
        ? '<div class="sec"><h3>Table stake per hand</h3><div class="chips">'+[25,50,100].map(v=>'<button type="button" class="chip '+(stake===v?'on':'')+'" data-cg="bj-stake" data-v="'+v+'">🪙 '+v+' chips</button>').join('')+'</div><p class="idg-small" style="margin:8px 0 0">Everyone starts with 500 chips. Dealer stands on all 17s. Natural 21 pays 3:2.</p><button class="btn" data-cg="start" '+(bjPs.length<1||bjPs.length>8?'disabled':'')+'>'+(bjPs.length<1?'Need at least 1 player (excluding TV)':bjPs.length>8?'Max 8 players':'Deal cards &amp; start')+'</button></div>'
        : '<div class="sec"><h3>Table rules</h3><p class="idg-small" style="margin:0">🪙 Stake: '+stake+' chips per hand · Start with 500 chips · Dealer stands on 17.</p></div><p class="idg-intro">Waiting for the host to deal the first hand…</p>';
      cgMount('<div class="'+(isMeTvBj?'tv-big-code-hero':'idg-intro')+'"><p>ROOM CODE</p><div class="idg-code">'+cgRoom+'</div><p style="text-align:center">Blackjack · '+bjPs.length+'/8 players · 🪙 '+stake+' per hand</p></div>'
        +tvCardBj
        +'<div class="sec"><h3><span>🪑 Seated at table · '+bjPs.length+'/8</span>'+(cgHost&&bjPs.length>1?'<button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-cg="uno-seat-shuffle">🔀 Shuffle</button>':'')+'</h3>'+bjRows+'</div>'
        +hostBox+'<button class="btn ghost" data-cg="leave">Leave room</button>');
      return;
    }
    const allConn=cgAllIds();
    const seatPs=unoOrderedIds();
    const tvUid=cgTvUid();
    const tvOn=Boolean(tvUid&&cgPlayers[tvUid]);
    const isMeTv=tvOn&&tvUid===H.uid;
    const sideMap=tvResolveSides(seatPs,cgMeta);
    const tvLobbyCard=tvLobbyControlsHtml({
      prefix:"cg",isHost:cgHost,allIds:allConn,activeOrder:seatPs,
      meta:cgMeta,playersMap:cgPlayers,nameFn:cgName
    });
    const renderSeatRow=(id,idx)=>{
      const curSide=sideMap[id]||"bottom";
      const sideBtns=tvOn&&cgHost
        ?('<div class="tv-side-pills">'
          +["top","left","bottom","right"].map(sk=>'<button type="button" class="tv-side-btn'+(curSide===sk?' on':'')+'" data-cg="tv-side" data-ek-id="'+cgEsc(id)+'" data-v="'+sk+'" title="Place at '+TV_SIDE_META[sk].lbl+' of TV">'+TV_SIDE_META[sk].ico+'</button>').join('')
          +'</div>')
        :(tvOn?'<span class="uno-seat-loc" style="margin-left:auto">'+TV_SIDE_META[curSide].ico+' '+TV_SIDE_META[curSide].lbl+'</span>':'');
      const moveHtml=cgHost&&seatPs.length>1
        ?('<div class="rof-seat-move">'
          +'<button type="button" data-cg="uno-seat-up" data-i="'+idx+'" '+(idx===0?'disabled':'')+' aria-label="Move seat up">▲</button>'
          +'<button type="button" data-cg="uno-seat-dn" data-i="'+idx+'" '+(idx===seatPs.length-1?'disabled':'')+' aria-label="Move seat down">▼</button>'
          +'</div>')
        :'';
      const assignTvBtn=cgHost&&!tvOn
        ?('<button type="button" class="tv-assign-btn" data-cg="tv-set" data-v="'+cgEsc(id)+'" title="Assign this device as TV Screen">📺 TV</button>')
        :'';
      return '<div class="idg-player" style="flex-wrap:wrap;gap:8px"><span class="rof-seat-num">#'+(idx+1)+'</span><img class="idg-avatar" src="'+cgEsc(cgPlayers[id]?.photo)+'" alt=""><b style="min-width:0;flex:1;overflow-wrap:anywhere">'+cgEsc(cgName(id))+(id===H.uid?' · You':'')+(id===cgMeta.hostUid?' · Host':'')+'</b>'+assignTvBtn+sideBtns+moveHtml+'</div>';
    };
    const tvDeviceRow=tvOn
      ?('<div class="idg-player" style="border:1.5px solid #fde047;background:rgba(250,204,21,.08)"><span class="rof-seat-num" style="background:#fde047;color:#1f1300">📺</span><img class="idg-avatar" src="'+cgEsc(cgPlayers[tvUid]?.photo)+'" alt=""><b style="flex:1">'+cgEsc(cgName(tvUid))+(tvUid===H.uid?' (This Screen)':'')+' <span class="tv-badge gold" style="margin-left:4px">TV SCREEN</span></b>'+(cgHost?'<button type="button" class="tv-assign-btn is-tv" data-cg="tv-set" data-v="">✕ Unassign</button>':'')+'</div>')
      :'';
    const seatRowsHtml=tvDeviceRow+seatPs.map(renderSeatRow).join('');
    const maxCap=16;
    const heroCls=isMeTv?"tv-big-code-hero":"idg-intro";

    if(mode==="uno"){
      const variant=unoNormVariant(cgMeta.unoVariant||"classic");
      const isFl=(variant==="flip");
      const stackOn=cgMeta.unoStack!==false;
      const drawUntilOn=!!cgMeta.unoDrawUntil;
      const sevenZeroOn=!!cgMeta.unoSevenZero;
      const ptfOn=Boolean(cgMeta.unoPlayToFinish||(cgMeta.trMatch?.type==="4p"&&cgMeta.unoPlayToFinish!==false));
      const phoneBacksOn=cgMeta.unoFlipShowPhones!==false;
      const deckMode=cgMeta.unoDeckMode||"auto";
      const deckInfo=unoDeckSummary(deckMode,seatPs.length,variant);
      const verBox='<div class="sec"><h3><span>🎮 Game Version</span><span>'+(isFl?'🟣 UNO FLIP!':'🟥 Classic UNO')+'</span></h3>'
        +unoVersionPickerHtml(variant,"uno-lobby-ver",cgHost)
        +(isFl&&!tvOn?'<div class="uno-tv-rec"><span style="font-size:20px;line-height:1">📺</span><div><b>TV Screen Recommended!</b> Assign a TV, iPad, or laptop above to display everyone’s opposite-side cards clearly around the table. Without a TV, keep <b>Show Rival Backs on Phones</b> ON below!</div></div>':'')
        +'</div>';
      const deckBox=cgHost
        ?('<div class="sec"><h3><span>🃏 Deck Size</span><span>'+cgEsc(deckInfo.label)+'</span></h3><div class="chips">'
          +'<button type="button" class="chip '+(deckMode==="auto"?'on':'')+'" data-cg="uno-deck" data-v="auto">⚡ Auto (2× at 5+P · 3× at 9+P)</button>'
          +'<button type="button" class="chip '+(deckMode==="1"?'on':'')+'" data-cg="uno-deck" data-v="1">1 Deck ('+(isFl?112:108)+')</button>'
          +'<button type="button" class="chip '+(deckMode==="2"?'on':'')+'" data-cg="uno-deck" data-v="2">2 Decks ('+(isFl?224:216)+')</button>'
          +'<button type="button" class="chip '+(deckMode==="chaos"?'on':'')+'" data-cg="uno-deck" data-v="chaos">🔥 Action Chaos</button>'
          +'</div></div>')
        :'';
      const ruleChips=cgHost
        ?('<div class="sec"><h3><span>⚙️ House rules</span><span>Tap to toggle</span></h3><div class="chips">'
          +'<button type="button" class="chip '+(stackOn?'on':'')+'" data-cg="uno-rule" data-v="unoStack">⚡ Stack Draw Cards: '+(stackOn?'ON':'OFF')+'</button>'
          +'<button type="button" class="chip '+(drawUntilOn?'on':'')+'" data-cg="uno-rule" data-v="unoDrawUntil">🃏 Draw Until Playable: '+(drawUntilOn?'ON':'OFF')+'</button>'
          +(!isFl?'<button type="button" class="chip '+(sevenZeroOn?'on':'')+'" data-cg="uno-rule" data-v="unoSevenZero">🔀 7-0 Hand Swap: '+(sevenZeroOn?'ON':'OFF')+'</button>':'')
          +(isFl?'<button type="button" class="chip '+(phoneBacksOn?'on':'')+'" data-cg="uno-rule" data-v="unoFlipShowPhones">👁️ Show Rival Backs on Phones: '+(phoneBacksOn?'ON':'OFF')+'</button>':'')
          +'<button type="button" class="chip '+(ptfOn?'on':'')+'" data-cg="uno-rule" data-v="unoPlayToFinish">🏁 Play to 2nd/3rd: '+(ptfOn?'ON':'OFF')+'</button>'
          +'</div><p class="idg-small" style="margin:8px 0 0">'+(isFl?'Double-sided 112-card deck · Light (+1, Skip, Wild +2) ⇄ Dark (+5, Skip Everyone, Wild Draw Color) · Adaptive Light/Night music!':'7 cards each · Forget to shout UNO at 1 card and anyone can hit 🚨 CATCH for +2!')+(cgMeta.trTeams?' · 🤝 <b>2v2 Partner Mode</b>: first partner out wins it all!':'')+'</p></div>')
        :('<div class="sec"><h3>⚙️ Table rules</h3><p class="idg-small" style="margin:0">🎮 Version: <b>'+(isFl?'🟣 UNO FLIP!':'🟥 Classic UNO')+'</b><br>🃏 Deck: <b>'+cgEsc(deckInfo.label)+'</b><br>⚡ Stack Draws: <b>'+(stackOn?'ON':'OFF')+'</b> · 🃏 Draw Until Playable: <b>'+(drawUntilOn?'ON':'OFF')+'</b>'+(isFl?(' · 👁️ Phone Rival Backs: <b>'+(phoneBacksOn?'ON':'OFF')+'</b>'):(' · 🔀 7-0 Swap: <b>'+(sevenZeroOn?'ON':'OFF')+'</b>'))+' · 🏁 Play to 2nd/3rd: <b>'+(ptfOn?'ON':'OFF')+'</b></p></div>');
      cgMount('<div class="'+heroCls+'"><p>ROOM CODE</p><div class="idg-code">'+cgRoom+'</div><p style="text-align:center">'+(isFl?'🟣 UNO FLIP!':'🟥 UNO')+' · '+seatPs.length+'/'+maxCap+' players · '+cgEsc(deckInfo.label)+'</p></div>'
        +verBox
        +tvLobbyCard
        +'<div class="sec"><h3><span>🪑 Table Seating (Clockwise) · '+seatPs.length+'/'+maxCap+'</span>'+(cgHost&&seatPs.length>1?'<button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-cg="uno-seat-shuffle">🔀 Shuffle</button>':'')+'</h3>'
        +seatRowsHtml
        +'<p class="uno-seat-hint">'+(tvOn?'Order seats #1 → #'+(seatPs.length||2)+' &amp; tap ▲ ◀ ▼ ▶ to place each player on their real side of the TV!':'Turn order follows seat #1 → #'+(seatPs.length||2)+' clockwise around your real table.')+'</p></div>'
        +deckBox
        +ruleChips
        +(cgHost?'<button class="btn" data-cg="start" '+(seatPs.length<2||seatPs.length>maxCap?'disabled':'')+'>'+(seatPs.length<2?'Need at least 2 players (excluding TV)':seatPs.length>maxCap?'Max '+maxCap+' players':(isFl?'Deal UNO FLIP! &amp; start':'Deal UNO &amp; start'))+'</button>':'<p class="idg-intro">Waiting for the host to deal the cards…</p>')
        +'<button class="btn ghost" data-cg="leave">Leave room</button>');
      return;
    }
    const dealSub=mode==="cheat"
      ?("Cheat · 2–12 players · "+(seatPs.length>6?"2 Decks (104 cards)":"52-card deck")+" dealt")
      :mode==="crazy8"
      ?("Crazy 8s · 2–12 players · "+(seatPs.length<=2?7:5)+" cards each · 8s are Wild")
      :("Go Fish · 2–12 players · "+(seatPs.length<=3?7:5)+" cards each");
    cgMount('<div class="'+heroCls+'"><p>ROOM CODE</p><div class="idg-code">'+cgRoom+'</div><p style="text-align:center">'+dealSub+'</p></div>'
      +tvLobbyCard
      +'<div class="sec"><h3><span>🪑 Table Seating (Clockwise) · '+seatPs.length+'/'+maxCap+'</span>'+(cgHost&&seatPs.length>1?'<button type="button" class="chip" style="padding:4px 10px;font-size:12px" data-cg="uno-seat-shuffle">🔀 Shuffle</button>':'')+'</h3>'
      +seatRowsHtml
      +(tvOn?'<p class="uno-seat-hint">Tap ▲ ◀ ▼ ▶ on any player to match where they are sitting around the TV!</p>':'')
      +'</div>'
      +(cgHost?'<button class="btn" data-cg="start" '+(seatPs.length<2||seatPs.length>maxCap?'disabled':'')+'>'+(seatPs.length<2?'Need at least 2 players (excluding TV)':seatPs.length>maxCap?'Max '+maxCap+' players':'Deal cards &amp; start')+'</button>':'<p class="idg-intro">Waiting for the host to deal the cards…</p>')
      +'<button class="btn ghost" data-cg="leave">Leave room</button>');
    return;
  }
  if(cgScreen==="finished"||cgState.phase==="finished"){
    if(mode==="blackjack"){
      const rows=bjChipRows(),top=rows.length?rows[0].chips:0,winners=rows.filter(r=>r.chips===top);
      const title=winners.length?winners.map(w=>cgName(w.id)).join(" & "):"Table closed";
      const sub=(winners.length>1?"Tied at the top with ":"Finished richest with ")+"🪙 "+top+" chips!";
      cgMount('<div class="b-winner"><div>🏆</div><p>'+(winners.length>1?'JOINT HIGH ROLLERS':'BLACKJACK WINNER')+'</p><h1>'+cgEsc(title)+'</h1>'
        +(winners.length?'<div class="nhie-winner-avatars">'+winners.map(w=>'<img src="'+cgEsc(cgPlayers[w.id]?.photo)+'" alt="">').join('')+'</div>':'')
        +'<p class="b-winner-caption">'+cgEsc(sub)+'</p></div>'
        +'<div class="sec"><h3><span>Final chip count</span><span>'+(+cgState.handNo||0)+' hands</span></h3>'+rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><img class="idg-avatar" src="'+cgEsc(cgPlayers[r.id]?.photo)+'" alt=""><div style="min-width:0;flex:1"><b>'+cgEsc(cgName(r.id))+'</b><div class="idg-small">'+r.wins+' '+(r.wins===1?'win':'wins')+(r.rebuys?' · '+r.rebuys+' '+(r.rebuys===1?'rebuy':'rebuys'):'')+'</div></div><span class="idg-score-num">🪙 '+r.chips+'</span></div>').join('')+'</div>'
        +(cgHost?'<button class="btn" data-cg="start">Start fresh session</button><button class="btn ghost" data-cg="returnlobby">Return to lobby</button><button class="btn ghost" data-cg="close">Close room</button>':'<p class="idg-small" style="text-align:center">Waiting for the host…</p><button class="btn ghost" data-cg="leave">Leave room</button>'));
      return;
    }
    if(mode==="uno"){
      const rows=unoStandingsRows();const wId=cgState.winnerUid||(rows[0]?.cards===0?rows[0].id:"");
      const wt=+cgState.winningTeam||0,teams=cgState.teams||null,gain=+cgState.lastRoundPts||0;
      let kicker="UNO ROUND WINNER",title=wId?cgName(wId):"Game ended",sub=wId?("Emptied their hand first!"+(gain?(" Scored +"+gain+" pts!"):"")):"Session closed by host.";
      if(teams&&(wt===1||wt===2)){const duo=(wt===1?teams.t1:teams.t2)||[];kicker=wt===1?"🔵 BLUE TEAM WINS UNO":"🔴 RED TEAM WINS UNO";title=duo.map(id=>cgName(id)).join(" + ");sub=wId?(cgName(wId)+" emptied their hand to win it all for the duo!"):"Partner victory!";}
      cgMount('<div class="b-winner"><div>🏆</div><p>'+kicker+'</p><h1>'+cgEsc(title)+'</h1>'
        +(wId&&cgPlayers[wId]?.photo?'<div class="nhie-winner-avatars"><img src="'+cgEsc(cgPlayers[wId].photo)+'" alt=""></div>':'')
        +'<p class="b-winner-caption">'+cgEsc(sub)+'</p></div>'
        +'<div class="sec"><h3><span>Final Placements</span><span>Round '+(+cgState.roundNo||1)+'</span></h3>'+rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i===0?'🥇':i===1?'🥈':i===2?'🥉':((i+1)+'.'))+'</b><img class="idg-avatar" src="'+cgEsc(r.photo)+'" alt=""><div style="min-width:0;flex:1"><b>'+cgEsc(r.name)+' '+trTeamPillHtml(r.id,teams)+'</b><div class="idg-small">'+r.wins+' '+(r.wins===1?'win':'wins')+' · '+r.cards+' '+(r.cards===1?'card':'cards')+' left</div></div><span class="idg-score-num">⭐ '+r.pts+'</span></div>').join('')+'</div>'
        +(cgHost?'<button class="btn" data-cg="uno-again">Deal next round</button><button class="btn ghost" data-cg="returnlobby">Return to lobby</button><button class="btn ghost" data-cg="close">Close room</button>':'<p class="idg-small" style="text-align:center">Waiting for the host…</p><button class="btn ghost" data-cg="leave">Leave room</button>'));
      return;
    }
    if(mode==="crazy8"||mode==="cheat"){
      const rows=cgHandStandingsRows();
      const wId=cgState.winnerUid||(rows[0]?.cards===0?rows[0].id:"");
      const title=wId?cgName(wId):"Game ended";
      const sub=wId?(mode==="crazy8"?"Emptied their hand first! 🎱":"Bluffed & outplayed the table to 0 cards! 🤥"):"Session closed by host.";
      cgMount('<div class="b-winner"><div>🏆</div><p>'+(mode==="crazy8"?'CRAZY 8s WINNER':'CHEAT WINNER')+'</p><h1>'+cgEsc(title)+'</h1>'
        +(wId&&cgPlayers[wId]?.photo?'<div class="nhie-winner-avatars"><img src="'+cgEsc(cgPlayers[wId].photo)+'" alt=""></div>':'')
        +'<p class="b-winner-caption">'+cgEsc(sub)+'</p></div>'
        +'<div class="sec"><h3>Final standings</h3>'+rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><img class="idg-avatar" src="'+cgEsc(cgPlayers[r.id]?.photo)+'" alt=""><div style="min-width:0;flex:1"><b>'+cgEsc(cgName(r.id))+'</b><div class="idg-small">'+r.wins+' '+(r.wins===1?'win':'wins')+' this session</div></div><span class="idg-score-num">'+(r.cards===0?'🏁 0':('🃏 '+r.cards))+'</span></div>').join('')+'</div>'
        +(cgHost?'<button class="btn" data-cg="'+(mode==="crazy8"?'c8-again':'ch-again')+'">Deal next round</button><button class="btn ghost" data-cg="returnlobby">Return to lobby</button><button class="btn ghost" data-cg="close">Close room</button>':'<p class="idg-small" style="text-align:center">Waiting for the host…</p><button class="btn ghost" data-cg="leave">Leave room</button>'));
      return;
    }
    const rows=cgBookRows(),top=rows.length?rows[0].n:0,winners=rows.filter(r=>r.n===top&&top>0);
    const title=winners.length?winners.map(w=>cgName(w.id)).join(" & "):"Game ended";
    const sub=winners.length?(winners.length>1?"Tied for first with ":"Won with ")+top+" "+(top===1?"book":"books")+"!":"No books were completed.";
    cgMount('<div class="b-winner"><div>🏆</div><p>'+(winners.length>1?'JOINT WINNERS':'GO FISH WINNER')+'</p><h1>'+cgEsc(title)+'</h1>'
      +(winners.length?'<div class="nhie-winner-avatars">'+winners.map(w=>'<img src="'+cgEsc(cgPlayers[w.id]?.photo)+'" alt="">').join('')+'</div>':'')
      +'<p class="b-winner-caption">'+cgEsc(sub)+'</p></div>'
      +'<div class="sec"><h3>Final books</h3>'+rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><img class="idg-avatar" src="'+cgEsc(cgPlayers[r.id]?.photo)+'" alt=""><div style="min-width:0;flex:1"><b>'+cgEsc(cgName(r.id))+'</b><div class="cg-hand-books" style="margin-top:4px">'+(r.books.length?r.books.map(rk=>'<span class="cg-book-chip">'+cgEsc(rk)+'</span>').join(''):'<span class="idg-small">0 books</span>')+'</div></div><span class="idg-score-num">'+r.n+'</span></div>').join('')+'</div>'
      +(cgHost?'<button class="btn" data-cg="start">Deal again</button><button class="btn ghost" data-cg="returnlobby">Return to lobby</button><button class="btn ghost" data-cg="close">Close room</button>':'<p class="idg-small" style="text-align:center">Waiting for the host…</p><button class="btn ghost" data-cg="leave">Leave room</button>'));
    return;
  }
  if(mode==="blackjack"){cgRenderBlackjackTable(ps);return}
  if(mode==="crazy8"){cgRenderCrazy8Table(ps);return}
  if(mode==="cheat"){cgRenderCheatTable(ps);return}
  if(mode==="uno"){unoRenderOnlineTable(ps);return}
  // Active Go Fish table view (Standalone Pond Arena + Perimeter Seats + Drag-to-Ask)
  const dealing=cgDealTotal>0&&cgDealStep<cgDealTotal;
  const order=Array.isArray(cgState.order)&&cgState.order.length?cgState.order.filter(id=>cgPlayers[id]):ps;
  const rotOpps=cgRotateOppsClockwise(order,H.uid);
  const myTurn=!dealing&&cgState.turnUid===H.uid,sub=cgState.subPhase||"ask";
  const deckCount=Math.max(0,+cgState.deckCount||0);
  const myBooks=Array.isArray(cgState.books?.[H.uid])?cgState.books[H.uid]:[];
  const allBooksCount=order.reduce((s,id)=>s+(Array.isArray(cgState.books?.[id])?cgState.books[id].length:0),0);
  const shownHand=dealing?cgHand.slice(0,cgDealStep):cgHand;
  const myRanks=new Set(shownHand.map(cgCardRank));
  if(cgSelRank&&!myRanks.has(cgSelRank))cgSelRank="";
  const askableOpps=rotOpps.filter(id=>(+(cgState.counts?.[id]||0))>0);
  if(cgSelTarget&&!askableOpps.includes(cgSelTarget))cgSelTarget="";
  if(myTurn&&sub==="ask"&&!cgSelTarget&&askableOpps.length===1)cgSelTarget=askableOpps[0];
  const needFish=myTurn&&sub==="gofish";

  const gfLa=!dealing?cgState.lastAction:null;
  const gfBubbleFor=id=>{
    if(!gfLa)return null;
    if(gfLa.type==="take"&&gfLa.byUid===id){
      return {tone:"good",key:"gf:"+gfLa.ts,html:'<span class="cg-say-mult">+'+gfLa.count+'</span>'+cgTinyCardHtml(gfLa.rank,"")+(gfLa.book?' 📚':'')};
    }
    if(gfLa.type==="miss"&&gfLa.byUid===id){
      return {tone:"claim",key:"gf:"+gfLa.ts,html:'Any '+cgTinyCardHtml(gfLa.rank,"")+'?'};
    }
    if(gfLa.type==="miss"&&gfLa.targetUid===id){
      return {tone:"",key:"gf:"+gfLa.ts+":t",html:'🐟 Go Fish!'};
    }
    if(gfLa.type==="fish"&&gfLa.byUid===id){
      return {tone:gfLa.lucky?"good":"",key:"gf:"+gfLa.ts,html:gfLa.lucky?('🎉 '+cgTinyCardHtml(gfLa.rank,"")):'🐟 Fished'};
    }
    return null;
  };
  const oppsData=rotOpps.map((id,i)=>{
    const fullCnt=Math.max(0,+(cgState.counts?.[id]||0)),cnt=dealing?Math.min(fullCnt,cgDealStep):fullCnt;
    const bks=Array.isArray(cgState.books?.[id])?cgState.books[id].length:0;
    const canPick=myTurn&&sub==="ask"&&cnt>0;
    const picked=canPick&&cgSelTarget===id;
    return {
      id,name:cgName(id),photo:cgPlayers[id]?.photo||"",init:(cgName(id)[0]||"P").toUpperCase(),
      bg:UNO_AV_COLORS[i%UNO_AV_COLORS.length],cards:cnt,
      isTurn:!dealing&&cgState.turnUid===id,
      dealing,
      canPick,picked,empty:fullCnt===0&&!dealing,
      say:gfBubbleFor(id),
      extraPill:'<span class="uno-cnt-pill">📚 '+bks+'</span>'+(picked?'<span class="uno-badge-fire">TARGET ✓</span>':'')
    };
  });
  const seats=cgBuildPerimeterLayout(oppsData,{clickable:true,act:"pickopp"});

  const pondCls="cg-std-deck-btn pond-theme"+(dealing?" dealing":(needFish?" need-draw":""));
  const pondMetaCls="uno-deck-meta"+(needFish?" hot":"");
  const pondLabel=dealing?"Dealing…":(needFish?"🐟 TAP TO FISH!":(deckCount+" left"));

  const ev=cgState.lastEvent||{};
  const evCls="uno-event-strip"+(ev.type==="book"?" uno":ev.type==="fish"?" action":ev.type==="hit"?" action":"");
  const railCls="uno-hand-rail"+(shownHand.length>=12?" crowded":shownHand.length>=8?" dense":"");
  const canPickCard=myTurn&&sub==="ask";
  const handCardsHtml=shownHand.length
    ? '<div class="'+railCls+'">'+shownHand.map(c=>{
        const isSel=canPickCard&&cgSelRank===cgCardRank(c);
        return cgModernCardHtml(c,{
          btn:true,act:"pickrank",val:cgCardRank(c),
          playable:canPickCard&&!isSel,
          sel:isSel,selBadge:isSel,
          fresh:!dealing&&cgFreshCards.has(c),
          disabled:!canPickCard,
          animKey:"gf:"+cgState.dealId+":"+c
        });
      }).join('')+'</div>'
    : '<div class="cg-empty-hand">'+(dealing?'Dealing your hand…':deckCount>0?'Drawing a card on your turn…':'Your hand is empty — waiting for remaining books.')+'</div>';

  const pAsk=(!dealing&&sub==="respond"&&cgState.pendingAsk)?cgState.pendingAsk:null;
  const amAskTarget=Boolean(pAsk&&pAsk.targetUid===H.uid);
  const gfAskStageHtml=(function(){
    if(!pAsk)return "";
    const askBy=pAsk.byUid,askTo=pAsk.targetUid,rk=pAsk.rank;
    const pl=CG_RANK_PLURAL[rk]||rk;
    const byPh=cgPlayers[askBy]?.photo||"",toPh=cgPlayers[askTo]?.photo||"";
    const byAv=byPh?'<img src="'+cgEsc(byPh)+'" alt="">':cgEsc((cgName(askBy)[0]||"P").toUpperCase());
    const toAv=toPh?'<img src="'+cgEsc(toPh)+'" alt="">':cgEsc((cgName(askTo)[0]||"P").toUpperCase());
    const myMatches=amAskTarget?cgHand.filter(c=>cgCardRank(c)===rk):[];
    let actionPart='<div class="cg-wait-box" style="width:100%;padding:8px 12px">⏳ Waiting for <b>'+cgEsc(cgName(askTo))+'</b> to respond…</div>';
    if(amAskTarget){
      if(myMatches.length>0){
        actionPart='<div class="gf-ask-match-strip">'+myMatches.map(c=>cgTinyCardHtml(cgCardRank(c),cgCardSuit(c).k)).join('')+'</div>'
          +'<button type="button" class="gf-resp-btn" data-cg="gf-respond" '+(cgBusy?'disabled':'')+'>🤝 Hand Over '+myMatches.length+'× '+cgEsc(myMatches.length===1?(CG_RANK_NAME[rk]||rk):pl)+' to '+cgEsc(cgName(askBy))+'</button>';
      }else{
        actionPart='<div style="font-size:13px;font-weight:850;color:#bae6fd">You don’t have any '+cgEsc(pl)+'!</div>'
          +'<button type="button" class="gf-resp-btn fish" data-cg="gf-respond" '+(cgBusy?'disabled':'')+'>🐟 Say “GO FISH!”</button>';
      }
    }
    return '<div class="gf-ask-stage'+(amAskTarget?' is-target':'')+'">'
      +'<div class="gf-ask-versus">'
        +'<div class="gf-ask-person"><div class="gf-ask-av">'+byAv+'</div><b>'+cgEsc(cgName(askBy))+'</b></div>'
        +'<div class="gf-ask-card-hero"><b>'+cgEsc(rk)+'</b><small>'+cgEsc(pl)+'</small></div>'
        +'<div class="gf-ask-person"><div class="gf-ask-av">'+toAv+'</div><b>'+cgEsc(cgName(askTo))+'</b></div>'
      +'</div>'
      +'<div class="gf-ask-headline">❓ “'+cgEsc(cgName(askTo))+', got any '+cgEsc(pl)+'?”</div>'
      +actionPart
    +'</div>';
  })();
  const topStatus=dealing?'🐟 Dealing…':pAsk?(amAskTarget?('❓ '+cgName(pAsk.byUid)+' asks YOU for '+(CG_RANK_PLURAL[pAsk.rank]||pAsk.rank)+'!'):('❓ '+cgName(pAsk.byUid)+' asked '+cgName(pAsk.targetUid)+' for '+(CG_RANK_PLURAL[pAsk.rank]||pAsk.rank))):needFish?'🐟 GO FISH!':myTurn?'⚡ Your Turn to Ask':('⏳ '+cgName(cgState.turnUid)+(sub==="gofish"?' is fishing…':'’s Turn'));
  const handHint=dealing?'Shuffling deck…':needFish?('Tap the Pond to fish for '+(CG_RANK_PLURAL[cgState.pendingRank]||"matches")+'!'):(canPickCard?'Drag a card onto a player or tap card + player':'Watching the table…');

  if(cgIsTvScreen()){
    const allItems=order.map((id,i)=>{
      const fullCnt=Math.max(0,+(cgState.counts?.[id]||0)),cnt=dealing?Math.min(fullCnt,cgDealStep):fullCnt;
      const bksArr=Array.isArray(cgState.books?.[id])?cgState.books[id]:[];
      return {
        id,name:cgName(id),photo:cgPlayers[id]?.photo||"",init:(cgName(id)[0]||"P").toUpperCase(),
        bg:UNO_AV_COLORS[i%UNO_AV_COLORS.length],cards:cnt,books:bksArr,
        isTurn:!dealing&&cgState.turnUid===id,dealing,empty:fullCnt===0&&!dealing,
        say:gfBubbleFor(id),extraPill:'<span class="uno-cnt-pill">📚 '+bksArr.length+'</span>'
      };
    });
    const pods=tvRender4SidePodsHtml(tvGroupSeats(allItems,cgMeta),{isUno:false,totalPlayers:order.length});
    const tvHtml='<div class="cg-arena tv-table-arena mode-gofish'+(sub==="gofish"?' fishing':'')+tvSpotlightCls(order,cgState.turnUid,cgMeta)+(order.length>=9?' tv-dense':(order.length>=5?' tv-mid':''))+'">'
      +'<div class="uno-top-bar">'
        +'<div class="uno-turn-chip mine">'+(dealing?'🐟 Dealing…':('📺 '+cgEsc(cgName(cgState.turnUid))+(sub==="gofish"?' — Go Fish!':'’s Turn')))+'</div>'
        +'<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">'
          +'<span class="uno-color-pill" style="border-color:var(--ca)">📚 '+allBooksCount+'/13 Books</span>'
          +'<span class="uno-dir-badge">🌊 '+deckCount+' in pond</span>'
          +tvLiveToggleBtnHtml("cg",cgMeta,cgCanManage())
          +(cgHost?'<button type="button" class="chip" style="padding:5px 10px;font-size:12px" data-cg="endgame">End Game</button>':'')
        +'</div>'
      +'</div>'
      +pods.topHtml
      +'<div class="uno-mid-arena'+(pods.hasSides?'':' no-sides')+'">'
        +pods.leftHtml
        +'<div class="uno-center">'
          +'<div class="gf-pond-ripple"></div><div class="gf-pond-ripple r2"></div>'
          +(gfAskStageHtml||('<div class="uno-piles"><div class="uno-draw-wrap"><div class="cg-std-deck-btn pond-theme'+(dealing?' dealing':'')+'" data-cg-drop="1">'+cgDeckLayersHtml(deckCount)+'<div class="cg-std-top"><div class="cg-std-top-emblem"><b>🐟</b><small>POND</small></div></div></div><span class="uno-deck-meta">'+deckCount+' in pond</span></div></div>'))
          +(!dealing&&ev.text?'<div class="'+evCls+'" data-anim-key="ev:'+cgEsc(ev.ts||0)+'">'+cgEsc(ev.text)+'</div>':'')
        +'</div>'
        +pods.rightHtml
      +'</div>'
      +pods.bottomHtml
    +'</div>';
    cgMount(tvHtml);
    return;
  }

  if(cgIsTvOnlyCtrl()){
    const sideMap=tvResolveSides(order,cgMeta);
    const gfChipsHtml=rotOpps.map(id=>{
      const cnt=Math.max(0,+(cgState.counts?.[id]||0));
      const canP=myTurn&&sub==="ask"&&cnt>0;
      const picked=canP&&cgSelTarget===id;
      const sIco=TV_SIDE_META[sideMap[id]||"bottom"]?.ico||"";
      const ph=cgPlayers[id]?.photo||"";
      return '<button type="button" class="tv-gf-chip'+(picked?' picked':'')+'" data-cg="pickopp" data-v="'+cgEsc(id)+'" data-cg-seat="'+cgEsc(id)+'" '+(canP?'':'disabled')+'>'
        +(ph?'<img src="'+cgEsc(ph)+'" alt="">':'')
        +'<span>'+sIco+' '+cgEsc(cgName(id))+' ('+cnt+')</span></button>';
    }).join('');
    const ctrlAct=dealing?'<div class="gm-ctrl-dock"><span class="gm-wait-pill">🐟 Dealing hands…</span></div>'
      :myTurn&&sub==="ask"?(cgSelRank&&cgSelTarget
        ?'<div class="gm-ctrl-dock"><button type="button" class="gm-pill-btn gold" data-cg="ask" '+(cgBusy?'disabled':'')+'>🐟 Ask '+cgEsc(cgName(cgSelTarget))+' for '+cgEsc(CG_RANK_PLURAL[cgSelRank]||cgSelRank)+'</button></div>'
        :'<div class="gm-ctrl-dock"><span class="gm-wait-pill">👆 Drag a card onto a player chip — or tap both</span></div>')
      :needFish?'<div class="gm-ctrl-dock"><button type="button" class="gm-pill-btn gold" data-cg="gofish" '+(cgBusy?'disabled':'')+'>🎣 Go Fish — Draw from Pond</button></div>'
      :'<div class="gm-ctrl-dock"><span class="gm-wait-pill">👀 Eyes on TV · '+cgEsc(cgName(cgState.turnUid))+'’s turn</span></div>';
    const ctrlHtml='<div class="tv-ctrl-stage mode-gofish'+(needFish?' fishing':'')+'">'
      +'<div class="tv-ctrl-head">'
        +'<div class="uno-turn-chip'+(myTurn?' mine':'')+'">'+cgEsc(topStatus)+'</div>'
        +'<div style="display:flex;align-items:center;gap:6px"><span class="uno-color-pill" style="border-color:var(--ca)">📚 My Books: '+myBooks.length+'</span><span class="tv-ctrl-eyebrow">📺 TV</span>'+tvCtrlOrientBtnHtml("cg")+'</div>'
      +'</div>'
      +(gfAskStageHtml||('<div class="tv-launch-zone'+(myTurn?' my-turn':'')+'" data-cg-drop="1">'
        +'<div class="tv-launch-title">'+(myTurn&&sub==="ask"?'Drag Card onto a Player to Ask!':needFish?'🐟 Tap Go Fish Below to Draw from TV!':'Eyes on the TV Tabletop')+'</div>'
        +'<div class="tv-gf-targets">'+gfChipsHtml+'</div>'
      +'</div>'+ctrlAct))
      +'<div class="uno-hand-zone"><div class="uno-hand-head"><span>🃏 Your Private Hand ('+shownHand.length+')</span><span>'+cgEsc(handHint)+'</span></div>'+handCardsHtml+'</div>'
    +'</div>';
    cgMount(ctrlHtml);
    return;
  }

  const arenaHtml='<div class="cg-arena mode-gofish'+(needFish?' fishing':'')+'">'
    +'<div class="uno-top-bar">'
    +'<div class="uno-turn-chip'+(myTurn?' mine':'')+'">'+cgEsc(topStatus)+'</div>'
    +'<div style="display:flex;align-items:center;gap:6px">'
    +'<span class="uno-color-pill" style="border-color:var(--ca)">📚 '+allBooksCount+'/13 Books</span>'
    +'<span class="uno-dir-badge">🌊 '+deckCount+' in pond</span>'
    +'</div></div>'
    +seats.topHtml
    +'<div class="uno-mid-arena'+(seats.hasSides?'':' no-sides')+'">'
    +seats.leftHtml
    +'<div class="uno-center">'
    +'<div class="gf-pond-ripple"></div><div class="gf-pond-ripple r2"></div>'
    +(gfAskStageHtml||('<div class="uno-piles">'
    +'<div class="uno-draw-wrap">'
    +'<button type="button" class="'+pondCls+'" data-cg="gofish" '+(needFish&&!cgBusy?'':'disabled')+' aria-label="Draw from the Pond">'
    +cgDeckLayersHtml(deckCount)
    +'<div class="cg-std-top"><div class="cg-std-top-emblem"><b>🐟</b><small>POND</small></div></div>'
    +'</button>'
    +'<span class="'+pondMetaCls+'">'+cgEsc(pondLabel)+'</span>'
    +'</div>'
    +'<div class="gf-books-stage">'
    +'<div class="gf-books-tray" data-cg-drop="1">'
    +'<span style="font-size:10px;font-weight:950;letter-spacing:1px;color:#7dd3fc;text-transform:uppercase">Your Books</span>'
    +(myBooks.length
      ?'<div class="gf-books-chips">'+myBooks.map(rk=>'<span class="cg-book-chip">'+cgEsc(rk)+'</span>').join('')+'</div>'
      :'<span style="font-size:26px;opacity:.55">📚</span><small style="font-size:10px;color:#bae6fd;font-weight:800">0 sets yet</small>')
    +'</div>'
    +'<span class="uno-deck-meta">'+myBooks.length+' '+(myBooks.length===1?'book':'books')+'</span>'
    +'</div>'
    +'</div>'))
    +'</div>'
    +seats.rightHtml
    +'</div>'
    +(!dealing&&ev.text?'<div class="'+evCls+'" data-anim-key="ev:'+cgEsc(ev.ts||0)+'">'+cgEsc(ev.text)+'</div>':'')
    +(myTurn&&sub==="ask"&&cgSelRank&&cgSelTarget
      ?('<div class="gm-float-dock"><button type="button" class="gm-pill-btn gold" data-cg="ask" '+(cgBusy?'disabled':'')+'>🐟 Ask '+cgEsc(cgName(cgSelTarget))+' for '+cgEsc(CG_RANK_PLURAL[cgSelRank]||cgSelRank)+'</button></div>')
      :'')
    +'<div class="uno-hand-zone"><div class="uno-hand-head"><span>🃏 Your Hand ('+shownHand.length+')</span><span>'+cgEsc(handHint)+'</span></div>'+handCardsHtml+'</div>'
    +'</div>';
  cgMount('<div class="cg-arena-wrap">'+arenaHtml+'</div>');
}
async function c8DealGame(freshSession){
  if(!cgHost)throw Error("Only the host can deal cards.");
  let ps=unoOrderedIds();
  if(ps.length<2)throw Error("At least 2 players must join.");
  if(ps.length>16)throw Error("Crazy 8s supports up to 16 players.");
  const teams=(cgMeta.trTeams&&cgMeta.trTeams.t1&&cgMeta.trTeams.t2)?cgMeta.trTeams:null;
  if(teams)ps=trSeatOppositeOrder(ps,teams);
  const playToFinish=Boolean(!teams&&ps.length>=3&&cgMeta.trMatch?.type==="4p");
  const deck=cgBuildDeck(ps.length>10?3:(ps.length>6?2:1)),perPlayer=ps.length<=2?7:5;
  const hands={},counts={},wins={};
  ps.forEach(id=>{
    const h=cgSortCards(deck.splice(0,perPlayer));
    hands[id]={cards:h};
    counts[id]=h.length;
    wins[id]=freshSession?0:(+cgState.wins?.[id]||0);
  });
  let starterIdx=deck.findIndex(c=>cgCardRank(c)!=="8");
  if(starterIdx<0)starterIdx=0;
  const starter=deck.splice(starterIdx,1)[0];
  const firstUid=ps[Math.random()*ps.length|0],now=Date.now();
  const sObj=cgCardSuit(starter);
  await Promise.all([
    set(cgR("cgDeck"),{draw:deck,discard:[starter]}),
    set(cgR("cgHands"),hands),
    remove(cgR("cgAction"))
  ]);
  await set(cgR("cgState"),{
    hostUid:H.uid,game:"crazy8",phase:"playing",subPhase:"play",dealId:now,
    order:ps,turnUid:firstUid,topCard:starter,prevCards:[],activeSuit:sObj.k,hasDrawn:false,
    deckCount:deck.length,discardCount:1,counts,wins,playToFinish,finishOrder:[],teams,winningTeam:0,winnerUid:null,actionSeq:1,
    lastEvent:{type:"info",text:cgName(firstUid)+" goes first! Match "+sObj.s+" or "+cgCardRank(starter)+"s (or drop a Wild 8).",ts:now}
  });
}
async function chDealGame(freshSession){
  if(!cgHost)throw Error("Only the host can deal cards.");
  let ps=unoOrderedIds();
  if(ps.length<2)throw Error("At least 2 players must join.");
  if(ps.length>16)throw Error("Cheat supports up to 16 players.");
  const teams=(cgMeta.trTeams&&cgMeta.trTeams.t1&&cgMeta.trTeams.t2)?cgMeta.trTeams:null;
  if(teams)ps=trSeatOppositeOrder(ps,teams);
  const playToFinish=Boolean(!teams&&ps.length>=3&&cgMeta.trMatch?.type==="4p");
  const deck=cgBuildDeck(ps.length>10?3:(ps.length>6?2:1)),buckets={},hands={},counts={},wins={};
  ps.forEach(id=>{buckets[id]=[];wins[id]=freshSession?0:(+cgState.wins?.[id]||0)});
  deck.forEach((c,i)=>buckets[ps[i%ps.length]].push(c));
  ps.forEach(id=>{
    const h=cgSortCards(buckets[id]);
    hands[id]={cards:h};counts[id]=h.length;
  });
  const firstUid=ps[Math.random()*ps.length|0],firstRankIdx=Math.random()*13|0,firstRank=CG_RANKS[firstRankIdx],firstPlural=CG_RANK_PLURAL[firstRank]||firstRank,now=Date.now();
  await Promise.all([
    set(cgR("cgDeck"),{pile:[],lastCards:[]}),
    set(cgR("cgHands"),hands),
    remove(cgR("cgAction"))
  ]);
  await set(cgR("cgState"),{
    hostUid:H.uid,game:"cheat",phase:"playing",subPhase:"play",dealId:now,
    order:ps,turnUid:firstUid,targetRankIdx:firstRankIdx,mustPlayExact:true,pileCount:0,counts,wins,
    playToFinish,finishOrder:[],teams,winningTeam:0,lastPlay:null,lastReveal:null,winCheckUid:null,winCheckPassed:null,winnerUid:null,actionSeq:1,
    lastEvent:{type:"info",text:"🎲 "+cgName(firstUid)+" starts! Random opening card: play 1–4 cards face-down as "+firstPlural+" ("+firstRank+").",ts:now}
  });
}
async function c8ProcessHostAction(act,seq){
  let dVal=cgLiveDeck,handsRaw=cgLiveHands,st=cgState||{};
  if(!dVal||!handsRaw||+st.actionSeq!==seq){
    const [deckSnap,handsSnap,stSnap]=await Promise.all([get(cgR("cgDeck")),get(cgR("cgHands")),get(cgR("cgState"))]);
    dVal=deckSnap.val()||{};handsRaw=handsSnap.val()||{};st=stSnap.val()||{};
  }
  if(st.phase!=="playing"||+st.actionSeq!==seq||act.byUid!==st.turnUid)return;
  let draw=Array.isArray(dVal.draw)?[...dVal.draw]:[];
  let discard=Array.isArray(dVal.discard)?[...dVal.discard]:(st.topCard?[st.topCard]:[]);
  const order=(Array.isArray(st.order)?st.order:cgIds()).filter(id=>cgPlayers[id]);
  const hands={},counts={},wins={};
  order.forEach(id=>{
    hands[id]=Array.isArray(handsRaw[id]?.cards)?[...handsRaw[id].cards]:[];
    counts[id]=hands[id].length;
    wins[id]=+st.wins?.[id]||0;
  });
  const actor=st.turnUid;
  const finishOrder=Array.isArray(st.finishOrder)?st.finishOrder.filter(id=>order.includes(id)):[];
  const teams=(st.teams&&st.teams.t1&&st.teams.t2)?st.teams:null;
  const playToFinish=Boolean(st.playToFinish&&!teams);let winningTeam=0;
  const nextInOrder=()=>{const idx=Math.max(0,order.indexOf(actor));return order[unoNextActiveIdx(order,idx,1,1,finishOrder)]};
  let topCard=st.topCard,activeSuit=st.activeSuit||cgCardSuit(topCard).k,nextTurn=actor,hasDrawn=Boolean(st.hasDrawn),winnerUid=null,ev={type:"info",text:"",ts:Date.now()},lastAct=null;
  if(act.type==="c8-play"){
    const card=String(act.card||"");
    const pos=hands[actor].indexOf(card);
    if(pos<0||!c8CanPlay(card,topCard,activeSuit)){
      await update(cgR("cgState"),{actionSeq:seq+1});return;
    }
    hands[actor].splice(pos,1);
    hands[actor]=cgSortCards(hands[actor]);
    counts[actor]=hands[actor].length;
    discard.push(card);
    topCard=card;
    const isWild=cgCardRank(card)==="8";
    const chosenSuit=(isWild&&CG_SUIT_MAP[act.suit])?act.suit:cgCardSuit(card).k;
    activeSuit=chosenSuit;
    hasDrawn=false;
    const lbl=cgCardRank(card)+cgCardSuit(card).s;
    lastAct={type:"play",byUid:actor,card,suit:chosenSuit,wild:isWild,count:1,ts:Date.now()};
    if(counts[actor]===0){
      if(teams){winningTeam=trTeamNumOf(actor,teams);const duo=winningTeam===1?(teams.t1||[]):(teams.t2||[]);duo.forEach(id=>wins[id]=(wins[id]||0)+1);winnerUid=actor;finishOrder.splice(0,finishOrder.length,actor,...duo.filter(id=>id!==actor),...order.filter(id=>!duo.includes(id)));ev={type:"book",text:"🏆 "+(winningTeam===1?"🔵 BLUE":"🔴 RED")+" TEAM WINS Crazy 8s! "+cgName(actor)+" emptied their hand!",ts:Date.now()};}
      else{if(!finishOrder.includes(actor))finishOrder.push(actor);if(finishOrder.length===1)wins[actor]=(wins[actor]||0)+1;const rem=order.filter(id=>!finishOrder.includes(id));if(playToFinish&&rem.length>=2){nextTurn=nextInOrder();const pl=finishOrder.length;ev={type:"book",text:(pl===1?"🥇 1st":pl===2?"🥈 2nd":"🥉 3rd")+"! "+cgName(actor)+" finished! Play continues for #"+(pl+1)+"!",ts:Date.now()};}else{rem.sort((a,b)=>counts[a]-counts[b]);rem.forEach(id=>finishOrder.push(id));winnerUid=finishOrder[0]||actor;ev={type:"book",text:"🏆 "+cgName(winnerUid)+" wins Crazy 8s! Order: "+finishOrder.map((id,i)=>(i+1)+". "+cgName(id)).join(" · "),ts:Date.now()};}}
    }else{
      nextTurn=nextInOrder();
      ev={type:isWild?"book":"hit",text:cgName(actor)+" played "+lbl+(isWild?(" — Wild 8! Suit changed to "+CG_SUIT_MAP[chosenSuit].s+" "+CG_SUIT_NAMES[chosenSuit]+"!"):"")+(counts[actor]===1?" (1 card left!)":"")+". "+cgName(nextTurn)+"’s turn!",ts:Date.now()};
    }
  }else if(act.type==="c8-draw"&&!hasDrawn){
    if(draw.length===0&&discard.length>1){
      const top=discard.pop();
      draw=[...discard];discard=[top];
      for(let i=draw.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[draw[i],draw[j]]=[draw[j],draw[i]]}
    }
    if(draw.length>0){
      const drawn=draw.pop();
      hands[actor]=cgSortCards([...hands[actor],drawn]);
      counts[actor]=hands[actor].length;
      lastAct={type:"draw",byUid:actor,count:1,ts:Date.now()};
      if(c8CanPlay(drawn,topCard,activeSuit)){
        hasDrawn=true;nextTurn=actor;
        ev={type:"fish",text:cgName(actor)+" drew a playable card! Play it or pass.",ts:Date.now()};
      }else{
        hasDrawn=false;nextTurn=nextInOrder();
        ev={type:"info",text:cgName(actor)+" drew a card and passed. "+cgName(nextTurn)+"’s turn!",ts:Date.now()};
      }
    }else{
      hasDrawn=false;nextTurn=nextInOrder();
      ev={type:"info",text:"Deck is empty — "+cgName(actor)+" passed to "+cgName(nextTurn)+"!",ts:Date.now()};
    }
  }else if(act.type==="c8-pass"&&hasDrawn){
    hasDrawn=false;nextTurn=nextInOrder();
    lastAct={type:"pass",byUid:actor,ts:Date.now()};
    ev={type:"info",text:cgName(actor)+" passed. "+cgName(nextTurn)+"’s turn!",ts:Date.now()};
  }else{
    return;
  }
  const handsPayload={};
  order.forEach(id=>{handsPayload[id]={cards:hands[id]}});
  await Promise.all([
    set(cgR("cgDeck"),{draw,discard}),
    set(cgR("cgHands"),handsPayload),
    remove(cgR("cgAction")),
    update(cgR("cgState"),{
      phase:winnerUid?"finished":"playing",
      subPhase:winnerUid?"done":"play",
      turnUid:winnerUid?null:nextTurn,
      topCard,prevCards:discard.slice(Math.max(0,discard.length-4),Math.max(0,discard.length-1)),activeSuit,hasDrawn,
      deckCount:draw.length,discardCount:discard.length,
      counts,wins,finishOrder,winningTeam,winnerUid,actionSeq:seq+1,lastEvent:ev,lastAction:lastAct
    })
  ]);
}
async function chProcessHostAction(act,seq){
  let dVal=cgLiveDeck,handsRaw=cgLiveHands,st=cgState||{};
  if(!dVal||!handsRaw||+st.actionSeq!==seq){
    const [deckSnap,handsSnap,stSnap]=await Promise.all([get(cgR("cgDeck")),get(cgR("cgHands")),get(cgR("cgState"))]);
    dVal=deckSnap.val()||{};handsRaw=handsSnap.val()||{};st=stSnap.val()||{};
  }
  if(st.phase!=="playing"||+st.actionSeq!==seq)return;
  let pile=Array.isArray(dVal.pile)?[...dVal.pile]:[];
  let lastCards=Array.isArray(dVal.lastCards)?[...dVal.lastCards]:[];
  const order=(Array.isArray(st.order)?st.order:cgIds()).filter(id=>cgPlayers[id]);
  const hands={},counts={},wins={};
  order.forEach(id=>{
    hands[id]=Array.isArray(handsRaw[id]?.cards)?[...handsRaw[id].cards]:[];
    counts[id]=hands[id].length;
    wins[id]=+st.wins?.[id]||0;
  });
  let subPhase=st.subPhase||"play",turnUid=st.turnUid,targetRankIdx=((+st.targetRankIdx||0)%13+13)%13,mustPlayExact=Boolean(st.mustPlayExact);
  let lastPlay=st.lastPlay||null,lastReveal=st.lastReveal||null,winCheckUid=st.winCheckUid||null,winCheckPassed={...(st.winCheckPassed||{})},winnerUid=null;
  let ev={type:"info",text:"",ts:Date.now()};
  const finishOrder=Array.isArray(st.finishOrder)?st.finishOrder.filter(id=>order.includes(id)):[];
  const teams=(st.teams&&st.teams.t1&&st.teams.t2)?st.teams:null;
  const playToFinish=Boolean(st.playToFinish&&!teams);let winningTeam=0;
  const nextAfter=id=>{const idx=Math.max(0,order.indexOf(id));return order[unoNextActiveIdx(order,idx,1,1,finishOrder)]};
  const chResolveFinish=finUid=>{
    if(teams){winningTeam=trTeamNumOf(finUid,teams);const duo=winningTeam===1?(teams.t1||[]):(teams.t2||[]);duo.forEach(id=>wins[id]=(wins[id]||0)+1);finishOrder.splice(0,finishOrder.length,finUid,...duo.filter(id=>id!==finUid),...order.filter(id=>!duo.includes(id)));winnerUid=finUid;subPhase="done";turnUid=null;return "🏆 "+(winningTeam===1?"🔵 BLUE":"🔴 RED")+" TEAM WINS Cheat! "+cgName(finUid)+" finished for the duo!";}
    if(!finishOrder.includes(finUid))finishOrder.push(finUid);if(finishOrder.length===1)wins[finUid]=(wins[finUid]||0)+1;
    const rem=order.filter(id=>!finishOrder.includes(id));
    if(playToFinish&&rem.length>=2){subPhase="play";winCheckUid=null;winCheckPassed={};turnUid=nextAfter(finUid);const pl=finishOrder.length;return (pl===1?"🥇 1st":pl===2?"🥈 2nd":"🥉 3rd")+"! "+cgName(finUid)+" finished Cheat! Battle continues for #"+(pl+1)+"!";}
    rem.sort((a,b)=>counts[a]-counts[b]);rem.forEach(id=>finishOrder.push(id));winnerUid=finishOrder[0]||finUid;subPhase="done";turnUid=null;
    return "🏆 "+cgName(winnerUid)+" wins Cheat! Order: "+finishOrder.map((id,i)=>(i+1)+". "+cgName(id)).join(" · ");
  };
  if(act.type==="cheat-play"&&subPhase==="play"&&act.byUid===st.turnUid){
    const picked=Array.isArray(act.cards)?[...new Set(act.cards)].slice(0,4):[];
    const allowedIdxs=chAllowedRankIdxs(targetRankIdx,mustPlayExact);
    const reqRank=String(act.rank||"");
    const claimedIdx=CG_RANK_IDX[reqRank];
    const rankOk=Number.isInteger(claimedIdx)&&allowedIdxs.includes(claimedIdx);
    const valid=rankOk&&picked.length>=1&&picked.every(c=>hands[act.byUid].includes(c));
    if(!valid){await update(cgR("cgState"),{actionSeq:seq+1});return}
    picked.forEach(c=>{const i=hands[act.byUid].indexOf(c);if(i>=0)hands[act.byUid].splice(i,1)});
    hands[act.byUid]=cgSortCards(hands[act.byUid]);
    counts[act.byUid]=hands[act.byUid].length;
    pile.push(...picked);
    lastCards=picked;
    const claimedRank=CG_RANKS[claimedIdx];
    targetRankIdx=claimedIdx;
    mustPlayExact=false;
    lastPlay={byUid:act.byUid,count:picked.length,rank:claimedRank,seq};
    lastReveal=null;
    const claimTxt=picked.length+" × "+(picked.length===1?CG_RANK_NAME[claimedRank]:CG_RANK_PLURAL[claimedRank]);
    if(counts[act.byUid]===0){
      subPhase="wincheck";winCheckUid=act.byUid;winCheckPassed={};turnUid=null;
      ev={type:"fish",text:"🔥 "+cgName(act.byUid)+" played their LAST "+claimTxt+"! Call CHEAT or accept their win!",ts:Date.now()};
    }else{
      turnUid=nextAfter(act.byUid);
      const nextOpts=chAllowedRanks(targetRankIdx,false).join(" / ");
      ev={type:"info",text:cgName(act.byUid)+" played "+claimTxt+" face-down. "+cgName(turnUid)+" can play "+nextOpts+"!",ts:Date.now()};
    }
  }else if(act.type==="cheat-call"&&lastPlay&&act.byUid!==lastPlay.byUid&&order.includes(act.byUid)){
    const wasCheat=lastCards.some(c=>cgCardRank(c)!==lastPlay.rank);
    const pilePicked=pile.length;
    const accused=lastPlay.byUid,caller=act.byUid;
    if(wasCheat){
      hands[accused]=cgSortCards([...hands[accused],...pile]);
      counts[accused]=hands[accused].length;
      subPhase="play";winCheckUid=null;winCheckPassed={};turnUid=caller;
      ev={type:"book",text:"🤥 CAUGHT CHEATING! "+cgName(accused)+" bluffed and picked up "+pilePicked+" cards! "+cgName(caller)+" goes next.",ts:Date.now()};
    }else{
      hands[caller]=cgSortCards([...hands[caller],...pile]);
      counts[caller]=hands[caller].length;
      if(subPhase==="wincheck"&&counts[accused]===0){ev={type:"hit",text:chResolveFinish(accused),ts:Date.now()};}else{
        subPhase="play";winCheckUid=null;winCheckPassed={};turnUid=nextAfter(accused);
        ev={type:"hit",text:"😇 HONEST PLAY! "+cgName(caller)+" guessed wrong and picked up "+pilePicked+" cards!",ts:Date.now()};
      }
    }
    lastReveal={callerUid:caller,accusedUid:accused,claimedRank:lastPlay.rank,cards:lastCards,wasCheat,pilePicked,ts:Date.now()};
    pile=[];lastCards=[];lastPlay=null;
  }else if(act.type==="cheat-accept"&&subPhase==="wincheck"&&act.byUid!==winCheckUid&&order.includes(act.byUid)){
    winCheckPassed[act.byUid]=true;
    const opps=order.filter(id=>id!==winCheckUid&&!finishOrder.includes(id));
    if(opps.every(id=>winCheckPassed[id])){ev={type:"hit",text:chResolveFinish(winCheckUid),ts:Date.now()};}else{
      ev={type:"info",text:cgName(act.byUid)+" accepted "+cgName(winCheckUid)+"’s last play.",ts:Date.now()};
    }
  }else{
    return;
  }
  const handsPayload={};
  order.forEach(id=>{handsPayload[id]={cards:hands[id]}});
  await Promise.all([
    set(cgR("cgDeck"),{pile,lastCards}),
    set(cgR("cgHands"),handsPayload),
    remove(cgR("cgAction")),
    update(cgR("cgState"),{
      phase:winnerUid?"finished":"playing",
      subPhase,turnUid,targetRankIdx,mustPlayExact,
      pileCount:pile.length,counts,wins,
      lastPlay,lastReveal,winCheckUid,winCheckPassed:Object.keys(winCheckPassed).length?winCheckPassed:null,
      finishOrder,winningTeam,winnerUid,actionSeq:seq+1,lastEvent:ev
    })
  ]);
}
async function c8SendPlay(card,suit){
  if(cgBusy||cgState.phase!=="playing"||cgState.turnUid!==H.uid)return;
  cgBusy=true;cgSelCard="";
  const seq=+cgState.actionSeq||1,act={type:"c8-play",seq,byUid:H.uid,card,suit:suit||"",ts:Date.now()};
  try{
    if((!cgDirectWriteDenied||cgHost)&&cgLiveDeck&&cgLiveHands&&cgProcessingSeq!==seq){cgProcessingSeq=seq;try{await c8ProcessHostAction(act,seq);return}catch(e){if(chifIsPermErr(e))cgDirectWriteDenied=true;else throw e}finally{if(cgProcessingSeq===seq)cgProcessingSeq=0}}
    await set(cgR("cgAction"),act);
  }finally{cgBusy=false;queueDraw("cg",cgRender)}
}
async function c8SendSimple(type){
  if(cgBusy||cgState.phase!=="playing"||cgState.turnUid!==H.uid)return;
  cgBusy=true;cgSelCard="";
  const seq=+cgState.actionSeq||1,act={type,seq,byUid:H.uid,ts:Date.now()};
  try{
    if((!cgDirectWriteDenied||cgHost)&&cgLiveDeck&&cgLiveHands&&cgProcessingSeq!==seq){cgProcessingSeq=seq;try{await c8ProcessHostAction(act,seq);return}catch(e){if(chifIsPermErr(e))cgDirectWriteDenied=true;else throw e}finally{if(cgProcessingSeq===seq)cgProcessingSeq=0}}
    await set(cgR("cgAction"),act);
  }finally{cgBusy=false;queueDraw("cg",cgRender)}
}
async function chSendPlay(){
  if(cgBusy||cgState.phase!=="playing"||cgState.subPhase!=="play"||cgState.turnUid!==H.uid||!cgSelCards.length)return;
  const allowed=chAllowedRanks(cgState.targetRankIdx,Boolean(cgState.mustPlayExact));
  const rank=allowed.includes(cgSelClaimRank)?cgSelClaimRank:(allowed[1]||allowed[0]);
  if(!rank)return;
  if(window.CHIF_SFX)window.CHIF_SFX.play("cardSlap");
  cgBusy=true;
  const cards=[...cgSelCards];cgSelCards=[];cgSelClaimRank="";
  const seq=+cgState.actionSeq||1,act={type:"cheat-play",seq,byUid:H.uid,cards,rank,ts:Date.now()};
  try{
    if((!cgDirectWriteDenied||cgHost)&&cgLiveDeck&&cgLiveHands&&cgProcessingSeq!==seq){cgProcessingSeq=seq;try{await chProcessHostAction(act,seq);return}catch(e){if(chifIsPermErr(e))cgDirectWriteDenied=true;else throw e}finally{if(cgProcessingSeq===seq)cgProcessingSeq=0}}
    await set(cgR("cgAction"),act);
  }finally{cgBusy=false;queueDraw("cg",cgRender)}
}
async function chSendSpecial(type){
  if(cgBusy||cgState.phase!=="playing")return;
  if(window.CHIF_SFX)window.CHIF_SFX.play(type==="cheat-call"?"alarm":"soft");
  cgBusy=true;
  const seq=+cgState.actionSeq||1,act={type,seq,byUid:H.uid,ts:Date.now()};
  try{
    if((!cgDirectWriteDenied||cgHost)&&cgLiveDeck&&cgLiveHands&&cgProcessingSeq!==seq){cgProcessingSeq=seq;try{await chProcessHostAction(act,seq);return}catch(e){if(chifIsPermErr(e))cgDirectWriteDenied=true;else throw e}finally{if(cgProcessingSeq===seq)cgProcessingSeq=0}}
    await set(cgR("cgAction"),act);
  }finally{cgBusy=false;queueDraw("cg",cgRender)}
}
async function cgDealGame(){
  const m=cgMeta.cardGame||cgMode;
  if(m==="blackjack"){await bjDealHand(true);return}
  if(m==="crazy8"){await c8DealGame(true);return}
  if(m==="cheat"){await chDealGame(true);return}
  if(m==="uno"){await unoOnlineDeal(true);return}
  if(!cgHost)throw Error("Only the host can deal cards.");
  const ps=unoOrderedIds();
  if(ps.length<2)throw Error("At least 2 players must join.");
  if(ps.length>16)throw Error("Go Fish supports up to 16 players.");
  const deck=cgBuildDeck(ps.length>10?3:(ps.length>6?2:1)),perPlayer=ps.length<=3?7:5;
  const hands={},counts={},books={},initEvents=[];
  ps.forEach(id=>{
    const raw=deck.splice(0,perPlayer);
    const res=cgExtractBooks(raw);
    hands[id]={cards:res.cards};
    counts[id]=res.cards.length;
    books[id]=res.books;
    if(res.books.length)initEvents.push(cgName(id)+" started with a book of "+res.books.map(r=>CG_RANK_PLURAL[r]||r).join(", ")+"!");
  });
  const firstUid=ps[Math.random()*ps.length|0],now=Date.now();
  await Promise.all([
    set(cgR("cgDeck"),{cards:deck}),
    set(cgR("cgHands"),hands),
    remove(cgR("cgAction"))
  ]);
  await set(cgR("cgState"),{
    hostUid:H.uid,
    game:"gofish",
    phase:"playing",
    subPhase:"ask",
    pendingRank:null,
    dealId:now,
    order:ps,
    turnUid:firstUid,
    deckCount:deck.length,
    counts,
    books,
    actionSeq:1,
    lastEvent:{type:initEvents.length?"book":"info",text:initEvents.length?initEvents.join(" "):(cgName(firstUid)+" goes first! Pick a card & player to ask."),ts:now}
  });
}
function bjComputeSettlement(order,hands,bets,chips,wins,dealerCards){
  const dInfo=bjHandInfo(dealerCards),outcomes={};
  order.forEach(id=>{
    const pInfo=bjHandInfo(hands[id]),bet=+bets[id]||0;
    let code="lose",delta=-bet;
    if(pInfo.bust){code="bust";delta=-bet}
    else if(pInfo.blackjack&&dInfo.blackjack){code="push";delta=0}
    else if(pInfo.blackjack){code="blackjack";delta=Math.round(bet*1.5)}
    else if(dInfo.blackjack){code="lose";delta=-bet}
    else if(dInfo.bust||pInfo.total>dInfo.total){code="win";delta=bet}
    else if(pInfo.total===dInfo.total){code="push";delta=0}
    else{code="lose";delta=-bet}
    chips[id]=(+chips[id]||0)+delta;
    if(code==="win"||code==="blackjack")wins[id]=(+wins[id]||0)+1;
    outcomes[id]={code,delta,total:pInfo.total};
  });
  const winners=order.filter(id=>outcomes[id].code==="win"||outcomes[id].code==="blackjack");
  const evText=dInfo.bust
    ? "Dealer busted with "+dInfo.total+"! "+(winners.length?winners.map(cgName).join(", ")+" won!":"")
    : dInfo.blackjack
    ? "Dealer flipped natural Blackjack (21)!"
    : "Dealer stood on "+dInfo.total+". "+(winners.length?winners.map(cgName).join(", ")+" beat the dealer!":"House takes the hand.");
  return {outcomes,chips,wins,ev:{type:winners.length?"hit":"bust",text:evText,ts:Date.now()}};
}
function bjScheduleDealerStep(delayMs){
  if(!cgRoom)return;
  bjStopDealerTimer();
  bjDealerTimer=setTimeout(()=>{
    bjDealerTimer=null;
    bjAdvanceDealer().catch(e=>{
      console.error("Dealer step failed",e);
      cgErr=e.message||"Dealer step failed.";
      queueDraw("cg",cgRender);
    });
  },Math.max(150,delayMs|0));
}
async function bjAdvanceDealer(){
  if(!cgRoom)return;
  let deckData=cgLiveDeck,st=cgState||{};
  if(!deckData||st.phase!=="playing"||st.game!=="blackjack"||st.subPhase!=="dealer"){
    const [deckSnap,stSnap]=await Promise.all([get(cgR("cgDeck")),get(cgR("cgState"))]);
    deckData=deckSnap.val()||{};st=stSnap.val()||{};
  }
  if(st.phase!=="playing"||st.game!=="blackjack"||st.subPhase!=="dealer")return;
  const lockKey=st.dealId+":"+(st.dealerStage||"")+":"+(Array.isArray(st.dealerCards)?st.dealerCards.length:0);
  if(bjDealerLock===lockKey)return;
  bjDealerLock=lockKey;
  try{
    const deck=Array.isArray(deckData.cards)?[...deckData.cards]:[];
    const fullDealer=Array.isArray(deckData.dealerCards)?[...deckData.dealerCards]:(Array.isArray(st.dealerCards)?[...st.dealerCards]:[]);
    const order=(Array.isArray(st.order)?st.order:cgIds()).filter(id=>cgPlayers[id]);
    const hands={},bets={},chips={},wins={};
    order.forEach(id=>{
      hands[id]=Array.isArray(st.hands?.[id])?[...st.hands[id]]:[];
      bets[id]=+st.bets?.[id]||+cgMeta.bjStake||50;
      chips[id]=st.chips?.[id]==null?500:+st.chips[id];
      wins[id]=+st.wins?.[id]||0;
    });
    const stage=st.dealerStage||"pause";
    const anyAlive=order.some(id=>!bjHandInfo(hands[id]).bust&&!bjHandInfo(hands[id]).blackjack);
    if(stage==="pause"){
      // Dramatic 3D flip of the Dealer's hole card
      const hole=fullDealer[1];
      const dInfo=bjHandInfo(fullDealer);
      const holeLbl=hole?(cgCardRank(hole)+cgCardSuit(hole).s):"";
      const flipText="🎩 Dealer flips "+holeLbl+" — Total: "+(dInfo.blackjack?"21 (Blackjack!)":dInfo.total);
      await update(cgR("cgState"),{
        dealerStage:"flip",
        dealerCards:fullDealer,
        lastEvent:{type:dInfo.blackjack?"bust":"fish",text:flipText,ts:Date.now()}
      });
      bjScheduleDealerStep(1450);
      return;
    }
    const curInfo=bjHandInfo(fullDealer);
    if(anyAlive&&curInfo.total<17){
      // Draw ONE dealer card at a time with suspense
      if(deck.length===0)deck.push(...cgBuildDeck(1));
      const drawn=deck.pop();
      fullDealer.push(drawn);
      const nextInfo=bjHandInfo(fullDealer);
      const lbl=cgCardRank(drawn)+cgCardSuit(drawn).s;
      const drawText=nextInfo.bust
        ? "💥 Dealer draws "+lbl+" and BUSTS ("+nextInfo.total+")!"
        : "🎩 Dealer draws "+lbl+" (Total: "+nextInfo.total+")";
      await set(cgR("cgDeck"),{cards:deck,dealerCards:fullDealer});
      await update(cgR("cgState"),{
        dealerStage:"draw",
        dealerCards:fullDealer,
        deckCount:deck.length,
        lastEvent:{type:nextInfo.bust?"hit":"info",text:drawText,ts:Date.now()}
      });
      bjScheduleDealerStep(nextInfo.total<17?1350:1150);
      return;
    }
    // Settle hand & update chips after final card lands
    const res=bjComputeSettlement(order,hands,bets,chips,wins,fullDealer);
    await update(cgR("cgState"),{
      subPhase:"settled",
      dealerStage:"done",
      turnUid:null,
      dealerCards:fullDealer,
      deckCount:deck.length,
      chips:res.chips,
      wins:res.wins,
      outcomes:res.outcomes,
      lastEvent:res.ev
    });
  }finally{
    if(bjDealerLock===lockKey)bjDealerLock="";
  }
}
async function bjDealHand(freshSession){
  if(!cgHost)throw Error("Only the host can deal cards.");
  bjStopDealerTimer();bjDealerLock="";
  const ps=unoOrderedIds();
  if(ps.length<1)throw Error("Need at least 1 player (excluding TV).");
  if(ps.length>8)throw Error("Blackjack supports up to 8 players.");
  const stake=+cgMeta.bjStake||50;
  let deck=[];
  if(!freshSession){
    const ds=await get(cgR("cgDeck"));
    deck=Array.isArray(ds.val()?.cards)?[...ds.val().cards]:[];
  }
  let reshuffled=false;
  if(deck.length<Math.max(20,ps.length*5+6)){deck=cgBuildDeck(2);reshuffled=true}
  const chips={},wins={},rebuys={},hands={},bets={},statuses={};
  const handNo=freshSession?1:((+cgState.handNo||0)+1);
  const rebuyNotes=[];
  ps.forEach(id=>{
    let ch=freshSession?500:(cgState.chips?.[id]==null?500:+cgState.chips[id]);
    let rb=freshSession?0:(+cgState.rebuys?.[id]||0);
    if(ch<stake){ch+=250;rb++;rebuyNotes.push(cgName(id)+" got a +250 rebuy")}
    chips[id]=ch;
    wins[id]=freshSession?0:(+cgState.wins?.[id]||0);
    rebuys[id]=rb;
    bets[id]=stake;
    hands[id]=[deck.pop(),deck.pop()];
    statuses[id]=bjHandInfo(hands[id]).blackjack?"blackjack":"playing";
  });
  const dealerCards=[deck.pop(),deck.pop()];
  const dealerBj=bjHandInfo(dealerCards).blackjack;
  const firstPending=dealerBj?null:ps.find(id=>statuses[id]==="playing")||null;
  const now=Date.now();
  const subPhase=firstPending?"playing":"dealer";
  const ev={type:"info",text:(reshuffled?"Fresh 2-deck shoe dealt! ":"")+(rebuyNotes.length?rebuyNotes.join(" · ")+". ":"")+(firstPending?cgName(firstPending)+" is up first!":"Checking dealer’s hole card…"),ts:now};
  await Promise.all([
    set(cgR("cgDeck"),{cards:deck,dealerCards}),
    remove(cgR("cgAction"))
  ]);
  await set(cgR("cgState"),{
    hostUid:H.uid,
    game:"blackjack",
    phase:"playing",
    subPhase,
    dealerStage:subPhase==="dealer"?"pause":"",
    handNo,
    dealId:now,
    order:ps,
    turnUid:firstPending,
    deckCount:deck.length,
    dealerCards:[dealerCards[0]],
    hands,
    bets,
    chips,
    wins,
    rebuys,
    statuses,
    outcomes:null,
    actionSeq:1,
    lastEvent:ev
  });
  if(subPhase==="dealer"){
    bjScheduleDealerStep((ps.length+1)*2*185+450);
  }
}
async function bjProcessHostAction(act,seq){
  let deckData=cgLiveDeck,st=cgState||{};
  if(!deckData||st.phase!=="playing"||st.subPhase!=="playing"||+st.actionSeq!==seq){
    const [deckSnap,stSnap]=await Promise.all([get(cgR("cgDeck")),get(cgR("cgState"))]);
    deckData=deckSnap.val()||{};st=stSnap.val()||{};
  }
  if(st.phase!=="playing"||st.subPhase!=="playing"||+st.actionSeq!==seq||act.byUid!==st.turnUid)return;
  const deck=Array.isArray(deckData.cards)?[...deckData.cards]:[];
  const dealerCards=Array.isArray(deckData.dealerCards)?[...deckData.dealerCards]:(Array.isArray(st.dealerCards)?[...st.dealerCards]:[]);
  const order=(Array.isArray(st.order)?st.order:cgIds()).filter(id=>cgPlayers[id]);
  const hands={},bets={},chips={},wins={},statuses={};
  order.forEach(id=>{
    hands[id]=Array.isArray(st.hands?.[id])?[...st.hands[id]]:[];
    bets[id]=+st.bets?.[id]||+cgMeta.bjStake||50;
    chips[id]=st.chips?.[id]==null?500:+st.chips[id];
    wins[id]=+st.wins?.[id]||0;
    statuses[id]=st.statuses?.[id]||"playing";
  });
  const actor=st.turnUid;
  let ev={type:"info",text:"",ts:Date.now()};
  if(act.type==="hit"){
    if(deck.length===0)deck.push(...cgBuildDeck(1));
    const drawn=deck.pop();
    hands[actor].push(drawn);
    const info=bjHandInfo(hands[actor]);
    const su=cgCardSuit(drawn),lbl=cgCardRank(drawn)+su.s;
    if(info.bust){
      statuses[actor]="bust";
      ev={type:"bust",text:cgName(actor)+" hit "+lbl+" and BUSTED ("+info.total+")! 💥",ts:Date.now()};
    }else if(info.total===21){
      statuses[actor]="stood";
      ev={type:"hit",text:cgName(actor)+" hit "+lbl+" for 21! 🎯",ts:Date.now()};
    }else{
      ev={type:"info",text:cgName(actor)+" hit "+lbl+" (now "+bjFormatTotal(info,true)+").",ts:Date.now()};
    }
  }else if(act.type==="stand"){
    statuses[actor]="stood";
    const info=bjHandInfo(hands[actor]);
    ev={type:"info",text:cgName(actor)+" stood on "+info.total+".",ts:Date.now()};
  }else if(act.type==="double"){
    if(hands[actor].length===2&&chips[actor]>=bets[actor]){
      bets[actor]=bets[actor]*2;
      if(deck.length===0)deck.push(...cgBuildDeck(1));
      const drawn=deck.pop();
      hands[actor].push(drawn);
      const info=bjHandInfo(hands[actor]);
      const su=cgCardSuit(drawn),lbl=cgCardRank(drawn)+su.s;
      statuses[actor]=info.bust?"bust":"stood";
      ev={type:info.bust?"bust":"fish",text:cgName(actor)+" DOUBLED to "+bets[actor]+", drew "+lbl+(info.bust?" and BUSTED ("+info.total+")! 💥":" and stood on "+info.total+"!"),ts:Date.now()};
    }else{
      await update(cgR("cgState"),{actionSeq:seq+1});
      return;
    }
  }else{
    return;
  }
  let nextTurn=statuses[actor]==="playing"?actor:null;
  if(!nextTurn){
    const idx=order.indexOf(actor);
    for(let i=idx+1;i<order.length;i++){
      if(statuses[order[i]]==="playing"){nextTurn=order[i];break}
    }
  }
  const toDealer=!nextTurn;
  await set(cgR("cgDeck"),{cards:deck,dealerCards});
  await update(cgR("cgState"),{
    subPhase:toDealer?"dealer":"playing",
    dealerStage:toDealer?"pause":"",
    turnUid:nextTurn,
    deckCount:deck.length,
    dealerCards:[dealerCards[0]],
    hands,
    bets,
    chips,
    wins,
    statuses,
    outcomes:null,
    actionSeq:seq+1,
    lastEvent:ev
  });
  if(toDealer){
    bjScheduleDealerStep(750);
  }
}
function cgNextActiveTurn(order,counts,deck,afterUid){
  const list=order.filter(id=>cgPlayers[id]);
  if(!list.length)return null;
  const start=Math.max(0,list.indexOf(afterUid));
  for(let step=1;step<=list.length;step++){
    const cand=list[(start+step)%list.length];
    if((counts[cand]||0)>0)return cand;
  }
  if(deck.length>0)return list[(start+1)%list.length];
  return null;
}
function cgCheckGameOver(counts,books,deck){
  const totalBooks=Object.values(books||{}).reduce((s,a)=>s+(Array.isArray(a)?a.length:0),0);
  const totalInHands=Object.values(counts||{}).reduce((s,n)=>s+(Number(n)||0),0);
  return totalBooks>=13||(deck.length===0&&totalInHands===0);
}
let cgLiveDeck=null,cgLiveHands=null,cgDirectWriteDenied=false;
let cgAuthTimer=null;
function cgStopAuthTimer(){if(cgAuthTimer){clearTimeout(cgAuthTimer);cgAuthTimer=null}}
function cgScheduleAuthority(){
  cgStopAuthTimer();
  if(!cgRoom||cgState.phase!=="playing")return;
  const tvActive=Boolean(cgTvUid()&&cgPlayers[cgTvUid()]);
  const isTv=cgIsTvScreen();
  if(cgState.game==="blackjack"&&cgState.subPhase==="dealer"){
    if(bjDealerTimer||bjDealerLock)return;
    const dWait=isTv?420:(cgHost?(tvActive?820:420):1250);
    bjScheduleDealerStep(dWait);
    return;
  }
  const act=cgLastAction;
  const seq=+cgState.actionSeq||1;
  if(!act||+act.seq!==seq)return;
  let delay=0;
  if(cgHost||(act.byUid===H.uid&&!cgDirectWriteDenied))delay=0;
  else if(isTv)delay=65;
  else delay=210+chifUidJitterMs();
  if(delay<=0){cgCheckHostAction(true);return}
  cgAuthTimer=setTimeout(()=>{cgAuthTimer=null;cgCheckHostAction(true)},delay);
}
async function cgCheckHostAction(fromAuth=false){
  if(!fromAuth){cgScheduleAuthority();return}
  if(!cgRoom||cgState.phase!=="playing")return;
  if(cgState.game==="blackjack"&&cgState.subPhase==="dealer"){
    if(!bjDealerTimer&&!bjDealerLock)bjScheduleDealerStep(650);
    return;
  }
  if(!cgLastAction)return;
  const act=cgLastAction;
  const seq=+cgState.actionSeq||1;
  const isCheatNonTurn=cgState.game==="cheat"&&(act?.type==="cheat-call"||act?.type==="cheat-accept");
  const isUnoNonTurn=cgState.game==="uno"&&(act?.type==="uno-shout"||act?.type==="uno-catch");
  const isGoFishRespond=cgState.game==="gofish"&&cgState.subPhase==="respond"&&act?.type==="respond"&&act?.byUid===cgState.pendingAsk?.targetUid;
  if(!act||+act.seq!==seq||(!isCheatNonTurn&&!isUnoNonTurn&&!isGoFishRespond&&act.byUid!==cgState.turnUid))return;
  if(cgProcessingSeq===seq)return;
  cgProcessingSeq=seq;
  try{
    if(cgState.game==="blackjack"){
      await bjProcessHostAction(act,seq);
      return;
    }
    if(cgState.game==="crazy8"){
      await c8ProcessHostAction(act,seq);
      return;
    }
    if(cgState.game==="cheat"){
      await chProcessHostAction(act,seq);
      return;
    }
    if(cgState.game==="uno"){
      await unoProcessHostAction(act,seq);
      return;
    }
    let deckVal=cgLiveDeck,handsRaw=cgLiveHands,st=cgState||{};
    if(!deckVal||!handsRaw||+st.actionSeq!==seq){
      const [deckSnap,handsSnap,stSnap]=await Promise.all([get(cgR("cgDeck")),get(cgR("cgHands")),get(cgR("cgState"))]);
      deckVal=deckSnap.val()||{};handsRaw=handsSnap.val()||{};st=stSnap.val()||{};
    }
    const isGfResp=(st.subPhase==="respond"&&act.type==="respond"&&act.byUid===st.pendingAsk?.targetUid);
    if(st.phase!=="playing"||+st.actionSeq!==seq||(!isGfResp&&act.byUid!==st.turnUid))return;
    const deck=Array.isArray(deckVal?.cards)?[...deckVal.cards]:[];
    const order=(Array.isArray(st.order)?st.order:cgIds()).filter(id=>cgPlayers[id]);
    const hands={},counts={},books={};
    order.forEach(id=>{
      hands[id]=Array.isArray(handsRaw[id]?.cards)?[...handsRaw[id].cards]:[];
      counts[id]=hands[id].length;
      books[id]=Array.isArray(st.books?.[id])?[...st.books[id]]:[];
    });
    const actor=st.turnUid;
    let nextTurn=actor,nextSub="ask",pendingRank=null,pendingAsk=null,ev={type:"info",text:"",ts:Date.now()},lastAct=null;
    const refillIfEmpty=id=>{
      if(hands[id].length===0&&deck.length>0){
        hands[id].push(deck.pop());
        hands[id]=cgSortCards(hands[id]);
        counts[id]=hands[id].length;
        return true;
      }
      return false;
    };
    if(act.type==="ask"&&st.subPhase==="ask"){
      const target=act.targetUid,rank=String(act.rank||"");
      const actorHasRank=hands[actor]?.some(c=>cgCardRank(c)===rank);
      if(!target||target===actor||!hands[target]||!actorHasRank){
        await update(cgR("cgState"),{actionSeq:seq+1});
        return;
      }
      const matches=hands[target].filter(c=>cgCardRank(c)===rank);
      nextTurn=actor;nextSub="respond";
      pendingAsk={byUid:actor,targetUid:target,rank,matchCount:matches.length,ts:Date.now()};
      lastAct={type:"ask",byUid:actor,targetUid:target,rank,ts:Date.now()};
      ev={type:"info",text:"❓ "+cgName(actor)+" asks "+cgName(target)+": Got any "+(CG_RANK_PLURAL[rank]||rank)+"?",ts:Date.now()};
    }else if(act.type==="respond"&&st.subPhase==="respond"&&st.pendingAsk&&act.byUid===st.pendingAsk.targetUid){
      const target=st.pendingAsk.targetUid,rank=String(st.pendingAsk.rank||"");
      const matches=(hands[target]||[]).filter(c=>cgCardRank(c)===rank);
      if(matches.length>0){
        hands[target]=cgSortCards(hands[target].filter(c=>cgCardRank(c)!==rank));
        hands[actor]=cgSortCards([...hands[actor],...matches]);
        const ex=cgExtractBooks(hands[actor]);
        hands[actor]=ex.cards;
        if(ex.books.length)books[actor]=[...books[actor],...ex.books];
        counts[target]=hands[target].length;
        counts[actor]=hands[actor].length;
        refillIfEmpty(target);
        const refilledActor=refillIfEmpty(actor);
        lastAct={type:"take",byUid:actor,fromUid:target,rank,count:matches.length,book:ex.books[0]||"",ts:Date.now()};
        const bookMsg=ex.books.length?" & completed a book of "+ex.books.map(r=>CG_RANK_PLURAL[r]||r).join(", ")+"! 📚":"";
        if(cgCheckGameOver(counts,books,deck)){
          ev={type:"book",text:cgName(target)+" gave "+matches.length+" "+(matches.length===1?CG_RANK_NAME[rank]:CG_RANK_PLURAL[rank])+" to "+cgName(actor)+bookMsg+" Game over!",ts:Date.now()};
        }else if(counts[actor]>0){
          nextTurn=actor;nextSub="ask";
          ev={type:ex.books.length?"book":"hit",text:"🤝 "+cgName(target)+" handed over "+matches.length+" "+(matches.length===1?CG_RANK_NAME[rank]:CG_RANK_PLURAL[rank])+" to "+cgName(actor)+bookMsg+(refilledActor?" Drew a card —":"")+" "+cgName(actor)+" goes again!",ts:Date.now()};
        }else{
          nextTurn=cgNextActiveTurn(order,counts,deck,actor)||actor;nextSub="ask";
          ev={type:"book",text:cgName(actor)+" took "+(CG_RANK_PLURAL[rank]||rank)+" from "+cgName(target)+bookMsg,ts:Date.now()};
        }
      }else{
        lastAct={type:"miss",byUid:actor,targetUid:target,rank,ts:Date.now()};
        if(deck.length>0){
          nextTurn=actor;nextSub="gofish";pendingRank=rank;
          ev={type:"fish",text:"🐟 "+cgName(target)+" says GO FISH! No "+(CG_RANK_PLURAL[rank]||rank)+" — "+cgName(actor)+", draw from the pond!",ts:Date.now()};
        }else{
          nextTurn=cgNextActiveTurn(order,counts,deck,actor)||actor;nextSub="ask";
          ev={type:"fish",text:"🐟 "+cgName(target)+" had no "+(CG_RANK_PLURAL[rank]||rank)+" and the pond is empty — "+cgName(nextTurn)+"’s turn!",ts:Date.now()};
        }
      }
    }else if(act.type==="draw"&&st.subPhase==="gofish"){
      const wanted=st.pendingRank||"";
      if(deck.length>0){
        const drawn=deck.pop();
        const drawnRank=cgCardRank(drawn);
        hands[actor]=cgSortCards([...hands[actor],drawn]);
        const ex=cgExtractBooks(hands[actor]);
        hands[actor]=ex.cards;
        if(ex.books.length)books[actor]=[...books[actor],...ex.books];
        counts[actor]=hands[actor].length;
        refillIfEmpty(actor);
        lastAct={type:"fish",byUid:actor,rank:drawnRank===wanted?drawnRank:"",lucky:drawnRank===wanted,count:1,book:ex.books[0]||"",ts:Date.now()};
        const bookMsg=ex.books.length?" & laid down a book of "+ex.books.map(r=>CG_RANK_PLURAL[r]||r).join(", ")+"! 📚":"";
        if(drawnRank===wanted&&counts[actor]>0&&!cgCheckGameOver(counts,books,deck)){
          nextTurn=actor;nextSub="ask";
          ev={type:ex.books.length?"book":"hit",text:cgName(actor)+" fished a "+CG_RANK_NAME[drawnRank]+"! Lucky draw"+bookMsg+" — go again! 🎉",ts:Date.now()};
        }else{
          nextTurn=cgNextActiveTurn(order,counts,deck,actor)||actor;
          if(nextTurn&&counts[nextTurn]===0)refillIfEmpty(nextTurn);
          nextSub="ask";
          ev={type:ex.books.length?"book":"info",text:cgName(actor)+" went fishing"+bookMsg+". "+cgName(nextTurn)+"’s turn!",ts:Date.now()};
        }
      }else{
        nextTurn=cgNextActiveTurn(order,counts,deck,actor)||actor;nextSub="ask";
        ev={type:"info",text:"The pond is empty — "+cgName(nextTurn)+"’s turn!",ts:Date.now()};
      }
    }else{
      return;
    }
    if(nextTurn&&counts[nextTurn]===0&&deck.length>0)refillIfEmpty(nextTurn);
    const finished=cgCheckGameOver(counts,books,deck);
    const handsPayload={};
    order.forEach(id=>{handsPayload[id]={cards:hands[id]}});
    await Promise.all([
      set(cgR("cgDeck"),{cards:deck}),
      set(cgR("cgHands"),handsPayload),
      remove(cgR("cgAction")),
      update(cgR("cgState"),{
        phase:finished?"finished":"playing",
        subPhase:finished?"done":nextSub,
        pendingRank:finished?null:pendingRank,
        pendingAsk:finished?null:pendingAsk,
        turnUid:nextTurn,
        deckCount:deck.length,
        counts,
        books,
        actionSeq:seq+1,
        lastEvent:ev,
        lastAction:lastAct
      })
    ]);
  }catch(e){
    console.error("Card action processing",e);
    cgErr=e.message||"Could not process card move.";
    queueDraw("cg",cgRender);
  }finally{
    if(cgProcessingSeq===seq)cgProcessingSeq=0;
  }
}
async function cgTryDirectOrAction(act){
  if((!cgDirectWriteDenied||cgHost)&&cgLiveDeck&&(cgState.game==="blackjack"||cgLiveHands)&&cgProcessingSeq!==act.seq){
    const prevAct=cgLastAction;
    cgLastAction=act;
    try{
      await cgCheckHostAction(true);
      if(!cgErr)return;
    }catch(e){
      if(chifIsPermErr(e)){cgDirectWriteDenied=true;cgErr="";}
      else throw e;
    }finally{
      if(cgLastAction===act)cgLastAction=prevAct;
    }
  }
  await set(cgR("cgAction"),act);
}
async function cgSendAsk(){
  if(cgBusy||cgState.phase!=="playing"||cgState.turnUid!==H.uid||cgState.subPhase!=="ask")return;
  if(!cgSelRank)throw Error("Tap a card in your hand first.");
  if(!cgSelTarget)throw Error("Tap a player at the top of the table to ask.");
  cgBusy=true;
  try{
    const rank=cgSelRank,targetUid=cgSelTarget;
    cgSelRank="";
    await cgTryDirectOrAction({type:"ask",seq:+cgState.actionSeq||1,byUid:H.uid,targetUid,rank,ts:Date.now()});
  }finally{
    cgBusy=false;queueDraw("cg",cgRender);
  }
}
async function cgSendDraw(){
  if(cgBusy||cgState.phase!=="playing"||cgState.turnUid!==H.uid||cgState.subPhase!=="gofish")return;
  cgBusy=true;
  try{
    await cgTryDirectOrAction({type:"draw",seq:+cgState.actionSeq||1,byUid:H.uid,ts:Date.now()});
  }finally{
    cgBusy=false;queueDraw("cg",cgRender);
  }
}
async function cgSendGoFishRespond(){
  if(cgBusy||cgState.phase!=="playing"||cgState.subPhase!=="respond"||cgState.pendingAsk?.targetUid!==H.uid)return;
  cgBusy=true;
  try{
    await cgTryDirectOrAction({type:"respond",seq:+cgState.actionSeq||1,byUid:H.uid,ts:Date.now()});
  }finally{
    cgBusy=false;queueDraw("cg",cgRender);
  }
}
async function bjSendAction(type){
  if(cgBusy||cgState.phase!=="playing"||cgState.subPhase!=="playing"||cgState.turnUid!==H.uid)return;
  cgBusy=true;
  try{
    await cgTryDirectOrAction({type,seq:+cgState.actionSeq||1,byUid:H.uid,ts:Date.now()});
  }finally{
    cgBusy=false;queueDraw("cg",cgRender);
  }
}
async function cgSync(code,isHost){
  cgStop();cgSyncErr=false;cgDirectWriteDenied=false;cgRoom=code;cgHost=isHost;cgScreen="lobby";cgErr="";cgScoreOpen=false;cgHand=[];cgSelRank="";cgSelTarget="";cgLastAction=null;cgLiveDeck=null;cgLiveHands=null;
  cgUn.push(onValue(ref(db,"rooms/"+code+"/cgDeck"),s=>{cgLiveDeck=s.val()||null},()=>{}));
  cgUn.push(onValue(ref(db,"rooms/"+code+"/cgHands"),s=>{cgLiveHands=s.val()||null},()=>{}));
  cgUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{if(!s.exists()||s.val()?.gameType!=="cards"){cgMain();return}cgMeta=s.val()||{};cgMode=cgMeta.cardGame||"gofish";queueDraw("cg",cgRender)},e=>{cgErr="Room settings sync failed: "+e.message;queueDraw("cg",cgRender)}));
  cgUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{cgPlayers=chifActivePlayersMap(s.val());queueDraw("cg",cgRender)},e=>{cgErr="Player list sync failed: "+e.message;queueDraw("cg",cgRender)}));
  cgUn.hand=onValue(ref(db,"rooms/"+code+"/cgHands/"+H.uid),s=>{
    const rawCards=s.val()?.cards||[];
    const next=(cgMode==="uno"||cgState.game==="uno"||cgMeta.cardGame==="uno")?unoSortCards(rawCards,cgState?.side||"light"):cgSortCards(rawCards);
    if(cgPrevHand.length&&cgDealStep>=cgDealTotal){
      const prevSet=new Set(cgPrevHand);
      const added=next.filter(c=>!prevSet.has(c));
      if(added.length)cgMarkFresh(added);
    }
    cgPrevHand=next;
    cgHand=next;
    queueDraw("cg",cgRender);
  },e=>console.warn("cgHands listener",e));
  cgUn.action=onValue(ref(db,"rooms/"+code+"/cgAction"),s=>{cgLastAction=s.val()||null;cgScheduleAuthority()},e=>console.warn("cgAction listener",e));
  let cgDragInit=true;
  cgUn.drag=onValue(ref(db,"rooms/"+code+"/scores/cgDrag"),s=>{
    const val=s.val()||null;
    if(cgDragInit){
      cgDragInit=false;
      if(val&&val.active&&Math.abs(Date.now()-(+val.ts||0))>25000){
        H.cgRemoteDrag=null;H.cgRemoteDragRecvAt=0;cgHideRemoteDragDom();return;
      }
    }
    H.cgRemoteDrag=val;
    H.cgRemoteDragRecvAt=val&&val.active?Date.now():0;
    cgSyncRemoteDragDom();
  },e=>console.warn("cgDrag listener",e));
  cgUn.push(onValue(ref(db,"rooms/"+code+"/cgState"),s=>{
    if(!s.exists()){cgScreen="lobby";queueDraw("cg",cgRender);return}
    const prevSt=cgState||{};
    const st=s.val()||{};
    const prevEvTs=prevSt.lastEvent?.ts||0,nextEvTs=st.lastEvent?.ts||0;
    if(nextEvTs&&nextEvTs!==prevEvTs&&(st.phase==="playing"||st.phase==="finished")&&prevSt.dealId===st.dealId){
      // Queue distributed card flight animations across all card games!
      if(st.game==="cheat"){
        const rev=st.lastReveal,prevRev=prevSt.lastReveal;
        if(rev&&rev.ts&&rev.ts!==(prevRev?.ts||0)&&(+rev.pilePicked||0)>0){
          const loserUid=rev.wasCheat?rev.accusedUid:rev.callerUid;
          cgQueueFlight({fromType:"pile",toUid:loserUid,count:+rev.pilePicked||1,isUno:false,delayMs:120});
        }else if(st.lastPlay&&st.lastPlay.seq!==(prevSt.lastPlay?.seq||0)&&st.lastPlay.byUid!==H.uid){
          cgQueueFlight({fromUid:st.lastPlay.byUid,toType:"pile",count:+st.lastPlay.count||1,isUno:false});
        }
      }else if(st.game==="crazy8"){
        const la=st.lastAction;
        if(la&&la.ts&&la.ts!==(prevSt.lastAction?.ts||0)){
          if(la.type==="draw")cgQueueFlight({fromType:"deck",toUid:la.byUid,count:+la.count||1,isUno:false});
          else if(la.type==="play"&&la.byUid!==H.uid)cgQueueFlight({fromUid:la.byUid,toType:"pile",count:1,isUno:false});
        }
      }else if(st.game==="gofish"){
        const la=st.lastAction;
        if(la&&la.ts&&la.ts!==(prevSt.lastAction?.ts||0)){
          const pl=CG_RANK_PLURAL[la.rank]||la.rank||"";
          if(la.type==="take"&&la.fromUid&&la.byUid){
            cgQueueFlight({fromUid:la.fromUid,toUid:la.byUid,count:+la.count||1,isUno:false});
            requestAnimationFrame(()=>ek2TriggerFx(la.book?"📚":"🤝",la.book?("BOOK OF "+(CG_RANK_PLURAL[la.book]||la.book)+"!"):("HANDED OVER ×"+la.count+" "+pl+"!"),cgName(la.fromUid)+" → "+cgName(la.byUid),la.book?"gold":"good"));
          }else if(la.type==="miss"&&la.targetUid){
            requestAnimationFrame(()=>ek2TriggerFx("🐟","GO FISH!",cgName(la.targetUid)+" had no "+pl,"ice"));
          }else if(la.type==="fish"&&la.byUid){
            cgQueueFlight({fromType:"deck",toUid:la.byUid,count:1,isUno:false});
            if(la.lucky)requestAnimationFrame(()=>ek2TriggerFx("🎉","LUCKY FISH!",cgName(la.byUid)+" drew a "+la.rank+" — goes again!","gold"));
          }
        }
      }else if(st.game==="uno"){
        const la=st.lastAction;
        if(la&&la.ts&&la.ts!==(prevSt.lastAction?.ts||0)){
          if(la.type==="draw"||la.type==="catch")cgQueueFlight({fromType:"deck",toUid:la.byUid,count:+la.count||1,isUno:true});
          else if(la.type==="play-hit"){
            if(la.byUid!==H.uid)cgQueueFlight({fromUid:la.byUid,toType:"pile",count:1,isUno:true});
            if(la.victimUid)cgQueueFlight({fromType:"deck",toUid:la.victimUid,count:+la.hitCount||2,isUno:true,delayMs:140});
          }else if(la.type==="play"&&la.byUid!==H.uid){
            cgQueueFlight({fromUid:la.byUid,toType:"pile",count:1,isUno:true});
          }
        }
      }
    }
    if(nextEvTs&&nextEvTs!==prevEvTs&&(st.phase==="playing"||st.phase==="finished")){
      const evType=st.lastEvent?.type||"",evTxt=String(st.lastEvent?.text||"");
      if(st.game==="uno"){
        const la=st.lastAction||{};
        const actSide=la.side||st.side||"light";
        const isPlayAct=la.type==="play"||la.type==="play-hit";
        const playedParsed=isPlayAct&&la.card?unoParse(la.card,actSide):null;
        const isPickingColor=Boolean(la.picking==="color"||st.subPhase==="pick-color");
        const chosenCol=isPickingColor?"":(la.color||"");
        const didFlip=Boolean(st.variant==="flip"&&((st.side&&prevSt.side&&st.side!==prevSt.side)||(st.flipSeq&&st.flipSeq!==prevSt.flipSeq)));
        if(didFlip){
          cgHand=unoSortCards(cgHand,st.side||"light");
          window.CHIF_SFX.play("unoFlip",st.side||"dark");
          const flipperNm=la.byUid?cgName(la.byUid):"FLIP!";
          requestAnimationFrame(()=>unoTriggerFlipTransition(st.side||"dark",flipperNm));
        }
        if(st.phase==="finished"||/WINS UNO/i.test(evTxt)){
          window.CHIF_SFX.play("unoWin");
          if(st.phase==="finished"&&typeof chifRewardFromCardTable==="function")chifRewardFromCardTable(code,st,cgPlayers,Boolean(cgHost||cgIsTvScreen()));
        }else if(didFlip){
          // Flip SFX already triggered above
        }else if(la.type==="shout"){
          window.CHIF_SFX.play("unoShout");
          const whoUid=la.byUid||"";
          const ord=Array.isArray(st.order)?st.order:cgIds();
          const pIdx=Math.max(0,ord.indexOf(whoUid));
          const whoName=cgName(whoUid);
          const whoPhoto=cgPlayers[whoUid]?.photo||"";
          const whoBg=UNO_AV_COLORS[pIdx%UNO_AV_COLORS.length];
          requestAnimationFrame(()=>unoTriggerShoutPopup(whoName,whoPhoto,(whoName[0]||"P").toUpperCase(),whoBg));
        }else if(/CAUGHT/i.test(evTxt)){
          window.CHIF_SFX.play("unoCatch");
        }else if(playedParsed&&playedParsed.v==="WDC"){
          window.CHIF_SFX.play("unoDrawColor");
        }else if(playedParsed&&playedParsed.v==="D5"){
          window.CHIF_SFX.play("unoDraw5");
        }else if(playedParsed&&playedParsed.v==="SA"){
          window.CHIF_SFX.play("unoSkipAll");
        }else if((playedParsed&&(playedParsed.v==="D4"||playedParsed.v==="WD2"))||/Wild \+4|Wild Draw \+2/i.test(evTxt)){
          window.CHIF_SFX.play("unoDraw4",+st.drawStack||4);
          if(chosenCol)setTimeout(()=>window.CHIF_SFX?.play("unoColor",chosenCol),200);
        }else if((playedParsed&&playedParsed.v==="WL")||/played Wild/i.test(evTxt)){
          window.CHIF_SFX.play("unoWild");
          if(chosenCol)setTimeout(()=>window.CHIF_SFX?.play("unoColor",chosenCol),110);
        }else if(/\+2|\+1|stacked cards/i.test(evTxt)){
          window.CHIF_SFX.play("unoDraw2");
        }else if(/skipped/i.test(evTxt)){
          window.CHIF_SFX.play("unoSkip");
        }else if(/reversed/i.test(evTxt)){
          window.CHIF_SFX.play("unoReverse");
        }else if(/7-SWAP|0-ROTATE/i.test(evTxt)){
          window.CHIF_SFX.play("unoSwap");
        }else if(/drew /i.test(evTxt)){
          window.CHIF_SFX.play("unoDraw");
        }else{
          window.CHIF_SFX.play("unoPlay");
        }
        if(st.phase==="playing"&&st.turnUid===H.uid&&prevSt.turnUid&&prevSt.turnUid!==H.uid){
          setTimeout(()=>{if(cgState.turnUid===H.uid&&cgState.phase==="playing")window.CHIF_SFX.play("unoTurn")},200);
        }
      }else if(st.phase==="playing"||st.phase==="finished"){
        if(st.phase==="finished"||/WINS|winner!/i.test(evTxt)){window.CHIF_SFX.play("unoWin");if(st.phase==="finished"&&typeof chifRewardFromCardTable==="function")chifRewardFromCardTable(code,st,cgPlayers,Boolean(cgHost||cgIsTvScreen()));}
        else if(/CHEAT|CAUGHT|LIAR/i.test(evTxt))window.CHIF_SFX.play("unoCatch");
        else if(st.game==="crazy8"&&/Wild 8/i.test(evTxt))window.CHIF_SFX.play("unoWild");
        else if(/drew a card|went fishing|Go Fish/i.test(evTxt))window.CHIF_SFX.play("unoDraw");
        else if(evType==="book"||/BLACKJACK/i.test(evTxt))window.CHIF_SFX.play("win");
        else if(evType==="bust"||/BUST/i.test(evTxt))window.CHIF_SFX.play("lose");
        else if(st.game==="blackjack"&&st.subPhase==="settled")window.CHIF_SFX.play("chip");
        else if(st.game==="blackjack"&&st.dealerStage==="flip"&&prevSt.dealerStage!=="flip")window.CHIF_SFX.play("cardFlip");
        else if(evType==="hit")window.CHIF_SFX.play("chip");
        else window.CHIF_SFX.play("unoPlay");
        if(st.phase==="playing"&&st.turnUid===H.uid&&prevSt.turnUid&&prevSt.turnUid!==H.uid&&(st.game==="crazy8"||st.game==="cheat"||st.game==="gofish")){
          setTimeout(()=>{if(cgState.turnUid===H.uid&&cgState.phase==="playing")window.CHIF_SFX.play("unoTurn")},250);
        }
      }
      {
        const la=st.lastAction||{};
        const fireFx=(ico,ti,su,tn)=>{
          requestAnimationFrame(()=>{
            if(cgIsTvScreen()||cgIsTvOnlyCtrl())tvTriggerSplash(ico,ti,su,tn);
            else cgTriggerActionFlare(ico,ti,su,tn);
          });
        };
        if(st.game==="uno"){
          const actSide=la.side||st.side||"light";
          const pp=(la.type==="play"||la.type==="play-hit")&&la.card?unoParse(la.card,actSide):null;
          const byNm=la.byUid?cgName(la.byUid):"";
          const isPickCol=Boolean(la.picking==="color"||st.subPhase==="pick-color");
          if(pp)requestAnimationFrame(()=>cgTriggerPileFlare(UNO_COLOR_META[la.color||st.activeColor]?.hex||"#ffd54a"));
          if(/CAUGHT/i.test(evTxt))fireFx("🚨","CAUGHT! +2",byNm,"fire");
          else if(pp&&pp.v==="D5")fireFx("💀","DRAW +"+(+st.drawStack||5)+"!",byNm,"fire");
          else if(pp&&pp.v==="SA")fireFx("⊘⊘","SKIP EVERYONE!",byNm+" goes again!","wild");
          else if(pp&&pp.v==="WDC")fireFx("🎨","WILD DRAW COLOR!",isPickCol?(byNm+" choosing color…"):(UNO_COLOR_META[la.color||st.activeColor]?.name||byNm),"wild");
          else if(pp&&pp.v==="WD2")fireFx("💥","WILD DRAW +"+(+st.drawStack||2)+"!",isPickCol?(byNm+" choosing color…"):(UNO_COLOR_META[la.color||st.activeColor]?.name||byNm),"wild");
          else if(pp&&pp.v==="D1")fireFx("⚡","DRAW +"+(+st.drawStack||1)+"!",byNm,"fire");
          else if(pp&&pp.v==="D4")fireFx("💥","WILD +"+(+st.drawStack||4)+"!",isPickCol?(byNm+" choosing color…"):(UNO_COLOR_META[la.color||st.activeColor]?.name||byNm),"wild");
          else if(pp&&pp.v==="D2")fireFx("⚡","DRAW +"+(+st.drawStack||2)+"!",byNm,"fire");
          else if(pp&&pp.v==="SK")fireFx("⊘","SKIPPED!",byNm,"ice");
          else if(pp&&pp.v==="RV")fireFx("⇄","REVERSE!",byNm+" · "+(+st.dir===-1?"↺ CCW":"↻ CW"),"gold");
          else if(pp&&pp.v==="WL")fireFx("🌈",isPickCol?"WILD CARD!":"WILD COLOR!",isPickCol?(byNm+" choosing color…"):(UNO_COLOR_META[la.color||st.activeColor]?.name||""),"wild");
          else if(/7-SWAP|0-ROTATE/i.test(evTxt))fireFx("🔀","HAND SWAP!",byNm,"wild");
        }else if(st.game==="crazy8"&&la.wild){
          const sn=CG_SUIT_NAMES[la.suit||st.activeSuit]||"";
          requestAnimationFrame(()=>cgTriggerPileFlare("#fde047"));
          fireFx("🎱","WILD 8!",(CG_SUIT_MAP[la.suit||st.activeSuit]?.s||"")+" "+sn,"wild");
        }else if(st.game==="crazy8"&&la.type==="play"){
          requestAnimationFrame(()=>cgTriggerPileFlare("#38bdf8"));
        }else if(st.game==="cheat"&&st.lastReveal&&st.lastReveal.ts&&st.lastReveal.ts!==(prevSt.lastReveal?.ts||0)){
          const rev=st.lastReveal;
          fireFx(rev.wasCheat?"🤥":"😇",rev.wasCheat?"CHEAT CAUGHT!":"HONEST PLAY!",(rev.wasCheat?cgName(rev.accusedUid):cgName(rev.callerUid))+" takes +"+rev.pilePicked+" cards",rev.wasCheat?"fire":"good");
        }else if(st.game==="gofish"&&evType==="book"){
          fireFx("📚","BOOK!",evTxt.slice(0,44),"gold");
        }else if(st.game==="blackjack"&&(/BLACKJACK/i.test(evTxt)||/busted/i.test(evTxt))){
          fireFx(/BLACKJACK/i.test(evTxt)?"★":"💥",/BLACKJACK/i.test(evTxt)?"BLACKJACK 21!":"DEALER BUST!",evTxt.slice(0,48),/BLACKJACK/i.test(evTxt)?"gold":"good");
        }
      }
    }
    cgState=st;
    if(st.game)cgMode=st.game;
    if(st.phase==="closed"){remove(ref(db,"rooms/"+code+"/players/"+H.uid)).catch(()=>{}).finally(()=>{if(cgRoom===code)cgMain()});return}
    if(st.phase==="waiting"){cgStopDealAnim();bjStopDealerTimer();if(typeof cgStopAuthTimer==="function")cgStopAuthTimer();cgScoreOpen=false;cgSelRank="";cgSelTarget="";cgPrevHand=[];bjPrevCards=[];cgLastDealId=-1;cgScreen="lobby"}
    else if(st.phase==="finished"){cgStopDealAnim();bjStopDealerTimer();if(typeof cgStopAuthTimer==="function")cgStopAuthTimer();cgScoreOpen=false;cgScreen="finished"}
    else{
      cgScreen="game";
      const dId=+st.dealId||0;
      if(dId&&dId!==cgLastDealId){
        const freshDeal=(+st.actionSeq||1)===1&&st.subPhase!=="settled";
        if(freshDeal){
          cgSelCard="";cgSelCards=[];cgSelClaimRank="";cgLastChSeq=-1;unoWildPick=null;unoSwapPick=null;
          if(st.game==="blackjack"){
            const nSeats=(Array.isArray(st.order)?st.order.length:cgIds().length)+1;
            bjPrevCards=Array.isArray(st.hands?.[H.uid])?[...st.hands[H.uid]]:[];
            cgStartDealAnim(dId,nSeats*2,245);
          }else if(st.game==="cheat"){
            cgStartDealAnim(dId,8,200);
          }else{
            const maxCnt=Math.max(5,...Object.values(st.counts||{}).map(n=>+n||0));
            cgStartDealAnim(dId,maxCnt,215);
          }
        }else{
          cgLastDealId=dId;
          cgStopDealAnim();
          if(st.game==="blackjack")bjPrevCards=Array.isArray(st.hands?.[H.uid])?[...st.hands[H.uid]]:[];
        }
      }else if(st.game==="blackjack"){
        const curMine=Array.isArray(st.hands?.[H.uid])?st.hands[H.uid]:[];
        if(curMine.length>bjPrevCards.length&&cgDealStep>=cgDealTotal){
          const added=[];
          for(let i=bjPrevCards.length;i<curMine.length;i++)added.push(curMine[i]+":"+i);
          cgMarkFresh(added);
        }
        bjPrevCards=[...curMine];
      }
      if((+st.actionSeq||0)!==(+prevSt.actionSeq||0)){cgBusy=false;cgStopAuthTimer()}
      cgScheduleAuthority();
    }
    if(cgIsTvScreen())cgRender();else queueDraw("cg",cgRender);
  },e=>{cgSyncErr=true;cgErr="Game sync failed: "+e.message;queueDraw("cg",cgRender)}));
}
async function cgCreate(){
  if(!H.uid)throw Error("Firebase is still signing in.");
  let p=await getProfile(),code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
  cgRoom=code;cgHost=true;
  const autoTv=typeof chifIsTvDevice==="function"&&chifIsTvDevice();
  cgMeta={hostUid:H.uid,gameType:"cards",cardGame:cgMode||"gofish",bjStake:50,unoVariant:unoNormVariant(unoCfg.variant),unoFlipShowPhones:unoCfg.flipShowPhones!==false,unoStack:true,unoDrawUntil:false,unoSevenZero:false,tvUid:autoTv?H.uid:"",tvFocus:"tv-only",tvPreset:"ring"};
  await set(ref(db,"rooms/"+code+"/meta"),cgMeta);
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  await set(ref(db,"rooms/"+code+"/cgState"),{hostUid:H.uid,game:cgMode||"gofish",phase:"waiting",actionSeq:0});
  saveSession("cards",code,true,p);
  await cgSync(code,true);
}
async function cgJoin(){
  const code=(document.getElementById("cg-code")?.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"cards");
  let p=await getProfile();
  if(code.length!==7)throw Error("Enter the 7-character room code.");
  let m=await get(ref(db,"rooms/"+code+"/meta"));
  if(!m.exists()||m.val()?.gameType!=="cards")throw Error("That Card Table room was not found.");
  cgRoom=code;cgMode=m.val()?.cardGame||"gofish";
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  let st;
  try{st=await get(ref(db,"rooms/"+code+"/cgState"))}catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));cgRoom="";throw e}
  if(st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));cgRoom="";throw Error("This card game has already started.")}
  cgHost=false;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("cards",code,false,p);
  await cgSync(code,false);
}
async function cgEndGame(){
  if(!cgHost)throw Error("Only the host can end the game.");bjStopDealerTimer();
  if(cgState?.game==="uno"||cgState?.game==="crazy8"||cgState?.game==="cheat"){
    const ord=(Array.isArray(cgState.order)?cgState.order:cgIds()).filter(id=>cgPlayers[id]);
    const fin=Array.isArray(cgState.finishOrder)?cgState.finishOrder.filter(id=>ord.includes(id)):[];
    const rem=ord.filter(id=>!fin.includes(id)).sort((a,b)=>(+cgState.counts?.[a]||0)-(+cgState.counts?.[b]||0));
    const fullFin=[...fin,...rem];const wUid=fullFin[0]||cgState.winnerUid||"";
    const wt=+cgState.winningTeam||(cgState.teams&&wUid?trTeamNumOf(wUid,cgState.teams):0);
    await update(cgR("cgState"),{phase:"finished",subPhase:"done",finishOrder:fullFin,winnerUid:wUid,winningTeam:wt});return;
  }
  await update(cgR("cgState"),{phase:"finished",subPhase:"done"});
}
async function cgReturnLobby(){
  if(!cgHost)throw Error("Only the host can return everyone to the lobby.");
  bjStopDealerTimer();
  await Promise.all([remove(cgR("cgDeck")),remove(cgR("cgHands")),remove(cgR("cgAction"))]);
  await set(cgR("cgState"),{hostUid:H.uid,game:cgMode||"gofish",phase:"waiting",actionSeq:0});
}
async function cgLeave(){
  if(cgRoom){
    bjStopDealerTimer();
    if(cgHost)await update(cgR("cgState"),{phase:"closed"});
    stopPresence();
    await remove(ref(db,"rooms/"+cgRoom+"/players/"+H.uid));
  }
  cgMain();
}
CHIF.input.onClick(["data-cg", "data-cghome"],async e=>{
  let home=e.target.closest("[data-cghome]");
  if(home){e.preventDefault();e.stopImmediatePropagation();cgScreen="hub";cgErr="";cgRender();return}
  let x=e.target.closest("[data-cg]");
  if(!x)return;
  e.preventDefault();e.stopImmediatePropagation();
  let a=x.dataset.cg;cgErr="";
  try{
    if(a==="main"){if(cgRoom&&!(await CHIF.ui.confirm(cgHost?"Leave and close this card table for everyone?":"Leave this card table?")))return;await cgLeave();return}
    if(a==="back"){
      if(cgScreen==="create"||cgScreen==="join"){cgScreen=cgMode==="uno"?"uno-on-start":"start";cgRender();return}
      if(cgScreen==="uno-on-start"||cgScreen==="uno-off-setup"){unoStopAiTimer();cgScreen="start";cgRender();return}
      if(cgScreen==="uno-off-game"||cgScreen==="uno-off-over"){
        if(cgScreen==="uno-off-game"&&!(await CHIF.ui.confirm("Leave this UNO match and go back to setup?")))return;
        unoStopAiTimer();if(H.fsActive)fsExit(true);document.body.classList.remove("uno-wide","tv-screen-on","tv-ctrl-on","tv-ctrl-land");document.documentElement.classList.remove("tv-ctrl-land-html");cgScoreOpen=false;unoWildPick=null;unoSwapPick=null;cgScreen="uno-off-setup";cgRender();return;
      }
      if(cgScreen==="start"){cgMain();return}
      if(cgRoom){if((await CHIF.ui.confirm(cgHost?"Leave and close this card table for everyone?":"Leave this card table?")))await cgLeave();return}
      cgMain();return;
    }
    if(a==="mode"){if(x.dataset.v==="blackjack"){CHIF.loader.open("casino","blackjack");return}if(x.dataset.v==="pokemontcg"){CHIF.loader.open("pokemontcg");return}if(x.dataset.v==="flip7"){CHIF.loader.open("flip7");return}if(["explodingkittens","jokinghazard","cah","imnotdrunk"].includes(x.dataset.v)){CHIF.loader.open(x.dataset.v);return}cgMode=x.dataset.v||"gofish";cgScreen="start";cgRender();return}
    if(a==="hostform"){H.resetInlineProfile();cgScreen="create";cgRender();return}
    if(a==="joinform"){H.resetInlineProfile();cgJoinCode="";cgScreen="join";cgRender();return}
    if(a==="make"){await cgCreate();return}
    if(a==="join"){await cgJoin();return}
    if(a==="bj-stake"){if(cgHost&&cgRoom)await update(cgR("meta"),{bjStake:+x.dataset.v||50});return}
    if(a==="start"){await cgDealGame();return}
    if(a==="bj-next"){await bjDealHand(false);return}
    if(a==="bj-hit"){await bjSendAction("hit");return}
    if(a==="bj-stand"){await bjSendAction("stand");return}
    if(a==="bj-double"){await bjSendAction("double");return}
    if(a==="c8-pick"){if(cgState.turnUid===H.uid){const v=x.dataset.v||"";cgSelCard=cgSelCard===v?"":v;cgRender()}return}
    if(a==="c8-play"){if(cgSelCard)await c8SendPlay(cgSelCard,"");return}
    if(a==="c8-wildsuit"){if(cgSelCard)await c8SendPlay(cgSelCard,x.dataset.v||"S");return}
    if(a==="c8-draw"){await c8SendSimple("c8-draw");return}
    if(a==="c8-pass"){await c8SendSimple("c8-pass");return}
    if(a==="c8-again"){await c8DealGame(false);return}
    if(a==="ch-toggle"){
      if(cgState.turnUid===H.uid&&cgState.subPhase==="play"){
        const v=x.dataset.v||"";
        if(cgSelCards.includes(v))cgSelCards=cgSelCards.filter(c=>c!==v);
        else if(cgSelCards.length<4)cgSelCards=[...cgSelCards,v];
        cgRender();
      }
      return;
    }
    if(a==="ch-rank"){if(cgState.turnUid===H.uid&&cgState.subPhase==="play"&&!cgState.mustPlayExact){const v=x.dataset.v||"";if(chAllowedRanks(cgState.targetRankIdx,false).includes(v)){cgSelClaimRank=v;cgRender()}}return}
    if(a==="ch-clear"){cgSelCards=[];cgRender();return}
    if(a==="ch-play"){await chSendPlay();return}
    if(a==="ch-call"){await chSendSpecial("cheat-call");return}
    if(a==="ch-accept"){await chSendSpecial("cheat-accept");return}
    if(a==="ch-again"){await chDealGame(false);return}
    if(a==="uno-set-ver"){unoCfg.variant=unoNormVariant(x.dataset.v);unoSaveCfg();cgRender();return}
    if(a==="uno-lobby-ver"){if(cgHost&&cgRoom){const v=unoNormVariant(x.dataset.v);unoCfg.variant=v;unoSaveCfg();await update(cgR("meta"),{unoVariant:v})}return}
    if(a==="uno-flip-peek"){unoFlipPeekOpen=true;unoFlipPeekTarget=String(x.dataset.v||"");cgRender();return}
    if(a==="uno-flip-peek-close"){if(x.classList.contains("idg-modal")&&e.target!==x)return;unoFlipPeekOpen=false;unoFlipPeekTarget="";cgRender();return}
    if(a==="uno-bgm-toggle"){if(window.CHIF_BGM)window.CHIF_BGM.toggle();cgRender();return}
    if(a==="uno-phone-backs-toggle"){unoCfg.flipShowPhones=!(unoCfg.flipShowPhones!==false);unoSaveCfg();cgRender();return}
    if(a==="uno-open-ai"){unoCfg.mode="ai";unoSaveCfg();cgScreen="uno-off-setup";cgRender();return}
    if(a==="uno-open-pass"){
      unoCfg.mode="pass";
      if(!unoCfg.players[0]&&H.savedProfile?.name)unoCfg.players[0]=H.savedProfile.name;
      unoSaveCfg();cgScreen="uno-off-setup";cgRender();return;
    }
    if(a==="uno-open-online"){cgScreen="uno-on-start";cgRender();return}
    if(a==="uno-bot-cnt"){unoCfg.bots=Math.max(1,Math.min(5,+x.dataset.v||3));unoSaveCfg();cgRender();return}
    if(a==="uno-off-deck"){
      const v=String(x.dataset.v||"auto");
      if(["auto","1","2","chaos"].includes(v)){unoCfg.deckMode=v;unoSaveCfg();cgRender()}
      return;
    }
    if(a==="uno-off-up"||a==="uno-off-dn"){
      const i=+x.dataset.i,j=a==="uno-off-up"?i-1:i+1;
      if(i>=0&&j>=0&&i<unoCfg.players.length&&j<unoCfg.players.length){
        [unoCfg.players[i],unoCfg.players[j]]=[unoCfg.players[j],unoCfg.players[i]];
        unoSaveCfg();cgRender();
      }
      return;
    }
    if(a==="uno-off-rule"){
      const k=x.dataset.v;
      if(k==="stack"||k==="drawUntil"||k==="sevenZero"||k==="flipShowPhones"){unoCfg[k]=k==="flipShowPhones"?!(unoCfg.flipShowPhones!==false):!unoCfg[k];unoSaveCfg();cgRender()}
      return;
    }
    if(a==="uno-add-p"){if(unoCfg.players.length<8){unoCfg.players.push("Player "+(unoCfg.players.length+1));unoSaveCfg();cgRender()}return}
    if(a==="uno-del-p"){const i=+x.dataset.i;if(unoCfg.players.length>2&&i>=0&&i<unoCfg.players.length){unoCfg.players.splice(i,1);unoSaveCfg();cgRender()}return}
    if(a==="uno-squad"){unoCfg.players=["Sohrab","Ethan","Hannah","Owain"];unoSaveCfg();cgRender();return}
    if(a==="uno-off-start"){unoStartOffline(true);return}
    if(a==="uno-off-nextround"){unoStartOffline(false);return}
    if(a==="uno-pass-reveal"){if(unoOff){unoOff.handoff=false;if(window.CHIF_SFX)window.CHIF_SFX.play("cardFlip");cgRender()}return}
    if(a==="uno-rule"){
      if(cgHost&&cgRoom){
        const k=x.dataset.v;
        if(k==="unoStack"||k==="unoDrawUntil"||k==="unoSevenZero"||k==="unoPlayToFinish"||k==="unoFlipShowPhones"){
          const cur=(k==="unoStack"||k==="unoFlipShowPhones")?(cgMeta[k]!==false):(k==="unoPlayToFinish"?Boolean(cgMeta.unoPlayToFinish||(cgMeta.trMatch?.type==="4p"&&cgMeta.unoPlayToFinish!==false)):!!cgMeta[k]);
          await update(cgR("meta"),{[k]:!cur});
        }
      }
      return;
    }
    if(a==="uno-deck"){
      if(cgHost&&cgRoom){
        const v=String(x.dataset.v||"auto");
        if(["auto","1","2","chaos"].includes(v))await update(cgR("meta"),{unoDeckMode:v});
      }
      return;
    }
    if(a==="tv-set"){
      if(cgHost&&cgRoom){
        const v=String(x.dataset.v||"");
        const nextFocus=cgMeta.tvFocus||"tv-only";
        await update(cgR("meta"),{tvUid:v,tvFocus:nextFocus});
        if(typeof catShowToast==="function")catShowToast(v?("📺 TV Screen assigned: "+cgName(v)):"📺 TV Screen turned off");
      }
      return;
    }
    if(a==="tv-focus"){
      if(cgCanManage()&&cgRoom){
        const v=x.dataset.v==="both"?"both":"tv-only";
        await update(cgR("meta"),{tvFocus:v});
      }
      return;
    }
    if(a==="tv-preset"){
      if(cgHost&&cgRoom){
        const v=(x.dataset.v==="u"||x.dataset.v==="split")?x.dataset.v:"ring";
        await update(cgR("meta"),{tvPreset:v,tvSides:null});
      }
      return;
    }
    if(a==="tv-rotate"){
      if(cgHost&&cgRoom){
        const cur=unoOrderedIds();
        if(cur.length>1){cur.push(cur.shift());await update(cgR("meta"),{unoSeatOrder:cur})}
      }
      return;
    }
    if(a==="tv-side"){
      if(cgHost&&cgRoom){
        const pid=x.dataset.ekId||"",side=x.dataset.v||"bottom";
        if(pid&&["top","right","bottom","left"].includes(side)){
          const next={...(cgMeta.tvSides||{}),[pid]:side};
          await update(cgR("meta"),{tvSides:next});
        }
      }
      return;
    }
    if(a==="uno-seat-up"||a==="uno-seat-dn"){
      if(cgHost&&cgRoom){
        const cur=unoOrderedIds();
        const i=+x.dataset.i,j=a==="uno-seat-up"?i-1:i+1;
        if(i>=0&&j>=0&&i<cur.length&&j<cur.length){
          [cur[i],cur[j]]=[cur[j],cur[i]];
          await update(cgR("meta"),{unoSeatOrder:cur});
        }
      }
      return;
    }
    if(a==="uno-seat-shuffle"){
      if(cgHost&&cgRoom){
        const cur=unoOrderedIds();
        for(let i=cur.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[cur[i],cur[j]]=[cur[j],cur[i]]}
        await update(cgR("meta"),{unoSeatOrder:cur});
      }
      return;
    }
    if(a==="uno-play"){
      const cid=x.dataset.v||"";
      if(cgScreen==="uno-off-game")unoOffTryPlay(cid);
      else await unoOnlineTryPlay(cid);
      return;
    }
    if(a==="uno-color"){
      if(window.CHIF_SFX)window.CHIF_SFX.unlockAudio();
      const col=x.dataset.v||"R";
      if(cgScreen!=="uno-off-game"&&cgState.pendingPick&&cgState.pendingPick.byUid===H.uid){
        await unoOnlineSendAction({type:"uno-finish-pick",color:col});
        return;
      }
      const cid=unoWildPick?.cardId||"";
      unoWildPick=null;
      if(cid){
        if(cgScreen==="uno-off-game")unoOffPlayCard(cid,col,"");
        else await unoOnlineSendAction({type:"uno-play",cardId:cid,color:col});
      }else cgRender();
      return;
    }
    if(a==="uno-swap"){
      const tgt=x.dataset.v||"";
      if(cgScreen!=="uno-off-game"&&cgState.pendingPick&&cgState.pendingPick.byUid===H.uid&&tgt){
        await unoOnlineSendAction({type:"uno-finish-pick",targetUid:tgt});
        return;
      }
      const cid=unoSwapPick?.cardId||"";
      unoSwapPick=null;
      if(cid&&tgt){
        if(cgScreen==="uno-off-game")unoOffPlayCard(cid,"",tgt);
        else await unoOnlineSendAction({type:"uno-play",cardId:cid,targetUid:tgt});
      }else cgRender();
      return;
    }
    if(a==="uno-cancel-pick"){if(x.classList.contains("idg-modal")&&e.target!==x)return;unoWildPick=null;unoSwapPick=null;cgRender();return}
    if(a==="uno-draw"){
      if(cgScreen==="uno-off-game")unoOffDraw();
      else await unoOnlineSendAction({type:"uno-draw"});
      return;
    }
    if(a==="uno-play-drawn"){
      if(cgScreen==="uno-off-game"){
        const cid=unoOff?.pendingCardId||"";
        if(cid)unoOffTryPlay(cid);
      }else{
        const cid=cgState.pendingCardId||"";
        if(cid)await unoOnlineTryPlay(cid);
      }
      return;
    }
    if(a==="uno-keep-drawn"){
      if(cgScreen==="uno-off-game")unoOffKeepDrawn();
      else await unoOnlineSendAction({type:"uno-keep"});
      return;
    }
    if(a==="uno-shout"){
      if(window.CHIF_SFX)window.CHIF_SFX.unlockAudio();
      if(cgScreen==="uno-off-game")unoOffShout();
      else await unoOnlineSendAction({type:"uno-shout"});
      return;
    }
    if(a==="uno-catch"){
      const tgt=x.dataset.v||"";
      if(cgScreen==="uno-off-game")unoOffCatch(tgt);
      else await unoOnlineSendAction({type:"uno-catch",targetUid:tgt});
      return;
    }
    if(a==="uno-again"){await unoOnlineDeal(false);return}
    if(a==="pickrank"){if(cgState.turnUid===H.uid&&cgState.subPhase==="ask"){cgSelRank=cgSelRank===x.dataset.v?"":x.dataset.v;cgRender()}return}
    if(a==="pickopp"){if(cgState.turnUid===H.uid&&cgState.subPhase==="ask"){cgSelTarget=x.dataset.v||"";cgRender()}return}
    if(a==="ask"){await cgSendAsk();return}
    if(a==="gofish"){await cgSendDraw();return}
    if(a==="gf-respond"){await cgSendGoFishRespond();return}
    if(a==="scores"){cgScoreOpen=true;cgRender();return}
    if(a==="scores-close"){if(e.target===x){cgScoreOpen=false;cgRender()}return}
    if(a==="endgame"){if((await CHIF.ui.confirm("End the card game now and show the results?")))await cgEndGame();return}
    if(a==="returnlobby"){await cgReturnLobby();return}
    if(a==="close"){if(cgHost&&(await CHIF.ui.confirm("Close this room for everyone?")))await cgLeave();return}
    if(a==="leave"){if(!cgRoom||(await CHIF.ui.confirm(cgHost?"Leave and close this room for everyone?":"Leave this room?")))await cgLeave();return}
  }catch(q){
    cgErr=q.message||"Card game could not be updated.";
    cgRender();
  }
},true);
CHIF.input.onInput(["#cg-code", "data-uno-p"],e=>{
  if(e.target.id==="cg-code"&&cgScreen==="join")cgJoinCode=e.target.value;
  const up=e.target.closest("[data-uno-p]");
  if(up){
    const idx=+up.dataset.unoP;
    if(idx>=0&&idx<unoCfg.players.length){unoCfg.players[idx]=up.value;unoSaveCfg()}
  }
},true);



// ============================================================================
// UNO — FULL 108-CARD ENGINE (OFFLINE VS SMART AI, PASS & PLAY, ONLINE)
// ============================================================================
const UNO_CFG_KEY="chif_uno_cfg_v1";
const UNO_COLORS=["R","Y","G","B"];
const UNO_DARK_COLORS=["P","T","O","V"];
const UNO_COLOR_META={
  R:{name:"Red",hex:"#ef4444"},
  Y:{name:"Yellow",hex:"#facc15"},
  G:{name:"Green",hex:"#22c55e"},
  B:{name:"Blue",hex:"#3b82f6"},
  P:{name:"Pink",hex:"#ec4899"},
  T:{name:"Teal",hex:"#14b8a6"},
  O:{name:"Orange",hex:"#f97316"},
  V:{name:"Purple",hex:"#a855f7"}
};
const UNO_VAL_ORDER={"0":0,"1":1,"2":2,"3":3,"4":4,"5":5,"6":6,"7":7,"8":8,"9":9,"D1":10,"SK":11,"RV":12,"FL":13,"D2":14,"D5":15,"SA":16,"WL":17,"WD2":18,"D4":19,"WDC":20};
/* UNO_AV_COLORS provided via H */
const UNO_BOT_NAMES=["Milo 🤖","Nova 🤖","Ziggy 🤖","Koda 🤖","Rex 🤖"];

function unoColorsForSide(side){return side==="dark"?UNO_DARK_COLORS:UNO_COLORS}
function unoNormVariant(v){return v==="flip"?"flip":"classic"}

function unoLoadCfg(){
  const def={variant:"classic",mode:"ai",bots:3,players:["Player 1","Player 2","Player 3"],stack:true,drawUntil:false,sevenZero:false,deckMode:"auto",flipShowPhones:true};
  try{
    const raw=JSON.parse(localStorage.getItem(UNO_CFG_KEY)||"null");
    if(raw&&typeof raw==="object"){
      const dm=["auto","1","2","chaos"].includes(String(raw.deckMode||""))?String(raw.deckMode):"auto";
      return {
        variant:raw.variant==="flip"?"flip":"classic",
        mode:raw.mode==="pass"?"pass":"ai",
        bots:Math.max(1,Math.min(5,+raw.bots||3)),
        players:Array.isArray(raw.players)&&raw.players.length>=2?raw.players.slice(0,8).map(s=>String(s||"").slice(0,18)):def.players,
        stack:raw.stack!==false,
        drawUntil:!!raw.drawUntil,
        sevenZero:!!raw.sevenZero,
        deckMode:dm,
        flipShowPhones:raw.flipShowPhones!==false
      };
    }
  }catch(_){}
  return def;
}
let unoCfg=unoLoadCfg();
function unoSaveCfg(){try{localStorage.setItem(UNO_CFG_KEY,JSON.stringify(unoCfg))}catch(_){}}

let unoOff=null,unoAiTimer=null,unoWildPick=null,unoSwapPick=null;
let unoShoutPopTimer=null,unoFlipBannerTimer=null,unoFlipAnimUntil=0,unoFlipPeekOpen=false,unoFlipPeekTarget="";
function unoClearFlipBanner(){
  if(unoFlipBannerTimer){clearTimeout(unoFlipBannerTimer);unoFlipBannerTimer=null}
  const ex=document.body.querySelector(".uf-flip-layer");
  if(ex)ex.remove();
}
function unoTriggerFlipTransition(toSide,byName){
  unoClearFlipBanner();
  unoFlipAnimUntil=Date.now()+1150;
  const tbl=cgActiveTableEl();
  if(tbl){
    tbl.classList.remove("uf-flipping");
    void tbl.offsetWidth;
    tbl.classList.add("uf-flipping");
    setTimeout(()=>{if(tbl&&tbl.classList)tbl.classList.remove("uf-flipping")},1150);
  }
  const r=tbl?tbl.getBoundingClientRect():null;
  const layer=document.createElement("div");
  layer.className="uf-flip-layer";
  if(r&&r.width>40&&r.height>40){
    layer.style.left=r.left+"px";layer.style.top=r.top+"px";layer.style.width=r.width+"px";layer.style.height=r.height+"px";
  }else layer.style.inset="0";
  const rot=cgIsRotatedFs()?"90deg":"0deg";
  const isDark=(toSide==="dark");
  const fwCol=isDark?"#c084fc":"#fde047";
  layer.innerHTML='<div class="uf-flip-stage" style="--urot:'+rot+';--fw-c:'+fwCol+'">'
    +'<div class="uf-flip-wave"></div><div class="uf-flip-wave w2"></div>'
    +'<div class="uf-flip-pill '+(isDark?'to-dark':'to-light')+'">'+(isDark?'🌙 DARK SIDE!':'☀️ LIGHT SIDE!')+'</div>'
    +'<div class="uf-flip-sub">'+cgEsc((byName||'FLIP!')+' flipped every card & the deck!')+'</div>'
    +'</div>';
  document.body.appendChild(layer);
  unoFlipBannerTimer=setTimeout(()=>{layer.remove();unoFlipBannerTimer=null},2050);
  if(window.CHIF_BGM)window.CHIF_BGM.setMood(isDark?"flip-dark":"flip-light");
}
function unoVersionPickerHtml(curVariant,actName,canEdit=true){
  const v=unoNormVariant(curVariant);
  const art=window.CHIF_ART;
  const cImg=art&&art.isReady("uno")?art.imgHtml("uno","","Classic UNO"):'<div style="display:grid;place-items:center;height:100%;font-size:24px">🟥</div>';
  const fImg=art&&art.isReady("unoflip")?art.imgHtml("unoflip","","UNO Flip"):'<div style="display:grid;place-items:center;height:100%;font-size:24px">🟣</div>';
  const dis=canEdit?'':' disabled';
  return '<div class="uno-ver-grid">'
    +'<button type="button" class="uno-ver-card v-classic'+(v==="classic"?' on':'')+'" data-cg="'+actName+'" data-v="classic"'+dis+'>'
      +'<span class="uno-ver-badge">'+(v==="classic"?'✓ ACTIVE':'CLASSIC')+'</span>'
      +'<div class="uno-ver-top"><div class="uno-ver-art">'+cImg+'</div><div><div class="uno-ver-title">Classic UNO</div><div class="uno-ver-sub">108-card original deck</div></div></div>'
      +'<div class="uno-ver-pills"><span class="uno-ver-pill">🟥🟨🟩🟦</span><span class="uno-ver-pill">+2 / +4</span><span class="uno-ver-pill">7-0 Swap</span></div>'
    +'</button>'
    +'<button type="button" class="uno-ver-card v-flip'+(v==="flip"?' on':'')+'" data-cg="'+actName+'" data-v="flip"'+dis+'>'
      +'<span class="uno-ver-badge">'+(v==="flip"?'✓ ACTIVE':'NEW!')+'</span>'
      +'<div class="uno-ver-top"><div class="uno-ver-art">'+fImg+'</div><div><div class="uno-ver-title">UNO FLIP!</div><div class="uno-ver-sub">112 double-sided cards</div></div></div>'
      +'<div class="uno-ver-pills"><span class="uno-ver-pill">☀️ Shiny Day</span><span class="uno-ver-pill">🌙 Purple Night</span><span class="uno-ver-pill">+5 · Skip All</span></div>'
    +'</button>'
  +'</div>';
}
function unoClearShoutPopup(){
  if(unoShoutPopTimer){clearTimeout(unoShoutPopTimer);unoShoutPopTimer=null}
  const ex=document.body.querySelector(".uno-shout-layer");
  if(ex)ex.remove();
}
function unoTriggerShoutPopup(name,photo,init,bg){
  unoClearShoutPopup();
  const tbl=cgActiveTableEl();
  const r=tbl?tbl.getBoundingClientRect():null;
  const layer=document.createElement("div");
  layer.className="uno-shout-layer";
  if(r&&r.width>40&&r.height>40){
    layer.style.left=r.left+"px";
    layer.style.top=r.top+"px";
    layer.style.width=r.width+"px";
    layer.style.height=r.height+"px";
  }else{
    layer.style.inset="0";
  }
  const rot=cgIsRotatedFs()?"90deg":"0deg";
  const safeName=cgEsc(name||"Player");
  const safeInit=cgEsc((init||(name||"P")[0]||"P").toUpperCase());
  const avHtml=photo
    ?('<span class="uno-shout-who-av"><img src="'+cgEsc(photo)+'" alt=""></span>')
    :('<span class="uno-shout-who-av" style="background:'+(bg||'#ffd54a')+'">'+safeInit+'</span>');
  layer.innerHTML='<div class="uno-shout-stage" style="--urot:'+rot+'">'
    +'<div class="uno-shout-ring"></div>'
    +'<div class="uno-shout-ring r2"></div>'
    +'<div class="uno-shout-emblem">'
      +'<span class="uno-shout-spark s1">✦</span>'
      +'<span class="uno-shout-spark s2">★</span>'
      +'<span class="uno-shout-spark s3">★</span>'
      +'<span class="uno-shout-spark s4">✦</span>'
      +'<span class="uno-shout-word">UNO!</span>'
    +'</div>'
    +'<div class="uno-shout-who">'+avHtml+'<span>'+safeName+' called UNO!</span></div>'
    +'</div>';
  document.body.appendChild(layer);
  unoShoutPopTimer=setTimeout(()=>{
    layer.remove();
    unoShoutPopTimer=null;
  },1820);
}
function unoStopAiTimer(){if(unoAiTimer){clearTimeout(unoAiTimer);unoAiTimer=null}}

function unoDeckSummary(deckMode,playerCount,variant="classic"){
  const isFlip=(unoNormVariant(variant)==="flip");
  const baseSize=isFlip?112:108;
  const m=["auto","1","2","chaos"].includes(String(deckMode||""))?String(deckMode):"auto";
  const copies=m==="1"?1:(m==="2"?2:(playerCount>12?4:(playerCount>8?3:(playerCount>4?2:1))));
  const extraActions=m==="chaos"?(isFlip?36:40):0;
  const total=copies*baseSize+extraActions;
  const label=(isFlip?"UNO Flip · ":"")+(m==="chaos"?("Chaos · "+total+" cards"):(copies+" "+(copies===1?"Deck":"Decks")+" · "+total+" cards"));
  return {mode:m,copies,extraActions,total,label,isFlip};
}
function unoBuildDeck(deckMode="auto",playerCount=4,variant="classic"){
  const info=unoDeckSummary(deckMode,playerCount,variant);
  const d=[];
  let uidCounter=1;
  if(info.isFlip){
    const lightPool=[],darkPool=[];
    for(let copy=0;copy<info.copies;copy++){
      for(const c of UNO_COLORS){
        for(let n=1;n<=9;n++){lightPool.push(c+"_"+n);lightPool.push(c+"_"+n)}
        for(const a of ["D1","SK","RV","FL"]){lightPool.push(c+"_"+a);lightPool.push(c+"_"+a)}
      }
      for(let k=0;k<4;k++){lightPool.push("W_WL");lightPool.push("W_WD2")}
      for(const c of UNO_DARK_COLORS){
        for(let n=1;n<=9;n++){darkPool.push(c+"_"+n);darkPool.push(c+"_"+n)}
        for(const a of ["D5","SA","RV","FL"]){darkPool.push(c+"_"+a);darkPool.push(c+"_"+a)}
      }
      for(let k=0;k<4;k++){darkPool.push("W_WL");darkPool.push("W_WDC")}
    }
    if(info.extraActions>0){
      for(const c of UNO_COLORS){for(const a of ["D1","SK","RV","FL"]){lightPool.push(c+"_"+a);lightPool.push(c+"_"+a)}}
      for(let k=0;k<2;k++){lightPool.push("W_WL");lightPool.push("W_WD2")}
      for(const c of UNO_DARK_COLORS){for(const a of ["D5","SA","RV","FL"]){darkPool.push(c+"_"+a);darkPool.push(c+"_"+a)}}
      for(let k=0;k<2;k++){darkPool.push("W_WL");darkPool.push("W_WDC")}
    }
    const shuf=arr=>{for(let i=arr.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[arr[i],arr[j]]=[arr[j],arr[i]]}};
    shuf(lightPool);shuf(darkPool);
    const len=Math.min(lightPool.length,darkPool.length);
    for(let i=0;i<len;i++)d.push(lightPool[i]+"|"+darkPool[i]+"#"+(uidCounter++));
    shuf(d);
    return d;
  }
  const pushCard=(c,v)=>{d.push(c+"_"+v+"_"+(uidCounter++))};
  for(let copy=0;copy<info.copies;copy++){
    for(const c of UNO_COLORS){
      pushCard(c,"0");
      for(let n=1;n<=9;n++){pushCard(c,String(n));pushCard(c,String(n))}
      for(const a of ["SK","RV","D2"]){pushCard(c,a);pushCard(c,a)}
    }
    for(let k=0;k<4;k++){pushCard("W","WL");pushCard("W","D4")}
  }
  if(info.extraActions>0){
    for(const c of UNO_COLORS){
      for(const a of ["SK","RV","D2"]){pushCard(c,a);pushCard(c,a)}
    }
    for(let k=0;k<8;k++){pushCard("W","WL");pushCard("W","D4")}
  }
  for(let i=d.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[d[i],d[j]]=[d[j],d[i]]}
  return d;
}
function unoOrderedIds(){
  const joined=cgIds();
  const joinedSet=new Set(joined);
  const saved=Array.isArray(cgMeta.unoSeatOrder)?cgMeta.unoSeatOrder:[];
  const valid=saved.filter(id=>joinedSet.has(id));
  const missing=joined.filter(id=>!valid.includes(id));
  return [...valid,...missing];
}
function unoIsDoubleCard(id){return String(id||"").includes("|")}
function unoFaceStr(id,side="light"){
  const s=String(id||"");
  if(!s.includes("|"))return s;
  const body=s.split("#")[0];
  const [l,d]=body.split("|");
  return side==="dark"?(d||l||"P_1"):(l||"R_1");
}
function unoParse(id,side="light"){
  const face=unoFaceStr(id,side);
  const parts=face.split("_");
  const c=parts[0]||(side==="dark"?"P":"R"),v=parts[1]||"1";
  const isWild=c==="W";
  const isAction=v==="SK"||v==="SA"||v==="RV"||v==="D1"||v==="D2"||v==="D5"||v==="FL"||isWild;
  let pts=Number(v)||0;
  if(v==="D1")pts=10;
  else if(v==="SK"||v==="RV"||v==="D2"||v==="FL"||v==="D5")pts=20;
  else if(v==="SA")pts=30;
  else if(v==="WL")pts=40;
  else if(v==="WD2"||v==="D4")pts=50;
  else if(v==="WDC")pts=60;
  return {id:String(id||""),face,c,v,side,isWild,isAction,pts};
}
function unoSortCards(cards,side="light"){
  const cOrd=side==="dark"?{P:0,T:1,O:2,V:3,W:4}:{R:0,Y:1,G:2,B:3,W:4};
  return [...(cards||[])].sort((a,b)=>{
    const pa=unoParse(a,side),pb=unoParse(b,side);
    return (cOrd[pa.c]??9)-(cOrd[pb.c]??9)||(UNO_VAL_ORDER[pa.v]??99)-(UNO_VAL_ORDER[pb.v]??99)||pa.id.localeCompare(pb.id);
  });
}
function unoValLabel(v){
  if(v==="SK")return "⊘";
  if(v==="SA")return "⊘⊘";
  if(v==="RV")return "⇄";
  if(v==="FL")return "FLIP";
  if(v==="D1")return "+1";
  if(v==="D2")return "+2";
  if(v==="D5")return "+5";
  if(v==="WL")return "WILD";
  if(v==="WD2")return "+2";
  if(v==="D4")return "+4";
  if(v==="WDC")return "+CLR";
  return v;
}
function unoCardTitle(id,side="light"){
  const p=unoParse(id,side);
  if(p.v==="WL")return "Wild";
  if(p.v==="WD2")return "Wild Draw +2";
  if(p.v==="D4")return "Wild +4";
  if(p.v==="WDC")return "Wild Draw Color";
  const cn=UNO_COLOR_META[p.c]?.name||"";
  const vn=p.v==="SK"?"Skip":p.v==="SA"?"Skip Everyone":p.v==="RV"?"Reverse":p.v==="FL"?"FLIP!":p.v==="D1"?"Draw +1":p.v==="D2"?"Draw +2":p.v==="D5"?"Draw +5":p.v;
  return cn+" "+vn;
}
function unoHandPoints(cards,side="light"){
  return (cards||[]).reduce((s,c)=>s+unoParse(c,side).pts,0);
}
function unoCanPlay(cardId,topCard,activeColor,drawStack,rules,side="light"){
  if(!cardId||!topCard)return false;
  const p=unoParse(cardId,side),top=unoParse(topCard,side);
  if(drawStack>0){
    if(!rules||rules.stack===false)return false;
    if(top.v==="D1")return p.v==="D1"||p.v==="WD2";
    if(top.v==="WD2")return p.v==="WD2";
    if(top.v==="D2")return p.v==="D2"||p.v==="D4";
    if(top.v==="D4")return p.v==="D4";
    if(top.v==="D5")return p.v==="D5";
    return false;
  }
  if(p.isWild)return true;
  return p.c===activeColor||p.v===top.v;
}
function unoRefillDeck(deck,discard){
  if(deck.length>0)return;
  if(!Array.isArray(discard)||discard.length===0)return;
  const recycled=discard.splice(0,discard.length);
  for(let i=recycled.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[recycled[i],recycled[j]]=[recycled[j],recycled[i]]}
  deck.push(...recycled);
}
function unoDrawOne(deck,discard){
  if(!deck.length)unoRefillDeck(deck,discard);
  return deck.length?deck.pop():null;
}
function unoNextIndex(idx,dir,n,steps=1){
  return ((idx+dir*steps)%n+n)%n;
}
/* unoNextActiveIdx & trTeam / trFinish helpers provided via H */

function unoCardSvgArt(v,side){
  const isD=(side==="dark");
  const q1=isD?"#ec4899":"#ef4444",q2=isD?"#14b8a6":"#3b82f6",q3=isD?"#f97316":"#facc15",q4=isD?"#a855f7":"#22c55e";
  if(v==="SK"){
    return '<span class="uno-card-svg"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="27" fill="none" stroke="#181222" stroke-width="11"/><circle cx="40" cy="40" r="27" fill="none" stroke="#fff" stroke-width="7.5"/><line x1="21" y1="21" x2="59" y2="59" stroke="#181222" stroke-width="11" stroke-linecap="round"/><line x1="21" y1="21" x2="59" y2="59" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg></span>';
  }
  if(v==="SA"){
    return '<span class="uno-card-svg"><svg viewBox="0 0 80 80"><circle cx="32" cy="44" r="19" fill="none" stroke="#181222" stroke-width="9"/><circle cx="32" cy="44" r="19" fill="none" stroke="#fde047" stroke-width="5.5"/><line x1="19" y1="31" x2="45" y2="57" stroke="#fde047" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="34" r="19" fill="none" stroke="#181222" stroke-width="9"/><circle cx="50" cy="34" r="19" fill="none" stroke="#fff" stroke-width="5.5"/><line x1="37" y1="21" x2="63" y2="47" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg></span>';
  }
  if(v==="RV"){
    return '<span class="uno-card-svg"><svg viewBox="0 0 80 80"><path d="M18 36 C20 18 46 14 58 26" fill="none" stroke="#181222" stroke-width="11" stroke-linecap="round"/><path d="M18 36 C20 18 46 14 58 26" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><polygon points="64,33 46,32 60,16" fill="#fff" stroke="#181222" stroke-width="2.5" stroke-linejoin="round"/><path d="M62 44 C60 62 34 66 22 54" fill="none" stroke="#181222" stroke-width="11" stroke-linecap="round"/><path d="M62 44 C60 62 34 66 22 54" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><polygon points="16,47 34,48 20,64" fill="#fff" stroke="#181222" stroke-width="2.5" stroke-linejoin="round"/></svg></span>';
  }
  if(v==="D1"||v==="D2"||v==="D5"){
    const n=v==="D5"?3:(v==="D2"?2:1);
    const lbl=v==="D5"?"+5":(v==="D2"?"+2":"+1");
    const cards=n===3
      ?'<rect x="12" y="22" width="26" height="38" rx="5" fill="#fff" stroke="#181222" stroke-width="2.8" transform="rotate(-18 25 41)"/><rect x="27" y="16" width="26" height="38" rx="5" fill="#fde047" stroke="#181222" stroke-width="2.8" transform="rotate(-2 40 35)"/><rect x="42" y="22" width="26" height="38" rx="5" fill="#fff" stroke="#181222" stroke-width="2.8" transform="rotate(16 55 41)"/>'
      :(n===2
        ?'<rect x="18" y="22" width="28" height="40" rx="5" fill="#fff" stroke="#181222" stroke-width="3" transform="rotate(-14 32 42)"/><rect x="34" y="16" width="28" height="40" rx="5" fill="#fff" stroke="#181222" stroke-width="3" transform="rotate(12 48 36)"/>'
        :'<rect x="25" y="16" width="30" height="44" rx="5" fill="#fff" stroke="#181222" stroke-width="3" transform="rotate(-8 40 38)"/>');
    return '<span class="uno-card-svg"><svg viewBox="0 0 80 80">'+cards+'<rect x="20" y="48" width="40" height="22" rx="11" fill="#181222" stroke="#fff" stroke-width="2.2"/><text x="40" y="64" text-anchor="middle" font-size="16" font-weight="1000" fill="#fde047">'+lbl+'</text></svg></span>';
  }
  if(v==="FL"){
    return '<span class="uno-card-svg"><svg viewBox="0 0 80 80"><defs><linearGradient id="ufg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="48%" stop-color="#38bdf8"/><stop offset="52%" stop-color="#a855f7"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs><circle cx="40" cy="40" r="29" fill="url(#ufg)" stroke="#fff" stroke-width="3.5"/><path d="M22 35 A19 19 0 0 1 56 30" fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round"/><polygon points="60,36 47,33 58,22" fill="#fff"/><path d="M58 45 A19 19 0 0 1 24 50" fill="none" stroke="#181222" stroke-width="5.5" stroke-linecap="round"/><polygon points="20,44 33,47 22,58" fill="#181222"/><text x="40" y="44" text-anchor="middle" font-size="12" font-weight="1000" fill="#fff" stroke="#181222" stroke-width=".8">FLIP</text></svg></span>';
  }
  if(v==="WL"){
    return '<span class="uno-card-svg"><svg viewBox="0 0 80 80"><g transform="rotate(22 40 40)"><path d="M40 8 A24 32 0 0 1 64 40 L40 40 Z" fill="'+q2+'"/><path d="M64 40 A24 32 0 0 1 40 72 L40 40 Z" fill="'+q3+'"/><path d="M40 72 A24 32 0 0 1 16 40 L40 40 Z" fill="'+q4+'"/><path d="M16 40 A24 32 0 0 1 40 8 L40 40 Z" fill="'+q1+'"/><ellipse cx="40" cy="40" rx="24" ry="32" fill="none" stroke="#fff" stroke-width="3.5"/></g></svg></span>';
  }
  if(v==="D4"||v==="WD2"||v==="WDC"){
    const lbl=v==="D4"?"+4":(v==="WD2"?"+2":"+C");
    return '<span class="uno-card-svg"><svg viewBox="0 0 80 80"><rect x="10" y="24" width="22" height="34" rx="4.5" fill="'+q1+'" stroke="#fff" stroke-width="2.4" transform="rotate(-22 21 41)"/><rect x="22" y="16" width="22" height="34" rx="4.5" fill="'+q2+'" stroke="#fff" stroke-width="2.4" transform="rotate(-7 33 33)"/><rect x="36" y="16" width="22" height="34" rx="4.5" fill="'+q3+'" stroke="#fff" stroke-width="2.4" transform="rotate(8 47 33)"/><rect x="48" y="24" width="22" height="34" rx="4.5" fill="'+q4+'" stroke="#fff" stroke-width="2.4" transform="rotate(22 59 41)"/><rect x="19" y="48" width="42" height="23" rx="11.5" fill="#111022" stroke="#fde047" stroke-width="2.4"/><text x="40" y="64" text-anchor="middle" font-size="16" font-weight="1000" fill="#fde047">'+lbl+'</text></svg></span>';
  }
  return "";
}
function unoCardHtml(cardId,opts={}){
  const side=opts.side==="dark"?"dark":"light";
  const isFlip=Boolean(opts.isFlip||unoIsDoubleCard(cardId));
  const p=unoParse(cardId,side);
  const tag=opts.btn?"button":"div";
  const sideCls=isFlip?(side==="dark"?" uf-dark-card":" uf-light-card"):"";
  const cls="uno-card uc-"+p.c+sideCls+(p.v==="FL"?" uf-is-flip":"")+(opts.lg?" lg":" hand")+(opts.playable?" playable":"")+(opts.unplayable?" unplayable":"")+(opts.fresh?" fresh":"");
  const corner=p.v==="WL"?"★":p.v==="FL"?"⇄":p.v==="WDC"?"+C":unoValLabel(p.v);
  const svgArt=unoCardSvgArt(p.v,side);
  let mid="";
  if(svgArt){
    mid=svgArt;
  }else{
    const needBar=(p.v==="6"||p.v==="9");
    mid='<span class="uno-card-mid num">'+unoValLabel(p.v)+(needBar?'<i class="uno-num-bar"></i>':'')+'</span>';
  }
  let oppDot="";
  if(isFlip&&opts.showOppHint&&unoIsDoubleCard(cardId)){
    const opp=unoParse(cardId,side==="dark"?"light":"dark");
    const oh=opp.isWild?"#1e1b4b":(UNO_COLOR_META[opp.c]?.hex||"#94a3b8");
    const ol=opp.v==="FL"?"F":opp.v==="SA"?"⊘":opp.v==="WDC"?"C":opp.v==="WD2"?"+2":opp.v==="WL"?"W":unoValLabel(opp.v);
    oppDot='<span class="uno-card-opp-dot" style="background:'+oh+'" title="Other side: '+cgEsc(unoCardTitle(cardId,side==="dark"?"light":"dark"))+'">'+cgEsc(ol.slice(0,2))+'</span>';
  }
  const attrs=opts.btn
    ?(' type="button" data-cg="uno-play" data-v="'+cgEsc(p.id)+'"'+(opts.disabled?' disabled':''))
    :'';
  return '<'+tag+' class="'+cls+'"'+attrs+' aria-label="'+cgEsc(unoCardTitle(p.id,side))+'">'
    +'<div class="uno-card-in">'
    +'<div class="uno-card-oval"></div>'
    +'<span class="uno-card-c tl">'+corner+'</span>'
    +mid
    +'<span class="uno-card-c br">'+corner+'</span>'
    +oppDot
    +'</div></'+tag+'>';
}
function unoFlipOppMiniFanHtml(faces,oppSide,opts={}){
  const list=Array.isArray(faces)?faces:[];
  if(!list.length)return "";
  const isTv=Boolean(opts.isTv);
  const isSide=Boolean(opts.isSide);
  const maxShow=isTv?(opts.dense?8:(isSide?10:14)):(isSide?6:9);
  const shown=list.slice(0,maxShow);
  const extra=list.length-shown.length;
  const faceCls=oppSide==="dark"?"dark-face":"light-face";
  if(isTv){
    const mid=(shown.length-1)/2;
    const spread=shown.length<=3?4.5:(shown.length<=7?3.4:2.2);
    return '<div class="uf-tv-fan">'
      +shown.map((f,i)=>{
        const p=unoParse(f,oppSide);
        const d=i-mid,ang=(d*spread).toFixed(1),arc=(Math.abs(d)*Math.abs(d)*0.65).toFixed(1);
        const lbl=p.v==="FL"?"FL":p.v==="SA"?"⊘⊘":p.v==="WDC"?"+C":p.v==="WD2"?"+2":p.v==="WL"?"W":unoValLabel(p.v);
        return '<span class="uf-tv-card '+faceCls+'" style="--ang:'+ang+'deg;--arc:'+arc+'px"><span class="uf-tv-card-in c-'+p.c+'">'+(p.isWild?'<span>'+lbl+'</span>':lbl)+'</span></span>';
      }).join('')
      +(extra>0?'<span class="tv-fan-more">+'+extra+'</span>':'')
      +'</div>';
  }
  return '<div class="uf-opp-fan" data-cg="uno-flip-peek" data-v="'+cgEsc(opts.seatId||"")+'" title="Tap to inspect visible opposite-side cards">'
    +shown.map(f=>{
      const p=unoParse(f,oppSide);
      const lbl=p.v==="FL"?"F":p.v==="SA"?"⊘":p.v==="WDC"?"C":p.v==="WD2"?"+2":p.v==="WL"?"W":unoValLabel(p.v);
      return '<span class="uf-opp-card '+faceCls+'"><span class="uf-opp-card-in c-'+p.c+'">'+lbl+'</span></span>';
    }).join('')
    +(extra>0?'<span class="uf-opp-more">+'+extra+'</span>':'')
    +'</div>';
}
function unoFlipPeekModalHtml(opponents,oppSide){
  if(!unoFlipPeekOpen)return "";
  const isDarkOpp=(oppSide==="dark");
  const sorted=Array.isArray(opponents)?[...opponents]:[];
  if(unoFlipPeekTarget){
    sorted.sort((a,b)=>(a.id===unoFlipPeekTarget?-1:b.id===unoFlipPeekTarget?1:0));
  }
  return '<div class="idg-modal" data-cg="uno-flip-peek-close"><div class="idg-modal-box uf-peek-box" onclick="event.stopPropagation()">'
    +'<div class="row" style="margin-bottom:4px"><div><h2 style="margin:0">'+(isDarkOpp?'🌙 Rivals’ Dark-Side Backs':'☀️ Rivals’ Light-Side Backs')+'</h2><div class="idg-small">Outward-facing backs visible around the table — plan your next FLIP!</div></div><button type="button" class="chip" data-cg="uno-flip-peek-close">Close</button></div>'
    +(sorted.length?sorted.map(o=>{
      const backs=Array.isArray(o.flipBacks)?o.flipBacks:[];
      const threats=[];
      const d5=backs.filter(f=>unoParse(f,oppSide).v==="D5").length;
      const sa=backs.filter(f=>unoParse(f,oppSide).v==="SA").length;
      const fl=backs.filter(f=>unoParse(f,oppSide).v==="FL").length;
      const wdc=backs.filter(f=>unoParse(f,oppSide).v==="WDC").length;
      if(d5)threats.push('<span class="uf-threat-tag">⚠️ '+d5+'× +5</span>');
      if(sa)threats.push('<span class="uf-threat-tag">⊘⊘ '+sa+'× Skip All</span>');
      if(wdc)threats.push('<span class="uf-threat-tag">🎨 '+wdc+'× Draw Color</span>');
      if(fl)threats.push('<span class="uf-threat-tag flip">🔄 '+fl+'× FLIP</span>');
      return '<div class="uf-peek-opp'+(o.isTurn?' turn':'')+'">'
        +'<div class="uf-peek-head">'
          +(o.photo?'<img class="idg-avatar" style="width:28px;height:28px" src="'+cgEsc(o.photo)+'" alt="">':'<div class="idg-avatar" style="width:28px;height:28px;display:grid;place-items:center;font-weight:950;font-size:13px;background:'+(o.bg||'#c084fc')+';color:#16112e">'+cgEsc(o.init||'P')+'</div>')
          +'<b>'+cgEsc(o.name)+'</b><span class="uno-cnt-pill">🃏 '+backs.length+'</span>'
          +'<div class="uf-peek-tags">'+threats.join('')+'</div>'
        +'</div>'
        +'<div class="uf-peek-rail">'+(backs.length?backs.map(f=>unoCardHtml(f,{side:oppSide,isFlip:true,lg:false})).join(''):'<span class="idg-small">0 cards</span>')+'</div>'
      +'</div>';
    }).join(''):'<p class="idg-small">No opponent cards to show.</p>')
    +'</div></div>';
}

function unoFlipBacksMap(order,hands,side){
  const oppSide=(side==="dark"?"light":"dark");
  const out={};
  (order||[]).forEach(id=>{
    out[id]=(hands[id]||[]).map(cid=>unoFaceStr(cid,oppSide));
  });
  return out;
}
function unoDeckTopBack(deck,side){
  if(!Array.isArray(deck)||!deck.length)return "";
  const oppSide=(side==="dark"?"light":"dark");
  return unoFaceStr(deck[0],oppSide);
}
function unoLivePickOverlayHtml(pp,opponents,finishOrder,side="light",isFlip=false){
  if(!pp||!pp.cardId)return "";
  const isMe=pp.byUid===H.uid;
  const who=cgName(pp.byUid);
  const parsed=unoParse(pp.cardId,side);
  const cols=unoColorsForSide(side);
  if(pp.kind==="color"){
    const lbl=parsed.v==="WDC"?"🎨 WILD DRAW COLOR":parsed.v==="WD2"?"💥 WILD DRAW +2":parsed.v==="D4"?"💥 WILD DRAW +4":"🌈 WILD CARD";
    return '<div class="uno-live-pick">'
      +'<div class="uno-live-pick-hdr">'+unoCardHtml(pp.cardId,{lg:false,side,isFlip})+'<div style="text-align:left"><div class="uno-live-pick-title">'+lbl+'</div><div class="uno-live-pick-sub">'+(isMe?('Tap a '+(side==="dark"?'Dark Side':'Light Side')+' color!'):('🎨 '+cgEsc(who)+' is choosing a color…'))+'</div></div></div>'
      +'<div class="uno-live-wheel">'
        +cols.map(c=>isMe
          ?('<button type="button" class="uno-live-swatch c-'+c+'" data-cg="uno-color" data-v="'+c+'">'+UNO_COLOR_META[c].name+'</button>')
          :('<div class="uno-live-swatch watching c-'+c+'">'+UNO_COLOR_META[c].name+'</div>')).join('')
      +'</div></div>';
  }
  if(pp.kind==="swap"){
    const finSet=new Set(Array.isArray(finishOrder)?finishOrder:[]);
    const list=(Array.isArray(opponents)?opponents:[]).filter(o=>o&&(+o.cards||0)>0&&!o.finished&&!finSet.has(o.id));
    return '<div class="uno-live-pick">'
      +'<div class="uno-live-pick-title">🔀 7-SWAP!</div>'
      +'<div class="uno-live-pick-sub">'+(isMe?'Pick an active player to swap your entire hand with!':(cgEsc(who)+' is choosing who to swap hands with…'))+'</div>'
      +(isMe&&list.length?'<div class="chips" style="justify-content:center">'+list.map(o=>'<button type="button" class="chip on" data-cg="uno-swap" data-v="'+cgEsc(o.id)+'">'+cgEsc(o.name)+' (🃏 '+o.cards+')</button>').join('')+'</div>':'')
      +'</div>';
  }
  return "";
}

function unoWildModalHtml(side="light"){
  if(!unoWildPick)return "";
  const p=unoParse(unoWildPick.cardId,side);
  const cols=unoColorsForSide(side);
  const lbl=p.v==="WDC"?"🎨 WILD DRAW COLOR":p.v==="WD2"?"💥 WILD DRAW +2":p.v==="D4"?"💥 WILD DRAW +4":"🌈 WILD CARD";
  return '<div class="idg-modal" data-cg="uno-cancel-pick"><div class="idg-modal-box" style="text-align:center">'
    +'<div class="uno-turn-chip mine" style="margin-bottom:8px">'+lbl+'</div>'
    +'<h2>Pick the next '+(side==="dark"?'Dark Side':'Light Side')+' color</h2>'
    +'<div class="uno-color-grid">'
    +cols.map(c=>'<button type="button" class="uno-cpick c-'+c+'" data-cg="uno-color" data-v="'+c+'">'+UNO_COLOR_META[c].name+'</button>').join('')
    +'</div>'
    +'<button type="button" class="btn ghost" data-cg="uno-cancel-pick" style="margin-top:8px">Cancel</button>'
    +'</div></div>';
}
function unoSwapModalHtml(opponents,finishOrder){
  if(!unoSwapPick)return "";
  const finSet=new Set(Array.isArray(finishOrder)?finishOrder:[]);
  const list=(Array.isArray(opponents)?opponents:[]).filter(o=>o&&(+o.cards||0)>0&&!o.finished&&!finSet.has(o.id));
  if(!list.length)return "";
  return '<div class="idg-modal" data-cg="uno-cancel-pick"><div class="idg-modal-box" style="text-align:center">'
    +'<div class="uno-turn-chip mine" style="margin-bottom:8px">🔀 7-SWAP RULE</div>'
    +'<h2>Swap hands with who?</h2>'
    +'<p class="idg-small">Pick an active player to trade your entire hand with!</p>'
    +'<div style="display:grid;gap:8px;margin:12px 0">'
    +list.map(o=>'<button type="button" class="nhie-pick" data-cg="uno-swap" data-v="'+cgEsc(o.id)+'">'
      +(o.photo?'<img class="idg-avatar" src="'+cgEsc(o.photo)+'" alt="">':'<div class="idg-avatar" style="display:grid;place-items:center;font-weight:950;background:'+o.bg+';color:#16112e">'+cgEsc(o.init)+'</div>')
      +'<b>'+cgEsc(o.name)+'</b><span class="nhie-pick-tag">🃏 '+o.cards+' '+(o.cards===1?'card':'cards')+'</span></button>').join('')
    +'</div>'
    +'<button type="button" class="btn ghost" data-cg="uno-cancel-pick">Cancel</button>'
    +'</div></div>';
}

function unoStandingsRows(){
  if(cgScreen==="uno-off-game"||cgScreen==="uno-off-over"){
    if(!unoOff)return [];
    return unoOff.players.map((p,i)=>({
      id:p.id,name:p.name,photo:"",init:(p.name[0]||"P").toUpperCase(),bg:p.bg,
      cards:(unoOff.hands[p.id]||[]).length,
      pts:+(unoOff.scores[p.id]||0),
      wins:+(unoOff.wins[p.id]||0)
    })).sort((a,b)=>b.pts-a.pts||b.wins-a.wins||a.cards-b.cards);
  }
  const order=Array.isArray(cgState.order)&&cgState.order.length?cgState.order.filter(id=>cgPlayers[id]):cgIds();
  const fin=Array.isArray(cgState.finishOrder)?cgState.finishOrder:[];
  return order.map((id,i)=>({
    id,name:cgName(id),photo:cgPlayers[id]?.photo||"",init:(cgName(id)[0]||"P").toUpperCase(),
    bg:UNO_AV_COLORS[i%UNO_AV_COLORS.length],
    cards:cgState.counts?.[id]!=null?+cgState.counts[id]:0,
    pts:+(cgState.scores?.[id]||0),
    wins:+(cgState.wins?.[id]||0),
    finPos:fin.indexOf(id)>=0?fin.indexOf(id):999
  })).sort((a,b)=>a.finPos-b.finPos||a.cards-b.cards||b.pts-a.pts||b.wins-a.wins);
}

// ---------- SHARED SPACIOUS UNO & UNO FLIP! TABLE RENDERER ----------
function unoRenderTableShell(vm){
  const isFlip=unoNormVariant(vm.variant)==="flip";
  const side=isFlip?(vm.side==="dark"?"dark":"light"):"light";
  const oppSide=(side==="dark"?"light":"dark");
  const showPhoneBacks=Boolean(isFlip&&vm.showPhoneBacks&&!vm.handoffPlayer);
  const colMeta=UNO_COLOR_META[vm.activeColor]||(side==="dark"?UNO_COLOR_META.P:UNO_COLOR_META.R);
  const playableSet=new Set();
  if(vm.isMyTurn&&!vm.handoffPlayer&&!vm.pendingPick){
    if(vm.subPhase==="drawn"&&vm.pendingCardId){
      if(unoCanPlay(vm.pendingCardId,vm.topCard,vm.activeColor,0,vm.rules,side))playableSet.add(vm.pendingCardId);
    }else{
      vm.myHand.forEach(c=>{if(unoCanPlay(c,vm.topCard,vm.activeColor,vm.drawStack,vm.rules,side))playableSet.add(c)});
    }
  }
  const mustDraw=vm.isMyTurn&&!vm.handoffPlayer&&vm.subPhase!=="drawn"&&playableSet.size===0;
  const hasDeckBack=Boolean(isFlip&&vm.deckTopBack&&vm.deckCount>0);
  const deckCls="uno-deck-btn"+(hasDeckBack?" uf-visible-back":"")+(vm.isMyTurn&&vm.drawStack>0?" stack-hit":mustDraw?" need-draw":"");
  const deckLabel=vm.drawStack>0&&vm.isMyTurn
    ?("Take +"+vm.drawStack)
    :(mustDraw?"Tap to draw":(vm.deckCount+" left"));
  const deckMetaCls="uno-deck-meta"+(vm.drawStack>0&&vm.isMyTurn?" danger":mustDraw?" hot":"");

  const kOpps=vm.opponents.length;
  let leftSeats=[],topSeats=[],rightSeats=[];
  if(kOpps===1){
    topSeats=[{o:vm.opponents[0],loc:"▲ Front"}];
  }else if(kOpps===2){
    leftSeats=[{o:vm.opponents[0],loc:"◀ Left"}];
    rightSeats=[{o:vm.opponents[1],loc:"Right ▶"}];
  }else if(kOpps===3){
    leftSeats=[{o:vm.opponents[0],loc:"◀ Left"}];
    topSeats=[{o:vm.opponents[1],loc:"▲ Front"}];
    rightSeats=[{o:vm.opponents[2],loc:"Right ▶"}];
  }else if(kOpps===4){
    leftSeats=[{o:vm.opponents[0],loc:"◀ Left"}];
    topSeats=[{o:vm.opponents[1],loc:"↖ Front"},{o:vm.opponents[2],loc:"Front ↗"}];
    rightSeats=[{o:vm.opponents[3],loc:"Right ▶"}];
  }else if(kOpps===5){
    leftSeats=[{o:vm.opponents[0],loc:"◀ Left"}];
    topSeats=[{o:vm.opponents[1],loc:"↖"},{o:vm.opponents[2],loc:"▲"},{o:vm.opponents[3],loc:"↗"}];
    rightSeats=[{o:vm.opponents[4],loc:"Right ▶"}];
  }else if(kOpps===6){
    leftSeats=[{o:vm.opponents[1],loc:"↖ L2"},{o:vm.opponents[0],loc:"◀ L1"}];
    topSeats=[{o:vm.opponents[2],loc:"↖ Front"},{o:vm.opponents[3],loc:"Front ↗"}];
    rightSeats=[{o:vm.opponents[4],loc:"R1 ↗"},{o:vm.opponents[5],loc:"R2 ▶"}];
  }else if(kOpps>=7){
    leftSeats=[{o:vm.opponents[1],loc:"↖ L2"},{o:vm.opponents[0],loc:"◀ L1"}];
    topSeats=vm.opponents.slice(2,kOpps-2).map((op,idx)=>({o:op,loc:idx===0?"↖":idx===kOpps-5?"↗":"▲"}));
    rightSeats=[{o:vm.opponents[kOpps-2],loc:"R1 ↗"},{o:vm.opponents[kOpps-1],loc:"R2 ▶"}];
  }

  const unoBubbleFor=o=>{
    const la=vm.lastAction;
    if(!la)return null;
    if(la.type==="shout"&&la.byUid===o.id)return {tone:"uno",key:"u:"+la.ts,html:'🔥 UNO!'};
    if(la.type==="catch"&&la.byUid===o.id)return {tone:"danger",key:"u:"+la.ts,html:'🚨 +2'};
    if(la.type==="draw"&&la.byUid===o.id)return {tone:la.stacked?"danger":"",key:"u:"+la.ts,html:(la.stacked?'💥 +':'🃏 +')+(la.count||1)};
    if(la.type==="keep"&&la.byUid===o.id)return {tone:"",key:"u:"+la.ts,html:'⏭ Kept'};
    if((la.type==="play"||la.type==="play-hit")&&la.byUid===o.id&&la.card){
      const bSide=la.side||side;
      const p=unoParse(la.card,bSide);
      if(p.v==="FL")return {tone:"uno",key:"u:"+la.ts,html:'🔄 FLIP!'};
      const colDot=p.isWild&&la.color&&UNO_COLOR_META[la.color]?(' → <span class="uno-color-dot" style="width:9px;height:9px;background:'+UNO_COLOR_META[la.color].hex+'"></span>'):'';
      return {tone:(p.v==="D2"||p.v==="D4"||p.v==="D5"||p.v==="WD2"||p.v==="WDC")?"danger":p.isAction?"claim":"",key:"u:"+la.ts,html:unoTinyCardHtml(la.card,la.color,bSide)+colDot};
    }
    return null;
  };
  const renderTopSeat=({o,loc},compact)=>{
    const say=unoBubbleFor(o);
    const lowCls=cgLowCardCls(o.cards,false,false);
    const hasFlipBacks=showPhoneBacks&&Array.isArray(o.flipBacks)&&o.flipBacks.length>0;
    const backsHtml=hasFlipBacks?unoFlipOppMiniFanHtml(o.flipBacks,oppSide,{isTv:false,isSide:compact,seatId:o.id}):cgMiniHandHtml(o.cards,{isUno:true,isSide:compact});
    return '<div class="uno-top-pod'+(compact?' compact':'')+(o.isTurn?' turn':'')+(o.cards===1?' is-uno':'')+(hasFlipBacks?' uf-peekable':'')+lowCls+'" data-uno-seat="'+cgEsc(o.id)+'">'
      +cgSeatBubbleHtml(say)
      +'<div class="uno-opp-av"'+(o.photo?'':' style="background:'+o.bg+';color:#16112e"')+'>'+(o.photo?'<img src="'+cgEsc(o.photo)+'" alt="">':cgEsc(o.init))+'</div>'
      +'<div class="uno-top-info">'
      +'<div class="uno-top-row1"><span class="uno-opp-name">'+cgEsc(o.name)+'</span><span class="uno-seat-loc">'+cgEsc(loc)+'</span></div>'
      +'<div class="uno-top-row2">'+(o.extraPill||'')+'<span class="uno-cnt-pill">🃏 '+o.cards+'</span>'
      +(o.cards===1&&o.unoCalled?'<span class="uno-badge-fire">UNO!</span>':'')
      +(o.cards===1&&o.unoVulnerable?'<button type="button" class="uno-catch-btn" data-cg="uno-catch" data-v="'+cgEsc(o.id)+'">🚨 CATCH</button>':'')
      +'</div>'
      +backsHtml
      +'</div></div>';
  };
  const renderSideSeat=({o,loc})=>{
    const say=unoBubbleFor(o);
    const lowCls=cgLowCardCls(o.cards,false,false);
    const hasFlipBacks=showPhoneBacks&&Array.isArray(o.flipBacks)&&o.flipBacks.length>0;
    const backsHtml=hasFlipBacks?unoFlipOppMiniFanHtml(o.flipBacks,oppSide,{isTv:false,isSide:true,seatId:o.id}):cgMiniHandHtml(o.cards,{isUno:true,isSide:true});
    return '<div class="uno-side-pod'+(o.isTurn?' turn':'')+(o.cards===1?' is-uno':'')+(hasFlipBacks?' uf-peekable':'')+lowCls+'" data-uno-seat="'+cgEsc(o.id)+'">'
      +cgSeatBubbleHtml(say)
      +'<span class="uno-seat-loc">'+cgEsc(loc)+'</span>'
      +'<div class="uno-opp-av"'+(o.photo?'':' style="background:'+o.bg+';color:#16112e"')+'>'+(o.photo?'<img src="'+cgEsc(o.photo)+'" alt="">':cgEsc(o.init))+'</div>'
      +'<span class="uno-opp-name">'+cgEsc(o.name)+'</span>'
      +(o.extraPill||'')+'<span class="uno-cnt-pill">🃏 '+o.cards+'</span>'
      +(o.cards===1&&o.unoCalled?'<span class="uno-badge-fire">UNO!</span>':'')
      +(o.cards===1&&o.unoVulnerable?'<button type="button" class="uno-catch-btn" data-cg="uno-catch" data-v="'+cgEsc(o.id)+'">🚨 +2</button>':'')
      +backsHtml
      +'</div>';
  };

  const hasSides=leftSeats.length>0||rightSeats.length>0;
  const topHasSay=topSeats.some(s=>Boolean(unoBubbleFor(s.o)));
  const topSeatsHtml=topSeats.length
    ?('<div class="uno-top-seats'+(topHasSay?' has-say':'')+'">'+topSeats.map(s=>renderTopSeat(s,topSeats.length>=3)).join('')+'</div>')
    :'';
  const leftColHtml=hasSides?'<div class="uno-side-col left">'+leftSeats.map(renderSideSeat).join('')+'</div>':'';
  const rightColHtml=hasSides?'<div class="uno-side-col right">'+rightSeats.map(renderSideSeat).join('')+'</div>':'';

  const prevCards=(vm.prevCards||[]).slice(-2);
  const ghostHtml=prevCards.map((c,idx)=>{
    const rot=idx===0?-13:11,tx=idx===0?-11:9,ty=idx===0?4:-3;
    return '<div class="uno-discard-ghost" style="--rot:'+rot+'deg;--tx:'+tx+'px;--ty:'+ty+'px">'+unoCardHtml(c,{lg:true,side,isFlip})+'</div>';
  }).join('');

  const evCls="uno-event-strip"+(vm.event?.type==="danger"?" danger":vm.event?.type==="uno"?" uno":vm.event?.type==="action"?" action":"");

  let handZoneHtml="";
  if(vm.handoffPlayer){
    handZoneHtml='<div class="uno-pass-shield">'
      +'<div class="uno-pass-av" style="background:'+vm.handoffPlayer.bg+'">'+cgEsc(vm.handoffPlayer.init)+'</div>'
      +'<small style="font-size:11px;font-weight:950;letter-spacing:1.8px;color:#ffe36a;text-transform:uppercase">PASS THE PHONE</small>'
      +'<h2 style="margin:0;font-size:26px">'+cgEsc(vm.handoffPlayer.name)+'’s Turn</h2>'
      +'<p class="idg-small" style="margin:0">Keep hands secret! Hand the device to '+cgEsc(vm.handoffPlayer.name)+' and tap below.</p>'
      +'<button type="button" class="btn" data-cg="uno-pass-reveal" style="margin:4px 0 0">👀 Reveal My Cards</button>'
      +'</div>';
  }else{
    const railCls="uno-hand-rail"+(vm.myHand.length>=12?" crowded":vm.myHand.length>=8?" dense":"");
    const handCardsHtml=vm.myHand.map(cid=>{
      const isPlay=playableSet.has(cid);
      const canTap=vm.isMyTurn&&isPlay;
      return unoCardHtml(cid,{
        btn:true,
        side,
        isFlip,
        playable:canTap,
        unplayable:vm.isMyTurn&&!isPlay,
        fresh:vm.freshSet&&vm.freshSet.has(cid),
        disabled:!canTap
      });
    }).join('');
    const myFinPos=Array.isArray(vm.finishOrder)?vm.finishOrder.indexOf(vm.myId):-1;
    const handHint=myFinPos>=0?("🏁 You finished #"+(myFinPos+1)+"! Watching remaining players…"):(vm.isMyTurn?(vm.subPhase==="drawn"?"Play the drawn card or Keep & Pass":(playableSet.size>0?(playableSet.size+" playable · tap a glowing card"):"No match · tap Draw Pile")):("Waiting for "+vm.turnName+"…"));
    handZoneHtml='<div class="uno-hand-zone">'
      +'<div class="uno-hand-head"><span>🃏 Your '+(isFlip?(side==="dark"?'Dark':'Light')+' ':'')+'Hand ('+vm.myHand.length+')</span><span>'+cgEsc(handHint)+'</span></div>'
      +'<div class="'+railCls+'">'+(handCardsHtml||'<div class="cg-empty-hand">0 cards!</div>')+'</div>'
      +'</div>';
  }

  let floatDockHtml="";
  if(!vm.handoffPlayer){
    const parts=[];
    if(vm.isMyTurn&&vm.subPhase==="drawn"&&vm.pendingCardId){
      parts.push('<div class="gm-drawn-pill"><b>✨ '+cgEsc(unoCardTitle(vm.pendingCardId,side))+'</b>'
        +'<button type="button" class="gm-pill-btn sm gold" data-cg="uno-play-drawn">▶ Play</button>'
        +'<button type="button" class="gm-pill-btn sm glass" data-cg="uno-keep-drawn">Keep</button></div>');
    }
    if(vm.canShoutUno||vm.alreadyCalledUno){
      parts.push('<button type="button" class="gm-pill-btn '+(vm.alreadyCalledUno?'teal':'fire')+'" data-cg="uno-shout"'+(vm.alreadyCalledUno?' disabled':'')+'>'+(vm.alreadyCalledUno?'✓ UNO!':'🔥 UNO!')+'</button>');
    }
    if(parts.length)floatDockHtml='<div class="gm-float-dock">'+parts.join('')+'</div>';
  }

  const moodCls=isFlip?(side==="dark"?" uf-dark":" uf-light"):"";
  const flipAnimCls=(isFlip&&Date.now()<unoFlipAnimUntil)?" uf-flipping":"";
  const bgmOff=Boolean(window.CHIF_BGM&&window.CHIF_BGM.isMuted());
  const deckInnerHtml=hasDeckBack
    ?('<div class="uno-deck-top">'+unoCardHtml(vm.deckTopBack,{lg:true,side:oppSide,isFlip:true})+'<span class="uf-deck-back-tag">'+(oppSide==="dark"?'🌙 BACK':'☀️ BACK')+'</span></div>')
    :('<div class="uno-deck-top"><span class="uno-deck-logo">'+(isFlip?'FLIP!':'UNO')+'</span></div>');

  const body='<div class="uno-fs-wrap">'
    +'<div class="uno-table uno-c-'+vm.activeColor+moodCls+flipAnimCls+'">'
    +'<div class="uno-top-bar">'
    +'<div class="uno-turn-chip'+(vm.isMyTurn?' mine':'')+'">'+(vm.isMyTurn?'⚡ Your Turn':('⏳ '+cgEsc(vm.turnName)+'’s Turn'))+'</div>'
    +'<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">'
    +(isFlip?'<span class="uf-side-pill '+side+'">'+(side==="dark"?'🌙 DARK':'☀️ LIGHT')+'</span>':'')
    +'<span class="uno-color-pill"><span class="uno-color-dot"></span>'+colMeta.name+'</span>'
    +'<span class="uno-dir-badge">'+(vm.dir===1?'↻ CW':'↺ CCW')+'</span>'
    +(isFlip&&!vm.handoffPlayer?'<button type="button" class="uf-hud-btn'+(showPhoneBacks?' on':'')+'" data-cg="uno-flip-peek" title="Inspect rivals’ outward-facing backs">👁️ Backs</button>':'')
    +(isFlip?'<button type="button" class="uf-hud-btn'+(!bgmOff?' on':'')+'" data-cg="uno-bgm-toggle" title="Toggle adaptive Light/Dark music">'+(bgmOff?'🔇':'🎵')+'</button>':'')
    +'</div></div>'
    +topSeatsHtml
    +'<div class="uno-mid-arena'+(hasSides?'':' no-sides')+'">'
    +leftColHtml
    +'<div class="uno-center">'
    +unoDirectionArrowsHtml(vm.dir)
    +(vm.drawStack>0?'<div class="uno-stack-banner">⚡ +'+vm.drawStack+' STACK'+(vm.rules.stack?' — Stack or Draw!':'')+'</div>':'')
    +(vm.pendingPick?unoLivePickOverlayHtml(vm.pendingPick,vm.opponents,vm.finishOrder,side,isFlip):('<div class="uno-piles">'
    +'<div class="uno-draw-wrap">'
    +'<button type="button" class="'+deckCls+'" data-cg="uno-draw"'+(vm.isMyTurn&&vm.subPhase!=="drawn"&&!vm.handoffPlayer?'':' disabled')+' aria-label="Draw from deck">'
    +'<span class="uno-deck-layer l1"></span><span class="uno-deck-layer l2"></span>'
    +deckInnerHtml
    +'</button>'
    +'<span class="'+deckMetaCls+'">'+cgEsc(deckLabel)+'</span>'
    +'</div>'
    +'<div class="uno-discard-wrap">'
    +'<div class="uno-discard-stage">'+ghostHtml+'<div class="uno-discard-top">'+unoCardHtml(vm.topCard,{lg:true,side,isFlip})+'</div></div>'
    +'<span class="uno-deck-meta">'+cgEsc(unoCardTitle(vm.topCard,side))+'</span>'
    +'</div>'
    +'</div>'))
    +'</div>'
    +rightColHtml
    +'</div>'
    +(vm.event?.text?'<div class="'+evCls+'">'+cgEsc(vm.event.text)+'</div>':'')
    +floatDockHtml
    +handZoneHtml
    +'</div>'
    +'</div>'
    +unoWildModalHtml(side)
    +unoSwapModalHtml(vm.opponents,vm.finishOrder)
    +(isFlip&&!vm.handoffPlayer?unoFlipPeekModalHtml(vm.opponents,oppSide):'');

  cgMount(body);
}

// ---------- OFFLINE UNO (SOLO VS SMART AI & PASS-AND-PLAY) ----------
function unoRenderOfflineSetup(){
  const isAi=unoCfg.mode==="ai";
  const variant=unoNormVariant(unoCfg.variant);
  const isFl=(variant==="flip");
  const totalP=isAi?(unoCfg.bots+1):unoCfg.players.length;
  const deckInfo=unoDeckSummary(unoCfg.deckMode||"auto",totalP,variant);
  const playerBox=isAi
    ?('<div class="sec"><h3><span>🤖 Opponents</span><span>'+totalP+' players total</span></h3><div class="chips">'
      +[1,2,3,4,5].map(n=>'<button type="button" class="chip '+(unoCfg.bots===n?'on':'')+'" data-cg="uno-bot-cnt" data-v="'+n+'">'+n+' '+(n===1?'Bot (1v1)':'Bots')+'</button>').join('')
      +'</div><p class="idg-small" style="margin:8px 0 0">'+(isFl?'Bots flip between Light &amp; Dark Sides, drop +5 &amp; Skip Everyone, and show their outward-facing backs around the table!':'Bots stack +2/+4, pick their best color on Wilds, and sit around your Left, Front &amp; Right!')+'</p></div>')
    :('<div class="sec"><h3><span>🪑 Table Seating · Clockwise ('+unoCfg.players.length+'/8)</span><button type="button" class="chip" data-cg="uno-squad">⚡ Quick Squad</button></h3>'
      +unoCfg.players.map((nm,i)=>'<div class="row"><span class="rof-seat-num">#'+(i+1)+'</span><input data-uno-p="'+i+'" maxlength="18" value="'+cgEsc(nm)+'" placeholder="Player '+(i+1)+'">'
        +'<button type="button" class="ib" style="width:36px;height:40px;font-size:13px" data-cg="uno-off-up" data-i="'+i+'" '+(i===0?'disabled':'')+' aria-label="Move up">▲</button>'
        +'<button type="button" class="ib" style="width:36px;height:40px;font-size:13px" data-cg="uno-off-dn" data-i="'+i+'" '+(i===unoCfg.players.length-1?'disabled':'')+' aria-label="Move down">▼</button>'
        +(unoCfg.players.length>2?'<button type="button" class="ib" style="width:36px;height:40px;font-size:14px" data-cg="uno-del-p" data-i="'+i+'" aria-label="Remove">✕</button>':'')+'</div>').join('')
      +(unoCfg.players.length<8?'<button type="button" class="chip" data-cg="uno-add-p" style="margin-top:6px">＋ Add player</button>':'')
      +'<p class="uno-seat-hint">Order matches real-life clockwise seating around your table (Left → Front → Right).</p></div>');
  const dm=unoCfg.deckMode||"auto";
  cgMount('<div class="idg-entry-hero"><span>'+(isAi?'OFFLINE · SOLO VS SMART AI':'OFFLINE · PASS &amp; PLAY')+'</span><b>'+(isFl?(isAi?'UNO FLIP! vs Bots':'Pass &amp; Play UNO FLIP!'):(isAi?'UNO vs Bots':'Pass &amp; Play UNO'))+'</b><p>'+(isFl?'Double-sided Light &amp; Purple Night Dark decks with 3D flip waves, adaptive music, and visible rival backs!':(isAi?'Pick how many bots to battle and customize your deck &amp; rules.':'Play offline on 1 phone with a privacy handoff screen between turns.'))+'</p></div>'
    +'<div class="sec"><h3><span>🎮 Game Version</span><span>'+(isFl?'🟣 UNO FLIP!':'🟥 Classic UNO')+'</span></h3>'+unoVersionPickerHtml(variant,"uno-set-ver",true)+'</div>'
    +playerBox
    +'<div class="sec"><h3><span>🃏 Deck Size</span><span>'+cgEsc(deckInfo.label)+'</span></h3><div class="chips">'
    +'<button type="button" class="chip '+(dm==="auto"?'on':'')+'" data-cg="uno-off-deck" data-v="auto">⚡ Auto (2× at 5+P)</button>'
    +'<button type="button" class="chip '+(dm==="1"?'on':'')+'" data-cg="uno-off-deck" data-v="1">1 Deck ('+(isFl?112:108)+')</button>'
    +'<button type="button" class="chip '+(dm==="2"?'on':'')+'" data-cg="uno-off-deck" data-v="2">2 Decks ('+(isFl?224:216)+')</button>'
    +'<button type="button" class="chip '+(dm==="chaos"?'on':'')+'" data-cg="uno-off-deck" data-v="chaos">🔥 Action Chaos</button>'
    +'</div></div>'
    +'<div class="sec"><h3><span>⚙️ House rules</span><span>Tap to toggle</span></h3><div class="chips">'
    +'<button type="button" class="chip '+(unoCfg.stack?'on':'')+'" data-cg="uno-off-rule" data-v="stack">⚡ Stack Draw Cards: '+(unoCfg.stack?'ON':'OFF')+'</button>'
    +'<button type="button" class="chip '+(unoCfg.drawUntil?'on':'')+'" data-cg="uno-off-rule" data-v="drawUntil">🃏 Draw Until Match: '+(unoCfg.drawUntil?'ON':'OFF')+'</button>'
    +(!isFl?'<button type="button" class="chip '+(unoCfg.sevenZero?'on':'')+'" data-cg="uno-off-rule" data-v="sevenZero">🔀 7-0 Hand Swap: '+(unoCfg.sevenZero?'ON':'OFF')+'</button>':'')
    +(isFl?'<button type="button" class="chip '+(unoCfg.flipShowPhones!==false?'on':'')+'" data-cg="uno-off-rule" data-v="flipShowPhones">👁️ Show Rival Backs on Phone: '+(unoCfg.flipShowPhones!==false?'ON':'OFF')+'</button>':'')
    +'</div><p class="idg-small" style="margin:8px 0 0">2-player Reverse automatically acts as a Skip. Tap ⏸ Pause anytime in-game to toggle music, rival backs, or orientation!</p></div>'
    +'<button type="button" class="btn" data-cg="uno-off-start">'+(isFl?'Deal UNO FLIP! &amp; Play':'Deal UNO &amp; Play')+'</button>');
}

function unoStartOffline(resetScores){
  unoStopAiTimer();unoWildPick=null;unoSwapPick=null;unoFlipPeekOpen=false;cgScoreOpen=false;cgErr="";
  const isAi=unoCfg.mode==="ai";
  const variant=unoNormVariant(unoCfg.variant);
  const isFl=(variant==="flip");
  const prevScores=!resetScores&&unoOff?{...unoOff.scores}:{};
  const prevWins=!resetScores&&unoOff?{...unoOff.wins}:{};
  const roundNo=!resetScores&&unoOff?(unoOff.roundNo+1):1;
  let players=[];
  if(isAi){
    const myNm=(H.savedProfile?.name||"You").slice(0,18);
    players.push({id:"p0",name:myNm,isBot:false,bg:UNO_AV_COLORS[0]});
    for(let i=0;i<unoCfg.bots;i++)players.push({id:"b"+i,name:UNO_BOT_NAMES[i]||("Bot "+(i+1)),isBot:true,bg:UNO_AV_COLORS[(i+1)%UNO_AV_COLORS.length]});
  }else{
    players=unoCfg.players.map((s,i)=>({id:"p"+i,name:(s||"").trim()||("Player "+(i+1)),isBot:false,bg:UNO_AV_COLORS[i%UNO_AV_COLORS.length]}));
  }
  const deckInfo=unoDeckSummary(unoCfg.deckMode||"auto",players.length,variant);
  const deck=unoBuildDeck(unoCfg.deckMode||"auto",players.length,variant);
  const side="light";
  const hands={};
  const scores={},wins={};
  players.forEach(p=>{
    hands[p.id]=unoSortCards(deck.splice(0,7),side);
    scores[p.id]=+(prevScores[p.id]||0);
    wins[p.id]=+(prevWins[p.id]||0);
  });
  let starterIdx=deck.findIndex(c=>{const p=unoParse(c,side);return !p.isAction});
  if(starterIdx<0)starterIdx=deck.length-1;
  const topCard=deck.splice(starterIdx,1)[0];
  const activeColor=unoParse(topCard,side).c;
  const turnIdx=isAi?0:(Math.random()*players.length|0);
  unoOff={
    variant,
    side,
    mode:unoCfg.mode,
    phase:"playing",
    subPhase:"play",
    roundNo,
    players,
    hands,
    deck,
    discard:[],
    topCard,
    prevCards:[],
    activeColor,
    dir:1,
    turnIdx,
    drawStack:0,
    pendingCardId:"",
    unoCalled:{},
    unoVulnerable:{},
    scores,
    wins,
    playToFinish:Boolean(unoCfg.playToFinish&&!unoCfg.teams&&players.length>=3),finishOrder:[],teams:unoCfg.teams||null,winningTeam:0,
    winnerId:"",
    lastRoundPts:0,
    handoff:!isAi,
    deckLabel:deckInfo.label,
    rules:{stack:!!unoCfg.stack,drawUntil:!!unoCfg.drawUntil,sevenZero:(!isFl&&!!unoCfg.sevenZero)},
    event:{type:"info",text:(isFl?"☀️ Light Side! ":"")+players[turnIdx].name+" goes first! Match "+UNO_COLOR_META[activeColor].name+" or "+unoParse(topCard,side).v+"."},
    freshSet:new Set()
  };
  cgScreen="uno-off-game";
  if(window.CHIF_SFX)window.CHIF_SFX.play("cardDeal");
  cgRender();
  unoOffScheduleAi();
}

function unoOffCurPlayer(){return unoOff?unoOff.players[unoOff.turnIdx]:null}
function unoOffViewerId(){
  if(!unoOff)return "";
  return unoOff.mode==="ai"?"p0":unoOff.players[unoOff.turnIdx].id;
}

function unoOffTryPlay(cardId){
  if(!unoOff||unoOff.phase!=="playing"||unoOff.handoff)return;
  const cur=unoOffCurPlayer();
  if(!cur||cur.isBot)return;
  const side=unoOff.side||"light";
  if(unoOff.subPhase==="drawn"&&cardId!==unoOff.pendingCardId)return;
  if(!unoCanPlay(cardId,unoOff.topCard,unoOff.activeColor,unoOff.drawStack,unoOff.rules,side))return;
  const p=unoParse(cardId,side);
  if(p.isWild){
    unoWildPick={cardId};
    if(window.CHIF_SFX)window.CHIF_SFX.play("modal");
    cgRender();return;
  }
  const offFin=Array.isArray(unoOff.finishOrder)?unoOff.finishOrder:[];
  const offSwapTargets=unoOff.players.filter(pl=>pl.id!==cur.id&&!offFin.includes(pl.id)&&(unoOff.hands[pl.id]||[]).length>0);
  if(unoOff.rules.sevenZero&&p.v==="7"&&(unoOff.hands[cur.id]||[]).length>1&&offSwapTargets.length>0){
    unoSwapPick={cardId};
    if(window.CHIF_SFX)window.CHIF_SFX.play("modal");
    cgRender();return;
  }
  unoOffPlayCard(cardId,"","");
}

function unoOffPlayCard(cardId,chosenColor,swapTargetId){
  if(!unoOff||unoOff.phase!=="playing")return;
  const cur=unoOffCurPlayer();
  const isFl=unoNormVariant(unoOff.variant)==="flip";
  const playSide=isFl?(unoOff.side||"light"):"light";
  const hand=unoOff.hands[cur.id]||[];
  const idx=hand.indexOf(cardId);
  if(idx<0)return;
  hand.splice(idx,1);
  unoOff.hands[cur.id]=unoSortCards(hand,playSide);
  Object.keys(unoOff.unoVulnerable).forEach(k=>{if(k!==cur.id)unoOff.unoVulnerable[k]=false});
  unoOff.prevCards=[...unoOff.prevCards,unoOff.topCard].slice(-2);
  unoOff.discard.push(unoOff.topCard);
  unoOff.topCard=cardId;
  unoOff.subPhase="play";
  unoOff.pendingCardId="";
  unoOff.freshSet=new Set();

  const p=unoParse(cardId,playSide);
  const validCols=unoColorsForSide(playSide);
  unoOff.activeColor=p.isWild?(validCols.includes(chosenColor)?chosenColor:validCols[0]):p.c;

  if(!Array.isArray(unoOff.finishOrder))unoOff.finishOrder=[];let offJustFinished=false;
  if(unoOff.hands[cur.id].length===0){
    const pts=unoOff.players.reduce((s,pl)=>(pl.id===cur.id||unoOff.finishOrder.includes(pl.id))?s:(s+unoHandPoints(unoOff.hands[pl.id],playSide)),0);
    if(unoOff.teams&&unoOff.teams.t1&&unoOff.teams.t2){
      unoOff.winningTeam=trTeamNumOf(cur.name,unoOff.teams)||trTeamNumOf(cur.id,unoOff.teams);unoOff.scores[cur.id]=(unoOff.scores[cur.id]||0)+pts;unoOff.wins[cur.id]=(unoOff.wins[cur.id]||0)+1;unoOff.winnerId=cur.id;unoOff.finishOrder=[cur.id,...unoOff.players.filter(pl=>pl.id!==cur.id).map(pl=>pl.id)];unoOff.lastRoundPts=pts;unoOff.phase="over";unoStopAiTimer();if(window.CHIF_BGM)window.CHIF_BGM.stop();if(H.fsActive)fsExit(true);document.body.classList.remove("uno-wide","tv-screen-on","tv-ctrl-on","tv-ctrl-land");document.documentElement.classList.remove("tv-ctrl-land-html");if(window.CHIF_SFX)window.CHIF_SFX.play("unoWin");cgScreen="uno-off-over";cgRender();return;
    }
    if(!unoOff.finishOrder.includes(cur.id))unoOff.finishOrder.push(cur.id);
    if(unoOff.finishOrder.length===1){unoOff.scores[cur.id]=(unoOff.scores[cur.id]||0)+pts;unoOff.wins[cur.id]=(unoOff.wins[cur.id]||0)+1;unoOff.winnerId=cur.id;unoOff.lastRoundPts=pts;}
    const remA=unoOff.players.filter(pl=>!unoOff.finishOrder.includes(pl.id));
    if(unoOff.playToFinish&&remA.length>=2){offJustFinished=true;}
    else{remA.sort((a,b)=>(unoOff.hands[a.id].length-unoOff.hands[b.id].length)||(unoHandPoints(unoOff.hands[a.id],playSide)-unoHandPoints(unoOff.hands[b.id],playSide)));remA.forEach(pl=>unoOff.finishOrder.push(pl.id));unoOff.winnerId=unoOff.finishOrder[0]||cur.id;unoOff.phase="over";if(!cur.isAi&&typeof bgRecordWin==="function")bgRecordWin(cur.name,"uno","");unoStopAiTimer();if(window.CHIF_BGM)window.CHIF_BGM.stop();if(H.fsActive)fsExit(true);document.body.classList.remove("uno-wide","tv-screen-on","tv-ctrl-on","tv-ctrl-land");document.documentElement.classList.remove("tv-ctrl-land-html");if(window.CHIF_SFX)window.CHIF_SFX.play("unoWin");cgScreen="uno-off-over";cgRender();return;}
  }

  if(unoOff.hands[cur.id].length===1){
    if(cur.isBot){
      if(Math.random()<0.78){unoOff.unoCalled[cur.id]=true;unoOff.unoVulnerable[cur.id]=false;}
      else{unoOff.unoCalled[cur.id]=false;unoOff.unoVulnerable[cur.id]=true;}
    }else{
      if(!unoOff.unoCalled[cur.id])unoOff.unoVulnerable[cur.id]=true;
    }
  }else{
    unoOff.unoCalled[cur.id]=false;unoOff.unoVulnerable[cur.id]=false;
  }

  const offIds=unoOff.players.map(pl=>pl.id);
  const offActiveCnt=unoOff.players.filter(pl=>!unoOff.finishOrder.includes(pl.id)).length;
  const offNextPl=unoOff.players[unoNextActiveIdx(offIds,unoOff.turnIdx,unoOff.dir,1,unoOff.finishOrder)];
  let steps=1,evType="info",evText=cur.name+" played "+unoCardTitle(cardId,playSide)+".";
  let didFlipTo="",hitFlyCnt=0;

  if(p.v==="FL"&&isFl){
    const newSide=(playSide==="dark"?"light":"dark");
    unoOff.side=newSide;
    didFlipTo=newSide;
    unoOff.deck.reverse();
    unoOff.discard.reverse();
    unoOff.prevCards=[];
    unoOff.drawStack=0;
    unoOff.players.forEach(pl=>{unoOff.hands[pl.id]=unoSortCards(unoOff.hands[pl.id],newSide)});
    const newTop=unoParse(unoOff.topCard,newSide);
    const newCols=unoColorsForSide(newSide);
    unoOff.activeColor=newTop.isWild?(unoBotPickColor(unoOff.hands[cur.id],newSide)||newCols[0]):newTop.c;
    steps=1;evType="uno";
    evText=(newSide==="dark"?"🌙 FLIP TO DARK SIDE! ":"☀️ FLIP TO LIGHT SIDE! ")+cur.name+" flipped every card! Active color: "+UNO_COLOR_META[unoOff.activeColor].name+".";
    if(window.CHIF_SFX)window.CHIF_SFX.play("unoFlip",newSide);
  }else if(p.v==="SA"){
    steps=offJustFinished?1:0;evType="action";
    evText="⊘⊘ SKIP EVERYONE! "+cur.name+" skipped the entire table and goes again!";
    if(window.CHIF_SFX)window.CHIF_SFX.play("unoSkipAll");
  }else if(p.v==="SK"){
    const skipped=offNextPl;
    steps=2;evType="action";
    evText="⊘ "+cur.name+" skipped "+skipped.name+"!";
    if(window.CHIF_SFX)window.CHIF_SFX.play("unoSkip");
  }else if(p.v==="RV"){
    if(offActiveCnt<=2&&!offJustFinished){
      steps=2;evType="action";
      evText="⇄ "+cur.name+" reversed — goes again!";
    }else{
      unoOff.dir=-unoOff.dir;steps=1;evType="action";
      evText="⇄ "+cur.name+" reversed direction ("+(unoOff.dir===1?"Clockwise":"Counter-Clockwise")+")!";
    }
    if(window.CHIF_SFX)window.CHIF_SFX.play("unoReverse");
  }else if(p.v==="D1"){
    if(unoOff.rules.stack){
      unoOff.drawStack+=1;steps=1;evType="danger";
      evText="⚡ "+cur.name+" dropped +1! Stack is +"+unoOff.drawStack+" on "+offNextPl.name+"!";
    }else{
      const vic=offNextPl;
      const dc=unoDrawOne(unoOff.deck,unoOff.discard);if(dc)unoOff.hands[vic.id].push(dc);
      unoOff.hands[vic.id]=unoSortCards(unoOff.hands[vic.id],playSide);
      unoOff.unoCalled[vic.id]=false;unoOff.unoVulnerable[vic.id]=false;
      hitFlyCnt=1;steps=2;evType="danger";
      evText="⚡ "+cur.name+" hit "+vic.name+" with Draw +1 & skipped them!";
    }
    if(window.CHIF_SFX)window.CHIF_SFX.play("unoDraw2");
  }else if(p.v==="D2"||p.v==="WD2"){
    const isW=(p.v==="WD2");
    if(unoOff.rules.stack){
      unoOff.drawStack+=2;steps=1;evType="danger";
      evText="💥 "+cur.name+" dropped "+(isW?("Wild +2 ("+UNO_COLOR_META[unoOff.activeColor].name+")"):"+2")+"! Stack is +"+unoOff.drawStack+" on "+offNextPl.name+"!";
    }else{
      const vic=offNextPl;
      for(let k=0;k<2;k++){const dc=unoDrawOne(unoOff.deck,unoOff.discard);if(dc)unoOff.hands[vic.id].push(dc)}
      unoOff.hands[vic.id]=unoSortCards(unoOff.hands[vic.id],playSide);
      unoOff.unoCalled[vic.id]=false;unoOff.unoVulnerable[vic.id]=false;
      hitFlyCnt=2;steps=2;evType="danger";
      evText="💥 "+cur.name+" hit "+vic.name+" with "+(isW?("Wild +2 ("+UNO_COLOR_META[unoOff.activeColor].name+")"):"+2 cards")+" & skipped them!";
    }
    if(window.CHIF_SFX){
      const vc=unoOff.activeColor;
      window.CHIF_SFX.play("unoDraw2");
      if(isW)setTimeout(()=>window.CHIF_SFX?.play("unoColor",vc),180);
    }
  }else if(p.v==="D5"){
    if(unoOff.rules.stack){
      unoOff.drawStack+=5;steps=1;evType="danger";
      evText="💀 "+cur.name+" dropped DARK +5! Stack is +"+unoOff.drawStack+" on "+offNextPl.name+"!";
    }else{
      const vic=offNextPl;
      for(let k=0;k<5;k++){const dc=unoDrawOne(unoOff.deck,unoOff.discard);if(dc)unoOff.hands[vic.id].push(dc)}
      unoOff.hands[vic.id]=unoSortCards(unoOff.hands[vic.id],playSide);
      unoOff.unoCalled[vic.id]=false;unoOff.unoVulnerable[vic.id]=false;
      hitFlyCnt=5;steps=2;evType="danger";
      evText="💀 "+cur.name+" slammed "+vic.name+" with +5 cards & skipped them!";
    }
    if(window.CHIF_SFX)window.CHIF_SFX.play("unoDraw5");
  }else if(p.v==="WDC"){
    const vic=offNextPl;
    let drawnCnt=0,guard=0;
    while(guard<25){
      guard++;
      const dc=unoDrawOne(unoOff.deck,unoOff.discard);
      if(!dc)break;
      unoOff.hands[vic.id].push(dc);drawnCnt++;
      const dp=unoParse(dc,playSide);
      if(!dp.isWild&&dp.c===unoOff.activeColor)break;
    }
    unoOff.hands[vic.id]=unoSortCards(unoOff.hands[vic.id],playSide);
    unoOff.unoCalled[vic.id]=false;unoOff.unoVulnerable[vic.id]=false;
    hitFlyCnt=drawnCnt;steps=2;evType="danger";
    evText="🎨 WILD DRAW COLOR! "+vic.name+" drew "+drawnCnt+" card"+(drawnCnt===1?"":"s")+" until hitting "+UNO_COLOR_META[unoOff.activeColor].name+"!";
    if(window.CHIF_SFX)window.CHIF_SFX.play("unoDrawColor");
  }else if(p.v==="WL"){
    evType="action";
    evText="🌈 "+cur.name+" played Wild — color is now "+UNO_COLOR_META[unoOff.activeColor].name+"!";
    if(window.CHIF_SFX){
      const vc=unoOff.activeColor;
      window.CHIF_SFX.play("unoWild");
      setTimeout(()=>window.CHIF_SFX?.play("unoColor",vc),120);
    }
  }else if(p.v==="D4"){
    if(unoOff.rules.stack){
      unoOff.drawStack+=4;steps=1;evType="danger";
      evText="💥 "+cur.name+" dropped Wild +4 ("+UNO_COLOR_META[unoOff.activeColor].name+")! Stack is +"+unoOff.drawStack+" on "+offNextPl.name+"!";
    }else{
      const vic=offNextPl;
      for(let k=0;k<4;k++){const dc=unoDrawOne(unoOff.deck,unoOff.discard);if(dc)unoOff.hands[vic.id].push(dc)}
      unoOff.hands[vic.id]=unoSortCards(unoOff.hands[vic.id],playSide);
      unoOff.unoCalled[vic.id]=false;unoOff.unoVulnerable[vic.id]=false;
      hitFlyCnt=4;steps=2;evType="danger";
      evText="💥 "+cur.name+" hit "+vic.name+" with Wild +4 ("+UNO_COLOR_META[unoOff.activeColor].name+")!";
    }
    if(window.CHIF_SFX){
      const vc=unoOff.activeColor;
      window.CHIF_SFX.play("unoDraw4",unoOff.drawStack||4);
      setTimeout(()=>window.CHIF_SFX?.play("unoColor",vc),230);
    }
  }else if(unoOff.rules.sevenZero&&p.v==="7"&&!offJustFinished&&swapTargetId&&swapTargetId!==cur.id&&!unoOff.finishOrder.includes(swapTargetId)&&(unoOff.hands[swapTargetId]?.length||0)>0){
    const tmp=unoOff.hands[cur.id];
    unoOff.hands[cur.id]=unoSortCards(unoOff.hands[swapTargetId],playSide);
    unoOff.hands[swapTargetId]=unoSortCards(tmp,playSide);
    unoOff.unoCalled={};unoOff.unoVulnerable={};
    const tgtPl=unoOff.players.find(pl=>pl.id===swapTargetId);
    evType="action";
    evText="🔀 7-SWAP! "+cur.name+" swapped hands with "+(tgtPl?.name||"opponent")+"!";
    if(window.CHIF_SFX)window.CHIF_SFX.play("unoSwap");
  }else if(unoOff.rules.sevenZero&&p.v==="0"){
    const activePls=unoOff.players.filter(pl=>!unoOff.finishOrder.includes(pl.id)&&(unoOff.hands[pl.id]||[]).length>0);
    if(activePls.length>=2){
      const oldHands=activePls.map(pl=>unoOff.hands[pl.id]);
      activePls.forEach((pl,i)=>{
        const fromIdx=unoNextIndex(i,-unoOff.dir,activePls.length,1);
        unoOff.hands[pl.id]=unoSortCards(oldHands[fromIdx],playSide);
      });
      unoOff.unoCalled={};unoOff.unoVulnerable={};
      evType="action";
      evText="🌀 0-ROTATE! Active players passed their hands "+(unoOff.dir===1?"clockwise":"counter-clockwise")+"!";
      if(window.CHIF_SFX)window.CHIF_SFX.play("unoSwap");
    }else{
      if(window.CHIF_SFX)window.CHIF_SFX.play("unoPlay");
    }
  }else{
    if(window.CHIF_SFX)window.CHIF_SFX.play("unoPlay");
  }

  if(unoOff.hands[cur.id].length===1&&unoOff.unoCalled[cur.id]){
    evType="uno";
    evText="🔥 "+cur.name+" shouted UNO! ("+evText+")";
    if(cur.isBot){
      const delayMs=p.isWild?620:80;
      const botName=cur.name,botPhoto=cur.photo||"",botInit=cur.init||(cur.name||"B")[0],botBg=cur.bg||"#ffd54a";
      setTimeout(()=>{
        if(!unoOff||unoOff.phase!=="playing")return;
        if(window.CHIF_SFX)window.CHIF_SFX.play("unoShout");
        unoTriggerShoutPopup(botName,botPhoto,botInit,botBg);
      },delayMs);
    }
  }

  const nowTs=Date.now();
  const flareCol=UNO_COLOR_META[unoOff.activeColor]?.hex||"#ffd54a";
  unoOff.lastAction={type:"play",byUid:cur.id,card:cardId,side:playSide,color:unoOff.activeColor,ts:nowTs};
  if(cur.id!==unoOffViewerId()){
    cgQueueFlight({fromUid:cur.id,toType:"pile",count:1,isUno:true,flareColor:flareCol});
  }
  if(hitFlyCnt>0&&offNextPl){
    cgQueueFlight({fromType:"deck",toUid:offNextPl.id,count:Math.min(8,hitFlyCnt),isUno:true,delayMs:340});
  }
  if(offJustFinished){const pl=unoOff.finishOrder.length;evType="book";evText=(pl===1?"🥇 1st":pl===2?"🥈 2nd":"🥉 3rd")+"! "+cur.name+" finished! Battle continues for #"+(pl+1)+"!";}
  unoOff.event={type:evType,text:evText};
  const nextIdx=steps===0?unoOff.turnIdx:unoNextActiveIdx(unoOff.players.map(pl=>pl.id),unoOff.turnIdx,unoOff.dir,steps,unoOff.finishOrder);
  const changedPlayer=nextIdx!==unoOff.turnIdx;
  unoOff.turnIdx=nextIdx;
  const isSpecialAction=(p.v==="D5"||p.v==="D4"||p.v==="D2"||p.v==="WD2"||p.v==="D1"||p.v==="WDC"||p.v==="SK"||p.v==="SA"||p.v==="RV"||p.v==="WL"||Boolean(didFlipTo)||(unoOff.rules.sevenZero&&(p.v==="7"||p.v==="0")));
  const extraPause=didFlipTo?1550:(isSpecialAction?980:0);
  cgRender();
  requestAnimationFrame(()=>{
    cgTriggerPileFlare(flareCol);
    if(didFlipTo){
      unoTriggerFlipTransition(didFlipTo,cur.name);
    }else if(p.v==="D5"){
      cgTriggerActionFlare("💀","DARK +"+(unoOff.drawStack||5)+"!",cur.name+" unleashed +5!","fire");
    }else if(p.v==="SA"){
      cgTriggerActionFlare("⊘⊘","SKIP EVERYONE!",cur.name+" goes again!","wild");
    }else if(p.v==="WDC"){
      cgTriggerActionFlare("🎨","WILD DRAW COLOR!",UNO_COLOR_META[unoOff.activeColor]?.name||"","wild");
    }else if(p.v==="D4"||p.v==="WD2"){
      cgTriggerActionFlare("💥","WILD +"+(unoOff.drawStack||(p.v==="D4"?4:2))+"!",cur.name+" → "+(UNO_COLOR_META[unoOff.activeColor]?.name||""),"wild");
    }else if(p.v==="D2"||p.v==="D1"){
      cgTriggerActionFlare("⚡","DRAW +"+(unoOff.drawStack||(p.v==="D2"?2:1))+"!",cur.name+" dropped a draw card!","fire");
    }else if(p.v==="SK"){
      cgTriggerActionFlare("⊘","SKIPPED!",offNextPl?(offNextPl.name+" lost their turn!"):cur.name,"ice");
    }else if(p.v==="RV"){
      cgTriggerActionFlare("⇄","REVERSE!",unoOff.dir===1?"↻ Clockwise":"↺ Counter-Clockwise","gold");
    }else if(p.v==="WL"){
      cgTriggerActionFlare("🌈","WILD COLOR!",cur.name+" picked "+(UNO_COLOR_META[unoOff.activeColor]?.name||""),"wild");
    }
  });
  if(unoOff.mode==="pass"&&changedPlayer){
    const hDelay=didFlipTo?1400:(isSpecialAction?1050:720);
    setTimeout(()=>{if(unoOff&&unoOff.phase==="playing"){unoOff.handoff=true;cgRender();}},hDelay);
    return;
  }
  unoOffScheduleAi(extraPause);
}

function unoOffDraw(){
  if(!unoOff||unoOff.phase!=="playing"||unoOff.handoff)return;
  const cur=unoOffCurPlayer();
  const side=unoOff.side||"light";
  Object.keys(unoOff.unoVulnerable).forEach(k=>{if(k!==cur.id)unoOff.unoVulnerable[k]=false});
  unoOff.unoCalled[cur.id]=false;unoOff.unoVulnerable[cur.id]=false;
  unoOff.freshSet=new Set();

  if(unoOff.drawStack>0){
    const amt=unoOff.drawStack;
    const drawn=[];
    for(let k=0;k<amt;k++){const c=unoDrawOne(unoOff.deck,unoOff.discard);if(c){unoOff.hands[cur.id].push(c);drawn.push(c)}}
    unoOff.hands[cur.id]=unoSortCards(unoOff.hands[cur.id],side);
    if(!cur.isBot)unoOff.freshSet=new Set(drawn);
    unoOff.drawStack=0;
    unoOff.lastAction={type:"draw",byUid:cur.id,count:drawn.length,stacked:true,ts:Date.now()};
    cgQueueFlight({fromType:"deck",toUid:cur.id,count:Math.min(8,drawn.length),isUno:true});
    unoOff.event={type:"danger",text:"💥 "+cur.name+" drew "+drawn.length+" stacked cards!"};
    unoOff.turnIdx=unoNextActiveIdx(unoOff.players.map(pl=>pl.id),unoOff.turnIdx,unoOff.dir,1,unoOff.finishOrder);
    if(unoOff.mode==="pass")unoOff.handoff=true;
    cgRender();unoOffScheduleAi();return;
  }

  if(unoOff.rules.drawUntil){
    const drawn=[];
    let playable=null,guard=0;
    while(guard<40){
      guard++;
      const c=unoDrawOne(unoOff.deck,unoOff.discard);
      if(!c)break;
      unoOff.hands[cur.id].push(c);
      drawn.push(c);
      if(unoCanPlay(c,unoOff.topCard,unoOff.activeColor,0,unoOff.rules,side)){playable=c;break}
    }
    unoOff.hands[cur.id]=unoSortCards(unoOff.hands[cur.id],side);
    unoOff.lastAction={type:"draw",byUid:cur.id,count:drawn.length,ts:Date.now()};
    if(drawn.length)cgQueueFlight({fromType:"deck",toUid:cur.id,count:Math.min(8,drawn.length),isUno:true});
    if(playable&&!cur.isBot){
      unoOff.freshSet=new Set(drawn);
      unoOff.subPhase="drawn";
      unoOff.pendingCardId=playable;
      unoOff.event={type:"info",text:cur.name+" drew "+drawn.length+" and hit "+unoCardTitle(playable,side)+"!"};
      cgRender();return;
    }
    if(playable&&cur.isBot){
      unoOff.event={type:"info",text:"🃏 "+cur.name+" drew "+drawn.length+" card"+(drawn.length===1?"":"s")+" and found a match…"};
      cgRender();
      unoStopAiTimer();
      const bId=cur.id,pCard=playable;
      unoAiTimer=setTimeout(()=>{
        unoAiTimer=null;
        if(!unoOff||unoOff.phase!=="playing"||unoOffCurPlayer()?.id!==bId)return;
        const col=unoBotPickColor(unoOff.hands[bId],unoOff.side||"light");
        const sw=unoBotPickSwap(bId);
        unoOffPlayCard(pCard,col,sw);
      },980);
      return;
    }
    unoOff.event={type:"info",text:cur.name+" drew "+drawn.length+" — deck empty, turn passed."};
    unoOff.turnIdx=unoNextActiveIdx(unoOff.players.map(pl=>pl.id),unoOff.turnIdx,unoOff.dir,1,unoOff.finishOrder);
    if(unoOff.mode==="pass")unoOff.handoff=true;
    cgRender();unoOffScheduleAi();return;
  }

  const c=unoDrawOne(unoOff.deck,unoOff.discard);
  if(window.CHIF_SFX)window.CHIF_SFX.play("unoDraw");
  if(!c){
    unoOff.event={type:"info",text:"Deck empty! Turn passes to next player."};
    unoOff.turnIdx=unoNextActiveIdx(unoOff.players.map(pl=>pl.id),unoOff.turnIdx,unoOff.dir,1,unoOff.finishOrder);
    if(unoOff.mode==="pass")unoOff.handoff=true;
    cgRender();unoOffScheduleAi();return;
  }
  unoOff.hands[cur.id].push(c);
  unoOff.hands[cur.id]=unoSortCards(unoOff.hands[cur.id],side);
  unoOff.lastAction={type:"draw",byUid:cur.id,count:1,ts:Date.now()};
  cgQueueFlight({fromType:"deck",toUid:cur.id,count:1,isUno:true});
  if(unoCanPlay(c,unoOff.topCard,unoOff.activeColor,0,unoOff.rules,side)){
    if(cur.isBot){
      unoOff.event={type:"info",text:"🃏 "+cur.name+" drew a playable card…"};
      cgRender();
      unoStopAiTimer();
      const bId=cur.id,pCard=c;
      unoAiTimer=setTimeout(()=>{
        unoAiTimer=null;
        if(!unoOff||unoOff.phase!=="playing"||unoOffCurPlayer()?.id!==bId)return;
        const col=unoBotPickColor(unoOff.hands[bId],unoOff.side||"light");
        const sw=unoBotPickSwap(bId);
        unoOffPlayCard(pCard,col,sw);
      },980);
      return;
    }
    unoOff.freshSet=new Set([c]);
    unoOff.subPhase="drawn";
    unoOff.pendingCardId=c;
    unoOff.event={type:"info",text:cur.name+" drew a playable card ("+unoCardTitle(c,side)+")!"};
    cgRender();return;
  }
  if(!cur.isBot)unoOff.freshSet=new Set([c]);
  unoOff.event={type:"info",text:cur.name+" drew 1 card and passed."};
  unoOff.turnIdx=unoNextActiveIdx(unoOff.players.map(pl=>pl.id),unoOff.turnIdx,unoOff.dir,1,unoOff.finishOrder);
  if(unoOff.mode==="pass")unoOff.handoff=true;
  cgRender();unoOffScheduleAi();
}

function unoOffKeepDrawn(){
  if(!unoOff||unoOff.subPhase!=="drawn")return;
  const cur=unoOffCurPlayer();
  unoOff.subPhase="play";unoOff.pendingCardId="";
  unoOff.event={type:"info",text:cur.name+" kept the drawn card and passed."};
  unoOff.turnIdx=unoNextActiveIdx(unoOff.players.map(pl=>pl.id),unoOff.turnIdx,unoOff.dir,1,unoOff.finishOrder);
  if(unoOff.mode==="pass")unoOff.handoff=true;
  if(window.CHIF_SFX)window.CHIF_SFX.play("soft");
  cgRender();unoOffScheduleAi();
}

function unoOffShout(){
  if(!unoOff||unoOff.phase!=="playing")return;
  const myId=unoOffViewerId();
  const cnt=(unoOff.hands[myId]||[]).length;
  if(cnt<=2){
    unoOff.unoCalled[myId]=true;
    unoOff.unoVulnerable[myId]=false;
    const pl=unoOff.players.find(p=>p.id===myId);
    unoOff.lastAction={type:"shout",byUid:myId,ts:Date.now()};
    unoOff.event={type:"uno",text:"🔥 "+(pl?.name||"Player")+" shouted UNO!"};
    if(window.CHIF_SFX)window.CHIF_SFX.play("unoShout");
    cgRender();
    requestAnimationFrame(()=>unoTriggerShoutPopup(pl?.name||"Player",pl?.photo||"",pl?.init||"P",pl?.bg||"#ffd54a"));
  }
}

function unoOffCatch(targetId){
  if(!unoOff||unoOff.phase!=="playing"||!targetId)return;
  if(!unoOff.unoVulnerable[targetId]||(unoOff.hands[targetId]||[]).length!==1)return;
  const side=unoOff.side||"light";
  for(let k=0;k<2;k++){const c=unoDrawOne(unoOff.deck,unoOff.discard);if(c)unoOff.hands[targetId].push(c)}
  unoOff.hands[targetId]=unoSortCards(unoOff.hands[targetId],side);
  unoOff.unoVulnerable[targetId]=false;unoOff.unoCalled[targetId]=false;
  const pl=unoOff.players.find(p=>p.id===targetId);
  unoOff.lastAction={type:"catch",byUid:targetId,count:2,ts:Date.now()};
  cgQueueFlight({fromType:"deck",toUid:targetId,count:2,isUno:true});
  unoOff.event={type:"danger",text:"🚨 CAUGHT! "+(pl?.name||"Player")+" forgot to call UNO and drew +2 cards!"};
  if(window.CHIF_SFX)window.CHIF_SFX.play("unoCatch");
  cgRender();
}

function unoBotPickColor(hand,side="light"){
  const cols=unoColorsForSide(side);
  const cnt={};cols.forEach(c=>cnt[c]=0);
  (hand||[]).forEach(c=>{const p=unoParse(c,side);if(!p.isWild&&cnt[p.c]!=null)cnt[p.c]++});
  return cols.slice().sort((a,b)=>cnt[b]-cnt[a])[0]||cols[0];
}
function unoBotPickSwap(botId){
  if(!unoOff)return "";
  const fin=Array.isArray(unoOff.finishOrder)?unoOff.finishOrder:[];
  const others=unoOff.players.filter(p=>p.id!==botId&&!fin.includes(p.id)&&(unoOff.hands[p.id]||[]).length>0);
  others.sort((a,b)=>(unoOff.hands[a.id]||[]).length-(unoOff.hands[b.id]||[]).length);
  return others[0]?.id||"";
}

function unoOffScheduleAi(extraMs=0){
  unoStopAiTimer();
  if(!unoOff||unoOff.phase!=="playing"||unoOff.mode!=="ai")return;
  const cur=unoOffCurPlayer();
  if(!cur||!cur.isBot)return;
  unoAiTimer=setTimeout(()=>{
    unoAiTimer=null;
    if(!unoOff||unoOff.phase!=="playing")return;
    if(unoOff.unoVulnerable["p0"]&&(unoOff.hands["p0"]||[]).length===1&&Math.random()<0.45){
      unoOffCatch("p0");
      unoOffScheduleAi();
      return;
    }
    const bot=unoOffCurPlayer();
    if(!bot||!bot.isBot)return;
    const side=unoOff.side||"light";
    const hand=unoOff.hands[bot.id]||[];
    const playable=hand.filter(c=>unoCanPlay(c,unoOff.topCard,unoOff.activeColor,unoOff.drawStack,unoOff.rules,side));
    if(!playable.length){unoOffDraw();return}
    const nxt=unoOff.players[unoNextActiveIdx(unoOff.players.map(pl=>pl.id),unoOff.turnIdx,unoOff.dir,1,unoOff.finishOrder)];
    const nxtLow=(unoOff.hands[nxt.id]||[]).length<=2;
    const scored=playable.map(cid=>{
      const p=unoParse(cid,side);
      let sc=p.pts;
      if(p.isWild)sc-=35;
      if(p.v==="SA")sc+=48;
      if(p.v==="FL")sc+=(side==="light"?28:14)+(nxtLow?24:0);
      if(nxtLow&&(p.v==="D5"||p.v==="WDC"||p.v==="D4"||p.v==="WD2"||p.v==="D2"||p.v==="D1"||p.v==="SK"||p.v==="RV"))sc+=52;
      if(unoOff.drawStack>0&&(p.v==="D5"||p.v==="D2"||p.v==="D4"||p.v==="D1"||p.v==="WD2"))sc+=65;
      return {cid,sc};
    }).sort((a,b)=>b.sc-a.sc);
    const pick=scored[0].cid;
    const rem=hand.filter(c=>c!==pick);
    const col=unoBotPickColor(rem,side);
    const sw=unoBotPickSwap(bot.id);
    unoOffPlayCard(pick,col,sw);
  },1480+(+extraMs||0));
}

function unoRenderOfflineGame(){
  if(!unoOff){cgScreen="uno-off-setup";cgRender();return}
  const myId=unoOffViewerId();
  const cur=unoOffCurPlayer();
  const isFl=unoNormVariant(unoOff.variant)==="flip";
  const side=isFl?(unoOff.side||"light"):"light";
  const oppSide=(side==="dark"?"light":"dark");
  const isMyTurn=cur.id===myId;
  const myHand=unoOff.hands[myId]||[];
  const myIdx=Math.max(0,unoOff.players.findIndex(p=>p.id===myId));
  const opponents=[];
  const offFinSet=new Set(Array.isArray(unoOff.finishOrder)?unoOff.finishOrder:[]);
  for(let step=1;step<unoOff.players.length;step++){
    const p=unoOff.players[(myIdx+step)%unoOff.players.length];
    const pHand=unoOff.hands[p.id]||[];
    opponents.push({
      id:p.id,name:p.name,photo:"",init:(p.name[0]||"P").toUpperCase(),bg:p.bg,
      cards:pHand.length,
      flipBacks:isFl?pHand.map(cid=>unoFaceStr(cid,oppSide)):null,
      finished:offFinSet.has(p.id),
      isTurn:cur.id===p.id,
      unoCalled:!!unoOff.unoCalled[p.id],
      unoVulnerable:!!unoOff.unoVulnerable[p.id],
      extraPill:trTeamPillHtml(p.name,unoOff.teams)+trFinishPillHtml(p.id,unoOff.finishOrder)
    });
  }
  const canShout=myHand.length===1||(isMyTurn&&myHand.length===2);
  const handoffPl=unoOff.handoff?{name:cur.name,bg:cur.bg,init:(cur.name[0]||"P").toUpperCase()}:null;
  unoRenderTableShell({
    variant:unoOff.variant||"classic",
    side,
    deckTopBack:isFl?unoDeckTopBack(unoOff.deck,side):"",
    showPhoneBacks:unoCfg.flipShowPhones!==false,
    activeColor:unoOff.activeColor,
    dir:unoOff.dir,
    topCard:unoOff.topCard,
    prevCards:unoOff.prevCards,
    deckCount:unoOff.deck.length,
    deckLabel:unoOff.deckLabel||"",
    drawStack:unoOff.drawStack,
    turnName:cur.name,
    isMyTurn,
    myId,
    myHand,
    opponents,
    rules:unoOff.rules,
    subPhase:unoOff.subPhase,
    pendingCardId:unoOff.pendingCardId,
    finishOrder:unoOff.finishOrder||[],
    teams:unoOff.teams||null,
    canShoutUno:canShout&&!unoOff.unoCalled[myId],
    alreadyCalledUno:!!unoOff.unoCalled[myId],
    event:unoOff.event,
    lastAction:unoOff.lastAction||null,
    handoffPlayer:handoffPl,
    freshSet:unoOff.freshSet,
    isOnline:false,
    isHost:false
  });
}

function unoRenderOfflineOver(){
  if(!unoOff){cgScreen="uno-off-setup";cgRender();return}
  const isFl=unoNormVariant(unoOff.variant)==="flip";
  const rows=unoStandingsRows();
  const w=unoOff.players.find(p=>p.id===unoOff.winnerId)||rows[0];
  cgMount('<div class="b-winner"><div>🏆</div><p>'+(isFl?'UNO FLIP! ROUND WINNER':'UNO ROUND WINNER')+'</p><h1>'+cgEsc(w?.name||"Winner")+'</h1>'
    +'<p class="b-winner-caption">Emptied their hand first'+(isFl?(' on the '+(unoOff.side==="dark"?'🌙 Dark Side':'☀️ Light Side')):'')+'! Scored +'+unoOff.lastRoundPts+' pts from opponents’ remaining cards.</p></div>'
    +'<div class="sec"><h3><span>Standings</span><span>Round '+unoOff.roundNo+'</span></h3>'
    +rows.map((r,i)=>'<div class="idg-score-row"><b>'+(i+1)+'.</b><div class="idg-avatar" style="display:grid;place-items:center;font-weight:950;font-size:20px;background:'+r.bg+';color:#16112e">'+cgEsc(r.init)+'</div><div style="min-width:0;flex:1"><b>'+cgEsc(r.name)+'</b><div class="idg-small">'+r.wins+' '+(r.wins===1?'win':'wins')+' · '+r.cards+' '+(r.cards===1?'card':'cards')+' left</div></div><span class="idg-score-num">⭐ '+r.pts+'</span></div>').join('')
    +'</div>'
    +'<button type="button" class="btn" data-cg="uno-off-nextround">Deal Next Round</button>'
    +'<button type="button" class="btn ghost" data-cg="back">Change Settings</button>');
}

// ---------- ONLINE MULTIPLAYER UNO (FIREBASE SYNCED VIA EXISTING CG PATHS) ----------
async function unoOnlineDeal(resetScores){
  if(!cgHost)throw Error("Only the host can deal UNO.");
  let ps=unoOrderedIds();
  if(ps.length<2)throw Error("At least 2 players must join.");
  if(ps.length>16)throw Error("UNO supports up to 16 players.");
  const variant=unoNormVariant(cgMeta.unoVariant||"classic");
  const isFl=(variant==="flip");
  const side="light";
  const teams=(cgMeta.trTeams&&cgMeta.trTeams.t1&&cgMeta.trTeams.t2)?cgMeta.trTeams:null;
  if(teams)ps=trSeatOppositeOrder(ps,teams);
  const playToFinish=Boolean(!teams&&ps.length>=3&&(cgMeta.unoPlayToFinish||(cgMeta.trMatch?.type==="4p"&&cgMeta.unoPlayToFinish!==false)));
  const deckMode=cgMeta.unoDeckMode||"auto";
  const deckInfo=unoDeckSummary(deckMode,ps.length,variant);
  const deck=unoBuildDeck(deckMode,ps.length,variant);
  const hands={},rawHands={},counts={};
  const scores=resetScores?{}:{...(cgState.scores||{})};
  const wins=resetScores?{}:{...(cgState.wins||{})};
  ps.forEach(id=>{
    const h=unoSortCards(deck.splice(0,7),side);
    hands[id]={cards:h};
    rawHands[id]=h;
    counts[id]=h.length;
    if(scores[id]==null)scores[id]=0;
    if(wins[id]==null)wins[id]=0;
  });
  let starterIdx=deck.findIndex(c=>!unoParse(c,side).isAction);
  if(starterIdx<0)starterIdx=deck.length-1;
  const topCard=deck.splice(starterIdx,1)[0];
  const activeColor=unoParse(topCard,side).c;
  const firstUid=ps[Math.random()*ps.length|0],now=Date.now();
  const rules={
    stack:cgMeta.unoStack!==false,
    drawUntil:!!cgMeta.unoDrawUntil,
    sevenZero:(!isFl&&!!cgMeta.unoSevenZero)
  };
  await Promise.all([
    set(cgR("cgDeck"),{cards:deck,discard:[]}),
    set(cgR("cgHands"),hands),
    remove(cgR("cgAction"))
  ]);
  await set(cgR("cgState"),{
    hostUid:H.uid,
    game:"uno",
    variant,
    side,
    flipSeq:0,
    flipBacks:isFl?unoFlipBacksMap(ps,rawHands,side):null,
    deckTopBack:isFl?unoDeckTopBack(deck,side):"",
    phase:"playing",
    subPhase:"play",
    dealId:now,
    roundNo:resetScores?1:((+cgState.roundNo||0)+1),
    order:ps,
    dir:1,
    turnUid:firstUid,
    topCard,
    prevCards:[],
    activeColor,
    drawStack:0,
    pendingCardId:"",
    unoCalled:{},
    unoVulnerable:{},
    rules,
    playToFinish,finishOrder:[],teams,winningTeam:0,
    deckLabel:deckInfo.label,
    deckCount:deck.length,
    counts,
    scores,
    wins,
    winnerUid:"",
    lastRoundPts:0,
    actionSeq:1,
    lastEvent:{type:"info",text:(isFl?"☀️ Light Side! ":"")+cgName(firstUid)+" goes first! Match "+UNO_COLOR_META[activeColor].name+" or "+unoParse(topCard,side).v+".",ts:now}
  });
}

async function unoOnlineTryPlay(cardId){
  if(!cgRoom||cgState.phase!=="playing"||cgState.turnUid!==H.uid)return;
  if(cgState.subPhase==="pick-color"||cgState.subPhase==="pick-swap")return;
  if(cgState.subPhase==="drawn"&&cardId!==cgState.pendingCardId)return;
  const side=cgState.side==="dark"?"dark":"light";
  const rules=cgState.rules||{stack:true,drawUntil:false,sevenZero:false};
  if(!unoCanPlay(cardId,cgState.topCard,cgState.activeColor,+cgState.drawStack||0,rules,side))return;
  const p=unoParse(cardId,side);
  const order=(Array.isArray(cgState.order)?cgState.order:cgIds()).filter(id=>cgPlayers[id]);
  const fin=Array.isArray(cgState.finishOrder)?cgState.finishOrder:[];
  const swapEligible=order.filter(id=>id!==H.uid&&!fin.includes(id)&&(+cgState.counts?.[id]||0)>0);
  if(p.isWild||(rules.sevenZero&&p.v==="7"&&cgHand.length>1&&swapEligible.length>0)){
    await unoOnlineSendAction({type:"uno-play-pick",cardId});
    return;
  }
  await unoOnlineSendAction({type:"uno-play",cardId});
}

async function unoOnlineSendAction(payload){
  if(!cgRoom||cgState.phase!=="playing"||cgBusy)return;
  cgBusy=true;
  const seq=+cgState.actionSeq||1;
  const act={...payload,seq,byUid:H.uid,ts:Date.now()};
  try{
    if((!cgDirectWriteDenied||cgHost)&&cgLiveDeck&&cgLiveHands&&cgProcessingSeq!==seq){
      cgProcessingSeq=seq;
      try{await unoProcessHostAction(act,seq);return}
      catch(e){if(chifIsPermErr(e))cgDirectWriteDenied=true;else throw e}
      finally{if(cgProcessingSeq===seq)cgProcessingSeq=0}
    }
    await set(cgR("cgAction"),act);
  }finally{
    setTimeout(()=>{cgBusy=false},90);
  }
}

async function unoProcessHostAction(act,seq){
  let deckVal=cgLiveDeck,handsRaw=cgLiveHands,st=cgState||{};
  if(!deckVal||!handsRaw||+st.actionSeq!==seq){
    const [deckSnap,handsSnap,stSnap]=await Promise.all([get(cgR("cgDeck")),get(cgR("cgHands")),get(cgR("cgState"))]);
    deckVal=deckSnap.val()||{};handsRaw=handsSnap.val()||{};st=stSnap.val()||{};
  }
  if(st.phase!=="playing"||+st.actionSeq!==seq)return;
  const isNonTurn=act.type==="uno-shout"||act.type==="uno-catch"||act.type==="uno-finish-early";
  if(!isNonTurn&&act.byUid!==st.turnUid)return;

  const isFl=unoNormVariant(st.variant)==="flip";
  let side=isFl?(st.side==="dark"?"dark":"light"):"light";
  let flipSeq=+st.flipSeq||0;
  const deck=Array.isArray(deckVal?.cards)?[...deckVal.cards]:[];
  const discard=Array.isArray(deckVal?.discard)?[...deckVal.discard]:[];
  const order=(Array.isArray(st.order)?st.order:cgIds()).filter(id=>cgPlayers[id]);
  if(order.length<2)return;
  const hands={},counts={};
  order.forEach(id=>{
    hands[id]=unoSortCards(Array.isArray(handsRaw[id]?.cards)?[...handsRaw[id].cards]:[],side);
    counts[id]=hands[id].length;
  });
  const rules=st.rules||{stack:true,drawUntil:false,sevenZero:false};
  const unoCalled={...(st.unoCalled||{})};
  const unoVulnerable={...(st.unoVulnerable||{})};
  const scores={...(st.scores||{})};
  const wins={...(st.wins||{})};
  const now=Date.now();
  const actor=act.byUid;

  // 1. UNO! SHOUT
  if(act.type==="uno-shout"){
    if((hands[actor]||[]).length<=2&&!unoCalled[actor]){
      unoCalled[actor]=true;unoVulnerable[actor]=false;
      await Promise.all([
        remove(cgR("cgAction")),
        update(cgR("cgState"),{
          unoCalled,unoVulnerable,
          actionSeq:seq+1,
          lastEvent:{type:"uno",text:"🔥 "+cgName(actor)+" shouted UNO!",ts:now},
          lastAction:{type:"shout",byUid:actor,ts:now}
        })
      ]);
    }else await remove(cgR("cgAction"));
    return;
  }

  // 2. CATCH SOMEONE WHO FORGOT UNO (+2 penalty)
  if(act.type==="uno-catch"){
    const tgt=act.targetUid||"";
    if(tgt&&tgt!==actor&&unoVulnerable[tgt]&&(hands[tgt]||[]).length===1){
      for(let k=0;k<2;k++){const c=unoDrawOne(deck,discard);if(c)hands[tgt].push(c)}
      hands[tgt]=unoSortCards(hands[tgt],side);
      counts[tgt]=hands[tgt].length;
      unoVulnerable[tgt]=false;unoCalled[tgt]=false;
      await Promise.all([
        set(cgR("cgDeck"),{cards:deck,discard}),
        set(cgR("cgHands/"+tgt),{cards:hands[tgt]}),
        remove(cgR("cgAction"))
      ]);
      await update(cgR("cgState"),{
        deckCount:deck.length,counts,unoCalled,unoVulnerable,
        flipBacks:isFl?unoFlipBacksMap(order,hands,side):null,
        deckTopBack:isFl?unoDeckTopBack(deck,side):"",
        actionSeq:seq+1,
        lastEvent:{type:"danger",text:"🚨 CAUGHT by "+cgName(actor)+"! "+cgName(tgt)+" forgot UNO and drew +2!",ts:now},
        lastAction:{type:"catch",byUid:tgt,callerUid:actor,count:2,ts:now}
      });
    }else await remove(cgR("cgAction"));
    return;
  }

  const finishOrder=Array.isArray(st.finishOrder)?st.finishOrder.filter(id=>order.includes(id)):[];
  const teams=(st.teams&&st.teams.t1&&st.teams.t2)?st.teams:null;
  const playToFinish=Boolean(st.playToFinish&&!teams);
  const rankRemaining=exIds=>{const ex=new Set(exIds||[]);return order.filter(id=>!ex.has(id)).sort((a,b)=>(counts[a]-counts[b])||(unoHandPoints(hands[a],side)-unoHandPoints(hands[b],side)))};
  if(act.type==="uno-finish-early"&&(act.byUid===st.hostUid||cgHost)){
    const fullFin=[...finishOrder,...rankRemaining(finishOrder)];const wUid=fullFin[0]||order[0]||"";
    let winTeam=0;if(teams){const p1=(teams.t1||[]).reduce((s,id)=>s+unoHandPoints(hands[id],side),0),p2=(teams.t2||[]).reduce((s,id)=>s+unoHandPoints(hands[id],side),0);winTeam=p1<p2?1:(p2<p1?2:3);}
    await remove(cgR("cgAction"));await update(cgR("cgState"),{phase:"finished",subPhase:"done",pendingPick:null,drawStack:0,pendingCardId:"",finishOrder:fullFin,winnerUid:wUid,winningTeam:winTeam,actionSeq:seq+1,lastEvent:{type:"book",text:"🏁 Match wrapped! "+fullFin.map((id,i)=>(i+1)+". "+cgName(id)).join(" · "),ts:now}});return;
  }
  const activeCountNow=order.filter(id=>!finishOrder.includes(id)).length;
  const finishActorHelper=async(acColor,extraHandWrites)=>{
    const pts=order.reduce((s,id)=>(id===actor||finishOrder.includes(id))?s:(s+unoHandPoints(hands[id],side)),0);
    if(teams){
      const wt=trTeamNumOf(actor,teams);const duo=wt===1?(teams.t1||[]):(teams.t2||[]);const opp=wt===1?(teams.t2||[]):(teams.t1||[]);
      duo.forEach(id=>{scores[id]=(+scores[id]||0)+pts;wins[id]=(+wins[id]||0)+1});
      const fullFin=[actor,...duo.filter(id=>id!==actor),...opp.filter(id=>order.includes(id))];
      await Promise.all([...extraHandWrites,set(cgR("cgDeck"),{cards:deck,discard}),remove(cgR("cgAction"))]);
      await update(cgR("cgState"),{phase:"finished",subPhase:"done",pendingPick:null,side,flipSeq,flipBacks:isFl?unoFlipBacksMap(order,hands,side):null,deckTopBack:isFl?unoDeckTopBack(deck,side):"",topCard,prevCards,activeColor:acColor,drawStack:0,pendingCardId:"",deckCount:deck.length,counts,scores,wins,finishOrder:fullFin,winnerUid:actor,winningTeam:wt,lastRoundPts:pts,actionSeq:seq+1,lastEvent:{type:"book",text:"🏆 "+(wt===1?"🔵 BLUE TEAM":"🔴 RED TEAM")+" WINS "+(isFl?"UNO FLIP!":"UNO!")+" "+cgName(actor)+" emptied their hand for the duo!",ts:now}});
      return "done";
    }
    if(!finishOrder.includes(actor))finishOrder.push(actor);
    if(finishOrder.length===1){scores[actor]=(+scores[actor]||0)+pts;wins[actor]=(+wins[actor]||0)+1}
    if(playToFinish&&order.filter(id=>!finishOrder.includes(id)).length>=2)return "continue";
    const fullFin=[...finishOrder,...rankRemaining(finishOrder)];const wUid=fullFin[0]||actor;
    await Promise.all([...extraHandWrites,set(cgR("cgDeck"),{cards:deck,discard}),remove(cgR("cgAction"))]);
    await update(cgR("cgState"),{phase:"finished",subPhase:"done",pendingPick:null,side,flipSeq,flipBacks:isFl?unoFlipBacksMap(order,hands,side):null,deckTopBack:isFl?unoDeckTopBack(deck,side):"",topCard,prevCards,activeColor:acColor,drawStack:0,pendingCardId:"",deckCount:deck.length,counts,scores,wins,finishOrder:fullFin,winnerUid:wUid,winningTeam:0,lastRoundPts:pts,actionSeq:seq+1,lastEvent:{type:"book",text:"🏆 "+cgName(wUid)+" WINS "+(isFl?"UNO FLIP!":"UNO!")+" Order: "+fullFin.map((id,i)=>(i+1)+". "+cgName(id)).join(" · "),ts:now}});
    return "done";
  };

  const curIdx=Math.max(0,order.indexOf(st.turnUid));
  let dir=+st.dir===-1?-1:1;
  let drawStack=+st.drawStack||0;
  let topCard=st.topCard;
  let prevCards=Array.isArray(st.prevCards)?[...st.prevCards]:[];
  let activeColor=st.activeColor||(side==="dark"?"P":"R");
  let subPhase="play",pendingCardId="",nextTurnUid=st.turnUid;
  let ev={type:"info",text:"",ts:now},lastAct=null;
  const handWrites=[];

  Object.keys(unoVulnerable).forEach(k=>{if(k!==actor)unoVulnerable[k]=false});

  if(act.type==="uno-play-pick"){
    const cid=String(act.cardId||"");
    if(st.subPhase==="drawn"&&cid!==st.pendingCardId){await remove(cgR("cgAction"));return}
    const idx=hands[actor].indexOf(cid);
    if(idx<0||!unoCanPlay(cid,topCard,activeColor,drawStack,rules,side)){await remove(cgR("cgAction"));return}
    hands[actor].splice(idx,1);
    hands[actor]=unoSortCards(hands[actor],side);
    counts[actor]=hands[actor].length;
    handWrites.push(set(cgR("cgHands/"+actor),{cards:hands[actor]}));

    prevCards=[...prevCards,topCard].slice(-2);
    discard.push(topCard);
    topCard=cid;
    const p=unoParse(cid,side);
    if(hands[actor].length===0){
      if(await finishActorHelper(p.isWild?activeColor:p.c,handWrites)==="done")return;
      const nxtA=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)],pl=finishOrder.length;
      const addStk=p.v==="D4"?4:(p.v==="WD2"?2:0);
      await update(ref(db,"rooms/"+cgRoom),{["cgHands/"+actor]:{cards:hands[actor]},cgDeck:{cards:deck,discard},cgAction:null,"cgState/subPhase":"play","cgState/pendingPick":null,"cgState/topCard":topCard,"cgState/prevCards":prevCards,"cgState/activeColor":p.isWild?activeColor:p.c,"cgState/drawStack":drawStack+addStk,"cgState/pendingCardId":"","cgState/turnUid":nxtA,"cgState/finishOrder":finishOrder,"cgState/deckCount":deck.length,"cgState/counts":counts,"cgState/flipBacks":isFl?unoFlipBacksMap(order,hands,side):null,"cgState/deckTopBack":isFl?unoDeckTopBack(deck,side):"","cgState/scores":scores,"cgState/wins":wins,"cgState/unoCalled":unoCalled,"cgState/unoVulnerable":unoVulnerable,"cgState/actionSeq":seq+1,"cgState/lastEvent":{type:"book",text:(pl===1?"🥇 1st":pl===2?"🥈 2nd":"🥉 3rd")+"! "+cgName(actor)+" finished! Play continues for #"+(pl+1)+"!",ts:now},"cgState/lastAction":{type:"play",byUid:actor,card:cid,side,color:p.isWild?activeColor:p.c,count:1,ts:now}});
      return;
    }
    if(hands[actor].length===1){if(!unoCalled[actor])unoVulnerable[actor]=true}
    else{unoCalled[actor]=false;unoVulnerable[actor]=false}
    const kind=p.isWild?"color":"swap";
    if(kind==="swap"){
      const swapTargets=order.filter(id=>id!==actor&&!finishOrder.includes(id)&&(hands[id]?.length||0)>0);
      if(!swapTargets.length){
        const nxtA=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
        await update(ref(db,"rooms/"+cgRoom),{
          ["cgHands/"+actor]:{cards:hands[actor]},cgDeck:{cards:deck,discard},cgAction:null,
          "cgState/subPhase":"play","cgState/pendingPick":null,"cgState/topCard":topCard,"cgState/prevCards":prevCards,
          "cgState/activeColor":p.c,"cgState/pendingCardId":"","cgState/turnUid":nxtA,"cgState/deckCount":deck.length,
          "cgState/counts":counts,"cgState/flipBacks":isFl?unoFlipBacksMap(order,hands,side):null,"cgState/deckTopBack":isFl?unoDeckTopBack(deck,side):"","cgState/unoCalled":unoCalled,"cgState/unoVulnerable":unoVulnerable,"cgState/actionSeq":seq+1,
          "cgState/lastEvent":{type:"info",text:cgName(actor)+" played "+unoCardTitle(cid,side)+" (no active opponents left to swap).",ts:now},
          "cgState/lastAction":{type:"play",byUid:actor,card:cid,side,color:p.c,count:1,ts:now}
        });
        return;
      }
    }
    const mPick={
      ["cgHands/"+actor]:{cards:hands[actor]},
      cgDeck:{cards:deck,discard},
      cgAction:null,
      "cgState/subPhase":kind==="color"?"pick-color":"pick-swap",
      "cgState/pendingPick":{byUid:actor,cardId:cid,kind,ts:now},
      "cgState/topCard":topCard,
      "cgState/prevCards":prevCards,
      "cgState/activeColor":p.isWild?activeColor:p.c,
      "cgState/pendingCardId":"",
      "cgState/deckCount":deck.length,
      "cgState/counts":counts,
      "cgState/flipBacks":isFl?unoFlipBacksMap(order,hands,side):null,
      "cgState/deckTopBack":isFl?unoDeckTopBack(deck,side):"",
      "cgState/unoCalled":unoCalled,
      "cgState/unoVulnerable":unoVulnerable,
      "cgState/actionSeq":seq+1,
      "cgState/lastEvent":{type:"action",text:kind==="color"?("🎨 "+cgName(actor)+" played "+unoCardTitle(cid,side)+" — choosing next color…"):("🔀 "+cgName(actor)+" played 7-SWAP — choosing who to swap with…"),ts:now},
      "cgState/lastAction":{type:"play",byUid:actor,card:cid,side,picking:kind,count:1,ts:now}
    };
    await update(ref(db,"rooms/"+cgRoom),mPick);
    return;
  }

  if(act.type==="uno-play"||act.type==="uno-finish-pick"){
    const isFinish=(act.type==="uno-finish-pick");
    const cid=isFinish?String(st.pendingPick?.cardId||""):String(act.cardId||"");
    if(isFinish){
      if(!st.pendingPick||st.pendingPick.byUid!==actor||!cid){await remove(cgR("cgAction"));return}
      if(st.pendingPick.kind==="swap"){
        const tgt=act.targetUid||"";
        if(!tgt||tgt===actor||finishOrder.includes(tgt)||(hands[tgt]?.length||0)===0){
          await remove(cgR("cgAction"));return;
        }
      }
    }else{
      if(st.subPhase==="drawn"&&cid!==st.pendingCardId){await remove(cgR("cgAction"));return}
      const idx=hands[actor].indexOf(cid);
      if(idx<0||!unoCanPlay(cid,topCard,activeColor,drawStack,rules,side)){await remove(cgR("cgAction"));return}
      hands[actor].splice(idx,1);
      hands[actor]=unoSortCards(hands[actor],side);
      counts[actor]=hands[actor].length;
      handWrites.push(set(cgR("cgHands/"+actor),{cards:hands[actor]}));
      prevCards=[...prevCards,topCard].slice(-2);
      discard.push(topCard);
      topCard=cid;
    }
    const playSide=side;
    const p=unoParse(cid,playSide);
    const validCols=unoColorsForSide(playSide);
    activeColor=p.isWild?(validCols.includes(act.color)?act.color:validCols[0]):p.c;

    let actorJustFinished=false;
    if(hands[actor].length===0){
      if(await finishActorHelper(activeColor,handWrites)==="done")return;
      actorJustFinished=true;
    }

    if(hands[actor].length===1){
      if(!unoCalled[actor])unoVulnerable[actor]=true;
    }else{
      unoCalled[actor]=false;unoVulnerable[actor]=false;
    }

    let steps=1;
    lastAct={type:"play",byUid:actor,card:cid,side:playSide,color:activeColor,count:1,ts:now};
    ev.text=cgName(actor)+" played "+unoCardTitle(cid,playSide)+".";

    if(p.v==="FL"&&isFl){
      const newSide=(playSide==="dark"?"light":"dark");
      side=newSide;
      flipSeq+=1;
      deck.reverse();
      discard.reverse();
      prevCards=[];
      drawStack=0;
      order.forEach(id=>{hands[id]=unoSortCards(hands[id],newSide)});
      const newTop=unoParse(topCard,newSide);
      const newCols=unoColorsForSide(newSide);
      activeColor=newTop.isWild?(unoBotPickColor(hands[actor],newSide)||newCols[0]):newTop.c;
      steps=1;ev.type="uno";
      ev.text=(newSide==="dark"?"🌙 FLIP TO DARK SIDE! ":"☀️ FLIP TO LIGHT SIDE! ")+cgName(actor)+" flipped every card & the deck! Active color: "+UNO_COLOR_META[activeColor].name+".";
      lastAct={type:"play",byUid:actor,card:cid,side:playSide,flippedTo:newSide,color:activeColor,count:1,ts:now};
    }else if(p.v==="SA"){
      steps=actorJustFinished?1:0;ev.type="action";
      ev.text="⊘⊘ SKIP EVERYONE! "+cgName(actor)+" skipped the whole table and goes again!";
    }else if(p.v==="SK"){
      const skipped=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
      steps=2;ev.type="action";ev.text="⊘ "+cgName(actor)+" skipped "+cgName(skipped)+"!";
    }else if(p.v==="RV"){
      if(activeCountNow<=2&&!actorJustFinished){steps=2;ev.type="action";ev.text="⇄ "+cgName(actor)+" reversed — goes again!"}
      else{dir=-dir;steps=1;ev.type="action";ev.text="⇄ "+cgName(actor)+" reversed direction ("+(dir===1?"Clockwise":"Counter-Clockwise")+")!"}
    }else if(p.v==="D1"){
      if(rules.stack){
        drawStack+=1;steps=1;ev.type="danger";
        const nxt=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
        ev.text="⚡ "+cgName(actor)+" dropped +1! Stack is +"+drawStack+" on "+cgName(nxt)+"!";
      }else{
        const vic=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
        const dc=unoDrawOne(deck,discard);if(dc)hands[vic].push(dc);
        hands[vic]=unoSortCards(hands[vic],side);counts[vic]=hands[vic].length;
        unoCalled[vic]=false;unoVulnerable[vic]=false;
        lastAct={type:"play-hit",byUid:actor,victimUid:vic,card:cid,side:playSide,color:activeColor,hitCount:1,count:1,ts:now};
        steps=2;ev.type="danger";ev.text="⚡ "+cgName(actor)+" hit "+cgName(vic)+" with +1 & skipped them!";
      }
    }else if(p.v==="D2"||p.v==="WD2"){
      const isW=(p.v==="WD2");
      if(rules.stack){
        drawStack+=2;steps=1;ev.type="danger";
        const nxt=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
        ev.text="💥 "+cgName(actor)+" dropped "+(isW?("Wild Draw +2 ("+UNO_COLOR_META[activeColor].name+")"):"+2")+"! Stack is +"+drawStack+" on "+cgName(nxt)+"!";
      }else{
        const vic=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
        for(let k=0;k<2;k++){const dc=unoDrawOne(deck,discard);if(dc)hands[vic].push(dc)}
        hands[vic]=unoSortCards(hands[vic],side);counts[vic]=hands[vic].length;
        unoCalled[vic]=false;unoVulnerable[vic]=false;
        lastAct={type:"play-hit",byUid:actor,victimUid:vic,card:cid,side:playSide,color:activeColor,hitCount:2,count:1,ts:now};
        steps=2;ev.type="danger";ev.text="💥 "+cgName(actor)+" hit "+cgName(vic)+" with "+(isW?("Wild Draw +2 ("+UNO_COLOR_META[activeColor].name+")"):"+2")+" & skipped them!";
      }
    }else if(p.v==="D5"){
      if(rules.stack){
        drawStack+=5;steps=1;ev.type="danger";
        const nxt=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
        ev.text="💀 "+cgName(actor)+" dropped DARK +5! Stack is +"+drawStack+" on "+cgName(nxt)+"!";
      }else{
        const vic=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
        for(let k=0;k<5;k++){const dc=unoDrawOne(deck,discard);if(dc)hands[vic].push(dc)}
        hands[vic]=unoSortCards(hands[vic],side);counts[vic]=hands[vic].length;
        unoCalled[vic]=false;unoVulnerable[vic]=false;
        lastAct={type:"play-hit",byUid:actor,victimUid:vic,card:cid,side:playSide,color:activeColor,hitCount:5,count:1,ts:now};
        steps=2;ev.type="danger";ev.text="💀 "+cgName(actor)+" slammed "+cgName(vic)+" with +5 & skipped them!";
      }
    }else if(p.v==="WDC"){
      const vic=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
      let drawnCnt=0,guard=0;
      while(guard<25){
        guard++;
        const dc=unoDrawOne(deck,discard);
        if(!dc)break;
        hands[vic].push(dc);drawnCnt++;
        const dp=unoParse(dc,side);
        if(!dp.isWild&&dp.c===activeColor)break;
      }
      hands[vic]=unoSortCards(hands[vic],side);counts[vic]=hands[vic].length;
      unoCalled[vic]=false;unoVulnerable[vic]=false;
      lastAct={type:"play-hit",byUid:actor,victimUid:vic,card:cid,side:playSide,color:activeColor,hitCount:drawnCnt,count:1,ts:now};
      steps=2;ev.type="danger";
      ev.text="🎨 WILD DRAW COLOR! "+cgName(vic)+" drew "+drawnCnt+" card"+(drawnCnt===1?"":"s")+" until hitting "+UNO_COLOR_META[activeColor].name+"!";
    }else if(p.v==="WL"){
      ev.type="action";ev.text="🌈 "+cgName(actor)+" played Wild — color is "+UNO_COLOR_META[activeColor].name+"!";
    }else if(p.v==="D4"){
      if(rules.stack){
        drawStack+=4;steps=1;ev.type="danger";
        const nxt=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
        ev.text="💥 "+cgName(actor)+" dropped Wild +4 ("+UNO_COLOR_META[activeColor].name+")! Stack is +"+drawStack+" on "+cgName(nxt)+"!";
      }else{
        const vic=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
        for(let k=0;k<4;k++){const dc=unoDrawOne(deck,discard);if(dc)hands[vic].push(dc)}
        hands[vic]=unoSortCards(hands[vic],side);counts[vic]=hands[vic].length;
        unoCalled[vic]=false;unoVulnerable[vic]=false;
        lastAct={type:"play-hit",byUid:actor,victimUid:vic,card:cid,side:playSide,color:activeColor,hitCount:4,count:1,ts:now};
        steps=2;ev.type="danger";ev.text="💥 "+cgName(actor)+" hit "+cgName(vic)+" with Wild +4 ("+UNO_COLOR_META[activeColor].name+")!";
      }
    }else if(rules.sevenZero&&p.v==="7"&&!actorJustFinished&&act.targetUid&&act.targetUid!==actor&&!finishOrder.includes(act.targetUid)&&(hands[act.targetUid]?.length||0)>0){
      const tgt=act.targetUid;
      const tmp=hands[actor];
      hands[actor]=unoSortCards(hands[tgt],side);hands[tgt]=unoSortCards(tmp,side);
      counts[actor]=hands[actor].length;counts[tgt]=hands[tgt].length;
      Object.keys(unoCalled).forEach(k=>unoCalled[k]=false);
      Object.keys(unoVulnerable).forEach(k=>unoVulnerable[k]=false);
      ev.type="action";ev.text="🔀 7-SWAP! "+cgName(actor)+" swapped hands with "+cgName(tgt)+"!";
    }else if(rules.sevenZero&&p.v==="0"){
      const aIds=order.filter(id=>!finishOrder.includes(id)&&(hands[id]?.length||0)>0);
      if(aIds.length>=2){
        const oldH=aIds.map(id=>hands[id]);
        aIds.forEach((id,i)=>{
          const fromIdx=unoNextIndex(i,-dir,aIds.length,1);
          hands[id]=unoSortCards(oldH[fromIdx],side);counts[id]=hands[id].length;
        });
        Object.keys(unoCalled).forEach(k=>unoCalled[k]=false);
        Object.keys(unoVulnerable).forEach(k=>unoVulnerable[k]=false);
        ev.type="action";ev.text="🌀 0-ROTATE! Active players passed hands "+(dir===1?"clockwise":"counter-clockwise")+"!";
      }
    }
    if(actorJustFinished){
      const pl=finishOrder.length;ev.type="book";ev.text=(pl===1?"🥇 1st":pl===2?"🥈 2nd":"🥉 3rd")+"! "+cgName(actor)+" finished! Play continues for #"+(pl+1)+"!";
    }else if(hands[actor].length===1&&unoCalled[actor]){
      ev.type="uno";ev.text="🔥 "+cgName(actor)+" shouted UNO! ("+ev.text+")";
    }
    nextTurnUid=steps===0?actor:order[unoNextActiveIdx(order,curIdx,dir,steps,finishOrder)];
  }else if(act.type==="uno-draw"){
    unoCalled[actor]=false;unoVulnerable[actor]=false;
    if(drawStack>0){
      const amt=drawStack;let cnt=0;
      for(let k=0;k<amt;k++){const c=unoDrawOne(deck,discard);if(c){hands[actor].push(c);cnt++}}
      hands[actor]=unoSortCards(hands[actor],side);counts[actor]=hands[actor].length;
      drawStack=0;
      nextTurnUid=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
      lastAct={type:"draw",byUid:actor,count:cnt,stacked:true,ts:now};
      ev={type:"danger",text:"💥 "+cgName(actor)+" drew "+cnt+" stacked cards!",ts:now};
    }else if(rules.drawUntil){
      let cnt=0,playable="";
      while(cnt<40){
        const c=unoDrawOne(deck,discard);if(!c)break;
        hands[actor].push(c);cnt++;
        if(unoCanPlay(c,topCard,activeColor,0,rules,side)){playable=c;break}
      }
      hands[actor]=unoSortCards(hands[actor],side);counts[actor]=hands[actor].length;
      lastAct={type:"draw",byUid:actor,count:cnt,ts:now};
      if(playable){
        subPhase="drawn";pendingCardId=playable;nextTurnUid=actor;
        ev={type:"info",text:cgName(actor)+" drew "+cnt+" card"+(cnt===1?"":"s")+" and found a match!",ts:now};
      }else{
        nextTurnUid=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
        ev={type:"info",text:cgName(actor)+" drew "+cnt+" — deck empty, turn passed.",ts:now};
      }
    }else{
      const c=unoDrawOne(deck,discard);
      if(c){
        hands[actor].push(c);hands[actor]=unoSortCards(hands[actor],side);counts[actor]=hands[actor].length;
        lastAct={type:"draw",byUid:actor,count:1,ts:now};
        if(unoCanPlay(c,topCard,activeColor,0,rules,side)){
          subPhase="drawn";pendingCardId=c;nextTurnUid=actor;
          ev={type:"info",text:cgName(actor)+" drew 1 playable card!",ts:now};
        }else{
          nextTurnUid=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
          ev={type:"info",text:cgName(actor)+" drew 1 card and passed.",ts:now};
        }
      }else{
        nextTurnUid=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
        ev={type:"info",text:"Deck empty! Turn passes.",ts:now};
      }
    }
  }else if(act.type==="uno-keep"){
    nextTurnUid=order[unoNextActiveIdx(order,curIdx,dir,1,finishOrder)];
    lastAct={type:"keep",byUid:actor,ts:now};
    ev={type:"info",text:cgName(actor)+" kept the drawn card and passed.",ts:now};
  }else{
    await remove(cgR("cgAction"));return;
  }

  const mMain={
    cgDeck:{cards:deck,discard},
    cgAction:null,
    "cgState/subPhase":subPhase,
    "cgState/side":side,
    "cgState/flipSeq":flipSeq,
    "cgState/flipBacks":isFl?unoFlipBacksMap(order,hands,side):null,
    "cgState/deckTopBack":isFl?unoDeckTopBack(deck,side):"",
    "cgState/dir":dir,
    "cgState/turnUid":nextTurnUid,
    "cgState/topCard":topCard,
    "cgState/prevCards":prevCards,
    "cgState/activeColor":activeColor,
    "cgState/drawStack":drawStack,
    "cgState/pendingCardId":pendingCardId,
    "cgState/pendingPick":null,
    "cgState/unoCalled":unoCalled,
    "cgState/unoVulnerable":unoVulnerable,
    "cgState/finishOrder":finishOrder,
    "cgState/scores":scores,
    "cgState/wins":wins,
    "cgState/deckCount":deck.length,
    "cgState/counts":counts,
    "cgState/actionSeq":seq+1,
    "cgState/lastEvent":ev,
    "cgState/lastAction":lastAct
  };
  order.forEach(id=>{mMain["cgHands/"+id]={cards:hands[id]}});
  await update(ref(db,"rooms/"+cgRoom),mMain);
}

function unoRenderOnlineTable(ps){
  const order=Array.isArray(cgState.order)&&cgState.order.length?cgState.order.filter(id=>cgPlayers[id]&&id!==cgTvUid()):ps;
  const variant=unoNormVariant(cgState.variant||cgMeta.unoVariant||"classic");
  const isFl=(variant==="flip");
  const side=isFl?(cgState.side==="dark"?"dark":"light"):"light";
  const oppSide=(side==="dark"?"light":"dark");
  const activeColor=cgState.activeColor||(side==="dark"?"P":"R");
  const colMeta=UNO_COLOR_META[activeColor]||(side==="dark"?UNO_COLOR_META.P:UNO_COLOR_META.R);
  const dir=+cgState.dir===-1?-1:1;
  const topCard=cgState.topCard||"R_1_1";
  const prevCards=Array.isArray(cgState.prevCards)?cgState.prevCards:[];
  const deckCount=+cgState.deckCount||0;
  const deckTopBack=isFl?(cgState.deckTopBack||""):"";
  const drawStack=+cgState.drawStack||0;
  const turnName=cgName(cgState.turnUid);
  const rules=cgState.rules||{stack:true,drawUntil:false,sevenZero:false};
  const subPhase=cgState.subPhase||"play";
  const pendingCardId=cgState.pendingCardId||"";
  const ev=cgState.lastEvent||{type:"info",text:""};
  const la=cgState.lastAction||null;
  const flipBacksAll=cgState.flipBacks||{};
  const moodCls=isFl?(side==="dark"?" uf-dark":" uf-light"):"";
  const flipAnimCls=(isFl&&Date.now()<unoFlipAnimUntil)?" uf-flipping":"";
  const bgmOff=Boolean(window.CHIF_BGM&&window.CHIF_BGM.isMuted());

  const unoBubbleFor=id=>{
    if(!la)return null;
    if(la.type==="shout"&&la.byUid===id)return {tone:"uno",key:"u:"+la.ts,html:'🔥 UNO!'};
    if(la.type==="catch"&&la.byUid===id)return {tone:"danger",key:"u:"+la.ts,html:'🚨 +2'};
    if(la.type==="draw"&&la.byUid===id)return {tone:la.stacked?"danger":"",key:"u:"+la.ts,html:(la.stacked?'💥 +':'🃏 +')+(la.count||1)};
    if(la.type==="keep"&&la.byUid===id)return {tone:"",key:"u:"+la.ts,html:'⏭ Kept'};
    if((la.type==="play"||la.type==="play-hit")&&la.byUid===id&&la.card){
      const bSide=la.side||side;
      const p=unoParse(la.card,bSide);
      if(p.v==="FL")return {tone:"uno",key:"u:"+la.ts,html:'🔄 FLIP!'};
      const colDot=p.isWild&&la.color&&UNO_COLOR_META[la.color]?(' → <span class="uno-color-dot" style="width:10px;height:10px;background:'+UNO_COLOR_META[la.color].hex+'"></span>'):'';
      return {tone:(p.v==="D2"||p.v==="D4"||p.v==="D5"||p.v==="WD2"||p.v==="WDC")?"danger":p.isAction?"claim":"",key:"u:"+la.ts,html:unoTinyCardHtml(la.card,la.color,bSide)+colDot};
    }
    return null;
  };

  if(cgIsTvScreen()){
    const allItems=order.map((id,i)=>{
      const cnt=cgState.counts?.[id]!=null?+cgState.counts[id]:0;
      const called=!!cgState.unoCalled?.[id];
      const vuln=!!cgState.unoVulnerable?.[id];
      return {
        id,name:cgName(id),photo:cgPlayers[id]?.photo||"",init:(cgName(id)[0]||"P").toUpperCase(),
        bg:UNO_AV_COLORS[i%UNO_AV_COLORS.length],cards:cnt,
        flipBacks:isFl&&Array.isArray(flipBacksAll[id])?flipBacksAll[id]:null,
        isTurn:cgState.turnUid===id,alert:cnt===1,
        say:unoBubbleFor(id),
        extraPill:trTeamPillHtml(id,cgState.teams)+trFinishPillHtml(id,cgState.finishOrder)+(cnt===1&&called?'<span class="uno-badge-fire">UNO!</span>':'')+(cnt===1&&vuln?'<span class="uno-badge-fire" style="background:#ef4444">NO UNO!</span>':'')
      };
    });
    const groups=tvGroupSeats(allItems,cgMeta);
    const pods=tvRender4SidePodsHtml(groups,{isUno:true,isFlip:isFl,oppSide});
    const ghostHtml=prevCards.slice(-2).map((c,idx)=>{
      const rot=idx===0?-13:11,tx=idx===0?-15:13,ty=idx===0?5:-4;
      return '<div class="uno-discard-ghost" style="--rot:'+rot+'deg;--tx:'+tx+'px;--ty:'+ty+'px">'+unoCardHtml(c,{lg:true,side,isFlip:isFl})+'</div>';
    }).join('');
    const evCls="uno-event-strip"+(ev.type==="danger"?" danger":ev.type==="uno"?" uno":ev.type==="action"?" action":"");
    const hasDeckBack=Boolean(isFl&&deckTopBack&&deckCount>0);
    const tvDeckInner=hasDeckBack
      ?('<div class="uno-deck-top">'+unoCardHtml(deckTopBack,{lg:true,side:oppSide,isFlip:true})+'<span class="uf-deck-back-tag">'+(oppSide==="dark"?'🌙 BACK':'☀️ BACK')+'</span></div>')
      :('<div class="uno-deck-top"><span class="uno-deck-logo">'+(isFl?'FLIP!':'UNO')+'</span></div>');
    const tvHtml='<div class="uno-table tv-table-arena uno-c-'+activeColor+moodCls+flipAnimCls+tvSpotlightCls(order,cgState.turnUid,cgMeta)+(order.length>=9?' tv-dense':(order.length>=5?' tv-mid':''))+'">'
      +'<div class="uno-top-bar">'
        +'<div class="uno-turn-chip mine">📺 '+cgEsc(turnName)+'’s Turn</div>'
        +'<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">'
          +(isFl?'<span class="uf-side-pill '+side+'">'+(side==="dark"?'🌙 DARK SIDE':'☀️ LIGHT SIDE')+'</span>':'')
          +'<span class="uno-color-pill"><span class="uno-color-dot"></span>'+colMeta.name+'</span>'
          +'<span class="uno-dir-badge">'+(dir===1?'↻ CW':'↺ CCW')+'</span>'
          +(isFl?'<button type="button" class="uf-hud-btn'+(!bgmOff?' on':'')+'" data-cg="uno-bgm-toggle">'+(bgmOff?'🔇 Music':'🎵 Music')+'</button>':'')
          +tvLiveToggleBtnHtml("cg",cgMeta,cgCanManage())
          +(cgHost?'<button type="button" class="chip" style="padding:5px 10px;font-size:12px" data-cg="endgame">End Round</button>':'')
        +'</div>'
      +'</div>'
      +pods.topHtml
      +'<div class="uno-mid-arena'+(pods.hasSides?'':' no-sides')+'">'
        +pods.leftHtml
        +'<div class="uno-center">'
          +unoDirectionArrowsHtml(dir)
          +(drawStack>0?'<div class="uno-stack-banner">⚡ +'+drawStack+' STACK!</div>':'')
          +(cgState.pendingPick?unoLivePickOverlayHtml(cgState.pendingPick,[],cgState.finishOrder,side,isFl):('<div class="uno-piles">'
            +'<div class="uno-draw-wrap">'
              +'<div class="uno-deck-btn'+(hasDeckBack?' uf-visible-back':'')+'"><span class="uno-deck-layer l1"></span><span class="uno-deck-layer l2"></span>'+tvDeckInner+'</div>'
              +'<span class="uno-deck-meta">'+deckCount+' left</span>'
            +'</div>'
            +'<div class="uno-discard-wrap">'
              +'<div class="uno-discard-stage" data-cg-drop="1">'+ghostHtml+'<div class="uno-discard-top" data-anim-key="utv:'+cgState.dealId+':'+cgState.actionSeq+'">'+unoCardHtml(topCard,{lg:true,side,isFlip:isFl})+'</div></div>'
              +'<span class="uno-deck-meta">'+cgEsc(unoCardTitle(topCard,side))+'</span>'
            +'</div>'
          +'</div>'))
          +(ev.text?'<div class="'+evCls+'" data-anim-key="ev:'+cgEsc(ev.ts||0)+'">'+cgEsc(ev.text)+'</div>':'')
        +'</div>'
        +pods.rightHtml
      +'</div>'
      +pods.bottomHtml
    +'</div>';
    cgMount(tvHtml);
    return;
  }

  const isMyTurn=cgState.turnUid===H.uid;
  const myHand=unoSortCards(cgHand||[],side);
  const canShout=(myHand.length===1||(isMyTurn&&myHand.length===2))&&!cgState.unoCalled?.[H.uid];
  const alreadyCalled=!!cgState.unoCalled?.[H.uid];
  const myIdx=order.indexOf(H.uid);
  const rotIds=[];
  if(myIdx>=0){for(let step=1;step<order.length;step++)rotIds.push(order[(myIdx+step)%order.length])}
  else order.forEach(id=>{if(id!==H.uid)rotIds.push(id)});
  const onFinSet=new Set(Array.isArray(cgState.finishOrder)?cgState.finishOrder:[]);
  const opps=rotIds.map((id,i)=>({
    id,name:cgName(id),photo:cgPlayers[id]?.photo||"",init:(cgName(id)[0]||"P").toUpperCase(),
    bg:UNO_AV_COLORS[i%UNO_AV_COLORS.length],
    cards:cgState.counts?.[id]!=null?+cgState.counts[id]:0,
    flipBacks:isFl&&Array.isArray(flipBacksAll[id])?flipBacksAll[id]:null,
    finished:onFinSet.has(id),
    isTurn:cgState.turnUid===id,
    unoCalled:!!cgState.unoCalled?.[id],
    unoVulnerable:!!cgState.unoVulnerable?.[id],
    extraPill:trTeamPillHtml(id,cgState.teams)+trFinishPillHtml(id,cgState.finishOrder)
  }));

  if(cgIsTvOnlyCtrl()){
    const playableSet=new Set();
    if(isMyTurn&&!cgState.pendingPick){
      if(subPhase==="drawn"&&pendingCardId){
        if(unoCanPlay(pendingCardId,topCard,activeColor,0,rules,side))playableSet.add(pendingCardId);
      }else{
        myHand.forEach(c=>{if(unoCanPlay(c,topCard,activeColor,drawStack,rules,side))playableSet.add(c)});
      }
    }
    const mustDraw=isMyTurn&&subPhase!=="drawn"&&playableSet.size===0;
    const catchables=opps.filter(o=>o.cards===1&&o.unoVulnerable);
    const railCls="uno-hand-rail"+(myHand.length>=12?" crowded":myHand.length>=8?" dense":"");
    const handCardsHtml=myHand.map(cid=>{
      const isPlay=playableSet.has(cid),canTap=isMyTurn&&isPlay;
      return unoCardHtml(cid,{btn:true,side,isFlip:isFl,playable:canTap,unplayable:isMyTurn&&!isPlay,fresh:cgFreshCards.has(cid),disabled:!canTap});
    }).join('');
    const ctrlBtns=[];
    if(isMyTurn&&subPhase==="drawn"&&pendingCardId){
      ctrlBtns.push('<div class="gm-drawn-pill"><b>✨ '+cgEsc(unoCardTitle(pendingCardId,side))+'</b>'
        +'<button type="button" class="gm-pill-btn sm gold" data-cg="uno-play-drawn">▶ Play</button>'
        +'<button type="button" class="gm-pill-btn sm glass" data-cg="uno-keep-drawn">Keep</button></div>');
    }else if(isMyTurn){
      const dCls=drawStack>0?'fire':(mustDraw?'gold':'glass');
      const dTxt=drawStack>0?('💥 Draw +'+drawStack):(rules.drawUntil?'🃏 Draw Until Match':'🃏 Draw Card');
      ctrlBtns.push('<button type="button" class="gm-pill-btn '+dCls+'" data-cg="uno-draw">'+cgEsc(dTxt)+'</button>');
    }
    if(canShout||alreadyCalled){
      ctrlBtns.push('<button type="button" class="gm-pill-btn '+(alreadyCalled?'teal':'fire')+'" data-cg="uno-shout"'+(alreadyCalled?' disabled':'')+'>'+(alreadyCalled?'✓ UNO!':'🔥 UNO!')+'</button>');
    }
    catchables.forEach(o=>{
      ctrlBtns.push('<button type="button" class="gm-pill-btn sm fire" data-cg="uno-catch" data-v="'+cgEsc(o.id)+'">🚨 Catch '+cgEsc(o.name)+' (+2)</button>');
    });
    const ctrlDockHtml=ctrlBtns.length
      ?('<div class="gm-ctrl-dock">'+ctrlBtns.join('')+'</div>')
      :('<div class="gm-ctrl-dock"><span class="gm-wait-pill">👀 Eyes on TV · '+cgEsc(turnName)+'’s turn</span></div>');
    const ctrlBody='<div class="tv-ctrl-stage uno-c-'+activeColor+moodCls+flipAnimCls+'">'
      +'<div class="tv-ctrl-head">'
        +'<div class="uno-turn-chip'+(isMyTurn?' mine':'')+'">'+(isMyTurn?'⚡ YOUR TURN':'⏳ '+cgEsc(turnName)+'’s Turn')+'</div>'
        +'<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">'
          +(isFl?'<span class="uf-side-pill '+side+'">'+(side==="dark"?'🌙 DARK':'☀️ LIGHT')+'</span>':'')
          +'<span class="uno-color-pill"><span class="uno-color-dot"></span>'+colMeta.name+'</span>'
          +'<span class="uno-dir-badge">'+(dir===1?'↻ CW':'↺ CCW')+'</span>'
          +(isFl?'<button type="button" class="uf-hud-btn on" data-cg="uno-flip-peek">👁️ Rivals</button>':'')
          +tvCtrlOrientBtnHtml("cg")
        +'</div>'
      +'</div>'
      +(ev.text?'<div class="uno-ctrl-ticker'+(ev.type==="danger"?" danger":ev.type==="uno"?" uno":ev.type==="action"?" action":"")+'" data-anim-key="uct:'+cgEsc(ev.ts||0)+'">'+cgEsc(ev.text)+'</div>':'')
      +(drawStack>0?'<div class="uno-stack-banner" style="align-self:center">⚡ +'+drawStack+' STACK'+(rules.stack?' — Stack or Draw!':'')+'</div>':'')
      +(cgState.pendingPick?unoLivePickOverlayHtml(cgState.pendingPick,opps,cgState.finishOrder,side,isFl):('<div class="tv-launch-zone'+(isMyTurn?' my-turn':'')+'" data-cg-drop="1">'
        +'<div class="tv-launch-arrow">'+(isMyTurn?'⬆️':'📺')+'</div>'
        +'<div class="tv-launch-title">'+(isMyTurn?(playableSet.size?'Swipe Card Up to Throw to TV!':'No Match — Tap Draw Below'):('Eyes on the TV · '+cgEsc(turnName)+'’s Turn'))+'</div>'
        +'<div class="tv-launch-sub">'+(isMyTurn?('Top card: '+cgEsc(unoCardTitle(topCard,side))+' · Or tap any glowing card'):('Active color: '+colMeta.name+' · '+myHand.length+' cards in your hand'))+'</div>'
      +'</div>'))
      +ctrlDockHtml
      +'<div class="uno-hand-zone"><div class="uno-hand-head"><span>🃏 Your Private '+(isFl?(side==="dark"?'Dark ':'Light '):'')+'Hand ('+myHand.length+') '+trTeamPillHtml(H.uid,cgState.teams)+trFinishPillHtml(H.uid,cgState.finishOrder)+'</span><span>'+((Array.isArray(cgState.finishOrder)&&cgState.finishOrder.includes(H.uid))?'🏁 Finished!':(isMyTurn?(playableSet.size+' playable'):'Look at TV'))+'</span></div><div class="'+railCls+'">'+(handCardsHtml||'<div class="cg-empty-hand">0 cards!</div>')+'</div></div>'
    +'</div>'
    +unoWildModalHtml(side)
    +unoSwapModalHtml(opps,cgState.finishOrder)
    +(isFl?unoFlipPeekModalHtml(opps,oppSide):'');
    cgMount(ctrlBody);
    return;
  }

  unoRenderTableShell({
    variant,
    side,
    deckTopBack,
    showPhoneBacks:(cgMeta.unoFlipShowPhones!==false&&unoCfg.flipShowPhones!==false),
    activeColor,dir,topCard,prevCards,deckCount,
    deckLabel:cgState.deckLabel||"",drawStack,turnName,isMyTurn,
    myId:H.uid,myHand,opponents:opps,rules,subPhase,pendingCardId,pendingPick:cgState.pendingPick||null,
    finishOrder:cgState.finishOrder||[],teams:cgState.teams||null,
    canShoutUno:canShout,alreadyCalledUno:alreadyCalled,
    event:ev,lastAction:la,handoffPlayer:null,freshSet:cgFreshCards,
    isOnline:true,isHost:cgHost
  });
}


  return {
    id: "cardtable",
    kind: "cg",
    title: "Card Table",
    open: (mode) => {
      const m = ["uno", "gofish", "crazy8", "cheat", "blackjack"].includes(mode) ? mode : "uno";
      cgMode = m; cgErr = ""; cgScreen = "start"; cgRender();
    },
    onSync: async (code, isHost, extra) => {
      cgRoom = code; cgHost = isHost;
      if(extra && extra.cardGame) cgMode = extra.cardGame;
      return cgSync(code, isHost);
    },
    stopAll: () => {
      cgStop();
      cgRoom = ""; cgHost = false; cgMeta = {}; cgState = {}; cgPlayers = {}; cgHand = [];
      cgScoreOpen = false; cgSelRank = ""; cgSelTarget = ""; cgSelCard = ""; cgSelCards = [];
      cgSelClaimRank = ""; cgLastChSeq = -1; cgScreen = ""; cgErr = "";
    },
    clearState: () => { cgStop(); cgScreen = ""; cgErr = ""; },
    render: cgRender,
    getScreen: () => cgScreen,
    getRoom: () => cgRoom,
    isHost: () => cgHost,
    isTvScreen: () => cgIsTvScreen(),
    getViewerId: () => cgScreen === "uno-off-game" ? unoOffViewerId() : "",
    flipOppMiniFanHtml: unoFlipOppMiniFanHtml,
    setError: (msg) => { cgErr = msg; cgRender(); },
    setDragError: (msg) => { cgErr = msg; cgRender(); },
    onOrientChange: () => { cgRender(); },
    onTvCtrlOrient: () => { if(cgScreen === "game"){ cgRender(); return true; } return false; },
    shouldRefreshOnRanks: () => cgScreen === "hub",
    retrySync: () => {
      if(!cgRoom) return false;
      if(cgSyncErr){ cgSyncErr = false; cgSync(cgRoom, cgHost); return true; }
      cgCheckHostAction();
      return true;
    },
    getOnlineTitle: () => cgMode === "uno" ? "UNO" : cgMode === "gofish" ? "Go Fish" : cgMode === "crazy8" ? "Crazy 8s" : cgMode === "cheat" ? "Cheat" : "Cards",
    isLobbyScreen: (scr) => scr === "lobby",
    getOfflineActivity: () => (cgScreen === "uno-off" || cgScreen === "uno-off-game") ? { status: "offline_game", gameName: "UNO", room: "" } : null,
    getActiveTableEl: () => {
      if(cgScreen === "uno-off-game" || (cgRoom && cgScreen === "game" && (cgState.game === "uno" || cgMode === "uno"))){
        return app.querySelector(".uno-table");
      }
      if(cgRoom && cgScreen === "game" && (cgState.game === "crazy8" || cgState.game === "cheat" || cgState.game === "gofish" || cgState.game === "blackjack")){
        return app.querySelector(".cg-arena") || app.querySelector(".cg-table");
      }
      return null;
    },
    getActiveOnlineRoom: () => (cgRoom && cgScreen === "game") ? cgRoom : "",
    getRemoteDragInfo: (byUid) => {
      if(!cgRoom || cgScreen !== "game") return null;
      return { isUno: (cgState.game === "uno" || cgMode === "uno"), name: cgName(byUid), photo: cgPlayers[byUid]?.photo || "" };
    },
    pickDragCard: (target) => {
      const unoCard = target.closest(".uno-card.hand.playable[data-cg='uno-play']");
      if(unoCard && !unoCard.disabled){
        const cid = unoCard.dataset.v || "";
        return { game: "uno", el: unoCard, els: [unoCard], cardId: cid, cards: [cid], count: 1 };
      }
      const c8Card = target.closest(".cg-pcard.hand.playable[data-cg='c8-pick'],.cg-card.c8-playable[data-cg='c8-pick']");
      if(c8Card && !c8Card.disabled && cgRoom && cgState.game === "crazy8" && cgState.turnUid === H.uid){
        const cid = c8Card.dataset.v || "";
        return { game: "crazy8", el: c8Card, els: [c8Card], cardId: cid, cards: [cid], count: 1 };
      }
      const chCard = target.closest(".ch-table .cg-pcard.hand[data-cg='ch-toggle'],.ch-table .cg-card[data-cg='ch-toggle']");
      if(chCard && !chCard.disabled && cgRoom && cgState.game === "cheat" && cgState.subPhase === "play" && cgState.turnUid === H.uid){
        const cid = chCard.dataset.v || "";
        if(cgSelCards.includes(cid) && cgSelCards.length > 1){
          const rail = chCard.closest(".uno-hand-rail,.cg-hand-fan") || document;
          const selEls = [...rail.querySelectorAll("[data-cg='ch-toggle']")].filter(b => cgSelCards.includes(b.dataset.v || ""));
          const els = selEls.length ? selEls : [chCard];
          return { game: "cheat", el: chCard, els, cardId: cid, cards: els.map(b => b.dataset.v || ""), count: els.length };
        }
        return { game: "cheat", el: chCard, els: [chCard], cardId: cid, cards: [cid], count: 1 };
      }
      const gfCard = target.closest(".mode-gofish .cg-pcard.hand[data-cg='pickrank']");
      if(gfCard && !gfCard.disabled && cgRoom && cgState.game === "gofish" && cgState.subPhase === "ask" && cgState.turnUid === H.uid){
        const cid = gfCard.dataset.v || "";
        return { game: "gofish", el: gfCard, els: [gfCard], cardId: cid, cards: [cid], count: 1 };
      }
      return null;
    },
    dropDragCards: async (st, gfTargetUid) => {
      if(st.game === "uno"){
        if(cgScreen === "uno-off-game") unoOffTryPlay(st.cardId);
        else await unoOnlineTryPlay(st.cardId);
      } else if(st.game === "crazy8"){
        if(cgCardRank(st.cardId) === "8"){
          cgSelCard = st.cardId;
          if(window.CHIF_SFX) window.CHIF_SFX.play("unoWild");
          cgRender();
        } else {
          await c8SendPlay(st.cardId, "");
        }
      } else if(st.game === "cheat"){
        if(!cgSelCards.includes(st.cardId)) cgSelCards = [st.cardId];
        await chSendPlay();
      } else if(st.game === "gofish" && gfTargetUid){
        cgSelRank = st.cardId;
        cgSelTarget = gfTargetUid;
        await cgSendAsk();
      }
    },
    gmExtraButtons: (c) =>
      (c.isOnline && c.isHost ? '<button type="button" class="gm-mbtn" data-gm="cg-end">🏁 End Round</button><button type="button" class="gm-mbtn" data-gm="cg-lobby">🏠 Return to Lobby</button>' : ''),
    gmAction: async (a) => {
      if(a === "open" || a === "close" || a === "toggle-sfx"){ cgRender(); return true; }
      if(a === "scores"){ cgScoreOpen = true; cgRender(); return true; }
      if(a === "cg-end"){ if(typeof cgEndGame === "function") await cgEndGame(); return true; }
      if(a === "cg-lobby"){ if(typeof cgReturnLobby === "function") await cgReturnLobby(); return true; }
      if(a === "leave"){
        if(cgRoom){
          if(!(await CHIF.ui.confirm(cgHost ? "Close this Card Table room?" : "Leave this room?"))) return true;
          await cgLeave(); return true;
        }
        chifApplyGameModeClasses(false, false); cgScreen = "uno-off-setup"; cgRender(); return true;
      }
      if(a === "home"){
        if(cgRoom && !(await CHIF.ui.confirm(cgHost ? "Close this room for everyone?" : "Leave this room?"))) return true;
        if(cgRoom){ await cgLeave(); return true; }
        cgMain(); return true;
      }
      return false;
    },
    startTournamentOffline: (ps, opts) => {
      const ctx = opts?.ctx || {};
      const offTeams = opts?.offTeams || null;
      unoCfg.mode = "pass";
      unoCfg.players = offTeams && ctx.t1?.length >= 2 && ctx.t2?.length >= 2 ? [ctx.t1[0], ctx.t2[0], ctx.t1[1], ctx.t2[1]] : ps.slice(0, 8);
      unoCfg.playToFinish = (ctx.type === "4p");
      unoCfg.teams = offTeams;
      cgMode = "uno";
      unoStartOffline(true);
    },
    extractTournamentResult: (ctx, h) => {
      if(cgScreen === "finished" && cgRoom && cgState?.phase === "finished"){
        const m = cgState.game || cgMode, sig = "cg:" + cgRoom + ":" + (cgState.dealId || cgState.roundNo || 1) + ":" + (cgState.actionSeq || 0);
        if(m === "uno" || m === "crazy8" || m === "cheat"){
          const ord = Array.isArray(cgState.finishOrder) && cgState.finishOrder.length ? h.mapU(cgState.finishOrder, cgPlayers) : (m === "uno" ? unoStandingsRows().map(r => r.name) : cgHandStandingsRows().map(r => cgName(r.id)));
          return { sig, rankedNames: ord, winnerName: ord[0] || "", winTeam: +cgState.winningTeam || h.eval2v2W(ord[0]), draw: false };
        }
        if(m === "gofish"){
          const sp = cgBookRows().map(r => ({ name: cgName(r.id), score: r.n }));
          return h.scoreRes(sig, sp);
        }
        if(m === "blackjack"){
          const sp = (Array.isArray(cgState.order) ? cgState.order : cgIds()).map(id => ({ name: cgName(id), score: +cgState.chips?.[id] || 0 })).sort((a, b) => b.score - a.score);
          return h.scoreRes(sig, sp);
        }
      }
      if(cgScreen === "uno-off-over" && unoOff){
        const sig = "unooff:" + unoOff.roundNo + ":" + (unoOff.winnerId || "");
        const finIds = Array.isArray(unoOff.finishOrder) && unoOff.finishOrder.length ? unoOff.finishOrder : unoStandingsRows().map(r => r.id);
        const ord = h.normL(finIds.map(id => unoOff.players.find(p => p.id === id)?.name));
        return { sig, rankedNames: ord, winnerName: ord[0] || "", winTeam: +unoOff.winningTeam || h.eval2v2W(ord[0]), draw: false };
      }
      return null;
    }
  };

}
