/* ============================================================================
   CHIFCHAF Lazy Game Module — blind20 (Phase 14 · v241)
   Loaded on demand via CHIF.loader.load('blind20')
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

let b20SyncErr=false;
// ============================================================================
// BLIND 20 (NUMBER LADDER 1-1000): Single Player, Pass-and-Play (2-4p), Online (2-8p)
// Shared Number Sequence or Private Random Pools · Strict Ascending Order · Per-Turn Timer
// ============================================================================
const B20_BEST_KEY="chif_b20_best_v1";
const B20_COLORS=["#38bdf8","#ff5c76","#45d49c","#fbbf24"];
const B20_TIMERS=[0,10,15,30];
let b20Screen="",b20Err="",b20Mode="solo";
// Offline settings & state
let b20Cfg={players:["",""],poolMode:"shared",timerSec:0};
let b20Match=null,b20Handoff=false,b20LockWait=false,b20LastPlacedSlot=-1,b20InspectIdx=-1;
// Timer state
let b20TimerIv=null,b20TimerDeadline=0,b20TimerDur=0,b20TimerKey="";
// Online state
let b20Room="",b20Host=false,b20Meta={},b20State={},b20Players={},b20Runs={},b20JoinCode="",b20Un=[],b20Busy=false,b20AutoFinishLock="",b20InspectUid="";
let b20Best={best:0,perfects:0,games:0};
try{
  const savedB20=JSON.parse(localStorage.getItem(B20_BEST_KEY)||"null");
  if(savedB20)b20Best={best:+savedB20.best||0,perfects:+savedB20.perfects||0,games:+savedB20.games||0};
}catch(_){}
function b20SaveBest(placed){
  b20Best.games=(+b20Best.games||0)+1;
  if(placed>b20Best.best)b20Best.best=placed;
  if(placed>=20)b20Best.perfects=(+b20Best.perfects||0)+1;
  try{localStorage.setItem(B20_BEST_KEY,JSON.stringify(b20Best))}catch(_){}
}
const b20R=p=>ref(db,"rooms/"+b20Room+"/"+p),b20Esc=s=>esc(s);
const b20Ids=()=>Object.keys(b20Players).sort((a,b)=>(b20Players[a]?.joined||0)-(b20Players[b]?.joined||0));
const b20Name=id=>(b20Players[id]&&b20Players[id].name)||"Player";

function b20MakeSeq(len=20){
  const seen=new Set(),out=[];
  while(out.length<len){
    const n=(Math.random()*1000|0)+1;
    if(!seen.has(n)){seen.add(n);out.push(n)}
  }
  return out;
}
function b20DrawUnique(used){
  const s=new Set(Array.isArray(used)?used:[]);
  if(s.size>=1000)return 1;
  let n=(Math.random()*1000|0)+1;
  while(s.has(n))n=(Math.random()*1000|0)+1;
  return n;
}
function b20DenseSlots(raw){
  const out=Array(20).fill(0);
  if(Array.isArray(raw)){
    for(let i=0;i<20;i++){const v=+raw[i]||0;if(v>=1&&v<=1000)out[i]=v}
  }else if(raw&&typeof raw==="object"){
    for(let i=0;i<20;i++){const v=+raw[i]||0;if(v>=1&&v<=1000)out[i]=v}
  }
  return out;
}
function b20ValidSlots(slots,num){
  const n=+num||0;
  if(n<1||n>1000)return [];
  const valid=[];
  for(let i=0;i<20;i++){
    if((+slots[i]||0)>0)continue;
    let prev=0,next=1001;
    for(let j=i-1;j>=0;j--){if((+slots[j]||0)>0){prev=+slots[j];break}}
    for(let j=i+1;j<20;j++){if((+slots[j]||0)>0){next=+slots[j];break}}
    if(n>prev&&n<next)valid.push(i);
  }
  return valid;
}
function b20TrapDesc(slots,num){
  const n=+num||0;
  let loIdx=-1,loVal=0,hiIdx=-1,hiVal=1001;
  for(let i=0;i<20;i++){
    const v=+slots[i]||0;
    if(!v)continue;
    if(v<n&&v>loVal){loVal=v;loIdx=i}
    if(v>n&&v<hiVal){hiVal=v;hiIdx=i}
  }
  if(loIdx>=0&&hiIdx>=0)return "Trapped between #"+(loIdx+1)+" ("+loVal+") and #"+(hiIdx+1)+" ("+hiVal+")";
  if(hiIdx===0)return "Smaller than #1 ("+hiVal+") with no slot above";
  if(loIdx===19)return "Larger than #20 ("+loVal+") with no slot below";
  return "No open ascending slot left for "+n;
}
function b20StopTimer(){
  if(b20TimerIv){clearInterval(b20TimerIv);b20TimerIv=null}
  b20TimerDeadline=0;b20TimerDur=0;b20TimerKey="";
}
function b20StartTimer(key,sec,deadline,onExpire){
  if(!sec||sec<=0){b20StopTimer();return}
  if(b20TimerKey===key&&b20TimerIv)return;
  b20StopTimer();
  b20TimerKey=key;
  b20TimerDur=sec*1000;
  b20TimerDeadline=deadline||(Date.now()+b20TimerDur);
  const paint=()=>{
    const rem=Math.max(0,b20TimerDeadline-Date.now());
    const secTxt=(rem/1000).toFixed(rem<5000?1:0)+"s";
    const pct=Math.max(0,Math.min(100,(rem/b20TimerDur)*100));
    const sev=rem<=3000?"crit":rem<=6000?"warn":"";
    const elSec=document.getElementById("b20-timer-sec");
    const elBar=document.getElementById("b20-timer-bar");
    if(elSec){elSec.textContent=secTxt;elSec.className="b20-timer-sec "+sev}
    if(elBar){elBar.style.width=pct+"%";elBar.className="b20-timer-fill "+sev}
    if(rem<=0){
      b20StopTimer();
      onExpire();
    }
  };
  paint();
  b20TimerIv=setInterval(paint,80);
}
function b20StopOnline(){
  b20StopTimer();
  b20Un.forEach(f=>f&&f());
  b20Un=[];
  b20AutoFinishLock="";
}
function b20Main(){
  clearSession();stopPresence();b20StopOnline();
  b20Room="";b20Host=false;b20Meta={};b20State={};b20Players={};b20Runs={};
  b20Match=null;b20Handoff=false;b20LockWait=false;b20LastPlacedSlot=-1;b20InspectIdx=-1;b20InspectUid="";
  b20Screen="";b20Err="";CHIF.nav.goHome();
}
function b20HomeCard(){
  if(!app.querySelector("h1")||app.querySelector("[data-b20home]"))return;
  const b=document.createElement("button");
  b.className="card game-tile b20-tile";
  b.dataset.b20home="1";
  b.innerHTML='<span class="tile-icon">🔢</span><span class="tile-copy"><b>Blind 20</b><small>Place 20 random numbers (1–1,000) in strict ascending order without getting trapped.</small></span><span class="tile-tag">SOLO · PASS &amp; PLAY · ONLINE</span><span class="tile-arrow">↗</span>';
  const old=app.querySelector(".b20-placeholder"),grid=app.querySelector(".game-grid");
  old?old.replaceWith(b):grid?grid.appendChild(b):app.appendChild(b);
}
/* Phase 5: Classic Grid b20HomeCard observer removed */

function b20Mount(body){
  const sk="b20:"+b20Screen+":"+(b20Room?b20State.phase||"":b20Mode);
  renderToApp(sk,
    '<div class="row b-page-head"><button class="ib" data-b20="back" aria-label="Back">‹</button><h2>🔢 Blind 20</h2><span style="flex:1"></span><button class="chip" data-b20="main">⌂ Main menu</button></div>'
    +'<main class="b-flow">'+body+'</main>'
    +(b20Err?'<div class="idg-error">'+b20Esc(b20Err)+'</div>':'')
    +'<p class="idg-small" style="text-align:center">Blind 20 · '+BUILD+'</p>'
  );
}

// --- OFFLINE ENGINE (Single Player & Local Pass-and-Play 2-4p) ---
function b20StartOffline(){
  b20StopTimer();
  const isSolo=b20Mode==="solo";
  const rawNames=isSolo?[H.savedProfile?.name||"You"]:b20Cfg.players.map((n,i)=>String(n||"").trim()||("Player "+(i+1)));
  const poolMode=isSolo?"private":(b20Cfg.poolMode==="private"?"private":"shared");
  const timerSec=+b20Cfg.timerSec||0;
  const sharedSeq=poolMode==="shared"?b20MakeSeq(20):null;
  const now=Date.now();
  const players=rawNames.map((name,i)=>({
    name,
    color:B20_COLORS[i%B20_COLORS.length],
    slots:Array(20).fill(0),
    used:[],
    placed:0,
    currentNum:0,
    status:"playing", // playing | busted | won
    bustNum:0,
    bustReason:"",
    startedAt:now,
    endedAt:0,
    turnId:0
  }));
  b20Match={isSolo,poolMode,timerSec,sharedSeq,players,curIdx:0,finished:false};
  b20LastPlacedSlot=-1;
  b20LockWait=false;
  b20InspectIdx=-1;
  b20Handoff=!isSolo;
  if(isSolo){
    b20PrepareOfflineTurn(0);
  }
  b20Screen="off-play";
  b20Render();
}
function b20PrepareOfflineTurn(idx){
  const m=b20Match;if(!m)return;
  const p=m.players[idx];
  if(!p||p.status!=="playing")return;
  if(!p.currentNum){
    const num=m.poolMode==="shared"?m.sharedSeq[p.placed]:b20DrawUnique(p.used);
    p.currentNum=num;
    p.used.push(num);
    p.turnId++;
  }
  const valid=b20ValidSlots(p.slots,p.currentNum);
  if(valid.length===0){
    p.status="busted";
    p.bustNum=p.currentNum;
    p.bustReason="trapped";
    window.CHIF_SFX.play("lose");
    p.endedAt=Date.now();
    b20StopTimer();
    if(m.isSolo){b20SaveBest(p.placed);m.finished=true}
  }else if(m.timerSec>0){
    const key="off:"+idx+":"+p.turnId;
    b20StartTimer(key,m.timerSec,Date.now()+m.timerSec*1000,()=>b20OfflineTimeout(idx,p.turnId));
  }
}
function b20OfflineTimeout(idx,turnId){
  const m=b20Match;if(!m||m.finished)return;
  const p=m.players[idx];
  if(!p||p.status!=="playing"||p.turnId!==turnId)return;
  p.status="busted";
  p.bustNum=p.currentNum;
  p.bustReason="timeout";
  p.endedAt=Date.now();
  if(navigator.vibrate)try{navigator.vibrate([120,60,120])}catch(_){}
  if(m.isSolo){b20SaveBest(p.placed);m.finished=true}
  b20Render();
}
function b20OfflinePlace(slotIdx){
  const m=b20Match;if(!m||m.finished||b20Handoff||b20LockWait)return;
  const p=m.players[m.curIdx];
  if(!p||p.status!=="playing"||!p.currentNum)return;
  const valid=b20ValidSlots(p.slots,p.currentNum);
  if(!valid.includes(slotIdx))return;
  b20StopTimer();
  p.slots[slotIdx]=p.currentNum;
  p.placed++;
  p.currentNum=0;
  b20LastPlacedSlot=slotIdx;
  window.CHIF_SFX.play(p.placed>=20?"win":"lockIn",p.placed);
  if(navigator.vibrate)try{navigator.vibrate(14)}catch(_){}
  if(p.placed>=20){
    p.status="won";
    p.endedAt=Date.now();
    if(m.isSolo){b20SaveBest(20);m.finished=true}
    b20Render();
    return;
  }
  if(m.isSolo){
    b20PrepareOfflineTurn(0);
    b20Render();
    return;
  }
  // Pass-and-Play: show quick lock-in flash, then advance to next active player
  b20LockWait=true;
  b20Render();
  setTimeout(()=>{
    b20LockWait=false;
    if(!b20Match||b20Screen!=="off-play")return;
    b20AdvanceOfflineTurn();
  },520);
}
function b20AdvanceOfflineTurn(){
  const m=b20Match;if(!m)return;
  b20StopTimer();
  const n=m.players.length;
  for(let step=1;step<=n;step++){
    const cand=(m.curIdx+step)%n;
    if(m.players[cand].status==="playing"){
      m.curIdx=cand;
      b20LastPlacedSlot=-1;
      b20Handoff=n>1;
      if(!b20Handoff)b20PrepareOfflineTurn(cand);
      b20Render();
      return;
    }
  }
  m.finished=true;
  b20Handoff=false;
  b20Screen="off-results";
  b20Render();
}

// --- SHARED LADDER RENDER HELPER ---
function b20LadderHtml(slots,curNum,validSet,interactive,justPlacedIdx){
  let rows="";
  for(let i=0;i<20;i++){
    const v=+slots[i]||0;
    const isLocked=v>0;
    const isValid=!isLocked&&interactive&&validSet.has(i);
    const isInvalid=!isLocked&&interactive&&!validSet.has(i);
    const cls=isLocked?("locked"+(justPlacedIdx===i?" just-placed":"")):(isValid?"valid":isInvalid?"invalid":"");
    const pct=Math.max(3,Math.min(100,Math.round((v/1000)*100)));
    const inner=isLocked
      ? '<span class="b20-slot-idx">'+(i+1)+'</span><span class="b20-slot-val">'+v+'</span><span class="b20-slot-meter" aria-hidden="true"><i style="width:'+pct+'%"></i></span>'
      : isValid
      ? '<span class="b20-slot-idx">'+(i+1)+'</span><span class="b20-slot-hint">Place '+curNum+'</span><span class="b20-slot-cta">+ Lock</span>'
      : '<span class="b20-slot-idx">'+(i+1)+'</span><span class="idg-small" style="opacity:.55">'+(isInvalid?'—':'Empty')+'</span>';
    rows+='<button type="button" class="b20-slot '+cls+'" data-b20="place" data-slot="'+i+'" '+(isValid?'':'disabled')+' aria-label="Slot '+(i+1)+(isLocked?' locked '+v:isValid?' valid for '+curNum:' unavailable')+'">'+inner+'</button>';
  }
  return '<section class="b20-ladder-card">'
    +'<div class="b20-end-cap"><span>▲ Slot 1 · Lowest</span><span>1 → 1,000</span></div>'
    +'<div class="b20-ladder">'+rows+'</div>'
    +'<div class="b20-end-cap bot"><span>▼ Slot 20 · Highest</span><span>Strict ascending</span></div>'
    +'</section>';
}
function b20MiniBoardHtml(slots){
  let h='<div class="b20-mini-board">';
  for(let i=0;i<20;i++){
    const v=+slots[i]||0;
    h+='<div class="b20-mini-cell '+(v?'filled':'')+'"><span>#'+(i+1)+'</span><b>'+(v||'—')+'</b></div>';
  }
  return h+'</div>';
}

// --- ONLINE ENGINE (Firebase RTDB) ---
async function b20Sync(code,isHost){
  b20StopOnline();b20SyncErr=false;b20Room=code;b20Host=isHost;b20Screen="on-lobby";b20Err="";b20LastPlacedSlot=-1;b20InspectUid="";
  b20Un.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="blind20"){b20Main();return}
    b20Meta=s.val()||{};
    queueDraw("b20",b20Render);
  },e=>{b20Err="Room settings sync failed: "+e.message;queueDraw("b20",b20Render)}));
  b20Un.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    b20Players=chifActivePlayersMap(s.val());
    b20CheckHostFinish();
    queueDraw("b20",b20Render);
  },e=>{b20Err="Player sync failed: "+e.message;queueDraw("b20",b20Render)}));
  b20Un.push(onValue(ref(db,"rooms/"+code+"/b20Runs"),s=>{
    b20Runs=s.val()||{};
    b20SyncOnlineTimer();
    b20CheckHostFinish();
    queueDraw("b20",b20Render);
  },e=>{b20Err="Runs sync failed: "+e.message;queueDraw("b20",b20Render)}));
  b20Un.push(onValue(ref(db,"rooms/"+code+"/b20State"),s=>{
    if(!s.exists()){b20Screen="on-lobby";queueDraw("b20",b20Render);return}
    const st=s.val()||{};
    b20State=st;
    if(st.phase==="closed"){remove(ref(db,"rooms/"+code+"/players/"+H.uid)).catch(()=>{}).finally(()=>{if(b20Room===code)b20Main()});return}
    if(st.phase==="waiting"){b20StopTimer();b20LastPlacedSlot=-1;b20InspectUid="";b20Screen="on-lobby"}
    else if(st.phase==="finished"){b20StopTimer();b20Screen="on-results";if(typeof chifRewardFromB20==="function")chifRewardFromB20(code,st,b20Players,b20Runs)}
    else{
      b20Screen="on-play";
      b20SyncOnlineTimer();
      b20CheckHostFinish();
    }
    queueDraw("b20",b20Render);
  },e=>{b20SyncErr=true;b20Err="Game sync failed: "+e.message;queueDraw("b20",b20Render)}));
}
function b20SyncOnlineTimer(){
  if(!b20Room||b20State.phase!=="playing"){b20StopTimer();return}
  const timerSec=+b20State.timerSec||0;
  const myRun=b20Runs[H.uid];
  if(!timerSec||!myRun||myRun.status!=="playing"||!myRun.currentNum){b20StopTimer();return}
  const key="on:"+b20State.round+":"+myRun.placed+":"+myRun.currentNum;
  const deadline=+myRun.turnDeadline||(Date.now()+timerSec*1000);
  b20StartTimer(key,timerSec,deadline,()=>b20OnlineTimeout(myRun.placed,myRun.currentNum));
}
async function b20OnlineTimeout(placedAtStart,numAtStart){
  if(!b20Room||b20State.phase!=="playing")return;
  const myRun=b20Runs[H.uid];
  if(!myRun||myRun.status!=="playing"||+myRun.placed!==+placedAtStart||+myRun.currentNum!==+numAtStart)return;
  if(navigator.vibrate)try{navigator.vibrate([120,60,120])}catch(_){}
  await update(b20R("b20Runs/"+H.uid),{status:"busted",bustNum:numAtStart,bustReason:"timeout",endedAt:Date.now(),turnDeadline:0});
}
async function b20OnlinePlace(slotIdx){
  if(!b20Room||b20Busy||b20State.phase!=="playing")return;
  const myRun=b20Runs[H.uid];
  if(!myRun||myRun.status!=="playing"||!myRun.currentNum)return;
  const slots=b20DenseSlots(myRun.slots);
  const curNum=+myRun.currentNum;
  const valid=b20ValidSlots(slots,curNum);
  if(!valid.includes(slotIdx))return;
  b20Busy=true;
  b20StopTimer();
  try{
    slots[slotIdx]=curNum;
    const placed=(+myRun.placed||0)+1;
    const used=Array.isArray(myRun.used)?[...myRun.used]:[curNum];
    const timerSec=+b20State.timerSec||0;
    b20LastPlacedSlot=slotIdx;
    window.CHIF_SFX.play(placed>=20?"win":"lockIn",placed);
    if(navigator.vibrate)try{navigator.vibrate(14)}catch(_){}
    if(placed>=20){
      await update(b20R("b20Runs/"+H.uid),{slots,placed:20,used,currentNum:0,status:"won",bustNum:0,bustReason:"",endedAt:Date.now(),turnDeadline:0});
      return;
    }
    const nextNum=b20State.poolMode==="shared"&&Array.isArray(b20State.sharedSeq)?(+b20State.sharedSeq[placed]||b20DrawUnique(used)):b20DrawUnique(used);
    used.push(nextNum);
    const nextValid=b20ValidSlots(slots,nextNum);
    if(nextValid.length===0){
      await update(b20R("b20Runs/"+H.uid),{slots,placed,used,currentNum:nextNum,status:"busted",bustNum:nextNum,bustReason:"trapped",endedAt:Date.now(),turnDeadline:0});
      return;
    }
    await update(b20R("b20Runs/"+H.uid),{
      slots,placed,used,currentNum:nextNum,status:"playing",bustNum:0,bustReason:"",
      turnDeadline:timerSec?Date.now()+timerSec*1000:0
    });
  }finally{
    b20Busy=false;
    queueDraw("b20",b20Render);
  }
}
async function b20CheckHostFinish(){
  if(!b20Room||b20State.phase!=="playing")return;
  const order=(Array.isArray(b20State.order)?b20State.order:b20Ids()).filter(id=>b20Players[id]);
  if(!order.length)return;
  const allDone=order.every(id=>{
    const st=b20Runs[id]?.status;
    return st==="busted"||st==="won";
  });
  if(!allDone)return;
  const key="fin:"+(+b20State.round||1);
  if(b20AutoFinishLock===key)return;
  b20AutoFinishLock=key;
  try{
    await update(b20R("b20State"),{phase:"finished",finishedAt:Date.now()});
  }finally{
    if(b20AutoFinishLock===key)b20AutoFinishLock="";
  }
}
async function b20CreateOnline(){
  if(!H.uid)throw Error("Firebase is still signing in.");
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
  b20Room=code;b20Host=true;
  b20Meta={hostUid:H.uid,gameType:"blind20",poolMode:"shared",timerSec:0};
  await set(ref(db,"rooms/"+code+"/meta"),b20Meta);
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  await set(ref(db,"rooms/"+code+"/b20State"),{hostUid:H.uid,phase:"waiting",round:0});
  saveSession("blind20",code,true,p);
  await b20Sync(code,true);
}
async function b20JoinOnline(){
  const p=await getProfile();
  const code=(document.getElementById("b20-code")?.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  if(code.length!==7)throw Error("Enter the 7-character room code.");
  const m=await get(ref(db,"rooms/"+code+"/meta"));
  if(!m.exists()||m.val()?.gameType!=="blind20")throw Error("That Blind 20 room was not found.");
  b20Room=code;
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  let st;
  try{st=await get(ref(db,"rooms/"+code+"/b20State"))}catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));b20Room="";throw e}
  if(st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));b20Room="";throw Error("This Blind 20 match has already started.")}
  b20Host=false;
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("blind20",code,false,p);
  await b20Sync(code,false);
}
async function b20StartOnline(){
  if(!b20Host)throw Error("Only the host can start the match.");
  const ps=b20Ids();
  if(ps.length<2)throw Error("At least 2 players must join.");
  const poolMode=b20Meta.poolMode==="private"?"private":"shared";
  const timerSec=+b20Meta.timerSec||0;
  const sharedSeq=poolMode==="shared"?b20MakeSeq(20):null;
  const now=Date.now(),nextRound=(+b20State.round||0)+1;
  const runsPayload={};
  ps.forEach(id=>{
    const firstNum=poolMode==="shared"?sharedSeq[0]:((Math.random()*1000|0)+1);
    runsPayload[id]={
      slots:Array(20).fill(0),
      used:[firstNum],
      placed:0,
      currentNum:firstNum,
      status:"playing",
      bustNum:0,
      bustReason:"",
      startedAt:now,
      endedAt:0,
      turnDeadline:timerSec?now+timerSec*1000:0
    };
  });
  await set(b20R("b20Runs"),runsPayload);
  await set(b20R("b20State"),{
    hostUid:H.uid,phase:"playing",round:nextRound,poolMode,timerSec,order:ps,sharedSeq,startedAt:now,finishedAt:0
  });
}
async function b20ReturnOnlineLobby(){
  if(!b20Host)throw Error("Only the host can return everyone to the lobby.");
  await remove(b20R("b20Runs"));
  await set(b20R("b20State"),{hostUid:H.uid,phase:"waiting",round:+b20State.round||0});
}
async function b20LeaveOnline(){
  if(b20Room){
    if(b20Host)await update(b20R("b20State"),{phase:"closed"});
    stopPresence();
    await remove(ref(db,"rooms/"+b20Room+"/players/"+H.uid));
  }
  b20Main();
}

function b20Render(){
  if(!b20Screen)return;
  if(b20Screen==="hub"){
    const bestBar='<div class="b20-best-bar"><div><b>🏆 Your Solo Best</b><small>'+b20Best.games+' '+(b20Best.games===1?'run':'runs')+' played · '+b20Best.perfects+' perfect 20/20s</small></div><span class="b20-best-num">'+b20Best.best+' / 20</span></div>';
    b20Mount('<div class="idg-intro"><b>Blind 20 · Number Ladder</b><p>Draw random numbers from <b>1 to 1,000</b> and lock them into 20 vertical slots in strict ascending order. Run out of valid gaps and your run is over!</p></div>'
      +bestBar
      +'<div class="cg-mode-grid">'
      +'<button type="button" class="b20-mode-btn m-solo" data-b20="mode" data-v="solo"><span class="cg-m-ico">🎯</span><div><b>Single Player</b><small>Offline solo challenge · Chase a 20/20 run and beat your personal best.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="b20-mode-btn m-local" data-b20="mode" data-v="local"><span class="cg-m-ico">📱</span><div><b>Pass &amp; Play (2–4 Players)</b><small>Offline on one phone · Shared Number Sequence or Private Random Pools.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'<button type="button" class="b20-mode-btn m-online" data-b20="mode" data-v="online"><span class="cg-m-ico">🌐</span><div><b>Online Multiplayer</b><small>2–8 players on their own phones · Race live with Shared Sequence or Private Pools.</small></div><span style="margin-left:auto;font-size:22px">↗</span></button>'
      +'</div>');
    return;
  }
  if(b20Screen==="off-setup"){
    const isSolo=b20Mode==="solo",n=b20Cfg.players.length;
    const playersSec=isSolo?'':'<div class="sec"><h3><span>Players</span><span>'+n+'/4</span></h3>'
      +b20Cfg.players.map((p,i)=>'<div class="row"><span class="b20-pdot" style="background:'+B20_COLORS[i%4]+'">'+(i+1)+'</span><input data-b20p="'+i+'" value="'+b20Esc(p)+'" placeholder="Player '+(i+1)+'" maxlength="16" autocomplete="off"><button type="button" class="ib" data-b20="pdel" data-v="'+i+'" '+(n<=2?'disabled':'')+'>✕</button></div>').join('')
      +(n<4?'<button type="button" class="btn ghost" style="margin:8px 0 0;padding:11px" data-b20="padd">+ Add player</button>':'')
      +'</div>'
      +'<div class="sec"><h3>Number draw mode</h3><div class="chips">'
      +'<button type="button" class="chip '+(b20Cfg.poolMode==="shared"?'on':'')+'" data-b20="pool" data-v="shared">🔗 Shared Sequence</button>'
      +'<button type="button" class="chip '+(b20Cfg.poolMode==="private"?'on':'')+'" data-b20="pool" data-v="private">🎲 Private Pools</button>'
      +'</div><p class="idg-small" style="margin:8px 0 0">'+(b20Cfg.poolMode==="shared"?'Every player gets the exact same 20 random numbers in the exact same order.':'Each player gets their own independent random draws from 1 to 1,000.')+'</p></div>';
    const timerSec='<div class="sec"><h3>Per-turn countdown timer</h3><div class="chips">'
      +B20_TIMERS.map(t=>'<button type="button" class="chip '+(+b20Cfg.timerSec===t?'on':'')+'" data-b20="timer" data-v="'+t+'">'+(t?t+'s':'Off')+'</button>').join('')
      +'</div><p class="idg-small" style="margin:8px 0 0">'+(+b20Cfg.timerSec?'Place each number before '+b20Cfg.timerSec+' seconds run out — or your run ends!':'No clock — take your time on each slot.')+'</p></div>';
    b20Mount('<div class="idg-entry-hero"><span>'+(isSolo?'OFFLINE · SOLO':'OFFLINE · PASS &amp; PLAY')+'</span><b>'+(isSolo?'Single Player Setup':'Local Multiplayer Setup')+'</b><p>'+(isSolo?'Lock 20 random integers (1–1,000) in ascending order from slot 1 to slot 20.':'Take turns placing numbers on your own 20-slot ladder. Highest score out of 20 wins!')+'</p></div>'
      +playersSec+timerSec
      +'<button type="button" class="btn" data-b20="off-start">Start Game</button>');
    return;
  }
  if(b20Screen==="off-play"&&b20Match){
    const m=b20Match,p=m.players[m.curIdx];
    const strip=!m.isSolo?'<div class="b20-strip">'+m.players.map((pl,i)=>{
      const cls=pl.status==="won"?"won":pl.status==="busted"?"busted":(i===m.curIdx?"turn":"");
      const sub=pl.status==="won"?"🏆 20/20":pl.status==="busted"?("OUT · "+pl.placed+"/20"):(pl.placed+"/20"+(i===m.curIdx?" · UP":""));
      return '<div class="b20-pchip '+cls+'"><span class="b20-pdot" style="background:'+pl.color+'">'+(i+1)+'</span><div class="b20-pinfo"><b>'+b20Esc(pl.name)+'</b><small>'+sub+'</small></div></div>';
    }).join('')+'</div>':'';
    if(b20Handoff&&!m.isSolo){
      const nextTurnNo=p.placed+1;
      b20Mount(strip
        +'<div class="b20-handoff"><span class="b-overline">PASS THE PHONE</span><div class="b20-handoff-dot" style="background:'+p.color+'">'+(m.curIdx+1)+'</div><h2>'+b20Esc(p.name)+'’s Turn</h2>'
        +'<p class="dim">Placed <b>'+p.placed+' / 20</b> so far · Drawing number #'+nextTurnNo+(m.poolMode==="shared"?' (Shared Sequence)':'')+'</p>'
        +(m.timerSec?'<p class="idg-small" style="margin-top:8px">⏱ '+m.timerSec+'s timer starts as soon as you tap Ready.</p>':'')
        +'<button type="button" class="btn" style="margin-top:14px" data-b20="handoff-ready">Ready — Show My Board</button></div>');
      return;
    }
    const valid=p.status==="playing"?b20ValidSlots(p.slots,p.currentNum):[];
    const validSet=new Set(valid);
    const stickyCls=p.status==="busted"?"busted":p.status==="won"?"won":"";
    let kicker="",sub="",pillCls="",pillTop="",pillVal="";
    if(p.status==="won"){
      kicker="🏆 PERFECT RUN!";sub="All 20 numbers locked in strict ascending order!";
      pillCls="win";pillTop="SCORE";pillVal="20/20";
    }else if(p.status==="busted"){
      kicker=p.bustReason==="timeout"?"⏰ TIME’S UP — GAME OVER":"💥 TRAPPED — GAME OVER";
      sub=p.bustReason==="timeout"?("Ran out of time placing "+p.bustNum+" · Final: "+p.placed+"/20"):(b20TrapDesc(p.slots,p.bustNum)+" · Final: "+p.placed+"/20");
      pillCls="dead";pillTop=p.bustReason==="timeout"?"TIMEOUT":"TRAPPED";pillVal=String(p.bustNum||"—");
    }else if(b20LockWait){
      kicker="✓ LOCKED IN!";sub=p.name+" placed "+p.placed+"/20 · Passing turn…";
      pillCls="win";pillTop="PLACED";pillVal=p.placed+"/20";
    }else{
      kicker=(m.isSolo?"YOUR RUN":(p.name+"’s TURN"))+" · "+p.placed+"/20 PLACED";
      sub=valid.length+" valid "+(valid.length===1?"slot":"slots")+" highlighted below — tap one to lock";
      pillTop="NUMBER";pillVal=String(p.currentNum);
    }
    const timerHtml=m.timerSec>0&&p.status==="playing"&&!b20LockWait
      ? '<div class="b20-timer-wrap"><div class="b20-timer-track"><div id="b20-timer-bar" class="b20-timer-fill" style="width:100%"></div></div><span id="b20-timer-sec" class="b20-timer-sec">'+m.timerSec+'s</span></div>'
      : '';
    let actionBar="";
    if(p.status!=="playing"){
      if(m.isSolo){
        actionBar='<button type="button" class="btn" data-b20="off-start">Play Again</button><button type="button" class="btn ghost" data-b20="to-off-setup">Change Settings</button>';
      }else{
        const anyLeft=m.players.some(pl=>pl.status==="playing");
        actionBar='<button type="button" class="btn" data-b20="off-next">'+(anyLeft?'Continue to Next Player →':'See Final Scoreboard 🏆')+'</button>';
      }
    }
    b20Mount(strip
      +'<div class="b20-sticky '+stickyCls+'">'
      +'<div class="b20-sticky-top"><div class="b20-turn-meta"><span class="b20-turn-kicker">'+b20Esc(kicker)+'</span><span class="b20-turn-sub">'+b20Esc(sub)+'</span></div>'
      +'<div class="b20-num-pill '+pillCls+'" data-anim-key="b20n:'+m.curIdx+':'+p.turnId+':'+p.status+'"><small>'+pillTop+'</small><b>'+pillVal+'</b></div></div>'
      +timerHtml+actionBar+'</div>'
      +b20LadderHtml(p.slots,p.currentNum,validSet,p.status==="playing"&&!b20LockWait,b20LastPlacedSlot)
      +(p.status==="playing"?'<button type="button" class="btn ghost" data-b20="off-restart">Restart Match</button>':''));
    return;
  }
  if(b20Screen==="off-results"&&b20Match){
    const m=b20Match;
    const ranked=m.players.map((p,idx)=>({...p,idx})).sort((a,b)=>b.placed-a.placed||(a.endedAt||0)-(b.endedAt||0));
    const top=ranked[0]?.placed||0,winners=ranked.filter(r=>r.placed===top);
    const winTitle=winners.map(w=>w.name).join(" & ");
    const winSub=(winners.length>1?"Tied for 1st with ":"Won with ")+top+" / 20 numbers placed!";
    const b20TeamHtml=(function(){const tm=window.TR_ACTIVE_MATCH?.type==="2v2"?{t1:window.TR_ACTIVE_MATCH.t1||[],t2:window.TR_ACTIVE_MATCH.t2||[]}:null;if(!tm)return "";const s1=ranked.filter(r=>tm.t1.includes(r.name)).reduce((s,r)=>s+r.placed,0),s2=ranked.filter(r=>tm.t2.includes(r.name)).reduce((s,r)=>s+r.placed,0);return '<div class="tr-team-scorebar"><div class="tr-tsb-side t1"><small>🔵 BLUE PAIR</small><b>'+s1+'/40</b><span>'+b20Esc(tm.t1.join(" + "))+'</span></div><span class="st-vs-orb">VS</span><div class="tr-tsb-side t2"><small>🔴 RED PAIR</small><b>'+s2+'/40</b><span>'+b20Esc(tm.t2.join(" + "))+'</span></div></div>';})();
    b20Mount(b20TeamHtml+'<div class="b-winner"><div>🏆</div><p>'+(winners.length>1?'JOINT WINNERS':'BLIND 20 WINNER')+'</p><h1>'+b20Esc(winTitle)+'</h1><p class="b-winner-caption">'+b20Esc(winSub)+'</p></div>'
      +'<div class="sec"><h3><span>Final Scoreboard</span><span>'+(m.poolMode==="shared"?'🔗 Shared Sequence':'🎲 Private Pools')+'</span></h3>'
      +ranked.map((r,i)=>{
        const reason=r.status==="won"?"🏆 Perfect 20/20":r.bustReason==="timeout"?("⏰ Timed out on "+r.bustNum):("💥 Trapped on "+r.bustNum);
        const open=b20InspectIdx===r.idx;
        return '<div class="idg-score-row" style="flex-direction:column;align-items:stretch;gap:6px">'
          +'<div style="display:flex;align-items:center;gap:10px"><b>'+(i+1)+'.</b><span class="b20-pdot" style="background:'+r.color+'">'+(r.idx+1)+'</span><div style="min-width:0;flex:1"><b>'+b20Esc(r.name)+'</b><div class="idg-small">'+b20Esc(reason)+'</div></div><span class="idg-score-num">'+r.placed+'/20</span><button type="button" class="chip" style="padding:5px 9px;font-size:12px" data-b20="inspect-off" data-v="'+r.idx+'">'+(open?'Hide':'Board')+'</button></div>'
          +(open?b20MiniBoardHtml(r.slots):'')
          +'</div>';
      }).join('')+'</div>'
      +'<button type="button" class="btn" data-b20="off-start">Play Again</button>'
      +'<button type="button" class="btn ghost" data-b20="to-off-setup">Change Players / Settings</button>');
    return;
  }
  // --- ONLINE SCREENS ---
  if(b20Screen==="on-start"){
    b20Mount('<div class="idg-intro"><b>🌐 Blind 20 Online</b><p>Create or join a room with 2–8 friends. Race simultaneously on your own phones using either the exact same Shared Sequence or independent Private Random Pools!</p></div><button type="button" class="btn" data-b20="hostform">Create a room</button><button type="button" class="btn ghost" data-b20="joinform">Join a room</button>');
    return;
  }
  if(b20Screen==="on-create"||b20Screen==="on-join"){
    const c=b20Screen==="on-create";
    b20Mount('<div class="idg-entry-hero"><span>'+(c?'HOST BLIND 20 ONLINE':'JOIN BLIND 20')+'</span><b>'+(c?'Create a room':'Enter the room code')+'</b><p>'+(c?'Share the 7-character code with 2–8 friends.':'Use the code shown on the host’s screen.')+'</p></div>'
      +profileFieldHtml()
      +(c?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="b20-code" maxlength="7" value="'+b20Esc(b20JoinCode)+'" placeholder="7-character code" autocapitalize="characters"></div>')
      +'<button type="button" class="btn" data-b20="'+(c?'make':'join')+'">'+(c?'Create room':'Join room')+'</button>');
    return;
  }
  if(!b20Room){b20Screen="hub";b20Render();return}
  const ps=b20Ids();
  if(b20Screen==="on-lobby"){
    const pm=b20Meta.poolMode==="private"?"private":"shared",ts=+b20Meta.timerSec||0;
    const hostSec=b20Host
      ? '<div class="sec"><h3>Number draw mode</h3><div class="chips">'
        +'<button type="button" class="chip '+(pm==="shared"?'on':'')+'" data-b20="on-pool" data-v="shared">🔗 Shared Sequence</button>'
        +'<button type="button" class="chip '+(pm==="private"?'on':'')+'" data-b20="on-pool" data-v="private">🎲 Private Pools</button>'
        +'</div><p class="idg-small" style="margin:7px 0 0">'+(pm==="shared"?'Everyone gets the exact same 20 numbers in the same order.':'Every player draws independent random numbers.')+'</p>'
        +'<h3 style="margin-top:14px">Per-turn timer</h3><div class="chips">'
        +B20_TIMERS.map(t=>'<button type="button" class="chip '+(ts===t?'on':'')+'" data-b20="on-timer" data-v="'+t+'">'+(t?t+'s':'Off')+'</button>').join('')
        +'</div><button type="button" class="btn" data-b20="on-start-game" '+(ps.length<2||ps.length>8?'disabled':'')+'>'+(ps.length<2?'Need at least 2 players':ps.length>8?'Max 8 players':'Start Blind 20')+'</button></div>'
      : '<div class="sec"><h3>Match settings</h3><p class="idg-small" style="margin:0">'+(pm==="shared"?'🔗 Shared Number Sequence':'🎲 Private Random Pools')+' · ⏱ Timer: '+(ts?ts+'s / turn':'Off')+'</p></div><p class="idg-intro">Waiting for the host to start…</p>';
    b20Mount('<div class="idg-intro"><p>ROOM CODE</p><div class="idg-code">'+b20Room+'</div><p style="text-align:center">Blind 20 Online · 2–8 players</p></div>'
      +'<div class="sec"><h3>Players · '+ps.length+'/8</h3>'+ps.map(id=>'<div class="idg-player"><img class="idg-avatar" src="'+b20Esc(b20Players[id]?.photo)+'" alt=""><b>'+b20Esc(b20Name(id))+'</b>'+(id===H.uid?' · You':'')+(id===b20Meta.hostUid?' · Host':'')+'</div>').join('')+'</div>'
      +hostSec+'<button type="button" class="btn ghost" data-b20="on-leave">Leave room</button>');
    return;
  }
  const order=(Array.isArray(b20State.order)?b20State.order:ps).filter(id=>b20Players[id]);
  if(b20Screen==="on-play"){
    const myRun=b20Runs[H.uid]||{slots:Array(20).fill(0),placed:0,currentNum:0,status:"playing"};
    const slots=b20DenseSlots(myRun.slots);
    const curNum=+myRun.currentNum||0;
    const valid=myRun.status==="playing"?b20ValidSlots(slots,curNum):[];
    const validSet=new Set(valid);
    const strip='<div class="b20-strip">'+order.map(id=>{
      const r=b20Runs[id]||{placed:0,status:"playing"};
      const cls=r.status==="won"?"won":r.status==="busted"?"busted":(id===H.uid?"turn":"");
      const sub=r.status==="won"?"🏆 20/20":r.status==="busted"?("OUT · "+(+r.placed||0)+"/20"):((+r.placed||0)+"/20 · Live");
      return '<div class="b20-pchip '+cls+'"><span class="b20-pdot"><img src="'+b20Esc(b20Players[id]?.photo)+'" alt=""></span><div class="b20-pinfo"><b>'+b20Esc(b20Name(id))+(id===H.uid?' (You)':'')+'</b><small>'+sub+'</small></div></div>';
    }).join('')+'</div>';
    const stickyCls=myRun.status==="busted"?"busted":myRun.status==="won"?"won":"";
    let kicker="",sub="",pillCls="",pillTop="",pillVal="";
    const stillPlaying=order.filter(id=>b20Runs[id]?.status==="playing").length;
    if(myRun.status==="won"){
      kicker="🏆 YOU HIT 20/20!";sub=stillPlaying?("Waiting for "+stillPlaying+" "+(stillPlaying===1?"player":"players")+" to finish…"):"All runs complete!";
      pillCls="win";pillTop="SCORE";pillVal="20/20";
    }else if(myRun.status==="busted"){
      kicker=myRun.bustReason==="timeout"?"⏰ TIME’S UP — RUN ENDED":"💥 TRAPPED — RUN ENDED";
      sub=(myRun.bustReason==="timeout"?("Timed out on "+myRun.bustNum):b20TrapDesc(slots,myRun.bustNum))+" · Final: "+(+myRun.placed||0)+"/20"+(stillPlaying?" · Waiting for "+stillPlaying+" left…":"");
      pillCls="dead";pillTop=myRun.bustReason==="timeout"?"TIMEOUT":"TRAPPED";pillVal=String(myRun.bustNum||"—");
    }else{
      kicker="YOUR LADDER · "+(+myRun.placed||0)+"/20 PLACED · "+(b20State.poolMode==="shared"?"SHARED":"PRIVATE");
      sub=valid.length+" valid "+(valid.length===1?"slot":"slots")+" highlighted below — tap to lock";
      pillTop="NUMBER";pillVal=String(curNum||"—");
    }
    const timerHtml=+b20State.timerSec>0&&myRun.status==="playing"
      ? '<div class="b20-timer-wrap"><div class="b20-timer-track"><div id="b20-timer-bar" class="b20-timer-fill" style="width:100%"></div></div><span id="b20-timer-sec" class="b20-timer-sec">'+(+b20State.timerSec)+'s</span></div>'
      : '';
    b20Mount(strip
      +'<div class="b20-sticky '+stickyCls+'"><div class="b20-sticky-top"><div class="b20-turn-meta"><span class="b20-turn-kicker">'+b20Esc(kicker)+'</span><span class="b20-turn-sub">'+b20Esc(sub)+'</span></div>'
      +'<div class="b20-num-pill '+pillCls+'" data-anim-key="b20on:'+(+b20State.round||0)+':'+(+myRun.placed||0)+':'+curNum+':'+myRun.status+'"><small>'+pillTop+'</small><b>'+pillVal+'</b></div></div>'+timerHtml+'</div>'
      +b20LadderHtml(slots,curNum,validSet,myRun.status==="playing"&&!b20Busy,b20LastPlacedSlot)
      +(b20Host?'<button type="button" class="btn ghost" data-b20="on-end">End Match &amp; Show Scoreboard</button>':''));
    return;
  }
  if(b20Screen==="on-results"){
    const rows=order.map(id=>{
      const r=b20Runs[id]||{slots:Array(20).fill(0),placed:0,status:"busted"};
      const dur=(+r.endedAt||0)-(+r.startedAt||+b20State.startedAt||0);
      return {id,placed:+r.placed||0,status:r.status||"busted",bustNum:+r.bustNum||0,bustReason:r.bustReason||"",slots:b20DenseSlots(r.slots),dur:dur>0?dur:9999999};
    }).sort((a,b)=>b.placed-a.placed||a.dur-b.dur);
    const top=rows[0]?.placed||0,winners=rows.filter(r=>r.placed===top);
    const winTitle=winners.map(w=>b20Name(w.id)).join(" & ");
    const winSub=(winners.length>1?"Tied at the top with ":"Won with ")+top+" / 20 numbers placed!";
    b20Mount('<div class="b-winner"><div>🏆</div><p>'+(winners.length>1?'JOINT WINNERS':'BLIND 20 WINNER')+'</p><h1>'+b20Esc(winTitle)+'</h1>'
      +(winners.length?'<div class="nhie-winner-avatars">'+winners.map(w=>'<img src="'+b20Esc(b20Players[w.id]?.photo)+'" alt="">').join('')+'</div>':'')
      +'<p class="b-winner-caption">'+b20Esc(winSub)+'</p></div>'
      +'<div class="sec"><h3><span>Final Scoreboard</span><span>'+(b20State.poolMode==="shared"?'🔗 Shared Sequence':'🎲 Private Pools')+'</span></h3>'
      +rows.map((r,i)=>{
        const reason=r.status==="won"?"🏆 Perfect 20/20":r.bustReason==="timeout"?("⏰ Timed out on "+r.bustNum):r.bustNum?("💥 Trapped on "+r.bustNum):"Run stopped";
        const open=b20InspectUid===r.id;
        return '<div class="idg-score-row" style="flex-direction:column;align-items:stretch;gap:6px">'
          +'<div style="display:flex;align-items:center;gap:10px"><b>'+(i+1)+'.</b><img class="idg-avatar" src="'+b20Esc(b20Players[r.id]?.photo)+'" alt=""><div style="min-width:0;flex:1"><b>'+b20Esc(b20Name(r.id))+'</b><div class="idg-small">'+b20Esc(reason)+'</div></div><span class="idg-score-num">'+r.placed+'/20</span><button type="button" class="chip" style="padding:5px 9px;font-size:12px" data-b20="inspect-on" data-v="'+b20Esc(r.id)+'">'+(open?'Hide':'Board')+'</button></div>'
          +(open?b20MiniBoardHtml(r.slots):'')
          +'</div>';
      }).join('')+'</div>'
      +(b20Host?'<button type="button" class="btn" data-b20="on-start-game">Play Again</button><button type="button" class="btn ghost" data-b20="on-returnlobby">Return to Lobby</button><button type="button" class="btn ghost" data-b20="on-close">Close Room</button>':'<p class="idg-small" style="text-align:center">Waiting for the host…</p><button type="button" class="btn ghost" data-b20="on-leave">Leave room</button>'));
    return;
  }
}

CHIF.input.onClick(["data-b20", "data-b20home"],async e=>{
  const home=e.target.closest("[data-b20home]");
  if(home){e.preventDefault();e.stopImmediatePropagation();b20Screen="hub";b20Err="";b20Render();return}
  const x=e.target.closest("[data-b20]");
  if(!x)return;
  e.preventDefault();e.stopImmediatePropagation();
  const a=x.dataset.b20;b20Err="";
  try{
    if(a==="main"){if(b20Room&&!(await CHIF.ui.confirm(b20Host?"Leave and close this Blind 20 room for everyone?":"Leave this room?")))return;if(b20Room)await b20LeaveOnline();else b20Main();return}
    if(a==="back"){
      if(b20Screen==="off-setup"||b20Screen==="on-start"){b20Screen="hub";b20Render();return}
      if(b20Screen==="on-create"||b20Screen==="on-join"){b20Screen="on-start";b20Render();return}
      if(b20Screen==="off-play"||b20Screen==="off-results"){
        if(b20Screen==="off-play"&&b20Match&&!b20Match.finished&&!(await CHIF.ui.confirm("Leave this match?")))return;
        b20StopTimer();b20Screen="off-setup";b20Render();return;
      }
      if(b20Room){if((await CHIF.ui.confirm(b20Host?"Leave and close this room for everyone?":"Leave this room?")))await b20LeaveOnline();return}
      b20Main();return;
    }
    if(a==="mode"){
      b20Mode=x.dataset.v||"solo";
      if(b20Mode==="online"){b20Screen="on-start"}
      else{
        if(b20Mode==="local"&&b20Cfg.players.length<2)b20Cfg.players=[H.savedProfile?.name||"",""];
        if(b20Mode==="local"&&!b20Cfg.players[0]&&H.savedProfile?.name)b20Cfg.players[0]=H.savedProfile.name;
        b20Screen="off-setup";
      }
      b20Render();return;
    }
    if(a==="padd"){if(b20Cfg.players.length<4){b20Cfg.players.push("");b20Render()}return}
    if(a==="pdel"){if(b20Cfg.players.length>2){b20Cfg.players.splice(+x.dataset.v,1);b20Render()}return}
    if(a==="pool"){b20Cfg.poolMode=x.dataset.v==="private"?"private":"shared";b20Render();return}
    if(a==="timer"){b20Cfg.timerSec=+x.dataset.v||0;b20Render();return}
    if(a==="to-off-setup"){b20StopTimer();b20Screen="off-setup";b20Render();return}
    if(a==="off-start"){b20StartOffline();return}
    if(a==="off-restart"){if((await CHIF.ui.confirm("Restart this match from 0?")))b20StartOffline();return}
    if(a==="handoff-ready"){b20Handoff=false;b20PrepareOfflineTurn(b20Match.curIdx);b20Render();return}
    if(a==="off-next"){b20AdvanceOfflineTurn();return}
    if(a==="place"){
      const slot=+x.dataset.slot;
      if(b20Screen==="off-play")b20OfflinePlace(slot);
      else if(b20Screen==="on-play")await b20OnlinePlace(slot);
      return;
    }
    if(a==="inspect-off"){const idx=+x.dataset.v;b20InspectIdx=b20InspectIdx===idx?-1:idx;b20Render();return}
    if(a==="inspect-on"){const id=x.dataset.v||"";b20InspectUid=b20InspectUid===id?"":id;b20Render();return}
    if(a==="hostform"){H.resetInlineProfile();b20Screen="on-create";b20Render();return}
    if(a==="joinform"){H.resetInlineProfile();b20JoinCode="";b20Screen="on-join";b20Render();return}
    if(a==="make"){await b20CreateOnline();return}
    if(a==="join"){await b20JoinOnline();return}
    if(a==="on-pool"){if(b20Host&&b20Room)await update(b20R("meta"),{poolMode:x.dataset.v==="private"?"private":"shared"});return}
    if(a==="on-timer"){if(b20Host&&b20Room)await update(b20R("meta"),{timerSec:+x.dataset.v||0});return}
    if(a==="on-start-game"){await b20StartOnline();return}
    if(a==="on-end"){if(b20Host&&(await CHIF.ui.confirm("End the match now and show the scoreboard?")))await update(b20R("b20State"),{phase:"finished",finishedAt:Date.now()});return}
    if(a==="on-returnlobby"){await b20ReturnOnlineLobby();return}
    if(a==="on-close"){if(b20Host&&(await CHIF.ui.confirm("Close this room for everyone?")))await b20LeaveOnline();return}
    if(a==="on-leave"){if(!b20Room||(await CHIF.ui.confirm(b20Host?"Leave and close this room for everyone?":"Leave this room?")))await b20LeaveOnline();return}
  }catch(q){
    b20Err=q.message||"Blind 20 could not be updated.";
    b20Render();
  }
},true);
CHIF.input.onInput(["#b20-code", "data-b20p"],e=>{
  if(e.target.dataset&&e.target.dataset.b20p!==undefined){b20Cfg.players[+e.target.dataset.b20p]=e.target.value;return}
  if(e.target.id==="b20-code"&&b20Screen==="on-join")b20JoinCode=e.target.value;
},true);


  return {
    id: "blind20",
    kind: "b20",
    title: "Blind 20",
    open: (mode) => {
      b20Err = "";
      if(mode === "solo"){ b20Mode = "solo"; b20Screen = "off-setup"; b20Render(); return; }
      if(mode === "local"){
        b20Mode = "local";
        if(b20Cfg.players.length < 2) b20Cfg.players = [H.savedProfile?.name || "", ""];
        if(!b20Cfg.players[0] && H.savedProfile?.name) b20Cfg.players[0] = H.savedProfile.name;
        b20Screen = "off-setup"; b20Render(); return;
      }
      if(mode === "online"){ b20Mode = "online"; b20Screen = "on-start"; b20Render(); return; }
      b20Screen = "hub"; b20Render();
    },
    onSync: async (code, isHost) => { b20Room = code; b20Host = isHost; return b20Sync(code, isHost); },
    stopAll: () => { b20StopOnline(); b20StopTimer(); b20Match = null; b20Screen = ""; b20Err = ""; },
    render: b20Render,
    getScreen: () => b20Screen,
    getRoom: () => b20Room,
    isHost: () => b20Host,
    setError: (msg) => { b20Err = msg; b20Render(); },
    retrySync: () => {
      if(!b20Room) return false;
      if(b20SyncErr){ b20SyncErr = false; b20Sync(b20Room, b20Host); return true; }
      b20CheckHostFinish();
      return true;
    },
    startTournamentOffline: (ps) => { b20Mode = "local"; b20Cfg.players = ps.slice(0, 8); b20StartOffline(); },
    extractTournamentResult: (ctx, h) => {
      if(b20Room && b20State?.phase === "finished"){
        const sig = "b20:" + b20Room + ":" + (b20State.round || 1) + ":" + (b20State.finishedAt || 0);
        const ids = (Array.isArray(b20State.order) ? b20State.order : b20Ids()).filter(id => b20Players[id]);
        const sp = ids.map(id => ({ name: b20Name(id), score: +(b20Runs[id]?.placed || 0), end: +(b20Runs[id]?.endedAt || 0) })).sort((a, b) => b.score - a.score || a.end - b.end);
        return h.scoreRes(sig, sp);
      }
      if(b20Screen === "off-results" && b20Match){
        const sig = "b20off:" + b20Match.players.map(p => p.placed).join(",");
        const sp = [...b20Match.players].sort((a, b) => b.placed - a.placed || (a.endedAt || 0) - (b.endedAt || 0)).map(p => ({ name: p.name, score: p.placed }));
        return h.scoreRes(sig, sp);
      }
      return null;
    }
  };

}
