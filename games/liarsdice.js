/* ============================================================================
   CHIFCHAF Lazy Game Module — liarsdice (Phase 13 · v243)
   Loaded on demand via CHIF.loader.load('liarsdice')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, BUILD,
    app, esc, CHIF_AVATARS, CHIF_CHAT_ROOT, ChifChat, UNO_AV_COLORS, admGetVisibleSectionItems, admRenderHubButtonsHtml,
    admRenderModal, bgClearAnim, bgEsc, bgMain, bgRankRows, bgRecordWin, bgStopAi, cahStopAll,
    catApplyHomeUi, catShowToast, cgFlushFlights, cgHideRemoteDragDom, cgQueueFlight, cgStop, cgSyncRemoteDragDom, chifAcctAddCoins,
    chifAcctPersist, chifActivePlayersMap, chifApplyGameModeClasses, chifAvatarDataUrl, chifAwardMatchCoins, chifCoinSvg, chifFailoverCancel, chifFailoverRun,
    chifGetEcon, chifGetPackCost, chifGmFabHtml, chifGmRenderMenuModal, chifIsFamilySafe, chifIsPermErr, chifIsTvDevice, chifLaunchGameKey,
    chifMergeLocalClaims, chifNormId, chifNovaHubHeroHtml, chifPreferTranslated, chifPushPresenceNow, chifQrLobbyCardHtml, chifRewardFromMafia, chifRewardFromScoreMap,
    chifRewardFromScores, chifSaveLocalAcct, chifSaveLocalClaims, chifSetGameOrient, chifShowFamilyBlockedToast, chifSmartDirectJoin, chifStatsTrackRoom, chifUidJitterMs,
    clearSession, doStopAll, ek2TriggerFx, ekShuf, ekStopAll, ekUid, fsButtonsHtml, fsEnter,
    fsExit, getProfile, indStopAll, jhStopAll, profileFieldHtml, qgAwardLocalQuickGame, queueDraw, renderToApp,
    rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence, tvGroupSeats, tvLiveToggleBtnHtml,
    tvLobbyControlsHtml, tvPartyApplyClasses, tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml, tvPartySlotCardHtml, tvPartyTopbarHtml,
    tvResolveSides
  } = H;

// ============================================================================
// v176: LIAR'S DICE (PERUDO) — 3D ANIMATED DICE, SOLO AI, PASS & PLAY & ONLINE
// ============================================================================
var ldScreen="",ldErr="",ldBusy=false,ldRulesOpen=false;
var ldRoom="",ldHost=false,ldMeta={},ldPlayers={},ldState={},ldUn=[];
var ldMyDice=[],ldMyRollId=0,ldLastAction=null,ldDirectDenied=false;
var ldOnJoinCode="",ldCupLifted=true,ldCupShaking=false,ldRolling=false,ldRollSeq=0;
var ldRollTimers=[],ldAiTimer=null;
var ldDraftQty=1,ldDraftFace=2,ldDraftSyncKey="";
var ldOff=null;
var ldSetup={
  mode:"ai", // "ai" | "pass"
  aiCount:3,
  players:[H.savedProfile?.name||"Player 1","Player 2","Player 3"],
  startDice:5,
  wildOnes:true,
  spotOn:true,
  palifico:true
};

const LD_AI_NAMES=["Captain Flint","Blackbeard","Anne Bonny","Calico Jack","Red Mary","Vane","Morgan"];
const LD_PIP_LAYOUT={
  1:[4],
  2:[2,6],
  3:[2,4,6],
  4:[0,2,6,8],
  5:[0,2,4,6,8],
  6:[0,2,3,5,6,8]
};
const LD_FACE_ROT={
  1:[0,0],
  2:[0,-90],
  3:[-90,0],
  4:[90,0],
  5:[0,90],
  6:[0,180]
};

function ldR(p){return ref(db,"rooms/"+ldRoom+"/"+p)}
function ldClearTimers(){
  ldRollTimers.forEach(t=>clearTimeout(t));ldRollTimers=[];
  if(ldAiTimer){clearTimeout(ldAiTimer);ldAiTimer=null}
}
function ldRollDiceArr(n){
  const a=[];
  for(let i=0;i<n;i++)a.push((Math.random()*6|0)+1);
  return a;
}
function ldFaceHtml(val){
  const pips=LD_PIP_LAYOUT[val]||[4];
  let out="";
  for(let i=0;i<9;i++){
    if(pips.includes(i))out+='<span class="ld-pip'+(val===1?' red':'')+'"></span>';
    else out+='<span></span>';
  }
  return out;
}
function ldMiniDieHtml(val){
  const pips=LD_PIP_LAYOUT[val]||[4];
  let out='<span class="ld-ico-die">';
  for(let i=0;i<9;i++){
    out+=pips.includes(i)?('<i'+(val===1?' class="red"':'')+'></i>'):'<span></span>';
  }
  return out+'</span>';
}
function ldDieCubeHtml(val,idx,rolling,extraCls,seed){
  const v=Math.max(1,Math.min(6,+val||1));
  const [tx,ty]=LD_FACE_ROT[v];
  const s=(seed||1)*37+idx*97+v*13;
  const sx=(tx+720+((s%3)*360))*((idx%2)?1:-1);
  const sy=(ty+540+(((s>>2)%3)*360))*((idx%2)?-1:1);
  const sz=((s%2)?360:-360);
  const ox=((idx-2)*12)+'px';
  const dl=(idx*65)+'ms';
  return '<div class="ld-die-slot'+(rolling?' rolling':'')+(extraCls?' '+extraCls:'')+'" style="--tx:'+tx+'deg;--ty:'+ty+'deg;--sx:'+sx+'deg;--sy:'+sy+'deg;--sz:'+sz+'deg;--ox:'+ox+';--dl:'+dl+'">'
    +'<div class="ld-die-shadow"></div>'
    +'<div class="ld-die-bounce">'
      +'<div class="ld-die-cube">'
        +'<div class="ld-face f1">'+ldFaceHtml(1)+'</div>'
        +'<div class="ld-face f2">'+ldFaceHtml(2)+'</div>'
        +'<div class="ld-face f3">'+ldFaceHtml(3)+'</div>'
        +'<div class="ld-face f4">'+ldFaceHtml(4)+'</div>'
        +'<div class="ld-face f5">'+ldFaceHtml(5)+'</div>'
        +'<div class="ld-face f6">'+ldFaceHtml(6)+'</div>'
      +'</div>'
    +'</div>'
  +'</div>';
}

function ldTriggerRollAnim(count,autoLift=true){
  ldClearTimers();
  ldRollSeq++;
  ldCupShaking=true;ldCupLifted=false;ldRolling=false;
  ldRender();
  // Crisp cup rattle SFX
  [0,85,170,255,340].forEach(ms=>{
    ldRollTimers.push(setTimeout(()=>window.CHIF_SFX?.play("diceTick"),ms));
  });
  // Slam cup & tumble 3D ivory dice
  ldRollTimers.push(setTimeout(()=>{
    ldCupShaking=false;
    ldCupLifted=autoLift;
    ldRolling=true;
    ldRender();
    const n=Math.max(1,Math.min(6,+count||5));
    for(let i=0;i<n;i++){
      ldRollTimers.push(setTimeout(()=>window.CHIF_SFX?.play("diceLand"),380+i*68));
    }
  },430));
  // Settle
  ldRollTimers.push(setTimeout(()=>{
    ldRolling=false;
    ldRender();
  },1580));
}

// Perudo / Liar's Dice legal bid logic
function ldIsLegalBid(prev,qty,face,wildOnes,palifico,totalDice){
  const q=+qty|0,f=+face|0;
  if(q<1||q>Math.max(1,totalDice)||f<1||f>6)return false;
  if(!prev||!prev.qty)return true;
  const pq=+prev.qty|0,pf=+prev.face|0;
  if(wildOnes&&!palifico){
    if(pf!==1&&f===1)return q>=Math.ceil(pq/2);
    if(pf===1&&f!==1)return q>=(pq*2+1);
    if(pf===1&&f===1)return q>pq;
    return q>pq||(q===pq&&f>pf);
  }
  return q>pq||(q===pq&&f>pf);
}
function ldMinQtyForFace(prev,face,wildOnes,palifico){
  if(!prev||!prev.qty)return 1;
  const pq=+prev.qty|0,pf=+prev.face|0,f=+face|0;
  if(wildOnes&&!palifico){
    if(pf!==1&&f===1)return Math.ceil(pq/2);
    if(pf===1&&f!==1)return pq*2+1;
    if(pf===1&&f===1)return pq+1;
    return f>pf?pq:pq+1;
  }
  return f>pf?pq:pq+1;
}
function ldDefaultRaise(prev,wildOnes,palifico,totalDice){
  if(!prev||!prev.qty)return {qty:Math.max(1,Math.min(totalDice,2)),face:3};
  const pq=+prev.qty|0,pf=+prev.face|0;
  if(pf<6&&!(wildOnes&&!palifico&&pf===1))return {qty:pq,face:pf+1};
  if(pq+1<=totalDice)return {qty:pq+1,face:pf};
  return {qty:Math.min(totalDice,pq),face:6};
}
function ldCountMatches(handsMap,face,wildOnes,palifico){
  let total=0;
  const useWild=Boolean(wildOnes&&!palifico&&face!==1);
  Object.values(handsMap||{}).forEach(arr=>{
    (arr||[]).forEach(v=>{
      if(+v===+face||(useWild&&+v===1))total++;
    });
  });
  return total;
}

// Smart AI decision engine
function ldAiDecide(myDice,prevBid,totalDice,wildOnes,palifico,spotOn){
  const unknown=Math.max(0,totalDice-myDice.length);
  const useWild=(f)=>Boolean(wildOnes&&!palifico&&f!==1);
  const myCnt=(f)=>myDice.filter(v=>v===f||(useWild(f)&&v===1)).length;
  const expTotal=(f)=>myCnt(f)+unknown*(useWild(f)?(1/3):(1/6));

  if(!prevBid||!prevBid.qty){
    // Opening bid: pick strongest face (2..6) with slight bluff
    let bestF=2,bestE=-1;
    for(let f=2;f<=6;f++){
      const e=expTotal(f)+Math.random()*0.65;
      if(e>bestE){bestE=e;bestF=f}
    }
    const q=Math.max(1,Math.min(totalDice,Math.round(expTotal(bestF)-0.35+(Math.random()<0.25?1:0))));
    return {type:"bid",qty:q,face:bestF};
  }
  const pq=prevBid.qty,pf=prevBid.face;
  const expPrev=expTotal(pf);
  // Consider Spot On if exact match looks very close
  if(spotOn&&pq>=3&&Math.abs(pq-expPrev)<0.35&&Math.random()<0.22){
    return {type:"spot"};
  }
  // Call Liar if previous bid exceeds realistic expectation
  const diff=pq-expPrev;
  const liarProb=diff>2.2?0.96:(diff>1.35?0.78:(diff>0.75?0.42:(diff>0.2?0.16:0.03)));
  if(Math.random()<liarProb||pq>=totalDice){
    return {type:"liar"};
  }
  // Find best legal raise
  const cands=[];
  for(let f=1;f<=6;f++){
    const mq=ldMinQtyForFace(prevBid,f,wildOnes,palifico);
    if(mq<=totalDice){
      const score=expTotal(f)-mq+(Math.random()*0.45);
      cands.push({qty:mq,face:f,score});
    }
  }
  if(!cands.length)return {type:"liar"};
  cands.sort((a,b)=>b.score-a.score);
  if(cands[0].score<-2.0&&Math.random()<0.82)return {type:"liar"};
  return {type:"bid",qty:cands[0].qty,face:cands[0].face};
}

function ldOpenGame(){
  ldClearTimers();
  ldStopOnline();
  ldScreen="hub";ldErr="";ldRulesOpen=false;ldOff=null;
  window.CHIF_SFX?.play("modal");
  ldRender();
  try{if(typeof chifPushPresenceNow==="function")chifPushPresenceNow(false)}catch(_){}
}
function ldHome(){
  ldClearTimers();
  ldStopOnline();
  clearSession();stopPresence();
  ldScreen="";ldErr="";ldRulesOpen=false;ldOff=null;
  if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();
  else if(typeof bgMain==="function")bgMain();else CHIF.nav.goHome();
  try{if(typeof catApplyHomeUi==="function")catApplyHomeUi(false)}catch(_){}
  try{if(typeof chifPushPresenceNow==="function")chifPushPresenceNow(false)}catch(_){}
}
function ldStopOnline(){
  ldClearTimers();
  ldUn.forEach(u=>{try{u()}catch(_){}});ldUn=[];
  if(ldMyHandUnsub){try{ldMyHandUnsub()}catch(_){};ldMyHandUnsub=null}
  ldMyHandRound=0;
  if(ldRoom)chifFailoverCancel("ld:"+ldRoom);
  ldRoom="";ldHost=false;ldMeta={};ldPlayers={};ldState={};ldMyDice=[];ldMyRollId=0;ldLastAction=null;
}

// --- OFFLINE ENGINE (SOLO AI & PASS & PLAY) ---
function ldStartOffline(){
  ldClearTimers();
  const cfg=ldSetup;
  const pls=[];
  if(cfg.mode==="ai"){
    const meNm=(H.savedProfile?.name||"You").trim()||"You";
    pls.push({id:"p0",name:meNm,isAi:false,diceCount:cfg.startDice,dice:ldRollDiceArr(cfg.startDice)});
    const bots=Math.max(1,Math.min(5,+cfg.aiCount||3));
    for(let i=0;i<bots;i++){
      pls.push({id:"ai"+i,name:LD_AI_NAMES[i%LD_AI_NAMES.length],isAi:true,diceCount:cfg.startDice,dice:ldRollDiceArr(cfg.startDice)});
    }
  }else{
    const names=cfg.players.map((n,i)=>String(n||"").trim()||("Player "+(i+1)));
    names.forEach((nm,i)=>pls.push({id:"p"+i,name:nm,isAi:false,diceCount:cfg.startDice,dice:ldRollDiceArr(cfg.startDice)}));
  }
  ldOff={
    mode:cfg.mode,
    round:1,
    players:pls,
    turnIdx:0,
    bid:null,
    phase:"playing", // "playing" | "showdown" | "finished"
    shielded:cfg.mode==="pass",
    palifico:false,
    wildOnes:!!cfg.wildOnes,
    spotOn:!!cfg.spotOn,
    palificoRule:!!cfg.palifico,
    startDice:cfg.startDice,
    showdown:null,
    log:"🎲 Round 1 — Shake those cups and make the opening bid!"
  };
  ldDraftSyncKey="";
  ldScreen="off-play";
  ldTriggerRollAnim(pls[0].diceCount,cfg.mode==="ai");
}

function ldOffAliveIdxs(O){return O.players.map((p,i)=>p.diceCount>0?i:-1).filter(i=>i>=0)}
function ldOffTotalDice(O){return O.players.reduce((s,p)=>s+(p.diceCount||0),0)}
function ldOffNextAlive(O,fromIdx){
  const n=O.players.length;
  for(let k=1;k<=n;k++){
    const idx=(fromIdx+k)%n;
    if(O.players[idx].diceCount>0)return idx;
  }
  return fromIdx;
}

function ldOffApplyAction(act){
  const O=ldOff;
  if(!O||O.phase!=="playing")return;
  const cur=O.players[O.turnIdx];
  const tot=ldOffTotalDice(O);
  if(act.type==="bid"){
    if(!ldIsLegalBid(O.bid,act.qty,act.face,O.wildOnes,O.palifico,tot))return;
    O.bid={qty:+act.qty,face:+act.face,byIdx:O.turnIdx,byName:cur.name};
    O.log="🗣️ "+cur.name+" bids "+act.qty+" × "+act.face+"s!";
    window.CHIF_SFX?.play("chip");
    O.turnIdx=ldOffNextAlive(O,O.turnIdx);
    if(O.mode==="pass")O.shielded=true;
    ldDraftSyncKey="";
    ldRender();
    ldOffMaybeAiTurn();
    return;
  }
  if(act.type==="liar"||act.type==="spot"){
    if(!O.bid)return;
    const hands={};
    O.players.forEach(p=>{if(p.diceCount>0)hands[p.id]=[...p.dice]});
    const actual=ldCountMatches(hands,O.bid.face,O.wildOnes,O.palifico);
    let loserIdx=-1,winnerIdx=-1,summary="",gainedDie=false;
    if(act.type==="liar"){
      if(actual>=O.bid.qty){
        loserIdx=O.turnIdx;winnerIdx=O.bid.byIdx;
        summary="✅ "+O.bid.byName+" WAS TELLING THE TRUTH! ("+actual+" found vs "+O.bid.qty+" bid) — "+cur.name+" loses a die!";
      }else{
        loserIdx=O.bid.byIdx;winnerIdx=O.turnIdx;
        summary="🚨 CAUGHT LYING! Only "+actual+" found (bid "+O.bid.qty+") — "+O.bid.byName+" loses a die!";
      }
      O.players[loserIdx].diceCount=Math.max(0,O.players[loserIdx].diceCount-1);
      window.CHIF_SFX?.play(loserIdx===0&&O.mode==="ai"?"lose":"dramaticReveal");
    }else{
      if(actual===O.bid.qty){
        winnerIdx=O.turnIdx;gainedDie=true;
        if(O.players[O.turnIdx].diceCount<O.startDice)O.players[O.turnIdx].diceCount++;
        summary="🎯 EXACT SPOT ON! Exactly "+actual+" found — "+cur.name+" gains a bonus die!";
        window.CHIF_SFX?.play("win");
      }else{
        loserIdx=O.turnIdx;
        O.players[loserIdx].diceCount=Math.max(0,O.players[loserIdx].diceCount-1);
        summary="💥 MISSED SPOT ON! Found "+actual+" (not "+O.bid.qty+") — "+cur.name+" loses a die!";
        window.CHIF_SFX?.play("lose");
      }
    }
    if(!Array.isArray(O.elimOrder))O.elimOrder=[];
    if(loserIdx>=0&&O.players[loserIdx]&&O.players[loserIdx].diceCount<=0&&!O.elimOrder.includes(O.players[loserIdx].name)){
      O.elimOrder.push(O.players[loserIdx].name);
    }
    const alive=ldOffAliveIdxs(O);
    O.showdown={
      callType:act.type,
      callerIdx:O.turnIdx,callerName:cur.name,
      bidderIdx:O.bid.byIdx,bidderName:O.bid.byName,
      bidQty:O.bid.qty,bidFace:O.bid.face,
      actual,loserIdx,winnerIdx,gainedDie,summary,hands
    };
    O.log=summary;
    O.phase=alive.length<=1?"finished":"showdown";
    if(O.phase==="finished"){
      const w=O.players[alive[0]];
      O.winnerName=w?.name||"Winner";
      O.winnerIsAi=Boolean(w?.isAi);
      setTimeout(()=>window.CHIF_SFX?.play(O.winnerIsAi?"lose":"win"),350);
    }
    ldRender();
  }
}

function ldOffNextRound(){
  const O=ldOff;
  if(!O||O.phase!=="showdown")return;
  O.round++;
  const loserIdx=O.showdown?.loserIdx>=0?O.showdown.loserIdx:O.showdown?.callerIdx;
  const starter=(loserIdx>=0&&O.players[loserIdx]?.diceCount>0)?loserIdx:ldOffNextAlive(O,Math.max(0,loserIdx));
  O.palifico=Boolean(O.palificoRule&&O.wildOnes&&O.players[starter]?.diceCount===1&&ldOffAliveIdxs(O).length>2);
  O.players.forEach(p=>{p.dice=p.diceCount>0?ldRollDiceArr(p.diceCount):[]});
  O.turnIdx=starter;
  O.bid=null;
  O.showdown=null;
  O.phase="playing";
  O.shielded=(O.mode==="pass");
  O.log="🎲 Round "+O.round+(O.palifico?" · 🔥 PALIFICO ROUND (1s NOT Wild!)":"")+" — "+O.players[starter].name+" opens!";
  ldDraftSyncKey="";
  ldTriggerRollAnim(O.players[0].diceCount,O.mode==="ai");
  ldOffMaybeAiTurn();
}

function ldOffMaybeAiTurn(){
  const O=ldOff;
  if(!O||O.phase!=="playing"||O.mode!=="ai")return;
  const cur=O.players[O.turnIdx];
  if(!cur||!cur.isAi)return;
  if(ldAiTimer)clearTimeout(ldAiTimer);
  const waitMs=ldRolling||ldCupShaking?1700:1150;
  ldAiTimer=setTimeout(()=>{
    ldAiTimer=null;
    if(!ldOff||ldOff.phase!=="playing")return;
    const p=ldOff.players[ldOff.turnIdx];
    if(!p||!p.isAi)return;
    const dec=ldAiDecide(p.dice,ldOff.bid,ldOffTotalDice(ldOff),ldOff.wildOnes,ldOff.palifico,ldOff.spotOn);
    ldOffApplyAction(dec);
  },waitMs);
}

// --- ONLINE ENGINE (FIREBASE bgState + bgAction + impRoles ANTI-CHEAT) ---
async function ldOnCreate(){
  if(!H.uid)throw Error("Signing in — wait 1 second and tap again.");
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists()){
    code=CHIF.utils.roomCode();
  }
  await set(ref(db,"rooms/"+code+"/meta"),{
    gameType:"liarsdice",hostUid:H.uid,createdAt:Date.now(),
    startDice:ldSetup.startDice,wildOnes:!!ldSetup.wildOnes,spotOn:!!ldSetup.spotOn,palifico:!!ldSetup.palifico
  });
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  await set(ref(db,"rooms/"+code+"/bgState"),{
    hostUid:H.uid,game:"liarsdice",phase:"waiting",round:0,actionSeq:1,
    cfg:{startDice:ldSetup.startDice,wildOnes:!!ldSetup.wildOnes,spotOn:!!ldSetup.spotOn,palifico:!!ldSetup.palifico,bots:0}
  });
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("liarsdice",code,true,p);
  try{if(typeof chifStatsTrackRoom==="function")chifStatsTrackRoom("liarsdice","create")}catch(_){}
  await ldOnSync(code,true);
}
async function ldOnJoin(rawCode){
  const domVal=document.getElementById("ld-join-code")?.value||"";
  const code=String(rawCode||domVal||ldOnJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"liarsdice");
}

let ldMyHandUnsub=null,ldMyHandRound=0;
function ldAttachMyHandSub(code,roundNum){
  if(ldMyHandRound===roundNum&&ldMyHandUnsub)return;
  if(ldMyHandUnsub){try{ldMyHandUnsub()}catch(_){}}
  ldMyHandRound=roundNum;
  if(!roundNum)return;
  ldMyHandUnsub=onValue(ref(db,"rooms/"+code+"/impRoles/"+roundNum+"/"+H.uid),s=>{
    const v=s.exists()?s.val():null;
    const arr=Array.isArray(v?.dice)?v.dice:[];
    const rid=+v?.rollId||0;
    const isNew=(rid&&rid!==ldMyRollId);
    ldMyDice=arr;
    if(isNew){
      ldMyRollId=rid;
      ldTriggerRollAnim(arr.length,true);
    }else{
      queueDraw("ld",ldRender);
    }
  });
  ldUn.push(()=>{if(ldMyHandUnsub){try{ldMyHandUnsub()}catch(_){}ldMyHandUnsub=null;ldMyHandRound=0}});
}

async function ldOnSync(code,isHost){
  ldStopOnline();
  ldRoom=code;ldHost=isHost;ldScreen="on-lobby";ldErr="";ldDirectDenied=false;
  ldUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="liarsdice"){ldOpenGame();return}
    ldMeta=s.val()||{};
    ldHost=(ldMeta.hostUid===H.uid);
    queueDraw("ld",ldRender);
  }));
  ldUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    ldPlayers=chifActivePlayersMap(s.val());
    queueDraw("ld",ldRender);
  }));
  ldUn.push(onValue(ref(db,"rooms/"+code+"/bgAction"),s=>{
    ldLastAction=s.val()||null;
    if(!ldLastAction||+ldLastAction.seq!==(+ldState.actionSeq||1))return;
    const isPrim=ldHost||(ldLastAction.byUid===H.uid&&!ldDirectDenied);
    chifFailoverRun("ld:"+code,isPrim,ldHost,()=>{if(ldRoom&&ldLastAction)ldHostProcessAction(ldLastAction)});
  }));
  ldUn.push(onValue(ref(db,"rooms/"+code+"/bgState"),s=>{
    if(!s.exists()){ldScreen="on-lobby";queueDraw("ld",ldRender);return}
    const prev=ldState||{};
    const st=s.val()||{};
    if(+st.actionSeq!==(+prev.actionSeq||0))chifFailoverCancel("ld:"+code);
    ldState=st;
    if(st.phase==="closed"){
      clearSession();ldStopOnline();ldOpenGame();ldErr="Host closed the room.";ldRender();return;
    }
    if(st.phase==="waiting"){
      ldScreen="on-lobby";
    }else{
      ldScreen="on-play";
      if(+st.round>0)ldAttachMyHandSub(code,+st.round);
      if(st.phase==="showdown"&&prev.phase!=="showdown"){
        window.CHIF_SFX?.play(st.showdown?.loserId===H.uid?"lose":"dramaticReveal");
      }else if(st.phase==="finished"&&prev.phase!=="finished"){
        window.CHIF_SFX?.play(st.winnerId===H.uid?"win":"lose");
        if(typeof chifAwardMatchCoins==="function"&&st.winnerId){
          const ranked=[st.winnerId,...(st.order||[]).filter(id=>id!==st.winnerId&&!String(id).startsWith("bot_"))];
          chifAwardMatchCoins("ld:"+code+":"+(st.matchId||1),ranked,(st.order||[]).length,"Liar's Dice");
        }
      }else if(st.bid&&st.bid.byId!==prev.bid?.byId){
        window.CHIF_SFX?.play("chip");
      }
      if(ldHost&&st.phase==="playing"){
        ldHostMaybeBotTurn();
      }
    }
    queueDraw("ld",ldRender);
  }));
  ldRender();
}

async function ldHostStartOnline(){
  if(!ldHost||!ldRoom)return;
  const cfg=ldState.cfg||{startDice:5,wildOnes:true,spotOn:true,palifico:true,bots:0};
  const humanIds=Object.keys(ldPlayers).filter(id=>!ldPlayers[id]?.spectator);
  const botN=Math.max(0,Math.min(8-humanIds.length,+cfg.bots||0));
  if(humanIds.length+botN<2){ldErr="Need at least 2 players (or add AI bots)!";ldRender();return}
  const seats={};
  const order=[];
  humanIds.forEach(id=>{
    order.push(id);
    seats[id]={id,name:ldPlayers[id]?.name||"Player",photo:ldPlayers[id]?.photo||"",isAi:false,diceCount:+cfg.startDice||5};
  });
  for(let i=0;i<botN;i++){
    const bid="bot_"+i;
    order.push(bid);
    seats[bid]={id:bid,name:LD_AI_NAMES[i%LD_AI_NAMES.length],photo:"",isAi:true,diceCount:+cfg.startDice||5};
  }
  const round=1;
  const rollId=Date.now();
  const botHands={};
  for(const id of order){
    const d=ldRollDiceArr(seats[id].diceCount);
    if(seats[id].isAi)botHands[id]=d;
    await set(ldR("impRoles/"+round+"/"+id),{dice:d,rollId});
  }
  await set(ldR("bgState"),{
    hostUid:H.uid,game:"liarsdice",phase:"playing",round,matchId:Date.now(),
    cfg,order,seats,turnIdx:0,bid:null,palifico:false,showdown:null,
    log:"🎲 Round 1 — Shake those cups and make the opening bid!",
    actionSeq:(+ldState.actionSeq||1)+1
  });
}

async function ldSendAction(payload){
  if(!ldRoom)return;
  const act={...payload,byUid:H.uid,seq:+ldState.actionSeq||1,ts:Date.now()};
  if(ldHost){await ldHostProcessAction(act);return}
  await set(ldR("bgAction"),act);
}

async function ldHostProcessAction(act){
  if(!ldHost||!ldRoom)return;
  const st=ldState||{};
  const order=Array.isArray(st.order)?st.order:[];
  const seats=JSON.parse(JSON.stringify(st.seats||{}));
  const cfg=st.cfg||{startDice:5,wildOnes:true,spotOn:true,palifico:true};
  const curId=order[st.turnIdx];
  const tot=order.reduce((s,id)=>s+(+seats[id]?.diceCount||0),0);

  const nextAlive=(from)=>{
    for(let k=1;k<=order.length;k++){
      const idx=(from+k)%order.length;
      if((+seats[order[idx]]?.diceCount||0)>0)return idx;
    }
    return from;
  };

  if(act.type==="next-round"&&st.phase==="showdown"){
    const nextR=(+st.round||1)+1;
    const rollId=Date.now();
    const loserIdx=order.indexOf(st.showdown?.loserId||st.showdown?.callerId);
    const starter=(loserIdx>=0&&(+seats[order[loserIdx]]?.diceCount||0)>0)?loserIdx:nextAlive(Math.max(0,loserIdx));
    const aliveCnt=order.filter(id=>(+seats[id]?.diceCount||0)>0).length;
    const palifico=Boolean(cfg.palifico&&cfg.wildOnes&&(+seats[order[starter]]?.diceCount||0)===1&&aliveCnt>2);
    for(const id of order){
      const cnt=+seats[id]?.diceCount||0;
      await set(ldR("impRoles/"+nextR+"/"+id),{dice:cnt>0?ldRollDiceArr(cnt):[],rollId});
    }
    await set(ldR("bgState"),{
      ...st,phase:"playing",round:nextR,seats,turnIdx:starter,bid:null,palifico,showdown:null,
      log:"🎲 Round "+nextR+(palifico?" · 🔥 PALIFICO (1s NOT Wild!)":"")+" — "+(seats[order[starter]]?.name||"Player")+" opens!",
      actionSeq:(+st.actionSeq||1)+1
    });
    return;
  }

  if(st.phase!=="playing")return;
  const actorId=act.botId||act.byUid;
  if(actorId!==curId)return;
  const curSeat=seats[curId]||{name:"Player"};

  if(act.type==="bid"){
    if(!ldIsLegalBid(st.bid,act.qty,act.face,cfg.wildOnes,st.palifico,tot))return;
    const nextIdx=nextAlive(st.turnIdx);
    await set(ldR("bgState"),{
      ...st,
      bid:{qty:+act.qty,face:+act.face,byId:curId,byName:curSeat.name},
      turnIdx:nextIdx,
      log:"🗣️ "+curSeat.name+" bids "+act.qty+" × "+act.face+"s!",
      actionSeq:(+st.actionSeq||1)+1
    });
    return;
  }

  if(act.type==="liar"||act.type==="spot"){
    if(!st.bid)return;
    // Fetch all alive players' secret hands from impRoles/{round}
    const rSnap=await get(ldR("impRoles/"+st.round));
    const rawHands=rSnap.exists()?rSnap.val():{};
    const hands={};
    order.forEach(id=>{
      if((+seats[id]?.diceCount||0)>0){
        hands[id]=Array.isArray(rawHands[id]?.dice)?rawHands[id].dice:[];
      }
    });
    const actual=ldCountMatches(hands,st.bid.face,cfg.wildOnes,st.palifico);
    let loserId="",winnerId="",summary="",gainedDie=false;
    if(act.type==="liar"){
      if(actual>=st.bid.qty){
        loserId=curId;winnerId=st.bid.byId;
        summary="✅ "+st.bid.byName+" WAS TRUTHFUL! ("+actual+" found vs "+st.bid.qty+" bid) — "+curSeat.name+" loses a die!";
      }else{
        loserId=st.bid.byId;winnerId=curId;
        summary="🚨 CAUGHT LYING! Only "+actual+" found (bid "+st.bid.qty+") — "+st.bid.byName+" loses a die!";
      }
      if(seats[loserId])seats[loserId].diceCount=Math.max(0,(+seats[loserId].diceCount||0)-1);
    }else{
      if(actual===st.bid.qty){
        winnerId=curId;gainedDie=true;
        if(seats[curId]&&seats[curId].diceCount<(+cfg.startDice||5))seats[curId].diceCount++;
        summary="🎯 SPOT ON! Exactly "+actual+" found — "+curSeat.name+" gains a die!";
      }else{
        loserId=curId;
        if(seats[loserId])seats[loserId].diceCount=Math.max(0,(+seats[loserId].diceCount||0)-1);
        summary="💥 MISSED SPOT ON! Found "+actual+" (not "+st.bid.qty+") — "+curSeat.name+" loses a die!";
      }
    }
    const elimOrder=Array.isArray(st.elimOrder)?[...st.elimOrder]:[];
    if(loserId&&(+seats[loserId]?.diceCount||0)===0&&!elimOrder.includes(loserId))elimOrder.push(loserId);
    const aliveIds=order.filter(id=>(+seats[id]?.diceCount||0)>0);
    const fin=aliveIds.length<=1;
    await set(ldR("bgState"),{
      ...st,
      phase:fin?"finished":"showdown",
      seats,elimOrder,
      winnerId:fin?(aliveIds[0]||""):"",
      winnerName:fin?(seats[aliveIds[0]]?.name||"Winner"):"",
      showdown:{
        callType:act.type,callerId:curId,callerName:curSeat.name,
        bidderId:st.bid.byId,bidderName:st.bid.byName,
        bidQty:st.bid.qty,bidFace:st.bid.face,
        actual,loserId,winnerId,gainedDie,summary,hands
      },
      log:summary,
      actionSeq:(+st.actionSeq||1)+1
    });
  }
}

function ldHostMaybeBotTurn(){
  if(!ldHost||!ldRoom||ldState.phase!=="playing")return;
  const order=ldState.order||[];
  const curId=order[ldState.turnIdx];
  const seat=ldState.seats?.[curId];
  if(!seat||!seat.isAi)return;
  if(ldAiTimer)clearTimeout(ldAiTimer);
  ldAiTimer=setTimeout(async()=>{
    ldAiTimer=null;
    if(!ldHost||!ldRoom||ldState.phase!=="playing")return;
    const cid=(ldState.order||[])[ldState.turnIdx];
    if(cid!==curId)return;
    const s=await get(ldR("impRoles/"+ldState.round+"/"+curId));
    const dice=s.exists()&&Array.isArray(s.val()?.dice)?s.val().dice:[];
    const tot=(ldState.order||[]).reduce((sum,id)=>sum+(+ldState.seats?.[id]?.diceCount||0),0);
    const cfg=ldState.cfg||{};
    const dec=ldAiDecide(dice,ldState.bid,tot,cfg.wildOnes,ldState.palifico,cfg.spotOn);
    await ldHostProcessAction({...dec,botId:curId,seq:+ldState.actionSeq||1});
  },1350);
}

// --- RENDER ---
function ldMount(body){
  const key="ld:"+ldScreen+(ldRoom?(":"+(ldState.phase||"")+":"+(ldState.round||0)):"")+(ldOff?(":"+ldOff.phase+":"+ldOff.round):"");
  renderToApp(key,
    '<div class="row b-page-head">'
      +'<button type="button" class="ib" data-ld="back" aria-label="Back">‹</button>'
      +'<h2 style="white-space:nowrap">🎲 Liar’s Dice</h2>'
      +'<span style="flex:1"></span>'
      +'<button type="button" class="chip" data-ld="rules-open" style="padding:7px 11px;font-size:13px;white-space:nowrap;flex:none">? Rules</button>'
      +'<button type="button" class="chip" data-ld="home" style="white-space:nowrap;flex:none">Home</button>'
    +'</div>'
    +'<div class="b-flow">'
      +(ldErr?'<div class="idg-error">'+bgEsc(ldErr)+'</div>':'')
      +body
    +'</div>'
    +(ldRulesOpen?ldRulesModalHtml():"")
  );
}

function ldRulesModalHtml(){
  return '<div class="cg-modal-bg" data-ld="rules-close"><div class="cg-modal" onclick="event.stopPropagation()">'
    +'<div class="row" style="justify-content:space-between;margin-bottom:8px"><h3>🎲 How to Play Liar’s Dice</h3><button type="button" class="ib" data-ld="rules-close">✕</button></div>'
    +'<div class="idg-small" style="display:flex;flex-direction:column;gap:8px;line-height:1.5">'
      +'<p style="margin:0"><b>1. Shake & Peek:</b> Everyone rolls 5 hidden dice under their leather cup. Only YOU can see your dice!</p>'
      +'<p style="margin:0"><b>2. Bid Higher:</b> On your turn, make a bold claim about the TOTAL dice across ALL cups (e.g. <i>“Four 5s”</i>). Each bid must raise the quantity, or keep the quantity and raise the face value.</p>'
      +'<p style="margin:0"><b>3. Wild Ones (Perudo):</b> Red 1s count as <b>ANY face</b>! To switch to bidding 1s, halve the quantity (rounded up). To leave 1s, double + 1.</p>'
      +'<p style="margin:0"><b>4. Call LIAR! or SPOT ON!:</b> Don’t believe the previous bid? Tap <b>🚨 CALL LIAR!</b> All cups lift! If there are fewer dice than bid, the bidder loses a die — otherwise YOU lose one. Call <b>🎯 SPOT ON!</b> if you think the count is exact to win a bonus die!</p>'
      +'<p style="margin:0"><b>5. Last Pirate Standing Wins!</b></p>'
    +'</div>'
  +'</div></div>';
}

function ldRenderControls(isMyTurn,prevBid,wildOnes,palifico,spotOn,totalDice,turnName){
  const syncKey=(prevBid?(prevBid.qty+":"+prevBid.face):"none")+":"+wildOnes+":"+palifico+":"+totalDice;
  if(ldDraftSyncKey!==syncKey){
    const def=ldDefaultRaise(prevBid,wildOnes,palifico,totalDice);
    ldDraftQty=def.qty;ldDraftFace=def.face;ldDraftSyncKey=syncKey;
  }
  const legal=ldIsLegalBid(prevBid,ldDraftQty,ldDraftFace,wildOnes,palifico,totalDice);
  if(!isMyTurn){
    return '<div class="ld-controls" style="text-align:center;padding:14px">'
      +'<div style="font-size:13.5px;font-weight:900;color:#a7f3d0">⏳ Waiting for <b style="color:#fef08a">'+bgEsc(turnName)+'</b> to bid or call Liar…</div>'
    +'</div>';
  }
  const minQ=ldMinQtyForFace(prevBid,ldDraftFace,wildOnes,palifico);
  return '<div class="ld-controls">'
    +'<div class="ld-qty-row">'
      +'<button type="button" class="ld-step-btn" data-ld="qty-dec" '+(ldDraftQty<=minQ?'disabled':'')+'>−</button>'
      +'<div class="ld-qty-readout"><span>'+ldDraftQty+'</span><span style="opacity:.6;font-size:16px">×</span>'+ldMiniDieHtml(ldDraftFace)+(ldDraftFace===1&&wildOnes&&!palifico?'<span style="font-size:11px;color:#fca5a5">WILD</span>':'')+'</div>'
      +'<button type="button" class="ld-step-btn" data-ld="qty-inc" '+(ldDraftQty>=totalDice?'disabled':'')+'>+</button>'
    +'</div>'
    +'<div class="ld-face-picker">'
      +[1,2,3,4,5,6].map(f=>{
        const mq=ldMinQtyForFace(prevBid,f,wildOnes,palifico);
        const ok=mq<=totalDice;
        return '<button type="button" class="ld-fp-btn'+(ldDraftFace===f?' on':'')+(ok?'':' bad')+'" data-ld="face-pick" data-v="'+f+'" '+(ok?'':'disabled')+'>'
          +ldMiniDieHtml(f)
          +'<small>'+(ok?(mq+'+'):'—')+'</small>'
        +'</button>';
      }).join("")
    +'</div>'
    +'<div class="ld-act-row'+(spotOn&&prevBid?' three':'')+'">'
      +'<button type="button" class="ld-btn-gold" style="padding:13px 8px;font-size:14.5px" data-ld="act-bid" '+(legal?'':'disabled')+'>🗣️ Bid '+ldDraftQty+'×'+ldDraftFace+'</button>'
      +'<button type="button" class="ld-btn-liar" data-ld="act-liar" '+(prevBid?'':'disabled')+'>🚨 LIAR!</button>'
      +(spotOn&&prevBid?'<button type="button" class="ld-btn-spot" data-ld="act-spot">🎯 Spot On</button>':'')
    +'</div>'
  +'</div>';
}

function ldRenderShowdown(sd,playersArr,wildOnes,palifico,canAdvance,isFinished,winnerName){
  const useWild=Boolean(wildOnes&&!palifico&&sd.bidFace!==1);
  return '<div class="ld-felt">'
    +'<div style="text-align:center;margin-bottom:10px">'
      +'<span class="ld-badge gold">'+(isFinished?'🏆 MATCH COMPLETE':'🔎 ALL CUPS LIFTED!')+'</span>'
      +'<h3 style="margin:8px 0 4px;font-size:21px;color:#fff">'+(isFinished?('🏆 '+bgEsc(winnerName)+' WINS!'):(sd.actual+' × '+ldMiniDieHtml(sd.bidFace)+' on the Table!'))+'</h3>'
      +'<p style="margin:0;font-size:13px;font-weight:800;color:#fef08a;line-height:1.4">'+bgEsc(sd.summary)+'</p>'
    +'</div>'
    +'<div class="ld-showdown-grid">'
      +playersArr.filter(p=>Array.isArray(sd.hands?.[p.id])&&sd.hands[p.id].length).map((p,pi)=>{
        const h=sd.hands[p.id];
        const isL=(p.id===sd.loserId||pi===sd.loserIdx);
        const isW=(p.id===sd.winnerId||pi===sd.winnerIdx);
        return '<div class="ld-sd-card'+(isL?' loser':(isW?' winner':''))+'">'
          +'<b>'+bgEsc(p.name)+(isL?' 💀 -1':(isW&&sd.gainedDie?' ⭐ +1':''))+'</b>'
          +'<div class="ld-dice-tray sm">'
            +h.map((v,di)=>{
              const isMatch=(+v===+sd.bidFace);
              const isWild=(useWild&&+v===1);
              const cls=isMatch?'match':(isWild?'wild':'dim');
              return ldDieCubeHtml(v,di,false,cls,pi+1);
            }).join("")
          +'</div>'
        +'</div>';
      }).join("")
    +'</div>'
    +'<div style="margin-top:12px">'
      +(isFinished
        ?(canAdvance?'<button type="button" class="ld-btn-gold" data-ld="play-again">🔄 Roll a New Match!</button>':'<div class="cah-wait-box">Waiting for host to start a new match…</div>')
        :(canAdvance?'<button type="button" class="ld-btn-gold" data-ld="next-round">🎲 Shake &amp; Roll Next Round!</button>':'<div class="cah-wait-box">Waiting for host to roll the next round…</div>'))
    +'</div>'
  +'</div>';
}

function ldRender(){
  if(!ldScreen)return;
  const art=window.CHIF_ART?.srcFor("liarsdice")||"";
  const heroArt=art?'<img class="ld-hero-art" src="'+art+'" alt="Liar\'s Dice">':'';

  if(ldScreen==="hub"){
    ldMount(
      '<div class="ld-hero">'+heroArt
        +'<div class="ld-hero-copy"><small>BOARD &amp; DICE · 3D CUBES</small><b>Liar’s Dice</b><p>Shake your leather cup, roll crisp 3D ivory dice, bluff bold bids &amp; expose liars — Solo AI, Pass &amp; Play, or Online!</p></div>'
      +'</div>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#047857 0%,#064e3b 100%);border-color:#fde04788" data-ld="go-on-start">'
        +'<span class="cg-m-ico">🌐</span><div><b>Online Multiplayer (2–8P)</b><small>Private cups on every phone + animated 3D rolls + optional AI bots!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#b45309 0%,#451a03 100%);border-color:#fde04766" data-ld="go-ai">'
        +'<span class="cg-m-ico">🤖</span><div><b>Solo vs Smart Pirates (AI)</b><small>Test your poker face against up to 5 probability-driven AI bluffers!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#1d4ed8 0%,#1e1b4b 100%);border-color:#93c5fd66" data-ld="go-pass">'
        +'<span class="cg-m-ico">📱</span><div><b>Pass &amp; Play (2–8P · 1 Phone)</b><small>Privacy shield between turns — lift the cup, peek &amp; bid!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
    );
    return;
  }

  if(ldScreen==="on-start"){
    ldMount(
      '<div class="ld-hero">'+heroArt
        +'<div class="ld-hero-copy"><small>ONLINE LIAR’S DICE</small><b>Host or Join a Table</b><p>Every player gets their own private leather cup &amp; 3D dice on their phone. Works in Quick Join too!</p></div>'
      +'</div>'
      +'<button type="button" class="ld-btn-gold" data-ld="on-create" '+(ldBusy?'disabled':'')+'>'+(ldBusy?'Creating Table…':'👑 Host New Online Table')+'</button>'
      +'<div class="sec idg-code-entry"><h3>Join a Friend’s Table</h3><div class="row"><input id="ld-join-code" maxlength="7" value="'+bgEsc(ldOnJoinCode)+'" placeholder="7-CHAR CODE"><button type="button" class="chip on" style="padding:12px 16px" data-ld="on-join" '+(ldBusy?'disabled':'')+'>Join</button></div></div>'
    );
    return;
  }

  if(ldScreen==="off-setup"){
    const isAi=ldSetup.mode==="ai";
    ldMount(
      '<div class="ld-hero">'+heroArt
        +'<div class="ld-hero-copy"><small>'+(isAi?'SOLO VS AI PIRATES':'PASS & PLAY SETUP')+'</small><b>Table Rules</b><p>Customize starting dice, Wild Ones (Perudo), Spot On &amp; Palifico rounds.</p></div>'
      +'</div>'
      +(isAi
        ?'<div class="sec"><h3><span>🤖 AI Opponents</span><span>'+ldSetup.aiCount+' Pirates</span></h3><div class="chips">'+[1,2,3,4,5].map(n=>'<button type="button" class="chip '+(ldSetup.aiCount===n?'on':'')+'" data-ld="set-aicnt" data-v="'+n+'">'+n+' Bot'+(n>1?'s':'')+'</button>').join("")+'</div></div>'
        :'<div class="sec"><h3><span>👥 Players</span><span>'+ldSetup.players.length+' / 8</span></h3>'
          +ldSetup.players.map((n,i)=>'<div class="row"><input data-ld-pname="'+i+'" value="'+bgEsc(n)+'" placeholder="Player '+(i+1)+'"><button type="button" class="ib" data-ld="del-p" data-v="'+i+'" '+(ldSetup.players.length<=2?'disabled':'')+'>✕</button></div>').join("")
          +(ldSetup.players.length<8?'<button type="button" class="chip" style="margin-top:6px" data-ld="add-p">+ Add Player</button>':'')
        +'</div>')
      +'<div class="sec"><h3><span>🎲 Starting Dice</span></h3><div class="chips">'+[3,4,5,6].map(n=>'<button type="button" class="chip '+(ldSetup.startDice===n?'on':'')+'" data-ld="set-sdice" data-v="'+n+'">'+n+' Dice</button>').join("")+'</div>'
        +'<h3 style="margin-top:10px"><span>⚙️ House Rules</span></h3><div class="chips">'
          +'<button type="button" class="chip '+(ldSetup.wildOnes?'on':'')+'" data-ld="tog-wild">🔴 Wild Ones (Perudo)</button>'
          +'<button type="button" class="chip '+(ldSetup.spotOn?'on':'')+'" data-ld="tog-spot">🎯 Spot On (+1 Die)</button>'
          +'<button type="button" class="chip '+(ldSetup.palifico?'on':'')+'" data-ld="tog-pali">🔥 Palifico Rounds</button>'
        +'</div></div>'
      +'<button type="button" class="ld-btn-gold" data-ld="start-off">🎲 Shake Cups &amp; Roll!</button>'
    );
    return;
  }

  if(ldScreen==="off-play"&&ldOff){
    const O=ldOff;
    if(O.phase==="showdown"||O.phase==="finished"){
      ldMount(ldRenderShowdown(O.showdown,O.players,O.wildOnes,O.palifico,true,O.phase==="finished",O.winnerName));
      return;
    }
    const cur=O.players[O.turnIdx];
    const tot=ldOffTotalDice(O);
    if(O.mode==="pass"&&O.shielded){
      ldMount(
        '<div class="dx-shield">'
          +'<div class="dx-shield-av" style="background:linear-gradient(135deg,#fde047,#b45309)">🎲</div>'
          +'<small style="font-size:11px;font-weight:950;letter-spacing:2px;color:#fde047">PASS PHONE TO</small>'
          +'<h2>'+bgEsc(cur.name)+'</h2>'
          +'<p class="idg-small">'+(O.bid?('Current Bid: <b>'+O.bid.qty+' × '+O.bid.face+'s</b> by '+bgEsc(O.bid.byName)):'You make the opening bid!')+'</p>'
          +'<button type="button" class="ld-btn-gold" data-ld="off-unshield">👀 Lift My Cup ('+cur.diceCount+' Dice)</button>'
        +'</div>'
      );
      return;
    }
    const viewer=O.mode==="ai"?O.players[0]:cur;
    const isMyTurn=(O.mode==="pass")||(!cur.isAi);
    ldMount(
      '<div class="ld-felt">'
        +'<div class="ld-topbar">'
          +'<span class="ld-badge gold">Round '+O.round+'</span>'
          +'<span class="ld-badge">🎲 '+tot+' Dice on Table</span>'
          +(O.palifico?'<span class="ld-badge palifico">🔥 PALIFICO · 1s NOT WILD</span>':(O.wildOnes?'<span class="ld-badge">🔴 1s Are Wild</span>':''))
        +'</div>'
        +'<div class="ld-seats">'
          +O.players.map((p,i)=>'<div class="ld-seat'+(i===O.turnIdx?' turn':'')+(p===viewer?' me':'')+(p.diceCount<=0?' out':'')+'"><div class="ld-seat-top"><span class="ld-seat-av">'+(p.isAi?'🏴‍☠️':bgEsc(p.name.slice(0,1).toUpperCase()))+'</span><span class="ld-seat-nm">'+bgEsc(p.name)+'</span></div><div class="ld-seat-pips">'+(p.diceCount>0?Array(p.diceCount).fill('<span class="ld-mini-cup"></span>').join(""):'<span style="font-size:10px;color:#fca5a5">OUT</span>')+'</div></div>').join("")
        +'</div>'
        +(O.bid
          ?'<div class="ld-bid-banner"><div class="ld-bid-who"><small>CURRENT BID BY</small><b>'+bgEsc(O.bid.byName)+'</b></div><div class="ld-bid-pill pop">'+O.bid.qty+' × '+ldMiniDieHtml(O.bid.face)+'</div></div>'
          :'<div class="ld-bid-banner empty">🎲 '+bgEsc(O.log)+'</div>')
        +'<div class="ld-cup-arena">'
          +'<div class="ld-cup-lid'+(ldCupLifted?' lifted':'')+(ldCupShaking?' shaking':'')+'" data-ld="tog-cup">'
            +'<div class="ld-leather-cup"><span class="ld-cup-crest">🎲</span></div>'
            +'<span class="ld-cup-hint">'+(ldCupShaking?'SHAKING CUP…':'TAP TO LIFT CUP')+'</span>'
          +'</div>'
          +'<div style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:0 6px;margin-bottom:2px">'
            +'<small style="font-size:10.5px;font-weight:950;letter-spacing:1.3px;color:#86efac;text-transform:uppercase">YOUR CUP ('+viewer.diceCount+' DICE)</small>'
            +'<button type="button" class="chip" style="padding:4px 9px;font-size:11px" data-ld="tog-cup">'+(ldCupLifted?'🙈 Cover Cup':'👀 Peek')+'</button>'
          +'</div>'
          +'<div class="ld-dice-tray">'
            +(viewer.diceCount>0?viewer.dice.map((v,i)=>ldDieCubeHtml(v,i,ldRolling,'',ldRollSeq)).join(""):'<span class="idg-small">You are out — spectating!</span>')
          +'</div>'
        +'</div>'
        +ldRenderControls(isMyTurn,O.bid,O.wildOnes,O.palifico,O.spotOn,tot,cur.name)
      +'</div>'
    );
    return;
  }

  // ONLINE LOBBY
  if(ldScreen==="on-lobby"&&ldRoom){
    const ids=Object.keys(ldPlayers).filter(id=>!ldPlayers[id]?.spectator);
    const cfg=ldState.cfg||{startDice:5,wildOnes:true,spotOn:true,palifico:true,bots:0};
    const maxBots=Math.max(0,8-ids.length);
    ldMount(
      '<div class="idg-intro" style="text-align:center"><p>LIAR’S DICE TABLE CODE</p><div class="idg-code">'+ldRoom+'</div><p>Share with 2–8 friends (works in Quick Join too!)</p></div>'
      +'<div class="sec"><h3><span>Players at Table</span><span>'+ids.length+' / 8</span></h3>'
        +ids.map(id=>'<div class="idg-player"><img class="idg-avatar" src="'+bgEsc(ldPlayers[id]?.photo||"")+'" alt=""><b>'+bgEsc(ldPlayers[id]?.name||"Player")+(id===H.uid?' (You)':'')+'</b>'+(id===ldMeta.hostUid?'<span class="pill" style="margin-left:auto">👑</span>':'')+'</div>').join("")
      +'</div>'
      +(ldHost?(
        '<div class="sec"><h3><span>🎲 Starting Dice</span></h3><div class="chips">'+[3,4,5,6].map(n=>'<button type="button" class="chip '+((+cfg.startDice||5)===n?'on':'')+'" data-ld="on-sdice" data-v="'+n+'">'+n+' Dice</button>').join("")+'</div>'
          +'<h3 style="margin-top:10px"><span>🤖 Add AI Pirates</span></h3><div class="chips">'+[0,1,2,3,4].filter(n=>n<=maxBots).map(n=>'<button type="button" class="chip '+((+cfg.bots||0)===n?'on':'')+'" data-ld="on-bots" data-v="'+n+'">'+(n===0?'Humans Only':('+'+n+' Bot'+(n>1?'s':'')))+'</button>').join("")+'</div>'
          +'<h3 style="margin-top:10px"><span>⚙️ House Rules</span></h3><div class="chips">'
            +'<button type="button" class="chip '+(cfg.wildOnes?'on':'')+'" data-ld="on-wild">🔴 Wild Ones</button>'
            +'<button type="button" class="chip '+(cfg.spotOn?'on':'')+'" data-ld="on-spot">🎯 Spot On</button>'
            +'<button type="button" class="chip '+(cfg.palifico?'on':'')+'" data-ld="on-pali">🔥 Palifico</button>'
          +'</div></div>'
        +'<button type="button" class="ld-btn-gold" data-ld="on-start" '+((ids.length+(+cfg.bots||0))<2?'disabled':'')+'>🎲 Deal Cups &amp; Roll!</button>'
      ):(
        '<div class="cah-wait-box">Waiting for host to shake the cups and start…</div>'
      ))
      +'<button type="button" class="btn ghost" data-ld="on-leave">'+(ldHost?'Close Table':'Leave Table')+'</button>'
    );
    return;
  }

  // ONLINE GAMEPLAY
  if(ldScreen==="on-play"&&ldRoom){
    const st=ldState||{};
    const order=Array.isArray(st.order)?st.order:[];
    const seats=st.seats||{};
    const cfg=st.cfg||{startDice:5,wildOnes:true,spotOn:true,palifico:true};
    const playersArr=order.map(id=>seats[id]||{id,name:"Player",diceCount:0});

    if(st.phase==="showdown"||st.phase==="finished"){
      ldMount(ldRenderShowdown(st.showdown,playersArr,cfg.wildOnes,st.palifico,ldHost,st.phase==="finished",st.winnerName));
      return;
    }

    const curId=order[st.turnIdx]||"";
    const curSeat=seats[curId]||{name:"Player"};
    const mySeat=seats[H.uid]||null;
    const tot=playersArr.reduce((s,p)=>s+(+p.diceCount||0),0);
    const isMyTurn=(curId===H.uid&&mySeat&&mySeat.diceCount>0);

    ldMount(
      '<div class="ld-felt">'
        +'<div class="ld-topbar">'
          +'<span class="ld-badge gold">Round '+(st.round||1)+'</span>'
          +'<span class="ld-badge">🎲 '+tot+' Dice on Table</span>'
          +(st.palifico?'<span class="ld-badge palifico">🔥 PALIFICO</span>':(cfg.wildOnes?'<span class="ld-badge">🔴 1s Wild</span>':''))
        +'</div>'
        +'<div class="ld-seats">'
          +playersArr.map(p=>'<div class="ld-seat'+(p.id===curId?' turn':'')+(p.id===H.uid?' me':'')+(p.diceCount<=0?' out':'')+'"><div class="ld-seat-top">'+(p.photo?'<img class="ld-seat-av" src="'+bgEsc(p.photo)+'" alt="">':'<span class="ld-seat-av">'+(p.isAi?'🏴‍☠️':bgEsc((p.name||"P").slice(0,1).toUpperCase()))+'</span>')+'<span class="ld-seat-nm">'+bgEsc(p.name)+'</span></div><div class="ld-seat-pips">'+(p.diceCount>0?Array(p.diceCount).fill('<span class="ld-mini-cup"></span>').join(""):'<span style="font-size:10px;color:#fca5a5">OUT</span>')+'</div></div>').join("")
        +'</div>'
        +(st.bid
          ?'<div class="ld-bid-banner"><div class="ld-bid-who"><small>CURRENT BID BY</small><b>'+bgEsc(st.bid.byName)+'</b></div><div class="ld-bid-pill pop">'+st.bid.qty+' × '+ldMiniDieHtml(st.bid.face)+'</div></div>'
          :'<div class="ld-bid-banner empty">🎲 '+bgEsc(st.log||'Opening bid!')+'</div>')
        +'<div class="ld-cup-arena">'
          +'<div class="ld-cup-lid'+(ldCupLifted?' lifted':'')+(ldCupShaking?' shaking':'')+'" data-ld="tog-cup">'
            +'<div class="ld-leather-cup"><span class="ld-cup-crest">🎲</span></div>'
            +'<span class="ld-cup-hint">'+(ldCupShaking?'SHAKING CUP…':'TAP TO LIFT CUP')+'</span>'
          +'</div>'
          +'<div style="display:flex;align-items:center;justify-content:space-between;width:100%;padding:0 6px;margin-bottom:2px">'
            +'<small style="font-size:10.5px;font-weight:950;letter-spacing:1.3px;color:#86efac;text-transform:uppercase">'+(mySeat?('YOUR CUP ('+(mySeat.diceCount||0)+' DICE)'):'👁️ SPECTATING LIVE')+'</small>'
            +(mySeat&&mySeat.diceCount>0?'<button type="button" class="chip" style="padding:4px 9px;font-size:11px" data-ld="tog-cup">'+(ldCupLifted?'🙈 Cover':'👀 Peek')+'</button>':'')
          +'</div>'
          +'<div class="ld-dice-tray">'
            +(mySeat&&mySeat.diceCount>0
              ?(ldMyDice.length?ldMyDice.map((v,i)=>ldDieCubeHtml(v,i,ldRolling,'',ldRollSeq)).join(""):'<span class="idg-small">Rolling your dice…</span>')
              :'<span class="idg-small">Watching live showdown…</span>')
          +'</div>'
        +'</div>'
        +ldRenderControls(isMyTurn,st.bid,cfg.wildOnes,st.palifico,cfg.spotOn,tot,curSeat.name)
      +'</div>'
    );
  }
}

// --- EVENTS ---
CHIF.input.onInput(["#ld-join-code", "data-ld-pname"],e=>{
  const t=e.target;
  if(t.id==="ld-join-code"){ldOnJoinCode=t.value.toUpperCase().replace(/[^A-Z0-9]/g,"");return}
  if(t.dataset?.ldPname!=null){ldSetup.players[+t.dataset.ldPname]=t.value;return}
},false);

CHIF.input.onClick(["data-ld"],async e=>{
  const b=e.target.closest("[data-ld]");
  if(!b)return;
  const a=b.dataset.ld;
  if(a==="home"){ldHome();return}
  if(a==="rules-open"){ldRulesOpen=true;window.CHIF_SFX?.play("modal");ldRender();return}
  if(a==="rules-close"){ldRulesOpen=false;ldRender();return}
  if(a==="back"){
    if(ldScreen==="hub"){ldHome();return}
    if(ldScreen==="on-start"||ldScreen==="off-setup"){ldOpenGame();return}
    if(ldScreen==="off-play"){ldClearTimers();ldScreen="off-setup";ldOff=null;ldRender();return}
    if(ldScreen==="on-lobby"||ldScreen==="on-play"){
      if(ldHost&&ldRoom)await update(ldR("bgState"),{phase:"closed"}).catch(()=>{});
      clearSession();ldStopOnline();ldOpenGame();return;
    }
    ldHome();return;
  }
  if(a==="go-on-start"){ldScreen="on-start";ldErr="";ldRender();return}
  if(a==="go-ai"){ldSetup.mode="ai";ldScreen="off-setup";ldErr="";ldRender();return}
  if(a==="go-pass"){ldSetup.mode="pass";ldScreen="off-setup";ldErr="";ldRender();return}
  if(a==="set-aicnt"){ldSetup.aiCount=+b.dataset.v||3;window.CHIF_SFX?.play("soft");ldRender();return}
  if(a==="set-sdice"){ldSetup.startDice=+b.dataset.v||5;window.CHIF_SFX?.play("soft");ldRender();return}
  if(a==="tog-wild"){ldSetup.wildOnes=!ldSetup.wildOnes;window.CHIF_SFX?.play("soft");ldRender();return}
  if(a==="tog-spot"){ldSetup.spotOn=!ldSetup.spotOn;window.CHIF_SFX?.play("soft");ldRender();return}
  if(a==="tog-pali"){ldSetup.palifico=!ldSetup.palifico;window.CHIF_SFX?.play("soft");ldRender();return}
  if(a==="add-p"){if(ldSetup.players.length<8)ldSetup.players.push("Player "+(ldSetup.players.length+1));ldRender();return}
  if(a==="del-p"){if(ldSetup.players.length>2)ldSetup.players.splice(+b.dataset.v,1);ldRender();return}
  if(a==="start-off"){ldStartOffline();return}
  if(a==="off-unshield"&&ldOff){ldOff.shielded=false;ldCupLifted=true;window.CHIF_SFX?.play("soft");ldRender();return}
  if(a==="tog-cup"){if(!ldCupShaking){ldCupLifted=!ldCupLifted;window.CHIF_SFX?.play("soft");ldRender()}return}

  // Bid stepper
  const isOn=(ldScreen==="on-play"&&ldRoom);
  const prevBid=isOn?ldState.bid:ldOff?.bid;
  const wildOnes=isOn?ldState.cfg?.wildOnes:ldOff?.wildOnes;
  const palifico=isOn?ldState.palifico:ldOff?.palifico;
  const totalDice=isOn?(ldState.order||[]).reduce((s,id)=>s+(+ldState.seats?.[id]?.diceCount||0),0):(ldOff?ldOffTotalDice(ldOff):5);

  if(a==="qty-dec"){
    const mq=ldMinQtyForFace(prevBid,ldDraftFace,wildOnes,palifico);
    ldDraftQty=Math.max(mq,ldDraftQty-1);window.CHIF_SFX?.play("soft");ldRender();return;
  }
  if(a==="qty-inc"){
    ldDraftQty=Math.min(totalDice,ldDraftQty+1);window.CHIF_SFX?.play("soft");ldRender();return;
  }
  if(a==="face-pick"){
    const f=+b.dataset.v||2;
    ldDraftFace=f;
    const mq=ldMinQtyForFace(prevBid,f,wildOnes,palifico);
    if(ldDraftQty<mq)ldDraftQty=mq;
    window.CHIF_SFX?.play("soft");ldRender();return;
  }
  if(a==="act-bid"){
    if(isOn)await ldSendAction({type:"bid",qty:ldDraftQty,face:ldDraftFace});
    else ldOffApplyAction({type:"bid",qty:ldDraftQty,face:ldDraftFace});
    return;
  }
  if(a==="act-liar"){
    if(isOn)await ldSendAction({type:"liar"});
    else ldOffApplyAction({type:"liar"});
    return;
  }
  if(a==="act-spot"){
    if(isOn)await ldSendAction({type:"spot"});
    else ldOffApplyAction({type:"spot"});
    return;
  }
  if(a==="next-round"){
    if(isOn&&ldHost)await ldHostProcessAction({type:"next-round",seq:+ldState.actionSeq||1});
    else if(ldOff)ldOffNextRound();
    return;
  }
  if(a==="play-again"){
    if(isOn&&ldHost)await ldHostStartOnline();
    else if(ldOff)ldStartOffline();
    return;
  }

  // Online lobby actions
  if(a==="on-create"){
    ldBusy=true;ldErr="";ldRender();
    try{await ldOnCreate()}catch(err){ldErr=err.message||"Could not create table."}
    ldBusy=false;ldRender();return;
  }
  if(a==="on-join"){
    const domCode=document.getElementById("ld-join-code")?.value||ldOnJoinCode;
    ldOnJoinCode=String(domCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    ldBusy=true;ldErr="";ldRender();
    try{await ldOnJoin(ldOnJoinCode)}catch(err){ldErr=err.message||"Could not join table."}
    ldBusy=false;ldRender();return;
  }
  if(a==="on-sdice"&&ldHost){await update(ldR("bgState/cfg"),{startDice:+b.dataset.v||5});return}
  if(a==="on-bots"&&ldHost){await update(ldR("bgState/cfg"),{bots:+b.dataset.v||0});return}
  if(a==="on-wild"&&ldHost){await update(ldR("bgState/cfg"),{wildOnes:!ldState.cfg?.wildOnes});return}
  if(a==="on-spot"&&ldHost){await update(ldR("bgState/cfg"),{spotOn:!ldState.cfg?.spotOn});return}
  if(a==="on-pali"&&ldHost){await update(ldR("bgState/cfg"),{palifico:!ldState.cfg?.palifico});return}
  if(a==="on-start"&&ldHost){await ldHostStartOnline();return}
  if(a==="on-leave"){
    if(ldHost&&ldRoom)await update(ldR("bgState"),{phase:"closed"}).catch(()=>{});
    clearSession();ldStopOnline();ldOpenGame();return;
  }
},false);



  return {
    id: "liarsdice",
    kind: "ld",
    title: "Liar’s Dice",
    open: ldOpenGame,
    onSync: async (code, isHost) => { ldRoom = code; ldHost = isHost; return ldOnSync(code, isHost); },
    stopAll: () => { ldClearTimers(); ldStopOnline(); ldOff = null; ldScreen = ""; ldErr = ""; },
    render: ldRender,
    getScreen: () => ldScreen,
    getRoom: () => ldRoom,
    isHost: () => ldHost,
    startTournamentOffline: (ps) => { ldCfg.players = ps.slice(0, 8); ldCfg.bots = 0; ldStartOffline(); },
    extractTournamentResult: (ctx, h) => {
      if(ldRoom && ldState?.phase === "finished"){
        const sig = "ld:" + ldRoom + ":" + (ldState.actionSeq || 0);
        const elim = Array.isArray(ldState.elimOrder) ? [...ldState.elimOrder].reverse() : [];
        const ord = h.normL([ldState.winnerId, ...elim, ...(ldState.order || [])]).map(id => ldState.seats?.[id]?.name || ldPlayers[id]?.name || id);
        return { sig, rankedNames: ord, winnerName: ord[0] || "", winTeam: h.eval2v2W(ord[0]), draw: false };
      }
      if(ldScreen === "off-play" && ldOff?.phase === "finished"){
        const sig = "ldoff:" + (ldOff.round || 1) + ":" + (ldOff.winnerName || "");
        const elim = Array.isArray(ldOff.elimOrder) ? [...ldOff.elimOrder].reverse() : [];
        const ord = h.normL([ldOff.winnerName, ...elim, ...(ldOff.players || []).map(p => p.name)]);
        return { sig, rankedNames: ord, winnerName: ord[0] || "", winTeam: h.eval2v2W(ord[0]), draw: false };
      }
      return null;
    }
  };

}
