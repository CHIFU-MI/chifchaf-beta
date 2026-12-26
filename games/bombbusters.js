/* ============================================================================
   CHIFCHAF Lazy Game Module — bombbusters (Phase 10 · v238)
   Loaded on demand via CHIF.loader.load('bombbusters')
   ============================================================================ */
export function initGame(H){
  const CHIF = window.CHIF;
  const {
    db, ref, get, set, update, remove, onValue, BUILD, app,
    bgEsc, bgRecordWin, cahStopAll, catShowToast, cgStop,
    chifActivePlayersMap, chifApplyGameModeClasses, chifAwardMatchCoins,
    chifGmFabHtml, chifGmRenderMenuModal, chifIsPermErr, chifIsTvDevice,
    chifQrLobbyCardHtml, chifSetGameOrient, chifSmartDirectJoin,
    chifStatsTrackRoom, chifUidJitterMs, clearSession, ekStopAll, fsExit,
    getProfile, indStopAll, profileFieldHtml, queueDraw, renderToApp,
    rkAutoRecordNamedWinner, rkOpenModal, rkRowsFor, saveSession,
    stopPresence, trackPresence, tvGroupSeats, tvLiveToggleBtnHtml,
    tvLobbyControlsHtml, tvResolveSides
  } = H;

// ============================================================================
// v198: BOMB BUSTERS — CO-OP WIRE DEFUSAL ENGINE (8 MISSIONS · AI · ONLINE)
// ============================================================================
const BB_PROG_KEY="chif_bb_progress_v1";
const BB_MISSIONS=[
  {id:1,name:"Training Fuse",badge:"EASY",maxVal:6,yCount:0,yPool:0,rCount:0,rPool:0,detMax:5,eqCount:2,desc:"Blue wires 1–6 only. Learn strict ascending racks & duo cuts!"},
  {id:2,name:"Yellow Circuit",badge:"ROOKIE",maxVal:8,yCount:2,yPool:2,rCount:0,rPool:0,detMax:5,eqCount:2,desc:"Blue 1–8 + 2 known Yellow wires (X.1). Match Yellow with Yellow!"},
  {id:3,name:"First Red Wire",badge:"CLASSIC",maxVal:10,yCount:2,yPool:2,rCount:1,rPool:1,detMax:5,eqCount:3,desc:"Blue 1–10 + 2 Yellows + 1 known Red wire (X.5). NEVER cut Red!"},
  {id:4,name:"Shaky Hands",badge:"TACTICAL",maxVal:10,yCount:2,yPool:3,rCount:1,rPool:2,detMax:4,eqCount:3,desc:"Hidden pools: 2 of 3 Yellows & 1 of 2 Reds are live!"},
  {id:5,name:"High Voltage",badge:"HARD",maxVal:12,yCount:2,yPool:2,rCount:2,rPool:3,detMax:4,eqCount:3,desc:"Full 1–12 Blue deck! 2 known Yellows + 2 of 3 Red wires."},
  {id:6,name:"Yellow Surge",badge:"EXPERT",maxVal:12,yCount:4,yPool:5,rCount:1,rPool:3,detMax:4,eqCount:4,desc:"4 of 5 Yellows flood the stands + 1 hidden Red among 3 suspects."},
  {id:7,name:"Red Alert",badge:"VETERAN",maxVal:12,yCount:2,yPool:4,rCount:3,rPool:4,detMax:4,eqCount:4,desc:"3 of 4 Red wires live across the team. One slip ends it all!"},
  {id:8,name:"Master Sapper",badge:"LEGEND",maxVal:12,yCount:4,yPool:5,rCount:3,rPool:5,detMax:3,eqCount:4,desc:"Tight 3-step Detonator, 4 of 5 Yellows & 3 of 5 Reds. Pure mastery!"}
];

const BB_EQUIP_DEF=[
  {id:"double",ico:"×2",name:"Double Detector",short:"Pick 2 slots",desc:"Pick TWO wires on the same teammate — if either matches, snip it safely with no penalty!"},
  {id:"stabilizer",ico:"🛡️",name:"Stabilizer",short:"Block boom",desc:"Arms a surge shield for this turn: a wrong cut won't tick the Detonator and Red won't explode!"},
  {id:"rewinder",ico:"⏪",name:"Rewinder",short:"Dial -1",desc:"Immediately rewind the Detonator Dial back by 1 step (cools down danger)!"},
  {id:"postit",ico:"📌",name:"Post-It",short:"Pin Blue",desc:"Reveal & pin a public Info Token on any one of your uncut Blue wires right now."},
  {id:"radar",ico:"📡",name:"Wire Radar",short:"Scan rack",desc:"Scan a teammate's rack for a Blue number — reveals how many uncut copies they hold!"},
  {id:"coffee",ico:"☕",name:"Coffee Mug",short:"Pass turn",desc:"Pass the active turn immediately to any teammate of your choice!"}
];

let bbScreen=""; // "", "hub", "off-setup", "on-start", "on-lobby", "off-play", "on-play"
let bbSetup={mode:"ai",missionId:1,aiCount:3,passNames:["Player 1","Player 2","Player 3"],smartHints:true};
let bbOff=null;
let bbRoom="",bbHost=false,bbMeta={},bbPlayers={},bbState=null,bbUn=[],bbBusy=false,bbErr="",bbJoinCode="";
let bbSelMyIdx=-1,bbSelTargets=[]; // targets: [{pid,idx}]
let bbModal=null; // null | {type:"radar"|"coffee"|"postit"}
let bbRulesOpen=false,bbRadarTarget="",bbRadarNum=1;
let bbAiTimer=null,bbPassShield=false,bbLastEvSeq=0,bbShakeUntil=0;
let bbProcessedActs=new Set(),bbAuthTimer=null,bbHostBusy=false,bbDirectDenied=false;

function bbLoadProg(){try{return JSON.parse(localStorage.getItem(BB_PROG_KEY)||"{}")||{}}catch(_){return {}}}
function bbSaveMissionWin(mId,stars){
  try{const p=bbLoadProg();p[mId]=Math.max(p[mId]||0,stars);localStorage.setItem(BB_PROG_KEY,JSON.stringify(p))}catch(_){}
}
function bbMission(id){return BB_MISSIONS.find(m=>m.id===+id)||BB_MISSIONS[0]}
function bbShuf(arr){return CHIF.utils.shuffle(arr);}
function bbWireLabel(w){
  if(!w)return "?";
  if(w.c==="B")return String(w.v);
  return w.v.toFixed(1);
}
function bbWireKey(w){return w.c==="B"?("B"+w.v):w.c} // Blue matches exact number; Yellow matches any Yellow ("Y")
function bbR(sub){return ref(db,"rooms/"+bbRoom+"/"+sub)}

function bbStopTimers(){
  if(bbAiTimer){clearTimeout(bbAiTimer);bbAiTimer=null}
  if(bbAuthTimer){clearTimeout(bbAuthTimer);bbAuthTimer=null}
}
function bbStopOnline(){
  bbUn.forEach(u=>{try{u()}catch(_){}});bbUn=[];
  bbRoom="";bbHost=false;bbMeta={};bbPlayers={};bbState=null;bbHostBusy=false;bbDirectDenied=false;bbProcessedActs.clear();
}
function bbStopAll(){
  bbStopTimers();bbStopOnline();
  bbScreen="";bbOff=null;bbErr="";bbSelMyIdx=-1;bbSelTargets=[];bbModal=null;bbRulesOpen=false;bbPassShield=false;
  chifApplyGameModeClasses(false,false);
}
function bbReturnBoardHub(){
  bbStopAll();CHIF.nav.goHome();
}
function bbOpenGame(){
  bbStopAll();
  bbScreen="hub";
  bbRender();
}

// --- DECK GENERATION & MISSION STATE BUILDER ---
function bbCreateMatchState(players,missionId,isPass=false){
  const m=bbMission(missionId);
  const deck=[];
  let wid=1;
  // Blue wires: 4 copies each of 1..maxVal
  for(let v=1;v<=m.maxVal;v++){
    for(let k=0;k<4;k++)deck.push({id:"w"+(wid++),c:"B",v,cut:false,tok:null});
  }
  // Yellow wires (X.1) & Red wires (X.5) from distinct integer bases 1..(maxVal-1)
  const bases=bbShuf(Array.from({length:Math.max(1,m.maxVal-1)},(_,i)=>i+1));
  const yPoolVals=bases.slice(0,m.yPool).map(b=>+(b+0.1).toFixed(1)).sort((a,b)=>a-b);
  const yLiveVals=bbShuf(yPoolVals).slice(0,m.yCount).sort((a,b)=>a-b);
  const remBases=bases.slice(m.yPool);
  const rPoolVals=remBases.slice(0,m.rPool).map(b=>+(b+0.5).toFixed(1)).sort((a,b)=>a-b);
  const rLiveVals=bbShuf(rPoolVals).slice(0,m.rCount).sort((a,b)=>a-b);

  yLiveVals.forEach(v=>deck.push({id:"w"+(wid++),c:"Y",v,cut:false,tok:null}));
  rLiveVals.forEach(v=>deck.push({id:"w"+(wid++),c:"R",v,cut:false,tok:null}));

  const shuffled=bbShuf(deck);
  const order=players.map(p=>p.id);
  const racks={};
  order.forEach(id=>racks[id]=[]);
  shuffled.forEach((w,i)=>racks[order[i%order.length]].push(w));
  // Strictly sort each rack left-to-right ascending by numeric value
  order.forEach(id=>{
    racks[id].sort((a,b)=>a.v-b.v||(a.id<b.id?-1:1));
  });

  // Pick Equipment cards & assign distinct unlock trigger numbers (1..maxVal)
  const eqPick=bbShuf(BB_EQUIP_DEF).slice(0,m.eqCount);
  const trigNums=bbShuf(Array.from({length:m.maxVal},(_,i)=>i+1));
  const equipment=eqPick.map((e,i)=>({
    id:e.id,ico:e.ico,name:e.name,short:e.short,desc:e.desc,
    trigger:trigNums[i%trigNums.length],
    unlocked:false,used:false
  }));

  return {
    game:"bombbusters",
    missionId:m.id,
    maxVal:m.maxVal,
    yPool:yPoolVals,
    yLiveCount:yLiveVals.length,
    rPool:rPoolVals,
    rLiveCount:rLiveVals.length,
    detonator:0,
    detonatorMax:m.detMax,
    players:players.map(p=>({id:p.id,name:p.name,photo:p.photo||"",ai:Boolean(p.ai)})),
    order,
    racks,
    equipment,
    activeEquip:null, // {id,byId}
    phase:"setup-tokens", // "setup-tokens" | "playing" | "won" | "lost"
    setupIdx:0,
    turnIdx:0,
    cutsTotal:0,
    mistakes:0,
    isPass:Boolean(isPass),
    lastCut:null, // {seq,type,byId,targetId,myIdx,targetIdx,wireVal,wireCol,ok}
    log:"📌 Briefing: Each specialist pins 1 opening Info Token on a Blue wire!",
    logTone:"info",
    evSeq:1,
    matchId:Date.now()
  };
}

// --- CORE HELPERS & DEDUCTION LOGIC ---
function bbCutCountFor(st,c,v){
  let n=0;
  (st.order||[]).forEach(id=>{
    (st.racks?.[id]||[]).forEach(w=>{
      if(w.cut&&w.c===c&&(c!=="B"||w.v===v))n++;
    });
  });
  return n;
}
function bbUncutCountFor(st,c,v){
  let n=0;
  (st.order||[]).forEach(id=>{
    (st.racks?.[id]||[]).forEach(w=>{
      if(!w.cut&&w.c===c&&(c!=="B"||w.v===v))n++;
    });
  });
  return n;
}
function bbPlayerUncut(st,pid){return (st.racks?.[pid]||[]).filter(w=>!w.cut)}
function bbPlayerOnlyRedsLeft(st,pid){
  const u=bbPlayerUncut(st,pid);
  return u.length>0&&u.every(w=>w.c==="R");
}
function bbPlayerHasSoloCut(st,pid,wire){
  if(!wire||wire.cut||wire.c==="R")return false;
  const key=bbWireKey(wire);
  const mySame=(st.racks?.[pid]||[]).filter(w=>!w.cut&&bbWireKey(w)===key).length;
  const totalSame=bbUncutCountFor(st,wire.c,wire.v);
  return mySame>0&&mySame===totalSame;
}
function bbCheckVictoryAndSyncEquip(st){
  // Unlock any equipment whose trigger number has >=2 cut copies
  (st.equipment||[]).forEach(eq=>{
    if(!eq.unlocked&&bbCutCountFor(st,"B",eq.trigger)>=2)eq.unlocked=true;
  });
  // Auto-neutralize any Red-only racks if all non-Red wires across the entire squad are cut!
  let nonRedLeft=0;
  (st.order||[]).forEach(id=>{
    (st.racks?.[id]||[]).forEach(w=>{if(!w.cut&&w.c!=="R")nonRedLeft++});
  });
  if(nonRedLeft===0){
    (st.order||[]).forEach(id=>{
      (st.racks?.[id]||[]).forEach(w=>{if(!w.cut&&w.c==="R")w.cut=true});
    });
    st.phase="won";
    st.activeEquip=null;
    st.log="🏆 BOMB DEFUSED! Every live wire neutralized safely!";
    st.logTone="good";
    const stars=st.mistakes===0?3:(st.mistakes===1?2:1);
    bbSaveMissionWin(st.missionId,stars);
    return true;
  }
  return false;
}
function bbAdvanceTurn(st,explicitNextId){
  st.activeEquip=null;
  if(st.phase!=="playing")return;
  if(explicitNextId&&bbPlayerUncut(st,explicitNextId).length>0){
    const idx=st.order.indexOf(explicitNextId);
    if(idx>=0){st.turnIdx=idx;return}
  }
  const n=st.order.length;
  for(let step=1;step<=n;step++){
    const ni=(st.turnIdx+step)%n;
    if(bbPlayerUncut(st,st.order[ni]).length>0){
      st.turnIdx=ni;
      return;
    }
  }
}

// Compute public monotonic [lo, hi] value bounds for every hidden slot on a rack (zero cheating!)
function bbPublicSlotBounds(st,pid){
  const rack=st.racks?.[pid]||[];
  const maxV=st.maxVal||12;
  const bounds=rack.map(()=>({lo:1,hi:maxV+0.5}));
  // Forward pass from left
  let curLo=1;
  for(let i=0;i<rack.length;i++){
    const w=rack[i];
    if(w.cut){
      curLo=w.v;
      bounds[i]={lo:w.v,hi:w.v};
    }else if(w.tok){
      const tv=w.tok.c==="B"?w.tok.v:(w.tok.v||curLo);
      if(w.tok.c==="B"){curLo=tv;bounds[i]={lo:tv,hi:tv}}
      else{bounds[i].lo=Math.max(bounds[i].lo,curLo)}
    }else{
      bounds[i].lo=curLo;
    }
  }
  // Backward pass from right
  let curHi=maxV+0.5;
  for(let i=rack.length-1;i>=0;i--){
    const w=rack[i];
    if(w.cut){
      curHi=w.v;
    }else if(w.tok&&w.tok.c==="B"){
      curHi=w.tok.v;
      bounds[i]={lo:w.tok.v,hi:w.tok.v};
    }else{
      bounds[i].hi=Math.min(bounds[i].hi,curHi);
    }
  }
  return bounds;
}
function bbSlotPlausibleForWire(st,targetPid,slotIdx,myWire){
  if(!myWire||myWire.cut||myWire.c==="R")return false;
  const rack=st.racks?.[targetPid]||[];
  const tw=rack[slotIdx];
  if(!tw||tw.cut)return false;
  if(tw.tok){
    if(myWire.c==="Y")return tw.tok.c==="Y";
    return tw.tok.c==="B"&&tw.tok.v===myWire.v;
  }
  const b=bbPublicSlotBounds(st,targetPid)[slotIdx];
  if(!b)return true;
  if(myWire.c==="B"){
    return myWire.v>=Math.floor(b.lo)-0.01&&myWire.v<=Math.ceil(b.hi)+0.01&&myWire.v>=b.lo&&myWire.v<=b.hi;
  }
  // Yellow wire: check if ANY possible yPool value lies within [b.lo, b.hi]
  const yPool=st.yPool||[];
  if(!yPool.length)return false;
  return yPool.some(yv=>yv>=b.lo&&yv<=b.hi);
}

// --- ACTION EXECUTOR (SHARED BY OFFLINE, AI & ONLINE AUTHORITY) ---
function bbNameOf(st,id){return (st.players||[]).find(p=>p.id===id)?.name||"Specialist"}

function bbExecuteAction(st,act){
  if(!st||!act||st.phase==="won"||st.phase==="lost")return false;
  const byId=act.byId;
  st.evSeq=(st.evSeq||0)+1;

  // 1. Opening Info Token placement
  if(act.type==="place-setup-token"){
    if(st.phase!=="setup-tokens")return false;
    const expected=st.order[st.setupIdx];
    if(byId!==expected)return false;
    const rack=st.racks?.[byId]||[];
    const w=rack[+act.idx];
    if(!w||w.cut||w.c!=="B"||w.tok)return false;
    w.tok={c:"B",v:w.v};
    st.lastCut={seq:st.evSeq,type:"token",byId,targetId:byId,targetIdx:+act.idx,ok:true};
    st.log="📌 "+bbNameOf(st,byId)+" pinned opening Info Token: Blue "+w.v+" (Slot "+(+act.idx+1)+")";
    st.logTone="equip";
    // Advance to next specialist who hasn't pinned yet
    st.setupIdx++;
    while(st.setupIdx<st.order.length){
      const nid=st.order[st.setupIdx];
      const hasBlue=(st.racks?.[nid]||[]).some(x=>!x.cut&&x.c==="B"&&!x.tok);
      if(hasBlue)break;
      st.setupIdx++;
    }
    if(st.setupIdx>=st.order.length){
      st.phase="playing";
      st.turnIdx=0;
      st.log="✂️ All opening intel pinned! "+bbNameOf(st,st.order[0])+" leads the defusal!";
      st.logTone="info";
    }
    return true;
  }

  if(st.phase!=="playing")return false;
  const curId=st.order[st.turnIdx];
  if(byId!==curId)return false;

  // 2. Equipment activations
  if(act.type==="use-equip"){
    const eq=(st.equipment||[]).find(e=>e.id===act.eqId);
    if(!eq||!eq.unlocked||eq.used)return false;
    if(eq.id==="rewinder"){
      if(st.detonator<=0)return false;
      eq.used=true;
      st.detonator=Math.max(0,st.detonator-1);
      st.lastCut={seq:st.evSeq,type:"equip",byId,ok:true};
      st.log="⏪ "+bbNameOf(st,byId)+" used Rewinder! Detonator cooled to "+st.detonator+"/"+st.detonatorMax+".";
      st.logTone="equip";
      return true;
    }
    if(eq.id==="double"||eq.id==="stabilizer"){
      if(st.activeEquip&&st.activeEquip.id===eq.id)return false;
      eq.used=true;
      st.activeEquip={id:eq.id,byId};
      st.lastCut={seq:st.evSeq,type:"equip",byId,ok:true};
      st.log=(eq.id==="double"?"×2 ":"🛡️ ")+bbNameOf(st,byId)+" armed "+eq.name+" for this turn!";
      st.logTone="equip";
      return true;
    }
    if(eq.id==="postit"){
      const rack=st.racks?.[byId]||[];
      const w=rack[+act.idx];
      if(!w||w.cut||w.c!=="B"||w.tok)return false;
      eq.used=true;
      w.tok={c:"B",v:w.v};
      st.lastCut={seq:st.evSeq,type:"equip",byId,targetId:byId,targetIdx:+act.idx,ok:true};
      st.log="📌 "+bbNameOf(st,byId)+" pinned Post-It: Blue "+w.v+" at Slot "+(+act.idx+1)+"!";
      st.logTone="equip";
      return true;
    }
    if(eq.id==="radar"){
      const tId=act.targetId,num=+act.num;
      if(!tId||!st.racks?.[tId]||num<1||num>st.maxVal)return false;
      eq.used=true;
      const cnt=(st.racks[tId]||[]).filter(w=>!w.cut&&w.c==="B"&&w.v===num).length;
      st.lastCut={seq:st.evSeq,type:"equip",byId,targetId:tId,ok:true};
      st.log="📡 Radar Scan: "+bbNameOf(st,tId)+" has "+cnt+" uncut Blue "+num+(cnt===1?" wire":" wires")+"!";
      st.logTone="equip";
      return true;
    }
    if(eq.id==="coffee"){
      const tId=act.targetId;
      if(!tId||tId===byId||bbPlayerUncut(st,tId).length===0)return false;
      eq.used=true;
      st.lastCut={seq:st.evSeq,type:"equip",byId,targetId:tId,ok:true};
      st.log="☕ "+bbNameOf(st,byId)+" passed the Coffee Mug to "+bbNameOf(st,tId)+"!";
      st.logTone="equip";
      bbAdvanceTurn(st,tId);
      return true;
    }
    return false;
  }

  // 3. Safe Red Reveal (when ONLY Red wires remain uncut on your rack)
  if(act.type==="reveal-reds"){
    if(!bbPlayerOnlyRedsLeft(st,byId))return false;
    const rack=st.racks[byId];
    let cnt=0;
    rack.forEach(w=>{if(!w.cut&&w.c==="R"){w.cut=true;cnt++}});
    st.cutsTotal+=cnt;
    st.lastCut={seq:st.evSeq,type:"red-safe",byId,ok:true};
    st.log="🔴 "+bbNameOf(st,byId)+" safely neutralized "+cnt+" Red wire"+(cnt>1?"s":"")+"! Rack cleared!";
    st.logTone="good";
    if(!bbCheckVictoryAndSyncEquip(st))bbAdvanceTurn(st);
    return true;
  }

  // 4. Solo Cut (all remaining uncut copies of a Blue number or Yellow are on your own rack)
  if(act.type==="solo-cut"){
    const rack=st.racks?.[byId]||[];
    const w=rack[+act.myIdx];
    if(!bbPlayerHasSoloCut(st,byId,w))return false;
    const key=bbWireKey(w);
    let cnt=0;
    rack.forEach(x=>{if(!x.cut&&bbWireKey(x)===key){x.cut=true;cnt++}});
    st.cutsTotal+=cnt;
    st.lastCut={seq:st.evSeq,type:"solo",byId,wireCol:w.c,wireVal:w.v,ok:true};
    const lbl=w.c==="Y"?"Yellow":("Blue "+w.v);
    st.log="⚡ "+bbNameOf(st,byId)+" executed a SOLO CUT on "+cnt+"× "+lbl+"!";
    st.logTone="good";
    if(!bbCheckVictoryAndSyncEquip(st))bbAdvanceTurn(st);
    return true;
  }

  // 5. Duo Cut (supports normal 1-slot guess OR Double Detector 2-slot guess!)
  if(act.type==="duo-cut"){
    const myRack=st.racks?.[byId]||[];
    const myW=myRack[+act.myIdx];
    if(!myW||myW.cut||myW.c==="R")return false;
    const targets=Array.isArray(act.targets)?act.targets:[];
    const isDouble=Boolean(st.activeEquip&&st.activeEquip.id==="double"&&st.activeEquip.byId===byId);
    const isStab=Boolean(st.activeEquip&&st.activeEquip.id==="stabilizer"&&st.activeEquip.byId===byId);
    if(!targets.length||targets.length>(isDouble?2:1))return false;
    const tPid=targets[0].pid;
    if(!tPid||tPid===byId||!st.racks?.[tPid])return false;
    const tRack=st.racks[tPid];
    const idxs=[];
    for(const t of targets){
      if(t.pid!==tPid)return false;
      const ti=+t.idx;
      if(ti<0||ti>=tRack.length||tRack[ti].cut||idxs.includes(ti))return false;
      idxs.push(ti);
    }

    const myKey=bbWireKey(myW);
    const hitIdx=idxs.find(ti=>bbWireKey(tRack[ti])===myKey);
    const lbl=myW.c==="Y"?"Yellow":("Blue "+myW.v);

    if(hitIdx!==undefined){
      // CLEAN MATCH! Cut both wires!
      myW.cut=true;
      tRack[hitIdx].cut=true;
      st.cutsTotal+=2;
      const remAfter=bbUncutCountFor(st,myW.c,myW.v);
      st.lastCut={seq:st.evSeq,type:"duo-hit",byId,targetId:tPid,myIdx:+act.myIdx,targetIdx:hitIdx,wireCol:myW.c,wireVal:myW.v,ok:true};
      const doneNote=remAfter===0?" — ALL "+lbl.toUpperCase()+" VALIDATED ✓!":"";
      const aiNote=act.reason?(" ("+act.reason+")"):"";
      st.log="✂️ "+bbNameOf(st,byId)+" & "+bbNameOf(st,tPid)+" snipped "+lbl+"!"+doneNote+aiNote;
      st.logTone="good";
      if(!bbCheckVictoryAndSyncEquip(st))bbAdvanceTurn(st);
      return true;
    }

    // MISS! Check if Red wire was touched (on a single-slot cut, or both slots Red in Double Detector)
    const primaryIdx=idxs[0];
    const hitRed=isDouble?idxs.every(ti=>tRack[ti].c==="R"):(tRack[primaryIdx].c==="R");
    if(hitRed){
      if(isStab){
        tRack[primaryIdx].tok={c:"R",v:tRack[primaryIdx].v};
        st.lastCut={seq:st.evSeq,type:"stab-save",byId,targetId:tPid,targetIdx:primaryIdx,ok:false};
        st.log="🛡️ STABILIZER SAVED THE SQUAD! "+bbNameOf(st,tPid)+"'s Slot "+(primaryIdx+1)+" is RED "+bbWireLabel(tRack[primaryIdx])+"!";
        st.logTone="warn";
        bbAdvanceTurn(st);
        return true;
      }
      tRack[primaryIdx].cut=true;
      st.detonator=st.detonatorMax;
      st.mistakes++;
      st.phase="lost";
      st.activeEquip=null;
      st.lastCut={seq:st.evSeq,type:"boom-red",byId,targetId:tPid,targetIdx:primaryIdx,wireCol:"R",wireVal:tRack[primaryIdx].v,ok:false};
      st.log="💥 KABOOM! "+bbNameOf(st,byId)+" cut "+bbNameOf(st,tPid)+"'s RED "+bbWireLabel(tRack[primaryIdx])+" wire!";
      st.logTone="danger";
      return true;
    }

    // Wrong Blue/Yellow wire: pin helpful Info Token(s) and tick Detonator (unless Stabilizer armed)
    const revIdx=idxs.find(ti=>tRack[ti].c!=="R");
    const pinIdx=revIdx!==undefined?revIdx:primaryIdx;
    const tw=tRack[pinIdx];
    tw.tok={c:tw.c,v:tw.v};
    if(!isStab){
      st.detonator=Math.min(st.detonatorMax,st.detonator+1);
      st.mistakes++;
    }
    st.lastCut={seq:st.evSeq,type:"duo-miss",byId,targetId:tPid,targetIdx:pinIdx,wireCol:tw.c,wireVal:tw.v,ok:false};
    if(st.detonator>=st.detonatorMax){
      st.phase="lost";
      st.activeEquip=null;
      st.log="💥 DETONATOR MAXED OUT! "+bbNameOf(st,byId)+" guessed "+lbl+", hit "+bbWireLabel(tw)+"!";
      st.logTone="danger";
      return true;
    }
    st.log=(isStab?"🛡️ Stabilizer blocked penalty! ":"⚡ Spark! Detonator "+st.detonator+"/"+st.detonatorMax+" — ")
      +bbNameOf(st,tPid)+"'s Slot "+(pinIdx+1)+" revealed as "+(tw.c==="Y"?"Yellow "+bbWireLabel(tw):"Blue "+tw.v)+"!";
    st.logTone="warn";
    bbAdvanceTurn(st);
    return true;
  }

  return false;
}

// --- SMART CONSTRAINT-PROPAGATION AI TEAMMATES ---
function bbAiComputeMove(st,aiId){
  const myRack=st.racks?.[aiId]||[];
  // Opening token phase: pick a middle Blue wire that splits the rack nicely
  if(st.phase==="setup-tokens"){
    const blues=[];
    myRack.forEach((w,i)=>{if(!w.cut&&w.c==="B"&&!w.tok)blues.push({i,w})});
    if(!blues.length)return null;
    const mid=myRack.length/2;
    blues.sort((a,b)=>Math.abs(a.i-mid)-Math.abs(b.i-mid));
    return {type:"place-setup-token",byId:aiId,idx:blues[0].i};
  }
  if(st.phase!=="playing")return null;

  // 1. Safe Red Reveal
  if(bbPlayerOnlyRedsLeft(st,aiId))return {type:"reveal-reds",byId:aiId};

  // 2. Solo Cut
  for(let i=0;i<myRack.length;i++){
    if(bbPlayerHasSoloCut(st,aiId,myRack[i]))return {type:"solo-cut",byId:aiId,myIdx:i};
  }

  // 3. Rewinder equipment if detonator is hot
  const rew=(st.equipment||[]).find(e=>e.id==="rewinder"&&e.unlocked&&!e.used);
  if(rew&&st.detonator>=Math.max(1,st.detonatorMax-2)){
    return {type:"use-equip",byId:aiId,eqId:"rewinder"};
  }

  // 4. Score all legal (myIdx, targetPid, targetIdx) duo cuts using public rack bounds
  const myUncutIdx=[];
  myRack.forEach((w,i)=>{if(!w.cut&&w.c!=="R")myUncutIdx.push(i)});
  if(!myUncutIdx.length)return null;

  const rPool=st.rPool||[];
  const yPool=st.yPool||[];
  let best=null;

  for(const mi of myUncutIdx){
    const mw=myRack[mi];
    for(const tPid of st.order){
      if(tPid===aiId)continue;
      const tRack=st.racks?.[tPid]||[];
      const bounds=bbPublicSlotBounds(st,tPid);
      for(let ti=0;ti<tRack.length;ti++){
        const tw=tRack[ti];
        if(tw.cut)continue;
        let score=0,reason="";
        // Known Info Token on target slot!
        if(tw.tok){
          if(tw.tok.c==="R")continue; // NEVER hit a known Red!
          if(mw.c==="B"&&tw.tok.c==="B"&&tw.tok.v===mw.v){
            score=1000;reason="Info Token match";
          }else if(mw.c==="Y"&&tw.tok.c==="Y"){
            score=1000;reason="Yellow Token match";
          }else{
            continue; // Known non-match!
          }
        }else{
          const b=bounds[ti];
          if(!bbSlotPlausibleForWire(st,tPid,ti,mw))continue;
          // Count how many distinct values can still live in [b.lo, b.hi]
          let candCount=0,redRisk=0;
          for(let v=Math.max(1,Math.ceil(b.lo));v<=Math.min(st.maxVal,Math.floor(b.hi));v++){
            const rem=bbUncutCountFor(st,"B",v)-(myRack.filter(x=>!x.cut&&x.c==="B"&&x.v===v).length);
            if(rem>0)candCount+=rem;
          }
          if(yPool.some(yv=>yv>=b.lo&&yv<=b.hi)){
            const yRem=bbUncutCountFor(st,"Y",0)-(myRack.filter(x=>!x.cut&&x.c==="Y").length);
            if(yRem>0)candCount+=yRem;
          }
          if(rPool.some(rv=>rv>=b.lo&&rv<=b.hi)){
            const rRem=bbUncutCountFor(st,"R",0)-(myRack.filter(x=>!x.cut&&x.c==="R").length);
            if(rRem>0)redRisk=rRem;
          }
          const span=Math.max(0.5,b.hi-b.lo);
          // Count copies of my wire held by others
          const othersNeed=bbUncutCountFor(st,mw.c,mw.v)-(myRack.filter(x=>!x.cut&&bbWireKey(x)===bbWireKey(mw)).length);
          if(othersNeed<=0)continue;

          // Estimate probability this slot holds my wire
          const prob=othersNeed/Math.max(1,candCount+redRisk*2);
          // Positional fit bonus: sorted rank alignment inside target rack
          const relPos=(ti+0.5)/Math.max(1,tRack.length);
          const relVal=(mw.v-0.5)/Math.max(1,st.maxVal);
          const posFit=1-Math.min(1,Math.abs(relPos-relVal));

          score=prob*120 + (1/(1+span))*45 + posFit*22 - redRisk*28;
          if(span===0&&redRisk===0){score+=400;reason="Exact deduction"}
          else if(prob>=0.65){reason="High-confidence deduction"}
          else reason="Calculated probe";
        }
        if(!best||score>best.score){
          best={score,myIdx:mi,targetPid:tPid,targetIdx:ti,reason};
        }
      }
    }
  }

  // If best guess is risky and Stabilizer is available, arm Stabilizer first!
  const stab=(st.equipment||[]).find(e=>e.id==="stabilizer"&&e.unlocked&&!e.used);
  if(best&&best.score<180&&stab&&!st.activeEquip){
    return {type:"use-equip",byId:aiId,eqId:"stabilizer"};
  }

  if(best){
    return {type:"duo-cut",byId:aiId,myIdx:best.myIdx,targets:[{pid:best.targetPid,idx:best.targetIdx}],reason:best.reason};
  }

  // Fallback: pick any legal non-known-red target
  for(const mi of myUncutIdx){
    for(const tPid of st.order){
      if(tPid===aiId)continue;
      const tRack=st.racks?.[tPid]||[];
      for(let ti=0;ti<tRack.length;ti++){
        if(!tRack[ti].cut&&!(tRack[ti].tok&&tRack[ti].tok.c==="R")){
          return {type:"duo-cut",byId:aiId,myIdx:mi,targets:[{pid:tPid,idx:ti}],reason:"Blind probe"};
        }
      }
    }
  }
  return null;
}

// --- SOUND & MICRO-FX TRIGGER ---
function bbTriggerFxFromState(st){
  if(!st||!st.evSeq||st.evSeq===bbLastEvSeq)return;
  bbLastEvSeq=st.evSeq;
  const lc=st.lastCut;
  if(st.phase==="won"){window.CHIF_SFX?.play("bbDefused");return}
  if(st.phase==="lost"){bbShakeUntil=Date.now()+480;window.CHIF_SFX?.play("bbBoom");return}
  if(!lc)return;
  if(lc.type==="duo-hit"||lc.type==="solo"||lc.type==="red-safe"){
    window.CHIF_SFX?.play("bbSnip");
  }else if(lc.type==="duo-miss"||lc.type==="stab-save"){
    bbShakeUntil=Date.now()+440;
    window.CHIF_SFX?.play("bbMiss");
  }else if(lc.type==="equip"||lc.type==="token"){
    window.CHIF_SFX?.play("bbEquip");
  }
}

// --- OFFLINE AI SCHEDULER ---
function bbScheduleAiIfNeeded(){
  if(bbAiTimer){clearTimeout(bbAiTimer);bbAiTimer=null}
  if(bbScreen!=="off-play"||!bbOff)return;
  const st=bbOff;
  if(st.phase!=="setup-tokens"&&st.phase!=="playing")return;
  const actorId=st.phase==="setup-tokens"?st.order[st.setupIdx]:st.order[st.turnIdx];
  const actor=(st.players||[]).find(p=>p.id===actorId);
  if(!actor||!actor.ai)return;
  const delay=st.phase==="setup-tokens"?520:950;
  bbAiTimer=setTimeout(()=>{
    bbAiTimer=null;
    if(bbScreen!=="off-play"||!bbOff)return;
    const move=bbAiComputeMove(bbOff,actorId);
    if(move){
      bbExecuteAction(bbOff,move);
      bbTriggerFxFromState(bbOff);
      bbRender();
      bbScheduleAiIfNeeded();
    }
  },delay);
}

function bbStartOffline(){
  bbStopTimers();
  const isPass=(bbSetup.mode==="pass");
  const meName=(typeof H.savedProfile!=="undefined"&&H.savedProfile?.name)?H.savedProfile.name:"You";
  const mePhoto=(typeof H.savedProfile!=="undefined"&&H.savedProfile?.photo)?H.savedProfile.photo:"";
  let players=[];
  if(isPass){
    const names=bbSetup.passNames.map((n,i)=>String(n||"").trim()||("Player "+(i+1)));
    players=names.map((name,i)=>({id:"p"+i,name,photo:i===0?mePhoto:"",ai:false}));
  }else{
    const aiNames=["Nova","Milo","Ziggy","Kira"];
    players=[{id:"me",name:meName,photo:mePhoto,ai:false}];
    const cnt=Math.max(1,Math.min(4,+bbSetup.aiCount||3));
    for(let i=0;i<cnt;i++)players.push({id:"ai"+i,name:aiNames[i],photo:"",ai:true});
  }
  bbOff=bbCreateMatchState(players,bbSetup.missionId,isPass);
  bbLastEvSeq=0;bbSelMyIdx=-1;bbSelTargets=[];bbModal=null;bbErr="";
  bbPassShield=isPass;
  bbScreen="off-play";
  window.CHIF_SFX?.play("cardDeal");
  bbRender();
  bbScheduleAiIfNeeded();
}

// --- ONLINE FIREBASE ENGINE (rooms/{code}/bgState) ---
async function bbOnCreate(){
  if(!H.uid)throw Error("Signing in — wait 1 second and tap again.");
  const p=await getProfile();
  let code=CHIF.utils.roomCode();
  while((await get(ref(db,"rooms/"+code+"/meta"))).exists()){
    code=CHIF.utils.roomCode();
  }
  await set(ref(db,"rooms/"+code+"/meta"),{
    gameType:"bombbusters",hostUid:H.uid,missionId:bbSetup.missionId||1,createdAt:Date.now()
  });
  await set(ref(db,"rooms/"+code+"/players/"+H.uid),p);
  await set(ref(db,"rooms/"+code+"/bgState"),{
    hostUid:H.uid,game:"bombbusters",phase:"waiting",missionId:bbSetup.missionId||1,matchId:Date.now()
  });
  trackPresence("rooms/"+code+"/players/"+H.uid,p);
  saveSession("bombbusters",code,true,p);
  try{if(typeof chifStatsTrackRoom==="function")chifStatsTrackRoom("bombbusters","create")}catch(_){}
  await bbOnSync(code,true);
}
async function bbOnJoin(rawCode){
  const domVal=document.getElementById("bb-join-code")?.value||"";
  const code=String(rawCode||domVal||bbJoinCode||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  return await chifSmartDirectJoin(code,"bombbusters");
}
function bbOnActiveIds(){
  return Object.keys(bbPlayers||{}).filter(id=>bbPlayers[id]&&!bbPlayers[id].spectator);
}
async function bbHostStartMatch(missionOverride){
  if(!bbRoom||!bbHost)return;
  const ids=bbOnActiveIds();
  if(ids.length<2){bbErr="Need at least 2 players in the squad to start Bomb Busters.";bbRender();return}
  if(ids.length>5){bbErr="Max 5 players in Bomb Busters.";bbRender();return}
  const mId=+(missionOverride||bbMeta.missionId||bbSetup.missionId||1);
  const pls=ids.map(id=>({id,name:bbPlayers[id]?.name||"Player",photo:bbPlayers[id]?.photo||"",ai:false}));
  const st=bbCreateMatchState(pls,mId,false);
  st.hostUid=H.uid;
  bbProcessedActs.clear();
  await update(bbR("meta"),{missionId:mId});
  await set(bbR("bbAction"),null);
  await set(bbR("bgState"),st);
}
async function bbOnSendAction(payload){
  if(!bbRoom||!H.uid)return;
  const actId=H.uid.slice(0,6)+"_"+Date.now()+"_"+(Math.random()*999|0);
  const act={...payload,byId:H.uid,ts:Date.now()};
  if((!bbDirectDenied||bbHost)&&!bbHostBusy&&bbState&&bbState.phase&&bbState.phase!=="waiting"){
    try{await bbHostProcessQueue({[actId]:act},true);return}
    catch(e){if(chifIsPermErr(e))bbDirectDenied=true;else throw e}
  }
  await update(bbR("bbAction"),{[actId]:act});
}
function bbScheduleAuthority(q){
  if(bbAuthTimer){clearTimeout(bbAuthTimer);bbAuthTimer=null}
  if(!bbRoom||!q)return;
  const entries=Object.entries(q).filter(([k,v])=>v&&!bbProcessedActs.has(k));
  if(!entries.length)return;
  const minePending=entries.some(([,v])=>v?.byId===H.uid);
  const delay=bbHost?0:(minePending?320:(720+chifUidJitterMs()));
  bbAuthTimer=setTimeout(()=>{
    bbAuthTimer=null;
    bbHostProcessQueue(q,false).catch(e=>{if(!chifIsPermErr(e))console.warn("bb auth",e)});
  },delay);
}
async function bbHostProcessQueue(q,isDirect){
  if(!bbRoom||!q||bbHostBusy)return;
  const entries=Object.entries(q).filter(([k,v])=>v&&!bbProcessedActs.has(k)).sort((a,b)=>(a[1].ts||0)-(b[1].ts||0));
  if(!entries.length)return;
  bbHostBusy=true;
  try{
    const st=JSON.parse(JSON.stringify(bbState||{}));
    if(!st.phase||st.phase==="waiting"||st.phase==="closed")return;
    st.order=Array.isArray(st.order)?st.order:bbOnActiveIds();
    st.racks=st.racks||{};
    st.order.forEach(id=>{if(!Array.isArray(st.racks[id]))st.racks[id]=[]});
    if(!Array.isArray(st.equipment))st.equipment=[];
    if(!Array.isArray(st.yPool))st.yPool=[];
    if(!Array.isArray(st.rPool))st.rPool=[];

    let changed=false;
    for(const [actId,act] of entries){
      bbProcessedActs.add(actId);
      if(!isDirect){try{await remove(bbR("bbAction/"+actId))}catch(_){}}
      if(bbExecuteAction(st,act))changed=true;
    }
    if(changed){
      await set(bbR("bgState"),st);
    }
  }finally{bbHostBusy=false}
}
async function bbOnSync(code,isHost){
  bbStopTimers();bbStopOnline();
  bbRoom=code;bbHost=isHost;bbErr="";bbLastEvSeq=0;bbSelMyIdx=-1;bbSelTargets=[];bbModal=null;bbProcessedActs.clear();
  bbScreen="on-lobby";
  bbUn.push(onValue(ref(db,"rooms/"+code+"/meta"),s=>{
    if(!s.exists()||s.val()?.gameType!=="bombbusters"){bbOpenGame();return}
    bbMeta=s.val()||{};bbHost=(bbMeta.hostUid===H.uid);
    queueDraw("bb",bbRender);
  }));
  bbUn.push(onValue(ref(db,"rooms/"+code+"/players"),s=>{
    bbPlayers=chifActivePlayersMap(s.val());
    queueDraw("bb",bbRender);
  }));
  bbUn.push(onValue(ref(db,"rooms/"+code+"/bbAction"),s=>{
    const q=s.val();
    if(q&&bbRoom)bbScheduleAuthority(q);
  }));
  bbUn.push(onValue(ref(db,"rooms/"+code+"/bgState"),s=>{
    if(!s.exists()){bbScreen="on-lobby";queueDraw("bb",bbRender);return}
    const st=s.val()||{};
    bbState=st;
    if(st.phase==="closed"){
      clearSession();bbStopOnline();bbOpenGame();bbErr="Host closed the Bomb Busters mission.";bbRender();return;
    }
    if(st.phase==="waiting"){
      bbScreen="on-lobby";
    }else{
      bbScreen="on-play";
      bbSelMyIdx=-1;bbSelTargets=[];bbModal=null;
      bbTriggerFxFromState(st);
    }
    queueDraw("bb",bbRender);
  }));
}
async function bbOnLeave(){
  const wasHost=bbHost,rCode=bbRoom;
  clearSession();stopPresence();bbStopAll();
  if(rCode){
    try{
      if(wasHost)await update(ref(db,"rooms/"+rCode+"/bgState"),{phase:"closed"});
      await remove(ref(db,"rooms/"+rCode+"/players/"+H.uid));
    }catch(_){}
  }
  bbReturnBoardHub();
}

// --- SVG DETONATOR DIAL ---
function bbDetonatorSvgHtml(det,maxDet){
  const pct=maxDet>0?Math.min(1,Math.max(0,det/maxDet)):0;
  const deg=(-120+pct*240).toFixed(1);
  const stCls=pct>=0.75?"crit":(pct>=0.5?"warn":"safe");
  let ticks="";
  for(let i=0;i<=maxDet;i++){
    const a=(-210+(i/Math.max(1,maxDet))*240)*Math.PI/180;
    const x1=(60+Math.cos(a)*36).toFixed(1),y1=(60+Math.sin(a)*36).toFixed(1);
    const x2=(60+Math.cos(a)*46).toFixed(1),y2=(60+Math.sin(a)*46).toFixed(1);
    const hot=i<=det&&i>0;
    ticks+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(i===maxDet?'#ef4444':(hot?'#fde047':'#94a3b8'))+'" stroke-width="'+(i===maxDet||hot?3:1.8)+'" stroke-linecap="round"/>';
  }
  const uidS="bbd"+(Math.random()*1e5|0);
  return '<div class="bb-dial-wrap">'
    +'<svg class="bb-dial-svg" viewBox="0 0 120 104" aria-label="Detonator '+det+' of '+maxDet+'">'
      +'<defs>'
        +'<linearGradient id="'+uidS+'_arc" x1="0" y1="1" x2="1" y2="0">'
          +'<stop offset="0%" stop-color="#22c55e"/><stop offset="52%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#ef4444"/>'
        +'</linearGradient>'
      +'</defs>'
      +'<circle cx="60" cy="60" r="50" fill="#0b1120" stroke="#334155" stroke-width="3.5"/>'
      +'<circle cx="60" cy="60" r="44" fill="#050811" stroke="#1e293b" stroke-width="1.5"/>'
      +'<path d="M23.6,81 A42,42 0 1,1 96.4,81" fill="none" stroke="rgba(148,163,184,.2)" stroke-width="8" stroke-linecap="round"/>'
      +'<path d="M23.6,81 A42,42 0 1,1 96.4,81" fill="none" stroke="url(#'+uidS+'_arc)" stroke-width="8" stroke-linecap="round" stroke-dasharray="176" stroke-dashoffset="'+(176*(1-pct)).toFixed(1)+'"/>'
      +ticks
      +'<g class="bb-dial-needle" style="transform:rotate('+deg+'deg)">'
        +'<polygon points="60,20 55.5,62 64.5,62" fill="#ef4444" stroke="#fff" stroke-width="1"/>'
      +'</g>'
      +'<circle cx="60" cy="60" r="9.5" fill="#f59e0b" stroke="#0f172a" stroke-width="2.5"/>'
      +'<text x="60" y="92" text-anchor="middle" font-family="monospace" font-size="14" font-weight="1000" fill="'+(stCls==="crit"?'#f87171':(stCls==="warn"?'#fde047':'#86efac'))+'">'+det+' / '+maxDet+'</text>'
    +'</svg>'
    +'<span class="bb-dial-lbl '+stCls+'">'+(det>=maxDet?'💥 BOOM!':(maxDet-det===1?'⚠️ 1 LEFT':'DETONATOR'))+'</span>'
  +'</div>';
}

// --- MODALS (RULES, RADAR, COFFEE, POST-IT) ---
function bbRulesModalHtml(){
  const steps=[
    ["1️⃣","Sorted Wire Racks","Every specialist's wires are strictly sorted left-to-right from lowest to highest (e.g. 1, 2, 2.1, 4, 6.5, 9). Use this order + Info Tokens to deduce teammates' hidden wires!"],
    ["✂️","Duo Cut (Main Action)","On your turn, pick one of your uncut Blue or Yellow wires, then tap a teammate's hidden slot that you deduce matches it. Match = both wires snip cleanly! Wrong Blue/Yellow = Detonator ticks +1 & reveals an Info Token on that slot."],
    ["🟡","Yellow Wires (X.1)","All Yellow wires match EACH OTHER! Select your Yellow wire and cut any teammate's Yellow wire."],
    ["🔴","Red Wires (X.5) — DANGER!","NEVER cut a Red wire in a Duo Cut — instant detonation! Instead, once ONLY Red wires remain on your rack, tap 🔴 Reveal Reds to neutralize them safely."],
    ["⚡","Solo Cut","If ALL remaining uncut copies of a Blue number (or all remaining Yellows) are on your own rack, tap ⚡ Solo Cut to snip them all at once!"],
    ["🧰","Equipment Cards","Cutting 2+ copies of an Equipment's trigger number unlocks it for the whole squad (Double Detector ×2, Stabilizer 🛡️, Rewinder ⏪, Post-It 📌, Radar 📡, Coffee Mug ☕)!"]
  ];
  return '<div class="idg-modal" data-bb="rules-close"><div class="idg-modal-box" onclick="event.stopPropagation()">'
    +'<div class="row"><h2>💣 Bomb Busters Field Manual</h2><span style="flex:1"></span><button type="button" class="chip" data-bb="rules-close">Close</button></div>'
    +'<p class="idg-small" style="margin:5px 0 10px">Cooperative deduction wire-defusal game! Cut every Blue &amp; Yellow wire before the Detonator maxes out.</p>'
    +steps.map(([i,t,d])=>'<div class="dx-rule-step"><div class="dx-rule-num" style="background:#0f766e;color:#fde047">'+i+'</div><div><b style="display:block;font-size:13.5px">'+t+'</b><small style="color:#cbd5e1;font-size:12px">'+d+'</small></div></div>').join("")
    +'<button type="button" class="btn" style="margin-top:10px" data-bb="rules-close">Got it — Back to Bench!</button>'
  +'</div></div>';
}

function bbEquipModalHtml(st,myId){
  if(!bbModal)return "";
  const others=(st.order||[]).filter(id=>id!==myId&&bbPlayerUncut(st,id).length>0);
  if(bbModal.type==="coffee"){
    return '<div class="idg-modal" data-bb="modal-close"><div class="idg-modal-box" onclick="event.stopPropagation()">'
      +'<div class="row"><h2>☕ Coffee Mug — Pass Turn</h2><span style="flex:1"></span><button type="button" class="chip" data-bb="modal-close">Cancel</button></div>'
      +'<p class="idg-small" style="margin:6px 0 10px">Choose which teammate takes the active turn immediately:</p>'
      +'<div style="display:grid;gap:8px">'
        +others.map(id=>'<button type="button" class="bb-btn cut" data-bb="eq-coffee-go" data-v="'+bgEsc(id)+'">☕ Pass to '+bgEsc(bbNameOf(st,id))+' ('+bbPlayerUncut(st,id).length+' wires)</button>').join("")
      +'</div></div></div>';
  }
  if(bbModal.type==="radar"){
    if(!bbRadarTarget||!others.includes(bbRadarTarget))bbRadarTarget=others[0]||"";
    const nums=Array.from({length:st.maxVal||12},(_,i)=>i+1);
    return '<div class="idg-modal" data-bb="modal-close"><div class="idg-modal-box" onclick="event.stopPropagation()">'
      +'<div class="row"><h2>📡 Wire Radar Scan</h2><span style="flex:1"></span><button type="button" class="chip" data-bb="modal-close">Cancel</button></div>'
      +'<p class="idg-small" style="margin:6px 0 8px">Pick a teammate and a Blue wire number to scan how many uncut copies they hold:</p>'
      +'<div class="chips" style="margin-bottom:10px">'
        +others.map(id=>'<button type="button" class="chip '+(bbRadarTarget===id?'on':'')+'" data-bb="radar-p" data-v="'+bgEsc(id)+'">'+bgEsc(bbNameOf(st,id))+'</button>').join("")
      +'</div>'
      +'<div class="chips" style="margin-bottom:12px">'
        +nums.map(n=>'<button type="button" class="chip '+(bbRadarNum===n?'on':'')+'" data-bb="radar-n" data-v="'+n+'">'+n+'</button>').join("")
      +'</div>'
      +'<button type="button" class="bb-btn cut" style="width:100%" data-bb="eq-radar-go">📡 Scan '+bgEsc(bbNameOf(st,bbRadarTarget))+' for Blue '+bbRadarNum+'</button>'
    +'</div></div>';
  }
  if(bbModal.type==="postit"){
    const rack=st.racks?.[myId]||[];
    const blues=[];
    rack.forEach((w,i)=>{if(!w.cut&&w.c==="B"&&!w.tok)blues.push({i,w})});
    return '<div class="idg-modal" data-bb="modal-close"><div class="idg-modal-box" onclick="event.stopPropagation()">'
      +'<div class="row"><h2>📌 Post-It — Pin Info Token</h2><span style="flex:1"></span><button type="button" class="chip" data-bb="modal-close">Cancel</button></div>'
      +'<p class="idg-small" style="margin:6px 0 10px">Pick one of your uncut Blue wires to reveal to the whole squad:</p>'
      +(blues.length
        ?'<div class="chips">'+blues.map(b=>'<button type="button" class="chip on" data-bb="eq-postit-go" data-v="'+b.i+'">Slot '+(b.i+1)+' · Blue '+b.w.v+'</button>').join("")+'</div>'
        :'<p class="idg-small">All your Blue wires already have tokens or are cut!</p>')
    +'</div></div>';
  }
  return "";
}

// --- FULL TABLETOP BENCH RENDERER ---
function bbBuildArenaHtml(st,myId,isOnline,isHost){
  const m=bbMission(st.missionId);
  const detPct=st.detonatorMax>0?(st.detonator/st.detonatorMax):0;
  const tensCls=detPct>=0.75?"t-crit":(detPct>=0.5?"t-danger":(detPct>=0.25?"t-warm":""));
  const isShaking=Date.now()<bbShakeUntil;
  const activeId=st.phase==="setup-tokens"?st.order[st.setupIdx]:st.order[st.turnIdx];
  const isMyTurn=(st.phase==="setup-tokens"||st.phase==="playing")&&activeId===myId;
  const myRack=st.racks?.[myId]||[];

  // Pass & Play Privacy Shield
  if(st.isPass&&bbPassShield&&st.phase!=="won"&&st.phase!=="lost"){
    const nm=bbNameOf(st,activeId);
    return '<div class="bb-arena '+tensCls+'">'
      +'<div class="bb-overlay" style="position:relative;flex:1;background:transparent">'
        +'<div class="bb-res-card" style="border-color:#fde047">'
          +'<div class="bb-res-ico">💣</div>'
          +'<small style="letter-spacing:2px;color:#fde047;font-weight:950">PASS DEVICE · MISSION '+m.id+'</small>'
          +'<h2 class="bb-res-title">'+bgEsc(nm)+'</h2>'
          +'<p class="bb-res-sub">'+(st.phase==="setup-tokens"?'Pin your 1 opening Blue Info Token!':'Your turn at the bomb disposal console.')+'</p>'
          +'<button type="button" class="bb-btn cut" style="width:100%" data-bb="reveal-pass">👀 Show My Wire Rack</button>'
        +'</div>'
      +'</div>'
    +'</div>';
  }

  // Determine current selection state
  const myWire=(bbSelMyIdx>=0&&myRack[bbSelMyIdx]&&!myRack[bbSelMyIdx].cut)?myRack[bbSelMyIdx]:null;
  const isDoubleArmed=Boolean(st.activeEquip&&st.activeEquip.id==="double"&&st.activeEquip.byId===myId);
  const isStabArmed=Boolean(st.activeEquip&&st.activeEquip.id==="stabilizer"&&st.activeEquip.byId===myId);
  const canDuoTarget=Boolean(isMyTurn&&st.phase==="playing"&&myWire&&myWire.c!=="R");
  const canSoloSelected=Boolean(isMyTurn&&st.phase==="playing"&&myWire&&bbPlayerHasSoloCut(st,myId,myWire));
  const canRedReveal=Boolean(isMyTurn&&st.phase==="playing"&&bbPlayerOnlyRedsLeft(st,myId));

  // Total uncut non-red wires left
  let uncutTotal=0;
  (st.order||[]).forEach(id=>(st.racks?.[id]||[]).forEach(w=>{if(!w.cut&&w.c!=="R")uncutTotal++}));

  // 1. Top Mission HUD Strip
  const topHud='<div class="bb-top-hud">'
    +'<span class="bb-pill mission">💣 M'+m.id+' · '+bgEsc(m.name)+'</span>'
    +'<span class="bb-pill turn'+(isMyTurn?' mine':'')+'">'+(st.phase==="setup-tokens"?('📌 '+bgEsc(bbNameOf(st,activeId))+' Intel'):(isMyTurn?'✂️ YOUR TURN':('⏳ '+bgEsc(bbNameOf(st,activeId))+'’s Turn')))+'</span>'
    +'<span class="bb-pill">⚡ '+uncutTotal+' Left</span>'
    +'<button type="button" class="bb-pill hint-btn'+(bbSetup.smartHints?' on':'')+'" data-bb="tog-hints" title="Highlight mathematically plausible target slots based on public Info Tokens & cut wires">🧠 '+(bbSetup.smartHints?'Hints ON':'Hints OFF')+'</button>'
  +'</div>';

  // 2. Teammate Racks
  const rivals=(st.order||[]).filter(id=>id!==myId);
  const rivalsHtml='<div class="bb-rivals'+(rivals.length>=3?' many':'')+'">'
    +rivals.map(pid=>{
      const pl=(st.players||[]).find(p=>p.id===pid)||{name:"Agent"};
      const rack=st.racks?.[pid]||[];
      const uCnt=rack.filter(w=>!w.cut).length;
      const isTurn=activeId===pid&&(st.phase==="playing"||st.phase==="setup-tokens");
      const av=pl.photo?'<img src="'+bgEsc(pl.photo)+'" alt="">':(pl.ai?'🤖':bgEsc((pl.name||"P")[0].toUpperCase()));
      const wiresHtml=rack.map((w,idx)=>{
        const isPicked=bbSelTargets.some(t=>t.pid===pid&&t.idx===idx);
        const justCut=Boolean(st.lastCut&&st.lastCut.seq===st.evSeq&&st.lastCut.targetId===pid&&st.lastCut.targetIdx===idx);
        const plausible=Boolean(canDuoTarget&&bbSetup.smartHints&&bbSlotPlausibleForWire(st,pid,idx,myWire));
        const tokHtml=(!w.cut&&w.tok)?('<span class="bb-tok '+(w.tok.c==="Y"?'is-y':(w.tok.c==="R"?'is-r':''))+'">'+(w.tok.c==="Y"?'Y':bbWireLabel(w.tok))+'</span>'):"";
        if(w.cut){
          return '<div class="bb-w cut c-'+w.c+(justCut?' just-cut':'')+'">'
            +'<div class="bb-w-body"><span class="bb-w-val">'+bbWireLabel(w)+'</span></div>'
          +'</div>';
        }
        return '<button type="button" class="bb-w hidden'+(canDuoTarget?' can-target':'')+(plausible?' plausible':'')+(isPicked?' picked':'')+'" '
          +(canDuoTarget?'data-bb="pick-target" data-p="'+bgEsc(pid)+'" data-i="'+idx+'"':'disabled')+'>'
          +tokHtml
          +'<div class="bb-w-body"><span class="bb-w-idx">'+(idx+1)+'</span></div>'
        +'</button>';
      }).join("");
      return '<div class="bb-stand'+(isTurn?' turn':'')+(uCnt===0?' clear':'')+(canDuoTarget&&uCnt>0?' target-ready':'')+'">'
        +'<div class="bb-stand-head"><div class="bb-av">'+av+'</div><span class="bb-sname">'+bgEsc(pl.name)+'</span><span class="bb-scnt">'+(uCnt===0?'✓ CLEAR':(uCnt+'w'))+'</span></div>'
        +'<div class="bb-wrow">'+wiresHtml+'</div>'
      +'</div>';
    }).join("")
  +'</div>';

  // 3. Center Bomb Core (Detonator Dial + 1-12 Validation Grid + Hazards + Equipment + Ticker)
  let valCells="";
  for(let v=1;v<=12;v++){
    if(v>st.maxVal){
      valCells+='<div class="bb-vcell off"><b>'+v+'</b><small>—</small></div>';
    }else{
      const rem=bbUncutCountFor(st,"B",v);
      const isDone=(rem===0);
      const isSel=(myWire&&myWire.c==="B"&&myWire.v===v);
      valCells+='<div class="bb-vcell'+(isDone?' done':'')+(isSel?' sel-num':'')+'"><b>'+v+'</b><small>'+(isDone?'✓':('×'+rem))+'</small></div>';
    }
  }
  const yRem=bbUncutCountFor(st,"Y",0);
  const yPoolTxt=(st.yPool||[]).map(v=>v.toFixed(1)).join(", ");
  const rPoolTxt=(st.rPool||[]).map(v=>v.toFixed(1)).join(", ");
  const hazHtml='<div class="bb-haz-row">'
    +(st.yLiveCount>0
      ?('<span class="bb-hchip '+(yRem===0?'ok':'y')+'">🟡 '+(yRem===0?'All Yellows Cut ✓':(yRem+' Yellow left ('+(st.yPool.length>st.yLiveCount?(st.yLiveCount+' of '+st.yPool.length+': '):'')+yPoolTxt+')'))+'</span>')
      :'<span class="bb-hchip ok">🟡 No Yellows</span>')
    +(st.rLiveCount>0
      ?('<span class="bb-hchip r">🔴 '+st.rLiveCount+(st.rPool.length>st.rLiveCount?(' of '+st.rPool.length):'')+' Red: '+rPoolTxt+'</span>')
      :'<span class="bb-hchip ok">🔴 No Reds</span>')
    +(isStabArmed?'<span class="bb-hchip ok">🛡️ STABILIZER ARMED</span>':'')
    +(isDoubleArmed?'<span class="bb-hchip y">×2 DOUBLE DETECTOR ARMED</span>':'')
  +'</div>';

  const eqHtml='<div class="bb-eq-row">'
    +(st.equipment||[]).map(eq=>{
      const armed=Boolean(st.activeEquip&&st.activeEquip.id===eq.id);
      const canUse=Boolean(isMyTurn&&st.phase==="playing"&&eq.unlocked&&!eq.used&&!armed&&(eq.id!=="rewinder"||st.detonator>0));
      const cls=eq.used?"used":(armed?"armed":(eq.unlocked?"ready":"locked"));
      const sub=eq.used?"USED":(armed?"ARMED!":(eq.unlocked?eq.short:("Cut 2× "+eq.trigger)));
      return '<button type="button" class="bb-eq '+cls+'" '+(canUse?'data-bb="tap-equip" data-v="'+eq.id+'"':'disabled')+' title="'+bgEsc(eq.name+': '+eq.desc)+'">'
        +'<span class="bb-eq-ico">'+eq.ico+'</span>'
        +'<div class="bb-eq-copy"><b>'+bgEsc(eq.name)+'</b><small>'+sub+'</small></div>'
      +'</button>';
    }).join("")
  +'</div>';

  const coreHtml='<div class="bb-core">'
    +'<div class="bb-core-top">'
      +bbDetonatorSvgHtml(st.detonator,st.detonatorMax)
      +'<div class="bb-core-right"><div class="bb-val-grid">'+valCells+'</div>'+hazHtml+'</div>'
    +'</div>'
    +eqHtml
    +'<div class="bb-ticker '+(st.logTone||'')+'">'+bgEsc(st.log||"")+'</div>'
  +'</div>';

  // 4. Personal Wire Rack + Contextual Action Dock
  const myWiresHtml=myRack.map((w,idx)=>{
    const isSel=(bbSelMyIdx===idx);
    const canPickSetup=Boolean(isMyTurn&&st.phase==="setup-tokens"&&!w.cut&&w.c==="B"&&!w.tok);
    const canPickPlay=Boolean(isMyTurn&&st.phase==="playing"&&!w.cut&&w.c!=="R");
    const canPick=canPickSetup||canPickPlay;
    const isSolo=Boolean(canPickPlay&&bbPlayerHasSoloCut(st,myId,w));
    const justCut=Boolean(st.lastCut&&st.lastCut.seq===st.evSeq&&st.lastCut.byId===myId&&st.lastCut.myIdx===idx);
    const tokHtml=(!w.cut&&w.tok)?('<span class="bb-tok">📌 '+w.tok.v+'</span>'):"";
    return '<button type="button" class="bb-w c-'+w.c+(w.cut?' cut':'')+(justCut?' just-cut':'')+(canPick?' can-pick':'')+(isSel?' sel':'')+(isSolo?' solo-ready':'')+'" '
      +(canPick?'data-bb="pick-my" data-i="'+idx+'"':'disabled')+'>'
      +tokHtml
      +'<div class="bb-w-body">'
        +'<span class="bb-w-val">'+bbWireLabel(w)+'</span>'
        +'<span class="bb-w-tag">'+(w.c==="Y"?'YEL':(w.c==="R"?'RED':'BLU'))+'</span>'
        +'<span class="bb-w-slotnum">'+(idx+1)+'</span>'
      +'</div>'
    +'</button>';
  }).join("");

  let dockHtml="";
  if(isMyTurn&&st.phase==="setup-tokens"){
    if(myWire&&myWire.c==="B"){
      dockHtml='<button type="button" class="bb-btn cut" data-bb="confirm-setup-token">📌 Pin Info Token: Blue '+myWire.v+' (Slot '+(bbSelMyIdx+1)+')</button>';
    }else{
      dockHtml='<span style="font-size:12px;font-weight:850;color:#fde047">📌 Tap any of your Blue wires to pin your opening Info Token!</span>';
    }
  }else if(isMyTurn&&st.phase==="playing"){
    const btns=[];
    if(canRedReveal){
      btns.push('<button type="button" class="bb-btn red" data-bb="reveal-reds">🔴 Safely Neutralize Remaining Red Wire(s)!</button>');
    }else if(canSoloSelected){
      const lbl=myWire.c==="Y"?"Yellow":("Blue "+myWire.v);
      btns.push('<button type="button" class="bb-btn solo" data-bb="solo-cut">⚡ Solo Cut All '+lbl+'!</button>');
      btns.push('<button type="button" class="bb-btn ghost" data-bb="clear-sel">Cancel</button>');
    }else if(myWire&&bbSelTargets.length>0){
      const lbl=myWire.c==="Y"?"Yellow":("Blue "+myWire.v);
      const tNm=bbNameOf(st,bbSelTargets[0].pid);
      const slotStr=bbSelTargets.map(t=>"Slot "+(t.idx+1)).join(" & ");
      btns.push('<button type="button" class="bb-btn cut" data-bb="confirm-duo">✂️ Cut '+lbl+' → '+bgEsc(tNm)+' ('+slotStr+')</button>');
      btns.push('<button type="button" class="bb-btn ghost" data-bb="clear-sel">Cancel</button>');
    }else if(myWire){
      const lbl=myWire.c==="Y"?"Yellow":("Blue "+myWire.v);
      btns.push('<span style="font-size:12px;font-weight:850;color:#7dd3fc">✂️ '+lbl+' armed! Now tap '+(isDoubleArmed?'up to 2 hidden wires':'a hidden wire')+' on a teammate’s rack.</span>');
      btns.push('<button type="button" class="bb-btn ghost" style="padding:6px 10px;font-size:11.5px" data-bb="clear-sel">Clear</button>');
    }else{
      btns.push('<span style="font-size:12px;font-weight:850;color:#fde047">👆 Tap one of your Blue or Yellow wires below to start a cut!</span>');
    }
    dockHtml=btns.join("");
  }else if(st.phase==="playing"||st.phase==="setup-tokens"){
    dockHtml='<span style="font-size:12px;font-weight:800;color:#94a3b8">⏳ Waiting for '+bgEsc(bbNameOf(st,activeId))+'…</span>';
  }

  const myDeckHtml='<div class="bb-my-deck'+(isMyTurn?' my-turn':'')+'">'
    +'<div class="bb-my-head">'
      +'<span>🧰 Your Rack ('+myRack.filter(w=>!w.cut).length+' uncut · sorted low → high)</span>'
      +(canRedReveal?'<span style="color:#f87171">🔴 Red-Only Safe Reveal Ready!</span>':'')
    +'</div>'
    +'<div class="bb-my-rail">'+myWiresHtml+'</div>'
    +'<div class="bb-act-dock">'+dockHtml+'</div>'
  +'</div>';

  // 5. Win / Detonation End Overlay with Full Rack Reveal
  let endHtml="";
  if(st.phase==="won"||st.phase==="lost"){
    const isWin=(st.phase==="won");
    const stars=isWin?(st.mistakes===0?"⭐⭐⭐":(st.mistakes===1?"⭐⭐":"⭐")):"";
    const nextM=BB_MISSIONS.find(x=>x.id===m.id+1);
    const revealRows=(st.order||[]).map(pid=>{
      const chips=(st.racks?.[pid]||[]).map(w=>'<span class="bb-mini-chip c-'+w.c+(w.cut?' cut':'')+'">'+bbWireLabel(w)+'</span>').join("");
      return '<div class="bb-rev-line"><span class="bb-rev-nm">'+bgEsc(bbNameOf(st,pid))+'</span>'+chips+'</div>';
    }).join("");
    endHtml='<div class="bb-overlay"><div class="bb-res-card'+(isWin?'':' boom')+'">'
      +'<div class="bb-res-ico">'+(isWin?'🏆':'💥')+'</div>'
      +(stars?'<div style="font-size:22px;letter-spacing:4px">'+stars+'</div>':'')
      +'<h2 class="bb-res-title">'+(isWin?'BOMB DEFUSED!':'DETONATION!')+'</h2>'
      +'<p class="bb-res-sub">Mission '+m.id+': '+bgEsc(m.name)+' · '+st.cutsTotal+' wires cut · Detonator '+st.detonator+'/'+st.detonatorMax+'</p>'
      +'<div class="bb-reveal-racks">'+revealRows+'</div>'
      +((!isOnline||isHost)
        ?('<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px">'
            +(isWin&&nextM?'<button type="button" class="bb-btn solo" data-bb="'+(isOnline?'on-next-m':'off-next-m')+'" data-v="'+nextM.id+'">▶ Mission '+nextM.id+'</button>':'<button type="button" class="bb-btn cut" data-bb="'+(isOnline?'on-start':'off-start')+'">↻ Retry Mission</button>')
            +(isOnline?'<button type="button" class="bb-btn ghost" data-bb="on-tolobby">🏠 Lobby</button>':'<button type="button" class="bb-btn ghost" data-bb="go-off-setup">⚙️ Missions</button>')
          +'</div>')
        :'<p class="idg-small">Waiting for host to launch next mission…</p>')
    +'</div></div>';
  }

  return '<div class="bb-arena '+tensCls+(isShaking?' fx-shake':'')+'">'
    +topHud+rivalsHtml+coreHtml+myDeckHtml+endHtml
  +'</div>';
}

// --- MAIN RENDERER ---
function bbMissionGridHtml(selId,actAttr){
  const prog=bbLoadProg();
  return '<div class="bb-mission-grid">'
    +BB_MISSIONS.map(m=>{
      const st=prog[m.id]||0;
      const stars=st?("★".repeat(st)+"☆".repeat(3-st)):"";
      return '<button type="button" class="bb-mcard'+(+selId===m.id?' on':'')+'" data-bb="'+actAttr+'" data-v="'+m.id+'">'
        +'<div class="bb-mcard-top"><span class="bb-mcard-num">M'+m.id+' · '+m.badge+'</span><span class="bb-mcard-stars">'+stars+'</span></div>'
        +'<b>'+bgEsc(m.name)+'</b>'
        +'<small>'+bgEsc(m.desc)+'</small>'
        +'<div class="bb-mcard-tags">'
          +'<span class="bb-mtag b">Blue 1–'+m.maxVal+'</span>'
          +(m.yCount?'<span class="bb-mtag y">'+m.yCount+(m.yPool>m.yCount?'/'+m.yPool:'')+' Yel</span>':'')
          +(m.rCount?'<span class="bb-mtag r">'+m.rCount+(m.rPool>m.rCount?'/'+m.rPool:'')+' Red</span>':'')
          +'<span class="bb-mtag">💥 '+m.detMax+'</span>'
        +'</div>'
      +'</button>';
    }).join("")
  +'</div>';
}

function bbRender(){
  if(!bbScreen)return;
  const art=window.CHIF_ART?.srcFor("bombbusters")||"";
  const heroArt=art?'<img class="bb-hero-art" src="'+art+'" alt="Bomb Busters">':'';
  const inGame=(bbScreen==="off-play"&&Boolean(bbOff))||(bbScreen==="on-play"&&Boolean(bbState));
  let body="",extraModal="";

  if(bbScreen==="hub"){
    body='<div class="bb-hero">'+heroArt
        +'<div class="bb-hero-copy"><small>CO-OP DEDUCTION · SPIEL HIT</small><b>Bomb Busters</b><p>Cut matching Blue &amp; Yellow wires across sorted racks, dodge lethal Red wires &amp; defuse 8 escalating bomb missions!</p></div>'
      +'</div>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#0f766e 0%,#1e3a8a 100%);border-color:#fde04788" data-bb="go-ai">'
        +'<span class="cg-m-ico">🤖</span><div><b>Solo + Smart AI Squad (2–5P)</b><small>Deduction-powered AI teammates, 8 missions &amp; star tracking!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#b45309 0%,#7f1d1d 100%);border-color:#fde04788" data-bb="go-on-start">'
        +'<span class="cg-m-ico">🌐</span><div><b>Online Co-op Multiplayer (2–5P)</b><small>Private sorted wire racks on each phone + live Detonator sync!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>'
      +'<button type="button" class="cat-hub-btn" style="background:linear-gradient(135deg,#334155 0%,#0f172a 100%);border-color:#94a3b866" data-bb="go-pass">'
        +'<span class="cg-m-ico">📱</span><div><b>Pass &amp; Play on 1 Device (2–5P)</b><small>Private turn shield so nobody peeks at teammates’ wires!</small></div><span style="margin-left:auto;font-size:22px">↗</span>'
      +'</button>';
  }else if(bbScreen==="off-setup"){
    const isPass=(bbSetup.mode==="pass");
    body='<div class="bb-hero">'+heroArt
        +'<div class="bb-hero-copy"><small>'+(isPass?'PASS & PLAY CO-OP':'SOLO + SMART AI SQUAD')+'</small><b>Mission Briefing</b><p>Select your mission difficulty and squad size, then hit the disposal bench!</p></div>'
      +'</div>'
      +'<div class="sec"><h3><span>👥 Squad Size</span><span>'+(isPass?bbSetup.passNames.length:(bbSetup.aiCount+1))+' Specialists</span></h3>'
        +(isPass
          ?(bbSetup.passNames.map((nm,i)=>'<div class="row"><input data-bb-pname="'+i+'" value="'+bgEsc(nm)+'" placeholder="Specialist '+(i+1)+'">'
              +(bbSetup.passNames.length>2?'<button type="button" class="ib" data-bb="del-p" data-i="'+i+'">✕</button>':'')+'</div>').join("")
            +(bbSetup.passNames.length<5?'<button type="button" class="chip" style="margin-top:6px" data-bb="add-p">+ Add Specialist</button>':''))
          :('<div class="chips">'
              +[1,2,3,4].map(n=>'<button type="button" class="chip '+(bbSetup.aiCount===n?'on':'')+'" data-bb="set-ai" data-v="'+n+'">'+(n+1)+'P (You + '+n+' AI)</button>').join("")
            +'</div>'))
      +'</div>'
      +'<div class="sec"><h3><span>💣 Choose Mission (1–8)</span></h3>'+bbMissionGridHtml(bbSetup.missionId,"set-mission")+'</div>'
      +'<button type="button" class="bb-btn cut" style="width:100%;min-height:52px;font-size:17px" data-bb="off-start">✂️ Launch Mission '+bbSetup.missionId+'!</button>';
  }else if(bbScreen==="on-start"){
    body='<div class="bb-hero">'+heroArt
        +'<div class="bb-hero-copy"><small>ONLINE CO-OP DEFUSAL</small><b>Host or Join a Squad</b><p>Every player sees only their own sorted wire rack on their own phone!</p></div>'
      +'</div>'
      +'<button type="button" class="bb-btn cut" style="width:100%;min-height:52px;font-size:16.5px" data-bb="on-create" '+(bbBusy?'disabled':'')+'>'+(bbBusy?'Creating Squad Room…':'👑 Host New Bomb Busters Room')+'</button>'
      +'<div class="sec idg-code-entry"><h3>Join a Friend’s Squad</h3><div class="row"><input id="bb-join-code" maxlength="7" value="'+bgEsc(bbJoinCode)+'" placeholder="7-CHAR CODE"><button type="button" class="chip on" style="padding:12px 16px" data-bb="on-join" '+(bbBusy?'disabled':'')+'>Join</button></div></div>';
  }else if(bbScreen==="on-lobby"){
    const ids=bbOnActiveIds();
    const curM=+bbMeta.missionId||bbSetup.missionId||1;
    const qrHtml=(typeof chifQrLobbyCardHtml==="function")?chifQrLobbyCardHtml(bbRoom,"Bomb Busters"):('<div class="idg-code">'+bgEsc(bbRoom)+'</div>');
    body=qrHtml
      +'<div class="sec"><h3><span>👥 Disposal Squad</span><span>'+ids.length+' / 5</span></h3>'
        +ids.map(id=>{
          const p=bbPlayers[id]||{};
          const av=p.photo?'<img class="idg-avatar" style="width:42px;height:42px" src="'+bgEsc(p.photo)+'" alt="">':'<div class="idg-avatar" style="width:42px;height:42px;display:grid;place-items:center;font-weight:950;color:#fde047">'+bgEsc((p.name||"P")[0].toUpperCase())+'</div>';
          return '<div class="idg-player">'+av+'<b>'+bgEsc(p.name||"Player")+(id===bbMeta.hostUid?' 👑':'')+(id===H.uid?' (You)':'')+'</b></div>';
        }).join("")
      +'</div>'
      +'<div class="sec"><h3><span>💣 Mission '+(bbHost?'(Host Pick)':'Selected')+'</span></h3>'
        +(bbHost?bbMissionGridHtml(curM,"on-set-mission"):('<div class="bb-mcard on"><b>Mission '+curM+' · '+bgEsc(bbMission(curM).name)+'</b><small>'+bgEsc(bbMission(curM).desc)+'</small></div>'))
      +'</div>'
      +(bbHost
        ?'<button type="button" class="bb-btn cut" style="width:100%;min-height:52px;font-size:16.5px" data-bb="on-start" '+(ids.length<2?'disabled':'')+'>✂️ Start Mission '+curM+' ('+ids.length+'P)</button>'
        :'<div class="cg-wait-box">Waiting for host to start Mission '+curM+'…</div>')
      +'<button type="button" class="btn ghost" data-bb="on-leave">🚪 Leave Room</button>';
  }else if(bbScreen==="off-play"&&bbOff){
    const activeId=bbOff.phase==="setup-tokens"?bbOff.order[bbOff.setupIdx]:bbOff.order[bbOff.turnIdx];
    const myId=bbOff.isPass?activeId:"me";
    body=bbBuildArenaHtml(bbOff,myId,false,true);
    extraModal=bbEquipModalHtml(bbOff,myId);
  }else if(bbScreen==="on-play"&&bbState){
    body=bbBuildArenaHtml(bbState,H.uid,true,bbHost);
    extraModal=bbEquipModalHtml(bbState,H.uid);
  }

  if(inGame){
    H.chifGmCtx={kind:"bb",title:"💣 Bomb Busters",isOnline:Boolean(bbRoom),isHost:bbHost,isTv:false,isCtrl:false,hasScores:false,hasRules:true,meta:bbMeta};
    chifApplyGameModeClasses(true,false);
  }else{
    chifApplyGameModeClasses(false,false);
  }

  renderToApp("bb:"+bbScreen,
    (!inGame
      ?'<div class="row b-page-head"><button type="button" class="ib" data-bb="back" aria-label="Back">‹</button><h2 style="white-space:nowrap">💣 Bomb Busters</h2><span style="flex:1"></span>'
        +'<button type="button" class="chip" data-bb="rules-open" style="padding:7px 10px;font-size:12.5px;white-space:nowrap;flex:none">? Rules</button>'
        +'<button type="button" class="chip" data-bb="home" style="white-space:nowrap;flex:none">Home</button></div>'
        +'<div class="b-flow">'+(bbErr?'<div class="idg-error">'+bgEsc(bbErr)+'</div>':'')+body+'</div>'
        +'<p class="idg-small" style="text-align:center;margin-top:14px">Board Games · Bomb Busters · '+BUILD+'</p>'
      :body+chifGmFabHtml(H.chifGmCtx)+chifGmRenderMenuModal()
    )
    +(bbRulesOpen?bbRulesModalHtml():"")
    +extraModal
  );
}

// --- EVENT LISTENERS ---
CHIF.input.onInput(["#bb-join-code", "data-bb-pname"],e=>{
  const inp=e.target;
  if(inp.id==="bb-join-code"){bbJoinCode=inp.value.toUpperCase();return}
  if(inp.dataset&&inp.dataset.bbPname!==undefined){
    const idx=+inp.dataset.bbPname;
    if(bbSetup.passNames[idx]!==undefined)bbSetup.passNames[idx]=inp.value;
  }
},false);

CHIF.input.onClick(["data-bb"],async e=>{
  const btn=e.target.closest("[data-bb]");
  if(!btn)return;
  const a=btn.dataset.bb;
  if((a==="rules-close"||a==="modal-close")&&btn.classList.contains("idg-modal")&&e.target!==btn)return;
  e.preventDefault();e.stopImmediatePropagation();
  bbErr="";

  try{
    if(a==="rules-open"){bbRulesOpen=true;bbRender();return}
    if(a==="rules-close"){bbRulesOpen=false;bbRender();return}
    if(a==="modal-close"){bbModal=null;bbRender();return}
    if(a==="home"){
      if(bbRoom&&!(await CHIF.ui.confirm(bbHost?"Close this Bomb Busters room?":"Leave this room?")))return;
      if(bbRoom){await bbOnLeave();return}
      bbStopAll();if(window.CHIF_OPEN_HOME)window.CHIF_OPEN_HOME();return;
    }
    if(a==="back"){
      if(bbScreen==="off-setup"||bbScreen==="on-start"){bbScreen="hub";bbRender();return}
      if(bbScreen==="on-lobby"){if((await CHIF.ui.confirm(bbHost?"Close this room?":"Leave this room?")))await bbOnLeave();return}
      bbReturnBoardHub();return;
    }
    if(a==="go-ai"){bbSetup.mode="ai";bbScreen="off-setup";bbRender();return}
    if(a==="go-pass"){bbSetup.mode="pass";bbScreen="off-setup";bbRender();return}
    if(a==="go-on-start"){bbScreen="on-start";bbRender();return}
    if(a==="go-off-setup"){bbStopTimers();chifApplyGameModeClasses(false,false);bbOff=null;bbScreen="off-setup";bbRender();return}
    if(a==="set-ai"){bbSetup.aiCount=Math.max(1,Math.min(4,+btn.dataset.v||3));bbRender();return}
    if(a==="add-p"){if(bbSetup.passNames.length<5){bbSetup.passNames.push("Player "+(bbSetup.passNames.length+1));bbRender()}return}
    if(a==="del-p"){if(bbSetup.passNames.length>2){bbSetup.passNames.splice(+btn.dataset.i,1);bbRender()}return}
    if(a==="set-mission"){bbSetup.missionId=+btn.dataset.v||1;bbRender();return}
    if(a==="tog-hints"){bbSetup.smartHints=!bbSetup.smartHints;bbRender();return}
    if(a==="off-start"){bbStartOffline();return}
    if(a==="off-next-m"){bbSetup.missionId=+btn.dataset.v||1;bbStartOffline();return}
    if(a==="reveal-pass"){bbPassShield=false;bbRender();return}

    if(a==="on-create"){bbBusy=true;bbRender();try{await bbOnCreate()}finally{bbBusy=false;bbRender()}return}
    if(a==="on-join"){bbBusy=true;bbRender();try{await bbOnJoin()}finally{bbBusy=false;bbRender()}return}
    if(a==="on-leave"){if((await CHIF.ui.confirm(bbHost?"Close this room?":"Leave this room?")))await bbOnLeave();return}
    if(a==="on-set-mission"&&bbHost&&bbRoom){
      const mId=+btn.dataset.v||1;bbSetup.missionId=mId;
      await update(bbR("meta"),{missionId:mId});return;
    }
    if(a==="on-start"&&bbHost&&bbRoom){await bbHostStartMatch();return}
    if(a==="on-next-m"&&bbHost&&bbRoom){await bbHostStartMatch(+btn.dataset.v||1);return}
    if(a==="on-tolobby"&&bbHost&&bbRoom){await update(bbR("bgState"),{phase:"waiting"});return}

    // Active Gameplay Actions
    const isOn=(bbScreen==="on-play"&&Boolean(bbRoom)&&Boolean(bbState));
    const st=isOn?bbState:bbOff;
    if(!st)return;
    const activeId=st.phase==="setup-tokens"?st.order[st.setupIdx]:st.order[st.turnIdx];
    const myId=isOn?H.uid:(st.isPass?activeId:"me");
    const dispatchAct=async(payload)=>{
      bbSelMyIdx=-1;bbSelTargets=[];bbModal=null;
      if(isOn){await bbOnSendAction(payload);return}
      const prevActor=activeId;
      bbExecuteAction(bbOff,{...payload,byId:myId});
      bbTriggerFxFromState(bbOff);
      const nextActor=bbOff.phase==="setup-tokens"?bbOff.order[bbOff.setupIdx]:bbOff.order[bbOff.turnIdx];
      if(bbOff.isPass&&nextActor!==prevActor&&bbOff.phase!=="won"&&bbOff.phase!=="lost")bbPassShield=true;
      bbRender();
      bbScheduleAiIfNeeded();
    };

    if(a==="pick-my"){
      const idx=+btn.dataset.i;
      if(bbSelMyIdx===idx){bbSelMyIdx=-1;bbSelTargets=[]}
      else{bbSelMyIdx=idx;bbSelTargets=[]}
      window.CHIF_SFX?.play("soft");
      bbRender();return;
    }
    if(a==="clear-sel"){bbSelMyIdx=-1;bbSelTargets=[];bbRender();return}
    if(a==="confirm-setup-token"){
      if(bbSelMyIdx<0)return;
      await dispatchAct({type:"place-setup-token",idx:bbSelMyIdx});return;
    }
    if(a==="pick-target"){
      const pid=btn.dataset.p,idx=+btn.dataset.i;
      const isDouble=Boolean(st.activeEquip&&st.activeEquip.id==="double"&&st.activeEquip.byId===myId);
      const ex=bbSelTargets.findIndex(t=>t.pid===pid&&t.idx===idx);
      if(ex>=0){bbSelTargets.splice(ex,1)}
      else if(isDouble){
        if(bbSelTargets.length&&bbSelTargets[0].pid!==pid)bbSelTargets=[{pid,idx}];
        else if(bbSelTargets.length<2)bbSelTargets.push({pid,idx});
        else bbSelTargets=[bbSelTargets[1],{pid,idx}];
      }else{
        bbSelTargets=[{pid,idx}];
      }
      window.CHIF_SFX?.play("click");
      bbRender();return;
    }
    if(a==="confirm-duo"){
      if(bbSelMyIdx<0||!bbSelTargets.length)return;
      await dispatchAct({type:"duo-cut",myIdx:bbSelMyIdx,targets:bbSelTargets.slice()});return;
    }
    if(a==="solo-cut"){
      if(bbSelMyIdx<0)return;
      await dispatchAct({type:"solo-cut",myIdx:bbSelMyIdx});return;
    }
    if(a==="reveal-reds"){
      await dispatchAct({type:"reveal-reds"});return;
    }
    if(a==="tap-equip"){
      const eqId=btn.dataset.v;
      if(eqId==="rewinder"||eqId==="double"||eqId==="stabilizer"){
        await dispatchAct({type:"use-equip",eqId});return;
      }
      if(eqId==="coffee"||eqId==="radar"||eqId==="postit"){
        bbModal={type:eqId};bbRender();return;
      }
      return;
    }
    if(a==="radar-p"){bbRadarTarget=btn.dataset.v||"";bbRender();return}
    if(a==="radar-n"){bbRadarNum=+btn.dataset.v||1;bbRender();return}
    if(a==="eq-radar-go"){await dispatchAct({type:"use-equip",eqId:"radar",targetId:bbRadarTarget,num:bbRadarNum});return}
    if(a==="eq-coffee-go"){await dispatchAct({type:"use-equip",eqId:"coffee",targetId:btn.dataset.v||""});return}
    if(a==="eq-postit-go"){await dispatchAct({type:"use-equip",eqId:"postit",idx:+btn.dataset.v});return}
  }catch(err){
    bbErr=err?.message||String(err);
    bbRender();
  }
},true);


  return {
    id: "bombbusters",
    kind: "bb",
    title: "Bomb Busters",
    open: bbOpenGame,
    onSync: async (code, isHost) => { bbRoom = code; bbHost = isHost; return bbOnSync(code, isHost); },
    stopAll: bbStopAll,
    render: bbRender,
    getScreen: () => bbScreen,
    getRoom: () => bbRoom,
    isHost: () => bbHost,
    onOrientChange: () => { bbRender(); },
    gmExtraButtons: (c) =>
      (c.isOnline && c.isHost ? '<button type="button" class="gm-mbtn" data-gm="bb-rematch">🔄 Restart Mission</button><button type="button" class="gm-mbtn" data-gm="bb-lobby">🏠 Return to Lobby</button>' : '')
      + (!c.isOnline ? '<button type="button" class="gm-mbtn full" data-gm="bb-setup">⚙️ Change Mission</button>' : ''),
    gmAction: async (a) => {
      if(a === "open" || a === "close" || a === "toggle-sfx"){ bbRender(); return true; }
      if(a === "rules"){ bbRulesOpen = true; bbRender(); return true; }
      if(a === "bb-rematch"){ if(typeof bbHostStartMatch === "function") await bbHostStartMatch(); return true; }
      if(a === "bb-lobby"){ if(bbHost && bbRoom) await update(bbR("bgState"), { phase: "waiting" }); return true; }
      if(a === "bb-setup"){ bbStopTimers(); chifApplyGameModeClasses(false, false); bbOff = null; bbScreen = "off-setup"; bbRender(); return true; }
      if(a === "leave"){
        if(bbRoom){
          if(!(await CHIF.ui.confirm(bbHost ? "Close this Bomb Busters room for everyone?" : "Leave this room?"))) return true;
          await bbOnLeave(); return true;
        }
        bbStopTimers(); chifApplyGameModeClasses(false, false); bbOff = null; bbScreen = "off-setup"; bbRender(); return true;
      }
      if(a === "home"){
        if(bbRoom && !(await CHIF.ui.confirm(bbHost ? "Close this room for everyone?" : "Leave this room?"))) return true;
        if(bbRoom){ await bbOnLeave(); return true; }
        bbStopAll(); if(window.CHIF_OPEN_HOME) window.CHIF_OPEN_HOME(); return true;
      }
      return false;
    }
  };

}
