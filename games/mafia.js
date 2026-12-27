/* ============================================================================
   CHIFCHAF Lazy Game Module — mafia (Phase 12 · v241)
   Loaded on demand via CHIF.loader.load('mafia')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, BUILD, app, esc,
    CHIF_AVATARS, UNO_AV_COLORS, admGetVisibleSectionItems, admRenderHubButtonsHtml, admRenderModal,
    bgClearAnim, bgEsc, bgRecordWin, bgStopAi, cahStopAll, catShowToast,
    cgFlushFlights, cgHideRemoteDragDom, cgQueueFlight, cgStop, cgSyncRemoteDragDom,
    chifAcctAddCoins, chifAcctPersist, chifActivePlayersMap, chifApplyGameModeClasses,
    chifAvatarDataUrl, chifAwardMatchCoins, chifCoinSvg, chifFailoverRun, chifGetEcon,
    chifGetPackCost, chifGmFabHtml, chifGmRenderMenuModal, chifIsFamilySafe,
    chifIsPermErr, chifIsTvDevice, chifMergeLocalClaims, chifNormId, chifPreferTranslated,
    chifQrLobbyCardHtml, chifRewardFromMafia, chifRewardFromScoreMap, chifRewardFromScores,
    chifSaveLocalAcct, chifSaveLocalClaims, chifSetGameOrient, chifShowFamilyBlockedToast,
    chifSmartDirectJoin, chifStatsTrackRoom, chifUidJitterMs, clearSession, doStopAll,
    ek2TriggerFx, ekShuf, ekStopAll, ekUid, fsButtonsHtml, fsExit, getProfile, indStopAll,
    jhStopAll, profileFieldHtml, qgAwardLocalQuickGame, queueDraw, renderToApp,
    rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession, stopPresence, trackPresence,
    tvGroupSeats, tvLiveToggleBtnHtml, tvLobbyControlsHtml, tvPartyApplyClasses,
    tvPartyClearClasses, tvPartyCtrlBarHtml, tvPartyLobbyCardHtml, tvPartyLobbyRowHtml,
    tvPartySlotCardHtml, tvPartyTopbarHtml, tvResolveSides
  } = H;

// ============================================================================
// MAFIA — SLEEK NOIR ONLINE SOCIAL DEDUCTION + EQUAL-ACTIVITY NIGHT WATCH
// + MANDATORY STAY-AWAKE PULSE CHECKS (ZERO FIREBASE RULE CHANGES NEEDED)
// Uses: meta, players, impState, impRoles/1/$uid, impSeen/$k/$uid,
//       wyrVotes/$k/$uid (strictly private!), impVotes/$k/$uid
// ============================================================================
const MAF_ROLE_META={
  mafia:{ico:"🎩",name:"MAFIA",team:"mafia",cls:"r-mafia",desc:"Eliminate the Town at night. Coordinate targets with fellow Mafia & blend in during the day!"},
  doctor:{ico:"🩺",name:"DOCTOR",team:"town",cls:"r-doctor",desc:"Protect 1 player each night from a Mafia hit. Keep the Town alive!"},
  detective:{ico:"🔍",name:"DETECTIVE",team:"town",cls:"r-detective",desc:"Investigate 1 player each night. Your Dawn Dossier secretly reveals if they are MAFIA or INNOCENT!"},
  vigilante:{ico:"🔫",name:"VIGILANTE",team:"town",cls:"r-vigilante",desc:"Town lone wolf with 1 bullet for the entire game. Shoot a suspected Mafia at night — or hold fire!"},
  jester:{ico:"🤡",name:"JESTER",team:"jester",cls:"r-jester",desc:"Agent of chaos! Trick the Town into voting YOU out during the Day Trial to win instantly!"},
  citizen:{ico:"🏘️",name:"CITIZEN",team:"town",cls:"r-citizen",desc:"Stay alert at Night Watch, pass every Pulse Check, expose the Mafia & vote them out by Day!"}
};

let mafScreen="",mafErr="",mafRulesOpen=false;
let mafRoom="",mafHost=false,mafSyncErr=false,mafJoinCode="",mafBusy=false;
let mafMeta={},mafPlayers={},mafState={},mafMyRole=null,mafSeen={},mafDayVotes={},mafUn=[];
let mafHostBusy=false,mafNightSel="",mafVigArmed=false,mafCoverTaps=[],mafMyLocked=false,mafDayVoteSel="";
let mafHoldReveal=false,mafPulseMissedLocal=0,mafPulsePassedLocal=0,mafPulseActive=null,mafPulseSchedule=[];
let mafLoopInt=null,mafLastNightKey="",mafLastPhaseSeen="";

function mafR(p){return ref(db,"rooms/"+mafRoom+"/"+p)}
function mafIds(){return Object.keys(mafPlayers||{}).sort()}
function mafName(id){return mafPlayers[id]?.name||"Citizen"}
function mafShuffle(arr){return CHIF.utils.shuffle(arr);}
function mafStopTimers(){
  if(mafLoopInt){clearInterval(mafLoopInt);mafLoopInt=null}
  mafPulseActive=null;mafPulseSchedule=[];
}
function mafStopOnline(){mafUn.forEach(u=>{try{u()}catch(_){}});mafUn=[]}
function mafStopAll(){
  mafStopTimers();mafStopOnline();
  mafRoom="";mafHost=false;mafSyncErr=false;mafMeta={};mafPlayers={};mafState={};
  mafMyRole=null;mafSeen={};mafDayVotes={};mafNightSel="";mafVigArmed=false;
  mafCoverTaps=[];mafMyLocked=false;mafDayVoteSel="";mafHoldReveal=false;
  mafPulseMissedLocal=0;mafPulsePassedLocal=0;mafLastNightKey="";mafLastPhaseSeen="";
  mafRulesOpen=false;mafErr="";mafScreen="";
}
function mafOpenGame(){
  H.clearOtherScreens();
  mafStopAll();
  mafScreen="start";mafRender();
}

// Compute recommended Mafia count for Auto mode
function mafResolveMafiaCount(n,setting){
  if(setting==="1"||setting==="2"||setting==="3")return Math.min(+setting,Math.max(1,Math.floor((n-1)/2)));
  if(n>=10)return 3;
  if(n>=6)return 2;
  return 1;
}

// ---------- NIGHT TIMER + MANDATORY ANTI-PEEK PULSE CHECK ENGINE ----------
function mafStartNightLoop(nightEndsAt,nightKey,nightSec){
  mafStopTimers();
  mafLastNightKey=nightKey;
  mafPulseMissedLocal=0;mafPulsePassedLocal=0;mafPulseActive=null;
  // Build Pulse Check schedule every ~6.5 seconds throughout the night!
  const now=Date.now();
  const totalMs=Math.max(12000,(+nightSec||30)*1000);
  const startMs=nightEndsAt-totalMs;
  const sched=[];
  // Trigger Pulse Checks at 5s, 11.5s, 18s, 24.5s, 31s... stopping 4s before dawn
  for(let off=5000;off<totalMs-4200;off+=6500){
    const tAt=startMs+off;
    if(tAt>now-500)sched.push({id:"p_"+off,startAt:tAt,expireAt:tAt+3800,done:false,missed:false});
  }
  mafPulseSchedule=sched;

  mafLoopInt=setInterval(async ()=>{
    if(mafScreen!=="game"||mafState.phase!=="night"||mafLastNightKey!==nightKey){
      mafStopTimers();return;
    }
    const t=Date.now();
    const alive=Array.isArray(mafState.aliveUids)&&mafState.aliveUids.includes(H.uid);
    const rem=Math.max(0,Math.ceil((nightEndsAt-t)/1000));
    const clk=document.getElementById("maf-night-clk");
    if(clk){clk.textContent=rem+"s";clk.className="maf-clock"+(rem<=6?" crit":"")}

    // Manage Pulse Checks for alive players
    if(alive){
      let changed=false;
      for(const p of mafPulseSchedule){
        if(!p.done&&!p.missed&&t>=p.startAt&&t<p.expireAt){
          if(!mafPulseActive||mafPulseActive.id!==p.id){
            mafPulseActive=p;changed=true;
            window.CHIF_SFX?.play("mafPulse");
          }
          // Smoothly update pulse bar without full re-render
          const bar=document.getElementById("maf-pbar");
          const psec=document.getElementById("maf-psec");
          const pct=Math.max(0,Math.min(100,((p.expireAt-t)/(p.expireAt-p.startAt))*100));
          if(bar)bar.style.width=pct+"%";
          if(psec)psec.textContent=((p.expireAt-t)/1000).toFixed(1)+"s";
          break;
        }
        if(!p.done&&!p.missed&&t>=p.expireAt){
          p.missed=true;
          if(mafPulseActive&&mafPulseActive.id===p.id)mafPulseActive=null;
          mafPulseMissedLocal++;
          changed=true;
          window.CHIF_SFX?.play("mafMiss");
          const arena=document.querySelector(".maf-arena");
          if(arena){arena.classList.remove("pulse-flash");void arena.offsetWidth;arena.classList.add("pulse-flash")}
          catShowToast("🚨 MISSED PULSE CHECK! Caught looking away!");
          mafWriteMyNightRecord().catch(()=>{});
        }
      }
      if(changed)mafRender();
    }

    // Host automatically resolves Night into Dawn when the full Night Timer hits 0!
    if(mafHost&&t>=nightEndsAt+400&&!mafHostBusy){
      mafStopTimers();
      await mafHostResolveNight();
    }
  },120);
}

async function mafWriteMyNightRecord(){
  if(!mafRoom||mafState.phase!=="night")return;
  const nk="n"+(+mafState.dayNum||1);
  const role=mafMyRole?.role||"citizen";
  const payload={
    role,
    target:mafNightSel||"",
    vigShoot:role==="vigilante"&&mafVigArmed&&Boolean(mafNightSel),
    coverTaps:[...mafCoverTaps],
    locked:Boolean(mafMyLocked),
    pulseMissed:mafPulseMissedLocal,
    pulsePassed:mafPulsePassedLocal,
    ts:Date.now()
  };
  await set(mafR("wyrVotes/"+nk+"/"+H.uid),payload);
}

// ---------- ONLINE FIREBASE ROOM ENGINE ----------
async function mafOnCreate(){
  if(mafBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  mafBusy=true;mafRender();
  try{
    const p=await getProfile();
    let code=CHIF.utils.roomCode();
    while((await get(ref(db,"rooms/"+code+"/meta"))).exists())code=CHIF.utils.roomCode();
    const meta={
      hostUid:H.uid,gameType:"mafia",
      mafiaCount:"auto",hasDoctor:true,hasDetective:true,hasVigilante:false,hasJester:false,
      nightSec:28,pulseMode:"strict"
    };
    await set(ref(db,"rooms/"+code+"/meta"),meta);
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    await set(ref(db,"rooms/"+code+"/impState"),{hostUid:H.uid,game:"mafia",phase:"waiting",dayNum:0});
    mafHost=true;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("mafia",code,true,p);
    await mafOnSync(code,true);
  }finally{mafBusy=false;if(mafScreen==="create")mafRender();}
}

async function mafOnJoin(){
  if(mafBusy)return;
  if(!H.uid)throw Error("Firebase is still signing in. Wait a second and tap again.");
  mafBusy=true;mafRender();
  try{
    const p=await getProfile();
    const code=(document.getElementById("maf-code")?.value||mafJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
    if(code.length!==7)throw Error("Enter the 7-character room code.");
    const m=await get(ref(db,"rooms/"+code+"/meta"));
    if(!m.exists()||m.val()?.gameType!=="mafia")throw Error("That Mafia room was not found.");
    mafRoom=code;
    await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
    let st,plSnap;
    try{[st,plSnap]=await Promise.all([get(ref(db,"rooms/"+code+"/impState")),get(ref(db,"rooms/"+code+"/players"))])}
    catch(e){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));mafRoom="";throw e}
    if(st.val()?.phase==="closed"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));mafRoom="";throw Error("That Mafia room has closed.")}
    if(st.val()?.phase!=="waiting"){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));mafRoom="";throw Error("That Mafia match has already started.")}
    if(Object.keys(plSnap.val()||{}).length>14){await remove(ref(db,"rooms/"+code+"/players/"+H.uid));mafRoom="";throw Error("This Mafia room is full (max 14 players).")}
    mafHost=false;
    trackPresence("rooms/"+code+"/players/"+H.uid,p);
    saveSession("mafia",code,false,p);
    await mafOnSync(code,false);
  }finally{mafBusy=false;if(mafScreen==="join")mafRender();}
}

async function mafOnLeave(){
  const wasHost=mafHost,rCode=mafRoom;
  clearSession();stopPresence();mafStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/impState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();else location.reload();
}

async function mafOnSync(code,isHost){
  mafStopOnline();mafStopTimers();
  mafRoom=code;mafHost=isHost;mafSyncErr=false;mafErr="";
  mafMyRole=null;mafSeen={};mafDayVotes={};mafLastNightKey="";mafLastPhaseSeen="";
  mafScreen="lobby";

  mafUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="mafia"){mafStopAll();if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();return}
    mafMeta=s.val()||{};
    if(mafScreen==="lobby")queueDraw("maf",mafRender);
  },e=>{mafErr="Room sync error: "+e.message;mafSyncErr=true;queueDraw("maf",mafRender)}));

  mafUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    mafPlayers=chifActivePlayersMap(s.val());
    if(mafScreen==="lobby"||mafScreen==="game")queueDraw("maf",mafRender);
  }));

  mafUn.push(onValue(ref(db,"rooms/"+code+"/impRoles/1/"+H.uid),s=>{
    mafMyRole=s.val()||null;
    if(mafScreen==="game")queueDraw("maf",mafRender);
  }));

  mafUn.push(onValue(ref(db,"rooms/"+code+"/impSeen/1"),s=>{
    mafSeen=s.val()||{};
    if(mafScreen==="game"&&mafState.phase==="role")queueDraw("maf",mafRender);
    if(mafHost&&mafState.phase==="role")mafHostCheckAllSeen();
  }));

  let dayVoteUnsub=null,watchedDay=0;
  mafUn.push(onValue(ref(db,"rooms/"+code+"/impState"),s=>{
    const st=s.val()||{};
    mafState=st;
    if(st.phase==="closed"){
      clearSession();stopPresence();mafStopAll();
      mafScreen="start";mafErr="The host closed the Mafia room.";mafRender();return;
    }
    if(st.phase==="waiting"){mafStopTimers();mafScreen="lobby";queueDraw("maf",mafRender);return}
    mafScreen="game";

    const dNum=+st.dayNum||1;
    const phaseKey=st.phase+":"+dNum;
    if(phaseKey!==mafLastPhaseSeen){
      mafLastPhaseSeen=phaseKey;
      mafHoldReveal=false;
      if(st.phase==="night"){
        mafNightSel="";mafVigArmed=false;mafCoverTaps=[];mafMyLocked=false;
        window.CHIF_SFX?.play("mafNight");
        mafStartNightLoop(+st.nightEndsAt||(Date.now()+28000),"n"+dNum,+st.nightSec||28);
      }else{
        mafStopTimers();
        if(st.phase==="dawn")window.CHIF_SFX?.play("mafDawn");
        else if(st.phase==="trial")window.CHIF_SFX?.play("mafGavel");
        else if(st.phase==="finished"){window.CHIF_SFX?.play("win");if(typeof chifRewardFromMafia==="function")chifRewardFromMafia(code,st,mafPlayers,mafMyRole);}
      }
    }

    if(st.phase==="day"&&dNum!==watchedDay){
      watchedDay=dNum;mafDayVoteSel="";mafDayVotes={};
      if(dayVoteUnsub){try{dayVoteUnsub()}catch(_){}}
      dayVoteUnsub=onValue(ref(db,"rooms/"+code+"/impVotes/d"+dNum),vs=>{
        mafDayVotes=vs.val()||{};
        if(mafScreen==="game")queueDraw("maf",mafRender);
        if(mafHost&&mafState.phase==="day")mafHostCheckDayVotes(mafDayVotes);
      });
      mafUn.push(dayVoteUnsub);
    }
    queueDraw("maf",mafRender);
  }));

  if(isHost){
    // Host listens to private night actions to mirror Mafia teammates' live votes ONLY to Mafia players
    mafUn.push(onValue(ref(db,"rooms/"+code+"/wyrVotes"),async s=>{
      if(!mafHost||!mafRoom||mafState.phase!=="night")return;
      const nk="n"+(+mafState.dayNum||1);
      const rV=s.val()?.[nk]||{};
      await mafHostSyncMafiaTargets(rV);
    }));
  }
  mafRender();
}

// Host mirrors Mafia target votes strictly into each Mafia member's private impRoles/1/$mafUid!
async function mafHostSyncMafiaTargets(rVotes){
  if(!mafHost||!mafRoom)return;
  const rolesSnap=await get(mafR("impRoles/1"));
  const allRoles=rolesSnap.val()||{};
  const mafiaUids=Object.keys(allRoles).filter(id=>allRoles[id]?.role==="mafia");
  const liveHits={};
  mafiaUids.forEach(id=>{if(rVotes[id]?.target)liveHits[id]=rVotes[id].target});
  await Promise.all(mafiaUids.map(id=>update(mafR("impRoles/1/"+id),{mafiaLiveHits:liveHits})));
}

async function mafHostStartMatch(){
  if(!mafHost||!mafRoom)return;
  const ids=mafIds();
  if(ids.length<4)throw Error("Mafia Online needs at least 4 players!");
  const nMaf=mafResolveMafiaCount(ids.length,mafMeta.mafiaCount||"auto");
  const pool=[];
  for(let i=0;i<nMaf;i++)pool.push("mafia");
  if(mafMeta.hasDoctor!==false&&pool.length<ids.length)pool.push("doctor");
  if(mafMeta.hasDetective!==false&&pool.length<ids.length)pool.push("detective");
  if(mafMeta.hasVigilante&&pool.length<ids.length)pool.push("vigilante");
  if(mafMeta.hasJester&&pool.length<ids.length)pool.push("jester");
  while(pool.length<ids.length)pool.push("citizen");
  const shuffledRoles=mafShuffle(pool);
  const roleMap={};
  ids.forEach((id,i)=>{roleMap[id]=shuffledRoles[i]});
  const mafiaUids=ids.filter(id=>roleMap[id]==="mafia");

  const writes=ids.map(id=>{
    const r=roleMap[id];
    return set(mafR("impRoles/1/"+id),{
      role:r,
      team:MAF_ROLE_META[r].team,
      mafiaPeers:r==="mafia"?mafiaUids:[],
      mafiaLiveHits:{},
      vigShots:r==="vigilante"?1:0,
      lastDocSave:"",
      detReports:[]
    });
  });

  await Promise.all([
    remove(mafR("impSeen")),
    remove(mafR("wyrVotes")),
    remove(mafR("impVotes")),
    ...writes
  ]);
  await set(mafR("impState"),{
    hostUid:H.uid,game:"mafia",phase:"role",dayNum:1,
    order:ids,aliveUids:ids,deadInfo:{},pulseStrikes:{},dayPenalties:{},
    nightSec:+mafMeta.nightSec||28,pulseMode:mafMeta.pulseMode||"strict",
    nightEndsAt:0,dawnNews:null,trialResult:null,winner:null,allRolesReveal:null
  });
}

async function mafHostCheckAllSeen(){
  if(!mafHost||!mafRoom||mafHostBusy||mafState.phase!=="role")return;
  const order=Array.isArray(mafState.order)?mafState.order:mafIds();
  const done=order.filter(id=>Boolean(mafSeen[id]));
  if(done.length>=order.length&&order.length>=4){
    await mafHostBeginNight();
  }
}

async function mafHostBeginNight(){
  if(!mafHost||!mafRoom||mafHostBusy)return;
  mafHostBusy=true;
  try{
    const st=(await get(mafR("impState"))).val()||{};
    const nextDay=st.phase==="role"?1:((+st.dayNum||1)+1);
    const sec=+st.nightSec||28;
    // Clear mafiaLiveHits for new night
    const rolesSnap=await get(mafR("impRoles/1"));
    const allR=rolesSnap.val()||{};
    await Promise.all(Object.keys(allR).filter(id=>allR[id]?.role==="mafia").map(id=>update(mafR("impRoles/1/"+id),{mafiaLiveHits:{}})));
    await update(mafR("impState"),{
      phase:"night",dayNum:nextDay,nightEndsAt:Date.now()+sec*1000,
      dawnNews:null,trialResult:null,dayPenalties:{}
    });
  }finally{mafHostBusy=false}
}

function mafCheckVictory(aliveUids,allRoles){
  const aliveMaf=aliveUids.filter(id=>allRoles[id]?.role==="mafia");
  const aliveNonMaf=aliveUids.filter(id=>allRoles[id]?.role!=="mafia");
  if(aliveMaf.length===0)return {team:"town",title:"TOWN VICTORY!",sub:"Every last Mafia operative has been brought to justice."};
  if(aliveMaf.length>=aliveNonMaf.length)return {team:"mafia",title:"MAFIA TAKEOVER!",sub:"The Syndicate now outnumbers the Town and rules the city."};
  return null;
}

async function mafHostResolveNight(){
  if(!mafHost||!mafRoom||mafHostBusy)return;
  mafHostBusy=true;
  try{
    const [stSnap,rSnap,vSnap]=await Promise.all([
      get(mafR("impState")),get(mafR("impRoles/1")),get(mafR("wyrVotes/n"+(+mafState.dayNum||1)))
    ]);
    const st=stSnap.val()||{};
    if(st.phase!=="night")return;
    const allRoles=rSnap.val()||{};
    const acts=vSnap.val()||{};
    let alive=Array.isArray(st.aliveUids)?[...st.aliveUids]:[];
    const deadInfo={...(st.deadInfo||{})};
    const pulseStrikes={...(st.pulseStrikes||{})};
    const dayPenalties={};
    const strictPulse=st.pulseMode!=="soft";
    const headlines=[];
    const pulseAlerts=[];

    // 1. Evaluate Mafia Target (majority vote among alive Mafia; tie breaks randomly)
    const mafVotes={};
    alive.filter(id=>allRoles[id]?.role==="mafia").forEach(id=>{
      const t=acts[id]?.target;
      if(t&&alive.includes(t))mafVotes[t]=(mafVotes[t]||0)+1;
    });
    let mafTarget="";
    const mafCands=Object.entries(mafVotes).sort((a,b)=>b[1]-a[1]);
    if(mafCands.length){
      const topC=mafCands[0][1];
      const tied=mafCands.filter(x=>x[1]===topC).map(x=>x[0]);
      mafTarget=tied[Math.random()*tied.length|0];
    }

    // 2. Doctor Save
    let docSave="";
    const docUid=alive.find(id=>allRoles[id]?.role==="doctor");
    if(docUid&&acts[docUid]?.target&&alive.includes(acts[docUid].target)){
      docSave=acts[docUid].target;
      await update(mafR("impRoles/1/"+docUid),{lastDocSave:docSave});
    }

    // 3. Detective Private Investigation Report (written ONLY to Detective's private impRoles/1/$uid!)
    const detUid=alive.find(id=>allRoles[id]?.role==="detective");
    if(detUid&&acts[detUid]?.target&&alive.includes(acts[detUid].target)){
      const tgt=acts[detUid].target;
      const isMaf=allRoles[tgt]?.role==="mafia";
      const prevReps=Array.isArray(allRoles[detUid].detReports)?allRoles[detUid].detReports:[];
      const rep={night:+st.dayNum||1,targetUid:tgt,targetName:mafName(tgt),isMafia:isMaf};
      await update(mafR("impRoles/1/"+detUid),{detReports:[rep,...prevReps]});
    }

    // 4. Vigilante Shot (optional 1-shot)
    let vigKill="";
    const vigUid=alive.find(id=>allRoles[id]?.role==="vigilante"&&(+allRoles[id]?.vigShots||0)>0);
    if(vigUid&&acts[vigUid]?.vigShoot&&acts[vigUid]?.target&&alive.includes(acts[vigUid].target)){
      vigKill=acts[vigUid].target;
      await update(mafR("impRoles/1/"+vigUid),{vigShots:0});
    }

    // 5. Apply Night Eliminations
    const killedTonight=[];
    let savedTonight=false;
    if(mafTarget){
      if(mafTarget===docSave){
        savedTonight=true;
      }else{
        killedTonight.push({uid:mafTarget,cause:"Eliminated by the Mafia in the night"});
      }
    }
    if(vigKill&&vigKill!==docSave&&!killedTonight.some(k=>k.uid===vigKill)){
      killedTonight.push({uid:vigKill,cause:"Shot by the mysterious Vigilante"});
    }

    // 6. Apply Anti-Peek Pulse Check Punishments!
    alive.forEach(id=>{
      const missed=+acts[id]?.pulseMissed||0;
      if(missed<=0)return;
      const prevS=+pulseStrikes[id]||0;
      const nextS=prevS+missed;
      pulseStrikes[id]=nextS;
      if(strictPulse&&nextS>=2){
        if(!killedTonight.some(k=>k.uid===id)){
          killedTonight.push({uid:id,cause:"Caught peeking in the dark (2+ missed Pulse Checks)"});
        }
        pulseAlerts.push("💀 "+mafName(id)+" looked away during Night Pulse Checks (Strike #"+nextS+") and was eliminated by the Shadows!");
      }else{
        dayPenalties[id]=(+dayPenalties[id]||0)+missed;
        pulseAlerts.push("🚨 "+mafName(id)+" missed "+missed+" Night Pulse Check"+(missed===1?"":"s")+"! (+1 Auto-Vote against them at today's Trial!)");
      }
    });

    killedTonight.forEach(k=>{
      alive=alive.filter(x=>x!==k.uid);
      deadInfo[k.uid]={day:+st.dayNum||1,role:allRoles[k.uid]?.role||"citizen",cause:k.cause};
      headlines.push("💀 "+mafName(k.uid)+" ("+MAF_ROLE_META[allRoles[k.uid]?.role||"citizen"].name+") — "+k.cause+".");
    });

    const headlineTitle=killedTonight.length
      ?(killedTonight.length===1?(mafName(killedTonight[0].uid)+" Found Eliminated!"):(killedTonight.length+" Citizens Fell Overnight!"))
      :(savedTonight?"MIRACLE SAVE! Nobody Died Last Night!":"QUIET NIGHT! Everyone Survived Till Dawn!");
    const bodyText=killedTonight.length
      ?headlines.join(" ")
      :(savedTonight?"The Doctor arrived in the nick of time and saved tonight's target from a Mafia hit!":"Either the Mafia held their fire or the night ended peacefully.");

    const win=mafCheckVictory(alive,allRoles);
    const pubRoles=win?Object.fromEntries(Object.entries(allRoles).map(([k,v])=>[k,v.role])):null;

    await update(mafR("impState"),{
      phase:win?"finished":"dawn",
      aliveUids:alive,deadInfo,pulseStrikes,dayPenalties,
      dawnNews:{title:headlineTitle,body:bodyText,safe:!killedTonight.length,pulseAlerts,killedUids:killedTonight.map(k=>k.uid)},
      winner:win||null,allRolesReveal:pubRoles
    });
  }finally{mafHostBusy=false}
}

async function mafHostCheckDayVotes(dVotes){
  if(!mafHost||!mafRoom||mafHostBusy||mafState.phase!=="day")return;
  const alive=Array.isArray(mafState.aliveUids)?mafState.aliveUids:[];
  const voted=alive.filter(id=>Boolean(dVotes[id]?.target));
  if(voted.length>=alive.length&&alive.length>0){
    await mafHostResolveTrial(dVotes);
  }
}

async function mafHostResolveTrial(dVotesOpt){
  if(!mafHost||!mafRoom||mafHostBusy)return;
  mafHostBusy=true;
  try{
    const [stSnap,rSnap]=await Promise.all([get(mafR("impState")),get(mafR("impRoles/1"))]);
    const st=stSnap.val()||{};
    if(st.phase!=="day")return;
    const allRoles=rSnap.val()||{};
    const dVotes=dVotesOpt||((await get(mafR("impVotes/d"+(+st.dayNum||1)))).val()||{});
    let alive=Array.isArray(st.aliveUids)?[...st.aliveUids]:[];
    const deadInfo={...(st.deadInfo||{})};
    const penalties=st.dayPenalties||{};

    const tally={};
    let skipCount=0;
    alive.forEach(id=>{
      const t=dVotes[id]?.target;
      if(t==="__SKIP__")skipCount++;
      else if(t&&alive.includes(t))tally[t]=(tally[t]||0)+1;
    });
    // Add Pulse-Check Peeker auto-votes!
    Object.entries(penalties).forEach(([id,p])=>{
      if(alive.includes(id)&&+p>0)tally[id]=(tally[id]||0)+(+p);
    });

    const sorted=Object.entries(tally).sort((a,b)=>b[1]-a[1]);
    let bootedUid="",verdictTitle="",verdictSub="";
    if(!sorted.length||(skipCount>=sorted[0][1])){
      verdictTitle="NO ELIMINATION TODAY";
      verdictSub="The Town voted to skip or couldn't reach a majority ("+skipCount+" skip votes).";
    }else if(sorted.length>1&&sorted[0][1]===sorted[1][1]){
      verdictTitle="HUNG JURY — TIE VOTE!";
      verdictSub="Top suspects tied at "+sorted[0][1]+" votes each. Nobody was voted out!";
    }else{
      bootedUid=sorted[0][0];
      const bRole=allRoles[bootedUid]?.role||"citizen";
      alive=alive.filter(x=>x!==bootedUid);
      deadInfo[bootedUid]={day:+st.dayNum||1,role:bRole,cause:"Voted out at Day "+st.dayNum+" Trial"};
      verdictTitle=mafName(bootedUid)+" WAS VOTED OUT!";
      verdictSub="Their secret dossier revealed they were: "+MAF_ROLE_META[bRole].ico+" "+MAF_ROLE_META[bRole].name+"!";
    }

    let win=null;
    if(bootedUid&&allRoles[bootedUid]?.role==="jester"){
      win={team:"jester",title:"🤡 JESTER CHAOS VICTORY!",sub:mafName(bootedUid)+" tricked the entire Town into voting them out!"};
    }else{
      win=mafCheckVictory(alive,allRoles);
    }
    const pubRoles=win?Object.fromEntries(Object.entries(allRoles).map(([k,v])=>[k,v.role])):null;

    await update(mafR("impState"),{
      phase:win?"finished":"trial",
      aliveUids:alive,deadInfo,
      trialResult:{bootedUid,bootedRole:bootedUid?(allRoles[bootedUid]?.role||"citizen"):"",title:verdictTitle,sub:verdictSub,tally,skipCount,votes:dVotes},
      winner:win||null,allRolesReveal:pubRoles
    });
  }finally{mafHostBusy=false}
}

// ---------- RULES MODAL & RENDERER ----------
function mafRulesModalHtml(){
  if(typeof H.chifLang!=="undefined"&&H.chifLang==="fa"){
    return '<div class="idg-modal" data-maf="rules-close" data-i18n-skip="1"><div class="idg-modal-box" style="background:#120d14;border:1.5px solid #dc262688">'
      +'<div class="row"><h2 style="color:#f5c85b">🎩 آموزش بازی مافیا</h2><button type="button" class="chip" data-maf="rules-close">بستن</button></div>'
      +'<p class="idg-small" style="color:#e4d6dc;line-height:1.6;margin:8px 0">مافیا یک بازی معمایی و هیجان‌انگیز است. هر بازیکن روی گوشی خودش بازی می‌کند و <b>سیستم ضدتقلب</b> ما باعث می‌شود هیچ‌کس از روی حرکت دست بقیه نفهمد مافیا کیست!</p>'
      +'<div class="dx-rules-grid">'
      +'<div class="dx-rule-step" style="background:#1c1218;border-color:#52222c"><span class="dx-rule-num" style="background:#ef4444;color:#fff">💓</span><div><b>تست بیداری اجباری در شب</b><div class="idg-small" style="color:#d4c8d0;margin-top:3px">هر ۶ ثانیه در طول شب، روی گوشی همه دکمه <b>بیدارم!</b> ظاهر می‌شود و باید ظرف ۳.۵ ثانیه لمسش کنی تا کسی نتواند به بغل‌دستی‌اش نگاه کند! ۱ بار غفلت = <b>۱ رأی منفی خودکار</b> در دادگاه · ۲ بار غفلت (حالت سخت) = <b>حذف از بازی!</b></div></div></div>'
      +'<div class="dx-rule-step" style="background:#1c1218;border-color:#52222c"><span class="dx-rule-num" style="background:#f5c85b;color:#1a0f00">👁️</span><div><b>صفحه کاملاً مشابه برای همه در شب</b><div class="idg-small" style="color:#d4c8d0;margin-top:3px">شهروندان و دلقک هم دقیقاً همان لیست بازیکنان را در شب می‌بینند و روی مظنون‌ها می‌زنند، پس حرکت انگشت همه کاملاً شبیه هم است و هیچ لو رفتنی در کار نیست!</div></div></div>'
      +'<div class="dx-rule-step" style="background:#1c1218;border-color:#52222c"><span class="dx-rule-num" style="background:#60a5fa;color:#0a1936">🎭</span><div><b>نقش‌های بازی</b><div class="idg-small" style="color:#d4c8d0;margin-top:3px">🎩 <b>مافیا:</b> هر شب یک شهروند را حذف می‌کند · 🩺 <b>دکتر:</b> هر شب یک نفر را نجات می‌دهد · 🔍 <b>کارآگاه:</b> هر شب استعلام یک نفر را می‌گیرد · 🔫 <b>تک‌تیرانداز:</b> یک گلوله در کل بازی دارد · 🤡 <b>دلقک:</b> اگر در دادگاه روز به او رأی خروج بدهند، فوراً برنده می‌شود!</div></div></div>'
      +'</div></div></div>';
  }
  return '<div class="idg-modal" data-maf="rules-close"><div class="idg-modal-box" style="background:#120d14;border:1.5px solid #dc262688">'
    +'<div class="row"><h2 style="color:#f5c85b">🎩 How to Play Mafia</h2><button type="button" class="chip" data-maf="rules-close">Close</button></div>'
    +'<p class="idg-small" style="color:#e4d6dc;line-height:1.5;margin:8px 0">Mafia is a noir game of deception. Every player plays privately on their own phone — and our <b>Anti-Peek System</b> makes it impossible to tell who is Mafia by watching hands!</p>'
    +'<div class="dx-rules-grid">'
    +'<div class="dx-rule-step" style="background:#1c1218;border-color:#52222c"><span class="dx-rule-num" style="background:#ef4444;color:#fff">💓</span><div><b>Mandatory Night Pulse Checks</b><div class="idg-small" style="color:#e2d4da">Every ~6 seconds at Night, EVERY phone flashes a <b>STAY AWAKE</b> Pulse Check! Keep your eyes glued to your screen and tap within 3.5s. Miss 1 = <b>+1 Auto-Vote</b> against you at Trial. Miss 2 (Strict Mode) = <b>Eliminated by the Shadows!</b></div></div></div>'
    +'<div class="dx-rule-step" style="background:#1c1218;border-color:#52222c"><span class="dx-rule-num" style="background:#f5c85b;color:#1a0f00">👁️</span><div><b>Equal-Activity Night Watch</b><div class="idg-small" style="color:#e2d4da">Citizens &amp; Jester see the exact same dark player grid and tap suspects to check alibis, so EVERYONE’s fingers move the same way — zero tells!</div></div></div>'
    +'<div class="dx-rule-step" style="background:#1c1218;border-color:#52222c"><span class="dx-rule-num" style="background:#60a5fa;color:#0a1936">🎭</span><div><b>Roles</b><div class="idg-small" style="color:#e2d4da"><b>🎩 Mafia</b> eliminate 1 player nightly · <b>🩺 Doctor</b> shields 1 player · <b>🔍 Detective</b> secretly investigates 1 player · <b>🔫 Vigilante</b> has 1 bullet · <b>🤡 Jester</b> wins instantly if voted out!</div></div></div>'
    +'</div></div></div>';
}

function mafMount(body){
  const key="maf:"+mafScreen+(mafRoom?(":"+(mafState.phase||"")+":"+(mafState.dayNum||0)):"");
  renderToApp(key,
    '<div class="row b-page-head"><button type="button" class="ib" data-maf="back" aria-label="Back">‹</button><h2 style="white-space:nowrap">🎩 Mafia</h2><span style="flex:1"></span>'
    +'<button type="button" class="chip" data-maf="rules-open" style="padding:7px 11px;font-size:13px;white-space:nowrap;flex:none">? Rules</button>'
    +'<button type="button" class="chip" data-maf="home" style="white-space:nowrap;flex:none">Home</button></div>'
    +'<div class="b-flow">'
    +(mafErr?'<div class="idg-error">'+bgEsc(mafErr)+'</div>':'')
    +body
    +'</div>'
    +(mafRulesOpen?mafRulesModalHtml():"")
    +'<p class="idg-small" style="text-align:center;margin-top:14px">CHIFCHAF · Mafia Noir · '+BUILD+'</p>'
  );
}

function mafRender(){
  if(!mafScreen)return;

  if(mafScreen==="start"){
    const artThumb=window.CHIF_ART&&window.CHIF_ART.isReady("mafia")
      ?('<div class="maf-hero-thumb">'+window.CHIF_ART.imgHtml("mafia","","Mafia")+'</div>')
      :'<div class="maf-hero-thumb" style="display:grid;place-items:center;font-size:36px">🎩</div>';
    mafMount(
      '<div class="maf-hero">'+artThumb+'<div class="maf-hero-copy"><small>NOIR DEDUCTION · ANTI-PEEK PULSE</small><b>MAFIA</b><p>Mafia, Doctor, Detective, Vigilante &amp; Jester. Everyone taps Night Watch dossiers + mandatory Stay-Awake Pulse Checks so nobody can peek!</p></div></div>'
      +'<button type="button" class="maf-btn-crimson" data-maf="hostform">🎩 Host Mafia Room (4–14 Players)</button>'
      +'<button type="button" class="btn ghost" style="margin:2px 0;border:1.5px solid #f5c85b55;color:#f5c85b" data-maf="joinform">Join Mafia Room with Code</button>'
      +'<button type="button" class="btn ghost" style="margin:2px 0" data-maf="rules-open">📖 Read Roles &amp; Anti-Peek Pulse Rules</button>'
    );
    return;
  }

  if(mafScreen==="create"||mafScreen==="join"){
    const isCreate=mafScreen==="create";
    mafMount(
      '<div class="idg-entry-hero" style="background:linear-gradient(145deg,#3b0a14,#120b12);border-color:#ef444466"><span style="color:#f5c85b">'+(isCreate?'HOST MAFIA NOIR':'JOIN MAFIA NOIR')+'</span><b>'+(isCreate?'Open the Syndicate Room':'Enter the room code')+'</b><p>'+(isCreate?'Create a live room for 4–14 phones with full role customisation &amp; Anti-Peek Pulse Checks.':'Enter the 7-character code shown on the host’s phone.')+'</p></div>'
      +profileFieldHtml()
      +(isCreate?'':'<div class="sec idg-code-entry"><h3>Room code</h3><input id="maf-code" maxlength="7" autocomplete="off" autocapitalize="characters" value="'+bgEsc(mafJoinCode)+'" placeholder="7-character code"></div>')
      +'<button type="button" class="maf-btn-crimson" data-maf="'+(isCreate?'make':'join')+'" '+(mafBusy?'disabled':'')+'>'+(mafBusy?(isCreate?'Creating room…':'Joining room…'):(isCreate?'Create Mafia Room':'Join Room'))+'</button>'
    );
    return;
  }

  if(mafScreen==="lobby"&&mafRoom){
    const ids=mafIds();
    const mc=mafMeta.mafiaCount||"auto";
    const ns=+mafMeta.nightSec||28;
    const pm=mafMeta.pulseMode||"strict";
    const plHtml=ids.map(id=>{
      const pl=mafPlayers[id]||{};
      const av=pl.photo?'<img class="idg-avatar" style="width:40px;height:40px;border-radius:10px" src="'+bgEsc(pl.photo)+'" alt="">':'<div class="idg-avatar" style="width:40px;height:40px;border-radius:10px;display:grid;place-items:center;background:#7f1d1d;color:#f5c85b;font-weight:950">'+bgEsc((pl.name||"P")[0].toUpperCase())+'</div>';
      return '<div class="idg-player" style="background:#16111a;border-color:#3a222b">'+av+'<b>'+bgEsc(pl.name||"Citizen")+(id===mafMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b></div>';
    }).join("");

    const setHtml=mafHost?(
      '<div class="sec" style="background:#140e17;border-color:#52222c"><h3>Mafia Count &amp; Special Roles</h3><div class="chips">'
      +[["auto","Auto"],["1","1 Mafia"],["2","2 Mafia"],["3","3 Mafia"]].map(([v,l])=>'<button type="button" class="chip '+(mc===v?'on':'')+'" data-maf="set-mc" data-v="'+v+'">'+l+'</button>').join("")
      +'</div><div class="chips" style="margin-top:8px">'
      +'<button type="button" class="chip '+(mafMeta.hasDoctor!==false?'on':'')+'" data-maf="tog" data-k="hasDoctor">🩺 Doctor</button>'
      +'<button type="button" class="chip '+(mafMeta.hasDetective!==false?'on':'')+'" data-maf="tog" data-k="hasDetective">🔍 Detective</button>'
      +'<button type="button" class="chip '+(mafMeta.hasVigilante?'on':'')+'" data-maf="tog" data-k="hasVigilante">🔫 Vigilante</button>'
      +'<button type="button" class="chip '+(mafMeta.hasJester?'on':'')+'" data-maf="tog" data-k="hasJester">🤡 Jester</button>'
      +'</div></div>'
      +'<div class="sec" style="background:#140e17;border-color:#52222c"><h3>Night Timer &amp; Anti-Peek Pulse Punishment</h3><div class="chips">'
      +[25,35,45].map(s=>'<button type="button" class="chip '+(ns===s?'on':'')+'" data-maf="set-ns" data-v="'+s+'">🌙 '+s+'s Night</button>').join("")
      +'</div><div class="chips" style="margin-top:8px">'
      +'<button type="button" class="chip '+(pm==="strict"?'on':'')+'" data-maf="set-pm" data-v="strict">💀 Strict (2 Misses = Eliminated)</button>'
      +'<button type="button" class="chip '+(pm==="soft"?'on':'')+'" data-maf="set-pm" data-v="soft">⚠️ Soft (+1 Auto-Vote / Miss)</button>'
      +'</div></div>'
    ):('<div class="sec" style="background:#140e17;border-color:#52222c"><h3>Room Settings</h3><p class="idg-small" style="margin:0;color:#e4d6dc;line-height:1.5">🎩 Mafia: <b>'+mc.toUpperCase()+'</b> · 🌙 Night: <b>'+ns+'s</b><br>💓 Pulse Check: <b>'+(pm==="strict"?"Strict (2 Misses = Eliminated)":"Soft (+1 Vote per Miss)")+'</b></p></div>');

    mafMount(
      '<div class="idg-intro" style="background:linear-gradient(145deg,#450a14,#120b12);border:1.5px solid #f5c85b66"><p style="margin:0;text-align:center;color:#f5c85b">ROOM CODE</p><div class="idg-code" style="background:#09080d;border-color:#dc262688;color:#fff;text-shadow:none">'+bgEsc(mafRoom)+'</div><p style="text-align:center;color:#e4d6dc">Mafia Noir · Share with 4–14 players</p></div>'
      +'<div class="sec" style="background:#140e17;border-color:#52222c"><h3>Citizens Seated · '+ids.length+'/14</h3>'+plHtml+'</div>'
      +setHtml
      +(mafHost
        ?'<button type="button" class="maf-btn-crimson" data-maf="start" '+(ids.length<4?'disabled':'')+'>'+(ids.length<4?'Need 4+ Players ('+ids.length+'/4)':'🎩 Deal Secret Roles & Begin')+'</button>'
        :'<div class="cah-wait-box">Waiting for '+bgEsc(mafName(mafMeta.hostUid))+' to assign secret dossiers…</div>')
      +'<button type="button" class="btn ghost" data-maf="leave">'+(mafHost?'Close Room':'Leave Room')+'</button>'
    );
    return;
  }

  if(mafScreen==="game"&&mafRoom){
    const st=mafState||{};
    const order=Array.isArray(st.order)?st.order:mafIds();
    const alive=Array.isArray(st.aliveUids)?st.aliveUids:[];
    const isAlive=alive.includes(H.uid);
    const deadInfo=st.deadInfo||{};
    const rKey=mafMyRole?.role||"citizen";
    const rm=MAF_ROLE_META[rKey]||MAF_ROLE_META.citizen;

    // 1. ROLE REVEAL PHASE
    if(st.phase==="role"){
      const myReady=Boolean(mafSeen[H.uid]);
      const readyCnt=order.filter(id=>Boolean(mafSeen[id])).length;
      const peers=(mafMyRole?.mafiaPeers||[]).filter(id=>id!==H.uid).map(id=>mafName(id));
      mafMount('<div class="maf-arena">'
        +'<div class="maf-hud"><span class="maf-phase-pill">📂 CONFIDENTIAL DOSSIER</span><span class="maf-clock">'+readyCnt+'/'+order.length+' Ready</span></div>'
        +'<div class="maf-hold-card'+(mafHoldReveal?' holding':'')+'" id="maf-hold-box">'
          +'<div class="maf-hc"><div style="font-size:48px">🕵️‍♂️</div><b style="font-size:20px;color:#f5c85b">TAP &amp; HOLD TO VIEW ROLE</b><small class="idg-small">Release immediately so nobody beside you sees!</small></div>'
          +'<div class="maf-hr"><div style="font-size:52px">'+rm.ico+'</div><span class="maf-role-badge '+rm.cls+'" style="font-size:13px;padding:5px 14px">'+rm.name+'</span><p style="font-size:14px;color:#f5eef2;max-width:30ch;margin:4px 0 0;line-height:1.4">'+bgEsc(rm.desc)+'</p>'
          +(rKey==="mafia"?('<div style="margin-top:6px;padding:6px 12px;border-radius:10px;background:#7f1d1d;border:1px solid #ef4444;font-size:12.5px;font-weight:850;color:#fecaca">'+(peers.length?'🤝 Syndicate Partners: '+bgEsc(peers.join(", ")):'You are the sole Mafia Boss!')+'</div>'):'')
          +'</div>'
        +'</div>'
        +(myReady
          ?'<div class="cah-wait-box">✅ Dossier memorized! Waiting for everyone else ('+readyCnt+'/'+order.length+')…</div>'
          :'<button type="button" class="maf-btn-gold" data-maf="role-ready">✓ I’ve Memorized My Role — Ready for Night 1</button>')
        +(mafHost?'<button type="button" class="btn ghost" style="margin:0" data-maf="force-night">Force Start Night 1 →</button>':'')
        +'</div>');
      return;
    }

    // 2. NIGHT PHASE (IDENTICAL GRID + MANDATORY STAY-AWAKE PULSE CHECK!)
    if(st.phase==="night"){
      const rem=Math.max(0,Math.ceil(((+st.nightEndsAt||Date.now())-Date.now())/1000));
      const myStrikes=(+st.pulseStrikes?.[H.uid]||0)+mafPulseMissedLocal;
      const isPowerRole=isAlive&&(rKey==="mafia"||rKey==="doctor"||rKey==="detective"||(rKey==="vigilante"&&(+mafMyRole?.vigShots||0)>0));

      let roleTaskTitle="👁️ NIGHT WATCH — CHECK ALIBIS";
      let roleTaskSub="Tap 2+ players below to log suspects & keep your hands moving so Mafia can’t tell who has power roles!";
      if(!isAlive){
        roleTaskTitle="👻 GHOST SPECTATOR";
        roleTaskSub="You were eliminated! Stay silent and keep looking at your phone until Dawn.";
      }else if(rKey==="mafia"){
        roleTaskTitle="🎩 SYNDICATE HIT — CHOOSE TARGET";
        roleTaskSub="Tap a citizen to vote for tonight’s hit (fellow Mafia see your crosshair live).";
      }else if(rKey==="doctor"){
        roleTaskTitle="🩺 MEDICAL SHIELD — PROTECT 1 PLAYER";
        roleTaskSub="Tap 1 player to shield from tonight’s Mafia hit.";
      }else if(rKey==="detective"){
        roleTaskTitle="🔍 CONFIDENTIAL INVESTIGATION";
        roleTaskSub="Tap 1 player to run a background check — results arrive privately at Dawn.";
      }else if(rKey==="vigilante"&&(+mafMyRole?.vigShots||0)>0){
        roleTaskTitle="🔫 VIGILANTE (1 BULLET LEFT)";
        roleTaskSub="Toggle ARMED to fire tonight, or leave Safety ON and tap suspects for cover!";
      }

      // Mandatory Pulse Check Widget (ALWAYS visible to alive players!)
      let pulseHtml="";
      if(isAlive){
        if(mafPulseActive){
          const leftS=Math.max(0,(mafPulseActive.expireAt-Date.now())/1000).toFixed(1);
          const pct=Math.max(0,Math.min(100,((mafPulseActive.expireAt-Date.now())/(mafPulseActive.expireAt-mafPulseActive.startAt))*100));
          pulseHtml='<div class="maf-pulse-card active">'
            +'<div style="display:flex;justify-content:space-between;align-items:center;font-weight:1000;font-size:13px;color:#fde047"><span>💓 PULSE CHECK! EYES ON PHONE!</span><span id="maf-psec">'+leftS+'s</span></div>'
            +'<div class="maf-pulse-bar"><i id="maf-pbar" style="width:'+pct+'%"></i></div>'
            +'<button type="button" class="maf-pulse-btn" data-maf="pulse-tap">💓 I’M LOOKING — TAP NOW!</button>'
            +'</div>';
        }else{
          pulseHtml='<div class="maf-pulse-card">'
            +'<div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:850;color:#e4d6dc"><span>💓 Anti-Peek Pulse Active · Stay on screen!</span><span style="color:'+(myStrikes?'#ef4444':'#4ade80')+'">'+(myStrikes?'⚠️ '+myStrikes+' Miss'+(myStrikes===1?'':'es'):'✓ '+mafPulsePassedLocal+' Passed')+'</span></div>'
            +'</div>';
        }
      }

      // Identical 2-col Dossier Grid for ALL alive players!
      const mafiaHits=rKey==="mafia"?(mafMyRole?.mafiaLiveHits||{}):{};
      const pGridHtml='<div class="maf-pgrid">'+order.map(id=>{
        const pl=mafPlayers[id]||{};
        const aliveP=alive.includes(id);
        const av=pl.photo?'<img src="'+bgEsc(pl.photo)+'" alt="">':bgEsc((pl.name||"P")[0].toUpperCase());
        const isSel=isPowerRole?(mafNightSel===id):mafCoverTaps.includes(id);
        const peerVotes=rKey==="mafia"?Object.entries(mafiaHits).filter(([,t])=>t===id).map(([mId])=>mafName(mId)):[];
        const docBlocked=rKey==="doctor"&&alive.length>2&&mafMyRole?.lastDocSave===id;
        const canTap=isAlive&&aliveP&&!(rKey==="mafia"&&id===H.uid)&&!docBlocked;
        return '<button type="button" class="maf-pcard'+(isSel?' sel':'')+(!aliveP?' dead':'')+'" '+(canTap?'data-maf="night-pick" data-v="'+id+'"':'disabled')+'>'
          +(peerVotes.length?'<span class="maf-tag-chip hit">🎯 '+peerVotes.length+'</span>':(isSel?'<span class="maf-tag-chip">✓</span>':''))
          +'<div class="maf-pav">'+av+'</div>'
          +'<div class="maf-pinfo"><b>'+bgEsc(mafName(id))+(id===H.uid?' (You)':'')+'</b><small>'+(!aliveP?'💀 Eliminated':(docBlocked?'Saved last night':(peerVotes.length?'Mafia: '+bgEsc(peerVotes.join(", ")):(isSel?'Selected':'Tap to check'))))+'</small></div>'
          +'</button>';
      }).join("")+'</div>';

      const vigBar=(isAlive&&rKey==="vigilante"&&(+mafMyRole?.vigShots||0)>0)?('<button type="button" class="chip '+(mafVigArmed?'on':'')+'" style="width:100%;padding:10px;text-align:center" data-maf="vig-toggle">'+(mafVigArmed?'🔫 SAFETY OFF — WILL SHOOT SELECTED TARGET!':'🛡️ Safety ON — Tap here to arm your 1 bullet')+'</button>'):'';

      mafMount('<div class="maf-arena">'
        +'<div class="maf-hud"><span class="maf-phase-pill">🌙 NIGHT '+st.dayNum+'</span><span class="maf-clock'+(rem<=6?' crit':'')+'" id="maf-night-clk">'+rem+'s</span></div>'
        +'<div class="maf-role-strip"><div><b>'+roleTaskTitle+'</b><small>'+roleTaskSub+'</small></div><span class="maf-role-badge '+rm.cls+'">'+rm.ico+' '+rm.name+'</span></div>'
        +pulseHtml
        +vigBar
        +pGridHtml
        +(isAlive?'<button type="button" class="'+(mafMyLocked?'btn ghost':'maf-btn-crimson')+'" style="margin:0" data-maf="night-lock">'+(mafMyLocked?'✓ Action Logged — Keep Watching for Pulse Checks!':'🔒 Lock Night Action (Timer Runs Full Night)')+'</button>':'')
        +'</div>');
      return;
    }

    // 3. DAWN NEWSPAPER REVEAL
    if(st.phase==="dawn"&&st.dawnNews){
      const dn=st.dawnNews;
      const detReps=rKey==="detective"&&Array.isArray(mafMyRole?.detReports)?mafMyRole.detReports:[];
      const latestRep=detReps.find(r=>+r.night===+st.dayNum);
      const detHtml=latestRep?('<div class="maf-det-dossier'+(latestRep.isMafia?' bad':'')+'">'
        +'<small style="display:block;font-size:10px;font-weight:950;letter-spacing:1.6px">🔍 PRIVATE DETECTIVE DOSSIER (ONLY YOU SEE THIS)</small>'
        +'<b style="display:block;font-size:18px;margin-top:4px">'+bgEsc(latestRep.targetName)+' IS '+(latestRep.isMafia?'🚨 MAFIA!':'✅ INNOCENT')+'</b>'
        +'</div>'):'';
      mafMount('<div class="maf-arena is-day">'
        +'<div class="maf-hud"><span class="maf-phase-pill day">🌅 DAWN · DAY '+st.dayNum+'</span><span class="maf-clock">'+alive.length+' Alive</span></div>'
        +'<div class="maf-paper">'
          +'<div class="maf-paper-mast"><small>MORNING SPECIAL EDITION · DAY '+st.dayNum+'</small><b>THE DAILY CHIFCHAF</b></div>'
          +'<div class="maf-paper-headline'+(dn.safe?' safe':'')+'">'+bgEsc(dn.title)+'</div>'
          +'<div class="maf-paper-body">'+bgEsc(dn.body)+'</div>'
          +(Array.isArray(dn.pulseAlerts)&&dn.pulseAlerts.length?dn.pulseAlerts.map(a=>'<div class="maf-paper-alert">'+bgEsc(a)+'</div>').join(""):'')
        +'</div>'
        +detHtml
        +(mafHost
          ?'<button type="button" class="maf-btn-gold" data-maf="to-day">⚖️ Open Day Discussion &amp; Trial Voting →</button>'
          :'<div class="cah-wait-box">Discuss what happened! Waiting for host to open Trial Voting…</div>')
        +'</div>');
      return;
    }

    // 4. DAY DISCUSSION & TRIAL VOTING
    if(st.phase==="day"){
      const myVoted=mafDayVotes[H.uid]?.target||"";
      const votedCnt=alive.filter(id=>Boolean(mafDayVotes[id]?.target)).length;
      const pens=st.dayPenalties||{};
      const detReps=rKey==="detective"&&Array.isArray(mafMyRole?.detReports)?mafMyRole.detReports:[];

      const vGrid='<div class="maf-pgrid">'+alive.map(id=>{
        const pl=mafPlayers[id]||{};
        const av=pl.photo?'<img src="'+bgEsc(pl.photo)+'" alt="">':bgEsc((pl.name||"P")[0].toUpperCase());
        const sel=myVoted?(myVoted===id):(mafDayVoteSel===id);
        const pen=+pens[id]||0;
        const canV=isAlive&&!myVoted&&id!==H.uid;
        return '<button type="button" class="maf-pcard'+(sel?' sel':'')+'" '+(canV?'data-maf="day-pick" data-v="'+id+'"':'disabled')+'>'
          +(pen?'<span class="maf-tag-chip warn">⚠️ +'+pen+' Peek</span>':'')
          +'<div class="maf-pav">'+av+'</div>'
          +'<div class="maf-pinfo"><b>'+bgEsc(mafName(id))+(id===H.uid?' (You)':'')+'</b><small>'+(sel?'⚖️ Accused':'Alive')+'</small></div>'
          +'</button>';
      }).join("")+'</div>';

      const detNote=detReps.length?('<div class="maf-det-dossier" style="text-align:left;font-size:12px"><b style="display:block;margin-bottom:3px">🔍 Your Private Detective Notes:</b>'+detReps.map(r=>'Night '+r.night+': <b>'+bgEsc(r.targetName)+'</b> → '+(r.isMafia?'🚨 MAFIA':'✅ Innocent')).join('<br>')+'</div>'):'';

      mafMount('<div class="maf-arena is-day">'
        +'<div class="maf-hud"><span class="maf-phase-pill day">⚖️ DAY '+st.dayNum+' TRIAL</span><span class="maf-clock">'+votedCnt+'/'+alive.length+' Voted</span></div>'
        +detNote
        +'<div style="text-align:center;font-size:13px;font-weight:800;color:#f5eef2">'+(isAlive?(myVoted?'✅ Trial vote cast! Waiting for the rest of the Town…':'Debate face-to-face! Select a suspect to eliminate or Skip Trial.'):'👻 You are eliminated — watch the Town debate!')+'</div>'
        +vGrid
        +(isAlive&&!myVoted?(
          '<div class="ind-act-2col">'
          +'<button type="button" class="maf-btn-crimson" data-maf="day-lock" '+(mafDayVoteSel?'':'disabled')+'>'+(mafDayVoteSel?'⚖️ Vote '+bgEsc(mafName(mafDayVoteSel)):'Pick Suspect')+'</button>'
          +'<button type="button" class="btn ghost" style="margin:0" data-maf="day-skip">Skip Trial</button>'
          +'</div>'
        ):'')
        +(mafHost?'<button type="button" class="maf-btn-gold" data-maf="close-polls">🔨 Close Polls &amp; Read Verdict ('+votedCnt+'/'+alive.length+')</button>':'')
        +'</div>');
      return;
    }

    // 5. TRIAL VERDICT
    if(st.phase==="trial"&&st.trialResult){
      const tr=st.trialResult;
      const tallyRows=Object.entries(tr.tally||{}).sort((a,b)=>b[1]-a[1]).map(([id,cnt])=>'<div class="idg-score-row" style="background:#18121e;border:1px solid #3f3048"><b>'+bgEsc(mafName(id))+'</b><span class="idg-score-num" style="color:#f5c85b">'+cnt+'</span></div>').join("");
      mafMount('<div class="maf-arena is-day">'
        +'<div class="maf-hud"><span class="maf-phase-pill day">🔨 TRIAL VERDICT</span><span class="maf-clock">'+alive.length+' Alive</span></div>'
        +'<div class="maf-paper">'
          +'<div class="maf-paper-mast"><small>TOWN HALL VERDICT · DAY '+st.dayNum+'</small><b>THE DAILY CHIFCHAF</b></div>'
          +'<div class="maf-paper-headline'+(tr.bootedUid?'':' safe')+'">'+bgEsc(tr.title)+'</div>'
          +'<div class="maf-paper-body">'+bgEsc(tr.sub)+'</div>'
        +'</div>'
        +(tallyRows?'<div>'+tallyRows+'</div>':'')
        +(mafHost
          ?'<button type="button" class="maf-btn-crimson" data-maf="next-night">🌙 Darkness Falls — Begin Night '+(+st.dayNum+1)+'</button>'
          :'<div class="cah-wait-box">Waiting for host to begin Night '+(+st.dayNum+1)+'…</div>')
        +'</div>');
      return;
    }

    // 6. GAME OVER
    if(st.phase==="finished"&&st.winner){
      const w=st.winner;
      const rolesRev=st.allRolesReveal||{};
      const strikes=st.pulseStrikes||{};
      const rosterHtml=order.map(id=>{
        const rk=rolesRev[id]||"citizen",meta=MAF_ROLE_META[rk]||MAF_ROLE_META.citizen;
        const stCnt=+strikes[id]||0;
        const aliveP=alive.includes(id);
        return '<div class="idg-score-row" style="background:#17121e;border:1px solid '+(rk==="mafia"?'#ef444466':'#3a2e45')+'">'
          +'<div><b>'+bgEsc(mafName(id))+(aliveP?'':' 💀')+'</b><div class="idg-small">'+(stCnt?'🚨 '+stCnt+' Pulse Miss'+(stCnt===1?'':'es'):(aliveP?'Survived':'Eliminated'))+'</div></div>'
          +'<span class="maf-role-badge '+meta.cls+'" style="margin-left:auto">'+meta.ico+' '+meta.name+'</span></div>';
      }).join("");
      mafMount('<div class="maf-arena">'
        +'<div style="text-align:center;padding:8px 4px"><div style="font-size:52px">'+(w.team==="mafia"?'🎩':w.team==="jester"?'🤡':'🏆')+'</div>'
        +'<div style="font-size:11px;font-weight:950;letter-spacing:2px;color:#f5c85b">GAME OVER</div>'
        +'<h2 style="font-size:28px;color:#fff;font-family:Georgia,serif;margin:4px 0">'+bgEsc(w.title)+'</h2>'
        +'<p class="idg-small" style="color:#e4d6dc;margin:0">'+bgEsc(w.sub)+'</p></div>'
        +'<div>'+rosterHtml+'</div>'
        +(mafHost?'<div class="row"><button type="button" class="maf-btn-crimson" data-maf="start">🎩 Play Again</button><button type="button" class="btn ghost" style="margin:0" data-maf="tolobby">Lobby</button></div>':'<div class="cah-wait-box">Waiting for host to start another Mafia game…</div>')
        +'</div>');
      return;
    }
  }
}

// ---------- MAFIA HOLD-TO-REVEAL & CLICK HANDLERS ----------
document.addEventListener("pointerdown",e=>{
  const box=e.target.closest("#maf-hold-box");
  if(!box)return;
  e.preventDefault();mafHoldReveal=true;box.classList.add("holding");
  window.CHIF_SFX?.play("soft");
},true);
["pointerup","pointercancel","pointerleave"].forEach(ev=>{
  document.addEventListener(ev,()=>{
    if(!mafHoldReveal)return;
    mafHoldReveal=false;
    document.getElementById("maf-hold-box")?.classList.remove("holding");
  },true);
});

CHIF.input.onInput(["#maf-code"],e=>{
  if(e.target&&e.target.id==="maf-code")mafJoinCode=e.target.value.toUpperCase();
},true);

CHIF.input.onClick(["data-maf", "data-mafiahome"],async e=>{
  const homeBtn=e.target.closest("[data-mafiahome]");
  if(homeBtn){e.preventDefault();e.stopImmediatePropagation();mafOpenGame();return}
  const btn=e.target.closest("[data-maf]");
  if(!btn)return;
  const a=btn.dataset.maf;
  if(a==="rules-close"&&btn.classList.contains("idg-modal")&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  mafErr="";
  try{
    if(a==="rules-open"){mafRulesOpen=true;window.CHIF_SFX?.play("modal");mafRender();return}
    if(a==="rules-close"){mafRulesOpen=false;mafRender();return}
    if(a==="home"){
      if(mafRoom&&!(await CHIF.ui.confirm(mafHost?"Close this Mafia room for everyone?":"Leave this Mafia room?")))return;
      if(mafRoom){await mafOnLeave();return}
      mafStopAll();
      if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();else location.reload();
      return;
    }
    if(a==="back"){
      if(mafScreen==="start"){mafStopAll();if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();return}
      if(mafScreen==="create"||mafScreen==="join"){mafScreen="start";mafRender();return}
      if(mafRoom){
        if(!(await CHIF.ui.confirm(mafHost?"Close this Mafia room for everyone?":"Leave this Mafia room?")))return;
        await mafOnLeave();return;
      }
      mafStopAll();if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();return;
    }
    if(a==="hostform"){H.resetInlineProfile();mafScreen="create";mafRender();return}
    if(a==="joinform"){H.resetInlineProfile();mafJoinCode="";mafScreen="join";mafRender();return}
    if(a==="make"){await mafOnCreate();return}
    if(a==="join"){await mafOnJoin();return}
    if(a==="leave"){await mafOnLeave();return}

    // Lobby settings
    if(a==="set-mc"){if(mafHost&&mafRoom)await update(mafR("meta"),{mafiaCount:btn.dataset.v||"auto"});return}
    if(a==="set-ns"){if(mafHost&&mafRoom)await update(mafR("meta"),{nightSec:+btn.dataset.v||28});return}
    if(a==="set-pm"){if(mafHost&&mafRoom)await update(mafR("meta"),{pulseMode:btn.dataset.v==="soft"?"soft":"strict"});return}
    if(a==="tog"){
      if(!mafHost||!mafRoom)return;
      const k=btn.dataset.k;
      if(["hasDoctor","hasDetective","hasVigilante","hasJester"].includes(k)){
        const cur=k==="hasDoctor"||k==="hasDetective"?(mafMeta[k]!==false):Boolean(mafMeta[k]);
        await update(mafR("meta"),{[k]:!cur});
      }
      return;
    }
    if(a==="start"){await mafHostStartMatch();return}
    if(a==="tolobby"){if(mafHost&&mafRoom)await update(mafR("impState"),{phase:"waiting"});return}
    if(a==="role-ready"){if(mafRoom)await set(mafR("impSeen/1/"+H.uid),{ok:true,ts:Date.now()});window.CHIF_SFX?.play("lockIn");return}
    if(a==="force-night"||a==="next-night"){await mafHostBeginNight();return}

    // Night actions (equal activity for everyone + mandatory Pulse Check)
    if(a==="pulse-tap"){
      if(mafPulseActive){
        mafPulseActive.done=true;mafPulseActive=null;mafPulsePassedLocal++;
        window.CHIF_SFX?.play("soft");
        catShowToast("💓 Pulse Verified! Stay sharp…");
        mafWriteMyNightRecord().catch(()=>{});
        mafRender();
      }
      return;
    }
    if(a==="vig-toggle"){mafVigArmed=!mafVigArmed;window.CHIF_SFX?.play("soft");mafWriteMyNightRecord().catch(()=>{});mafRender();return}
    if(a==="night-pick"){
      const tid=btn.dataset.v;if(!tid)return;
      const rKey=mafMyRole?.role||"citizen";
      const isPower=rKey==="mafia"||rKey==="doctor"||rKey==="detective"||(rKey==="vigilante"&&(+mafMyRole?.vigShots||0)>0);
      if(isPower){
        mafNightSel=mafNightSel===tid?"":tid;
      }else{
        const i=mafCoverTaps.indexOf(tid);
        if(i>=0)mafCoverTaps.splice(i,1);
        else{mafCoverTaps.push(tid);if(mafCoverTaps.length>3)mafCoverTaps.shift();}
      }
      window.CHIF_SFX?.play("soft");
      mafWriteMyNightRecord().catch(()=>{});
      mafRender();return;
    }
    if(a==="night-lock"){
      mafMyLocked=true;window.CHIF_SFX?.play("lockIn");
      await mafWriteMyNightRecord();
      mafRender();return;
    }

    // Dawn & Day Trial actions
    if(a==="to-day"){if(mafHost&&mafRoom)await update(mafR("impState"),{phase:"day"});return}
    if(a==="day-pick"){mafDayVoteSel=btn.dataset.v||"";window.CHIF_SFX?.play("soft");mafRender();return}
    if(a==="day-lock"){
      if(!mafRoom||!mafDayVoteSel)return;
      await set(mafR("impVotes/d"+(+mafState.dayNum||1)+"/"+H.uid),{target:mafDayVoteSel,ts:Date.now()});
      window.CHIF_SFX?.play("lockIn");return;
    }
    if(a==="day-skip"){
      if(!mafRoom)return;
      await set(mafR("impVotes/d"+(+mafState.dayNum||1)+"/"+H.uid),{target:"__SKIP__",ts:Date.now()});
      window.CHIF_SFX?.play("lockIn");return;
    }
    if(a==="close-polls"){await mafHostResolveTrial();return}
  }catch(err){
    mafErr=err?.message||String(err);
    mafRender();
  }
},true);




  return {
    id: "mafia",
    kind: "maf",
    title: "Mafia",
    open: mafOpenGame,
    onSync: async (code, isHost) => { mafRoom = code; mafHost = isHost; return mafOnSync(code, isHost); },
    stopAll: mafStopAll,
    render: mafRender,
    getScreen: () => mafScreen,
    getRoom: () => mafRoom,
    isHost: () => mafHost,
    setError: (msg) => { mafErr = msg; mafRender(); },
    retrySync: () => { if(mafRoom && mafSyncErr){ mafSyncErr = false; mafOnSync(mafRoom, mafHost); return true; } return false; },
    extractTournamentResult: (ctx, h) => {
      if(mafRoom && mafOnState?.phase === "finished"){
        const sp = Object.keys(mafOnPlayers || {}).map(id => {
          const r = mafOnState.allRolesReveal?.[id] || "", isMaf = r === "mafia";
          const won = (mafOnState.winner === "mafia" && isMaf) || (mafOnState.winner === "town" && !isMaf) || (mafOnState.winner === "jester" && r === "jester");
          const alive = !(mafOnState.dead && mafOnState.dead[id]);
          return { name: mafOnPlayers[id]?.name || "Player", score: (won ? 10 : 0) + (alive ? 2 : 0) };
        }).sort((a, b) => b.score - a.score);
        return h.scoreRes("maf:" + mafRoom + ":" + (mafOnState.day || 1), sp);
      }
      return null;
    }
  };

}
